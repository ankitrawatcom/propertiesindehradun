import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'astro/zod';
import { renderHtaccess, validateRedirectsManifest } from '../src/utils/htaccess';
import { buildFaqSchema, buildPropertySchema, buildPropertyWebPageSchema, buildVideoObjectSchemas } from '../src/utils/seo';

// Negative & positive schema invariants matching src/content/config.ts
const areaSchema = z.object({
  value: z.number().positive(),
  unit: z.enum(['sqft', 'sqyd', 'sqm', 'acre', 'bigha', 'biswa', 'nali']),
  is_approximate: z.boolean().default(false),
});

const minimalPropSchema = z
  .object({
    id: z.string().regex(/^PID-DDN-[0-9]{6}$/),
    transaction_type: z.enum(['sale', 'rent']),
    pricing: z.object({
      asking_price_inr: z.number().int().positive().optional(),
      rent_monthly_inr: z.number().int().positive().optional(),
    }),
    measurements: z.object({
      plot_area: areaSchema.optional(),
    }),
    regulatory: z.object({
      ukrera_status: z.enum(['registered', 'exempt_under_threshold', 'not_applicable', 'unverified']),
      ukrera_reg_no: z.string().optional(),
    }),
    verification: z.object({
      is_verified: z.boolean(),
      last_verified_at: z.string().optional(),
    }),
  })
  .superRefine((data, ctx) => {
    if (data.transaction_type === 'sale' && !data.pricing.asking_price_inr) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Sale requires asking_price_inr' });
    }
    if (
      data.measurements.plot_area &&
      (data.measurements.plot_area.unit === 'bigha' || data.measurements.plot_area.unit === 'biswa') &&
      !data.measurements.plot_area.is_approximate
    ) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Bigha/Biswa must set is_approximate: true' });
    }
    if (data.regulatory.ukrera_status === 'registered' && !data.regulatory.ukrera_reg_no) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Registered UKRERA requires ukrera_reg_no' });
    }
    if (data.verification.is_verified && !data.verification.last_verified_at) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Verified requires last_verified_at' });
    }
  });

// 1. Missing sale price must fail
assert.equal(
  minimalPropSchema.safeParse({
    id: 'PID-DDN-900099',
    transaction_type: 'sale',
    pricing: {},
    measurements: {},
    regulatory: { ukrera_status: 'not_applicable' },
    verification: { is_verified: false },
  }).success,
  false
);

// 2. Non-approximate bigha must fail
assert.equal(
  minimalPropSchema.safeParse({
    id: 'PID-DDN-900099',
    transaction_type: 'sale',
    pricing: { asking_price_inr: 5000000 },
    measurements: { plot_area: { value: 2, unit: 'bigha', is_approximate: false } },
    regulatory: { ukrera_status: 'not_applicable' },
    verification: { is_verified: false },
  }).success,
  false
);

// 3. Verified without date must fail
assert.equal(
  minimalPropSchema.safeParse({
    id: 'PID-DDN-900099',
    transaction_type: 'sale',
    pricing: { asking_price_inr: 5000000 },
    measurements: {},
    regulatory: { ukrera_status: 'not_applicable' },
    verification: { is_verified: true },
  }).success,
  false
);

// 4. Registered UKRERA without ID must fail
assert.equal(
  minimalPropSchema.safeParse({
    id: 'PID-DDN-900099',
    transaction_type: 'sale',
    pricing: { asking_price_inr: 5000000 },
    measurements: {},
    regulatory: { ukrera_status: 'registered' },
    verification: { is_verified: false },
  }).success,
  false
);

// 5. Verify built HTML invariants for language pages & noindex gating
const distDir = path.resolve('dist');
const dalanwalaHtml = fs.readFileSync(path.join(distDir, 'en/localities/dalanwala/index.html'), 'utf8');
assert.ok(dalanwalaHtml.includes('<meta name="robots" content="noindex, follow">'), 'Dalanwala below-threshold must be noindex, follow');

const demoPdpHtml = fs.readFileSync(
  path.join(distDir, 'en/property/demo-200-sqyd-plot-sahastradhara-road-pid-ddn-900001/index.html'),
  'utf8'
);
assert.ok(demoPdpHtml.includes('<meta name="robots" content="noindex, nofollow">'), 'Synthetic demo PDP must be noindex, nofollow');
assert.ok(demoPdpHtml.includes('SYNTHETIC DEMONSTRATION RECORD'), 'Synthetic demo PDP must display demo banner');
assert.ok(/<meta property="og:image" content="https:\/\/propertiesindehradun\.in\/_astro\/[^"]+\.jpe?g"/.test(demoPdpHtml), 'PDP must emit JPEG og:image');

const hiPlotHtml = fs.readFileSync(path.join(distDir, 'hi/dehradun-mein-plot/index.html'), 'utf8');
assert.ok(hiPlotHtml.includes('<html lang="hi-IN">'), 'Hindi page must declare hi-IN');
assert.ok(hiPlotHtml.includes('hreflang="hi-Latn-IN"'), 'Hindi page must link Hinglish hreflang');

const hiHomeHtml = fs.readFileSync(path.join(distDir, 'hi/index.html'), 'utf8');
assert.ok(!hiHomeHtml.includes('Overview (noindex)'), 'Hindi hub links must not contain untranslated English "(noindex)"');
assert.ok(!hiHomeHtml.toLowerCase().includes('pid-ddn-9000'), 'Public /hi/ homepage must exclude synthetic demo properties');

const enHomeHtml = fs.readFileSync(path.join(distDir, 'en/index.html'), 'utf8');
assert.ok(!enHomeHtml.toLowerCase().includes('pid-ddn-9000'), 'Public /en/ homepage must exclude synthetic demo properties');

const enSearchHubHtml = fs.readFileSync(path.join(distDir, 'en/properties/index.html'), 'utf8');
assert.ok(!enSearchHubHtml.toLowerCase().includes('pid-ddn-9000'), 'Public /en/properties/ hub must exclude synthetic demo properties');

const demoSandboxHtml = fs.readFileSync(path.join(distDir, 'en/demo-search/index.html'), 'utf8');
assert.ok(demoSandboxHtml.includes('<meta name="robots" content="noindex, nofollow">'), 'Demo search sandbox must be noindex, nofollow');
assert.ok(demoSandboxHtml.includes('PID-DDN-900001') && demoSandboxHtml.includes('PID-DDN-900004'), 'Demo search sandbox must render all 4 synthetic demo properties');

const hinglishHomeHtml = fs.readFileSync(path.join(distDir, 'hinglish/index.html'), 'utf8');
assert.ok(hinglishHomeHtml.includes('<meta property="og:locale" content="hi_Latn_IN">'), 'Hinglish og:locale must use underscore formatting');

// 6. Verify .htaccess generation, Phase 2C canonical apex domain lock & Sold/Rented/Withdrawn guardrails
const htaccessText = fs.readFileSync(path.join(distDir, '.htaccess'), 'utf8');
assert.ok(htaccessText.includes('ErrorDocument 404 /404.html'), 'dist/.htaccess must include custom 404 handler');

const wwwIdx = htaccessText.indexOf('RewriteCond %{HTTP_HOST} ^www\\.propertiesindehradun\\.in$ [NC]');
const wwwTargetIdx = htaccessText.indexOf('RewriteRule ^ https://propertiesindehradun.in%{REQUEST_URI} [L,R=301]');
const httpsIdx = htaccessText.indexOf('RewriteCond %{HTTPS} !=on');
assert.ok(wwwIdx !== -1 && wwwTargetIdx > wwwIdx, 'dist/.htaccess must permanently 301 redirect www to apex');
assert.ok(httpsIdx > wwwTargetIdx, 'www-to-apex redirect must precede HTTPS fallback for single-hop http://www -> https://apex');

const robotsText = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
assert.ok(robotsText.includes('Sitemap: https://propertiesindehradun.in/sitemap-index.xml'), 'robots.txt must reference apex sitemap-index');
assert.ok(!robotsText.includes('www.'), 'robots.txt must not reference www host');

const sitemapIndexXml = fs.readFileSync(path.join(distDir, 'sitemap-index.xml'), 'utf8');
assert.ok(sitemapIndexXml.includes('https://propertiesindehradun.in/sitemap-en.xml'), 'sitemap-index must emit apex URLs');
assert.ok(!sitemapIndexXml.includes('www.propertiesindehradun.in'), 'sitemap-index must not emit www URLs');

assert.ok(enHomeHtml.includes('<link rel="canonical" href="https://propertiesindehradun.in/en/">'), 'EN homepage canonical must use apex');
assert.ok(enHomeHtml.includes('<meta property="og:url" content="https://propertiesindehradun.in/en/">'), 'EN homepage og:url must use apex');
assert.ok(!enHomeHtml.includes('www.propertiesindehradun.in'), 'EN homepage must have zero www canonical references');

// 7. Phase 3A intake validation invariants & sample draft property PID-DDN-000001
const phase3IntakeSchema = z
  .object({
    id: z.string().regex(/^PID-DDN-[0-9]{6}$/),
    status: z.enum(['draft', 'published', 'under_offer', 'sold', 'rented', 'withdrawn']),
    location: z.object({
      locality_slug: z.string().min(2).optional(),
      coordinates: z
        .object({
          lat: z.number(),
          lng: z.number(),
          dms: z.string().optional(),
        })
        .optional(),
    }),
    measurements: z.object({
      plot_area: areaSchema.optional(),
      converted_area: z
        .object({
          value: z.number().positive(),
          unit: z.enum(['sqft', 'sqyd', 'sqm', 'acre']),
          conversion_basis: z.string().min(5),
        })
        .optional(),
    }),
    media: z.object({
      images: z.array(z.unknown()).default([]),
      raw_archives: z.array(z.unknown()).default([]),
    }),
  })
  .superRefine((data, ctx) => {
    if (
      data.measurements.plot_area &&
      ['bigha', 'biswa', 'nali'].includes(data.measurements.plot_area.unit) &&
      !data.measurements.plot_area.is_approximate
    ) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Regional unit must set is_approximate: true' });
    }
    if (['published', 'under_offer', 'sold', 'rented'].includes(data.status)) {
      if (!data.location.locality_slug) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Public listing requires locality_slug' });
      }
      if (data.media.images.length === 0) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Public listing requires >= 1 curated image' });
      }
    }
  });

// Negative Phase 3A tests: publishing without locality or images must fail; converted_area without basis must fail
assert.equal(
  phase3IntakeSchema.safeParse({
    id: 'PID-DDN-000099',
    status: 'published',
    location: {},
    measurements: { plot_area: { value: 1.5, unit: 'bigha', is_approximate: true } },
    media: { images: [] },
  }).success,
  false
);
assert.equal(
  phase3IntakeSchema.safeParse({
    id: 'PID-DDN-000099',
    status: 'draft',
    location: {},
    measurements: { converted_area: { value: 10000, unit: 'sqft', conversion_basis: '' } },
    media: { images: [] },
  }).success,
  false
);

// Positive Phase 3A test: sample draft record PID-DDN-000001
const draftYaml = yaml.load(
  fs.readFileSync(path.resolve('src/content/properties/pid-ddn-000001.yaml'), 'utf8')
) as Record<string, any>;
assert.equal(phase3IntakeSchema.safeParse(draftYaml).success, true, 'Sample draft PID-DDN-000001 must satisfy intake schema');
assert.equal(draftYaml.status, 'draft');
assert.equal(draftYaml.is_synthetic_demo, false);
assert.equal(draftYaml.location.locality_slug, undefined, 'Sample draft must NOT invent a locality_slug');
assert.equal(draftYaml.location.coordinates.lat, 30.396244);
assert.equal(draftYaml.location.coordinates.lng, 78.143028);
assert.equal(draftYaml.location.coordinates.dms, '30°23\'46.5"N 78°08\'34.9"E');
assert.equal(draftYaml.pricing.asking_price_inr, 20000000);
assert.equal(draftYaml.pricing.price_type, 'total_price');
assert.equal(draftYaml.measurements.plot_area.value, 1.5);
assert.equal(draftYaml.measurements.plot_area.unit, 'bigha');
assert.equal(draftYaml.measurements.plot_area.is_approximate, true);
assert.equal(draftYaml.measurements.converted_area, undefined, 'Sample draft must NOT invent sq.ft conversion');
assert.equal(draftYaml.verification.is_verified, false);
assert.equal(draftYaml.permitted_uses[0].status, 'seller_provided');
assert.equal(draftYaml.media.images.length, 0, 'Draft must keep media.images empty so Astro does not emit assets into dist/_astro/');
assert.equal(draftYaml.media.staged_images.length, 7);
assert.equal(draftYaml.media.staged_videos.length, 3);
assert.equal(draftYaml.media.raw_archives.length, 2);

const leakedDraftAssets = fs
  .readdirSync(path.join(distDir, '_astro'))
  .filter((f) => f.includes('000001'));
assert.equal(leakedDraftAssets.length, 0, 'Draft property images/posters must NOT be emitted into dist/_astro/');

// Confirm draft PID-DDN-000001 does NOT generate public pages or appear in demo/public outputs
for (const loc of ['en', 'hi', 'hinglish'] as const) {
  const tr = draftYaml.translations[loc];
  assert.ok(tr, `PID-DDN-000001 must have ${loc} translation block`);
  assert.equal(tr.status, 'draft', `PID-DDN-000001 ${loc} translation must stay draft`);
  assert.ok(tr.seo_title && tr.seo_title.length >= 25, `${loc} seo_title required`);
  assert.ok(tr.seo_description && tr.seo_description.length >= 60, `${loc} seo_description required`);
  assert.ok(Array.isArray(tr.buyer_faqs) && tr.buyer_faqs.length === 5, `${loc} must include 5 buyer FAQs`);
  assert.ok(Array.isArray(tr.investment_considerations) && tr.investment_considerations.length >= 2, `${loc} investment notes required`);
  assert.equal(
    fs.existsSync(path.join(distDir, `${loc}/property/${tr.slug}/index.html`)),
    false,
    `Draft ${loc} property must NOT generate public HTML route`
  );
  const faqLd = buildFaqSchema(tr.buyer_faqs) as Record<string, any>;
  assert.equal(faqLd['@type'], 'FAQPage');
  assert.equal(faqLd.mainEntity.length, 5);
}

for (const img of draftYaml.media.staged_images) {
  assert.ok(img.alt.en && img.alt.hi && img.alt.hinglish, 'All 7 staged images must have EN/HI/Hinglish alt text');
  assert.ok(img.caption?.en && img.caption?.hi && img.caption?.hinglish, 'All 7 staged images must have EN/HI/Hinglish captions');
}
for (const vid of draftYaml.media.staged_videos) {
  assert.ok(vid.title.en && vid.title.hi && vid.title.hinglish, 'All 3 staged videos must have EN/HI/Hinglish titles');
  assert.ok(vid.description?.en && vid.description?.hi && vid.description?.hinglish, 'All 3 staged videos must have EN/HI/Hinglish descriptions');
}

const p3cWebPage = buildPropertyWebPageSchema({
  name: draftYaml.translations.en.seo_title,
  description: draftYaml.translations.en.seo_description,
  url: `/en/property/${draftYaml.translations.en.slug}/`,
  inLanguage: 'en-IN',
}) as Record<string, any>;
assert.equal(p3cWebPage['@type'], 'WebPage');
assert.equal(p3cWebPage.url, `https://propertiesindehradun.in/en/property/${draftYaml.translations.en.slug}/`);

assert.equal(enHomeHtml.includes('PID-DDN-000001'), false);
assert.equal(demoSandboxHtml.includes('PID-DDN-000001'), false);

// 8. Permanent Property SEO & AI Visibility Policy assertions
assert.ok(demoPdpHtml.includes('"@type":"WebPage"'), 'PDP JSON-LD must include WebPage');
assert.ok(demoPdpHtml.includes('"@type":"RealEstateListing"'), 'PDP JSON-LD must include RealEstateListing');
assert.ok(demoPdpHtml.includes('"@type":"ImageObject"'), 'PDP JSON-LD must emit ImageObject items');
assert.ok(demoPdpHtml.includes('/en/guides/'), 'PDP must include contextual internal links to buyer/regulatory guides');

assert.equal(
  buildVideoObjectSchemas([
    {
      name: 'Clip without contentUrl',
      description: 'Should be gated out',
      thumbnailUrl: 'https://propertiesindehradun.in/thumb.jpg',
      contentUrl: '',
      uploadDate: '2026-12-14',
    },
  ]).length,
  0,
  'Incomplete VideoObject must NOT be emitted'
);
assert.equal(
  buildVideoObjectSchemas([
    {
      name: 'Complete Clip',
      description: 'Valid walkthrough clip',
      thumbnailUrl: 'https://propertiesindehradun.in/thumb.jpg',
      contentUrl: 'https://propertiesindehradun.in/clip.mp4',
      uploadDate: '2026-12-14',
      durationIso: 'PT52S',
    },
  ]).length,
  1,
  'Complete VideoObject should emit cleanly'
);

const noAddrSchema = buildPropertySchema({
  name: 'Unverified Pin Land',
  description: 'No postal address when locality is unknown',
  url: '/en/property/test/',
  inLanguage: 'en',
  coordinates: { lat: 30.396244, lng: 78.143028 },
  priceInr: 20000000,
  status: 'draft',
  images: [{ url: 'https://propertiesindehradun.in/x.jpg', representativeOfPage: true }],
}) as Record<string, any>;
assert.equal(noAddrSchema.about.address, undefined, 'PostalAddress must be omitted when locality/postalCode is unknown');
assert.equal(noAddrSchema.about.geo.latitude, 30.396244, 'GeoCoordinates must match coordinates when supplied');

const seoReportPath = path.resolve('docs/reports/PER_PROPERTY_SEO_VALIDATION_REPORT.md');
assert.ok(fs.existsSync(seoReportPath), 'Per-property SEO validation report must be generated');
const seoReportText = fs.readFileSync(seoReportPath, 'utf8');
assert.ok(seoReportText.includes('PID-DDN-000001') && seoReportText.includes('PID-DDN-900004'));

const sampleHtaccess = renderHtaccess({
  redirects: [
    {
      source_path: '/en/property/old-withdrawn-listing/',
      http_status: 410,
      target_path: null,
      reason: 'Withdrawn without equivalent replacement',
    },
    {
      source_path: '/en/property/old-plot-v1/',
      http_status: 301,
      target_path: '/en/property/new-plot-v2-pid-ddn-000012/',
      reason: 'Re-listed equivalent unit',
      has_equivalent_replacement: true,
    },
  ],
});
assert.ok(sampleHtaccess.includes('RewriteRule ^en/property/old-withdrawn-listing/?$ - [G,L]'), 'Withdrawn listing without replacement must emit 410 Gone');
assert.ok(sampleHtaccess.includes('RewriteRule ^en/property/old-plot-v1/?$ /en/property/new-plot-v2-pid-ddn-000012/ [R=301,L]'), 'Equivalent replacement must emit 301');

assert.throws(() =>
  validateRedirectsManifest({
    redirects: [
      {
        source_path: '/en/property/withdrawn-item/',
        http_status: 301,
        target_path: '/en/',
        reason: 'Bad homepage redirect',
        has_equivalent_replacement: true,
      },
    ],
  })
);
assert.throws(() =>
  validateRedirectsManifest({
    redirects: [
      {
        source_path: '/en/property/withdrawn-item/',
        http_status: 301,
        target_path: '/en/plots-for-sale-in-dehradun/',
        reason: 'Bad category hub redirect',
        has_equivalent_replacement: true,
      },
    ],
  })
);

console.log('All Phase 2/2B/2C/3A schema, canonical apex domain, redirect, intake draft, media, and multilingual assertions PASSED.');

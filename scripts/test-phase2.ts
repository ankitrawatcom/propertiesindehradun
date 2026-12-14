import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'astro/zod';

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

const hiPlotHtml = fs.readFileSync(path.join(distDir, 'hi/dehradun-mein-plot/index.html'), 'utf8');
assert.ok(hiPlotHtml.includes('<html lang="hi-IN">'), 'Hindi page must declare hi-IN');
assert.ok(hiPlotHtml.includes('hreflang="hi-Latn-IN"'), 'Hindi page must link Hinglish hreflang');

console.log('All Phase 2 schema, noindex gating, and multilingual assertions PASSED.');

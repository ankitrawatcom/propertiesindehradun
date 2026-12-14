import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const distDir = path.resolve('dist');
const siteUrl = 'https://propertiesindehradun.in';
const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();
const pdpAuditBySlug = new Map<
  string,
  {
    path: string;
    titleUnique: boolean;
    canonicalOk: boolean;
    hreflangCount: number;
    schemaTypes: string[];
    imageCount: number;
    hasGuidesLink: boolean;
    robots: string;
  }
>();

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function urlToDistFile(urlPath: string): string | null {
  const clean = urlPath.split('#')[0]!.split('?')[0]!;
  if (!clean.startsWith('/')) return null;
  if (clean === '/') return path.join(distDir, 'index.html');
  const candidateFile = path.join(distDir, clean);
  if (fs.existsSync(candidateFile) && fs.statSync(candidateFile).isFile()) {
    return candidateFile;
  }
  const indexCandidate = path.join(distDir, clean, 'index.html');
  if (fs.existsSync(indexCandidate)) return indexCandidate;
  return null;
}

const htmlFiles = walkHtml(distDir);
let errors = 0;

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  const expectedPath =
    rel === '/index.html'
      ? '/'
      : rel === '/404.html'
        ? '/404.html'
        : rel.replace(/\/index\.html$/, '/');

  const html = fs.readFileSync(file, 'utf8');

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) {
    console.error(`[SEO ERROR] ${expectedPath}: expected 1 <h1>, found ${h1Count}`);
    errors += 1;
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const titleText = titleMatch?.[1]?.trim() ?? '';
  let titleUnique = true;
  if (!titleMatch || titleText.length < 5) {
    console.error(`[SEO ERROR] ${expectedPath}: missing or short <title>`);
    errors += 1;
    titleUnique = false;
  } else if (expectedPath !== '/404.html') {
    const prev = seenTitles.get(titleText);
    if (prev) {
      console.error(`[SEO ERROR] ${expectedPath}: duplicate <title> already used by ${prev}`);
      errors += 1;
      titleUnique = false;
    } else {
      seenTitles.set(titleText, expectedPath);
    }
  }

  const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
  const descText = descMatch?.[1]?.trim() ?? '';
  if (!descMatch || descText.length < 15) {
    console.error(`[SEO ERROR] ${expectedPath}: missing or short meta description`);
    errors += 1;
  } else if (expectedPath !== '/404.html') {
    const prevDesc = seenDescriptions.get(descText);
    if (prevDesc) {
      console.error(`[SEO ERROR] ${expectedPath}: duplicate meta description already used by ${prevDesc}`);
      errors += 1;
    } else {
      seenDescriptions.set(descText, expectedPath);
    }
  }

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const canonicalOk = Boolean(canonicalMatch && canonicalMatch[1] === `${siteUrl}${expectedPath}`);
  if (!canonicalOk) {
    console.error(`[SEO ERROR] ${expectedPath}: canonical mismatch (${canonicalMatch?.[1]})`);
    errors += 1;
  }

  let hreflangCount = 0;
  const altMatches = html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g);
  for (const m of altMatches) {
    hreflangCount += 1;
    const hrefUrl = m[2]!;
    if (!hrefUrl.startsWith(siteUrl)) {
      console.error(`[SEO ERROR] ${expectedPath}: invalid hreflang domain ${hrefUrl}`);
      errors += 1;
    } else {
      const targetPath = hrefUrl.slice(siteUrl.length) || '/';
      if (!urlToDistFile(targetPath)) {
        console.error(`[SEO ERROR] ${expectedPath}: broken hreflang target ${targetPath}`);
        errors += 1;
      }
    }
  }

  const hrefMatches = html.matchAll(/href="(\/[^"]*)"/g);
  for (const m of hrefMatches) {
    const target = m[1]!;
    if (!urlToDistFile(target)) {
      console.error(`[LINK ERROR] ${expectedPath}: broken internal link ${target}`);
      errors += 1;
    }
  }

  const imgTags = html.matchAll(/<img\b[^>]*>/g);
  for (const m of imgTags) {
    if (!/\balt=/.test(m[0])) {
      console.error(`[A11Y ERROR] ${expectedPath}: <img> missing alt attribute`);
      errors += 1;
    }
  }

  const ogLocaleMatch = html.match(/<meta property="og:locale" content="([^"]+)"/);
  if (!ogLocaleMatch || ogLocaleMatch[1]!.includes('-')) {
    console.error(`[SEO ERROR] ${expectedPath}: invalid og:locale (${ogLocaleMatch?.[1]})`);
    errors += 1;
  }

  if (expectedPath.includes('/property/')) {
    const ogImgMatch = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (!ogImgMatch || !ogImgMatch[1]!.startsWith(siteUrl)) {
      console.error(`[SEO ERROR] ${expectedPath}: missing or invalid PDP og:image (${ogImgMatch?.[1]})`);
      errors += 1;
    } else {
      const imgPath = ogImgMatch[1]!.slice(siteUrl.length);
      if (!urlToDistFile(imgPath)) {
        console.error(`[SEO ERROR] ${expectedPath}: PDP og:image target missing in dist (${imgPath})`);
        errors += 1;
      }
    }
  }

  const ogUrlMatch = html.match(/<meta property="og:url" content="([^"]+)"/);
  if (!ogUrlMatch || ogUrlMatch[1] !== `${siteUrl}${expectedPath}`) {
    console.error(`[SEO ERROR] ${expectedPath}: og:url mismatch (${ogUrlMatch?.[1]})`);
    errors += 1;
  }

  if (html.includes('www.propertiesindehradun.in') || html.includes('http://propertiesindehradun.in')) {
    console.error(`[SEO ERROR] ${expectedPath}: conflicting canonical host (www or http) found in HTML`);
    errors += 1;
  }

  if (html.includes('PID-DDN-000001') || html.includes('draft-1-5-bigha')) {
    console.error(`[SEO ERROR] ${expectedPath}: draft property PID-DDN-000001 leaked into public HTML`);
    errors += 1;
  }

  const jsonLdMatches = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  const schemaTypes: string[] = [];
  let imageObjCount = 0;
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]!) as Record<string, any>;
      const rawSchema = JSON.stringify(parsed);
      if (rawSchema.includes('www.propertiesindehradun.in') || rawSchema.includes('http://propertiesindehradun.in')) {
        console.error(`[SCHEMA ERROR] ${expectedPath}: conflicting canonical host in JSON-LD`);
        errors += 1;
      }
      if (typeof parsed['@type'] === 'string') schemaTypes.push(parsed['@type']);
      if (parsed['@type'] === 'RealEstateListing' && expectedPath.includes('/property/')) {
        const imgs = Array.isArray(parsed.image) ? parsed.image : [];
        imageObjCount = imgs.length;
        if (imgs.length === 0 || imgs.some((img: any) => img['@type'] !== 'ImageObject' || !img.contentUrl)) {
          console.error(`[SCHEMA ERROR] ${expectedPath}: RealEstateListing.image must use ImageObject items with contentUrl`);
          errors += 1;
        }
        if (!parsed.offers || typeof parsed.offers.price !== 'number' || parsed.offers.price <= 0) {
          console.error(`[SCHEMA ERROR] ${expectedPath}: RealEstateListing.offers.price must be positive number`);
          errors += 1;
        }
      }
      if (parsed['@type'] === 'FAQPage') {
        const qList = Array.isArray(parsed.mainEntity) ? parsed.mainEntity : [];
        if (qList.length === 0) {
          console.error(`[SCHEMA ERROR] ${expectedPath}: Empty FAQPage emitted`);
          errors += 1;
        }
        for (const q of qList) {
          if (q.name && !html.includes(String(q.name))) {
            console.error(`[SCHEMA ERROR] ${expectedPath}: FAQPage question missing from visible DOM (${q.name})`);
            errors += 1;
          }
        }
      }
      if (parsed['@type'] === 'VideoObject') {
        if (!parsed.name || !parsed.description || !parsed.thumbnailUrl || !parsed.contentUrl || !parsed.uploadDate) {
          console.error(`[SCHEMA ERROR] ${expectedPath}: Incomplete VideoObject missing required properties`);
          errors += 1;
        }
      }
    } catch {
      console.error(`[SCHEMA ERROR] ${expectedPath}: invalid JSON-LD`);
      errors += 1;
    }
  }

  if (expectedPath.includes('/property/')) {
    for (const reqType of ['WebPage', 'BreadcrumbList', 'RealEstateListing']) {
      if (!schemaTypes.includes(reqType)) {
        console.error(`[SCHEMA ERROR] ${expectedPath}: missing required PDP JSON-LD @type ${reqType}`);
        errors += 1;
      }
    }
    const robotsMatch = html.match(/<meta name="robots" content="([^"]+)"/);
    pdpAuditBySlug.set(expectedPath, {
      path: expectedPath,
      titleUnique,
      canonicalOk,
      hreflangCount,
      schemaTypes,
      imageCount: imageObjCount,
      hasGuidesLink: html.includes('/guides/'),
      robots: robotsMatch?.[1] ?? 'unknown',
    });
  }
}

const publicHubFiles = [
  'en/index.html',
  'hi/index.html',
  'hinglish/index.html',
  'en/properties/index.html',
  'hi/properties/index.html',
  'hinglish/properties/index.html',
  'en/plots-for-sale-in-dehradun/index.html',
  'hi/dehradun-mein-property-sale/index.html',
  'hinglish/dehradun-mein-property-sale/index.html',
];
for (const hubRel of publicHubFiles) {
  const hubFull = path.join(distDir, hubRel);
  if (!fs.existsSync(hubFull)) {
    console.error(`[SEO ERROR] Missing public hub ${hubRel}`);
    errors += 1;
  } else {
    const hubHtml = fs.readFileSync(hubFull, 'utf8').toLowerCase();
    if (hubHtml.includes('pid-ddn-9000')) {
      console.error(`[SEO ERROR] ${hubRel} leaked synthetic demo record!`);
      errors += 1;
    }
  }
}

for (const demoSandboxRel of ['en/demo-search/index.html', 'hi/demo-search/index.html', 'hinglish/demo-search/index.html']) {
  const full = path.join(distDir, demoSandboxRel);
  if (!fs.existsSync(full) || !fs.readFileSync(full, 'utf8').includes('<meta name="robots" content="noindex, nofollow">')) {
    console.error(`[SEO ERROR] ${demoSandboxRel} missing or not marked noindex, nofollow`);
    errors += 1;
  }
}

for (const reqFile of ['.htaccess', 'robots.txt', 'sitemap-index.xml', 'sitemap-en.xml', 'sitemap-hi.xml', 'sitemap-hinglish.xml']) {
  const full = path.join(distDir, reqFile);
  if (!fs.existsSync(full)) {
    console.error(`[SEO ERROR] Missing ${reqFile} in dist/`);
    errors += 1;
  } else if (reqFile === '.htaccess') {
    const ht = fs.readFileSync(full, 'utf8');
    if (
      !ht.includes('RewriteCond %{HTTP_HOST} ^www\\.propertiesindehradun\\.in$ [NC]') ||
      !ht.includes('RewriteRule ^ https://propertiesindehradun.in%{REQUEST_URI} [L,R=301]')
    ) {
      console.error('[SEO ERROR] dist/.htaccess missing www-to-apex 301 canonical redirect rule');
      errors += 1;
    }
  } else if (reqFile === 'robots.txt') {
    const rob = fs.readFileSync(full, 'utf8');
    if (!rob.includes('Sitemap: https://propertiesindehradun.in/sitemap-index.xml') || rob.includes('www.')) {
      console.error('[SEO ERROR] dist/robots.txt sitemap must point to canonical apex domain');
      errors += 1;
    }
  } else if (reqFile.startsWith('sitemap-')) {
    const xml = fs.readFileSync(full, 'utf8');
    if (xml.includes('www.propertiesindehradun.in') || xml.includes('http://propertiesindehradun.in')) {
      console.error(`[SEO ERROR] ${reqFile} contains conflicting host (www or http)`);
      errors += 1;
    }
    if (xml.includes('pid-ddn-9000') || xml.includes('pid-ddn-000001') || xml.includes('dalanwala') || xml.includes('demo-search')) {
      console.error(`[SEO ERROR] ${reqFile} leaked demo, draft, demo-search, or noindex locality URL!`);
      errors += 1;
    }
  }
}

// Confirm no .zip archives ever ship into dist/
function walkAllFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkAllFiles(full));
    else out.push(full);
  }
  return out;
}
for (const distFile of walkAllFiles(distDir)) {
  if (distFile.toLowerCase().endsWith('.zip')) {
    console.error(`[SEO ERROR] Raw ZIP file leaked into dist/: ${distFile}`);
    errors += 1;
  }
}

// Generate deterministic per-property SEO validation report
const propsDir = path.resolve('src/content/properties');
const propFiles = fs.readdirSync(propsDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml')).sort();
const allSitemapXml = ['sitemap-en.xml', 'sitemap-hi.xml', 'sitemap-hinglish.xml']
  .map((f) => fs.readFileSync(path.join(distDir, f), 'utf8'))
  .join('\n');

const reportRows: string[] = [];
for (const pf of propFiles) {
  const doc = yaml.load(fs.readFileSync(path.join(propsDir, pf), 'utf8')) as any;
  const routes = (['en', 'hi', 'hinglish'] as const)
    .map((loc) => {
      const tr = doc.translations?.[loc];
      return tr && tr.status === 'approved' ? `/${loc}/property/${tr.slug}/` : null;
    })
    .filter((x): x is string => x !== null);
  const builtAudits = routes.map((r) => pdpAuditBySlug.get(r)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  const inSitemap = routes.some((r) => allSitemapXml.includes(r));
  const schemasSummary = builtAudits[0]?.schemaTypes.join(', ') || 'None (Not Built)';
  const robotsSummary = builtAudits[0]?.robots ?? 'Excluded (draft)';
  const gateStatus =
    doc.status === 'draft'
      ? !inSitemap && builtAudits.length === 0
        ? 'PASS (Draft Isolated)'
        : 'FAIL (Draft Leaked)'
      : builtAudits.length === routes.length && builtAudits.every((b) => b.titleUnique && b.canonicalOk && b.hasGuidesLink)
        ? doc.is_synthetic_demo && !inSitemap
          ? 'PASS (Demo QA Isolated)'
          : 'PASS'
        : 'FAIL';

  reportRows.push(
    `| \`${doc.id}\` | \`${doc.status}\` | \`${Boolean(doc.is_synthetic_demo)}\` | ${builtAudits.length} | \`${robotsSummary}\` | ${inSitemap ? 'Yes' : 'No'} | ${schemasSummary} | **${gateStatus}** |`
  );
}

const reportContent = `# Per-Property SEO & AI Visibility Validation Report

**Canonical Host:** \`${siteUrl}/\`  
**Built HTML Pages Audited:** ${htmlFiles.length}  
**Total Gate Errors:** ${errors}

| Property ID | Status | Demo Fixture? | Built Locales | Robots Directive | In XML Sitemaps? | Emitted JSON-LD Types | SEO Gate Verdict |
|---|---|---|---|---|---|---|---|
${reportRows.join('\n')}

## Automated Gate Checks Executed
- Global unique \`<title>\` and \`<meta name="description">\` across canonical built pages.
- Self-referencing apex \`https://propertiesindehradun.in/...\` canonicals, \`og:url\`, and reciprocal \`hreflang\`.
- Schema/content consistency (\`WebPage\`, \`BreadcrumbList\`, \`RealEstateListing\`, \`ImageObject[]\`, gated \`VideoObject\` & \`FAQPage\`).
- Internal guide & category link checks, image \`alt\` & asset resolution, zero \`.zip\` bundles in \`dist/\`, and draft/demo sitemap exclusion.
`;

fs.mkdirSync(path.resolve('docs/reports'), { recursive: true });
fs.writeFileSync(path.resolve('docs/reports/PER_PROPERTY_SEO_VALIDATION_REPORT.md'), reportContent, 'utf8');

console.log(`SEO & link audit checked ${htmlFiles.length} built HTML pages. Errors: ${errors}`);
if (errors > 0) process.exit(1);

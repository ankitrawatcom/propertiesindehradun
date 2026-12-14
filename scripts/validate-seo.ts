import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const siteUrl = 'https://propertiesindehradun.in';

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
  if (!titleMatch || titleMatch[1]!.trim().length < 5) {
    console.error(`[SEO ERROR] ${expectedPath}: missing or short <title>`);
    errors += 1;
  }

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonicalMatch || canonicalMatch[1] !== `${siteUrl}${expectedPath}`) {
    console.error(`[SEO ERROR] ${expectedPath}: canonical mismatch (${canonicalMatch?.[1]})`);
    errors += 1;
  }

  const altMatches = html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g);
  for (const m of altMatches) {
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
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]!);
      const rawSchema = JSON.stringify(parsed);
      if (rawSchema.includes('www.propertiesindehradun.in') || rawSchema.includes('http://propertiesindehradun.in')) {
        console.error(`[SCHEMA ERROR] ${expectedPath}: conflicting canonical host in JSON-LD`);
        errors += 1;
      }
    } catch {
      console.error(`[SCHEMA ERROR] ${expectedPath}: invalid JSON-LD`);
      errors += 1;
    }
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

console.log(`SEO & link audit checked ${htmlFiles.length} built HTML pages. Errors: ${errors}`);
if (errors > 0) process.exit(1);

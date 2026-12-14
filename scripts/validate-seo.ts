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

  const jsonLdMatches = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  for (const m of jsonLdMatches) {
    try {
      JSON.parse(m[1]!);
    } catch {
      console.error(`[SCHEMA ERROR] ${expectedPath}: invalid JSON-LD`);
      errors += 1;
    }
  }
}

for (const reqFile of ['robots.txt', 'sitemap-index.xml', 'sitemap-en.xml', 'sitemap-hi.xml', 'sitemap-hinglish.xml']) {
  const full = path.join(distDir, reqFile);
  if (!fs.existsSync(full)) {
    console.error(`[SEO ERROR] Missing ${reqFile} in dist/`);
    errors += 1;
  } else if (reqFile.startsWith('sitemap-') && reqFile !== 'sitemap-index.xml') {
    const xml = fs.readFileSync(full, 'utf8');
    if (xml.includes('pid-ddn-9000') || xml.includes('dalanwala')) {
      console.error(`[SEO ERROR] ${reqFile} leaked demo or noindex locality URL!`);
      errors += 1;
    }
  }
}

console.log(`SEO & link audit checked ${htmlFiles.length} built HTML pages. Errors: ${errors}`);
if (errors > 0) process.exit(1);

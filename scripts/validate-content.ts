import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { loadRedirectsManifest } from '../src/utils/htaccess';

interface PropertyYaml {
  id: string;
  is_synthetic_demo?: boolean;
  transaction_type: string;
  category: string;
  status: string;
  location: { locality_slug: string };
  pricing: { asking_price_inr?: number; rent_monthly_inr?: number };
  measurements: {
    plot_area?: { value: number; unit: string; is_approximate?: boolean };
    carpet_area?: { value: number; unit: string };
    builtup_area?: { value: number; unit: string };
  };
  regulatory: { ukrera_status: string; ukrera_reg_no?: string };
  verification: { is_verified: boolean; last_verified_at?: string; verified_scopes?: string[] };
  translations: Record<string, { status: string; slug: string } | undefined>;
}

const propsDir = path.resolve('src/content/properties');
const locDir = path.resolve('src/content/localities/en');
const validLocalities = new Set(
  fs.readdirSync(locDir).map((f) => f.replace(/\.md$/, ''))
);

const seenIds = new Set<string>();
const seenSlugs = new Set<string>();
const files = fs.readdirSync(propsDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'));

let errors = 0;

for (const file of files) {
  const fullPath = path.join(propsDir, file);
  const doc = yaml.load(fs.readFileSync(fullPath, 'utf8')) as PropertyYaml;

  if (!/^PID-DDN-[0-9]{6}$/.test(doc.id)) {
    console.error(`[ERROR] ${file}: Invalid ID format "${doc.id}"`);
    errors += 1;
  }
  if (seenIds.has(doc.id)) {
    console.error(`[ERROR] ${file}: Duplicate ID "${doc.id}"`);
    errors += 1;
  }
  seenIds.add(doc.id);

  if (!validLocalities.has(doc.location.locality_slug)) {
    console.error(`[ERROR] ${file}: Unknown locality_slug "${doc.location.locality_slug}"`);
    errors += 1;
  }

  if (doc.verification.is_verified && (!doc.verification.last_verified_at || !doc.verification.verified_scopes?.length)) {
    console.error(`[ERROR] ${file}: Verified listing missing last_verified_at or verified_scopes`);
    errors += 1;
  }

  if (doc.regulatory.ukrera_status === 'registered' && !doc.regulatory.ukrera_reg_no) {
    console.error(`[ERROR] ${file}: UKRERA registered listing missing ukrera_reg_no`);
    errors += 1;
  }

  for (const locale of ['en', 'hi', 'hinglish']) {
    const tr = doc.translations[locale];
    if (!tr) continue;
    const key = `${locale}:${tr.slug}`;
    if (seenSlugs.has(key)) {
      console.error(`[ERROR] ${file}: Duplicate (${key}) slug`);
      errors += 1;
    }
    seenSlugs.add(key);
  }
}

let redirectCount = 0;
try {
  const manifest = loadRedirectsManifest();
  redirectCount = manifest.redirects.length;
} catch (err) {
  console.error(`[ERROR] redirects.json: ${(err as Error).message}`);
  errors += 1;
}

console.log(`Validated ${files.length} property YAML files and ${redirectCount} redirect rules. Errors: ${errors}`);
if (errors > 0) process.exit(1);

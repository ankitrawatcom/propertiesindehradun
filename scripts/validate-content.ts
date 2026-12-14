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
  location: {
    locality_slug?: string;
    coordinates?: { lat: number; lng: number; dms?: string };
  };
  pricing: { asking_price_inr?: number; rent_monthly_inr?: number };
  measurements: {
    plot_area?: { value: number; unit: string; is_approximate?: boolean; conversion_note?: string };
    carpet_area?: { value: number; unit: string };
    builtup_area?: { value: number; unit: string };
    converted_area?: { value: number; unit: string; conversion_basis?: string };
    comparable_sqft_estimate?: number;
  };
  regulatory: { ukrera_status: string; ukrera_reg_no?: string };
  verification: { is_verified: boolean; last_verified_at?: string; verified_scopes?: string[] };
  media?: {
    images?: Array<{ is_primary?: boolean; sort_order?: number }>;
    videos?: Array<{ sort_order?: number }>;
    staged_images?: Array<{ src: string; is_primary?: boolean; sort_order?: number }>;
    staged_videos?: Array<{ poster_image?: string; sort_order?: number }>;
  };
  translations: Record<string, { status: string; slug: string } | undefined>;
}

const PUBLIC_STATUSES = new Set(['published', 'under_offer', 'sold', 'rented']);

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

  if (PUBLIC_STATUSES.has(doc.status) && !doc.location.locality_slug) {
    console.error(`[ERROR] ${file}: Public status "${doc.status}" requires location.locality_slug`);
    errors += 1;
  }
  if (doc.location.locality_slug && !validLocalities.has(doc.location.locality_slug)) {
    console.error(`[ERROR] ${file}: Unknown locality_slug "${doc.location.locality_slug}"`);
    errors += 1;
  }

  const images = doc.media?.images ?? [];
  if (PUBLIC_STATUSES.has(doc.status) && images.length === 0) {
    console.error(`[ERROR] ${file}: Public status "${doc.status}" requires at least 1 image in media.images`);
    errors += 1;
  }
  const imgOrders = images.map((i) => i.sort_order).filter((o): o is number => o !== undefined);
  if (new Set(imgOrders).size !== imgOrders.length) {
    console.error(`[ERROR] ${file}: Duplicate sort_order in media.images`);
    errors += 1;
  }
  const vidOrders = (doc.media?.videos ?? []).map((v) => v.sort_order).filter((o): o is number => o !== undefined);
  if (new Set(vidOrders).size !== vidOrders.length) {
    console.error(`[ERROR] ${file}: Duplicate sort_order in media.videos`);
    errors += 1;
  }
  const stagedImages = doc.media?.staged_images ?? [];
  const stagedImgOrders = stagedImages.map((i) => i.sort_order).filter((o): o is number => o !== undefined);
  if (new Set(stagedImgOrders).size !== stagedImgOrders.length) {
    console.error(`[ERROR] ${file}: Duplicate sort_order in media.staged_images`);
    errors += 1;
  }
  for (const img of stagedImages) {
    const resolved = path.resolve(propsDir, img.src);
    if (!fs.existsSync(resolved)) {
      console.error(`[ERROR] ${file}: Missing staged_images file ${img.src}`);
      errors += 1;
    }
  }
  const stagedVideos = doc.media?.staged_videos ?? [];
  const stagedVidOrders = stagedVideos.map((v) => v.sort_order).filter((o): o is number => o !== undefined);
  if (new Set(stagedVidOrders).size !== stagedVidOrders.length) {
    console.error(`[ERROR] ${file}: Duplicate sort_order in media.staged_videos`);
    errors += 1;
  }
  for (const vid of stagedVideos) {
    if (vid.poster_image && !fs.existsSync(path.resolve(propsDir, vid.poster_image))) {
      console.error(`[ERROR] ${file}: Missing staged_videos poster ${vid.poster_image}`);
      errors += 1;
    }
  }

  const plot = doc.measurements.plot_area;
  if (plot && ['bigha', 'biswa', 'nali'].includes(plot.unit) && !plot.is_approximate) {
    console.error(`[ERROR] ${file}: Regional ${plot.unit} unit must set is_approximate: true`);
    errors += 1;
  }
  if (doc.measurements.converted_area && !doc.measurements.converted_area.conversion_basis) {
    console.error(`[ERROR] ${file}: converted_area requires explicit conversion_basis`);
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

// Guard against raw ZIP archives committed under public/
function hasZipInDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const hits: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) hits.push(...hasZipInDir(full));
    else if (entry.name.toLowerCase().endsWith('.zip')) hits.push(full);
  }
  return hits;
}
for (const zipPath of hasZipInDir(path.resolve('public'))) {
  console.error(`[ERROR] Raw ZIP archive must not reside in public/: ${zipPath}`);
  errors += 1;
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

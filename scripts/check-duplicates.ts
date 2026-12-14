import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

interface PropRecord {
  id: string;
  transaction_type: string;
  category: string;
  location: {
    locality_slug?: string;
    coordinates?: { lat: number; lng: number };
    approx_coordinates?: { lat: number; lng: number };
  };
  pricing: { asking_price_inr?: number; rent_monthly_inr?: number };
  measurements: { comparable_sqft_estimate?: number };
}

const propsDir = path.resolve('src/content/properties');
const files = fs.readdirSync(propsDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'));
const records: PropRecord[] = files.map(
  (f) => yaml.load(fs.readFileSync(path.join(propsDir, f), 'utf8')) as PropRecord
);

const candidates: string[] = [];

for (let i = 0; i < records.length; i += 1) {
  for (let j = i + 1; j < records.length; j += 1) {
    const a = records[i]!;
    const b = records[j]!;
    const sameLocality =
      Boolean(a.location.locality_slug) &&
      a.location.locality_slug === b.location.locality_slug;
    const coordA = a.location.coordinates ?? a.location.approx_coordinates;
    const coordB = b.location.coordinates ?? b.location.approx_coordinates;
    const nearCoords =
      Boolean(coordA && coordB) &&
      Math.abs((coordA?.lat ?? 0) - (coordB?.lat ?? 0)) < 0.001 &&
      Math.abs((coordA?.lng ?? 0) - (coordB?.lng ?? 0)) < 0.001;

    if (
      (sameLocality || nearCoords) &&
      a.category === b.category &&
      a.transaction_type === b.transaction_type
    ) {
      const pA = a.pricing.asking_price_inr ?? a.pricing.rent_monthly_inr ?? 0;
      const pB = b.pricing.asking_price_inr ?? b.pricing.rent_monthly_inr ?? 0;
      const priceDiff = pA > 0 ? Math.abs(pA - pB) / pA : 1;
      const aA = a.measurements.comparable_sqft_estimate ?? 0;
      const aB = b.measurements.comparable_sqft_estimate ?? 0;
      const areaDiff = aA > 0 ? Math.abs(aA - aB) / aA : 1;
      if (priceDiff <= 0.1 && (areaDiff <= 0.05 || nearCoords)) {
        candidates.push(`${a.id} <-> ${b.id} (${a.location.locality_slug ?? 'coord-match'}/${a.category})`);
      }
    }
  }
}

console.log(`Duplicate scan checked ${records.length} listings. Candidate pairs flagged: ${candidates.length}`);
for (const c of candidates) console.log(`  - ${c}`);

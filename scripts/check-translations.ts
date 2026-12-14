import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

interface PropRecord {
  id: string;
  status: string;
  translations: Record<string, { status: string } | undefined>;
}

const propsDir = path.resolve('src/content/properties');
const files = fs.readdirSync(propsDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'));
let incompletePublic = 0;
let draftRecords = 0;

for (const file of files) {
  const doc = yaml.load(fs.readFileSync(path.join(propsDir, file), 'utf8')) as PropRecord;
  const statuses = (['en', 'hi', 'hinglish'] as const).map(
    (loc) => `${loc}:${doc.translations[loc]?.status ?? 'missing'}`
  );
  if (doc.status === 'draft' || doc.status === 'pending_review' || doc.status === 'verification_pending') {
    draftRecords += 1;
  } else if (statuses.some((s) => !s.endsWith(':approved'))) {
    incompletePublic += 1;
  }
  console.log(`${doc.id} (${doc.status}) -> ${statuses.join(', ')}`);
}

console.log(
  `Translation check complete across ${files.length} properties. Public incomplete: ${incompletePublic}; pre-publish drafts: ${draftRecords}`
);

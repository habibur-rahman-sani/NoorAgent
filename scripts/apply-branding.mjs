// Noor Agent ব্র্যান্ডিং প্রয়োগ — upstream Hermes clone-এর উপর চালাতে হয়।
// ব্যবহার: node scripts/apply-branding.mjs <hermes-clone-dir>
// ভেতরের কোডের নাম বদলায় না; শুধু ইউজার যা দেখে তা বদলায়।
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || '.';
const brand = JSON.parse(readFileSync(new URL('../brand.json', import.meta.url), 'utf8'));
const name = brand.productName; // "Noor Agent"

function patch(rel, fn) {
  const p = join(root, rel);
  if (!existsSync(p)) { console.log('বাদ (নেই):', rel); return; }
  const before = readFileSync(p, 'utf8');
  const after = fn(before);
  if (after !== before) { writeFileSync(p, after); console.log('ব্র্যান্ডিং বসেছে:', rel); }
  else console.log('বদল হয়নি:', rel);
}

// 1) Desktop package.json — productName/description/author
patch('apps/desktop/package.json', (s) => {
  const j = JSON.parse(s);
  j.productName = name;
  j.description = 'Noor Agent — personalized AI assistant';
  j.author = 'Noor Agent';
  return JSON.stringify(j, null, 2) + '\n';
});

// 2) Product identity — display নাম (window title, app নাম)
patch('apps/desktop/product-identity.cjs', (s) =>
  s
    .replaceAll("display: 'Hermes Agent'", `display: '${name}'`)
    .replaceAll("display: 'Hermes Light'", `display: '${name} Light'`)
    .replaceAll("display: 'Hermes'", `display: '${name}'`)
);

// 3) Window title
patch('apps/desktop/index.html', (s) =>
  s.replace(/<title>[^<]*<\/title>/, `<title>${name}</title>`)
);

console.log('শেষ। LICENSE-এর কপিরাইট নোটিশ অপরিবর্তিত রাখা হয়েছে।');

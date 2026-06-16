// Pre-processes the two source manuscripts into src/data/letters-full.json.
// We deliberately parse ONLY the letter sections (## Scrisoarea / ## Letter),
// dropping the foreword and any framing prose — the website must contain no
// reference to Seneca or any named philosopher.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = join(__dirname, '..', 'src', 'data', 'source');

const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];

// Parse a manuscript into a map keyed by roman numeral.
function parse(file, headingWord) {
  const text = readFileSync(join(srcDir, file), 'utf8');
  const lines = text.split(/\r?\n/);
  // Heading like "## Scrisoarea VIII. Despre mânie" or "## Letter VIII. On Anger"
  const headRe = new RegExp(`^##\\s+${headingWord}\\s+([IVXLC]+)\\.\\s*(.*)$`);
  const result = {};
  let current = null;
  let buf = [];

  const flush = () => {
    if (!current) return;
    // Body = paragraphs before the first blockquote (practice/maxim live in JSON).
    const paragraphs = [];
    for (const raw of buf) {
      const line = raw.trim();
      if (line.startsWith('>')) break;      // reached practice/maxim — stop
      if (line.startsWith('#')) continue;   // safety: skip stray headings
      if (line === '') continue;
      paragraphs.push(line);
    }
    result[current.n] = { n: current.n, title: current.title.trim(), body: paragraphs };
    current = null;
    buf = [];
  };

  for (const line of lines) {
    const m = line.match(headRe);
    if (m) {
      flush();
      current = { n: m[1], title: m[2] };
      buf = [];
      continue;
    }
    // Stop a letter when a new top-level book/section starts before the next letter
    if (current && /^#\s+/.test(line)) { flush(); continue; }
    if (current) buf.push(line);
  }
  flush();
  return result;
}

const ro = parse('ARMONIA_text-sursa_pentru-traduceri.md', 'Scrisoarea');
const en = parse('HARMONY_text-source_for-translations.md', 'Letter');

const out = ROMAN.map((n) => ({
  n,
  title_ro: ro[n]?.title ?? '',
  title_en: en[n]?.title ?? '',
  body_ro: ro[n]?.body ?? [],
  body_en: en[n]?.body ?? [],
}));

const missing = out.filter((l) => l.body_ro.length === 0 || l.body_en.length === 0);
if (missing.length) {
  console.warn('WARN: missing bodies for letters:', missing.map((l) => l.n).join(', '));
}

// Guard: the published site must never mention Seneca/Lucilius.
const blob = JSON.stringify(out).toLowerCase();
for (const banned of ['seneca', 'lucilius']) {
  if (blob.includes(banned)) {
    throw new Error(`Banned reference "${banned}" leaked into letters-full.json`);
  }
}

writeFileSync(
  join(__dirname, '..', 'src', 'data', 'letters-full.json'),
  JSON.stringify(out, null, 2),
  'utf8'
);
console.log(`Wrote letters-full.json with ${out.length} letters (${out.reduce((a,l)=>a+l.body_ro.length,0)} RO paragraphs).`);

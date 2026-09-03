/**
 * ARMONIA — generează pagini reale pentru fiecare scrisoare.
 * ----------------------------------------------------------
 * Rulează DUPĂ `vite build`, peste folderul dist/.
 *
 * De ce există: site-ul e o singură pagină care se rescrie din JavaScript.
 * Pe GitHub Pages, o adresă ca /scrisoare/XIV nu există ca fișier, deci
 * serverul răspunde 404, iar Google refuză să indexeze o adresă care
 * răspunde așa. Scriptul ăsta scrie câte un fișier real pentru fiecare
 * scrisoare, cu titlul, descrierea și textul ei înăuntru. Adresa răspunde
 * 200, iar motoarele care nu execută JavaScript (Bing, asistenții AI)
 * văd conținutul direct.
 *
 * Scrie și sitemap.xml, ca lista de adrese să nu poată rămâne în urmă.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = (process.env.SITE_URL || 'https://yourfinestform.com').replace(/\/$/, '');

// Dacă build-ul e pentru un subfolder (BASE_PATH), nu prerandăm — n-are sens.
const BASE = process.env.BASE_PATH ?? '/';
if (BASE !== '/') {
  console.log(`[prerender] BASE_PATH=${BASE} — sar peste prerandare.`);
  process.exit(0);
}

const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

let letters, full;
try {
  letters = readJson('src/data/site_content.json').letters || [];
  full = readJson('src/data/letters-full.json') || [];
} catch (err) {
  console.error('[prerender] Nu am putut citi datele:', err.message);
  process.exit(1);
}
if (!letters.length) {
  console.error('[prerender] Nicio scrisoare în site_content.json. Opresc.');
  process.exit(1);
}

const shellPath = join(DIST, 'index.html');
if (!existsSync(shellPath)) {
  console.error('[prerender] Lipsește dist/index.html. Rulează întâi vite build.');
  process.exit(1);
}
const shell = readFileSync(shellPath, 'utf8');

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const clamp = (s = '', max = 155) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.—-]$/, '') + '…';
};

/** Scoate din shell titlul, descrierea și meta-urile sociale, ca să le rescriem. */
function stripHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*>/gi, '')
    .replace(/<meta\b[^>]*\bproperty\s*=\s*["']og:[^"']*["'][^>]*>/gi, '')
    .replace(/<meta\b[^>]*\bname\s*=\s*["']twitter:[^"']*["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*\brel\s*=\s*["']alternate["'][^>]*>/gi, '')
    .replace(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
}

function headBlock({ lang, title, desc, canonical, alts, type, jsonld }) {
  const L = [];
  L.push(`<title>${esc(title)}</title>`);
  L.push(`<meta name="description" content="${esc(desc)}" />`);
  L.push(`<link rel="canonical" href="${canonical}" />`);
  for (const a of alts) L.push(`<link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`);
  L.push(`<meta property="og:site_name" content="ARMONIA" />`);
  L.push(`<meta property="og:type" content="${type}" />`);
  L.push(`<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'ro_RO'}" />`);
  L.push(`<meta property="og:title" content="${esc(title)}" />`);
  L.push(`<meta property="og:description" content="${esc(desc)}" />`);
  L.push(`<meta property="og:url" content="${canonical}" />`);
  L.push(`<meta property="og:image" content="${SITE}/og-image.png" />`);
  L.push(`<meta property="og:image:width" content="1200" />`);
  L.push(`<meta property="og:image:height" content="630" />`);
  L.push(`<meta name="twitter:card" content="summary_large_image" />`);
  L.push(`<meta name="twitter:title" content="${esc(title)}" />`);
  L.push(`<meta name="twitter:description" content="${esc(desc)}" />`);
  L.push(`<meta name="twitter:image" content="${SITE}/og-image.png" />`);
  if (jsonld) {
    L.push(`<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`);
  }
  return L.join('\n    ');
}

/** Textul care se vede fără JavaScript. React îl înlocuiește la pornire. */
function seoBody(parts) {
  const wrap =
    'background:#F4ECDD;min-height:100vh;color:#2B2420;' +
    'font-family:Georgia,serif;line-height:1.7';
  const style = 'max-width:42rem;margin:0 auto;padding:3rem 1.5rem';
  const inner = parts.join('\n        ');
  return (
    `<div id="root"><div style="${wrap}">\n      <article style="${style}">\n        ` +
    `${inner}\n      </article>\n    </div></div>`
  );
}

function writePage(relDir, html) {
  const dir = relDir ? join(DIST, relDir) : DIST;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html, 'utf8');
}

function buildPage({ lang, title, desc, canonical, alts, type, jsonld, bodyParts }) {
  let html = stripHead(shell);
  html = html.replace(/<html([^>]*)\blang\s*=\s*["'][^"']*["']/i, `<html$1lang="${lang}"`);
  html = html.replace(/<\/head>/i, `  ${headBlock({ lang, title, desc, canonical, alts, type, jsonld })}\n  </head>`);
  html = html.replace(/<div\s+id=["']root["']\s*>\s*<\/div>/i, seoBody(bodyParts));
  return html;
}

const fullBy = new Map(full.map((f) => [f.n, f]));
const urls = [];
let made = 0;

for (const l of letters) {
  const f = fullBy.get(l.n) || {};
  for (const lang of ['ro', 'en']) {
    const seg = lang === 'ro' ? 'scrisoare' : 'letter';
    const other = lang === 'ro' ? 'letter' : 'scrisoare';
    const dir = `${seg}/${l.n}`;
    const canonical = `${SITE}/${dir}/`;
    const altHref = `${SITE}/${other}/${l.n}/`;

    const title = lang === 'ro' ? l.title_ro : l.title_en;
    const maxim = lang === 'ro' ? l.maxim_ro : l.maxim_en;
    const practice = lang === 'ro' ? l.practice_ro : l.practice_en;
    const body = (lang === 'ro' ? f.body_ro : f.body_en) || [];
    if (!title) continue;

    const label = lang === 'ro' ? `Scrisoarea ${l.n}` : `Letter ${l.n}`;
    const pageTitle = `${title} · ARMONIA`;
    const desc = clamp(maxim || body[0] || title);

    const parts = [
      `<p style="letter-spacing:.12em;font-size:.75rem;text-transform:uppercase;opacity:.6">${esc(label)}</p>`,
      `<h1>${esc(title)}</h1>`,
    ];
    if (maxim) parts.push(`<blockquote><p>${esc(maxim)}</p></blockquote>`);
    for (const p of body) parts.push(`<p>${esc(p)}</p>`);
    if (practice) {
      parts.push(`<h2>${lang === 'ro' ? 'Practica' : 'The practice'}</h2>`);
      parts.push(`<p>${esc(practice)}</p>`);
    }
    parts.push(
      `<p><a href="${SITE}/">${lang === 'ro' ? 'Toate scrisorile' : 'All letters'}</a></p>`
    );

    const jsonld = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      inLanguage: lang,
      url: canonical,
      author: { '@type': 'Person', name: 'Alin-Dragoș' },
      publisher: { '@type': 'Organization', name: 'Focul care cunoaște' },
      isPartOf: { '@type': 'Book', name: 'ARMONIA', url: `${SITE}/` },
    };

    const alts = [
      { lang: 'ro', href: lang === 'ro' ? canonical : altHref },
      { lang: 'en', href: lang === 'en' ? canonical : altHref },
      { lang: 'x-default', href: lang === 'ro' ? canonical : altHref },
    ];

    writePage(dir, buildPage({ lang, title: pageTitle, desc, canonical, alts, type: 'article', jsonld, bodyParts: parts }));
    urls.push({ loc: canonical, pri: lang === 'ro' ? '0.8' : '0.7', alts });
    made++;
  }
}

// ---- pagina principală: doar capul, corpul rămâne cum îl face aplicația ----
{
  const title = 'ARMONIA — Scrisori despre cea mai bună formă a ta';
  const desc =
    'Douăzeci și una de scrisori scurte, fiecare cu o practică și un aforism. ' +
    'Soluții filozofice pentru viața de zi cu zi, de Alin-Dragoș.';
  const canonical = `${SITE}/`;
  let html = stripHead(shell);
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'ARMONIA',
    alternateName: 'HARMONY',
    url: canonical,
    inLanguage: ['ro', 'en'],
    numberOfPages: 21,
    author: { '@type': 'Person', name: 'Alin-Dragoș' },
    publisher: { '@type': 'Organization', name: 'Focul care cunoaște' },
    description: desc,
  };
  html = html.replace(
    /<\/head>/i,
    `  ${headBlock({
      lang: 'ro',
      title,
      desc,
      canonical,
      alts: [{ lang: 'x-default', href: canonical }],
      type: 'book',
      jsonld,
    })}\n  </head>`
  );
  writeFileSync(shellPath, html, 'utf8');
  urls.unshift({ loc: canonical, pri: '1.0', alts: [] });
}

// ---- sitemap ----
const today = new Date().toISOString().slice(0, 10);
const sm = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
];
for (const u of urls) {
  sm.push('  <url>');
  sm.push(`    <loc>${u.loc}</loc>`);
  sm.push(`    <lastmod>${today}</lastmod>`);
  sm.push(`    <priority>${u.pri}</priority>`);
  for (const a of u.alts) {
    sm.push(`    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>`);
  }
  sm.push('  </url>');
}
sm.push('</urlset>');
writeFileSync(join(DIST, 'sitemap.xml'), sm.join('\n') + '\n', 'utf8');

console.log(`[prerender] ${made} pagini de scrisori + pagina principală. Sitemap: ${urls.length} adrese.`);

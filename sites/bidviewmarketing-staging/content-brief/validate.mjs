// Validates src/data/pages/**/*.json against the content brief.
// Run from the site folder: node content-brief/validate.mjs [--group law] [--strict]
// Exit 1 on any error. Missing pages are errors only with --strict.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = join(root, 'src', 'data', 'pages');
const siteMap = JSON.parse(readFileSync(join(root, 'src', 'data', 'site-map.json'), 'utf8'));
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const groupArg = args.includes('--group') ? args[args.indexOf('--group') + 1] : null;

const CORE = ['/', '/marketing-audit/', '/free-tools/', '/results/', '/insights/', '/about/', '/contact-us/'];
const validPaths = new Set([...siteMap.map((p) => p.path), ...CORE]);
const byPath = new Map(siteMap.map((p) => [p.path, p]));

const BANNED = [
  'leverage', 'synergy', 'streamline', 'empower', 'holistic', 'game-changer', 'game changer', 'unlock',
  'best-in-class', 'cutting-edge', 'cutting edge', 'next-level', 'next level', 'dive deep', 'deep dive',
  'circle back', 'low-hanging fruit', 'move the needle', 'moves the needle', 'thought leader', 'world-class',
  'unleash', 'transformative', 'revolutionary', 'paradigm', 'journey', 'seamless', 'robust', 'elevate',
  'supercharge', 'skyrocket', 'dominate', 'domination', 'crush', 'landscape', 'realm', 'tapestry', 'delve',
  'navigate', 'navigating', 'harness', 'foster', 'bespoke', 'tailored', 'cookie-cutter', 'one-size-fits-all',
  "in today's", 'ever-evolving', 'fast-paced', 'digital age', 'look no further', 'stand out from the crowd',
  'to the next level', 'amazing', 'incredible', 'powerful', 'stunning', 'top-notch', 'results-driven',
  'data-driven', "here's the thing", "it's worth noting", "let's dive in", 'the truth is', 'the reality is',
  "let's be honest", 'picture this', 'when it comes to',
];
const MEDICAL_GROUPS = new Set(['healthcare', 'dental', 'healthcare-fields', 'audiology']);

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : f.endsWith('.json') ? [f] : [];
  });
}
const fileForPath = (p, kind) => {
  const parts = p.split('/').filter(Boolean);
  return kind === 'hub'
    ? join(pagesDir, ...parts, 'index.json')
    : join(pagesDir, ...parts.slice(0, -1), parts.at(-1) + '.json');
};

const errors = [];
const warn = [];
const err = (file, msg) => errors.push(`${file.replace(root, '').replace(/\\/g, '/')}: ${msg}`);

function textsOf(page) {
  const out = [page.title, page.metaDescription, page.h1, page.eyebrow, ...(page.intro || [])];
  for (const s of page.sections || []) {
    out.push(s.h2, ...(s.body || []), ...(s.bullets || []), ...(s.after || []));
    for (const a of s.accordion || []) out.push(a.title, ...(a.body || []), ...(a.bullets || []));
  }
  for (const f of page.faq || []) out.push(f.q, f.a);
  return out.filter((x) => typeof x === 'string');
}

const seenParas = new Map();
let checked = 0;
for (const entry of siteMap) {
  if (groupArg && entry.group !== groupArg) continue;
  const file = fileForPath(entry.path, entry.kind);
  if (!existsSync(file)) {
    if (strict) err(file, 'missing page file');
    continue;
  }
  let page;
  try {
    page = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    err(file, `invalid JSON: ${e.message}`);
    continue;
  }
  checked++;
  if (page.path !== entry.path) err(file, `path must be ${entry.path}`);
  for (const k of ['eyebrow', 'title', 'metaDescription', 'h1']) {
    if (typeof page[k] !== 'string' || !page[k].trim()) err(file, `missing ${k}`);
  }
  if (page.title && page.title.length > 65) err(file, `title is ${page.title.length} chars (max 65)`);
  if (page.metaDescription && (page.metaDescription.length < 110 || page.metaDescription.length > 160))
    err(file, `metaDescription is ${page.metaDescription.length} chars (110 to 160)`);
  if (!Array.isArray(page.intro) || page.intro.length < 1) err(file, 'intro needs at least 1 paragraph');
  if (!Array.isArray(page.sections) || page.sections.length < 3) err(file, 'needs at least 3 sections');
  if (!Array.isArray(page.faq) || page.faq.length < 2) err(file, 'needs at least 2 faq items');
  if (!Array.isArray(page.related) || page.related.length < 3) err(file, 'needs at least 3 related paths');
  for (const r of page.related || []) {
    if (!validPaths.has(r)) err(file, `related path not in site map: ${r}`);
    if (r === entry.path) err(file, 'related contains the page itself');
  }
  let accordions = 0;
  for (const s of page.sections || []) {
    if (!s.h2 || !Array.isArray(s.body)) err(file, `section needs h2 and body: ${JSON.stringify(s.h2)}`);
    if (s.accordion) accordions++;
  }
  if (accordions > 1) err(file, 'more than one accordion section');

  const texts = textsOf(page);
  const all = texts.join('\n');
  const words = all.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const min = entry.kind === 'article' ? 700 : 500;
  if (words < min) err(file, `only ${words} words (min ${min})`);
  if (words > 1500) warn.push(`${entry.path}: ${words} words`);

  if (/[—–]|--/.test(all)) err(file, 'contains an em dash, en dash, or --');
  if (/!/.test(all.replace(/<[^>]+>/g, ''))) err(file, 'contains an exclamation mark');
  if (/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(all)) err(file, 'contains emoji');
  if (/\*\*|\]\(|^#+ /m.test(all)) err(file, 'contains Markdown');
  const lower = all.toLowerCase().replace(/’/g, "'");
  for (const b of BANNED) {
    const re = new RegExp(`(^|[^a-z])${b.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}(s|d|ed|ing)?([^a-z]|$)`);
    if (re.test(lower)) err(file, `banned word or phrase: "${b}"`);
  }
  // Tags: only b, i, a[href=/internal/]
  for (const m of all.matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    if (!['b', 'i', 'a'].includes(tag)) err(file, `tag not allowed: <${tag}>`);
  }
  for (const m of all.matchAll(/<a\s+href="([^"]*)"/g)) {
    if (!validPaths.has(m[1])) err(file, `link target not in site map: ${m[1]}`);
  }
  for (const f of page.faq || []) if (/<[^>]+>/.test(f.a || '')) err(file, 'faq answer contains HTML');
  // Invented numbers: percentages and dollar figures are never allowed.
  const plain = all.replace(/<[^>]+>/g, ' ');
  if (/\d\s?%|\bpercent\b/i.test(plain)) err(file, 'contains a percentage (no statistics allowed)');
  if (/\$\s?\d/.test(plain)) err(file, 'contains a dollar figure (no prices allowed)');
  if (/\b170\b/.test(plain) && !MEDICAL_GROUPS.has(entry.group) && !/insights/.test(entry.group))
    err(file, 'uses the 170 medical practices figure on a non-medical page');
  if (/\b(13|thirteen|7|seven)[- ]person\b/i.test(plain)) err(file, 'states a team size');
  if (/\bnot [a-z]+\.\s*$/im.test('')) {/* placeholder */}
  // Rhetorical questions in body (articles may use questions in h2 only).
  for (const s of page.sections || []) {
    for (const t of [...(s.body || []), ...(s.after || []), ...(page.intro || [])]) {
      if (/\?/.test(t.replace(/<[^>]+>/g, '')) && !/["“].*\?.*["”]/.test(t)) {
        err(file, `rhetorical question in body: "${t.slice(0, 70)}"`);
        break;
      }
    }
  }
  // Cross-page duplicate paragraphs.
  for (const t of texts) {
    if (t.length < 120) continue;
    const key = t.toLowerCase().replace(/[^a-z ]/g, '').slice(0, 140);
    if (seenParas.has(key) && seenParas.get(key) !== entry.path)
      err(file, `paragraph repeats one in ${seenParas.get(key)}: "${t.slice(0, 60)}"`);
    else seenParas.set(key, entry.path);
  }
}

// Files that do not belong to any site-map entry.
const expected = new Set(siteMap.map((e) => fileForPath(e.path, e.kind)));
for (const f of walk(pagesDir)) if (!expected.has(f)) err(f, 'file does not match any site-map path');

for (const w of warn) console.log('warn ' + w);
if (errors.length) {
  console.log(errors.join('\n'));
  console.log(`\n${errors.length} error(s) in ${checked} page file(s).`);
  process.exit(1);
}
console.log(`OK: ${checked} page file(s) pass.`);

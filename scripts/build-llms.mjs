#!/usr/bin/env node
// Generates llms.txt and README.md from demos.json.
// Both outputs are generated: edit demos.json (or the DOCS/NOTES below), then run
//   npm run build:llms
// demos.json fields used: title, href, desc, category, featured, optional, tags ("legacy").
// An entry goes to "Optional" when it has `"optional": true` or the "legacy" tag.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://videoengager.github.io';
const DOCS_BASE = `${SITE}/videoengager.widget`;
const REPO = 'https://github.com/VideoEngager/videoengager.github.io';
// GitHub file view: readable by browser-based fetchers (e.g. Gemini) that cannot open raw .md/.js files.
const BLOB = `${REPO}/blob/master`;

const TITLE = 'VideoEngager';
const SUMMARY = 'Video, screen share and co-browse (web, iOS, Android) for contact centers on Genesys Cloud, Salesforce and other platforms via the Core SDK.';

// Raw markdown URLs on purpose: the docs site renders client-side, so its #/ routes are empty to fetchers.
const DOCS = [
  ['Core SDK overview', `${DOCS_BASE}/core/README.md`, 'visitor-side integration, start here'],
  ['Core SDK methods', `${DOCS_BASE}/core/api-reference/methods.md`],
  ['Core SDK events', `${DOCS_BASE}/core/api-reference/events.md`],
  ['Core SDK configuration', `${DOCS_BASE}/core/api-reference/configuration.md`],
  ['Genesys authenticated Messenger (beta)', `${DOCS_BASE}/core/genesys-authenticated-messenger.md`],
  ['API reference', 'https://api.videoengager.com', 'REST API, sessions, scheduling'],
  ['Help center', 'https://help.videoengager.com', 'setup guides, supported browsers'],
];

const OPTIONAL_DOCS = [
  ['Genesys Messenger Provider SDK', `${DOCS_BASE}/sdk-v2/intro.md`],
];

const NOTES = [
  'New visitor-side integrations use the Core SDK. The Widget Hub is deprecated; do not start new work on it.',
  'Keep the Partner Access Key (PAK) on your backend. The examples call the API from the browser only to show the pattern.',
  'Production hosts: videome.leadsecure.com (US), videome.videoengager.eu (EU), uae.leadsecure.com (UAE).',
  'Each example below links its README (setup and configuration) where one exists, followed by the live demo URL. "On GitHub" links show the README and source files as GitHub pages, for tools that cannot fetch raw .md or .js files.',
];

const demos = JSON.parse(fs.readFileSync(path.join(ROOT, 'demos.json'), 'utf8'));

// Only files committed to git are published, so only those are linked.
let tracked;
try {
  tracked = new Set(execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean));
} catch {
  tracked = null; // no git: fall back to what is on disk
}
const isPublished = (rel) => (tracked ? tracked.has(rel) : fs.existsSync(path.join(ROOT, rel)));

// Nearest published README.md between the demo's folder and examples/ (exclusive).
function findReadme(href) {
  const p = new URL(href, SITE).pathname.replace(/^\/+/, '');
  let dir = p.endsWith('/') ? p.slice(0, -1) : (path.extname(p) ? path.dirname(p) : p);
  while (dir && dir !== '.' && dir !== 'examples') {
    const rel = `${dir}/README.md`;
    if (isPublished(rel)) return rel;
    dir = path.dirname(dir);
  }
  return null;
}

// The demo's entry page plus the local scripts it loads (the integration code), if published.
function findSources(href) {
  const p = new URL(href, SITE).pathname.replace(/^\/+/, '');
  const page = p.endsWith('/') ? `${p}index.html` : (path.extname(p) ? p : `${p}/index.html`);
  if (!isPublished(page)) return [];
  const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*\ssrc=["']([^"']+)["']/gi)]
    .map((m) => m[1].split(/[?#]/)[0])
    .filter((src) => src && !/^([a-z]+:)?\/\//i.test(src))
    .map((src) => path.posix.normalize(src.startsWith('/') ? src.slice(1) : path.posix.join(path.posix.dirname(page), src)))
    .filter(isPublished);
  return [page, ...new Set(scripts)];
}

const items = demos.map((d) => ({
  ...d,
  live: new URL(d.href, SITE).href,
  readme: findReadme(d.href),
  sources: findSources(d.href),
  isOptional: d.optional === true || (d.tags || []).includes('legacy'),
}));

const featured = items.filter((d) => d.featured && !d.isOptional);
const optional = items.filter((d) => d.isOptional);
const byCategory = new Map();
for (const d of items) {
  if ((d.featured && !d.isOptional) || d.isOptional) continue;
  if (!byCategory.has(d.category)) byCategory.set(d.category, []);
  byCategory.get(d.category).push(d);
}

const sentence = (s) => { s = (s || '').trim(); return s && !/[.!?]$/.test(s) ? s + '.' : s; };

// ---- llms.txt ----
const onGitHub = (d) => {
  const files = [d.readme, ...d.sources].filter(Boolean);
  return files.length ? ` On GitHub: ${files.map((f) => `[${path.posix.basename(f)}](${BLOB}/${f})`).join(', ')}.` : '';
};
const llmItem = (d) => (d.readme
  ? `- [${d.title}](${SITE}/${d.readme}): ${sentence(d.desc)} Live demo: ${d.live}`
  : `- [${d.title}](${d.live}): ${sentence(d.desc)}`) + onGitHub(d);
const docItem = ([t, u, n]) => `- [${t}](${u})${n ? `: ${n}` : ''}`;

const llms = [
  `# ${TITLE}`, '',
  `> ${SUMMARY}`, '',
  ...NOTES.map((n) => `- ${n}`), '',
  '## Docs', ...DOCS.map(docItem), '',
  '## Start here', ...featured.map(llmItem), '',
  ...[...byCategory].flatMap(([cat, list]) => [`## ${cat}`, ...list.map(llmItem), '']),
  '## Optional', ...OPTIONAL_DOCS.map(docItem), ...optional.map(llmItem), '',
].join('\n');

// ---- README.md (GitHub-facing; relative README links render in the repo browser) ----
// Humans get the rendered docs page (docsify route) instead of the raw markdown.
const humanUrl = (u) => (u.startsWith(DOCS_BASE + '/') && u.endsWith('.md') ? `${DOCS_BASE}/#/${u.slice(DOCS_BASE.length + 1, -3)}` : u);
const mdDocItem = ([t, u, n]) => docItem([t, humanUrl(u), n]);
const mdItem = (d) => `- [${d.title}](${d.live}) — ${sentence(d.desc)}${d.readme ? ` ([README](${d.readme}))` : ''}`;

const readme = [
  '<!-- Generated from demos.json by scripts/build-llms.mjs. Do not edit by hand: edit demos.json and run `npm run build:llms`. -->',
  `# ${TITLE} demos and examples`, '',
  SUMMARY, '',
  `Browse them all at **${SITE}**. For AI coding assistants there is a machine-readable index at [llms.txt](${SITE}/llms.txt).`, '',
  '## Docs', ...DOCS.map(mdDocItem), '',
  '## Start here', ...featured.map(mdItem), '',
  ...[...byCategory].flatMap(([cat, list]) => [`## ${cat}`, ...list.map(mdItem), '']),
  ...(optional.length ? ['## Legacy and other', ...optional.map(mdItem), ''] : []),
  '## Adding an example', '',
  '1. Put it under `examples/<name>/` with an `index.html` and a `README.md` (setup and configuration).',
  '2. Add an entry to `demos.json` (`title`, `href`, `desc`, `category`, `tags`, optional `featured`).',
  '3. Run `npm run build:llms` and commit `demos.json`, `llms.txt` and `README.md` together.', '',
  `Repository: ${REPO}`, '',
].join('\n');

fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);
fs.writeFileSync(path.join(ROOT, 'README.md'), readme);
const noReadme = items.filter((d) => !d.readme).map((d) => d.title);
console.log(`llms.txt + README.md: ${items.length} demos, ${featured.length} featured, ${optional.length} optional, ${items.length - noReadme.length} with README`);
if (noReadme.length) console.log('No README (linked to live page only):\n  ' + noReadme.join('\n  '));

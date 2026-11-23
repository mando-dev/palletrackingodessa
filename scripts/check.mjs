// Post-build checks from the playbook: one H1, title <= 60, meta <= 155,
// canonical ends in "/", every internal link ends in "/" and resolves.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) pages.push(p);
  }
})(dist);

let errors = 0;
const fail = (page, msg) => { errors++; console.log(`FAIL ${page}: ${msg}`); };
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

for (const file of pages) {
  const rel = '/' + path.relative(dist, file).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const meta = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (!title || title.length > 60) fail(rel, `title length ${title.length}: ${title}`);
  if (!meta || meta.length > 155) fail(rel, `meta length ${meta.length}`);
  if (h1s !== 1) fail(rel, `${h1s} h1 tags`);
  if (!canon.endsWith('/')) fail(rel, `canonical without trailing slash: ${canon}`);
  if ((html.match(/application\/ld\+json/g) || []).length !== 1) fail(rel, 'expected exactly one JSON-LD graph');
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = m[1];
    if (/\.[a-z0-9]+$/i.test(href)) continue; // files
    if (!href.endsWith('/')) fail(rel, `internal link without trailing slash: ${href}`);
    else if (!existsSync(path.join(dist, href, 'index.html'))) fail(rel, `broken internal link: ${href}`);
  }
}
console.log(`${pages.length} pages checked, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);

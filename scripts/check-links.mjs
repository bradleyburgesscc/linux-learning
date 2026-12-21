// Checks every internal link in the built site (dist/) resolves to a real file.
// Usage: npm run build && npm run check-links
import fs from 'node:fs'; import path from 'node:path';
const dist = process.argv[2], base = '/linux-learning/';
const files = []; (function walk(d){ for (const f of fs.readdirSync(d)) { const p=path.join(d,f); fs.statSync(p).isDirectory()?walk(p):p.endsWith('.html')&&files.push(p);} })(dist);
let bad = 0;
for (const f of files) {
  const pageUrl = new URL(base + path.relative(dist, f).replace(/index\.html$/, ''), 'http://x');
  const html = fs.readFileSync(f, 'utf8');
  for (const [, href] of html.matchAll(/href="([^"#]+)/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const u = new URL(href, pageUrl);
    if (!u.pathname.startsWith(base)) { console.log('OUTSIDE BASE', f, href); bad++; continue; }
    let rel = decodeURIComponent(u.pathname.slice(base.length));
    const cands = [rel, path.join(rel, 'index.html'), rel + '.html'];
    if (!cands.some(c => fs.existsSync(path.join(dist, c)) && fs.statSync(path.join(dist, c)).isFile())) { console.log('BROKEN', path.relative(dist,f), '->', href); bad++; }
  }
}
console.log(files.length, 'pages checked,', bad, 'problems');

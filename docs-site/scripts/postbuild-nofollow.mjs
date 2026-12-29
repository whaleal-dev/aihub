/** Post-build: add rel="noopener noreferrer nofollow" to external anchors in static HTML. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath 处理 Windows 盘符（new URL(...).pathname 会得到 "/D:/..."，
// 交给 path.resolve 会拼成 "D:\D:\..." 导致 postbuild 在 Windows 下 ENOENT）。
const BUILD_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'build');
const REQUIRED = ['noopener', 'noreferrer', 'nofollow'];

function isOwnDomain(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === 'whaleal.com' || host.endsWith('.whaleal.com');
  } catch {
    return true;
  }
}

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const p = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(p) : entry.name.endsWith('.html') ? [p] : [];
  });
}

let files = 0;
let anchors = 0;
for (const file of walk(BUILD_DIR)) {
  const html = fs.readFileSync(file, 'utf8');
  const next = html.replace(/<a\b[^>]*>/gi, (tag) => {
    const m = /\bhref=["'](https?:\/\/[^"']+)["']/i.exec(tag);
    if (!m || isOwnDomain(m[1])) return tag;
    anchors += 1;
    const relMatch = /\brel=["']([^"']*)["']/i.exec(tag);
    const tokens = new Set((relMatch ? relMatch[1] : '').toLowerCase().split(/\s+/).filter(Boolean));
    for (const t of REQUIRED) tokens.add(t);
    const rel = [...tokens].join(' ');
    if (relMatch) {
      return tag.slice(0, relMatch.index) + `rel="${rel}"` + tag.slice(relMatch.index + relMatch[0].length);
    }
    return tag.slice(0, -1) + ` rel="${rel}">`;
  });
  if (next !== html) {
    fs.writeFileSync(file, next, 'utf8');
    files += 1;
  }
}
console.log(`[postbuild-nofollow] updated ${anchors} external anchors in ${files} HTML files`);

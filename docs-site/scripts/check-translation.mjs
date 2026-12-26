// aihub 英文站译文进度体检（报告型，不阻断 CI）
// 用法：在 docs-site/ 下运行 `node scripts/check-translation.mjs`
// 判据：i18n/en/docusaurus-plugin-content-docs/current/**/*.md 为译文，
//       TRANSLATION_GLOSSARY.md 是术语真源；纯英文 = 正文 + frontmatter 均无 CJK。
import fs from 'node:fs';
import path from 'node:path';

const base = path.join(process.cwd(), 'i18n', 'en', 'docusaurus-plugin-content-docs', 'current');
if (!fs.existsSync(base)) {
  console.error('ERROR: run this from docs-site/ (i18n/en/... not found)');
  process.exit(2);
}

const CJK = /[\u4e00-\u9fff]/;
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.md')) files.push(p);
  }
})(base);

const done = [];
const pending = [];
for (const p of files) {
  // 统一 CRLF → LF，避免 Windows 换行把「字符数」抬高、与台账/Python 统计不一致
  const s = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const rel = path.relative(base, p).split(path.sep).join('/');
  const fm = s.match(/^---\s*\n([\s\S]*?)\n---/);
  const title = fm ? (fm[1].match(/^title:\s*(.*)$/m) || [])[1] || '' : '';
  const desc = fm ? (fm[1].match(/^description:\s*(.*)$/m) || [])[1] || '' : '';
  const row = {rel, chars: s.length, zhTitle: CJK.test(title), zhDesc: CJK.test(desc)};
  (CJK.test(s) ? pending : done).push(row);
}

const sum = (a) => a.reduce((n, r) => n + r.chars, 0);
console.log('译文总数=%d 纯英文=%d 含中文=%d 英文字符=%d 待译字符=%d',
  files.length, done.length, pending.length, sum(done), sum(pending));
console.log('frontmatter 仍为中文: title=%d description=%d',
  files.length && [...done, ...pending].filter(r => r.zhTitle).length,
  files.length && [...done, ...pending].filter(r => r.zhDesc).length);

// 待译按字符均分 4 批，便于排期（短页优先）
pending.sort((a, b) => a.chars - b.chars);
const batches = 4;
const quota = sum(pending) / batches;
let acc = 0, n = 1, cur = [];
for (const r of pending) {
  cur.push(r); acc += r.chars;
  if (acc >= quota && n < batches) {
    console.log('  批次%d: %d 篇 %d 字符', n, cur.length, acc);
    n++; cur = []; acc = 0;
  }
}
if (cur.length) console.log('  批次%d: %d 篇 %d 字符', n, cur.length, acc);
if (pending.length) console.log('下一批最短 5 篇: %s', pending.slice(0, 5).map(r => r.rel).join(', '));

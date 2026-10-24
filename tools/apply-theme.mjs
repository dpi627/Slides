#!/usr/bin/env node
// 把主題檔整塊換進簡報的 THEME 區塊（/* THEME:BEGIN … */ 到 /* THEME:END */）。
//
//   node tools/apply-theme.mjs --list                          列出每份簡報目前的主題名稱
//   node tools/apply-theme.mjs doc/_theme/cis.css              套用到 pub/ 底下所有簡報與入口頁 pub/index.html
//   node tools/apply-theme.mjs doc/_theme/cis.css pub/a/index.html pub/b/index.html
//   加 --dry 只顯示會改哪些檔案
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const BLOCK = /\/\* THEME:BEGIN[\s\S]*?\/\* THEME:END \*\//;
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const list = args.includes('--list');
const files = args.filter(a => !a.startsWith('--'));

async function allDecks() {
  const out = [];
  for (const d of await readdir('pub', { withFileTypes: true })) {
    const f = path.join('pub', d.name, 'index.html');
    if (d.isDirectory() && existsSync(f)) out.push(f);
  }
  if (existsSync('pub/index.html')) out.push(path.join('pub', 'index.html')); // 入口頁
  return out;
}
const nameOf = block => /THEME:BEGIN\s+([\w.-]+)/.exec(block)?.[1] ?? '(未命名)';

if (list) {
  for (const f of files.length ? files : await allDecks()) {
    const m = BLOCK.exec(await readFile(f, 'utf8'));
    console.log(`${f}\t${m ? nameOf(m[0]) : '沒有 THEME 區塊'}`);
  }
  process.exit(0);
}

const [themeFile, ...targets] = files;
if (!themeFile || !existsSync(themeFile)) {
  console.error('用法：node tools/apply-theme.mjs <theme.css> [pub/<slug>/index.html …] [--dry]');
  process.exit(2);
}
const theme = (await readFile(themeFile, 'utf8')).trim();
if (!BLOCK.test(theme)) {
  console.error(`${themeFile} 必須以 /* THEME:BEGIN <名稱> 開頭、/* THEME:END */ 結尾。`);
  process.exit(2);
}
const block = BLOCK.exec(theme)[0];
let failed = 0;
for (const f of targets.length ? targets : await allDecks()) {
  const html = await readFile(f, 'utf8');
  if (!BLOCK.test(html)) { console.error(`略過 ${f}：沒有 THEME 區塊`); failed++; continue; }
  const next = html.replace(BLOCK, () => block);
  if (next === html) { console.log(`未變更 ${f}`); continue; }
  if (!dry) await writeFile(f, next);
  console.log(`${dry ? '將套用' : '已套用'} ${nameOf(block)} → ${f}`);
}
process.exit(failed ? 1 : 0);

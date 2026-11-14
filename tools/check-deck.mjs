#!/usr/bin/env node
// 簡報自動檢查：逐段播放、收集 console 錯誤、找出超出舞台或被裁切的元素，輸出每段截圖與總覽圖。
//
//   node tools/check-deck.mjs pub/<slug>/index.html [--out <dir>] [--wait 900] [--only 3,5-7] [--no-shots]
//                                                  [--reduced] [--block-cdn]
//
//   --reduced    模擬作業系統的「減少動態」，確認每段都有靜止的完成畫面
//   --block-cdn  擋掉 cdnjs、jsDelivr 等外部函式庫，確認載入失敗時場景有替代內容
//
// 需要 Playwright：在任一資料夾 `npm i -D playwright` 後，用 PLAYWRIGHT_DIR 指向那個資料夾（含 node_modules），
// 例如 PLAYWRIGHT_DIR=C:/dev/SparkR。結束代碼：0 通過、1 有錯誤、2 執行失敗。
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i < 0 ? def : args[i + 1]; };
const deckPath = args.find(a => a.endsWith('.html'));
if (!deckPath || !existsSync(deckPath)) {
  console.error('用法：node tools/check-deck.mjs pub/<slug>/index.html [--out <dir>] [--wait 900] [--only 3,5-7] [--no-shots]');
  process.exit(2);
}
const slug = path.basename(path.dirname(path.resolve(deckPath)));
const outDir = path.resolve(opt('--out', path.join(os.tmpdir(), 'deck-check', slug)));
const settle = +opt('--wait', 900);
const shots = !args.includes('--no-shots');
const reduced = args.includes('--reduced');
const blockCdn = args.includes('--block-cdn');
const CDN = /^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|cdn\.tailwindcss\.com|code\.jquery\.com)\//;
const only = (() => {
  const v = opt('--only');
  if (!v) return null;
  const set = new Set();
  v.split(',').forEach(p => { const [a, z] = p.split('-').map(Number); for (let k = a; k <= (z ?? a); k++) set.add(k); });
  return set;
})();

function loadPlaywright() {
  const bases = [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean);
  for (const base of bases) {
    try { return createRequire(path.join(path.resolve(base), 'noop.js'))('playwright'); } catch {}
  }
  console.error('找不到 playwright：設定 PLAYWRIGHT_DIR 指向含有 node_modules/playwright 的資料夾。');
  process.exit(2);
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const errors = [], warnings = [];
// 舞台 1600×900 剛好 1:1：寬 = 1600 + 左右 16；高 = 900 + 上下 14 + 間距 10 + 控制列 40
async function deckPage() {
  const p = await browser.newPage({ viewport: { width: 1632, height: 978 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  if (blockCdn) await p.route(CDN, r => r.abort());
  return p;
}
const page = await deckPage();
page.on('console', m => {
  const t = m.type(), text = m.text();
  if (blockCdn && /Failed to load resource|ERR_FAILED/.test(text)) return;
  if (t === 'error') errors.push(`console: ${text}`);
  else if (t === 'warning' && !/GPU stall|WebGL|swiftshader|GroupMarkerNotSet/i.test(text)) warnings.push(`console: ${text}`);
});
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
page.on('requestfailed', r => { if (!(blockCdn && CDN.test(r.url()))) errors.push(`載入失敗: ${r.url()} (${r.failure()?.errorText})`); });

const url = pathToFileURL(path.resolve(deckPath)).href;
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);

const hasApi = await page.evaluate(() => !!window.deck);
if (!hasApi) {
  console.error('這份簡報沒有 window.deck（舊版引擎），只能檢查載入錯誤。');
}
const info = hasApi ? await page.evaluate(() => deck.scenes.map((sc, i) => ({ i, title: sc.dataset.title, beats: deck.beatsOf(sc) }))) : [];

// 在頁面中量測目前場景：超出舞台、文字被裁切、壓到頁尾
const measure = () => {
  const stage = document.getElementById('stage');
  const sr = stage.getBoundingClientRect();
  const s = sr.width / 1600;
  const sc = document.querySelector('.scene.active');
  const out = [];
  const label = el => {
    const parts = [];
    for (let e = el; e && e !== sc && parts.length < 4; e = e.parentElement) {
      let p = e.tagName.toLowerCase();
      if (e.id) p += '#' + e.id;
      else if (e.classList.length) p += '.' + [...e.classList].slice(0, 2).join('.');
      parts.unshift(p);
    }
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return parts.join(' > ') + (txt ? ` 「${txt}」` : '');
  };
  const hidden = el => {
    for (let e = el; e && e !== sc; e = e.parentElement) {
      if (e.matches('[data-bleed],[aria-hidden="true"],template')) return true;
      if (e.classList.contains('fx') && !e.classList.contains('on')) return true;
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return true;
    }
    return false;
  };
  // Check only the visible intersection of elements inside intentional scroll regions.
  // Scrollable lesson panels can contain many off-screen items without overflowing the stage.
  const visibleRect = el => {
    const original = el.getBoundingClientRect();
    let left = original.left, top = original.top, right = original.right, bottom = original.bottom;
    for (let parent = el.parentElement; parent && parent !== sc; parent = parent.parentElement) {
      const cs = getComputedStyle(parent);
      if (!/(?:auto|scroll|hidden|clip)/.test(cs.overflowX + ' ' + cs.overflowY)) continue;
      const clip = parent.getBoundingClientRect();
      left = Math.max(left, clip.left);
      top = Math.max(top, clip.top);
      right = Math.min(right, clip.right);
      bottom = Math.min(bottom, clip.bottom);
      if (right <= left || bottom <= top) return null;
    }
    return { left, top, right, bottom, width: right - left, height: bottom - top };
  };
  for (const el of sc.querySelectorAll('*')) {
    if (hidden(el)) continue;
    const r = visibleRect(el);
    if (!r || !r.width || !r.height) continue;
    const L = (r.left - sr.left) / s, T = (r.top - sr.top) / s, R = (r.right - sr.left) / s, B = (r.bottom - sr.top) / s;
    const over = Math.max(-L, -T, R - 1600, B - 900);
    if (over > 2) out.push({ kind: 'error', msg: `超出舞台 ${Math.round(over)}px：${label(el)}` });
    const cs = getComputedStyle(el);
    const clips = /hidden|clip/.test(cs.overflowX + cs.overflowY);
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || el.matches('pre,code');
    if (clips && hasText && !el.matches('.typed,canvas') && !el.closest('[data-clip-ok]')) {
      const dx = el.scrollWidth - el.clientWidth, dy = el.scrollHeight - el.clientHeight;
      if (dx > 2 || dy > 2) out.push({ kind: 'error', msg: `文字被裁切（寬 ${dx}px、高 ${dy}px）：${label(el)}` });
    }
    if (hasText && B > 862 && T < 900 && !el.closest('.sfoot')) out.push({ kind: 'warn', msg: `壓到頁尾區（底邊 ${Math.round(B)}px）：${label(el)}` });
  }
  return out;
};

const report = [];
if (shots) await mkdir(outDir, { recursive: true });
for (const sc of info) {
  if (only && !only.has(sc.i)) continue;
  const before = errors.length;
  await page.evaluate(({ i, b }) => deck.go(i, b), { i: sc.i, b: sc.beats - 1 });
  await page.waitForTimeout(settle);
  const issues = await page.evaluate(measure);
  // 同一個問題在多個子元素重複出現時只留前幾筆
  const seen = new Set();
  const uniq = issues.filter(x => !seen.has(x.msg) && seen.add(x.msg)).slice(0, 8);
  const file = path.join(outDir, `s${String(sc.i).padStart(2, '0')}.png`);
  if (shots) await page.locator('#stage').screenshot({ path: file });
  report.push({ ...sc, issues: uniq, runtime: errors.slice(before), file: shots ? file : null });
}

// 逐步播放一次（含動畫），確認換步、換段時沒有錯誤
let playErrors = [];
if (hasApi && !only) {
  const before = errors.length;
  await page.evaluate(() => deck.go(0, 0));
  const total = info.reduce((n, s) => n + s.beats, 0);
  for (let k = 0; k < total - 1; k++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(120); }
  for (let k = 0; k < 6; k++) { await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(60); }
  await page.keyboard.press('r');
  await page.waitForTimeout(300);
  playErrors = errors.slice(before);
}

// #sN 直接開啟
let hashOk = true;
if (hasApi && info.length > 2) {
  const n = Math.min(3, info.length - 1);
  const p2 = await deckPage();
  await p2.goto(url + '#s' + n, { waitUntil: 'load' });
  await p2.waitForTimeout(400);
  hashOk = (await p2.evaluate(() => deck.index.s)) === n;
  await p2.close();
}

// 總覽圖：所有截圖排成一張
if (shots && report.length) {
  const cells = report.map(r => `<figure><img src="${pathToFileURL(r.file).href}"><figcaption>${String(r.i).padStart(2, '0')} ${r.title}${r.issues.some(x => x.kind === 'error') || r.runtime.length ? ' ⚠' : ''}</figcaption></figure>`).join('');
  const sheet = path.join(outDir, 'contact.html');
  await writeFile(sheet, `<meta charset="utf-8"><style>body{margin:0;padding:16px;background:#222;font:14px sans-serif;color:#ddd;display:grid;grid-template-columns:repeat(4,400px);gap:14px}figure{margin:0}img{width:400px;height:225px;display:block;border:1px solid #444}figcaption{padding-top:4px}</style>${cells}`);
  const p3 = await browser.newPage({ viewport: { width: 1700, height: 400 } });
  await p3.goto(pathToFileURL(sheet).href, { waitUntil: 'load' });
  await p3.screenshot({ path: path.join(outDir, 'contact.png'), fullPage: true });
  await p3.close();
}
await browser.close();

// 輸出
let bad = errors.length > 0 || !hashOk;
const mode = [reduced && '減少動態', blockCdn && '擋掉 CDN'].filter(Boolean).join('、');
console.log(`簡報：${deckPath}（${info.length} 段、${info.reduce((n, s) => n + s.beats, 0)} 步）${mode ? `　模式：${mode}` : ''}`);
for (const r of report) {
  const errs = r.issues.filter(x => x.kind === 'error');
  const warns = r.issues.filter(x => x.kind === 'warn');
  if (!errs.length && !warns.length && !r.runtime.length) continue;
  console.log(`\n[${String(r.i).padStart(2, '0')}] ${r.title}`);
  r.runtime.forEach(m => console.log('  ✕ ' + m));
  errs.forEach(x => console.log('  ✕ ' + x.msg));
  warns.forEach(x => console.log('  △ ' + x.msg));
  if (errs.length) bad = true;
}
if (playErrors.length) { console.log('\n逐步播放時的錯誤：'); playErrors.forEach(m => console.log('  ✕ ' + m)); }
const loadErrors = errors.filter(m => !report.some(r => r.runtime.includes(m)) && !playErrors.includes(m));
if (loadErrors.length) { console.log('\n載入時的錯誤：'); loadErrors.forEach(m => console.log('  ✕ ' + m)); }
if (warnings.length) { console.log('\nconsole 警告：'); [...new Set(warnings)].slice(0, 10).forEach(m => console.log('  △ ' + m)); }
console.log(`\n#sN 直接開啟：${hashOk ? '正常' : '失敗'}`);
if (shots) console.log(`截圖：${outDir}（總覽 contact.png）`);
console.log(bad ? '\n結果：有錯誤' : '\n結果：通過');
process.exit(bad ? 1 : 0);

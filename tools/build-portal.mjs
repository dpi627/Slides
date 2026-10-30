#!/usr/bin/env node
// 入口頁：依 README 主題索引產生 pub/index.html 的簡報清單（<!-- DECKS:BEGIN --> 到 <!-- DECKS:END -->）。
//
//   node tools/build-portal.mjs            更新清單；簡報內容有變的才重拍封面
//   node tools/build-portal.mjs --shots    全部重拍封面
//   node tools/build-portal.mjs --check    只檢查入口頁是否和 README、簡報一致，不寫檔
//
// 每份簡報的資料來源：
//   README 主題索引   順序、分類（篩選用，以「、」分隔）、線上版本連結、狀態（版本）。沒有列在索引的簡報不會出現在入口頁
//   pub/<slug>/       <title>、THEME 區塊（主題名稱、色票）、封面的 eyebrow 與 title-sub、data-part（章節）、段數
//   doc/<slug>/plan.md  「規模」的自動播放分鐘數，「最後更新」與版本紀錄的日期（取最新的）
//
// 封面是第一段的截圖，以 JPEG data URI 嵌進入口頁，所以入口頁仍是單一 HTML。截圖記下簡報檔的 hash，
// 簡報沒改就沿用舊圖。拍照需要 Playwright（同 check-deck.mjs，用 PLAYWRIGHT_DIR 指定）；
// 找不到 Playwright 時沿用舊圖，沒有舊圖就用主題色畫的替代封面。結束代碼：0 通過、1 有問題、2 執行失敗。
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PORTAL = 'pub/index.html';
const REGION = /(<!-- DECKS:BEGIN[^>]*-->)[\s\S]*?(<!-- DECKS:END -->)/;
const args = process.argv.slice(2);
const check = args.includes('--check');
const reshoot = args.includes('--shots');
const problems = [];

const decode = s => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' })[e]);
const text = s => decode(s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- README 主題索引 ----------
function readIndex(md) {
  const sec = /## 主題索引\s*\n([\s\S]*?)(?:\n## |$)/.exec(md)?.[1] ?? '';
  const rows = sec.split('\n').filter(l => l.trim().startsWith('|')).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  if (rows.length < 2) return [];
  const head = rows[0], col = name => head.indexOf(name);
  const [cSlug, cDesc, cTags, cUrl, cState] = ['主題', '說明', '分類', '線上版本', '狀態'].map(col);
  if ([cSlug, cUrl, cState].includes(-1)) { problems.push('README 主題索引缺少「主題」「線上版本」或「狀態」欄'); return []; }
  return rows.slice(2).map(r => ({
    slug: r[cSlug].replace(/`/g, ''),
    summary: (r[cDesc] ?? '').replace(/`/g, ''),
    tags: (r[cTags] ?? '').split(/[、,，]/).map(t => t.trim()).filter(Boolean),
    url: /\((https:\/\/claude\.ai\/[^)\s]+)\)/.exec(r[cUrl])?.[1] ?? '',
    version: /v[\d.]+/.exec(r[cState])?.[0] ?? '',
    state: r[cState].replace(/v[\d.]+/, '').trim(),
  }));
}

// ---------- 簡報與計畫 ----------
const stripOrdinal = p => p.replace(/^(第[一二三四五六七八九十]+部分|[一二三四五六七八九十]+)\s*·\s*/, '');

function readDeck(html) {
  const theme = /\/\* THEME:BEGIN\s+([\w.-]+)[\s\S]*?\/\* THEME:END \*\//.exec(html);
  const tok = name => new RegExp(`--${name}:([^;]+);`).exec(theme?.[0] ?? '')?.[1].trim() ?? '';
  const cover = /<section class="scene[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
  const parts = [];
  for (const [, p] of html.matchAll(/<section class="scene[^>]*data-part="([^"]*)"/g)) {
    const name = stripOrdinal(text(p));
    if (name && !parts.includes(name)) parts.push(name);
  }
  return {
    title: text(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? ''),
    theme: theme?.[1] ?? '',
    colors: { ink: tok('ink'), fg: tok('fg'), accent: tok('accent') },
    eyebrow: text(/<p class="eyebrow">([\s\S]*?)<\/p>/.exec(cover)?.[1] ?? ''),
    cover: text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(cover)?.[1] ?? ''),
    sub: text(/<p class="title-sub">([\s\S]*?)<\/p>/.exec(cover)?.[1] ?? ''),
    scenes: (html.match(/<section class="scene[\s">]/g) ?? []).length,
    parts,
    // 換行統一成 LF 再算：Windows 上 core.autocrlf 會把檔案簽出成 CRLF，內容沒變也不該重拍
    hash: createHash('sha1').update(html.replace(/\r\n/g, '\n')).digest('hex').slice(0, 12),
  };
}

function readPlan(md) {
  const scale = /規模：\s*(?:約\s*)?(\d+)\s*段[^，\n]*，自動播放約\s*([\d.]+)\s*分鐘/.exec(md);
  const dates = [...md.matchAll(/\|\s*(?:最後更新\s*\|\s*|(?:v[\d.]+|—)\s*\|\s*)(\d{4}-\d{2}-\d{2})\s*\|/g)].map(m => m[1]).sort();
  return { scenes: scale ? +scale[1] : 0, minutes: scale?.[2] ?? '', updated: dates.at(-1) ?? '' };
}

// ---------- 封面截圖 ----------
function loadPlaywright() {
  for (const base of [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean)) {
    try { return createRequire(path.join(path.resolve(base), 'noop.js'))('playwright'); } catch {}
  }
  return null;
}

let browser;
async function shoot(file) {
  if (browser === undefined) {
    const pw = loadPlaywright();
    browser = pw ? await pw.chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }) : null;
    if (!browser) problems.push('找不到 playwright，封面沿用舊圖：設定 PLAYWRIGHT_DIR 指向含有 node_modules/playwright 的資料夾');
  }
  if (!browser) return null;
  // 舞台 1600×900 剛好 1:1（見 check-deck.mjs）；deviceScaleFactor 0.6 輸出 960×540
  const page = await browser.newPage({ viewport: { width: 1632, height: 978 }, deviceScaleFactor: 0.6 });
  try {
    await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: '.stage{border-radius:0!important;box-shadow:none!important}' });
    await page.waitForTimeout(2500);
    const jpg = await page.locator('.stage').screenshot({ type: 'jpeg', quality: 80 });
    return `data:image/jpeg;base64,${jpg.toString('base64')}`;
  } finally {
    await page.close();
  }
}

// ---------- 產生 HTML ----------
function coverHtml(d) {
  if (d.shot) {
    return `<img class="shot" data-slug="${d.slug}" data-hash="${d.shotHash}" src="${d.shot}" width="960" height="540" alt="">`;
  }
  const c = d.colors;
  return `<span class="ph" style="--d-ink:${esc(c.ink)};--d-fg:${esc(c.fg)};--d-accent:${esc(c.accent)}"><span>${esc(d.eyebrow)}</span><b>${esc(d.cover || d.title)}</b></span>`;
}

function deckHtml(d) {
  const live = !!d.url;
  const href = live ? d.url : `${d.slug}/index.html`;
  const link = `href="${esc(href)}" data-local="${d.slug}/index.html" target="_blank" rel="noopener"`;
  const c = d.colors;
  const fact = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
  const facts = [
    fact('長度', `${d.scenes} 段${d.minutes ? ` · 約 ${esc(d.minutes)} 分鐘` : ''}`),
    fact('版本', [d.version && esc(d.version), d.updated && `<time datetime="${d.updated}">${d.updated}</time>`].filter(Boolean).join(' · ')),
    fact('分類', d.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')),
    fact('主題', `<span class="theme" title="THEME：${esc(d.theme)}"><i style="background:${esc(c.ink)}"></i><i style="background:${esc(c.fg)}"></i><i style="background:${esc(c.accent)}"></i><code>${esc(d.theme)}</code></span>`),
  ].join('');
  const cap = [`${d.scenes} 段`, d.minutes && `約 ${esc(d.minutes)} 分鐘`, live ? d.version && esc(d.version) : '尚未發佈'].filter(Boolean).join(' · ');
  const data = `data-tags="${esc(d.tags.join('|'))}" data-scenes="${d.scenes}" data-updated="${d.updated}"`;
  return `<li class="deck" id="${d.slug}" ${data}${live ? '' : ' data-pending'}>
  <a class="cover" ${link} aria-label="開啟「${esc(d.title)}」" tabindex="-1" aria-hidden="true">${coverHtml(d)}<span class="cap"><b>${esc(d.title)}</b><small>${cap}</small></span></a>
  <div class="info">
    <p class="kicker">${esc(d.eyebrow)}</p>
    <h2>${esc(d.title)}</h2>
    <p class="desc">${esc(d.sub || d.summary)}</p>
    <div class="parts"><p class="label">章節</p><ol>${d.parts.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>
  </div>
  <div class="side">
    <dl class="facts">${facts}</dl>
    ${live ? `<a class="open" ${link}>開啟簡報<span aria-hidden="true">↗</span></a>` : `<a class="open pending" ${link}>尚未發佈</a>`}
  </div>
</li>`;
}

function regionHtml(decks) {
  return [
    `<ol class="decks" id="decks">`,
    ...decks.map(deckHtml),
    `</ol>`,
  ].join('\n');
}

// ---------- 主流程 ----------
if (!existsSync(PORTAL)) { console.error(`找不到 ${PORTAL}`); process.exit(2); }
const portal = await readFile(PORTAL, 'utf8');
if (!REGION.test(portal)) { console.error(`${PORTAL} 沒有 <!-- DECKS:BEGIN --> … <!-- DECKS:END --> 區塊`); process.exit(2); }
const oldShots = new Map([...portal.matchAll(/<img class="shot" data-slug="([^"]+)" data-hash="([^"]+)" src="([^"]+)"/g)].map(m => [m[1], { hash: m[2], src: m[3] }]));

const index = readIndex(await readFile('README.md', 'utf8'));
const listed = new Set(index.map(r => r.slug));
for (const d of readdirSync('pub', { withFileTypes: true })) {
  if (d.isDirectory() && existsSync(path.join('pub', d.name, 'index.html')) && !listed.has(d.name)) {
    problems.push(`pub/${d.name}/ 不在 README 主題索引，入口頁不會列出它`);
  }
}

const decks = [];
for (const row of index) {
  const file = path.join('pub', row.slug, 'index.html');
  if (!existsSync(file)) { problems.push(`README 列了 ${row.slug}，但沒有 ${file}`); continue; }
  const deck = { ...row, ...readDeck(await readFile(file, 'utf8')) };
  const planFile = path.join('doc', row.slug, 'plan.md');
  const plan = existsSync(planFile) ? readPlan(await readFile(planFile, 'utf8')) : { scenes: 0, minutes: '', updated: '' };
  if (!existsSync(planFile)) problems.push(`${row.slug}：沒有 ${planFile}`);
  if (plan.scenes && plan.scenes !== deck.scenes) problems.push(`${row.slug}：計畫的「規模」寫 ${plan.scenes} 段，簡報實際有 ${deck.scenes} 段`);
  if (!row.url) problems.push(`${row.slug}：README 沒有線上版本連結，入口頁標示為「尚未發佈」`);
  Object.assign(deck, { minutes: plan.minutes, updated: plan.updated });

  const old = oldShots.get(row.slug);
  if (old && old.hash === deck.hash && !reshoot) {
    Object.assign(deck, { shot: old.src, shotHash: old.hash });
  } else if (check) {
    problems.push(`${row.slug}：封面需要重拍（簡報有變更或還沒有封面）`);
    if (old) Object.assign(deck, { shot: old.src, shotHash: old.hash });
  } else {
    const shot = await shoot(file);
    if (shot) {
      Object.assign(deck, { shot, shotHash: deck.hash });
      console.log(`封面 ${row.slug}：已拍攝（${Math.round(shot.length / 1024)} KB）`);
    } else if (old) {
      Object.assign(deck, { shot: old.src, shotHash: old.hash }); // 保留舊 hash，下次有 Playwright 時重拍
    } else {
      problems.push(`${row.slug}：沒有封面截圖，使用替代封面`);
    }
  }
  decks.push(deck);
}
await browser?.close();

const eol = portal.includes('\r\n') ? '\r\n' : '\n'; // 沿用入口頁原本的換行，避免同一個檔案混用
const next = portal.replace(REGION, (_, a, z) => `${a}${eol}${regionHtml(decks).replace(/\n/g, eol)}${eol}${z}`);
for (const p of problems) console.log(`注意：${p}`);
if (check) {
  const stale = next !== portal;
  console.log(stale ? `${PORTAL} 不是最新：執行 node tools/build-portal.mjs 更新` : `${PORTAL} 是最新的（${decks.length} 份簡報）`);
  process.exit(stale || problems.length ? 1 : 0);
}
if (next === portal) console.log(`未變更 ${PORTAL}（${decks.length} 份簡報）`);
else { await writeFile(PORTAL, next); console.log(`已更新 ${PORTAL}（${decks.length} 份簡報，${Math.round(next.length / 1024)} KB）`); }

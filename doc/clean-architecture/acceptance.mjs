#!/usr/bin/env node
// clean-architecture 的驗收腳本：check-deck 檢查版面與錯誤，這支檢查 3D 世界的行為（互動、姿態）。
//
//   node doc/clean-architecture/acceptance.mjs [--out <dir>] [--only <名稱片段>]
//
// 需要 Playwright：用 PLAYWRIGHT_DIR 指向含有 node_modules/playwright 的資料夾（和 tools/check-deck.mjs 相同）。
// --out 會另外存各視角的截圖，給人看。結束代碼：0 全部通過、1 有失敗、2 執行失敗。
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i < 0 ? def : args[i + 1]; };
const outDir = opt('--out') && path.resolve(opt('--out'));
const only = opt('--only');
const deckPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../pub/clean-architecture/index.html');

function loadPlaywright() {
  for (const base of [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean)) {
    try { return createRequire(path.join(path.resolve(base), 'noop.js'))('playwright'); } catch {}
  }
  console.error('找不到 playwright：設定 PLAYWRIGHT_DIR 指向含有 node_modules/playwright 的資料夾。');
  process.exit(2);
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// 舞台 1600×900 剛好 1:1（見 tools/check-deck.mjs）：舞台左上角在 (16, 14)
const page = await browser.newPage({ viewport: { width: 1632, height: 978 } });
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));

const results = [];
async function test(name, fn) {
  if (only && !name.includes(only)) return;
  try {
    await fn();
    results.push({ name, ok: true });
    console.log('PASS  ' + name);
  } catch (e) {
    results.push({ name, ok: false });
    console.log('FAIL  ' + name + '\n      ' + String(e.message).split('\n')[0]);
  }
}
function expect(cond, msg) { if (!cond) throw new Error(msg); }
const near = (a, b, eps) => Math.abs(a - b) <= eps;

const ST = { x: 16, y: 14 };                       // 舞台左上角
const RIGHT = { x: ST.x + 1150, y: ST.y + 460 };   // 模型所在的右側空白處
const TEXT = { x: ST.x + 200, y: ST.y + 215 };     // 左側文字欄
const idx = () => page.evaluate(() => deck.index);
const cam = () => page.evaluate(() => shopWorld.cam());
const go = (s, b = 0) => page.evaluate(([s, b]) => deck.go(s, b), [s, b]);
// 等 3D 世界停下來（補間結束、沒有新的 frame）
async function settle(ms = 250) {
  await page.waitForFunction(() => !shopWorld.busy, null, { timeout: 15000 });
  let prev = -1;
  for (let i = 0; i < 40; i++) {
    const f = await page.evaluate(() => shopWorld.frames);
    if (f === prev) return;
    prev = f;
    await page.waitForTimeout(ms);
  }
}
async function drag(from, dx, dy) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + dx, from.y + dy, { steps: 10 });
  await page.mouse.up();
}

await page.goto(pathToFileURL(deckPath).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
// 所有測試都需要 3D 世界：先等它載入（等不到就讓第一項測試回報）
const loaded = await page.waitForFunction(() => window.shopWorld && document.getElementById('stage').classList.contains('has3d'), null, { timeout: 30000 }).then(() => true, () => false);
if (!loaded) {
  console.log('FAIL  3D 世界沒有載入：' + await page.evaluate(() => document.getElementById('worldMsg').textContent));
  await browser.close();
  process.exit(1);
}

await test('3D 世界載入並接上控制器', async () => {
  expect(await page.evaluate(() => !!document.querySelector('#world canvas')), '世界層裡沒有 canvas');
  expect(await page.evaluate(() => getComputedStyle(document.getElementById('worldMsg')).display === 'none'), '載入成功後說明文字應該隱藏');
});

await test('靜止時不重畫（只在需要時 render）', async () => {
  await go(1, 0);
  await settle();
  const a = await page.evaluate(() => shopWorld.frames);
  await page.waitForTimeout(700);
  const b = await page.evaluate(() => shopWorld.frames);
  expect(a === b, `靜止 0.7 秒內又畫了 ${b - a} 格`);
});

await test('拖曳右側會旋轉模型，不會換頁', async () => {
  await go(1, 0);
  await settle();
  const before = await cam(), at = await idx();
  await drag(RIGHT, 220, 0);
  await settle();
  const after = await cam(), now = await idx();
  expect(!near(after.az, before.az, 0.05), `水平角沒有改變（${before.az.toFixed(3)} → ${after.az.toFixed(3)}）`);
  expect(now.s === at.s && now.b === at.b, `拖曳後換頁了（${at.s}.${at.b} → ${now.s}.${now.b}）`);
});

await test('點一下右側（不拖曳）是下一步', async () => {
  await go(1, 0);
  await settle();
  await page.mouse.click(RIGHT.x, RIGHT.y);
  const now = await idx();
  expect(now.s === 1 && now.b === 1, `應該到 1.1，實際是 ${now.s}.${now.b}`);
});

await test('點一下左側文字欄是下一步', async () => {
  await go(1, 0);
  await settle();
  await page.mouse.click(TEXT.x, TEXT.y);
  const now = await idx();
  expect(now.s === 1 && now.b === 1, `應該到 1.1，實際是 ${now.s}.${now.b}`);
});

await test('滾輪縮放有上下限', async () => {
  await go(1, 0);
  await settle();
  const before = await cam();
  await page.mouse.move(RIGHT.x, RIGHT.y);
  // headless 用軟體繪圖，每格很慢：用少數幾次大幅度的滾動，不要連續滾幾百次
  for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 6000);
  await settle();
  const far = await cam();
  for (let i = 0; i < 10; i++) await page.mouse.wheel(0, -6000);
  await settle();
  const close = await cam();
  expect(far.dist > before.dist, '往後滾沒有拉遠');
  expect(far.dist <= 190.5, `最遠超過上限：${far.dist.toFixed(1)}`);
  expect(close.dist >= 35.5, `最近低於下限：${close.dist.toFixed(1)}`);
});

await test('相機不會轉到桌面下方', async () => {
  await go(1, 0);
  await settle();
  await drag(RIGHT, 0, -420);
  await drag(RIGHT, 0, -420);
  await settle();
  const c = await cam();
  expect(c.pol <= 1.48, `仰角超過上限：${c.pol.toFixed(3)}`);
  expect(c.dist * Math.cos(c.pol) + c.ty > 0, '相機到了桌面下方');
});

await test('換步後相機回到該步的視角', async () => {
  await go(1, 0);
  await settle();
  await drag(RIGHT, 300, 60);
  await settle();
  await go(2, 0);
  await settle();
  const a = await cam();
  await go(1, 0); await go(2, 0);
  await settle();
  const b = await cam();
  expect(near(a.az, b.az, 1e-3) && near(a.pol, b.pol, 1e-3) && near(a.dist, b.dist, 1e-2), '同一步兩次到達的視角不同');
  const pose = await page.evaluate(() => shopWorld.pose);
  expect(pose.key === 'behind' && pose.beat === 0, `姿態應該是 behind.0，實際是 ${pose.key}.${pose.beat}`);
});

await test('軟體繪圖時：移動用低解析度，停下來補一格清楚的', async () => {
  const info = await page.evaluate(() => ({ software: shopWorld.software, tier: shopWorld.tier }));
  if (!info.software) return;     // 有 GPU 的環境不適用
  expect(info.tier === 'soft', `偵測到軟體繪圖，等級應該是 soft，實際是 ${info.tier}`);
  await go(1, 0);
  await settle();
  // 上限是 1，實際值還要乘上舞台的縮放比例（視窗剛好 1:1 時接近 1）
  const still = await page.evaluate(() => shopWorld.ratio);
  expect(still > 0.9 && still <= 1, `靜止時解析度應該接近 1，實際是 ${still}`);
  await page.mouse.move(RIGHT.x, RIGHT.y);
  await page.mouse.down();
  await page.mouse.move(RIGHT.x + 120, RIGHT.y, { steps: 4 });
  const moving = await page.evaluate(() => shopWorld.ratio);
  await page.mouse.up();
  await settle();
  const after = await page.evaluate(() => shopWorld.ratio);
  expect(moving <= 0.5, `拖曳中解析度應該降到 0.5，實際是 ${moving}`);
  expect(after > 0.9, `放開後解析度應該回復，實際是 ${after}`);
});

await test('零件庫：每種形狀一個 InstancedMesh，數量加總等於積木數', async () => {
  const k = await page.evaluate(() => ({ bricks: shopWorld.kit.bricks, meshes: shopWorld.kit.meshes, used: shopWorld.kit.shapesUsed }));
  expect(k.meshes.length === k.used.length, `形狀 ${k.used.length} 種，卻有 ${k.meshes.length} 個 InstancedMesh`);
  const total = k.meshes.reduce((n, m) => n + m.count, 0);
  expect(total === k.bricks, `instance 加總 ${total}，積木 ${k.bricks} 塊`);
});

await test('零件比例照實體積木', async () => {
  const want = async (id, w, h, d) => {
    const [x, y, z] = await page.evaluate(i => shopWorld.kit.size(i), id);
    expect(near(x, w, 0.05) && near(y, h, 0.05) && near(z, d, 0.05), `${id} 應該是 ${w}×${h}×${d}，實際是 ${x.toFixed(2)}×${y.toFixed(2)}×${z.toFixed(2)}`);
  };
  await want('b2x4', 2, 1.4, 4);      // brick 高 1.2 + stud 0.2
  await want('p2x4', 2, 0.6, 4);      // plate 高 0.4 + stud 0.2
  await want('t2x2', 2, 0.4, 2);      // tile 沒有 stud
  await want('s2x2', 2, 1.4, 2);
  await want('r1x1', 1, 1.4, 1);
});

await test('每種零件的 geometry 沒有壞掉的數值', async () => {
  const bad = await page.evaluate(() => shopWorld.kit.shapesUsed.filter(id => !shopWorld.kit.finite(id)));
  expect(bad.length === 0, '有 NaN 或缺少屬性：' + bad.join(', '));
});

await test('小店面：積木數在 250～400 之間', async () => {
  const n = await page.evaluate(() => shopWorld.kit.count('shop'));
  expect(n >= 250 && n <= 400, `小店面有 ${n} 塊`);
});

await test('小店面：每塊積木都有模組，模組都對應到一層', async () => {
  const g = await page.evaluate(() => shopWorld.kit.groups('shop'));
  expect(g.unknown.length === 0, '沒有登記的模組：' + g.unknown.join(', '));
  const layers = new Set(Object.values(g.groups).map(x => x.layer));
  for (const want of ['shell', 'pres', 'app', 'dom', 'inf']) expect(layers.has(want), `沒有任何模組屬於 ${want} 這一層`);
  for (const name of ['facade', 'window', 'belt', 'cmd', 'qry', 'vault', 'store', 'roof', 'base']) expect(g.groups[name]?.count > 0, `模組 ${name} 沒有積木`);
});

await test('小店面：積木沒有互相穿透', async () => {
  const hit = await page.evaluate(() => shopWorld.kit.overlaps('shop'));
  expect(hit.length === 0, `${hit.length} 處穿透，例如：${hit.slice(0, 3).join(' ｜ ')}`);
});

const hash = () => page.evaluate(() => shopWorld.hash());
const scenes = await page.evaluate(() => deck.scenes.map(sc => ({ key: sc.dataset.key, beats: deck.beatsOf(sc) })));
const ref = {};      // 每個姿態的基準雜湊值：'段.步' → hash

await test('姿態數量和每段的步數一致', async () => {
  for (const sc of scenes) {
    const n = await page.evaluate(k => shopWorld.posesOf(k), sc.key);
    expect(n === sc.beats, `${sc.key}：${sc.beats} 步，卻有 ${n} 個姿態`);
  }
});

await test('姿態決定性：依序到達、亂序跳到、播動畫到達，積木位置都相同', async () => {
  for (const [s, sc] of scenes.entries()) for (let b = 0; b < sc.beats; b++) { await go(s, b); ref[s + '.' + b] = await hash(); }
  // 亂序：固定的跳法，前後各種組合都走到
  const ids = Object.keys(ref);
  for (let i = 0, k = 7; i < ids.length; i++, k = (k + 19) % ids.length) {
    const [s, b] = ids[k].split('.').map(Number);
    await go(s, b);
    const h = await hash();
    expect(h === ref[ids[k]], `直接跳到 ${ids[k]} 的結果和依序到達不同`);
  }
  // 播動畫到達：進那一坨、回到小店、拆開、攤平
  for (const [from, to] of [['2.1', '3.0'], ['4.2', '5.0'], ['5.1', '6.0'], ['15.0', '15.1']]) {
    await go(...from.split('.').map(Number));
    await page.evaluate(([s, b]) => deck.go(s, b, true), to.split('.').map(Number));
    await settle();
    const h = await hash();
    expect(h === ref[to], `從 ${from} 播動畫到 ${to}，結果和直接跳到不同`);
  }
});

await test('R 重播與倒退之後，積木回到同一個位置', async () => {
  for (const id of ['6.1', '6.0']) {
    const [s, b] = id.split('.').map(Number);
    await go(s, b);
    await settle();
    await page.keyboard.press('r');
    await settle();
    expect(await hash() === ref[id], `在 ${id} 按 R 之後位置不同`);
  }
  await go(6, 1);
  await page.keyboard.press('ArrowRight');
  await settle();
  await page.keyboard.press('ArrowLeft');
  await settle();
  const now = await idx();
  expect(now.s === 6 && now.b === 1, `應該回到 6.1，實際是 ${now.s}.${now.b}`);
  expect(await hash() === ref['6.1'], '下一步再上一步之後位置不同');
});

await test('那一坨和小店不會同時出現', async () => {
  const visible = set => page.evaluate(x => shopWorld.state(x).filter(b => b.s > 0.5).length, set);
  await go(3, 0);
  expect(await visible('shop') === 0, '那一坨出現時，小店應該全部收起來');
  expect(await visible('mud') > 40, '那一坨沒有出現');
  await go(5, 0);
  expect(await visible('mud') === 0, '回到小店時，那一坨應該收起來');
  expect(await visible('shop') > 200, '小店沒有出現');
});

await test('攤平：每塊都躺在桌面上、互不重疊、沒有超出預留的範圍', async () => {
  const r = await page.evaluate(() => shopWorld.kit.flatCheck());
  expect(r.overlaps === 0, `${r.overlaps} 處重疊`);
  expect(r.floating === 0, `${r.floating} 塊沒有貼在桌面上`);
  const [x0, z0, x1, z1] = r.bounds;
  expect(x0 >= -31 && x1 <= 51 && z0 >= -27 && z1 <= 34, `範圍是 x ${x0.toFixed(1)}..${x1.toFixed(1)}、z ${z0.toFixed(1)}..${z1.toFixed(1)}`);
});

await test('減少動態：換步時直接到位，不播補間', async () => {
  const rp = await browser.newPage({ viewport: { width: 1632, height: 978 }, reducedMotion: 'reduce' });
  try {
    await rp.goto(pathToFileURL(deckPath).href, { waitUntil: 'load' });
    await rp.waitForFunction(() => window.shopWorld, null, { timeout: 30000 });
    await rp.evaluate(() => deck.go(5, 1));
    await rp.keyboard.press('ArrowRight');
    const r = await rp.evaluate(() => ({ busy: shopWorld.busy, hash: shopWorld.hash(), at: deck.index }));
    expect(r.at.s === 6 && r.at.b === 0, `應該到 6.0，實際是 ${r.at.s}.${r.at.b}`);
    expect(!r.busy, '減少動態時不應該有補間');
    expect(r.hash === ref['6.0'], '減少動態時的位置和一般模式不同');
  } finally {
    await rp.close();
  }
});

// 目前這一步顯示中的標註：是否已定位、標籤的範圍（舞台座標）
const shownTags = () => page.evaluate(() => {
  const st = document.getElementById('stage').getBoundingClientRect(), k = st.width / 1600;
  return [...document.querySelectorAll('.scene.active .tag.on')].map(t => {
    const r = t.querySelector('span').getBoundingClientRect();
    return { text: t.textContent.trim(), placed: t.classList.contains('placed'), x0: (r.left - st.left) / k, y0: (r.top - st.top) / k, x1: (r.right - st.left) / k, y1: (r.bottom - st.top) / k, ax: parseFloat(t.style.left), ay: parseFloat(t.style.top) };
  });
});

await test('標註：每一步顯示中的標註都已定位，而且在舞台內', async () => {
  let seen = 0;
  for (const [s, sc] of scenes.entries()) for (let b = 0; b < sc.beats; b++) {
    await go(s, b);
    await settle(120);
    for (const t of await shownTags()) {
      seen++;
      expect(t.placed, `${s}.${b}「${t.text}」沒有定位`);
      expect(t.x0 >= 0 && t.y0 >= 0 && t.x1 <= 1600 && t.y1 <= 900, `${s}.${b}「${t.text}」超出舞台（${Math.round(t.x0)},${Math.round(t.y0)}～${Math.round(t.x1)},${Math.round(t.y1)}）`);
      expect(t.x0 >= 560 || t.y0 >= 480, `${s}.${b}「${t.text}」壓到左上的文字欄（${Math.round(t.x0)},${Math.round(t.y0)}）`);
    }
  }
  expect(seen > 0, '整份簡報沒有任何標註');
});

await test('標註：旋轉模型後跟著移動', async () => {
  await go(5, 1);
  await settle();
  const before = await shownTags();
  await drag(RIGHT, 180, 0);
  await settle();
  const after = await shownTags();
  expect(before.length === 4 && after.length === 4, `分區那一步應該有 4 個標註，實際是 ${before.length}`);
  expect(before.some((t, i) => Math.abs(t.ax - after[i].ax) > 5), '旋轉之後標註的位置沒有變');
});

await test('圖例：照場景的 data-layers 亮起對應的層', async () => {
  await go(1, 0);
  expect(await page.evaluate(() => shop.layers) === null, '第 01 段不應該顯示圖例');
  await go(5, 1);
  const on = await page.evaluate(() => shop.layers);
  expect(on && on.length === 4, `分區那一步四層都要亮，實際是 ${JSON.stringify(on)}`);
});

const sceneOf = key => scenes.findIndex(sc => sc.key === key);
const shown = set => page.evaluate(x => shopWorld.state(x).filter(b => b.s > 0.5).map(b => b.group), set);

await test('移動的訂單只在「走一遍」的兩段出現', async () => {
  for (const [s, sc] of scenes.entries()) for (let b = 0; b < sc.beats; b++) {
    await go(s, b);
    const n = (await shown('token')).length, want = sc.key === 'cmd' || sc.key === 'qry' ? 1 : 0;
    expect(n === want, `${sc.key}.${b}：訂單${want ? '應該出現' : '不應該出現'}`);
  }
});

await test('查詢的路徑不經過金庫，建立的路徑會經過', async () => {
  const stops = async key => {
    const s = sceneOf(key), out = [];
    for (let b = 0; b < scenes[s].beats; b++) { await go(s, b); out.push(await page.evaluate(() => deck.scenes[deck.index.s].querySelector('.path .cur')?.textContent)); }
    return out;
  };
  expect((await stops('cmd')).includes('金庫'), '建立訂單應該經過金庫');
  expect(!(await stops('qry')).includes('金庫'), '查詢訂單不應該經過金庫');
});

await test('走一遍：每一步只顯示一個程式視窗', async () => {
  for (const key of ['cmd', 'qry']) {
    const s = sceneOf(key);
    for (let b = 0; b < scenes[s].beats; b++) {
      await go(s, b);
      const files = await page.evaluate(() => [...document.querySelectorAll('.scene.active .codes .win.on .win-bar span:first-child')].map(e => e.textContent));
      expect(files.length === 1, `${key}.${b} 顯示了 ${files.length} 個程式視窗：${files.join('、')}`);
    }
  }
  const colored = await page.evaluate(() => document.querySelectorAll('pre.code[data-lang="cs"] .t-p').length);
  expect(colored > 40, `C# 關鍵字只上色了 ${colored} 處`);
});

await test('加上去的模組只在「換掉一塊、加一塊」出現，而且一步多一個', async () => {
  const s = sceneOf('swap');
  const groups = async b => { await go(s, b); return [...new Set(await shown('extra'))].sort().join(','); };
  expect(await groups(0) === 'store2', '第一步應該只有新的倉庫');
  expect(await groups(1) === 'facade2,store2', '第二步應該多一個手機版店面');
  expect(await groups(2) === 'cmd2,facade2,store2', '第三步應該多一張工作檯');
  await go(sceneOf('deps'), 0);
  expect((await shown('extra')).length === 0, '其他段不應該出現加上去的模組');
});

await test('依賴箭頭：四條都畫在舞台內，而且指向內層', async () => {
  await go(sceneOf('deps'), 0);
  await settle();
  const lines = await page.evaluate(() => [...document.querySelectorAll('.scene.active .links line')].map(l => ({ from: l.dataset.from, to: l.dataset.to, c: ['x1', 'y1', 'x2', 'y2'].map(k => +l.getAttribute(k)) })));
  expect(lines.length === 4, `應該有 4 條箭頭，實際是 ${lines.length}`);
  for (const l of lines) {
    expect(l.c.every(Number.isFinite), `${l.from}→${l.to} 沒有座標`);
    expect(l.c[0] > 600 && l.c[2] > 600 && l.c.every(v => v > 0 && v < 1600), `${l.from}→${l.to} 超出範圍：${l.c.map(Math.round)}`);
    expect(Math.hypot(l.c[2] - l.c[0], l.c[3] - l.c[1]) > 30, `${l.from}→${l.to} 太短`);
  }
  // 內層不依賴外層：沒有任何箭頭從金庫出發
  expect(!lines.some(l => l.from === 'vault'), '不應該有從金庫出發的箭頭');
});

await test('自動播放：按 P 之後會自己前進，再按一次停下來', async () => {
  await go(1, 0);
  await page.keyboard.press('p');
  await page.waitForFunction(() => deck.index.s === 1 && deck.index.b === 1, null, { timeout: 12000 });
  await page.keyboard.press('p');
  await settle();
  const at = await idx();
  await page.waitForTimeout(8000);
  const later = await idx();
  expect(at.s === later.s && at.b === later.b, '暫停之後還在前進');
});

// 給人看的截圖：另開一頁，強制用完整品質（反鋸齒、4096 陰影）
if (outDir) {
  await mkdir(outDir, { recursive: true });
  // 用「減少動態」開：封面不自轉、姿態直接到位，每張只需要畫一兩格
  const hi = await browser.newPage({ viewport: { width: 1632, height: 978 }, reducedMotion: 'reduce' });
  await hi.addInitScript(() => { window.SHOP_QUALITY = 'gpu'; });
  await hi.goto(pathToFileURL(deckPath).href, { waitUntil: 'load' });
  await hi.evaluate(() => document.fonts.ready);
  await hi.waitForFunction(() => window.shopWorld, null, { timeout: 30000 });
  await hi.evaluate(() => deck.go(1, 0));
  const still = async () => {
    let prev = -1;
    for (let i = 0; i < 40; i++) {
      const f = await hi.evaluate(() => shopWorld.busy ? -2 : shopWorld.frames);
      if (f >= 0 && f === prev) return;
      prev = f;
      await hi.waitForTimeout(400);
    }
  };
  const shots = (await hi.evaluate(() => deck.scenes.map((sc, i) => [i, deck.beatsOf(sc) - 1]))).concat([[2, 0], [4, 0], [4, 1], [5, 0], [15, 0], [15, 1]]);
  for (const [sc, beat] of shots) {
    await hi.evaluate(([sc, beat]) => deck.go(sc, beat), [sc, beat]);
    await still();
    await hi.locator('#stage').screenshot({ path: path.join(outDir, `pose-${String(sc).padStart(2, '0')}-${beat}.png`) });
  }
  await hi.close();
  console.log('截圖：' + outDir);
}

await test('全程沒有 console 錯誤', async () => {
  expect(errors.length === 0, errors.slice(0, 3).join(' | '));
});

await browser.close();
const failed = results.filter(r => !r.ok).length;
console.log(`\n${results.length - failed} / ${results.length} 通過`);
process.exit(failed ? 1 : 0);

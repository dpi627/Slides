#!/usr/bin/env node
// v1.2 browser checks: offline Matt Skills Explorer and project-flow scenes.
// PLAYWRIGHT_DIR=<repo root> node doc/mattpocock-skills/check-explorer.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

let chromium;
for (const root of [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(path.join(path.resolve(root), 'noop.js'))('playwright'));
    break;
  } catch { /* another node_modules location */ }
}
if (!chromium) {
  console.error('Playwright not found. Install it or set PLAYWRIGHT_DIR.');
  process.exit(2);
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1632, height: 978 } });
const errors = [];
page.on('pageerror', e => errors.push('JS: ' + e.message));
const assert = (value, message) => { if (!value) errors.push(message); };
const results = () => page.locator('#mseResults [data-skill-id]').count();
const count = async () => Number((await page.locator('#mseCount').textContent()).split('/')[0].trim());
try {
  await page.goto(pathToFileURL(path.resolve('pub/mattpocock-skills/index.html')).href, { waitUntil: 'load' });
  assert(await page.locator('section.scene').count() === 47, 'Expected 47 scenes');
  assert(await page.locator('.scene.sk[data-skill]').count() === 27, 'Expected 27 original Skill scenes');
  assert(await page.evaluate(() => !!window.mattSkillsExplorer && window.mattSkillsExplorer.count === 27), 'Explorer index not initialized');

  const before = await page.evaluate(() => JSON.stringify(window.deck.index));
  await page.locator('#mseOpen').click();
  assert(await page.locator('#mseExplorer').isVisible(), 'Explorer did not open');
  assert(await results() === 27, 'Default results should contain 27 Skills');
  assert(await page.evaluate(() => JSON.stringify(window.deck.index)) === before, 'Opening explorer advanced player');

  await page.locator('#mseQuery').fill('TRIAGE');
  const upper = await count();
  assert(upper > 0 && upper < 27, 'Case-insensitive search failed');
  await page.locator('#mseQuery').fill('ＴＲＩＡＧＥ');
  assert(await count() === upper, 'NFKC search failed');
  await page.locator('#mseQuery').fill('grill docs');
  assert(await count() >= 1 && await count() < 27, 'AND-token search failed');
  await page.locator('#mseQuery').fill('');
  await page.locator('#mseCategory').selectOption('engineering');
  assert(await count() === 20, 'Engineering filter count should be 20');
  await page.locator('#mseCategory').selectOption('productivity');
  assert(await count() === 7, 'Productivity filter count should be 7');
  await page.locator('#mseCategory').selectOption('');
  await page.locator('#mseInvocation').selectOption('model');
  assert(await count() === 11, 'Model-invoked filter count should be 11');
  await page.locator('#mseInvocation').selectOption('');
  await page.locator('#mseLevel').selectOption('L3');
  assert(await count() > 0, 'L3 filter returned no Skills');
  await page.locator('#mseLevel').selectOption('');
  await page.locator('#mseScripts').check();
  assert(await count() > 0 && await count() < 27, 'scripts/ filter failed');
  await page.locator('#mseScripts').uncheck();
  await page.locator('#mseExtras').check();
  assert(await count() > 0 && await count() < 27, 'extra bundled files filter failed');
  await page.locator('#mseExtras').uncheck();

  // Every Skill reuses the original source tree and output descriptions.
  const skillIds = await page.locator('#mseResults [data-skill-id]').evaluateAll(nodes => nodes.map(node => node.dataset.skillId));
  for (const id of skillIds) {
    await page.locator('#mseResults [data-skill-id="' + id + '"]').click();
    assert(await page.locator('#mseDetailTitle').textContent() === id, id + ': wrong title');
    await page.locator('[data-mse-tab="source"]').click();
    assert((await page.locator('#mseBody').textContent()).includes('SKILL.md'), id + ': source tree missing');
    assert((await page.locator('#mseSource').getAttribute('href')).endsWith('/' + id + '/SKILL.md'), id + ': invalid upstream link');
    await page.locator('[data-mse-tab="output"]').click();
    assert((await page.locator('#mseBody').textContent()).includes('檔案總管'), id + ': execution tree missing');
  }

  await page.locator('#mseQuery').fill('no-such-skill-zzzz');
  assert(await results() === 0, 'Impossible query should return 0');
  assert((await page.locator('#mseResults').textContent()).includes('沒有符合條件'), 'Missing empty state');
  await page.locator('#mseClear').click();
  assert(await results() === 27, 'Clear did not restore full list');

  await page.locator('#mseQuery').focus();
  await page.keyboard.press('ArrowRight');
  assert(await page.evaluate(() => JSON.stringify(window.deck.index)) === before, 'Search arrow key advanced player');
  await page.keyboard.press('Shift+Tab');
  assert(await page.evaluate(() => document.activeElement.id) === 'mseSource', 'Focus trap did not wrap backwards');
  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.id) === 'mseQuery', 'Focus trap did not wrap forwards');
  if (process.env.MATT_EXPLORER_SHOT) await page.screenshot({ path: process.env.MATT_EXPLORER_SHOT });
  await page.keyboard.press('Escape');
  assert(await page.locator('#mseExplorer').isHidden(), 'Escape failed to close');
  assert(await page.evaluate(() => JSON.stringify(window.deck.index)) === before, 'Closing explorer advanced player');

  await page.locator('#bPlay').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'true', 'Autoplay did not start');
  await page.locator('#mseOpen').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'false', 'Opening Explorer did not pause autoplay');
  await page.locator('#mseClose').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'false', 'Closing Explorer resumed autoplay');

  await page.locator('#mseOpen').click();
  await page.locator('#mseResults [data-skill-id="to-spec"]').click();
  await page.locator('#mseJump').click();
  assert(await page.locator('#mseExplorer').isHidden(), 'Jump should close explorer');
  assert(await page.evaluate(() => window.deck.scenes[window.deck.index.s].dataset.skill) === 'to-spec', 'Jump failed');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#mseOpen').click();
  assert(await page.locator('#mseExplorer').isVisible(), 'Explorer failed in reduced motion');
  await page.locator('#mseClose').click();
} catch (e) {
  errors.push('Unexpected browser failure: ' + e.stack);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ scenes: 47, skills: 27, errors }, null, 2));
if (errors.length) process.exitCode = 1;

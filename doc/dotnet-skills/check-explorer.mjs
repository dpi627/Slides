#!/usr/bin/env node
// Validate v2 global Skills Explorer (Windows GitHub Actions + local Playwright).
// PLAYWRIGHT_DIR=<node_modules parent> node doc/dotnet-skills/check-explorer.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

let chromium;
for (const base of [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(path.join(path.resolve(base), 'noop.js'))('playwright'));
    break;
  } catch { /* Try another local Playwright install. */ }
}
if (!chromium) {
  console.error('Playwright unavailable. Set PLAYWRIGHT_DIR to its node_modules parent.');
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1632, height: 978 } });
const pageErrors = [];
const errors = [];
page.on('pageerror', e => pageErrors.push(e.message));
const deckFile = path.resolve('pub/dotnet-skills/index.html');
const assert = (condition, description) => { if (!condition) errors.push(description); };
const numResults = () => page.locator('#dsResults [data-skill-id]').count();
try {
  await page.goto(pathToFileURL(deckFile).href, { waitUntil: 'load' });
  const originalScene = await page.evaluate(() => window.deck.index);
  await page.locator('#dsOpenExplorer').click();
  assert(await page.locator('#dsExplorer').isVisible(), 'Explorer did not open');
  assert(await numResults() === 108, 'Default result set is not 108');

  // Result items must remain fully sized even when all 108 entries are present.
  const cardLayout=await page.evaluate(()=>{
    const cards=[...document.querySelectorAll('#dsResults .dsx-result')].slice(0,16);
    const violations=[];
    for(let i=0;i<cards.length;i++){
      const r=cards[i].getBoundingClientRect();
      if(i+1<cards.length && cards[i+1].getBoundingClientRect().top < r.bottom-1) violations.push('overlapping cards '+i);
      for(const child of cards[i].children){
        if(child.classList.contains('dsx-preview')) continue;
        const c=child.getBoundingClientRect();
        if(c.bottom>r.bottom+2) violations.push('content exceeds card '+i);
      }
    }
    return violations;
  });
  assert(cardLayout.length === 0,'Result card layout overflow: '+cardLayout.join(', '));

  assert(await page.locator('#dsResults [data-skill-id]').first().getAttribute('data-skill-id') === 'dotnet/csharp-expert', 'Default list should follow official learning order');
  const indexAfterOpen = await page.evaluate(() => window.deck.index);
  assert(JSON.stringify(originalScene) === JSON.stringify(indexAfterOpen), 'Opening Explorer changed the scene/beat');
  await page.locator('#dsQuery').fill('MSTEST');
  await page.waitForTimeout(220);
  const mstest = await numResults();
  assert(mstest > 0 && mstest < 108, 'Case-insensitive MSTEST search failed');
  await page.locator('#dsQuery').fill('ＭＳＴＥＳＴ');
  await page.waitForTimeout(220);
  assert(await numResults() === mstest, 'NFKC fullwidth normalization failed');
  await page.locator('#dsQuery').fill('migrate mstest');
  await page.waitForTimeout(220);
  const andCount = await numResults();
  assert(andCount > 0 && andCount < mstest, 'AND token search failed');
  await page.locator('#dsQuery').fill('');
  await page.waitForTimeout(220);
  await page.locator('#dsPlugin').selectOption('dotnet-msbuild');
  assert(await numResults() === 21, 'Plugin filter expected 21 MSBuild Skills');
  await page.locator('#dsPlugin').selectOption('');
  await page.locator('#dsHasScripts').check();
  assert(await numResults() === 5, 'Expected 5 Skills with scripts/ directory');
  await page.locator('#dsHasScripts').uncheck();
  await page.locator('#dsHasReferences').check();
  assert(await numResults() === 37, 'Expected 37 Skills with references/ directory');
  await page.locator('#dsHasReferences').uncheck();
  await page.locator('#dsRisk').selectOption('pending');
  assert(await numResults() === 0, 'Expected all 108 risk entries reviewed');
  await page.locator('#dsRisk').selectOption('S3');
  const s3Count = await numResults();
  assert(s3Count > 0 && s3Count < 108, 'S3 candidate risk filter unavailable');
  await page.locator('#dsRisk').selectOption('');
  await page.locator('#dsQuery').fill('no-such-skill-aaaaaaaaaa');
  await page.waitForTimeout(220);
  assert(await numResults() === 0, 'Impossible query should return zero results');
  assert(await page.locator('#dsEmpty').isVisible(), 'Zero-result state is not displayed');
  await page.locator('#dsEmptyClear').click();
  assert(await numResults() === 108, 'Clear filters did not restore all Skills');
  const artCount = await page.locator('#dsResults [data-artwork="true"]').count();
  assert(artCount === 10, 'Expected ten curated original illustration previews');
  const artLoaded = await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('#dsResults [data-artwork="true"] img')];
    await Promise.all(imgs.map(img => img.decode().catch(() => {})));
    return imgs.filter(img => img.complete && img.naturalWidth > 0).length;
  });
  assert(artLoaded === 10, 'One or more original illustration assets failed to render');
  if (process.env.EXPLORER_ART_SCREENSHOT) {
    await page.locator('#dsResults [data-skill-id="dotnet/csharp-expert"]').click();
    await page.waitForTimeout(280);
    await page.screenshot({path:process.env.EXPLORER_ART_SCREENSHOT});
  }
  // Every Skill is selectable in Explorer; tabs and source links stay aligned.
  const results = await page.evaluate(() => {
    const problems = [], ids = [];
    const buttons = [...document.querySelectorAll('#dsResults [data-skill-id]')];
    for (const btn of buttons) {
      const id = btn.dataset.skillId;
      ids.push(id);
      btn.click();
      if (!document.querySelector('#dsDetailName').textContent.trim()) problems.push(id + ': empty detail title');
      if (!document.querySelector('#dsSource').href.endsWith('/plugins/' + id.split('/')[0] + '/skills/' + id.split('/')[1] + '/SKILL.md')) {
        problems.push(id + ': invalid source link');
      }
      const fileTab = document.querySelector('[data-dsx-tab="files"]');
      fileTab.click();
      if (!document.querySelector('#dsDetailContent').textContent.includes('SKILL.md')) problems.push(id + ': missing source file tree');
      const riskTab = document.querySelector('[data-dsx-tab="risk"]');
      riskTab.click();
      if (!document.querySelector('#dsDetailContent').textContent.includes('來源證據')) problems.push(id + ': missing risk evidence');
      const learnTab = document.querySelector('[data-dsx-tab="learn"]');
      learnTab.click();
      if (!document.querySelector('#dsDetailContent').textContent.includes('練習提問')) problems.push(id + ': missing practice task');
    }
    return { checked: buttons.length, distinctIds: new Set(ids).size, problems };
  });
  assert(results.checked === 108 && results.distinctIds === 108, 'Explorer failed to visit all 108 Skills');
  errors.push(...results.problems);
  // Verify a reviewed sensitive example, and a bundled script that does not automatically count as execution.
  await page.locator('#dsResults [data-skill-id="dotnet-advanced/nuget-trusted-publishing"]').click();
  await page.locator('[data-dsx-tab="risk"]').click();
  const riskDetails = await page.locator('#dsDetailContent').textContent();
  assert(riskDetails.includes('已核對') && riskDetails.includes('OIDC'), 'Verified S3 source evidence not shown');
  await page.locator('#dsQuery').click();
  const beforeArrow = await page.evaluate(() => window.deck.index);
  await page.keyboard.press('ArrowRight');
  const afterArrow = await page.evaluate(() => window.deck.index);
  assert(JSON.stringify(beforeArrow) === JSON.stringify(afterArrow), 'ArrowRight in search input changed slide');
  if (process.env.EXPLORER_SCREENSHOT) {await page.waitForTimeout(280); await page.screenshot({path:process.env.EXPLORER_SCREENSHOT});}
  await page.keyboard.press('Escape');
  assert(await page.locator('#dsExplorer').isHidden(), 'Escape did not close Explorer');
  const afterClose = await page.evaluate(() => window.deck.index);
  assert(JSON.stringify(originalScene) === JSON.stringify(afterClose), 'Closing Explorer changed scene/beat');
  // Playing is suspended on open; keyboard focus is trapped inside the dialog.
  await page.locator('#bPlay').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'true', 'Autoplay did not start');
  await page.locator('#dsOpenExplorer').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'false', 'Opening Explorer did not pause autoplay');
  await page.locator('#dsQuery').focus();
  await page.keyboard.press('Shift+Tab');
  assert(await page.evaluate(() => document.activeElement.id) === 'dsSource', 'Shift+Tab failed to wrap focus');
  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.id) === 'dsQuery', 'Tab failed to wrap focus');
  await page.locator('#dsCloseExplorer').click();
  assert(await page.locator('#bPlay').getAttribute('aria-pressed') === 'false', 'Closing Explorer unexpectedly restarted autoplay');
  // Source tree reveals actual bundled folders and allows native expanding.
  await page.locator('#dsOpenExplorer').click();
  await page.locator('#dsResults [data-skill-id="dotnet-diag/android-tombstone-symbolication"]').click();
  await page.locator('[data-dsx-tab="files"]').click();
  const scriptFolder=page.locator('#dsDetailContent summary').filter({hasText:'scripts/'});
  assert(await scriptFolder.count() === 1, 'Bundled scripts/ folder not visible');
  if(await scriptFolder.count()) {
    const previous=await scriptFolder.evaluate(node=>node.parentElement.open);
    await scriptFolder.click();
    const after=await scriptFolder.evaluate(node=>node.parentElement.open);
    assert(previous !== after, 'Directory did not expand or collapse');
  }
  await page.locator('#dsCloseExplorer').click();
  // Existing lesson buttons open the same Explorer at the selected Skill.
  await page.evaluate(() => window.deck.go(4,0));
  await page.locator('.scene[data-plugin-slide="dotnet"] .study-risk-chip').click();
  assert(await page.locator('#dsExplorer').isVisible(), 'Per-slide safety chip did not open Explorer');
  assert(await page.locator('#dsDetailName').textContent() === 'csharp-expert', 'Per-slide chip selected the wrong Skill');
  assert(await page.locator('[data-dsx-tab="risk"]').getAttribute('aria-selected') === 'true', 'Per-slide chip did not open risk tab');
  await page.locator('#dsCloseExplorer').click();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#dsOpenExplorer').click();
  assert(await page.locator('#dsExplorer').isVisible(), 'Reduced-motion Explorer failed');
  await page.locator('#dsCloseExplorer').click();
} catch (error) {
  errors.push('Unexpected browser test failure: ' + error.stack);
} finally {
  await browser.close();
}
if (pageErrors.length) errors.push(...pageErrors.map(e => 'Page error: ' + e));
console.log(JSON.stringify({allSkills:108, scriptSkills:5, referenceSkills:37, verified:108, pending:0, errors},null,2));
if (errors.length) process.exitCode = 1;

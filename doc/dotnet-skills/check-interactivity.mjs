#!/usr/bin/env node
// Verify every skill learning card and file-explorer tab in the standalone deck.
// Run: PLAYWRIGHT_DIR=<path to node_modules/playwright> node doc/dotnet-skills/check-interactivity.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

let chromium;
for (const base of [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean)) {
  try {
    ({ chromium } = createRequire(path.join(path.resolve(base), 'noop.js'))('playwright'));
    break;
  } catch { /* try next location */ }
}
if (!chromium) {
  console.error('Cannot load Playwright; set PLAYWRIGHT_DIR to a folder containing node_modules/playwright.');
  process.exit(2);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1632, height: 978 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const deckFile = path.resolve('pub/dotnet-skills/index.html');
await page.goto(pathToFileURL(deckFile).href, { waitUntil: 'load' });

const validation = await page.evaluate(() => {
  const problems = [];
  const slides = [...document.querySelectorAll('[data-plugin-slide]')];
  const map = [...document.querySelectorAll('[data-go]')];
  let cardCount = 0, fileViews = 0;

  if (slides.length !== 17) problems.push('Expected 17 plugin scenes, got ' + slides.length);
  if (map.length !== 17) problems.push('Expected 17 map links, got ' + map.length);
  if (!window.deck) problems.push('Missing player API');

  for (const slide of slides) {
    const plugin = slide.dataset.pluginSlide;
    const buttons = [...slide.querySelectorAll('[data-name]')];
    if (!buttons.length) problems.push(plugin + ': no skill cards');
    for (const button of buttons) {
      const name = button.dataset.name;
      button.click();
      cardCount++;
      const title = slide.querySelector('.study-name').textContent;
      const description = slide.querySelector('.study-desc').textContent;
      const official = slide.querySelector('.study-original').textContent;
      const href = slide.querySelector('.study-source').getAttribute('href');
      if (title !== name) problems.push(plugin + '/' + name + ': wrong title ' + title);
      if (!description.trim() || !official.trim()) problems.push(plugin + '/' + name + ': empty learning content');
      if (!href.endsWith('/plugins/' + plugin + '/skills/' + name + '/SKILL.md')) {
        problems.push(plugin + '/' + name + ': incorrect official link');
      }
      const filesTab = slide.querySelector('.study-tab[data-mode="files"]');
      filesTab.click();
      fileViews++;
      const fileEntries = [...slide.querySelectorAll('.study-tree-row')].map(x => x.textContent);
      if (!fileEntries.some(x => x.includes('SKILL.md'))) problems.push(plugin + '/' + name + ': missing SKILL.md tree node');
      if (slide.querySelector('.study-panel[data-mode="files"]').hidden) problems.push(plugin + '/' + name + ': file tab hidden');
      const sourceTab = slide.querySelector('.study-tab[data-mode="source"]');
      sourceTab.click();
      if (slide.querySelector('.study-panel[data-mode="source"]').hidden) problems.push(plugin + '/' + name + ': source tab hidden');
      slide.querySelector('.study-tab[data-mode="learn"]').click();
    }
  }
  if (cardCount !== 108) problems.push('Expected 108 cards, got ' + cardCount);
  for (const button of map) {
    button.click();
    const wanted = slides.findIndex(s => s.dataset.pluginSlide === button.dataset.go);
    const actual = window.deck?.index?.s;
    if (actual !== wanted + 4) {
      problems.push(button.dataset.go + ': map jump landed at ' + actual + ', expected ' + (wanted + 4));
    }
  }
  return { pluginScenes: slides.length, cards: cardCount, fileViews, mapLinks: map.length, problems };
});
await browser.close();
console.log(JSON.stringify(validation, null, 2));
if (errors.length) console.error('Browser errors:', errors.join('\n'));
process.exit(validation.problems.length || errors.length ? 1 : 0);

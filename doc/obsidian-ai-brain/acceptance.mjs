// Obsidian AI Brain — zero-dependency structural validation.
// Run from repository root: node doc/obsidian-ai-brain/acceptance.mjs
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { resolve } from 'node:path';

const path = resolve('pub/obsidian-ai-brain/index.html');
const html = readFileSync(path, 'utf8');
const assert = (ok, message) => { if (!ok) throw Error(message); };
assert(html.startsWith('<!DOCTYPE html>'), 'Missing DOCTYPE');
assert((html.match(/THEME:BEGIN/g) || []).length === 1, 'Missing THEME tokens');
assert((html.match(/<style>/g) || []).length === 1, 'Expected one style block');
assert((html.match(/<script>/g) || []).length === 1, 'Expected one script block');
assert(!/<script\s+[^>]*src=/i.test(html), 'External JS is not allowed');

const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(script, 'Missing player script');
new Script(script, {filename: 'obsidian-deck.js'});

const blocks = [...html.matchAll(/<section class="scene[^"]*"[^>]*>/g)];
assert(blocks.length === 18, `Expected 18 scenes; got ${blocks.length}`);
let beats = 0;
blocks.forEach((item, idx) => {
  const end = idx + 1 < blocks.length ? blocks[idx + 1].index : html.indexOf('<div class="sfoot"', item.index);
  const section = html.slice(item.index, end);
  const title = item[0].match(/data-title="([^"]+)"/)?.[1] || '?';
  assert(section.includes('<template class="say">'), `Missing speaker notes: ${title}`);
  assert(section.includes('data-part='), `Missing part: ${title}`);
  assert(section.includes('data-dur='), `Missing durations: ${title}`);
  const steps = [...section.matchAll(/data-(?:in|cur)="(\d+)"/g)].map(x => Number(x[1]) + 1);
  beats += Math.max(1,...steps);
});
assert(beats === 37, `Expected 37 beats; got ${beats}`);
assert(html.includes('prefers-reduced-motion'), 'Missing reduced motion support');
assert(html.includes('window.deck'), 'Missing player navigation API');
assert(html.includes('原創示意圖') && html.includes('畫面示意'), 'Missing mockup disclosure');
console.log(`PASS: 18 scenes, ${beats} beats, JavaScript syntax, speaker notes, player, design tokens`);

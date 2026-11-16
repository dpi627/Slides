#!/usr/bin/env node
// Cloudflare deck contract acceptance — no external dependencies.
// Run from repository root: node doc/cloudflare-free-stack/acceptance.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const read = name => readFileSync(name, 'utf8');
const deck = read('pub/cloudflare-free-stack/index.html');
const research = read('doc/cloudflare-free-stack/research.md');
const design = read('doc/cloudflare-free-stack/DESIGN.md');
const plan = read('doc/cloudflare-free-stack/plan.md');
const theme = read('doc/_theme/cloudflare.css');
const readme = read('README.md');
const portal = read('pub/index.html');
const sceneHeads = [...deck.matchAll(/<section class="scene[^>]*>/g)].map(x => x[0]);
let totalSteps = 0;
for (const h of sceneHeads) {
  assert.match(h, /data-title="/, 'Each scene needs data-title');
  assert.match(h, /data-part="/, 'Each scene needs data-part');
  assert.match(h, /data-dur="/, 'Each scene needs durations');
  const dur = /data-dur="([^"]+)"/.exec(h)?.[1];
  totalSteps += dur.split(',').length;
}
const checks = [
  ['doctype and single HTML', () => {
    assert.ok(deck.startsWith('<!DOCTYPE html>'));
    assert.ok(!/<(html|head|body)(\s|>)/i.test(deck));
  }],
  ['26 scenes + 67 beats', () => {assert.equal(sceneHeads.length, 26);assert.equal(totalSteps, 67);}],
  ['notes per scene', () => assert.equal((deck.match(/<template class="say">/g) || []).length, 26)],
  ['unmodified player engine hooks', () => {
    for (const s of ['window.deck =', "id=\"bPrev\"", "id=\"bNext\"", "id=\"bPlay\"", "id=\"bNotes\""])
      assert.ok(deck.includes(s), 'missing: ' + s);
  }],
  ['all five products and executable snippets', () => {
    for (const p of ['Workers', 'Pages', 'KV', 'D1', 'R2']) assert.ok(deck.includes(p), p);
    for (const s of ['npm create cloudflare@latest','wrangler deploy','kv namespace create',
      'd1 create personal-db','r2 bucket create personal-files','HttpClient'])
      assert.ok(deck.includes(s), s);
    assert.ok((deck.match(/<pre class="code"/g) || []).length >= 8);
  }],
  ['theme, source, plan', () => {
    assert.match(theme, /THEME:BEGIN cloudflare/);
    assert.match(deck, /THEME:BEGIN cloudflare/);
    for (const c of ['#FF5E1F', '#FF9911', '#404041']) assert.ok(design.includes(c), c);
    assert.match(research, /2026-11-16/);
    assert.match(plan, /26 段、67 步/);
  }],
  ['readme and portal index', () => {
    assert.ok(readme.includes('| `cloudflare-free-stack` |'));
    assert.ok(portal.includes('id="cloudflare-free-stack"'));
    assert.ok(portal.includes('data-local="cloudflare-free-stack/index.html"'));
  }],
  ['no unknown remote script dependencies', () => {
    assert.ok(!/<script\s+src=/i.test(deck));
    assert.equal((deck.match(/<script>/g) || []).length, 1);
  }],
];
let passed = 0;
for (const [name, fn] of checks) {
  try { fn(); console.log('PASS', name); passed++; }
  catch (e) { console.error('FAIL', name, e.message);process.exitCode = 1; }
}
console.log(passed + '/' + checks.length + ' static acceptance checks passed.');
console.log('Note: Visual/layout and browser playback require the repository Playwright check-deck.mjs.');

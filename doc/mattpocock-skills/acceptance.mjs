#!/usr/bin/env node
// mattpocock-skills v1.2 靜態驗收：不需 Playwright，驗證來源快照與播放器結構。
// 完整版面、動畫與可用性仍需跑 tools/check-deck.mjs。
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script, runInNewContext } from 'node:vm';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const read = path => readFileSync(join(repo, path), 'utf8');
const html = read('pub/mattpocock-skills/index.html');
const plugin = JSON.parse(read('doc/mattpocock-skills/sources/upstream/.claude-plugin/plugin.json'));
const snapshotRoot = 'doc/mattpocock-skills/sources/upstream';

function walkFiles(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walkFiles(p, base) : [relative(base, p).replaceAll('\\', '/')];
  }).sort();
}
function section(scriptStart, scriptEnd) {
  const begin = html.indexOf(scriptStart);
  assert.ok(begin >= 0, '缺少標記：' + scriptStart);
  const end = html.indexOf(scriptEnd, begin);
  assert.ok(end > begin, '缺少結尾標記：' + scriptEnd);
  return html.slice(begin, end);
}

assert.ok(html.startsWith('<!DOCTYPE html>'), '單一 HTML 缺少 DOCTYPE');
const scenes = [...html.matchAll(/<section\b[^>]*class="[^"]*\bscene\b[^"]*"[^>]*>/g)].map(m => m[0]);
const skillIds = scenes.map(s => s.match(/data-skill="([^"]+)"/)?.[1]).filter(Boolean);
assert.equal(scenes.length, 47, 'v1.2 應有 47 段（舊 44 + 3 個情境段）');
assert.equal(skillIds.length, 27, '應有 27 個 Skill 場景');
assert.equal(scenes.reduce((n,s) => n + (s.match(/data-dur="([^"]+)"/)?.[1].split(',').length ?? 0), 0),
  168, 'v1.2 應有 168 步（舊 159 + 9 個情境步）');
assert.equal((html.match(/class="arts fx"/g) ?? []).length, 4, '應有四頁跨系統產出頁');
assert.ok(html.includes('.sk[data-beat="2"] .ox'), '第 3 步應有每個 Skill 的產物樹');
assert.ok(html.includes('SKILL.md 是必要入口'), '開場應說明 Skill 不等於單一文件');

const sourcePart = section('  // 新增：Skill 本身的實體快照樹', '  // 新增：所有 27 個 Skill 的執行產物');
const sourceMatch = sourcePart.match(/\}\)\((\{[^\n]+\})\);\s*$/);
assert.ok(sourceMatch, '找不到嵌入的 sourceMap JSON');
const sourceMap = JSON.parse(sourceMatch[1]);

const outputPart = section('  // 新增：所有 27 個 Skill 的執行產物', '  // 跳段：從 deck.scenes');
const outputsStart = outputPart.indexOf('  const outputs={');
const outputsEnd = outputPart.indexOf('\n  };', outputsStart);
assert.ok(outputsStart >= 0 && outputsEnd > outputsStart, '找不到輸出資料表');
const outputLiteral = outputPart.slice(outputsStart + '  const outputs='.length, outputsEnd + 4);
const outputMap = runInNewContext('(' + outputLiteral.trim().replace(/;$/, '') + ')', {}, { timeout: 1000 });

assert.equal(plugin.skills.length, 27);
assert.deepEqual(Object.keys(sourceMap).sort(), skillIds.slice().sort(), '每個 Skill 都要有來源樹');
assert.deepEqual(Object.keys(outputMap).sort(), skillIds.slice().sort(), '每個 Skill 都要有執行產物樹');
let fileCount = 0;
for (const entry of plugin.skills) {
  const parts = entry.replace(/^\.\//, '').split('/');
  const id = parts.at(-1);
  const expected = walkFiles(join(repo, snapshotRoot, ...parts));
  assert.deepEqual(sourceMap[id].files.slice().sort(), expected, id + ' 的檔案清單與上游快照不一致');
  assert.equal(sourceMap[id].category, parts[1], id + ' 的分類有誤');
  assert.ok(expected.includes('SKILL.md'), id + ' 缺少必要入口');
  assert.ok(expected.includes('agents/openai.yaml'), id + ' 缺少 snapshot 中的介面設定');
  assert.ok(Object.values(outputMap[id]).some(items => items.length > 0), id + ' 缺少輸出說明');
  fileCount += expected.length;
}
assert.equal(fileCount, 79, '若快照更新，請同步修改文件中的檔案總數');


// v1.2 three additional project-flow scenes and offline Explorer.
const additionalTitles=['Greenfield 與 Brownfield','依工作規模決定流程','Brownfield 任務入口'];
for(const name of additionalTitles){
  assert.ok(scenes.some(scene=>scene.includes('data-title="'+name+'"')), '缺少情境段：'+name);
}
for(const id of ['mseOpen','mseExplorer','mseQuery','mseCategory','mseInvocation','mseLevel','mseScripts','mseExtras','mseResults','mseDetailTitle','mseBody','mseJump','mseSource']){
  assert.ok(html.includes('id="'+id+'"'), 'Explorer 缺少控制元件：'+id);
}
assert.ok(html.includes('function initMattSkillsExplorer'), '缺少 Explorer 互動程式');
assert.ok(html.includes("normalize('NFKC')"), '搜尋必須支援全半形 NFKC');
assert.ok(html.includes("item.skill.level.split('/')"), 'L1/L3 應能同時納入兩種分類');
assert.ok(html.includes('.fe-panel.sx') && html.includes('.fe-panel.ox'), '來源與產物應從既有檔案樹取出');
assert.ok(html.includes("get count(){return items.length;}"), 'Explorer 應使用現有 27 筆 SKILLS 作為唯一資料來源');
assert.ok(html.includes("play.click(); // pause; do not auto-resume"), '開啟搜尋前應暫停自動播放');
assert.ok(html.includes('id="mseExplorer"') && html.includes('role="dialog"') && html.includes('aria-modal="true"'), 'Explorer 必須具備對話框語意');

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 2, '保留兩層 script（引擎 + 主題）');
for (const [i, s] of scripts.entries()) {
  new Script(s[1], { filename: 'deck-script-' + i + '.js' });
}
console.log('PASS: 47 scenes / 168 beats; 27 Skill source/output trees; offline Explorer; 79 snapshot files; JS syntax.');

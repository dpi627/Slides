// 檢查 mattpocock/skills 上游有沒有變動，需要時下載新版到 sources/upstream/。
//
//   node doc/mattpocock-skills/sync-upstream.mjs                 比較 main 和 snapshot.json，只印結果，不寫檔
//   node doc/mattpocock-skills/sync-upstream.mjs --write         下載 main 到 sources/upstream/，改寫 snapshot.json
//   node doc/mattpocock-skills/sync-upstream.mjs --ref <sha>     指定版本（commit、分支、tag），預設 main
//
// 下載後用 `git diff doc/mattpocock-skills/sources/upstream` 看逐字差異，再更新 research.md 與簡報。
// 未登入的 GitHub API 每小時 60 次；這支工具每次只呼叫 2 次 API，其餘從 raw.githubusercontent.com 下載。
// 有 GITHUB_TOKEN 環境變數時會帶上。結束代碼：0 沒有差異或已寫入、1 有差異（只比較時）、2 執行失敗。

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import tls from 'node:tls';
import { fileURLToPath } from 'node:url';

// 公司網路的 TLS 檢查會換掉憑證（UNABLE_TO_GET_ISSUER_CERT_LOCALLY）：
// 除了 Node 內建的 CA，也信任作業系統憑證庫裡的 CA（等同 node --use-system-ca）
try { tls.setDefaultCACertificates([...tls.getCACertificates('default'), ...tls.getCACertificates('system')]); } catch {}

const REPO = 'mattpocock/skills';
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, 'sources', 'upstream');
const snapPath = path.join(outDir, 'snapshot.json');
const deckPath = path.join(here, '..', '..', 'pub', 'mattpocock-skills', 'index.html');

// 要追蹤的檔案：skill 本體、人看的 docs 頁、已拒絕的提案，以及幾個頂層檔案
const TRACK_DIRS = ['skills/', 'docs/', '.out-of-scope/'];
const TRACK_FILES = ['README.md', 'CHANGELOG.md', 'LICENSE', 'CLAUDE.md', 'SCOPE.md', 'GLOSSARY.md', '.claude-plugin/plugin.json'];

const args = process.argv.slice(2);
const write = args.includes('--write');
const ref = (() => { const i = args.indexOf('--ref'); return i >= 0 ? args[i + 1] : 'main'; })();

const headers = { 'User-Agent': 'slides-sync-upstream', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

// 網路偶爾會斷：連線錯誤重試 3 次；HTTP 錯誤（404、403）直接回報，不重試
async function get(url, opts, what) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, opts);
      if (!r.ok) throw Object.assign(new Error(`${what}：HTTP ${r.status}`), { http: true });
      return r;
    } catch (e) {
      if (e.http || i >= 3) throw e.http ? e : new Error(`${what}：${e.cause?.code ?? e.cause?.message ?? e.message}`);
      await new Promise(res => setTimeout(res, 800 * i));
    }
  }
}
async function api(p) {
  return (await get(`https://api.github.com/repos/${REPO}/${p}`, { headers }, `GitHub API ${p}`)).json();
}
async function raw(sha, file) {
  const r = await get(`https://raw.githubusercontent.com/${REPO}/${sha}/${file}`, { headers: { 'User-Agent': headers['User-Agent'] } }, `下載 ${file}`);
  return Buffer.from(await r.arrayBuffer());
}

const tracked = p => TRACK_FILES.includes(p) || TRACK_DIRS.some(d => p.startsWith(d));

// skills/<bucket>/<name>/SKILL.md → { name: bucket }
function skillBuckets(paths) {
  const out = {};
  for (const p of paths) {
    const m = /^skills\/([^/]+)\/([^/]+)\/SKILL\.md$/.exec(p);
    if (m) out[m[2]] = m[1];
  }
  return out;
}
// 檔案歸屬哪個 skill：skills/<bucket>/<name>/… 或 docs/<bucket>/<name>.md
function ownerOf(p) {
  let m = /^skills\/[^/]+\/([^/]+)\//.exec(p);
  if (m) return m[1];
  m = /^docs\/(?:engineering|productivity)\/([^/]+)\.md$/.exec(p);
  return m ? m[1] : null;
}
// 簡報裡每個 skill 段落：<section class="scene" … data-skill="name" … data-title="…">
async function deckScenes() {
  try {
    const html = await readFile(deckPath, 'utf8');
    const map = {};
    let i = 0;
    for (const [tag] of html.matchAll(/<section class="scene[^>]*>/g)) {
      const skill = /data-skill="([^"]+)"/.exec(tag)?.[1];
      const title = /data-title="([^"]+)"/.exec(tag)?.[1] ?? '';
      if (skill) map[skill] = `#s${i} ${title}`;
      i++;
    }
    return map;
  } catch { return {}; }
}

async function main() {
  const commit = await api(`commits/${encodeURIComponent(ref)}`);
  const sha = commit.sha;
  const tree = await api(`git/trees/${sha}?recursive=1`);
  if (tree.truncated) throw new Error('tree 被截斷，檔案太多，需要改成分段抓取');
  const files = Object.fromEntries(tree.tree.filter(t => t.type === 'blob' && tracked(t.path)).map(t => [t.path, t.sha]));
  const plugin = JSON.parse((await raw(sha, '.claude-plugin/plugin.json')).toString('utf8'));
  const now = {
    repo: REPO,
    ref,
    sha,
    date: commit.commit.committer.date,
    message: commit.commit.message.split('\n')[0],
    pluginVersion: plugin.version,
    pluginSkills: plugin.skills.map(s => s.split('/').pop()),
    buckets: skillBuckets(Object.keys(files)),
    files,
  };

  let old = null;
  try { old = JSON.parse(await readFile(snapPath, 'utf8')); } catch {}

  if (!old) console.log('還沒有 snapshot.json，視為第一次下載。');
  else if (old.sha === now.sha) console.log(`上游 ${ref} 仍是 ${now.sha.slice(0, 7)}（${now.date}），和 snapshot 相同。`);
  else {
    console.log(`snapshot：${old.sha.slice(0, 7)}（${old.date}，plugin ${old.pluginVersion}）`);
    console.log(`上游 ${ref}：${now.sha.slice(0, 7)}（${now.date}，plugin ${now.pluginVersion}）「${now.message}」`);
    if (old.pluginVersion !== now.pluginVersion) console.log(`\nplugin 版本：${old.pluginVersion} → ${now.pluginVersion}`);

    const add = now.pluginSkills.filter(s => !old.pluginSkills.includes(s));
    const del = old.pluginSkills.filter(s => !now.pluginSkills.includes(s));
    if (add.length || del.length) {
      console.log('\nplugin 收錄的 skill：');
      add.forEach(s => console.log(`  + ${s}`));
      del.forEach(s => console.log(`  - ${s}`));
    }
    const moved = [];
    for (const [name, b] of Object.entries(now.buckets)) {
      if (!old.buckets[name]) moved.push(`  + ${name}（新出現在 ${b}）`);
      else if (old.buckets[name] !== b) moved.push(`  ~ ${name}：${old.buckets[name]} → ${b}`);
    }
    for (const [name, b] of Object.entries(old.buckets)) if (!now.buckets[name]) moved.push(`  - ${name}（從 ${b} 移除）`);
    if (moved.length) { console.log('\nskill 的新增、移除、換 bucket：'); moved.forEach(l => console.log(l)); }

    const changed = new Set([...Object.keys(now.files), ...Object.keys(old.files)].filter(p => now.files[p] !== old.files[p]));
    const scenes = await deckScenes();
    const bySkill = {}, others = [];
    for (const p of changed) {
      const o = ownerOf(p);
      const mark = !old.files[p] ? '+' : !now.files[p] ? '-' : '~';
      if (o) (bySkill[o] ??= []).push(`${mark} ${p}`);
      else others.push(`${mark} ${p}`);
    }
    if (Object.keys(bySkill).length) {
      console.log('\n有變動的 skill（括號內是受影響的簡報段落）：');
      for (const [s, list] of Object.entries(bySkill).sort()) {
        console.log(`  ${s}${scenes[s] ? `（${scenes[s]}）` : now.pluginSkills.includes(s) ? '（簡報沒有這一段）' : '（不在 plugin，只影響 research.md）'}`);
        list.forEach(l => console.log(`      ${l}`));
      }
    }
    if (others.length) { console.log('\n其他檔案：'); others.forEach(l => console.log(`  ${l}`)); }
    if (!changed.size && !add.length && !del.length) console.log('\n追蹤的檔案沒有變動。');
    console.log(`\n逐字差異：gh api repos/${REPO}/compare/${old.sha.slice(0, 7)}...${now.sha.slice(0, 7)}，或加 --write 下載後用 git diff 看。`);
  }

  if (!write) return old && old.sha !== now.sha ? 1 : 0;

  await rm(outDir, { recursive: true, force: true });
  const list = Object.keys(files);
  let next = 0;
  async function worker() {
    while (next < list.length) {
      const p = list[next++];
      const dest = path.join(outDir, ...p.split('/'));
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, await raw(sha, p));
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  await writeFile(snapPath, JSON.stringify(now, null, 2) + '\n');
  console.log(`\n已下載 ${list.length} 個檔案到 ${path.relative(process.cwd(), outDir)}，snapshot 改為 ${sha.slice(0, 7)}。`);
  return 0;
}

main().then(code => process.exit(code), e => { console.error('失敗：' + e.message); process.exit(2); });

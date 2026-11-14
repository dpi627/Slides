# 製作規範

這份規範讓主題可以持續增加、每份簡報可以獨立迭代。改了規範，就在文末的「規範修訂紀錄」記一筆。

## 1. 目錄與命名

每個主題各自獨立：來源資料和計畫放在 `doc/<slug>/`，輸出放在 `pub/<slug>/`。主題之間不互相引用檔案，播放器引擎也是複製一份，所以改一個主題不會影響其他主題。

| 位置 | 內容 |
|---|---|
| `doc/<slug>/research.md` | 資料蒐集：範圍、參考資料、事實查核、發現。每個主題必備 |
| `doc/<slug>/plan.md` | 製作計畫：目標、受眾、形式、大綱、決策、版本紀錄。每個主題必備 |
| `doc/<slug>/sources/` | 需要時才建立，放原始資料：需求方提供的檔案、截圖、下載的文件 |
| `doc/<slug>/` 其他檔案 | 講稿草稿等輔助文件 |
| `doc/_template/` | 範本：`research.md`、`plan.md`、播放器 `player.html`。`_` 開頭的資料夾是共用或範本，不是主題 |
| `doc/_theme/` | 主題（字型、顏色、logo）的 token 契約與主題檔，見 `doc/_theme/README.md` |
| `pub/<slug>/index.html` | 輸出：互動式網頁簡報，單一 HTML |
| `pub/<slug>/assets/` | 需要時才建立，放簡報畫面用到的圖片等素材 |
| `pub/index.html` | 入口頁：列出所有簡報。清單由 `tools/build-portal.mjs` 產生，見第 2 節「入口頁」 |
| `tools/` | 共用工具腳本：`check-deck.mjs`（自動檢查）、`build-portal.mjs`（更新入口頁）、`apply-theme.mjs`（換主題）。簡報不引用這裡的檔案 |

來源資料一律放在該主題的 `doc/<slug>/`。`pub/` 只放要發佈的東西。

slug 規則：

- 只用小寫英文、數字、連字號，例如 `cicd-intro`、`git-basics`。
- 同一系列用相同前綴，例如 `cicd-intro`、`cicd-advanced`。
- slug 一經發佈就不改，因為 README 索引、計畫和線上連結都靠它對應。

## 2. 新增主題流程

先完成資料蒐集，再寫大綱，最後才製作簡報。

1. **建立：**取 slug，把 `doc/_template/` 的 `research.md` 和 `plan.md` 複製到 `doc/<slug>/`。
2. **資料蒐集：**先在計畫寫下目標與受眾，當作蒐集範圍。接著在 `research.md` 列參考資料、逐項查核指令行為與版本號、記下發現，原始檔放 `sources/`。第 5 節「完成確認」全部打勾後，狀態改成「完成」。
3. **計畫：**根據蒐集結果寫形式、主軸範例、大綱、決策，跟需求方確認方向。
4. **製作：**資料蒐集完成、計畫確認後才開始。複製 `doc/_template/player.html`（見第 4 節），填好 THEME 區塊，再寫本主題的場景。製作中發現要補的資料，先記進 `research.md` 再改簡報。
5. **檢查：**跑 `node tools/check-deck.mjs pub/<slug>/index.html`，再跑過第 6 節的檢查清單。
6. **發佈：**發佈到 claude.ai Artifact，把連結寫進計畫和 README 主題索引，再更新入口頁（見下方）。
7. **迭代：**每次改版在計畫的「版本紀錄」寫下改了什麼、為什麼改。更新既有主題時，用原本的連結發佈，保留同一個網址。改版後一樣要更新入口頁，封面、版本和日期才會跟上。

### 入口頁

`pub/index.html` 是所有簡報的入口，發佈在 README 主題索引上方的連結。它列出主題索引裡的每份簡報：封面截圖、章節、段數、自動播放時間、版本與日期。版面幾乎滿版，最上方一條工具列放名稱、搜尋框、分類篩選、檢視方式切換（清單／電視牆，電視牆一排四個封面）和「播放操作」按鈕；檢視方式記在觀看者自己的瀏覽器。網址加 `#wall` 直接開電視牆。

每次新增或改版簡報、更新 README 主題索引之後：

1. 跑 `node tools/build-portal.mjs`（需要 `PLAYWRIGHT_DIR`，用來拍封面）。簡報檔有變更的才重拍，`--shots` 全部重拍。
2. 看工具印出的「注意」：簡報不在主題索引、計畫的段數和簡報不符、還沒有線上連結等。
3. 用 README 裡入口頁的連結重新發佈 `pub/index.html`，保留同一個網址。

入口頁的資料都從既有檔案讀取，不另外維護：

| 資料 | 來源 |
|---|---|
| 順序、分類、線上連結、版本 | README 主題索引的「主題」「分類」「線上版本」「狀態」欄。沒列在索引的簡報不會出現。分類是篩選標籤，多個用「、」分隔，新主題盡量沿用既有的標籤 |
| 標題、副標、說明 | 簡報的 `<title>`、封面的 `.eyebrow` 和 `.title-sub` |
| 章節、段數 | 簡報各段的 `data-part`（去掉「第一部分 · 」這類序號）、`<section class="scene">` 的數量 |
| 自動播放時間 | 計畫「形式」的「規模：N 段、N 步，自動播放約 N 分鐘」，照範本的寫法才讀得到 |
| 日期 | 計畫的「最後更新」和版本紀錄中最新的日期 |
| 封面、色票 | 第一段的截圖（JPEG data URI，入口頁仍是單一 HTML）；THEME 區塊的名稱與 `--ink`、`--fg`、`--accent` |

- `<!-- DECKS:BEGIN -->` 到 `<!-- DECKS:END -->` 由工具產生，不要手動修改。區塊以外的版面、說明文字可以直接改。
- 入口頁也有 THEME 區塊（預設 `default`），`apply-theme.mjs` 不指定檔案時會一起套用。
- 本機直接開 `pub/index.html` 時連到同資料夾的簡報檔；線上版本連到各簡報的 Artifact，還沒發佈的標示「尚未發佈」。

## 3. 內容原則

- **受眾預設：**工程師，但不少資深同仁不熟 git、可能缺少 .NET 經驗、沒寫過網頁或用過 IIS。
- **由簡入繁：**先用最單純的真實情境（例如 Console 程式發行到網芳）。新概念要等有具體理由時才加入，例如「用了 NuGet 套件所以拆出 restore」「有了測試所以加 test」。
- **對應實際動作：**每個名詞都對應到觀眾本來就在做的事。用工程師熟悉的操作舉例，不過度比喻。
- **一段一個重點：**每段（scene）只講一件事。細節放講稿，不塞進畫面。
- **指令要能執行：**畫面上的指令和 YAML 必須正確可用。範例名稱用明顯的代稱：`ReportTool`、`\\fs01`、`acme`、`example.com`。
- **事實查核：**版本號與工具行為查官方文件，結果和查核日期記在 `research.md`。查不到或沒查的，標「待查核」，不要寫成確定的事。
- **語言：**zh-TW。技術名詞、指令、程式碼保留原文。

## 4. 播放器

每個主題預設只輸出一份互動式網頁簡報 `pub/<slug>/index.html`：自含的 HTML，1600×900 的固定舞台，依視窗等比縮放，可以逐步解說，也可以自動播放。PPTX、PDF、影片都不是預設輸出，需要時在計畫的「形式」寫明理由。播放器範本是 `doc/_template/player.html`。

### 引擎與內容的分界

開新簡報時，複製 `doc/_template/player.html`，保留引擎、改寫內容：

| 保留（引擎） | 改寫（內容） |
|---|---|
| CSS：THEME 區塊的 token 名稱、衍生 token、外框（舞台、控制列、講稿）、場景與進場、程式碼視窗、封面基本樣式 | CSS：THEME 區塊的值（本主題的視覺識別）、「本主題的場景 CSS」以下的全部 |
| JS：第一個 `<script>` 整段（上色、進場、計時器、hook、導覽、控制列、縮放、`window.deck`、啟動） | JS：第二個 `<script>` 起的本主題 hook 與資料 |
| HTML：`.app`、`.viewport`、`.stage`、`.sfoot`、控制列、講稿面板 | HTML：所有 `<section class="scene">` |

引擎有修正或新功能時，先改範本，再視需要同步到各簡報，並在各自的版本紀錄註明。`cicd-intro` v4 起也使用這套引擎。

引擎用到的 class 是保留名稱，場景 CSS 不要重複使用，否則會改到外框或控制列：`app`、`viewport`、`stage`、`sfoot`、`brand`、`bar`、`btns`、`btn`、`where`、`segs`、`seg`、`notes`、`scene`、`active`、`instant`、`sh`、`eyebrow`、`fx`、`fade`、`on`、`cur`、`typed`、`done`、`card`、`chip`、`punch`、`win`、`win-bar`、`ps`、`code`、`ln`、`hot`、`focused`、`t-*`、`s-title`、`title`、`title-sub`、`keys`。

### 場景標記

```html
<section class="scene" data-title="名詞對照" data-part="第二部分 · 交給 CI/CD" data-dur="7000,7000,7000">
  <header class="sh"><p class="eyebrow">第二部分 · 交給 CI/CD</p><h2>標題</h2></header>
  …內容…
  <template class="say"><li>講稿重點</li></template>
</section>
```

| 標記 | 作用 |
|---|---|
| `data-title` | 進度列提示與講稿標題 |
| `data-part` | 舞台左下角的部分名稱 |
| `data-dur` | 自動播放時每一步停留幾毫秒，用逗號分隔，預設 5500 |
| `data-beats` | 指定步數。只有 `data-hook` 的場景需要，其他自動計算 |
| `data-hook` | 自訂動畫，對應 `deck.hook(name, …)` |
| `data-interactive` | 加在可拖曳、可操作的區塊上，點這裡不會換頁 |
| `data-bleed` | 刻意超出舞台的裝飾元素，自動檢查會略過 |
| 第一段加 `class="active"` | 載入時直接顯示。封面不放 `.fx`，確保靜止時內容完整 |

### 逐步出現（beat）

| 標記 | 作用 |
|---|---|
| `.fx` + `data-in="n"` | 第 n 步出現（預設 0），往上淡入 |
| `.fx.fade` | 只淡入，不位移 |
| `data-out="n"` | 第 n 步消失。與另一個 `data-in="n"` 疊在同一格就能做替換 |
| `data-cur="n"` | 只在第 n 步加上 `.cur`，用來標示目前重點，例如解說卡片 |
| 容器加 `data-stagger="120"` | 子元素 `.fx` 依序延遲，單位毫秒，同一個 `data-in` 為一組 |
| `style="--d:300ms"` | 手動指定延遲 |
| `.typed` | 打字效果，只用於 ASCII 等寬字。中文加 `.em`，寫成 `class="typed em"` |

步數由場景內 `data-in`、`data-cur` 的最大值，以及 `data-focus` 的段數自動算出。場景目前的步數也會寫在 `section` 的 `data-beat` 屬性上，CSS 可以用 `.scene[data-beat="2"] …` 依步驟改樣式。

CSS keyframes 動畫：場景進場時自動從頭播放，倒退或開啟「減少動態」時直接跳到結束狀態；不在畫面上的場景會暫停。按 `R` 重播目前這一步。

### 程式碼視窗

```html
<pre class="code" data-lang="yaml" data-focus="4-6|10|12-15" style="--ln0:20">…</pre>
```

- `data-lang`：`yaml`、`ps`、`sh`、`ts`、`js`、`cs`、`md`、`css`、`html`。沒有對應規則就不上色。要支援新語言，在 JS 的 `RULES` 加規則。
- `data-focus`：每一步要標亮的行，用 `|` 分隔各步，例如 `4-6`、`2-3,10`。空字串表示不標亮。
- `--ln0`：行號起始偏移，用於「接續」的程式碼。`--cfs` 調整字級。
- 程式碼內容從行首開始寫，不要縮排對齊 HTML。

### 自訂動畫（hook）

在引擎之後的 `<script>` 註冊，兩種寫法：

```js
// 1. 函式：每一步都從頭重建狀態
deck.hook('run', (scene, beat, animate) => { … });

// 2. 物件：有持續動畫（Canvas、WebGL、requestAnimationFrame）時用
deck.hook('orbit', {
  enter(scene) { /* 開始動畫迴圈 */ },
  leave(scene) { /* 停止迴圈、釋放資源 */ },
  beat(scene, beat, animate) { /* 依步驟改參數 */ },
});
```

- 每一步都要從頭重建該步的狀態：先 reset，再立即套用之前所有步的結果，最後播放這一步。`animate=false` 時全部立即套用。
- 計時一律用 `deck.later(ms, fn)`，換步時引擎會把未完成的計時立即做完，換場景時取消。
- 持續動畫只在 `enter` 到 `leave` 之間執行，離場一定要停。`deck.reduced` 為 true 時只畫靜止的一格。
- 用到主題色時用 `deck.css('--accent')` 讀。
- module script（例如 three.js）載入比引擎晚也沒關係：註冊時如果該場景正在畫面上，會立即呼叫 `enter` 和 `beat`。
- 場景要自己用某些按鍵（例如遊戲）：在 capture 階段 `addEventListener('keydown', fn, true)`，處理後 `preventDefault()`，引擎就不會換頁。只在自己的場景是 active 時攔截。
- `window.deck` 另有 `go(s, b)`、`next()`、`prev()`、`replay()`、`index`、`scenes`、`beatsOf()`，供檢查工具使用。

### 外部函式庫

- 能用 CSS、SVG、Canvas 做到的就不載入函式庫。
- 需要時只能用 Artifact 允許的 CDN，並鎖定確切版本，版本要發佈超過兩週，記在 `research.md`。
- UMD 函式庫（例如 GSAP）用 cdnjs：`https://cdnjs.cloudflare.com/ajax/libs/<lib>/<版本>/<檔案>`。
- ES module 函式庫（例如 three.js）用 importmap 指向 jsDelivr：`https://cdn.jsdelivr.net/npm/three@<版本>/build/three.module.js`，addons 用 `three/addons/` 對應 `examples/jsm/`。
- CDN 載入失敗時，場景要顯示說明文字，不能整段空白。

### Artifact 頁面限制

- 第一行寫 `<!DOCTYPE html>`：Artifact 發佈工具只接受以它開頭的檔案，本機開啟、`check-deck` 也因此和線上一樣用標準模式。接著放 `<meta charset="utf-8">` 和 `<title>`，本機直接開也不會亂碼。不寫 `<html>`、`<head>`、`<body>`（HTML 允許省略，發佈也不需要）。
- `<title>` 是 2～4 個詞的名稱，不加說明。說明寫在發佈時的 description。
- 字型只能用 Google Fonts（寫在 THEME 區塊的 `@import`）。不能 fetch 外部資料。

## 5. 視覺

以投影為主要情境。樣式分成主題與內容兩層，規則見 [`doc/_theme/README.md`](_theme/README.md)：

- **主題（THEME 區塊）：**字型、顏色、圓角、logo 都是 token，放在 `<style>` 最前面的 THEME 區塊。token 名稱和用途是固定契約；每份簡報可以依主題特性選自己的值，做出各自的視覺識別。
- **內容：**只用 token 或用 `color-mix()` 從 token 衍生，不寫死色碼。展示內容本身的配色（動畫作品、3D 材質）放在另一個 `/* TOPIC tokens */` 區塊。
- **換 CIS：**收到公司 DESIGN.md 時，做一份 `doc/_theme/<name>.css`，用 `tools/apply-theme.mjs` 一次套用到所有簡報。

預設主題 `doc/_theme/default.css`（`cicd-intro` 使用）：

| Token | 值 | 用途 |
|---|---|---|
| `--ink` | `#0A1530` | 舞台底色 |
| `--panel` | `#0F1D3D` | 卡片 |
| `--fg` / `--dim` / `--faint` | `#E8EEF9` / `#A3B3D1` / `#6A7DA3` | 主文字／次要文字／說明 |
| `--accent` | `#FFC24B` | 唯一強調色：重點、標亮、目前步驟 |
| `--ok` / `--fail` / `--run` | `#46D99A` / `#FF6F6F` / `#6FB6FF` | 狀態色：成功／失敗／執行中，不當裝飾用 |
| `--ps` | `#012456` | PowerShell 視窗底色 |
| `--code` | `#071026` | 程式碼與 log 視窗 |

| 用途 | 預設字型 | 常用字級 |
|---|---|---|
| 標題（拉丁字） | Sora | h1 124px、h2 52px |
| 內文、中文 | Noto Sans TC | 17～28px |
| 程式碼、指令、標籤 | JetBrains Mono | 14～21px |

版面預算：

- 舞台內距為上 60、左右 84、下 64，標題區約 90px，所以內容區約 1432×650。
- 程式碼視窗的高度約為「行數 × 字級 × 1.55 + 70」，不要超過內容區。
- 等寬字一個字約 0.6 個字級寬，最長一行要放得進視窗。

## 6. 發佈前檢查清單

- [ ] `node tools/check-deck.mjs pub/<slug>/index.html` 通過（沒有 console 錯誤、超出舞台、文字被裁切），並看過總覽圖
- [ ] 加 `--reduced` 再跑一次，確認減少動態時每段都有靜止的完成畫面；用到外部函式庫的簡報再加 `--block-cdn`，確認載入失敗時有替代內容
- [ ] 每段內容不超出內容區，特別是程式碼視窗的行數和最長一行
- [ ] THEME 區塊以外沒有寫死的色碼（展示內容的 TOPIC tokens 除外）
- [ ] 畫面上的指令、版本號都已查核，記在 `research.md`，包含製作中新增的
- [ ] 每段都有講稿（`<template class="say">`）
- [ ] 自動播放時，打字和動畫都能在 `data-dur` 內播完
- [ ] JS 語法檢查：檢查工具會回報 pageerror；沒有工具時把 `<script>` 內容取出後執行 `node --check`
- [ ] 實際播放一次：下一步、上一步、跳段、`#sN` 直接開啟、`R` 重播
- [ ] 發佈後更新計畫的版本紀錄與 README 主題索引
- [ ] 跑 `node tools/build-portal.mjs` 更新入口頁，`--check` 通過，用入口頁的連結重新發佈

## 7. 版本管理

- 每個主題的版本記在自己計畫的「版本紀錄」：版本、日期、變更、原因。
- 整個資料夾是一個 git repo。每次改版 commit 一次，commit 訊息寫上主題 slug 和版本，例如 `cicd-intro v3: 前段改為 Console 範例`，跟版本紀錄對應。
- 入口頁跟著該主題一起 commit。只改入口頁本身時，commit 訊息用 `portal:` 開頭。

## 規範修訂紀錄

| 日期 | 變更 |
|---|---|
| 2026-10-22 | 初版：由 `cicd-intro` 的製作經驗整理 |
| 2026-10-23 | 新增 `research.md`：先完成資料蒐集再製作，來源資料集中在 `doc/<slug>/`，事實查核從計畫移過去；預設只輸出互動式網頁 |
| 2026-10-23 | 播放器抽成範本 `doc/_template/player.html`；樣式分成 THEME 區塊與內容，新增 `doc/_theme/` 與 `tools/`（自動檢查、換主題）；hook 支援 enter／leave、`R` 重播、`data-interactive`；每份簡報可有自己的視覺識別 |
| 2026-10-24 | 新增入口頁 `pub/index.html` 與 `tools/build-portal.mjs`：每次新增或改版簡報後更新入口頁並重新發佈；`apply-theme.mjs` 不指定檔案時也套用到入口頁 |
| 2026-10-30 | Artifact 發佈工具要求檔案以 `<!DOCTYPE html>` 開頭，規則改成第一行寫 doctype（仍不寫 `<html>`、`<head>`、`<body>`）；範本、各簡報與入口頁一併補上，內容不變，各簡報不另升版本 |

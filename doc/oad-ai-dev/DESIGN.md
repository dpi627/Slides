---
version: alpha
name: OAD - Optimized AI Development
description: 專屬 OAD 工程簡報的輕色系設計規範；所有品牌色彩值源自需求方提供的調色盤。
colors:
  color-primary-1: "#ca4300"
  color-primary-2: "#f6f9fc"
  color-primary-3: "#3c515b"
  color-secondary-1: "#900c3f"
  color-secondary-2: "#49738b"
  color-secondary-3: "#799eaf"
  color-secondary-4: "#d8e1e6"
  color-base-grey-900: "#252525"
  color-base-grey-700: "#555"
  color-base-grey-600: "#666"
  color-base-grey-500: "#999"
  color-base-grey-400: "#bebebe"
  color-base-grey-300: "#dcdcdc"
  color-base-grey-200: "#f2f2f2"
  color-base-grey-100: "#fafafa"
  color-base-white: "#fff"
  color-base-danger: "#f5262e"
  color-base-warning: "#faa61a"
  color-base-success: "#57c785"
  color-base-focus: "#348df7"
  color-transparent: "rgba(255, 255, 255, 0)"
  color-scale-orange-200: "#ffd0ac"
  color-scale-orange-400: "#f60"
  color-scale-orange-600: "#b03500"
  color-scale-orange-700: "#8e2600"
  color-scale-cobalt-100: "#e4ecfe"
  color-scale-cobalt-400: "#599cf9"
  color-scale-cobalt-500: "#348df7"
  color-scale-cobalt-600: "#0974e7"
  color-scale-cobalt-700: "#0869c4"
  color-scale-plum-400: "#f08298"
  color-scale-plum-600: "#b81647"
  color-scale-charcoal-200: "#c7d2da"
  color-scale-charcoal-600: "#304249"
  color-scale-blue-600: "#365d81"
  color-scale-blue-700: "#2e506b"
  color-scale-grey-800: "#333"
  color-scale-red-500: "#f5262e"
  color-scale-green-500: "#57c785"
  scale-colors-sgs-green-800: "#246436"
  scale-colors-sgs-cobalt-800: "#064F8A"
  color-custom-impactnow-green: "#2e7064"
  color-custom-digitaltrust-blue: "#001f3f"
typography:
  display:
    fontFamily: "Chiron GoRound TC, Microsoft JhengHei, sans-serif"
    fontSize: 4rem
    fontWeight: 700
    lineHeight: 1.1
  heading:
    fontFamily: "Chiron GoRound TC, Microsoft JhengHei, sans-serif"
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Chiron GoRound TC, Microsoft JhengHei, sans-serif"
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Chiron GoRound TC, Microsoft JhengHei, sans-serif"
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.4
  code:
    fontFamily: "Cascadia Mono, Consolas, Chiron GoRound TC, monospace"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 8px
  md: 14px
  lg: 22px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
components:
  action-primary:
    backgroundColor: "{colors.color-primary-1}"
    textColor: "{colors.color-base-white}"
    rounded: "{rounded.sm}"
    padding: 12px
  action-secondary:
    backgroundColor: "{colors.color-base-white}"
    textColor: "{colors.color-primary-3}"
    rounded: "{rounded.sm}"
    padding: 12px
  canvas:
    backgroundColor: "{colors.color-primary-2}"
    textColor: "{colors.color-primary-3}"
  surface:
    backgroundColor: "{colors.color-base-white}"
    textColor: "{colors.color-primary-3}"
    rounded: "{rounded.md}"
---

# OAD｜Optimized AI Development — Design System

> **範圍**：僅適用 `doc/oad-ai-dev/` 與 `pub/oad-ai-dev/`，**不**取代 `doc/_theme/` 的共用規範，也不修改其他簡報。專案既有 `doc/conventions.md`、`doc/_theme/README.md`、`doc/oad-ai-dev/plan.md` 仍需遵循。
>
> **狀態**：v1.1／2026-11-16，**已於 `oad` 分支套用到簡報草稿、尚未進行完整視覺驗收及線上發佈**。OAD v2 使用獨立的 [`doc/_theme/oad-cis.css`](../_theme/oad-cis.css)，其他主題與已發佈 Artifact 不變。
>
> **格式**：參考 Google Labs 公開的 [DESIGN.md alpha 規格](https://github.com/google-labs-code/design.md)，使用 YAML frontmatter 的設計 tokens 配合 Markdown 用途與意圖說明；仍以本儲存庫現有播放器 THEME token 契約作為實際相容性要求。Google 格式仍處 alpha，未宣稱已通過其 CLI lint。

## Overview

### 視覺定位

- **設計目標**：正式、精簡、可讀性優先的技術簡報。用公司色票建立清楚而不花俏的專業感，適用工程師向工程師說明 AI 與軟體開發演進。
- **主題氣氛**：大面積冰白與石墨文字；橘色負責關鍵焦點，酒紅僅負責另一條事件類別，藍灰用於資訊架構。不是每個色票都要同時出現在每張投影片。
- **資訊密度**：一個 Scene 一個論點，每張至多一個主視覺；時間軸可以逐步揭露細節。資料和註記優先可視，避免單純裝飾動畫。
- **適用範圍**：OAD 技術發展時間軸、產業新聞（投資／資安／裁撤）、Git Graph、Agent 泳道、流程圖、終端機、資料圖表、講者備註。
- **語言**：正體中文（台灣）；技術名詞保留原文，文字風格中立、不過度渲染資安與裁員因果關係。

## Colors

### 1. 指定色票的角色與優先順序

| 角色 | 指定色 | 使用位置 | 禁止事項 |
|---|---|---|---|
| Primary／品牌強調 | `#ca4300` | 現在時間點、重點字、主要 CTA、進度重點 | 不大面積覆蓋文字背景造成閱讀壓力 |
| Canvas／背景 | `#f6f9fc` | 投影片背景、留白區 | 不用純白卡片與此背景做低對比辨識 |
| Ink／主文字 | `#3c515b` | 標題、內文、關鍵說明 | 不降低透明度到無法辨識 |
| Plum／重大事件 | `#900c3f` | 投資、資安、裁撤等「第二軌」或對比／警示章節 | 不將「裁員」一律畫成既定 AI 因果 |
| Slate Blue／輔助資訊 | `#49738b` | 次標題、連線、圖例、相鄰時間點 | 小字須核對對比 |
| Soft Blue／非關鍵資訊 | `#799eaf` | 裝飾連線、背景層次、次要區塊 | 避免直接當淡底上的小字 |
| Border／分隔 | `#d8e1e6` | 卡片邊界、表格分隔、時間軸輔助線 | 不靠細邊線單獨區分狀態 |
| Neutrals／基礎 | `#252525`、`#fff` | 卡片、一般程式碼視窗；終端機另保留舊色票 | 不直接把新底色覆蓋終端機模擬 |
| Status／狀態 | `#f5262e`、`#faa61a`、`#57c785`、`#348df7` | 錯誤、警示、成功、鍵盤焦點 | **不能只靠色彩**傳達狀態；文字一定要有標籤 |

### 2. 完整 CSS 品牌變數（原值保留）

以下為**需求方提供的完整 RGB／HEX 色票**。HEX 縮寫（如 `#fff`、`#f60`）保留原樣；RGB 三元組供 `rgb(var(--color-primary-1-rgb))` 一類用法，與對應 HEX 色值一致。此區是原始來源色盤，**不是播放器已套用的 CSS**。

```css
:root {
  --color-primary-1-rgb: 202, 67, 0;
  --color-primary-2-rgb: 246, 249, 252;
  --color-primary-3-rgb: 60, 81, 91;
  --color-secondary-1-rgb: 144, 12, 63;
  --color-secondary-2-rgb: 73, 115, 139;
  --color-secondary-3-rgb: 121, 158, 175;
  --color-secondary-4-rgb: 216, 225, 230;
  --color-base-grey-900-rgb: 37, 37, 37;
  --color-base-white-rgb: 255, 255, 255;

  --color-primary-1: #ca4300;
  --color-primary-2: #f6f9fc;
  --color-primary-3: #3c515b;
  --color-secondary-1: #900c3f;
  --color-secondary-2: #49738b;
  --color-secondary-3: #799eaf;
  --color-secondary-4: #d8e1e6;
  --color-base-grey-900: #252525;
  --color-base-grey-700: #555;
  --color-base-grey-600: #666;
  --color-base-grey-500: #999;
  --color-base-grey-400: #bebebe;
  --color-base-grey-300: #dcdcdc;
  --color-base-grey-200: #f2f2f2;
  --color-base-grey-100: #fafafa;
  --color-base-white: #fff;
  --color-base-danger: #f5262e;
  --color-base-warning: #faa61a;
  --color-base-success: #57c785;
  --color-base-focus: #348df7;
  --color-transparent: rgba(255, 255, 255, 0);
  --color-scale-orange-200: #ffd0ac;
  --color-scale-orange-400: #f60;
  --color-scale-orange-600: #b03500;
  --color-scale-orange-700: #8e2600;
  --color-scale-cobalt-100: #e4ecfe;
  --color-scale-cobalt-400: #599cf9;
  --color-scale-cobalt-500: #348df7;
  --color-scale-cobalt-600: #0974e7;
  --color-scale-cobalt-700: #0869c4;
  --color-scale-plum-400: #f08298;
  --color-scale-plum-600: #b81647;
  --color-scale-charcoal-200: #c7d2da;
  --color-scale-charcoal-600: #304249;
  --color-scale-blue-600: #365d81;
  --color-scale-blue-700: #2e506b;
  --color-scale-grey-800: #333;
  --color-scale-red-500: #f5262e;
  --color-scale-green-500: #57c785;
  --scale-colors-sgs-green-800: #246436;
  --scale-colors-sgs-cobalt-800: #064F8A;
  --color-custom-impactnow-green: #2e7064;
  --color-custom-digitaltrust-blue: #001f3f;
}
```

### 3. 適配 Slides 播放器現有 THEME token

Slides 的播放器需要 `--ink`、`--fg`、`--accent` 等**語意化** token。未來建立獨立 `doc/_theme/oad-cis.css` 時，請依下列規則轉換；不得將全站 `default.css` 或其他主題一併覆蓋。

```css
/* 示例映射，供未來 THEME:BEGIN oad-cis 的 :root 使用；此處不代表已套用 */
:root {
  color-scheme: light;
  --void: var(--color-base-grey-900);      /* 舞台外層 */
  --ink: var(--color-primary-2);           /* 舞台底色 */
  --panel: var(--color-base-white);        /* 卡片 */
  --raise: var(--color-base-grey-200);     /* 卡片凸起物 */
  --line: color-mix(in srgb, var(--color-primary-3) 16%, transparent);
  --line-2: color-mix(in srgb, var(--color-primary-3) 28%, transparent);
  --grid: color-mix(in srgb, var(--color-secondary-3) 16%, transparent);
  --fg: var(--color-primary-3);
  --dim: var(--color-secondary-2);
  --faint: var(--color-base-grey-700);
  --accent: var(--color-primary-1);
  --on-accent: var(--color-base-white);
  --ok: var(--scale-colors-sgs-green-800);
  --fail: var(--color-scale-plum-600);
  --run: var(--scale-colors-sgs-cobalt-800);
  --code: var(--color-base-grey-900);
  --code-fg: var(--color-primary-2);
  --ps: #0E2A52; /* 終端機模擬例外：保留 OAD v1 的舊色票 */
  --radius: 14px;
  --radius-sm: 8px;
  --f-display: "Chiron GoRound TC", "Microsoft JhengHei", sans-serif;
  --f-body: "Chiron GoRound TC", "Microsoft JhengHei", sans-serif;
  --f-mono: "Cascadia Mono", Consolas, "Chiron GoRound TC", monospace;
  --brand-logo: none;
  --brand-w: 0px;
}
```

> **實作注意**：實際 v2 主題為 [`doc/_theme/oad-cis.css`](../_theme/oad-cis.css)，在 `oad` 分支已套用。**終端機模擬保留既有 `#17201C` 背景、`#DCE5DF` 字色、`#0B6E66` 提示強調色，以及原始 syntax palette 和 PowerShell 藍色**；`.terminal-demo` 透過局部 CSS 變數與新品牌色隔離。`doc/_theme/` 的 CSS 主題是可直接抽換的獨立 THEME 區塊。維護 `oad-cis.css` 時，須把「完整 CSS 色票」與上述播放器映射放進**同一個 THEME 區塊**，補齊既有 `--syn-*` syntax tokens，參考 `doc/_theme/sample-light.css`。此處 `var(--color-...)` 在沒有原始色盤一起載入時不會運作；不可單獨複製映射片段直接套用。

### 4. 無障礙對比標準

以 WCAG 2.2 AA 為目標：一般文字對比 **至少 4.5:1**、大型字至少 **3:1**；元件邊界／圖形資訊視情境至少 **3:1**。以下比值按 sRGB 計算、四捨五入：

| 組合 | 對比約值 | 用途 |
|---|---:|---|
| `#3c515b`／`#f6f9fc` | **7.89:1** | 預設標題、正文 |
| `#ca4300`／`#f6f9fc` | **4.61:1** | 可用於一般強調文字（不要降低不透明度） |
| `#fff`／`#ca4300` | **4.87:1** | 強調按鈕、橘底白字 |
| `#900c3f`／`#fff` | **9.09:1** | 專題事件、風險標題 |
| `#49738b`／`#f6f9fc` | **4.84:1** | 可用於次要文字 |
| `#999`／`#fff` | **2.85:1** | **不適合正常大小的內文** |
| `#348df7`／`#fff` | **3.33:1** | 可以當非文字焦點指示，**不能當普通小字** |
| `#57c785`／`#fff` | **2.12:1** | 適合作淺色填色；成功訊息文字改用較深 `#246436` |

- 需保留可見焦點框（至少 2px）及文字／圖形辨識；危險／成功／進行中同時加上圖示、文字或位置區分。
- 上表是**指定純色配對**的計算值，不代表實際有透明度、陰影、漸層、動畫時已全部通過驗證。正式發佈前需實際檢查。

## Typography

| 層級 | 建議字型 | 1600×900 投影片尺寸參考 | 字重 |
|---|---|---:|---|
| 英文品牌／大型數字 | Chiron GoRound TC | 64–88px | 700 |
| 主標題 | Chiron GoRound TC | 48–64px | 700 |
| 小節標題 | Chiron GoRound TC | 32–40px | 600–700 |
| 內文／時間軸敘述 | Chiron GoRound TC | 24–32px | 400–500 |
| 註解／資料來源 | Chiron GoRound TC | 18–22px（資料量多時，需確保可讀） | 400–500 |
| 程式碼與終端機 | Cascadia Mono／Consolas（等寬排版例外） | 20–26px | 400–500 |

- 字型優先採 Google Fonts 與可靠備援；繁體中文字重區分應能在投影機上清楚呈現，避免過細文字。
- 日期採 `2025 Q1`、`2025-02-02`；重要字詞保留大小寫，如 `Vibe Coding`、`Agentic Engineering`。
- 視覺階層僅透過大小、字重、字距與留白控制；不以全部大寫或大量彩色文字替代設計層級。
- 長網址、原始參考資料不放主畫面；放講稿或附註來源。

## Layout

- **畫布**：沿用現有播放器 1600×900（16:9），與 `doc/conventions.md` 一致；不得直接改播放器外框及縮放機制。
- **安全邊界**：內容距舞台邊緣建議 64px，舞台底部預留控制／進度文字不重疊。
- **網格**：12 欄概念網格，雙欄採 7:5 或 6:6；時間軸、對照表採固定欄對齊，不為裝飾任意偏移。
- **間距**：以 8px 為基數（8／16／24／40／64）；不同章節保持一致。
- **閱讀順序**：章節眉標 → 核心論點 → 主視覺 → 來源或註解。畫面資訊優先從左到右、上到下。
- **圖表**：重要數字附統計期間、來源與口徑；投資「承諾金額」和「完成融資」不可畫成可直接相加的同一序列。
- **時間軸**：技術演進用 Primary Orange；產業新聞視類別使用 Plum、Slate Blue、Neutral，不額外創造未授權的彩色主題。

## Elevation & Depth

- 優先使用平面卡片與 1px 描邊；不用厚重擬物陰影或玻璃質感模糊背景。
- 層級 0：`#f6f9fc` Canvas；層級 1：`#fff` 卡片；層級 2：灰白浮層 `#f2f2f2`。
- 如需陰影，保持輕微、低擴散，且卡片仍有足夠邊界區分；視覺對比不能依賴陰影單獨承擔。

## Shapes

- 卡片 `14px`；大型容器 `22px`；小按鈕與 badge `8px`；時間軸節點可用圓形，Git 分支線可用圓角折線。
- 圖示以 Lucide 等線性 icon 為主；**不用 Emoji 作為主要功能圖示**，不使用外觀不一致的第三方圖示混搭。
- 使用簡潔 SVG／CSS 製作程式碼視窗、Git Graph、Worktree 分支、流程箭頭。避免版權不明的產品 Logo 與侵權截圖。

## Components

### 簡報通用元件

| 元件 | 結構與行為 | 視覺規則 |
|---|---|---|
| 章節頁 | 大標題 + 日期範圍 + 一句核心論點 | 背景 `#f6f9fc`；橘色局部視覺焦點 |
| 年／季時間軸 | 年度錨點、Quarter 子節點、單句事件 | 主軌橘色；當前節點增大，其他節點淡化但保持標籤 |
| 事件雙軌 | 技術演進與投資／資安／人力分離 | 主線橘色，事件類別以酒紅／藍灰標記，圖例必備 |
| Vibe Coding 比較卡 | 原始 Vibe Coding、Vibe Engineering、Agentic Engineering | 不以紅色代表某種方法「錯誤」；明確寫出場景與審查責任 |
| Git Graph／Worktree | 主分支 + 多個代理隔離分支 | 線段與 commit 點逐步出現，可逆轉操作 |
| Agent Workflow | Spec → Agent → Test → Review → PR | 簡潔泳道、可見權限界線與回饋迴圈 |
| 統計數字卡 | 數字、單位、期間、來源、口徑 | 數字最大，但單位與資料限制不能省略 |
| 程式碼／終端機 | 等寬字、行號／重點行、可讀 diff | 深色 `#252525`，避免直接複製真實帳密或公司內部網址 |
| 操作控制 | 上一步、下一步、暫停、講稿、全螢幕 | 沿用播放器引擎，不自行重寫鍵盤控制邏輯 |

### 動畫及互動規則

- 使用淡入、滑入、重點線條描繪、Git 分支延伸，作為**閱讀順序的引導**，不是純裝飾。
- 單次淡入約 160–240ms，主視覺過場約 280–450ms；避免同一畫面多個大區塊持續飛入。
- 使用播放器既有 `data-in`、`data-cur`、`data-hook`、`deck.later`，遵守退回前一步與 `prefers-reduced-motion` 語意。
- 所有關鍵資訊在減少動態模式下仍需可見；若互動元件點擊不應換頁，依規範使用 `data-interactive`。

## Do's and Don'ts

### 必須做到

1. **優先可讀性**：以 `#3c515b` 搭配 `#f6f9fc`；`#ca4300` 只作關鍵點。大量數據內容不能只看顏色判斷。
2. **僅作用 OAD**：不得替換其他簡報 THEME，也不得未經規劃修改入口頁。
3. **將本文件作為設計來源**：先規劃、改 `doc/oad-ai-dev/plan.md`，目前 `doc/_theme/oad-cis.css` 已套用於 `oad` 分支；須經 30 段實際畫面驗收後才發佈。
4. **來源可追溯**：內容來自 [時間軸研究](ai-events-timeline-2022-2026.md)、[既有研究](research.md)，不是視覺設計者自行創造史實。
5. **互動先驗收**：正式換色後使用 `node tools/check-deck.mjs pub/oad-ai-dev/index.html` 檢查排版、控制鍵與 reduced-motion；之後更新入口頁及版本紀錄。

### 不可以做

- 不把 `#999`、`#57c785`、`#348df7` 直接作為白底小文字；不使用彩度高卻低對比的長段落。
- 不擅自修改使用者提供的原始色票值、不把所有副色拿來製造彩虹效果。
- 不將「原始 Vibe Coding」描述成只要用 AI 寫 code 就是，也不將 Agentic Engineering 宣稱為已由權威組織制定的正式標準。
- 不為了表現 AI 能力擅自貼企業內部資料、API 金鑰或個人資訊；內容示範全部使用虛構專案與資料。
- 不直接把此 `DESIGN.md` 當已生效 CSS；它是**規範**，對應 CSS 是後續簡報改寫工程。

### 設計規範參考

- [Google Labs｜Stitch DESIGN.md 開放規格公告（2026-04-21）](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)
- [Google Labs｜DESIGN.md 規格與 YAML 範例（alpha）](https://github.com/google-labs-code/design.md)
- [Slides｜共用 THEME token 契約](../_theme/README.md)
- [Slides｜簡報製作規範](../conventions.md)

### 修訂紀錄

| 日期 | 版本 | 變更 |
|---|---|---|
| 2026-11-16 | v1.1 | 依使用者指定統一以 Chiron GoRound TC 呈現標題、內文與 UI；程式碼／終端機維持等寬排版，對應 oad-cis.css 與 v2 草稿 |
| 2026-11-16 | v1.0 | 初次建立 OAD 專用 DESIGN.md，完整記錄 9 組 RGB 和 43 組 HEX／RGBA 色票，定義語意色、字型、排版、元件、動畫、無障礙與播放器對照；尚未套用正式簡報 |

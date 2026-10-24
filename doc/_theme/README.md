# 主題（THEME 區塊）

每份簡報的樣式分成兩層：

| 層 | 位置 | 內容 | 誰來改 |
|---|---|---|---|
| 主題 | `<style>` 最前面的 `/* THEME:BEGIN … */` 到 `/* THEME:END */` | 字型、顏色、圓角、logo | 換公司 CIS 時整塊替換 |
| 內容 | THEME 區塊之後 | 版面、場景、動畫 | 製作簡報時寫 |

內容層只用主題 token，或用 `color-mix()` 從 token 衍生，不寫死色碼。這樣換主題時，只要替換 THEME 區塊，所有簡報就會一起換色、換字型。

## Token

名稱和用途是固定的契約。每份簡報可以有自己的值（例如動態設計主題用比較鮮豔的強調色），但不能改名稱或改用途。

| Token | 用途 | `default.css` |
|---|---|---|
| `color-scheme` | `dark` 或 `light`，讓捲軸與表單元件跟著主題 | `dark` |
| `--void` | 舞台外的底色（控制列後面） | `#050A17` |
| `--ink` | 舞台底色 | `#0A1530` |
| `--panel` | 卡片、控制列按鈕 | `#0F1D3D` |
| `--raise` | 卡片上的凸起元素（標籤、檔名） | `#172B57` |
| `--line` / `--line-2` | 細線／較明顯的邊框 | 半透明藍灰 |
| `--grid` | 舞台背景格線 | 半透明藍灰 |
| `--fg` / `--dim` / `--faint` | 主文字／次要文字／說明 | `#E8EEF9` / `#A3B3D1` / `#6A7DA3` |
| `--accent` | 唯一強調色：重點、標亮、目前步驟、進度列 | `#FFC24B` |
| `--on-accent` | 放在強調色上面的文字 | `#0A1530` |
| `--ok` / `--fail` / `--run` | 狀態色：成功／失敗／執行中，不當裝飾用 | `#46D99A` / `#FF6F6F` / `#6FB6FF` |
| `--code` / `--code-fg` | 程式碼視窗底色／文字 | `#071026` / `#DCE6F7` |
| `--syn-c` … `--syn-x` | 程式碼上色：註解、鍵、字串、運算式、變數、參數、指令 | 見 `default.css` |
| `--ps` | PowerShell 視窗底色 | `#012456` |
| `--f-display` / `--f-body` / `--f-mono` | 標題／內文／等寬字型（含備援字型） | Sora／Noto Sans TC／JetBrains Mono |
| `--radius` / `--radius-sm` | 卡片／按鈕圓角 | `16px` / `10px` |
| `--brand-logo` / `--brand-w` | 頁尾中間的 logo（`url(data:…)`）與寬度，`0px` 表示不顯示 | `none` / `0px` |

引擎另外從這些 token 算出 `--accent-soft`、`--accent-line`、`--ok-soft`、`--fail-soft`、`--run-soft`，以及程式碼視窗內的 `--code-dim`、`--code-faint`、`--code-line`（由 `--code`、`--code-fg` 算出，淺色主題下深色視窗的標題列與行號也看得清楚），換主題時不需要改。

## 寫內容時的規則

- 淡色、半透明用 `color-mix(in srgb, var(--accent) 12%, transparent)`，不要寫 `rgba(255,194,75,.12)`。
- Canvas、WebGL 要用到主題色時，用 `deck.css('--accent')` 讀，不要在 JS 裡寫色碼。
- 展示內容本身的配色（例如動畫作品、3D 材質）可以在 THEME 區塊之後另開一個 `:root`，標註 `/* TOPIC tokens */`，盡量由主題 token 衍生。換 CIS 時這一塊不會被替換。
- 程式碼視窗、PowerShell 視窗模擬的是實際工具畫面，淺色主題也可以維持深色。

## 換主題（收到 DESIGN.md 時）

1. 把 `default.css`（深色）或 `sample-light.css`（淺色、含 logo 範例）複製成新檔，例如 `doc/_theme/cis.css`，第一行改成 `/* THEME:BEGIN cis`。`sample-light.css` 已實際套用到 `cicd-intro` 的副本驗證過：全份換色、頁尾出現 logo，程式碼視窗維持深色。
2. 對照 DESIGN.md 填值：
   - 顏色：主色填 `--accent`，背景與卡片填 `--ink`、`--panel`，文字填 `--fg`、`--dim`、`--faint`。淺色主題要把 `color-scheme` 改成 `light`，`--line`、`--grid` 改成深色的半透明。
   - 字型：只能用 Google Fonts。CIS 字型不在 Google Fonts 時，改用 `@font-face` 搭配 data URI，或選最接近的 Google Fonts 字型並在 DESIGN.md 對照表註明。
   - logo：轉成 SVG data URI 填進 `--brand-logo`，再設定 `--brand-w`。
3. 先看會改哪些檔案：`node tools/apply-theme.mjs doc/_theme/cis.css --dry`
4. 套用：`node tools/apply-theme.mjs doc/_theme/cis.css`（不指定檔案就套用到 `pub/` 底下全部，包含入口頁 `pub/index.html`）
5. 每份簡報跑 `node tools/check-deck.mjs pub/<slug>/index.html`，看總覽圖確認對比和版面。
6. 在各主題計畫的「版本紀錄」記一筆，用原本的連結重新發佈。
7. 跑 `node tools/build-portal.mjs` 重拍入口頁的封面，再重新發佈入口頁。

`node tools/apply-theme.mjs --list` 會列出每份簡報目前用的主題名稱。

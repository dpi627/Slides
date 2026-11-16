# Cloudflare 免費服務簡報 — DESIGN.md

> 設計先於製作｜2026-11-16｜僅適用 `cloudflare-free-stack` 主題；不得全域套用既有簡報。

## 1. 設計目標
- 使用 Cloudflare 橘色系建立高辨識度的技術簡報，同時保留閱讀舒適性。
- 受眾：少用 Cloudflare 的 Windows／.NET 工程師；每頁一個訊息，配合流程圖、CLI 與程式碼逐步展示。
- 產物：1600×900、單一 HTML、原儲存庫播放器（講稿、鍵盤、逐步播放、reduced-motion）。

## 2. 品牌來源與色彩
以 Cloudflare 官方開源設計系統 Kumo 的 CloudflareLogo 元件原始碼為依據（**不是宣稱 Cloudflare 所有行銷素材的唯一官方色票**）：
- 橘色 `#FF5E1F`（程式碼中 `CLOUDFLARE_ORANGE`）：品牌主視覺／重點。
- 琥珀色 `#FF9911`（`CLOUDFLARE_YELLOW`）：柔和輔助亮點／漸層。
- 深灰 `#404041`（`CLOUDFLARE_TEXT_GRAY`）：品牌文字色來源。
- 官方來源：https://github.com/cloudflare/kumo/blob/main/packages/kumo/src/components/cloudflare-logo/cloudflare-logo.tsx （查核：2026-11-16）。
- 註：歷史品牌素材可見 `#F38020`／`#FAAD3F` 等不同橘色。本簡報以現行 Kumo UI 元件定義的一組色碼為主。

### 此簡報的 theme token
| Token | 顏色／用途 |
|---|---|
| `--void` | `#0A0C12` 舞台外 |
| `--ink` | `#10141D` 舞台 |
| `--panel` | `#19202B` 面板 |
| `--raise` | `#26303D` 次層 |
| `--accent` | `#FF9911` 高對比的重點，從品牌琥珀色擷取 |
| `--cf-orange` | `#FF5E1F` 品牌主橘色（TOPIC token，做主視覺和圖形） |
| `--fg` | `#FFF7EE` 主文字 |
| `--dim` | `#CFD4DC` 次文字 |
| `--faint` | `#9AA5B3` 註記文字 |
| `--code` | `#0A101A` 程式碼底色 |

品牌橘色與琥珀色以強調／圖形為主，長文字一律使用 `--fg` 或 `--dim`。維持深色背景以提高可讀性。畫面不使用橘色小字在白色背景上。

## 3. 版面
- 16:9 固定 1600×900；安全內距左右 84px、上下 60px，保留頁尾。
- 主標 52–60px、內文 24–30px、程式碼 19–23px；註記 17–20px。
- 內容通常不超過 3–5 個重點；表格分欄；精簡碼例只顯示核心行數。
- 交錯使用：大字標題、五服務矩陣、資料流圖、設定範例、終端機視窗、單一數據、選型表。
- 對比與可讀性優先，避免過量裝飾、Emoji 和無意義動態。

## 4. 動態與互動
- 使用範本 `.fx`、`data-in`、`data-cur`，每一步揭露一個概念或執行步驟。
- 流程連線和節點使用 CSS 轉場；不用無限的背景動畫。
- 支援 `prefers-reduced-motion: reduce`，所有狀態在 reduced 模式下直接呈現。
- 原播放器 `→`／`←`、`P`、`N`、`R`、`F` 保持不變。

## 5. 圖像與 logo
- 使用 CSS／inline SVG 製作抽象雲端與系統架構圖，不擅自重繪並標榜為官方 Cloudflare Logo。
- 使用 Cloudflare 產品名稱文字，避免無來源的第三方圖示；不依賴遠端圖庫。
- 只允許 Google Fonts 作為非必要外部資源，離線時使用系統字型。

## 6. 工程限制與驗收
- `doc/_theme/cloudflare.css` 是此主題的主題來源，內嵌至 `pub/cloudflare-free-stack/index.html` THEME 區塊。
- 不能使用 `tools/apply-theme.mjs` 對全部 `pub/` 執行，避免把其他主題改成 Cloudflare 色。
- 完成後檢查 5 項核心服務、每項實作、免費額度與來源、講稿、場景數、演示語法、縮放、文字溢位。
- 變更不涉及部署；提供本地檔案供合併後驗收。

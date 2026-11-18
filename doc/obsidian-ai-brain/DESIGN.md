---
name: Obsidian AI Second Brain Deck
version: "1.0"
mode: dark
canvas: "#15131b"
surface: "#211e2b"
surface_elevated: "#302b3c"
text_primary: "#f3efff"
text_secondary: "#b9b2ca"
accent: "#a882ff"
accent_dark: "#7852ee"
status_success: "#6cd6ae"
status_danger: "#ff778b"
status_info: "#8aafff"
font_display: "Space Grotesk"
font_body: "Noto Sans TC"
font_mono: "JetBrains Mono"
radius_card: 18
spacing_unit: 8
---

# DESIGN.md — Obsidian 知識圖譜簡報

## 來源與色彩策略

- 官方品牌資源：https://obsidian.md/brand
- 官方開發者色盤：https://docs.obsidian.md/Reference/CSS%20variables/Foundations/Colors
- DESIGN.md 的 Markdown 設計規範理念：https://designmd.ai/about
- 官方開發文件提供深色主題 `--color-purple: #a882ff` 與淺色 `#7852ee`。
- `--accent: #a882ff` 為官方應用程式色值參考；其餘背景／面板／語義色為**本次簡報設計衍生**，不是官方品牌規範中的指定色。
- 不變形、重繪或冒稱官方 Logo；封面抽象網路與菱形為原創裝飾，非官方標誌。

## Visual direction

以深色編輯器為基底，單一紫色引導視線；用原創圖解、模擬 UI、關係線和資料樹呈現工具邏輯。避免漸層滿版填色、裝飾性 emoji 與密集文字。圖像應占場景約 55–75%。

## Typography

- Display: Space Grotesk / Noto Sans TC，標題 52–82px（封面 122px）。
- Body: Noto Sans TC，主文 23–28px，註解最低 18px。
- Code / path: JetBrains Mono，18–22px。
- 一個場景一個主題，場景講稿包含補充資訊與來源。

## Components

- `device`：模擬 Obsidian 桌面介面；明確註明「畫面示意」。
- `nodes`：關係線圖，紫色突出目前焦點。
- `file-tree`：檔案總管樹狀排列，固定前綴呈現層次。
- `matrix`：比較表，用語簡短、避免絕對排名。
- `pipeline`：工作流程方塊與連線，用進場動畫表現讀寫方向。

## Motion

- 逐步出現：`fx[data-in]`；重點區塊逐步標亮。
- 導引線：`stroke-dasharray` 動畫；圖譜節點低幅度漂浮。
- Respect `prefers-reduced-motion`：所有流程在減少動態模式下保留完成狀態。

## Architecture & Safety

- 工作成果仍是標準 Markdown、Git 版本歷史和 `AGENTS.md`；Obsidian 只是審閱介面。
- 推薦 Repo/`docs/` Vault；與專案外共用 Vault 分離。
- 不宣稱 AI Agent 讀到所有工作目錄；須有存取權限、明確範圍與載入規則。
- ADR 經審閱，程式碼／測試是已實作行為的權威來源。
- 保留專案原本 THEME token 契約，將本檔 token 對應到 `pub/obsidian-ai-brain/index.html` 的 THEME 區塊。

## Icon / imagery

- 以 SVG 線條圖示與 HTML UI 模擬取代外部相片／emoji。
- 品牌相關 UI 為「創作示意」，不是 Obsidian 官方截圖。
- 請勿將概念圖偽稱為真實 Obsidian 畫面。

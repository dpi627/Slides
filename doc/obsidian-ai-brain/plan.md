# Obsidian × AI 第二大腦 — 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `obsidian-ai-brain` |
| 狀態 | 完成，待 PR 驗收 |
| 資料蒐集 | [research.md](research.md) |
| 設計規範 | [DESIGN.md](DESIGN.md) |
| 輸出 | `pub/obsidian-ai-brain/index.html` |
| 線上版本 | 無（依需求不部署 Claude） |
| 最後更新 | 2026-11-18 |

## 1. 目標

用簡潔的介面示意、檔案樹和動畫說明：如何把 Obsidian 當成開發知識審閱介面，讓 AI Agent 與人類使用同一套 Git-native Markdown 知識庫。

## 2. 受眾

- 工程師、技術文件維護者、初步接觸 Obsidian 者。
- 預設了解 Git、Markdown、Repo 概念；不預設理解 Obsidian 或 RAG。

## 3. 形式

- 類型：互動式網頁簡報，沿用專案播放器，16:9 / 1600×900。
- 規模：18 段、約 37 步，自動播放約 5 分鐘。
- 講稿：每段附講稿，按 N 檢視。
- 視覺：Obsidian 深色系、紫色單一強調；大面積手繪 SVG／模擬桌面 UI／檔案總管／流程圖。
- 動畫：依步數逐步標亮、節點進場、傳遞箭頭；支援減少動態。
- 限制：單一自含 HTML，不使用外部圖像 URL、動態資料或 CDN JS。
- 其他輸出：無，無部署。

## 4. 主軸範例

以 Gitree 專案作為案例：既有 Rust Source 與 Git Repo 加上 `docs/` Vault。Obsidian 供人審閱，Agent 透過 `AGENTS.md` 從相同 Markdown 檔讀取架構、決策、交接與經驗，經 PR 再回寫。

## 5. 大綱

| # | 部分 | 段落 | 視覺主角 |
|---|---|---|---|
| 00 | 開場 | Obsidian × AI 第二大腦 | 紫色晶體與檔案網路 |
| 01 | 認識 | Obsidian 是什麼 | 模擬應用程式 |
| 02 | 認識 | 典型使用情境 | 四區情境地圖 |
| 03 | 核心 | 超越 Markdown 的原生功能 | 模擬桌面功能總覽 |
| 04 | 核心 | Graph + Backlinks | 動態知識網路 |
| 05 | 核心 | Frontmatter → Base | YAML 到資料表 |
| 06 | 核心 | 沒有 Frontmatter 也能 Base | 檔名與內建欄位 |
| 07 | 核心 | Vault / Filters / 邊界 | 多個 Base 視圖 |
| 08 | 核心 | 特殊檔案與設定 | 檔案總管 |
| 09 | 比較 | Obsidian vs Notion vs Logseq vs Joplin | 比較矩陣 |
| 10 | 比較 | 工程師選型 | 決策框 |
| 11 | 第二大腦 | 三個角色與共用事實來源 | AI ↔ MD ↔ Obsidian |
| 12 | 第二大腦 | 建議 docs/ Vault | 專案檔案樹 |
| 13 | 第二大腦 | AI 記憶分層 | 層次堆疊 |
| 14 | 第二大腦 | ADR + Handoff 案例 | 雙文件 UI |
| 15 | 第二大腦 | Agent 工作循環 | Read → Code → Review → Update |
| 16 | 第二大腦 | 風險與治理 | 守門條件流程 |
| 17 | 結語 | 導入順序 | 3 階段路線圖 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 配色 | 官方開發者 CSS 深色紫色 `#a882ff` 與衍生色 | 可追溯，與 Obsidian 視覺一致 |
| 主要視覺 | 原創 SVG / HTML 模擬介面 | 自含、可動畫、無截圖權限問題 |
| Vault 位置 | 每 Repo `docs/` | Agent 讀源碼、人類審閱文件 |
| 資料連結 | 標準 Markdown 相對連結 | 跨 GitHub、CLI、Obsidian |
| 渲染 | 原播放器模板 | 與既有 Slides 一致 |
| 發布 | PR，未部署 | 需求明確 |

## 7. 驗收項目

- [x] research、plan、DESIGN 與主題獨立。
- [x] 舞台內容採圖解、模擬介面與檔案樹；無長篇段落。
- [x] 每段有講稿與資料來源。
- [x] 保留原播放器導航、播放、縮放與減少動態。
- [ ] 在具備 Playwright 的環境執行 `node tools/check-deck.mjs pub/obsidian-ai-brain/index.html` 並檢視 `contact.png`。
- [ ] 在具備 Playwright 的環境執行 `node tools/build-portal.mjs` 重建封面。
- [ ] PR 人工驗收。

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-11-18 | 新增 Obsidian 原生功能、比較與 AI 第二大腦 18 場景 | 初次製作 |

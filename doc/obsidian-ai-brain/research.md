# Obsidian × AI 第二大腦 — 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `obsidian-ai-brain` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-18 |

## 1. 範圍

- 介紹 Obsidian 與一般 Markdown 閱讀器的差異、原生功能、常見情境。
- 解釋 Vault、Frontmatter、Bases、Canvas、Graph、Backlinks 與內建檔案。
- 比較 Notion、Logseq、Joplin；依據儲存模型／協作／擴充性／Git & AI Agent 相容性評估。
- 提出專案內 `docs/` Vault 作為人類與 AI Agent 共用知識的架構、生命週期與安全邊界。
- 不示範第三方外掛、雲端同步部署、向量資料庫實作；不宣稱 Obsidian 自動提供 AI 永久記憶。

## 2. 參考資料

| 資料 | 類型 | 來源 | 用途 |
|---|---|---|---|
| Obsidian About | 官方 | https://obsidian.md/help/obsidian | 本機 Markdown、Vault |
| Core plugins | 官方 | https://obsidian.md/help/plugins | Graph / Backlinks / Canvas / Bases 等 |
| Bases | 官方 | https://obsidian.md/help/bases | 資料與檢視模型 |
| Bases syntax | 官方 | https://obsidian.md/help/bases/syntax | filters、views 與欄位 |
| Base table view | 官方 | https://obsidian.md/help/bases/views/table | Row/Column 對照 |
| Properties | 官方 | https://obsidian.md/help/properties | YAML Frontmatter |
| Canvas | 官方 | https://obsidian.md/help/plugins/canvas | JSON Canvas |
| Data storage | 官方 | https://obsidian.md/help/data-storage | `.obsidian/` 與 Git |
| Vault | 官方 | https://obsidian.md/help/vault | Vault 即資料夾 |
| Pricing | 官方 | https://obsidian.md/pricing | 免費本機、Sync/Publish 加值 |
| Brand | 官方 | https://obsidian.md/brand | 紫色品牌與 Logo 使用原則 |
| Colors | 官方開發文件 | https://docs.obsidian.md/Reference/CSS%20variables/Foundations/Colors | 深色主題紫色 #a882ff |
| DESIGN.md | 參考 | https://designmd.ai/about | 以 Markdown 規範設計 Tokens |
| Joplin | 官方 | https://joplinapp.org/help/ | 開源、離線優先 |
| Logseq | 官方網站 | https://logseq.com/ | Outliner 與知識管理定位 |
| Notion | 官方網站 | https://www.notion.com/product | 文件、資料庫與協作 |
| AGENTS.md | 開放規範 | https://agents.md/ | 開發 Agent 指示入口 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核 |
|---|---|---|---|
| Obsidian 是什麼 | 本機 Markdown 編輯器 + 知識庫；Vault 是本地資料夾 | Obsidian About / Vault | 2026-11-18 |
| YAML Frontmatter | Properties 存於 Markdown frontmatter | Properties | 2026-11-18 |
| Base 來源 | 以 Markdown 屬性、檔案屬性建立檢視；不另存複製資料列 | Bases / Syntax | 2026-11-18 |
| Base 無 Frontmatter | 可用 `file.name`、`file.mtime` 等檔案屬性 | Bases syntax | 2026-11-18 |
| Base 範圍 | Vault 查詢由 Filters 控制，可建立多個 Base | Bases / Views | 2026-11-18 |
| Canvas 格式 | `.canvas` 採 JSON Canvas 開放格式 | Canvas | 2026-11-18 |
| Vault 設定 | 根目錄 `.obsidian/`；可選擇從 Git 忽略 | Data storage | 2026-11-18 |
| Obsidian Sync | 多裝置同步是另外的服務；Git 非 Obsidian 原生協作方案 | Pricing / Sync | 2026-11-18 |
| 品牌配色 | 開發者 CSS 官方深色紫色 `#a882ff`；非宣稱為品牌官方唯一色值 | Colors / Brand | 2026-11-18 |
| AI 長期記憶 | Agent 需有檔案存取能力、明確的指引與維護程序；Obsidian 本身不會讓 Agent 自動記憶 | 架構建議（設計推論） | 2026-11-18 |

## 4. 發現與限制

- 比較表屬使用情境的定性評估；各產品版本、插件及方案可能改變功能。
- `docs/` 作為專案 Vault 最清晰；跨專案知識可另建獨立 Repo/Vault；避免巢狀 Vault。
- `AGENTS.md` 的採用及自動載入方式取決於 Agent 工具；需實測。
- 使用標準相對 Markdown 連結，以兼容 GitHub 與其他 Markdown 工具。
- AI 修改 ADR 需有 PR 與人類審閱；以程式碼／測試為「已實作行為」的依據。
- 本簡報 Obsidian UI 全部為**自繪示意**，不是官方應用程式截圖；避免因介面版本變動造成誤導。

## 5. 完成確認

- [x] 範圍已依受眾訂好。
- [x] 參考資料已列出，無外部素材需下載。
- [x] 事實查核已記錄，推論已標明。
- [x] 無影響主軸的待查核事項。

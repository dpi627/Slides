# .NET Skills 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `dotnet-skills` |
| 狀態 | v2 Explorer 功能完成，待最新 Windows CI 驗收；Artifact 待發佈 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/dotnet-skills/index.html` |
| 線上版本 | （尚未發佈） |
| 最後更新 | 2026-11-15 |

## 1. 目標

讓 .NET 工程師理解 dotnet/skills 的用途，並按 Plugin 分組逐一探索全部 108 個 Skill。

## 2. 受眾

.NET 開發者；不預設熟悉 Plugin、Skill、MCP、Agent。使用正體中文，技術名稱保留英文。

## 3. 形式

- 類型：互動式網頁簡報（逐步解說為主，可自動播放）
- 規模：23 段、23 步，自動播放約 3 分鐘（探索卡片另計）
- 講稿：每段附講稿（`N` 鍵開啟）
- 其他輸出：無
- 互動：保留 17 組分類跳頁及 108 張 Skill 卡片；新增全域 Explorer，支援文字搜尋／篩選列表、四頁籤、完整來源樹、候選安全評估，以及 10 個原創幾何插圖。

## 4. 主軸範例

常見 .NET 10 專案任務：Web API 建立、建置效能排查、版本升級。每張技能卡提供相同結構的安全探索提問。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 版本與主題 | 1 |
| 01–02 | 一 · 認識 | 架構／安裝 | 入門 | 2 |
| 03 | 二 · 分類導覽 | Plugin 地圖 | 17 組跳頁 | 1 |
| 04–20 | 三 · Skill 學習 | 逐一查閱 | 108 張技能卡 | 17 |
| 21–22 | 四 · 動手做 | 工作流／開始 | 實務操作 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 原因 |
|---|---|---|
| 播放器 | 複製 doc/_template/player.html 並保留主引擎 | 遵守既有工作流程 |
| Skill 呈現 | Plugin 一個場景，逐卡點選 | 不使播放流程延長成 100 多段 |
| 官方來源 | 固定 commit 2877c712 的連結 | 避免主分支變更導致內容偏移 |
| 中文用途 | 入門摘要，非完整官方工作流程 | 降低認知門檻 |
| 主題 CSS | 沿用 default token | 能以 apply-theme 統一替換 |

## 7. 待辦與後續

- [x] Windows CI：check-deck.mjs、--reduced 檢查通過，並產出 contact.png（2026-11-14）
- [ ] 發佈 Artifact，回填線上版本
- [x] Windows CI：執行 build-portal.mjs，將新主題封面及入口頁提交至 PR（2026-11-14）
- [ ] 後續依新版本補強每個 SKILL.md 的詳細前置與驗證

- [x] 逐一驗證 108 個 Skill 卡片、三種頁籤與 17 個分類跳轉：`node doc/dotnet-skills/check-interactivity.mjs`（2026-11-14）

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-11-13 | 17 個 Plugin、108 個 Skill 索引及互動卡片 | 新增教學主題 |
| v1.1 | 2026-11-14 | 逐份核對 SKILL.md，增設文件樹、官方適用性、Windows CI 與可見捲動範圍檢查 | 將名稱索引提升為可探索的教材 |
| v2.0 | 2026-11-15 | 全域 Skills Explorer、108 筆候選安全評估、可展開來源檔案樹、無障礙微動畫、10 個原創 SVG 插圖 | 補強可搜尋性、風險提示與展示效果 |


## 9. v2 規劃（2026-11-15）

已建立下一版的獨立設計與 Issue 工作計畫；此階段只做規劃，**不代表已變更 v1.1 簡報或完成功能**。

- [v2-design.md](v2-design.md)：GitHub Dark × Microsoft Blue 視覺系統、Explorer、資料模型、安全層級、檔案總管、動畫、插圖與驗收。
- [v2-issue-plan.md](v2-issue-plan.md)：[Epic #3](https://github.com/dpi627/Slides/issues/3) 與 8 張子 Issues（#4–#11）、依賴與檢查矩陣。
- 實作分支：`feat/dotnet-skills-v2`；Phase A 已完成初版，搜尋與安全分級等其他 Issues 尚待後續實作。

## 10. v2 Phase A 實作（2026-11-15）

- **Issue #4：視覺基礎** — 只在本主題替換 GitHub Dark 主題值與 Microsoft 藍色輔助 token，重新設計封面、Plugin 地圖、Skill 卡片、詳細面板與 focus 狀態；保留播放器第一段 JS 與 23 個場景。
- **Issue #5：資料正規化** — 使用 `skills-metadata.json` 作為 108 個 Skill 的唯一資料來源，包含上游固定 commit、目錄完整檔案、穩定 ID 與 `hasScripts/hasReferences` 旗標；`build-dotnet-skills-data.mjs` 提供產出與 `--check` 驗證。
- 資料契約說明：[data-schema.md](data-schema.md)。來源檔案存在與否**不代表**會執行附帶腳本；風險評估由 Issue #7 處理。
- Windows CI 納入 `node tools/build-dotnet-skills-data.mjs --check`，並保留 `check-deck`、reduced-motion、108 卡片互動測試與入口頁產生。
- 本階段不代表 v2 全功能完成；**尚未實作** #6 搜尋、#7 風險分級、#8 檔案總管升級、#9 微動畫、#10 圖片、#11 發佈回歸。


## 11. v2 Explorer 實作（2026-11-15）

- **#6 全域搜尋與篩選**：在既有 23 場景外提供 overlay 模式，支援 108 筆全文搜尋、Plugin／候選風險／scripts／references／行為旗標過濾、零結果與清除、分組及名稱排序。開啟後暫停自動播放；關閉後回到原 scene/beat。
- **#7 安全提示**：[risk-model.md](risk-model.md) + [risk-assessments.json](risk-assessments.json)。108 筆皆有候選等級與證據，原先 6 筆已核對，後續 102 筆於 2026-11-15 完成 AI 輔助官方文件覆核；總計 108 筆有核對依據。安全等級僅為教學風險提示，不代表官方認證或已執行腳本。
- **#8 來源檔案總管**：瀏覽完整來源資料夾與檔案、展開／收合目錄，與執行後可能產生的檔案清楚分開。
- **#9 微動畫與無障礙**：開啟 Explorer 的淡入位移、Skill 卡片 hover、詳情漸入及來源樹展開；支援 `prefers-reduced-motion`，並隔離搜尋輸入與原投影片快捷鍵。
- **#10 插圖**：[illustration-guide.md](illustration-guide.md) + [illustrations.json](illustrations.json)，10 個原創幾何 SVG 插圖內嵌至 HTML，其他 98 項使用不依賴外部圖源的 fallback。
- **#11 驗證**：`check-explorer.mjs` 覆蓋 108 項搜尋與詳頁、風險、目錄樹、插圖；既有 `check-interactivity.mjs` 仍負責 108 張原場景卡片。Windows CI 保持 `check-deck`、`--reduced`、資料同步與 `build-portal.mjs`。

**未完成的外部事項：** Claude Artifact 尚未取得正式公開網址。108 個 Skill 的來源文件行為範圍雖已完成 AI 輔助核對，仍**未執行腳本安全測試，也未取得獨立人類資安簽核**；不得描述成「全部已安全驗證」。

## 12. 文件行為覆核擴充（2026-11-15）

- 依 [Issue #15](https://github.com/dpi627/Slides/issues/15) 逐一核對 108 個 Skill（包含原本 102 個未核對項目），以及固定上游 commit 的 129 個 `references/`、8 個 `scripts/`；此為 AI 輔助**文件內容**分析，沒有執行來源腳本或作動態安全測試。
- 最終分級：**S0 16、S1 0、S2 87、S3 5**；原始關鍵字候選與核對結論有 38 筆差異，保留 `suggestedLevel` 與 `overrideReason`。
- 詳細紀錄：[risk-audit-2026-11-15.md](risk-audit-2026-11-15.md)、[risk-model.md](risk-model.md)、[risk-assessments.json](risk-assessments.json)。安全層級是教育用途，非官方鑑證。
- Claude Artifact 發佈仍由 [Issue #16](https://github.com/dpi627/Slides/issues/16) 追蹤；未取得實際網址前維持「尚未發佈」。

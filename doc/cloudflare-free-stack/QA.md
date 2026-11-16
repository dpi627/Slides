# Cloudflare 簡報驗收紀錄

更新：2026-11-16。分支：`feat/cloudflare-free-stack-slides`。

## 自動檢查
- 靜態結構（本次 GitHub 內容檢查）：**13/13 通過**。
- 簡報：26 場景，67 個 data-dur 播放步驟，26 份講稿，9 個程式碼視窗。
- 五核心服務、對應 CLI、C# API 範例、DESIGN.md 與品牌色票：存在且符合契約。
- README 主題索引與 pub/index.html：已加入主題，本地連結有效，尚無 Claude Artifact URL。
- 引擎保留 `window.deck`、上一段／下一段、自動播放與講稿控制；無外部 JavaScript 檔依賴。

## 瀏覽器／視覺驗收
本次連線對私有 Repository 無法直接取得原始檔於本地瀏覽器環境，因此**未宣稱已完成視覺 Playwright 驗收**。新增專屬 Windows GitHub Actions 驗收 Workflow，於 PR 執行：
1. `node doc/cloudflare-free-stack/acceptance.mjs`
2. `node tools/check-deck.mjs pub/cloudflare-free-stack/index.html --out .slide-artifacts/normal --wait 250`
3. `node tools/check-deck.mjs pub/cloudflare-free-stack/index.html --out .slide-artifacts/reduced --reduced --wait 250`
4. 上傳 `contact.png` 與各場景截圖作為 PR Artifact。

## 合併前檢查
- [x] 完成官方來源與設計規範
- [x] 製作 26 場景互動簡報
- [x] 加入 Repo 索引與單一 HTML 輸出
- [x] 通過 13 項靜態內容／結構檢查（同等邏輯於 GitHub 連線取得內容執行）
- [ ] Windows Actions／Playwright 視覺檢查通過（由 PR Checks 與 Artifact 驗證）
- [ ] 人工檢視色彩對比與封面、圖表、程式碼的實際畫面

> 依使用者要求不部署 Claude Artifact、不合併 PR。下載本地 HTML 可直接用 Chrome／Edge 開啟。

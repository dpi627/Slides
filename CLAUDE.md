# Slides 專案規範

完整規範在 `doc/conventions.md`，動手前先讀。重點：

- 每個主題一個 slug（小寫英文 kebab-case），主題之間互不引用。來源資料和計畫放 `doc/<slug>/`（`research.md`、`plan.md`，原始檔放 `sources/`），輸出放 `pub/<slug>/index.html`。
- 流程是資料蒐集 → 計畫 → 製作。新主題從 `doc/_template/` 複製兩份範本；`research.md` 的完成確認全部打勾、使用者確認計畫方向後，才開始製作輸出。
- 預設只輸出互動式網頁簡報，不另做 PPTX、PDF、影片，除非計畫的「形式」寫明。
- 內容一律 zh-TW；技術名詞、指令、程式碼保留原文。
- 預設受眾：工程師，但不少資深同仁不熟 git、可能缺少 .NET 經驗、沒寫過網頁或用過 IIS。先用最單純的真實情境，再以「專案變大了」之類的具體理由逐步加入新概念。用實際操作舉例，不過度比喻。
- 指令行為、版本號、工具限制都要查官方文件或其他來源確認，結果記在 `research.md` 的「事實查核」。
- 輸出是單一自含 HTML，遵守 Artifact 頁面規則（第一行寫 `<!DOCTYPE html>`，不寫 html／head／body）。新簡報從 `doc/_template/player.html` 複製，見規範的「播放器」一節。
- 樣式分兩層：`<style>` 開頭的 THEME 區塊（字型、顏色、logo 的 token，可整塊換成公司 CIS）和內容。內容只用 token，不寫死色碼，見 `doc/_theme/README.md`。
- 製作完跑 `node tools/check-deck.mjs pub/<slug>/index.html`（需要 `PLAYWRIGHT_DIR` 指向裝了 playwright 的資料夾），看總覽圖再發佈。
- 發佈到 claude.ai Artifact：更新既有主題時，用 README 主題索引中的連結當 `url` 發佈，保留同一個網址。發佈後更新計畫的「版本紀錄」和 README 的主題索引。
- 入口頁 `pub/index.html` 列出所有簡報。每次新增或改版簡報、更新 README 主題索引之後，都要跑 `node tools/build-portal.mjs`（需要 `PLAYWRIGHT_DIR`，用來拍封面），再用 README 裡入口頁的連結重新發佈。清單區塊由工具產生，不要手改。

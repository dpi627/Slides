# Slides 專案規範

完整規範在 `doc/conventions.md`，動手前先讀。重點：

- 每個主題一個 slug（小寫英文 kebab-case）。計畫在 `doc/<slug>/plan.md`，輸出在 `pub/<slug>/index.html`。
- 新主題先寫計畫（從 `doc/_template/plan.md` 複製），使用者確認方向後再做輸出。
- 內容一律 zh-TW；技術名詞、指令、程式碼保留原文。
- 預設受眾：工程師，但不少資深同仁不熟 git、可能缺少 .NET 經驗、沒寫過網頁或用過 IIS。先用最單純的真實情境，再以「專案變大了」之類的具體理由逐步加入新概念。用實際操作舉例，不過度比喻。
- 指令行為、版本號、工具限制都要查官方文件或其他來源確認，結果記在計畫的「事實查核」。
- 輸出是單一自含 HTML，遵守 Artifact 頁面規則（不寫 doctype／html／head／body）。新簡報從最近完成的一份複製播放器引擎開始，見規範的「播放器」一節。
- 發佈到 claude.ai Artifact：更新既有主題時，用 README 主題索引中的連結當 `url` 發佈，保留同一個網址。發佈後更新計畫的「版本紀錄」和 README 的主題索引。

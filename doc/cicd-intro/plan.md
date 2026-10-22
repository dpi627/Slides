# 從手動部署到 CI/CD 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `cicd-intro` |
| 狀態 | v3 完成 |
| 輸出 | `pub/cicd-intro/index.html` |
| 線上版本 | https://claude.ai/artifact/D6i1U74YwLsnJoEvKkDfLy |
| 最後更新 | 2026-10-22 |

## 1. 目標

讓不熟 CI/CD 的工程師理解兩件事：手動發行的每個動作背後都是指令；CI/CD 就是在對的時機、對的機器上自動執行這些指令，並留下紀錄。看完後要能讀懂一份最基本的 GitHub Actions workflow。

## 2. 受眾

- 對象：公司內的工程師，現場一邊解說一邊展示。
- 可以預設會的：用 Visual Studio 開發、按 F5 執行、右鍵發行、複製檔案到網芳。
- 不能預設會的：git 進階操作（不少資深同仁只會基本操作）、.NET CLI、網站開發、IIS、自動化測試。
- 表達方式：用工程師熟悉的實際操作舉例，不過度比喻。

## 3. 形式

- 類型：自製 HTML 動畫簡報，可逐步解說，也可自動播放當短片。
- 規模：19 段、58 步，自動播放約 6.5 分鐘。
- 講稿：每段附講稿（`N` 鍵開啟）。
- 錄成影片：開自動播放，再用 Windows 剪取工具或 OBS 錄螢幕。

## 4. 主軸範例

- **專案：**`ReportTool`，.NET 10 Console 程式，只有 `ReportTool.csproj` 和 `Program.cs`。
- **手動部署：**改程式 → F5 人工測試 → 右鍵發行 → 複製到 `\\fs01\tools\ReportTool` → 通知同事。
- **CI/CD：**GitHub Actions。build job 在 `windows-latest` 執行 `dotnet publish` 並上傳 artifact。deploy job 在公司內網的 self-hosted runner 上，經過 `environment: production` 核准後，用 `Copy-Item` 複製到網芳。
- **逐步加深：**用了 NuGet 套件（ClosedXML）就拆出 `dotnet restore`；有了測試專案就改成 src／tests 結構，加上 `dotnet test`；最後說明拆開步驟為什麼比較好除錯。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 主題、操作提示 | 1 |
| 01 | 一 · 手動發行 | 範例專案 | ReportTool 專案，發行目標是 `\\fs01\tools\ReportTool` | 3 |
| 02 | 一 | 手動發行流程 | 改程式 → F5 → 右鍵發行 → 複製到網芳 → 通知 | 4 |
| 03 | 一 | 每個點擊背後都是指令 | `dotnet run`、`dotnet publish`、`Copy-Item`；publish 內含 restore → build | 3 |
| 04 | 一 | 重複又容易出錯 | 沒 commit 就發行、檔案被鎖、版本來路不明、只有一人會 | 3 |
| 05 | 二 · 交給 CI/CD | 先寫成腳本 | 3 行 `deploy.ps1`；五個問題對應 Trigger、Runner、Secret、Approval、Log | 3 |
| 06 | 二 | CI 與 CD | 定義；CI＝每次 push 自動編譯；Delivery 與 Deployment 的差別 | 4 |
| 07 | 二 | 名詞對照 | 手動動作對應 Workflow、Trigger、Runner、Job、Step、Artifact、Secret、Environment、Log | 3 |
| 08 | 二 | workflow：build job | checkout → setup-dotnet → publish → upload-artifact | 5 |
| 09 | 二 | workflow：deploy job | needs、self-hosted runner、environment、download-artifact、Copy-Item | 5 |
| 10 | 二 | 實際執行 | 模擬兩次執行：成功（含核准）與編譯失敗 | 3 |
| 11 | 二 | 手動 vs. CI/CD | 比較觸發、步驟、來源、權限、出錯、紀錄 | 2 |
| 12 | 三 · 專案變大之後 | 加入套件與測試 | ClosedXML 帶出 restore；測試專案帶出 src/tests；`--no-restore`、`--no-build` | 3 |
| 13 | 三 | 拆開步驟比較好除錯 | 同一個套件來源錯誤：一行 publish 與拆開的步驟對照 | 3 |
| 14 | 四 · 延伸應用 | 文件同步到 Wiki | `doc/wiki` 同步到 `REPO.wiki.git` | 3 |
| 15 | 四 | Playwright 前端檢查 | 改用網站專案：部署測試機後跑 e2e | 3 |
| 16 | 四 | 打包 release.zip | push tag → `ReportTool-x.y.z.zip` → GitHub Release | 3 |
| 17 | 四 | 更多應用 | dotnet format、弱點掃描、EF migration、通知、Dependabot、IIS | 2 |
| 18 | 結尾 | 從哪裡開始 | 四個導入階段與收尾句 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 形式 | 自製 HTML 場景播放器，不用 Slides 型別 | 需要打字效果、逐行標亮、pipeline 執行動畫和自動播放 |
| 主軸範例 | Console 發行到網芳（v3），取代網站部署到 IIS（v1） | 受眾不一定寫過網頁或用過 IIS |
| 前段指令 | 只用 `dotnet publish` | publish 會自動 build 與 restore，先減少要記的指令 |
| 測試 | 延到第三部分才加入；失敗範例改用編譯錯誤 | 實務上常沒時間寫測試 |
| 拆步驟的理由 | 用「出錯時一眼看出是哪段」說明 | 讓多出來的步驟有具體價值，不只是形式 |
| 平台 | GitHub Actions，附 Azure DevOps／GitLab 的用詞對照 | 範例最多、最好查；概念可以直接套用到其他平台 |
| deploy 的機器 | self-hosted runner 放在公司內網 | GitHub 的雲端機器連不到內網網芳，也順勢說明 Job 的分界就是換機器 |
| .NET 版本 | `10.0.x` | .NET 8 支援到 2026 年 11 月 |
| 延伸應用 | 保留網站範例（Playwright、IIS），並標明是網站專案 | 讓有網站經驗的人有延伸內容，又不影響前段的單純度 |
| 視覺 | 單一深色主題，強調色只用琥珀色 | 投影為主；PowerShell 視窗用經典藍底，貼近實際畫面 |

## 7. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| `dotnet build` 會自動 restore | 是，.NET Core 2.0 起；`--no-restore` 可關閉 | [dotnet restore](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-restore.md) | 2026-10-22 |
| `dotnet publish` 會自動 build | 是；`--no-build` 關閉，並隱含 `--no-restore` | [dotnet publish](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-publish.md) | 2026-10-22 |
| GitHub Actions 最新主版本 | checkout v7.0.1、upload-artifact v7.0.2、download-artifact v8.0.2、setup-dotnet v6.0.0、setup-node v7.1.0 | GitHub releases API（`api.github.com/repos/actions/<name>/releases/latest`） | 2026-10-22 |
| 推送到 Wiki | 同 repo 的 `.wiki.git` 可用 `GITHUB_TOKEN` 搭配 `contents: write` 推送；Wiki 要先在網頁上建立第一頁 | [github-wiki-action](https://github.com/Andrew-Chen-Wang/github-wiki-action) | 2026-10-22 |
| robocopy 結束代碼 | 0～7 代表成功，8 以上是失敗；預設重試 `/R:1000000 /W:30` | 既有知識 | 待查核 |
| Playwright 報告上傳條件 | `if: ${{ !cancelled() }}` | 既有知識（Playwright CI 文件的寫法） | 待查核 |
| .NET 8 支援結束 | 2026 年 11 月 | 既有知識 | 待查核 |

## 8. 待辦與後續

- [ ] 實際完整播放一次，檢查各段有沒有超出版面。目前只做過 JS 語法檢查。
- [ ] 補查核第 7 節標「待查核」的三項。
- [ ] 第五步「通知同事」在延伸應用只有一張卡片，可以考慮加一段實作。
- [ ] 若現場反映第四部分的網站範例太難，改成選讀或移到另一個主題（例如 `cicd-web`）。
- [ ] 第二份簡報完成後，評估是否把播放器引擎抽成共用範本。

## 9. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-10-22 | 初版：ASP.NET Core 網站部署到 Windows Server IIS，17 段 | 初始需求 |
| v2 | 2026-10-22 | deploy 講稿補上 robocopy 的 `/R:3 /W:5` 建議 | `Stop-WebAppPool` 不等集區停止，robocopy 可能因鎖檔卡住 |
| v3 | 2026-10-22 | 前段改為 Console 發行到網芳，只用 `dotnet publish`；新增「專案變大之後」兩段；延伸應用改用 ReportTool；IIS 移到「更多應用」；共 19 段 | 受眾不熟 git、.NET、IIS，需要由簡入繁 |
| — | 2026-10-22 | 專案結構調整：輸出移到 `pub/cicd-intro/index.html`，內容沒有變更 | 建立 doc／pub 結構，方便日後增加主題 |

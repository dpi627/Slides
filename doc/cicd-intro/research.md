# 從手動部署到 CI/CD 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `cicd-intro` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-10-24 |

本主題在訂出「先完成資料蒐集」的流程前就已製作完成。這份文件把原本記在計畫裡的事實查核，以及計畫中提到的發現集中到這裡，沒有新增查核。

## 1. 範圍

- 要回答：手動發行的每個動作背後是哪些指令；CI/CD 怎麼在對的時機、對的機器上自動執行這些指令並留下紀錄；一份最基本的 GitHub Actions workflow 怎麼讀。
- 不在範圍：Azure DevOps、GitLab 的寫法（只附用詞對照）；網站與 IIS 部署只放在延伸應用。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| dotnet restore | 官方文件 | [dotnet-restore.md](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-restore.md) | build 會自動 restore、`--no-restore` |
| dotnet publish | 官方文件 | [dotnet-publish.md](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-publish.md) | publish 會自動 build、`--no-build` |
| GitHub releases API | 官方 API／release | `api.github.com/repos/actions/<name>/releases/latest` | 各 action 的最新主版本 |
| github-wiki-action | 社群專案 | [Andrew-Chen-Wang/github-wiki-action](https://github.com/Andrew-Chen-Wang/github-wiki-action) | 推送到 Wiki 的權限與前提 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| `dotnet build` 會自動 restore | 是，.NET Core 2.0 起；`--no-restore` 可關閉 | [dotnet restore](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-restore.md) | 2026-10-22 |
| `dotnet publish` 會自動 build | 是；`--no-build` 關閉，並隱含 `--no-restore` | [dotnet publish](https://github.com/dotnet/docs/blob/main/docs/core/tools/dotnet-publish.md) | 2026-10-22 |
| GitHub Actions 最新主版本 | checkout v7.0.1、upload-artifact v7.0.2、download-artifact v8.0.2、setup-dotnet v6.0.0、setup-node v7.1.0 | GitHub releases API（`api.github.com/repos/actions/<name>/releases/latest`） | 2026-10-22 |
| 推送到 Wiki | 同 repo 的 `.wiki.git` 可用 `GITHUB_TOKEN` 搭配 `contents: write` 推送；Wiki 要先在網頁上建立第一頁 | [github-wiki-action](https://github.com/Andrew-Chen-Wang/github-wiki-action) | 2026-10-22 |
| robocopy 結束代碼與重試 | 0～7 代表沒有失敗，8 以上代表至少一個檔案複製失敗；預設 `/R:1000000 /W:30`（重試一百萬次、每次等 30 秒） | [Return codes used by Robocopy](https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/return-codes-used-robocopy-utility)、[robocopy 指令參考](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy) | 2026-10-24 |
| Playwright 報告上傳條件 | 官方 GitHub Actions 範例的 upload-artifact 用 `if: ${{ !cancelled() }}`：測試失敗也上傳，只有取消時略過 | [Playwright：Setting up CI](https://playwright.dev/docs/ci-intro) | 2026-10-24 |
| .NET 8 支援結束 | 2026-11-10；.NET 10（LTS）2025-11-11 發佈、支援到 2028-11-14 | [.NET Support Policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) | 2026-10-24 |

## 4. 發現與筆記

- `dotnet publish` 已包含 restore 和 build，所以前段只教一個指令就能完成發行。
- GitHub 的雲端機器連不到公司內網的網芳，deploy job 要放在內網的 self-hosted runner。
- `Stop-WebAppPool` 不會等應用程式集區真的停止，緊接著用 robocopy 複製可能因鎖檔卡住，講稿建議加 `/R:3 /W:5`（v2）。
- .NET 8 支援到 2026-11-10，範例改用 `10.0.x`（.NET 10 支援到 2028-11-14）。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有原始檔）
- [ ] 簡報會用到的指令、版本號、工具行為都列進第 3 節（目前只有原本計畫中的 7 項，簡報裡其他指令沒有逐項列出）
- [x] 第 3 節沒有「待查核」（2026-10-24 補查完原本的 3 項）

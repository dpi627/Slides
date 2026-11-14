# Windows 環境變數 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `windows-env-vars` |
| 狀態 | v1.2 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/windows-env-vars/index.html` |
| 線上版本 | https://claude.ai/artifact/2yubQGZjyiwVGiX1k7Y8XR |
| 最後更新 | 2026-10-30 |

## 1. 目標

讓對環境變數一知半解的工程師理解：環境變數是每個 process 各有一份的「名稱=值」，啟動時從父 process 複製；分成系統、使用者、Process 三種範圍。看完能用 cmd 和 PowerShell 查看與設定、說出「設了卻看不到」的原因，並知道 .NET 的桌面應用、排程 Console、Windows 服務、IIS 網站各自該把環境變數設在哪裡、和 `appsettings.json` 怎麼互相覆蓋。

## 2. 受眾

- 對象：公司內的工程師，對環境變數「用過但說不清楚」，現場一邊解說一邊展示。
- 可以預設會的：開 cmd 或 PowerShell 打指令、用 Visual Studio 寫 C#、F5 執行、右鍵發行。
- 不能預設會的：Windows 登錄、Windows 服務、Task Scheduler 的帳號設定、IIS 與 App Pool、ASP.NET Core 的設定系統（`IConfiguration`）、MSBuild 屬性。
- 表達方式：先用每天都在用的 PATH 開場，再加入自己的變數；每個新概念都配實際指令或實際畫面。不用誇張比喻，少用副詞，一段一個重點。

## 3. 形式

- 類型：互動式網頁簡報（自製 HTML 播放器），現場逐步解說，也可自動播放。
- 規模：27 段、80 步，自動播放約 10 分鐘。
- 講稿：每段附講稿（`N` 鍵開啟），補充畫面沒放的細節與來源。
- 其他輸出：無。

## 4. 主軸範例

- **一個變數走到底：**`REPORT_DIR`，報表輸出資料夾。系統範圍設成 `\\fs01\reports`，開發者在自己的使用者範圍改成 `D:\temp\reports`。用它示範讀、設、刪、範圍合併、setx 之後看不到。
- **同一套報表系統的四種程式：**沿用 `cicd-intro` 的 `Report*` 代稱。
  - `ReportViewer`：WPF 桌面程式，從開始選單或 Visual Studio 啟動。
  - `ReportTool`：每天 02:00 由 Task Scheduler 執行的 Console。
  - `ReportWorker`：Worker Service，以 Windows 服務執行。
  - `ReportWeb`：ASP.NET Core 網站，部署在 IIS，App Pool 也叫 `ReportWeb`。
- **由簡入繁：**PATH（已經在用）→ 自己的變數（只在這個視窗）→ 永久設定（setx）→ 設了卻看不到（繼承是複製）→ .NET 讀取 → 設定系統把環境變數疊在 `appsettings.json` 上面 → 程式不是自己開的時候（排程、服務、IIS）環境從哪裡來。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題、操作提示；終端機視窗裡 `set` 的輸出 | 1 |
| 01 | 一 · 環境變數是什麼 | 你每天都在用 | cmd `where dotnet`、PowerShell `where.exe dotnet`（`where` 是 `Where-Object` 的別名）：Windows 依 PATH 的資料夾逐一尋找，動畫掃過每個路徑 | 3 |
| 02 | 一 | 每個 process 一份「名稱=值」 | process 卡片裡的 environment block；不分大小寫、都是字串、名稱不能有 `=`、最長 32,767 字元 | 3 |
| 03 | 一 | cmd 與 PowerShell 對照 | 兩個終端機視窗同步打字：讀、列出、設定、刪除 | 4 |
| 04 | 二 · 範圍與生命週期 | 三種範圍 | 系統（HKLM）、使用者（HKCU）、Process 三層合併；同名使用者贏；PATH 是系統接使用者 | 3 |
| 05 | 二 | 存在哪、活多久 | 表格：存放位置、誰看得到、什麼時候消失、怎麼設（cmd 與 PowerShell） | 3 |
| 06 | 二 | 永久設定：setx | `setx`、`[Environment]::SetEnvironmentVariable`；同一個視窗看不到，新開的 cmd、PowerShell 視窗才看得到；1024 字元截斷與 `setx PATH` 警告 | 3 |
| 07 | 二 | 設了卻看不到 | process 樹：子 process 啟動時複製一份；WM_SETTINGCHANGE 只更新 Explorer；已開的 VS、cmd 仍是舊值 | 4 |
| 08 | 二 | 什麼時候會用 | 找工具（PATH）、標示環境、每台機器不同的值、不進版控的秘密、系統資料夾 | 2 |
| 09 | 三 · .NET 怎麼讀 | 直接讀：Environment API | `GetEnvironmentVariable`、指定範圍讀登錄、`GetFolderPath`、`ExpandEnvironmentVariables` | 4 |
| 10 | 三 | `:` 與 `__` | JSON 階層 → 設定 key → 環境變數名稱的轉換動畫 | 3 |
| 11 | 三 | 誰蓋過誰 | 設定來源一層層疊上去，同一個 key 的值被後面的來源蓋掉 | 4 |
| 12 | 三 | 環境名稱決定讀哪個 json | `ASPNETCORE_ENVIRONMENT`／`DOTNET_ENVIRONMENT`；預設 Production；launchSettings.json 只在本機 | 3 |
| 13 | 四 · 各種應用程式 | 桌面應用 | `ReportViewer` 從開始選單與從 VS 啟動拿到不同的環境；`GetFolderPath`；開發時的切換；`ProcessStartInfo.Environment` 傳給子程式 | 4 |
| 14 | 四 | 排程執行的 Console | Task Scheduler 視窗：執行帳號決定使用者變數；動作欄位的 `%VAR%` 會快取；用 `run.cmd` 或 `run.ps1`（最後 `exit $LASTEXITCODE`）把變數寫在工作本身 | 3 |
| 15 | 四 | Windows 服務 | services.exe 開機時取得環境；改系統變數後重啟服務仍是舊值。cmd（`setx /M`、`net stop`／`net start`）與 PowerShell（`'Machine'`、`Restart-Service`）並列 | 3 |
| 16 | 四 | 服務專屬的環境變數 | 登錄 `Services\ReportWorker\Environment`（REG_MULTI_SZ）；PowerShell 與 `reg add` 寫法；重啟服務生效 | 3 |
| 17 | 四 | IIS：環境從哪裡來 | WAS → w3wp → ASP.NET Core Module → 網站；三個來源：系統、App Pool、web.config | 3 |
| 18 | 四 | 設定 App Pool | `appcmd` 指令與寫入 applicationHost.config 的結果；IIS 10.0 起；變更會換 worker process | 3 |
| 19 | 四 | 設定 web.config | `<aspNetCore><environmentVariables>`；優先於系統變數；每次發行會覆蓋；ASP.NET Core 不讀 `<appSettings>` | 3 |
| 20 | 四 | 發行時寫進 web.config | `<EnvironmentName>` 寫在 csproj／.pubxml 或 `-p:EnvironmentName=`，發行後 web.config 自動多一行 | 3 |
| 21 | 四 | 其他變數：web.{環境}.config | xdt 轉換檔；轉換順序：組態 → 發行設定檔 → 環境 → 自訂 | 3 |
| 22 | 四 | 改完怎麼生效 | 對照表：終端機、VS、桌面、排程、服務、IIS 各要重開什麼 | 2 |
| 23 | 五 · 取捨 | 優點與缺點 | 同一份發行檔換環境、不進版控、通用；明文、來源分散、不會自動生效、只有字串 | 3 |
| 24 | 五 | 環境變數還是設定檔 | 情境對照表：開發機、每台伺服器不同的值、秘密、大量結構化設定、工具路徑 | 2 |
| 25 | 五 | 值不對時怎麼查 | 啟動 log 的 `Hosting environment`、`GetDebugView()`、誰啟動它、用哪個帳號；講稿補查各層的 `reg query` 與 `GetEnvironmentVariable(…, 'User'/'Machine')` | 3 |
| 26 | 結尾 | 三句話帶走 | 每個 process 一份；啟動時複製；設在離程式最近的地方 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 開場 | 用 `where dotnet` 示範 PATH | 觀眾每天都在用，不用先解釋新名詞 |
| 貫穿的動畫語彙 | 父 process 把環境「複製一份」給子 process，之後各自獨立 | 「設了卻看不到」、VS 要重開、服務要重開機、IIS 要重啟 WAS 都是同一個原因，看懂一次就能套用到後面每一段 |
| 指令示範 | 每個操作都並列 cmd 與 PowerShell。`net`、`dotnet` 這類執行檔兩邊寫法相同，畫面標明「寫法相同」，PowerShell 另有的 cmdlet 寫法放講稿 | 需求方要求；同仁兩種都會遇到。v1.1 逐段檢查後補齊 |
| PowerShell 找程式 | 畫面用 `where.exe dotnet`，講稿補 `Get-Command dotnet` | PowerShell 的 `where` 是 `Where-Object` 的別名，打 `where dotnet` 沒有任何輸出，是 cmd 使用者最常踩的坑 |
| PowerShell 設系統變數 | 用 `[Environment]::SetEnvironmentVariable(…, 'Machine')`，不在 PowerShell 裡呼叫 setx | 和第 06 段的對照一致；指令太長，用 `>>` 續行分成兩行 |
| 刪除變數 | `set X=`、`Remove-Item Env:X`；永久變數用圖形介面，不教 `SetEnvironmentVariable(…, '')` | PowerShell 7.5（.NET 9）起空字串不再代表刪除，舊寫法會誤導 |
| `DOTNET_` 與 `ASPNETCORE_` | 建議只設一個：網站用 `ASPNETCORE_ENVIRONMENT`，Console／服務用 `DOTNET_ENVIRONMENT` | .NET 7 起 `WebApplication` 是 `DOTNET_` 優先，和舊文章相反，兩個都設容易混淆 |
| 服務的建議做法 | 服務專屬 `Environment` 登錄值 | 不受 services.exe 開機快照影響，重啟該服務就生效，也不會影響其他程式 |
| 排程的建議做法 | `run.cmd` 先 `set` 再執行 exe，或 `run.ps1` 先設 `$env:` 再執行；也可以放 appsettings.json | 排程工作與新系統變數的關係沒有官方說明，不讓觀眾依賴它 |
| run.ps1 的寫法 | 畫面的動作用 `pwsh -NoProfile -File run.ps1`，講稿補只有 5.1 時改用 `powershell.exe` 與預設執行原則；腳本最後一定寫 `exit $LASTEXITCODE` | 和其他段的 PowerShell 7 一致；伺服器常只有內建的 5.1。`-File` 執行的腳本沒有 exit 時結束代碼只會是 0 或 1，ReportTool 失敗時排程器會記成成功（本機實測） |
| IIS 同名變數 | 不說 App Pool 與 web.config 誰贏，建議同一個變數只放一處 | 官方文件只寫兩者都優先於系統變數 |
| .NET 版本 | .NET 10 | 目前的 LTS；.NET 8 支援到 2026-11-10 |
| .NET Framework | 只在講稿提 `ConfigurationBuilders` | 主軸是 .NET（Core）；舊專案的人知道有對應做法即可 |
| 視窗示意 | Windows Terminal（cmd、PowerShell 分頁）、Task Scheduler、服務、登錄編輯程式、IIS 都用 HTML／CSS 抽象繪製，不模仿產品細節 | 需求方要求；不冒充真實產品 |
| 視覺識別 | 主題 `win-mica`：近黑石墨底、Windows 青藍色單一強調色、執行中狀態改用紫色避免和強調色混淆；標題 Outfit、內文 Noto Sans TC、等寬 Cascadia Mono | 和其他主題（琥珀、靛藍、青綠、橘）區分；Cascadia 是 Windows Terminal 的字型家族，Mono 版沒有連字，`__` 不會被畫成合字 |
| 字級 | 內文 22～30px、程式碼 17～20px，每段資訊量比 `cicd-intro` 少 | 需求方要求字體大、資訊不要過度密集 |
| 資訊呈現 | 動畫優先，其次表格，再來條列 | 需求方要求 |

## 7. 待辦與後續

- [x] 需求方確認大綱方向後開始製作（2026-10-29）
- [x] 製作後跑 `check-deck`（含 `--reduced`），看總覽圖（2026-10-29 通過）
- [x] 發佈到 claude.ai Artifact，更新 README 主題索引與入口頁
- [ ] 在有 IIS 的測試機實際跑一次第 18 段的 PowerShell（`Get-IISServerManager`）寫法；目前依官方文件組合，未實機測試
- [ ] 有機會時實測：改系統變數後，排程工作何時拿到新值（本機實測被權限擋下）
- [x] 用 README 的連結重新發佈簡報與入口頁（v1.1 沒有發佈，2026-10-30 與 v1.2 一起發佈）

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-10-29 | 初版：27 段、80 步。PATH 開場 → 範圍與生命週期 → .NET 設定系統 → 桌面、排程、服務、IIS → 取捨；主題 `win-mica`；`check-deck`（含 `--reduced`）通過；發佈到 Artifact | 新主題 |
| v1.1 | 2026-10-30 | 逐段檢查 cmd 與 PowerShell 是否都有：第 01 段加 PowerShell 視窗（`where.exe`）與別名提示；第 15 段改成 cmd、PowerShell 兩個系統管理員視窗並列；第 06 段加「新開的 PowerShell」視窗，警告卡移到左欄並補 `$env:Path` 寫法；第 04、05、17、22、24～26 段的說明補上 PowerShell 或 run.ps1；講稿補 `Get-ChildItem Env:`、`reg delete`、`.\`、`Stop-Service` 等寫法。段數、步數不變；`check-deck`（含 `--reduced`）通過。尚未發佈 | 需求方要求每個範例都涵蓋 cmd 與 PowerShell |
| v1.2 | 2026-10-30 | 檢查 v1.1：第 14 段 run.ps1 補上和 run.cmd 對應的註解與 `exit $LASTEXITCODE`，講稿補 `pwsh`／`powershell.exe` 與預設執行原則；第 06 段警告卡把「1024 字元截斷（只有 setx）」和「`$env:Path` 是合併值、不能寫回（兩邊都會）」分開寫，每句一行；講稿：第 01 段說明「先找目前資料夾」只差在直接執行程式，第 06 段補 SetEnvironmentVariable 寫回 PATH 的問題，第 25 段補 cmd `reg query` 與 PowerShell `GetEnvironmentVariable` 查各層。段數、步數不變；`check-deck`（含 `--reduced`）通過。v1.1 與 v1.2 一起發佈到原本的 Artifact 網址 | v1.1 的 run.ps1 在 ReportTool 失敗時仍回傳 0；警告卡容易讓人以為 PowerShell 也會截斷；v1.1 尚未發佈 |

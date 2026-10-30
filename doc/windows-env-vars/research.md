# Windows 環境變數 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `windows-env-vars` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-10-30 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾（工程師，對環境變數一知半解；不少人沒用過 IIS、不熟 .NET 設定系統）訂出範圍。

- 要回答：
  - 環境變數是什麼：每個 process 各有一份「名稱=值」，啟動時從父 process 複製。
  - 範圍與生命週期：Machine（系統）、User（使用者）、Process；各存在哪、誰看得到、何時消失、同名時誰贏、PATH 怎麼合併。
  - cmd 與 PowerShell 怎麼讀、設、刪；`set` 與 `setx` 的差別；為什麼設完「看不到」。
  - 什麼情況會用、優缺點。
  - .NET 怎麼讀：`Environment` API、設定系統（`IConfiguration`）、`__` 對應階層、與 `appsettings.json` 的優先順序、環境名稱（`DOTNET_ENVIRONMENT`／`ASPNETCORE_ENVIRONMENT`）。
  - 各類應用程式：桌面應用、排程執行的 Console、Windows 服務、IIS 上的 ASP.NET Core（App Pool、`web.config`、發行時寫入 `web.config`）。
- 不在範圍：
  - Linux、macOS、Docker 的設定方式（只在講稿一句帶過）。
  - Azure App Service、Key Vault 等雲端服務的操作細節。
  - cmd 的延遲展開（`!VAR!`）、`set /a` 等批次檔語法。
  - .NET Framework 的 `ConfigurationBuilders` 只在講稿提一句，不另做一段。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| Environment Variables（Win32） | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows/win32/procthread/environment-variables) | environment block、繼承、HKLM 位置、WM_SETTINGCHANGE、長度上限 |
| setx | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setx) | 寫入登錄、只影響之後開的視窗、`/m`、1024 字元截斷、會展開變數參照 |
| set | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1) | 列出、設定、清除；`set p` 列出開頭相符的變數 |
| reg add | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/reg-add) | REG_MULTI_SZ 預設分隔字元 `\0` |
| about_Environment_Variables | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables) | `$Env:`、`Env:` 磁碟機、三種範圍、PowerShell 7.5 起可設空字串 |
| Environment.SetEnvironmentVariable | 官方 API | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/api/system.environment.setenvironmentvariable?view=net-10.0) | User／Machine 存放位置、會送 WM_SETTINGCHANGE、Explorer 會更新、非 Windows 忽略 |
| Environment.GetEnvironmentVariable | 官方 API | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/api/system.environment.getenvironmentvariable?view=net-10.0) | 不指定範圍只讀目前 process；指定 User／Machine 讀登錄 |
| ProcessStartInfo.UseShellExecute | 官方 API | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.processstartinfo.useshellexecute?view=net-10.0) | .NET 預設 false、.NET Framework 預設 true |
| .NET 9 breaking change：空字串 | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/core/compatibility/core-libraries/9.0/empty-env-variable) | .NET 9 起空字串不再代表刪除 |
| What happens if I define one environment variable in terms of another | 官方部落格（Raymond Chen） | [devblogs.microsoft.com](https://devblogs.microsoft.com/oldnewthing/20231212-00/?p=109137) | 建立順序：系統 → 使用者；使用者覆蓋系統；PATH 是系統 + 使用者 |
| ASP.NET Core runtime environments | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/environments?view=aspnetcore-10.0) | 環境名稱、預設 Production、launchSettings.json、IIS 設定方式、`net stop was /y` |
| Configuration in ASP.NET Core | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0) | 預設設定來源與優先順序、`__` 對應 `:`、連線字串前綴 |
| Breaking change：ASPNET 前綴環境變數優先順序（7.0） | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/core/compatibility/aspnet-core/7.0/environment-variable-precedence) | `WebApplicationBuilder` 中 `DOTNET_` 優先於 `ASPNETCORE_` |
| .NET Generic Host | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/core/extensions/generic-host) | `Host.CreateApplicationBuilder` 的預設設定來源 |
| Create Windows Service using BackgroundService | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/core/extensions/windows-service) | `AddWindowsService`、`sc.exe create`、管理服務需要系統管理員 |
| web.config file（ASP.NET Core） | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/iis/web-config?view=aspnetcore-10.0) | `<environmentVariables>`、優先於系統變數、發行時產生／轉換 web.config、`<appSettings>` 不被 ASP.NET Core 使用 |
| Transform web.config | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/iis/transform-webconfig?view=aspnetcore-10.0) | 轉換順序、`EnvironmentName` 自動加 `ASPNETCORE_ENVIRONMENT` |
| IIS `<environmentVariables>` | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/applicationpools/add/environmentvariables/) | IIS 10.0 起、applicationHost.config 範例、appcmd 指令 |
| Configuration builders for ASP.NET | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/config-builder) | .NET Framework 4.7.1 起可用環境變數覆蓋 appSettings；改了環境變數可能要重開 Visual Studio |
| Safe storage of app secrets | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets?view=aspnetcore-10.0) | 環境變數通常是明文 |
| ExecAction（Task Scheduler） | 官方文件 | [github.com/MicrosoftDocs/win32](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/TaskSchd/execaction.md) | 動作欄位中的環境變數在 task engine 啟動時快取 |
| Setting environment variables in IIS and avoiding app pool restarts | 社群文章（Andrew Lock） | [andrewlock.net](https://andrewlock.net/setting-environment-variables-in-iis-and-avoiding-app-pool-restarts/) | 服務專屬 `Environment` 登錄值、App Pool 變數變更會換 worker process |
| Bamboo／SonarQube／Progress 知識庫 | 社群與廠商文件 | [Atlassian](https://confluence.atlassian.com/bamkb/bamboo-does-not-pick-up-the-path-environment-variable-correctly-323982768.html)、[SonarSource](https://community.sonarsource.com/t/sonarqube-service-windows-wont-start-after-upgrade-to-2026-1/177382?page=2)、[servy #7482](https://github.com/aelassas/servy/issues/7482) | 服務的環境來自開機時的 services.exe |
| Windows Terminal v1.18 release notes | 官方 release | [github.com/microsoft/terminal](https://github.com/microsoft/terminal/releases/tag/v1.18.1421.0) | 新分頁預設重新載入環境變數 |
| ConfigurationRootExtensions.GetDebugView | 官方 API | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.configuration.configurationrootextensions.getdebugview) | 列出每個設定值來自哪個來源 |
| where | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/where) | 搜尋目前資料夾與 PATH；沒寫副檔名時套用 PATHEXT |
| path | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/path) | cmd 一定先找目前資料夾，再找 PATH |
| Where-Object | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/where-object) | `where`、`?` 是 `Where-Object` 的別名（5.1 與 7.x） |
| about_Command_Precedence | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_precedence) | 別名優先於外部程式；PowerShell 不執行目前資料夾的程式，要寫 `.\` |
| Get-Command | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command) | 從 PATH 找到的程式列為 Application |
| Set-PSReadLineOption | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/psreadline/set-psreadlineoption) | 多行輸入時，下一行的續行提示預設是 `>>` |
| Stop-Service | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/stop-service) | `-Force` 連同相依的服務一起停止 |
| reg delete | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/reg-delete) | `reg delete <key> /v <名稱> /f` 刪除登錄值 |
| reg query | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/reg-query) | `reg query <key> /v <名稱>`；機碼路徑有空白要加引號 |
| about_Pwsh／about_PowerShell_exe | 官方文件 | [7.x](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pwsh)、[5.1](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_powershell_exe?view=powershell-5.1) | `-File`、`-NoProfile`；`-File` 的結束代碼 |
| about_Language_Keywords（exit） | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_language_keywords#exit) | `-File` 執行的腳本沒有 exit 時，結束代碼只有 0 或 1 |
| about_Execution_Policies | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies) | 預設執行原則；5.1 與 7 分開設定 |
| PowerShell 101 第 1 章 | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started) | 各版 Windows 的預設執行原則表；5.1 內建於 Windows |
| Migrating from Windows PowerShell 5.1 to PowerShell 7 | 官方文件 | [learn.microsoft.com](https://learn.microsoft.com/en-us/powershell/scripting/whats-new/migrating-from-windows-powershell-51-to-powershell-7) | 7 與 5.1 並存；執行檔 `pwsh.exe`／`powershell.exe` |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 環境變數是 process 層級的 | 每個 process 有自己的 environment block；子 process 預設繼承父 process 的環境 | Win32 Environment Variables | 2026-10-29 |
| 名稱規則 | 名稱不能有 `=`；Windows 上不分大小寫 | Win32 Environment Variables；ASP.NET Core environments | 2026-10-29 |
| 值的長度 | 使用者定義的變數最多 32,767 字元；Vista 起 environment block 沒有技術上限 | Win32 Environment Variables | 2026-10-29 |
| 值的型別 | 一律是字串 | about_Environment_Variables | 2026-10-29 |
| 三種範圍 | Machine、User、Process；Process 範圍由父 process 繼承、由 Machine 與 User 組成 | about_Environment_Variables | 2026-10-29 |
| 系統變數位置 | `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment` | Win32 Environment Variables | 2026-10-29 |
| 使用者變數位置 | `HKCU\Environment` | Environment.SetEnvironmentVariable | 2026-10-29 |
| 同名時誰贏、PATH | 先系統、後使用者，後面的步驟可覆蓋前面；PATH 例外：使用者 PATH 接在系統 PATH 後面 | Raymond Chen（Old New Thing，2023-12-12） | 2026-10-29 |
| 改登錄後怎麼通知 | 寫入登錄後廣播 `WM_SETTINGCHANGE`（lParam = "Environment"），Explorer 等程式才會更新；`SetEnvironmentVariable` 的 User／Machine 會自動送出，並複製到 Explorer，之後從 Explorer 啟動的程式才拿得到 | Win32 Environment Variables；Environment.SetEnvironmentVariable | 2026-10-29 |
| `set` | cmd 內建，只影響目前視窗；`set` 列出全部；`set p` 列出 p 開頭；`set X=` 清除；等號後面全部都是值 | set 指令參考；setx 指令參考的 Note | 2026-10-29 |
| `setx` | 寫入登錄；只有之後開的視窗拿得到，目前視窗沒有；`/m` 寫系統範圍；不能用來刪除；值超過 1024 字元會被截斷；會把 `%VAR%` 展開成固定值 | setx 指令參考 | 2026-10-29 |
| `setx /m` 需要系統管理員 | 文件未直接寫；寫入 HKLM 需要系統管理員權限（PowerShell 文件：改 Machine 範圍要有權限） | about_Environment_Variables | 2026-10-29 |
| PowerShell 讀寫 | `$Env:NAME` 讀寫目前 process；`Get-ChildItem Env:` 列出；`Remove-Item Env:NAME` 刪除；永久設定用 `[Environment]::SetEnvironmentVariable(name, value, 'User'|'Machine')` | about_Environment_Variables | 2026-10-29 |
| 空字串 | PowerShell 7.5（.NET 9）起可以設成空字串，不再代表刪除；刪除改用 `$null` 或 `Remove-Item` | about_Environment_Variables；.NET 9 breaking change | 2026-10-29 |
| `GetEnvironmentVariable` | 不指定範圍只讀目前 process 的 environment block；指定 User／Machine 時讀登錄（只限 Windows） | Environment.GetEnvironmentVariable | 2026-10-29 |
| `ProcessStartInfo` | `UseShellExecute` 在 .NET 預設 false、.NET Framework 預設 true | ProcessStartInfo.UseShellExecute | 2026-10-29 |
| ASP.NET Core 預設設定來源（高 → 低） | 命令列 → 沒有前綴的環境變數 → User secrets（Development）→ `appsettings.{Environment}.json` → `appsettings.json` → host 設定 | Configuration in ASP.NET Core | 2026-10-29 |
| 階層分隔 | 設定 API 用 `:`；環境變數用 `__`，讀取時自動換成 `:` | Configuration in ASP.NET Core | 2026-10-29 |
| 連線字串前綴 | `SQLCONNSTR_{KEY}` 等前綴會對應到 `ConnectionStrings:{KEY}`（簡報不放，講稿提及） | Configuration in ASP.NET Core | 2026-10-29 |
| 環境名稱 | 讀 `DOTNET_ENVIRONMENT`、`ASPNETCORE_ENVIRONMENT`；都沒設時是 `Production`；執行中不能改 | ASP.NET Core environments | 2026-10-29 |
| `DOTNET_` 與 `ASPNETCORE_` 誰優先 | .NET 7 起，`WebApplicationBuilder` 中 `DOTNET_` 優先；`WebHost`／`ConfigureWebHostDefaults` 仍是 `ASPNETCORE_` 優先 | ASP.NET Core environments；7.0 breaking change | 2026-10-29 |
| launchSettings.json | 只在本機開發使用、不會發行；其中的環境變數會覆蓋系統環境變數；VS 範本預設 `ASPNETCORE_ENVIRONMENT=Development` | ASP.NET Core environments；Configuration in ASP.NET Core | 2026-10-29 |
| Generic Host（Console、Worker） | `Host.CreateApplicationBuilder`：host 設定讀 `DOTNET_` 前綴環境變數與命令列；app 設定讀 appsettings.json、appsettings.{Environment}.json、User secrets（Development）、環境變數、命令列 | .NET Generic Host | 2026-10-29 |
| 啟動 log | 啟動時輸出 `Hosting environment: Staging` | ASP.NET Core environments | 2026-10-29 |
| `GetDebugView()` | `IConfigurationRoot` 的擴充方法，列出每個 key 的值與提供者 | GetDebugView API；Andrew Lock 文章 | 2026-10-29 |
| Windows 服務的環境 | 服務的環境來自 services.exe，它在開機時取得一次；改系統變數後重啟服務可能還是舊值，重開機最可靠 | Progress 知識庫、SonarSource 社群、servy #7482（非 Microsoft 官方文件，三個來源一致）；官方 ASP.NET Core 文件對 IIS 也寫「重啟 WAS 或重開機」 | 2026-10-29 |
| 服務專屬環境變數 | `HKLM\SYSTEM\CurrentControlSet\Services\<服務名>\Environment`，型別 REG_MULTI_SZ，一行一個 `NAME=value`；重啟該服務生效；同名時取代，不是附加 | Andrew Lock；NSSM commit；Elastic APM 文件（社群與廠商文件） | 2026-10-29 |
| `reg add` 的 REG_MULTI_SZ | 預設分隔字元是 `\0` | reg add 指令參考 | 2026-10-29 |
| 建立服務 | `sc.exe create <名稱> binpath= <exe>`；需要系統管理員 | Create Windows Service using BackgroundService | 2026-10-29 |
| 排程工作的環境變數快取 | 程式、引數、起始於欄位用到的環境變數，在 task engine 啟動時快取，之後的變更不會反映 | ExecAction 文件 | 2026-10-29 |
| 排程工作是否讀到新的系統變數 | 未查到官方說明。Chef 文件寫要重開機 Task Scheduler 才拿得到；本機實測被權限擋下，未測。簡報只說「不要依賴」，建議用包裝批次檔或設定檔 | Chef windows_env 文件（社群） | 2026-10-29 |
| IIS App Pool 環境變數 | `<applicationPools><add><environmentVariables>`；IIS 10.0 起（Windows Server 2016 起）；官方文件說沒有專用 UI，提供 appcmd 範例 | IIS `<environmentVariables>` | 2026-10-29 |
| App Pool 與系統變數 | App Pool 設定的 `ASPNETCORE_ENVIRONMENT` 會覆蓋系統層級的值 | ASP.NET Core environments | 2026-10-29 |
| App Pool 變數的 PowerShell 寫法 | `Get-IISServerManager`（IISAdministration 模組）取得 ServerManager，`ApplicationPools['名稱']` 取 App Pool；之後 `GetCollection('environmentVariables')`、`CreateElement('add')`、`CommitChanges()` 照官方 C# 範例的 API。依兩份官方文件組合，本機沒有 IIS，未實機測試 | Get-IISServerManager；IIS `<environmentVariables>` C# 範例 | 2026-10-29 |
| App Pool 變數變更 | 預設會換掉 worker process（`disallowRotationOnConfigChange` 可關閉）；個別 App Pool 的變數不會和 `applicationPoolDefaults` 合併 | Andrew Lock | 2026-10-29 |
| IIS 改了系統變數後 | `net stop was /y` 再 `net start w3svc`，或重開機 | ASP.NET Core environments | 2026-10-29 |
| web.config 環境變數 | `<aspNetCore>` 底下 `<environmentVariables><environmentVariable name value>`；優先於系統環境變數 | web.config file | 2026-10-29 |
| web.config 與 App Pool 同名誰贏 | 未查到官方說明；簡報建議不要兩邊設同名 | — | 2026-10-29 |
| 發行時產生 web.config | 專案沒有 web.config 就自動產生；有的話會轉換 `processPath`、`arguments`，不動其他 IIS 設定；`IsTransformWebConfigDisabled` 可關閉 | web.config file | 2026-10-29 |
| `EnvironmentName` 屬性 | 寫在 csproj 或 .pubxml，或 `dotnet publish -p:EnvironmentName=Staging`；發行時自動把 `ASPNETCORE_ENVIRONMENT` 加進 web.config | ASP.NET Core environments；Transform web.config | 2026-10-29 |
| web.config 轉換順序 | 組態（web.Release.config）→ 發行設定檔（web.{PROFILE}.config）→ 環境（web.{ENVIRONMENT}.config）→ 自訂（`CustomTransformFileName`）；`IsWebConfigTransformDisabled=true` 可關閉 | Transform web.config | 2026-10-29 |
| web.config 的 appSettings | ASP.NET Core 不使用 `<appSettings>`、`<connectionStrings>` 等 ASP.NET 4.x 區段 | web.config file | 2026-10-29 |
| .NET Framework 的對應做法 | 4.7.1 起可用 `Microsoft.Configuration.ConfigurationBuilders.Environment` 讓環境變數覆蓋 appSettings、connectionStrings | Configuration builders for ASP.NET | 2026-10-29 |
| 明文 | 環境變數通常以明文存放，機器或 process 被入侵時可被讀取 | Safe storage of app secrets | 2026-10-29 |
| Windows Terminal | v1.18 起新分頁、新窗格預設重新載入系統環境；`compatibility.reloadEnvironmentVariables` 可關閉 | Windows Terminal v1.18.1421.0 release notes | 2026-10-29 |
| Visual Studio | 改了環境變數可能要關掉重開 Visual Studio 才看得到 | Configuration builders for ASP.NET（Note） | 2026-10-29 |
| VS 偵錯啟動設定檔 | .NET Core／.NET 5+ 的 C# 專案（含 WPF）在「偵錯啟動設定檔」可設環境變數，在啟動被偵錯的 process 前套用；.NET Framework 不適用 | [Project Settings for a .NET C# debug config](https://learn.microsoft.com/en-us/visualstudio/debugger/project-settings-for-csharp-debug-configurations-dotnetcore) | 2026-10-29 |
| .NET 版本 | 範例用 .NET 10（LTS，支援到 2028-11-14）；.NET 8 支援到 2026-11-10 | 沿用 `cicd-intro` research.md 的查核 | 2026-10-24 |
| PowerShell 的 `where` | `where`、`?` 是 `Where-Object` 的別名，Windows PowerShell 5.1 與 PowerShell 7 都是；別名優先於外部程式，所以 `where dotnet` 不會執行 where.exe，也沒有輸出。要寫 `where.exe dotnet`，或用 `Get-Command dotnet`。本機以 5.1 與 7.4 實測 `where dotnet` 沒有輸出 | Where-Object；about_Command_Precedence | 2026-10-30 |
| `where.exe` | 預設搜尋目前資料夾和 PATH；沒寫副檔名時套用 PATHEXT | where 指令參考 | 2026-10-30 |
| 目前資料夾裡的程式 | cmd 一定先找目前資料夾，再找 PATH；PowerShell 只執行 PATH 裡的程式，目前資料夾的程式要寫 `.\ReportTool.exe` | path 指令參考；about_Command_Precedence | 2026-10-30 |
| `Get-Command` | 會列出從 PATH 找到的程式（CommandType 為 Application），Source 欄是路徑 | Get-Command | 2026-10-30 |
| PowerShell 續行提示 | 括號還沒關就按 Enter，下一行顯示 `>>` 繼續輸入（PSReadLine 預設值） | Set-PSReadLineOption | 2026-10-30 |
| `Stop-Service -Force` | 連同相依的服務一起停止；`net stop was /y` 的 PowerShell 對應寫法是 `Stop-Service WAS -Force`，再 `Start-Service W3SVC` | Stop-Service | 2026-10-30 |
| `net stop`／`net start` 的輸出 | 依序印出 `The … service is stopping`、`… was stopped successfully.`、`… is starting`、`… was started successfully.`；簡報只留最後一行，前面以 `…` 表示省略 | 本機 `net helpmsg 3522～3529` | 2026-10-30 |
| 用 cmd 刪除永久變數 | setx 不能刪除；`reg delete HKCU\Environment /v REPORT_DIR /f` 只刪登錄值。直接改登錄要另外廣播 `WM_SETTINGCHANGE` 才會通知 Explorer，reg delete 文件沒有提到廣播，所以要重新登入才生效（講稿提及，畫面不放） | reg delete 指令參考；Win32 Environment Variables | 2026-10-30 |
| `pwsh` 與 `powershell.exe` | `pwsh.exe` 是 PowerShell 7，要另外安裝，和內建的 Windows PowerShell 5.1（`powershell.exe`）並存；5.1 內建於目前支援的 Windows | Migrating from Windows PowerShell 5.1 to PowerShell 7；PowerShell 101 第 1 章 | 2026-10-30 |
| 預設執行原則 | PowerShell 7 在 Windows 預設 RemoteSigned（用戶端、伺服器都是）。5.1 在 Windows Server 2016～2022 預設 RemoteSigned，Windows 10、11 預設 Restricted（不能執行任何腳本）。5.1 和 7 的設定分開存放，互不影響 | about_Execution_Policies；PowerShell 101 第 1 章；Set-ExecutionPolicy | 2026-10-30 |
| `-File` 的結束代碼 | 腳本以 `exit <數字>` 結束時，process 結束代碼就是那個數字；沒有 exit 時，正常結束是 0、未處理的例外是 1，外部程式的非 0 結束代碼不會傳出去。本機實測：`run.cmd` 最後一行的程式回傳 3，`cmd /c run.cmd` 也是 3；同樣的 run.ps1 沒有 exit 時 `pwsh -File`、`powershell.exe -File` 都是 0，加上 `exit $LASTEXITCODE` 後是 3（pwsh 7.4、Windows PowerShell 5.1） | about_Language_Keywords（exit）；about_Pwsh | 2026-10-30 |
| `SetEnvironmentVariable` 的長度 | 值的上限是 32,767 字元，超過丟 `ArgumentException`；文件沒有 setx 那種 1024 字元截斷。但寫回合併後的 `$env:Path` 一樣會讓使用者 PATH 重複、參照被展開 | Environment.SetEnvironmentVariable；setx 指令參考 | 2026-10-30 |
| `reg query` 與 `GetEnvironmentVariable(…, 'User')` | `reg query HKCU\Environment /v 名稱` 顯示登錄裡的原始值與型別（REG_EXPAND_SZ 不展開）；系統範圍的機碼 `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment` 有空白要加引號。`GetEnvironmentVariable` 指定 User／Machine 時回傳展開後的值。本機實測 `TEMP`：reg query 顯示 `%USERPROFILE%\AppData\Local\Temp`，GetEnvironmentVariable 回傳 `C:\Users\…\AppData\Local\Temp` | reg query 指令參考；Environment.GetEnvironmentVariable | 2026-10-30 |

## 4. 發現與筆記

- 最常見的困惑都來自「繼承是複製一份」：setx 之後已開的 cmd、Visual Studio、服務都還是舊值。整份簡報用同一個動畫語彙（父 process 把環境複製給子 process）串起桌面、排程、服務、IIS。
- 服務比一般程式多一層：services.exe 開機時取得環境，之後不更新，所以改系統變數後重啟服務不一定有用。服務專屬的 `Environment` 登錄值只要重啟該服務，而且明確屬於這個服務，簡報推薦這個做法。
- IIS 有三個來源：系統變數（經 WAS）、App Pool、web.config。官方文件寫明 App Pool 與 web.config 都優先於系統變數，但沒有寫 App Pool 與 web.config 同名時誰贏，簡報建議「同一個變數只放一個地方」。
- `ASPNETCORE_ENVIRONMENT` 與 `DOTNET_ENVIRONMENT` 在 .NET 7 起的 `WebApplication` 中是 `DOTNET_` 優先，和很多舊文章相反。簡報建議只設一個：網站用 `ASPNETCORE_ENVIRONMENT`，Console／服務用 `DOTNET_ENVIRONMENT`。
- `setx PATH "%PATH%;..."` 會把系統 PATH 和使用者 PATH 合併後寫進使用者 PATH，而且超過 1024 字元會截斷，是實務上常見的破壞性操作，簡報列為警告。
- PowerShell 7.5（.NET 9）起，設成空字串不再刪除變數；舊文章「設空字串就是刪除」的寫法不適用，簡報刪除一律用 `Remove-Item Env:` 或圖形介面。
- 排程工作與「新系統變數」的關係沒有官方說明，本機實測被 auto mode 擋下（會建立排程工作、寫入使用者變數）。簡報不下結論，只建議用包裝批次檔把環境變數寫在工作本身。
- 字型：Cascadia Mono（Windows Terminal 的預設字型家族）在 Google Fonts 可用，等寬字用它；Cascadia Code 有連字，會把 `__`、`=>` 等畫成合字，不採用。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有原始檔）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明（排程工作與新系統變數、web.config 與 App Pool 同名的優先順序沒有官方說明，簡報不下結論，改給建議做法）

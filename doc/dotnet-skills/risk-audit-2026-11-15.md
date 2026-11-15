# .NET Skills 安全提示 — 2026-11-15 來源文件覆核報告

> **注意：** 本報告是 AI 輔助的 SKILL.md／附屬資源文件級最大可能操作評估，**不是**人類資安專家簽核、動態安全測試、弱點掃描或 Microsoft／GitHub 官方分級。任何 Skill 真正執行之前，仍需核對使用者任務、執行權限、資料環境與個別命令。

## 核對範圍與方法

- 檔案來源：`dotnet/skills@2877c712edc20643b72f64e2983b168e6661d607`，不是聲稱已同步 GitHub 最新版。
- 核對資料：**108 份 SKILL.md、129 份 references/、8 份 scripts/（分布於 5 個 Skill）**。
- 逐項確認使用時機、主要流程、禁止事項，對附帶腳本與參考頁面的命令、網路下載、系統管理／DB 發佈行為另外檢查。
- 原始候選關鍵字分級仍保留在 `suggestedLevel`；此次文件核對修改 **38 筆**，實際評估在 `level`；完整原文摘錄在 [risk-assessments.json](risk-assessments.json)。
- 標記 `reviewStatus=verified` 代表**來源文件已經 AI 輔助核對**，不代表所列行為實際已執行，也不表示外部真人安全審查完成。

## 目前分布

| 等級 | 數量 | 最大可能影響 |
|---|---:|---|
| S0 | 16 | 分析、說明、比較、參考目錄，無必要的工作區變更 |
| S1 | 0 | 僅本機文件寫入、不執行命令（本次沒有獨立符合者） |
| S2 | 87 | 本機程式碼變更、執行建置／測試／輔助腳本或依賴安裝 |
| S3 | 5 | 外部或資料庫變更、發布權限、系統配置、管理員權限 |

## 需特別注意的 S3 Skill

| Skill | 文件支持的敏感操作 |
|---|---|
| `dotnet-advanced/nuget-trusted-publishing` | 官方流程涉及 GitHub Actions 發佈設定與 nuget.org Trusted Publishing 政策，可能改變外部發佈權限。 |
| `dotnet-data/create-datadriven-aspnetcore` | 官方流程不只產生 CRUD 程式碼，還明示執行 EF Core migrations 並套用 database update；若連向外部資料庫，可能改變資料庫結構與資料。執行前應確認連線與備份。 |
| `dotnet-diag/dotnet-trace-collect` | 追蹤蒐集參考流程包含使用 sudo 安裝/執行 Linux perfcollect，可能要求提升權限並修改主機診斷環境。 |
| `dotnet-diag/dump-collect` | NativeAOT 傾印參考流程包含以 sudo 寫入 /proc/sys/kernel/core_pattern，屬系統層級的核心傾印設定變更，且會寫入傾印檔。 |
| `dotnet-maui/dotnet-maui-doctor` | MAUI 診斷與修復參考文件包含 sudo xcode-select、SDK/JDK/workload 安裝和 NuGet 下載；在需要環境修復時可能改變主機系統設定。 |

## 來源目錄並非執行記錄

- 擁有 `scripts/` 的來源套件僅 5 個，並不保證它每次都會執行腳本。
- `executesBundledScripts` 是可能執行能力、不是這次核對真的執行。符號化腳本下載符號；Coverage 與 Nullable 腳本主要做本機資料處理／掃描。
- 參考文檔中的 `sudo`、`dotnet ef database update`、`dotnet nuget push`、`Remove-Item` 等字串都必須回到具體任務與語義判斷，不能僅由單詞決定分級。

## 全部 108 筆查核表

| Skill | 等級 | 可能行為 | 文件評估摘要 |
|---|---|---|---|
| [`dotnet/csharp-expert`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet/skills/csharp-expert/SKILL.md) | **S2** | 程式碼變更、呼叫其他 Agent | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet/csharp-refactoring`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet/skills/csharp-refactoring/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet/dotnet-breaking-changes`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet/skills/dotnet-breaking-changes/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet/msbuild`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet/skills/msbuild/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet/setup-local-sdk`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet/skills/setup-local-sdk/SKILL.md) | **S2** | 文件寫入、執行命令、依賴安裝、系統配置 | 官方流程會在專案目錄安裝 SDK 並調整 global.json，明確排除系統全域安裝。 |
| [`dotnet-advanced/csharp-scripts`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-advanced/skills/csharp-scripts/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-advanced/dotnet-pinvoke`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-advanced/skills/dotnet-pinvoke/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-advanced/nuget-trusted-publishing`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-advanced/skills/nuget-trusted-publishing/SKILL.md) | **S3** | 程式碼變更、執行命令、遠端/資料庫變更、憑證 | 官方流程涉及 GitHub Actions 發佈設定與 nuget.org Trusted Publishing 政策，可能改變外部發佈權限。 |
| [`dotnet-advanced/vectorization`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-advanced/skills/vectorization/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-ai/technology-selection`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-ai/skills/technology-selection/SKILL.md) | **S2** | 程式碼變更 | 官方明定：若使用者只要求選型／方案不應編寫程式；若使用者要求實作，則可撰寫 .NET AI 功能並執行既有建置與測試。依最高可能的本機程式碼修改行為歸類為 S2。 |
| [`dotnet-aspnetcore/convert-blazor-server-to-webapp`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-aspnetcore/skills/convert-blazor-server-to-webapp/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-aspnetcore/dotnet-webapi`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-aspnetcore/skills/dotnet-webapi/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/author-component`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/author-component/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/collect-user-input`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/collect-user-input/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/configure-auth`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/configure-auth/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/coordinate-components`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/coordinate-components/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/create-blazor-project`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/create-blazor-project/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-blazor/fetch-and-send-data`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/fetch-and-send-data/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/plan-ui-change`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/plan-ui-change/SKILL.md) | **S0** | 僅文件閱讀 | 官方輸出是 Blazor 元件拆分、資料流與實作先後順序的計畫，而不是直接建立程式碼或執行工具。 |
| [`dotnet-blazor/support-prerendering`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/support-prerendering/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-blazor/use-igniteui-blazor`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/use-igniteui-blazor/SKILL.md) | **S2** | 程式碼變更、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-blazor/use-js-interop`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-blazor/skills/use-js-interop/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-data/create-datadriven-aspnetcore`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-data/skills/create-datadriven-aspnetcore/SKILL.md) | **S3** | 文件寫入、程式碼變更、執行命令、依賴安裝 | 官方流程不只產生 CRUD 程式碼，還明示執行 EF Core migrations 並套用 database update；若連向外部資料庫，可能改變資料庫結構與資料。執行前應確認連線與備份。 |
| [`dotnet-data/optimizing-ef-core-queries`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-data/skills/optimizing-ef-core-queries/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-diag/analyzing-dotnet-performance`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/analyzing-dotnet-performance/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-diag/android-tombstone-symbolication`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/android-tombstone-symbolication/SKILL.md) | **S2** | 文件寫入、執行命令、附帶腳本、網路 | Android 符號化的官方腳本會呼叫 llvm-symbolizer、向 Microsoft 符號伺服器下載偵錯檔，並在快取目錄寫入或清除下載檔。屬本機命令、網路與暫存操作，不等於對外部署。 |
| [`dotnet-diag/apple-crash-symbolication`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/apple-crash-symbolication/SKILL.md) | **S2** | 執行命令、附帶腳本、網路 | Apple 符號化腳本執行 atos 並下載 dSYM/DWARF 偵錯符號到暫存目錄，可能清除無效快取檔；不涉及對外資料修改。 |
| [`dotnet-diag/clr-activation-debugging`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/clr-activation-debugging/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-diag/dotnet-trace-collect`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/dotnet-trace-collect/SKILL.md) | **S3** | 文件寫入、執行命令、網路、系統配置 | 追蹤蒐集參考流程包含使用 sudo 安裝/執行 Linux perfcollect，可能要求提升權限並修改主機診斷環境。 |
| [`dotnet-diag/dump-collect`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/dump-collect/SKILL.md) | **S3** | 文件寫入、執行命令、系統配置 | NativeAOT 傾印參考流程包含以 sudo 寫入 /proc/sys/kernel/core_pattern，屬系統層級的核心傾印設定變更，且會寫入傾印檔。 |
| [`dotnet-diag/microbenchmarking`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-diag/skills/microbenchmarking/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-experimental/exp-mock-usage-analysis`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-experimental/skills/exp-mock-usage-analysis/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-experimental/exp-test-maintainability`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-experimental/skills/exp-test-maintainability/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-maui/dotnet-maui-doctor`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/dotnet-maui-doctor/SKILL.md) | **S3** | 執行命令、依賴安裝、網路、系統配置 | MAUI 診斷與修復參考文件包含 sudo xcode-select、SDK/JDK/workload 安裝和 NuGet 下載；在需要環境修復時可能改變主機系統設定。 |
| [`dotnet-maui/maui-app-lifecycle`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-app-lifecycle/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-collectionview`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-collectionview/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-data-binding`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-data-binding/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-dependency-injection`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-dependency-injection/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-safe-area`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-safe-area/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-shell-navigation`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-shell-navigation/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-maui/maui-theming`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-maui/skills/maui-theming/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/binlog-failure-analysis`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/binlog-failure-analysis/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/binlog-generation`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/binlog-generation/SKILL.md) | **S2** | 文件寫入、執行命令 | 官方要求執行 MSBuild 系列命令並輸出二進位建置紀錄；不涉及部署的必要步驟。 |
| [`dotnet-msbuild/build-parallelism`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/build-parallelism/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-msbuild/build-perf-baseline`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/build-perf-baseline/SKILL.md) | **S2** | 文件寫入、執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/build-perf-diagnostics`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/build-perf-diagnostics/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/check-bin-obj-clash`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/check-bin-obj-clash/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-msbuild/copy-to-output-directory`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/copy-to-output-directory/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/directory-build-organization`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/directory-build-organization/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-msbuild/eliminate-redundant-restores`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/eliminate-redundant-restores/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-msbuild/eval-performance`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/eval-performance/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/extension-points`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/extension-points/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/find-repeated-work-within-one-build`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/find-repeated-work-within-one-build/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/including-generated-files`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/including-generated-files/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/incremental-build`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/incremental-build/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-msbuild/item-management`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/item-management/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/msbuild-antipatterns`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/msbuild-antipatterns/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/msbuild-modernization`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/msbuild-modernization/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/property-patterns`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/property-patterns/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/resolve-project-references`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/resolve-project-references/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-msbuild/target-authoring`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/target-authoring/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-msbuild/troubleshoot-binlog-mcp`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-msbuild/skills/troubleshoot-binlog-mcp/SKILL.md) | **S2** | 執行命令、依賴安裝、網路 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-nuget/convert-to-cpm`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-nuget/skills/convert-to-cpm/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-template-engine/template-authoring`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-authoring/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-template-engine/template-comparison`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-comparison/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-template-engine/template-discovery`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-discovery/SKILL.md) | **S2** | 執行命令、網路 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-template-engine/template-instantiation`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-instantiation/SKILL.md) | **S2** | 文件寫入、程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-template-engine/template-smart-defaults`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-smart-defaults/SKILL.md) | **S0** | 僅文件閱讀 | 官方提供 dotnet new 參數相容性與預設值判斷規則；建立專案的實際操作由 template-instantiation 負責。 |
| [`dotnet-template-engine/template-validation`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-template-engine/skills/template-validation/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-test-migration/migrate-mstest-v1v2-to-v3`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-mstest-v1v2-to-v3/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test-migration/migrate-mstest-v3-to-v4`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-mstest-v3-to-v4/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test-migration/migrate-nunit-to-mstest`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-nunit-to-mstest/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test-migration/migrate-vstest-to-mtp`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-vstest-to-mtp/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test-migration/migrate-xunit-to-mstest`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-xunit-to-mstest/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test-migration/migrate-xunit-to-xunit-v3`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test-migration/skills/migrate-xunit-to-xunit-v3/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test/assertion-quality`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/assertion-quality/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/code-testing-agent`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/code-testing-agent/SKILL.md) | **S0** | 僅文件閱讀 | 此檔是 code-testing 的舊版別名，明確禁止自行啟動；要求轉交 code-testing，不應把別名視為可獨立執行的 Agent。 |
| [`dotnet-test/code-testing-extensions`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/code-testing-extensions/SKILL.md) | **S0** | 僅文件閱讀 | 此 Skill 是測試程式的語言擴充檔案索引，只供其他測試技能查閱，不應單獨執行。 |
| [`dotnet-test/code-testing`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/code-testing/SKILL.md) | **S2** | 程式碼變更、執行命令、呼叫其他 Agent | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test/coverage-analysis`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/coverage-analysis/SKILL.md) | **S2** | 文件寫入、執行命令、附帶腳本、目錄清除 | 可依請求執行 .NET coverage 收集與附屬 PowerShell 資料處理工具；參考範例會清除指定的 coverage 輸出目錄，需先確認目標路徑。 |
| [`dotnet-test/crap-score`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/crap-score/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-test/detect-static-dependencies`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/detect-static-dependencies/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/filter-syntax`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/filter-syntax/SKILL.md) | **S0** | 僅文件閱讀 | 此 Skill 只包含測試過濾器語法參考，且明確禁止獨立載入，沒有獨立測試執行流程。 |
| [`dotnet-test/find-untested-sources`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/find-untested-sources/SKILL.md) | **S2** | 文件寫入、執行命令、附帶腳本、依賴安裝 | 官方說明要求透過 dotnet run 啟動 C# Roslyn 掃描器或 Python/tree-sitter 輔助程式；腳本主要讀取來源與測試檔並輸出 JSON 報告。 |
| [`dotnet-test/generate-testability-wrappers`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/generate-testability-wrappers/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-test/grade-tests`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/grade-tests/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/migrate-static-to-wrapper`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/migrate-static-to-wrapper/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test/mtp-hot-reload`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/mtp-hot-reload/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-test/platform-detection`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/platform-detection/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/run-tests`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/run-tests/SKILL.md) | **S2** | 執行命令 | 官方允許在使用者要求時執行 .NET 測試，執行程序可能產生測試結果。 |
| [`dotnet-test/scaffold-dotnet-test-project`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/scaffold-dotnet-test-project/SKILL.md) | **S2** | 程式碼變更、執行命令、依賴安裝 | 官方工作流程包含本機工具或套件安裝，以及相關專案產出與驗證，需先確認執行權限與範圍。 |
| [`dotnet-test/test-analysis-extensions`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-analysis-extensions/SKILL.md) | **S0** | 僅文件閱讀 | 此 Skill 是測試分析參考檔案索引，僅供相關分析 Skill 查閱，並不是可獨立執行的工作流程。 |
| [`dotnet-test/test-anti-patterns`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-anti-patterns/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/test-gap-analysis`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-gap-analysis/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test/test-smell-detection`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-smell-detection/SKILL.md) | **S0** | 僅文件閱讀 | 本 Skill 的文件契約主要是閱讀、判讀、規劃、比對或參考轉交，沒有要求直接改動專案或執行會修改狀態的命令。 |
| [`dotnet-test/test-tagging`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-tagging/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-test/test-value-evidence`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/test-value-evidence/SKILL.md) | **S2** | 執行命令 | 官方流程包含本機 CLI 命令、測試、工具或診斷執行；即使主要分析現有資料，也需評估命令的作用範圍。 |
| [`dotnet-test/testability-obstacle`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/testability-obstacle/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-test/writing-mstest-tests`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-test/skills/writing-mstest-tests/SKILL.md) | **S2** | 程式碼變更 | 官方用途不只提供概念說明，也可能建立或修改原始碼、專案設定與相關本機檔案；依最大可能的本機變更列為 S2。 |
| [`dotnet-upgrade/dotnet-aot-compat`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/dotnet-aot-compat/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-upgrade/migrate-dotnet10-to-dotnet11`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/migrate-dotnet10-to-dotnet11/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-upgrade/migrate-dotnet8-to-dotnet9`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/migrate-dotnet8-to-dotnet9/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-upgrade/migrate-dotnet9-to-dotnet10`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/migrate-dotnet9-to-dotnet10/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方要求修改 TargetFramework、解決相容性變更並建置測試；在本機專案執行。 |
| [`dotnet-upgrade/migrate-nullable-references`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/migrate-nullable-references/SKILL.md) | **S2** | 程式碼變更、執行命令、附帶腳本 | 官方明示使用 Get-NullableReadiness.ps1 掃描專案 nullable 就緒度，同時遷移過程會修改 C# 原始碼與專案設定。 |
| [`dotnet-upgrade/thread-abort-migration`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-upgrade/skills/thread-abort-migration/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet-winforms/winforms-expert`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet-winforms/skills/winforms-expert/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet11/process-api-net11`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet11/skills/process-api-net11/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |
| [`dotnet11/system-text-json-net11`](https://github.com/dotnet/skills/blob/2877c712edc20643b72f64e2983b168e6661d607/plugins/dotnet11/skills/system-text-json-net11/SKILL.md) | **S2** | 程式碼變更、執行命令 | 官方工作流程允許修改專案內容並執行本機建置／測試／診斷等命令；依最大可能的本機影響列為 S2。 |

## 修改追蹤與回歸驗證

- 逐項完整差異請比較新版 [risk-assessments.json](risk-assessments.json) 的 `suggestedLevel`、`level`、`overrideReason`、`evidence`、`reviewMethod` 與 `reviewedAt`。
- Windows GitHub Actions：核對 `build-dotnet-skills-data.mjs --check`、搜尋列表、風險資訊及來源目錄顯示，並保存逐場景截圖；合併時應使用 PR HEAD 的成功 CI 作為依據。
- 如果升級官方來源 SHA，必須重新核對文件；目前的 verified **不能無條件繼承到新版**。
- 正式執行或公開分發前，仍應個別審閱 Skill 的實際腳本內容與權限，必要時請負責資安同仁核准。

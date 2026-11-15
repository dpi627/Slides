# .NET Skills 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `dotnet-skills` |
| 狀態 | 完成（入門索引） |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-13 |

## 1. 範圍

介紹 `dotnet/skills` 的 Plugin、Skill 與 Host 差異；列出 17 個 Plugin、108 個 Skill，提供入門中文摘要、示例提問、官方 SKILL.md 直連。逐一讀取全部 108 份官方 `SKILL.md` 的 Frontmatter、主要章節與檔案目錄；卡片的「何時使用／不適用」保留來源摘要，另以正體中文編寫入門用途與練習題。**這不是完整 SKILL.md 的逐字翻譯，也不保證已實作驗證 108 個 Skill 的效果**。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| dotnet/skills | 官方 GitHub Repo | https://github.com/dotnet/skills/tree/2877c712edc20643b72f64e2983b168e6661d607 | 上游基準 |
| README.md | 官方文件 | https://github.com/dotnet/skills/blob/2877c712/README.md | 架構、安裝 |
| CONTRIBUTING.md | 官方文件 | https://github.com/dotnet/skills/blob/2877c712/CONTRIBUTING.md | Skill 目錄及規範 |
| 全部 Plugin Skills 目錄 | 官方 Repo | https://github.com/dotnet/skills/tree/2877c712/plugins | 名稱、數量 |
| Slides 製作規範 | 專案文件 | [../conventions.md](../conventions.md) | 產出與播放器 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 上游快照 | `2877c712edc20643b72f64e2983b168e6661d607` | GitHub commit API | 2026-11-13 |
| Plugin 數 | 17（包含 experimental） | plugins 目錄 | 2026-11-13 |
| Skill 數 | 108 個 skills 子目錄 | 各 plugins/*/skills 清單 | 2026-11-13 |
| Copilot / Claude 安裝 | `/plugin marketplace add dotnet/skills`、`/plugin install <plugin>@dotnet-agent-skills` | README | 2026-11-13 |
| Codex 安裝 | `codex plugin marketplace add dotnet/skills`（支援版本限定） | README | 2026-11-13 |
| Skill 位置 | `plugins/<plugin>/skills/<name>/SKILL.md` | CONTRIBUTING | 2026-11-13 |
| 官方指引摘要 | 逐一讀取 108 份 SKILL.md，整理 Frontmatter 適用／不適用範圍及主要章節；語義以英文原文為準 | 108 份官方 SKILL.md | 2026-11-14 |
| Skill 目錄內容 | 使用上游 Git Tree 遞迴列出 Skill 來源檔，42 個技能含附屬子目錄 | 上游 Git Tree (SHA 2877c712) | 2026-11-14 |
| 中文摘要 | 逐項編寫教學用途，不是官方逐字翻譯；程式碼與外部環境未逐項實作驗證 | 編輯說明 | 2026-11-14 |

## 4. Skill 清單

| Plugin | 數量 | 包含 |
|---|---:|---|
| dotnet | 5 | `csharp-expert`、`csharp-refactoring`、`dotnet-breaking-changes`、`msbuild`、`setup-local-sdk` |
| dotnet-advanced | 4 | `csharp-scripts`、`dotnet-pinvoke`、`nuget-trusted-publishing`、`vectorization` |
| dotnet-ai | 1 | `technology-selection` |
| dotnet-aspnetcore | 2 | `convert-blazor-server-to-webapp`、`dotnet-webapi` |
| dotnet-blazor | 10 | `author-component`、`collect-user-input`、`configure-auth`、`coordinate-components`、`create-blazor-project`、`fetch-and-send-data`、`plan-ui-change`、`support-prerendering`、`use-igniteui-blazor`、`use-js-interop` |
| dotnet-data | 2 | `create-datadriven-aspnetcore`、`optimizing-ef-core-queries` |
| dotnet-diag | 7 | `analyzing-dotnet-performance`、`android-tombstone-symbolication`、`apple-crash-symbolication`、`clr-activation-debugging`、`dotnet-trace-collect`、`dump-collect`、`microbenchmarking` |
| dotnet-experimental | 2 | `exp-mock-usage-analysis`、`exp-test-maintainability` |
| dotnet-maui | 8 | `dotnet-maui-doctor`、`maui-app-lifecycle`、`maui-collectionview`、`maui-data-binding`、`maui-dependency-injection`、`maui-safe-area`、`maui-shell-navigation`、`maui-theming` |
| dotnet-msbuild | 21 | `binlog-failure-analysis`、`binlog-generation`、`build-parallelism`、`build-perf-baseline`、`build-perf-diagnostics`、`check-bin-obj-clash`、`copy-to-output-directory`、`directory-build-organization`、`eliminate-redundant-restores`、`eval-performance`、`extension-points`、`find-repeated-work-within-one-build`、`including-generated-files`、`incremental-build`、`item-management`、`msbuild-antipatterns`、`msbuild-modernization`、`property-patterns`、`resolve-project-references`、`target-authoring`、`troubleshoot-binlog-mcp` |
| dotnet-nuget | 1 | `convert-to-cpm` |
| dotnet-template-engine | 6 | `template-authoring`、`template-comparison`、`template-discovery`、`template-instantiation`、`template-smart-defaults`、`template-validation` |
| dotnet-test-migration | 6 | `migrate-mstest-v1v2-to-v3`、`migrate-mstest-v3-to-v4`、`migrate-nunit-to-mstest`、`migrate-vstest-to-mtp`、`migrate-xunit-to-mstest`、`migrate-xunit-to-xunit-v3` |
| dotnet-test | 24 | `assertion-quality`、`code-testing-agent`、`code-testing-extensions`、`code-testing`、`coverage-analysis`、`crap-score`、`detect-static-dependencies`、`filter-syntax`、`find-untested-sources`、`generate-testability-wrappers`、`grade-tests`、`migrate-static-to-wrapper`、`mtp-hot-reload`、`platform-detection`、`run-tests`、`scaffold-dotnet-test-project`、`test-analysis-extensions`、`test-anti-patterns`、`test-gap-analysis`、`test-smell-detection`、`test-tagging`、`test-value-evidence`、`testability-obstacle`、`writing-mstest-tests` |
| dotnet-upgrade | 6 | `dotnet-aot-compat`、`migrate-dotnet10-to-dotnet11`、`migrate-dotnet8-to-dotnet9`、`migrate-dotnet9-to-dotnet10`、`migrate-nullable-references`、`thread-abort-migration` |
| dotnet-winforms | 1 | `winforms-expert` |
| dotnet11 | 2 | `process-api-net11`、`system-text-json-net11` |
| **合計** | **108** | |

## 5. 發現與筆記

- Skills 是任務指引；Plugin 可能也包含 Agent 與 MCP，但 Host 支援不同。
- `dotnet-experimental` 的內容可能調整。
- `dotnet11` 指向新版本內容，須依實際目標 Framework 檢查可用性。
- 練習題統一用 .NET 10 示範，不代表所有上游技能都限定該版本。

## 6. 完成確認

- [x] 範圍與受眾定義
- [x] 參考資料與查核日期記錄
- [x] 上游安裝方式、Plugin／Skill 清單查核
- [x] 未逐篇驗證的內容已標示限制

## 7. 學習卡與檔案總管

- 本版每個 Skill 均包含「用途與練習」、「檔案結構」、「官方規範」三個頁籤。
- 「檔案結構」是上游 `SKILL.md`、`references/`、`scripts/` 等 **來源套件** 的結構；不是 Skill 執行後寫到使用者專案的結果。檔案數與子目錄取自固定版本 Git Tree。
- 「任務執行後的產物」只有示意原則：實際是否建立原始碼、測試、設定或報告，必須依使用者任務、權限與對應 Skill 指引判斷。
- 教學卡的 .NET 10 提問是練習用 Prompt，不代表該技能僅支援 .NET 10。部分技能限定其他 Framework、工具版本或作業系統。

## 8. 驗證流程

- Windows GitHub Actions 已成功執行 `node tools/check-deck.mjs pub/dotnet-skills/index.html` 與 `--reduced`，並上傳逐段截圖；成功的工作流程：[Run 43539061348](https://github.com/dpi627/Slides/actions/runs/43539061348)。
- `doc/dotnet-skills/check-interactivity.mjs` 用 Playwright 逐一驗證 108 個技能卡、檔案總管頁籤、原始來源連結與 17 個分類跳轉，執行結果通過。
- 因技能清單屬可互動捲動容器，`tools/check-deck.mjs` 的舞台溢位檢查改以 **捲動容器實際可見交集** 計算，避免把看不到的清單項目當作舞台溢位；一般靜態元素仍照舊檢查。
- 未發佈 Claude Artifact 前，`README.md` 的線上網址維持空白；入口頁應顯示「尚未發佈」，不可填入假的公開網址。

## 9. Phase A 資料標準化補充（2026-11-15）

- 輔助資料來源仍鎖定 `dotnet/skills@2877c712edc20643b72f64e2983b168e6661d607`。在此快照的 Git Tree 中對照全部 Skill 根目錄與實際 blob 路徑，並把先前最多列 40 筆的清單補成完整路徑。
- 17 個 Plugin、108 個 Skill，每筆有固定 `plugin/name` ID；所有官方 `SKILL.md` 路徑保持原來的來源快照。
- 來源目錄有 `scripts/` 的 Skill 共 **5** 個，有 `references/` 的 Skill 共 **37** 個。這是檔案結構盤點，**不是**程式會執行或安全與否的結論。
- 建置資料以 `doc/dotnet-skills/skills-metadata.json` 為唯一來源，使用 `node tools/build-dotnet-skills-data.mjs --check` 驗證 HTML 是否同步，詳見 [data-schema.md](data-schema.md)。

## 10. v2 Explorer 與安全評估來源（2026-11-15）

- 使用固定 `dotnet/skills@2877c712` 快照，不宣稱是目前 GitHub 上游的最新技能清單。搜尋、風險及來源目錄使用本地嵌入資料，沒有瀏覽器 runtime `fetch()`。
- 候選安全等級依原始 SKILL.md 說明、工作範圍及行為提示推估。原本 6 筆已核對，2026-11-15 續完成其餘 102 份 SKILL.md 文件與相關附屬資源核對；整體結果與 38 筆修訂見 [risk-audit-2026-11-15.md](risk-audit-2026-11-15.md)。**此為 AI 輔助文件行為分級，不是官方安全評級或執行驗證。**
- 來源目錄結構來自上游 Git Tree：含 `scripts/` 的 5 項與含 `references/` 的 37 項可獨立篩選；不因檔案存在就宣稱會執行腳本。
- 第一批 10 個原創幾何 SVG 來源見 [illustration-guide.md](illustration-guide.md)；不假稱由 ImageGen 產生或已完成所有 108 個插圖。

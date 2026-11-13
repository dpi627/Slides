# .NET Skills 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `dotnet-skills` |
| 狀態 | 完成（入門索引） |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-13 |

## 1. 範圍

介紹 `dotnet/skills` 的 Plugin、Skill 與 Host 差異；列出 17 個 Plugin、108 個 Skill，提供入門中文摘要、示例提問、官方 SKILL.md 直連。中文摘要依 Skill 名稱與 Plugin 領域編寫，**不是完整 SKILL.md 內容的逐字翻譯或逐篇驗證**。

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
| 中文說明 | 輔助學習用途摘要，**非逐篇查核**；各項細節與限制仍應閱讀原始 SKILL.md | 編輯說明 | 2026-11-13 |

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

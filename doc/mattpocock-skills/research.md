# mattpocock/skills 導覽 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `mattpocock-skills` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-13 |

本主題用到的來源資料都記在這裡。第 6 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。上游變動時，照第 5 節重新檢查。

## 1. 範圍

依計畫的目標與受眾，訂出這次要回答的問題和不講的內容。

- 要回答：
  - plugin 收錄的 27 個 skill 各自做什麼、什麼時候用、不該什麼時候用，以及會產生什麼。
  - 每個 skill 會動到哪裡：只對話、寫文件、改程式並執行指令，還是寫入 issue tracker 或 push。會不會由 agent 自己觸發、會不會開 subagent、需不需要憑證。
  - 依作者的路由 skill `ask-matt`，四條工作流該怎麼串：新功能、修 bug、大型改版、非程式。
  - 在 Windows／.NET 環境要先準備什麼：`gh`、Git Bash、撞名。
- 不在範圍：
  - misc 的 4 個和 in-progress 的 8 個不逐一上簡報。第 4 節保留完整發現，之後升格時可以直接用。
  - 不比較其他 skill 集合（GSD、BMAD、Spec-Kit），不評論作者的觀點對錯。
  - 不教 TDD、DDD 這些方法本身，只講 skill 怎麼用。

## 2. 參考資料

官方文件優先。上游檔案的快照放在 `sources/upstream/`，用 `sync-upstream.mjs` 產生，版本記在 `snapshot.json`。

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| mattpocock/skills，commit `4ae2317`（2026-10-31） | 社群專案（MIT） | https://github.com/mattpocock/skills/tree/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d ；快照 `sources/upstream/` | 39 個 skill 的 SKILL.md 與附屬檔、README、plugin.json、CHANGELOG |
| skill 的 docs 頁 `docs/engineering/*.md`、`docs/productivity/*.md` | 社群專案 | `sources/upstream/docs/` | 各 skill 的 Common questions、It's working if（注意事項的來源） |
| `.out-of-scope/*.md` | 社群專案 | `sources/upstream/.out-of-scope/` | 作者拒絕的提案：撞名、問題上限、subagent 遞迴等 |
| `anthropics/claude-plugins-official` 的 marketplace.json | 官方 API／release | https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json | Claude Code 官方安裝實際釘住的版本 |
| Claude Code 文件：Skills | 官方文件 | https://code.claude.com/docs/en/skills.md | `disable-model-invocation`、漸進載入、`/plugin:skill` 命名 |
| Claude Code 文件：Plugins（install、components、marketplaces） | 官方文件 | https://code.claude.com/docs/en/plugins/install.md 、 …/components.md 、 …/anthropic-marketplaces.md | `claude plugin install` 語法、自動更新、命名規則 |
| Microsoft Learn：Run selected unit tests | 官方文件 | https://learn.microsoft.com/dotnet/core/testing/selective-unit-tests | `dotnet test --filter` |
| Microsoft Learn：DateOnly.ParseExact | 官方文件 | https://learn.microsoft.com/dotnet/api/system.dateonly.parseexact | 範例裡的日期解析 |
| `gh issue create --help`（gh 2.103.3，本機） | 官方工具 | 本機執行 | `--blocked-by`、`--parent` 參數 |
| 需求方提供的視覺參考圖 | 需求方提供 | `sources/banner.png` | 色彩、形狀、顆粒質感（不用人物、logo、字樣） |

類型：官方文件、官方 API／release、需求方提供、內部文件、社群專案或文章。

## 3. 事實查核

畫面和講稿會出現的指令行為、版本號、工具限制，逐項確認。查不到或沒查的寫「待查核」，不要寫成確定的事。

### 3.1 共通事實

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 版本 | plugin.json 與 package.json 都是 `1.3.2`。tag v1.3.2 發佈於 2026-10-29；main `4ae2317`（2026-10-31）多 3 個 commit，27 個 skill 中只有 `implement-spec` 文字不同（多了 fresh） | `sources/upstream/.claude-plugin/plugin.json`；GitHub releases；compare v1.3.2...4ae2317 | 2026-11-12 |
| Claude Code 官方安裝拿到的版本 | `claude-plugins-official` 把 `mattpocock-skills` 釘在 `49dd158`（2026-10-09，該版 plugin.json 寫 1.3.1）。比 `4ae2317` 少 8 個 commit，對 27 個 skill 的影響只有：subagent 改成「fresh context window」的措辭（code-review、codebase-design、implement-spec、improve-codebase-architecture、research、wayfinder、grilling）、setup 會先接好 git remote、GitHub 範本禁止開 issue 到 mattpocock/skills。簡報內容對兩個版本都成立 | marketplace.json；`gh api repos/mattpocock/skills/compare/49dd158...4ae2317` | 2026-11-12 |
| 安裝指令 | `claude plugin install mattpocock-skills@claude-plugins-official`。語法是 `<plugin>@<marketplace>`；`claude-plugins-official` 預設自動更新，更新在下一個 session 生效 | 上游 README；Claude Code plugins/install、anthropic-marketplaces | 2026-11-12 |
| 不要兩種都裝 | README：plugin 與 skills.sh 擇一，「installing both gives you every skill twice」 | 上游 README | 2026-11-12 |
| skills.sh 安裝 | `npx skills@latest add mattpocock/skills -a <agent>`；更新用 `npx skills@latest update` | 上游 README | 2026-11-12 |
| 數量 | plugin 收錄 27 個：engineering 20、productivity 7。另有 misc 4、in-progress 8、deprecated 0 | plugin.json；`skills/*/` | 2026-11-12 |
| user-invoked／model-invoked | 16 個有 `disable-model-invocation: true`（user-invoked）；11 個沒有（model-invoked）。model-invoked：prototype、diagnosing-bugs、research、tdd、domain-modeling、codebase-design、code-review、pr、wizard、grilling、writing-for-agents | 各 SKILL.md frontmatter | 2026-11-12 |
| `disable-model-invocation: true` 的效果 | 「prevent Claude from automatically loading this skill. Use for workflows you want to trigger manually with `/name`」；description 不放進 context，使用者打 `/name` 才載入 | Claude Code skills | 2026-11-12 |
| 漸進載入 | 一般 session 只把 description 放進 context，「full skill content only loads when invoked」 | Claude Code skills | 2026-11-12 |
| user-invoked 不叫 user-invoked | 「A user-invoked skill may invoke model-invoked skills, but never another user-invoked one」；skill 之間用「Call the Skill tool with "name"」呼叫 | 上游 README、`.agents/invocation.md` | 2026-11-12 |
| plugin skill 的命名 | plugin skill 以 `/plugin-name:skill-name` 呼叫，例如 `/mattpocock-skills:code-review`。裸名稱 `/code-review` 撞到內建指令時的行為，文件沒有明講。作者的建議也是改用帶前綴的名稱 | Claude Code skills、plugins/components；`.out-of-scope/harness-name-collisions.md` | 2026-11-12 |
| `gh issue create --blocked-by`、`--parent` | gh 2.103.3 有這兩個參數。setup 寫的 GitHub 範本註明 gh 2.94 以上才有 `--blocked-by` | `gh issue create --help`；`issue-tracker-github.md` | 2026-11-12 |
| `dotnet test --filter EndOfMonth` | 沒有運算子的運算式等於 `FullyQualifiedName~EndOfMonth`（名稱包含，不分大小寫） | Microsoft Learn selective-unit-tests | 2026-11-12 |
| `DateOnly.ParseExact` | .NET 的 `DateOnly` 有 `ParseExact(string, string, IFormatProvider, DateTimeStyles)` 等多載；格式不完全符合就丟 `FormatException`；provider 為 null 時用目前文化 | Microsoft Learn DateOnly.ParseExact | 2026-11-12 |
| grilling 的回合格式 | 每輪把整個 frontier 一次問完：`❓ **Q1** - **<標題>**: <內容>`，下一行 `➡️ <建議答案>`；「Word each question so "yes" accepts your recommended answer」 | `grilling/SKILL.md` | 2026-11-12 |
| to-tickets 的提案格式 | 編號清單，每張列 **Title**、**Blocked by**、**What it delivers**；「Iterate until the user approves the breakdown」 | `to-tickets/SKILL.md` | 2026-11-12 |
| code-review 的報告格式 | `## Standards` 與 `## Spec` 兩段，不合併、不重新排序；結尾一行摘要列出各軸最嚴重的一項 | `code-review/SKILL.md` | 2026-11-12 |
| pr 的本文格式 | `## Summary`、`## Evidence`（Before／After）、`## Merge Danger`（**Door:** one-way／two-way、**Blast Radius:** 一個詞） | `pr/SKILL.md` | 2026-11-12 |
| triage 的留言開頭 | `> *This was generated by AI during triage.*` | `triage/SKILL.md` | 2026-11-12 |
| diagnosing-bugs 的 debug 標記 | 「Tag every debug log with a unique prefix, e.g. `[DEBUG-a4f2]`」；Phase 3 要 3～5 個排序過、可證偽的假設 | `diagnosing-bugs/SKILL.md` | 2026-11-12 |
| wait-what 在中文對話的回覆語言 | 推測，未實測：指示要求用「ASD-STE100 Simplified Technical English」重講，在中文對話裡可能改用英文回覆。簡報只寫「可能」，講稿註明是推測 | `wait-what/SKILL.md` | 2026-11-12 |
| ask-matt 的 context 管理 | 只在階段邊界決定，「The first yes wins」：continue → `/clear` → `/handoff` → subagent → `/compact`；smart zone 約 150k tokens | `ask-matt/PHASE-BOUNDARIES.md` | 2026-11-12 |

### 3.2 每個 skill 的觸發方式與風險證據

層級的規則見 plan.md「風險層級」。標記：⚡ = model-invoked，agent 會自己觸發；⧉ = 會開 subagent 或背景 agent；🔑 = 需要憑證（`gh`／`glab` 登入、secrets）。

| skill | 觸發 | 層級 | 標記 | 證據（指令、檔案、對外寫入） |
|---|---|---|---|---|
| ask-matt | user | L0 | — | 只讀 SKILL.md，回覆「下一步要打什麼」；「It recommends and stops」 |
| grill-me | user | L0 | ⧉ | 正文只有 `Call the Skill tool with "grilling".`；不寫檔。grilling 會派 subagent 查事實 |
| grilling | ⚡ | L0 | ⚡⧉ | 「dispatch a sub-agent with a fresh context window to find it」；不寫檔；「Do not act on it until the user confirms」 |
| grill-with-docs | user | L1 | ⧉ | `Call the Skill tool twice, for "grilling" and "domain-modeling".`；寫 `GLOSSARY.md`、提議 `docs/adr/NNNN-*.md` |
| domain-modeling | ⚡ | L1 | ⚡ | 寫 `GLOSSARY.md`（或依 `GLOSSARY-MAP.md` 寫對應的檔）、`docs/adr/`；不執行指令 |
| wait-what | user | L0 | — | 正文是一段要求重講的話；只讀 `GLOSSARY.md` |
| to-questionnaire | user | L1 | — | 在目前目錄寫 `to-questionnaire-<slug>.md`；不寄送 |
| setup-matt-pocock-skills | user | L1／L3 | 🔑 | 寫 `docs/agents/issue-tracker.md`、`domain.md`、`triage-labels.md`，改 CLAUDE.md 或 AGENTS.md 的 `## Agent skills`；可能 `git init`、`git remote add origin`；GitHub／GitLab 時用 `gh label create`／`glab label create` 建立缺少的狀態標籤；不 commit |
| research | ⚡ | L1 | ⚡⧉ | 「Spin up a background agent」；寫一份附出處的 md 到 repo |
| prototype | ⚡ | L2 | ⚡ | 寫原型檔（邏輯是單一 HTML，UI 是 3～5 個變體加 `?variant=` 切換器）；「commit it to a throwaway branch, out of main」（`prototype/<name>`） |
| to-spec | user | L1／L3 | 🔑 | 「Do NOT interview the user」；只確認 test seam；`gh issue create`／`glab issue create` 或寫 `.scratch/<slug>/spec.md`；貼 `ready-for-agent` |
| to-tickets | user | L1／L3 | 🔑 | 核准後才發佈；GitHub 用 `--blocked-by`、`--parent` 建 sub-issue，或每張票寫一個 `.scratch/<slug>/issues/<NN>-<slug>.md`；貼 `ready-for-agent`；「Do NOT close or modify any parent issue」 |
| wayfinder | user | L3 | ⧉🔑 | 建地圖 issue（`wayfinder:map`）與 decision ticket、加 assignee、留言、關票、改地圖內容；research subagent「Push the branch but open no PR」（`research/<name>`）；沒有 tracker 時預設用本機 markdown |
| tdd | ⚡ | L2 | ⚡ | 改測試與程式碼，反覆執行測試；「No test is written at an unconfirmed seam」；本身不 commit |
| implement | user | L2 | ⧉ | 呼叫 tdd 和 code-review（code-review 開 2 個 subagent）；「Commit your work to the current branch」；不開分支、不 push、不關票 |
| implement-spec | user | L3 | ⧉🔑 | 開整合分支；每張票一個 worktree 與分支，由背景 implementer subagent 處理；合併、在 worktree 裡 reset；draft PR（隱含 push）；依 tracker 的方式關票；最後移除 worktree；不合併到 main |
| wizard | ⚡ | L3 | ⚡🔑 | agent 複製 `template.sh`、寫 stages、`bash -n`、`shellcheck`、`chmod +x`，不執行。人執行時會開瀏覽器、`write_env` 寫 `.env`（0600）、`gh secret set`、`gh variable set`；覆寫既有值時沒有確認 |
| code-review | ⚡ | L0 | ⚡⧉ | `git rev-parse`、`git diff <fp>...HEAD`、`git log <fp>..HEAD --oneline`；兩個前景 subagent（Standards、Spec）；不改檔 |
| pr | ⚡ | L0 | ⚡ | 只是 PR 本文的格式；不 push、不執行 `gh pr create` |
| retro | user | L0 | — | 先載入 writing-for-agents；讀 session（可能搜尋本機的 session log）、CI 與 lint 設定；列出建議，「Nothing changes until you pick」 |
| triage | user | L3 | 🔑 | `gh issue comment`、`gh issue edit --add-label/--remove-label`、`gh issue close`，PR 也有對應指令；驗證 PR 時「check it out, run the relevant tests」；寫 `.out-of-scope/<concept>.md` |
| diagnosing-bugs | ⚡ | L2 | ⚡ | 執行測試、curl、腳本、`git bisect run`；加 `[DEBUG-xxxx]` log，最後清掉；寫 regression test 與修正；Phase 3 的假設「Don't block on it」，修正前不需要使用者核准 |
| codebase-design | ⚡ | L0 | ⚡⧉ | 本體是參考資料，不寫檔；DESIGN-IT-TWICE「Spawn 3+ sub-agents in parallel」 |
| improve-codebase-architecture | user | L1 | ⧉ | `git log`；探索 subagent；HTML 報告寫到 `$TMPDIR`／`/tmp`／`%TEMP%`，再用 `xdg-open`／`open`／`start` 開啟；報告從 CDN 載入 Tailwind 與 Mermaid；改 GLOSSARY.md、提議 ADR；不改程式碼 |
| handoff | user | L1 | — | 寫一份交接文件到 `$TMPDIR`、`/tmp` 或 `%TEMP%`，不寫進 workspace；遮蔽 secrets |
| teach | user | L1 | — | 在目前目錄寫 `MISSION.md`、`RESOURCES.md`、`lessons/*.html`、`reference/*.html`、`learning-records/*.md`、`NOTES.md`；上網查資料；可能用 CLI 開啟課程檔 |
| writing-for-agents | ⚡ | L1 | ⚡ | 參考資料本身不寫檔；用途是修改 skill、AGENTS.md、CLAUDE.md，改了會影響之後每個 session |

### 3.3 Skill 資料夾與執行產物的分界（2026-11-13）

依 `sources/upstream/` 保存的 `4ae2317`／plugin v1.3.2 快照逐一核對 `.claude-plugin/plugin.json` 所列 27 個 Skill，計 **79 個檔案**（包括 27 份 `SKILL.md`、27 份 `agents/openai.yaml`，以及其他 25 個附檔）。**這個特定版本收錄的 27 個 Skill 全部不只一份 SKILL.md**；但通用 Agent Skills 規格只要求 `SKILL.md`，其餘都可選。

實體結構分類：

| 範例 Skill | 快照中的實際相對路徑 | 該怎麼說 |
|---|---|---|
| `grill-me` | `SKILL.md`、`agents/openai.yaml` | 最簡形式；`agents/` 是 UI／Agent 中繼資料，不是自動執行的腳本 |
| `ask-matt` | `SKILL.md`、`PHASE-BOUNDARIES.md`、`agents/openai.yaml` | 額外的流程參考文件 |
| `tdd` | `SKILL.md`、`mocking.md`、`tests.md`、`agents/openai.yaml` | 拆出的測試／mock 規則 |
| `diagnosing-bugs` | `SKILL.md`、`agents/openai.yaml`、`scripts/hitl-loop.template.sh` | 真正有 `scripts/` 的案例；腳本是可供參考的模板 |
| `wizard` | `SKILL.md`、`template.sh`、`agents/openai.yaml` | Shell 範本位於 Skill 根目錄，不是假設有 `scripts/` |
| `setup-matt-pocock-skills` | `SKILL.md`、`agents/openai.yaml`、`domain.md`、`triage-labels.md`、`issue-tracker-*.md` | 根目錄附有多份安裝用文件 |
| `teach` | `SKILL.md`、`agents/openai.yaml`、`GLOSSARY-FORMAT.md`、`MISSION-FORMAT.md`、`RESOURCES-FORMAT.md`、`LEARNING-RECORD-FORMAT.md` | 是既有的文件格式樣板，非執行後才生成的檔案 |

- **來源（SOURCE）：**上游已存在的 Skill 目錄。純粹顯示實際快照，不會展示不存在的 `scripts/`、`references/` 或 `assets/`。
- **執行後（OUTPUT）：**以 ReportTool 日期區間需求為示意，依本文件第 3.2 節來安排「實體檔案／暫存／Issue Tracker／Git／純對話」。L0 的 Skill 沒有假裝產生 `.md` 檔；`pr` 是生成 PR **本文**，不代表已建立遠端 PR；`wizard` 產生 Bash 腳本與**使用者日後執行**產生的狀態分開標。
- **跨系統展示：**Issue、標籤、branch、commit、PR、聊天不是檔案系統的檔案，檔案總管式介面僅用於視覺分層，必須明確標示「非實體資料夾」。本機 Issue Tracker 會落在 `.scratch/`，與 GitHub Issues 是替代配置，而非同時一定產生。
- **維護界線：**若更新上游快照，必須重新同步 27 組原始目錄，不得將本次範例中的 `ReportTool.Tests`、`GLOSSARY.md`、`research/*` 等「執行後示意」混入來源清單。

通用規格參考：[Agent Skills specification](https://agentskills.io/specification)、[OpenAI skill-creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md)。此段的 **79** 是前述上游版本的可驗證數字，不代表最新版。

## 4. 發現與筆記

和預期不同的地方、會影響主軸範例或大綱的事、實作時要避開的坑。issue 編號與狀態是 2026-11-12 的查核結果，簡報上只寫行為。

### 4.1 會影響簡報說法的發現

- **tdd 沒有 refactor 步驟了。** SKILL.md：「Refactoring is not part of the loop. It belongs to the review stage」。description、openai.yaml、README 仍然寫 red-green-refactor（#589）。
- **tdd 先講 seam。** 「Before writing any test, write down the seams under test and confirm them with the user」，每個 seam 附一行「抓得到什麼、抓不到什麼」（1.3.2，#1192）。
- **code-review 撞名。** Claude Code 內建也有 `/code-review`，兩個都在清單上時，裸名稱會叫到哪一個不一定。用 `/mattpocock-skills:code-review` 最保險。
- **code-review 看不到還沒 commit 的變更。** 三點 diff 不含 staged 與工作區的變更；`implement` 在 commit 前呼叫它，可能拿到空的 diff。
- **code-review 的 subagent 可能遞迴。** brief 沒有禁止 subagent 再叫 `/code-review`，曾經衍生出 50 個以上的 agent（`.out-of-scope/subagent-recursion.md` 認為這該由 harness 處理）。
- **research 的背景 agent 可能重複委派。** 曾經疊成三層、約 450k tokens（#530，open）。
- **diagnosing-bugs 修正前不會停。** 假設清單「Don't block on it」；docs 說它在一般問題上也常被觸發（#578）。
- **wizard 產生的是 bash。** Windows 要 Git Bash 或 WSL；`gh secret set`、`write_env` 會直接覆寫；遷移步驟是 agent 寫的任意 bash，只靠「confirm before any irreversible action」這條規則保護。
- **implement 會 commit 到目前的分支，包括 main。** 也不關票，所以 to-tickets 的 frontier 看起來不會前進。
- **to-spec 不訪談。** README 說它「quizzes you about which modules」，和 SKILL.md 不符；以 SKILL.md 為準，它只確認 test seam。
- **to-spec 和 to-tickets 都會貼 `ready-for-agent`。** 會輪詢這個標籤的 AFK runner 可能把整份 spec 拿去做。
- **wayfinder 的 GitHub 標籤要手動建。** setup 只建 5 個狀態標籤，不建 `wayfinder:*`，也不建 `bug`／`enhancement`。
- **triage 會執行外部程式碼。** 驗證 PR 時會 checkout 並跑測試。
- **grill-with-docs 少了依賴就不會正常運作。** 只裝 grill-with-docs，沒有 grilling 和 domain-modeling，會一次丟出所有問題、不附建議，或不寫檔。
- **grilling 一輪問多題（1.2.0 起）。** 要回到一次一題，可以在全域 CLAUDE.md 寫一句；作者不打算改用 harness 的提問工具（`.out-of-scope/native-question-tool.md`）。
- **ask-matt 的 user-invoked 問題。** user-invoked 的 skill 不會出現在 harness 的 skill 清單，agent 可能說「一半沒裝」；直接打指令即可，以 plugin.json 為準。
- **improve-codebase-architecture 的報告需要網路。** 會從 CDN 載入 Tailwind 與 Mermaid；全部候選都是 Speculative 等於沒找到。
- **handoff 的暫存資料夾。** 暫存可能被清掉，重要的交接要另存；作者建議只在換工具、換 repo、交給同事、分出支線任務時用，其他用 `/compact`。
- **teach 的內容可能是捏造的。** 正確答案常排第一個（33/33，#335；1.3.2 已加指示，但 docs 認為光靠指示不夠）。

### 4.2 docs、README 和 SKILL.md 不一致（以 SKILL.md 為準）

- **setup 建標籤：** docs 說不會跑 `gh label create`，但 SKILL.md 與 1.3.2（#1197）會建缺少的狀態標籤。
- **setup 問的問題：** README 說會問標籤和文件存放位置。實際上標籤只有一題 yes／no，而且只在有安裝 triage 時才問；文件版面除非偵測到 monorepo，否則直接寫，不問。
- **ask-matt 的範圍：** README 說只路由 user-invoked；SKILL.md 也路由 model-invoked 的 skill。
- **diagnosing-bugs 的 Redact 段落：** docs 說沒有，SKILL.md 有。
- **wizard 的剩餘時間：** docs 說會顯示剩餘時間，template 只顯示 Stage N/TOTAL。
- **improve-codebase-architecture：** docs 提到 `subagent_type=Explore`，SKILL.md 自 1.2.3 起已經和 harness 無關。
- **README 的「They work with any model」：** docs 記錄了跟模型有關的失敗，例如較弱的模型跳過 grilling 的確認關卡。

### 4.3 改名與移除（避免同仁拿舊名稱找不到）

| 版本 | 變更 |
|---|---|
| 1.0.0 | `diagnose` → `diagnosing-bugs`；移除 caveman、zoom-out |
| 1.1.0 | `review` → `code-review`、`to-prd` → `to-spec`、`decision-mapping` → `wayfinder` |
| 1.2.0 | `writing-great-skills` → `writing-for-agents`；移除 ubiquitous-language、design-an-interface、qa、request-refactor-plan、edit-article、obsidian-vault；grilling 改成一輪多題；to-questionnaire、wizard 升格 |
| 1.3.0 | `CONTEXT.md`／`CONTEXT-MAP.md` → `GLOSSARY.md`／`GLOSSARY-MAP.md`；移除 resolving-merge-conflicts；implement-spec、pr、retro 升格 |

### 4.4 misc（凍結、不維護、不在 plugin）

四個都沒有 `disable-model-invocation`，所以都是 model-invoked。只有用 skills.sh 另外安裝才會有。

| skill | 做什麼 | 風險與注意 |
|---|---|---|
| git-guardrails-claude-code | 在 `.claude/settings.json` 或 `~/.claude/settings.json` 加 `PreToolUse` hook，用 `block-dangerous-git.sh` 擋 `git push`、`reset --hard`、`clean -f`、`branch -D` 等 | 會改 harness 設定，選全域的話影響每個專案。需要 `jq`，沒有 jq 時直接放行（#898）。`git -C <dir> push` 這類寫法可以繞過（#301）。matcher 只有 `Bash`，PowerShell 工具擋不到 |
| migrate-to-shoehorn | 把測試裡的 `as` 型別斷言改成 `@total-typescript/shoehorn` | 執行 `npm i` 時沒加 `-D`，套件會進 dependencies；grep 只找 `.test.ts`、`.spec.ts` |
| scaffold-exercises | 建立 AI Hero 課程的練習目錄 | 需要 `ai-hero-cli`；會自己 `git commit` |
| setup-pre-commit | 設定 Husky + lint-staged + Prettier，加上 typecheck 與測試 | 會安裝套件、`prettier --write` 改檔，最後把所有變更 stage 起來一起 commit，可能夾帶不相關的變更 |

### 4.5 in-progress（beta、不在 plugin，隨時可能改名或消失）

都是 user-invoked。安裝方式：`npx skills@latest add mattpocock/skills --skill=<name>`。

| skill | 做什麼 | 風險與注意 |
|---|---|---|
| chief-of-staff | 在一個 session 裡協調背景 subagent，追一個長期目標；記憶寫在帶日期的 wiki | 高度自主：背景 agent、排程、寫入 tracker；約五分之一的 subagent session 會跑 retro，並且自己決定要不要採用建議。它不在 in-progress 的 README 裡 |
| claude-handoff | 寫交接摘要，接著 `claude --bg --name …` 開背景 agent 繼續做 | 沒有確認就用你的權限開新的 session；摘要等於 prompt，遮蔽 secrets 更重要 |
| loop-me | 多次 session 訪談，產出可交給 agent 實作的 `workflows/*.md` | 會建立、修改、刪除 spec；用 `/grilling` 文字呼叫，而不是 Skill tool |
| setup-ts-deep-modules | 在 TypeScript repo 裝 dependency-cruiser，強制從 entry point 匯入 | 會安裝套件、改 CLAUDE.md 或 AGENTS.md；`no-circular` 規則套用到整個 repo，現有程式碼可能直接失敗；SKILL.md 說四條規則，設定檔實際有五條 |
| software-factory | 設計「軟體工廠」用的詞彙表與方法 | 純參考資料，不寫檔；沒有 `agents/openai.yaml` |
| writing-beats | 把素材寫成一段一段的「beat」，每段都由你挑 | 只寫文章檔 |
| writing-fragments | 訪談並把片段附加到同一個檔案 | 只附加、不覆寫 |
| writing-shape | 把素材整理成文章，每一段都討論格式 | 素材檔唯讀，只寫文章檔 |

### 4.6 製作時要注意

- 範例一律是示意，畫面上標「示意」。格式照 SKILL.md 規定的輸出（3.1 的 grilling、to-tickets、code-review、pr、triage、diagnosing-bugs）。
- 上游範例多半是 TS／pnpm，簡報改寫成 ReportTool 與 `dotnet test`。
- 參考圖裡的 X 形 logo 和「AI Skills for Real Engineers」字樣不使用；封面標「非官方導覽」與出處。

## 5. 重新檢查上游

1. `node doc/mattpocock-skills/sync-upstream.mjs`：比較上游 main 和 `sources/upstream/snapshot.json`，印出 plugin 版本、skill 的新增／移除／換 bucket、每個 skill 有變動的檔案，以及受影響的簡報段落。結束代碼：0 表示沒有差異，1 表示有差異。
2. 有差異時加 `--write` 下載新版，再用 `git diff doc/mattpocock-skills/sources/upstream` 看逐字差異。不想下載的話，也可以用 `gh api repos/mattpocock/skills/compare/<舊 sha>...main --jq '.files[].filename'`。
3. 重新查 `claude-plugins-official` 釘的版本：`gh api repos/anthropics/claude-plugins-official/contents/.claude-plugin/marketplace.json -H "Accept: application/vnd.github.raw"`，找 `mattpocock-skills` 的 `source.sha`。
4. 依差異更新本檔第 3、4 節、plan.md 的大綱與版本紀錄，再改簡報（封面與結尾的版本、SHA、查核日期也要改）。
5. in-progress 的 skill 升格到 engineering 或 productivity 時，從 4.5 搬到 3.2，並在簡報加一段。
6. 公司網路的 TLS 檢查會讓 Node 報 `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`。工具已經會一併信任作業系統的憑證庫；如果還是失敗，改用 `node --use-system-ca`。

## 6. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明。沒有定論的有兩項，都不影響主軸：裸名稱 `/code-review` 撞到內建指令時的行為（簡報只建議用帶前綴的名稱，不斷言會叫到哪一個）、wait-what 在中文對話可能改用英文回覆（標為推測）

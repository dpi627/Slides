# mattpocock/skills 導覽 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `mattpocock-skills` |
| 狀態 | v1.2 · Greenfield／Brownfield 教學與 Skills Explorer |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/mattpocock-skills/index.html` |
| 線上版本 | https://claude.ai/artifact/SV11cygcdSJNZpPJjRDYwM |
| 最後更新 | 2026-11-18 |

## 1. 目標

看完後，能辨別 Greenfield／Brownfield 的不同起手式、依任務規模跳過非必要的 Spec／Tickets，並能透過離線 Explorer 搜尋 27 個 Skill。另能說出 mattpocock/skills 裡 27 個 skill 各自什麼時候用、會動到什麼：只對話、寫文件、改程式，還是寫進 issue tracker 或 push。並能看懂 27 個 skill 各自的真實安裝目錄（SKILL.md、agents/、腳本及附屬文件）與執行後可能寫出的檔案／外部物件；也知道哪些 skill 會由 agent 自己觸發，並能照四條工作流（新功能、修 bug、大型改版、非程式）在自己的專案試用。

## 2. 受眾

- 對象：部門工程師，主力 .NET，現場一邊解說一邊展示，也可以自己點著看。
- 可以預設會的：Visual Studio、`dotnet test`、用過 Claude Code 或其他 AI 聊天工具。
- 不能預設會的：git 進階操作（branch、worktree、PR）、`gh` CLI、bash、skill／subagent／issue tracker 這類名詞。
- 表達方式：名詞第一次出現時，對應到實際動作。每個 skill 都用同一個極簡情境示範：`ReportTool`（.NET Console 匯出報表）加上「日期區間篩選」。

## 3. 形式

- 類型：互動式網頁簡報（逐步解說為主，可自動播放）
- 規模：47 段、168 步（原有 44 段／159 步全部保留）
- 講稿：每段附講稿（`N` 鍵開啟），細節、出處、docs 與 SKILL.md 的差異寫在講稿
- 其他輸出：無
- 互動：
  - 第 06 段的 skill 地圖可以點，跳到該 skill 的段落。
  - 每個 skill 段的標題列有「地圖」按鈕，可以跳回地圖。
  - 每個 skill 的第 1 步右側顯示**真實上游目錄**檔案總管（27 份均含 SKILL.md 及 agents/openai.yaml；有些另有腳本／參考資料），第 2 步保留原本對話示意，第 3／4 步右側顯示**執行後可能產生的檔案／Issue／Git／對話**（純示意）。
  - 四條工作流的「產出與注意」改成分系統的檔案總管樹；Git 分支、GitHub Issue、純對話是**概念節點而非實體檔案夾**。
  - 工作流的節點可以點，跳到該 skill 的段落。

## 4. 主軸範例

- **情境：**`ReportTool` 是一支 .NET Console 程式，把資料匯出成 CSV。需求是「匯出報表加上日期區間篩選」（`--from`、`--to`）。
- **每個 skill 都用這個需求示範一小段：** grill-me 問「結束日當天算不算」；to-tickets 切成解析參數、篩選、檔名三張票；tdd 先寫「結束日當天要包含」；diagnosing-bugs 修「月底那天的資料不見了」。
- **工作流沿用同一個情境，再逐步加深：**
  - 新功能：從無到有做出日期篩選。
  - 修 bug：月底那天的資料少了一筆。
  - 大型改版：從 Console 改成排程服務，加上網頁下載。
  - 非程式：月報要用會計月還是自然月，需要問財務。

## 5. 風險層級

本簡報自己訂的分級，不是上游的分類。層級看「最壞情況會動到哪裡」；另外三個標記和層級分開看。每個 skill 的證據（指令、檔案、對外寫入）記在 [research.md](research.md) 3.2。

| 層級 | 名稱 | 判準 | skill |
|---|---|---|---|
| L0 | 只對話 | 只讀檔、只回答，結果留在對話裡 | ask-matt、grill-me、grilling、wait-what、codebase-design、code-review、pr、retro（8） |
| L1 | 寫文件 | 在 repo 或暫存資料夾新增或修改文件（GLOSSARY.md、ADR、筆記、HTML 報告、交接文件），不動程式碼，git 可以還原 | grill-with-docs、domain-modeling、research、improve-codebase-architecture、handoff、teach、to-questionnaire、writing-for-agents（8） |
| L1／L3 | 看 tracker | 唯一的寫入對象是 issue tracker：setup 選本機 `.scratch/` 是 L1，選 GitHub／GitLab 是 L3 | setup-matt-pocock-skills、to-spec、to-tickets（3） |
| L2 | 改程式、跑指令 | 修改原始碼或測試、執行建置／測試／腳本、在本機 commit 或開分支 | tdd、implement、diagnosing-bugs、prototype（4） |
| L3 | 對外或難還原 | push 或開 PR、合併多個分支、寫入 secrets、執行外部提供的程式碼；即使同時寫 tracker，也以這些行為為準 | wayfinder（research 分支一定會 push）、triage（執行外部 PR 的測試）、implement-spec、wizard（4） |

標記（不影響層級）：

- **自動觸發**：model-invoked（frontmatter 沒有 `disable-model-invocation: true`），agent 會自己決定要不要用。
- **分身 agent**：會開 subagent 或背景 agent，代表 token 成本與 fan-out 的可能，不代表會改東西。例如 code-review 是 L0，卻會開兩個 subagent。
- **需要憑證**：要先 `gh`／`glab` 登入，或會寫入 secrets。

### 簡報內的資料：`SKILLS` 與 `riskLevel()`

`pub/mattpocock-skills/index.html` 第二個 `<script>` 裡的 `SKILLS` 是單一來源：地圖、每段的風險條、速查表都由它產生。每個 skill 的 `flags` 是研究查到的行為，`expected` 是上表定下的層級。`riskLevel(skill)` 依 `flags` 算出層級，結果和 `expected` 不一致時 `console.error`，`check-deck` 會判定失敗。

| flag | 意思 | 例 |
|---|---|---|
| `docs` | 寫文件（repo 或暫存資料夾） | GLOSSARY.md、ADR、交接文件、wizard 產生的腳本 |
| `code` | 改原始碼或測試 | tdd、implement |
| `cmd` | 執行會改變狀態的建置、測試、腳本（只讀的 `git log`、`git diff` 不算） | `dotnet test`、`bash -n` |
| `git` | 本機 commit 或開分支（`git remote add` 不算） | implement、prototype |
| `tracker` | 寫入設定好的 issue tracker（本機檔案或 GitHub／GitLab） | to-spec、to-tickets |
| `push` | 推分支到遠端或開 PR | wayfinder 的 research 分支、implement-spec 的 draft PR |
| `merge` | 合併多個分支 | implement-spec |
| `secrets` | 寫入憑證 | wizard 的 `.env`、`gh secret set` |
| `untrusted` | 執行外部提供的程式碼 | triage 驗證外部 PR |
| `subagent` | 開 subagent 或背景 agent（標記） | grilling、research、code-review |
| `cred` | 需要 `gh`／`glab` 登入（標記） | setup、to-spec、wizard |

## 6. 大綱

順序依作者的路由 skill `ask-matt` 的流程，由簡入繁。每個 skill 段固定 4 步：**介紹／原始目錄** → **執行範例** → **注意／產物樹** → **風險／產物樹**。步數不變。

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| v1 | 2026-11-12 | 初版：44 段、159 步。開場 6 段、27 個 skill 各 4 步（介紹、範例、注意、風險）、ask-matt 與四條工作流、風險速查表；地圖、跳回地圖、工作流節點、速查表都可以點。依上游 commit 4ae2317（plugin v1.3.2）；`check-deck` 一般與 `--reduced` 都通過 | 新主題 |
| 00 | — | 封面 | 非官方導覽；版本與 SHA | 1 |
| 01 | 一 · 開場 | Skill 是什麼 | Skill 是資料夾，SKILL.md 是必要入口；展示 grill-me 原始檔案及 agents/openai.yaml | 3 |
| 02 | 一 · 開場 | 為什麼有這套 skill | 四個常見失敗與對應的 skill | 4 |
| 03 | 一 · 開場 | 兩種觸發方式 | user-invoked 16 個、model-invoked 11 個 | 3 |
| 04 | 一 · 開場 | 安裝與前置 | plugin 與 skills.sh 擇一；`gh`、Git Bash；撞名時用 `/mattpocock-skills:<name>` | 3 |
| 05 | 一 · 開場 | 風險層級怎麼看 | L0～L3 與三個標記 | 3 |
| 06 | 一 · 開場 | 27 個 skill 地圖 | 互動地圖；misc、in-progress 不在本簡報 | 3 |
| 07–12 | 二 · 對齊 | grill-me、grilling、grill-with-docs、domain-modeling、wait-what、to-questionnaire | 先問清楚再動手 | 各 4 |
| 13–18 | 三 · 規劃 | setup-matt-pocock-skills、research、prototype、to-spec、to-tickets、wayfinder | 從對話到工單 | 各 4 |
| 19–22 | 四 · 實作 | tdd、implement、implement-spec、wizard | 測試先行 | 各 4 |
| 23–25 | 五 · 交付 | code-review、pr、retro | 審查、PR 本文、改善環境 | 各 4 |
| 26–29 | 六 · 維護 | triage、diagnosing-bugs、codebase-design、improve-codebase-architecture | bug 與架構 | 各 4 |
| 30–32 | 七 · 通用 | handoff、teach、writing-for-agents | 跨流程工具 | 各 4 |
| 33 | 八 · 工作流 | ask-matt | 路由器；context 管理 | 4 |
| 34–35 | 八 · 工作流 | 新功能從無到有 | 流程泳道；跨系統產物樹與注意 | 6＋2 |
| 36–37 | 八 · 工作流 | 修難纏的 bug | 兩個入口；跨系統產物樹與注意 | 5＋2 |
| 38–39 | 八 · 工作流 | 大型改版／架構整理 | 流程泳道；跨系統產物樹與注意 | 5＋2 |
| 40–41 | 八 · 工作流 | 非程式：決策、學習、交接 | 三條短流程；跨系統產物樹與注意 | 3＋2 |
| 42 | 八 · 工作流 | Greenfield 與 Brownfield | 新專案先建立 Repo；既有專案先盤點原始碼、測試與限制 | 3 |
| 43 | 八 · 工作流 | 依工作規模決定流程 | 單一 Session 直接 implement；多 Session 才 to-spec／to-tickets | 3 |
| 44 | 八 · 工作流 | Brownfield 任務入口 | 新功能／Issue／Bug／架構整理／大型遷移的分流 | 3 |
| 45 | 九 · 收尾 | 風險速查表 | 27 個依層級排列 | 2 |
| 46 | 九 · 收尾 | 從哪裡開始 | 第一週可以試的事；版本與更新方式 | 2 |

## 7. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 涵蓋範圍 | 只逐一介紹 plugin 收錄的 27 個；misc 4 個、in-progress 8 個只在地圖段提一句，發現完整記在 research.md 4.4、4.5 | 需求方決定（2026-11-12）。misc 已凍結，in-progress 隨時可能改名或消失 |
| 上游版本 | 以 main `4ae2317`（2026-10-31，plugin 1.3.2）為準，快照放在 `sources/upstream/`；封面與結尾標示版本、SHA、查核日期 | 這個 repo 改得很快，docs 也常落後 SKILL.md；有快照才能用 `git diff` 找出要更新的段落 |
| 官方安裝版本的差異 | Claude Code 官方 marketplace 釘在 `49dd158`（1.3.1）。差異很小，只寫在第 04 段的講稿與 research.md | 簡報內容對兩個版本都成立 |
| 重新檢查上游 | 主題專用工具 `sync-upstream.mjs`（比較；`--write` 下載） | 需求方要求日後能重新檢查並更新 |
| 範例情境 | 全部用 ReportTool 加日期區間，範例極簡，畫面標「示意」，格式照 SKILL.md 規定的輸出 | 需求方決定；部門熟悉 .NET，也和 `cicd-intro`、`oad-ai-dev` 的代稱一致 |
| skill 的排列順序 | 依 `ask-matt` 的流程：對齊 → 規劃 → 實作 → 交付 → 維護 → 通用，最後用 ask-matt 帶出工作流 | 順序和作者自己的路由一致；被呼叫的放在前面，例如 tdd 在 implement 前、codebase-design 在 improve 前 |
| 風險層級 | 依「最壞會動到哪裡」分 L0～L3；用本機 tracker 時是 L1、用 GitHub 時是 L3 的，畫面直接寫 L1／L3。另外三個獨立的標記：⚡ 自動觸發、⧉ 分身 agent、🔑 憑證 | 層級和成本是兩回事，例如 code-review 是 L0，卻會開 subagent；硬選一個層級會誤導 |
| 層級的單一來源 | 內容 script 的 `SKILLS` 資料加上 `riskLevel()`。地圖、各段的風險條、速查表都從這裡產生；`riskLevel()` 算出的結果和研究定下的 `expected` 不一致時 `console.error` | 27 段和 2 張總表要一致；`check-deck` 會擋下不一致 |
| 工作流 | 依 ask-matt 與 PHASE-BOUNDARIES；修 bug 畫成兩個入口（triage → implement；diagnosing-bugs → retro）；被包在裡面的 tdd、code-review 畫在節點內 | 不自己編路線；user-invoked 不會叫另一個 user-invoked |
| 視覺識別 | 主題 `skill-band`：近黑底、米白字、粉色強調色 `#F7A8C4`；Geist、Geist Mono、Noto Sans TC；包浩斯色帶當 TOPIC tokens：風險層級用綠、黃、橘、紅，model-invoked 用寶藍，artifact 做成米白的紙；顆粒用內嵌的 SVG | 參考需求方給的圖（人物除外）。深底配橘撞 `threejs-intro`，深底配藍撞 `windows-env-vars`，金黃撞 `default`，所以強調色用圖中的粉色 |
| 不用的元素 | 參考圖的 X 形 logo、「AI Skills for Real Engineers」字樣、人物；封面標「非官方導覽」與出處（MIT） | 不冒充原作者的品牌 |
| class 命名 | 風險條用 `.risk-strip`，地圖磚塊用 `.tile`，不用 `.bar`、`.card`、`.chip` 當自己的元件名稱 | 引擎保留字 |

### v1.1 檔案總管表示法與資料維護
- **原始安裝包：**以 `sources/upstream/skills/{engineering,productivity}/<skill>/` 的快照為來源；在 `pub/mattpocock-skills/index.html` 注入 `sourceMap`，逐一還原真實目錄階層。這是 v1.3.2／4ae2317 的檔案清單，不是推測的通用 Skill 樣板。
- **執行後產物：**依 `research.md` 3.2 與既有 ReportTool 範例建立 27 組示意，按照 Workspace（實體檔案）、Issue Tracker、Git、Temp、Chat 分區；只有可確定的實體路徑才畫為資料夾，其餘標示為非實體／可能產生。
- **時間線：**不增加段落或步數；原本第 0/1/2/3 步分別展示目錄、對話、產物與風險。用各頁 `data-beat` 切換右側內容，不修改引擎。
- **維護與驗收：**上游更新時需同步刷新 `sourceMap`；`node doc/mattpocock-skills/acceptance.mjs` 驗證 27 個目錄、檔案清單與步數、JS 語法。新檔案樹不得將示意產物寫成上游已存在的檔案。
- **Portal／Artifact：**本次 GitHub PR 不等於重新發佈既有 Claude Artifact；合併／發佈前依現有流程執行 Playwright 的 `check-deck.mjs`（一般及 reduced）與 `build-portal.mjs`，重新拍封面並更新線上連結。


### v1.2：專案流程與搜尋（2026-11-18）

- **設計規格**：新增 [DESIGN.md](DESIGN.md)。全程沿用既有 `skill-band`（黑底、米白字、粉紅色強調、Geist／Noto Sans TC），不套用 .NET Skills 的藍色主題；不修改播放器引擎。
- **情境補充**：增加 3 段、9 步，依序介紹 Greenfield／Brownfield、單一 Session 與多 Session 分流、Brownfield 的五種任務入口。仍使用 ReportTool 日期篩選情境；舊有 44 段與 159 步保留。
- **Skills Explorer**：播放器下方「探索 Skills 27」開啟單檔離線搜尋。搜尋支援 Unicode NFKC、大小寫、AND 多詞；可依 engineering／productivity、user／model、L0～L3、scripts／其他附檔篩選。
- **資料單一來源**：使用現有 `SKILLS` 風險與觸發資料、現有各 Skill 場景中文說明，直接複製 v1.1 已渲染的來源／執行產物樹，不新增第二份手工 Skill 對照表；詳細資訊附 `4ae2317` 固定版本上游連結。
- **互動安全**：來源資料 ≠ 執行結果；L0～L3 為本簡報分類、非作者官方評級。Modal 開啟暫停播放、Esc 關閉、Tab 焦點循環、關閉後不恢復播放；保留原本的場景與步數位置。
- **測試**：擴充 `acceptance.mjs` 的 47 段／168 步與 Explorer 結構驗證；新增 `check-explorer.mjs` 做 Playwright E2E，新增 Windows GitHub Actions workflow 驗證全簡報與 reduced-motion。
- **交付限制**：本 PR 不直接部署／覆寫既有 Claude Artifact，`pub/index.html` 入口頁依專案原有建置程序重新生成。

## 8. 待辦與後續

- [x] 實作 `riskLevel()`（2026-11-12）：先判 L3 行為、再判 L2、只寫 tracker 回傳 L1／L3、只寫文件 L1；subagent、cred 不影響層級。27 個都和 `expected` 一致，`check-deck` 通過
- [ ] 需求方自行 commit／merge。`matt` 分支落後 main（少了 `git-basics` 等簡報），本機的 `pub/index.html` 因此只有 6 份；併進 main 後重跑 `node tools/build-portal.mjs`。線上入口頁已經用 origin/main 加本簡報產生並發佈（7 份）
- [ ] 上游有新版時，照 research.md 第 5 節更新

## 9. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1.2 | 2026-11-18 | 3 個新情境段、27 Skills 搜尋 Explorer、專屬 DESIGN.md、瀏覽器驗收與 Windows CI | 依專案新舊與任務規模選擇流程，讓 27 個 Skills 可以快速檢索 |\n| v1.1 | 2026-11-13 | 27 個 Skill 的真實安裝樹、27 組逐 Skill 執行產物樹、四條工作流的跨系統產物總覽；原本 44 段／159 步與跳段功能保留 | 讓觀眾直接區分 Skill 附檔、真正落地的檔案與 Issue／Git／對話等非實體項目 |

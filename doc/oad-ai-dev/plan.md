# OAD：優化過的 AI 開發 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `oad-ai-dev` |
| 狀態 | v1 已發佈；v2 改寫中（`oad` 分支草稿） |
| 資料蒐集 | [research.md](research.md)、[AI 時間軸](ai-events-timeline-2022-2026.md) |
| 設計規範 | [DESIGN.md](DESIGN.md)、[oad-cis.css](../_theme/oad-cis.css) |
| 輸出 | `pub/oad-ai-dev/index.html` |
| 線上版本 | https://claude.ai/artifact/Mr5S2CLPvZEg3QHfcZ2mNF |
| 最後更新 | 2026-11-16（v2 分支草稿） |

## 1. 目標

讓部門工程師看懂 2021～2026 年「開發者和 AI 一起工作的方式」怎麼一步步演進：每個階段實際怎麼操作、解決了什麼、還卡在哪裡，所以下一個階段才會出現。最後整理成部門自己的做法「OAD：Optimized AI Development（優化過的 AI 開發）」，看完能說出至少三個明天就能在自己專案做的改變（例如寫一份 `CLAUDE.md`、先要計畫再動手、用測試當護欄）。

## 2. 受眾

- 對象：部門內的工程師，現場一邊解說一邊展示。
- 可以預設會的：用 Visual Studio 寫 .NET、F5 執行、看錯誤訊息、用過 ChatGPT 之類的聊天網頁。
- 不能預設會的：git 進階操作（branch、worktree、PR）、終端機操作、.NET 以外的技術（Rust、Tauri、前端框架）、各家 AI 工具的名詞（agent、MCP、skills、hooks）。
- 表達方式：每個階段先畫出當時的實際畫面（聊天框、IDE 側欄、終端機、桌面 app），再講解決了什麼、還卡在哪裡。名詞第一次出現時對應到實際動作，不過度比喻。

## 3. 形式

- 類型：互動式網頁簡報（自製 HTML 播放器），現場逐步解說，也可自動播放。
- 規模：**v1 已發佈**：28 段、84 步，約 10 分鐘；**v2 `oad` 分支草稿**：30 段、約 90 步，新增 2 段、約 11 分鐘（以播放器實際步數／自動時間為準）。
- 講稿：每段附講稿（`N` 鍵開啟），來源與日期寫在講稿裡，方便被問到時回答。
- 其他輸出：無。

## 4. 主軸範例

- **貫穿全場的時間軸：**一條 2021→2026 的 git 線圖。每個時代是一個 commit 點；到了平行 agent 的時代，主線分岔成好幾條平行的分支（對應 worktree）。每段標題右側都有一條小時間軸，標出這一段在哪裡。
- **貫穿全場的程式：**`ReportTool`（.NET Console 匯出報表工具，沿用 `cicd-intro` 的代稱）。同一個需求「匯出報表加上日期區間篩選」在每個時代用當時的方式做一次：補完幾行 → 貼到聊天問 → IDE 側欄問整個專案 → 終端機 agent 自己改、自己跑 `dotnet test` → 開好幾個 session 平行做。
- **真實案例：**需求方自己的 Ophanim、QuotAI、TranslatR（主力 .NET 的部門，用 AI 做出 Rust + Tauri 桌面程式），以及這些 repo 裡實際的 `CLAUDE.md`、skills、hooks、測試做法。
- **由簡入繁：**每個新概念都等前一階段的痛點出現才加入：AI 看不到專案 → 讓它讀整個 repo；改完還要自己跑 → agent 自己執行；每次都不知道規矩 → `CLAUDE.md`；同樣的流程一直重講 → skills；口頭要求不保證做到 → hooks；context 塞爆 → subagents；一次只能盯一個 → 雲端與桌面平行。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | OAD 三個大字，先不揭曉 | 1 |
| 01 | 開場 | OAD 的另一個意思 | 部門縮寫借來當 Optimized AI Development；不解釋原本的意思 | 3 |
| 02 | 開場 | 五年，五種工作方式 | git 線圖時間軸，五個時代依序出現；可點選跳段 | 5 |
| 03 | 一 · 補完與聊天 | AI 幫你補完 | Copilot 2021-06 預覽、2022-06 GA；灰字建議按 Tab | 2 |
| 04 | 一 · 補完與聊天 | 複製、貼上、再複製 | ChatGPT 2022-11-30；IDE 與聊天框之間來回 | 3 |
| 05 | 一 · 補完與聊天 | 人肉剪貼簿 | 複製貼上迴圈的四個痛點 → 讓 AI 直接看到專案 | 2 |
| 06 | 二 · AI 進到專案 | IDE 側欄問整個專案 | Cursor 2023-03、Copilot Chat GA 2023-12-29、`@workspace` | 3 |
| 07 | 二 · AI 進到專案 | Context：AI 這次看得到的東西 | context window 的組成與上限，後面很多做法都為了它 | 3 |
| 08 | 二 · AI 進到專案 | Agent：從回答變成動手 | 讀 → 改 → 跑 → 看結果的迴圈；Copilot agent mode 2025-02 | 3 |
| 09 | 三 · 終端機 agent | 一年內出現的終端機 agent | Aider 2023、Claude Code、Codex CLI、Gemini CLI、Copilot CLI 的日期 | 2 |
| 10 | 三 · 終端機 agent | 在終端機裡做同一個需求 | 實際 session：讀檔、改檔、核准、`dotnet test` 失敗再修 | 4 |
| 11 | 四 · Vibe coding | Vibe coding | Karpathy 2025-02-02 原文、原本適用的場景 | 3 |
| 12 | 四 · Vibe coding | 從 vibe coding 到 agentic engineering | 光譜兩端；Willison、Karpathy 2026；Stack Overflow 2025 | 3 |
| 13 | 四 · Vibe coding | AI pair programming | 人當 navigator、AI 當 driver；先計畫再動手 | 3 |
| 14 | 五 · Harness | Harness：模型外面那一圈 | 工具、指令、護欄、連接；OpenAI harness engineering 2026-02 | 4 |
| 15 | 五 · Harness | CLAUDE.md／AGENTS.md | 每次 session 自動讀的路標；寫什麼、不寫什麼 | 3 |
| 16 | 五 · Harness | Skills | `SKILL.md`、漸進載入、跨專案重用；2025-10 推出、2025-12 開放標準 | 3 |
| 17 | 五 · Harness | Hooks、權限、sandbox | 指令檔是請它做，hook 是一定執行 | 3 |
| 18 | 五 · Harness | MCP 與 subagents | 向外接工具、向內分工保持 context 乾淨 | 2 |
| 19 | 六 · 平行 | 背景 agent 與雲端 sandbox | 指派 issue → sandbox → PR；2025-05 起 | 3 |
| 20 | 六 · 平行 | 桌面 app：同時跑好幾個 session | 每個 session 一個 worktree；新問題：誰在等我、用量剩多少 | 3 |
| 21 | 七 · 價值 | 加速：研究怎麼說 | 55.8% 快、METR 19% 慢、2026 更新；體感不可靠 | 3 |
| 22 | 七 · 價值 | 品質與學習 | 測試、文件、review；DORA「放大器」；學新技術要問為什麼 | 3 |
| 23 | 八 · 我們的案例 | 主力 .NET，做出 Rust 桌面程式 | Ophanim、QuotAI、TranslatR 的用途與規模 | 3 |
| 24 | 八 · 我們的案例 | 這些專案怎麼跟 AI 合作 | repo 裡的 CLAUDE.md、鐵則、交接文件、skills、hooks、測試 | 2 |
| 25 | 九 · OAD | 優化過的 AI 開發：七個做法 | 開工前、進行中、收尾 | 3 |
| 26 | 九 · OAD | 一個需求走一遍 | 人／AI／自動三條泳道 | 6 |
| 27 | 九 · OAD | 下一步 | 本週可以做的四件事；呼應 OAD | 2 |

### v2 差異／改寫範圍（2026-11-16）

這一版由既有 v1 HTML 改寫，保留 1600×900 播放器、進場動畫、Git Graph／Worktree／講稿／鍵盤控制，**目前尚未發佈到 Artifact**。

| 範圍 | v2 設計與內容決策 |
|---|---|
| 品牌與色票 | 依 [DESIGN.md](DESIGN.md) 的 `#ca4300` 橘、`#f6f9fc` 淺底、`#3c515b` 文字、`#900c3f` 酒紅與 `#49738b` 藍灰；語意色由 `doc/_theme/oad-cis.css` 提供 |
| 字型 | **Chiron GoRound TC**（Google Fonts）用於標題、內文、圖表與一般控制介面；**只有程式碼／終端機文字**保留等寬字型以免縮排走位；移除原 Bricolage Grotesque、Noto Sans TC、Red Hat Mono 匯入 |
| 終端機例外 | 終端機／錯誤輸出場景使用舊 `oad-stone` 的深色配色與 syntax palette；`terminal-demo` 局部 tokens 隔離品牌新色 |
| 場景改寫 | 既有 28 段全面套用品牌視覺；新增「Vibe Coding 六個轉折」（2025–2026）與「投資／資安／人力三軌事件」共 2 段 |
| 動畫與互動 | 延續 `.fx`、`data-in`、`data-hook`；新增卡片 hover、時序淡入；支援 `prefers-reduced-motion` |
| 發佈 | 待執行 `node tools/check-deck.mjs pub/oad-ai-dev/index.html`，檢視 30 段畫面、字型載入及排版，才更新 README／入口頁、同一 Artifact 線上版本 |

> **章節索引補充**：下方原大綱 00–27 為 v1；v2 在原第 12 段後插入「Vibe Coding 六個轉折」，原第 20 段後插入「AI 產業衝擊」。因此原大綱列號在 v2 往後各增加一或兩段，詳見 HTML 內 `data-title`。

## 6. 關鍵決策

需求方授權代為決策（2026-10-23）：以下決策由製作者依需求方訊息與規範判斷，需求方醒來後可再調整。

| 決策 | 選擇 | 理由 |
|---|---|---|
| OAD 的原意 | 只說「我們部門的縮寫」，不寫原本代表什麼 | 需求方沒有提供，不猜 |
| 不放公司名稱與內部資訊 | 不放公司名稱、內部主機、帳號、網址；專案只用產品名 | 簡報可能外流；需求方要求 |
| 時代劃分 | 五個時代：補完（2021）→ 聊天複製貼上（2022）→ AI 進到專案（2023～24）→ 終端機 agent（2025）→ harness 與平行（2025 下半～2026） | 依「開發者實際怎麼操作」劃分，比依模型版本劃分好懂，也讓每個痛點自然接到下一個時代 |
| 模型名稱與版本 | 畫面不放模型名稱與跑分 | 變動太快，且不是「開發模式」的主軸 |
| 日期寫法 | 只寫查得到的日期；只查到月份的寫月份；查不到的不寫 | 依規範，見 research.md 第 3 節 |
| 研究數據 | 同時呈現 55.8% 快、19% 慢與 2026 更新，結論是「看情境」 | 不誇大；研究本身互相矛盾，且 METR 顯示體感不可靠 |
| Vibe coding 的定位 | 放在光譜一端，承認它在週末專案、原型的價值，不貶低 | Karpathy 原文本來就說適合 throwaway weekend projects |
| 範例程式 | 沿用 `ReportTool`（.NET Console），終端機示範用 `dotnet test` | 受眾熟悉 .NET；與 `cicd-intro` 同一個代稱，同仁看過會有連結 |
| 終端機示範用哪個 CLI | 以 `claude` 指令示範，講稿說明其他 CLI 操作類似 | 部門主要使用 Claude Code（commit 紀錄可見）；介面用自己畫的示意，不模仿產品樣式 |
| 視覺識別 | 帶綠調的石色淺底、深墨綠字、深青綠單一強調色；標題 Bricolage Grotesque、內文 Noto Sans TC、等寬 Red Hat Mono（主題名 `oad-stone`） | 初版用淺冷灰＋群青、Archivo＋IBM Plex Mono，合併時發現和 `motion-design` 配色、`threejs-intro` 字型撞在一起，改成各主題可以一眼分辨；改法是用 `tools/apply-theme.mjs` 整塊替換 THEME 區塊，內容層沒有改，也驗證了換 CIS 的流程 |
| 時間軸的形式 | git 線圖：主線上的 commit 點代表時代，最後分岔成平行分支 | 是這個題材自己的語彙（commit、branch、worktree），也預告「平行 session 各自一個 worktree」 |
| 介面示意 | 聊天框、IDE、終端機、桌面 app 都用 HTML／CSS 自己畫，配色放在 TOPIC tokens，由主題 token 衍生 | 不冒充真實產品；之後換公司 CIS 時，介面也會一起換色 |
| 引擎 | 從 `doc/_template/player.html` 複製，引擎（CSS 與第一個 `<script>`）不改 | 規範要求。淺色主題下引擎的 `.win-bar`、行號用 `--dim`／`--faint`，在深色程式碼視窗上太暗，改在內容層用 `.win .win-bar`、`.win .ln::before` 覆寫；範本是否要改由需求方決定 |
| class 命名 | 圖表長條用 `.hbar`，不用 `.bar` | 引擎的控制列是 `<nav class="bar">`，同名會把控制列畫進舞台 |

## 7. 待辦與後續

- [ ] 需求方確認 OAD 雙關的說法與案例數字（統計日期 2026-10-23）是否可公開
- [ ] 需求方確認後發佈到 claude.ai Artifact，更新 README 主題索引
- [ ] 如果公司提供 CIS，用 `tools/apply-theme.mjs` 換主題，再檢查介面示意的對比

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v2 draft | 2026-11-16 | 套用 OAD DESIGN.md 與 Chiron GoRound TC、保留終端機色票、重製非終端機視覺並新增兩段 Vibe Coding／產業事件；暫未發佈 | 使用研究素材與品牌色改寫 |
| v1 | 2026-10-23 | 初版：28 段、84 步，五個時代＋harness＋價值＋案例＋OAD 做法；`check-deck` 通過。合併時改用 `oad-stone` 主題、`<title>` 改為「Optimized AI Development」，程式碼視窗的淺色主題修正移到引擎（`--code-dim` 等 token） | 新主題；和其他主題區隔 |

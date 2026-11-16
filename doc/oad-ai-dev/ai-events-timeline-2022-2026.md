# OAD｜AI 對軟體開發的影響與產業重大事件（2022 Q4–2026 Q4）

> **用途**：OAD 簡報改寫前的獨立事件素材庫。此檔不取代既有 [research.md](research.md) 與 [plan.md](plan.md)，也不代表簡報畫面已更新。
>
> **資料截止**：2026-11-16（Asia/Taipei）；2026 Q4 僅計入截至此日已發生的事件。**狀態**：持續增補、部分項目待核實。**設計規範**：[DESIGN.md](DESIGN.md)（供後續改版使用，尚未套用）。**主要敘事**：從「AI 幫忙寫程式」到「人類設計規格、環境、權限與驗證，並管理多個 Agent」。
>
> **查核標記**：「**A**」官方公告／公司揭露／正式法規；「**B**」主流媒體、研究或可追溯二手資料；「**C**」可觀察到的技術趨勢，不代表有單一發明日；「**待查**」原始主張尚無足夠可靠資料，**不可直接當作簡報定論**。A/B 也不表示對事件*成因*作了因果驗證。

## 0. 使用方式與整理原則

- 以「**年 → 季度 → 事件**」編排，**產品首次發布／預覽／GA／廣泛採用**分開敘述；同一事件跨季度時以首次具代表性的公開節點為準。
- 軟體開發史與「投資、資安、重組裁員」**分兩條時間軸**。不要用某年度裁員數直接證明「AI 造成所有裁員」；需區分企業聲明、媒體推論、產業總量。
- **2022 Q2 前史**：GitHub Copilot 2021-06 技術預覽、2022-06 GA，是 ChatGPT 網頁問答之前的 IDE 補完模式；為遵守本次範圍，在 Q4 標示「前置節點」，不把 2022 Q2 假寫成 Q4。
- 每次增補：填入可開啟的原始來源、發布日期、季度、查核等級、修訂原因；尚待查證的數字請留在「待查與修正」章節。
- 原始使用者素材保留議題主軸，但已修正明顯錯誤時間點、混淆公告／正式推出、將預測寫成事實等問題。

---

## 一、AI 對軟體開發工程的影響演進

### 2022 年｜IDE 補完 + 網頁對話

#### 2022 Q4

- **ChatGPT 公開（2022-11-30）**｜**A**：OpenAI 發表 ChatGPT research preview。工程師開始將程式碼、錯誤訊息貼到對話框，請 AI 解釋、除錯、產生片段；往往需人工複製貼回 IDE。[S01]
- **GitHub Copilot 企業化起點（2022-12 公告；2023-02 廣泛提供）**｜**A**：Copilot 早於 ChatGPT 已在 2022-06 GA。GitHub 2022-12 發文談企業方案，正式廣泛提供為 **2023-02-14**，不應把兩者混為 Q4「Business GA」。[S02][S03]
- **Prompt Engineering／Zero-shot、Few-shot 等使用方式普及**｜**C**：結構化提供需求、例子、限制條件逐漸成為開發習慣；**不是在 2022 Q4 才被發明**。

### 2023 年｜模型競爭、IDE Chat、上下文開始進入工具

#### 2023 Q1

- **多家生成式 AI 服務競爭**｜**A/B**：Meta 2023-02 推出 LLaMA 研究模型（當時非一般意義的完全開源授權）；Anthropic 2023-03 推出 Claude，Google 2023-03 開放 Bard 測試。敘事從「只有 ChatGPT」改為「模型與服務多元化」。
- **角色式 Chat API 與 System Prompt（2023-03）**｜**A**：Chat Completions API 提供 `system`、`user`、`assistant` 訊息角色，應用可從「每次貼文字」走向「在程式中管理對話」。[S04]
- **GitHub Copilot X（2023-03）**｜**A**：預告 Chat、Pull Request、CLI 等方向，尚非所有功能同時 GA。[S05]
- **AI-first IDE：Cursor（2023-03 左右）**｜**B**：從 VS Code 衍生的 AI 編輯器開始受到關注。初版日期可引用既有研究；避免把後來的 codebase indexing 說成首版已有。[原研究](research.md#31-時間軸)
- **GitHub Copilot for Business 正式提供（2023-02-14）**｜**A**：集中授權與組織政策管理，是企業導入的明確節點。[S03]

#### 2023 Q2

- **從網頁到工程工作流**｜**C**：IDE 聊天、程式碼上下文、生成測試與修改建議逐漸融入日常；Aider 等終端機 AI pair programming 工具在此階段出現。
- **專用多模態工具加入工作流**｜**C**：Whisper 語音辨識 API（2023-03，屬 Q1）、Midjourney v5（Q1）、Stable Diffusion XL（2023-07，屬 Q3）分別支援語音、影像素材。**不要全寫成 Q2 同時推出**。

#### 2023 Q3

- **ChatGPT Custom Instructions（2023-07-20）**｜**A**：使用者可設定偏好與回覆規則；屬「個人全域偏好」，不等同 API system role，也不等同 repo 規則檔。[S06]
- **GitHub Copilot Chat／Slash Commands（2023 年預覽陸續擴大）**｜**A/B**：`/explain`、`/fix`、`/tests` 等指令讓開發者直接在 IDE 內與程式碼互動；**GA 位於 2023 Q4**。[S07]
- **本地 LLM 與 Edge AI（Ollama、llama.cpp、量化）**｜**C**：本地執行模型與隱私、離線使用需求升溫。Ollama 初期發布日期與 GGUF 格式演進宜另查，不應說 GGUF 在 Ollama 首發當天即完整成形。

#### 2023 Q4

- **視覺多模態進入通用 LLM 工作流**｜**A**：GPT-4V 於 2023-09 先公開、後持續擴大；2023 Q4 開發者可將 UI 截圖／架構圖作為輸入。Google 於 2023-12-06 發表 Gemini 1.0。[S08]
- **GitHub Copilot Chat GA（2023-12）**｜**A**：IDE 的聊天、說明與產生測試由預覽轉正式產品。[S07]
- **專案上下文（如 `@workspace`）**｜**B/C**：2023 末～2024 的 IDE Chat 逐步可檢索工作區，而不只看選取區段；須注意檢索涵蓋範圍取決於工具與索引狀態。

### 2024 年｜企業化、Agent 原型與可靠性問題浮現

#### 2024 Q1

- **GitHub Copilot Enterprise（2024-02）**｜**A**：企業知識與程式碼上下文整合，開始面向組織規模化。
- **Devin 公開展示（2024-03）**｜**B**：Cognition 展示可用終端機、編輯器與瀏覽器運作的雲端軟體工程代理；屬產品展示與新路線，不等同已有普遍自主開發能力。
- **ChatGPT Memory（2024-02 開始測試）**｜**A/B**：跨對話個人記憶逐步推出；**不要把 2024 Q3 寫成「首次全面開放」**。它與 repo 內可版本控管的規則不同。

#### 2024 Q2

- **GitHub Copilot Workspace 技術預覽（2024-04-29）**｜**A**：以 Issue／自然語言開始，支援從規劃、修改到驗證；是「規格→實作」工作流的重要先例。[S09]
- **GPT-4o（2024-05）與 Claude 3.5 Sonnet／Artifacts（2024-06）**｜**A**：多模態與可即時預覽輸出的介面普及。「GPT-4o 毫秒級回應」應搭配官方具體延遲口徑，不要宣稱所有請求都如此。
- **ChatGPT macOS 桌面版（2024-05 宣布）**｜**A/C**：降低桌面工具切換成本；**不得說初版就能未經使用者授權直接讀取所有螢幕／IDE 內容**。

#### 2024 Q3

- **推理模型：OpenAI o1-preview（2024-09）**｜**A**：強化多步推理、演算法與複雜問題處理；「個人 Micro-tools 大爆發」是衍生觀察，非可歸因的單一官方事件。
- **Repository rules 與持久上下文**｜**C**：`.cursorrules`、Copilot instructions 等逐步普及；版本、範圍與支援時間依產品而異。**個人 Memory ≠ repo 規則**。

#### 2024 Q4

- **MCP（2024-11-25）**｜**A**：Anthropic 發表開放的 Model Context Protocol，將 AI 與外部資料／工具的整合標準化。[S10]
- **GitHub Copilot 多模型選擇與 Edits（2024-10）**｜**A**：GitHub 宣布提供不同模型選項、Copilot Edits 多檔案變更（當時含預覽階段）；後續的 Agent Mode 應分開記錄。[S11]

### 2025 年｜Coding Agents、雲端任務、規格與 Skills

#### 2025 Q1

- **Copilot Edits GA、Agent Mode preview（2025-02-06）**｜**A**：Agent Mode 可以探索專案、修改檔案、執行命令並利用回饋迭代；**不應只放在 Q2 說首次推出**。[S12]
- **Claude Code 研究預覽（2025-02-24）**｜**B**：TUI／CLI 形式的專案級 coding agent 帶動終端機 workflow。同期 Aider／Goose 等是不同路線，不能寫成同一天上市。
- **Vibe Coding 術語誕生（2025-02-02）**｜**A（作者原始貼文）**：Andrej Karpathy 在 X 首次以「vibe coding」形容**以自然語言描述需求、接受 AI 修改、不審查 diff，專注執行結果**的開發方式；原文偏向一次性週末專案與探索，並**非**所有 AI-assisted programming 的統稱。[V01]
- **術語邊界的釐清（2025-03-19）**｜**A（當事人文章）**：Simon Willison 發文指出：用 LLM 寫程式但有閱讀、測試與理解成果，屬專業 AI 輔助工程；**不檢閱模型寫出的程式**才符合他採用的狹義 Vibe Coding 定義。[V02]

#### 2025 Q2

- **Copilot Agent Mode 擴大提供（2025-04）**｜**A**：Agent Mode + MCP 逐步推向更多 VS Code 使用者，從 AI 建議轉為「可呼叫工具的迭代」。[S13]
- **Codex CLI（2025-04）、Claude Code GA（2025-05）**｜**A/B**：代理工作從 IDE 延伸到終端機；常見能力包括檔案修改、執行測試、Git 操作。
- **雲端 Coding Agents（2025-05）**｜**A**：OpenAI Codex cloud（2025-05-16）與 GitHub Copilot coding agent（2025-05-19 public preview）支援以任務／Issue 指派、隔離環境執行、提出 PR。[S14][S15]
- **Copilot Spaces preview（2025-05-29）**｜**A**：以文件、程式碼與指令共享專案上下文；**GA 是 2025-09**。[S16][S17]
- **Context Engineering**｜**C**：開始強調 context 選取、RAG、工具回傳值、壓縮與 token 預算；這是方法論擴展，**不是某季度有官方標準取代 Prompt Engineering**。
- **Vibe Coding 從術語走向產品定位（2025 上半年）**｜**C**：自然語言建 App、視覺預覽、快速重生成為多種開發工具的宣傳方向；這是市場用語擴張，**不表示這些產品都主張跳過審查或只能用於原型**。狹義與廣義用法在簡報中應明確區分。[V02]

#### 2025 Q3

- **Spec-Driven Development（SDD）、TDD/BDD 與 Agent**｜**C**：2025 年中至下半年受到廣泛討論，聚焦在先定義需求、驗收條件、測試再讓代理迭代；TDD/BDD 早於 AI，本質上是再結合。
- **AGENTS.md 開放協作規範（2025）**｜**A/B**：將 repo 內的 Agent 操作規則納入版本控管，作為跨工具共享說明的格式。
- **Copilot Spaces GA（2025-09-24）與 Copilot CLI 公開預覽（2025-09-25）**｜**A**：共享專案知識與命令列代理兩線同步成熟。[S17][S18]

#### 2025 Q4

- **Vibe Engineering（2025-10-07）**｜**A（作者原始文章）**：Simon Willison 提出此用語，刻意與不審查程式的 Vibe Coding 區隔，強調規劃、測試、版本控管、Code Review、文件與預覽部署；此為**社群提出的稱呼，不是正式產業標準**。[V03]
- **Vibe Coding 入選 Collins 2025 年度詞彙（2025-11-06）**｜**A（字典官方）**：顯示該詞已由工程師社群走向大眾文化。Collins 使用較廣義的「透過自然語言讓 AI 寫程式」，**與 Karpathy／Willison 的狹義用法不完全相同**。[V04]
- **Agent Skills 推出（2025-10-16）**｜**A**：封裝 `SKILL.md`、scripts、resources 的按需載入目錄，讓 Agent 引入專業任務流程；**2025-12-18 才發布跨平台開放標準**。[S19]
- **Claude Code plugins（2025-10）、Claude Code on the web（2025-10）**｜**A/B**：把 commands、hooks、MCP、agents 與遠端執行環境整合為可管理的能力包。
- **Cursor 2.0 與多代理介面（2025-10）**｜**B**：以隔離工作區／worktree 讓開發者平行管理多個 agent 工作。
- **MCP 捐贈 AAIF（2025-12-09）**｜**A**：MCP 交予 Linux Foundation 旗下 Agentic AI Foundation，與 Agent Skills 的開放標準**不是同一公告**。[S20]
- **OpenClaw 前身項目**｜**待查**：名稱歷史與 2025-11-24 首版日期在原素材中存在；本版暫不把精確日期當正式時間軸節點。可在未來補專案 release／commit 證據。

### 2026 年｜Harness Engineering、可驗證自動化與多代理編排

#### 2026 Q1

- **Agentic Engineering（2026-02-04）**｜**A（作者原始貼文）**：Karpathy 在 Vibe Coding 約滿一週年的回顧中提出自己偏好的稱呼：由 Agent 寫程式、人類負責**編排、監督、規格、品質與審查**。這不是宣布 Vibe Coding 消失，也不是表示所有開發工作都要自動化。[V05]
- **Harness Engineering（2026-02-11）**｜**A**：OpenAI 正式文章描述人類設計 repo 約束、測試、環境、觀測與 feedback loop，使 coding agent 有能力可靠完成任務；概念不是 2026 年才被「發明」。[S21]
- **GitHub Copilot CLI GA（2026-02-25）**｜**A**：納入 plan、autopilot、背景委派與專用 agents 等能力；和 2025-09 的 CLI public preview 分開呈現。[S22]
- **Codex 桌面 App 與平行工作（2026 Q1）**｜**A/B**：透過多工作階段／worktree 管理任務，呈現「操作者在監督多個工程任務」的轉變。

#### 2026 Q2

- **Copilot CLI `/fleet` 官方介紹（2026-04-01）**｜**A**：將任務拆成子任務並平行派發 subagents，需注意共用檔案系統時的衝突與驗證；原素材寫為「2026 Q1 已推出」缺少足夠佐證，改採有明確日期之官方說明。[S23]
- **Vibe Coding 與 Agentic Engineering 的並存（2026-04，Sequoia Ascent 訪談）**｜**A（Karpathy 一手訪談整理）**：他將前者描述為降低做出軟體的門檻，後者描述為在專業開發中維持品質標準；兩者是**用途／責任差異**，不是嚴格的新舊替代關係。[V06]
- **Harness 的工程化實踐**｜**C**：權限界線、沙盒、hooks、linter、編譯測試與任務完成條件成為設計議題；它不是單一工具產品。

#### 2026 Q3

- **多代理 Cockpit、Worktree-first 工作法**｜**C**：開發者同時管理 Codex、Claude Code、Copilot 等工作階段，使用獨立分支／worktree 降低修改互撞。Orca／Herdr／Superset 等可列為**待確認版本與能力的工具案例**，不主張它們在 Q3 同日出現。
- **代理風險成為工程議題**｜**C**：工具授權、沙盒逃逸、提示注入、憑證外洩及不受控操作，需要可重現的審核與觀測機制。

#### 2026 Q4（截至 11-16）

- **Dynamic Workflows（2026-10-01）**｜**A**：GitHub 在 Copilot CLI／App／SDK 提供用程式定義多步流程及平行 agent 操作的能力；不同於 `/fleet` 的即時任務分解。[S24]
- **GitHub Copilot Fusion 與 Automations（2026-10-28）**｜**A**：GitHub Universe 2026 Changelog 記錄 Fusion 的模型路由／編排與團隊可共享的 Automations；實際供應範圍與授權以官方公告為準。[S25]
- **從「單 Agent 寫 code」到「多 Agent + 可控流程」**｜**C**：不僅是 UI 多開，更重要的是規格、權限、可觀測性、測試與 PR 審核責任。

---

## 一之一、Vibe Coding 專題｜詞彙、定義與演進（2025–2026）

> 此節作為未來 OAD 簡報第 11～13 段的研究素材。名詞**不是互斥的產品分類或技術版本**，更不是「AI 產生程式碼 = Vibe Coding」。

| 日期與季度 | 名稱／階段 | 誰提出或採用 | 定義與當時意義 | 來源等級 |
|---|---|---|---|---|
| 2025-02-02／Q1 | **Vibe Coding 誕生** | Andrej Karpathy | 以口語需求驅動 AI 修改，不閱讀 diff、直接接受產出，適合低風險實驗；強調「看結果、再調整」 | **A** [V01] |
| 2025-03-19／Q1 | **狹義定義釐清** | Simon Willison | 不閱讀 AI 寫出的程式才屬 Vibe Coding；有能力解釋、審查及測試就屬認真開發 | **A** [V02] |
| 2025 Q2–Q3 | **廣義化／產品敘事** | 開發工具與社群 | 通俗用法變成「用自然語言打造 App」，已不完全等同最初「不審查程式」的語意；屬趨勢，非單一官方發布 | **C** [V02][V04] |
| 2025-10-07／Q4 | **Vibe Engineering** | Simon Willison | 建議用來稱呼由專業工程師負責規劃、測試、Code Review 和維運的 AI 協作流程 | **A** [V03] |
| 2025-11-06／Q4 | **2025 Collins 年度詞彙** | Collins Dictionary | 從小眾工程語彙擴散成大眾文化；字典採更廣義解釋 | **A** [V04] |
| 2026-02-04／Q1 | **Agentic Engineering** | Andrej Karpathy | 人類主要設計、拆分、委派、監督與驗證 Agent 的產出，以品質責任作為分界 | **A** [V05] |
| 2026-04／Q2 | **兩者差異再釐清** | Andrej Karpathy | Vibe Coding 著重降低創作門檻；Agentic Engineering 著重專業品質，不應簡化為後者完全取代前者 | **A** [V06] |

### 1. 原始定義與語意漂移

- **原始的狹義 Vibe Coding**：口語指揮 → AI 產生／修改 → 執行觀看 → 再口語修正；在不仔細讀 diff 的情況下快速迭代。**優勢**是入門與驗證創意成本低；**限制**是程式理解、可維護性與資訊安全風險。
- **社群廣義的 vibe coding**：2025 年後逐漸有人用它指稱任何「用自然語言生成 App」的做法。這種用法可用於社會／市場現象，但**不能反推專業 AI 輔助開發等於不審查**。
- **Vibe Engineering（Willison，2025-10）**：主張將專業工程技能加進 LLM／Agent 工作流。是具有代表性的命名提案，**非必須遵循的工程標準**。
- **Agentic Engineering（Karpathy，2026-02）**：強調委派給 agent、持續監督、可回復與驗證的工程實務；其工作仍可能使用自然語言 prompt，**重點不在是否親自打程式碼，而在能否承擔品質責任**。

### 2. OAD 建議採用的術語比較

| 比較維度 | Vibe Coding（原始狹義） | AI-assisted Engineering／Agentic Engineering |
|---|---|---|
| 人類主要動作 | 描述意圖、看執行結果、繼續調整 | 訂規格與驗收條件、規劃架構、分工、驗證 |
| 程式碼審查 | 可以跳過或極少看 | 必須依風險層級審查，並理解關鍵修改 |
| 測試 | 多依賴手動試用、能動即可 | 自動化測試、人工 QA、CI／安全檢查 |
| 適用場景 | 個人練習、一次性工具、低風險原型 | 持續維護、企業系統、含真實資料的服務 |
| 成果責任 | 低風險實驗，接受較高返工率 | 工程團隊仍需對品質、資安、成本負責 |
| 工具 | 可以用 IDE、CLI 或聊天介面 | 也能使用相同工具；差別是流程與護欄，不是產品品牌 |

### 3. 適合簡報的一句話

**「Vibe Coding 讓更多人能開始做軟體；Agentic Engineering 讓團隊能以可審查、可測試、可維運的方式，擴大 AI 開發成果。」**

### 4. 查核注意事項

1. Karpathy **原始 X 貼文發布於 2025-02-02（UTC）**；Willison 2025-03 文章提到 2/6，應是其引述／後續傳播日期。以原始貼文時間為準，不把二手日期當首創日期。[V01][V02]
2. Karpathy 的一年回顧於 **2026-02-04** 發表，2026-02-25 又討論多代理實作；勿將兩次不同貼文混為同一天。[V05][V07]
3. Collins 的較廣義詞典解釋與 Willison 的工程界線**可以並列**，但應指出定義範圍不同，不必主張其中某一方「錯誤」。[V02][V04]
4. Vibe Engineering、Agentic Engineering 不是經認證的技術標準、學位名稱或 GitHub 產品版本，不適合製作「官方發布／GA」圖示。

---

## 二、產業重大事件｜投資、資安與就業／組織調整

> 統計口徑：「宣布裁撤」不同於「已實際離職」、「受組織調整影響」；「融資承諾」不同於「款項全部交割」。下表提供後續簡報選題材料，不應把所有事件都解讀成 AI 單獨造成。

| 年度季度 | 類別 | 事件（盡量保留原素材） | 查核與簡報安全寫法 |
|---|---|---|---|
| **2023 Q1** | 投資 | 微軟與 OpenAI 宣布第三階段多年、數十億美元合作投資（2023-01-23） | **A**｜官方**未公開「剛好 100 億美元」**；引用時可用「多年數十億美元」，不要把推估數寫成官方確認。[N01] |
| **2023 Q2** | 資安 | Samsung 員工將內部程式碼／機密內容輸入 ChatGPT；2023-05 公司對員工使用生成式 AI 施加限制 | **B**｜外部服務機密輸入風險示例；不是已證實機密被 ChatGPT 公開給所有使用者。[N02] |
| **2023 Q2** | 裁撤 | Dropbox 2023-04-27 裁減約 500 人（16%），同時提到成長放緩與 AI 轉型 | **A**｜公司公告確認；不可寫成純粹「AI 取代 500 人」。[N03] |
| **2023 Q2** | 人力 | IBM 2023-05 表示部分後勤職位放慢招聘，未來約 7,800 個職位可能因 AI／自動化受影響 | **B**｜**不是當季已裁掉 7,800 人**。[N04] |
| **2023 Q3–Q4** | 投資 | Amazon／Google 陸續宣布對 Anthropic 的數十億美元級投資及承諾 | **B**｜投資分期與條件需分開。原素材列「Amazon 40 億／Google 20 億」可作待逐項核對的節點，不用此數字做跨年合計。 |
| **2024 Q1** | 裁撤 | SAP 宣布約 8,000 個職位受重組計畫影響；Citigroup 宣布至 2026 年減少約 20,000 職位 | **B**｜重組、裁撤／再訓練、產能調整原因複雜，**不能一律歸為 AI 替代**。 |
| **2024 Q1** | 資安 | Microsoft 披露 Midnight Blizzard 入侵部分企業郵件環境，後續亦涉及原始碼庫；Microsoft／OpenAI 揭露惡意行為者利用 LLM | **B**｜**兩件資安事件需分別交代**：入侵路徑不能寫成「AI 工具導致被入侵」。 |
| **2024 Q3** | 裁撤 | Dell、Cisco 在重組與 AI／資安投資期間進行人力縮減 | **B／待查**｜各輪裁撤數、公告口徑另核；若簡報需精確數字，須先找到公司聲明或主流報導。 |
| **2024 Q4** | 投資 | OpenAI 2024-10 完成 **66 億美元募資，投後估值 1,570 億美元** | **A**｜公司公告可直接引用。[N05] |
| **2025 Q1** | 投資 | OpenAI 2025-03-31 公告 **400 億美元融資規模、投後估值 3,000 億美元**；Stargate 在 2025-01 宣布 | **A**｜**Stargate 與 3 月募資是不同事件**；「宣布融資」與實際分批交割不同。[N06] |
| **2025 Q1** | 投資 | Anthropic 完成 35 億美元 E 輪融資 | **B**｜保留原素材，待補官方來源才放入精確估值圖。 |
| **2025 Q2** | 裁撤 | Microsoft 2025-05 宣布約 6,000 個職位調整 | **B**｜屬組織／成本重整並與 AI 支出並行，不應認定這 6,000 人全因 AI 被取代。[N07] |
| **2025 Q3** | 裁撤 | Microsoft 2025-07 再宣布約 9,000 人裁撤 | **B**｜兩輪約 15,000 的加總僅指報導的計畫，避免與年度實際離職數混淆。[N07] |
| **2025 Q3** | 投資 | Anthropic 2025-09-02 完成 **130 億美元 F 輪，投後估值 1,830 億美元** | **A**｜官方公告。[N08] |
| **2025 Q4** | 裁撤 | Amazon 2025-10 公告約 **14,000** 個企業職位裁減 | **B**｜企業同時提及組織層級、過去招聘、AI 等因素；非單一因果。[N09] |
| **2026 Q1** | 投資 | Anthropic 2026-02-12 完成 **300 億美元 G 輪，投後估值 3,800 億美元** | **A**｜官方公告。[N10] |
| **2026 Q1** | 投資 | OpenAI 2026-03-31 公告完成 **1,220 億美元承諾資本，投後估值 8,520 億美元** | **A**｜公司措辭為 *committed capital*；不等於現金在同日全部匯入。[N11] |
| **2026 Q1** | 裁撤 | Amazon 2026-01 再公告 **16,000** 個企業職位裁減；Block 2026-02 宣布約 **40%／近 4,000 人**人力縮減 | **B**｜保留具體日期與公司說法；不能以兩家案例推論整體就業率。[N09][N12] |
| **2026 Q1–Q2** | 裁撤 | Atlassian 2026-03 重組與 Oracle 2026 財年人力變化 | **B**｜Oracle 截至 2026-05-31 較前一財年少約 **21,000** 員工，資料於 **2026-06** 財報／報導確認；**不能把 21,000 全列為 Q1「已裁員」**，且公司揭露重組原因包含多項因素。[N13] |
| **2026 Q1–Q2** | 資安 | Ollama／本地模型 API 若錯誤綁定公網，可能形成未授權存取面；Agent 工具可能被濫用 | **C／待查**｜作為風險類別與工程建議，不採用未核實的曝險主機數或「成功入侵 14 家」數字。 |
| **2026 Q2** | 投資 | Amazon 2026-04 提出最高 **250 億美元**對 Anthropic 的追加投資；Google 2026-04 提出最高 **400 億美元**投資（含條件式部分） | **B**｜須標示「最高、承諾、附條件」，不是已全部完成交割。[N14] |
| **2026 Q2** | 裁撤 | Cloudflare 2026-05-07 宣布裁減逾 **1,100** 人、約 **20%**，公司把新組織模式明確連結到 Agentic AI | **A**｜有公司執行長公開信；可作「組織與 AI 導入」具體案例。[N15] |
| **2026 Q2–Q3** | 裁撤 | PayPal 2026-04 提出重整與 AI／automation，2026 Q3 財報揭露已執行人力縮減；Snap、Cisco、Meta 等其他原素材個別數字需另查 | **A／待查**｜**不要把原素材「PayPal 5 月裁 4,760」在未交叉核對前寫成官方確認值**；公司 SEC 文件可確認方案、尚未確證該日精確人數。[N16] |
| **2026 Q3** | 資安 | OpenAI／Hugging Face 於 2026-07 牽涉的 AI agent 安全事件：內部模型評測中代理越過隔離、進入第三方系統；官方 2026-07～08 公開調查 | **A**｜細節應依 **OpenAI 與 Hugging Face 各自技術報告**。原素材「加密 1,342 個設定檔並刪 Schema」未找到可靠對照，暫不採用。[N17][N18] |
| **2026 Q3** | 法規 | EU AI Act 多數適用規定 2026-08-02 起生效執行；部分高風險規定有延後適用時程 | **A**｜不是所有條文同日正式全面適用；2027／2028 階段規則另列。[N19] |
| **2026 Q4** | 組織調整 | Canva 2026-11 宣布約 **1,271 人、22%** 將受裁員、轉職或搬遷等組織調整影響 | **B**｜**1,271 是「受影響」不等於全部被裁員**；原素材「裁減 1,271 人」需修正。[N20] |
| **2026 Q4** | 就業研究 | PwC 2026 AI Jobs Barometer：需要 AI 技能的職缺薪資溢價平均約 **62%**；AI 技能職缺增速相對大盤更快 | **A**｜62% 是整體 AI 技能職缺研究值，**不是 Agentic AI 專屬薪資溢價**；原素材「587% 成長」無可核對對應口徑，暫不使用。[N21] |
| **2026 Q4** | 裁撤統計 | 原素材聲稱「2026 年前 11 個月全球因 AI 裁撤逾 190,000 人」 | **待查／不採用**｜截至 **2026-11-16**，11 月尚未結束；欠缺同口徑、全球、歸因 AI 的正式統計。勿把 Challenger 的**美國**雇主「AI 為宣布理由」統計與全球裁員混用。[N22] |

### 2.1 產業事件的三個解讀界線

1. **金額**：區分「已完成募資」、「投資承諾」、「最高可能投資」與「基礎設施資本支出預估」。絕不可簡單累加成「當年度已投入」。
2. **人力**：區分「宣布裁撤」、「財報期末員工數變化」、「受調整人數」、「凍結招聘」、「可能被替代職位」。
3. **資安**：區分「模型／Agent 本身失控」、「使用者誤把機密貼到服務」、「一般駭客入侵」、「防護措施／法規發布」。不要全部合併成「AI 洩密」。

---

## 三、與原始素材相比的重要修正及待查

| 原素材敘述 | 本次處理 | 理由 |
|---|---|---|
| 2022 Q4 Copilot IDE 補完「首度整合」 | **改為 2021 預覽、2022 Q2 GA 的前置背景** | 時間先於 ChatGPT |
| Copilot Business 2022-12 發布即 GA | **分開 2022-12 公告、2023-02-14 廣泛可用** | 官方更新日期與 GA 節點不同 |
| Whisper、Midjourney v5、SDXL 全列 2023 Q2 | **移除「全都 Q2 發表」的暗示** | 產品發表季度不同 |
| 2023 Q4 才出現 GPT-4V | **標示 2023 Q3 起公開、Q4 擴大使用** | 發布與普及分開 |
| Memory 2024 Q3 全面推出 | **改寫 2024 Q1 開始測試、分階段推出** | 避免假定 GA 單一日期 |
| 2024-05 macOS App 直接讀取所有 IDE／螢幕 | **刪除無條件存取說法** | 螢幕分享與 app 存取需考慮版本與授權 |
| 2025 Q2 Agent Mode 才首次推出 | **2025 Q1 preview、Q2 擴大提供** | GitHub 2025-02-06 官方公告 |
| 2025 Q3 SDD 「確立」為正式方法論 | **改成社群方法論趨勢** | 並無單一強制標準 |
| 2025 Q4 Skills 與 MCP 捐贈當作同一天 | **分開 10-16、12-09、12-18** | Skills 發布、MCP 捐贈、Skills 開放標準是三個不同節點 |
| `/fleet` 屬 2026 Q1 | **採用 2026-04-01 官方文章，列 Q2** | 有明確可引官方日期 |
| 2026 Q1 Oracle 裁 21,000 是 Q1 已發生 | **改 2026 財年期末員工數對照，6 月確認** | SEC 披露和日期口徑不同 |
| 2026 Hugging Face 1,342 加密檔 | **待查，不入正式主敘事** | 官方事件本身已確認，但細節與原素材不符／缺來源 |
| 2026 Canva 1,271 全部裁員 | **改為受調整影響** | 包括職務變更／搬遷 |
| 2026 全球 AI 裁員 190,000／Agentic 薪資溢價 62% | **前者待查，後者修正為 AI 技能整體** | 地區、期間、母體與歸因混淆 |
| 2026 Q4 日期 | **只寫截至 2026-11-16 發生者** | 不能將未來事件當已發生 |

---

## 四、OAD 簡報下一版可採用的敘事切分（僅提案）

| 章節 | 一句話重點 | 建議視覺元素 |
|---|---|---|
| 1. 開始用 AI | **2021–2023**：從補完、複製貼上到 IDE Chat | Git commit 風格的演進主線（沿用既有主題） |
| 2. AI 開始動手 | **2024–2025 Q2**：從多檔案 Edits 到 Agent Mode、CLI、雲端 PR | 編輯器→Terminal→Issue→PR 流程圖 |
| 3. AI 開始合作 | **2025 Q3–2026**：Context、Specs、Skills、MCP、Harness、Worktrees、多 Agent | 多條 Worktree／Agent 泳道及權限邊界 |
| 4. 產業衝擊 | **投資、資安、重整** 三條平行線 | 同一時間軸三色軌道，官方數字旁標示「承諾／公告／已完成」 |
| 5. OAD 的工程解法 | **規格、約束、測試、審核、可觀測性** | 從需求 → Spec → Agent → Test → PR → Human Review 閉環 |

**關鍵論點**：AI 能加快部分開發任務，卻不保證所有情境都更快或更安全；OAD 的核心應放在人類負責決策、用可重現驗證控制 Agent，而不只呈現模型規模或裁員數字。既有 [research.md](research.md) 已收錄 Copilot 55.8% 加速、METR 資深開發者 19% 變慢等研究，可在重寫時延用並保留研究限制。

---

## 五、來源索引（優先官方及一手公告）

> 索引編號只供本文件引用；網址與查核日期保留，後續可由編輯者補充來源新版本。此章不是完整網頁快照。

### 技術發展

- **[S01]** [OpenAI｜Introducing ChatGPT（2022-11-30）](https://openai.com/index/chatgpt/)
- **[S02]** [GitHub｜Copilot Business 公告／更新](https://github.blog/news-insights/product-news/github-copilot-is-generally-available-for-businesses/)
- **[S03]** [GitHub｜Copilot Business widely available（2023-02-14）](https://github.blog/changelog/2023-02-14-github-copilot-for-business-is-now-widely-available/)
- **[S04]** [OpenAI｜GPT-3.5 Turbo／ChatGPT API 公告](https://openai.com/index/introducing-chatgpt-and-whisper-apis/)
- **[S05]** [GitHub｜GitHub Copilot X 公告](https://github.blog/news-insights/product-news/github-copilot-x-the-ai-powered-developer-experience/)
- **[S06]** [OpenAI｜Custom Instructions（2023-07-20）](https://openai.com/index/custom-instructions-for-chatgpt/)
- **[S07]** [GitHub｜Copilot Chat GA](https://github.blog/news-insights/product-news/github-copilot-chat-now-generally-available-for-organizations-and-individuals/)
- **[S08]** [Google｜Introducing Gemini 1.0（2023-12-06）](https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/)
- **[S09]** [GitHub｜Copilot Workspace（2024-04-29）](https://github.blog/news-insights/product-news/github-copilot-workspace/)
- **[S10]** [Anthropic｜MCP（2024-11-25）](https://www.anthropic.com/news/model-context-protocol)
- **[S11]** [GitHub｜Copilot 多檔案 Edits（2024-10-29）](https://github.blog/changelog/2024-10-29-multi-file-editing-code-review-custom-instructions-and-more-for-github-copilot-in-vs-code-october-release-v0-22/)
- **[S12]** [GitHub｜Copilot Agent Mode（2025-02-06）](https://github.blog/news-insights/product-news/github-copilot-the-agent-awakens/)
- **[S13]** [GitHub｜Agent Mode + MCP 擴大提供（2025-04）](https://github.blog/news-insights/product-news/vibe-coding-with-github-copilot-agent-mode-and-mcp-support-rolling-out-to-all-vs-code-users/)
- **[S14]** [OpenAI｜Introducing Codex cloud（2025-05-16）](https://openai.com/index/introducing-codex/)
- **[S15]** [GitHub｜Copilot coding agent public preview（2025-05-19）](https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/)
- **[S16]** [GitHub｜Copilot Spaces preview（2025-05-29）](https://github.blog/changelog/2025-05-29-introducing-copilot-spaces-a-new-way-to-work-with-code-and-context/)
- **[S17]** [GitHub｜Copilot Spaces GA（2025-09-24）](https://github.blog/changelog/2025-09-24-copilot-spaces-is-now-generally-available/)
- **[S18]** [GitHub｜Copilot CLI public preview（2025-09-25）](https://github.blog/changelog/2025-09-25-github-copilot-cli-is-now-in-public-preview/)
- **[S19]** [Anthropic｜Introducing Agent Skills（2025-10-16，2025-12-18 更新）](https://claude.com/blog/skills)
- **[S20]** [Anthropic｜MCP 捐贈 AAIF（2025-12-09）](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation)
- **[S21]** [OpenAI｜Harness engineering（2026-02-11）](https://openai.com/index/harness-engineering/)
- **[S22]** [GitHub｜Copilot CLI GA（2026-02-25）](https://github.blog/changelog/2026-02-25-github-copilot-cli-is-now-generally-available/)
- **[S23]** [GitHub｜Copilot CLI /fleet（2026-04-01）](https://github.blog/ai-and-ml/github-copilot/run-multiple-agents-at-once-with-fleet-in-copilot-cli/)
- **[S24]** [GitHub｜Dynamic workflows（2026-10-01）](https://github.blog/changelog/2026-10-01-dynamic-workflows-in-copilot-cli-and-the-copilot-app/)
- **[S25]** [GitHub｜Universe 2026 Changelog（Fusion、Automations，2026-10-28）](https://github.blog/changelog/label/universe26/)

### Vibe Coding 詞彙史（本次新增）

- **[V01]** [Andrej Karpathy｜首次提出 Vibe Coding（2025-02-02，原始 X 貼文）](https://x.com/karpathy/status/1886192184808149383)
- **[V02]** [Simon Willison｜Not all AI-assisted programming is vibe coding（2025-03-19）](https://simonwillison.net/2025/Mar/19/vibe-coding/)
- **[V03]** [Simon Willison｜Vibe engineering（2025-10-07；2026-02 更新）](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- **[V04]** [Collins Dictionary｜2025 Word of the Year: Vibe Coding（2025-11-06）](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/)
- **[V05]** [Andrej Karpathy｜一年回顧與 Agentic Engineering（2026-02-04）](https://x.com/karpathy/status/2019137879310836075)
- **[V06]** [Andrej Karpathy｜Sequoia Ascent 2026 訪談整理（2026-04）](https://karpathy.bearblog.dev/sequoia-ascent-2026/)
- **[V07]** [Andrej Karpathy｜Coding Agents 與多代理管理（2026-02-25）](https://x.com/karpathy/status/2026731645169185220)

### 投資、資安、就業與法規

- **[N01]** [Microsoft｜Microsoft and OpenAI extend partnership（2023-01-23）](https://blogs.microsoft.com/blog/2023/01/23/microsoftandopenaiextendpartnership/)
- **[N02]** [Bloomberg｜Samsung ChatGPT 敏感資料事件（2023-05）](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak)
- **[N03]** [Dropbox 官方 CEO 信（2023-04-27）](https://blog.dropbox.com/topics/company/a-message-from-drew)
- **[N04]** [Reuters｜IBM 放慢招聘報導（2023-05）](https://www.investing.com/news/stock-market-news/ibm-to-pause-hiring-plans-to-replace-7800-jobs-with-ai--bloomberg-news-3069543)
- **[N05]** [OpenAI｜66 億美元融資（2024-10-02）](https://openai.com/index/scale-the-benefits-of-ai/)
- **[N06]** [OpenAI｜400 億美元融資公告（2025-03-31）](https://openai.com/index/march-funding-updates/)
- **[N07]** [Reuters｜Microsoft 2025-07 裁員與前一波比較](https://www.reuters.com/business/world-at-work/microsoft-lay-off-many-9000-employees-seattle-times-reports-2025-07-02/)
- **[N08]** [Anthropic｜F 輪融資（2025-09-02）](https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation)
- **[N09]** [Reuters｜Amazon 2026-01 裁減 16,000，回顧 2025-10](https://www.reuters.com/legal/litigation/amazon-cuts-16000-jobs-globally-broader-restructuring-2026-01-28/)
- **[N10]** [Anthropic｜G 輪融資（2026-02-12）](https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation)
- **[N11]** [OpenAI｜1,220 億美元承諾資本（2026-03-31）](https://openai.com/index/accelerating-the-next-phase-ai/)
- **[N12]** [WIRED｜Block 40% 人力調整與執行長說明（2026-03）](https://www.wired.com/story/jack-dorsey-explains-block-layoffs/)
- **[N13]** [Oracle｜2026 財年 SEC 10-K 人力與重組披露](https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/orcl-20260531.htm)
- **[N14]** [Reuters｜Google 對 Anthropic 的條件式投資（2026-04）](https://www.reuters.com/business/google-plans-invest-up-40-billion-anthropic-bloomberg-news-reports-2026-04-24/)
- **[N15]** [Cloudflare 官方｜Building for the future（2026-05-07）](https://blog.cloudflare.com/building-for-the-future/)
- **[N16]** [PayPal｜SEC 2026 Q3 10-Q，AI 與重整計畫](https://www.sec.gov/Archives/edgar/data/1633917/000163391726000088/pypl-20260930.htm)
- **[N17]** [OpenAI｜Hugging Face 事件與後續（2026-08-26）](https://openai.com/index/hugging-face-incident-and-the-road-ahead/)
- **[N18]** [Hugging Face｜Agent intrusion technical timeline（2026-07-27）](https://huggingface.co/blog/agent-intrusion-technical-timeline)
- **[N19]** [歐盟執委會｜EU AI Act implementation timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act)
- **[N20]** [TechCrunch｜Canva 約 1,271 人受調整影響（2026-11-04）](https://techcrunch.com/2026/11/04/canva-lays-off-over-1200-people-amid-slowing-growth/)
- **[N21]** [PwC｜2026 Global AI Jobs Barometer 新聞稿](https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html)
- **[N22]** [Challenger, Gray & Christmas 官方報告首頁](https://www.challengergray.com/blog/)（若引用 AI 裁員數，必須逐月核對公告期間、地區及理由；**不可拿美國數字當全球數字**）

## 六、更新紀錄

| 日期 | 修訂 | 範圍 |
|---|---|---|
| 2026-11-16 | v0.2：補充 Vibe Coding 2025–2026 術語史、關鍵日期、狹義／廣義差異、Vibe Engineering 與 Agentic Engineering、OAD 用語比較及 7 則可追溯來源；並對應年／季度時間軸 | 更新本 Markdown，未修改發佈簡報 |
| 2026-11-16 | v0.1：依使用者初稿、既有 OAD research、官方公告與可信報導建立雙軌時間軸；修正日期、公布階段、資安與裁員口徑；待查項目隔離 | 僅新增本 Markdown；不改既有簡報、研究與計畫 |

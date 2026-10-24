# OAD：優化過的 AI 開發 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `oad-ai-dev` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-10-24 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾，訂出這次要回答的問題和不講的內容。

- 要回答：
  - 2021～2026-10，開發者使用 AI 的方式經過哪些階段？每個階段實際怎麼操作、解決了什麼、留下什麼痛點？
  - Vibe coding、AI pair programming、agentic engineering 各指什麼？差在哪裡？
  - Harness 是什麼？CLAUDE.md／AGENTS.md、skills、hooks、MCP、subagents、權限與 sandbox 各解決哪個痛點？
  - 雲端背景 agent、桌面 app 平行多 session 是怎麼來的？
  - AI 帶來的價值（加速、品質、學習）有哪些可靠研究？研究的限制是什麼？
  - 部門自己的專案（主力 .NET）怎麼用 AI 做出 Rust／Tauri 桌面程式？用了哪些做法？
- 不在範圍：
  - 各家模型的跑分比較、價格方案、訂閱額度細節（變動太快，且與「開發模式」主軸無關）。
  - 各工具的安裝與設定步驟（另做教學主題）。
  - 公司名稱、部門縮寫原本代表什麼（需求方沒有提供，不猜）、內部主機名、帳號、token、內部網址。

## 2. 參考資料

官方文件優先。這次沒有下載原始檔，網路來源記網址；需求方專案只讀，記本機路徑。

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| Introducing GitHub Copilot: your AI pair programmer | 官方文件 | https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/ | 前史：補完、「AI pair programmer」說法 |
| GitHub Copilot（Wikipedia） | 社群文章 | https://en.wikipedia.org/wiki/GitHub_Copilot | Copilot GA 日期與價格 |
| OpenAI ChatGPT 發表推文 | 官方 API／release | https://x.com/OpenAI/status/1598014522098208769 | ChatGPT 2022-11-30 |
| TechCrunch：ChatGPT launched three years ago today | 社群文章 | https://techcrunch.com/2025/11/30/chatgpt-launched-three-years-ago-today/ | ChatGPT 日期旁證 |
| GitHub Copilot Chat now generally available | 官方文件 | https://github.blog/news-insights/product-news/github-copilot-chat-now-generally-available-for-organizations-and-individuals/ | IDE 內聊天 |
| Cursor (code editor)（Wikipedia） | 社群文章 | https://en.wikipedia.org/wiki/Cursor_(code_editor) | Cursor 首次公開、codebase indexing |
| Introducing GitHub Copilot agent mode (preview) | 官方文件 | https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode | IDE agent mode |
| Aider（wiki 與 GitHub） | 社群專案 | https://ai.miraheze.org/wiki/Aider 、https://github.com/Aider-AI/aider | 終端機 AI pair programming 的早期代表 |
| Claude Code 時間軸 | 社群文章 | https://hidekazu-konishi.com/entry/claude_code_version_history_and_timeline.html | Claude Code preview／GA |
| OpenAI Developers：Codex CLI 發表 | 官方 API／release | https://x.com/OpenAIDevs/status/1912556937193160803 | Codex CLI 2025-04-16 |
| Google：Gemini CLI: your open-source AI agent | 官方文件 | https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-cli-open-source-ai-agent/ | Gemini CLI 2025-06-25 |
| google-gemini/gemini-cli README | 官方 API／release | https://github.com/google-gemini/gemini-cli | 2026-06 由 Antigravity CLI 接手 |
| GitHub Copilot CLI is now in public preview | 官方文件 | https://github.blog/changelog/2025-09-25-github-copilot-cli-is-now-in-public-preview/ | Copilot CLI |
| Andrej Karpathy 推文（vibe coding 原文、一週年回顧） | 官方 API／release | https://x.com/karpathy/status/1886192184808149383 、https://x.com/karpathy/status/2019137879310836075 | vibe coding 出處 |
| Vibe coding（Wikipedia） | 社群文章 | https://en.wikipedia.org/wiki/Vibe_coding | 原文旁證、Collins 年度詞 |
| Simon Willison：Not all AI-assisted programming is vibe coding／Vibe engineering | 社群文章 | https://simonwillison.net/2025/Mar/19/vibe-coding/ 、https://simonwillison.net/2025/Oct/7/vibe-engineering/ | 對照說法 |
| Simon Willison：Vibe coding and agentic engineering are getting closer than I'd like | 社群文章 | https://simonwillison.net/2026/May/6/vibe-coding-and-agentic-engineering/ | 2026 的用語 |
| Introducing the Model Context Protocol | 官方文件 | https://www.anthropic.com/news/model-context-protocol | MCP 2024-11-25 |
| Donating MCP and establishing the Agentic AI Foundation | 官方文件 | https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation | MCP 捐給 AAIF |
| Agent Skills 文件 | 官方文件 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview | SKILL.md、progressive disclosure |
| Anthropic publishes Agent Skills as an open standard | 社群文章 | https://the-decoder.com/anthropic-publishes-agent-skills-as-an-open-standard-for-ai-platforms/ | 開放標準 2025-12-18、agentskills.io |
| AGENTS.md（Factory 公告、agents.md） | 官方文件 | https://factory.ai/news/agents-md 、https://agents.md | AGENTS.md 開放格式 |
| Harness engineering: leveraging Codex in an agent-first world | 官方文件 | https://openai.com/index/harness-engineering/ | harness engineering 出處 |
| Codex as a platform: build on the open agent harness | 官方文件 | https://developers.openai.com/blog/codex-as-a-platform | harness 的定義 |
| Claude Code hooks（1.0.38 發表貼文） | 社群文章 | https://x.com/iannuttall/status/1939972325270855855 | hooks 推出時間 |
| Claude Code 文件：Extend Claude Code、changelog | 官方文件 | https://code.claude.com/docs/en/features-overview 、https://code.claude.com/docs/en/changelog | skills、hooks、subagents、plugins |
| Introducing Codex（雲端） | 官方文件 | https://openai.com/index/introducing-codex/ | 雲端 sandbox agent |
| GitHub Copilot coding agent in public preview | 官方文件 | https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/ | 指派 issue 給 agent |
| Claude Code on the web | 官方文件 | https://anthropic.com/news/claude-code-on-the-web | 雲端平行任務 |
| Codex 桌面 app（VentureBeat） | 社群文章 | https://venturebeat.com/orchestration/openai-launches-a-codex-desktop-app-for-macos-to-run-multiple-ai-coding | 桌面平行多 agent |
| Codex for (almost) everything | 官方文件 | https://openai.com/index/codex-for-almost-everything/ | Codex app 支援 macOS 與 Windows |
| Anthropic Rebuilds Claude Code Desktop App Around Parallel Sessions | 社群文章 | https://www.macrumors.com/2026/04/15/anthropic-rebuilds-claude-code-desktop-app/ | Claude Code 桌面版平行 session |
| Claude Code 文件：Desktop application | 官方文件 | https://code.claude.com/docs/en/desktop | Code 分頁、每個 session 用 worktree |
| Cursor 2.0 adds coding model, UI for parallel agents | 社群文章 | https://www.infoworld.com/article/4081431/cursor-2-0-adds-coding-model-ui-for-parallel-agents.html | 平行 agent、worktree |
| The Impact of AI on Developer Productivity: Evidence from GitHub Copilot | 研究 | https://arxiv.org/abs/2302.06590 | 加速 55.8% |
| METR：Measuring the Impact of Early-2025 AI on Experienced OS Developer Productivity | 研究 | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ | 慢 19% |
| METR：We are Changing our Developer Productivity Experiment Design | 研究 | https://metr.org/blog/2026-02-24-uplift-update/ | 2026 更新 |
| Stack Overflow 2025 Developer Survey：AI | 研究 | https://survey.stackoverflow.co/2025/ai 、https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/ | 使用率與信任度 |
| DORA 2025 State of AI-assisted Software Development | 研究 | https://dora.dev/dora-report-2025/ 、https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report | AI 是放大器 |
| Copilot code review now generally available | 官方文件 | https://github.blog/changelog/2025-04-04-copilot-code-review-now-generally-available/ | AI code review |
| How AI Impacts Skill Formation（Shen & Tamkin） | 研究 | https://arxiv.org/abs/2601.20245 、https://www.infoq.com/news/2026/02/ai-coding-skill-formation/ | 學習陌生技術 |
| Ophanim：README.md、CLAUDE.md、AGENTS.md、doc/、git log | 需求方提供 | `C:\dev\Ophanim` | 案例 |
| QuotAI：PRODUCT.md、CLAUDE.md、doc/claude-setup.md、.codex/hooks.json、git log | 需求方提供 | `C:\dev\QuotAI` | 案例 |
| TranslatR：README.md、CLAUDE.md、git log | 需求方提供 | `C:\dev\TranslatR` | 案例 |
| CountR、StockR、MoLo、SparkR、CaSu、ViberIsNotCoder：README／CLAUDE.md／doc | 需求方提供 | `C:\dev\<專案>` | 案例補充 |

## 3. 事實查核

畫面和講稿會出現的指令行為、版本號、工具限制，逐項確認。查不到或沒查的寫「待查核」，不要寫成確定的事。

### 3.1 時間軸

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| GitHub Copilot 技術預覽 | 2021-06-29 發表，GitHub 與 OpenAI 合作，使用 OpenAI Codex 模型；官方標題就是「your AI pair programmer」 | GitHub Blog 2021-06-29 | 2026-10-23 |
| GitHub Copilot GA | 2022-06-21 對所有開發者 GA，個人 US$10／月（另有來源寫 2022-06-29，只指 VS Code；簡報寫「2022-06」） | Wikipedia GitHub Copilot | 2026-10-23 |
| ChatGPT 發表 | 2022-11-30，GPT-3.5，免費 research preview | OpenAI 推文、TechCrunch 2025-11-30 | 2026-10-23 |
| Cursor 首次公開 | 2023-03 發表 v0.1，VS Code 的 fork；codebase indexing 在背景建索引，確切上線日期查不到（簡報不寫日期） | Wikipedia Cursor | 2026-10-23 |
| Aider | 2023 年開始（2023-05-09 建 repo，最早有紀錄的版本 0.6.0 為 2023-06-15），自稱「AI pair programming in your terminal」，整合 git | Aider wiki、GitHub | 2026-10-23 |
| GitHub Copilot Chat GA | 2023-12-29，VS Code 與 Visual Studio | GitHub Blog 2023-12-29、TechCrunch 2023-12-29 | 2026-10-23 |
| `@workspace` 推出時間 | 2023-10 的 VS Code 1.84 以預覽功能推出，當時只有 `@workspace`、`@vscode` 兩個 agent；簡報寫「2023～2024 年 IDE 聊天開始能引用整個 workspace」，與此相符 | [Visual Studio Magazine：VS Code 1.84](https://visualstudiomagazine.com/Articles/2023/11/02/vs-code-1-84.aspx) | 2026-10-24 |
| MCP | 2024-11-25 Anthropic 發表開放標準，含規格、SDK、Claude Desktop 本機 server 支援 | Anthropic News 2024-11-25 | 2026-10-23 |
| MCP 捐給 Agentic AI Foundation | 2025-12-09，Linux Foundation 底下的 directed fund，Anthropic、Block、OpenAI 共同成立 | Anthropic News 2025-12-09、MCP Blog | 2026-10-23 |
| Karpathy vibe coding 推文 | 2025-02-02。原文開頭：「There's a new kind of coding I call "vibe coding", where you fully give in to the vibes, embrace exponentials, and forget that the code even exists.」他事後稱這是「shower of thoughts throwaway tweet」 | Karpathy X、Wikipedia Vibe coding | 2026-10-23 |
| Karpathy 推文的其他描述 | 同一則推文描述做法：「I "Accept All" always, I don't read the diffs anymore.」「When I get error messages I just copy paste them in with no comment」，並說「It's not too bad for throwaway weekend projects」；簡報只引用這三句的意思 | Karpathy X、Wikipedia Vibe coding | 2026-10-23 |
| Vibe coding 成為年度詞 | Collins English Dictionary 2025 年度詞 | Wikipedia Vibe coding | 2026-10-23 |
| Claude Code 研究預覽 | 2025-02-24，與 Claude 3.7 Sonnet 同時發表（limited research preview） | 社群時間軸（多來源一致） | 2026-10-23 |
| Claude Code GA | 2025-05-22，與 Claude 4 同時 | 社群時間軸（多來源一致） | 2026-10-23 |
| Copilot agent mode | 2025-02-24 VS Code 發表 preview | VS Code Blog 2025-02-24 | 2026-10-23 |
| Codex CLI | 2025-04-16，開源、在本機執行的 coding agent，與 o3／o4-mini 同週發表 | OpenAI Developers X、Sam Altman X | 2026-10-23 |
| Codex（雲端） | 2025-05-16 research preview，每個任務在自己的雲端 sandbox 執行，預載 repo，執行時預設不能上網 | OpenAI Introducing Codex | 2026-10-23 |
| Copilot coding agent | 2025-05-19 public preview：把 issue 指派給 Copilot，在 GitHub Actions 環境背景執行，完成後開 PR | GitHub Changelog 2025-05-19 | 2026-10-23 |
| Gemini CLI | 2025-06-25 發表，Apache 2.0 開源，支援 MCP；README 註明 2026-06-18 起免費層改由 Antigravity CLI 接手 | Google Blog、gemini-cli README | 2026-10-23 |
| Claude Code hooks | 官方 release notes 2025-06-30 記載支援 hooks（版本號 1.0.38 來自第三方 changelog）；在生命週期的特定時點執行 shell 指令 | [Claude Code release notes](https://docs.anthropic.com/en/release-notes/claude-code) | 2026-10-24 |
| Claude Code subagents | 2025-07（僅社群時間軸，月份級；簡報寫「2025 年中」） | 社群時間軸 | 2026-10-23 |
| Claude Code plugins | 2025-10-09 公開 beta，可打包 slash commands、subagents、MCP servers、hooks，用 `/plugin` 安裝 | [Customize Claude Code with plugins](https://claude.com/blog/claude-code-plugins) | 2026-10-24 |
| AGENTS.md | 2025-08 由 OpenAI 等推出的開放格式（確切日 2025-08-20 只有二手來源）；2025-12-09 交給 Linux Foundation 底下的 Agentic AI Foundation | [InfoQ 2025-08](https://infoq.com/news/2025/08/agents-md/)、[OpenAI：Agentic AI Foundation](https://openai.com/index/agentic-ai-foundation/) | 2026-10-24 |
| Copilot CLI | 2025-09-25 public preview，支援 MCP，每個動作執行前可預覽 | GitHub Changelog 2025-09-25 | 2026-10-23 |
| Simon Willison 對照說法 | 2025-03-19「Not all AI-assisted programming is vibe coding」：有審查、有測試、能解釋的就是軟體開發；2025-10-07 提出「vibe engineering」 | simonwillison.net | 2026-10-23 |
| Agent Skills | 2025-10-16 推出（Claude apps、Claude Code、API）；skill 是含 `SKILL.md` 的資料夾，YAML frontmatter（name、description）＋說明；平時只載入 metadata，需要時才讀全文（progressive disclosure） | Anthropic 文件、Claude Blog、arXiv 引用 | 2026-10-23 |
| Agent Skills 開放標準 | 2025-12-18 發表為開放標準，規格與 SDK 在 agentskills.io；採用數各來源不同（26+～約 40），簡報不寫數字 | the-decoder、VentureBeat | 2026-10-23 |
| Claude Code on the web | 2025-10-20 beta research preview：從瀏覽器指派多個任務，在 Anthropic 管理的雲端各自的 sandbox 平行執行 | Anthropic News、VentureBeat | 2026-10-23 |
| Cursor 2.0 | 2025-10-29，可同時跑最多 8 個 agent，以 git worktree 或遠端 sandbox 隔離 | InfoWorld、Cursor Wikipedia（月份） | 2026-10-23 |
| Karpathy「agentic engineering」 | 2026 年初提出，作為 vibe coding 的後繼說法：「99% 的時間不直接寫 code，而是指揮 agent 並負責監督」；確切首次使用日期各來源不一（2026-02 或 2026-04），簡報寫「2026 年」 | IBM、The New Stack、Karpathy X | 2026-10-23 |
| Codex 桌面 app | 2026-02-02 macOS 版發表：多個 agent 各自一個 thread，內建 worktree 隔離；Windows 版 2026-03-04 推出（Microsoft Store） | VentureBeat、OpenAI；[SD Times：Codex for Windows](https://sdtimes.com/sdt_dev/openai-releases-codex-for-windows/) | 2026-10-24 |
| Harness engineering | OpenAI 2026-02-11〈Harness engineering: leveraging Codex in an agent-first world〉（Ryan Lopopolo）：用架構限制、repo 內的指令、瀏覽器驗證與遙測讓 agent 可靠工作 | 論文引用、知識庫摘要 | 2026-10-23 |
| Harness 的定義 | OpenAI〈Codex as a platform〉：harness 是讓模型蒐集 context、使用工具、在設定的邊界內運作、請求核准、延續工作的那一層 | developers.openai.com | 2026-10-23 |
| Claude Code 桌面版平行 session | 2026-04-15 重新設計：側欄管理多個 session、整合終端機、diff 檢視；Claude 桌面 app 的「Code」分頁，每個 session 可用自己的 git worktree | MacRumors、Claude Code 文件 | 2026-10-23 |
| Copilot CLI 與 GitHub Copilot app 的 computer use | 2026-10-01 public preview | GitHub Changelog 2026-10-01 | 2026-10-23 |
| Copilot code review | 2025-04-04 GA；2026-06-18 支援 repo 的 AGENTS.md；2026-07-29 支援 skills 與 MCP | GitHub Changelog | 2026-10-23 |

### 3.2 研究數據

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| Copilot 對照實驗 | 2022-05～06，Upwork 招募約 95 位開發者，寫一個 JavaScript HTTP server；有 Copilot 的組平均快 55.8%（95% CI 21～89%）。單一、獨立的小任務 | arXiv 2302.06590 | 2026-10-23 |
| METR 2025 | 16 位資深開源開發者、246 個自己 repo 的真實 issue，隨機允許／不允許 AI（多數用 Cursor + Claude 3.5／3.7 Sonnet），2025-02～06。允許 AI 時多花 19% 時間；開發者事前預期快 24%、事後自評快 20% | METR 2025-07-10 | 2026-10-23 |
| METR 2026 更新 | 2025-08 起的新實驗：原開發者估計快 18%（CI −38%～+9%，負值＝變快），新招募者快 4%（CI −15%～+9%）；METR 認為 2026 年初「很可能」比 2025 年初快，但資料只是很弱的證據，且有選擇偏誤（不少人不願意不用 AI 工作） | METR 2026-02-24 | 2026-10-23 |
| Stack Overflow 2025 | 84% 使用或打算使用 AI 工具（2024 為 76%）；46% 不信任 AI 輸出的正確性（2024 為 31%）；資深開發者最謹慎 | Stack Overflow 2025 Survey 與新聞稿 | 2026-10-23 |
| DORA 2025 | 近 5,000 位技術人員；約 90% 在工作中使用 AI；核心結論：AI 是放大器，強的團隊更強，弱的團隊問題被放大；約 30% 對 AI 產生的程式碼很少或沒有信任 | DORA 2025、Google Cloud Blog | 2026-10-23 |
| AI 與學習陌生技術 | Anthropic 隨機實驗（2026-01，arXiv 2601.20245）：52 位多為資淺的工程師學 Python 的 Trio 函式庫。用 AI 組測驗 50%，手寫組 67%，差距最大在除錯；速度差約 2 分鐘不顯著。用 AI 問概念的人分數 65% 以上，只把寫 code 丟給 AI 的人低於 40% | InfoQ、devclass、arXiv | 2026-10-23 |

### 3.3 需求方的專案（本機唯讀，2026-10-23 統計）

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 部門主力技術 | `C:\dev` 中部門專案的 `.csproj` 43 個，TargetFramework 為 net6.0～net10.0：主力是 .NET | 本機掃描 | 2026-10-23 |
| Ophanim | Windows 桌面頂端的「靈動島」小元件，監看 AI CLI（先做 Claude Code，再擴充 Codex、Copilot、Antigravity、OpenCode、Grok 等）的 session 狀態與 token 用量。Tauri v2 + Vanilla TypeScript；偵測只讀檔與檢查行程是否存活，不讀終端機畫面。2026-06-25 起 474 個 commit；Rust 約 3.5 萬行、`#[test]` 497 個；`CLAUDE.md` 自稱「路標，不是規格書」，`AGENTS.md` 只指向 `CLAUDE.md` | README、CLAUDE.md、AGENTS.md、git log | 2026-10-23 |
| QuotAI | 本機優先的 Windows 用量配額監控：系統匣常駐，讀同一台電腦上的 provider 資料（Claude Code、Codex、GitHub Copilot、Antigravity），回答「現在還能用哪個工具」。SvelteKit 2 + Svelte 5 + Tauri 2；2026-07-04 起 458 個 commit；Rust 約 2.9 萬行、`#[test]` 406 個、前端測試檔 54 個；`CLAUDE.md` 有「產品鐵則」（例如「`resetsAt` 不可猜測。無官方值就是 `null`」）；`.codex/hooks.json` 在 Edit／Write 後自動跑 UI 檢查；`npm run verify` 串起 lint、format、check、test、build | PRODUCT.md、CLAUDE.md、package.json、.codex/hooks.json、git log | 2026-10-23 |
| TranslatR | Windows 系統匣翻譯工具：全域快捷鍵抓選取文字，主視窗／精簡視窗顯示 Google 或 AI 翻譯（含串流）。Svelte 5 + Vite + Rust + Tauri v2，直接呼叫 Win32 API；2026-04-29 起 294 個 commit；`.agents/skills` 有 `tauri-v2`、`tauri-icon-pipeline`、`tauri-nsis-installer` 等 | README、CLAUDE.md、git log | 2026-10-23 |
| 共用 skills | `tauri-icon-pipeline`、`tauri-nsis-installer`、`tauri-dual-repo-release` 同時出現在 QuotAI、TranslatR（Ophanim 的 CLAUDE.md 也指向前兩個）：做過一次的流程變成 skill 跨專案重用 | 各專案 `.agents/skills`、`skills-lock.json` | 2026-10-23 |
| 其他專案 | CountR（Tauri 2 + SvelteKit 翻牌倒數計時器）、StockR（台股 ETF 折溢價監控，web 與 Tauri 桌面共用前端）、MoLo（由 git commit 產生工作日誌）、SparkR（點子追蹤器，規格書先行）、CaSu（影片下載與 AI 字幕；`CLAUDE.md` 規定每個任務結束寫 handoff 文件，讓新 session 或另一個 agent 能接手）、ViberIsNotCoder（React 互動式簡報框架） | 各專案 README／CLAUDE.md | 2026-10-23 |
| commit 裡的 AI 紀錄 | 多個專案的 commit 結尾有 `Co-Authored-By: Claude …` 或 `Co-authored-by: Copilot`（例如 QuotAI 約 86 個註明 Claude）：哪些 commit 有 AI 參與可追查 | git log | 2026-10-23 |

## 4. 發現與筆記

- 「AI pair programmer」是 GitHub 2021 年發表 Copilot 時的官方用語，所以 pair programming 的說法比 vibe coding 早；Aider 也自稱「AI pair programming in your terminal」。
- Vibe coding 原意是「不看程式碼」的週末專案玩法，Karpathy 自己寫「not too bad for throwaway weekend projects」。之後被廣泛誤用成「所有用 AI 寫程式」，Simon Willison 特別區分；2026 年 Karpathy 本人改推「agentic engineering」。簡報把它放成光譜的兩端，不貶低 vibe coding 的適用場景。
- 生產力研究互相矛盾：小型獨立任務快很多（55.8%），資深開發者在自己熟悉的大型 repo 反而慢（METR 2025 −19%），一年後的新實驗傾向變快但證據弱。簡報誠實呈現「看情境」，不引用單一數字當結論；也提醒「自我感覺變快」不可靠（METR 2025 預期 +24%、自評 +20%、實測 −19%）。
- 學習研究的重點是「怎麼用」：問概念的人學得好、只叫它寫的人學得差。這正好支持「用 AI 學陌生技術時要問為什麼」。
- DORA 2025 的「AI 是放大器」可以當 OAD 方法的理由：規範、測試、審查做得好，AI 才會放大好的一面。
- 需求方的 Ophanim、QuotAI 本身就是「平行多 session 時代」的產物：同時跑好幾個 agent，才需要一眼看到誰在工作、誰在等人、用量剩多少。這是很好的案例銜接。
- 需求方專案的 CLAUDE.md 寫法有共同點：只寫「看程式碼看不出來」的事、用表格指向 `doc/` 的詳細規格、列出驗證指令（`pnpm build`、`cargo test`、`npm run verify`）。可以直接當「寫好 CLAUDE.md」的範例。
- 2026 年的產品名稱與版本變化很快（例如 Gemini CLI 的免費層改由 Antigravity CLI 接手、各家桌面 app 陸續加入平行 session），簡報只放查得到的日期，其他用「2026 年」或不寫日期。
- 模型名稱與版本不放在畫面上（變動太快，且不是主軸）。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本次沒有下載原始檔，網路來源記網址、本機專案記路徑）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」（2026-10-24 補查完 `@workspace`、AGENTS.md、plugins、Codex Windows 版與 hooks 官方日期；簡報畫面不受影響）

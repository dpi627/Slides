# Git 入門 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `git-basics` |
| 狀態 | v2 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/git-basics/index.html` |
| 線上版本 | [Artifact](https://claude.ai/artifact/SSMgGNk4haR8WsNkAn7ygK) |
| 最後更新 | 2026-11-07 |

## 1. 目標

讓沒用過 git 的工程師看懂 git 的四個區域：工作目錄（working tree）、暫存區（index，也叫 staging area）、本機儲存庫（local repository）、遠端儲存庫（remote repository），各在哪個資料夾、指令把檔案從哪裡搬到哪裡。看完能在 Windows 上自己完成：第一次設定 → `git init` → `add` → `commit` → 連上遠端 `push`，同事 `clone` 之後，用 `pull`（`fetch` + `merge`）拿回對方的修改。全程只有 `main` 一條分支。

## 2. 受眾

- 對象：公司內的工程師，包含資深同仁，沒用過 git，或只在 Sourcetree 這類工具按過按鈕（公司之前用 Sourcetree）。現場一邊解說一邊展示。
- 可以預設會的：用檔案總管管理檔案、開 PowerShell 打指令、用編輯器改檔案。
- 不能預設會的：版本控制的概念、git 的任何名詞、隱藏資料夾、SSH、分支。
- 表達方式：動畫優先，畫面只放指令、實際輸出、區域名稱與路徑；解說放講稿。每段一個指令或一個概念，先看動作，再看結果落在哪個資料夾。

## 3. 形式

- 類型：互動式網頁簡報（自製 HTML 播放器），現場逐步解說，也可自動播放。
- 規模：24 段、68 步，自動播放約 8 分鐘
- 講稿：每段附講稿（`N` 鍵開啟），補充畫面沒放的說明、細節與來源。
- 其他輸出：無。

## 4. 主軸範例

- **一個專案走到底：**`C:\dev\ReportTool`，一開始有 `Program.cs`、`README.md`、`ReportTool.csproj` 三個檔案（csproj 和 `dotnet new console` 產生的相同）。沿用其他簡報的 `ReportTool`；git 只看檔案，不需要懂 .NET。
- **兩個人：**`A` 和 `B`（需求方要求用代稱，避免和真人同名），email 用 `a@example.com`、`b@example.com`。各自一台 Windows 電腦，畫成兩個不同顏色的頭像。
- **遠端：**GitHub 上的 `https://github.com/acme/ReportTool.git`，畫成抽象的雲端主機，標示 `origin`。
- **commit 劇本：**
  1. A：`cf41077` 第一版（三個檔案）
  2. A：`8cbab6c` 輸出完成訊息（修改 `Program.cs`）
  3. A：`92d47fe` 忽略 bin 與 obj（加入 `.gitignore`）
  4. B：`2b48c87` 顯示合計（clone 之後修改 `Program.cs`）
  - 畫面上的 commit ID 與輸出都來自 [`story.ps1`](story.ps1) 的實際執行結果（見 `research.md` 第 4 節）。
- **由簡入繁：**檔名加 `_v2`、`_final` 的痛點 → 第一次設定 → 一個人在本機存版本（init、status、add、commit、diff、log、restore）→ 專案變大了，多了 `bin`、`obj`（`.gitignore`）→ 電腦會壞、同事要拿程式（遠端）→ 輪流 push、pull。兩個人同時改了（分歧）不出現，留給分支與合併的主題。

## 5. 大綱

第二部分貫穿全場的畫面是「四區地圖」：左邊是專案資料夾（工作目錄），中間的 `.git` 框裡有暫存區（`.git\index`）和本機儲存庫（`.git\objects`、`.git\refs`），右邊是遠端儲存庫（第二部分以灰色預告）。檔案是 Windows 風格的圓角檔案圖示（不擬人化），狀態色和 `git status -s` 的兩欄一致（右欄紅：工作目錄和暫存區不同；左欄綠：暫存區和上一個 commit 不同）。第一個 commit 畫成快照卡片，之後改成一列一個 commit（新的在上面，和 `git log` 同順序）。`main`（分支）和 `origin/main`（remote-tracking branch）畫成指向 commit 的指標（ref），不稱為「標籤」，因為 git 的「標籤」是 `tag`。第三部分改成「本機＋遠端」的地圖，左上角標出是誰的電腦。

| # | 部分 | 段落 | 重點（畫面與動畫） | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題「Git 入門」；資料夾、`.git`、快照卡片的封面插圖，緩慢漂浮；操作提示 | 1 |
| 01 | 一 · 開始之前 | 沒有 git 的時候 | 檔案總管裡多出 `Program_v2.cs`、`_final`、`_final2`、`README_舊.md`、zip；四個問句泡泡；收回成三個檔案＋`.git`，右邊是記下作者、ID、說明、時間的版本列表 | 3 |
| 02 | 一 | 安裝與第一次設定 | Windows Terminal：`git --version`、三行 `git config --global`；作者資訊卡隨指令填好；`.gitconfig` 的內容出現；安裝方式（官網、winget） | 3 |
| 03 | 二 · 本機 | git init | 檔案總管 `C:\dev\ReportTool`；`git init` 之後看不到 `.git`；檢視 → 顯示 → 勾「隱藏的項目」，`.git` 半透明地出現 | 3 |
| 04 | 二 | .git 裡面有什麼 | `.git` 的詳細資料清單，標出 objects、refs、config、HEAD 的用途，`index` 以虛線預告；把 `.git` 丟進資源回收筒：檔案還在、歷史沒了 | 3 |
| 05 | 二 | 四個區域 | 檔案總管視窗縮進工作目錄，`.git` 框分出暫存區與本機儲存庫，遠端以灰色預告；每區下方一句說明 | 3 |
| 06 | 二 | git status | `git status`：三個檔案掛上紅色 `??`；`git status -s` 的短格式 | 3 |
| 07 | 二 | git add | `git add README.md`：檔案下蹲、沿弧線跳進暫存區、落地彈一下，原檔留在工作目錄；`.git\index` 出現；`git add .`：其餘檔案依序跳入；左欄綠色 `A` | 3 |
| 08 | 二 | git commit | 快門一閃，暫存區的檔案縮小飛進快照卡片，ID 解碼出 `cf41077`，`main` 指標落下；暫存區淡化（和快照相同）；`git status` 的 clean | 3 |
| 09 | 二 | 改了再存一版 | 筆在 `Program.cs` 上寫幾下（紅色 `M`）；`git diff` 與工作目錄↔暫存區的比較線；add 變綠色 `M`；commit 新增一列 `8cbab6c`，舊列往下，`main` 彈到新列 | 5 |
| 10 | 二 | git log | 終端機的 `git log`（含 `(HEAD -> main)`）與 `--oneline`；右邊兩張詳細卡片依步驟標亮完整 ID、作者、時間或 7 碼 ID＋訊息 | 3 |
| 11 | 二 | 改壞了：git restore | `Program.cs` 被塗鴉、紅色 `M`；`git restore Program.cs`：暫存區那一份飛回來蓋掉塗鴉 | 3 |
| 12 | 二 | .gitignore | build 之後冒出 `bin`、`obj`（紅色 `??`）；`.gitignore` 出現（記事本視窗顯示內容），bin、obj 變灰；add、commit 新增第三列 | 4 |
| 13 | 三 · 遠端 | 為什麼要遠端 | A 的筆電壞掉、B 拿不到程式；中間出現放著另一份 repo 的遠端（GitHub、Azure DevOps、GitLab、公司伺服器），push、clone 的箭頭 | 3 |
| 14 | 三 | 連上遠端 | 網站上的空 repository 與網址（複製）；`git remote add origin …` 後 `.git\config` 多出 `[remote "origin"]` 三行；`git remote -v` | 2 |
| 15 | 三 | 第一次 push | `git push -u origin main`：Git Credential Manager 登入視窗；三列 commit 依序飛上遠端，遠端出現 `main`，本機出現 `origin/main`，灑彩紙；`git status` 的 up to date | 3 |
| 16 | 三 | git clone | B 的電腦（一開始是灰的）：`git clone …`；三列 commit 從遠端飛下來、指標落定，最新版的檔案展開到暫存區與工作目錄；`cd`、`git log --oneline` | 3 |
| 17 | 三 | B commit、push | B 改 `Program.cs`，add、commit（新列 `2b48c87`，作者 B）；`git push`，遠端的 `main`、B 的 `origin/main` 跟上 | 3 |
| 18 | 三 | git fetch | 回到 A：`git status` 還說 up to date（不會連網）；`git fetch`：`2b48c87` 飛下來，只有 `origin/main` 移動；status 變成 behind by 1 commit | 3 |
| 19 | 三 | git merge | `git merge`：`main` 彈到 `origin/main`（Fast-forward），新版 `Program.cs` 寫進暫存區、工作目錄 | 2 |
| 20 | 三 | git pull | 同一個情境重來，`git pull` 依序點亮右上的 fetch、merge，輸出與動畫都是兩段 | 2 |
| 21 | 三 | 每天的節奏 | 迴圈：pull → 改檔案 → add → commit → push；A、B 輪流的時間軸 | 2 |
| 22 | 收尾 | 指令地圖 | 四區之間的箭頭：add、commit、restore；push、fetch、merge、pull、clone；只看不搬的 status、diff、log；Sourcetree、Visual Studio 的按鈕背後也是這些指令 | 3 |
| 23 | 收尾 | 三句話帶走 | `.git` 就是歷史；add 挑選、commit 存；push 送出、pull 拿回 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 只用 `main` | 第一次設定加 `git config --global init.defaultBranch main`；講稿補單次的 `git init -b main` | Git for Windows 照預設安裝會建立 `master`，GitHub 新 repo 是 `main`；名稱不一致時 `git push -u origin main` 會失敗 |
| 四個區域的畫法 | 工作目錄＝專案資料夾；暫存區和本機儲存庫畫在同一個 `.git` 框裡，分別標 `.git\index`、`.git\objects`＋`.git\refs`；遠端是另一台主機上的 repo | 需求方要求用資料夾說明；每一區都對應到看得到的路徑 |
| commit 後的暫存區 | 不清空；和最新 commit 相同的檔案淡化，只有不同的才亮起來 | 和實際行為一致（`git ls-files --stage`），也解釋了 `nothing to commit` |
| commit 的畫法 | 第一個 commit 是快照卡片（第 08 段，介紹「快照」）；之後一列一個 commit，新的在上面，列裡有作者頭像、7 碼 ID、訊息、檔案縮圖與指標 | 卡片說明 commit 是整份快照；列的排列和 `git log` 相同，四個 commit 也放得進地圖 |
| fetch 與 merge 的差別 | 畫出 `main`（本機分支）、`origin/main`（remote-tracking branch）兩個指標：fetch 只移動 `origin/main`，merge（fast-forward）移動 `main` 並更新暫存區與工作目錄。畫面寫成「本機記錄的遠端 main 位置」；`HEAD` 只出現在 `git log` 的輸出與講稿 | 沒有兩個指標就看不出 pull 的兩個階段 |
| pull 的範圍 | 只示範 fast-forward；有分歧的情況（push 被拒絕）不出現 | 需求方要求暫不討論分支與合併，並決定拿掉預告段（2026-10-30）；輪流 push、pull 的情境不會分歧 |
| 第三部分的地圖 | 左上角標出是誰的電腦（A 或 B），本機三區縮小、檔案只顯示圖示，右邊是遠端儲存庫，標上 `github.com/acme/ReportTool` 與 `origin`；終端機佔滿下排 | 遠端操作的重點是 commit 與指標在兩邊怎麼移動；網址與輸出比較長，終端機需要全寬 |
| 人名 | 用 `A`、`B` | 需求方要求（2026-11-07），避免和真人同名 |
| 可愛的表現方式 | 不擬人化（檔案沒有表情）；用暖色調、圓角、圓潤線條；視窗、圖示、卡片、按鈕以接近 Windows 11 元件為主 | 需求方說明（2026-10-30）：可愛指暖色調與圓潤線條，呈現仍以接近 Windows 元件為主 |
| IDE 與 GUI 工具 | 不畫任何 IDE；指令地圖與講稿提示 Sourcetree、Visual Studio 等工具的按鈕背後也是 git 指令 | 需求方決定（2026-10-30）；公司之前用 Sourcetree，它內建一份 Git，也可以改用系統的 Git |
| 文字量 | 畫面只放指令、實際輸出、區域名稱與路徑，加上少數一句話的說明；解說全放講稿 | 需求方要求以圖示與動畫為主 |
| 終端機 | Windows Terminal 的 PowerShell 分頁，輸出照實測（英文），顏色照 git 與 PSReadLine 的預設配色；`git log` 照終端機的行為顯示 `(HEAD -> main)` | Windows 為主；Git for Windows 的訊息是英文；cmd 寫法相同，講稿說明 |
| 遠端的輸出 | 劇本用本機的 bare repo、以 `file://` 網址連線，畫面上換成 GitHub 網址 | 直接寫路徑會走本機複製，clone、fetch 的輸出和網路傳輸不同；講稿註明連到 GitHub 時可能多幾行 `remote:` 訊息 |
| 視窗與圖示 | 檔案總管、Windows Terminal、記事本、瀏覽器、登入視窗用 HTML／CSS 抽象繪製 Windows 11 風格，不模仿產品細節，不放商標 | 需求方要求 Windows 風格；不冒充真實產品 |
| 遠端服務 | GitHub 當例子，畫成抽象的雲端主機；畫面與講稿補 Azure DevOps、GitLab、公司伺服器只有網址不同 | `cicd-intro` 也用 GitHub |
| 動畫技術 | 不載入函式庫：Web Animations API、二次貝茲曲線取樣的弧線飛行、`linear()` 彈簧曲線、FLIP（列重新排列、指標移動）、SVG 描線（指令地圖）、`@starting-style`；只動 `transform`、`opacity` | Artifact 的 CDN 載入失敗會空白；這些都是瀏覽器原生功能 |
| 場景寫法 | 有動畫的段落在 `STORIES` 寫初始狀態與每一步的操作（op），同一個 hook 先畫出上一步的結果再播放這一步；靜態的說明段落用引擎的 `.fx` | 倒退、跳段、`#sN` 直接開啟、減少動態時都能直接畫出完成狀態，符合播放器「每一步從頭重建」的規則 |
| Motion Design 手法 | Anticipation（起跳前下蹲）、弧線路徑、Squash & Stretch（落地）、Follow-through（狀態標記、指標延遲跟上）、Stagger（`git add .`、列依序飛行）、快門閃光（commit）、Scramble（ID 解碼）、Spring（指標移動）、Particles（第一次 push 成功）、Line Drawing（指令地圖） | 需求方要求參考 `motion-design`；每個手法都對應一個 git 動作，不只是裝飾 |
| 視覺識別 | 新主題 `mochi`：淺色奶油底、可可色文字、覆盆子紅強調色；區域色放 TOPIC tokens：工作目錄蜂蜜黃、暫存區薄荷綠、本機儲存庫薰衣草紫、遠端天空藍；B 的頭像用橘色 | 需求方要求溫暖、可愛、和其他簡報不同（現有：深藍＋琥珀、冷灰＋鈷藍、石灰＋青綠、炭灰＋橘、近黑＋青藍） |
| 字型 | 標題拉丁字 Fredoka（圓體）、中文 Huninn（jf open 粉圓）、終端機 Cascadia Mono；模擬的 Windows 視窗內文字用系統字型 Segoe UI Variable、Microsoft JhengHei UI（TOPIC token，不另外載入） | 圓體符合圓潤線條的方向，Huninn 有繁中字集；Cascadia 是 Windows Terminal 的字型家族；視窗內用系統字型，在 Windows 上看起來和真的元件一致 |
| 範例名稱 | `C:\dev\ReportTool`；`A`、`B`；`acme`、`example.com` | 沿用規範的代稱 |

## 7. 待辦與後續

- [x] 需求方確認大綱方向，先做樣張（2026-10-30）。同時決定：檔案不擬人化；不加 IDE 段落，只提示工具按鈕背後是指令；拿掉「兩個人都改了」預告段（原第 22 段）
- [x] 照第 4 節的劇本實際執行一次，取得畫面用的 commit ID 與輸出，補進 `research.md`（[`story.ps1`](story.ps1)）
- [x] 先做封面與第 07、08 段當樣張（2026-10-30）
- [x] 需求方確認樣張後做其餘 21 段（2026-11-07）；人名改成 A、B，重跑劇本取得新的 commit ID
- [x] 製作後跑 `check-deck`（含 `--reduced`），看總覽圖，並逐格截圖確認 push、clone、merge、commit 列的動畫（2026-11-07）
- [x] 需求方看過完整版後，發佈到 claude.ai Artifact，更新 README 主題索引與入口頁（2026-11-07）

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-10-30 | 樣張：封面、git add、git commit 三段（7 步）；主題 `mochi`；`check-deck`（含 `--reduced`）通過 | 確認配色與動畫風格 |
| v2 | 2026-11-07 | 完成全部 24 段、68 步，自動播放約 8 分鐘。人名改成 A、B，劇本改用 `file://` 遠端重跑，commit ID 全部更新；動畫引擎擴充成通用的劇本格式（edit、restore、push、fetch、fast-forward、clone、顯示控制）；第三部分改用本機＋遠端的地圖；`check-deck`（含 `--reduced`）通過。需求方看過後發佈到 claude.ai Artifact | 需求方確認樣張後要求製作其餘段落，並要求人名改用代稱 |

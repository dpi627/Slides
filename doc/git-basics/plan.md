# Git 入門 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `git-basics` |
| 狀態 | 製作中（樣張） |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/git-basics/index.html` |
| 線上版本 | （發佈後填入） |
| 最後更新 | 2026-10-30 |

## 1. 目標

讓沒用過 git 的工程師看懂 git 的四個區域：工作目錄（working tree）、暫存區（index，也叫 staging area）、本機儲存庫（local repository）、遠端儲存庫（remote repository），各在哪個資料夾、指令把檔案從哪裡搬到哪裡。看完能在 Windows 上自己完成：第一次設定 → `git init` → `add` → `commit` → 連上遠端 `push`，同事 `clone` 之後，用 `pull`（`fetch` + `merge`）拿回對方的修改。全程只有 `main` 一條分支。

## 2. 受眾

- 對象：公司內的工程師，包含資深同仁，沒用過 git，或只在 Sourcetree 這類工具按過按鈕（公司之前用 Sourcetree）。現場一邊解說一邊展示。
- 可以預設會的：用檔案總管管理檔案、開 PowerShell 打指令、用編輯器改檔案。
- 不能預設會的：版本控制的概念、git 的任何名詞、隱藏資料夾、SSH、分支。
- 表達方式：動畫優先，畫面只放指令、實際輸出、區域名稱與路徑；解說放講稿。每段一個指令或一個概念，先看動作，再看結果落在哪個資料夾。

## 3. 形式

- 類型：互動式網頁簡報（自製 HTML 播放器），現場逐步解說，也可自動播放。
- 規模：24 段、62 步，自動播放約 8 分鐘
- 講稿：每段附講稿（`N` 鍵開啟），補充畫面沒放的說明、細節與來源。
- 其他輸出：無。

## 4. 主軸範例

- **一個專案走到底：**`C:\dev\ReportTool`，一開始有 `Program.cs`、`README.md`、`ReportTool.csproj` 三個檔案（csproj 和 `dotnet new console` 產生的相同）。沿用其他簡報的 `ReportTool`；git 只看檔案，不需要懂 .NET。
- **兩個人：**你（`Amy`）和同事（`Ben`），email 用 `example.com`。各自一台 Windows 電腦，畫成兩個不同顏色的頭像。
- **遠端：**GitHub 上的 `https://github.com/acme/ReportTool.git`，畫成抽象的雲端主機，標示 `origin`。
- **commit 劇本：**
  1. Amy：第一版（三個檔案）
  2. Amy：修改 `Program.cs`
  3. Amy：加入 `.gitignore`
  4. Ben：修改 `Program.cs`（clone 之後）
  - 畫面上的 commit ID（雜湊）與輸出，製作時照這個劇本實際執行一次取得（見 `research.md` 第 4 節）。
- **由簡入繁：**檔名加 `_v2`、`_final` 的痛點 → 第一次設定 → 一個人在本機存版本（init、status、add、commit、diff、log、restore）→ 專案變大了，多了 `bin`、`obj`（`.gitignore`）→ 電腦會壞、同事要拿程式（遠端）→ 輪流 push、pull。兩個人同時改了（分歧）不出現，留給分支與合併的主題。

## 5. 大綱

貫穿全場的畫面是「四區地圖」：左邊是專案資料夾（工作目錄），中間的 `.git` 框裡有暫存區（`.git\index`）和本機儲存庫（`.git\objects`、`refs`），右邊是遠端儲存庫。下文簡稱本機 repo、遠端。檔案是 Windows 風格的圓角檔案圖示（不擬人化），狀態色和 `git status` 終端機的顏色一致（紅：還沒 add；綠：已 add）。commit 畫成快照卡片（Windows 風格的圓角卡片，內有檔案縮圖、ID、訊息、作者、時間），串成一條線。`main`（分支）和 `origin/main`（remote-tracking branch）畫成指向快照的指標（ref），不稱為「標籤」，因為 git 的「標籤」是 `tag`。

| # | 部分 | 段落 | 重點（畫面與動畫） | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題「Git 入門」；資料夾、`.git`、快照卡片的封面插圖，緩慢漂浮；操作提示 | 1 |
| 01 | 一 · 開始之前 | 沒有 git 的時候 | 檔案總管裡 `Program.cs` 不斷複製出 `Program - 複製.cs`、`_v2`、`_final`、zip；誰、何時、為什麼改的問號；全部收回一個資料夾＋一條快照時間軸 | 3 |
| 02 | 一 | 安裝與第一次設定 | Windows Terminal：`git --version`；三行 `git config --global`（`user.name`、`user.email`、`init.defaultBranch main`）；作者資訊卡（`user.name`、`user.email`）被填好，之後記在每個 commit 上；`C:\Users\…\.gitconfig` 出現 | 3 |
| 03 | 二 · 本機 | git init | 檔案總管 `C:\dev\ReportTool`；打 `git init`，`.git` 半透明地冒出來；勾「隱藏的項目」才看得到 | 3 |
| 04 | 二 | .git 裡面有什麼 | 打開 `.git`：`HEAD`、`config`、`objects`、`refs` 等；標出 objects（所有版本的內容）、refs（`main` 指到哪一版）；`index` 以虛線預告「第一次 add 後出現」；把 `.git` 丟進資源回收筒 → 檔案還在、歷史沒了 | 3 |
| 05 | 二 | 四個區域 | 檔案總管視窗變形（FLIP）成四區地圖：工作目錄 → `.git` 框分出暫存區與本機 repo → 遠端以灰色預告；每區標上實際路徑 | 3 |
| 06 | 二 | git status | 兩個檔案掛上紅色 `??`；終端機 `git status` 的 Untracked files；暫存區、本機 repo 都是空的 | 2 |
| 07 | 二 | git add | `git add README.md`：檔案下蹲、沿弧線跳進暫存區、落地彈一下，原檔留在工作目錄（是複製）；`.git\index` 出現；`git add .`：其餘檔案依序跳入；狀態標記由紅色 `??` 轉成綠色 `A` | 3 |
| 08 | 二 | git commit | `git commit -m`：閃光，暫存區印出一張快照（檔案縮圖、ID、訊息、作者、時間），飛進本機 repo，`main` 指標指向它；暫存區的檔案淡化（和快照相同）；`nothing to commit, working tree clean` | 3 |
| 09 | 二 | 改了再存一版 | 編輯 `Program.cs`（鉛筆、紅色 `M`）；`git diff` 的 `+` 行從檔案浮出；add 更新暫存區那一份；commit 印出第二張，連線畫向第一張（parent），`main` 指標滑到新快照 | 4 |
| 10 | 二 | git log | 快照串轉成直排，對齊 `git log --oneline` 的每一行（ID＋訊息） | 2 |
| 11 | 二 | 改壞了：git restore | `Program.cs` 被亂改（塗鴉）；`git restore Program.cs`：暫存區那一份飛回來蓋過去，檔案復原；講稿補 `--staged` | 3 |
| 12 | 二 | .gitignore | 專案變大了：build 後冒出 `bin`、`obj` 一大串紅色 `??`；寫入 `bin/`、`obj/` 的 `.gitignore` → 那些檔案淡出；`.gitignore` 本身 add、commit | 3 |
| 13 | 三 · 遠端 | 為什麼要遠端 | 筆電硬碟壞掉 → `.git` 一起消失；同事的電腦拿不到程式 → 一台放著另一份 repo 的遠端主機 | 2 |
| 14 | 三 | 連上遠端：remote add | 遠端建立空的 repo、複製網址；`git remote add origin …`；`.git\config` 打出 `[remote "origin"]` 兩行 | 2 |
| 15 | 三 | 第一次 push | `git push -u origin main`：先跳出登入視窗（Git Credential Manager）；快照依序飛上遠端，遠端出現 `main`；本機多一個 `origin/main` 指標；成功時灑出彩紙；之後只要 `git push` | 3 |
| 16 | 三 | 同事加入：git clone | 第二台電腦：`git clone …`；新資料夾出現，`.git` 連同全部快照下載，檔案展開到工作目錄；`origin` 自動設好 | 3 |
| 17 | 三 | 同事 commit、push | Ben 改 `Program.cs`，add → commit → push，同一套動作加快播放；第四張快照飛到遠端 | 2 |
| 18 | 三 | git fetch | 回到 Amy：`git status` 還說 up to date（不會連網）；`git fetch`：第四張快照降到本機 repo，`origin/main` 移過去，`main` 和檔案都沒動；status 變成 behind by 1 commit | 3 |
| 19 | 三 | git merge（fast-forward） | `git merge`：`main` 指標以彈簧曲線滑到第四張（Fast-forward），暫存區與工作目錄的 `Program.cs` 換成新內容 | 2 |
| 20 | 三 | git pull = fetch + merge | 同一個情境重播，一行 `git pull` 依序跑完 fetch、merge 兩段，輸出也是兩段 | 2 |
| 21 | 三 | 每天的節奏 | 迴圈動畫：pull → 改 → add → commit → push，兩個人輪流 | 2 |
| 22 | 收尾 | 指令地圖 | 四區地圖上畫出每個指令的方向：add、commit、push、fetch、merge、pull、clone、restore；status、diff、log 是「查看」；一行提示：Sourcetree 等工具的按鈕背後也是這些指令（不畫 IDE） | 3 |
| 23 | 收尾 | 三句話帶走 | `.git` 就是歷史；add 挑、commit 存；push 送出、pull 拿回 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 只用 `main` | 第一次設定加 `git config --global init.defaultBranch main`；講稿補單次的 `git init -b main` | Git for Windows 照預設安裝會建立 `master`，GitHub 新 repo 是 `main`；名稱不一致時 `git push -u origin main` 會失敗 |
| 四個區域的畫法 | 工作目錄＝專案資料夾；暫存區和本機 repo 畫在同一個 `.git` 框裡，分別標 `.git\index`、`.git\objects`＋`refs`；遠端是另一台主機上的 repo | 需求方要求用資料夾說明；每一區都對應到看得到的路徑 |
| commit 後的暫存區 | 不清空；和最新 commit 相同的檔案淡化，只有不同的才亮起來 | 和實際行為一致（`git ls-files --stage`），也解釋了 `nothing to commit` |
| commit 的畫法 | 快照卡片：閃光後從暫存區產生一張 Windows 風格的圓角卡片（檔案縮圖、ID、訊息、作者、時間），接在上一張後面，`main` 指標移過去 | commit 本來就是整個專案的快照（snapshot）；卡片串起來就是 `git log` |
| fetch 與 merge 的差別 | 畫出 `main`（本機分支）、`origin/main`（remote-tracking branch）兩個指標：fetch 只移動 `origin/main`，merge（fast-forward）移動 `main` 並更新 index 與工作目錄。畫面不寫 remote-tracking branch，講稿說成「本機記錄的遠端 `main` 位置」；`HEAD` 不畫 | 沒有兩個指標就看不出 pull 的兩個階段 |
| pull 的範圍 | 只示範 fast-forward；有分歧的情況（push 被拒絕）不出現 | 需求方要求暫不討論分支與合併，並決定拿掉預告段（2026-10-30）；輪流 push、pull 的情境不會分歧 |
| 可愛的表現方式 | 不擬人化（檔案沒有表情）；用暖色調、圓角、圓潤線條；視窗、圖示、卡片、按鈕以接近 Windows 11 元件為主 | 需求方說明（2026-10-30）：可愛指暖色調與圓潤線條，呈現仍以接近 Windows 元件為主 |
| IDE 與 GUI 工具 | 不畫任何 IDE；指令地圖與講稿提示 Sourcetree、Visual Studio 等工具的按鈕背後也是 git 指令 | 需求方決定（2026-10-30）；公司之前用 Sourcetree，它內建一份 Git，也可以改用系統的 Git |
| 文字量 | 畫面只放指令、實際輸出、區域名稱與路徑；說明全放講稿 | 需求方要求以圖示與動畫為主 |
| 終端機 | Windows Terminal 的 PowerShell 分頁，輸出照實測（英文） | Windows 為主；Git for Windows 的訊息是英文；cmd 寫法相同，講稿說明 |
| 視窗與圖示 | 檔案總管、Windows Terminal、登入視窗用 HTML／CSS 抽象繪製 Windows 11 風格（圓角、Mica 標題列、黃色資料夾、隱藏項目半透明），不模仿產品細節，不放商標 | 需求方要求 Windows 風格；不冒充真實產品 |
| 遠端服務 | GitHub 當例子，畫成抽象的雲端主機；講稿補 Azure DevOps、GitLab 只有網址不同 | `cicd-intro` 也用 GitHub |
| 動畫技術 | 不載入函式庫：Web Animations API、CSS `offset-path`（沿弧線移動）、`linear()`（彈簧曲線）、SVG 描線、FLIP（視窗變形成地圖）；只動 `transform`、`opacity`，維持 60fps | Artifact 的 CDN 載入失敗會空白；這些都是瀏覽器原生功能 |
| 場景寫法 | 每段用宣告式的狀態描述每一步（檔案在哪區、什麼狀態、有哪些快照、指標在哪、終端機內容），同一個 hook 比對前後兩步播放動畫 | 倒退、跳段、`#sN` 直接開啟、減少動態時都能直接畫出完成狀態，符合播放器「每一步從頭重建」的規則 |
| Motion Design 手法 | Anticipation（起跳前下蹲）、Motion Path（弧線）、Squash & Stretch（落地）、Follow-through（狀態標記、指標延遲跟上）、Stagger（`git add .`）、閃光與 Mask Reveal（commit）、Line Drawing（快照之間的連線）、FLIP（視窗變地圖、快照串變 log）、Particles（第一次 push 成功） | 需求方要求參考 `motion-design`；每個手法都對應一個 git 動作，不只是裝飾 |
| 視覺識別 | 新主題（暫名 `git-mochi`）：淺色奶油底、可可色文字、珊瑚紅強調色；區域色放 TOPIC tokens：工作目錄蜂蜜黃、暫存區薄荷綠、本機 repo 薰衣草紫、遠端天空藍 | 需求方要求溫暖、可愛、和其他簡報不同（現有：深藍＋琥珀、冷灰＋鈷藍、石灰＋青綠、炭灰＋橘、近黑＋青藍）。投影時淺色底容易被洗白，製作時檢查文字對比 |
| 字型 | 標題拉丁字 Fredoka（圓體）、中文 Huninn（jf open 粉圓）、終端機 Cascadia Mono；模擬的 Windows 視窗內文字用系統字型 Segoe UI Variable、Microsoft JhengHei UI（TOPIC token，不另外載入） | 圓體符合圓潤線條的方向，Huninn 有繁中字集；Cascadia 是 Windows Terminal 的字型家族；視窗內用系統字型，在 Windows 上看起來和真的元件一致 |
| 範例名稱 | `C:\dev\ReportTool`；`Amy`、`Ben`；`acme`、`example.com` | 沿用規範的代稱 |

## 7. 待辦與後續

- [x] 需求方確認大綱方向，先做樣張（2026-10-30）。同時決定：檔案不擬人化；不加 IDE 段落，只提示工具按鈕背後是指令；拿掉「兩個人都改了」預告段（原第 22 段）
- [x] 照第 4 節的劇本實際執行一次，取得畫面用的 commit ID 與輸出，補進 `research.md`（[`story.ps1`](story.ps1)，2026-10-30）
- [x] 先做封面與第 07、08 段當樣張（2026-10-30）：`pub/git-basics/index.html` 目前只有這 3 段、7 步；`check-deck`（含 `--reduced`）通過，逐格截圖確認飛行路徑與時序
- [ ] 需求方確認樣張的配色與動畫風格後，做其餘 21 段
- [ ] 製作後跑 `check-deck`（含 `--reduced`），看總覽圖
- [ ] 發佈到 claude.ai Artifact，更新 README 主題索引與入口頁

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|

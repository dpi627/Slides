# Git 入門 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `git-basics` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-07 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾（工程師，沒用過 git，在 Windows 上工作）訂出範圍。只有一條 `main`，不談分支與有分歧的合併。

- 要回答：
  - git 在做什麼：把專案的每個版本（commit）存在專案資料夾裡的 `.git`，記下誰、什麼時候、為什麼改。
  - 四個區域各是什麼、對應到哪個資料夾或檔案：工作目錄（working tree）、暫存區（index，也叫 staging area）、本機儲存庫（local repository，`.git`）、遠端儲存庫（remote repository）。
  - `.git` 裡有什麼：`HEAD`、`config`、`objects\`、`refs\`、第一次 `git add` 後才出現的 `index`。
  - 第一次使用前的設定：`user.name`、`user.email`、`init.defaultBranch`。
  - 本機操作：`init`、`status`、`add`、`commit`、`log`、`diff`、`restore`、`.gitignore`。
  - 遠端操作：`remote add`、`push -u`、`clone`、`fetch`、只有快轉（fast-forward）的 `merge`，以及 `pull` 等於 `fetch` 加 `merge`。
  - Windows 上實際會看到的畫面：`.git` 是隱藏資料夾、第一次 push 跳出登入視窗、LF／CRLF 警告、訊息是英文。
- 不在範圍：
  - 分支的建立與切換、有分歧的合併（含 push 被拒絕）、衝突、`rebase`、Pull Request。需求方決定連預告都不放（2026-10-30）。
  - `reset`、`revert`、`stash`、`tag`、`commit --amend`。
  - SSH 金鑰、物件格式細節（blob、tree 只在講稿帶過）。
  - Sourcetree、Visual Studio、VS Code 等工具的介面：不畫，只提示它們的按鈕背後也是 git 指令（需求方決定，2026-10-30）。
  - Linux、macOS 的安裝與設定。

## 2. 參考資料

網頁都是 2026-10-30 查閱。git 官方文件同時經 Context7（`/git/htmldocs`，即 git-scm.com 文件的原始檔）與本機 Git 2.56 附的 HTML 文件確認。

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| git(1) Discussion | 官方文件 | [git-scm.com/docs/git](https://git-scm.com/docs/git) | `.git` 的組成：object database、index、refs、HEAD |
| gitcore-tutorial(7) | 官方文件 | [git-scm.com/docs/gitcore-tutorial](https://git-scm.com/docs/gitcore-tutorial) | `git init` 後的 `HEAD`、`objects`、`refs`；pull 是 fetch 加 merge |
| git-init(1) | 官方文件 | [git-scm.com/docs/git-init](https://git-scm.com/docs/git-init) | `-b`／`--initial-branch`、預設分支名稱、`init.defaultBranch` |
| git-config(1) | 官方文件 | [git-scm.com/docs/git-config](https://git-scm.com/docs/git-config) | `core.hideDotFiles`、`pull.rebase`、`pull.ff`；頁面標示 2.56.0 |
| git-add(1) | 官方文件 | [git-scm.com/docs/git-add](https://git-scm.com/docs/git-add) | index 又稱 staging area；只加入執行當下的內容 |
| git-commit(1) | 官方文件 | [git-scm.com/docs/git-commit](https://git-scm.com/docs/git-commit) | 用 index 的內容建立 commit，分支指向新 commit |
| git-status(1) | 官方文件 | [git-scm.com/docs/git-status](https://git-scm.com/docs/git-status) | 三種狀態的輸出、`-s` 短格式 |
| git-diff(1) | 官方文件 | [git-scm.com/docs/git-diff](https://git-scm.com/docs/git-diff) | `git diff` 與 `git diff --staged` 各比較什麼 |
| git-restore(1) | 官方文件 | [git-scm.com/docs/git-restore](https://git-scm.com/docs/git-restore) | 預設從 index 還原工作目錄；`--staged` 從 HEAD 還原 index |
| git-log(1) | 官方文件 | [git-scm.com/docs/git-log](https://git-scm.com/docs/git-log) | `--oneline` |
| gitignore(5) | 官方文件 | [git-scm.com/docs/gitignore](https://git-scm.com/docs/gitignore) | 結尾 `/` 只比對資料夾；已追蹤的檔案不受影響 |
| git-remote(1) | 官方文件 | [git-scm.com/docs/git-remote](https://git-scm.com/docs/git-remote) | `remote add`、`remote -v` |
| git-push(1) | 官方文件 | [git-scm.com/docs/git-push](https://git-scm.com/docs/git-push) | `git push origin main`、`-u`、送出遠端沒有的資料 |
| git-clone(1) | 官方文件 | [git-scm.com/docs/git-clone](https://git-scm.com/docs/git-clone) | 建立資料夾、remote-tracking branch、checkout |
| git-fetch(1) | 官方文件 | [git-scm.com/docs/git-fetch](https://git-scm.com/docs/git-fetch) | 下載物件、更新 remote-tracking branch |
| git-pull(1) | 官方文件 | [git-scm.com/docs/git-pull](https://git-scm.com/docs/git-pull) | 先 fetch 再整合；四種整合方式；預設只允許 fast-forward |
| gitfaq(7) | 官方文件 | [git-scm.com/docs/gitfaq](https://git-scm.com/docs/gitfaq) | fetch 不改工作目錄與目前分支 |
| Git for Windows 下載頁 | 官方 release | [git-scm.com/install/windows](https://git-scm.com/install/windows) | 最新版本與日期、winget 指令 |
| Git for Windows 安裝程式 `install.iss` | 官方原始碼 | [git-for-windows/build-extra](https://github.com/git-for-windows/build-extra/blob/main/installer/install.iss) | 安裝精靈各頁的預設選項與寫入的設定 |
| Git Credential Manager README | 官方專案 | [git-ecosystem/git-credential-manager](https://github.com/git-ecosystem/git-credential-manager) | 第一次 push 自動開登入視窗、之後重用憑證、支援的服務 |
| CVE-2023-25815 | 官方安全公告（轉載） | [AWS ALAS](https://explore.alas.aws.amazon.com/CVE-2023-25815.html) | Git for Windows 安裝程式不附翻譯，訊息是英文 |
| GitHub Changelog 2020-10-01 | 官方 release | [github.blog](https://github.blog/changelog/2020-10-01-the-default-branch-for-newly-created-repositories-is-now-main/) | GitHub 新 repo 預設 `main` |
| GitHub Docs：Managing the default branch name | 官方文件 | [docs.github.com](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-the-default-branch-name-for-your-repositories) | 預設分支名稱的設定位置 |
| Using Embedded Git or System Git in Sourcetree | 官方文件 | [support.atlassian.com](https://support.atlassian.com/sourcetree/kb/using-embedded-git-or-system-git-in-sourcetree/) | Sourcetree 用的是內建或系統的 Git |
| How to show hidden files on Windows 11（PureInfoTech、How-To Geek） | 社群文章 | [pureinfotech.com](https://pureinfotech.com/show-hidden-files-windows-11-file-explorer/)、[howtogeek.com](https://www.howtogeek.com/743079/how-to-show-hidden-files-on-windows-11/) | 檔案總管「檢視 → 顯示 → 隱藏的項目」 |
| Google Fonts CSS API | 官方 API | `fonts.googleapis.com/css2?family=…` | 主題字型 Huninn、Fredoka、Cascadia Mono 可用，Huninn 含繁中 |
| 本機實測 | 實測 | 第 4 節 | Git 2.56.0.windows.4、Windows 11（zh-TW）上的實際輸出 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 目前版本 | Git 2.56.0（git-scm.com 文件標示）；Git for Windows 2.56.0(4)，2026-10-26 發佈 | git-config(1) 頁面；Git for Windows 下載頁 | 2026-10-30 |
| 安裝方式 | 官方安裝程式（x64、ARM64），或 `winget install --id Git.Git -e --source winget`；winget 的 `Git.Git` 套件不是 Git for Windows 專案維護，版本可能落後 | Git for Windows 下載頁 | 2026-10-30 |
| 安裝精靈：預設分支名稱 | 預設選「Let Git decide」，會在 system 設定寫入 `init.defaultBranch=master`；選「Override the default branch name for new repositories」才會寫入自訂名稱 | `install.iss`（`DEFAULT_BRANCH_NAME 'master'`、`GitSystemConfigSet('init.defaultBranch', …)`） | 2026-10-30 |
| 安裝精靈：git pull 行為 | 預設選「Merge」，寫入 system 設定 `pull.rebase=false`；另有「Rebase」（`pull.rebase=true`）、「Fast-forward only」（`pull.ff=only`） | `install.iss` | 2026-10-30 |
| 安裝精靈：換行字元 | 預設「Checkout Windows-style, commit Unix-style line endings」，寫入 `core.autocrlf=true` | `install.iss` | 2026-10-30 |
| 安裝精靈：編輯器、認證 | 編輯器預設 Vim；認證預設 Git Credential Manager（電腦沒有 .NET Framework 4.7.2 時不能選） | `install.iss` | 2026-10-30 |
| `git init` 的預設分支 | 沒有設定時用 `master`，並印出 hint：「This default branch name will change to "main" in Git 3.0」。`git init -b main` 或 `init.defaultBranch` 可以改。2.56 文件仍寫「currently `master`」，Git 3.0 尚未發佈 | git-init(1)；本機實測 | 2026-10-30 |
| 設定的優先順序 | `--global`（使用者）的設定蓋過 system 設定，所以 `git config --global init.defaultBranch main` 會蓋過安裝程式寫入的 `master`。因為 system 已有設定，照預設安裝的電腦執行 `git init` 不會出現上一列的 hint，直接建立 `master` | git-config(1)；本機實測（用 `GIT_CONFIG_SYSTEM` 模擬安裝程式寫入 `master`：只有 system 時建立 `master` 且沒有 hint；再加 global `main` 時建立 `main`） | 2026-10-30 |
| GitHub 的預設分支 | 2020-10-01 起，新 repo 預設 `main`；可在個人或組織設定改名 | GitHub Changelog；GitHub Docs | 2026-10-30 |
| 分支名稱不一致的後果 | 本機是 `master` 時執行 `git push -u origin main`，失敗：`error: src refspec main does not match any` | 本機實測 | 2026-10-30 |
| `git init` 建立的內容 | `.git` 裡有 `HEAD`（內容 `ref: refs/heads/main`）、`config`、`description`、`hooks\`（都是 `.sample` 範例）、`info\exclude`、`objects\`、`refs\`；還沒有 `index` | gitcore-tutorial(7)；本機實測 | 2026-10-30 |
| `.git` 是隱藏資料夾 | Windows 上 `core.hideDotFiles` 預設 `dotGitOnly`：只有 `.git` 設成隱藏；`attrib` 顯示 `H`；檔案總管要開「隱藏的項目」才看得到 | git-config(1)；本機實測 | 2026-10-30 |
| 各部分的用途 | object database 存全部歷史；index 連結歷史與工作目錄；refs 是指向歷史的名稱，`refs/heads/` 底下存分支最新 commit 的雜湊；`HEAD` 記錄目前所在的分支 | git(1) Discussion | 2026-10-30 |
| 沒設定身分時 commit | 失敗並顯示「Author identity unknown」「\*\*\* Please tell me who you are.」，提示執行 `git config --global user.email` 與 `user.name` | 本機實測 | 2026-10-30 |
| `--global` 設定的位置 | `C:\Users\<使用者>\.gitconfig` | 本機實測（`git config --show-origin`） | 2026-10-30 |
| `git add` | 把檔案目前的內容加入 index（staging area），準備下一個 commit；只加入執行當下的內容，之後再改要再 add。第一次 add 才建立 `.git\index`，內容同時寫入 `.git\objects` | git-add(1)；本機實測 | 2026-10-30 |
| `git commit` | 用 index 的內容建立新 commit，新 commit 是上一個 commit 的子節點，目前分支（`main`）改指向它；`.git\refs\heads\main` 存的是 40 字元的 commit 雜湊 | git-commit(1)；本機實測 | 2026-10-30 |
| commit 之後的 index | 不會清空：`git ls-files --stage` 仍列出全部追蹤中的檔案；`git status` 顯示「nothing to commit, working tree clean」，代表 index 與最新 commit 相同 | git(1) Discussion（index 存每個路徑的內容）；本機實測 | 2026-10-30 |
| commit 的輸出 | 第一次：`[main (root-commit) cf41077] 第一版`，接著 `3 files changed, 12 insertions(+)` 與每個新檔一行 `create mode 100644 <檔名>`；之後：`[main 8cbab6c] 輸出完成訊息`、`1 file changed, 1 insertion(+)` | 本機實測（`story.ps1`） | 2026-10-30 |
| commit ID | 依內容算出的 SHA-1 雜湊，40 個十六進位字元，畫面常只顯示前 7 碼；包含作者與時間，所以每次實際執行都不同 | git(1) Discussion；本機實測 | 2026-10-30 |
| `git status` | 分成「Untracked files」「Changes to be committed」「Changes not staged for commit」；`-s` 短格式：`??` 未追蹤，左欄是 index、右欄是工作目錄（`M ` 已 add、` M` 改了沒 add） | git-status(1)；本機實測 | 2026-10-30 |
| `git status` 不連線 | 遠端已有新 commit，本機 fetch 之前 `git status` 仍顯示「Your branch is up to date with 'origin/main'」 | 本機實測 | 2026-10-30 |
| `git diff` | `git diff` 比較工作目錄與 index；`git diff --staged` 比較 index 與最新 commit；add 之後 `git diff` 沒有輸出 | git-diff(1)；本機實測 | 2026-10-30 |
| `git restore` | `git restore <檔案>` 用 index 的內容覆蓋工作目錄的檔案，沒 add 的修改會消失；`git restore --staged <檔案>` 從 HEAD 還原 index（取消 add），不動工作目錄。2.56 文件已沒有「實驗性」標示，`git status` 的提示也用它 | git-restore(1)；本機實測 | 2026-10-30 |
| `git log --oneline` | 一個 commit 一行：7 碼 ID 加訊息，新的在上面 | git-log(1)；本機實測 | 2026-10-30 |
| `.gitignore` | 寫 `bin/`、`obj/` 後，`git status` 不再列出這兩個資料夾；結尾的 `/` 表示只比對資料夾；`.gitignore` 本身要 commit；已經被追蹤的檔案不受影響 | gitignore(5)；本機實測 | 2026-10-30 |
| LF／CRLF 警告 | `core.autocrlf=true`（安裝預設）時，add 只有 LF 換行的檔案會出現「warning: in the working copy of '…', LF will be replaced by CRLF the next time Git touches it」；是提醒不是錯誤，CRLF 的檔案不會出現 | 本機實測 | 2026-10-30 |
| 訊息語言 | Git for Windows 安裝程式不附翻譯，訊息一律英文；本機 Windows 介面語言是 zh-TW，`git status` 仍是英文 | CVE-2023-25815；本機實測 | 2026-10-30 |
| `git remote add origin <url>` | 在 `.git\config` 加上 `[remote "origin"]`，內容是 `url` 和 `fetch = +refs/heads/*:refs/remotes/origin/*`；`origin` 是慣用名稱 | git-remote(1)；本機實測 | 2026-10-30 |
| `git push -u origin main` | 把本機 `main` 推到 `origin` 的 `main`，送出遠端沒有的資料；`-u` 讓 `.git\config` 多出 `[branch "main"]`（`remote = origin`、`merge = refs/heads/main`），輸出「branch 'main' set up to track 'origin/main'.」，之後只要 `git push`；本機多了 `.git\refs\remotes\origin\main` | git-push(1)；本機實測 | 2026-10-30 |
| push 送什麼 | 送 commit 與它需要的物件，並更新遠端的分支；沒 commit 的修改、index 都不會送出 | git-push(1) | 2026-10-30 |
| 第一次 push 的登入 | Git Credential Manager 自動開視窗引導登入，之後的指令重用儲存的憑證；支援 Azure DevOps、Bitbucket、GitHub、GitLab | GCM README；`install.iss` | 2026-10-30 |
| `git clone <url>` | 建立新資料夾、下載全部歷史、建立 remote-tracking branch（`origin/main`）、checkout 出檔案，`origin` 自動設好；clone 完 `git status` 顯示「up to date with 'origin/main'」 | git-clone(1)；本機實測 | 2026-10-30 |
| `git fetch` | 下載遠端的新 commit、更新 `origin/main`；不改工作目錄與目前的 `main`。之後 `git status` 顯示「Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.」 | git-fetch(1)；gitfaq(7)；本機實測 | 2026-10-30 |
| 快轉（fast-forward） | 本機沒有新 commit 時，`git merge` 只把 `main` 移到 `origin/main` 的位置，不產生新的 commit，工作目錄的檔案跟著更新；輸出「Updating 92d47fe..2b48c87」「Fast-forward」 | git-config(1)（`pull.ff`）；本機實測（`story.ps1`） | 2026-10-30 |
| `git pull` | 先用同樣的參數執行 `git fetch`，再把 upstream（`origin/main`）整合進目前分支；沒有分歧時就是快轉，輸出同時有 fetch 與 merge 的兩段 | git-pull(1)；gitcore-tutorial(7)；本機實測 | 2026-10-30 |
| 有分歧時的 pull | 依設定：沒設定時失敗，「fatal: Need to specify how to reconcile divergent branches.」（文件：預設只快轉）；Git for Windows 安裝預設寫入 `pull.rebase=false`，會改成建立 merge commit。本簡報不展開 | git-pull(1)；`install.iss`；本機實測 | 2026-10-30 |
| push 被拒絕 | 遠端有本機沒有的 commit 時失敗：「! [rejected] main -> main (fetch first)」，hint 建議先 `git pull`。本簡報不使用，留給分支與合併的主題 | 本機實測 | 2026-10-30 |
| `dotnet new console` 的內容 | .NET 10 SDK（10.0.302）產生 `Program.cs`、`ReportTool.csproj`（10 行：`OutputType` Exe、`TargetFramework` net10.0、`ImplicitUsings`、`Nullable`），並先 restore，所以 `obj` 立刻出現 | 本機實測 | 2026-10-30 |
| `dotnet new gitignore` | SDK 內建範本（簡短名稱 `gitignore`、`.gitignore`），產生 .NET 專案用的 `.gitignore`，含 `[Bb]in/`、`[Oo]bj/`、`.vs/` | 本機實測（`dotnet new list gitignore`） | 2026-10-30 |
| `git log` 的標記 | `log.decorate` 沒設定時是 `auto`：輸出到終端機時以 `short` 格式標出指向該 commit 的名稱，例如 `commit 8cbab6c… (HEAD -> main)`、`8cbab6c (HEAD -> main) 輸出完成訊息`；clone 下來的 repo 另有 `origin/main`、`origin/HEAD`。劇本是非互動執行，所以另外用 `--decorate` 實測格式 | git-config(1)（`log.decorate`）；git-log(1)（`--decorate` 預設 auto）；本機實測 | 2026-11-07 |
| `git log` 的顏色 | 終端機中 commit 行（或 oneline 的 ID）黃色；`HEAD` 青色、本機分支綠色、遠端分支紅色；`git diff` 的 meta 行粗體、`@@` 青色、`+` 綠色。畫面照這組預設配色 | git 預設配色（color.diff.*、color.decorate.*）；本機終端機目視 | 2026-11-07 |
| 遠端傳輸的輸出 | push：`Enumerating objects`、`Counting objects`、`Delta compression`、`Compressing objects`、`Writing objects`、`Total`，再來是 `To <網址>` 與更新的分支；clone、fetch 先印 `remote:` 開頭的行，clone 另有 `Receiving objects`、`Resolving deltas`；fetch 印 `From <網址，去掉 .git>`。pull 的輸出就是 fetch 的輸出接著 merge 的輸出 | 本機實測（`story.ps1`，`file://` 遠端） | 2026-11-07 |
| 檔案總管顯示隱藏項目 | Windows 11：檔案總管的「檢視」→「顯示」→勾「隱藏的項目」；隱藏的項目以半透明圖示顯示 | PureInfoTech、How-To Geek、KOC 等教學（未查到 support.microsoft.com 的頁面） | 2026-11-07 |
| Sourcetree 與 git | Sourcetree for Windows 內建一份 Git（Embedded Git），也可以在 Tools > Options > Git 改用系統安裝的 Git（System Git）；按鈕背後執行的是 git | Atlassian 知識庫 | 2026-10-30 |
| 主題字型 | Google Fonts 有 Huninn（jf open 粉圓，含繁中字集，只有一種字重）、Fredoka（可變字重）、Cascadia Mono（Windows Terminal 預設字型家族） | Google Fonts CSS API | 2026-10-30 |

## 4. 發現與筆記

- **預設分支名稱是最大的坑：**Git for Windows 照預設安裝，`git init` 建立的是 `master`，GitHub 新 repo 是 `main`。簡報只用 `main`，所以第一次設定除了 `user.name`、`user.email`，還要加 `git config --global init.defaultBranch main`。沒設的話，照簡報打 `git push -u origin main` 會得到 `src refspec main does not match any`。講稿補 `git init -b main` 這個單次的寫法。
- **暫存區在 commit 後不會清空：**常見的入門圖把暫存區畫成 commit 後就空了，和實際不符。簡報的畫法：暫存區一直放著全部追蹤中的檔案，和最新 commit 相同的檔案淡化，只有和 commit 不同的檔案亮起來。`git status` 的「nothing to commit」就是「暫存區和最新 commit 一樣」。
- **`git status` 不會連網：**遠端有新 commit，fetch 之前 status 還是說 up to date。這正好說明 fetch 在做什麼：更新本機對遠端的記錄（`origin/main`）。
- **pull 的整合方式依設定而不同：**沒有分歧時一律是快轉，所以「pull = fetch + merge（fast-forward）」在本簡報的範圍內完全成立。有分歧時，沒設定會失敗、Git for Windows 預設會建立 merge commit；這部分留到分支與合併的主題。
- **需要畫出 `origin/main`：**fetch 和 merge 的差別要靠兩個指標才看得出來：fetch 移動 `origin/main`（remote-tracking branch），merge 移動 `main`。畫面把它們畫成指向 commit 的指標（ref），不稱為「標籤」，因為 git 的「標籤」是 `tag`；講稿把 `origin/main` 說成「本機記錄的遠端 `main` 位置」，不展開定義。`HEAD` 不畫，只在講稿提。
- **訊息是英文：**Git for Windows 不附翻譯，終端機畫面照實際輸出放英文，必要時在旁邊用圖示標註，不翻譯輸出本身。
- **commit ID 每次都不同：**畫面的指令輸出都來自 [`story.ps1`](story.ps1)：照計畫的劇本執行，固定作者與時間，所以每次跑出的 ID 都一樣：`cf41077` 第一版、`8cbab6c` 輸出完成訊息、`92d47fe` 忽略 bin 與 obj、`2b48c87` 顯示合計（B）。人名用 `A`、`B`（需求方要求，避免和真人同名；作者不同 ID 也不同，所以改名後重跑）。講稿說明觀眾自己做會得到不同的值。腳本用本機的 bare repo 代替 GitHub，以 `file://` 網址連線（直接寫路徑會走本機複製，clone 只印 `done.`，和網路傳輸的輸出不同），畫面上的路徑換成 `C:\dev\ReportTool` 與 `https://github.com/acme/ReportTool.git`，push、fetch 的進度行只留最後一行。
- **兩個人的情境用「輪流」：**A push、B clone 後 commit 再 push、A pull。每次都在對方 push 之後才動手，所以不會分歧。兩人都 commit 時 push 被拒絕的情況，需求方決定這份簡報不放。
- **`add` 時內容已經寫進 `.git\objects`：**add 把檔案內容存成 blob 物件寫進 `.git\objects`，再更新 index 記錄的版本；實測第一次 add 後 objects 就多了一個檔案。簡報畫成「檔案複製一份到暫存區、原檔留在工作目錄」，和實際一致。
- **專案一開始就有三個檔案：**`README.md`、`Program.cs`、`ReportTool.csproj`（內容和 `dotnet new console` 產生的一樣）。真實的 .NET 專案一定有 csproj，第 12 段 build 出 `bin`、`obj` 也需要它；三個檔案也讓 `git add .` 依序飛入的效果看得出來。
- **`obj` 其實很早就會出現：**`dotnet new console` 建立專案時會先 restore，`obj` 馬上就有；Visual Studio 開專案也會。簡報為了由簡入繁，第 12 段才講 `.gitignore`；講稿補實務做法：建立專案後先執行 `dotnet new gitignore`（產生含 `[Bb]in/`、`[Oo]bj/`、`.vs/` 的標準檔案）再第一次 commit。
- 終端機用 Windows Terminal 的 PowerShell 分頁。git 是執行檔，cmd 和 PowerShell 的寫法相同，講稿說明。
- 製作中發現：
  - Huninn 只有一種字重。封面大標題的「Git」用 Fredoka 600、「入門」讓瀏覽器合成粗體，粗細才平衡；段落標題（h2）不合成粗體。
  - 檔案飛行用二次貝茲曲線，頂點只到控制點高度的一半。跨區的 `git add` 要用較高的控制點，才會從其他檔案上方越過；commit 時檔案飛進同高度的卡片，改用低弧線，不越過區域標題列。
  - 每一步開始先取消場景內所有 Web Animations（保留 CSS 動畫與轉場），否則 `fill: forwards` 的動畫會蓋住重建後的狀態。
  - 引擎換步時會先執行 `deck.later` 排好的回呼，讓等待中的 promise 提早 resolve；hook 用世代編號（gen）判斷，上一步留下的非同步流程會自己停止。
  - 同資料夾複製檔案時，Windows 自動加的檔名後綴沒能在這台機器上驗證，所以第 01 段只用人工命名的檔名（`_v2`、`_final`、日期），不依賴系統的命名規則。
  - commit 列的高度包含邊框時，四列會比區塊高幾 px，超出地圖；`.g-row` 改用 `box-sizing: border-box`。
  - 飛行中的複本放在場景最上層的圖層，不在第三部分地圖的元素裡，所以「第三部分不顯示訊息」的規則要另外對飛行圖層寫一次。
  - 檔案總管的 `.git` 是資料夾，依「資料夾在前」排在第一格；從隱藏切換成顯示時，其他檔案往右移一格（和實際一樣），淡入用 `@starting-style` 做。
  - `story.ps1` 第一次執行時，`[IO.File]::WriteAllText` 的相對路徑以行程的目前目錄為準（不跟著 `Set-Location`），把檔案寫進了 repo 根目錄；已用 `git restore` 還原並刪除多出的檔案，腳本改成先轉絕對路徑並檢查。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有原始檔；實測結果記在第 3、4 節）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明

# Git 改寫與還原 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `git-history` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-07 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

這份接在「分支與合併」之後，對象一樣是沒用過 git 的工程師。用動畫說明「整理歷史」與「後悔」的指令：每個指令到底是新增了 commit、移動了指標，還是蓋掉了暫存區和工作目錄。

- 要回答：
  - 「改寫歷史」是什麼意思？commit 真的會被改嗎？
  - rebase 做了什麼？為什麼 rebase 之後 commit ID 都變了？為什麼合併之後歷史變成一條線？rebase 衝突怎麼處理？為什麼 ours、theirs 會對調？
  - squash 是什麼：`git merge --squash` 與 `git rebase -i` 的 squash、fixup。
  - cherry-pick：只拿一個 commit。
  - revert 與 reset 的差別；reset 的 `--soft`、`--mixed`、`--hard` 各蓋掉哪些區域；有沒 commit 的修改時 `--hard` 會怎樣。
  - 做錯了怎麼找回來：reflog、ORIG_HEAD，以及能找回多久。
- 不在範圍：
  - 遠端：force push、別人拿到改寫過的 commit 怎麼辦。需求方決定完全不提遠端，只在講稿用一句話說「已經 push 給別人的 commit 不要 rebase、reset，用 revert」。
  - 分支、切換、merge、衝突的基本概念：放在 `git-branch`。
  - `reset --merge`、`--keep`、`rebase --onto`、`rebase -i` 的 edit、exec、drop 等其他指令、`git restore --source`。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| git-rebase | 官方文件 | https://git-scm.com/docs/git-rebase | rebase 的步驟、衝突、ours/theirs、squash/fixup、改寫別人用的分支 |
| git-merge | 官方文件 | https://git-scm.com/docs/git-merge | `--squash` |
| git-cherry-pick | 官方文件 | https://git-scm.com/docs/git-cherry-pick | 新 commit、`-x`、衝突 |
| git-revert | 官方文件 | https://git-scm.com/docs/git-revert | 新 commit、乾淨的工作目錄、`-m` |
| git-reset | 官方文件 | https://git-scm.com/docs/git-reset | 三種模式、預設 mixed、ORIG_HEAD、範例 |
| git-reflog | 官方文件 | https://git-scm.com/docs/git-reflog | reflog 是什麼、`HEAD@{n}` |
| git-gc | 官方文件 | https://git-scm.com/docs/git-gc | reflog 與沒有指標指到的 commit 保留多久 |
| git-log | 官方文件 | https://git-scm.com/docs/git-log | 預設排序、`--graph`、`--oneline` |
| gitglossary | 官方文件 | https://git-scm.com/docs/gitglossary | commit、rebase、reachable、unreachable object |
| BreakingChanges | 官方文件 | https://git-scm.com/docs/BreakingChanges | Git 3.0 的預設值 |
| VS Code：Merge conflicts | 官方文件 | https://code.visualstudio.com/docs/sourcecontrol/merge-conflicts | rebase 時 Current、Incoming 的意思 |
| Git for Windows 安裝程式原始碼 | 社群專案（官方 repo） | https://github.com/git-for-windows/build-extra/blob/main/installer/install.iss | 預設編輯器 |
| 劇本腳本 | 內部 | [`story.ps1`](story.ps1) | 實際執行，取得畫面上的輸出與 commit ID |

## 3. 事實查核

「實測」指 `story.ps1` 在本機 Git 2.56.0.windows.4 的執行結果。

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 版本 | 本機 `git version 2.56.0.windows.4`。文件對應 2.56：git-rebase、git-reset、git-revert、git-merge 最後更新於 2.54.0，git-cherry-pick、git-log 2.56.0，git-reflog 2.51.1，git-gc 2.52.0，之後到 2.56.0 都是 no changes | 實測；各文件頁的版本表 | 2026-11-07 |
| commit 不會被改 | gitglossary commit："A single point in the Git history; the entire history of a project is represented as a set of interrelated commits." 實測 `git commit --amend`：`b6575d6 更新說明` 變成 `2b0f7f2 更新 README`，`git reflog` 兩個都在，`git cat-file -t b6575d6` 仍是 `commit` | gitglossary；實測 | 2026-11-07 |
| rebase 的定義 | gitglossary："To reapply a series of changes from a branch to a different base, and reset the head of that branch to the result." git-rebase："Transplant a series of commits onto a different starting point." | gitglossary；git-rebase | 2026-11-07 |
| rebase 的步驟 | "Check out <upstream> with the equivalent of git checkout --detach <upstream>."、"Replay the commits, one by one, in order."；"When starting the rebase, ORIG_HEAD is set to point to the commit at the tip of the to-be-rebased branch." | git-rebase | 2026-11-07 |
| rebase 的實際樣子 | 實測：`Rebasing (1/4)` … `(4/4)`、`Successfully rebased and updated refs/heads/feature/pdf.`；四個 commit 換成新 ID（`43c129c`→`4e69cf8` 等），作者時間保留（10:00～11:00），commit 時間變成重做的時間（13:00）；`ORIG_HEAD` 是舊的 `390d7c1` | 實測 | 2026-11-07 |
| rebase 後合併 | 實測：`git switch main`、`git merge feature/pdf`：`Updating b6575d6..3d9a76d` `Fast-forward`，`--graph` 變成一條線 | 實測 | 2026-11-07 |
| rebase 衝突 | "If there is a merge conflict during this process, git rebase will stop at the first problematic commit and leave conflict markers." `--continue`："Restart the rebasing process after having resolved a merge conflict."；`--skip`："Restart the rebasing process by skipping the current patch."；`--abort`："Abort the rebase operation and reset HEAD to the original branch." | git-rebase | 2026-11-07 |
| rebase 衝突的實際樣子 | 實測：`CONFLICT (content): Merge conflict in Program.cs`、`error: could not apply 390d7c1... 合計加上千分位` 與三行 hint（`--continue`、`--skip`、`--abort`）；一般的 `git rebase` 也顯示 `interactive rebase in progress; onto eff84ea`、`You are currently rebasing branch 'feature/pdf' on 'eff84ea'.`；`--continue` 打開編輯器（訊息沿用 `合計加上千分位`），輸出 `[detached HEAD fb1990a] 合計加上千分位`；`--abort` 後回到 `390d7c1` | 實測 | 2026-11-07 |
| ours/theirs 對調 | git-rebase："the sides are swapped"、"the side reported as ours is the so-far rebased series, starting with <upstream>, and theirs is the working branch." 實測標記：`<<<<<<< HEAD` 是 main 的 `Total: {total} 元`，`>>>>>>> 390d7c1 (合計加上千分位)` 是自己的 commit。VS Code："'ours' is the new base and 'theirs' is your replayed work" | git-rebase；VS Code merge-conflicts；實測 | 2026-11-07 |
| 改寫別人用的分支 | "Rebasing (or any other form of rewriting) a branch that others have based work on is a bad idea: anyone downstream of it is forced to manually fix their history." | git-rebase（RECOVERING FROM UPSTREAM REBASE） | 2026-11-07 |
| `merge --squash` | "Produce the working tree and index state as if a real merge happened (except for the merge information), but do not actually make a commit, move the HEAD, or record $GIT_DIR/MERGE_HEAD"、"This allows you to create a single commit on top of the current branch whose effect is the same as merging another branch." 實測：`Automatic merge went well; stopped before committing as requested`、`Squash commit -- not updating HEAD`；`A  PdfExporter.cs`、`M  Program.cs` 在暫存區；沒有 `MERGE_HEAD`，有 `.git\SQUASH_MSG` | git-merge；實測 | 2026-11-07 |
| squash 的 commit 與刪分支 | 實測：`git commit` 打開編輯器，預設內容是 `Squashed commit of the following:` 加四個 commit 的完整 ID、作者、時間、訊息；改成 `匯出 PDF 報表` 存檔 → `b85103d`。之後 `git branch -d feature/pdf`：`error: the branch 'feature/pdf' is not fully merged`（squash 的 commit 沒有連到 feature/pdf） | 實測 | 2026-11-07 |
| `rebase -i` 的 squash、fixup | git-rebase："replace the command "pick" for the second and subsequent commits with "squash" or "fixup"." 待辦清單裡的說明：`s, squash <commit> = use commit, but meld into previous commit`、`f, fixup [-C \| -c] <commit> = like "squash" but keep only the previous commit's log message, unless -C is used …`；`If you remove a line here THAT COMMIT WILL BE LOST.` | git-rebase；實測（`editor-rebase-todo.txt`） | 2026-11-07 |
| `rebase -i` 的實際樣子 | 實測 `git rebase -i bf83e48`：待辦清單 `pick 43c129c # 新增 PdfExporter` … 四行，第二行改成 `fixup` → `Successfully rebased`，剩三個 commit（`1ba9a8c`、`f539ebe`、`ae4325b`），`1ba9a8c` 的 PdfExporter.cs 已是修正錯字後的內容 | 實測 | 2026-11-07 |
| cherry-pick | "Given one or more existing commits, apply the change each one introduces, recording a new commit for each."；`-x`："append a line that says "(cherry picked from commit …)" … This is done only for cherry picks without conflicts."；衝突時設 `CHERRY_PICK_HEAD`，`--continue`／`--abort`。實測：`[main 6c46e46] 合計加上千分位`、`Date: Thu Nov 5 11:00:00 2026 +0800`，訊息最後一行 `(cherry picked from commit 390d7c1…)`，原本的 `390d7c1` 仍在 feature/pdf | git-cherry-pick；實測 | 2026-11-07 |
| revert | "Given one or more existing commits, revert the changes that the related patches introduce, and record some new commits that record them. This requires your working tree to be clean (no modifications from the HEAD commit)." `-e`："This is the default if you run the command from a terminal."；`--no-edit`："With this option, git revert will not start the commit message editor." 實測：`[main 5bd6a5b] Revert "合計先寫死成 0"`，訊息 `This reverts commit 2fbf02b…`；兩個 commit 都留在歷史裡，Program.cs 回到 `var total = 42;`。畫面上用 `--no-edit` | git-revert；實測 | 2026-11-07 |
| revert 與 reset、restore | "If you want to throw away all uncommitted changes in your working directory, you should see git-reset, particularly the --hard option."、"If you want to extract specific files as they were in another commit, you should see git-restore, specifically the --source option." | git-revert | 2026-11-07 |
| revert merge commit | `-m`："Usually you cannot revert a merge because you do not know which side of the merge should be considered the mainline. This option specifies the parent number (starting from 1) of the mainline" | git-revert | 2026-11-07 |
| reset 三種模式 | 預設 `--mixed`。`--soft`："Leave your working tree files and the index unchanged."；`--mixed`："Leave your working directory unchanged. Update the index to match the new HEAD, so nothing will be staged."；`--hard`："Overwrite all files and directories with the version from <commit>, and may overwrite untracked files."；"Before the operation, ORIG_HEAD is set to the tip of the current branch." | git-reset | 2026-11-07 |
| reset 的實際樣子 | 實測（從「實驗二」`0b7452b` 退兩個）：`--soft` 沒有輸出，`M  Program.cs`、`M  README.md`（在暫存區）；`git reset HEAD~2` 印出 `Unstaged changes after reset:`，` M`（在工作目錄）；`--hard` 印出 `HEAD is now at 5bd6a5b Revert "合計先寫死成 0"`，`git status -s` 沒有內容 | 實測 | 2026-11-07 |
| `--hard` 與沒 commit 的修改 | 實測：`ReportTool.csproj` 有修改、`todo.txt` 未追蹤，`reset --hard HEAD~2` 之後 csproj 的修改消失（沒有任何備份），`todo.txt` 還在（目標 commit 沒有這個檔） | 實測 | 2026-11-07 |
| reflog | "Reference logs, or "reflogs", record when the tips of branches and other references were updated in the local repository."；"HEAD@{2} means "where HEAD used to be two moves ago"" 實測：`5bd6a5b HEAD@{0}: reset: moving to HEAD~2`、`0b7452b HEAD@{1}: commit: 實驗二`、`02c6c40 HEAD@{2}: commit: 實驗一`、`5bd6a5b HEAD@{3}: revert: Revert "合計先寫死成 0"`；`git reset --hard HEAD@{1}` → `HEAD is now at 0b7452b 實驗二`；`ORIG_HEAD` 也指向 `0b7452b` | git-reflog；實測 | 2026-11-07 |
| 保留多久 | `gc.reflogExpire` 預設 90 天；`gc.reflogExpireUnreachable`（目前分支走不到的項目）預設 30 天；`git gc` 以 `--prune=2.weeks.ago` 清掉沒有被參考的物件（`gc.pruneExpire`）。gitglossary unreachable object："An object which is not reachable from a branch, tag, or any other reference." | git-gc；gitglossary | 2026-11-07 |
| 歷史的形狀 | git-log："By default, the commits are shown in reverse chronological order."；`--graph`："Draw a text-based graphical representation of the commit history on the left hand side of the output. This implies the --topo-order option by default"；`--oneline`："This is a shorthand for --pretty=oneline --abbrev-commit used together." | git-log | 2026-11-07 |
| 三種整理方式的形狀 | 實測（同一個起點）：`git merge --no-edit feature/pdf` 產生 merge commit `eeb3087`，`--graph` 保留分岔；rebase 後 fast-forward 是一條線（`3d9a76d`…`4e69cf8`）；`merge --squash` 後 main 只多一個 `b85103d`，原本四個 commit 留在 feature/pdf | 實測 | 2026-11-07 |
| Git for Windows 的預設編輯器 | 安裝程式預設 Vim，不寫 `core.editor`（"make Git fall back to the 'EDITOR' environment variable"）；改成記事本：`git config --global core.editor notepad`。會開編輯器的：沒有 `-m` 的 `git commit`（`--no-edit`："Use the selected commit message without launching an editor."）、從終端機執行的 revert（見上）、`rebase -i` 的待辦清單；實測 squash 之後的 `git commit`、`rebase --continue` 都呼叫了編輯器（劇本把 `GIT_EDITOR` 換成複製檔案的指令，檔案有被複製出來） | build-extra `installer/install.iss`（main 分支）；git-commit；git-revert；實測 | 2026-11-07 |
| Git 3.0 | 新 repo 預設 `main`、reftable、SHA-256（ID 變成 64 字元）；尚無發佈日期 | BreakingChanges | 2026-11-07 |

## 4. 發現與筆記

- **共用起點：**和 `git-branch` 一樣，從 git-basics 的三個 commit 加上「顯示合計」`bf83e48` 開始，兩份的起點 ID 相同。`story.ps1` 會檢查這四個 ID。
- **起點能撥回：**每一段都從同一個起點示範：main 在 `b6575d6`（更新說明）、feature/pdf 在 `390d7c1`。劇本用 `Reset-To` 在幕後撥回，因為作者、時間固定，重做出來的 ID 每次都相同。
- **reflog 不能留幕後痕跡：**幕後撥回會在 reflog 留下 `checkout: moving from main to main` 這類紀錄。12 段的 reflog 要像真的操作過，所以劇本先 `git reflog expire --expire=now --all`，再用相同時間重做一次 revert 與兩個實驗 commit。
- **rebase 衝突的狀態訊息：**一般的 `git rebase`（不加 `-i`）遇到衝突，`git status` 也寫 "interactive rebase in progress"。原因沒有查到官方說明，畫面照實際文字，講稿不解釋。
- **rebase 在分離的 HEAD 上進行：**`rebase --continue` 的輸出是 `[detached HEAD fb1990a]`。rebase 先在分離的 HEAD 上一個個重做 commit，做完才把 feature/pdf 移過去。這可以呼應 git-branch 的 detached HEAD。
- **cherry-pick 保留作者時間：**cherry-pick 和 rebase 一樣保留作者時間，輸出多一行 `Date:`。
- **編輯器是第一次碰到的難關：**本份第一次跳出編輯器是 05 段（squash 之後的 commit），比計畫寫的 06 段（`rebase -i`）早。編輯器那一步改放在 05 段，06 段的待辦清單用同一個編輯器視窗。
- **`--hard` 的兩種下場：**`--hard` 讓追蹤中檔案的修改直接消失，但未追蹤、目標 commit 也沒有的檔案會留著。官方文件說 "may overwrite untracked files"，指的是目標 commit 有同名檔的情況。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節（都是網頁，沒有需要放進 `sources/` 的檔案）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」

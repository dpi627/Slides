# Git 分支與合併 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `git-branch` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-07 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

接在 `git-basics`（只用 main）之後。對象一樣是沒用過 git 的工程師。用動畫說明分支指令背後的行為：commit、分支指標、HEAD、工作目錄、暫存區各自怎麼變。

- 要回答：
  - 分支是什麼？為什麼有人說「分支是貼標籤」？它和 tag 有什麼不同？
  - `git branch`、`git switch`、`git checkout` 各做什麼？detached HEAD 是什麼？
  - 切換分支時，工作目錄、暫存區的內容會怎樣？帶著 unstaged、staged、untracked 的檔案切換會怎樣？什麼時候會被拒絕？怎麼處理（stash、`switch -m`）？
  - 合併的兩種結果：fast-forward 與三方合併（merge commit）。`--no-ff`、`--ff-only`。
  - 衝突：為什麼會發生、當下 git 多了哪些東西（衝突標記、Unmerged paths、暫存區的三份、`MERGE_HEAD`），VS Code 的 Merge Changes 對應什麼，怎麼解決或放棄。
  - 合併時工作目錄或暫存區有修改會怎樣。
  - 刪除分支刪掉了什麼。
  - git 歷史是一條線嗎？`git log --oneline` 為什麼看起來像一條線？
- 不在範圍：
  - 遠端分支、push 分支、PR、平台上的 squash merge 按鈕：需求方決定完全不提。
  - rebase、squash、cherry-pick、revert、reset、reflog：放在 `git-history`。
  - git worktree：需求方決定不談。
  - 合併策略的細節（octopus、ours、subtree）、`git mergetool` 的設定。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| git-switch | 官方文件 | https://git-scm.com/docs/git-switch | 切換分支、`-c`、`-m`、`--discard-changes`、`--detach` |
| git-checkout | 官方文件 | https://git-scm.com/docs/git-checkout | 切換規則、detached HEAD |
| git-branch | 官方文件 | https://git-scm.com/docs/git-branch | 建立不切換、`-d`／`-D`、`--merged`、`-v` |
| git-stash | 官方文件 | https://git-scm.com/docs/git-stash | stash 存什麼、`-u`、pop 衝突 |
| git-merge | 官方文件 | https://git-scm.com/docs/git-merge | 合併前檢查、fast-forward、TRUE MERGE、衝突呈現、解法、`--abort`、`--autostash`、`--squash` |
| git-status | 官方文件 | https://git-scm.com/docs/git-status | 短格式的衝突代碼 |
| git-log | 官方文件 | https://git-scm.com/docs/git-log | 預設排序、`--graph`、`--first-parent` |
| git-gc | 官方文件 | https://git-scm.com/docs/git-gc | 沒有指標指到的 commit 何時清掉 |
| gitglossary | 官方文件 | https://git-scm.com/docs/gitglossary | branch、head、HEAD、detached HEAD、ref、tag、parent、reachable 的定義 |
| BreakingChanges | 官方文件 | https://git-scm.com/docs/BreakingChanges | Git 3.0 的預設值變更 |
| Pro Git 3.1 Branches in a Nutshell | 官方文件 | https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell | 「輕量、會移動的指標」、41 bytes、HEAD |
| VS Code：Merge conflicts | 官方文件 | https://code.visualstudio.com/docs/sourcecontrol/merge-conflicts | Merge Changes 區、Accept Current／Incoming／Both、三方合併編輯器 |
| VS Code：Source Control overview | 官方文件 | https://code.visualstudio.com/docs/sourcecontrol/overview | Changes、Staged Changes |
| Microsoft Learn：Git FAQs | 官方文件（Microsoft） | https://learn.microsoft.com/azure/devops/repos/git/howto | 把編輯器改成記事本 |
| Git for Windows 安裝程式原始碼 | 社群專案（官方 repo） | https://github.com/git-for-windows/build-extra/blob/main/installer/install.iss | 預設編輯器 |
| 劇本腳本 | 內部 | [`story.ps1`](story.ps1) | 實際執行，取得畫面上的輸出與 commit ID |

## 3. 事實查核

畫面和講稿會出現的指令行為、版本號、工具限制。「實測」指 `story.ps1` 在本機 Git 2.56.0.windows.4 的執行結果。

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 版本 | 本機 `git version 2.56.0.windows.4`。git-scm.com 文件對應 2.56（git-branch、git-stash、gitglossary、git-log 最後更新於 2.56.0；git-switch、git-checkout 2.55.0；git-merge 2.54.0；git-status 2.53.0，之後到 2.56.0 都是 no changes） | 實測；各文件頁的版本表 | 2026-11-07 |
| 分支是什麼 | Pro Git："A branch in Git is simply a lightweight movable pointer to one of these commits."、"Creating a new branch is as quick and simple as writing 41 bytes to a file (40 characters and a newline)." 實測：`.git\refs\heads\feature\csv` 41 bytes，內容是 `bf83e48c…`；名稱裡的 `/` 變成資料夾 `refs\heads\feature\` | Pro Git 3.1；實測 | 2026-11-07 |
| branch 的定義 | gitglossary："The tip of the branch is referenced by a branch head, which moves forward as additional development is done on the branch." | gitglossary | 2026-11-07 |
| HEAD | gitglossary："The current branch."；Pro Git："It keeps a special pointer called HEAD." 實測：`.git\HEAD` 內容是 `ref: refs/heads/main`，switch 之後變成 `ref: refs/heads/feature/csv` | gitglossary；Pro Git；實測 | 2026-11-07 |
| ref | gitglossary："A name that points to an object name or another ref (the latter is called a symbolic ref)." HEAD 就是 symbolic ref | gitglossary | 2026-11-07 |
| commit 記著父 commit | gitglossary parent："A commit object contains a (possibly empty) list of the logical predecessor(s) in the line of development, i.e. its parents." 實測 `git cat-file -p HEAD`：一般 commit 一行 `parent`，merge commit 兩行 | gitglossary；實測 | 2026-11-07 |
| `git branch <name>` | "this will create the new branch, but it will not switch the working tree to it; use git switch <new-branch> to switch to the new branch." | git-branch | 2026-11-07 |
| git switch | 文件已沒有 EXPERIMENTAL 警告。Pro Git："From Git version 2.23 onwards you can use git switch instead of git checkout." `-c`："Create a new branch named <new-branch> starting at <start-point> before switching to the branch." 實測 `Switched to branch 'feature/csv'`、`Switched to a new branch 'hotfix'` | git-switch；Pro Git；實測 | 2026-11-07 |
| 切換的規則 | switch："Switching branches does not require a clean index and working tree (i.e. no differences compared to HEAD). The operation is aborted however if the operation leads to loss of local changes, unless told otherwise with --discard-changes or --merge." checkout："The checkout will fail if there are uncommitted changes to any files where <branch> and your current commit have different content. Uncommitted changes will otherwise be kept." | git-switch；git-checkout | 2026-11-07 |
| 修改跟著走 | 實測：README.md 在兩個分支相同，staged＋unstaged（`MM README.md`）與未追蹤的 `notes.txt` 切換後都還在；切換時印出 `M	README.md` | 實測 | 2026-11-07 |
| 會被蓋掉時拒絕 | 實測：Program.cs 在兩個分支不同，unstaged 或 staged 都一樣被拒：`error: Your local changes to the following files would be overwritten by checkout:` … `Please commit your changes or stash them before you switch branches.` `Aborting`（用 switch 也寫 "by checkout"） | 實測 | 2026-11-07 |
| 未追蹤的同名檔 | 實測：main 上有未追蹤的 `CsvExporter.cs`，切到 feature/csv（有追蹤這個檔）：`error: The following untracked working tree files would be overwritten by checkout:` … `Please move or remove them before you switch branches.` | 實測 | 2026-11-07 |
| `switch -m` | "the conflicting local changes are automatically stashed before the switch and reapplied afterwards." 實測：`Applied autostash.`、`Switched to branch 'main'`、`The following paths have local changes:` | git-switch；實測 | 2026-11-07 |
| `--discard-changes` | "Proceed even if the index or the working tree differs from HEAD. Both the index and working tree are restored to match the switching target."；`-f` 是它的別名 | git-switch | 2026-11-07 |
| stash | "record the current state of the working directory and the index, but want to go back to a clean working directory." `-u`："all untracked files are also stashed"（不加就不含未追蹤檔）。pop 衝突時 "it is not removed from the stash list." 實測：`Saved working directory and index state WIP on feature/csv: c67aad7 匯出 CSV`、`stash@{0}: WIP on …`、pop 後 `Dropped refs/stash@{0} (…)` | git-stash；實測 | 2026-11-07 |
| detached HEAD | checkout："It means simply that HEAD refers to a specific commit, as opposed to referring to a named branch." 實測：`.git\HEAD` 直接是完整 ID；`git status` 顯示 `HEAD detached at 8cbab6c`；在這裡 commit 後切走：`Warning: you are leaving 1 commit behind, not connected to any of your branches`；`git checkout 8cbab6c` 印出 `You are in 'detached HEAD' state.` 的說明 | git-checkout；實測 | 2026-11-07 |
| tag | gitglossary："A ref under refs/tags/ namespace that points to an object of an arbitrary type … In contrast to a head, a tag is not updated by the commit command." 實測：`.git\refs\tags\v1.0` 內容是 commit ID；`git log --decorate` 顯示 `(tag: v1.0, main)` | gitglossary；實測 | 2026-11-07 |
| Git 3.0 | BreakingChanges："There is no planned release date"；新 repo 預設分支 `main`、ref 儲存格式由 "files" 改成 "reftable"、雜湊由 "sha1" 改成 "sha256"；checkout、switch、restore："all three commands will stay." | BreakingChanges | 2026-11-07 |
| fast-forward | git-merge："Often the current branch head is an ancestor of the named commit."；gitglossary："a special type of merge where you have a revision and you are "merging" another branch's changes that happen to be a descendant of what you have." 實測：`Updating bf83e48..9511e00` `Fast-forward`，沒有新 commit | git-merge；gitglossary；實測 | 2026-11-07 |
| 三方合併 | 預設策略 `ort`："This is the default merge strategy when pulling or merging one branch."；`recursive`："This is now a synonym for ort." 實測：`Auto-merging Program.cs` `Merge made by the 'ort' strategy.`，merge commit `8d752af` 有兩個 parent（`9511e00`、`c67aad7`），訊息 `Merge branch 'feature/csv'` | git-merge；實測 | 2026-11-07 |
| 自動合併的條件 | 實測：hotfix 改第 1 行、feature/csv 改第 4 行（中間隔兩行）→ 自動合併；hotfix 改第 4 行 → 衝突 | 實測 | 2026-11-07 |
| 合併訊息的編輯器 | 非 fast-forward 的 merge 預設會打開編輯器。git-merge `--edit`："Invoke an editor before committing successful mechanical merge"；"The --no-edit option can be used to accept the auto-generated message (this is generally discouraged)."；"Older scripts may depend on the historical behaviour of not allowing the user to edit the merge log message."，這些腳本要設 `GIT_MERGE_AUTOEDIT=no`。實測（`--edit`）內容：`Merge branch 'feature/csv'`、`# Please enter a commit message to explain why this merge is necessary,` … `# Lines starting with '#' will be ignored, and an empty message aborts` `# the commit.` | 實測 | 2026-11-07 |
| 合併時輸出與編輯器的先後 | 實測（`GIT_EDITOR` 換成印一行標記的指令）：`Auto-merging Program.cs` → 編輯器打開 → 關掉之後才印 `Merge made by the 'ort' strategy.` 與 diffstat。14 段的畫面照這個順序：第 1 步只印 Auto-merging，第 3 步關掉編輯器後才印其餘輸出 | 實測 | 2026-11-07 |
| Git for Windows 的預設編輯器 | 安裝程式預設選 Vim（`CbbEditor.ItemIndex:=GE_VIM`），頁面說明："This will leave the 'core.editor' option unset, which will make Git fall back to the 'EDITOR' environment variable." 其他選項有 Nano、Notepad++、VS Code、Notepad 等；選擇寫進 system 設定（`git config --system`）。改成記事本：`git config --global core.editor notepad`。Microsoft Learn 的 Git FAQ："Git for Windows makes it easy to set Notepad as the editor"（範例是 `git config core.editor notepad`） | build-extra `installer/install.iss`（main 分支）；[Microsoft Learn：Git FAQs](https://learn.microsoft.com/azure/devops/repos/git/howto) | 2026-11-07 |
| `--no-ff`／`--ff-only` | `--no-ff`："create a merge commit in all cases, even when the merge could instead be resolved as a fast-forward."；`--ff-only`："When not possible, refuse to merge and exit with a non-zero status." 實測：分岔時 `--ff-only` 印出 `hint: Diverging branches can't be fast-forwarded` … `fatal: Not possible to fast-forward, aborting.`；`--no-ff` 產生 `Merge branch 'hotfix'` | git-merge；實測 | 2026-11-07 |
| 衝突時 git 做的事 | git-merge TRUE MERGE："The HEAD pointer stays the same."、"The MERGE_HEAD ref is set to point to the other branch head."、"Paths that merged cleanly are updated both in the index file and in your working tree."、"stage 1 stores the version from the common ancestor, stage 2 from HEAD, and stage 3 from MERGE_HEAD"、工作目錄出現衝突標記 | git-merge | 2026-11-07 |
| 衝突的實際樣子 | 實測：`CONFLICT (content): Merge conflict in Program.cs`、`Automatic merge failed; fix conflicts and then commit the result.`；`git ls-files -s` 同一個 Program.cs 有 stage 1、2、3；`.git\MERGE_HEAD` 內容是 `c67aad7…`；`.git\MERGE_MSG` 是 `Merge branch 'feature/csv'` 加 `# Conflicts:` `#	Program.cs`；`git show :1:`／`:2:`／`:3:` 分別印出共同祖先、HEAD、feature/csv 的版本 | 實測 | 2026-11-07 |
| 衝突標記 | git-merge："The part before the ======= is typically your side, and the part afterwards is typically their side." 實測標籤是 `<<<<<<< HEAD` 與 `>>>>>>> feature/csv`；設 `merge.conflictStyle=zdiff3` 多一段 `||||||| bf83e48`（共同祖先的內容）。zdiff3 "removes matching lines on the two sides from the conflict region"，這個例子和 diff3 一樣 | git-merge；實測 | 2026-11-07 |
| status 的衝突狀態 | git-status 短格式 `UU` = "unmerged, both modified"。實測長格式：`You have unmerged paths.`、`Unmerged paths:`、`both modified:   Program.cs`，已合併好的檔案在 `Changes to be committed`；`git add` 之後：`All conflicts fixed but you are still merging.`，`UU` 變成 `M ` | git-status；實測 | 2026-11-07 |
| 解決或放棄 | git-merge："Edit the files into shape and git add them to the index. Use git commit or git merge --continue to seal the deal."；`git merge --abort` 回到合併前；`git diff` 在衝突時 "will show a three-way diff"（實測 `diff --cc`） | git-merge；實測 | 2026-11-07 |
| 解完衝突的 commit | git-commit `--no-edit`："Use the selected commit message without launching an editor."（不加就會開編輯器）。實測：`git commit` 呼叫了編輯器（劇本把 `GIT_EDITOR` 換成複製檔案的指令，檔案有被複製出來），內容是 `Merge branch 'feature/csv'`、`# Conflicts:`、`# It looks like you may be committing a merge.` 等；存檔後 `[main ce31ad1] Merge branch 'feature/csv'` | 實測 | 2026-11-07 |
| VS Code | "Files with conflicts appear in the Source Control view under a Merge Changes section."；編輯器內的動作：Accept Current Change、Accept Incoming Change、Accept Both Changes、Compare Changes；Current 是 "The checked-out target branch."，Incoming 是 "The branch being merged into it."；rebase 時 "'ours' is the new base and 'theirs' is your replayed work"；三方合併編輯器有 Incoming、Current、Result 三個窗格，Complete Merge 只 stage 該檔案、不會完成整個合併 | VS Code merge-conflicts | 2026-11-07 |
| 合併時有未提交的修改 | git-merge："git pull and git merge will stop without doing anything when local uncommitted changes overlap with files that git pull/git merge may need to update."、"will also abort if there are any changes registered in the index relative to the HEAD commit."。實測三種：暫存區有 README.md（合併根本不會動到它）→ `error: Your local changes to the following files would be overwritten by merge:` `Merge with strategy ort failed.`；Program.cs 有 unstaged 修改 → 同一句加上 `Please commit your changes or stash them before you merge.` `Aborting`；只有 README.md 的 unstaged 修改 → 合併成功，修改還在（` M README.md`） | git-merge；實測 | 2026-11-07 |
| `--abort` 的限制、`--autostash` | "if there were uncommitted changes when the merge started … git merge --abort will in some cases be unable to reconstruct the original (pre-merge) changes."、"It is therefore recommended to always commit or stash your changes before running git merge."；`--autostash`："Automatically create a temporary stash entry before the operation begins … and apply it after the operation ends." | git-merge | 2026-11-07 |
| 刪除分支 | `-d`："The branch must be fully merged in its upstream branch, or in HEAD if no upstream was set"；`-D`："Shortcut for --delete --force."；`--merged`："Only list branches whose tips are reachable from <commit> (HEAD if not specified)." 實測：`Deleted branch feature/csv (was c67aad7).`；沒合併的：`error: the branch 'experiment' is not fully merged` 與 `hint: If you are sure you want to delete it, run 'git branch -D experiment'` | git-branch；實測 | 2026-11-07 |
| 沒有指標指到的 commit | gitglossary unreachable object："An object which is not reachable from a branch, tag, or any other reference." 預設 `gc.reflogExpireUnreachable` 30 天、`gc.reflogExpire` 90 天、`gc.pruneExpire` 2 週，之後才可能被 `git gc` 清掉 | gitglossary；git-gc | 2026-11-07 |
| 歷史的形狀 | gitglossary commit："the entire history of a project is represented as a set of interrelated commits."；git-log："The output is given in reverse chronological order by default."；`--graph` 預設帶 `--topo-order`；`--first-parent` 遇到 merge commit 只走第一個 parent。實測：`git log --oneline` 把 `9511e00`（main）和 `c67aad7`、`351509d`（feature/csv）排成一列；`--graph` 顯示分岔與合併；`--first-parent` 只剩 main 這條 | gitglossary；git-log；實測 | 2026-11-07 |

## 4. 發現與筆記

- 計畫原本從 git-basics 的三個 commit 直接分岔。可是那時的 `Program.cs` 只有兩行，hotfix 改第 1 行、feature 改第 2 行是相鄰的修改，git 會判成衝突，做不出「改不同行就自動合併」的對照。所以在分岔前加一個 commit「顯示合計」（`bf83e48`），把檔案變成四行，hotfix 和 feature 的修改中間隔兩行。
- 暫存區只要和 HEAD 不同，merge 就拒絕，即使那個檔案合併根本不會動到，比 switch 嚴格。這時的錯誤訊息不會出現 "Please commit your changes or stash them"，只有 `Merge with strategy ort failed.`。
- 用 `git switch` 被拒時，錯誤訊息寫的還是 "would be overwritten by checkout"，畫面照實際文字呈現，講稿說明。
- `git checkout --conflict=diff3` 重建的衝突標記，標籤是 `ours`、`theirs`、`base`，和實際合併（`HEAD`、`feature/csv`、`bf83e48`）不同。劇本改用 `git -c merge.conflictStyle=zdiff3 merge` 取得真實樣子。
- 這個工作階段的環境變數 `GIT_EDITOR` 是 `true`，看不到編輯器那一步。劇本用 `WithEditor` 把 `GIT_EDITOR` 換成「複製一份出來」，錄下 git 交給編輯器的內容。merge 錄的時候加 `--edit`，確定會走到編輯器這一步；畫面上打的是 `git merge feature/csv`，在終端機裡預設就會開編輯器（見第 3 節）。
- 解完衝突的 commit 走編輯器時，`#` 開頭的行會被刪掉，ID 是 `ce31ad1`。用 `--no-edit` 時，`# Conflicts:` 那幾行會留在訊息裡，ID 也不同，所以劇本用編輯器的路徑。
- detached HEAD 時，`.git\HEAD` 裡是 40 字元的完整 ID，不是 `ref:`。這個對照可以直接放在畫面上。
- 切換時印出的 `M	README.md` 只列追蹤中的檔案，未追蹤的 `notes.txt` 不會列出，但一樣留著。
- `git log --oneline` 的順序取決於時間：hotfix（14:00）排在 feature 的兩個 commit（10:00、11:00）上面，看起來像同一條線上的前後關係。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節（都是網頁，沒有需要放進 `sources/` 的檔案）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」。Git for Windows 安裝程式只讀了 main 分支的原始碼，寫入 `core.editor` 的細節是工具摘要，只影響講稿的一句提示，已註明來源

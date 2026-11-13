# Git 改寫與還原 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `git-history` |
| 狀態 | v1 完成（尚未發佈） |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/git-history/index.html` |
| 線上版本 | （發佈後填入） |
| 最後更新 | 2026-11-07 |

## 1. 目標

看完之後，觀眾知道 commit 不會被修改：rebase、squash、cherry-pick、revert 是「做出新的 commit」，reset 是「把指標往回撥」。能依情況選對指令，分得清 reset 三種模式各蓋掉哪些區域；做錯時知道用 reflog 找回來。

## 2. 受眾

- 對象：功能工程師，看過 `git-basics` 與 `git-branch`（或會 commit、建立與切換分支、merge）。
- 可以預設會的：三區、commit、分支是指向 commit 的指標、HEAD、fast-forward 與三方合併、衝突標記。
- 不能預設會的：rebase、squash、cherry-pick、revert、reset、reflog；Vim 的操作。

## 3. 形式

- 類型：互動式網頁簡報（動畫為主、文字少，可自動播放）
- 規模：17 段、48 步，自動播放約 7 分鐘
- 講稿：每段附講稿（`N` 鍵開啟）
- 主題：`mochi`（和 git-basics、git-branch 相同）
- 其他輸出：無

## 4. 主軸範例

延續 `C:\dev\ReportTool`，只有 A 一個人，全部在本機。

**起點**
- git-basics 的三個 commit 加上「顯示合計」`bf83e48`，和 git-branch 的起點相同。
- A 在 feature/pdf 做了四個 commit；同時 main 往前一個 commit「更新說明」。

```
                                      43c129c ─ fb48b26 ─ 47a1089 ─ 390d7c1   feature/pdf
                                     /
cf41077 ─ 8cbab6c ─ 92d47fe ─ bf83e48 ─ b6575d6                                main
```

- feature/pdf：`43c129c` 新增 PdfExporter（有錯字 `Totl`）、`fb48b26` 修正錯字、`47a1089` 匯出 PDF（`Program.cs` 最後加一行 `PdfExporter.Save(total);`）、`390d7c1` 合計加上千分位（第 3 行改成 `{total:N0}`）
- main：`b6575d6` 更新說明（README 加一行）

**每段的情境**

每段都從這個起點示範，劇本在幕後撥回，ID 是 `story.ps1` 實跑的結果。

| 段 | 指令 | 結果 |
|---|---|---|
| 01 | `git commit --amend -m "更新 README"` | `b6575d6` → 新 commit `2b0f7f2`，舊的還在 reflog |
| 02、03 | `git rebase main`，再 `git merge feature/pdf` | 新 ID `4e69cf8`、`0fff0a8`、`84e5847`、`3d9a76d`；main fast-forward 到 `3d9a76d` |
| 04 | 重來：main 的 commit 改成 `eff84ea`「合計加上單位」（第 3 行 `{total} 元`），再 rebase | 第 4 個 commit 衝突；解成 `{total:N0} 元`，新 ID 最後是 `fb1990a` |
| 05 | `git merge --squash feature/pdf`、`git commit` | `b85103d` 匯出 PDF 報表 |
| 06 | `git rebase -i bf83e48`，第二行改成 fixup | `1ba9a8c`、`f539ebe`、`ae4325b` |
| 07 | `git cherry-pick -x 390d7c1` | main 上的 `6c46e46` |
| 08 | main 上 `2fbf02b`「合計先寫死成 0」，`git revert --no-edit HEAD` | `5bd6a5b` Revert "合計先寫死成 0" |
| 09～12 | 接著 `02c6c40` 實驗一（README）、`0b7452b` 實驗二（Program.cs 第 1 行），`git reset` 退兩格 | 回到 `5bd6a5b`；12 段用 `HEAD@{1}` 找回 `0b7452b` |

## 5. 大綱

畫面沿用 git-branch 的「分支地圖」：
- 左邊是工作目錄（檔案總管）與暫存區，右邊的 `.git` 框放橫向 commit 圖，貼紙是分支、圖釘是 HEAD，終端機在下排。
- 新的視覺：被取代的舊 commit 變成半透明的「虛影」，表示還在、但沒有指標指到。

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題「Git 改寫與還原」；節點被複製到新位置、舊的變淡，貼紙往回撥；操作提示 | 1 |
| 01 | 一 · 開始之前 | commit 不會被改 | commit 的 ID 由內容、parent、作者、時間算出；`git commit --amend -m "更新 README"`：不是改掉 `b6575d6`，而是做出 `2b0f7f2`、main 貼紙移過去，舊節點變成虛影（`git reflog` 兩個都在）。「改寫歷史」＝做新的 commit＋移動貼紙 | 3 |
| 02 | 二 · 整理分支 | rebase：搬到新的起點 | 起點的圖；`git rebase main`：HEAD 先分離到 main 的頂端，四個 commit 依序複製到後面（`Rebasing (1/4)`…），新 ID 解碼；feature/pdf 貼紙跳到新的頂端，舊的四個變虛影（ORIG_HEAD）；作者時間不變，commit 時間是重做的時間 | 4 |
| 03 | 二 | rebase 之後再合併 | `git switch main`、`git merge feature/pdf`：Fast-forward，main 滑到 `3d9a76d`，`--graph` 是一條線；和三方合併的形狀並排對照 | 2 |
| 04 | 二 | rebase 衝突 | 同一個情境重來：main 的 commit 改的是合計那一行（`eff84ea`）；重做到第 4 個時停下：CONFLICT、`could not apply 390d7c1`；標記裡 `HEAD` 是 main 那邊，`>>>>>>> 390d7c1` 是自己的 commit（ours/theirs 對調，VS Code 的 Current 也變成 main）；`git add` → `git rebase --continue`，或 `--skip`、`--abort`。畫面一行字：已經 push 給別人的 commit 不要 rebase | 4 |
| 05 | 二 | merge --squash | `git merge --squash feature/pdf`：四個 commit 的變更一起進暫存區，HEAD、main 不動，沒有 MERGE_HEAD；`git commit`：記事本風格的編輯器跳出 `Squashed commit of the following:`（講稿：預設是 Vim，建議 `git config --global core.editor notepad`），改成「匯出 PDF 報表」；新節點 `b85103d` 只有一個 parent；`git branch -d feature/pdf` 被拒（not fully merged），要用 `-D` | 4 |
| 06 | 二 | rebase -i：整理自己的 commit | `git rebase -i bf83e48`：同一個編輯器視窗裡是待辦清單（四行 pick）；第二行改成 `fixup`：「修正錯字」併進「新增 PdfExporter」，剩三個新節點；squash 會合併訊息，fixup 只留前一個的訊息 | 3 |
| 07 | 二 | cherry-pick：只拿一個 commit | main 現在就要「合計加上千分位」，但 feature/pdf 還沒做完；`git cherry-pick -x 390d7c1`：那個節點的變更複製一份飛到 main 後面，新 ID `6c46e46`，原本的還在 feature/pdf；`-x` 在訊息加上來源 | 3 |
| 08 | 三 · 後悔藥 | revert：用新的 commit 抵銷 | main 上不小心 commit 了 `var total = 0;`（`2fbf02b`）；`git revert --no-edit HEAD`：新節點 `5bd6a5b` 帶著相反的變更（0 → 42），兩個都留在歷史，歷史只往前加。merge commit 要用 `-m 1` 指定保留哪一邊 | 4 |
| 09 | 三 | reset：把貼紙往回撥 | 兩個實驗 commit（`02c6c40`、`0b7452b`）；`git reset HEAD~2`：帶著圖釘的 main 貼紙往回滑兩格，兩個節點變虛影；commit 沒有被刪 | 2 |
| 10 | 三 | --soft、--mixed、--hard | 三區地圖，同一個起點做三次：`--soft` 只移動貼紙，兩個 commit 的變更留在暫存區（`M `）；`--mixed`（預設）也重設暫存區，變更退回工作目錄（` M`，`Unstaged changes after reset:`）；`--hard` 連工作目錄一起蓋掉（`HEAD is now at …`，status 空白） | 4 |
| 11 | 三 | --hard 的代價 | csproj 有沒 commit 的修改、`todo.txt` 未追蹤；`git reset --hard HEAD~2`：csproj 的修改消失、沒有任何備份（紅色），`todo.txt` 留著；下 `--hard` 前先看 `git status` | 2 |
| 12 | 三 | reflog 與 ORIG_HEAD | `git reflog`：HEAD 每次移動的紀錄；`git reset --hard HEAD@{1}`：貼紙回到實驗二，虛影亮回來；ORIG_HEAD 也記著上一個位置；沒有指標指到的 commit 預設保留 30 天（reflog 90 天），之後才會被 gc 清掉 | 3 |
| 13 | 三 | 該用哪一個 | 只在自己電腦上的 commit：reset、rebase、squash 都可以；已經 push 給別人的：revert（只往前加）。整理分支的三種形狀並排：merge 保留分岔、rebase＋fast-forward 是一條線（新 ID）、squash 併成一個 | 3 |
| 14 | 收尾 | 再看一次「一條線」 | `git log --oneline --graph`：merge 留下分岔，rebase、squash 得到一條線；舊的節點還在 reflog。歷史本質是圖，要不要拉成一條線是團隊的選擇 | 2 |
| 15 | 收尾 | 指令地圖 | rebase、merge --squash、rebase -i、cherry-pick、revert、reset、reflog 各自是新增 commit、移動指標，還是蓋掉暫存區、工作目錄 | 2 |
| 16 | 收尾 | 三句話帶走 | commit 不會被改，改寫就是做新的、移動貼紙；revert 往前加、reset 往回撥；做錯了先看 reflog | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 份量 | 從分支主題拆出來的第二份，接在 `git-branch` 之後 | 需求方決定拆成兩份 |
| 遠端 | 沒有遠端的畫面與段落；只在 04、13 段用一行字和講稿說「已經 push 給別人的 commit 不要 rebase、reset，用 revert」 | 需求方決定完全不提遠端；但 revert 與 reset 的選擇、rebase 的規則都建立在「分享」上，少了這句會教錯 |
| 風格 | 主題 `mochi`，分支地圖與元件延續 git-branch（從已完成的簡報複製程式，不跨主題引用） | 需求方要求承襲同樣的風格 |
| 舊 commit 的畫法 | 半透明的虛影，不是消失 | 回答「單向累加」：改寫不會刪掉 commit，reflog 找得到 |
| 每段的起點 | 都從同一個起點（main `b6575d6`、feature/pdf `390d7c1`）示範，劇本在幕後撥回 | 每個指令只看自己的效果，不必記前一段做了什麼 |
| 衝突 | 04 段用「同一個情境重來」，只換 main 那個 commit 改的那一行 | 和 git-branch 的衝突段同樣手法 |
| 編輯器 | 05 段第一次跳出編輯器時畫出記事本風格的視窗，講稿提醒預設是 Vim；06 段的待辦清單用同一個視窗；08 段的 revert 用 `--no-edit` | Git for Windows 預設 Vim；本份第一次開編輯器的是 squash 之後的 commit |
| 不講的選項 | `reset --merge`、`--keep`、`rebase --onto`、`rebase -i` 的 edit、exec、drop | 初學者用不到，留在講稿外 |

## 7. 待辦與後續

- [x] 需求方決定拆成兩份、完全不提遠端（2026-11-07）
- [x] 劇本實跑，取得畫面用的輸出與 commit ID（[`story.ps1`](story.ps1)，2026-11-07）
- [x] 需求方確認大綱（2026-11-07）
- [x] 先完成 git-branch（本份沿用它的分支地圖與動畫元件，2026-11-07）
- [x] 需求方要求直接做完，不做樣張；全部 17 段（2026-11-07）
- [x] 製作後跑 `check-deck`（含 `--reduced`），看總覽圖（2026-11-07）
- [ ] 發佈到 claude.ai Artifact，更新 README 主題索引與入口頁

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-11-07 | 完成全部 17 段、48 步，自動播放約 7 分鐘。沿用 git-branch 的分支地圖與動畫引擎，新增 amend、rebase 重做（舊 commit 留成虛影、ORIG_HEAD）、rebase 衝突、merge --squash、rebase -i 原地整理、cherry-pick、revert、reset 三種模式、reflog 的動畫；14 段改成並排三種整理方式的實際 `--graph` 輸出（劇本補跑 merge，得到 eeb3087）；08 段多 1 步。逐段看過畫面，量過每一步的動畫都在自動播放時間內；`check-deck`（含 `--reduced`）通過。尚未發佈 | 需求方要求直接做完 |

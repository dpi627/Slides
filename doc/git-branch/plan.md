# Git 分支與合併 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `git-branch` |
| 狀態 | v2 完成（尚未發佈） |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/git-branch/index.html` |
| 線上版本 | （發佈後填入） |
| 最後更新 | 2026-11-07 |

## 1. 目標

看完之後，觀眾知道分支只是指向 commit 的指標，能想像 `git branch`、`git switch`、`git merge` 時 commit、指標、工作目錄、暫存區各自怎麼變。遇到切換被拒、合併衝突時，看得懂 git 給的訊息，知道下一步該做什麼。

## 2. 受眾

- 對象：功能工程師，看過 `git-basics`（或會 add、commit、log），但沒用過分支。
- 可以預設會的：工作目錄、暫存區、本機儲存庫三區；`git add`、`git commit`、`git status`、`git log --oneline`；commit ID；`main` 是指向 commit 的指標（git-basics 第 08 段起）。
- 不能預設會的：分支、HEAD、合併、衝突標記；Vim 的操作；遠端分支。

## 3. 形式

- 類型：互動式網頁簡報（動畫為主、文字少，可自動播放）
- 規模：25 段、77 步，自動播放約 12 分鐘
- 講稿：每段附講稿（`N` 鍵開啟）
- 主題：`mochi`（和 git-basics 相同：奶油底、可可色文字、覆盆子色強調、圓潤線條，元件接近 Windows，不擬人化）
- 其他輸出：無

## 4. 主軸範例

延續 git-basics 的 `C:\dev\ReportTool`（.NET 主控台程式），只有 A 一個人，全部在本機。

**起點**
- 前三個 commit 和 git-basics 完全相同：`cf41077` 第一版、`8cbab6c` 輸出完成訊息、`92d47fe` 忽略 bin 與 obj。
- 加上一個 commit `bf83e48`「顯示合計」，`Program.cs` 變成四行。之後 hotfix 改第 1 行、feature/csv 改第 4 行，中間隔兩行，才能自動合併（見 research.md 第 4 節）。
- `v1.0` 打在 `bf83e48`，代表已交給客戶的版本。

**commit 圖**（`story.ps1` 實跑的 ID）

```
                                   351509d ─ c67aad7           feature/csv
                                  /                 \
cf41077 ─ 8cbab6c ─ 92d47fe ─ bf83e48 ── 9511e00 ── 8d752af    main
                              v1.0
```

- feature/csv：`351509d` 新增 CsvExporter、`c67aad7` 匯出 CSV
- main：`9511e00` 開始訊息加上時間（hotfix 合併進來是 fast-forward）、`8d752af` Merge branch 'feature/csv'

- 衝突版（16～19 段，同一個情境重來）：hotfix 改成 `fe7e037`「完成訊息加上時間」，改的是第 4 行。合併 feature/csv 時衝突，解完是 `ce31ad1`。
- 其他：detached HEAD 的試驗 commit `69f05c7`（08 段）；`--no-ff` 示範 `5a98eb8`（15 段）；沒合併就刪的 `experiment` `1720aee`（21 段）。

**Program.cs 的各個版本**

| 版本 | 內容 |
|---|---|
| `bf83e48`（分岔點） | `Console.WriteLine("Report start");`／`var total = 42;`／`Console.WriteLine($"Total: {total}");`／`Console.WriteLine("Report done");` |
| `c67aad7` feature/csv | 第 4 行換成 `CsvExporter.Save(total);` 與 `Console.WriteLine("Report done: report.csv");` |
| `9511e00` hotfix | 第 1 行換成 `Console.WriteLine($"Report start {DateTime.Now:HH:mm}");` |
| `fe7e037` hotfix（衝突版） | 第 4 行換成 `Console.WriteLine($"Report done {DateTime.Now:HH:mm}");` |
| `ce31ad1` 解完衝突 | `CsvExporter.Save(total);`／`Console.WriteLine($"Report done {DateTime.Now:HH:mm}: report.csv");` |

`CsvExporter.cs` 只在 feature/csv：五行的 `static class CsvExporter`，`Save(int total)` 寫出 `report.csv`。

## 5. 大綱

貫穿全場的畫面是「分支地圖」：
- 左邊是工作目錄（檔案總管視窗）與它下方的暫存區。
- 右邊的 `.git` 框放 commit 圖：由左往右是時間，圓角節點標 7 碼 ID，連線指回 parent。
- 分支畫成彩色圓角貼紙：main 覆盆子、feature/csv 藍、hotfix 橘。HEAD 畫成釘在貼紙上的圖釘，tag 畫成釘死的吊牌。
- 終端機佔下排。

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題「Git 分支與合併」；一條線分岔又合起來的 commit 圖，貼紙在節點間滑動；操作提示 | 1 |
| 01 | 一 · 分支是什麼 | 為什麼要分支 | main 上是已交給客戶的版本；A 要做好幾天的「匯出 CSV」；客戶又要「開始訊息加上時間」今天就要。都在 main 上改，做一半的 CSV 會跟著交出去；分成兩條工作線 | 3 |
| 02 | 一 | commit 串成歷史 | 四個節點，每個拉一條線指回上一個（parent）；`git cat-file -p HEAD` 的 tree、parent、author；main 貼紙在 `bf83e48` | 2 |
| 03 | 一 | 分支是會移動的貼紙 | `git branch feature/csv`：藍色貼紙貼上同一個節點，檔案總管完全不變；打開 `.git\refs\heads`：`main`、`feature\csv`，記事本裡只有一行 ID（41 bytes）。講稿：Git 3.0 新 repo 改用 reftable 與 SHA-256，檔案配置不同，指標的概念不變 | 3 |
| 04 | 一 | HEAD 與 git switch | `.git\HEAD` 是 `ref: refs/heads/main`，圖釘釘在 main；`git branch` 的 `*`；`git switch feature/csv`：圖釘跳到 feature/csv，HEAD 檔案內容跟著變；工作目錄不變（同一個 commit） | 3 |
| 05 | 一 | 在分支上 commit | 新增 `CsvExporter.cs` → add → commit `351509d`：節點長出來，只有帶著圖釘的 feature/csv 跟上，main 留在原地；再改 `Program.cs` commit `c67aad7`；`git log --oneline --graph --all` | 3 |
| 06 | 一 | 切換分支 = 工作目錄換內容 | `git switch main`：`CsvExporter.cs` 淡出，`Program.cs` 預覽從 5 行變回 4 行；切回 feature/csv 又出現。工作目錄就是 HEAD 指到的 commit 的樣子 | 3 |
| 07 | 一 | checkout、switch 與 restore | checkout 一個指令做兩件事（切分支、還原檔案），Git 2.23 拆成 switch 與 restore；對照 `checkout feature/csv`＝`switch feature/csv`、`checkout -b`＝`switch -c`、`checkout -- 檔案`＝`restore 檔案`；Git 3.0 三個都保留；Sourcetree 等工具的「切換分支」背後也是這個指令 | 2 |
| 08 | 一 | detached HEAD | `git switch --detach 8cbab6c`：圖釘離開貼紙、直接釘在節點上，`.git\HEAD` 變成完整 ID；在這裡 commit `69f05c7` 沒有貼紙跟著；切走時的 `Warning: you are leaving 1 commit behind`，節點變灰；要留下來就 `git switch -c` | 4 |
| 09 | 一 | tag 與分支 | 幫已交付的版本打上 tag：`git tag v1.0 main`，吊牌釘在 `bf83e48`，`refs\tags\v1.0` 一樣只有一行 ID；之後在 main 上 commit，貼紙跟著走、吊牌不動。「分支是貼標籤」說的就是指標，只是這張貼紙會跟著 commit 移動 | 2 |
| 10 | 二 · 帶著修改切換 | 修改跟著你走 | 在 feature/csv 改 `README.md`（add 之後再改，`MM`）、新增 `notes.txt`（`??`）；`git switch main`：修改留在工作目錄與暫存區、跟著過去（README.md 兩個分支相同）。工作目錄、暫存區不屬於任何分支 | 3 |
| 11 | 二 | 會被蓋掉時拒絕 | 改 `Program.cs`（兩個分支不同）→ `git switch main` 的 error，unstaged、staged 都一樣，Program.cs 閃紅框；main 上未追蹤的 `CsvExporter.cs` 擋住切到 feature/csv | 4 |
| 12 | 二 | 三種解法 | 先 commit；`git stash`：修改收進抽屜、工作目錄變乾淨，切過去再切回來，`git stash pop` 倒回來；`git switch -m`：自動 stash 再套回（`Applied autostash.`）；確定不要：`--discard-changes` | 5 |
| 13 | 三 · 合併 | hotfix 與 fast-forward | `git switch main`、`git switch -c hotfix`，改開始訊息、commit `9511e00`；`git switch main`、`git merge hotfix`：main 貼紙沿線滑到 `9511e00`（Fast-forward，沒有新節點）；`git branch -d hotfix` 撕掉貼紙 | 4 |
| 14 | 三 | 三方合併 | `git merge feature/csv`：兩條線往回找到共同祖先 `bf83e48`（merge base），三份 Program.cs 對照，第 1 行來自 main、第 4 行來自 feature/csv；記事本風格的編輯器跳出 `Merge branch 'feature/csv'`（講稿：預設是 Vim，建議 `git config --global core.editor notepad`）；新節點 `8d752af` 拉兩條線指向兩個 parent，main 貼紙移上去 | 4 |
| 15 | 三 | --no-ff 與 --ff-only | `--no-ff`：能 fast-forward 也做一個 merge commit，留下「這裡合併過」；`--ff-only`：分岔就拒絕（hint 與 `fatal: Not possible to fast-forward`） | 3 |
| 16 | 四 · 衝突 | 衝突發生 | 同一個情境重來：hotfix 改的是完成訊息（第 4 行，`fe7e037`）；`git merge feature/csv`：CONFLICT 訊息；HEAD、main 不動，`MERGE_HEAD` 指標出現在 `c67aad7`；Program.cs 掛上紅色 `UU`，CsvExporter.cs 已經進暫存區 | 3 |
| 17 | 四 | 衝突當下多了什麼 | 打開 Program.cs：`<<<<<<< HEAD`（目前分支）、`=======`、`>>>>>>> feature/csv`（合併進來的分支）依序標亮；`git status` 的 Unmerged paths、both modified；暫存區的 Program.cs 分成 1、2、3 三張（共同祖先、HEAD、MERGE_HEAD）；`.git` 多了 `MERGE_HEAD`、`MERGE_MSG` | 4 |
| 18 | 四 | 對照 VS Code | Windows 風格的編輯器小圖：原始檔控制的 Merge Changes（＝Unmerged paths）、Staged Changes、Changes；衝突區塊上方的 Accept Current Change｜Accept Incoming Change｜Accept Both Changes｜Compare Changes，Current＝HEAD、Incoming＝feature/csv；設 `merge.conflictStyle zdiff3` 多一段 `\|\|\|\|\|\|\| bf83e48` 共同祖先 | 3 |
| 19 | 四 | 解決衝突 | 編輯成兩邊都要的內容、刪掉標記；`git add Program.cs`：三張合成一張，`UU` 變 `M`（All conflicts fixed but you are still merging）；`git commit`（或 `git merge --continue`）→ 編輯器 → merge commit `ce31ad1`；或 `git merge --abort` 整個回到合併前 | 3 |
| 20 | 四 | 合併時有未提交的修改 | 回到 14 段的合併：暫存區有 README.md → 拒絕（暫存區必須和 HEAD 相同）；Program.cs 有修改（合併會動到）→ 拒絕；只有 README.md 的修改 → 合併成功、修改留著。但遇到衝突時 `--abort` 可能救不回這些修改 → 先 commit 或 stash，或加 `--autostash` | 4 |
| 21 | 收尾 | 刪除分支 | `git branch --merged`；`git branch -d feature/csv`：撕掉貼紙，commit 都還在（從 main 走得到）；沒合併的 `experiment`：`-d` 拒絕、`-D` 強制，commit 變成沒有指標指到，過一段時間才會被清掉 | 4 |
| 22 | 收尾 | 歷史是一條線嗎？ | 節點依時間收成一列（`git log --oneline`），連線消失，看起來像一條線；連線長回來、轉成直的 `git log --oneline --graph`。commit 只增不改（往前累加沒錯），但形狀是一張圖；`--first-parent` 只看 main 這條 | 3 |
| 23 | 收尾 | 指令地圖 | branch、switch、checkout、stash、merge、branch -d 各自動到什麼：貼紙、HEAD、工作目錄、暫存區；Sourcetree 的按鈕背後也是這些指令 | 2 |
| 24 | 收尾 | 三句話帶走 | 分支是會移動的貼紙；切換分支會換掉工作目錄；合併把兩條線接起來，兩邊改到同一處就是衝突 | 2 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 份量 | 分支相關內容拆成兩份：本份「分支與合併」，`git-history`「改寫與還原」（rebase、squash、cherry-pick、revert、reset） | 需求方決定（初估一份約 30 段太長） |
| 遠端 | 完全不提：沒有 push 分支、遠端分支、PR | 需求方決定 |
| 風格 | 主題 `mochi`，檔案總管、終端機、檔案圖示等元件延續 git-basics（從 `pub/git-basics/index.html` 複製程式，不跨主題引用） | 需求方要求承襲同樣的風格 |
| commit 圖 | 橫向（由左往右是時間），22 段再轉成 `git log` 的直向 | 分岔與合併在橫向最容易看出來；22 段順便回答「是不是一條線」 |
| 指標的畫法 | 分支畫成會移動的貼紙，HEAD 畫成圖釘，tag 畫成釘死的吊牌；用語寫「指標（ref）」，不稱為「標籤」 | 回答「分支是貼標籤」的說法；git 的「標籤」是 tag，用語延續 git-basics |
| 起點 | git-basics 的三個 commit（ID 相同）加上「顯示合計」 | ID 延續上一份；四行的 Program.cs 才做得出「改不同行就自動合併」 |
| 人物 | 只有 A | 不提遠端，就不需要第二個人；代稱延續 git-basics |
| 衝突 | 同一個情境重來一次，只換 hotfix 改的那一行 | 圖的形狀完全一樣，觀眾只需要注意「兩邊改到同一行」 |
| VS Code | 18 段畫一張 Windows 風格的編輯器小圖，只放面板名稱與按鈕文字，不放產品 logo | 需求方選擇；需求方提到的 "merge changes" 是 VS Code 的 Merge Changes 區 |
| 編輯器 | 14 段第一次跳出編輯器時畫出記事本風格的視窗，講稿提醒預設是 Vim、建議改成 notepad；之後的畫面不再開編輯器（19 段的 commit 只閃一下） | Git for Windows 預設 Vim，初學者常卡在這一步 |
| 錯誤訊息 | 照實際文字呈現，包括 switch 被拒時寫的 "overwritten by checkout" | 觀眾實際操作時看到的就是這些文字 |

## 7. 待辦與後續

- [x] 需求方決定拆成兩份、完全不提遠端、衝突段對照 VS Code（2026-11-07）
- [x] 劇本實跑，取得畫面用的輸出與 commit ID（[`story.ps1`](story.ps1)，2026-11-07）
- [x] 需求方確認大綱（2026-11-07）
- [x] 樣張：封面、03 分支是會移動的貼紙、14 三方合併（2026-11-07）
- [x] 其餘段落（需求方要求直接做完，2026-11-07）
- [x] 製作後跑 `check-deck`（含 `--reduced`），看總覽圖（2026-11-07）
- [ ] 發佈到 claude.ai Artifact，更新 README 主題索引與入口頁

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-11-07 | 樣張：封面、03、14 三段（8 步）；分支地圖、橫向 commit 圖（節點、連線、分支貼紙、HEAD、tag 吊牌）、共同祖先、三方比對、記事本風格的編輯器；`check-deck`（含 `--reduced`）通過 | 確認新的視覺語言再做其餘段落 |
| v2 | 2026-11-07 | 完成全部 25 段、77 步，自動播放約 12 分鐘。08、11、12、13、15、20、21 段比大綱多 1～2 步，用來分開示範不同情況；逐段看過畫面，並逐格確認切換、stash、衝突、autostash 的動畫；量過每一步的動畫都在自動播放時間內播完；`check-deck`（含 `--reduced`）通過。尚未發佈 | 需求方要求跳過樣張確認，直接做完 |

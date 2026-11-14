# git-branch 劇本：照 plan.md 第 4 節的 commit 圖實際執行，印出畫面要用的指令與輸出。
# 固定作者與時間，所以 commit ID 每次執行都一樣；前三個 commit 和 git-basics 的劇本相同（cf41077、8cbab6c、92d47fe）。
# 只有本機，沒有遠端。標「（幕後）」的指令不上畫面，只是為了重來一次某個情境。
#
#   pwsh -NoProfile -File doc/git-branch/story.ps1 [-Out <資料夾>]
#
# 輸出裡的暫存路徑在簡報上換成 C:\dev\ReportTool。人名用 A（需求方要求用代稱）。
param([string]$Out = (Join-Path ([IO.Path]::GetTempPath()) 'git-branch-story'))
$Out = [IO.Path]::GetFullPath($Out)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
$null = New-Item -ItemType Directory $Out
$repo = Join-Path $Out 'ReportTool'

# 不讀這台電腦的設定：system 設定和 Git for Windows 預設安裝相同，global 是 git-basics 第 02 段做的設定
$env:GIT_CONFIG_SYSTEM = Join-Path $Out 'system.gitconfig'
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'a.gitconfig'
"[init]`n`tdefaultBranch = master`n[pull]`n`trebase = false`n[core]`n`tautocrlf = true" | Set-Content $env:GIT_CONFIG_SYSTEM
"[user]`n`tname = A`n`temail = a@example.com`n[init]`n`tdefaultBranch = main" | Set-Content $env:GIT_CONFIG_GLOBAL
# 會開編輯器的指令（merge commit 的訊息等）直接用預設訊息；畫面上的編輯器視窗另外畫
$env:GIT_EDITOR = 'true'

function Run([string]$cmd) {
  Write-Host "PS> $cmd" -ForegroundColor Yellow
  $o = & cmd /c "$cmd 2>&1"
  if ($o) { $o | ForEach-Object { Write-Host $_ } }
}
function Quiet([string]$cmd) {
  Write-Host "（幕後）$cmd" -ForegroundColor DarkGray
  $null = & cmd /c "$cmd 2>&1"
  if ($LASTEXITCODE) { throw "幕後指令失敗：$cmd" }
}
function At([string]$when) { $env:GIT_AUTHOR_DATE = $when; $env:GIT_COMMITTER_DATE = $when }
function Write-Crlf([string]$path, [string[]]$lines) {
  $full = Join-Path (Get-Location).Path $path
  if (-not $full.StartsWith($Out)) { throw "拒絕寫到 $Out 以外：$full" }
  [IO.File]::WriteAllText($full, ($lines -join "`r`n") + "`r`n")
}
function Show([string]$path) {
  Write-Host "  ---- $path" -ForegroundColor DarkCyan
  Get-Content -LiteralPath $path | ForEach-Object { Write-Host "  | $_" }
}
# 錄下 git 交給編輯器的檔案：把 GIT_EDITOR 換成「複製一份出來」，畫面上的編輯器視窗照這份內容畫
function WithEditor([string]$name, [string]$cmd) {
  $dest = Join-Path $Out "editor-$name.txt"
  $env:GIT_EDITOR = "f() { cp `"`$1`" '$($dest -replace '\\', '/')'; }; f"
  Run $cmd
  $env:GIT_EDITOR = 'true'
  Show $dest
}
function Id([string]$rev) { (& git rev-parse --short $rev).Trim() }
function Expect([string]$rev, [string]$id) {
  $got = Id $rev
  if ($got -ne $id) { throw "$rev 應該是 $id，實際是 $got（作者、時間或 autocrlf 設定和 git-basics 不同）" }
}

# Program.cs 的各個版本
$P_D  = 'Console.WriteLine("Report start");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'Console.WriteLine("Report done");'
$P_C2 = 'Console.WriteLine("Report start");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'CsvExporter.Save(total);', 'Console.WriteLine("Report done: report.csv");'
$P_H1 = 'Console.WriteLine($"Report start {DateTime.Now:HH:mm}");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'Console.WriteLine("Report done");'
$P_H1x = 'Console.WriteLine("Report start");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'Console.WriteLine($"Report done {DateTime.Now:HH:mm}");'
$P_FIX = 'Console.WriteLine("Report start");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'CsvExporter.Save(total);', 'Console.WriteLine($"Report done {DateTime.Now:HH:mm}: report.csv");'
$CSV = 'static class CsvExporter', '{', '    public static void Save(int total) =>', '        File.WriteAllText("report.csv", $"Total,{total}");', '}'

Write-Host "`n### 起點：和 git-basics 相同的三個 commit，再加上「顯示合計」" -ForegroundColor Cyan
$null = New-Item -ItemType Directory $repo
Set-Location $repo
Write-Crlf README.md '# ReportTool'
Write-Crlf Program.cs 'Console.WriteLine("Report start");'
Write-Crlf ReportTool.csproj '<Project Sdk="Microsoft.NET.Sdk">', '', '  <PropertyGroup>', '    <OutputType>Exe</OutputType>',
  '    <TargetFramework>net10.0</TargetFramework>', '    <ImplicitUsings>enable</ImplicitUsings>', '    <Nullable>enable</Nullable>',
  '  </PropertyGroup>', '', '</Project>'
Quiet 'git init -q'
Quiet 'git add .'
At '2026-11-02T09:30:00+08:00'; Quiet 'git commit -q -m "第一版"'
Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLine("Report done");'
Quiet 'git add Program.cs'
At '2026-11-02T10:15:00+08:00'; Quiet 'git commit -q -m "輸出完成訊息"'
Write-Crlf .gitignore 'bin/', 'obj/'
Quiet 'git add .gitignore'
At '2026-11-02T11:00:00+08:00'; Quiet 'git commit -q -m "忽略 bin 與 obj"'
Expect 'HEAD~2' 'cf41077'; Expect 'HEAD~1' '8cbab6c'; Expect 'HEAD' '92d47fe'
Write-Crlf Program.cs $P_D
Quiet 'git add Program.cs'
At '2026-11-03T09:30:00+08:00'; Quiet 'git commit -q -m "顯示合計"'
$D = Id HEAD
Run 'git --version'
Run 'git log --oneline'
Run 'git cat-file -p HEAD'

Write-Host "`n### 03 git branch：建立分支只是多一個檔案" -ForegroundColor Cyan
Run 'git branch'
Run 'git branch feature/csv'
Run 'git branch'
Show .git\HEAD
Show .git\refs\heads\main
Show .git\refs\heads\feature\csv
Write-Host ("  feature/csv 檔案大小：{0} bytes" -f (Get-Item .git\refs\heads\feature\csv).Length)
Get-ChildItem .git\refs\heads -Recurse | ForEach-Object { Write-Host ("  refs\heads\" + $_.FullName.Substring((Resolve-Path .git\refs\heads).Path.Length + 1)) }

Write-Host "`n### 04 git switch" -ForegroundColor Cyan
Run 'git switch feature/csv'
Show .git\HEAD
Run 'git branch'
Run 'git status'

Write-Host "`n### 05 在分支上 commit" -ForegroundColor Cyan
Write-Crlf CsvExporter.cs $CSV
Run 'git add CsvExporter.cs'
At '2026-11-04T10:00:00+08:00'; Run 'git commit -m "新增 CsvExporter"'
Write-Crlf Program.cs $P_C2
Run 'git add Program.cs'
At '2026-11-04T11:00:00+08:00'; Run 'git commit -m "匯出 CSV"'
$C1 = Id HEAD~1; $C2 = Id HEAD
Run 'git branch -v'
Run 'git log --oneline --graph --all'

Write-Host "`n### 06 切換分支 = 工作目錄換內容" -ForegroundColor Cyan
Run 'git switch main'
Run 'dir /b'
Show Program.cs
Run 'git switch feature/csv'
Run 'dir /b'
Show Program.cs

Write-Host "`n### 07 checkout 也能切換" -ForegroundColor Cyan
Run 'git checkout main'
Run 'git checkout feature/csv'
Run 'git checkout -b try-checkout'
Run 'git switch feature/csv'
Run 'git branch -d try-checkout'

Write-Host "`n### 08 detached HEAD" -ForegroundColor Cyan
Run 'git switch --detach 8cbab6c'
Show .git\HEAD
Run 'git status'
Write-Crlf README.md '# ReportTool', '', 'test'
Quiet 'git add README.md'
At '2026-11-04T11:30:00+08:00'; Run 'git commit -m "試試看"'
Run 'git switch feature/csv'
Quiet 'git switch -q main'
Run 'git checkout 8cbab6c'
Quiet 'git switch -q feature/csv'

Write-Host "`n### 09 tag 與分支" -ForegroundColor Cyan
Run "git tag v1.0 main"
Run 'git tag'
Show .git\refs\tags\v1.0
Run 'git log --oneline --decorate --all'

Write-Host "`n### 10 修改跟著你走（兩個分支的 README.md 相同）" -ForegroundColor Cyan
Write-Crlf README.md '# ReportTool', '', '每日報表工具'
Run 'git add README.md'
Write-Crlf README.md '# ReportTool', '', '每日報表工具', '輸出 CSV'
Write-Crlf notes.txt '待辦：PDF'
Run 'git status -s'
Run 'git switch main'
Run 'git status -s'
Run 'git switch feature/csv'
Quiet 'git restore --staged --worktree README.md'
Remove-Item notes.txt

Write-Host "`n### 11 會被蓋掉時拒絕（兩個分支的 Program.cs 不同）" -ForegroundColor Cyan
Write-Crlf Program.cs ($P_C2 + '// TODO')
Run 'git status -s'
Run 'git switch main'
Run 'git add Program.cs'
Run 'git switch main'
Run 'git checkout main'
Quiet 'git restore --staged --worktree Program.cs'
# 未追蹤的同名檔：在 main 上誤建 CsvExporter.cs
Quiet 'git switch -q main'
Write-Crlf CsvExporter.cs '// 草稿'
Run 'git status -s'
Run 'git switch feature/csv'
Remove-Item CsvExporter.cs
Quiet 'git switch -q feature/csv'

Write-Host "`n### 12 三種解法：stash、switch -m、--discard-changes" -ForegroundColor Cyan
Write-Crlf Program.cs ($P_C2 + '// TODO')
Run 'git stash'
Run 'git status -s'
Run 'git stash list'
Run 'git switch main'
Run 'git switch feature/csv'
Run 'git stash pop'
Run 'git stash list'
# switch -m：修改的那一行在兩個分支相同（第 1 行），可以帶著走
Quiet 'git restore Program.cs'
$m = @($P_C2); $m[0] = 'Console.WriteLine("Report start!");'
Write-Crlf Program.cs $m
Run 'git switch main'
Run 'git switch -m main'
Run 'git status -s'
Show Program.cs
Run 'git switch --discard-changes feature/csv'
Run 'git status -s'

Write-Host "`n### 13 hotfix 與 fast-forward" -ForegroundColor Cyan
Run 'git switch main'
Run 'git switch -c hotfix'
Write-Crlf Program.cs $P_H1
Run 'git add Program.cs'
At '2026-11-04T14:00:00+08:00'; Run 'git commit -m "開始訊息加上時間"'
$H1 = Id HEAD
Run 'git switch main'
Run 'git merge hotfix'
Run 'git log --oneline --graph --all'
Run 'git branch -d hotfix'

Write-Host "`n### 15 --ff-only 遇到分岔、--no-ff（幕後重來）" -ForegroundColor Cyan
Run 'git merge --ff-only feature/csv'
Quiet "git branch hotfix $H1"
Quiet "git reset -q --hard $D"
At '2026-11-04T14:10:00+08:00'; Run 'git merge --no-ff hotfix'
Run 'git log --oneline --graph -3'
Quiet "git reset -q --hard $H1"
Quiet 'git branch -D hotfix'

Write-Host "`n### 20 合併時有未提交的修改（14 段的同一個合併）" -ForegroundColor Cyan
Write-Crlf README.md '# ReportTool', '', '每日報表工具'
Run 'git add README.md'
Run 'git status -s'
Run 'git merge feature/csv'
Quiet 'git restore --staged --worktree README.md'
Write-Crlf Program.cs ($P_H1 + '// TODO')
Run 'git status -s'
Run 'git merge feature/csv'
Quiet 'git restore Program.cs'
Write-Crlf README.md '# ReportTool', '', '每日報表工具'
Run 'git status -s'
At '2026-11-04T15:00:00+08:00'; Run 'git merge feature/csv'
Run 'git status -s'
Quiet "git reset -q --hard $H1"

Write-Host "`n### 14 三方合併" -ForegroundColor Cyan
Run 'git status'
# 在終端機裡 git merge 會打開編輯器讓你改合併訊息；--edit 讓非互動執行也走這一步，錄下編輯器的內容
At '2026-11-04T15:00:00+08:00'; WithEditor 'merge' 'git merge --edit feature/csv'
$M1 = Id HEAD
Run 'git log -1 --format=%B'
Run 'git cat-file -p HEAD'
Show Program.cs
Run 'git log --oneline --graph --all'

Write-Host "`n### 22 歷史是一條線嗎？" -ForegroundColor Cyan
Run 'git log --oneline'
Run 'git log --oneline --graph'
Run 'git log --oneline --first-parent'

Write-Host "`n### 21 刪除分支" -ForegroundColor Cyan
Run 'git branch --merged'
Run 'git branch -d feature/csv'
Run 'git switch -c experiment'
Write-Crlf README.md '# ReportTool', '', '實驗'
Quiet 'git add README.md'
At '2026-11-04T16:00:00+08:00'; Run 'git commit -m "實驗"'
Run 'git switch main'
Run 'git branch -d experiment'
Run 'git branch -D experiment'

Write-Host "`n### 16-19 衝突：同一個情境重來，hotfix 改的是完成訊息（第 4 行）" -ForegroundColor Cyan
Quiet "git reset -q --hard $D"
Quiet "git branch feature/csv $C2"
Run 'git switch -c hotfix'
Write-Crlf Program.cs $P_H1x
Run 'git add Program.cs'
At '2026-11-04T14:00:00+08:00'; Run 'git commit -m "完成訊息加上時間"'
$H1x = Id HEAD
Run 'git switch main'
Run 'git merge hotfix'
Quiet 'git branch -d hotfix'
Run 'git merge feature/csv'
Run 'git status'
Run 'git status -s'
Show Program.cs
Run 'git ls-files -s Program.cs'
Run 'git diff'
Show .git\MERGE_HEAD
Show .git\MERGE_MSG
Run 'git show :1:Program.cs'
Run 'git show :2:Program.cs'
Run 'git show :3:Program.cs'
Run 'git merge --abort'
Run 'git status'
# 設了 merge.conflictStyle 的樣子（標籤和真的合併相同）
Run 'git -c merge.conflictStyle=zdiff3 merge feature/csv'
Show Program.cs
Quiet 'git merge --abort'
Run 'git merge feature/csv'
Write-Crlf Program.cs $P_FIX
Run 'git status -s'
Run 'git add Program.cs'
Run 'git status -s'
Run 'git status'
At '2026-11-04T15:00:00+08:00'; WithEditor 'conflict-commit' 'git commit'
Run 'git log --oneline --graph'

Write-Host ("`nIDs  D={0} C1={1} C2={2} H1={3} M1={4} H1x={5}" -f $D, $C1, $C2, $H1, $M1, $H1x) -ForegroundColor Green
Set-Location $Out

# git-history 劇本：照 plan.md 第 4 節的 commit 圖實際執行，印出畫面要用的指令與輸出。
# 固定作者與時間，所以 commit ID 每次執行都一樣；前三個 commit 和 git-basics 的劇本相同（cf41077、8cbab6c、92d47fe），
# 第四個「顯示合計」和 git-branch 相同（bf83e48）。只有本機，沒有遠端。
# 每一段都從同一個起點示範：標「（幕後）」的指令不上畫面，只是把 repo 撥回那個起點。
#
#   pwsh -NoProfile -File doc/git-history/story.ps1 [-Out <資料夾>]
#
# 輸出裡的暫存路徑在簡報上換成 C:\dev\ReportTool。人名用 A（需求方要求用代稱）。
param([string]$Out = (Join-Path ([IO.Path]::GetTempPath()) 'git-history-story'))
$Out = [IO.Path]::GetFullPath($Out)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
$null = New-Item -ItemType Directory $Out
$repo = Join-Path $Out 'ReportTool'

$env:GIT_CONFIG_SYSTEM = Join-Path $Out 'system.gitconfig'
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'a.gitconfig'
"[init]`n`tdefaultBranch = master`n[pull]`n`trebase = false`n[core]`n`tautocrlf = true" | Set-Content $env:GIT_CONFIG_SYSTEM
"[user]`n`tname = A`n`temail = a@example.com`n[init]`n`tdefaultBranch = main" | Set-Content $env:GIT_CONFIG_GLOBAL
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
# 錄下 git 交給編輯器的檔案；給了 $message 就模擬使用者把內容改成這一行再存檔
function WithEditor([string]$name, [string]$cmd, [string]$message) {
  $dest = Join-Path $Out "editor-$name.txt"
  $save = if ($message) { " && printf '%s\n' '$message' > `"`$1`"" } else { '' }
  $env:GIT_EDITOR = "f() { cp `"`$1`" '$($dest -replace '\\', '/')'$save; }; f"
  Run $cmd
  $env:GIT_EDITOR = 'true'
  Show $dest
}
function Id([string]$rev) { (& git rev-parse --short $rev).Trim() }
function Expect([string]$rev, [string]$id) {
  $got = Id $rev
  if ($got -ne $id) { throw "$rev 應該是 $id，實際是 $got（作者、時間或 autocrlf 設定和 git-basics 不同）" }
}
# 把 main 與 feature/pdf 撥回指定的 commit，工作目錄清乾淨
function Reset-To([string]$main, [string]$pdf) {
  Quiet 'git switch -q main'
  Quiet "git reset -q --hard $main"
  if ($pdf) { Quiet "git branch -f feature/pdf $pdf" }
}

$P_D = 'Console.WriteLine("Report start");', 'var total = 42;', 'Console.WriteLine($"Total: {total}");', 'Console.WriteLine("Report done");'
$PDF_TYPO = 'static class PdfExporter', '{', '    public static void Save(int total) =>', '        File.WriteAllText("report.pdf", $"Totl {total}");', '}'
$PDF_OK = 'static class PdfExporter', '{', '    public static void Save(int total) =>', '        File.WriteAllText("report.pdf", $"Total {total}");', '}'

Write-Host "`n### 起點：和 git-basics 相同的三個 commit，加上和 git-branch 相同的「顯示合計」" -ForegroundColor Cyan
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
Expect 'HEAD' 'bf83e48'
$D = Id HEAD

Write-Host "`n### feature/pdf 的四個 commit；main 更新說明" -ForegroundColor Cyan
Run 'git switch -c feature/pdf'
Write-Crlf PdfExporter.cs $PDF_TYPO
Quiet 'git add PdfExporter.cs'
At '2026-11-05T10:00:00+08:00'; Run 'git commit -m "新增 PdfExporter"'
Write-Crlf PdfExporter.cs $PDF_OK
Quiet 'git add PdfExporter.cs'
At '2026-11-05T10:20:00+08:00'; Run 'git commit -m "修正錯字"'
Write-Crlf Program.cs ($P_D + 'PdfExporter.Save(total);')
Quiet 'git add Program.cs'
At '2026-11-05T10:40:00+08:00'; Run 'git commit -m "匯出 PDF"'
$p = @($P_D + 'PdfExporter.Save(total);'); $p[2] = 'Console.WriteLine($"Total: {total:N0}");'
Write-Crlf Program.cs $p
Quiet 'git add Program.cs'
At '2026-11-05T11:00:00+08:00'; Run 'git commit -m "合計加上千分位"'
$F = Id HEAD
$PDF = Id HEAD
Run 'git switch main'
Write-Crlf README.md '# ReportTool', '', '每日報表工具'
Quiet 'git add README.md'
At '2026-11-05T11:30:00+08:00'; Run 'git commit -m "更新說明"'
$M = Id HEAD
Run 'git log --oneline --graph --all'

Write-Host "`n### 01 commit 不會被改：--amend 也是做一個新的 commit" -ForegroundColor Cyan
Run 'git log --oneline -1'
At '2026-11-05T11:35:00+08:00'; Run 'git commit --amend -m "更新 README"'
Run 'git log --oneline -1'
Run 'git reflog --decorate -3'
Run "git cat-file -t $M"
Reset-To $M $null

Write-Host "`n### 02-03 rebase，然後 fast-forward" -ForegroundColor Cyan
Run 'git switch feature/pdf'
At '2026-11-05T13:00:00+08:00'; Run 'git rebase main'
Run 'git log --oneline --graph --all'
Run 'git log --oneline -1 ORIG_HEAD'
Run 'git log --format="%h %ad %cd %s" --date=format:%H:%M -4'
Run 'git switch main'
Run 'git merge feature/pdf'
Run 'git log --oneline --graph --all'
Run 'git branch -d feature/pdf'
Reset-To $M $PDF

Write-Host "`n### 04 rebase 衝突：同一個情境重來，main 的 commit 改的是合計那一行" -ForegroundColor Cyan
Reset-To $D $PDF
$u = @($P_D); $u[2] = 'Console.WriteLine($"Total: {total} 元");'
Write-Crlf Program.cs $u
Quiet 'git add Program.cs'
At '2026-11-05T11:30:00+08:00'; Run 'git commit -m "合計加上單位"'
$M2 = Id HEAD
Run 'git log --oneline --graph --all'
Run 'git switch feature/pdf'
At '2026-11-05T13:00:00+08:00'; Run 'git rebase main'
Run 'git status'
Show Program.cs
Run 'git rebase --abort'
Run 'git status'
Run 'git log --oneline -1'
At '2026-11-05T13:00:00+08:00'; Run 'git rebase main'
$r = @($P_D + 'PdfExporter.Save(total);'); $r[2] = 'Console.WriteLine($"Total: {total:N0} 元");'
Write-Crlf Program.cs $r
Run 'git add Program.cs'
Run 'git status'
At '2026-11-05T13:00:00+08:00'; WithEditor 'rebase-continue' 'git rebase --continue'
Run 'git log --oneline --graph --all'
Reset-To $M $PDF

Write-Host "`n### 05 git merge --squash" -ForegroundColor Cyan
Run 'git merge --squash feature/pdf'
Run 'git status -s'
Run 'git log --oneline -1'
Show .git\SQUASH_MSG
if (Test-Path .git\MERGE_HEAD) { Write-Host '  MERGE_HEAD 存在' } else { Write-Host '  MERGE_HEAD 不存在' }
At '2026-11-05T13:30:00+08:00'; WithEditor 'squash-commit' 'git commit' '匯出 PDF 報表'
Run 'git log --oneline --graph --all'
Run 'git branch -d feature/pdf'
Reset-To $M $PDF

Write-Host "`n### 14 對照：用 merge 合併 feature/pdf 的形狀" -ForegroundColor Cyan
At '2026-11-05T13:30:00+08:00'; Run 'git merge --no-edit feature/pdf'
Run 'git log --oneline --graph -7'
Reset-To $M $PDF

Write-Host "`n### 06 git rebase -i：把「修正錯字」併進「新增 PdfExporter」" -ForegroundColor Cyan
Run 'git switch feature/pdf'
$todo = (Join-Path $Out 'editor-rebase-todo.txt') -replace '\\', '/'
$env:GIT_SEQUENCE_EDITOR = "f() { cp `"`$1`" '$todo'; sed -i '2s/^pick/fixup/' `"`$1`"; }; f"
At '2026-11-05T13:00:00+08:00'; Run "git rebase -i $D"
Remove-Item Env:GIT_SEQUENCE_EDITOR
Show (Join-Path $Out 'editor-rebase-todo.txt')
Run 'git log --oneline --graph --all'
Run 'git show --stat --format="%h %s" HEAD~2'
Reset-To $M $PDF

Write-Host "`n### 07 cherry-pick：只把「合計加上千分位」拿到 main" -ForegroundColor Cyan
At '2026-11-05T14:00:00+08:00'; Run "git cherry-pick -x $F"
Run 'git log -1 --format=%B'
Run 'git log --oneline --graph --all'
Reset-To $M $PDF

Write-Host "`n### 08 revert：不小心 commit 了測試用的合計" -ForegroundColor Cyan
$b = @($P_D); $b[1] = 'var total = 0;'
Write-Crlf Program.cs $b
Quiet 'git add Program.cs'
At '2026-11-05T15:00:00+08:00'; Run 'git commit -m "合計先寫死成 0"'
$BAD = Id HEAD
Run 'git log --oneline -2'
At '2026-11-05T15:10:00+08:00'; Run 'git revert --no-edit HEAD'
Run 'git log -1 --format=%B'
Run 'git log --oneline -3'
Show Program.cs
$REV = Id HEAD

Write-Host "`n### 09-11 reset：兩個實驗 commit，三種模式各從同一個起點" -ForegroundColor Cyan
Write-Crlf README.md '# ReportTool', '', '每日報表工具（實驗）'
Quiet 'git add README.md'
At '2026-11-05T16:00:00+08:00'; Run 'git commit -m "實驗一"'
$e = @($P_D); $e[0] = 'Console.WriteLine("== Report ==");'
Write-Crlf Program.cs $e
Quiet 'git add Program.cs'
At '2026-11-05T16:10:00+08:00'; Run 'git commit -m "實驗二"'
$E2 = Id HEAD
Run 'git log --oneline -3'
Run 'git reset --soft HEAD~2'
Run 'git status -s'
Run 'git log --oneline -1'
Reset-To $E2 $null
Run 'git reset HEAD~2'
Run 'git status -s'
Reset-To $E2 $null
Run 'git reset --hard HEAD~2'
Run 'git status -s'
# 11、12 的 reflog 要像真的操作過一樣：清掉上面幕後撥回留下的紀錄，從壞掉的 commit 再走一次（時間相同，ID 不變）
Reset-To $BAD $null
Quiet 'git reflog expire --expire=now --all'
At '2026-11-05T15:10:00+08:00'; Quiet 'git revert --no-edit HEAD'
Write-Crlf README.md '# ReportTool', '', '每日報表工具（實驗）'
Quiet 'git add README.md'
At '2026-11-05T16:00:00+08:00'; Quiet 'git commit -q -m "實驗一"'
Write-Crlf Program.cs $e
Quiet 'git add Program.cs'
At '2026-11-05T16:10:00+08:00'; Quiet 'git commit -q -m "實驗二"'
Expect 'HEAD' $E2
# 11：有沒 commit 的修改時 --hard
Write-Crlf ReportTool.csproj '<Project Sdk="Microsoft.NET.Sdk">', '', '  <PropertyGroup>', '    <OutputType>Exe</OutputType>',
  '    <TargetFramework>net10.0</TargetFramework>', '    <ImplicitUsings>enable</ImplicitUsings>', '    <Nullable>enable</Nullable>',
  '    <Version>1.1.0</Version>', '  </PropertyGroup>', '', '</Project>'
Write-Crlf todo.txt '下一步：PDF'
Run 'git status -s'
Run 'git reset --hard HEAD~2'
Run 'git status -s'
Remove-Item todo.txt

Write-Host "`n### 12 reflog 與 ORIG_HEAD：找回實驗二" -ForegroundColor Cyan
Run 'git reflog --decorate -4'
Run 'git log --oneline -1 ORIG_HEAD'
Run 'git reset --hard HEAD@{1}'
Run 'git log --oneline -3'
Run 'git reflog -2'

Write-Host ("`nIDs  D={0} PDF={1} M={2} M2={3} BAD={4} REV={5} E2={6}" -f $D, $PDF, $M, $M2, $BAD, $REV, $E2) -ForegroundColor Green
Set-Location $Out

# git-basics 劇本：照 plan.md 第 4 節的 commit 劇本實際執行，印出畫面要用的指令與輸出。
# 固定作者與時間，所以 commit ID 每次執行都一樣；遠端用本機的 bare repo 代替 GitHub。
#
#   pwsh -NoProfile -File doc/git-basics/story.ps1 [-Out <資料夾>]
#
# 輸出裡的暫存路徑在簡報上換成 C:\dev\ReportTool 與 https://github.com/acme/ReportTool.git。
param([string]$Out = (Join-Path ([IO.Path]::GetTempPath()) 'git-basics-story'))
$Out = [IO.Path]::GetFullPath($Out)

$ErrorActionPreference = 'Stop'
# git 的輸出是 UTF-8，commit 訊息有中文
[Console]::OutputEncoding = [Text.Encoding]::UTF8
if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
$null = New-Item -ItemType Directory $Out
$amy = Join-Path $Out 'amy\ReportTool'
$ben = Join-Path $Out 'ben'
$server = Join-Path $Out 'server\ReportTool.git'

# 不讀這台電腦的設定，改用和 Git for Windows 預設安裝相同的 system 設定，加上簡報第 02 段的 global 設定
$env:GIT_CONFIG_SYSTEM = Join-Path $Out 'system.gitconfig'
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'amy.gitconfig'
"[init]`n`tdefaultBranch = master`n[pull]`n`trebase = false`n[core]`n`tautocrlf = true" | Set-Content $env:GIT_CONFIG_SYSTEM
"[user]`n`tname = Amy Chen`n`temail = amy@example.com`n[init]`n`tdefaultBranch = main" | Set-Content $env:GIT_CONFIG_GLOBAL
"[user]`n`tname = Ben Lin`n`temail = ben@example.com`n[init]`n`tdefaultBranch = main" | Set-Content (Join-Path $Out 'ben.gitconfig')

function Run([string]$cmd) {
  Write-Host "PS> $cmd" -ForegroundColor Yellow
  # git 的進度與提示寫在 stderr，合併起來才和終端機看到的一樣
  $o = & cmd /c "$cmd 2>&1"
  if ($o) { $o | ForEach-Object { Write-Host $_ } }
}
function At([string]$when) { $env:GIT_AUTHOR_DATE = $when; $env:GIT_COMMITTER_DATE = $when }
# .NET 的相對路徑以行程的目前目錄為準，不跟著 Set-Location，所以先轉成絕對路徑，並確認還在 $Out 裡面
function Write-Crlf([string]$path, [string[]]$lines) {
  $full = Join-Path (Get-Location).Path $path
  if (-not $full.StartsWith($Out)) { throw "拒絕寫到 $Out 以外：$full" }
  [IO.File]::WriteAllText($full, ($lines -join "`r`n") + "`r`n")
}

Write-Host "`n### 03-12 Amy 在本機" -ForegroundColor Cyan
$null = New-Item -ItemType Directory $amy
Set-Location $amy
Write-Crlf README.md '# ReportTool'
Write-Crlf Program.cs 'Console.WriteLine("Report start");'
# 和 dotnet new console（.NET 10）產生的 csproj 相同
Write-Crlf ReportTool.csproj '<Project Sdk="Microsoft.NET.Sdk">', '', '  <PropertyGroup>', '    <OutputType>Exe</OutputType>',
  '    <TargetFramework>net10.0</TargetFramework>', '    <ImplicitUsings>enable</ImplicitUsings>', '    <Nullable>enable</Nullable>',
  '  </PropertyGroup>', '', '</Project>'
Run 'git init'
Run 'git status'
Run 'git add README.md'
Run 'git status -s'
Run 'git add .'
Run 'git status -s'
At '2026-11-02T09:30:00+08:00'
Run 'git commit -m "第一版"'
Run 'git status'

Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLine("Report done");'
Run 'git status -s'
Run 'git diff'
Run 'git add Program.cs'
At '2026-11-02T10:15:00+08:00'
Run 'git commit -m "輸出完成訊息"'
Run 'git log --oneline'

Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLin("oops'
Run 'git status -s'
Run 'git restore Program.cs'
Run 'git status -s'

$null = New-Item -ItemType Directory bin\Debug, obj -Force
'dll' | Set-Content bin\Debug\ReportTool.dll
'{}' | Set-Content obj\project.assets.json
Run 'git status -s -uall'
Write-Crlf .gitignore 'bin/', 'obj/'
Run 'git status -s -uall'
Run 'git add .gitignore'
At '2026-11-02T11:00:00+08:00'
Run 'git commit -m "忽略 bin 與 obj"'
Run 'git log --oneline'

Write-Host "`n### 14-15 連上遠端、第一次 push" -ForegroundColor Cyan
$null = & git init --bare -b main $server 2>&1
Run "git remote add origin $server"
Run 'git remote -v'
Run 'git push --progress -u origin main'

Write-Host "`n### 16-17 Ben clone、commit、push" -ForegroundColor Cyan
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'ben.gitconfig'
$null = New-Item -ItemType Directory $ben
Set-Location $ben
Run "git clone --progress $server"
Set-Location (Join-Path $ben 'ReportTool')
Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLine("Report done");', 'Console.WriteLine("Total: 42");'
Run 'git add .'
At '2026-11-03T09:05:00+08:00'
Run 'git commit -m "顯示合計"'
Run 'git push --progress'

Write-Host "`n### 18-20 Amy fetch、merge；另一次用 pull" -ForegroundColor Cyan
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'amy.gitconfig'
Set-Location $amy
Run 'git status'
Run 'git fetch --progress'
Run 'git status'
Run 'git merge'
Run 'git log --oneline'
# 第 20 段：同一個情境改用 pull，從 fetch 之前的狀態再做一次
Run 'git reset -q --hard HEAD~1'
Run 'git update-ref refs/remotes/origin/main HEAD'
Run 'git pull --progress'

Set-Location $Out

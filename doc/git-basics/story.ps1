# git-basics 劇本：照 plan.md 第 4 節的 commit 劇本實際執行，印出畫面要用的指令與輸出。
# 固定作者與時間，所以 commit ID 每次執行都一樣。遠端用本機的 bare repo 代替 GitHub，
# 並以 file:// 網址連線，push、clone、fetch 的輸出格式才和透過網路傳輸時相同（直接寫路徑會走本機複製，輸出不同）。
#
#   pwsh -NoProfile -File doc/git-basics/story.ps1 [-Out <資料夾>]
#
# 輸出裡的暫存路徑在簡報上換成 C:\dev\ReportTool 與 https://github.com/acme/ReportTool.git。
# 人名用 A、B（需求方要求，避免和真人同名）。
param([string]$Out = (Join-Path ([IO.Path]::GetTempPath()) 'git-basics-story'))
$Out = [IO.Path]::GetFullPath($Out)

$ErrorActionPreference = 'Stop'
# git 的輸出是 UTF-8，commit 訊息有中文
[Console]::OutputEncoding = [Text.Encoding]::UTF8
if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
$null = New-Item -ItemType Directory $Out
$amy = Join-Path $Out 'a\ReportTool'
$ben = Join-Path $Out 'b'
$server = Join-Path $Out 'server\ReportTool.git'
$url = 'file:///' + ($server -replace '\\', '/')

# 不讀這台電腦的設定，改用和 Git for Windows 預設安裝相同的 system 設定，加上簡報第 02 段的 global 設定
$env:GIT_CONFIG_SYSTEM = Join-Path $Out 'system.gitconfig'
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'a.gitconfig'
"[init]`n`tdefaultBranch = master`n[pull]`n`trebase = false`n[core]`n`tautocrlf = true" | Set-Content $env:GIT_CONFIG_SYSTEM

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

Write-Host "`n### 02 第一次設定" -ForegroundColor Cyan
Set-Location $Out
Run 'git --version'
Run 'git config --global user.name "A"'
Run 'git config --global user.email "a@example.com"'
Run 'git config --global init.defaultBranch main'
Get-Content $env:GIT_CONFIG_GLOBAL | ForEach-Object { Write-Host "  .gitconfig | $_" }
# B 的電腦做了同樣的設定
"[user]`n`tname = B`n`temail = b@example.com`n[init]`n`tdefaultBranch = main" | Set-Content (Join-Path $Out 'b.gitconfig')

Write-Host "`n### 03-12 A 在本機" -ForegroundColor Cyan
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
Run 'git status -s'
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
Run 'git status -s'
At '2026-11-02T10:15:00+08:00'
Run 'git commit -m "輸出完成訊息"'
Run 'git log'
Run 'git log --oneline'

Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLin("oops'
Run 'git status -s'
Run 'git restore Program.cs'
Run 'git status -s'

$null = New-Item -ItemType Directory bin\Debug\net10.0, obj -Force
'dll' | Set-Content bin\Debug\net10.0\ReportTool.dll
'{}' | Set-Content obj\project.assets.json
Run 'git status -s'
Write-Crlf .gitignore 'bin/', 'obj/'
Run 'git status -s'
Run 'git add .gitignore'
At '2026-11-02T11:00:00+08:00'
Run 'git commit -m "忽略 bin 與 obj"'
Run 'git log --oneline'

Write-Host "`n### 14-15 連上遠端、第一次 push" -ForegroundColor Cyan
$null = & git init --bare -b main $server 2>&1
Run "git remote add origin $url"
Run 'git remote -v'
Get-Content .git\config | ForEach-Object { Write-Host "  config | $_" }
Run 'git push --progress -u origin main'
Get-Content .git\config | Select-Object -Last 3 | ForEach-Object { Write-Host "  config | $_" }
Run 'git status'

Write-Host "`n### 16-17 B clone、commit、push" -ForegroundColor Cyan
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'b.gitconfig'
$null = New-Item -ItemType Directory $ben
Set-Location $ben
Run "git clone --progress $url"
Set-Location (Join-Path $ben 'ReportTool')
Run 'git status'
Run 'git log --oneline'
Write-Crlf Program.cs 'Console.WriteLine("Report start");', 'Console.WriteLine("Report done");', 'Console.WriteLine("Total: 42");'
Run 'git add .'
At '2026-11-03T09:05:00+08:00'
Run 'git commit -m "顯示合計"'
Run 'git push --progress'

Write-Host "`n### 18-20 A fetch、merge；另一次用 pull" -ForegroundColor Cyan
$env:GIT_CONFIG_GLOBAL = Join-Path $Out 'a.gitconfig'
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

# Slides

技術簡報的來源資料與輸出。每個主題各自獨立：資料蒐集和製作計畫放在 `doc/<slug>/`，輸出是一份互動式網頁簡報，放在 `pub/<slug>/`。

## 目錄

```
Slides/
├── CLAUDE.md                給 Claude Code 的工作規範（每次對話自動載入）
├── README.md                本檔：專案說明與主題索引
├── doc/
│   ├── conventions.md       製作規範：結構、命名、流程、內容、播放器、視覺、檢查清單
│   ├── _template/
│   │   ├── research.md      資料蒐集範本
│   │   ├── plan.md          製作計畫範本
│   │   └── player.html      播放器範本：引擎 + THEME 區塊 + 範例場景
│   ├── _theme/
│   │   ├── README.md        主題 token 契約、換 CIS 的步驟
│   │   └── default.css      預設主題
│   └── <slug>/
│       ├── research.md      資料蒐集：範圍、參考資料、事實查核、發現
│       ├── plan.md          製作計畫與版本紀錄
│       └── sources/         原始資料（需要時才建立）
├── pub/
│   ├── index.html           入口頁：列出所有簡報，清單由 tools/build-portal.mjs 產生
│   └── <slug>/
│       └── index.html       輸出：互動式網頁簡報（單一 HTML）
└── tools/
    ├── check-deck.mjs       自動檢查：逐段播放、找錯誤與超出版面、輸出截圖
    ├── build-portal.mjs     入口頁：依主題索引更新 pub/index.html 的簡報清單與封面
    └── apply-theme.mjs      換主題：把主題檔套用到各簡報與入口頁的 THEME 區塊
```

## 主題索引

入口頁：[pub/index.html](pub/index.html)，線上版本 [Artifact](https://claude.ai/artifact/A1zFLTBuomcfgNkg1dJWoy)。入口頁依下表的順序列出簡報，「分類」是入口頁的篩選標籤（多個用「、」分隔），有「線上版本」的才能從線上開啟。

| 主題 | 說明 | 分類 | 資料 | 計畫 | 輸出 | 線上版本 | 狀態 |
|---|---|---|---|---|---|---|---|
| `cicd-intro` | 從手動部署到 CI/CD（.NET Console 發行到網芳） | 開發流程 | [research.md](doc/cicd-intro/research.md) | [plan.md](doc/cicd-intro/plan.md) | [index.html](pub/cicd-intro/index.html) | [Artifact](https://claude.ai/artifact/D6i1U74YwLsnJoEvKkDfLy) | v4 完成 |
| `motion-design` | Motion Design：30 秒 showreel 與 23 個動畫技法 | 前端、設計 | [research.md](doc/motion-design/research.md) | [plan.md](doc/motion-design/plan.md) | [index.html](pub/motion-design/index.html) | [Artifact](https://claude.ai/artifact/31r5yetdFTJKXvvDmFkYZ5) | v1 完成 |
| `threejs-intro` | three.js 入門：WebGL 原理、最小範例與四個 3D 展示 | 前端、3D | [research.md](doc/threejs-intro/research.md) | [plan.md](doc/threejs-intro/plan.md) | [index.html](pub/threejs-intro/index.html) | [Artifact](https://claude.ai/artifact/TC516TZGT2K21krVzgPWfN) | v1.1 完成 |
| `oad-ai-dev` | OAD：Optimized AI Development，2021～2026 AI 開發演進與部門做法 | AI、開發流程 | [research.md](doc/oad-ai-dev/research.md) | [plan.md](doc/oad-ai-dev/plan.md) | [index.html](pub/oad-ai-dev/index.html) | [Artifact](https://claude.ai/artifact/Mr5S2CLPvZEg3QHfcZ2mNF) | v1 完成 |
| `windows-env-vars` | Windows 環境變數：範圍與生命週期、cmd／PowerShell、.NET 設定，桌面、排程、服務、IIS 的設定位置 | 開發流程、Windows | [research.md](doc/windows-env-vars/research.md) | [plan.md](doc/windows-env-vars/plan.md) | [index.html](pub/windows-env-vars/index.html) | [Artifact](https://claude.ai/artifact/2yubQGZjyiwVGiX1k7Y8XR) | v1.2 完成 |
| `mattpocock-skills` | mattpocock/skills 導覽：27 個 Skill 的安裝目錄樹、執行產物樹、風險與四條工作流 | AI、開發流程 | [research.md](doc/mattpocock-skills/research.md) | [plan.md](doc/mattpocock-skills/plan.md) | [index.html](pub/mattpocock-skills/index.html) | [Artifact](https://claude.ai/artifact/SV11cygcdSJNZpPJjRDYwM) | v1.1 完成 |
| `git-basics` | Git 入門：用動畫看懂 init、add、commit 與 push、clone、fetch、merge、pull（只用 main） | 開發流程 | [research.md](doc/git-basics/research.md) | [plan.md](doc/git-basics/plan.md) | [index.html](pub/git-basics/index.html) | [Artifact](https://claude.ai/artifact/SSMgGNk4haR8WsNkAn7ygK) | v2 完成 |
| `git-branch` | Git 分支與合併：分支指標、HEAD、switch、stash、fast-forward、三方合併與衝突處理（本機操作） | 開發流程 | [research.md](doc/git-branch/research.md) | [plan.md](doc/git-branch/plan.md) | [index.html](pub/git-branch/index.html) | — | v2 完成／未發佈 |
| `git-history` | Git 改寫與還原：amend、rebase、squash、cherry-pick、revert、reset 三種模式與 reflog 救援 | 開發流程 | [research.md](doc/git-history/research.md) | [plan.md](doc/git-history/plan.md) | [index.html](pub/git-history/index.html) | — | v1 完成／未發佈 |
| `dotnet-skills` | .NET Agent Skills v2：17 個 Plugin、108 個 Skill，可搜尋 Explorer、行為風險提示、來源檔案總管與原創 SVG 插圖 | AI、開發流程、.NET | [research.md](doc/dotnet-skills/research.md) | [plan.md](doc/dotnet-skills/plan.md) | [index.html](pub/dotnet-skills/index.html) | — | v2 待驗收／未發佈 |
| `clean-architecture` | 積木拆解軟體架構：可旋轉的 3D 積木小店逐層拆開，Clean Architecture 分層、Request／Response＋Handler（CQRS）、Dapper | 架構、3D | [research.md](doc/clean-architecture/research.md) | [plan.md](doc/clean-architecture/plan.md) | [index.html](pub/clean-architecture/index.html) | [Artifact](https://claude.ai/artifact/KV375Cimcdne2hVNs3qvCh) | v1 完成 |
| `cloudflare-free-stack` | Cloudflare 免費服務入門：Workers／Pages／KV／D1／R2、免費額度、Win PowerShell 實作及 .NET 10 API | 雲端、開發流程 | [research.md](doc/cloudflare-free-stack/research.md) | [plan.md](doc/cloudflare-free-stack/plan.md) | [index.html](pub/cloudflare-free-stack/index.html) | — | v1.0 待合併／未發佈 |
| `obsidian-ai-brain` | Obsidian × AI 第二大腦：原生功能、工具比較、Repo/docs Vault、AGENTS.md 與 AI Agent 知識管理 | AI、開發流程 | [research.md](doc/obsidian-ai-brain/research.md) | [plan.md](doc/obsidian-ai-brain/plan.md) | [index.html](pub/obsidian-ai-brain/index.html) | — | v1 待驗收／未發佈 |
| `flutter-intro` | Flutter 入門：Windows 11＋VS Code 從裝環境到第一個 Android App，一步步做出「喝水紀錄」，含 Hot Reload、測試、Git、套件、升級與建置 | 行動開發、開發流程 | [research.md](doc/flutter-intro/research.md) | [plan.md](doc/flutter-intro/plan.md) | [index.html](pub/flutter-intro/index.html) | [Artifact](https://claude.ai/artifact/8VaBpYXA8jjZQHhSFrgtry) | v1.1 完成 |

## 新增主題

照 [doc/conventions.md](doc/conventions.md) 的「新增主題流程」：

1. 取一個 slug，把 `doc/_template/` 的 `research.md` 和 `plan.md` 複製到 `doc/<slug>/`。
2. 寫好目標與受眾，完成資料蒐集（`research.md`）。
3. 寫大綱，確認方向。
4. 複製 `doc/_template/player.html` 製作 `pub/<slug>/index.html`。
5. 跑 `node tools/check-deck.mjs pub/<slug>/index.html` 檢查，看總覽圖。
6. 發佈後回填上面的主題索引，「分類」盡量沿用既有的標籤。
7. 更新入口頁：`PLAYWRIGHT_DIR=… node tools/build-portal.mjs`，再用入口頁的連結重新發佈 `pub/index.html`。

## 換主題（公司 CIS）

每份簡報的字型、顏色、logo 都集中在 `<style>` 開頭的 THEME 區塊。拿到 DESIGN.md 後照 [doc/_theme/README.md](doc/_theme/README.md) 做一份主題檔，再執行：

```
node tools/apply-theme.mjs doc/_theme/<name>.css --dry   # 先看會改哪些檔案
node tools/apply-theme.mjs doc/_theme/<name>.css         # 套用到 pub/ 底下所有簡報與入口頁
```

換完主題後跑一次 `node tools/build-portal.mjs`，入口頁的封面會依新主題重拍。

## 檢查

`tools/check-deck.mjs` 用 Playwright 逐段播放，回報 console 錯誤、超出舞台或被裁切的文字，並輸出每段截圖與總覽圖 `contact.png`。Playwright 不放在本 repo，用 `PLAYWRIGHT_DIR` 指向任一裝了 playwright 的資料夾：

```
PLAYWRIGHT_DIR=C:/dev/SparkR node tools/check-deck.mjs pub/<slug>/index.html --out <截圖資料夾>
```

加 `--reduced` 模擬作業系統的「減少動態」；加 `--block-cdn` 擋掉 cdnjs、jsDelivr 等外部函式庫，檢查載入失敗時的替代畫面。

## 入口頁

`pub/index.html` 列出主題索引裡的每份簡報：封面截圖、章節、段數、自動播放時間、版本與日期，點了就開啟簡報。上方工具列可以搜尋、依「分類」篩選、切換清單或電視牆（只排封面，一排四個），播放操作說明收在「播放操作」按鈕裡；網址加 `#wall` 直接開電視牆。清單夾在 `<!-- DECKS:BEGIN -->` 和 `<!-- DECKS:END -->` 之間，由工具產生，不要手動修改；區塊以外的版面可以直接改。

```
PLAYWRIGHT_DIR=C:/dev/SparkR node tools/build-portal.mjs   # 更新清單；簡報有變更的才重拍封面
node tools/build-portal.mjs --shots                         # 全部重拍封面
node tools/build-portal.mjs --check                         # 只檢查入口頁是不是最新的
```

資料來源：順序、分類、線上連結、版本取自上面的主題索引；標題、封面文字、章節（`data-part`）、段數取自簡報本身；自動播放時間取自計畫「形式」的「規模」，日期取計畫裡最新的一筆。封面以 data URI 嵌進入口頁，所以入口頁仍是單一 HTML。本機開啟時連到同資料夾的簡報檔，線上版本連到各簡報的 Artifact。

## 播放

用瀏覽器開 `pub/index.html` 或 `pub/<slug>/index.html`（需要連網載入字型），或開線上版本。

| 按鍵 | 動作 |
|---|---|
| `→`、空白鍵、點舞台 | 下一步 |
| `←` | 上一步 |
| `P` | 自動播放／暫停 |
| `R` | 重播目前這一步 |
| `N` | 開關講稿 |
| `F` | 全螢幕 |
| `Home`／`End` | 第一段／最後一段 |

網址加 `#s10` 可以直接開到第 10 段。

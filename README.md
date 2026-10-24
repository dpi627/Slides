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
│   └── <slug>/
│       └── index.html       輸出：互動式網頁簡報（單一 HTML）
└── tools/
    ├── check-deck.mjs       自動檢查：逐段播放、找錯誤與超出版面、輸出截圖
    └── apply-theme.mjs      換主題：把主題檔套用到各簡報的 THEME 區塊
```

## 主題索引

| 主題 | 說明 | 資料 | 計畫 | 輸出 | 線上版本 | 狀態 |
|---|---|---|---|---|---|---|
| `cicd-intro` | 從手動部署到 CI/CD（.NET Console 發行到網芳） | [research.md](doc/cicd-intro/research.md) | [plan.md](doc/cicd-intro/plan.md) | [index.html](pub/cicd-intro/index.html) | [Artifact](https://claude.ai/artifact/D6i1U74YwLsnJoEvKkDfLy) | v4 完成 |
| `motion-design` | Motion Design：30 秒 showreel 與 23 個動畫技法 | [research.md](doc/motion-design/research.md) | [plan.md](doc/motion-design/plan.md) | [index.html](pub/motion-design/index.html) | [Artifact](https://claude.ai/artifact/31r5yetdFTJKXvvDmFkYZ5) | v1 完成 |
| `threejs-intro` | three.js 入門：WebGL 原理、最小範例與四個 3D 展示 | [research.md](doc/threejs-intro/research.md) | [plan.md](doc/threejs-intro/plan.md) | [index.html](pub/threejs-intro/index.html) | [Artifact](https://claude.ai/artifact/TC516TZGT2K21krVzgPWfN) | v1.1 完成 |
| `oad-ai-dev` | OAD：Optimized AI Development，2021～2026 AI 開發演進與部門做法 | [research.md](doc/oad-ai-dev/research.md) | [plan.md](doc/oad-ai-dev/plan.md) | [index.html](pub/oad-ai-dev/index.html) | [Artifact](https://claude.ai/artifact/Mr5S2CLPvZEg3QHfcZ2mNF) | v1 完成 |

## 新增主題

照 [doc/conventions.md](doc/conventions.md) 的「新增主題流程」：

1. 取一個 slug，把 `doc/_template/` 的 `research.md` 和 `plan.md` 複製到 `doc/<slug>/`。
2. 寫好目標與受眾，完成資料蒐集（`research.md`）。
3. 寫大綱，確認方向。
4. 複製 `doc/_template/player.html` 製作 `pub/<slug>/index.html`。
5. 跑 `node tools/check-deck.mjs pub/<slug>/index.html` 檢查，看總覽圖。
6. 發佈後回填上面的主題索引。

## 換主題（公司 CIS）

每份簡報的字型、顏色、logo 都集中在 `<style>` 開頭的 THEME 區塊。拿到 DESIGN.md 後照 [doc/_theme/README.md](doc/_theme/README.md) 做一份主題檔，再執行：

```
node tools/apply-theme.mjs doc/_theme/<name>.css --dry   # 先看會改哪些檔案
node tools/apply-theme.mjs doc/_theme/<name>.css         # 套用到 pub/ 底下所有簡報
```

## 檢查

`tools/check-deck.mjs` 用 Playwright 逐段播放，回報 console 錯誤、超出舞台或被裁切的文字，並輸出每段截圖與總覽圖 `contact.png`。Playwright 不放在本 repo，用 `PLAYWRIGHT_DIR` 指向任一裝了 playwright 的資料夾：

```
PLAYWRIGHT_DIR=C:/dev/SparkR node tools/check-deck.mjs pub/<slug>/index.html --out <截圖資料夾>
```

加 `--reduced` 模擬作業系統的「減少動態」；加 `--block-cdn` 擋掉 cdnjs、jsDelivr 等外部函式庫，檢查載入失敗時的替代畫面。

## 播放

用瀏覽器開 `pub/<slug>/index.html`（需要連網載入字型），或開線上版本。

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

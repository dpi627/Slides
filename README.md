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
│   │   └── plan.md          製作計畫範本
│   └── <slug>/
│       ├── research.md      資料蒐集：範圍、參考資料、事實查核、發現
│       ├── plan.md          製作計畫與版本紀錄
│       └── sources/         原始資料（需要時才建立）
└── pub/
    └── <slug>/
        └── index.html       輸出：互動式網頁簡報（單一 HTML）
```

## 主題索引

| 主題 | 說明 | 資料 | 計畫 | 輸出 | 線上版本 | 狀態 |
|---|---|---|---|---|---|---|
| `cicd-intro` | 從手動部署到 CI/CD（.NET Console 發行到網芳） | [research.md](doc/cicd-intro/research.md) | [plan.md](doc/cicd-intro/plan.md) | [index.html](pub/cicd-intro/index.html) | [Artifact](https://claude.ai/artifact/D6i1U74YwLsnJoEvKkDfLy) | v3 完成 |

## 新增主題

照 [doc/conventions.md](doc/conventions.md) 的「新增主題流程」：

1. 取一個 slug，把 `doc/_template/` 的 `research.md` 和 `plan.md` 複製到 `doc/<slug>/`。
2. 寫好目標與受眾，完成資料蒐集（`research.md`）。
3. 寫大綱，確認方向。
4. 製作 `pub/<slug>/index.html`。
5. 發佈後回填上面的主題索引。

## 播放

用瀏覽器開 `pub/<slug>/index.html`（需要連網載入字型），或開線上版本。

| 按鍵 | 動作 |
|---|---|
| `→`、空白鍵、點舞台 | 下一步 |
| `←` | 上一步 |
| `P` | 自動播放／暫停 |
| `N` | 開關講稿 |
| `F` | 全螢幕 |
| `Home`／`End` | 第一段／最後一段 |

網址加 `#s10` 可以直接開到第 10 段。

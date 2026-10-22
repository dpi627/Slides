# Slides

技術簡報與教學短片的原始檔和輸出。每個主題各有一份製作計畫（`doc/`）和一份可直接播放的輸出（`pub/`）。

## 目錄

```
Slides/
├── CLAUDE.md                給 Claude Code 的工作規範（每次對話自動載入）
├── README.md                本檔：專案說明與主題索引
├── doc/
│   ├── conventions.md       製作規範：結構、命名、流程、內容、播放器、視覺、檢查清單
│   ├── _template/
│   │   └── plan.md          新主題的製作計畫範本
│   └── <slug>/
│       └── plan.md          該主題的製作計畫與版本紀錄
└── pub/
    └── <slug>/
        └── index.html       輸出：單一 HTML 動畫簡報
```

## 主題索引

| 主題 | 說明 | 計畫 | 輸出 | 線上版本 | 狀態 |
|---|---|---|---|---|---|
| `cicd-intro` | 從手動部署到 CI/CD（.NET Console 發行到網芳） | [plan.md](doc/cicd-intro/plan.md) | [index.html](pub/cicd-intro/index.html) | [Artifact](https://claude.ai/artifact/D6i1U74YwLsnJoEvKkDfLy) | v3 完成 |

## 新增主題

照 [doc/conventions.md](doc/conventions.md) 的「新增主題流程」：

1. 取一個 slug，複製 `doc/_template/plan.md` 到 `doc/<slug>/plan.md`。
2. 寫好目標、受眾、大綱，確認方向。
3. 製作 `pub/<slug>/index.html`。
4. 發佈後回填上面的主題索引。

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

# .NET Skills Explorer v2 — GitHub Issue 工作計畫

| 項目 | 值 |
|---|---|
| 建立日期 | 2026-11-15 |
| 狀態 | Phase A：PR #13 已合併；Phase B：PR #14 功能實作完成，待最終驗證／合併 |
| Epic | [#3 — dotnet-skills v2 Explorer 改版](https://github.com/dpi627/Slides/issues/3) |
| 設計基準 | [v2-design.md](v2-design.md) |
| 既有程式基準 | [dotnet-skills v1.1](../../pub/dotnet-skills/index.html) |
| 建議實作分支 | \`feat/dotnet-skills-v2\`（待實作時建立） |
| 預定交付 | 本主題互動式 HTML v2 + 結構化資料 + Windows Playwright/CI + 入口頁更新 |

## 1. GitHub 工作清單

| Issue | 工作 | 優先 | 前置依賴 | 驗收摘要 |
|---|---|---|---|---|
| [#4](https://github.com/dpi627/Slides/issues/4) | GitHub × Microsoft 視覺系統與版面 | P0 | 無 | THEME token、封面、版面、23 scenes 回歸 |
| [#5](https://github.com/dpi627/Slides/issues/5) | 108 Skills 資料與來源正規化 | P0 | 無 | 108 唯一 ID、source/path、單一資料來源 |
| [#6](https://github.com/dpi627/Slides/issues/6) | 全域 Skill Explorer、搜尋／列表／過濾 | P0 | #4、#5 | 多條件 AND、0 結果、鍵盤與原播放狀態 |
| [#7](https://github.com/dpi627/Slides/issues/7) | S0–S3 安全層級與證據 | P0 | #5 | 108 risk records，人工核對／待審核，證據可查 |
| [#8](https://github.com/dpi627/Slides/issues/8) | 來源檔案總管與產物區隔 | P0 | #5、#6、#7 | 108 樹、完整路徑、正確腳本標記 |
| [#9](https://github.com/dpi627/Slides/issues/9) | 動畫與可及性 | P1 | #4、#6 | motion/reduced、焦點與事件隔離 |
| [#10](https://github.com/dpi627/Slides/issues/10) | 第一批 10 張插圖／一致風格 | P1 | #4、#6 | 10 張品質審查、fallback、來源授權 |
| [#11](https://github.com/dpi627/Slides/issues/11) | Windows CI、互動回歸、入口頁 | P0（交付閘門） | #4–#10 | 23 scenes、108 cards、17 groups、CI 全綠、Portal 重建 |

> 安全分級與前端 Explorer 可部分平行，但 #6 的 Risk 選項須等待 #7 資料契約穩定。#11 可以及早建立測試骨架，最後再執行完整驗收。

## 2. 執行階段與依賴

\`\`\`mermaid
flowchart LR
    A["#4 視覺系統"] --> C["#6 Explorer"]
    B["#5 資料模型"] --> C
    B --> D["#7 安全分級"]
    C --> E["#8 檔案總管"]
    D --> E
    A --> F["#9 動畫 / a11y"]
    C --> F
    A --> G["#10 插圖"]
    C --> G
    E --> H["#11 回歸與交付"]
    F --> H
    G --> H
\`\`\`

### 階段 A — UI 與資料基礎

**可平行：#4、#5。**

成果：視覺元件尺寸、主題 token、108 筆結構化資料與可重現的建置流程。這一階段不改播放器核心，不更改 Skills 來源版號。

### 階段 B — 搜尋探索與風險

**優先 #6、#7。**

成果：全站可搜尋 Skills 列表、篩選、詳情面板與風險評估資料。風險建議與人工已驗證狀態必須分開。

### 階段 C — 結構、動態與插圖

**依賴 #6：#8、#9、#10 可分工進行。**

成果：檔案總管、動態與鍵盤操作、首批原創插圖；不得引入影響舊簡報播放的跨主題 CSS。

### 階段 D — 完整 QA、發佈準備

**#11** 實際跑 Windows CI，驗證所有既有及新增操作；重建入口頁，檢查 README、plan.md 與來源紀錄。線上 Artifact 若未發佈就保留未發佈狀態，不將其當作已完成的公開服務。

## 3. 每項 Issue 的交付契約

每張 Issue 的實作者必須：

1. 先閱讀 \`doc/conventions.md\`、\`doc/dotnet-skills/v2-design.md\` 與此 Issue。
2. 限定修改範圍，寫出涉及的檔案與不應修改的檔案。
3. 以使用者可觀察的操作與自動檢查建立驗收，避免只有「畫面好看」的主觀標準。
4. 任何新資料欄位都更新相應 schema／資料完整性測試。
5. 在 PR 本文關聯 Issue 並提供測試紀錄或截圖；尚未合併時標成進行中，不提前關 Issue。
6. 若發現 Skill 來源與資料不同，先在研究紀錄註明並提出版本同步 Issue，不在設計改版時悄悄改 108 個技能內容。

## 4. 測試責任與通過門檻

| 領域 | 驗收工具／方法 | 負責 |
|---|---|---|
| 23 個場景與版面溢位 | \`node tools/check-deck.mjs pub/dotnet-skills/index.html\` | #4、#11 |
| Reduced motion | \`check-deck.mjs --reduced\` + 互動測試 | #9、#11 |
| 108 Skill 點選、17 類別跳轉 | 擴充 \`doc/dotnet-skills/check-interactivity.mjs\` | #6、#11 |
| 搜尋／篩選／清除／零結果 | Playwright 功能測試，覆蓋多條件 AND | #6、#11 |
| Risk 資料與可追溯證據 | JSON schema／完整性檢查、抽樣手動覆核 | #7、#11 |
| 單檔／多檔來源樹、scripts 旗標 | Playwright + Git Tree 固定版比對 | #8、#11 |
| 封面／插圖／fallback | 實際螢幕截圖與人工視覺檢查 | #4、#10、#11 |
| Portal | \`node tools/build-portal.mjs\` 與 \`--check\` | #11 |

**禁止以靜態 grep 取代全體 108 個 Skill 的 Playwright 互動驗收。** 實作 PR 的成功 CI 需可追溯到最新的 PR HEAD。

## 5. PR 與分支建議

本次「規劃文件 PR」與「功能實作 PR」已區隔：規劃 PR #12、Phase A PR #13 已合併；Phase B PR #14 交付搜尋、安全、檔案總管、動畫、SVG 插圖與 CI。Issue 需在 PR 確定合併後才關閉。

建議採用一個 Epic、8 個 Issues、**1 個總實作 PR**，每項功能使用獨立且可理解的 commit：
- \`feat(dotnet-skills): refresh visual system\`
- \`refactor(dotnet-skills): normalize skill metadata\`
- \`feat(dotnet-skills): add searchable explorer\`
- \`feat(dotnet-skills): add evidence-backed risk levels\`
- \`feat(dotnet-skills): enhance file explorer\`
- \`feat(dotnet-skills): add accessible microinteractions\`
- \`feat(dotnet-skills): add curated illustrations\`
- \`test(dotnet-skills): validate v2 workflows\`

若單一 PR 造成太多衝突，可拆成資料／UI／QA 多個小 PR，但 Issue 編號、驗收條件保持不變；不得因拆 PR 而降低品質閘門。

### 合併條件

- GitHub 顯示 Mergeable，沒有尚未解決的檔案衝突。
- Windows CI 全數通過，且測試工作對應目前 PR HEAD。
- 已有風險分級證據與未覆核筆數資訊；沒有把「待審核」偽裝成「安全」。
- 各資產有來源／授權紀錄，不含第三方無授權 Logo。
- \`pub/index.html\` 由工具產生，\`plan.md\` 與 README 主題索引更新。
- 若圖片品質未達標，使用 SVG fallback，不必因此阻擋核心搜尋與安全功能的合併；需在 PR 明示該差異。

## 6. 定期更新方式

- 上游 Skill 數量以 v1.1 固定快照 108 個為基準，這是教學資料集而非 GitHub 即時目錄統計。
- 後續可另外開一張「更新上游快照」Issue，專門檢查新增／刪除 Skill、前置條件與安全風險版本失效。
- 風險規則修改須產生可稽核差異，不能讓新版直接把所有分級重算成較低風險而不被注意。

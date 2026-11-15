# dotnet-skills v2 — Skills Metadata 契約

| 項目 | 值 |
|---|---|
| 狀態 | Phase A 已實作（Issue #5），須待 PR／CI 完成驗收 |
| 教材基準 | `dotnet/skills@2877c712edc20643b72f64e2983b168e6661d607` |
| Metadata | `doc/dotnet-skills/skills-metadata.json` |
| 產生工具 | `tools/build-dotnet-skills-data.mjs` |
| 輸出目標 | `pub/dotnet-skills/index.html`，仍為自含單一 HTML |
| 建立日期 | 2026-11-15 |

## 目的

避免在多個 JavaScript、畫面、篩選器之間複製 108 筆 Skill 資料。此檔將固定版本官方說明及來源目錄樹整合成一份可審核的 JSON；簡報使用與 JSON 相同的資料快照。

本工作只正規化資料，**不是**重新整理上游最新版本或完成安全分級。

## 資料欄位

| 欄位 | 格式 | 用途 |
|---|---|---|
| `schemaVersion` | number: 2 | 資料結構版本 |
| `source.repo` | `dotnet/skills` | 原始 Repository |
| `source.commit` | 40 位 Git SHA | 固定上游快照 |
| `source.checkedAt` | yyyy-mm-dd | 原始資料查核日期 |
| `skills[]` | array | 108 筆 Skill |
| `skills[].id` | `plugin/name` | 唯一穩定 ID |
| `plugin`, `name` | string | 上游 Plugin、Skill 名稱 |
| `desc`, `official`, `when`, `avoid` | string | 中文摘要、官方摘要與適用限制 |
| `steps` | string[] | SKILL.md 主要章節 |
| `files` | string[] | 完整來源檔案相對路徑，至少含 SKILL.md |
| `fileTotal` | number | 全部實際來源檔案數，必須等於 files.length |
| `subdirs` | string[] | 根目錄第一層子目錄 |
| `keywords` | string[] | 用於日後搜尋的字詞（目前由名稱／Plugin 衍生） |
| `capabilities.hasScripts` | boolean | 來源內有 `scripts/` 子目錄 |
| `capabilities.hasReferences` | boolean | 來源內有 `references/` 子目錄 |
| `capabilities.hasOtherFiles` | boolean | 另有其他附屬資源 |
| `source`（單筆） | repo/commit/path | Skill 官方文件來源 |

**注意：** `hasScripts` 是**檔案存在與否**，不是「會執行腳本」的安全評估。日後 S0–S3 風險模型與 `risk-assessments.json` 必須獨立建立，不能用 `hasScripts` 直接推斷 S3。

## 建置與驗證

在 Repository 根目錄執行：

```powershell
# 若人工修改 metadata，重新嵌入 HTML
node tools/build-dotnet-skills-data.mjs

# CI 驗證 HTML 與唯一資料來源完全一致；不修改任何檔案
node tools/build-dotnet-skills-data.mjs --check

# 現有互動測試
$env:PLAYWRIGHT_DIR = (Get-Location).Path
node doc/dotnet-skills/check-interactivity.mjs
```

工具會驗證：
- 恰有 108 個不同 ID，分為 17 個 Plugin。
- 官方 `source.commit` 一致，`SKILL.md` 路徑與檔案完整。
- `fileTotal` 等於檔案數、子目錄與 flags 相符。
- 兩個 `/* SKILL_DATA:... */` 產出標記唯一，並與播放器 `SNAPSHOT` 一致。
- 產生內容與既有 HTML 比對；`--check` 不會改檔案。

## 變更資料的正確順序

1. 更新 `skills-metadata.json`，保持來源 SHA、原文、目錄樹一致。
2. 執行 `node tools/build-dotnet-skills-data.mjs` 重新嵌入快照。
3. 執行 `--check` 及 Playwright 互動測試。
4. 更新 `research.md` 與 `plan.md` 記錄資料來源、版本差異。
5. 修改 Skill 數量或來源 SHA，屬於另外的上游同步工作；此產生工具暫時要求固定 108／17，須在該同步 Issue 一起調整並驗證。

## 非目標

- 不透過網路在瀏覽器即時讀取 GitHub API。
- 不把原始 SKILL.md 全文直接放進畫面造成版面擁擠。
- 不以 JSON 資料中的文件存在性宣稱安全、可信或可以執行。

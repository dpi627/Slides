# .NET Skills v2 — 安全評估與文件覆核契約

| 項目 | 說明 |
|---|---|
| 評估性質 | **非官方、教學用途的行為風險提示**；不是資安稽核或安全認證 |
| 資料來源 | [risk-assessments.json](risk-assessments.json) |
| 原始快照 | `dotnet/skills@2877c712edc20643b72f64e2983b168e6661d607` |
| 建立日期 | 2026-11-15 |
| 評估對象 | 108 個 Skill |
| 文件覆核 | **108／108 份已完成 AI 輔助來源文件核對**；不是獨立資安鑑證或人員簽核 |
| 文件核對分布 | S0:16、S1:0、S2:87、S3:5；**仍非實際執行結果** |

## 分級定義

| 等級 | 名稱 | 常見最大影響 |
|---|---|---|
| S0 | Read-only | 資料閱讀、比較、分析與建議；不直接修改專案 |
| S1 | Local-write | 撰寫可還原的本機文件或設定草稿，不執行程式／變更程式碼 |
| S2 | Execute / Code | 可能變更本機程式碼、安裝套件、執行建置、測試或腳本 |
| S3 | Sensitive / External | 發佈、外部權限設定、憑證操作、不可逆或系統級變更 |

此分級依官方適用情境與**最大可能行為**，而不是程式碼掃毒結果。Skill 真正執行什麼會受使用者提示、Agent 權限、開發環境與工作流影響。風險等級也不代表該 Skill 本身含有惡意內容。

## 評估資料契約

- `id`：同 [skills-metadata.json](skills-metadata.json) 的 `plugin/name`。
- `suggestedLevel`：保留最初用 Frontmatter／關鍵字規則推估的**候選等級**，便於與核對結果比較；此次有 38 筆被修正。
- `level`：只有 `reviewStatus=verified` 才能填寫；其餘是 `null`。
- `reviewStatus`：`pending`、`verified` 或 `needs-review`。
- `confidence`：來源文件核對的信心描述，不是科學上的安全機率或漏洞測試分數。
- `flags`：潛在行為類別，來源是靜態文件的提示；不是實際執行紀錄。
- `reasons`：評估說明；需明確標示未核對者。
- `evidence`：原始 SKILL.md 路徑、章節與短摘錄，版本必須吻合。
- `sourceCommit`、`reviewedAt`、`reviewMethod`、`overrideReason`：來源版本、核對時間、AI 文件核對方法與修改理由。

## 文件覆核示例（包含先前 6 筆）

| Skill | 已核對級別 | 理由 |
|---|---|---|
| `dotnet-msbuild/binlog-generation` | S2 | 執行 MSBuild 命令並收集 Binlog |
| `dotnet-test/run-tests` | S2 | 可執行專案測試命令 |
| `dotnet/setup-local-sdk` | S2 | 安裝專案本機 SDK 並修改 `global.json`，**不等於系統全域安裝** |
| `dotnet-ai/technology-selection` | S2 | 只有方案選型時可不修改檔案，但完整任務範圍也包含程式實作 |
| `dotnet-upgrade/migrate-dotnet9-to-dotnet10` | S2 | 修改專案目標 Framework、修正原始碼與驗證 |
| `dotnet-advanced/nuget-trusted-publishing` | S3 | 可能修改 GitHub Actions 與 nuget.org 的外部發佈政策 |

**2026-11-15 更新：原本 102 筆候選項目已逐項檢視來源文件並更新 `level`、`reasons` 與 `evidence`；目前 108 筆都標示為「來源文件已核對」。** 這代表 AI 輔助的文件行為分級，不表示人類安全專家已覆核、程式碼已執行驗證或 Skills 保證安全。

- 來源核對：固定版本 108 份 `SKILL.md`、129 份 `references/` 及 8 份 `scripts/`（位於 5 個 Skill）。
- 對照變更：38 筆原始關鍵字候選被修正；仍保留 `suggestedLevel` 與 `overrideReason` 以便追蹤。
- 分級採**最大可能的實際操作**：例如可改資料庫、使用 `sudo` 改系統配置列為 S3；只負責規劃／檔案索引／分析的 Skill 為 S0；程式碼修改及 CLI 命令多列為 S2。
- 詳細 108 筆索引見 [risk-audit-2026-11-15.md](risk-audit-2026-11-15.md)，個別來源摘錄見 [risk-assessments.json](risk-assessments.json)。
- 仍需使用者在執行前確認每項命令作用範圍、環境權限和可能副作用；這不是實際執行驗證與獨立人工資安簽核。

## 附屬腳本與來源目錄

- `skills-metadata.json` 的 `hasScripts` 只代表來源套件中有 `scripts/` 子目錄。
- 目前來源快照中，有 `scripts/` 的 Skill 為 5 個；這個數字不代表有 5 個 Skill 一定會執行腳本。
- `executesBundledScripts` 是文件描述的**可能執行行為**，已核對附屬腳本與 SKILL.md 的呼叫途徑；**不會因 `hasScripts` 自動設為 true**，也不表示此次稽核真的執行腳本。
- 類似 `DO NOT USE FOR`、`do not delete` 的否定語句不應被視為正向執行指令。
- 使用者應閱讀官方 `SKILL.md` 並自行審核執行內容、權限、可能的檔案變更與網路操作。

## 版本維護與品質檢查

1. 若上游 commit 變更，所有相關評估轉為 `needs-review`，不可沿用先前 verified 狀態。
2. 對每筆來源文件評級記錄具體來源、理由、核對方式與日期。
3. 不允許用正規表示式搜尋某個關鍵字就把所有 Skill 自動評為 S3。
4. 確保 108 筆 ID 都有風險資料；JSON-to-HTML 建置工具缺失就失敗。
5. UI 應同時顯示 **候選級別／核對狀態**；用文字標籤輔助顏色。
6. 文件來源核對已涵蓋 108 筆；若需要人類安全專家簽核或動態執行／程式碼安全稽核，仍須另外規劃，不可將本文件核對當成完整安全認證。

## UI 與測試

- Explorer 支援 `S0–S3` 與「尚未完成來源核對」篩選，並顯示分級證據。
- Playwright 驗證 108 筆皆有安全證據、已核對範例、待審核分布和互動標籤。
- 本簡報不執行 Skills、腳本或 GitHub 動作，安全級別不會觸發任何執行行為。

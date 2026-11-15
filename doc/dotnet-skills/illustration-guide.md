# .NET Skills v2 — 第一批插圖設計規範

| 項目 | 說明 |
|---|---|
| 類型 | 原創幾何 SVG 技能插圖（手工繪製的向量圖形） |
| 狀態 | 第一批 10 個 Skill 已建立，待 PR 視覺確認 |
| 資料來源 | [illustrations.json](illustrations.json) |
| 畫布尺寸 | 160 × 160、正方形、安全邊距 |
| 主題 | GitHub Dark × Microsoft Blue，柔和漸層、圓角、少量可愛細節 |
| 發佈方式 | 編譯時以 Data URI 嵌入單一 HTML，不需要外部素材網址 |
| 授權來源 | 本 Repository 原創圖形，未使用第三方 Logo 或複製作品 |
| 製作日期 | 2026-11-15 |

## 第一批 10 項

| Skill | 畫面主題 |
|---|---|
| csharp-expert | 程式碼方塊與括號 |
| setup-local-sdk | SDK 工具箱 |
| technology-selection | AI 選型分岔節點 |
| dotnet-webapi | Web API 伺服器與資料路徑 |
| author-component | Blazor UI 元件拼圖 |
| optimizing-ef-core-queries | 資料庫與速度線 |
| dotnet-maui-doctor | 行動裝置健康檢查 |
| binlog-generation | 建置紀錄波形 |
| code-testing | 測試檢核板 |
| migrate-dotnet9-to-dotnet10 | 框架升級階梯 |

## 實作與替代行為

- 統一由 `tools/build-dotnet-skills-data.mjs` 核對來源 ID 並嵌入 `pub/dotnet-skills/index.html`。
- 圖像只供展示，不能提供編輯器命令或當作操作安全保證。
- 有插圖的卡片顯示 1:1 縮圖，詳細資訊顯示較大圖；沒有插圖的 98 項使用文字 fallback。
- SVG 不應包含 script、外部 image、事件 handler 或第三方商標。
- Playwright 測試必須確認 10 張圖片正確載入，其他功能不依賴圖片。
- 此批為向量圖直接創作，**不是**宣稱已透過 ImageGen 生成 108 張獨立圖片；後續如需 AI 生成圖片，請在另一個 Issue 管理風格核對、素材壓縮和版權。

## 後續擴充

- 先由實際截圖確認圖像在深色背景／小圖尺寸下的辨識度。
- 視需要為剩餘 Skill 建立新插圖、或者使用同 Plugin 共用插圖；缺圖並不阻礙搜尋、安全與目錄結構功能。
- 所有圖片必須保留 `skillId`、`alt`、`concept`、`styleVersion` 與產製方式資訊，避免後續資料漂移。

# .NET Skills Explorer v2 — UI/UX 與工程設計規格

| 欄位 | 內容 |
|---|---|
| 主題 | \`dotnet-skills\`（既有主題原地升級，不改 slug） |
| 文件性質 | v2 設計基準／AI Agent 可執行規格（**不是**已完成實作） |
| 狀態 | 設計基準，#4–#5 已在 PR #13 合併；#6–#11 實作於 PR #14，待最終驗證 |
| 建立日期 | 2026-11-15 |
| 上游教學快照 | \`dotnet/skills@2877c712edc20643b72f64e2983b168e6661d607\`（目前教材基準，非宣稱最新版） |
| 既有成果 | \`pub/dotnet-skills/index.html\`：23 scenes、17 Plugins、108 Skills、三個頁籤 |
| 核心規範 | [doc/conventions.md](../conventions.md)、[plan.md](plan.md)、[research.md](research.md) |
| Issue 追蹤 | \`v2-issue-plan.md\` 與 GitHub Epic |

## 0. 決策摘要與不得破壞的行為

**產品定位：** 將「可逐頁播放的教學簡報」升級成「簡報 + 可搜尋的 Skill Explorer」。它不是 Skill 執行器，不得代替使用者執行上游腳本。

保留既有內容、契約與使用方式：

1. 以 \`pub/dotnet-skills/index.html\` 為預設交付，單份 HTML；必要圖檔可依專案規範放 \`pub/dotnet-skills/assets/\`，但需評估 Artifact 離線／跨站限制。禁止偷偷替換成 SPA 框架、後端或 PPTX。
2. 既有播放引擎第一段 \`<script>\`、\`window.deck\` API、23 個場景、方向鍵／P／R／N／F／Home／End、\`#sN\` 深連結須回歸測試通過。
3. 現有 108 筆資料包含 \`plugin/name/desc/official/when/avoid/steps/files/fileTotal/subdirs\`；擴充模型時不得遺失官方出處或既有卡片內容。
4. 不改其他簡報的 THEME，不直接修改 \`pub/index.html\` 生成區；完成後用 \`tools/build-portal.mjs\`。
5. 不將來源 \`references/\`、\`scripts/\` 解釋為技能「執行後一定會產生的檔案」；「來源套件」與「預期產物」始終分開。
6. 安全分級只做**風險提示**，不是資安保證；資料來源、判斷與尚待人工核對項目必須可追溯。

## 1. 使用情境與成功標準

主要對象是 .NET 開發者、初次接觸 AI Skills 的同仁，以及投影講解者。

- 觀眾：按方向鍵觀看教學，點擊「探索 Skills」可暫停自動播放並打開搜尋 Explorer；關閉後回到原段落／播放進度。
- 查找者：輸入 \`EF Core\`、\`MSTest\`、\`binlog\`、\`升級\`、\`scripts\` 等關鍵字，在全部 108 項搜尋，再搭配 Plugin、風險、附屬檔案篩選。
- 評估者：選技能時，可直接看到風險層級、依據原文、可能作用範圍，以及來源的目錄樹。
- 教學者：開啟卡片顯示官方 SKILL.md、練習 Prompt，隨時返回技能地圖與原場景。
- 維護者：上游清單或安全判斷更新後，有固定來源、結構化資料與可回歸的測試。

**可驗收結果：** 108 筆皆可選、篩、檢視來源樹；每筆都有安全分級（或明確「待審核」，不得默認安全）；遊戲式動畫不是必要條件，但操作微動畫不掉幀、不阻礙鍵盤及減少動態模式。

## 2. 視覺識別：GitHub Dark × Microsoft

採「GitHub 深色中性底」為主、GitHub Blue 為主要互動色；Microsoft Blue 作為 .NET 主題識別的輔助色，不要使用官方 Logo 假冒背書。色彩值是此專案建議設計系統，不代表 GitHub／Microsoft 官方 CIS。

### 2.1 THEME token 契約

只改本主題 \`<style>\` 中 \`THEME:BEGIN ... THEME:END\` 的 token **值**，維持 token 名稱、衍生 token、播放器 CSS／JS 不變。建議：

| token | v2 值 | 用途 |
|---|---|---|
| \`--void\`, \`--ink\` | \`#0D1117\` | 外框與舞台 |
| \`--panel\` | \`#161B22\` | 一般面板 |
| \`--raise\` | \`#21262D\` | Hover／選取狀態 |
| \`--line\` | \`rgba(139,148,158,.16)\` | 次要邊線 |
| \`--line-2\` | \`rgba(139,148,158,.36)\` | 可辨識邊線 |
| \`--grid\` | \`rgba(139,148,158,.05)\` | 背景線 |
| \`--fg\` | \`#E6EDF3\` | 主要文字 |
| \`--dim\` | \`#A8B3C1\` | 次要文字 |
| \`--faint\` | \`#8B949E\` | 輔助文字，須確認 AA 對比 |
| \`--accent\` | \`#58A6FF\` | 連結／操作重點 |
| \`--on-accent\` | \`#0D1117\` | 強調色上的文字 |
| \`--ok\`, \`--fail\`, \`--run\` | \`#3FB950\`, \`#F85149\`, \`#79C0FF\` | 語義狀態 |
| \`--code\`, \`--code-fg\` | \`#010409\`, \`#E6EDF3\` | 程式碼視窗 |

本主題另設 \`/* TOPIC tokens */\`，例如 \`--ds-ms-blue:#0078D4\`、\`--ds-risk-s0\` 至 \`--ds-risk-s3\`；主題專屬 CSS 不直接散落硬編碼色票。風險色僅用於風險語義，並以文字與圖示輔助，不單靠顏色區別。

### 2.2 元件風格

- 圖示優先使用簡單線性 SVG，尺寸 18–24px，不用 emoji。類別配圖與 Icon 有不同用途，不混淆。
- 標題層次：場景大標題 44–52px；區塊標題 24–28px；列表卡片名稱 18–21px；投影可閱讀內文 17–20px。
- 小卡圓角約 12px；大面板 16px；選取態使用邊線／深淺／極小位移；陰影適量。
- 首頁改為「大標題 + 17 Plugins／108 Skills 視覺數據 + 代表性 Skill 插圖」，中段保留教學節奏，不是把首頁做成純管理後台。
- 類別使用小色帶與一致 icon，但不能讓不同 Plugin 色彩搶過搜尋結果與風險標示。

## 3. 頁面資訊架構與線框

固定舞台 1600×900；左右內距依既有 \`.scene\` 規範，**內容區高度以約 650px 計算**。避免讓卡片溢出舞台，僅在明確設定 \`overflow:auto\` 的區塊內捲動。

### 3.1 Presentation Mode（既有）

- 保留 23 個教學 scenes、原本講稿與播放器控制列。
- 在封面、技能地圖及每個 Plugin 場景增加「探索全部 Skills」入口（\`data-interactive\`）。
- 點 Skill／Plugin 與過濾結果時可開啟 Explorer；返回時不重置原有 \`scene/beat\`。

### 3.2 Explorer Mode（新互動層）

在 \`.stage\` 內建置有合理層級的浮層／面板，不建立額外播放 scene，維持 23 scenes 計數與 \`#sN\`。

\`\`\`text
┌─────────────────────────────────────────────────────────────────────────┐
│ .NET SKILLS   [ 搜尋：名稱、Plugin、描述…                     ] [關閉 X] │
├──────────────────┬────────────────────────┬─────────────────────────────┤
│ FILTERS / LIST    │ SKILLS RESULTS          │ SKILL DETAIL                │
│ Plugin: All ▼     │ 108 results             │ 名稱  [S2] [scripts]        │
│ Risk: All ▼       │ ┌────────────────────┐   │ 插圖 / 簡短摘要             │
│ □ scripts/        │ │ csharp-expert  S0  │   │                             │
│ □ references/     │ │ dotnet       docs  │   │ 用途 / 檔案 / 安全 / 練習   │
│ Clear filters     │ └────────────────────┘   │ ┌─────────────────────────┐ │
│                  │ ┌────────────────────┐   │ │ 來源樹與風險證據可捲動 │ │
│                  │ │ ...                │   │ └─────────────────────────┘ │
└──────────────────┴────────────────────────┴─────────────────────────────┘
\`\`\`

**推薦內容寬度配置（在可用 1432px 之內）：** Filter 220px、結果清單 410px、詳情面板 750px、間隔 14–20px；以實際容器測量調整，而不是寫死超出可用寬度。底部留出播放器頁尾安全距離。列表／詳情各自可捲動，Header 與關閉控制固定。

- 桌面簡報優先；狹窄視窗仍由既有播放器等比縮放，觸控靶區至少 44px（縮放前）。
- 打開 Explorer 暫停自動播放；關閉後**維持暫停**，不自動恢復，避免意外跳段。
- 與播放器的鍵盤事件隔離：在輸入框／下拉選單中，左右鍵不得換投影片；\`Escape\` 關閉 Explorer；焦點回到「開啟 Explorer」按鈕。
- Explorer 可維持 \`query/plugin/risk/flags/sort/selectedSkillId\` 的 session 記憶，但不得因開關而遺失篩選；初次開啟選全部。

### 3.3 Skill 詳頁資訊

上方：簡介、Plugin、S 等級＋證據摘要、\`scripts\`／\`references\` 標記、插圖位置。

下方頁籤固定：

1. **用途**：中文摘要、原文 \`when/avoid\`、版本限制／練習 Prompt。
2. **目錄**：來源 \`SKILL.md\` 與 \`references/\`、\`scripts/\` 的檔案總管樹；另有獨立「執行後可能產物」區，絕不混排。
3. **安全**：S0–S3 或待審核、風險 flags、判斷依據及原始檔定位、人工確認紀錄。
4. **官方規範**：上游摘要、章節與固定 commit 連結。

## 4. Skills 資料模型與建置管線

目前 \`SKILL_INDEX\` 嵌在單一 HTML 第二段 script。v2 拆出 **可審核的資料來源**，再於建置時嵌回單一 HTML；不要讓瀏覽器執行時 \`fetch()\` GitHub API，兼顧 Artifact 與離線開檔。建議新增：

\`\`\`text
doc/dotnet-skills/
├── v2-design.md
├── v2-issue-plan.md
├── skills-metadata.json         # 108 筆用途與檔案快照，無憑證
├── risk-assessments.json        # 人工可審核安全層級、flags、來源
└── check-interactivity.mjs      # 擴充原有互動測試
tools/
└── build-dotnet-skills-data.mjs  # 產出可嵌入 HTML 的資料
pub/dotnet-skills/
├── index.html                   # 仍為自含單一檔案
└── assets/                     # 經核准才加入圖片素材
\`\`\`

建議的 JSON 契約（示意，**不是已產生的真實分級**）：

\`\`\`json
{
  "id": "dotnet-msbuild/binlog-generation",
  "plugin": "dotnet-msbuild",
  "name": "binlog-generation",
  "summaryZh": "收集建置記錄供診斷",
  "keywords": ["msbuild", "binlog", "build"],
  "source": {
    "repo": "dotnet/skills",
    "commit": "2877c712edc20643b72f64e2983b168e6661d607",
    "path": "plugins/dotnet-msbuild/skills/binlog-generation/SKILL.md"
  },
  "files": [
    {"path": "SKILL.md", "kind": "file"}
  ],
  "capabilities": {
    "hasScripts": false,
    "hasReferences": false,
    "mayExecuteCommands": true,
    "mayWriteFiles": true,
    "mayAccessNetwork": false,
    "mayMutateExternal": false,
    "mayUseSecrets": false,
    "mayChangeSystem": false,
    "mayPerformDestructiveAction": false
  },
  "risk": {
    "level": "S2",
    "reviewStatus": "pending",
    "confidence": "low",
    "reasons": ["Skill 的主要用途是產出 MSBuild Binlog，涉及本機執行建置命令。"],
    "evidence": [
      {"sourcePath": "plugins/dotnet-msbuild/skills/binlog-generation/SKILL.md", "section": "Commands That Require /bl", "excerpt": "dotnet build"}
    ],
    "reviewedAt": null,
    "overrideReason": null
  }
}
\`\`\`

工程規則：

- ID 一律 \`plugin/name\`，跨 Plugin 同名不可碰撞。
- \`files\` 必須是來源 Git Tree 的真實相對路徑；記錄檔案數、可辨識 \`scripts/references/assets\`。
- 資料完整性：總筆數與 Plugin 群組合計一致、ID 不重複、來源 \`SKILL.md\` 連結有效、所有 Skill 都有 risk 欄（至少 \`pending\`）。
- 建置時同一份資料驅動搜尋列表、類別統計、詳頁、安全 badge、過濾器，不允許複製 108 份平行資料。
- 新版本上游對照工作與 v2 UI 改版分離，不在本次默默變動 108 的來源快照。

## 5. 搜尋、列表、篩選與互動狀態

### 5.1 搜尋契約

即時搜尋（輸入後約 100–150ms debounce，可用 120ms），**只查本機資料、不呼叫網路**。

搜尋欄位：\`name\`、\`plugin\`、\`summaryZh\`、\`keywords\`、官方摘要 \`when/avoid\`。以 \`String.prototype.normalize("NFKC")\`、\`toLocaleLowerCase()\` 正規化；空白拆詞，詞與詞採 AND，單詞可命中不同欄位。中文連續字串直接 \`includes\`；\`net10\` 與 \`net10.0\` 先以一般子字串匹配，不實作不明確的語意檢索。

排序預設：精確名稱 > 名稱前綴 > 名稱包含 > Plugin 名稱 > 中文摘要 > 其他欄位；同分按 \`plugin/name\` 穩定排序。可切換「名稱 A–Z」及「Plugin 分類」。

### 5.2 多條件篩選

- Plugin：All / 17 組，單選；v2 可擴充複選但非必要。
- 風險：All / S0 / S1 / S2 / S3 / 待審核。
- 目錄特徵：\`hasScripts\`、\`hasReferences\`、\`hasOtherFiles\`。
- 行為特徵：\`mayExecuteCommands\`、\`mayWriteFiles\`、\`mayMutateExternal\`（可選可折疊）。
- 不允許把「只是有 scripts 目錄」等同「必定會執行」；兩者提供獨立旗標。

多條件 AND；相同欄位互斥條件用單選。清除全部篩選回到 108 筆。沒有結果需顯示「找不到符合條件的 Skill」及「清除條件」；必須展示 \`n / 108\` 結果筆數。

### 5.3 狀態、快捷鍵、安全

- 清單結果選取有明確 \`aria-selected\`；若選取項目因搜尋消失，選第一筆或進入「尚未選取」狀態，不顯示錯誤的詳細資料。
- \`Enter\` 選取，\`Escape\` 清除建議／關閉 Explorer；焦點循環、可見 focus outline，適當的 \`role=dialog\`／\`aria-label\`。
- 不使用 HTML \`innerHTML\` 拼接搜尋字串或原始來源資料；使用 \`textContent\`，避免 XSS 與破壞 Markup。高亮字串如有需要用安全的 Text node 拆段處理。
- 預設搜尋結果不能觸發 GitHub 導航；只有「查看原始檔」是外部連結，\`target="_blank" rel="noopener noreferrer"\`。

## 6. 安全層級：依可執行行為而非目錄名稱

### 6.1 分級語義（**此簡報自訂，非上游官方評等**）

| 等級 | 名稱 | 主要效果／最大範圍 | 範例行為 |
|---|---|---|---|
| **S0** | Read-only | 只讀、解說、產出分析回覆，不修改工作區 | 比較、讀取、建議 |
| **S1** | Local-write | 修改本機可還原的文件、設定草稿等，不執行命令或修改程式碼 | 寫 Markdown 計畫 |
| **S2** | Execute / code | 修改程式碼、執行本地建置／測試／腳本、安裝本機套件 | \`dotnet test\`、MSBuild、改原始碼 |
| **S3** | Sensitive / external | 涉及遠端寫入、憑證、部署、系統層級變更、刪除或難還原行為 | Push／Publish、寫 secrets、系統安裝、不可還原清除 |

**最高可能影響優先：S3 > S2 > S1 > S0**。含 \`scripts/\` **只標示「附帶腳本」及建議人工審核**，除非來源明確要求「執行」才至少 S2；本機輸出變更與遠端變更須分開。只有文件出現 \`delete\` 等字，若是禁止條款或反面示例，不可當作已執行的證據。

### 6.2 行為證據與覆核

固定的行為 flags：

\`readsFiles\`, \`writesDocs\`, \`writesCode\`, \`executesCommands\`, \`executesBundledScripts\`, \`installsDependencies\`, \`networkAccess\`, \`externalMutation\`, \`secretsAccess\`, \`systemMutation\`, \`destructiveAction\`, \`spawnsAgents\`。

- 明確顯示 \`reviewStatus: verified | pending | needs-review\`；**待審核不能冒稱已確認 S0**。
- 自動規則只能產出候選等級（\`suggestedLevel\`），最終 \`level\` 與來源證據經人工審查後變 \`verified\`。
- 證據至少包含來源 \`SKILL.md\` 路徑、章節、短摘錄與行為種類；附屬 \`scripts/\` 需要解析用途及被呼叫的位置。
- 人工覆寫必須有理由與日期，不允許靜默覆蓋；隨來源 SHA 變化標成 \`needs-review\`。
- 風險徽章同時寫出 \`S2 · 執行／改程式\`、\`待審核\`；可用 \`S0–S3\` 篩選，也可查旗標。
- 只讀是行為界線，不代表內容可信、模型永不執行其他動作。介面保留「使用前閱讀 SKILL.md」說明。

### 6.3 安全評估品質閘門

1. 對 108 個 Skill 全部建立 \`risk\` 記錄，缺失視為錯誤。
2. 還未人工覆核的項目必須明顯標 \`pending\`，且在驗收報告揭露數量。
3. 建立表格交叉驗證命令與操作行為，至少包含 \`binlog-generation\`、\`code-testing\`、\`setup-local-sdk\`、\`nuget-trusted-publishing\`、\`migrate-dotnet9-to-dotnet10\`、\`technology-selection\`；上述僅是審查案例，不預先宣稱確定等級。
4. 測試不能只檢查字串 \`scripts\` 就把全部升成 S3；同時確認否定句與說明性範例不會被誤判。

## 7. 檔案總管視覺與資料真實性

- 使用檔案總管語意：目錄可展開／收合、縮排、文件／資料夾線性圖示、深灰面板與定位 breadcrumb。
- 每個 Skill 顯示根目錄、\`SKILL.md\`、\`references/\`、\`scripts/\`、其他來源資源；檔案數與有無腳本標籤取自來源結構化資料。
- 不要把 \`files\` 列表只取前 40 筆卻讓人以為是完整樹。若資料有 \`fileTotal > files.length\`，顯示「尚有 N 個未展示」，提供來源資料連結，或在建置階段輸出全部。
- 對有腳本的節點，標出「此檔存在」與「是否會被執行」**兩種不同訊號**；前者由樹得知，後者需要行為評估證據。
- 預期產物使用另一個清楚的標題與區隔樣式，僅對官方明示的輸出填寫範例，其他標「因任務而異」。

## 8. Motion Design 與效能

主題僅加入微動態，不動既有播放引擎動畫契約：

| 動作 | 建議時長 | 動畫方式 |
|---|---:|---|
| Skill 卡 hover | 140–180ms | \`transform: translateY(-2px)\`、邊框／陰影 |
| Explorer 開啟／關閉 | 200–240ms | \`opacity\` + \`translateY(10px)\` |
| 詳情切換 | 160–220ms | 純 \`opacity\`／小位移 |
| 檔案樹展開 | 160ms | 內容透明度與固定量位移，不可讓底部越界 |
| 篩選結果切換 | 120–180ms | opacity；防止大量列表動態造成卡頓 |
| 選中條／頁籤底線 | 140–200ms | transform，避免反覆重排 |

- 偏好 \`transform\`、\`opacity\`；不為 108 張卡同時施加動畫，最多視覺第一批 8–12 張依序進入。
- 禁止無限跳動的主要裝飾、粗重視差、沒有結尾的輪播；保護投影可讀性。
- \`prefers-reduced-motion: reduce\` 時移除移動／彈跳，狀態仍正確立即顯示。
- Explorer 開啟時播放器自動播放停止；離開頁面需銷毀事件處理器／requestAnimationFrame。
- 108 筆即時篩選在一般桌面上須接近即時，目標操作到畫面更新小於 150ms；測試環境以相對性能檢查，不將 CI runner 硬設為 FPS KPI。

## 9. 插圖系統（後續素材 Issue）

此規格**不等於已生成圖片**。先建立一致視覺語言，再產出第一批，避免 108 份互不一致的圖。

- 視覺：簡潔、可愛、精緻的平面幾何／微立體（soft isometric），GitHub Dark × Microsoft Blue；中性背景、柔和陰影、少量輔助色、無字、無 Logo、無 emoji。
- 尺寸：以方形 1:1 為基本 Hero 資產，周圍留 12% 安全邊界；在卡片中裁為 72–96px，在詳頁為 160–200px。
- 概念：用抽象的工具／資料型態，而不是畫真人；例如測試燈號、C# 方塊、Binlog 示波器、版本升級階梯。
- 先選 10 張代表性 Skill：\`csharp-expert\`、\`setup-local-sdk\`、\`technology-selection\`、\`dotnet-webapi\`、\`author-component\`、\`optimizing-ef-core-queries\`、\`dotnet-maui-doctor\`、\`binlog-generation\`、\`code-testing\`、\`migrate-dotnet9-to-dotnet10\`；核准後再擴成每 Plugin 一張或更多 Skill。
- 版權：需為新生成或有合法授權的素材；不得直接模仿或冒用 Microsoft／GitHub 標誌。圖片沒有通過品質審查時使用內建 SVG fallback。
- 只將選定且最佳化的輸出加入 Repo；不要把生成 Prompt、未選稿、原始大圖全部放在 \`pub/\`。
- 若使用圖片生成服務，應記錄每張素材對應 Skill、創作說明、授權／產生方式、來源版本及是否已通過人工審查。

**統一示例 Prompt：**

> 一個用於 .NET 開發者教學簡報的原創 1:1 小插圖，主題是「{SKILL 名稱與抽象技術意象}」，精緻可愛的簡潔幾何形狀，略帶 soft-isometric 厚度、柔和陰影，深色背景可辨識，主色 GitHub Blue #58A6FF、Microsoft Blue #0078D4，搭配柔和冷灰與少量暖色，無文字、無字母、無商標、無 UI 截圖，主體完整置中、邊緣保留留白，一組插圖視覺風格一致。

## 10. 工程拆分與檔案權責

| 工作 | 主要責任 | 預期影響 |
|---|---|---|
| Design tokens | 本主題 THEME／TOPIC tokens，場景 CSS | \`pub/dotnet-skills/index.html\` |
| Data schema | 原始 Skill metadata + risk evidence + build script | \`doc/dotnet-skills/*\`、\`tools/build-dotnet-skills-data.mjs\` |
| Skill Explorer | 單一列表、搜尋、過濾、詳頁、焦點管理 | 本主題第二段 script 與場景元素 |
| Safety | 判斷規則、標記、證據、人工覆核 | \`risk-assessments.json\`、顯示元件 |
| File explorer | 可展開目錄、來源與產物隔離 | 主題 UI／metadata |
| Motion | transition + reduced-motion | 主題 CSS／互動 JS |
| Illustration | 統一風格素材／fallback | 主題資產與卡片視圖 |
| QA | 自動播放、交互、可及性、入口頁 | \`check-interactivity.mjs\`、\`check-deck.mjs\`、CI |

**資料同步順序：** 基礎 metadata → 風險模型 → Explorer 搜尋／篩選 → 檔案總管／詳頁 → Motion／Illustration → 完整 QA／入口頁。避免先建立兩套不同的 Skill 陣列再嘗試合併。

## 11. 驗收與回歸矩陣

### 必須通過的功能測試

- [ ] 預設列表 108 筆，分類合計 108；每張卡都有唯一 ID、正常原始文件連結。
- [ ] 搜尋英文名稱／中文用途／Plugin／描述皆可；大小寫／全半形／空白組合正常。
- [ ] 關鍵字 + Plugin + Risk + hasScripts 篩選交集正確；清除後恢復 108。
- [ ] 不存在的關鍵字顯示空狀態；沒有失效的選取內容。
- [ ] 108 筆都能開啟詳頁、四頁籤、來源樹及官方指引；長清單可捲動但沒有舞台外溢。
- [ ] 108 筆都有安全評估記錄，\`pending\` 明確顯示，原文依據可追溯。
- [ ] 含 scripts 但未使用的 Skill 不被單靠目錄強制判為 S3。
- [ ] Explorer 開關維持原 scene／beat；播放器與搜尋框鍵盤互不干擾。
- [ ] 連續搜尋與點擊不產生 console／page errors，無資料重複或篩選狀態不一致。
- [ ] \`prefers-reduced-motion\` 下動畫停用，功能仍正確；Playwright 標準與 reduced 均通過。
- [ ] 無障礙：Tab 順序、Escape、焦點可見、按鈕可辨識、對比度檢查。
- [ ] 入口頁使用 \`tools/build-portal.mjs\` 產生；不手改 DECKS 區塊。
- [ ] Windows CI 通過，\`node tools/check-deck.mjs pub/dotnet-skills/index.html\`、\`--reduced\`、\`node doc/dotnet-skills/check-interactivity.mjs\`。
- [ ] \`plan.md\` 版本紀錄及 README 狀態反映實際交付；未拿到 Artifact URL 不得宣稱已公開。

### 額外品質檢查

- 1600×900 舞台、完整投影、瀏覽器縮小時按鍵仍能操作；CDN 不可用也不影響主要搜尋及檔案樹。
- 多次打開與關閉 Explorer 不產生重複事件監聽或記憶體大幅增加。
- Image 失敗時不顯示破圖；有文字替代、靜態 SVG fallback。
- 視覺截圖檢查各 Plugin 極端情境：1 筆 Skill、21/24 筆、最長名稱、最多檔案節點。
- 上游版本已固定，分級證據不得與未對應的新版文本混用。

## 12. 明確不做

- 不在教學簡報直接執行 Skill 腳本、部署、安裝套件或 GitHub 修改動作。
- 不將安全等級宣稱成官方鑑證、零風險或自動掃描結果。
- 本次不承諾一次製作 108 張獨立圖片；第一批確認風格後再擴充。
- 不要求建立後端、帳號登入、資料庫、雲端 API 或即時從 GitHub 抓資料。
- 不修改 \`mattpocock-skills\` 或其他主題的 UI 與播放器。

## 13. 追蹤與發佈

- 依 \`v2-issue-plan.md\` 及連結 Issue 逐項開發；每項 Issue 有明確 DoD、檔案範圍與前置條件。
- v2 完成時建立實作 PR；CI 成功、人工檢視素材及風險標記後才合併。
- 若尚未在 Claude Artifact 發佈，應保留「尚未發佈」與本機 HTML 入口，不得編造線上 URL。

# 積木拆解軟體架構 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `clean-architecture` |
| 狀態 | v1 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/clean-architecture/index.html` |
| 線上版本 | https://claude.ai/artifact/KV375Cimcdne2hVNs3qvCh |
| 最後更新 | 2026-11-14 |

## 1. 目標

用一個可以旋轉、逐步拆開的 3D 積木小店，讓觀眾看懂：使用者看到的畫面之下，一個功能是分成哪幾層在運作；全部寫在一起為什麼難改；分層之後，每一層放什麼、誰可以依賴誰。看完之後，非開發者能說出「畫面、流程、規則、資料」是分開的四塊；工程師能把自己手上的程式對應到 Presentation、Application、Domain、Infrastructure，並知道一個新功能該加在哪裡。

需求方原始需求（摘要）：精緻的立體積木模型代表一個軟體專案；用常見的架構舉例（Clean Architecture）；隨簡報播放逐漸解體、分成多個部分並逐一說明；模型可旋轉；最後拆成一塊塊積木攤平在桌面；背景是乾淨潔白、北歐風的桌面，配件白色系，佐以卡其、白橡木、淺棕皮革。

## 2. 受眾

- 對象：非開發者；初學的工程師；有多年經驗但少接觸架構的工程師。
- 可以預設會的：用過有表單和按鈕的系統；工程師寫過按鈕事件、寫過 SQL。
- 不能預設會的：分層、依賴方向、介面與實作分開、MediatR、CQRS、Dapper、ASP.NET Core。
- 表達方式：每個積木部位只對應一個架構角色和一個真實的類別名稱；程式碼只出現在兩處。

## 3. 形式

- 類型：互動式網頁簡報（逐步解說為主，可自動播放）
- 規模：17 段、46 步，自動播放約 5.6 分鐘
- 講稿：每段附講稿（`N` 鍵開啟）
- 3D：three.js r186（`three@0.186.1`，importmap 指向 jsDelivr）。整份簡報共用一個常駐的 3D 場景，模型可拖曳旋轉、滾輪縮放；點一下（沒有拖曳）是下一步。
- 其他輸出：無。

## 4. 主軸範例

一間接訂單的積木小店 `ACME`，功能只有訂單的 CRUD。

- **最簡版本：**顧客在店面按「送出訂單」。先看「全部寫在一起」的寫法：一個 `btnSubmit_Click` 裡同時讀畫面、算金額、寫資料庫。
- **逐步加深：**
  1. 同樣的功能改成分區的小店，掀開屋頂看到四區。
  2. 逐層拆開：店面（畫面、`OrdersController`）→ 訂單小單（`CreateOrderRequest`／`CreateOrderResponse`，由 mediator 送出）→ 工作檯（Handler，寫入區與查詢區分開）→ 金庫（`Order`）→ 倉庫（`OrderRepository`，Dapper＋SQL）。
  3. 跟著一張訂單走一遍：建立訂單（Command）、查詢訂單（Query），左側逐層顯示程式片段。
  4. 依賴方向一律向內；換倉庫、換店面、加一張工作檯，其他不動。
  5. 全部拆成單塊，依層攤平在桌面。

### 小店、架構、類別的對應

| 小店部位（模組） | 架構層 | 訂單範例 | 積木主色 |
|---|---|---|---|
| 招牌、櫥窗、門 `facade` | Presentation：畫面 | 訂單頁面 | 藍 |
| 點餐窗口 `window` | Presentation：Controller | `OrdersController` | 深藍 |
| 訂單小單、傳送帶 `belt` | Application：Request／Response、mediator | `CreateOrderRequest` → `CreateOrderResponse` | 白單、灰軌 |
| 工作檯：寫入區 `cmd`／查詢區 `qry` | Application：Handler（CQRS） | `CreateOrderHandler`、`UpdateOrderHandler`、`DeleteOrderHandler`／`GetOrderHandler`、`ListOrdersHandler` | 紅／橘 |
| 金庫 `vault` | Domain：Entity | `Order` | 黃 |
| 倉庫貨架、後門管線 `store` | Infrastructure | `OrderRepository`（Dapper＋SQL）、資料庫 | 綠 |
| 屋頂、外牆、底板 `roof`／`walls`／`base` | 專案外殼 | `Program.cs` | 白、卡其 |

### 畫面上的程式（兩處）

1. **全部寫在一起**（第 03 段）：WinForms 的 `btnSubmit_Click`，同一個函式裡有畫面、規則、SQL 三種工作，用三種顏色標示。
2. **拆開之後**（第 11、12 段）：
   - `OrdersController`：`Create(CreateOrderRequest)` 回傳 `CreateOrderResponse`，內容只有 `sender.Send(request)`。
   - `CreateOrderRequest(string Product, int Quantity) : IRequest<CreateOrderResponse>`、`CreateOrderResponse(int Id, decimal Total)`、`CreateOrderHandler`。
   - `Order`：`Total` 的計算規則。
   - `IOrderRepository`（Application）與 `OrderRepository`（Infrastructure）：`INSERT … OUTPUT INSERTED.Id`、`SELECT … WHERE Id = @id`。
   - 查詢端：`GetOrderRequest(int Id)` → `GetOrderResponse(int Id, string Product, int Quantity, decimal Total)`，不經過 `Order`。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 完整小店在白色桌面上緩慢自轉；標題與操作提示 | 1 |
| 01 | 一 · 看得到的 | 使用者只看到店面 | 招牌、櫥窗、門就是 App 的畫面；按鈕「送出訂單」 | 2 |
| 02 | 一 | 按下「送出訂單」之後 | 相機繞到背後：店面後面還有很多東西 | 2 |
| 03 | 二 · 全部寫在一起 | 一個按鈕事件包辦一切 | 混色的一大坨櫃台；`btnSubmit_Click` 裡三種工作三種顏色 | 3 |
| 04 | 二 | 想改一個地方 | 要換資料庫：SQL 積木散在各處，抽出來整坨就鬆了；加手機版、改規則也一樣 | 3 |
| 05 | 三 · 分層 | 換個蓋法：先分區 | 掀開屋頂俯視：店面、工作檯、金庫、倉庫對應四層 | 2 |
| 06 | 三 | 店面：Presentation | 畫面與 `OrdersController`：只收單、回覆，不做判斷 | 3 |
| 07 | 三 | 訂單小單：Request／Response | 每個動作一張單：Request 進、Response 出；mediator 把單送到唯一的 Handler | 3 |
| 08 | 三 | 工作檯：Handler 與 CQRS | 一張單一張工作檯；寫入區（Command）和查詢區（Query）分開 | 3 |
| 09 | 三 | 金庫：Entity | `Order` 與金額規則；不認識外面任何人 | 2 |
| 10 | 三 | 倉庫：Repository＋Dapper | 規格（介面）訂在裡面、實作在外面；SQL 只出現在這裡 | 3 |
| 11 | 四 · 走一遍 | 建立訂單（Command） | 光點沿路徑走：Controller → Request → Handler → `Order` → Repository → Response | 5 |
| 12 | 四 | 查詢訂單（Query） | 走查詢區：不經過金庫，直接回傳 `GetOrderResponse` | 4 |
| 13 | 四 | 依賴方向 | 全分解視圖：箭頭一律向內；金庫不認識任何人 | 2 |
| 14 | 五 · 好處 | 換掉一塊、加一塊 | 換倉庫、換店面、加一張工作檯，其他不動 | 3 |
| 15 | 五 | 全部拆開攤平 | 每塊積木飛到桌面，依層分組排列；一塊就是一個類別 | 3 |
| 16 | 五 | 帶走三件事 | 對照表；架構是決定每一塊放哪裡；單純 CRUD 不一定需要全部 | 2 |

## 6. 關鍵決策

需求方已確認（2026-11-11）：模型造型、主軸範例、底層設計、程式碼量、發佈方式。其餘由製作者決定。

| 決策 | 選擇 | 理由 |
|---|---|---|
| 模型造型 | 積木小店面 | 需求方選定。最像一般認知的積木作品；店「接訂單」剛好和訂單範例呼應 |
| 「不過度比喻」的處理 | 每個部位只對應一個架構角色與一個真實類別名稱；兩段程式碼與對照表落回真實程式 | 規範要求不過度比喻；小店多一層比喻，需要明確的對應來收斂 |
| 主軸範例 | 訂單 CRUD | 需求方選定 |
| 底層設計 | 類似 MediatR 的 mediator＋CQRS，Request／Response＋Handler；Dapper＋SQL | 需求方指定 |
| 不寫 MediatR 版本與授權 | 畫面寫「類似 MediatR 的 mediator」 | 13.0 起改為雙授權，細節未查核；簡報講的是模式 |
| 程式碼量 | 只在兩處：反例與拆開後的流程 | 需求方選定；不放驗證與資安細節 |
| 四層命名 | Presentation／Application／Domain／Infrastructure | .NET 社群常見；講稿註明對應微軟文件的 UI／Application Core／Infrastructure |
| 反例用 WinForms 按鈕事件 | `btnSubmit_Click` | 受眾裡的資深同仁最熟悉；不需要解釋網頁 |
| 取回新增的 Id | `INSERT … OUTPUT INSERTED.Id` 搭配 `QuerySingleAsync<int>` | 兩者都已查核；一句 SQL 就完成 |
| 查詢不經過 `Order` | Query Handler 直接回傳 `GetOrderResponse` | 符合 CQRS「查詢回傳 DTO、不含 domain logic」；也讓讀寫兩條路徑在模型上明顯不同 |
| 3D 架構 | canvas 常駐在 `.stage` 底層，各段共用一個 hook `shop`，每段只宣告姿態（相機＋各模組位置） | 模型要跨段存活；換段淡入淡出時不閃爍；姿態是絕對狀態，符合規範「每一步重建狀態」 |
| 積木繪製 | 依形狀建 `InstancedMesh`，補間時更新 instance matrix | 300 塊上下，draw call 維持在零件種類數 |
| 「一大坨」 | 固定亂數種子的填磚程序產生混色實心塊，和小店是兩組積木 | 要表現「交錯咬合、顏色混在一起」，小店的零件做不出這個樣子 |
| 點擊與拖曳 | 拖曳旋轉；沒有移動的點擊是下一步 | 保留引擎「點舞台＝下一步」的習慣，又能旋轉 |
| 視覺識別 | THEME `nordic`：暖白舞台、深炭灰字、淺棕皮革強調色；Jost＋Noto Sans TC＋IBM Plex Mono | 需求方要求白色北歐風；和其他簡報的主題明顯不同 |
| 商標 | 積木不印標誌，文字用「積木」，招牌 `ACME` | 避免使用他人商標；`ACME` 是規範的代稱 |
| three.js 版本 | `0.186.1` | `0.187.0` 發佈未滿兩週 |
| 發佈 | 檢查通過就直接發佈 Artifact 並更新入口頁 | 需求方選定 |
| 繪圖等級 | 偵測到軟體繪圖（沒有 GPU 加速、部分遠端桌面）時關閉反鋸齒與慣性、移動時降解析度、每格等 GPU 畫完；有 GPU 時移動中太慢也會自動調降 | 軟體繪圖每格要 200 毫秒以上，不處理的話拖曳時繪圖指令會堆積到分頁當掉；公司內用遠端桌面看簡報的情況不少 |
| 標註與箭頭 | 場景裡的 HTML／SVG，錨點由 3D 世界每格投影成舞台座標 | 文字清晰、可用引擎的 `data-in` 逐步出現，`check-deck` 量得到是否超出舞台 |
| 移動的訂單、加上去的模組 | 都當成姿態系統裡的積木（平常縮到看不見） | 不必另寫動畫；跳段、倒退、重播的結果自動一致 |
| 每層的白話說明 | 集中在控制器的 `LAYERS`，場景用 `data-plain` 取用 | 這幾句話最需要依受眾調整，改一個地方就好 |
| 攤平的排法 | 獨立成 `knollLayout()`：外殼一整排在後，四層由左到右依訂單經過的順序 | 排法是設計決定，可以整個換掉而不影響其他部分 |
| C# 上色 | 引擎內建規則不動，本主題 script 在上色結果上再補關鍵字與型別 | 規範要求引擎和範本一致 |
| 驗收腳本 | `doc/clean-architecture/acceptance.mjs`：互動、姿態決定性、積木不穿透、標註位置、流程路徑等 31 項 | 需求方要求每完成一部分都要驗收；`check-deck` 只檢查版面與錯誤，3D 的行為要另外檢查 |

## 7. 待辦與後續

- [x] T0 資料蒐集與計畫
- [x] T1 播放器骨架與 `nordic` 主題
- [x] T2 桌面場景與相機控制
- [x] T3 積木零件庫
- [x] T4 小店面模型
- [x] T5 姿態系統與攤平排列
- [x] T6 場景 00～05
- [x] T7 場景 06～10
- [x] T8 場景 11～16
- [x] T9 全面檢查與打磨
- [x] T10 發佈、README 主題索引、入口頁
- [ ] 現場投影確認白底的對比與陰影層次

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-11-14 | 初版：17 段、46 步。3D 積木小店（約 270 塊）在白色北歐風桌面上，可拖曳旋轉；依序為店面、背面內部、「全部寫在一起」的那一坨與 `btnSubmit_Click`、分區、逐層拆解（Presentation、Request／Response、Handler 與 CQRS、Entity、Repository＋Dapper）、建立與查詢訂單各走一遍、依賴方向、換掉一塊加一塊、全部攤平、對照表。check-deck 三種模式與 31 項驗收通過。發佈時 `<title>` 為「積木拆解軟體架構」 | 新主題 |

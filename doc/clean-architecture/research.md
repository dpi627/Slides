# 積木拆解軟體架構 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `clean-architecture` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-11-14 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾（非開發者、初學工程師、有經驗但少接觸架構的工程師），這次要回答：

- 要回答：
  - 使用者看到的畫面之下，一個功能（送出訂單）實際經過哪些部分。
  - 全部寫在同一個按鈕事件裡，為什麼難改、難擴充。
  - Clean Architecture 的分層與 Dependency Rule：Presentation、Application、Domain、Infrastructure 各自放什麼，誰可以依賴誰。
  - 用類似 MediatR 的 mediator 實作 Application 層：每個動作一組 Request／Response，由一個 Handler 處理；CQRS 把寫入（Command）和讀取（Query）分開。
  - Infrastructure 用 Dapper 加上簡潔的 SQL 存取資料庫。
  - 分層之後的好處：換掉一塊、加一塊，其他不動。
- 不在範圍：
  - 資料驗證、錯誤處理、交易、授權與資安防護（需求方指定不放）。
  - DDD 的 Aggregate、Domain Event；Event Sourcing；讀寫分離資料庫。
  - MediatR 的 pipeline behavior、notification；DI 容器的註冊細節。
  - 測試寫法（只在好處提到「可以單獨測」）。
  - 其他架構（Hexagonal、Onion、Vertical Slice）的比較。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| The Clean Architecture（Robert C. Martin，2012-08-13） | 社群專案或文章（原作者） | [blog.cleancoder.com](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) | 四層名稱、Dependency Rule 原文 |
| Common web application architectures：Clean architecture | 官方文件 | [Microsoft Learn](https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures#clean-architecture) | ASP.NET Core 的專案分法、composition root |
| Architectural principles：Dependency inversion | 官方文件 | [Microsoft Learn](https://learn.microsoft.com/dotnet/architecture/modern-web-apps-azure/architectural-principles#common-design-principles) | 依賴反轉的說明 |
| CQRS pattern | 官方文件 | [Azure Architecture Center](https://learn.microsoft.com/azure/architecture/patterns/cqrs) | Command／Query 定義、何時不適用 |
| CQRS（Martin Fowler） | 社群專案或文章 | [martinfowler.com/bliki/CQRS.html](https://martinfowler.com/bliki/CQRS.html) | CQRS 名稱由來、複雜度提醒 |
| MediatR 原始碼與 wiki | 官方 API／release | [LuckyPennySoftware/MediatR](https://github.com/LuckyPennySoftware/MediatR)（經 Context7 取得 `IRequestHandler.cs`、`ISender.cs`、wiki Home） | `IRequest`、`IRequestHandler`、`ISender` 簽章 |
| NuGet：MediatR、Dapper | 官方 API／release | `https://api.nuget.org/v3-flatcontainer/<id>/index.json` | 目前版本 |
| AutoMapper and MediatR Commercial Editions Launch Today | 社群專案或文章（作者本人） | [jimmybogard.com](https://www.jimmybogard.com/automapper-and-mediatr-commercial-editions-launch-today/) | MediatR 授權變更 |
| Dapper 原始碼、README、測試 | 官方 API／release | [DapperLib/Dapper](https://github.com/DapperLib/Dapper)（經 Context7 取得 `Readme.md`、`SqlMapper.Async.cs`、`DefaultTypeMap.cs`、`PublicAPI.Shipped.txt`、`MiscTests.cs`） | 方法簽章、參數對應、record 對應 |
| Records、Primary constructors | 官方文件 | [Records](https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/record)、[Instance constructors](https://learn.microsoft.com/dotnet/csharp/programming-guide/classes-and-structs/instance-constructors#primary-constructors) | C# 語法 |
| Create web APIs with ASP.NET Core | 官方文件 | [Microsoft Learn](https://learn.microsoft.com/aspnet/core/web-api/?view=aspnetcore-10.0) | Controller 的最小寫法 |
| OUTPUT clause (Transact-SQL) | 官方文件 | [Microsoft Learn](https://learn.microsoft.com/sql/t-sql/queries/output-clause-transact-sql?view=sql-server-ver17) | `INSERT … OUTPUT INSERTED.Id` |
| three.js r186 原始碼 | 官方 API／release | `https://cdn.jsdelivr.net/npm/three@0.186.1/`（`build/three.core.js`、`examples/jsm/…`） | API 簽章、addons 是否存在 |
| npm registry `three` | 官方 API／release | `npm view three time` | 版本與發佈日期 |
| LUGNET FAQ：積木尺寸 | 社群專案或文章 | [lugnet.com/~330/FAQ/Build/dimensions](https://www.lugnet.com/~330/FAQ/Build/dimensions) | 積木比例 |
| Google Fonts CSS API | 官方 API／release | `https://fonts.googleapis.com/css2?family=…` | 字型是否存在 |
| 既有簡報 `threejs-intro` | 內部文件 | [`doc/threejs-intro/research.md`](../threejs-intro/research.md)、`pub/threejs-intro/index.html` | three.js 載入方式、headless 檢查、可沿用的寫法 |

## 3. 事實查核

### 架構與模式

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| Clean Architecture 四層 | 由內到外：Entities、Use Cases、Interface Adapters、Frameworks and Drivers。原文註明圈數只是示意，可以多於四層 | The Clean Architecture 原文 | 2026-11-11 |
| Dependency Rule | 原文："source code dependencies can only point inwards"；內圈不能知道外圈任何東西，外圈宣告的名稱不能出現在內圈的程式裡 | 同上 | 2026-11-11 |
| 資料庫與 Web 是細節 | 原文："The Web is a detail. The database is a detail."，放在最外圈 | 同上 | 2026-11-11 |
| ASP.NET Core 的分法 | 微軟文件分三個專案：Application Core（entities、interfaces、services）、Infrastructure（資料存取實作）、UI（Controllers、Views）。UI 與 Infrastructure 都依賴 Application Core；介面定義在 Application Core，由 Infrastructure 實作 | Microsoft Learn：Common web application architectures | 2026-11-11 |
| 四層命名 | 本簡報用 Presentation／Application／Domain／Infrastructure，是 .NET 社群常見的分法：把微軟文件的 Application Core 再拆成 Application（流程）與 Domain（規則）。講稿註明和微軟文件的對應。社群範本的實際內容未逐一查核，簡報不引用特定範本 | 上列微軟文件；Clean Architecture 原文的 Use Cases／Entities | 2026-11-11 |
| Composition root | `Program.cs` 負責把實作接到介面，稱為 composition root | Microsoft Learn：Common web application architectures | 2026-11-11 |
| CQRS 定義 | Command 改變資料，Query 只讀取、不改資料，回傳 DTO、不含 domain logic。最基本的形式是讀寫共用同一個資料庫、只分開模型與處理邏輯 | Azure Architecture Center：CQRS pattern | 2026-11-11 |
| CQRS 的由來與提醒 | Command Query Responsibility Segregation，Martin Fowler 註明最早聽 Greg Young 提出；並提醒對多數系統會增加複雜度。微軟文件也寫「規則簡單、單純 CRUD 就夠時不適用」 | martinfowler.com；Azure Architecture Center | 2026-11-11 |

### MediatR 與 Dapper

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| `IRequest<TResponse>` | 訊息類別實作 `IRequest<TResponse>`，例：`public class Ping : IRequest<string> { }` | MediatR wiki Home | 2026-11-11 |
| `IRequestHandler` | `public interface IRequestHandler<in TRequest, TResponse> where TRequest : IRequest<TResponse>`，唯一方法 `Task<TResponse> Handle(TRequest request, CancellationToken cancellationToken)` | `src/MediatR/IRequestHandler.cs` | 2026-11-11 |
| `ISender.Send` | `Task<TResponse> Send<TResponse>(IRequest<TResponse> request, CancellationToken cancellationToken = default)`；送給「單一」handler | `src/MediatR/ISender.cs` | 2026-11-11 |
| 註冊 | `services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<T>())`，會註冊 `IMediator`、`ISender`、`IPublisher` 與各 handler。簡報不放這段 | MediatR README | 2026-11-11 |
| MediatR 版本 | NuGet 最新 `14.3.0`（另有 13.x、12.x） | NuGet flat container | 2026-11-11 |
| MediatR 授權 | 13.0 起由 Lucky Penny Software 以雙授權（RPL-1.5／商業授權）發行，舊版維持當時的授權。細節（免費適用範圍、金鑰設定）未查核。簡報只寫「類似 MediatR 的 mediator」，不寫版本與授權；講稿提醒選用前先確認授權 | Jimmy Bogard 公告；其餘為二手來源 | 2026-11-11 |
| Dapper 版本 | NuGet 最新 `2.1.89` | NuGet flat container | 2026-11-11 |
| Dapper 基本用法 | `connection.Execute(sql [, args])` 做 insert／update／delete；`Query<T>` 多筆；`QuerySingle<T>` 單筆。`args` 可以是 POCO、`Dictionary<string,object>` 或 `DynamicParameters` | Dapper README | 2026-11-11 |
| Dapper 參數對應 | 匿名物件的屬性名稱對應到 `@名稱`：`new {A = 1, B = "b"}` 對應 `@A`、`@B` | Dapper README | 2026-11-11 |
| Dapper async 簽章 | `QueryAsync<T>(this IDbConnection cnn, string sql, object? param = null, …)` 回傳 `Task<IEnumerable<T>>`；`QuerySingleAsync<T>(…)` 回傳 `Task<T>`；`QuerySingleOrDefaultAsync<T>(…)` 回傳 `Task<T?>`；`ExecuteAsync(sql, param)` 見測試 | `PublicAPI.Shipped.txt`、`SqlMapper.Async.cs`、`AsyncTests.cs` | 2026-11-11 |
| Dapper 對應 positional record | 沒有無參數建構式時，會找參數名稱與型別符合欄位的建構式；依名稱對應、不分大小寫、不依順序 | `SqlMapper.cs`、`DefaultTypeMap.cs`、`MiscTests.TestPositionalRecord` | 2026-11-11 |
| `ExecuteScalarAsync<T>(sql, param)` | 只查到 `CommandDefinition` 版本的原始碼，`(sql, param)` 多載未逐字確認。簡報不使用，改用 `QuerySingleAsync<int>` | `SqlMapper.Async.cs` | 2026-11-11 |
| 取回新增的 Id | `INSERT … OUTPUT INSERTED.Id VALUES (…)`：OUTPUT 子句把新增的列回傳給呼叫端，常用來取 identity 欄位的值；欄位要加 `INSERTED` 前綴 | Microsoft Learn：OUTPUT clause | 2026-11-11 |

### C# 與 ASP.NET Core

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| positional record | `public record Person(string FirstName, string LastName);`，編譯器為每個參數產生 public init-only 屬性與 primary constructor | Microsoft Learn：Records | 2026-11-11 |
| class 的 primary constructor | C# 12 起：`public class NamedItem(string name) { … }`，參數在整個類別內可用；非 record 不會自動產生屬性 | Microsoft Learn：Instance constructors | 2026-11-11 |
| Web API controller | `[ApiController]`、`[Route("…")]`、繼承 `ControllerBase`；`[HttpPost]`、`[HttpGet("{id}")]`。`[ApiController]` 會自動推斷參數的繫結來源 | Microsoft Learn：Create web APIs with ASP.NET Core | 2026-11-11 |
| 「全部寫在一起」的範例 | 用 WinForms 的 `btnSubmit_Click(object sender, EventArgs e)`：受眾最熟悉的按鈕事件。`NumericUpDown.Value` 是 `decimal`。這段是反例，重點在三種工作混在一起 | 需求方指定受眾；.NET API | 2026-11-11 |

### three.js 與頁面

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| three.js 版本 | 用 `three@0.186.1`（2026-09-24 發佈，r186，`REVISION = '186'`）。npm 最新 `0.187.0` 是 2026-10-30 發佈，未滿規範要求的兩週，不採用 | `npm view three time`；`three.core.js` | 2026-11-11 |
| 需要的 addons | `examples/jsm/` 下都存在：`controls/OrbitControls.js`、`geometries/RoundedBoxGeometry.js`、`utils/BufferGeometryUtils.js`、`environments/RoomEnvironment.js` | jsDelivr 回應 200 | 2026-11-11 |
| `InstancedMesh` | `new InstancedMesh(geometry, material, count)`；`setMatrixAt(index, matrix)`、`setColorAt(index, color)`、`getMatrixAt`、`getColorAt`；`raycast` 的結果帶 `instanceId`。改完要設 `instanceMatrix.needsUpdate`、`instanceColor.needsUpdate` | `three.core.js` | 2026-11-11 |
| `RoundedBoxGeometry` | `constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1)`，繼承 `BoxGeometry` | `RoundedBoxGeometry.js` | 2026-11-11 |
| `mergeGeometries` | `mergeGeometries(geometries, useGroups = false)`，用來把積木本體和 stud 合成一個 geometry | `BufferGeometryUtils.js` | 2026-11-11 |
| `RoomEnvironment` | 建構子不需參數；搭配 `PMREMGenerator.fromScene` 產生環境光照 | `RoomEnvironment.js`；`threejs-intro` 已實作 | 2026-11-11 |
| tone mapping | 有 `NeutralToneMapping`（7）、`AgXToneMapping`（6）、`ACESFilmicToneMapping`（4）。白底場景先用 Neutral，視截圖調整 | `three.core.js` | 2026-11-11 |
| 陰影 | 常數 `PCFShadowMap`、`VSMShadowMap` 存在；`PCFSoftShadowMap` 在 r186 已不建議使用（見 `threejs-intro` 的查核），本簡報用預設的 `PCFShadowMap` | `three.core.js`；`doc/threejs-intro/research.md` | 2026-11-11 |
| `setViewOffset` | `camera.setViewOffset(fullWidth, fullHeight, x, y, width, height)`，用來把畫面中心移到文字卡右邊 | `three.core.js` | 2026-11-11 |
| `OrbitControls` | 有 `enableDamping`、`minPolarAngle`、`maxPolarAngle`、`minDistance`、`maxDistance`、`enablePan`、`autoRotate`、`target` | `OrbitControls.js` | 2026-11-11 |
| headless 檢查 | headless Chromium（SwiftShader）可跑 WebGL 2 與 r186。本機 Playwright 用 `PLAYWRIGHT_DIR=C:/dev/demoCOBE`（playwright 1.62.0，需要的 chromium-1234 已安裝）；README 範例的 `C:/dev/SparkR` 目前沒有 playwright | `doc/threejs-intro/research.md`；本機檢查 | 2026-11-11 |
| 字型 | Google Fonts 上都有：Jost（標題）、Noto Sans TC（內文）、IBM Plex Mono（程式碼） | Google Fonts CSS API 回應 200 | 2026-11-11 |
| 畫面上的程式片段 | 第 03 段：`btnSubmit_Click`、`conn.Execute(sql, new { … })`。第 11、12 段：`OrdersController`（primary constructor、`[HttpPost]`、`[HttpGet("{id}")]`、`sender.Send`）、`CreateOrderRequest : IRequest<CreateOrderResponse>`、`IRequestHandler<,>.Handle(request, CancellationToken)`、`Order`、`OrderRepository` 的 `QuerySingleAsync<int>`＋`OUTPUT INSERTED.Id` 與 `QuerySingleAsync<GetOrderResponse>`。每一項都對應上面已查核的條目；`QuerySingleAsync` 找不到資料會丟例外，簡報依需求方要求不處理 | 本表各項 | 2026-11-14 |
| 積木比例 | 實體積木的公稱尺寸：stud 間距 8 mm、brick 高 9.6 mm、plate 高 3.2 mm（brick 的三分之一）、stud 直徑 4.8 mm、stud 高約 1.7 mm。模型以 stud 間距為 1：brick 高 1.2、plate 高 0.4、stud 半徑 0.3、stud 高 0.21 | LUGNET FAQ 與多個社群整理（數值一致） | 2026-11-11 |

## 4. 發現與筆記

- **規範的「不過度比喻」**：小店面多一層比喻（需求方選定）。每個部位只對應一個架構角色與一個真實類別名稱，並用兩段程式碼和一張對照表落回真實程式。
- **商標**：積木不印任何標誌，畫面文字用「積木」。招牌用規範的代稱 `ACME`。
- **微軟文件是三個專案、本簡報講四層**：講稿說明 Application＋Domain 就是微軟文件的 Application Core，避免觀眾查資料時對不起來。
- **介面放哪裡**：`IOrderRepository` 定義在 Application（內層），`OrderRepository` 在 Infrastructure（外層）實作。這是「倉庫照著裡面訂的規格做」的依據，也是 Dependency Rule 能成立的原因。
- **CQRS 在這份簡報的範圍**：只做到「同一個資料庫、讀寫分開處理」。寫入經過 `Order`（規則在這裡），查詢直接回傳 `GetOrderResponse`、不經過 `Order`。兩個來源都提醒 CQRS 會增加複雜度，講稿要帶到「單純 CRUD 不一定需要」。
- **MediatR 的 `Send` 只送給一個 handler**：對應「一張單只會到一張工作檯」。
- **Dapper 可以直接把查詢結果對應到 positional record**：查詢端的 `GetOrderResponse` 不需要另外寫對應程式。
- **`curl` 在這台機器會因為憑證撤銷檢查失敗**（`CRYPT_E_NO_REVOCATION_CHECK`），查核改用 Node 的 `fetch`。`raw.githubusercontent.com` 連不到，MediatR 與 Dapper 的原始碼改由 Context7 取得。
- **模型要跨段存活**：和 `threejs-intro`（每段重建、離場 dispose）不同，canvas 放在 `.stage` 底層，各段共用同一個 hook。
- **Artifact 不能載外部模型與貼圖**：積木、桌面配件、木紋都程序化產生。
- **軟體繪圖（製作中發現）**：headless Chromium 的 SwiftShader 每格要 200～500 毫秒。瀏覽器送出繪圖指令後不會等 GPU，連續重畫（拖曳的慣性、封面自轉）時指令會越積越多，最後分頁當掉。做法：先開一個探測用的 WebGL context 讀 `WEBGL_debug_renderer_info` 的顯示卡名稱，是 SwiftShader、llvmpipe、Microsoft Basic Render Driver 這類就降等；每格畫完用 `readPixels` 讀回一個像素當同步點。反鋸齒只能在建立 context 時決定，所以要先探測再建立 renderer。
- **平行光的陰影相機**：改了 `shadow.camera` 的 left／right／top／bottom 之後要自己呼叫 `updateProjectionMatrix()`，否則只涵蓋預設的 ±5 單位。`threejs-intro` 的 `ortho()` 也是這樣做。
- **`shadowMap.autoUpdate = false`**：陰影和相機無關，只在積木移動時設 `needsUpdate`，旋轉視角的每一格可以省掉陰影貼圖。注意 `PMREMGenerator.fromScene()` 內部會 render 一次、把 `needsUpdate` 用掉，要在場景建好之後再標記。
- **白底的亮度配比**：背景色不經過 tone mapping，被光照的桌面會經過，兩者的白不會剛好相同。桌面用邊緣漸層透明的圓盤溶進背景；環境光與主光的強度用實測像素值調整（桌面約 246、陰影約 219、舞台底色 244）。環境光太強時，白底上的陰影會淡到看不見。
- **實測效能**：本機內顯（AMD Radeon，ANGLE D3D11）1600×900 每格約 13 毫秒，含 4096 陰影貼圖約 20 毫秒；整個場景約 32 萬個三角形、67 個 draw call。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有需求方提供的檔案，參考資料皆為線上來源）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明（MediatR 授權細節、`ExecuteScalarAsync<T>(sql, param)` 未查核，簡報都不使用）

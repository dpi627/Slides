# three.js 入門 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `threejs-intro` |
| 狀態 | v1.1 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/threejs-intro/index.html` |
| 線上版本 | https://claude.ai/artifact/TC516TZGT2K21krVzgPWfN |
| 最後更新 | 2026-10-23 |

## 1. 目標

讓沒寫過 3D 的工程師理解三件事：瀏覽器用 WebGL 讓 GPU 畫三角形；three.js 把相機、材質、光影、互動這些重複的工作包成物件；一個 three.js 程式就是 Scene＋Camera＋Renderer＋Mesh＋Light＋loop。看完要能讀懂並改寫一份 20 多行的最小範例，也知道液態、光影、粒子、小遊戲這類效果是怎麼一層層疊出來的。

## 2. 受眾

- 對象：公司內的工程師，現場一邊解說一邊操作展示。
- 可以預設會的：寫過程式、看得懂 JavaScript 的變數、函式、物件。
- 不能預設會的：網頁繪圖（canvas、WebGL）、3D 數學（矩陣、法線）、shader、PBR 名詞、npm 打包工具。
- 表達方式：每個名詞都對應到畫面上看得到的變化；用實際程式和即時畫面說明，不過度比喻。

## 3. 形式

- 類型：互動式網頁簡報（自製 HTML 播放器），現場逐步解說，也可自動播放。
- 規模：19 段、59 步，自動播放約 7 分鐘。
- 講稿：每段附講稿（`N` 鍵開啟）。
- 3D 展示：three.js r186（`three@0.186.1`，importmap 指向 jsDelivr），共用一個 `WebGLRenderer`；展示區可以拖曳旋轉，遊戲可以用滑鼠或 A／D 鍵操作。
- 其他輸出：無。

## 4. 主軸範例

- **最簡版本：**一個橘色方塊。`Scene` → `PerspectiveCamera` → `WebGLRenderer` → `Mesh`（`BoxGeometry`＋`MeshStandardMaterial`）→ `DirectionalLight` → `setAnimationLoop`，共 26 行，右邊即時畫面逐步跟著程式長出來（沒有 renderer 就沒有畫面、沒有光方塊是黑的）。
- **逐步加深：**
  1. 座標與 transform：同一個方塊練 position、rotation、scale，再放進 Group。
  2. 材質：同一顆球換五種材質，看出「受不受光」「PBR」「物理特性」的差別。
  3. 光影（展示 · Studio Light）：攝影棚場景從只有環境光，逐步加 SpotLight、陰影、環境光照，最後比較 roughness／metalness。
  4. 互動：OrbitControls 拖曳相機、Raycaster 偵測滑鼠指到哪個物件。
  5. 展示 · Liquid Glass：內建 `MeshPhysicalMaterial` 加上 `onBeforeCompile` 的 noise 位移，再開 transmission、iridescence，滑鼠會推動表面；下一段拆解程式。
  6. 展示 · Spiral Galaxy：程序化產生 6 萬個粒子，逐步加分支、旋臂、顏色，最後接 Bloom 後製。
  7. 展示 · Orb Runner：可以玩的閃避／收集小遊戲，說明遊戲迴圈：讀輸入 → 移動 → 碰撞 → render。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 即時 3D 視窗當背景，主題與操作提示 | 1 |
| 01 | 一 · 瀏覽器怎麼畫 3D | GPU 畫圖的流程 | `<canvas>` → 頂點 → 三角形 → 像素；vertex／fragment shader | 3 |
| 02 | 一 | 直接寫 WebGL | 兩段 GLSL＋十幾個 API 呼叫才畫出一個靜止三角形；還缺相機、光照、陰影、模型 | 3 |
| 03 | 一 | three.js 在哪一層 | 你的程式 → three.js → WebGL 2／WebGPU → GPU；瀏覽器支援；WebGPURenderer 與 TSL | 3 |
| 04 | 一 | three.js 基本資料 | mrdoob、2010、MIT、r186、發佈節奏、r161 起只有 ES module；importmap 載入 | 2 |
| 05 | 二 · 第一個場景 | 六個角色 | Scene、Camera、Renderer、Mesh、Light、Loop | 1 |
| 06 | 二 | 最小可執行範例 | 26 行程式逐段標亮，右邊即時畫面同步長出來 | 6 |
| 07 | 二 | 座標與 transform | 右手座標系 Y 朝上；position、rotation（弧度）、scale、Group | 5 |
| 08 | 三 · 材質、光影、互動 | 材質家族 | Basic、Lambert／Phong、Standard、Physical | 4 |
| 09 | 三 | 展示 · Studio Light | 環境光 → SpotLight → 陰影（四個開關）→ RoomEnvironment → PBR 比較 | 5 |
| 10 | 三 | 互動 | OrbitControls、Raycaster 指到的方塊發光 | 3 |
| 11 | 四 · 展示 | 展示 · Liquid Glass | 球 → noise 位移 → transmission → iridescence → 滑鼠推動 | 5 |
| 12 | 四 | Liquid Glass 怎麼做的 | `onBeforeCompile` 在內建材質插入 noise；uniforms 每格更新；WebGPU 要改用 TSL | 3 |
| 13 | 四 | 展示 · Spiral Galaxy | 粒子雲 → 分支 → 旋臂 → 顏色 → Bloom | 5 |
| 14 | 四 | 展示 · Orb Runner | 自動示範 → 換你玩；遊戲迴圈 | 2 |
| 15 | 五 · 下一步 | 一定會遇到的事 | resize、pixelRatio、色彩空間、光的單位、dispose、draw call；舊教學的過時寫法 | 2 |
| 16 | 五 | 生態系 | glTF、addons、R3F／Drei、物理、WebGPU／TSL，Babylon.js 對照 | 2 |
| 17 | 五 | 什麼時候用 three.js | 適合與不需要的情境 | 2 |
| 18 | 五 | 學習路徑 | 跑最小範例 → manual → examples → 做一個小作品；收尾句 | 2 |

## 6. 關鍵決策

需求方授權代為決策（2026-10-23）：以下決策由製作者依需求方原話決定，未另行確認。

| 決策 | 選擇 | 理由 |
|---|---|---|
| 視覺識別 | 3D 編輯器 viewport：石墨灰舞台、格線、選取橘強調色；X 紅、Y 綠、Z 藍只當座標資訊色；字型 Archivo（寬體）＋ Noto Sans TC ＋ IBM Plex Mono | 需求方要求和預設深藍＋琥珀明顯不同、像 3D 編輯器；橘色選取外框是 3D 軟體的通用語彙 |
| 展示區的編輯器細節 | 每個展示區有即時座標軸 gizmo、`renderer.info` 的三角形數與 draw call、FPS | 讓「只有這個主題才有」的細節是真實資料，而不是裝飾 |
| renderer 數量 | 全場共用一個 `WebGLRenderer`，進場把 canvas 移進該段、離場停止並 dispose | WebGL context 有數量上限，19 段裡有 9 段用到 3D |
| 用 WebGLRenderer 不用 WebGPURenderer | 展示用 `WebGLRenderer`；WebGPU／TSL 只說明定位 | 教學資料與官方範例大多是 WebGL 版；`onBeforeCompile`、`EffectComposer` 都能直接用；headless 檢查已驗證 WebGL 2 |
| 四個大型展示 | Studio Light（光影）、Liquid Glass（有機液態）、Spiral Galaxy（粒子＋Bloom）、Orb Runner（遊戲） | 涵蓋需求方列的四類；每個都用 beats 逐步開參數 |
| 光影展示放在第三部分 | Studio Light 同時當「光影」的教學段 | 由簡入繁：材質之後直接看光源、陰影、環境光照的效果 |
| 遊戲操作 | A／D 鍵或滑鼠左右移動；只在該段 active 時於 capture 階段攔截 A／D；拖曳可轉視角 | 方向鍵保留給換頁；A／D 不和播放器快捷鍵衝突 |
| 程序化素材 | 背景、格線、粒子貼圖用 CanvasTexture，環境光照用 RoomEnvironment | Artifact 不能載外部貼圖與模型 |
| 液態球的法線 | 實作中用鄰近兩點重算法線；畫面上的原理程式是簡化版並標明 | 只位移頂點時光影會錯；完整版程式太長放不進畫面 |
| CDN 失敗處理 | 用動態 `import()` 包在 try/catch，失敗時每個展示區顯示說明文字 | 規範要求不能整段空白 |
| UMD 移除版本 | 寫 r161（需求方原話為 r160） | 查證 Migration Guide 是 r160 → r161 移除 |

## 7. 待辦與後續

- [ ] 現場投影確認 SpotLight 強度、Bloom 強度在投影機上的觀感
- [x] 發佈後更新 README 主題索引與線上版本連結

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-10-23 | 初版：19 段、59 步，四個 three.js 展示（Studio Light、Liquid Glass、Spiral Galaxy、Orb Runner）；check-deck 通過後調整攝影棚曝光（SpotLight 600 → 300、背景改深）、材質球改中間色、文字段落放大字級。發佈時 `<title>` 改為「three.js」 | 新主題 |
| v1.1 | 2026-10-24 | 材質段不再轉動相機，改成滑鼠移到展示區時光源跟著指標，離開後恢復自動繞圈；右下角加操作提示。另外用 `--block-cdn`、`--reduced` 實測 CDN 失敗與減少動態的畫面 | 原本拖曳相機後，五顆球會和下方的材質卡片錯位 |

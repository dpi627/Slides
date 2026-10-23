# three.js 入門 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `threejs-intro` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-10-23 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾（沒寫過 3D 或網頁繪圖的工程師），這次要回答：

- 要回答：
  - 瀏覽器怎麼畫 3D：`<canvas>`、WebGL 2、GPU 的頂點與像素階段；直接寫 WebGL 要做哪些事。
  - three.js 在哪一層、提供什麼；和 WebGL／WebGPU 的關係；目前版本與取得方式。
  - 最小可執行範例的六個角色：Scene、Camera、Renderer、Mesh（Geometry＋Material）、Light、animation loop；座標系與 transform。
  - 材質（Basic／Lambert／Phong／Standard／Physical）、光源與陰影、環境光照（RoomEnvironment＋PMREM）、互動（OrbitControls、Raycaster）。
  - 進階展示的原理：onBeforeCompile 改內建材質的 shader、程序化粒子、EffectComposer＋UnrealBloomPass、遊戲迴圈與碰撞判定。
  - 生態系、什麼時候該用或不需要 three.js、學習路徑。
- 不在範圍：
  - 自己寫完整的 WebGL 或 GLSL 光照；WebGPU／TSL 的實作細節（只說明定位）。
  - 物理引擎、glTF 動畫、WebXR 的實作（只在生態系提到）。
  - 載入外部模型或貼圖：Artifact 不能 fetch 外部資料，展示全部程序化產生。

## 2. 參考資料

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| three.js Migration Guide | 官方文件 | [GitHub wiki](https://github.com/mrdoob/three.js/wiki/Migration-Guide) | UMD 移除、WebGL 1 移除、光照單位、Clock、PCFSoftShadowMap |
| npm registry `three` | 官方 API／release | `https://registry.npmjs.org/three` | 目前版本、各版發佈日期、授權 |
| three.js r186 原始碼 | 官方 API／release | `https://cdn.jsdelivr.net/npm/three@0.186.1/`（`build/three.core.js`、`build/three.module.js`、`examples/jsm/…`） | API 簽章、shader chunk 名稱、預設值 |
| WebGPURenderer manual | 官方文件 | [threejs.org/manual/en/webgpurenderer.html](https://threejs.org/manual/en/webgpurenderer.html) | WebGPU 與 WebGL 2 fallback、TSL |
| Remove build/three.js PR | 官方 API／release | [mrdoob/three.js#25435](https://github.com/mrdoob/three.js/pull/25435) | UMD build 移除 |
| Three.js（Wikipedia） | 社群專案或文章 | [en.wikipedia.org/wiki/Three.js](https://en.wikipedia.org/wiki/Three.js) | 作者、首次發佈 |
| WebGPU 支援主要瀏覽器 | 官方文件 | [web.dev/blog/webgpu-supported-major-browsers](https://web.dev/blog/webgpu-supported-major-browsers) | WebGPU 瀏覽器支援 |
| caniuse WebGL 2.0 | 社群專案或文章 | [caniuse.com/webgl2](https://caniuse.com/webgl2) | WebGL 2 瀏覽器支援 |
| glTF | 官方文件 | [khronos.org/gltf](https://www.khronos.org/gltf/) | glTF 定位 |
| 官方 unreal bloom 範例 | 官方文件 | [webgl_postprocessing_unreal_bloom.html](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_postprocessing_unreal_bloom.html) | Bloom 後製的接法 |
| stegu/webgl-noise | 社群專案或文章 | [github.com/stegu/webgl-noise](https://github.com/stegu/webgl-noise) | GLSL simplex noise 與授權 |
| `<model-viewer>` | 官方文件 | [modelviewer.dev/docs](https://modelviewer.dev/docs/) | 只需要展示模型時的替代方案 |
| Three.js Journey | 社群專案或文章 | [threejs-journey.com](https://threejs-journey.com/) | 學習資源 |
| Discover three.js | 社群專案或文章 | [discoverthreejs.com](https://discoverthreejs.com/) | 學習資源、glTF 建議 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 作者與起源 | Ricardo Cabello（mrdoob）；2010 年 4 月上傳到 GitHub；最早用 ActionScript 寫，2009 年移植到 JavaScript | [Wikipedia](https://en.wikipedia.org/wiki/Three.js) | 2026-10-23 |
| 授權 | MIT | npm registry `license` 欄位 | 2026-10-23 |
| 目前版本 | npm latest 是 `0.186.1`（2026-09-24），即 r186；`three.core.js` 內 `REVISION = '186'`。版本號 `0.186.x` 對應 r186 | npm registry；r186 原始碼 | 2026-10-23 |
| 發佈節奏 | r180 2025-09-03、r181 2025-10-31、r182 2025-12-10、r183 2026-02-18、r184 2026-04-16、r185 2026-06-25、r186 2026-09-08：約 1～2 個月一個 r 版本，中間有修正版 | npm registry `time` | 2026-10-23 |
| UMD build 移除 | `build/three.js`、`build/three.min.js` 在 r150 標為 deprecated，**r161** 移除（需求方原本寫 r160，查證後更正）；之後只有 ES module | Migration Guide「r160 → r161」；PR #25435 | 2026-10-23 |
| WebGL 1 | r163 起 `WebGLRenderer` 只支援 WebGL 2 | Migration Guide「r162 → r163」 | 2026-10-23 |
| 物理單位光照 | r155 起 `useLegacyLights` 預設 false：光強度用物理單位，SpotLight／PointLight 會隨距離衰減，強度數值要比舊教學大 | Migration Guide「154 → 155」 | 2026-10-23 |
| `Clock` | r183 起 deprecated，改用 `Timer`。本簡報用 `setAnimationLoop` 回呼的 `time` 參數（毫秒） | Migration Guide「182 → 183」；r186 原始碼有 `class Timer` | 2026-10-23 |
| `PCFSoftShadowMap` | r186 已移除：設定時會警告並改用 `PCFShadowMap`（也是預設值） | r186 `three.module.js` 的 `WebGLShadowMap` | 2026-10-23 |
| `iridescenceThicknessRange` | r187 起 deprecated；本簡報不使用 | Migration Guide「186 → 187」 | 2026-10-23 |
| WebGL 2 瀏覽器支援 | Chrome 56+、Firefox 51+、Safari 15+（iOS 15+） | [caniuse webgl2](https://caniuse.com/webgl2) | 2026-10-23 |
| WebGPU 瀏覽器支援 | Chrome／Edge 113（2023-04）；Safari 26（2025）；Firefox 141（2025-07，Windows），145 加入 Apple Silicon macOS；Firefox 其他平台陸續開放 | [web.dev](https://web.dev/blog/webgpu-supported-major-browsers) | 2026-10-23 |
| WebGPURenderer | 從 `three/webgpu` 匯入；瀏覽器支援 WebGPU 就用 WebGPU，否則退回 WebGL 2 backend（`forceWebGL` 可強制） | [manual: WebGPURenderer](https://threejs.org/manual/en/webgpurenderer.html) | 2026-10-23 |
| TSL | Three.js Shading Language：用 JS 函式組 shader，依 backend 轉成 WGSL 或 GLSL；WebGPURenderer 不支援 `ShaderMaterial`、`onBeforeCompile`，自訂 shader 要改寫成 TSL | manual；遷移文章（二手，僅用於定位說明） | 2026-10-23 |
| `onBeforeCompile` | `WebGLRenderer` 編譯前呼叫 `material.onBeforeCompile(shader, renderer)`；`begin_vertex`、`beginnormal_vertex` chunk 存在，`begin_vertex` 宣告 `vec3 transformed` | r186 原始碼 | 2026-10-23 |
| 座標系 | 右手座標系，Y 朝上，+X 向右、+Z 朝向觀眾；相機預設看向 -Z；旋轉單位是弧度 | [three.js forum](https://discourse.threejs.org/t/standard-orientation-of-the-world-coordinate-system/54122)；Object3D docs | 2026-10-23 |
| `MeshPhysicalMaterial` | 有 `transmission`、`thickness`、`ior`、`iridescence`、`clearcoat`、`sheen`；`transmission`、`iridescence` 從 0 變非 0 會自動重新編譯 shader | r186 原始碼 | 2026-10-23 |
| `RoomEnvironment` | r186 建構子不需參數；搭配 `new PMREMGenerator(renderer).fromScene(scene, sigma)` 產生 `scene.environment` | r186 `examples/jsm/environments/RoomEnvironment.js`、`PMREMGenerator.fromScene` | 2026-10-23 |
| Bloom 後製 | `new UnrealBloomPass(resolution, strength, radius, threshold)`；`EffectComposer` 依序加 `RenderPass`、`UnrealBloomPass`、`OutputPass`（處理 tone mapping 與色彩空間） | r186 原始碼；官方 unreal bloom 範例 | 2026-10-23 |
| `OrbitControls` | 路徑 `three/addons/controls/OrbitControls.js`；開了 `enableDamping` 或 `autoRotate` 要在迴圈呼叫 `update()` | r186 原始碼註解 | 2026-10-23 |
| importmap 與 CDN | `three.module.js` 用相對路徑 import `./three.core.js`，importmap 指到 jsDelivr 的 `build/three.module.js` 即可；addons 對應 `examples/jsm/` | r186 原始碼 | 2026-10-23 |
| glTF | Khronos 的 runtime 3D 傳輸格式（自稱 "JPEG of 3D"），2022 成為 ISO/IEC 12113；three.js 建議優先用 glTF，`GLTFLoader` 在 addons | [Khronos](https://www.khronos.org/gltf/)；[Discover three.js](https://discoverthreejs.com/book/first-steps/load-models/) | 2026-10-23 |
| React Three Fiber／Drei | `@react-three/fiber` 9.8.2：three.js 的 React renderer；`@react-three/drei` 10.7.9：R3F 的常用元件集合（pmndrs） | npm registry latest | 2026-10-23 |
| Babylon.js | Microsoft 主導的開源 3D 引擎，內建物理、XR、檢視器與編輯工具 | [utsubo 比較文章](https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison)（二手） | 2026-10-23 |
| `<model-viewer>` | Google 的 web component，一個標籤顯示 glTF／GLB 模型，含相機操作與 AR | [modelviewer.dev/docs](https://modelviewer.dev/docs/) | 2026-10-23 |
| GLSL simplex noise | stegu/webgl-noise（Ashima Arts、Stefan Gustavson），MIT 授權；本簡報的液態球使用其 3D simplex noise | [stegu/webgl-noise](https://github.com/stegu/webgl-noise) | 2026-10-23 |
| 學習資源 | 官方：threejs.org 的 manual、docs、examples，論壇 discourse.threejs.org；課程：Three.js Journey（Bruno Simon，付費，含 WebGPU／TSL 章節）；書：Discover three.js（免費線上） | [threejs-journey.com](https://threejs-journey.com/)；[discoverthreejs.com](https://discoverthreejs.com/) | 2026-10-23 |
| headless 執行 | headless Chromium（SwiftShader）可跑 WebGL 2、r186 與 OrbitControls | 需求方提供；本次 check-deck | 2026-10-23 |

## 4. 發現與筆記

- 需求方提到「r160 起移除 UMD build」，查證後是 r161 移除（r150 起 deprecated）。簡報寫「r161 起只剩 ES module」。
- r155 起光照是物理單位：SpotLight 的 intensity 要用數百等級，舊教學的 `intensity: 1` 會暗到看不見。展示時實際調整並記在程式中。
- r186 的 `PCFSoftShadowMap` 已移除，網路上的舊範例仍常見；簡報只用預設的 `PCFShadowMap`，並在實務注意事項提醒。
- `Clock` 在 r183 deprecated，舊教學常用 `clock.getElapsedTime()`；簡報改用 `setAnimationLoop((time) => …)`。
- `MeshStandardMaterial` 沒有光就是黑的，金屬材質沒有環境貼圖也幾乎全黑：這兩個現象很適合放進最小範例和攝影棚展示當教學點。
- `onBeforeCompile` 只在 `WebGLRenderer` 可用；未來改用 WebGPURenderer 時要改寫成 TSL，簡報在原理段註明。
- Artifact 不能載外部貼圖和模型：背景、粒子貼圖、地板格線都用 `CanvasTexture` 產生，環境光照用 `RoomEnvironment`。
- WebGL context 有數量上限：整份簡報共用一個 `WebGLRenderer`，進場時把 canvas 移到該段的展示區，離場時停止迴圈並 dispose 該段的 geometry、material、texture。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有需求方提供的檔案，參考資料皆為線上來源）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明

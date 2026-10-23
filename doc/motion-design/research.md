# Motion Design 入門 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `motion-design` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-10-23 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾（工程師，多數沒做過動畫），訂出這次要回答的問題和不講的內容。

- 要回答：
  - 現代網站、App、影片裡常見的動畫效果各叫什麼名字（英文）、中文怎麼說明。
  - 每個效果的原理：時間、速度曲線、遮罩、路徑、物理參數各在控制什麼。
  - 在網頁上怎麼做：對應的 CSS 屬性、SVG 技巧、Web Animations API（WAAPI）、Canvas，或常用函式庫。
  - 設計師（After Effects）交接給工程師時的用語對照。
  - 常用工具（After Effects、Lottie、Rive、GSAP、Motion、CSS／WAAPI）各適合什麼情境。
- 不在範圍：
  - After Effects、Rive 的操作教學（只講用語和定位）。
  - 3D 軟體（Cinema 4D、Blender）、WebGL shader。
  - 各函式庫的完整 API；畫面只放最小可用的片段。
  - 動畫效能最佳化的細節（只在 FLIP 帶到「transform、opacity 比較便宜」）。

## 2. 參考資料

本主題沒有需求方提供的檔案，所以沒有 `sources/`。網頁都是 2026-10-23 查閱。

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| Twelve basic principles of animation | 社群文章（Wikipedia） | https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation | 12 原則出處與英文名稱 |
| Adobe：12 Principles of Animation | 官方文件 | https://www.adobe.com/creativecloud/animation/discover/principles-of-animation.html | 12 原則交叉確認 |
| MDN `<easing-function>` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function | 關鍵字對應的 cubic-bezier 值 |
| MDN `cubic-bezier()`、`linear()` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear | 曲線定義、`linear()` 可做彈簧 |
| MDN `transition-timing-function` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-timing-function | `ease-in-out` 的值 |
| easings.net（經 EasingLab、VueUse 等轉載） | 社群專案 | https://easings.net/ | easeInBack／easeOutBack 曲線值 |
| Material Design 3：Easing and duration | 官方文件 | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs | duration 經驗值 |
| Motion：spring | 官方文件 | https://motion.dev/docs/spring | spring 參數名稱與預設值 |
| Syntax #854（Matt Perry）、faun.dev | 社群文章 | https://syntax.fm/show/854/animating-the-web-with-matt-perry-exploring-motion | Framer Motion 改名 Motion |
| GSAP 3.13 release | 官方 release | https://gsap.com/blog/3-13/ | 全部外掛免費、SplitText 改寫 |
| cdnjs gsap | 官方 release | https://cdnjs.com/libraries/gsap | 可用版本（本簡報最後沒有載入） |
| Aerotwist：FLIP Your Animations（Paul Lewis） | 社群文章 | https://aerotwist.com/blog/flip-your-animations/ | FLIP 四步驟 |
| CSS-Tricks：Animating Layouts with the FLIP Technique | 社群文章 | https://css-tricks.com/animating-layouts-with-the-flip-technique/ | FLIP 交叉確認 |
| MDN `Document.startViewTransition()` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition | View Transitions 支援現況 |
| MDN `animation-timeline` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline | Scroll-driven 支援現況 |
| Chrome for Developers：Scroll-driven animations | 官方文件 | https://developer.chrome.com/docs/css-ui/scroll-driven-animations | `scroll()`、`view()` |
| WebKit：A guide to Scroll-driven Animations with just CSS | 官方文件 | https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ | Safari 26 支援 |
| MDN `stroke-dasharray`；CSS-Tricks：How SVG Line Animation Works | 官方文件／社群文章 | https://css-tricks.com/svg-line-animation-works/ | 描線原理、`pathLength` |
| MDN CSS motion path、`offset-path` | 官方文件 | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path | Motion Path 寫法 |
| CSS-Tricks：The Gooey Effect | 社群文章 | https://css-tricks.com/gooey-effect/ | 模糊＋透明度對比的 matrix 值 |
| LottieFiles Blog：LottieFiles or Rive | 社群文章（廠商） | https://lottiefiles.com/blog/lottie-animations/lottiefiles-or-rive | Lottie、Rive 定位 |
| After Effects Graph Editor 教學（Full Harbor、AEJuice 等） | 社群文章 | https://www.fullharbor.com/blog/4-after-effects-graph-editor-basics | Graph Editor、Easy Ease F9 |
| Noble Desktop：Track Matte；Frame.io：Track Matte | 社群文章 | https://blog.frame.io/2023/06/21/insider-tips-apply-a-track-matte-to-multiple-layers-in-after-effects/ | Track Matte、Precomp |
| Dan Saffer《Microinteractions》摘要（UIE、Prototypr） | 社群文章 | https://blog.prototypr.io/the-4-components-of-a-microinteraction-836732173c7c | 微互動四要素 |

## 3. 事實查核

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 12 animation principles 出處 | Disney 動畫師 Ollie Johnston、Frank Thomas 在 1981 年的《The Illusion of Life: Disney Animation》整理 | Wikipedia、Adobe | 2026-10-23 |
| 12 原則英文名稱 | Squash and Stretch、Anticipation、Staging、Straight Ahead Action and Pose to Pose、Follow Through and Overlapping Action、Slow In and Slow Out、Arcs、Secondary Action、Timing、Exaggeration、Solid Drawing、Appeal | Wikipedia、Adobe | 2026-10-23 |
| CSS `ease` | `cubic-bezier(0.25, 0.1, 0.25, 1)`，也是 transition／animation 的預設值 | MDN | 2026-10-23 |
| CSS `ease-in` | `cubic-bezier(0.42, 0, 1, 1)` | MDN `<easing-function>` | 2026-10-23 |
| CSS `ease-out` | `cubic-bezier(0, 0, 0.58, 1)` | MDN `<easing-function>` | 2026-10-23 |
| CSS `ease-in-out` | `cubic-bezier(0.42, 0, 0.58, 1)` | MDN | 2026-10-23 |
| `cubic-bezier()` 限制 | 起點 (0,0)、終點 (1,1) 固定；x1、x2 必須在 0～1，y 可以超出（做出衝過頭） | MDN | 2026-10-23 |
| `steps()` | 把動畫切成固定格數跳動，對應 AE 的 Hold 關鍵影格效果 | MDN `<easing-function>` | 2026-10-23 |
| `linear()` | 用多個點連成折線的 easing，可以超出 0～1，能近似彈簧與彈跳；MDN 標示 Baseline | MDN、Chrome for Developers | 2026-10-23 |
| easeInBack／easeOutBack | `cubic-bezier(0.36, 0, 0.66, -0.56)`／`cubic-bezier(0.34, 1.56, 0.64, 1)`（easings.net 的值，經多個轉載來源一致；easings-css 套件另有一組不同的值，畫面註明出自 easings.net） | EasingLab、VueUse、gist | 2026-10-23 |
| Duration 經驗值 | Material 3 duration token：short 50～200ms、medium 250～400ms、long 450～600ms、extra long 700～1000ms；M3 現在以 spring 為主，這組 token 列為 legacy 但仍可用。畫面寫成「經驗值」 | M3 文件（經二手來源列出數值） | 2026-10-23 |
| Spring 參數 | Motion 的 spring 用 `stiffness`（硬度）、`damping`（阻尼）、`mass`（質量）；文件列 damping 預設 10、mass 預設 1；stiffness 預設值文件與教學不一致（1 或 100），所以畫面只放範例值、不寫預設值 | motion.dev/docs/spring | 2026-10-23 |
| Motion 前身 | Framer Motion 在 2024 年 11 月獨立並改名 Motion（motion.dev），MIT 授權，支援 React、Vue、原生 JS | Syntax #854、faun.dev | 2026-10-23 |
| GSAP 授權 | 3.13（2025-04-29 發佈文）起，因 Webflow 支持，整套含 SplitText、MorphSVG、ScrambleText 等原本付費外掛全部免費，商用也可；授權不是 MIT | gsap.com/blog/3-13 | 2026-10-23 |
| GSAP CDN 版本 | cdnjs 有 3.13.0 與 3.15.0。**本簡報沒有載入 GSAP**，所有示範都用 CSS／SVG／Canvas／WAAPI 自己做，避免 CDN 失敗造成空白 | cdnjs | 2026-10-23 |
| FLIP | Paul Lewis 提出（Aerotwist〈FLIP Your Animations〉）：First 記錄起點、Last 套用終點、Invert 用 transform 移回起點、Play 移除 transform 播放；只動 transform、opacity，比動 width／top 便宜 | Aerotwist、CSS-Tricks | 2026-10-23 |
| View Transitions（同文件） | `document.startViewTransition()` 在 2025 年 10 月成為 Baseline Newly available（Firefox 144 加入） | MDN | 2026-10-23 |
| View Transitions（跨文件） | `@view-transition` 跨頁轉場 Chromium、Safari 支援，Firefox 尚未支援，不是 Baseline。畫面只講同文件版本 | 二手來源整理 | 2026-10-23 |
| Scroll-driven animations | `animation-timeline: scroll()／view()`：Chrome 115 起、Safari 26 支援；Firefox 正式版仍需開旗標；MDN 標「Limited availability」，不是 Baseline。畫面建議用 `@supports` 降級 | MDN、Chrome for Developers、WebKit | 2026-10-23 |
| SVG 描線 | 把 `stroke-dasharray` 設成路徑長度、`stroke-dashoffset` 從長度動到 0；在 path 加 `pathLength="1"` 就能用 1 當長度，不必量 | CSS-Tricks、MDN | 2026-10-23 |
| Motion Path | `offset-path: path('…')` 指定路徑，動 `offset-distance` 0%→100%，`offset-rotate: auto` 讓元素跟著切線轉向 | MDN | 2026-10-23 |
| Gooey 效果 | SVG 濾鏡：`feGaussianBlur` 模糊後，用 `feColorMatrix` 把 alpha 乘 18 再減 7（`0 0 0 18 -7`），模糊邊緣變回硬邊，相鄰的圓就黏在一起 | CSS-Tricks The Gooey Effect | 2026-10-23 |
| Lottie | After Effects 用 Bodymovin 外掛匯出 JSON，在 Web、iOS、Android 播放；dotLottie 是壓縮封裝格式，2025 年底加入狀態機（廠商說法） | LottieFiles Blog | 2026-10-23 |
| Rive | 自有編輯器、二進位 `.riv` 檔，靠 State Machine 回應輸入，適合互動；不能從 AE 匯入 | LottieFiles Blog、Rive 比較文 | 2026-10-23 |
| AE Graph Editor | Shift+F3 開關；Value Graph 看數值、Speed Graph 看速度；F9 是 Easy Ease | Full Harbor、AEJuice 等教學 | 2026-10-23 |
| AE Track Matte／Precomp／Null | Track Matte 用另一圖層的 alpha 或亮度當遮罩；Precomp 把多個圖層包成一個合成；Null Object 是看不見的控制層，常拿來當父層一起移動多個圖層（Null 沒有像素，不能當 matte） | Noble Desktop、Frame.io、Adobe 社群 | 2026-10-23 |
| 微互動四要素 | Dan Saffer《Microinteractions》：Trigger、Rules、Feedback、Loops & Modes | UIE、Prototypr 摘要 | 2026-10-23 |

## 4. 發現與筆記

- `cubic-bezier()` 的 y 可以超出 0～1，所以 Anticipation（先往後）和 Overshoot（衝過頭）都能只用一條曲線做到；Spring 的多次回彈則要 `linear()` 或 JS。這可以串起 Easing → Anticipation → Spring 三段。
- Motion 文件裡 stiffness 預設值前後不一致，畫面只放範例值。
- Scroll-driven 在 Firefox 仍需旗標，示範用 `@property` 驅動的 CSS 動畫模擬「捲動進度」，程式碼才顯示 `animation-timeline` 寫法並註明降級。
- 不載入 GSAP：Artifact 只能用 cdnjs，失敗時要有替代內容；這份簡報的效果都能用原生技術做到，也比較能讓觀眾看懂原理。GSAP 改在工具定位頁介紹。
- Showreel 用單一 Canvas 依時間 `t` 算出每一格（純函式），可以拖曳時間軸、截圖穩定、減少動態時畫一格靜止畫面。
- 自動檢查會量每個元素的外框，Showreel 的畫面元素放在 Canvas 裡，HUD 文字才是 DOM，避免「超出舞台」誤報。
- 製作中發現：`requestAnimationFrame` 回呼的時間戳可能早於 `enter` 時記下的 `performance.now()`，算出負的時間會讓陣列索引變成 -1；所有 Canvas／SVG 迴圈都把經過時間夾到 0 以上。
- 製作中發現：Canvas 的 `textAlign` 等狀態會跨格保留，Showreel 每一格開頭重設，避免前一個鏡頭的對齊方式影響下一個。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`（本主題沒有原始檔）
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明

# Motion Design 入門 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `motion-design` |
| 狀態 | v1 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/motion-design/index.html` |
| 線上版本 | https://claude.ai/artifact/31r5yetdFTJKXvvDmFkYZ5 |
| 最後更新 | 2026-10-23 |

## 1. 目標

先看一支 30 秒的 motion graphics showreel，再逐段拆解裡面的 23 個技法。看完之後，觀眾能叫出常見動畫效果的英文名稱、用一句中文說明它在做什麼，並知道在網頁上大概用哪個 CSS 屬性、SVG 技巧或工具做出來。

需求方原始 prompt（核心）：「make a dynamic 30-seconds motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a resume. go all out」。另要求：每頁都有動畫名稱（英文）與說明（中文），適合新手入門。

## 2. 受眾

- 對象：工程師，包含沒做過前端的資深同仁；也適合剛接觸動態設計的設計師。
- 可以預設會的：看過網站和 App 的動畫；知道 CSS 是樣式、JS 是程式。
- 不能預設會的：動畫術語、After Effects、SVG、Canvas、easing 曲線怎麼讀。

## 3. 形式

- 類型：互動式網頁簡報（逐步解說為主，可自動播放）
- 規模：28 段、57 步，自動播放約 8 分鐘（Showreel 本身 31 秒）
- 講稿：每段附講稿（`N` 鍵開啟）
- 其他輸出：無。需求方 prompt 寫的是「30 秒影片」，這裡做成簡報內一段真的 30 秒、可拖曳時間軸的 Canvas showreel，不另外輸出影片檔（見關鍵決策）。

## 4. 主軸範例

Showreel 就是主軸：第 01 段先完整播一次 30 秒 reel，畫面角落有 timecode 和目前鏡頭用的技法名稱。之後每段拆一個技法，版面固定為「左邊：英文名稱、中文一句定義、參數或程式；右邊：示範畫面」。每段先看效果，再揭示原理或參數，必要時對照「沒套用 vs 套用」。最後用 After Effects 用語對照、名詞速查表、工具定位收尾，並提供按鈕回到 reel 再看一次。

## 5. 大綱

| # | 部分 | 段落 | 重點 | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | Motion Design 動態設計入門；環境動畫 | 1 |
| 01 | Showreel | Showreel 0:30 | Canvas 30 秒 reel、timecode、技法名稱、可拖曳時間軸 | 1 |
| 02 | 基礎運動 | Easing | linear／ease-in／ease-out／ease-in-out 賽跑；cubic-bezier 值；選用原則 | 3 |
| 03 | 基礎運動 | Timing & Spacing | 洋蔥皮看間距；同距離不同時長；Hold 與 `steps()` | 3 |
| 04 | 基礎運動 | Anticipation | 沒預備 vs 有預備；easeInBack 曲線 | 2 |
| 05 | 基礎運動 | Squash & Stretch | 硬球 vs 彈性球；體積守恆 | 2 |
| 06 | 基礎運動 | Follow-through & Overlap | 卡片子元素延遲落定；尾巴鏈 | 2 |
| 07 | 基礎運動 | Spring | stiffness／damping／mass 三組預設；可拖曳滑桿 | 3 |
| 08 | 基礎運動 | Stagger | 一起出現 vs 錯開；網格由中心擴散 | 2 |
| 09 | 文字 | Kinetic Typography | 逐字動態；Split Text 拆字程式 | 2 |
| 10 | 文字 | Mask Reveal | 文字從遮罩後滑出；X-ray 看遮罩邊界 | 2 |
| 11 | 文字 | Scramble / Decode | 亂碼定格、數字跳動 | 2 |
| 12 | 形狀與線條 | Line Drawing | SVG 描線；dasharray／dashoffset 圖解 | 2 |
| 13 | 形狀與線條 | Shape Morphing | 圓→方→星；頂點對應 | 2 |
| 14 | 形狀與線條 | Motion Path | 紙飛機沿路徑飛；offset-path | 2 |
| 15 | 形狀與線條 | Gooey / Metaball | 黏液球；模糊→門檻三格拆解 | 2 |
| 16 | 轉場與介面 | Wipe Transition | 直線、圓形、斜切、百葉窗；View Transitions | 2 |
| 17 | 轉場與介面 | Shared Element / FLIP | 縮圖展開成詳細頁；FLIP 四步 | 3 |
| 18 | 轉場與介面 | Parallax / Scroll-driven | 分層速度；`animation-timeline` | 2 |
| 19 | 轉場與介面 | Micro-interactions | 按讚、開關、勾選、Magnetic Hover；四要素 | 2 |
| 20 | 轉場與介面 | Skeleton Loading | 骨架＋流光→內容淡入 | 2 |
| 21 | 空間與質感 | 3D Flip / Perspective | 翻卡、perspective 大小對照 | 2 |
| 22 | 空間與質感 | Particles & Flow Field | 粒子爆發；雜訊流場 | 2 |
| 23 | 空間與質感 | Glitch | RGB 分離、切片錯位 | 2 |
| 24 | 空間與質感 | Seamless Loop | 首尾相同；負的 animation-delay | 2 |
| 25 | 收尾 | After Effects → Web | AE 用語與前端對應 | 2 |
| 26 | 收尾 | 名詞速查表 | 23 個技法英文、中文、常見做法 | 1 |
| 27 | 收尾 | 工具定位 | AE、Lottie、Rive、GSAP、Motion、CSS／WAAPI | 2 |

## 6. 關鍵決策

以下決策皆為需求方授權代為決策（2026-10-23）。

| 決策 | 選擇 | 理由 |
|---|---|---|
| 「30 秒影片」的形式 | 簡報第 01 段做成真的 31 秒 Canvas reel（含 timecode、技法標籤、可拖曳時間軸），不輸出 MP4 | 規範預設只輸出互動網頁；reel 在簡報內可以暫停、拖曳回看，比影片更適合教學 |
| Reel 的技術 | 單一 Canvas，每一格由時間 `t` 純函式算出 | 可拖曳、截圖穩定、減少動態時直接畫一格；不需要外部函式庫 |
| 不載入 GSAP | 全部用 CSS、SVG、Canvas、WAAPI | 避免 CDN 失敗造成空白；原生寫法更能讓觀眾看懂原理。GSAP 在工具定位頁介紹 |
| 技法數量 | 23 個技法，部分合併：Keyframe Interpolation 併入 Timing & Spacing（Hold）、Split Text 併入 Kinetic Typography、Magnetic Hover 併入 Micro-interactions、Flow Field 併入 Particles、Scroll-driven 併入 Parallax | 控制在 28 段內，品質優先 |
| 版面 | 技法頁固定「左欄名稱與參數、右欄示範」 | 每頁位置一致，觀眾知道去哪裡找名稱和示範 |
| 視覺識別 | 淺色「工作室白板」：冷調淺灰底、深墨字、鈷藍強調；展示用多色（橘、黃、薄荷綠、粉紅、天藍）放 TOPIC tokens；Reel 用深墨底 | 和預設深藍＋琥珀明顯不同；多色像 motion studio 作品集，也方便在示範裡區分元素 |
| 字型 | 標題 Unbounded（寬體幾何）、內文 Noto Sans TC、程式 JetBrains Mono | Unbounded 有個性、適合大字英文名稱；避開 Inter／Space Grotesk |
| 程式碼上色 | 引擎 `RULES` 新增 `css`、`html` 規則（只加規則，引擎其他部分與範本相同） | 多數片段是 CSS，Gooey 的濾鏡是 SVG；規範寫明新語言在 `RULES` 加規則 |
| 互動 | Spring 滑桿、Micro-interactions 可點、Reel 時間軸可拖曳，皆加 `data-interactive` | 讓觀眾自己調參數最容易理解 |

## 7. 待辦與後續

- [ ] 發佈到 claude.ai Artifact，連結寫進本計畫與 README 主題索引（本次不發佈）
- [x] 把 `css`、`html` 上色規則同步回 `doc/_template/player.html`（2026-10-23）
- [ ] 在實體投影機上看一次淺色主題的對比與 Showreel 的流暢度

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-10-23 | 初版：封面、30 秒 Canvas Showreel（可拖曳時間軸）、23 個技法、AE 用語對照、速查表、工具定位，共 28 段 57 步；check-deck 通過，減少動態模式無錯誤。發佈時 `<title>` 改為「Motion Design」；`css`、`html` 上色規則已同步回範本 | 新主題 |

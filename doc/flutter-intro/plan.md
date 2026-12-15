# Flutter 入門 製作計畫

| 項目 | 內容 |
|---|---|
| slug | `flutter-intro` |
| 狀態 | v1.1 完成 |
| 資料蒐集 | [research.md](research.md) |
| 輸出 | `pub/flutter-intro/index.html` |
| 線上版本 | [Artifact](https://claude.ai/artifact/8VaBpYXA8jjZQHhSFrgtry) |
| 最後更新 | 2026-12-16 |

## 1. 目標

讓沒寫過 Flutter、幾乎沒用過 VS Code 與 git 的工程師，看懂 Flutter 是什麼，能在 Windows 11 用 VS Code 裝好環境、建立專案、在 Android 模擬器執行，並跟著「喝水紀錄」範例一步步改出自己的第一個手機 App；最後知道日常維護要做的事：Git 存版本、加套件、升級 SDK、建置 APK／AAB。

## 2. 受眾

- 對象：公司內的工程師，包含資深同仁；沒有 Flutter 經驗，幾乎沒用過 VS Code 與 git。目標是之後開發、維護手機 App 專案。
- 可以預設會的：寫過某種程式語言（變數、函式、類別）、用檔案總管、裝 Windows 軟體。
- 不能預設會的：Dart、Flutter 的任何名詞、VS Code 的介面與快捷鍵、Android SDK 與模擬器、git、命令列與 PATH。
- 表達方式：圖表、繪製的實際畫面與互動優先，其次表格、列表，文字最少；每段一個重點，解說放講稿。

## 3. 形式

- 類型：互動式網頁簡報（逐步解說為主，可自動播放）
- 規模：31 段、100 步，自動播放約 11 分鐘
- 講稿：每段附講稿（`N` 鍵開啟）
- 其他輸出：無

## 4. 主軸範例

- **一個專案走到底：**`C:\dev\water_log`，在 VS Code 用 Flutter: Create New Project → Application 建立，內容是 Flutter 3.50.3 範本的計數器 App（逐字）。
- **SDK 位置：**`C:\Users\A\develop\flutter`（官方建議的 `%USERPROFILE%\develop`；人名用代稱 A）。
- **喝水紀錄五步：**
  1. 標題「喝水紀錄」、主題色改藍色
  2. 計數改成毫升：每按一次 +250 ml，按鈕換成杯子圖示
  3. 加每日目標 2000 ml 與進度條
  4. AppBar 加重設按鈕
  5. 達標時顯示提示
  - 之後：`flutter test` 失敗 → 改測試 → 通過。
- **由簡入繁：**先看最單純的情境（範本原封不動跑起來、改顏色存檔就變），再以具體理由加概念：「數字要變 → setState」「要記住今天喝了多少 → 加套件 `shared_preferences`」「要給同事、要上架 → Git、build」。
- 畫面上的 `main.dart` 每一步都在本機 Flutter 3.50.3 實際跑過 `flutter analyze`、`flutter test`，並用 `flutter build web` 拍下實際畫面（`sources/run/`）。

## 5. 大綱

| # | 部分 | 段落 | 重點（畫面與動畫） | 步數 |
|---|---|---|---|---|
| 00 | — | 封面 | 標題；Widget 積木堆成手機的插圖；操作提示 | 1 |
| 01 | 一 · Flutter 是什麼 | 一份程式碼、多個平台 | `lib/main.dart` 分支到 Android、iOS、Web、Windows、macOS、Linux；標出 Windows 電腦能建 Android，iOS 要 Mac | 3 |
| 02 | 一 | 畫面由 Flutter 自己畫 | 原生 App 呼叫系統元件 vs Flutter：你的 Dart → Framework → Engine（Impeller）→ 螢幕像素；分層圖逐層點亮 | 3 |
| 03 | 一 | 一切都是 Widget | **互動**：點手機上的 AppBar、文字、數字、按鈕 ↔ Widget 樹節點 ↔ 程式碼行，三邊同步標亮 | 4 |
| 04 | 一 | 要裝哪些工具 | 關係圖：VS Code＋Flutter 擴充 → Flutter SDK（含 Dart）→ Android SDK（Android Studio 裝）→ 模擬器／手機；Git 負責下載 SDK | 3 |
| 05 | 二 · 準備環境 | 安裝清單 | 四張卡片依序打勾：Git、VS Code、Android Studio、Windows 設定（Developer Mode、Windows Hypervisor Platform）；版本與 winget 指令 | 4 |
| 06 | 二 | VS Code 介面 | 繪製 VS Code，逐步標亮 Activity Bar、Side Bar、Editor、Panel、Status Bar；Command Palette | 5 |
| 07 | 二 | 用 VS Code 裝 Flutter SDK | 動畫：Extensions 搜 Flutter → Install → Ctrl+Shift+P → Create New Project → Download SDK → 選資料夾 → Clone Flutter → Add SDK to PATH | 4 |
| 08 | 二 | Android Studio 只用來裝 SDK | SDK Manager 勾選清單（API 36＋六個工具）；`flutter doctor --android-licenses` | 3 |
| 09 | 二 | 建立模擬器 | Device Manager 精靈：Phone → 系統映像 → Hardware 加速 → Run，手機開機 | 3 |
| 10 | 二 | flutter doctor | 輸出逐行出現；✓ 不用管、! 看情況、✗ 要處理的分類 | 3 |
| 11 | 二 | 用自己的手機 | 手機設定流程：版本號點 7 下 → USB 偵錯 → 接線授權 → `flutter devices` | 3 |
| 12 | 三 · 第一個專案 | 建立專案 | 動畫：Create New Project → Application → 選 `C:\dev` → 輸入 `water_log`；命名規則 | 4 |
| 13 | 三 | 專案裡有什麼 | **互動**檔案樹：點資料夾看用途；日常只動 `lib/`、`pubspec.yaml`、`test/` | 3 |
| 14 | 三 | 選裝置、按 F5 | 狀態列 No Devices → 選模擬器 → F5 → 第一次建置 → App 出現 | 4 |
| 15 | 三 | 讀 main.dart：App 的外框 | 程式碼逐段標亮：import、`main`／`runApp`、`MaterialApp`＋theme；右側手機同步標框 | 4 |
| 16 | 三 | 讀 main.dart：會變的數字 | `StatefulWidget`、`_counter`、`setState` → `build` 重跑的循環圖 | 4 |
| 17 | 三 | Hot Reload 與 Hot Restart | **互動**：按 + 到 5 → 改 seedColor 按 Ctrl+S（顏色變、數字留著）→ Hot Restart（歸零） | 3 |
| 18 | 四 · 喝水紀錄 | 目標畫面 | **互動**完成版手機（+250 ml、進度條、重設、達標）＋五步路線 | 2 |
| 19 | 四 | Step 1 標題與顏色 | diff＋手機更新 | 2 |
| 20 | 四 | Step 2 次數改毫升 | `_ml += 250`、`Icons.local_drink` | 2 |
| 21 | 四 | Step 3 目標與進度條 | `LinearProgressIndicator`；0.0～1.0 的比例圖 | 3 |
| 22 | 四 | Step 4 重設按鈕 | `AppBar.actions`＋`IconButton` | 2 |
| 23 | 四 | Step 5 達標提示 | collection `if` | 2 |
| 24 | 四 | 測試跟著改 | `flutter test` 紅 → 改 `widget_test.dart` → 綠 | 3 |
| 25 | 五 · 維護 | 用 Git 存版本 | VS Code 原始檔控制：Initialize Repository → Stage → 訊息 → Commit；`.gitignore` 已產生 | 4 |
| 26 | 五 | 加套件 | `flutter pub add shared_preferences` → pubspec 多一行；Developer Mode 錯誤與解法 | 3 |
| 27 | 五 | 升級 SDK | `flutter upgrade` → `flutter --version`；舊專案 `dart fix` | 3 |
| 28 | 五 | 建置 APK／AAB | `version: 1.0.0+1` 拆成 versionName／versionCode；`flutter build apk`／`appbundle` 與輸出路徑 | 3 |
| 29 | 收尾 | 每天的開發循環 | 迴圈圖：開專案 → F5 → 改 → Ctrl+S → test → commit → build | 2 |
| 30 | 收尾 | 速查表 | 快捷鍵與指令表、官方文件 | 1 |

## 6. 關鍵決策

| 決策 | 選擇 | 理由 |
|---|---|---|
| 範例 | 喝水紀錄（從範本計數器改起） | 需求方選擇（2026-12-16）；只多出 Text、按鈕、Row／Column、setState、進度條，離範本最近 |
| 目標平台 | Android；iOS 只在 01 段說明需要 Mac | 環境是 Windows 11 |
| 程式碼版本 | Flutter 3.50.3 範本逐字（`material_ui`、dot shorthand），講稿說明舊教學的 `material.dart` | 需求方要求最新官方來源 |
| 安裝路線 | 官方推薦的「VS Code 擴充下載 SDK」；手動 zip 放講稿 | 受眾不熟命令列與 PATH |
| 指令名稱 | 畫面用擴充實際的 Flutter: Create New Project | 文件與擴充不一致，以觀眾實際看到的為準 |
| 畫面 | VS Code、Android Studio、終端機、手機都用 HTML／CSS 抽象繪製，不放商標；程式碼與輸出來自本機實跑 | 需求方選擇（2026-12-16）；可動畫、可互動，與其他簡報一致 |
| 互動 | 03、13、17、18 段可操作；19～23 段的手機也能按，加 `data-interactive` | 需求方要求有助想像的互動 |
| 示意的畫面 | VS Code 原始檔控制未初始化時的說明文字、偵錯工具列、Android 設定選單、Windows 開發人員模式選單：以灰色線條或簡化繪製代替，講稿註明 | 沒有逐字查核的介面文字不寫成確定的 |
| 維護範圍 | Git、套件、升級、建置各一段 | 需求方未指定，四項都放、各一段 |
| 視覺識別 | 主題 `flutter-navy`：深 Navy 舞台、Flutter Sky 提亮當 `--accent`、珊瑚紅 `#F25D50` 只當點綴（TOPIC token `--pop`） | 需求方選擇（2026-12-16）；顏色取自 flutter.dev/brand |
| logo | 不畫 Flutter logo，用文字與抽象積木 | 品牌規定不可修改、不能是頁面主角 |
| 字型 | 標題 Google Sans Flex、內文 Noto Sans TC、程式碼 Google Sans Code | Google 的字型家族，Google Fonts 可載入 |
| 動畫技術 | 不載入函式庫：CSS transition、keyframes、Web Animations API、SVG | 規範：CDN 失敗會空白 |
| Step 5 超過目標 | 照樣累加，提示改成「目標達成！多喝了 N ml」 | 需求方決定（2026-12-16）：保留實際喝水量；進度條最多畫滿格，超過多少由文字說明 |
| 範例名稱 | `C:\dev\water_log`、`C:\Users\A\develop\flutter` | 規範：範例用明顯代稱 |

## 7. 待辦與後續

- [x] 本機實跑 Flutter 3.50.3：`--version`、`doctor`、`create`、`test`、五步程式碼、`build web` 截圖
- [x] research.md 完成確認全部打勾
- [x] 製作 31 段
- [x] `check-deck`（含 `--reduced`）通過，看總覽圖；互動段（03、13、17、18、19～23）以 Playwright 點擊測試
- [x] 發佈到 claude.ai Artifact，更新 README 主題索引與入口頁
- [x] Step 5 超過目標的行為：需求方決定照樣累加、提示改成多喝了多少
- [ ] 後續：之後可接 `flutter-state`（多畫面、資料保存、呼叫 API）

## 8. 版本紀錄

| 版本 | 日期 | 變更 | 原因 |
|---|---|---|---|
| v1 | 2026-12-16 | 首版：31 段、99 步；Flutter 3.50.3 實跑輸出、喝水紀錄五步、03／13／17／18 段互動，19～23 段手機可操作 | 新主題 |
| v1.1 | 2026-12-16 | 23 段多一步（共 100 步）：超過 2000 ml 顯示「目標達成！多喝了 N ml」，加對照表與第 4 步；18、19～23 段的手機同步；本機加測試驗證 | 需求方決定超過目標的行為 |

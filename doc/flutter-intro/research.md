# Flutter 入門 資料蒐集

| 項目 | 內容 |
|---|---|
| slug | `flutter-intro` |
| 狀態 | 完成 |
| 計畫 | [plan.md](plan.md) |
| 最後更新 | 2026-12-16 |

本主題用到的來源資料都記在這裡。第 5 節全部打勾、狀態改成「完成」後，才開始寫大綱和製作簡報。

## 1. 範圍

依計畫的目標與受眾，訂出這次要回答的問題和不講的內容。

- 要回答：
  - Flutter 是什麼：一份 Dart 程式碼建出多個平台的 App，畫面由 Flutter 自己畫，不用系統元件。
  - Windows 11 上要裝哪些工具、各自做什麼：Git for Windows、VS Code＋Flutter 擴充、Flutter SDK（含 Dart）、Android Studio（只用來裝 Android SDK 與模擬器）。
  - 怎麼用 VS Code 建立 Flutter 專案、選裝置、執行、Hot Reload／Hot Restart。
  - 範本 `main.dart` 每一段在做什麼：`runApp`、`MaterialApp`、`StatelessWidget`／`StatefulWidget`、`setState`。
  - 從範本一步步改成「喝水紀錄」：標題與顏色、毫升計數、目標與進度條、重設、達標提示、測試跟著改。
  - 專案的維護：Git 存版本、加套件、升級 SDK、建置 APK／AAB 與版本號。
- 不在範圍：
  - iOS 實作（需要 Mac），只在概念段說明。
  - 狀態管理套件（Provider、Riverpod、Bloc）、路由、網路、資料庫、原生互通。
  - 上架 Google Play 的流程與簽章細節（只在講稿提到 keystore）。
  - Windows／Web 桌面目標的設定（Visual Studio「Desktop development with C++」）。

## 2. 參考資料

官方文件優先。需求方提供的檔案、截圖、下載的文件放在 `sources/`，這裡記路徑。

| 資料 | 類型 | 位置 | 用途 |
|---|---|---|---|
| What's new in Flutter 3.50 | 官方 API／release | https://flutter.dev/blog/whats-new-in-flutter-3-50 | 最新版本、`material_ui`、Android 工具鏈預設值 |
| Flutter SDK release manifest（Windows） | 官方 API／release | https://storage.googleapis.com/flutter_infra_release/releases/releases_windows.json | 最新穩定版號、日期、Dart 版本、zip 的 sha256 |
| Install Flutter with VS Code | 官方文件 | https://docs.flutter.dev/install/with-vs-code | 推薦的安裝路線與按鈕名稱 |
| Install Flutter manually | 官方文件 | https://docs.flutter.dev/install/manual | SDK 建議位置、路徑限制、手動 PATH |
| Set up Android development | 官方文件 | https://docs.flutter.dev/platform-integration/android/setup | SDK Manager 勾選項目、AVD、實機、licenses |
| Visual Studio Code（Flutter） | 官方文件 | https://docs.flutter.dev/tools/vs-code | 執行、Hot Reload、Hot Restart、裝置選擇 |
| Create a new Flutter app | 官方文件 | https://docs.flutter.dev/reference/create-new-app | 專案命名規則、`flutter create` |
| Material UI and Cupertino UI 遷移 | 官方文件 | https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui | `material.dart` deprecated 與 `dart fix` |
| flutter/flutter 範本（tag 3.50.3） | 官方原始碼 | `packages/flutter_tools/templates/app/lib/main.dart.tmpl`、`app/pubspec.yaml.tmpl`、`app_test_widget/test/widget_test.dart.tmpl` | 範本程式碼逐字 |
| flutter/flutter `flutter_plugins.dart`（tag 3.50.3） | 官方原始碼 | `packages/flutter_tools/lib/src/flutter_plugins.dart` 第 1263～1300 行 | Developer Mode／symlink 錯誤訊息 |
| flutter/flutter `gradle.dart`（tag 3.50.3） | 官方原始碼 | `packages/flutter_tools/lib/src/android/gradle.dart` | APK／AAB 輸出路徑 |
| Dart-Code 擴充（tag v3.148.0） | 官方原始碼 | https://github.com/Dart-Code/Dart-Code `package.json`、`src/extension/commands/flutter.ts` | 指令標題、範本選單、Hot Reload on save 設定 |
| Dart Code settings | 官方文件 | https://dartcode.org/docs/settings/ | `dart.flutterHotReloadOnSave` |
| Impeller | 官方文件 | https://docs.flutter.dev/perf/impeller | Android／iOS 預設算繪引擎 |
| Architectural overview | 官方文件 | https://docs.flutter.dev/resources/architectural-overview | Framework／Engine／Embedder 分層 |
| Dot shorthands | 官方文件 | https://dart.dev/language/dot-shorthands | `.fromSeed`、`.center` 寫法的語言版本 |
| ProgressIndicator.value | 官方 API | https://api.flutter.dev/flutter/material/ProgressIndicator/value.html | 進度條數值範圍 |
| Build and release an Android app | 官方文件 | https://docs.flutter.dev/deployment/android | `flutter build appbundle`／`apk`、版本號、簽章 |
| Configure on-device developer options | 官方文件（Android） | https://developer.android.com/studio/debug/dev-options | 開發人員選項、USB 偵錯 |
| Configure hardware acceleration | 官方文件（Android） | https://developer.android.com/studio/run/emulator-acceleration | WHPX、AEHD 停止支援日期 |
| VS Code User Interface | 官方文件 | https://code.visualstudio.com/docs/getstarted/userinterface | 介面區域名稱、快捷鍵 |
| VS Code Source Control | 官方文件 | https://code.visualstudio.com/docs/sourcecontrol/quickstart | Initialize Repository、Stage Changes、Commit |
| VS Code default keybindings | 官方文件 | https://code.visualstudio.com/docs/reference/default-keybindings | Ctrl+`、F5、Ctrl+F5、Ctrl+S |
| VS Code on Windows | 官方文件 | https://code.visualstudio.com/docs/setup/windows | User setup、Add to PATH |
| Flutter brand | 官方文件 | https://flutter.dev/brand | 品牌色、logo 使用規則 |
| pub.dev API | 官方 API | https://pub.dev/api/packages/shared_preferences、`/material_ui` | 套件最新版 |
| 本機實跑紀錄 | 實測 | `sources/run/` | `flutter --version`、`doctor`、`create`、`test`、各步驟 `main.dart`、實際畫面 |

類型：官方文件、官方 API／release、需求方提供、內部文件、社群專案或文章。

## 3. 事實查核

畫面和講稿會出現的指令行為、版本號、工具限制，逐項確認。查不到或沒查的寫「待查核」，不要寫成確定的事。

| 項目 | 結論 | 來源 | 查核日期 |
|---|---|---|---|
| 最新穩定版 | Flutter 3.50.3（2026-12-10）、Dart 3.14.3。3.50.0 發佈於 2026-11-11 | release manifest、3.50 blog | 2026-12-16 |
| 文件對應版本 | docs.flutter.dev 頁尾：「documentation on this site reflects Flutter 3.50」 | docs.flutter.dev 各頁 | 2026-12-16 |
| 新專案的 import | `import 'package:material_ui/material_ui.dart';`；pubspec `material_ui: ^1.1.0`（pub.dev 套件，不是 `sdk: flutter`） | 範本 tag 3.50.3 | 2026-12-16 |
| `material.dart` 的狀態 | 3.50 正式 deprecated（還能用，未訂移除日期）。舊專案遷移：`dart fix --apply --code=migrate_design_widgets` | 3.50 blog、遷移指南 | 2026-12-16 |
| `material_ui` 最新版 | 1.14.0（2026-12-14），需要 Dart ^3.13.0、Flutter >=3.47.0 | pub.dev API | 2026-12-16 |
| 範本內容 | `MyApp`（StatelessWidget）→ `MaterialApp(title: 'Flutter Demo', theme: ThemeData(colorScheme: .fromSeed(seedColor: Colors.deepPurple)), home: MyHomePage(...))`；`MyHomePage`（StatefulWidget）的 `_counter` 與 `setState`；`Scaffold`＋`AppBar`＋`Column`＋`FloatingActionButton(Icons.add)` | 範本 tag 3.50.3 | 2026-12-16 |
| Dot shorthand | `.fromSeed`、`.center` 這種省略型別的寫法需要 Dart 語言版本 3.10 以上 | dart.dev dot-shorthands | 2026-12-16 |
| 範本測試 | `widget_test.dart`：找到 `'0'`、點 `Icons.add`、找到 `'1'`。改成毫升後會失敗 | 範本 tag 3.50.3 | 2026-12-16 |
| pubspec 版本號 | `version: 1.0.0+1`；Android 的 build-name → versionName、build-number → versionCode | 範本註解、deployment/android | 2026-12-16 |
| 安裝路線 | 官方推薦「Install with VS Code」：Extensions 搜 `Flutter` → Install（連帶 Dart 擴充）→ Command Palette 輸入 `flutter` 選新專案 → **Download SDK** → **Select Folder for Flutter SDK** → **Clone Flutter** → **Add SDK to PATH**（成功訊息 "The Flutter SDK was added to your PATH"）→ 關掉所有終端機、重開 VS Code | install/with-vs-code（2026-11-20） | 2026-12-16 |
| 前置軟體 | Git for Windows（下載 SDK 用）、VS Code | install/with-vs-code | 2026-12-16 |
| SDK 位置 | 建議 `%USERPROFILE%\develop`；不含空白與特殊字元、不需要系統管理員權限的位置 | install/manual | 2026-12-16 |
| VS Code 指令標題 | Flutter 擴充 v3.148.0（2026-11-30）是 **Flutter: Create New Project**；官方文件寫 **Flutter: New Project**。在 Command Palette 輸入 `flutter new` 兩者都會比對到 | Dart-Code v3.148.0 `package.json` | 2026-12-16 |
| 新專案的選單 | 「Which Flutter template?」：Application（有註解與測試）、Empty Application、Skeleton Application，Other Project Types 下有 Module、Package、Plugin。接著選上層資料夾、輸入 Project Name（預設 `flutter_application_1`） | Dart-Code v3.148.0 `flutter.ts` | 2026-12-16 |
| 專案命名 | `lowercase_with_underscores`；不要自己先建專案資料夾 | create-new-app | 2026-12-16 |
| Hot Reload 觸發 | 偵錯中手動存檔（Ctrl+S）就會 Hot Reload：`dart.flutterHotReloadOnSave` 預設 `"manual"`。偵錯中 Ctrl+F5 也是 Hot Reload | Dart-Code v3.148.0 `package.json` | 2026-12-16 |
| Hot Restart | **Flutter: Hot Restart** 或 Ctrl+Shift+F5；狀態歸零 | tools/vs-code、範本註解 | 2026-12-16 |
| Hot Reload 的範圍 | 保留 App 狀態、重建 Widget 樹；不重跑 `main()`、`initState()`；全域變數與 static 欄位的初始值不重跑，`const` 值會更新；改到狀態時「舊狀態＋新程式」可能不一致；改 Kotlin／Java 等原生程式要完整重啟；只有 debug 模式能 Hot Reload／Hot Restart | docs.flutter.dev/tools/hot-reload（2026-11-20） | 2026-12-16 |
| 範例的操作 | Step 2 把 `_counter` 改成 `_ml`（State 的欄位），畫面要求按 Hot Restart 從頭跑；Step 1、3、4、5 只改 `build`、方法或 `const`，存檔 Hot Reload 即可 | 依上列規則 | 2026-12-16 |
| 執行 | F5（Run > Start Debugging）；狀態列顯示裝置名稱或 **No Devices**，點它選裝置 | tools/vs-code、default keybindings | 2026-12-16 |
| 其他 VS Code 指令 | Flutter: Select Device、Flutter: Launch Emulator、Flutter: Run Flutter Doctor、Flutter: Open DevTools、Dart: Add Dependency、Flutter: Get Packages | Dart-Code v3.148.0 `package.json` | 2026-12-16 |
| VS Code 介面 | 六個區域：Activity Bar、Primary Side Bar、Editor、Panel、Status Bar、Secondary Side Bar（預設放 Chat） | VS Code userinterface | 2026-12-16 |
| VS Code 快捷鍵 | Ctrl+Shift+P Command Palette、Ctrl+P Quick Open、Ctrl+Shift+E Explorer、Ctrl+Shift+X Extensions、Ctrl+Shift+G Source Control、Ctrl+` Toggle Integrated Terminal、Ctrl+S 存檔、F5 偵錯、Ctrl+F5 不偵錯執行、F2 Rename Symbol（`editor.action.rename`） | VS Code 文件、microsoft/vscode `rename.ts` | 2026-12-16 |
| VS Code 安裝 | User setup（不需管理員、建議）；Select Additional Tasks 有 Add to PATH | VS Code setup/windows | 2026-12-16 |
| VS Code 原始檔控制 | 需要先裝 Git 並設定 `user.name`、`user.email`；按鈕：**Initialize Repository**、檔案旁 **+**（Stage Changes）、上方訊息框、**Commit**；訊息框的 sparkle 圖示可用 AI 產生訊息 | VS Code sourcecontrol | 2026-12-16 |
| Android Studio 角色 | Setup Wizard 安裝 Android SDK；SDK Manager → SDK Platforms 選 API Level 36；SDK Tools 勾 Android SDK Build-Tools、Android SDK Command-line Tools、Android Emulator、Android SDK Platform-Tools、CMake、NDK (Side by side) | android/setup（2026-11-03） | 2026-12-16 |
| Android licenses | `flutter doctor --android-licenses`，成功訊息 `All SDK package licenses accepted.` | android/setup | 2026-12-16 |
| 建立模擬器 | Tools > Device Manager > Create Virtual Device（+）→ Form Factor 選 Phone → 裝置 → system image（x86 或 ARM 依電腦）→ Additional settings > Emulated Performance > Graphics acceleration 選含 Hardware 的選項 → Finish → Run | android/setup | 2026-12-16 |
| 模擬器加速 | Windows 建議 Windows Hypervisor Platform（WHPX，Windows 10 1803 以上）：「開啟或關閉 Windows 功能」勾 Windows Hypervisor Platform 後重開機；BIOS 要開虛擬化（Intel VT-x、AMD SVM）。Android Emulator hypervisor driver（AEHD）2026-12-31 停止支援 | developer.android.com emulator-acceleration | 2026-12-16 |
| 實機 | 設定 > 關於手機 > 版本號點 7 下（`You are now a developer!`）→ 開發人員選項 → USB 偵錯；Windows 要裝手機廠商的 USB driver；接上後在手機上允許授權；`flutter devices` 確認 | dev-options、android/setup | 2026-12-16 |
| Android 預設值 | 新專案 AGP 9.3.1、Gradle 9.5.0、Java 17 以上、compileSdk／targetSdk 36、minSdk 24 | 3.50 blog | 2026-12-16 |
| Developer Mode | 專案有 `windows/`（或 `linux/`）資料夾又用了 plugin 時，Flutter 要建 symlink；沒開 Developer Mode 會出現 `Building with plugins requires symlink support.` 與 `Please enable Developer Mode in your system settings. Run start ms-settings:developers to open settings.`；SDK 與專案在不同磁碟會出現 ERROR_INVALID_FUNCTION | flutter_plugins.dart tag 3.50.3 | 2026-12-16 |
| `flutter create` 結果 | `Creating project water_log...`、`Got dependencies`、`Wrote 131 files.`；產生 `android/`、`ios/`、`linux/`、`macos/`、`web/`、`windows/`、`lib/main.dart`、`test/widget_test.dart`、`pubspec.yaml`、`pubspec.lock`、`analysis_options.yaml`、`.gitignore`、`.metadata`、`.idea/`、`.dart_tool/`、`README.md`、`water_log.iml`；`main.dart` 122 行（含英文註解），去掉註解並 `dart format` 後 64 行 | `sources/run/out-create.txt`、`steps/template_main.dart`、`steps/s0.dart` | 2026-12-16 |
| `.gitignore` | 範本已排除 `.dart_tool/`、`/build/`、`.idea/`、`*.iml`、`.flutter-plugins-dependencies` 等 | 實跑產生的 `.gitignore` | 2026-12-16 |
| `flutter --version` | `Flutter 3.50.3 • channel stable`、`Tools • Dart 3.14.3 • DevTools 2.61.0` | `sources/run/out-version.txt` | 2026-12-16 |
| `flutter doctor` | 實跑格式：`[✓] Flutter (Channel stable, 3.50.3, on Microsoft Windows [版本 …], locale zh-TW)`、`[✓] Windows Version (Windows 11 or higher, …)`、`[✗] Android toolchain - develop for Android devices`（`✗ Unable to locate Android SDK.`）、`[✓] Chrome - develop for the web`、`[✓] Visual Studio - develop Windows apps`、`[✓] Connected device`、`[✓] Network resources`、`! Doctor found issues in 1 category.`。本機沒有 Android Studio 那一行。裝好 Android SDK 後的 `[✓] Android toolchain - develop for Android devices (Android SDK version …)` 行依官方文件與 `android_workflow.dart` 重建；簡報用來示範「可以不管」的 `[✗] Visual Studio` 行取自 `user_messages.dart` 的 `Visual Studio not installed; this is necessary to develop Windows apps.`（畫面與講稿註明重建、版本號示意） | `sources/run/out-doctor.txt`、flutter_tools `android_workflow.dart`、`base/user_messages.dart`（3.50.3） | 2026-12-16 |
| 喝水紀錄五步 | `s1`～`s5` 每一步都 `dart format`、`flutter analyze`（No issues found!）；`s5` 加新測試後 `flutter test` 通過 | `sources/run/steps/` | 2026-12-16 |
| Step 5 超過目標 | 需求方決定：照樣累加、提示改成多喝了多少。`_ml == _goal ? '今天的目標達成了！' : '目標達成！多喝了 ${_ml - _goal} ml'`；`dart format` 保持一行、`flutter analyze` 無問題；`widget_test_goal.dart` 驗證 2000 ml 與 2250 ml 兩種文字，`flutter test` 通過；`flutter build web` 實拍 2250 ml 畫面 | `steps/s5.dart`、`steps/widget_test_goal.dart`、`out-test-goal.txt`、`shots/s5-9.png` | 2026-12-16 |
| 測試失敗的輸出 | 範本測試跑在改過的程式：`Expected: exactly one matching candidate`、`Actual: _TextWidgetFinder:<Found 0 widgets with text "0": []>`、`Some tests failed.`；改測試後 `00:01 +1: All tests passed!` | `sources/run/out-test-fail.txt`、`out-test-pass.txt` | 2026-12-16 |
| `flutter pub add shared_preferences` | 加入 `shared_preferences: ^2.5.6`（pubspec 第 38 行，`cupertino_icons` 之後），`Changed 29 dependencies!`；本機沒開 Developer Mode，實際出現 `Building with plugins requires symlink support.` 與 `start ms-settings:developers` | `sources/run/out-pub-add.txt`、`steps/pubspec_after.yaml` | 2026-12-16 |
| `flutter upgrade` | 已是最新時：`Flutter is already up to date on channel stable` 加版本資訊 | `sources/run/out-upgrade.txt` | 2026-12-16 |
| 手機畫面色碼 | `ColorScheme.fromSeed` 實算：deepPurple → inversePrimary `#D3BCFD`、primaryContainer `#EBDDFF`、onPrimaryContainer `#4F3D74`、surface `#FEF7FF`；blue → primary `#36618E`、inversePrimary `#A0CAFD`、primaryContainer `#D1E4FF`、onPrimaryContainer `#194975`、secondaryContainer `#D7E3F7`、surface `#F8F9FF`；green → inversePrimary `#A1D39A`、primaryContainer `#BCF0B4`、surface `#F7FBF1` | `sources/run/out-colors.txt` | 2026-12-16 |
| 實際畫面 | `flutter build web` 後以 412×860 拍攝：AppBar 56、標題 22、FAB 56 圓角 16、進度條 4 高；達標文字為 primary 色。release 版沒有 DEBUG 標記；F5 偵錯時右上角有 DEBUG 標記 | `sources/run/shots/` | 2026-12-16 |
| 執行時的輸出 | `Launching lib\main.dart on <裝置> in debug mode...`、`Running Gradle task 'assembleDebug'...`、`✓ Built build\app\outputs\flutter-apk\app-debug.apk`、`Installing build\app\outputs\flutter-apk\app-debug.apk...`、`Syncing files to device <裝置>...`、`Reloaded N of M libraries`；Hot Restart 後 `Restarted application in …ms.`（簡報的 714、1,204ms 是示意數字） | flutter_tools `resident_runner.dart`、`gradle.dart`、`android_device.dart`、`run_hot.dart`（3.50.3） | 2026-12-16 |
| VS Code 擴充的提示文字 | 找不到 SDK：`Could not find a Flutter SDK. Please download, or, if already downloaded, click 'Locate SDK'.`，按鈕 **Download SDK**、**Locate SDK**；資料夾對話框標題 **Select Folder for Flutter SDK**、按鈕 **Clone Flutter**；下載中 `Downloading the Flutter SDK. This could take a few minutes.`；`Do you want to add the Flutter SDK to PATH so it's accessible in external terminals?` → **Add SDK to PATH** → `The Flutter SDK was added to your PATH`；建立專案選資料夾的按鈕 **Select a folder to create the project in** | Dart-Code v3.148.0 `sdk/utils.ts`、`shared/constants.ts`、`commands/sdk.ts` | 2026-12-16 |
| 示意項目 | 模擬器裝置名稱（`Medium Phone API 36`、`sdk gphone64 x86 64`）、手機設定的中文選單名稱依廠牌不同，畫面標示為示意 | — | 2026-12-16 |
| 算繪引擎 | Impeller 是 iOS 唯一引擎；Android API 29 以上預設 Impeller，較舊或不支援 Vulkan 的裝置退回 OpenGL | perf/impeller | 2026-12-16 |
| 架構分層 | Framework（Dart：Material／Cupertino、Widgets、Rendering、Animation／Painting／Gestures、Foundation）→ Engine（主要 C++）→ Embedder（各平台）；「Flutter has its own implementations of each UI control, rather than deferring to those provided by the system」 | architectural-overview | 2026-12-16 |
| iOS 需要 Mac | iOS 模擬器與實機都要 Xcode，裝置接在 Mac 的 USB；Xcode 只有 macOS 版 | ios/setup | 2026-12-16 |
| 進度條 | `value` 0.0～1.0，超出範圍會被限制在範圍內；`null` 是不確定進度的動畫 | ProgressIndicator.value | 2026-12-16 |
| 建置指令 | `flutter build appbundle` → `build/app/outputs/bundle/release/app-release.aab`；`flutter build apk` → `build/app/outputs/flutter-apk/app-release.apk`；`--split-per-abi` 依 ABI 分檔。Google Play 偏好 AAB；發佈要 upload keystore 與 `android/key.properties` | deployment/android、gradle.dart tag 3.50.3 | 2026-12-16 |
| `shared_preferences` | 最新版 2.5.6 | pub.dev API | 2026-12-16 |
| 工具版本 | Git for Windows 2.56.1（2026-11-30，winget `Git.Git`）、VS Code 1.149.1（`Microsoft.VisualStudioCode`）、Android Studio 2026.2.3（`Google.AndroidStudio`） | GitHub release、winget show | 2026-12-16 |
| 品牌色 | Flutter Navy `#042B59`、Flutter Blue `#0553B1`、Flutter Sky `#027DFD`；主色盤另有 Red `#F25D50`、Yellow `#FFF275`、Purple `#6200EE`、Green `#1CDAC5`。logo 可用於簡報，但不能修改、不能是頁面最顯眼的元素 | flutter.dev/brand | 2026-12-16 |
| 字型 | Google Fonts 有 Google Sans Flex、Google Sans Code、Noto Sans TC | fonts.googleapis.com css2 | 2026-12-16 |

## 4. 發現與筆記

- **網路上的教學多半過時：**3.50 起新專案 import `package:material_ui/material_ui.dart`，pubspec 多一行 `material_ui`；範本也改用 dot shorthand（`.fromSeed`、`.center`）。觀眾照舊教學打 `package:flutter/material.dart` 仍可執行，但編輯器會標 deprecated。簡報一律用 3.50.3 範本的寫法，講稿說明舊寫法。
- **官方文件與擴充的指令名稱不同：**文件寫 Flutter: New Project，擴充實際是 Flutter: Create New Project。畫面用實際名稱，講稿說明輸入 `flutter new` 都找得到。
- **範本測試會因為範例修改而失敗：**改成毫升後 `widget_test.dart` 找不到 `'0'`。這剛好是維護的第一課：改程式就要改測試。
- **Developer Mode 是 Windows 特有的坑：**`flutter create` 預設會產生 `windows/` 資料夾，第一次加 plugin（例如 `shared_preferences`）就會要求 Developer Mode。放進安裝清單，在加套件那段再提一次。
- **AEHD 即將停止支援：**2026-12-31 之後模擬器加速只剩 WHPX，安裝清單直接寫 WHPX。
- **Android Studio 只當工具箱：**日常在 VS Code 寫程式，Android Studio 只用來裝 Android SDK、建立模擬器。
- **Hot Reload 的觸發：**預設手動存檔就 reload；若開了 VS Code 的自動存檔（Auto Save），要按 Ctrl+S 或改設定才會 reload。
- **實跑範圍：**本機只裝 Flutter SDK（scratchpad），沒有 Android SDK，所以 `flutter doctor` 的 Android toolchain 會是 ✗；畫面用的 doctor 輸出以實跑為底，Android 相關行依官方文件重建，講稿註明。

## 5. 完成確認

- [x] 範圍已依計畫的目標與受眾訂好
- [x] 參考資料都列在第 2 節，原始檔放在 `sources/`
- [x] 簡報會用到的指令、版本號、工具行為都列進第 3 節
- [x] 第 3 節沒有「待查核」，或剩下的項目不影響主軸並已註明（裝置名稱、手機選單中文名稱為示意）

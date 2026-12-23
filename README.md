# Antimatter Dimensions 網頁版繁體中文翻譯 ＆ 全流程自動化腳本

專為網頁版 [Antimatter Dimensions](https://ivark.github.io/AntimatterDimensions/) 打造的兩款 **Tampermonkey（油猴）** 外掛腳本，皆支援點擊連結直接安裝與自動檢查更新。

---

## ⚡ 一鍵安裝（請先安裝 Tampermonkey / Violentmonkey）

| 腳本 | 版本 | 功能說明 | 一鍵安裝 |
| --- | --- | --- | --- |
| **🌐 繁體中文翻譯腳本** | `v1.1.0` | 採用 Android 官方 `zh-rTW (v3.22.1)` 詞庫即時翻譯網頁版介面，右上角可一鍵切換中／英 | **[👉 點此安裝](https://raw.githubusercontent.com/x11335252/antimatter-dimensions-tw-userscripts/main/antimatter-dimensions-zh-tw.user.js)** |
| **🤖 全流程自動化腳本** | `v2.6.0` | 10 AM → 首次現實開荒 → 現實後自動機協作／符文過濾器／天神挑戰 → Cel-7 佩勒全破 | **[👉 點此安裝](https://raw.githubusercontent.com/x11335252/antimatter-dimensions-tw-userscripts/main/antimatter-dimensions-auto.user.js)** |

> 💡 **電腦版**：安裝 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox 皆可）後，直接點擊上方「點此安裝」連結即可。  
> 💡 **手機版（Android）**：手機 Chrome 不支援擴充功能，請使用 **Firefox for Android**、**Kiwi Browser** 或 **Lemur Browser** 安裝 Tampermonkey 後再點擊安裝連結。

---

## 🌐 繁體中文翻譯腳本特色 (`antimatter-dimensions-zh-tw.user.js`)

- **官方詞庫校對**：以官方 Android 版 `zh-rTW (v3.22.1)` 翻譯為基礎，補齊網頁版專屬排版與動態數字句型。
- **完整覆蓋分頁**：
  - 主維度、維度提升、反物質星系、維度犧牲（含全部 7 種停用提示）
  - 自動購買器、無限升級、打破無限（Break Infinity）
  - **全部 144 個普通成就 + 32 個秘密成就**（名稱、條件與獎勵保留即時數值）
  - **全部 32 個挑戰**（C1–C12、IC1–IC8、EC1–EC12 說明、獎勵與挑戰紀錄時間）
  - 統計頁面（含千分位、時間單位與全部 34 種反物質尺度比喻）、最近 10 次重置紀錄、加成詳情（Multiplier Breakdown）
- **一鍵切換**：畫面浮動按鈕 `🌐 繁中翻譯：開 / 關 (EN)`，隨時無損切回英文原文。

---

## 🤖 全流程自動化腳本特色 (`antimatter-dimensions-auto.user.js`)

### 1. 首次現實前開荒（10 AM → 1e4000 EP）
- **階段 1（首次無限前）**：自動解鎖慢速自動購買器、0 星系限制 8 提升 / 1 星系限制 13 提升、安全維度犧牲。
- **階段 2（無限升級 → 打破無限）**：嚴格依攻略順序購買 16 項無限升級、C8 農 IP、完成 C11/C12、星系與維度提升限速。
- **階段 3（打破無限 3e4 → 5e11 IP）**：
  - 優先購買 `2× IP`、`BIU41 / BIU42` 與固定打破無限升級。
  - **自動將遊戲更新頻率調為 `33ms`**（挑戰中動態加速至 `40ms` 輪詢）。
  - 買完 `BIU23` 後自動以「最慢優先（最多 2 輪）」重刷普通挑戰時間（`C10/C12` 星系上限 1、其餘 0、維度提升上限 4），刷完立即關閉大坍縮自動購買器。
  - 達 `1e8 IP` 自動保留 `1e8 IP` 並長跑至 `1e1100 AM` 解鎖購買 **ID1（`r63`）**；`1e10 IP` 同樣保留 `1e9 IP` 長跑解鎖 **ID2**。
- **階段 4~10**：IC1~IC8（含 IC4 / IC5 專用邏輯，不誤按 `Max All`）、複製子、永恆開局、**完整 69 步 EC / TT 推進表**（含 EC4 時間模式刷無限與 60 秒防爆上限保護）、時間膨脹與首次現實。
- **自動補解成就**：支援常見開荒與中後期成就自動觸發，並於面板與 Console 即時記錄完成目標與新解鎖成就。

### 2. 現實後自動化（取消勾選「僅跑到首次現實」即可續跑）
- **🤝 自動機協作模式（預設開啟）**：解鎖遊戲內建自動機後自動交給玩家匯入的 Ninja 腳本跑主線並依進度自動切換，本腳本專注處理 Perks、RU/iU、黑洞、符文、天神與 Cel-4 常數（`SE7EN / MATTER / YOUNG`）。
- **🧪 自動調整符文過濾器（都符合才繼續，預設開啟）**：依攻略「全流程編號」精確同步遊戲內 `AutoGlyphProcessor` 詞條評分，缺目標符文時暫緩切入天神挑戰，湊齊後自動換裝並繼續推進。
- **全流程編號古文字引擎**：優先度為 `詞條種類 ＞ 數值效果 ＞ 稀有度／等級`，內建 11 組一鍵配裝按鈕（自動陣型 / 刷RM / 刷GL / 特蕾莎 / 無名氏 / V1~V6）。
- **Cel-3 無名氏解謎自動化** ＆ **Cel-7 佩勒完整 66 步研究樹與裂痕控管**。

---

## ⚠️ 注意事項

- 兩款腳本可同時啟用，互不衝突；執行時可自由切換遊戲分頁，無需停留在特定畫面。
- 建議隨時定期匯出備份你的遊戲存檔。
- 若遇到任何未翻譯的英文或卡關點，歡迎開 Issue 回報並附上截圖或存檔！

## 📄 License

[MIT License](./LICENSE)

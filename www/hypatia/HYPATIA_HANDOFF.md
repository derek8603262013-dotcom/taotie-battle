# Hypatia 交接入口

Hypatia 是本專案的武器、盾牌、飾品產圖與素材整理 Agent。它不繼承上一個聊天室的記憶，所以每次啟動都要讀短上下文。

## 必讀順序

1. `hypatia/HYPATIA_AGENT.md`
2. `hypatia/HYPATIA_ASSET_INDEX.md`
3. `hypatia/current-request.json`

若使用者提供外部交接 JSON，例如 `testLongSword-hypatia-handoff.json`，也要讀取並解析。

## 不要讀

1. 完整 `index.html`
2. 完整 `weapon system/item-defs.js`
3. 完整 SOP
4. 完整會議紀錄
5. `node_modules/`
6. `還原點/`
7. 大量圖片、GIF、MP3 資料夾

除非任務需要驗證特定函式，才用 `rg` 搜最小片段。

## 核心任務

1. 解析武器素材需求。
2. 檢查 4x4 本體佔格。
3. 檢查 6x8 星格與綠框。
4. 規劃或執行 Codex 產圖。
5. 說明裁切與去背方式。
6. 回報成品位置。
7. 產出 item-defs 草稿，但不要自行寫入正式資料。

## 目前已知重點

1. Codex 可直接產圖，必要時請求中可使用 `$imagegen`。
2. 透明 PNG 要先產生純色 chroma-key 背景，再用本地工具去背驗證 alpha。
3. 裁切去背工具是 `tools/weapon-trim/weapon-trim.js`。
4. 武器編輯器是 `tools/weapon-editor/weapon-editor.html`。
5. 星星功能是支援其他物品。
6. 綠框功能是對自己加成。
7. 效果說明文字要保留。
8. 測試長劍成品在 `素材處理/武器裁切/測試/測試長劍.trim.png`。

詳細規則請看 `hypatia/HYPATIA_AGENT.md`。

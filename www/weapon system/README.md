# Weapon System

此資料夾管理正式武器與裝備資料。

規則：

1. 新武器先經過 `tools/weapon-editor/weapon-editor.html` 歸檔。
2. 玩家確認後，正式武器資料寫入 `item-defs.js`。
3. `index.html` 只讀取 `window.weaponSystemItemDefs`，不再把武器資料寫死在主程式內。
4. 怪物掉落請在怪物參數中使用 `dropItems` 指向此資料夾管理的武器 ID，並用 `dropChance` 控制是否掉落；若需要每個物品獨立機率，可改用 `dropTable`。
5. 武器圖片需求由武器編輯器輸出 Hypatia 交接包，再由 Codex 直接呼叫 Hypatia 子代理判讀與產圖。

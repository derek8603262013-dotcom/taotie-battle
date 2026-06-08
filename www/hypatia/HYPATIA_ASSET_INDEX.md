# Hypatia 素材索引

本檔記錄目前找得到的武器素材、裁切工具、產圖樣本與成品位置。用途是讓新的 Codex 聊天室不用重新掃完整專案，也能知道 Hypatia 已經做過什麼。

## 產圖樣本

位置：

```text
weapon system/art-samples/
```

已找到的批次：

1. `2026-06-05-sword-samples/`
   - 15 張劍類樣本。
   - 含 contact sheets、source、alpha-raw、preview。
   - 已複製到正式資料夾並寫入 `weapon system/item-defs.js`。
2. `2026-06-05-polearm-samples/`
   - 15 張長柄武器樣本。
   - 已複製到正式資料夾並寫入 `weapon system/item-defs.js`。
3. `2026-06-05-blunt-samples/`
   - 15 張鈍器樣本。
   - 已複製到正式資料夾並寫入 `weapon system/item-defs.js`。
4. `2026-06-05-shield-samples/`
   - 目標 20 張，已完成 20 張。
   - 16 到 20 為最高稀有盾牌。
   - 完整總覽：`contact-sheet-shield-all-20.png`。
   - 已複製到正式資料夾並寫入 `weapon system/item-defs.js`。
5. `2026-06-05-accessory-samples/`
   - 目標 20 張，已完成 20 張。
   - 1 到 12 為稀有，13 到 20 為最高稀有。
   - 完整總覽：`contact-sheet-accessory-all-20.png`。
   - 正式 fit 圖已複製到 `素材處理/武器裁切/飾品/正式/`。
   - 已寫入 `weapon system/item-defs.js`；草稿保留於 `hypatia/HYPATIA_ACCESSORY_ITEM_DEFS_DRAFT.js`。

## 裁切成品

主要位置：

```text
素材處理/武器裁切/
```

目前已知內容：

1. `素材處理/武器裁切/測試/測試長劍.trim.png`
   - 測試長劍成品。
   - 601x2106，透明 PNG。
   - 對應 handoff：`testLongSword-hypatia-handoff.json`。
   - 本體格 `[1,5,9]`，但護手偏寬，正式入庫前要再確認佔格。
2. `素材處理/武器裁切/測試/測試長劍.raw-chroma.png`
   - 測試長劍去背中間版本。
3. `素材處理/武器裁切/測試/測試長劍.alpha.png`
   - 測試長劍 alpha 版本。
4. `素材處理/武器裁切/匕首/正式/`
   - 15 組正式匕首素材。
   - 常見檔名包含 `source`、`alpha`、`fit`、`main`。
5. `素材處理/武器裁切/劍/正式/`
   - 15 張正式劍類 preview PNG。
   - 來源為 `weapon system/art-samples/2026-06-05-sword-samples/*-preview.png`。
6. `素材處理/武器裁切/長柄/正式/`
   - 15 張正式長柄武器 preview PNG。
   - 來源為 `weapon system/art-samples/2026-06-05-polearm-samples/*-preview.png`。
7. `素材處理/武器裁切/鈍器/正式/`
   - 15 張正式鈍器 preview PNG。
   - 來源為 `weapon system/art-samples/2026-06-05-blunt-samples/*-preview.png`。
8. `素材處理/武器裁切/盾牌/正式/`
   - 20 張正式盾牌 preview PNG。
   - 來源為 `weapon system/art-samples/2026-06-05-shield-samples/*-preview.png`。
9. `素材處理/武器裁切/飾品/正式/`
   - 20 張正式飾品 fit 圖。
   - 來源為 `weapon system/art-samples/2026-06-05-accessory-samples/*-preview.png`。
   - 命名包含 rarity，例如 `emerald_serpent_ring_rare.fit.png`、`vowbound_gold_chain_elite.fit.png`。
10. `素材處理/武器裁切/weapon-trim-manifest.json`
   - 目前裁切 manifest。

## 裁切工具

```text
tools/weapon-trim/weapon-trim.js
```

功能：

1. `sharp` 讀圖。
2. 估邊緣背景色。
3. 用 alpha 與背景色差偵測內容。
4. quantile 排除雜點。
5. padding 後裁切。
6. 背景設透明。
7. 輸出 `.trim.png` 與 manifest。

目前 manifest 重點：

```text
padding: 4
alphaThreshold: 16
bgThreshold: 24
edgePercentile: 0.004
transparentBg: true
```

## 武器編輯器

```text
tools/weapon-editor/weapon-editor.html
```

已知功能：

1. 4x4 本體格。
2. 6x8 效果格。
3. 星星功能：`effectMarker = "star"`。
4. 綠框功能：`effectMarker = "self"`。
5. 效果說明欄位：`effectDescription`。
6. JSON、prompt、contract、Hypatia archive package 輸出。

## 正式資料位置

正式武器資料：

```text
weapon system/item-defs.js
```

2026-06-06 入庫狀態：

1. Hypatia 劍類 15 把：`hypatia...Sword` / `hypatia...Greatblade`。
2. Hypatia 長柄武器 15 把：`hypatia...Spear` / `hypatia...Halberd` / `hypatia...Scythe`。
3. Hypatia 鈍器 15 把：`hypatia...Club` / `hypatia...Warhammer` / `hypatia...Mace`。
4. Hypatia 盾牌 20 面：`hypatia...Shield` / `hypatia...Aegis` / `hypatia...Bulwark`。
5. Hypatia 飾品 20 件：`emeraldSerpentRing` 到 `vowboundGoldChain`。
6. `index.html` 已加入怪物主裝備掉落池與低機率飾品追加掉落。
7. Hypatia 新武器/盾牌已補強星格：65 件新武器/盾牌皆至少 2 顆外圍星格，大型與高稀有裝備可到 6 到 8 顆；星格不壓在本體格內。星格效果已分散為攻擊、冷卻、狀態、破防機率、護盾、攻擊增強與防禦增強。

相關 helper：

```text
selfZone(...)
starZone(...)
```

遊戲顯示與效果套用在 `index.html`，已知關鍵字：

```text
綠框 / 自身效果
星格 / 支援效果
getBackpackEffectBonusesForSlot
applyBackpackEffectSpecials
effect-zone-cell
has-target
incoming-zone
effect-affected
self-effect-source
```

## 測試長劍交接包

外部檔案：

```text
C:/Users/derek/Downloads/testLongSword-hypatia-handoff.json
```

解析：

```text
weaponId: testLongSword
weaponName: 測試長劍
weaponCategory: blade
bodyGrid4x4: [1, 5, 9]
bodyCoords: [{x:0,y:0},{x:0,y:1},{x:0,y:2}]
effectGrid6x8: [8]
effectCoords: [{x:1,y:1}]
effectText: 格內有武器，攻擊力+5
styleText: 中古奇幻、金屬刃面、深色握柄、透明背景、武器輪廓清楚、填滿佔格
sourceImagePath: 素材處理/武器裁切/測試/測試長劍.trim.png
weaponSpec.id: testLongSword
weaponSpec.name: 測試長劍
```

檢查結果：

1. JSON 有效。
2. source image 存在。
3. 透明 PNG 存在。
4. 本體 1x3 合理，但護手寬度要人工確認。
5. 效果格是 6x8 的單格星格，對應「格內有武器，攻擊力+5」。

## 後續清單

1. 測試長劍若要入庫，先決定護手是否放寬佔格。
2. 若要支援 1x5、2x5、3x6 等大型裝備，需先擴充目前 4x4 本體格規格。
3. 如要讓飾品可在鐵匠鋪復刻，需另改 `isBlacksmithCraftableType`。
4. 每次新產圖或正式入庫後更新本檔索引。

## 2026-06-06 Shaped Blade Update

- Added 4 formal polearm variants whose images are shaped for strategy backpack placement:
  - `hypatiaRusthookFieldScythe`
  - `hypatiaCinderCleaverPike`
  - `hypatiaGraveBillhookGlaive`
  - `hypatiaAshenMoonWarScythe`
- New formal PNGs:
  - `素材處理/武器裁切/長柄/正式/hypatia-rusthook-field-scythe-preview.png`
  - `素材處理/武器裁切/長柄/正式/hypatia-cinder-cleaver-pike-preview.png`
  - `素材處理/武器裁切/長柄/正式/hypatia-grave-billhook-glaive-preview.png`
  - `素材處理/武器裁切/長柄/正式/hypatia-ashen-moon-war-scythe-preview.png`
- New reusable body shapes in `weapon system/item-defs.js`:
  - `hookLeftTopRightFour`
  - `hookLeftMidRightFour`
  - `topHeavyRightShaftTwoByFour`
  - `topHeavyLeftShaftTwoByFour`
  - `wideScytheLeftBladeRightShaftThreeByFour`
- Existing shaped polearms adjusted to match their visible silhouettes:
  - `hypatiaPeasantWarScythe`
  - `hypatiaIronHookSpear`
  - `hypatiaEmberPikeAxe`
  - `hypatiaBogVenomHookGlaive`
  - `hypatiaMoonCrescentHalberd`
  - `hypatiaStyxSoulreaperScythe`
- Validation snapshot:
  - `itemDefs`: 113
  - Hypatia-prefix items: 69
  - Missing image paths: 0
  - Star/body overlaps: 0
  - Rotated out-of-bounds checks: 0
- Preview contact sheet:
  - `hypatia/hypatia-shaped-blades-contact.png`

## 2026-06-06 Bow Batch

- Generated 15 bow assets with Codex built-in image generation.
- Working folder:
  - `weapon system/art-samples/2026-06-06-bow-samples/`
- Formal folder:
  - `素材處理/武器裁切/弓/正式/`
- Contact sheet:
  - `weapon system/art-samples/2026-06-06-bow-samples/contact-sheet-bows-15.png`
- Clean manifest:
  - `weapon system/art-samples/2026-06-06-bow-samples/sample-manifest.md`
- Batch composition:
  - 5 common bows
  - 5 uncommon bows
  - 5 elite bows
- These are image assets only. They are not yet written into `weapon system/item-defs.js`.

## 2026-06-07 Orc Weapon Redesign

- Updated `orcWeapon` from a small `1x2` blunt weapon into a heavy half-orc mace.
- New item name: `半獸人重釘錘`
- New size/body:
  - `size: 2x4`
  - `bodyShape: [1, 2, 5, 6, 9, 13]`
  - 6 occupied cells: wide mace head plus long handle.
- Balance changes:
  - Damage: 26 -> 34
  - Cooldown: 3.8s -> 4.8s
  - Self frame: attack +2 -> +4
  - Star support: weapon hit paralysis 8% -> 12%
  - Added guard break on hit.
- Existing monster drop link remains unchanged: orc still drops `orcWeapon`.

## 2026-06-07 Blunt Weapon Shape Audit

- Updated blunt weapon body shapes so visible hammer / mace / flail silhouettes match backpack occupation.
- Audit folder:
  - `weapon system/art-samples/2026-06-07-blunt-grid-audit/`
- Before / after sheets:
  - `weapon system/art-samples/2026-06-07-blunt-grid-audit/blunt-shape-audit.png`
  - `weapon system/art-samples/2026-06-07-blunt-grid-audit/blunt-shape-audit-after.png`
- New reusable body shapes in `weapon system/item-defs.js`:
  - `smallHammerLeftShaftTwoByThree`
  - `smallHammerRightShaftTwoByThree`
  - `topHeavyLeftShaftTwoByThree`
  - `topHeavyRightShaftTwoByThree`
  - `flailRightBallTwoByThree`
  - `wideHammerCenterShaftThreeByFour`
  - `wideHammerLeftShaftThreeByFour`
  - `wideHammerRightShaftThreeByFour`
- Balance correction:
  - `getHypatiaArea()` now prefers occupied `bodyCoords.length` over the rectangular bounding box, so T-shaped weapons do not receive full-rectangle value.
- Validation snapshot:
  - Blunt items checked: 16
  - Missing definitions: 0
  - Star/body overlaps: 0
  - Body cells out of bounds: 0

## 2026-06-07 Polearm Weapon Shape Audit

- Updated polearm body shapes so spear, fork, halberd, glaive, and scythe silhouettes match backpack occupation.
- Audit folder:
  - `weapon system/art-samples/2026-06-07-polearm-grid-audit/`
- Before / after sheets:
  - `weapon system/art-samples/2026-06-07-polearm-grid-audit/polearm-shape-audit-before.png`
  - `weapon system/art-samples/2026-06-07-polearm-grid-audit/polearm-shape-audit-after.png`
- New reusable body shapes in `weapon system/item-defs.js`:
  - `forkRightShaftTwoByFour`
  - `forkLeftShaftTwoByFour`
  - `halberdRightShaftTwoByFour`
  - `halberdLeftShaftTwoByFour`
  - `wideGlaiveLeftBladeCenterShaftThreeByFour`
  - `sunwheelSpearCenterShaftThreeByFour`
- Updated items:
  - `rothernWeapon`
  - `hypatiaBarbedArmorbreakerHalberd`
  - `hypatiaThunderDragonspineGlaive`
  - `hypatiaFrontierForkSpear`
  - `hypatiaGuardMiniHalberd`
  - `hypatiaFrostfangTrident`
  - `hypatiaBriarRiftLance`
  - `hypatiaSunwheelJudgmentSpear`
- Validation snapshot:
  - Polearm items checked: 21
  - Missing image paths: 0
  - Star/body overlaps: 0
  - Body cells out of bounds: 0

## 2026-06-07 Centerline Shape Correction

- Corrected a major backpack-grid rule: a `2`-wide item has no true center column, so a visually centered shaft or handle must not occupy only the left or right column.
- Centerline weapons should be either:
  - `1`-wide when the silhouette is genuinely narrow.
  - `3`-wide with the shaft / handle in the middle column when the head, fork, blade, or hammer extends sideways.
- New / reused centerline shapes in `weapon system/item-defs.js`:
  - `smallHammerCenterShaftThreeByThree`
  - `topHeavyCenterShaftThreeByThree`
  - `forkCenterShaftThreeByFour`
  - `halberdCenterShaftThreeByFour`
  - `leftBladeCenterShaftThreeByFour`
  - `rightBladeCenterShaftThreeByFour`
  - `sunwheelSpearCenterShaftThreeByFour`
  - `wideHammerCenterShaftThreeByFour`
- Manual item fixes:
  - `goatmanAxe`
  - `orcWeapon`
  - `rothernWeapon`
- Updated audit sheets:
  - `weapon system/art-samples/2026-06-07-polearm-grid-audit/polearm-shape-audit-centered.png`
  - `weapon system/art-samples/2026-06-07-blunt-grid-audit/blunt-shape-audit-centered.png`
- Validation snapshot:
  - Polearm + blunt items checked: 37
  - Missing image paths: 0
  - Star/body overlaps: 0
  - Body cells out of bounds: 0
  - Remaining `2`-wide asymmetric item: `hypatiaMilitiaFlail`, intentionally kept because its handle and ball are genuinely offset.

## 2026-06-07 Narrow Fork / Spear Correction

- Corrected a second polearm rule: a forked or barbed tip should not automatically occupy `3` columns. If the visible head still reads as a narrow centerline silhouette, use `1x4`.
- Updated items:
  - `hypatiaFrontierForkSpear`: `forkCenterShaftThreeByFour` -> `oneByFour`
  - `hypatiaBriarRiftLance`: `sunwheelSpearCenterShaftThreeByFour` -> `oneByFour`
- Kept `hypatiaFrostfangTrident` as `3x4` because its trident head visually spans a wider top.
- Updated audit sheet:
  - `weapon system/art-samples/2026-06-07-polearm-grid-audit/polearm-shape-audit-narrow-forks.png`
- Cache version:
  - `20260607-narrow-forks-v1`

## 2026-06-07 Shape / Image Coverage Redraw

- Added a stricter audit rule: an occupied body cell must have visible item pixels after the game's actual `object-fit: contain` rendering. Side cells with no visible pixels are invalid even if the data shape is technically legal.
- Audit files:
  - `weapon system/art-samples/2026-06-07-redraw-audit/shape-image-coverage-overlay.png`
  - `weapon system/art-samples/2026-06-07-redraw-audit/shape-image-coverage-overlay-final-clean.png`
  - `weapon system/art-samples/2026-06-07-shape-coverage-report-final-clean.json`
- Important image rule discovered:
  - Multi-cell strategy assets must keep a transparent canvas matching their grid ratio, such as `3:4` for `3x4` and `1:1` for `3x3`.
  - Do not use tight `.trim.png` crops as final assets for multi-column shapes unless the image aspect still matches the item grid.
- Redrawn and formally replaced assets:
  - `goatmanAxe`
  - `orcWeapon`
  - `hypatiaBarbedArmorbreakerHalberd`
  - `hypatiaGuardMiniHalberd`
  - `hypatiaFrostfangTrident`
  - `hypatiaMoonCrescentHalberd`
  - `hypatiaThundercoreMace`
  - `hypatiaEchoBellHammer`
  - `hypatiaBloodcopperRitualMace`
  - `hypatiaCogwheelBonecrusher`
- Shape corrections made during the redraw audit:
  - `rothernWeapon`: changed to honest `1x4`.
  - `hypatiaThunderDragonspineGlaive`: changed to `oneByFour`.
  - `hypatiaEmberPikeAxe`: changed to `oneByFour`.
  - `hypatiaCinderCleaverPike`: changed to `oneByFour`.
  - `hypatiaBogVenomHookGlaive`: changed to `oneByFour`.
  - `hypatiaGraveBillhookGlaive`: changed to `oneByFour`.
  - `hypatiaSunwheelJudgmentSpear`: changed to `oneByFour`.
  - `hypatiaPeasantWarScythe` / `hypatiaRusthookFieldScythe`: restored to tighter asymmetric scythe shapes.
  - `hypatiaStyxSoulreaperScythe` / `hypatiaAshenMoonWarScythe`: changed to center-shaft left-blade shapes.
- New reusable body shapes in `weapon system/item-defs.js`:
  - `wideTopHeadCenterShaftThreeByFour`
  - `leftTopBladeCenterShaftThreeByFour`
- Validation snapshot:
  - Polearm + blunt items checked: 37
  - Missing image paths: 0
  - Star/body overlaps: 0
  - Body cells out of bounds: 0
  - Low-coverage occupied cells: 0
- Cache version:
  - `20260607-redraw-coverage-v1`

## 2026-06-07 Tavern Grocery Items

- Generated 10 transparent grocery consumable assets:
  - 蘋果
  - 吐司
  - 解毒劑
  - 解麻劑
  - 解凍劑
  - 止血膏
  - 劣酒
  - 清涼藥水
  - 醒神薄荷
  - 硬乾糧
- Working folder:
  - `weapon system/art-samples/2026-06-07-grocery-items/`
- Formal folder:
  - `素材處理/道具/雜貨/正式/`
- Contact sheet:
  - `weapon system/art-samples/2026-06-07-grocery-items/contact-sheet-grocery-items.png`
- Clean manifest:
  - `weapon system/art-samples/2026-06-07-grocery-items/sample-manifest.md`
- Game integration:
  - Added `groceryItemDefs` in `index.html`.
  - Tavern `買物品` opens the grocery shop.
  - Purchased groceries appear under backpack category `食物`.
  - Consumables can be used during combat from the `食物` tab.

## 2026-06-08 Star Interaction Pass

- Scope: data-only tuning for Hypatia star/support zones. No image redraws or crop changes.
- Corrected star interaction philosophy:
  - Most weapons should still support their own class.
  - A smaller group can support both its own class and one other weapon class.
  - Only rare exceptions should lose same-class support and support another class only.
- Current generated Hypatia weapon distribution:
  - Blade: 10 same-class only, 4 same + cross-class, 1 cross-class only.
  - Polearm: 13 same-class only, 4 same + cross-class, 2 cross-class only.
  - Blunt: 10 same-class only, 4 same + cross-class, 1 cross-class only.
  - Manual same + cross-class bump: `hypatiaArmorbreakerWarhammer` now supports blunt + blade.
- Added target-aware star effect normalization:
  - Shield bonuses are no longer assigned to non-shield targets where they would provide little or no combat value.
  - Shield-to-weapon/class support now resolves into usable weapon effects such as cooldown reduction or source status buffs.
  - Item-wide support avoids narrow weapon-only effects and prefers broadly useful cooldown support.
- Validation snapshot:
  - Hypatia equipment checked: 69
  - Invalid star/effect target pairings: 0
  - Star/body overlaps: 0
- Cache version:
  - `20260608-star-interaction-v3`

# 2026-06-07 Grocery Items

Generated with Codex built-in image generation, then chroma-key removed and alpha-trimmed locally.

## Output Folders

- Working sources: `weapon system/art-samples/2026-06-07-grocery-items/`
- Formal previews: `素材處理/道具/雜貨/正式/`
- Contact sheet: `weapon system/art-samples/2026-06-07-grocery-items/contact-sheet-grocery-items.png`

## Items

| # | Item | Price | Effect | Formal PNG |
|---|---:|---|---|
| 01 | 蘋果 | 8 | 恢復生命 12 | `grocery-01-apple-preview.png` |
| 02 | 吐司 | 12 | 恢復生命 18 | `grocery-02-toast-preview.png` |
| 03 | 解毒劑 | 14 | 解除中毒 | `grocery-03-antidote-preview.png` |
| 04 | 解麻劑 | 14 | 解除麻痺 | `grocery-04-nerve-draught-preview.png` |
| 05 | 解凍劑 | 14 | 解除凍結 | `grocery-05-thaw-tincture-preview.png` |
| 06 | 止血膏 | 16 | 解除流血，恢復生命 6 | `grocery-06-bloodstop-salve-preview.png` |
| 07 | 劣酒 | 15 | 攻擊提升 20%，失去生命 8 | `grocery-07-tavern-wine-preview.png` |
| 08 | 清涼藥水 | 14 | 解除燃燒 | `grocery-08-cooling-draught-preview.png` |
| 09 | 醒神薄荷 | 18 | 解除混亂 | `grocery-09-mindclear-mint-preview.png` |
| 10 | 硬乾糧 | 10 | 恢復生命 8，防禦提升 10% | `grocery-10-trail-ration-preview.png` |

## Game Integration

- Added `groceryItemDefs` in `index.html`.
- Tavern `買物品` now opens the grocery shop.
- Purchased items appear under the backpack `食物` tab.
- Consumables can be used during combat from the `食物` tab.
- These items are intentionally cheap but not free, so they support frequent tactical use without replacing equipment builds.

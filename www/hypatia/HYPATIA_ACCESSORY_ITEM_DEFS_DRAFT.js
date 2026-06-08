// Hypatia accessory item-defs draft.
// This file is not loaded by the game. Review before copying into weapon system/item-defs.js.

const accessoryShapes = {
  oneByOne: {
    size: { w: 1, h: 1 },
    bodyShape: [1],
    bodyCoords: [{ x: 0, y: 0 }]
  },
  oneByTwo: {
    size: { w: 1, h: 2 },
    bodyShape: [1, 5],
    bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }]
  },
  twoByOne: {
    size: { w: 2, h: 1 },
    bodyShape: [1, 2],
    bodyCoords: [{ x: 0, y: 0 }, { x: 1, y: 0 }]
  },
  twoByTwo: {
    size: { w: 2, h: 2 },
    bodyShape: [1, 2, 5, 6],
    bodyCoords: [
      { x: 0, y: 0 }, { x: 1, y: 0 },
      { x: 0, y: 1 }, { x: 1, y: 1 }
    ]
  }
};

const makeAccessory = ({
  id,
  name,
  rarity,
  oreTier,
  image,
  shapeKey,
  forgeCost,
  effectText,
  effectZones,
  devourExp
}) => {
  const shape = accessoryShapes[shapeKey] || accessoryShapes.oneByOne;
  return {
    id,
    name,
    type: "accessory",
    weaponClass: "accessory",
    rarity,
    oreTier,
    dropTier: "normal",
    image,
    size: { ...shape.size },
    shape: shape.bodyCoords.map((coord) => ({ ...coord })),
    bodyShape: [...shape.bodyShape],
    bodyCoords: shape.bodyCoords.map((coord) => ({ ...coord })),
    forgeCost,
    cooldown: 0,
    cooldownSeconds: 0,
    effectText,
    effectZones,
    devourExp,
    canDevour: true,
    devourExpEligible: true,
    canForge: true,
    forgedItemGivesExp: false,
    specialEffects: []
  };
};

const hypatiaAccessoryItemDefDrafts = {
  emeraldSerpentRing: makeAccessory({
    id: "emeraldSerpentRing",
    name: "翠毒蛇戒",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/emerald_serpent_ring_rare.fit.webp",
    shapeKey: "oneByOne",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身中毒觸發率 +8%。星格：匕首命中 10% 中毒 +1。",
    effectZones: [
      selfZone("emerald_serpent_self", "statusChanceBonus", 8, "自身中毒觸發率 +8%", { status: "poison" }),
      starZone("emerald_serpent_star", "dagger", "statusOnHit", 0, "匕首命中 10% 中毒 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
        status: "poison",
        amount: 1,
        chance: 0.1,
        text: "中毒 +1"
      })
    ]
  }),

  wardwallHourglass: makeAccessory({
    id: "wardwallHourglass",
    name: "守壁沙漏",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/wardwall_hourglass_rare.fit.webp",
    shapeKey: "oneByOne",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身冷卻 -4%。星格：盾牌冷卻 -6%。",
    effectZones: [
      selfZone("wardwall_hourglass_self", "cooldownReducePercent", 4, "自身冷卻 -4%"),
      starZone("wardwall_hourglass_star", "shield", "cooldownReducePercent", 6, "盾牌冷卻 -6%", [{ x: 0, y: -1 }, { x: 0, y: 1 }])
    ]
  }),

  bloodneedleClasp: makeAccessory({
    id: "bloodneedleClasp",
    name: "赤脈血針扣",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/bloodneedle_clasp_rare.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：自身流血觸發率 +8%。星格：刀劍命中 10% 流血 +1。",
    effectZones: [
      selfZone("bloodneedle_clasp_self", "statusChanceBonus", 8, "自身流血觸發率 +8%", { status: "bleed" }),
      starZone("bloodneedle_clasp_star", "blade", "statusOnHit", 0, "刀劍命中 10% 流血 +1", [{ x: -1, y: 0 }, { x: -1, y: 1 }, { x: 2, y: 0 }, { x: 2, y: 1 }], {
        status: "bleed",
        amount: 1,
        chance: 0.1,
        text: "流血 +1"
      })
    ]
  }),

  emberWaxSeal: makeAccessory({
    id: "emberWaxSeal",
    name: "餘燼火漆章",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/ember_wax_seal_rare.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：自身燒傷觸發率 +8%。星格：武器命中 10% 燒傷 +1。",
    effectZones: [
      selfZone("ember_wax_self", "statusChanceBonus", 8, "自身燒傷觸發率 +8%", { status: "burn" }),
      starZone("ember_wax_star", "weapon", "statusOnHit", 0, "武器命中 10% 燒傷 +1", [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 }], {
        status: "burn",
        amount: 1,
        chance: 0.1,
        text: "燒傷 +1"
      })
    ]
  }),

  frostbreathSilverBell: makeAccessory({
    id: "frostbreathSilverBell",
    name: "霜息銀鈴",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/frostbreath_silver_bell_rare.fit.webp",
    shapeKey: "oneByTwo",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身冷卻 -3%。星格：盾牌護盾 +3。",
    effectZones: [
      selfZone("frostbreath_bell_self", "cooldownReducePercent", 3, "自身冷卻 -3%"),
      starZone("frostbreath_bell_star", "shield", "shieldBonusFlat", 3, "盾牌護盾 +3", [{ x: 0, y: -1 }, { x: 1, y: 1 }])
    ]
  }),

  obsidianArmorbreakWedge: makeAccessory({
    id: "obsidianArmorbreakWedge",
    name: "裂甲黑曜楔",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/obsidian_armorbreak_wedge_rare.fit.webp",
    shapeKey: "oneByTwo",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：自身易傷觸發率 +10%。星格：鈍器命中 12% 易傷 +1。",
    effectZones: [
      selfZone("obsidian_wedge_self", "statusChanceBonus", 10, "自身易傷觸發率 +10%", { status: "vulnerable" }),
      starZone("obsidian_wedge_star", "blunt", "statusOnHit", 0, "鈍器命中 12% 易傷 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
        status: "vulnerable",
        amount: 1,
        chance: 0.12,
        text: "易傷 +1"
      })
    ]
  }),

  galewingFeatherClasp: makeAccessory({
    id: "galewingFeatherClasp",
    name: "疾風羽扣",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/galewing_feather_clasp_rare.fit.webp",
    shapeKey: "oneByTwo",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身冷卻 -3%。星格：武器冷卻 -5%。",
    effectZones: [
      selfZone("galewing_clasp_self", "cooldownReducePercent", 3, "自身冷卻 -3%"),
      starZone("galewing_clasp_star", "weapon", "cooldownReducePercent", 5, "武器冷卻 -5%", [{ x: -1, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }])
    ]
  }),

  holywallBadge: makeAccessory({
    id: "holywallBadge",
    name: "聖壁徽章",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/holywall_badge_rare.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：自身護盾 +2。星格：盾牌護盾 +10%。",
    effectZones: [
      selfZone("holywall_badge_self", "shieldBonusFlat", 2, "自身護盾 +2"),
      starZone("holywall_badge_star", "shield", "shieldBonusPercent", 10, "盾牌護盾 +10%", [{ x: -1, y: -1 }, { x: 2, y: -1 }, { x: -1, y: 2 }, { x: 2, y: 2 }])
    ]
  }),

  thunderbindAmberBead: makeAccessory({
    id: "thunderbindAmberBead",
    name: "雷縛琥珀珠",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/thunderbind_amber_bead_rare.fit.webp",
    shapeKey: "oneByOne",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：自身麻痺觸發率 +6%。星格：武器命中 8% 麻痺。",
    effectZones: [
      selfZone("thunderbind_bead_self", "statusChanceBonus", 6, "自身麻痺觸發率 +6%", { status: "paralysis" }),
      starZone("thunderbind_bead_star", "weapon", "statusOnHit", 0, "武器命中 8% 麻痺", [{ x: -1, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -1 }, { x: 0, y: 1 }], {
        status: "paralysis",
        amount: 1,
        chance: 0.08,
        text: "麻痺"
      })
    ]
  }),

  comboSilverRing: makeAccessory({
    id: "comboSilverRing",
    name: "連擊銀環",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/combo_silver_ring_rare.fit.webp",
    shapeKey: "oneByOne",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身冷卻 -3%。星格：武器冷卻 -4%。",
    effectZones: [
      selfZone("combo_silver_ring_self", "cooldownReducePercent", 3, "自身冷卻 -3%"),
      starZone("combo_silver_ring_star", "weapon", "cooldownReducePercent", 4, "武器冷卻 -4%", [{ x: -1, y: 0 }, { x: 1, y: 0 }])
    ]
  }),

  ironwallChainLink: makeAccessory({
    id: "ironwallChainLink",
    name: "鐵壁鏈環",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/ironwall_chain_link_rare.fit.webp",
    shapeKey: "oneByTwo",
    forgeCost: 260,
    devourExp: 18,
    effectText: "稀有飾品。綠框：自身護盾 +3。星格：盾牌冷卻 -6%。",
    effectZones: [
      selfZone("ironwall_chain_self", "shieldBonusFlat", 3, "自身護盾 +3"),
      starZone("ironwall_chain_star", "shield", "cooldownReducePercent", 6, "盾牌冷卻 -6%", [{ x: 1, y: 0 }, { x: 1, y: 1 }])
    ]
  }),

  poisonWhetstone: makeAccessory({
    id: "poisonWhetstone",
    name: "毒液磨石",
    rarity: "rare",
    oreTier: "middle",
    image: "素材處理/武器裁切/飾品/正式/poison_whetstone_rare.fit.webp",
    shapeKey: "oneByTwo",
    forgeCost: 280,
    devourExp: 20,
    effectText: "稀有飾品。綠框：中毒層數 +1。星格：刀劍命中 12% 中毒 +1。",
    effectZones: [
      selfZone("poison_whetstone_self", "poisonStackBonus", 1, "中毒層數 +1"),
      starZone("poison_whetstone_star", "blade", "statusOnHit", 0, "刀劍命中 12% 中毒 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
        status: "poison",
        amount: 1,
        chance: 0.12,
        text: "中毒 +1"
      })
    ]
  }),

  sevenstarAstrolabe: makeAccessory({
    id: "sevenstarAstrolabe",
    name: "七星命盤",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/sevenstar_astrolabe_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 380,
    devourExp: 35,
    effectText: "最高稀有飾品。綠框：自身冷卻 -4%。星格：武器冷卻 -6%。",
    effectZones: [
      selfZone("sevenstar_astrolabe_self", "cooldownReducePercent", 4, "自身冷卻 -4%"),
      starZone("sevenstar_astrolabe_star", "weapon", "cooldownReducePercent", 6, "武器冷卻 -6%", [{ x: -1, y: 0 }, { x: 2, y: 0 }, { x: 0, y: -1 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }])
    ]
  }),

  dragonbloodReliquary: makeAccessory({
    id: "dragonbloodReliquary",
    name: "龍血聖匣",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/dragonblood_reliquary_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 400,
    devourExp: 38,
    effectText: "最高稀有飾品。綠框：自身燒傷觸發率 +10%。星格：武器命中 12% 燒傷 +1。",
    effectZones: [
      selfZone("dragonblood_reliquary_self", "statusChanceBonus", 10, "自身燒傷觸發率 +10%", { status: "burn" }),
      starZone("dragonblood_reliquary_star", "weapon", "statusOnHit", 0, "武器命中 12% 燒傷 +1", [{ x: -1, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 1 }], {
        status: "burn",
        amount: 1,
        chance: 0.12,
        text: "燒傷 +1"
      })
    ]
  }),

  everfrostMoonMirror: makeAccessory({
    id: "everfrostMoonMirror",
    name: "永凍月鏡",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/everfrost_moon_mirror_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 400,
    devourExp: 38,
    effectText: "最高稀有飾品。綠框：自身護盾 +4。星格：盾牌護盾 +12%。",
    effectZones: [
      selfZone("everfrost_mirror_self", "shieldBonusFlat", 4, "自身護盾 +4"),
      starZone("everfrost_mirror_star", "shield", "shieldBonusPercent", 12, "盾牌護盾 +12%", [{ x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 }, { x: 2, y: -1 }])
    ]
  }),

  chaosEyeMedallion: makeAccessory({
    id: "chaosEyeMedallion",
    name: "混沌眼徽",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/chaos_eye_medallion_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 400,
    devourExp: 38,
    effectText: "最高稀有飾品。綠框：自身攻擊力 +4%。星格：武器命中 6% 混沌 +1。",
    effectZones: [
      selfZone("chaos_eye_self", "attackBonusPercent", 4, "自身攻擊力 +4%"),
      starZone("chaos_eye_star", "weapon", "statusOnHit", 0, "武器命中 6% 混沌 +1", [{ x: -1, y: -1 }, { x: 2, y: -1 }, { x: -1, y: 2 }, { x: 2, y: 2 }], {
        status: "chaos",
        amount: 1,
        chance: 0.06,
        text: "混沌 +1"
      })
    ]
  }),

  saintshieldCore: makeAccessory({
    id: "saintshieldCore",
    name: "聖盾核心",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/saintshield_core_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 400,
    devourExp: 38,
    effectText: "最高稀有飾品。綠框：自身護盾 +8%。星格：盾牌冷卻 -8%。",
    effectZones: [
      selfZone("saintshield_core_self", "shieldBonusPercent", 8, "自身護盾 +8%"),
      starZone("saintshield_core_star", "shield", "cooldownReducePercent", 8, "盾牌冷卻 -8%", [{ x: 0, y: -1 }, { x: 1, y: -1 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: 0, y: 2 }, { x: 1, y: 2 }])
    ]
  }),

  shadowvenomTwinRing: makeAccessory({
    id: "shadowvenomTwinRing",
    name: "影毒雙戒",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/shadowvenom_twin_ring_elite.fit.webp",
    shapeKey: "twoByOne",
    forgeCost: 380,
    devourExp: 35,
    effectText: "最高稀有飾品。綠框：中毒層數 +1。星格：匕首命中 14% 中毒 +1。",
    effectZones: [
      selfZone("shadowvenom_twin_self", "poisonStackBonus", 1, "中毒層數 +1"),
      starZone("shadowvenom_twin_star", "dagger", "statusOnHit", 0, "匕首命中 14% 中毒 +1", [{ x: -1, y: 0 }, { x: 2, y: 0 }], {
        status: "poison",
        amount: 1,
        chance: 0.14,
        text: "中毒 +1"
      })
    ]
  }),

  timewheelClockworkCore: makeAccessory({
    id: "timewheelClockworkCore",
    name: "時輪機芯",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/timewheel_clockwork_core_elite.fit.webp",
    shapeKey: "twoByTwo",
    forgeCost: 400,
    devourExp: 38,
    effectText: "最高稀有飾品。綠框：自身冷卻 -4%。星格：物品冷卻 -4%。",
    effectZones: [
      selfZone("timewheel_core_self", "cooldownReducePercent", 4, "自身冷卻 -4%"),
      starZone("timewheel_core_star", "item", "cooldownReducePercent", 4, "物品冷卻 -4%", [{ x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 }, { x: 2, y: -1 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 1 }, { x: 2, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }])
    ]
  }),

  vowboundGoldChain: makeAccessory({
    id: "vowboundGoldChain",
    name: "約誓金鏈",
    rarity: "elite",
    oreTier: "fine",
    image: "素材處理/武器裁切/飾品/正式/vowbound_gold_chain_elite.fit.webp",
    shapeKey: "twoByOne",
    forgeCost: 380,
    devourExp: 35,
    effectText: "最高稀有飾品。綠框：自身攻擊力 +4%。星格：武器攻擊力 +6%。",
    effectZones: [
      selfZone("vowbound_chain_self", "attackBonusPercent", 4, "自身攻擊力 +4%"),
      starZone("vowbound_chain_star", "weapon", "attackBonusPercent", 6, "武器攻擊力 +6%", [{ x: -1, y: 0 }, { x: 2, y: 0 }])
    ]
  })
};

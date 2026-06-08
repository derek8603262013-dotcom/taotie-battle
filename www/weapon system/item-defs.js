(function () {
  const selfZone = (id, type, value, description, extra = {}) => ({
    id,
    grid: "self",
    visual: "selfFrame",
    target: "self",
    type,
    description,
    cells: [],
    coords: [],
    effect: { type, value, target: "self", ...extra }
  });

  const starZone = (id, target, type, value, description, coords, extra = {}) => ({
    id,
    grid: "backpack6x8",
    visual: "star",
    target,
    type,
    description,
    cells: [],
    coords,
    effect: { type, value, target, ...extra }
  });

  const statusEffect = (status, amount, chance, text) => ({
    trigger: "onHit",
    type: "status",
    target: "enemy",
    status,
    amount,
    chance,
    text
  });

  const daggerShapes = {
    oneByTwo: {
      size: { w: 1, h: 2 },
      bodyShape: [1, 5],
      bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }]
    },
    oneByThree: {
      size: { w: 1, h: 3 },
      bodyShape: [1, 5, 9],
      bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }]
    },
    oneByFour: {
      size: { w: 1, h: 4 },
      bodyShape: [1, 5, 9, 13],
      bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }]
    },
    wideTwoByTwo: {
      size: { w: 2, h: 2 },
      bodyShape: [1, 2, 5, 6],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }
      ]
    },
    twinTwoByTwo: {
      size: { w: 2, h: 2 },
      bodyShape: [1, 2, 5, 6],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }
      ]
    },
    twoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 5, 6, 9, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 }, { x: 1, y: 2 }
      ]
    }
  };

  const makeDagger = ({
    id,
    name,
    rarity,
    oreTier,
    image,
    shapeKey,
    forgeCost,
    cooldownSeconds,
    damage,
    effectText,
    effectZones,
    specialEffects,
    devourExp
  }) => {
    const shape = daggerShapes[shapeKey] || daggerShapes.oneByTwo;
    return {
      id,
      name,
      type: "weapon",
      weaponClass: "dagger",
      rarity,
      oreTier,
      dropTier: "normal",
      image,
      size: { ...shape.size },
      shape: shape.bodyCoords.map((coord) => ({ ...coord })),
      bodyShape: [...shape.bodyShape],
      bodyCoords: shape.bodyCoords.map((coord) => ({ ...coord })),
      forgeCost,
      cooldown: Math.max(1, Math.round(cooldownSeconds)),
      cooldownSeconds,
      damage,
      effectText,
      effectZones,
      devourExp,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects
    };
  };

  window.weaponSystemItemDefs = {
    rustySword: {
      id: "rustySword",
      name: "鏽鐵劍",
      type: "weapon",
      weaponClass: "blade",
      rarity: "starter",
      oreTier: "low",
      dropTier: "starter",
      dropEligible: false,
      image: "素材處理/武器裁切/骷髏/骷髏武器.trim.webp",
      size: { w: 1, h: 3 },
      forgeCost: 40,
      cooldown: 0,
      cooldownSeconds: 3.2,
      damage: 16,
      effectText: "舊式長劍。綠框：自身攻擊力 +1。",
      effectZones: [
        selfZone("rusted_self", "attackBonusFlat", 1, "自身攻擊力 +1")
      ],
      devourExp: 0,
      canDevour: true,
      devourExpEligible: false,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: []
    },

    longSword: {
      id: "longSword",
      name: "長劍",
      type: "weapon",
      weaponClass: "blade",
      rarity: "common",
      oreTier: "low",
      dropTier: "normal",
      image: "素材處理/武器裁切/基礎/長劍.trim.webp",
      size: { w: 1, h: 3 },
      shape: [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 }
      ],
      bodyShape: [1, 5, 9],
      bodyCoords: [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 }
      ],
      forgeCost: 240,
      cooldown: 3,
      cooldownSeconds: 3.4,
      damage: 21,
      effectText: "穩定基礎劍。綠框：自身攻擊力 +1。星格：武器攻擊力 +2。",
      effectZones: [
        selfZone("longsword_self", "attackBonusFlat", 1, "自身攻擊力 +1"),
        starZone("longsword_right_star", "weapon", "attackBonusFlat", 2, "武器攻擊力 +2", [{ x: 1, y: 1 }])
      ],
      devourExp: 0,
      canDevour: true,
      devourExpEligible: false,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: []
    },

    goblinBlade: {
      id: "goblinBlade",
      name: "哥布林彎刃",
      type: "weapon",
      weaponClass: "dagger",
      rarity: "common",
      oreTier: "low",
      dropTier: "normal",
      image: "素材處理/武器裁切/哥布林/哥布林武器.trim.webp",
      size: { w: 1, h: 2 },
      shape: [
        { x: 0, y: 0 },
        { x: 0, y: 1 }
      ],
      bodyShape: [1, 5],
      bodyCoords: [
        { x: 0, y: 0 },
        { x: 0, y: 1 }
      ],
      forgeCost: 120,
      cooldown: 2,
      cooldownSeconds: 1.45,
      damage: 9,
      effectText: "短 CD 低攻擊。命中機率流血。綠框：自身冷卻 -4%。星格：武器命中小機率流血。",
      effectZones: [
        selfZone("goblin_blade_self", "cooldownReducePercent", 4, "自身冷卻 -4%"),
        starZone("goblin_bleed_star", "weapon", "statusOnHit", 0, "武器命中 8% 流血 +1", [{ x: 1, y: 0 }], {
          status: "bleed",
          amount: 1,
          chance: 0.08,
          text: "流血 +1"
        })
      ],
      devourExp: 10,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        statusEffect("bleed", 1, 0.35, "流血 +1")
      ]
    },

    bloodNeedleDagger: makeDagger({
      id: "bloodNeedleDagger",
      name: "血槽短匕",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/bleed_dagger_common_01.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 130,
      cooldownSeconds: 1.45,
      damage: 6,
      effectText: "流血基礎匕首。綠框：自身流血觸發率 +8%。星格：武器命中小機率流血。",
      effectZones: [
        selfZone("blood_needle_self", "statusChanceBonus", 8, "自身流血觸發率 +8%", { status: "bleed" }),
        starZone("blood_needle_star", "weapon", "statusOnHit", 0, "武器命中 8% 流血 +1", [{ x: 1, y: 1 }], {
          status: "bleed",
          amount: 1,
          chance: 0.08,
          text: "流血 +1"
        })
      ],
      devourExp: 10,
      specialEffects: [
        statusEffect("bleed", 1, 0.28, "流血 +1")
      ]
    }),

    rustFangDagger: makeDagger({
      id: "rustFangDagger",
      name: "鏽牙匕首",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/rust_fang_dagger_common.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 130,
      cooldownSeconds: 1.35,
      damage: 5,
      effectText: "鋸齒破甲短匕。綠框：自身冷卻 -3%。星格：匕首攻擊力 +1。",
      effectZones: [
        selfZone("rust_fang_self", "cooldownReducePercent", 3, "自身冷卻 -3%"),
        starZone("rust_fang_star", "dagger", "attackBonusFlat", 1, "匕首攻擊力 +1", [{ x: 1, y: 1 }])
      ],
      devourExp: 10,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.18, "易傷 +1")
      ]
    }),

    goblinVenomKnife: makeDagger({
      id: "goblinVenomKnife",
      name: "哥布林毒刃",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/goblin_venom_knife_common.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 140,
      cooldownSeconds: 1.55,
      damage: 5,
      effectText: "毒素基礎匕首。綠框：自身中毒觸發率 +8%。星格：武器命中小機率中毒。",
      effectZones: [
        selfZone("goblin_venom_self", "statusChanceBonus", 8, "自身中毒觸發率 +8%", { status: "poison" }),
        starZone("goblin_venom_star", "weapon", "statusOnHit", 0, "武器命中 8% 中毒 +1", [{ x: 1, y: 1 }], {
          status: "poison",
          amount: 1,
          chance: 0.08,
          text: "中毒 +1"
        })
      ],
      devourExp: 10,
      specialEffects: [
        statusEffect("poison", 1, 0.25, "中毒 +1")
      ]
    }),

    thinPiercer: makeDagger({
      id: "thinPiercer",
      name: "穿縫刺匕",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/thin_piercer_common.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 150,
      cooldownSeconds: 1.6,
      damage: 7,
      effectText: "弱點刺擊短匕。綠框：對易傷敵人傷害 +6%。星格：劍類攻擊力 +1。",
      effectZones: [
        selfZone("thin_piercer_self", "vulnerableDamageBonus", 6, "對易傷敵人傷害 +6%"),
        starZone("thin_piercer_star", "blade", "attackBonusFlat", 1, "劍類攻擊力 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }])
      ],
      devourExp: 10,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.24, "易傷 +1")
      ]
    }),

    quickCutDagger: makeDagger({
      id: "quickCutDagger",
      name: "快切匕首",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/quick_cut_dagger_common.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 130,
      cooldownSeconds: 1.15,
      damage: 4,
      effectText: "低傷高速短匕。綠框：自身冷卻 -5%。星格：匕首冷卻 -3%。",
      effectZones: [
        selfZone("quick_cut_self", "cooldownReducePercent", 5, "自身冷卻 -5%"),
        starZone("quick_cut_star", "dagger", "cooldownReducePercent", 3, "匕首冷卻 -3%", [{ x: 1, y: 1 }])
      ],
      devourExp: 10,
      specialEffects: []
    }),

    hookedBloodDagger: makeDagger({
      id: "hookedBloodDagger",
      name: "倒鉤血匕",
      rarity: "common",
      oreTier: "low",
      image: "素材處理/武器裁切/匕首/正式/hooked_blood_dagger_common.fit.webp",
      shapeKey: "wideTwoByTwo",
      forgeCost: 170,
      cooldownSeconds: 1.7,
      damage: 7,
      effectText: "異形流血短匕。綠框：自身流血層數 +1。星格：武器流血觸發率 +10%。",
      effectZones: [
        selfZone("hooked_blood_self", "statusAmountBonus", 1, "自身流血層數 +1", { status: "bleed" }),
        starZone("hooked_blood_star", "weapon", "statusChanceBonus", 10, "武器流血觸發率 +10%", [{ x: 2, y: 0 }, { x: 2, y: 1 }], {
          status: "bleed"
        })
      ],
      devourExp: 10,
      specialEffects: [
        statusEffect("bleed", 1, 0.22, "流血 +1")
      ]
    }),

    serpentVenomDagger: makeDagger({
      id: "serpentVenomDagger",
      name: "蛇毒匕首",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/serpent_venom_dagger_uncommon.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 300,
      cooldownSeconds: 1.35,
      damage: 7,
      effectText: "稀有毒刃。綠框：自身中毒觸發率 +15%。星格：匕首命中小機率中毒。",
      effectZones: [
        selfZone("serpent_venom_self", "statusChanceBonus", 15, "自身中毒觸發率 +15%", { status: "poison" }),
        starZone("serpent_venom_star", "dagger", "statusOnHit", 0, "匕首命中 12% 中毒 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
          status: "poison",
          amount: 1,
          chance: 0.12,
          text: "中毒 +1"
        })
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("poison", 1, 0.45, "中毒 +1")
      ]
    }),

    redVeinStiletto: makeDagger({
      id: "redVeinStiletto",
      name: "赤脈刺劍",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/red_vein_stiletto_uncommon.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 340,
      cooldownSeconds: 1.85,
      damage: 10,
      effectText: "長刺型流血匕首。綠框：對流血敵人傷害 +12%。星格：武器流血觸發率 +14%。",
      effectZones: [
        selfZone("red_vein_self", "attackBonusAgainstStatus", 12, "對流血敵人傷害 +12%", { status: "bleed" }),
        starZone("red_vein_star", "weapon", "statusChanceBonus", 14, "武器流血觸發率 +14%", [{ x: 1, y: 1 }], {
          status: "bleed"
        })
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("bleed", 1, 0.42, "流血 +1")
      ]
    }),

    crackpointDagger: makeDagger({
      id: "crackpointDagger",
      name: "裂甲尖匕",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/crackpoint_dagger_uncommon.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 320,
      cooldownSeconds: 1.55,
      damage: 8,
      effectText: "破甲短匕。綠框：自身易傷觸發率 +14%。星格：對易傷敵人傷害 +8%。",
      effectZones: [
        selfZone("crackpoint_self", "statusChanceBonus", 14, "自身易傷觸發率 +14%", { status: "vulnerable" }),
        starZone("crackpoint_star", "weapon", "attackBonusAgainstStatus", 8, "對易傷敵人傷害 +8%", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
          status: "vulnerable"
        })
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.38, "易傷 +1")
      ]
    }),

    silentTwinEdge: makeDagger({
      id: "silentTwinEdge",
      name: "寂聲雙刃",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/silent_twin_edge_uncommon.fit.webp",
      shapeKey: "wideTwoByTwo",
      forgeCost: 360,
      cooldownSeconds: 1.25,
      damage: 6,
      effectText: "雙刃連擊匕首。綠框：Combo 視窗 +0.15 秒。星格：匕首冷卻 -6%。",
      effectZones: [
        selfZone("silent_twin_self", "comboWindowBonus", 0.15, "Combo 視窗 +0.15 秒"),
        starZone("silent_twin_star", "dagger", "cooldownReducePercent", 6, "匕首冷卻 -6%", [{ x: 2, y: 0 }])
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.2, "易傷 +1")
      ]
    }),

    blackBileDagger: makeDagger({
      id: "blackBileDagger",
      name: "黑膽毒匕",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/black_bile_dagger_uncommon.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 340,
      cooldownSeconds: 1.65,
      damage: 8,
      effectText: "重毒長匕。綠框：中毒傷害 +1。星格：武器中毒觸發率 +12%。",
      effectZones: [
        selfZone("black_bile_self", "poisonDamageBonus", 1, "中毒傷害 +1"),
        starZone("black_bile_star", "weapon", "statusChanceBonus", 12, "武器中毒觸發率 +12%", [{ x: 1, y: 1 }], {
          status: "poison"
        })
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("poison", 1, 0.52, "中毒 +1")
      ]
    }),

    scarletRipper: makeDagger({
      id: "scarletRipper",
      name: "猩紅裂肉匕",
      rarity: "uncommon",
      oreTier: "middle",
      image: "素材處理/武器裁切/匕首/正式/scarlet_ripper_uncommon.fit.webp",
      shapeKey: "wideTwoByTwo",
      forgeCost: 370,
      cooldownSeconds: 1.75,
      damage: 9,
      effectText: "重流血異形匕首。綠框：流血觸發傷害 +4。星格：對流血敵人傷害 +10%。",
      effectZones: [
        selfZone("scarlet_ripper_self", "bleedTriggerBonus", 4, "流血觸發傷害 +4"),
        starZone("scarlet_ripper_star", "weapon", "attackBonusAgainstStatus", 10, "對流血敵人傷害 +10%", [{ x: 2, y: 1 }], {
          status: "bleed"
        })
      ],
      devourExp: 14,
      specialEffects: [
        statusEffect("bleed", 1, 0.48, "流血 +1")
      ]
    }),

    nightLeechDagger: makeDagger({
      id: "nightLeechDagger",
      name: "夜蛭匕首",
      rarity: "elite",
      oreTier: "fine",
      image: "素材處理/武器裁切/匕首/正式/night_leech_dagger_elite.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 720,
      cooldownSeconds: 1.05,
      damage: 8,
      effectText: "菁英流血匕首。綠框：流血觸發傷害 +8。星格：匕首命中機率流血。",
      effectZones: [
        selfZone("night_leech_self", "bleedTriggerBonus", 8, "流血觸發傷害 +8"),
        starZone("night_leech_star", "dagger", "statusOnHit", 0, "匕首命中 18% 流血 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
          status: "bleed",
          amount: 1,
          chance: 0.18,
          text: "流血 +1"
        })
      ],
      devourExp: 22,
      specialEffects: [
        statusEffect("bleed", 1, 0.62, "流血 +1")
      ]
    }),

    emeraldPlagueFang: makeDagger({
      id: "emeraldPlagueFang",
      name: "翡翠瘟牙",
      rarity: "elite",
      oreTier: "fine",
      image: "素材處理/武器裁切/匕首/正式/emerald_plague_fang_elite.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 760,
      cooldownSeconds: 1.45,
      damage: 11,
      effectText: "菁英毒牙長匕。綠框：中毒層數 +1。星格：武器中毒傷害 +1。",
      effectZones: [
        selfZone("emerald_plague_self", "poisonStackBonus", 1, "中毒層數 +1"),
        starZone("emerald_plague_star", "weapon", "poisonDamageBonus", 1, "武器中毒傷害 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }])
      ],
      devourExp: 22,
      specialEffects: [
        statusEffect("poison", 1, 0.58, "中毒 +1")
      ]
    }),

    judgmentNeedle: makeDagger({
      id: "judgmentNeedle",
      name: "裁決針刃",
      rarity: "elite",
      oreTier: "fine",
      image: "素材處理/武器裁切/匕首/正式/judgment_needle_elite.fit.webp",
      shapeKey: "oneByTwo",
      forgeCost: 740,
      cooldownSeconds: 1.3,
      damage: 10,
      effectText: "菁英弱點刺刃。綠框：對易傷敵人傷害 +14%。星格：武器命中小機率易傷。",
      effectZones: [
        selfZone("judgment_needle_self", "vulnerableDamageBonus", 14, "對易傷敵人傷害 +14%"),
        starZone("judgment_needle_star", "weapon", "statusOnHit", 0, "武器命中 14% 易傷 +1", [{ x: 1, y: 0 }, { x: 1, y: 1 }], {
          status: "vulnerable",
          amount: 1,
          chance: 0.14,
          text: "易傷 +1"
        })
      ],
      devourExp: 22,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.55, "易傷 +1")
      ]
    }),

    skeletonSword: {
      id: "skeletonSword",
      name: "骷髏長劍",
      type: "weapon",
      weaponClass: "blade",
      rarity: "common",
      oreTier: "low",
      dropTier: "normal",
      image: "素材處理/武器裁切/骷髏/骷髏武器.trim.webp",
      size: { w: 1, h: 3 },
      forgeCost: 240,
      cooldown: 2,
      cooldownSeconds: 3.5,
      damage: 20,
      effectText: "骨刃會找破綻。命中機率易傷。綠框：自身攻擊力 +1。星格：武器命中時小機率易傷。",
      effectZones: [
        selfZone("skeleton_sword_self", "attackBonusFlat", 1, "自身攻擊力 +1"),
        starZone("skeleton_sword_weakpoint_star", "weapon", "statusOnHit", 0, "武器命中 15% 易傷 +1", [{ x: 1, y: 1 }], {
          status: "vulnerable",
          amount: 1,
          chance: 0.15,
          text: "易傷 +1"
        })
      ],
      devourExp: 10,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        statusEffect("vulnerable", 1, 0.3, "易傷 +1")
      ]
    },

    skeletonShield: {
      id: "skeletonShield",
      name: "骷髏盾牌",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      oreTier: "low",
      dropTier: "normal",
      image: "素材處理/武器裁切/骷髏/骷髏盾牌.trim.webp",
      size: { w: 2, h: 2 },
      forgeCost: 200,
      cooldown: 3,
      cooldownSeconds: 5.0,
      shield: 14,
      effectText: "基礎防具。綠框：自身護盾 +4。星格：物品冷卻 -4%。",
      effectZones: [
        selfZone("skeleton_shield_self", "shieldBonusFlat", 4, "自身護盾 +4"),
        starZone("skeleton_shield_cover_star", "item", "cooldownReducePercent", 4, "物品冷卻 -4%", [{ x: 2, y: 0 }])
      ],
      devourExp: 6,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: []
    },

    goatmanAxe: {
      id: "goatmanAxe",
      name: "羊頭人武器",
      type: "weapon",
      weaponClass: "polearm",
      rarity: "uncommon",
      oreTier: "middle",
      dropTier: "normal",
      image: "素材處理/武器裁切/羊頭人/羊頭人武器.trim.webp",
      size: { w: 3, h: 4 },
      shape: [
        { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ],
      bodyShape: [2, 3, 6, 7, 10, 14],
      bodyCoords: [
        { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ],
      forgeCost: 280,
      cooldown: 3,
      cooldownSeconds: 4.4,
      damage: 29,
      guardBreak: true,
      effectText: "長柄重擊。破防，命中造成易傷。綠框：自身攻擊力 +3。星格：武器攻擊力 +4。",
      effectZones: [
        selfZone("goatman_axe_self", "attackBonusFlat", 3, "自身攻擊力 +3"),
        starZone("goatman_axe_pressure_star", "weapon", "attackBonusFlat", 4, "武器攻擊力 +4", [{ x: 3, y: 0 }, { x: 3, y: 1 }])
      ],
      devourExp: 14,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        { trigger: "onHit", type: "guardBreak", text: "破防" },
        statusEffect("vulnerable", 1, 1, "易傷 +1")
      ]
    },

    orcWeapon: {
      id: "orcWeapon",
      name: "半獸人重釘錘",
      type: "weapon",
      weaponClass: "blunt",
      rarity: "uncommon",
      oreTier: "middle",
      dropTier: "normal",
      image: "素材處理/武器裁切/半獸人/半獸人 武器.trim.webp",
      size: { w: 3, h: 4 },
      shape: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ],
      bodyShape: [1, 2, 3, 5, 6, 7, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ],
      forgeCost: 340,
      cooldown: 5,
      cooldownSeconds: 4.8,
      damage: 34,
      guardBreak: true,
      effectText: "半獸人重型釘錘，攻擊慢但破壞力高，命中有機率麻痺並可破防。綠框：自身攻擊力 +4。星格：武器命中時有機率麻痺。",
      effectZones: [
        selfZone("orc_blunt_self", "attackBonusFlat", 4, "自身攻擊力 +4"),
        starZone("orc_blunt_stun_star", "weapon", "statusOnHit", 0, "武器命中 12% 麻痺", [{ x: 3, y: 0 }, { x: 3, y: 1 }, { x: -1, y: 2 }], {
          status: "paralysis",
          amount: 1,
          chance: 0.12,
          text: "麻痺"
        })
      ],
      devourExp: 20,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        { trigger: "onHit", type: "guardBreak", text: "破防" },
        statusEffect("paralysis", 1, 0.28, "麻痺")
      ]
    },

    rothernWeapon: {
      id: "rothernWeapon",
      name: "羅瑟恩武器",
      type: "weapon",
      weaponClass: "polearm",
      rarity: "elite",
      oreTier: "fine",
      dropTier: "normal",
      image: "素材處理/武器裁切/羅瑟恩/羅瑟恩 武器.trim.webp",
      size: { w: 1, h: 4 },
      shape: [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ],
      bodyShape: [1, 5, 9, 13],
      bodyCoords: [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ],
      forgeCost: 320,
      cooldown: 4,
      cooldownSeconds: 5.0,
      damage: 38,
      guardBreak: true,
      effectText: "菁英長柄。強力破防，易傷 +2。綠框：自身攻擊力 +8%。星格：武器攻擊力 +8%。",
      effectZones: [
        selfZone("rothern_self", "attackBonusPercent", 8, "自身攻擊力 +8%"),
        starZone("rothern_pressure_star", "weapon", "attackBonusPercent", 8, "武器攻擊力 +8%", [{ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }])
      ],
      devourExp: 35,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        { trigger: "onHit", type: "guardBreak", text: "破防" },
        statusEffect("vulnerable", 2, 1, "易傷 +2")
      ]
    },

    eliteAdventurerWeapon: {
      id: "eliteAdventurerWeapon",
      name: "菁英冒險者的武器",
      type: "weapon",
      weaponClass: "blade",
      rarity: "elite",
      oreTier: "fine",
      dropTier: "normal",
      image: "素材處理/武器裁切/夏爾鎮怪物/菁英冒險者/菁英冒險者 武器.trim.webp",
      size: { w: 1, h: 3 },
      forgeCost: 320,
      cooldown: 4,
      cooldownSeconds: 4.6,
      damage: 36,
      effectText: "菁英斬擊。易傷 +2。綠框：自身攻擊力 +8%。星格：刀劍冷卻 -10%。",
      effectZones: [
        selfZone("elite_blade_self", "attackBonusPercent", 8, "自身攻擊力 +8%"),
        starZone("elite_blade_star", "blade", "cooldownReducePercent", 10, "刀劍冷卻 -10%", [{ x: 1, y: 1 }])
      ],
      devourExp: 35,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: [
        statusEffect("vulnerable", 2, 1, "易傷 +2")
      ]
    }
  };

  const hypatiaShapeLibrary = {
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
    oneByThree: {
      size: { w: 1, h: 3 },
      bodyShape: [1, 5, 9],
      bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }]
    },
    oneByFour: {
      size: { w: 1, h: 4 },
      bodyShape: [1, 5, 9, 13],
      bodyCoords: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }]
    },
    twoByTwo: {
      size: { w: 2, h: 2 },
      bodyShape: [1, 2, 5, 6],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }
      ]
    },
    twoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 5, 6, 9, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 }, { x: 1, y: 2 }
      ]
    },
    smallHammerLeftShaftTwoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 5, 9],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 }
      ]
    },
    smallHammerRightShaftTwoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 6, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 }
      ]
    },
    topHeavyLeftShaftTwoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 5, 6, 9],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 }
      ]
    },
    topHeavyRightShaftTwoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 2, 5, 6, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 }
      ]
    },
    flailRightBallTwoByThree: {
      size: { w: 2, h: 3 },
      bodyShape: [1, 5, 9, 10],
      bodyCoords: [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 }, { x: 1, y: 2 }
      ]
    },
    smallHammerCenterShaftThreeByThree: {
      size: { w: 3, h: 3 },
      bodyShape: [1, 2, 3, 6, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 }
      ]
    },
    topHeavyCenterShaftThreeByThree: {
      size: { w: 3, h: 3 },
      bodyShape: [1, 2, 3, 5, 6, 7, 10],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 }
      ]
    },
    twoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 6, 9, 10, 13, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 }, { x: 1, y: 2 },
        { x: 0, y: 3 }, { x: 1, y: 3 }
      ]
    },
    hookLeftTopRightFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    hookLeftMidRightFour: {
      size: { w: 2, h: 4 },
      bodyShape: [2, 5, 6, 10, 14],
      bodyCoords: [
        { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    topHeavyRightShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    topHeavyLeftShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 6, 9, 13],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ]
    },
    forkRightShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    forkLeftShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 9, 13],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ]
    },
    halberdRightShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    halberdLeftShaftTwoByFour: {
      size: { w: 2, h: 4 },
      bodyShape: [1, 2, 5, 6, 9, 13],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ]
    },
    forkCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    halberdCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    wideTopHeadCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    leftTopBladeCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    leftBladeCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 5, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    rightBladeCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [2, 3, 6, 7, 10, 14],
      bodyCoords: [
        { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    threeByTwo: {
      size: { w: 3, h: 2 },
      bodyShape: [1, 2, 3, 5, 6, 7],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }
      ]
    },
    threeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 },
        { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }
      ]
    },
    wideHammerCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    wideHammerLeftShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 9, 13],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 0, y: 2 },
        { x: 0, y: 3 }
      ]
    },
    wideHammerRightShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 11, 15],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 2, y: 2 },
        { x: 2, y: 3 }
      ]
    },
    wideGlaiveLeftBladeCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 5, 6, 10, 14],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    sunwheelSpearCenterShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [2, 5, 6, 7, 10, 14],
      bodyCoords: [
        { x: 1, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 1, y: 3 }
      ]
    },
    wideScytheLeftBladeRightShaftThreeByFour: {
      size: { w: 3, h: 4 },
      bodyShape: [1, 2, 3, 5, 6, 7, 11, 15],
      bodyCoords: [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
        { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 },
        { x: 2, y: 2 },
        { x: 2, y: 3 }
      ]
    }
  };

  const hypatiaRarityDefaults = {
    common: { label: "普通", oreTier: "low", forgeCost: 180, devourExp: 12 },
    uncommon: { label: "稀有", oreTier: "middle", forgeCost: 280, devourExp: 22 },
    elite: { label: "最高稀有", oreTier: "fine", forgeCost: 420, devourExp: 36 }
  };

  const hypatiaClassDefaults = {
    blade: {
      type: "weapon",
      role: "刀劍",
      common: { damage: 16, cooldownSeconds: 3.2 },
      uncommon: { damage: 24, cooldownSeconds: 3.6 },
      elite: { damage: 36, cooldownSeconds: 4.2 }
    },
    polearm: {
      type: "weapon",
      role: "長柄武器",
      common: { damage: 20, cooldownSeconds: 4.2 },
      uncommon: { damage: 30, cooldownSeconds: 4.8 },
      elite: { damage: 44, cooldownSeconds: 5.4 }
    },
    blunt: {
      type: "weapon",
      role: "鈍器",
      common: { damage: 18, cooldownSeconds: 4.0 },
      uncommon: { damage: 28, cooldownSeconds: 4.7 },
      elite: { damage: 42, cooldownSeconds: 5.5 }
    },
    shield: {
      type: "shield",
      role: "盾牌",
      common: { shield: 12, cooldownSeconds: 4.4 },
      uncommon: { shield: 20, cooldownSeconds: 5.0 },
      elite: { shield: 32, cooldownSeconds: 5.8 }
    }
  };

  const hypatiaStatusText = {
    bleed: "流血 +1",
    poison: "中毒 +1",
    burn: "燒傷 +1",
    paralysis: "麻痺",
    freeze: "凍傷 +1",
    vulnerable: "易傷 +1",
    chaos: "混沌 +1"
  };

  const hypatiaTargetLabels = {
    weapon: "武器",
    blade: "刀劍",
    dagger: "匕首",
    polearm: "長柄武器",
    blunt: "鈍器",
    shield: "盾牌",
    item: "物品"
  };

  const getHypatiaShape = (shapeKey) => hypatiaShapeLibrary[shapeKey] || hypatiaShapeLibrary.oneByTwo;
  const getHypatiaRarity = (rarity) => hypatiaRarityDefaults[rarity] || hypatiaRarityDefaults.common;
  const getHypatiaClassBase = (weaponClass, rarity) => {
    const classDef = hypatiaClassDefaults[weaponClass] || hypatiaClassDefaults.blade;
    return classDef[rarity] || classDef.common;
  };

  const getHypatiaArea = (shape) => {
    const bodyCellCount = Array.isArray(shape?.bodyCoords)
      ? shape.bodyCoords.length
      : (Array.isArray(shape?.bodyShape) ? shape.bodyShape.length : 0);
    return Math.max(1, bodyCellCount || (shape?.size?.w || 1) * (shape?.size?.h || 1));
  };

  const getHypatiaRarityBonus = (rarity) => {
    if (rarity === "elite") return 2;
    if (rarity === "uncommon" || rarity === "rare") return 1;
    return 0;
  };

  const getHypatiaDefaultStarCount = (spec, shape) => {
    const area = getHypatiaArea(shape);
    const rarityBonus = getHypatiaRarityBonus(spec.rarity);
    const minimum = spec.rarity === "elite" ? 4 : spec.rarity === "uncommon" ? 3 : 2;
    const cap = spec.rarity === "elite" ? 8 : spec.rarity === "uncommon" ? 6 : 4;
    return Math.max(minimum, Math.min(cap, Math.ceil(area / 2) + rarityBonus));
  };

  const getHypatiaOrderedIndexes = (length) => {
    const indexes = [];
    const center = (length - 1) / 2;
    for (let i = 0; i < length; i += 1) indexes.push(i);
    return indexes.sort((a, b) => Math.abs(a - center) - Math.abs(b - center) || a - b);
  };

  const pushHypatiaCoord = (coords, seen, x, y) => {
    const key = x + "," + y;
    if (seen.has(key)) return;
    seen.add(key);
    coords.push({ x, y });
  };

  const getHypatiaDefaultStarCoords = (spec, shape) => {
    const width = shape?.size?.w || 1;
    const height = shape?.size?.h || 1;
    const targetCount = getHypatiaDefaultStarCount(spec, shape);
    const coords = [];
    const seen = new Set();
    const orderedY = getHypatiaOrderedIndexes(height);
    const orderedX = getHypatiaOrderedIndexes(width);

    if (spec.weaponClass === "shield") {
      orderedY.forEach((y) => {
        pushHypatiaCoord(coords, seen, width, y);
        pushHypatiaCoord(coords, seen, -1, y);
      });
      orderedX.forEach((x) => {
        pushHypatiaCoord(coords, seen, x, -1);
        pushHypatiaCoord(coords, seen, x, height);
      });
      pushHypatiaCoord(coords, seen, -1, -1);
      pushHypatiaCoord(coords, seen, width, -1);
      pushHypatiaCoord(coords, seen, -1, height);
      pushHypatiaCoord(coords, seen, width, height);
      return coords.slice(0, targetCount);
    }

    if (spec.weaponClass === "blunt") {
      orderedY.forEach((y) => {
        pushHypatiaCoord(coords, seen, width, y);
        pushHypatiaCoord(coords, seen, -1, y);
      });
      orderedX.forEach((x) => {
        pushHypatiaCoord(coords, seen, x, -1);
        pushHypatiaCoord(coords, seen, x, height);
      });
      return coords.slice(0, targetCount);
    }

    if (spec.weaponClass === "polearm") {
      orderedY.forEach((y) => {
        pushHypatiaCoord(coords, seen, width, y);
        pushHypatiaCoord(coords, seen, -1, y);
      });
      orderedX.forEach((x) => {
        pushHypatiaCoord(coords, seen, x, -1);
        pushHypatiaCoord(coords, seen, x, height);
      });
      return coords.slice(0, targetCount);
    }

    orderedY.forEach((y) => {
      pushHypatiaCoord(coords, seen, width, y);
      pushHypatiaCoord(coords, seen, -1, y);
    });
    orderedX.forEach((x) => {
      pushHypatiaCoord(coords, seen, x, -1);
      pushHypatiaCoord(coords, seen, x, height);
    });
    return coords.slice(0, targetCount);
  };

  const getHypatiaStatusChance = (spec, shape) => {
    const base = spec.rarity === "elite" ? 0.16 : spec.rarity === "uncommon" ? 0.12 : 0.08;
    const singleStarBonus = Array.isArray(spec.starCoords) && spec.starCoords.length === 1 ? 0.06 : 0;
    return Math.min(0.32, +(base + singleStarBonus + Math.max(0, getHypatiaArea(shape) - 2) * 0.005).toFixed(3));
  };

  const getHypatiaSelfValue = (spec, shape) => {
    const area = getHypatiaArea(shape);
    if (spec.type === "shield") {
      const base = spec.rarity === "elite" ? 5 : spec.rarity === "uncommon" ? 3 : 2;
      return Math.max(base, Math.min(spec.rarity === "elite" ? 9 : spec.rarity === "uncommon" ? 6 : 4, Math.round(base + Math.max(0, area - 4) * 0.35)));
    }
    if (spec.rarity === "elite") {
      return Math.max(8, Math.min(16, Math.round(8 + Math.max(0, area - 4) * 0.75)));
    }
    const base = spec.rarity === "uncommon" ? 4 : 2;
    return Math.max(base, Math.min(spec.rarity === "uncommon" ? 8 : 5, Math.round(base + Math.max(0, area - 2) * 0.4)));
  };

  const getHypatiaStarValue = (spec, shape) => {
    const area = getHypatiaArea(shape);
    const singleStarMultiplier = Array.isArray(spec.starCoords) && spec.starCoords.length === 1 ? 1.75 : 1;
    if (spec.type === "shield") {
      const base = spec.rarity === "elite" ? 10 : spec.rarity === "uncommon" ? 6 : 3;
      return Math.round(Math.max(base, Math.min(spec.rarity === "elite" ? 16 : spec.rarity === "uncommon" ? 10 : 6, Math.round(base + Math.max(0, area - 4) * 0.5))) * singleStarMultiplier);
    }
    if (spec.rarity === "elite") {
      return Math.round(Math.max(8, Math.min(14, Math.round(8 + Math.max(0, area - 4) * 0.75))) * singleStarMultiplier);
    }
    const base = spec.rarity === "uncommon" ? 5 : 2;
    return Math.round(Math.max(base, Math.min(spec.rarity === "uncommon" ? 9 : 6, Math.round(base + Math.max(0, area - 2) * 0.5))) * singleStarMultiplier);
  };

  const getHypatiaStableIndex = (text, modulo) => {
    const safeModulo = Math.max(1, modulo || 1);
    const source = String(text || "");
    let sum = 0;
    for (let i = 0; i < source.length; i += 1) sum += source.charCodeAt(i) * (i + 1);
    return sum % safeModulo;
  };

  const getHypatiaCooldownValue = (spec, shape) => {
    const area = getHypatiaArea(shape);
    const base = spec.rarity === "elite" ? 10 : spec.rarity === "uncommon" ? 7 : 4;
    const cap = spec.rarity === "elite" ? 16 : spec.rarity === "uncommon" ? 11 : 7;
    return Math.max(base, Math.min(cap, Math.round(base + Math.max(0, area - 3) * 0.6)));
  };

  const getHypatiaGuardBreakChanceValue = (spec, shape) => {
    const area = getHypatiaArea(shape);
    const base = spec.rarity === "elite" ? 22 : spec.rarity === "uncommon" ? 15 : 8;
    const cap = spec.rarity === "elite" ? 35 : spec.rarity === "uncommon" ? 24 : 14;
    return Math.max(base, Math.min(cap, Math.round(base + Math.max(0, area - 3) * 1.2)));
  };

  const getHypatiaSourceStatusValue = (spec, shape, status) => {
    const area = getHypatiaArea(shape);
    const base = status === "attackUp"
      ? (spec.rarity === "elite" ? 24 : spec.rarity === "uncommon" ? 16 : 10)
      : (spec.rarity === "elite" ? 26 : spec.rarity === "uncommon" ? 18 : 12);
    const cap = status === "attackUp"
      ? (spec.rarity === "elite" ? 36 : spec.rarity === "uncommon" ? 24 : 16)
      : (spec.rarity === "elite" ? 40 : spec.rarity === "uncommon" ? 28 : 20);
    return Math.max(base, Math.min(cap, Math.round(base + Math.max(0, area - 3) * 1.1)));
  };

  const getHypatiaStarEffectKind = (spec) => {
    if (spec.starEffect) return spec.starEffect;
    if (spec.status && getHypatiaStableIndex(spec.id, 3) !== 0) return "status";
    const statusKind = spec.status ? "status" : "";
    const pools = {
      blade: ["attack", "cooldown", statusKind || "attackBuff", "attackBuff", "guardBreakChance"],
      polearm: [statusKind || "guardBreakChance", "cooldown", "guardBreakChance", "attack", "defenseUp"],
      blunt: ["guardBreakChance", statusKind || "guardBreakChance", "cooldown", "attack", "defenseUp"],
      shield: ["shieldFlat", "shieldPercent", "cooldown", "defenseUp", "attackBuff"]
    };
    const pool = (pools[spec.weaponClass] || pools.blade).filter(Boolean);
    return pool[getHypatiaStableIndex(spec.id, pool.length)] || "attack";
  };

  const getHypatiaCrossStarTarget = (spec) => {
    const pools = {
      blade: ["dagger", "polearm", "blunt"],
      polearm: ["blade", "blunt", "dagger"],
      blunt: ["blade", "polearm", "dagger"]
    };
    const pool = pools[spec.weaponClass];
    if (!pool) return spec.weaponClass;
    return pool[getHypatiaStableIndex(spec.id + "_cross_target", pool.length)] || spec.weaponClass;
  };

  const getHypatiaStarTargetPlan = (spec) => {
    if (spec.starTarget) return [{ target: spec.starTarget, suffix: "" }];
    if (spec.type === "shield") return [{ target: "weapon", suffix: "" }];
    if (!["blade", "polearm", "blunt"].includes(spec.weaponClass)) {
      return [{ target: spec.weaponClass, suffix: "" }];
    }

    const sameTarget = spec.weaponClass;
    const manualCrossTargets = {
      hypatiaArmorbreakerWarhammer: "blade"
    };
    const manualCrossTarget = spec.crossStarTarget || manualCrossTargets[spec.id];
    if (manualCrossTarget) {
      return [
        { target: sameTarget, suffix: "_same" },
        { target: manualCrossTarget, suffix: "_cross" }
      ];
    }

    const crossTarget = getHypatiaCrossStarTarget(spec);
    const roll = getHypatiaStableIndex(spec.id + "_link43", 100);
    if (roll < 70) return [{ target: sameTarget, suffix: "" }];
    if (roll < 90) {
      return [
        { target: sameTarget, suffix: "_same" },
        { target: crossTarget, suffix: "_cross" }
      ];
    }
    return [{ target: crossTarget, suffix: "" }];
  };

  const getHypatiaTargetAwareStarEffectKind = (spec, target) => {
    const kind = getHypatiaStarEffectKind(spec);
    if (target === "shield") {
      if (kind === "attack" || kind === "guardBreakChance" || kind === "status" || kind === "attackBuff") {
        return spec.rarity === "elite" ? "shieldPercent" : "shieldFlat";
      }
      return kind;
    }
    if (target === "item") {
      if (kind === "shieldFlat" || kind === "shieldPercent" || kind === "attack" || kind === "guardBreakChance" || kind === "status") {
        return "cooldown";
      }
      return kind;
    }
    if (kind === "shieldFlat" || kind === "shieldPercent") {
      return spec.rarity === "elite" ? "attackBuff" : "defenseUp";
    }
    return kind;
  };

  const makeHypatiaStarZone = (spec, shape, target, targetLabel, starCoords, zoneSuffix = "") => {
    const kind = getHypatiaTargetAwareStarEffectKind(spec, target);
    if (kind === "cooldown") {
      const value = spec.starValue || getHypatiaCooldownValue(spec, shape);
      return starZone(spec.id + "_star" + zoneSuffix, target, "cooldownReducePercent", value, targetLabel + "冷卻 -" + value + "%", starCoords);
    }
    if (kind === "status" && spec.status) {
      const chance = spec.statusChance || getHypatiaStatusChance(spec, shape);
      return starZone(spec.id + "_star" + zoneSuffix, target, "statusOnHit", 0, targetLabel + "命中 " + Math.round(chance * 100) + "% " + (hypatiaStatusText[spec.status] || spec.status), starCoords, {
        status: spec.status,
        amount: spec.statusAmount || 1,
        chance,
        text: hypatiaStatusText[spec.status] || spec.status
      });
    }
    if (kind === "guardBreakChance") {
      const value = spec.starValue || getHypatiaGuardBreakChanceValue(spec, shape);
      return starZone(spec.id + "_star" + zoneSuffix, target, "guardBreakChance", value, targetLabel + "命中 " + value + "% 破防", starCoords);
    }
    if (kind === "defenseUp") {
      const value = spec.starValue || getHypatiaSourceStatusValue(spec, shape, "defenseUp");
      return starZone(spec.id + "_star" + zoneSuffix, target, "sourceStatusOnHit", value, targetLabel + "發動時防禦增強 +" + value + "%", starCoords, {
        status: "defenseUp",
        amount: value,
        chance: 1,
        text: "防禦增強 +" + value + "%"
      });
    }
    if (kind === "attackBuff") {
      const value = spec.starValue || getHypatiaSourceStatusValue(spec, shape, "attackUp");
      return starZone(spec.id + "_star" + zoneSuffix, target, "sourceStatusOnHit", value, targetLabel + "發動時攻擊增強 +" + value + "%", starCoords, {
        status: "attackUp",
        amount: value,
        chance: 1,
        text: "攻擊增強 +" + value + "%"
      });
    }
    if (kind === "shieldPercent") {
      const value = spec.starValue || Math.max(8, Math.round(getHypatiaStarValue(spec, shape) * 1.3));
      return starZone(spec.id + "_star" + zoneSuffix, target, "shieldBonusPercent", value, targetLabel + "護盾 +" + value + "%", starCoords);
    }
    if (kind === "shieldFlat") {
      const value = spec.starValue || getHypatiaStarValue(spec, shape);
      return starZone(spec.id + "_star" + zoneSuffix, target, "shieldBonusFlat", value, targetLabel + "護盾 +" + value, starCoords);
    }

    const value = spec.starValue || getHypatiaStarValue(spec, shape);
    const type = spec.rarity === "elite" ? "attackBonusPercent" : "attackBonusFlat";
    return starZone(
      spec.id + "_star" + zoneSuffix,
      target,
      type,
      value,
      type === "attackBonusPercent" ? targetLabel + "攻擊力 +" + value + "%" : targetLabel + "攻擊力 +" + value,
      starCoords
    );
  };

  const makeHypatiaEffectZones = (spec) => {
    const shape = getHypatiaShape(spec.shapeKey);
    const rarityDef = getHypatiaRarity(spec.rarity);
    const classDef = hypatiaClassDefaults[spec.weaponClass] || {};
    const role = classDef.role || spec.weaponClass || "裝備";
    const targetPlan = getHypatiaStarTargetPlan(spec);
    const starCoords = spec.starCoords || getHypatiaDefaultStarCoords(spec, shape);
    const zones = [];

    if (spec.type === "shield") {
      const selfValue = spec.selfValue || getHypatiaSelfValue(spec, shape);
      zones.push(selfZone(spec.id + "_self", "shieldBonusFlat", selfValue, "自身護盾 +" + selfValue));
    } else {
      const selfValue = spec.selfValue || getHypatiaSelfValue(spec, shape);
      const selfType = spec.rarity === "elite" ? "attackBonusPercent" : "attackBonusFlat";
      zones.push(selfZone(
        spec.id + "_self",
        selfType,
        selfValue,
        selfType === "attackBonusPercent" ? "自身攻擊力 +" + selfValue + "%" : "自身攻擊力 +" + selfValue
      ));
    }

    targetPlan.forEach((entry) => {
      const target = entry.target;
      const targetLabel = hypatiaTargetLabels[target] || role;
      zones.push(makeHypatiaStarZone(spec, shape, target, targetLabel, starCoords, entry.suffix || ""));
    });
    return zones;
  };

  const makeHypatiaEquipment = (spec) => {
    const shape = getHypatiaShape(spec.shapeKey);
    const rarityDef = getHypatiaRarity(spec.rarity);
    const classDef = hypatiaClassDefaults[spec.weaponClass] || hypatiaClassDefaults.blade;
    const base = getHypatiaClassBase(spec.weaponClass, spec.rarity);
    const type = spec.type || classDef.type || "weapon";
    const specialEffects = [...(spec.specialEffects || [])];
    const statusChance = spec.statusChance || getHypatiaStatusChance(spec, shape);

    if (type === "weapon" && spec.status) {
      specialEffects.push(statusEffect(spec.status, spec.statusAmount || 1, statusChance, hypatiaStatusText[spec.status] || spec.status));
    }
    if (type === "weapon" && (spec.guardBreak || (spec.weaponClass === "blunt" && spec.rarity !== "common"))) {
      specialEffects.push({ trigger: "onHit", type: "guardBreak", text: "破防" });
    }

    return {
      id: spec.id,
      name: spec.name,
      type,
      weaponClass: spec.weaponClass,
      rarity: spec.rarity,
      oreTier: spec.oreTier || rarityDef.oreTier,
      dropTier: "normal",
      dropEligible: spec.dropEligible !== false,
      image: spec.image,
      size: { ...shape.size },
      shape: shape.bodyCoords.map((coord) => ({ ...coord })),
      bodyShape: [...shape.bodyShape],
      bodyCoords: shape.bodyCoords.map((coord) => ({ ...coord })),
      forgeCost: spec.forgeCost || rarityDef.forgeCost,
      cooldown: Math.max(0, Math.round(spec.cooldownSeconds || base.cooldownSeconds || 0)),
      cooldownSeconds: spec.cooldownSeconds ?? base.cooldownSeconds ?? 0,
      damage: spec.damage ?? base.damage ?? 0,
      shield: spec.shield ?? base.shield ?? 0,
      guardBreak: !!spec.guardBreak || (spec.weaponClass === "blunt" && spec.rarity !== "common"),
      effectText: spec.effectText || rarityDef.label + classDef.role + "。綠框與星格會依背包位置提供支援效果。",
      effectZones: spec.effectZones || makeHypatiaEffectZones({ ...spec, type }),
      devourExp: spec.devourExp || rarityDef.devourExp,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects
    };
  };

  const addHypatiaEquipmentDefs = (specs) => {
    specs.forEach((spec) => {
      if (!spec || !spec.id || window.weaponSystemItemDefs[spec.id]) return;
      window.weaponSystemItemDefs[spec.id] = makeHypatiaEquipment(spec);
    });
  };

  addHypatiaEquipmentDefs([
    {
      id: "hypatiaGrayIronOathSword",
      name: "灰鐵誓劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "oneByFour",
      image: "素材處理/武器裁切/劍/正式/sample-01-common-gray-iron-oath-sword-preview.webp"
    },
    {
      id: "hypatiaPoisonGrooveSerratedSword",
      name: "毒槽鋸刃劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "twoByFour",
      status: "poison",
      image: "素材處理/武器裁切/劍/正式/sample-02-rare-poison-groove-serrated-sword-preview.webp"
    },
    {
      id: "hypatiaRoyalHeroGreatsword",
      name: "王誓英雄劍",
      weaponClass: "blade",
      rarity: "elite",
      shapeKey: "oneByFour",
      starTarget: "weapon",
      image: "素材處理/武器裁切/劍/正式/sample-03-elite-royal-hero-greatsword-preview.webp"
    },
    {
      id: "hypatiaBorderGuardShortsword",
      name: "邊衛短劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "oneByThree",
      image: "素材處理/武器裁切/劍/正式/sample-04-common-border-guard-shortsword-preview.webp"
    },
    {
      id: "hypatiaMilitiaBroadblade",
      name: "民兵寬刃劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "twoByThree",
      image: "素材處理/武器裁切/劍/正式/sample-05-common-militia-broadblade-preview.webp"
    },
    {
      id: "hypatiaBlackIronFalchion",
      name: "黑鐵彎刃劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "twoByThree",
      image: "素材處理/武器裁切/劍/正式/sample-06-common-black-iron-falchion-preview.webp"
    },
    {
      id: "hypatiaPilgrimLongsword",
      name: "朝聖者長劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "oneByFour",
      image: "素材處理/武器裁切/劍/正式/sample-07-common-pilgrim-longsword-preview.webp"
    },
    {
      id: "hypatiaNickedWarSword",
      name: "缺口戰劍",
      weaponClass: "blade",
      rarity: "common",
      shapeKey: "oneByFour",
      status: "bleed",
      image: "素材處理/武器裁切/劍/正式/sample-08-common-nicked-war-sword-preview.webp"
    },
    {
      id: "hypatiaBloodRuneLongsword",
      name: "血槽符文劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "bleed",
      image: "素材處理/武器裁切/劍/正式/sample-09-rare-blood-rune-longsword-preview.webp"
    },
    {
      id: "hypatiaFrostTemperedSilverSword",
      name: "霜鍛銀劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "freeze",
      image: "素材處理/武器裁切/劍/正式/sample-10-rare-frost-tempered-silver-sword-preview.webp"
    },
    {
      id: "hypatiaEmberlineWarSword",
      name: "燼線戰劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "burn",
      image: "素材處理/武器裁切/劍/正式/sample-11-rare-emberline-war-sword-preview.webp"
    },
    {
      id: "hypatiaMoonlitRapier",
      name: "月影細劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "vulnerable",
      cooldownSeconds: 3.1,
      image: "素材處理/武器裁切/劍/正式/sample-12-rare-moonlit-rapier-preview.webp"
    },
    {
      id: "hypatiaThornCrossSword",
      name: "荊棘十字劍",
      weaponClass: "blade",
      rarity: "uncommon",
      shapeKey: "twoByFour",
      status: "vulnerable",
      image: "素材處理/武器裁切/劍/正式/sample-13-rare-thorn-cross-sword-preview.webp"
    },
    {
      id: "hypatiaStormglassLongsword",
      name: "暴風玻璃長劍",
      weaponClass: "blade",
      rarity: "elite",
      shapeKey: "oneByFour",
      status: "paralysis",
      image: "素材處理/武器裁切/劍/正式/sample-14-elite-stormglass-longsword-preview.webp"
    },
    {
      id: "hypatiaSaintbreakerGreatblade",
      name: "聖破巨刃",
      weaponClass: "blade",
      rarity: "elite",
      shapeKey: "twoByFour",
      status: "vulnerable",
      guardBreak: true,
      image: "素材處理/武器裁切/劍/正式/sample-15-elite-saintbreaker-greatblade-preview.webp"
    },
    {
      id: "hypatiaMilitiaIronSpear",
      name: "民兵鐵長矛",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "oneByFour",
      image: "素材處理/武器裁切/長柄/正式/sample-01-common-militia-iron-spear-preview.webp"
    },
    {
      id: "hypatiaBarbedArmorbreakerHalberd",
      name: "倒鉤裂甲戰戟",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "halberdCenterShaftThreeByFour",
      status: "vulnerable",
      guardBreak: true,
      image: "素材處理/武器裁切/長柄/正式/sample-02-rare-hooked-armorbreaker-halberd-preview.webp"
    },
    {
      id: "hypatiaThunderDragonspineGlaive",
      name: "雷裂龍脊長戟",
      weaponClass: "polearm",
      rarity: "elite",
      shapeKey: "oneByFour",
      status: "paralysis",
      image: "素材處理/武器裁切/長柄/正式/sample-03-elite-thunder-dragonspine-glaive-preview.webp"
    },
    {
      id: "hypatiaFrontierForkSpear",
      name: "邊境叉矛",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "oneByFour",
      status: "vulnerable",
      image: "素材處理/武器裁切/長柄/正式/sample-04-common-border-fork-spear-preview.webp"
    },
    {
      id: "hypatiaPeasantWarScythe",
      name: "農兵鐮槍",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "hookLeftTopRightFour",
      status: "bleed",
      image: "素材處理/武器裁切/長柄/正式/sample-05-common-peasant-war-scythe-preview.webp"
    },
    {
      id: "hypatiaRusthookFieldScythe",
      name: "鏽鉤田鐮",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "hookLeftTopRightFour",
      status: "bleed",
      cooldownSeconds: 3.8,
      starEffect: "status",
      image: "素材處理/武器裁切/長柄/正式/hypatia-rusthook-field-scythe-preview.webp"
    },
    {
      id: "hypatiaIronHookSpear",
      name: "鐵鉤長槍",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "oneByFour",
      status: "vulnerable",
      image: "素材處理/武器裁切/長柄/正式/sample-06-common-iron-hook-spear-preview.webp"
    },
    {
      id: "hypatiaGuardMiniHalberd",
      name: "衛兵小戟",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "leftTopBladeCenterShaftThreeByFour",
      image: "素材處理/武器裁切/長柄/正式/sample-07-common-guard-small-halberd-preview.webp"
    },
    {
      id: "hypatiaBeastbonePike",
      name: "獸骨尖矛",
      weaponClass: "polearm",
      rarity: "common",
      shapeKey: "oneByFour",
      status: "bleed",
      image: "素材處理/武器裁切/長柄/正式/sample-08-common-bone-tip-spear-preview.webp"
    },
    {
      id: "hypatiaFrostfangTrident",
      name: "霜牙三叉槍",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "forkCenterShaftThreeByFour",
      status: "freeze",
      image: "素材處理/武器裁切/長柄/正式/sample-09-rare-frostfang-trident-preview.webp"
    },
    {
      id: "hypatiaEmberPikeAxe",
      name: "燼火槍斧",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "burn",
      image: "素材處理/武器裁切/長柄/正式/sample-10-rare-ember-partisan-axe-preview.webp"
    },
    {
      id: "hypatiaCinderCleaverPike",
      name: "焦燼裂斧槍",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "burn",
      guardBreak: true,
      cooldownSeconds: 5.0,
      starEffect: "guardBreakChance",
      image: "素材處理/武器裁切/長柄/正式/hypatia-cinder-cleaver-pike-preview.webp"
    },
    {
      id: "hypatiaBogVenomHookGlaive",
      name: "毒沼鉤戟",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "poison",
      image: "素材處理/武器裁切/長柄/正式/sample-11-rare-venom-marsh-hook-halberd-preview.webp"
    },
    {
      id: "hypatiaGraveBillhookGlaive",
      name: "墓鐵鉤鐮戟",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "poison",
      cooldownSeconds: 4.9,
      starEffect: "cooldown",
      image: "素材處理/武器裁切/長柄/正式/hypatia-grave-billhook-glaive-preview.webp"
    },
    {
      id: "hypatiaMoonCrescentHalberd",
      name: "月牙銀刃長戟",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "halberdCenterShaftThreeByFour",
      status: "vulnerable",
      cooldownSeconds: 4.2,
      image: "素材處理/武器裁切/長柄/正式/sample-12-rare-moon-crescent-glaive-preview.webp"
    },
    {
      id: "hypatiaBriarRiftLance",
      name: "荊棘裂槍",
      weaponClass: "polearm",
      rarity: "uncommon",
      shapeKey: "oneByFour",
      status: "bleed",
      image: "素材處理/武器裁切/長柄/正式/sample-13-rare-thorn-rending-spear-preview.webp"
    },
    {
      id: "hypatiaSunwheelJudgmentSpear",
      name: "日輪審判長槍",
      weaponClass: "polearm",
      rarity: "elite",
      shapeKey: "oneByFour",
      guardBreak: true,
      image: "素材處理/武器裁切/長柄/正式/sample-14-elite-sunwheel-judgment-lance-preview.webp"
    },
    {
      id: "hypatiaStyxSoulreaperScythe",
      name: "冥河斷魂戰鐮",
      weaponClass: "polearm",
      rarity: "elite",
      shapeKey: "leftBladeCenterShaftThreeByFour",
      status: "bleed",
      image: "素材處理/武器裁切/長柄/正式/sample-15-elite-styx-soulcleaver-war-scythe-preview.webp"
    },
    {
      id: "hypatiaAshenMoonWarScythe",
      name: "灰月戰鐮",
      weaponClass: "polearm",
      rarity: "elite",
      shapeKey: "leftBladeCenterShaftThreeByFour",
      status: "bleed",
      cooldownSeconds: 5.8,
      starEffect: "attackBuff",
      image: "素材處理/武器裁切/長柄/正式/hypatia-ashen-moon-war-scythe-preview.webp"
    },
    {
      id: "hypatiaIronStuddedClub",
      name: "鐵釘木棍",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "oneByThree",
      image: "素材處理/武器裁切/鈍器/正式/sample-01-common-iron-studded-club-preview.webp"
    },
    {
      id: "hypatiaArmorbreakerWarhammer",
      name: "裂甲戰鎚",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "wideTopHeadCenterShaftThreeByFour",
      status: "vulnerable",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-02-rare-armorbreaker-warhammer-preview.webp"
    },
    {
      id: "hypatiaHolyBellMaul",
      name: "聖鐘巨錘",
      weaponClass: "blunt",
      rarity: "elite",
      shapeKey: "wideHammerCenterShaftThreeByFour",
      status: "paralysis",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-03-elite-holy-bell-maul-preview.webp"
    },
    {
      id: "hypatiaStonemasonSledge",
      name: "石匠鐵槌",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "smallHammerCenterShaftThreeByThree",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-04-common-stonemason-sledge-preview.webp"
    },
    {
      id: "hypatiaBonebreakerMace",
      name: "骨裂狼牙棒",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "oneByThree",
      status: "vulnerable",
      image: "素材處理/武器裁切/鈍器/正式/sample-05-common-bonebreaker-mace-preview.webp"
    },
    {
      id: "hypatiaGuardBaton",
      name: "守衛短棍",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "oneByTwo",
      cooldownSeconds: 3.0,
      image: "素材處理/武器裁切/鈍器/正式/sample-06-common-guard-baton-preview.webp"
    },
    {
      id: "hypatiaMilitiaFlail",
      name: "民兵鏈枷",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "flailRightBallTwoByThree",
      status: "vulnerable",
      image: "素材處理/武器裁切/鈍器/正式/sample-07-common-militia-flail-preview.webp"
    },
    {
      id: "hypatiaStonebreakerMallet",
      name: "裂石木槌",
      weaponClass: "blunt",
      rarity: "common",
      shapeKey: "smallHammerCenterShaftThreeByThree",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-08-common-stonebreaker-mallet-preview.webp"
    },
    {
      id: "hypatiaThundercoreMace",
      name: "雷芯釘頭錘",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "topHeavyCenterShaftThreeByThree",
      status: "paralysis",
      image: "素材處理/武器裁切/鈍器/正式/sample-09-rare-thundercore-mace-preview.webp"
    },
    {
      id: "hypatiaEchoBellHammer",
      name: "回音戰鐘錘",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "topHeavyCenterShaftThreeByThree",
      status: "paralysis",
      image: "素材處理/武器裁切/鈍器/正式/sample-10-rare-echo-bell-hammer-preview.webp"
    },
    {
      id: "hypatiaCogwheelBonecrusher",
      name: "棘輪碎骨槌",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "smallHammerCenterShaftThreeByThree",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-11-rare-cogwheel-bonecrusher-preview.webp"
    },
    {
      id: "hypatiaFrostironShieldbreaker",
      name: "霜鐵破盾錘",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "wideTopHeadCenterShaftThreeByFour",
      status: "freeze",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-12-rare-frostiron-shieldbreaker-preview.webp"
    },
    {
      id: "hypatiaBloodcopperRitualMace",
      name: "血銅祭錘",
      weaponClass: "blunt",
      rarity: "uncommon",
      shapeKey: "smallHammerCenterShaftThreeByThree",
      status: "bleed",
      image: "素材處理/武器裁切/鈍器/正式/sample-13-rare-bloodcopper-ritual-mace-preview.webp"
    },
    {
      id: "hypatiaVoidAnvilStarcrusher",
      name: "虛空鐵砧碎星錘",
      weaponClass: "blunt",
      rarity: "elite",
      shapeKey: "wideTopHeadCenterShaftThreeByFour",
      status: "vulnerable",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-14-elite-void-anvil-starcrusher-preview.webp"
    },
    {
      id: "hypatiaDragonjawMountainquake",
      name: "龍顎震山錘",
      weaponClass: "blunt",
      rarity: "elite",
      shapeKey: "wideHammerCenterShaftThreeByFour",
      status: "paralysis",
      guardBreak: true,
      image: "素材處理/武器裁切/鈍器/正式/sample-15-elite-dragonjaw-mountainquake-preview.webp"
    },
    {
      id: "hypatiaIronRoundBuckler",
      name: "鐵皮圓盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByTwo",
      image: "素材處理/武器裁切/盾牌/正式/sample-01-common-iron-round-buckler-preview.webp"
    },
    {
      id: "hypatiaOakKiteShield",
      name: "橡木鳶盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByThree",
      image: "素材處理/武器裁切/盾牌/正式/sample-02-common-oak-kite-shield-preview.webp"
    },
    {
      id: "hypatiaRustedTowerShield",
      name: "鏽鐵塔盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByFour",
      image: "素材處理/武器裁切/盾牌/正式/sample-03-common-rusted-tower-shield-preview.webp"
    },
    {
      id: "hypatiaHunterBuckler",
      name: "獵兵小圓盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByTwo",
      starTarget: "dagger",
      image: "素材處理/武器裁切/盾牌/正式/sample-04-common-hunter-buckler-preview.webp"
    },
    {
      id: "hypatiaCrackedWoodenShield",
      name: "裂紋木盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByThree",
      image: "素材處理/武器裁切/盾牌/正式/sample-05-common-cracked-wooden-shield-preview.webp"
    },
    {
      id: "hypatiaBandedGuardShield",
      name: "鑲鐵護衛盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByTwo",
      image: "素材處理/武器裁切/盾牌/正式/sample-06-common-banded-guard-shield-preview.webp"
    },
    {
      id: "hypatiaWickerIronRoundShield",
      name: "藤編鐵圈盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByTwo",
      starTarget: "weapon",
      image: "素材處理/武器裁切/盾牌/正式/sample-07-common-wicker-iron-round-shield-preview.webp"
    },
    {
      id: "hypatiaPilgrimIronShield",
      name: "朝聖鐵盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "common",
      shapeKey: "twoByThree",
      image: "素材處理/武器裁切/盾牌/正式/sample-08-common-pilgrim-iron-shield-preview.webp"
    },
    {
      id: "hypatiaRunedAzureKiteShield",
      name: "符文蒼藍鳶盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByThree",
      starTarget: "blade",
      image: "素材處理/武器裁切/盾牌/正式/sample-09-rare-runed-azure-kite-shield-preview.webp"
    },
    {
      id: "hypatiaThornedBlackBuckler",
      name: "荊刺黑鋼小盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByTwo",
      starTarget: "dagger",
      image: "素材處理/武器裁切/盾牌/正式/sample-10-rare-thorned-black-buckler-preview.webp"
    },
    {
      id: "hypatiaFlamewardenHeaterShield",
      name: "焰守騎士盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByThree",
      starTarget: "blunt",
      image: "素材處理/武器裁切/盾牌/正式/sample-11-rare-flamewarden-heater-shield-preview.webp"
    },
    {
      id: "hypatiaFrostlineTowerShield",
      name: "霜線塔盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByFour",
      starTarget: "polearm",
      image: "素材處理/武器裁切/盾牌/正式/sample-12-rare-frostline-tower-shield-preview.webp"
    },
    {
      id: "hypatiaLioncrestWarShield",
      name: "獅徽戰盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByThree",
      starTarget: "weapon",
      image: "素材處理/武器裁切/盾牌/正式/sample-13-rare-lioncrest-war-shield-preview.webp"
    },
    {
      id: "hypatiaCrescentParryShield",
      name: "月牙格擋盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "threeByTwo",
      starTarget: "blade",
      image: "素材處理/武器裁切/盾牌/正式/sample-14-rare-crescent-parry-shield-preview.webp"
    },
    {
      id: "hypatiaBoneboundShield",
      name: "骨縛盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "uncommon",
      shapeKey: "twoByThree",
      starTarget: "dagger",
      image: "素材處理/武器裁切/盾牌/正式/sample-15-rare-bonebound-shield-preview.webp"
    },
    {
      id: "hypatiaDragonboneAegis",
      name: "龍骨聖盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "elite",
      shapeKey: "twoByThree",
      starTarget: "polearm",
      image: "素材處理/武器裁切/盾牌/正式/sample-16-elite-dragonbone-aegis-preview.webp"
    },
    {
      id: "hypatiaSunforgedPaladinShield",
      name: "日鑄聖騎盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "elite",
      shapeKey: "twoByThree",
      starTarget: "shield",
      image: "素材處理/武器裁切/盾牌/正式/sample-17-elite-sunforged-paladin-shield-preview.webp"
    },
    {
      id: "hypatiaVoidmirrorTowerShield",
      name: "虛鏡塔盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "elite",
      shapeKey: "twoByFour",
      starTarget: "item",
      image: "素材處理/武器裁切/盾牌/正式/sample-18-elite-voidmirror-tower-shield-preview.webp"
    },
    {
      id: "hypatiaStormwatchBulwark",
      name: "雷誓壁盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "elite",
      shapeKey: "twoByFour",
      starTarget: "blunt",
      image: "素材處理/武器裁切/盾牌/正式/sample-19-elite-stormwatch-bulwark-preview.webp"
    },
    {
      id: "hypatiaBloodmoonThornAegis",
      name: "血月荊棘盾",
      type: "shield",
      weaponClass: "shield",
      rarity: "elite",
      shapeKey: "twoByThree",
      starTarget: "dagger",
      image: "素材處理/武器裁切/盾牌/正式/sample-20-elite-bloodmoon-thorn-aegis-preview.webp"
    }
  ]);

  const makeHypatiaAccessory = ({
    id,
    name,
    rarity,
    image,
    shapeKey,
    forgeCost,
    effectText,
    effectZones,
    devourExp
  }) => {
    const shape = getHypatiaShape(shapeKey);
    const rarityDef = getHypatiaRarity(rarity);
    return {
      id,
      name,
      type: "accessory",
      weaponClass: "accessory",
      rarity,
      oreTier: rarityDef.oreTier,
      dropTier: "normal",
      dropEligible: true,
      image,
      size: { ...shape.size },
      shape: shape.bodyCoords.map((coord) => ({ ...coord })),
      bodyShape: [...shape.bodyShape],
      bodyCoords: shape.bodyCoords.map((coord) => ({ ...coord })),
      forgeCost: forgeCost || rarityDef.forgeCost,
      cooldown: 0,
      cooldownSeconds: 0,
      damage: 0,
      shield: 0,
      effectText,
      effectZones,
      devourExp: devourExp || rarityDef.devourExp,
      canDevour: true,
      devourExpEligible: true,
      canForge: true,
      forgedItemGivesExp: false,
      specialEffects: []
    };
  };

  Object.assign(window.weaponSystemItemDefs, {
    emeraldSerpentRing: makeHypatiaAccessory({
      id: "emeraldSerpentRing",
      name: "翠毒蛇戒",
      rarity: "uncommon",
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

    wardwallHourglass: makeHypatiaAccessory({
      id: "wardwallHourglass",
      name: "守壁沙漏",
      rarity: "uncommon",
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

    bloodneedleClasp: makeHypatiaAccessory({
      id: "bloodneedleClasp",
      name: "赤脈血針扣",
      rarity: "uncommon",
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

    emberWaxSeal: makeHypatiaAccessory({
      id: "emberWaxSeal",
      name: "餘燼火漆章",
      rarity: "uncommon",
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

    frostbreathSilverBell: makeHypatiaAccessory({
      id: "frostbreathSilverBell",
      name: "霜息銀鈴",
      rarity: "uncommon",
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

    obsidianArmorbreakWedge: makeHypatiaAccessory({
      id: "obsidianArmorbreakWedge",
      name: "裂甲黑曜楔",
      rarity: "uncommon",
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

    galewingFeatherClasp: makeHypatiaAccessory({
      id: "galewingFeatherClasp",
      name: "疾風羽扣",
      rarity: "uncommon",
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

    holywallBadge: makeHypatiaAccessory({
      id: "holywallBadge",
      name: "聖壁徽章",
      rarity: "uncommon",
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

    thunderbindAmberBead: makeHypatiaAccessory({
      id: "thunderbindAmberBead",
      name: "雷縛琥珀珠",
      rarity: "uncommon",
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

    comboSilverRing: makeHypatiaAccessory({
      id: "comboSilverRing",
      name: "連擊銀環",
      rarity: "uncommon",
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

    ironwallChainLink: makeHypatiaAccessory({
      id: "ironwallChainLink",
      name: "鐵壁鏈環",
      rarity: "uncommon",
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

    poisonWhetstone: makeHypatiaAccessory({
      id: "poisonWhetstone",
      name: "毒液磨石",
      rarity: "uncommon",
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

    sevenstarAstrolabe: makeHypatiaAccessory({
      id: "sevenstarAstrolabe",
      name: "七星命盤",
      rarity: "elite",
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

    dragonbloodReliquary: makeHypatiaAccessory({
      id: "dragonbloodReliquary",
      name: "龍血聖匣",
      rarity: "elite",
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

    everfrostMoonMirror: makeHypatiaAccessory({
      id: "everfrostMoonMirror",
      name: "永凍月鏡",
      rarity: "elite",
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

    chaosEyeMedallion: makeHypatiaAccessory({
      id: "chaosEyeMedallion",
      name: "混沌眼徽",
      rarity: "elite",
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

    saintshieldCore: makeHypatiaAccessory({
      id: "saintshieldCore",
      name: "聖盾核心",
      rarity: "elite",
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

    shadowvenomTwinRing: makeHypatiaAccessory({
      id: "shadowvenomTwinRing",
      name: "影毒雙戒",
      rarity: "elite",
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

    timewheelClockworkCore: makeHypatiaAccessory({
      id: "timewheelClockworkCore",
      name: "時輪機芯",
      rarity: "elite",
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

    vowboundGoldChain: makeHypatiaAccessory({
      id: "vowboundGoldChain",
      name: "約誓金鏈",
      rarity: "elite",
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
  });
})();

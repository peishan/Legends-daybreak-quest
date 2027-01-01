/* Aurelune story battles (data). Each entry is one fight tied to a chapter.
   Engine: battle-prototype/engine.js. The party is San and Joel only. */
window.AU_BATTLES = [
  {
    id: "drake", scene: "mountain", enemyKind: "drake", chapter: "ch017",
    kicker: "Chapter 016\u2013017", title: "The Road Ahead \u00B7 Hold On",
    enemyName: "Mountain Drake", enemyLv: "Lv 7", enemyMax: 130,
    introKicker: "Chapter 016 \u00B7 The Road Ahead",
    introTitle: "\u201CSan, watch out!\u201D",
    intro: "Weeks of trials had brought them farther \u2014 then the purple drake dropped onto the snowy pass, wings spread, between them and the crescent-moon arch. The ground is loose. Neither of them could face this alone.",
    introBtn: "Hold on \u2014 begin", skip: true,
    startLog: "The drake lands on the rocks above the pass, gold horns catching the light.",
    prompt: "The drake circles above the pass\u2026",
    xp: 60, gold: 45, extra: null,
    win: {
      log: "The drake shrieks, beats its great wings \u2014 and <strong>flies away</strong> over the peaks. Not killed. Driven off, together.",
      banner: "Driven off!", fx: "flee", wait: 2000,
      kicker: "Chapter 017 \u00B7 Hold On", title: "We had survived.",
      quote: "\u201CWe need shelter.\u201D<br>\u201CLet's make sure it's safe.\u201D",
      text: "The drake is gone over the mountains. Below the pass, a cave mouth glows faintly purple. They catch their breath, then head in.",
      next: "wisps", nextBtn: "Enter the crystal cavern \u2192", breather: 0.7
    }
  },
  {
    id: "wisps", scene: "cavern", enemyKind: "wisps", chapter: "ch018",
    kicker: "Chapter 018", title: "Beyond the Cave Entrance",
    enemyName: "Crystal Wisps", enemyLv: "Lv 6", enemyMax: 95,
    introKicker: "Chapter 018 \u00B7 Beyond the Cave Entrance",
    introTitle: "\u201CNot empty.\u201D",
    intro: "The mountain had offered them shelter \u2014 a crystal cavern, an underground lake, and flame-like wisps drifting between the purple and blue crystals, yellow eyes glowing. Clear the cavern together, then rest.",
    introBtn: "Stand together", skip: false,
    startLog: "Wisps drift up from the lake, iridescent and watching.",
    prompt: "The wisps are watching\u2026",
    xp: 50, gold: 35, extra: "Crystal shard",
    win: {
      log: "The last wisp unravels into sparks over the lake. <strong>Together, they cleared the cavern.</strong>",
      fx: "dissolve", burst: true, wait: 1400,
      campfire: true,
      campPrompt: "The cavern is quiet now.", campHint: "Crystals, lake-light, and a small warm fire.",
      campLog: "They sit by the fire \u2014 lilac capelet and burgundy cloak steaming dry, the cavern quiet around them.",
      kicker: "Chapter 018 \u00B7 The Campfire", title: "By the campfire",
      quote: "\u201CI thought I was going to lose you.\u201D<br>\u201CSo did I.\u201D",
      text: "Together, they cleared the cavern. Crystals glow soft purple and blue \u2014 nobody has to hold on quite so tight."
    }
  },
  {
    id: "wolf", scene: "forest", enemyKind: "wolf", enemyImg: "assets/enemy-wolf.png", chapter: "ch012",
    kicker: "Chapter 012", title: "Beyond the Gates",
    enemyName: "Shadow Wolf", enemyLv: "Lv 2", enemyMax: 55,
    introKicker: "Chapter 012 \u00B7 Beyond the Gates",
    introTitle: "\u201CStay together.\u201D",
    intro: "Something has crossed the trail. Training on the first expedition was for this.",
    introBtn: "Stand together", skip: false,
    startLog: "A wolf steps onto the trail, eyes glowing.",
    prompt: "The wolf circles\u2026",
    xp: 25, gold: 20, extra: null,
    win: {
      log: "The wolf turns and <strong>runs off</strong> into the trees. Driven off, together.",
      fx: "flee", wait: 1400,
      kicker: "Chapter 012 \u00B7 Beyond the Gates", title: "Our training had paid off.",
      quote: "\u201CStay together.\u201D",
      text: "The trail is clear again."
    },
    ai: { basic: { log: "The wolf lunges, snapping!", name: "Wolf bite", dmg: [3, 6] } }
  },
  {
    id: "golem", scene: "ruins", enemyKind: "golem", enemyImg: "assets/enemy-golem.png", chapter: "ch025",
    kicker: "Chapter 025", title: "Guardian of the Ruins",
    enemyName: "Ruin Guardian", enemyLv: "Lv 5", enemyMax: 120,
    introKicker: "Chapter 025 \u00B7 Guardian of the Ruins",
    introTitle: "\u201CWatch out!\u201D",
    intro: "The ruins had a guardian. The crystal is its source of power.",
    introBtn: "Face the guardian", skip: false,
    startLog: "A stone guardian rises among the ruins, a green crystal set in its chest.",
    prompt: "The guardian looms\u2026",
    xp: 55, gold: 40, extra: null,
    win: {
      log: "The green crystal dims and the guardian <strong>sinks to the ground</strong>.",
      fx: "dissolve", wait: 1400,
      kicker: "Chapter 025 \u00B7 Guardian of the Ruins", title: "That was teamwork.",
      quote: "\u201CThat was teamwork.\u201D<br>\u201CNicely done.\u201D",
      text: "The ruins are still."
    },
    ai: { basic: { log: "The guardian swings a stone fist!", name: "Stone fist", dmg: [8, 12] }, heavy: { chance: 0.22, log: "The guardian slams the ground!", name: "Ground slam", dmg: [12, 17] }, special: { chance: 0.25, bolt: "stone", log: "Stone shards fly from the guardian\u2019s arms!", name: "Stone shards", dmg: [4, 8] } }
  },
  {
    id: "crab", scene: "coast", enemyKind: "crab", enemyImg: "assets/enemy-crab.png", chapter: "ch029",
    kicker: "Chapter 029", title: "Coastal Expedition",
    enemyName: "Tide Crab", enemyLv: "Lv 6", enemyMax: 110,
    introKicker: "Chapter 029 \u00B7 Coastal Expedition",
    introTitle: "\u201CWatch the water!\u201D",
    intro: "The next trial took them to the coast. \u201CClear the dock first!\u201D",
    introBtn: "Guard the dock", skip: false,
    startLog: "A giant crab rises out of the water beside the dock.",
    prompt: "The crab looms over the dock\u2026",
    xp: 50, gold: 40, extra: null,
    win: {
      log: "The crab slips back beneath the waves. <strong>The shore is safe.</strong>",
      fx: "flee", wait: 1400,
      kicker: "Chapter 029 \u00B7 Coastal Expedition", title: "Together, we made the shore safe again.",
      quote: "\u201CJoel, now!\u201D",
      text: "The dock is clear."
    },
    ai: { basic: { log: "The crab snaps its great claw!", name: "Claw snap", dmg: [7, 11] }, special: { chance: 0.3, bolt: "water", log: "A wave crashes over the dock!", name: "Tidal wave", dmg: [4, 8] } }
  },
  {
    id: "guardian", scene: "highlands", enemyKind: "guardian", enemyImg: "assets/enemy-guardian.png", chapter: "ch036",
    kicker: "Chapter 036", title: "The Mountain Guardian",
    enemyName: "Mountain Guardian", enemyLv: "Lv 7", enemyMax: 150,
    introKicker: "Chapter 036 \u00B7 The Mountain Guardian",
    introTitle: "\u201CA guardian!\u201D",
    intro: "The old stones were not as silent as they seemed. \u201CStay behind me.\u201D",
    introBtn: "Together, then", skip: false,
    startLog: "The runes on the old stones light up as the guardian wakes.",
    prompt: "The guardian stirs\u2026",
    xp: 65, gold: 50, extra: null,
    win: {
      log: "The runes go dark and the guardian <strong>crumbles</strong>.",
      fx: "dissolve", wait: 1400,
      kicker: "Chapter 036 \u00B7 The Mountain Guardian", title: "Together, then.",
      quote: "\u201CTogether, then.\u201D",
      text: "The stones are silent again."
    },
    ai: { basic: { log: "The guardian brings its fist down!", name: "Rune fist", dmg: [9, 13] }, heavy: { chance: 0.2, log: "The guardian sweeps its arm across the ground!", name: "Stone sweep", dmg: [13, 17] }, special: { chance: 0.28, bolt: "stone", log: "Rune light flares and stone shards burst outward!", name: "Rune burst", dmg: [5, 9] } }
  },
  {
    id: "shadowwisps", scene: "forest", enemyKind: "shadowwisps", enemyImg: "assets/enemy-shadowwisps.png", chapter: "ch054",
    kicker: "Chapter 054", title: "The Northern Road",
    enemyName: "Shadow Wisps", enemyLv: "Elite \u00B7 Lv 8", enemyMax: 140,
    introKicker: "Chapter 054 \u00B7 The Northern Road",
    introTitle: "\u201CStay behind me.\u201D",
    intro: "\u201CSomething has been frightening the caravans.\u201D The next commission was Joel\u2019s to lead.",
    introBtn: "Clear the road", skip: false,
    startLog: "Dark wisps drift out of the trees beside the road, eyes glowing.",
    prompt: "The wisps gather over the road\u2026",
    xp: 70, gold: 50, extra: null,
    win: {
      log: "The wisps scatter into the trees. <strong>The road is clear.</strong>",
      banner: "Road clear!", fx: "dissolve", wait: 1400,
      kicker: "Chapter 054 \u00B7 The Northern Road", title: "Road clear.",
      quote: "\u201CI\u2019ll cover the caravan.\u201D<br>\u201CRoad clear.\u201D",
      text: "The caravan rolls on."
    },
    ai: { basic: { log: "A shadow wisp darts in, dark flame trailing!", name: "Shadow flame", dmg: [9, 14] }, heavy: { chance: 0.2, log: "A wisp dives, trailing dark flame!", name: "Shadow dive", dmg: [13, 18] }, special: { chance: 0.3, bolt: "shadow", log: "The wisps flare together!", name: "Shadow flare", dmg: [5, 9] } }
  },
  {
    id: "bramble", scene: "forestroad", enemyKind: "bramble", enemyImg: "assets/enemy-bramble-beast.png", chapter: "ch073",
    kicker: "Chapter 073", title: "The Guardian\u2019s Resolve",
    enemyName: "Bramble Beast", enemyLv: "Elite \u00B7 Lv 9", enemyMax: 160,
    introKicker: "Chapter 073 \u00B7 The Guardian\u2019s Resolve",
    introTitle: "\u201CStay behind me!\u201D",
    intro: "\u201CKeep the people and supplies safe.\u201D \u201CWe\u2019ll handle the threat.\u201D",
    introBtn: "Protect the road", skip: false,
    startLog: "A bramble-wrapped stone beast blocks the supply road, violet eyes glowing.",
    prompt: "The beast blocks the road\u2026",
    xp: 75, gold: 55, extra: null,
    win: {
      log: "The beast is <strong>driven back</strong> into the trees.",
      banner: "Driven back!", fx: "flee", wait: 1800,
      kicker: "Chapter 073 \u00B7 The Guardian\u2019s Resolve", title: "The threat was driven back.",
      quote: "\u201CTogether, Joel!\u201D<br>\u201CYou kept everyone safe.\u201D",
      text: "The Guardian had earned their respect."
    },
    ai: { basic: { log: "The bramble beast swipes with a stone claw!", name: "Stone claw", dmg: [10, 15] }, heavy: { chance: 0.2, log: "The beast lunges, thorned vines lashing out!", name: "Bramble lash", dmg: [14, 19] }, special: { chance: 0.28, bolt: "stone", log: "Thorns and stone shards burst from the beast!", name: "Thorn burst", dmg: [5, 9] } }
  }
];

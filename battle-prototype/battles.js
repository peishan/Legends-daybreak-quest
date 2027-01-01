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
  }
];

/* Aurelune Journey — standalone-game systems.
   Loaded before app.js; defines new names only (nothing here overrides app.js).
   Old lifestyle fields stay in the save untouched; they are simply no longer shown or rewarded. */

/* ---- save safety: one-time snapshot before the first Aurelune-era load ---- */
function auSnapshotLegacySave() {
  try {
    const raw = localStorage.getItem("legends-save");
    if (!raw || localStorage.getItem("aurelune-pre-v2-save")) return;
    let s = null; try { s = JSON.parse(raw); } catch (e) {}
    if (s && s.schema >= 2) return;
    localStorage.setItem("aurelune-pre-v2-save", raw);
  } catch (e) {}
}
auSnapshotLegacySave();

/* ---- lifestyle achievements are hidden (progress/claims in the save are kept) ---- */
const AU_HIDDEN_ACH = /^ach_(meals|kcal|everymeal|water|sleep|work|weigh|comeback|boss\d|aura|ketostreak|rank3)/;
function auHideLifestyleAchievements() {
  for (let i = ACHIEVEMENTS.length - 1; i >= 0; i--) if (AU_HIDDEN_ACH.test(ACHIEVEMENTS[i].id)) ACHIEVEMENTS.splice(i, 1);
}

/* ---- Tavern: a gold shop (no food logging) ---- */
const AU_TAVERN_MEALS = [
  { id: "stew",  icon: "🍲", name: "Hearty Stew",   price: 20, hp: 0.5, mp: 0,   note: "Restores half your HP" },
  { id: "tea",   icon: "🍵", name: "Moonpetal Tea", price: 20, hp: 0,   mp: 0.5, note: "Restores half your MP" },
  { id: "feast", icon: "🍖", name: "Traveller's Feast", price: 55, hp: 1, mp: 1,  note: "Fully restores HP and MP" },
];
function auMealPrice(m) { return Math.max(5, Math.round(m.price * (1 - (typeof reputationDiscount === "function" ? reputationDiscount() : 0)))); }
function buyTavernMeal(id) {
  const m = AU_TAVERN_MEALS.find(x => x.id === id); if (!m) return;
  const price = auMealPrice(m);
  if (state.player.gold < price) return;
  state.player.gold -= price;
  state.player.hp = Math.min(maxHp(), state.player.hp + Math.round(maxHp() * m.hp));
  state.player.mp = Math.min(state.player.maxMp, state.player.mp + Math.round(state.player.maxMp * m.mp));
  save(); render(); showToast(`${m.icon} ${m.name} — ${m.note.toLowerCase()}.`);
}
function renderTavernShopModal() {
  if (!ui.showTavern) return "";
  const gold = state.player.gold;
  const meals = AU_TAVERN_MEALS.map(m => { const p = auMealPrice(m), ok = gold >= p; return `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid ${C.creamDeep}">
      <span style="font-size:24px">${m.icon}</span>
      <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">${m.name}</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${m.note}</p></div>
      <button data-act="buyTavernMeal" data-arg="${m.id}" ${ok ? "" : "disabled"} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${ok ? C.mageDeep : C.creamDeep};color:${ok ? "white" : C.inkSoft}">${p}g</button>
    </div>`; }).join("");
  const potions = MIMI_STOCK.map(s => { const r = RECIPES.find(x => x.id === s.id); if (!r) return ""; const p = Math.round(s.price * (1 - reputationDiscount())), ok = gold >= p; return `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid ${C.creamDeep}">
      <span style="font-size:24px">${r.icon}</span>
      <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">${r.name}</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${r.effect} · you have ${state.potions[s.id] || 0}</p></div>
      <button data-act="buyFromMimi" data-arg="${s.id}" ${ok ? "" : "disabled"} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${ok ? C.mageDeep : C.creamDeep};color:${ok ? "white" : C.inkSoft}">${p}g</button>
    </div>`; }).join("");
  return `<div style="position:fixed;inset:0;z-index:60;background:rgba(10,12,30,.6);display:flex;align-items:flex-end;justify-content:center" data-act="closeTavern">
    <div onclick="event.stopPropagation()" style="width:100%;max-width:520px;max-height:85vh;overflow:auto;background:${C.card};border-radius:24px 24px 0 0;padding:18px 18px 28px">
      <div style="display:flex;align-items:center;margin-bottom:6px"><h2 class="disp" style="flex:1;font-weight:700;font-size:18px;margin:0">🍺 The Tavern</h2><span style="font-size:13px;font-weight:800">🪙 ${gold}</span><button data-act="closeTavern" style="margin-left:12px;font-size:18px;color:${C.inkSoft}">✕</button></div>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 8px">Warm food and fair prices. Spend what you've earned on the road.</p>
      ${meals}${potions}
    </div></div>`;
}

/* =====================================================================
   The Choosing — aptitude trials.
   Trials only READ existing counters (skirmishes, zones, crafting, bosses,
   expeditions, raids, bonds, party). Two small counters (training, coop) are
   bumped by hooks in claimFocusReward / claimCall. Rewards are paid by the
   chapter a trial belongs to, once (state.chapters.done), so nothing re-awards.
   ===================================================================== */
const AU_APTITUDES = {
  magic: "Magical", martial: "Martial", coop: "Cooperation", explore: "Exploration",
  resource: "Resourcefulness", diplomacy: "Diplomacy", lead: "Leadership",
};
const AU_COOP_CATCHUP = 5;
function auChoosing() {
  if (!state.choosing || typeof state.choosing !== "object") state.choosing = {};
  if (!state.choosing.counters) state.choosing.counters = { training: 0, coop: 0 };
  const cn = state.choosing.counters;
  if (typeof cn.coopCatchup !== "number") {   // one-time small catch-up for skirmish/expedition wins made before those counted
    const lifetime = (state.skirmishCount || 0) + (state.expeditionsCompleted || 0);
    cn.coopCatchup = Math.min(AU_COOP_CATCHUP, lifetime);
    cn.coop = (cn.coop || 0) + cn.coopCatchup;
  }
  return state.choosing;
}
function auNote(kind) { const c = auChoosing().counters; c[kind] = (c[kind] || 0) + 1; }
const auZonesVisited = () => Object.keys(state.locations || {}).filter(k => state.locations[k]).length;
const auEquippedCount = () => Object.values(state.equipment || {}).filter(Boolean).length;
const auBonded = () => Object.values(state.affinity || {}).filter(v => v > 0).length;
const AU_TRIALS = {
  t01: { apt: "martial",  name: "First Blood",       text: "Win 5 Skirmishes",                 goal: 5,  calc: () => state.totalCheckIns || 0 },
  t02: { apt: "explore",  name: "Beyond the Camp",   text: "Visit 3 locations",                goal: 3,  calc: auZonesVisited },
  t03: { apt: "resource", name: "Make Do",           text: "Craft 3 items at the Forge",       goal: 3,  calc: () => state.craftCount || 0 },
  t04: { apt: "magic",    name: "Amethyst Spark",    text: "Reach Level 5",                    goal: 5,  calc: () => state.player.level },
  t05: { apt: "coop",     name: "Two by Two",        text: "Have 2 companions in your party",  goal: 2,  calc: () => (state.activeParty || []).length },
  t06: { apt: "diplomacy",name: "Common Ground",     text: "Build a bond with 2 companions",   goal: 2,  calc: auBonded },
  t07: { apt: "lead",     name: "Lead the Way",      text: "Complete an Expedition",           goal: 1,  calc: () => state.expeditionsCompleted || 0 },
  t08: { apt: "martial",  name: "Face the Shadow",   text: "Defeat a boss",                    goal: 1,  calc: () => state.bossesDefeated || 0 },
  t09: { apt: "explore",  name: "Wider Roads",       text: "Visit 6 locations",                goal: 6,  calc: auZonesVisited },
  t10: { apt: "coop",     name: "Shield Wall",       text: "Complete a Raid",                  goal: 1,  calc: () => state.raidsCompleted || 0 },
  // Arc II — wired to the existing Focus/equipment, expedition and combat hooks
  t11: { apt: "magic",    name: "Focus & Gear",      text: "Equip a crafted item and win a Skirmish", goal: 2,
         calc: () => Math.min(1, (auChoosing().counters.training || 0) + (state.totalCheckIns || 0)) + Math.min(1, auEquippedCount()) },
  t12: { apt: "coop",     name: "Out the Gates",     text: "Complete an Expedition and win a fight with 2+ companions", goal: 2,
         calc: () => Math.min(1, state.expeditionsCompleted || 0) + Math.min(1, Math.max(0, (auChoosing().counters.coop || 0) - (auChoosing().counters.coopExp || 0))) },
  t13: { apt: "lead",     name: "Return and Claim",  text: "Complete an Expedition and open a Daily Journey Chest", goal: 2,
         calc: () => Math.min(1, state.expeditionsCompleted || 0) + Math.min(1, (typeof treasureEnsure === "function" ? treasureEnsure().total : 0) || 0) },
  t14: { apt: "resource", name: "Supplies for All",  text: "Craft 5 items at the Forge",           goal: 5,  calc: () => state.craftCount || 0 },
  t15: { apt: "diplomacy",name: "Fair Dealing",      text: "Open 2 Daily Journey Chests",          goal: 2,  calc: () => (typeof treasureEnsure === "function" ? treasureEnsure().total : 0) || 0 },
  t16: { apt: "martial",  name: "Hold the Line",     text: "Defeat 2 bosses",                      goal: 2,  calc: () => state.bossesDefeated || 0 },
  t17: { apt: "coop",     name: "Hold On",           text: "Win the fight on the mountain pass",   goal: 1,  calc: () => (auBattleWon("drake") || auChapterIsDone("ch017")) ? 1 : 0 },
  t18: { apt: "martial",  name: "Clear the Cavern",  text: "Win the fight in the crystal cavern",  goal: 1,  calc: () => (auBattleWon("wisps") || auChapterIsDone("ch018")) ? 1 : 0 },
  t19: { apt: "diplomacy",name: "Closer Bonds",      text: "Build a bond with 3 companions",       goal: 3,  calc: auBonded },
  t20: { apt: "lead",     name: "Onward",            text: "Complete 3 Expeditions",               goal: 3,  calc: () => state.expeditionsCompleted || 0 },
  t21: { apt: "explore",  name: "A Wider Map",       text: "Visit 10 locations",                   goal: 10, calc: auZonesVisited },
  t22: { apt: "resource", name: "Fill the Stores",   text: "Craft 10 items at the Forge",          goal: 10, calc: () => state.craftCount || 0 },
  t23: { apt: "diplomacy",name: "Shared Burdens",    text: "Build a bond with 4 companions",       goal: 4,  calc: auBonded },
  t24: { apt: "explore",  name: "Off the Trail",     text: "Visit 12 locations",                   goal: 12, calc: auZonesVisited },
  t25: { apt: "martial", name: "Break the Guardian", text: "Win the fight against the ruin guardian", goal: 1,  calc: () => (auBattleWon("golem") || auChapterIsDone("ch025")) ? 1 : 0 },
  t26: { apt: "resource", name: "Make the Most",     text: "Refine 3 materials",                   goal: 3,  calc: () => state.refineCount || 0 },
  t27: { apt: "diplomacy",name: "New Faces",         text: "Build a bond with 5 companions",       goal: 5,  calc: auBonded },
  t28: { apt: "magic",    name: "Different Gifts",   text: "Equip 3 items",                        goal: 3,  calc: auEquippedCount },
  t29: { apt: "lead", name: "Shore Watch", text: "Win the fight at the coastal dock", goal: 1,  calc: () => (auBattleWon("crab") || auChapterIsDone("ch029")) ? 1 : 0 },
  t30: { apt: "explore",  name: "Towards the Unknown", text: "Visit 14 locations",                 goal: 14, calc: auZonesVisited },
  t31: { apt: "resource", name: "Road-Ready",        text: "Craft 12 items at the Forge",          goal: 12, calc: () => state.craftCount || 0 },
  t32: { apt: "explore",  name: "A Curious Sound",   text: "Reach Level 10",                       goal: 10, calc: () => state.player.level },
  t33: { apt: "diplomacy",name: "A Little Trust",    text: "Play with Soel 3 times",               goal: 3,  calc: () => auChoosing().counters.soel || 0 },
  t34: { apt: "diplomacy",name: "A Collar for Soel", text: "Craft a trinket for Soel",             goal: 1,  calc: () => (state.familiarTrinket ? 1 : 0) + Object.values(state.familiarTrinketOwned || {}).reduce((a, b) => a + b, 0) },
  t35: { apt: "explore",  name: "A Family of Three", text: "Complete 6 Expeditions",               goal: 6,  calc: () => state.expeditionsCompleted || 0 },
  t36: { apt: "martial", name: "Guardian of the Stones", text: "Win the fight against the mountain guardian", goal: 1,  calc: () => (auBattleWon("guardian") || auChapterIsDone("ch036")) ? 1 : 0 },
  t37: { apt: "coop",     name: "Strength in Harmony", text: "Win 25 fights with 2+ companions",   goal: 25, calc: () => auChoosing().counters.coop || 0 },
  t38: { apt: "resource", name: "Lend a Hand",       text: "Craft 15 items at the Forge",          goal: 15, calc: () => state.craftCount || 0 },
  t39: { apt: "diplomacy",name: "The Gathering",     text: "Build a bond with 6 companions",       goal: 6,  calc: auBonded },
  t40: { apt: "martial",  name: "Final Preparations",text: "Win 40 Skirmishes",                    goal: 40, calc: () => state.totalCheckIns || 0 },
  t41: { apt: "lead",     name: "The Final Choosing",text: "Complete 8 Expeditions",               goal: 8,  calc: () => state.expeditionsCompleted || 0 },
  t42: { apt: "lead",     name: "Names Called",      text: "Complete 10 Expeditions",              goal: 10, calc: () => state.expeditionsCompleted || 0 },
  t43: { apt: "resource", name: "Steady Hands",      text: "Craft 20 items at the Forge",          goal: 20, calc: () => state.craftCount || 0 },
  t44: { apt: "martial",  name: "Held Ground",       text: "Defeat 8 bosses",                      goal: 8,  calc: () => state.bossesDefeated || 0 },
  t45: { apt: "martial",  name: "A Place to Begin",  text: "Win 60 Skirmishes",                    goal: 60, calc: () => state.totalCheckIns || 0 },
  t46: { apt: "coop",     name: "Going Together",    text: "Win 40 fights with 2+ companions",     goal: 40, calc: () => auChoosing().counters.coop || 0 },
  t47: { apt: "explore",  name: "With the People",   text: "Visit 20 locations",                   goal: 20, calc: auZonesVisited },
  t48: { apt: "lead",     name: "Separate Roads",    text: "Complete 12 Expeditions",              goal: 12, calc: () => state.expeditionsCompleted || 0 },
  t49: { apt: "resource", name: "Ready the Realm",   text: "Craft 25 items at the Forge",          goal: 25, calc: () => state.craftCount || 0 },
  t50: { apt: "martial",  name: "Worthy of the Crown", text: "Defeat 10 bosses",                   goal: 10, calc: () => state.bossesDefeated || 0 },
  t51: { apt: "resource", name: "Make It Ours",      text: "Equip 5 pieces of gear",               goal: 5,  calc: () => auEquippedCount() },
  t52: { apt: "explore",  name: "Beyond the Palace",  text: "Visit 22 locations",                  goal: 22, calc: auZonesVisited },
  t53: { apt: "resource", name: "Stone and Timber",  text: "Complete 3 supply commissions",        goal: 3,  calc: () => (typeof auRealmCount === "function" ? auRealmCount("supply") : 0) + (auChapterIsDone("ch053") ? 3 : 0) },
  t54: { apt: "coop",     name: "Road Clear",        text: "Win the fight on the Northern Road", goal: 1, calc: () => (auBattleWon("shadowwisps") || auChapterIsDone("ch054")) ? 1 : 0 },
  t55: { apt: "resource", name: "Every Coin",        text: "Complete 6 commissions for the crown", goal: 6,  calc: () => auChapterIsDone("ch055") ? 6 : (typeof auRealm === "function" ? Object.values(auRealm().done).reduce((a, b) => a + b, 0) : 0) },
  t57: { apt: "diplomacy",name: "A Law for Everyone", text: "Give 200 gold to the royal treasury", goal: 200, calc: () => auChapterIsDone("ch057") ? 200 : (typeof auRealm === "function" ? Math.min(200, auRealm().given || 0) : 0) },
  t73: { apt: "coop",     name: "The Guardian\u2019s Resolve", text: "Win the fight on the supply road", goal: 1, calc: () => (auBattleWon("bramble") || auChapterIsDone("ch073")) ? 1 : 0 },
};
function auTrialProgress(id) { const t = AU_TRIALS[id]; if (!t) return [0, 0]; return [Math.min(t.goal, t.calc()), t.goal]; }
function auTrialDone(id) { const p = auTrialProgress(id); return p[1] > 0 && p[0] >= p[1]; }
/* aptitude score = trials passed; a path is "qualified" once any trial in it is passed.
   Kingdom matching is deliberately NOT mapped yet (needs the kingdom list). */
function auAptitudeScores() {
  const sc = {}; Object.keys(AU_APTITUDES).forEach(k => sc[k] = 0);
  Object.keys(AU_TRIALS).forEach(id => { if (auTrialDone(id)) sc[AU_TRIALS[id].apt]++; });
  return sc;
}
const AU_KINGDOM_MATCH = {};   // aptitude -> [kingdom ids]; filled in when kingdoms are defined
function auChoosingCardHtml() {
  const sc = auAptitudeScores();
  const chips = Object.keys(AU_APTITUDES).map(k => `<span style="font-size:10.5px;padding:4px 10px;border-radius:9999px;background:${sc[k] ? C.mageSoft : C.creamDeep};color:${sc[k] ? C.mageDeep : C.inkSoft};font-weight:700">${AU_APTITUDES[k]} ${sc[k]}</span>`).join("");
  return `<div style="padding:12px 14px;border-radius:14px;background:${C.creamDeep};margin-bottom:12px">
    <p class="disp" style="font-weight:700;font-size:13px;margin:0 0 2px">The Choosing</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 8px">Every trial you pass shows where you shine. No one wins alone — different aptitudes open different paths.</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${chips}</div></div>`;
}

/* =====================================================================
   PREPARED, NOT ACTIVE — nothing below is shown or reachable in the UI.
   ===================================================================== */
/* Royal progression stays locked: no royal title is ever returned for San or Joel. */
function auRoyalTitle(/* id */) { return null; }
const AU_ROYAL_PLAN = {
  san:  ["Adventurer", "(locked) Queen — after Aurelune's assignment"],
  joel: ["Adventurer", "(locked) Protector → Consort → equal Sovereign King, via his own achievements"],
};
const AU_REALM = {   // roles only; no story text
  family:  ["san", "joel", "aisyah", "mezstorm", "eliz", "senedra", "zaki", "soel"],   // internal ids unchanged
  later:   ["atejoy"],                                                                 // joins later
  notes:   { mezstorm: "No male transformation.", soel: "Passive familiar: luck and danger detection." },
  sovereigns: { lewis: { advisor: "jonathan" }, mimi: {} },
  others:  { aisy: "financial administration (distinct from Aisyah)", jorvin: "independent arcane tinkerer", zul: "logistics officer, licensed inter-kingdom courier" },
};
/* Optional commissions / trade / supply deliveries. Empty until quests are written.
   Level gates are ALWAYS enforced — a courier licence (Zul) never bypasses them. */
const AU_COMMISSIONS = [];   // { id, giver, kind:"commission"|"trade"|"supply", minLevel, needs:{}, reward:{} }
function auCommissionAvailable(c) { return !!c && state.player.level >= (c.minLevel || 1); }
const AU_STRONGHOLD_NEXT = ["settlement", "palace", "treasury", "trade routes", "population & prosperity", "diplomatic relations", "Royal Conclave"];
const AU_DECREES = [   // reserved for after ascension; each needs its own council interaction + quest + implementation objective
  "Dissolution of Vows", "Equal Recognition of Children", "Fair Labour", "Freedom of Trade", "Mutual Defence", "Arcane Education",
].map(name => ({ name, unlocked: false }));

/* Soel's story beats (comic only). Gameplay unlock stays at Lv 10 so existing saves keep him; these chapter ids are
   hooks for the story: he is met in ch032 and officially adopted in ch034. Existing familiar mechanics (+1 Luck to-hit,
   +2 trap sense, Collar, Silver Bell, play) are unchanged; extra Aurelune abilities are deferred until dungeon mechanics need them. */
const AU_SOEL_STORY = { met: "ch032", adopted: "ch034" };

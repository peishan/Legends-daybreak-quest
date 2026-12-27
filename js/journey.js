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

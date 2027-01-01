/* =====================================================================
   Caelora world catalogue + Inter-Kingdom Commission Board.
   - The Board is INVISIBLE until the story milestone "administration" is reached.
   - Milestones are central hooks (AU_MILESTONES). A hook with chapter:null is inactive;
     when a story chapter is installed, set its id here (or call auSetMilestone from that chapter).
   - Ruler/requester names stay hidden until that character is marked introduced.
   - Nothing here creates currencies: rewards use existing gold / XP / materials / reputation / potions.
   ===================================================================== */
const AU_MILESTONES = {
  queen:          { chapter: "ch050" },   // San crowned
  palace:         { chapter: "ch051" },   // Kingdom of Aurelune hub
  administration: { chapter: "ch052" },   // opens the Royal Commission Board
  treasury:       { chapter: "ch055" },   // opens the Royal Treasury page
  decree:         { chapter: "ch057" },   // reserved: first decree
  reunion:        { chapter: null },   // planned Arc VII
  equalKing:      { chapter: null },   // planned Arc VIII
  alliances:      { chapter: null },   // planned Arc IX
};
function auCaelora() {
  if (!state.caelora || typeof state.caelora !== "object") state.caelora = {};
  const c = state.caelora;
  ["milestones", "discovered", "introduced", "affinity"].forEach(k => { if (!c[k] || typeof c[k] !== "object") c[k] = {}; });
  return c;
}
function auMilestoneReached(key) {
  const m = AU_MILESTONES[key]; if (!m) return false;
  if (auCaelora().milestones[key]) return true;
  return !!(m.chapter && state.chapters && state.chapters.done && state.chapters.done[m.chapter]);
}
function auSetMilestone(key) { if (AU_MILESTONES[key]) { auCaelora().milestones[key] = Date.now(); save(); } }   // story hook
function auDiscoverKingdom(id) { auCaelora().discovered[id] = true; save(); }                                   // story hook
function auIntroduce(charId) { auCaelora().introduced[charId] = true; save(); }                               // story hook

/* Working world names. Territories are data only; rulers are never rendered on locked/unintroduced cards. */
const AU_KINGDOMS = [
  { id: "aurelune",   name: "Aurelune",   identity: "Discovery, creation, exploration, freedom and innovation", role: "home" },
  { id: "beraval",    name: "Beraval",    identity: "Commerce and administration",                              role: "former" },
  { id: "sengara",    name: "Sengara",    identity: "Trade, industry and logistics",                            role: "former" },
  { id: "islara",     name: "Islara",     identity: "Overseas island kingdom",                                  role: "former" },
  { id: "valtheris",  name: "Valtheris",  identity: "Imperial governance, infrastructure and organisation",     role: "ally", ruler: "lewis", advisor: "jonathan" },
  { id: "liorenne",   name: "Liorenne",   identity: "Wisdom, divination, scholarship and healing",              role: "ally", ruler: "mimi" },
  { id: "astravelle", name: "Astravelle", identity: "Arcane engineering, experimentation and invention",        role: "ally", ruler: "renn" },
  { id: "sylvarenth", name: "Sylvarenth", identity: "Ancient knowledge, archives and historical magic",         role: "ally", ruler: "erynn" },
];
const AU_CHAR_NAMES = { lewis: "Lewis", mimi: "Mimi", renn: "Renn", erynn: "Erynn", jonathan: "Jonathan" };
const auKingdom = id => AU_KINGDOMS.find(k => k.id === id);
function auRequesterName(k) {
  const kd = auKingdom(k);
  return kd && kd.ruler && auCaelora().introduced[kd.ruler] ? AU_CHAR_NAMES[kd.ruler] : `An envoy of ${kd ? kd.name : "an ally"}`;
}
const auAllyKnown = id => { const k = auKingdom(id); return !!(k && k.role === "ally" && auCaelora().discovered[id]); };

const AU_AFFINITY_MAX = 100;
const auAffinity = id => auCaelora().affinity[id] || 0;
function auAddAffinity(id, n) { const a = auCaelora().affinity; a[id] = Math.min(AU_AFFINITY_MAX, (a[id] || 0) + n); }

/* Supported now: supply, expedition, emergency, trade. Scaffolded (enabled:false, never shown): research, diplomacy, joint. */
const AU_COMM_TEMPLATES = [
  { id: "astra_shards",  kingdom: "astravelle", cat: "supply", minLevel: 5, title: "Focus Crystal Stock",
    text: "Experimental focuses need raw Ember Shards.", needs: { "Ember Shard": 6 }, reward: { gold: 40, xp: 20, rep: 1, aff: 3 } },
  { id: "astra_cores",   kingdom: "astravelle", cat: "supply", minLevel: 15, minAff: 6, title: "Prototype Components",
    text: "Refined Ember Cores for field-test prototypes.", needs: { "Ember Core": 2 }, reward: { gold: 45, materials: { "Starlight Thread": 3 }, aff: 4 } },
  { id: "val_logistics", kingdom: "valtheris", cat: "supply", minLevel: 5, title: "Outpost Supplies",
    text: "Silver Dust for outpost repairs along the roads.", needs: { "Silver Dust": 8 }, reward: { gold: 50, rep: 2, aff: 3 } },
  { id: "val_trade",     kingdom: "valtheris", cat: "trade", minLevel: 8, title: "Surplus Exchange",
    text: "Trade your surplus Slime Gel for refined stock.", needs: { "Slime Gel": 10 }, reward: { materials: { "Silver Ingot": 3 }, aff: 2 } },
  { id: "sylva_survey",  kingdom: "sylvarenth", cat: "expedition", minLevel: 10, title: "Archive Survey",
    text: "Complete an Expedition to survey the roads for the archivists.", goal: 1, counter: "expeditionsCompleted", reward: { gold: 40, xp: 70, aff: 4 } },
  { id: "lio_disturb",   kingdom: "liorenne", cat: "emergency", minLevel: 5, title: "Restless Omens",
    text: "Settle magical disturbances: win 3 Skirmishes.", goal: 3, counter: "totalCheckIns", reward: { gold: 35, xp: 45, rep: 2, aff: 3 } },
  // ---- Aurelune's own (local) requests: no personal gold; rewards are XP, materials and royal funds ----
  { id: "aur_supplies", kingdom: "aurelune", local: true, cat: "supply", minLevel: 1, title: "Supply the Village",
    text: "A settlement needs Silver Dust for repairs.", needs: { "Silver Dust": 6 }, reward: { xp: 30, treasury: 40, stat: { prosperity: 3, trust: 1 } } },
  { id: "aur_salvage",  kingdom: "aurelune", local: true, cat: "supply", minLevel: 1, title: "Gather Materials",
    text: "Builders are asking for Slime Gel.", needs: { "Slime Gel": 8 }, reward: { xp: 25, treasury: 35, stat: { prosperity: 2, trust: 1 } } },
  { id: "aur_patrol",   kingdom: "aurelune", local: true, cat: "security", minLevel: 1, title: "Patrol the Roads",
    text: "Keep the roads clear: win 5 Skirmishes.", goal: 5, counter: "totalCheckIns", reward: { xp: 40, treasury: 30, stat: { security: 3, trust: 1 }, merits: 2 } },
  { id: "aur_escort",   kingdom: "aurelune", local: true, cat: "expedition", minLevel: 5, title: "Escort the Caravan",
    text: "Complete an Expedition on a merchant's behalf.", goal: 1, counter: "expeditionsCompleted", reward: { xp: 70, treasury: 60, stat: { prosperity: 2, security: 2, trust: 1 }, merits: 3 } },
  { id: "aur_omens",    kingdom: "aurelune", local: true, cat: "emergency", minLevel: 10, title: "Disturbance in the Hills",
    text: "Something is troubling the hills: defeat a boss.", goal: 1, counter: "bossesDefeated", reward: { xp: 90, materials: { "Ember Shard": 2 }, treasury: 70, stat: { security: 4, trust: 1 }, merits: 4 } },
  // ---- scaffolded, not yet supportable by existing systems ----
  { id: "x_research",  kingdom: "sylvarenth", cat: "research",  enabled: false, title: "Research sample", needs: {}, reward: {} },
  { id: "x_diplomacy", kingdom: "valtheris",  cat: "diplomacy", enabled: false, title: "State visit",    needs: {}, reward: {} },
  { id: "x_joint",     kingdom: "astravelle", cat: "joint",     enabled: false, title: "Joint project",  needs: {}, reward: {} },
];
/* Outgoing aid: costs sit well above market value of what is received, one use per ally aid per day. */
const AU_AIDS = [
  { id: "renn_parts",   kingdom: "astravelle", title: "Component parcel",       cost: { gold: 90 },  get: { materials: { "Ember Shard": 4, "Ember Core": 1 } }, minAff: 0 },
  { id: "erynn_lore",   kingdom: "sylvarenth", title: "Relic identification",   cost: { gold: 60 },  get: { xp: 45 }, minAff: 0 },
  { id: "lewis_cache",  kingdom: "valtheris",  title: "Supply cache",           cost: { gold: 80 },  get: { materials: { "Silver Ingot": 3 } }, minAff: 0 },
  { id: "mimi_reading", kingdom: "liorenne",   title: "Divination reading",     cost: { gold: 100 }, get: { potions: { focus_elixir: 1 } }, minAff: 4 },
];

function auComm() {
  if (!state.commissions || typeof state.commissions !== "object") state.commissions = {};
  const c = state.commissions;
  if (!c.items || typeof c.items !== "object") c.items = {};
  if (!c.aidDay || typeof c.aidDay !== "object") c.aidDay = {};
  if (typeof c.completedCount !== "number") c.completedCount = 0;
  return c;
}
const auCommScale = () => rewardScale(state.player.level);
function auCommEligible(t) {
  if (t.local) return t.enabled !== false && state.player.level >= (t.minLevel || 1);
  return t.enabled !== false && auAllyKnown(t.kingdom) && state.player.level >= (t.minLevel || 1) && auAffinity(t.kingdom) >= (t.minAff || 0);
}
/* Deterministic daily batch: persisted once per day (same list on reload; no reroll). */
function auCommRefresh() {
  const c = auComm(), day = today();
  Object.keys(c.items).forEach(k => { const it = c.items[k]; if (it.day !== day && !it.claimed) delete c.items[k]; });   // lapsed requests drop off
  const elig = AU_COMM_TEMPLATES.filter(auCommEligible), key = day + "|" + elig.map(t => t.id).join(",");
  if (c.batchKey === key) return;   // same day, same eligible set: nothing to do (no reroll)
  const have = Object.keys(c.items).filter(k => c.items[k].day === day).length;
  elig.filter(t => !c.items[`${day}:${t.id}`]).sort((a, b) => hashDay(a.id + day) - hashDay(b.id + day))
    .slice(0, Math.max(0, 3 - have)).forEach(t => { const id = `${day}:${t.id}`; c.items[id] = { id, tid: t.id, day, status: "available", claimed: false }; });
  c.batchKey = key; c.batchDay = day;
  save();
}
function auCommCounter(t) { return state[t.counter] || 0; }
function auCommProgress(it) {
  const t = AU_COMM_TEMPLATES.find(x => x.id === it.tid); if (!t) return [0, 1];
  if (t.needs) { const keys = Object.keys(t.needs); const ok = keys.every(k => (state.materials[k] || 0) >= t.needs[k]); return [ok ? 1 : 0, 1]; }
  const cur = it.status === "available" ? 0 : Math.max(0, auCommCounter(t) - (it.start || 0));
  return [Math.min(t.goal, cur), t.goal];
}
function auCommStatus(it) {
  if (it.claimed) return "completed";
  if (it.status === "available") return "available";
  const [a, b] = auCommProgress(it); return a >= b ? "ready" : "progress";
}
function acceptCommission(id) {
  const it = auComm().items[id]; if (!it || it.claimed || it.status !== "available") return;
  const t = AU_COMM_TEMPLATES.find(x => x.id === it.tid); if (!t || !auCommEligible(t)) return;
  it.status = "accepted"; it.start = t.counter ? auCommCounter(t) : 0;
  save(); render();
}
function claimCommission(id) {
  const c = auComm(), it = c.items[id]; if (!it || it.claimed || it.status !== "accepted") return;
  const t = AU_COMM_TEMPLATES.find(x => x.id === it.tid); if (!t || t.enabled === false) return;
  const [a, b] = auCommProgress(it); if (a < b) { showToast("Not ready yet."); return; }
  // validate everything first; only then mutate
  if (t.needs && !Object.keys(t.needs).every(k => (state.materials[k] || 0) >= t.needs[k])) { showToast("Missing materials."); return; }
  if (t.needs) Object.keys(t.needs).forEach(k => { state.materials[k] -= t.needs[k]; });
  it.claimed = true; it.claimedAt = Date.now(); c.completedCount++;
  const r = t.reward || {}, sc = auCommScale();
  if (r.materials) Object.keys(r.materials).forEach(k => { state.materials[k] = (state.materials[k] || 0) + r.materials[k]; });
  if (r.rep) gainReputation(r.rep);
  if (r.treasury) auRealmAdd(Math.round(r.treasury * sc), `Commission: ${t.title}`);
  if (t.local) { const rl = auRealm(); rl.done[t.cat] = (rl.done[t.cat] || 0) + 1; if (r.stat) Object.keys(r.stat).forEach(k => auRealmStat(k, r.stat[k])); if (r.merits) rl.merits += r.merits; }
  if (r.aff) auAddAffinity(t.kingdom, r.aff);
  const up = grantReward(Math.round((r.gold || 0) * sc), Math.round((r.xp || 0) * sc));
  save(); render(); showToast(`Commission complete: ${t.title}${up ? " · Level up!" : ""}`);
}
function auAidAvailable(a) { return auAllyKnown(a.kingdom) && auAffinity(a.kingdom) >= (a.minAff || 0); }
function askAid(id) { ui.commissions = Object.assign(ui.commissions || {}, { confirm: id }); render(); }
function cancelAid() { if (ui.commissions) ui.commissions.confirm = null; render(); }
function confirmAid(id) {
  const c = auComm(), a = AU_AIDS.find(x => x.id === id); if (!a || !auAidAvailable(a)) return;
  const day = today(), sc = auCommScale();
  if (c.aidDay[id] === day) { showToast("Already requested today."); return; }
  const cost = Math.round((a.cost.gold || 0) * sc);
  if (state.player.gold < cost) { showToast("Not enough gold."); return; }
  state.player.gold -= cost; c.aidDay[id] = day;
  const g = a.get; let up = false;
  if (g.materials) Object.keys(g.materials).forEach(k => { state.materials[k] = (state.materials[k] || 0) + g.materials[k]; });
  if (g.potions) Object.keys(g.potions).forEach(k => { state.potions[k] = (state.potions[k] || 0) + g.potions[k]; });
  if (g.xp) up = grantReward(0, Math.round(g.xp * sc));
  if (ui.commissions) ui.commissions.confirm = null;
  save(); render(); showToast(`${a.title} received${up ? " · Level up!" : ""}`);
}
function openCommissions() { auCommRefresh(); ui.commissions = { tab: "in", confirm: null }; render(); }
function closeCommissions() { ui.commissions = null; render(); }
function setCommTab(t) { ui.commissions = Object.assign(ui.commissions || {}, { tab: t, confirm: null }); render(); }

/* ---- UI (nothing renders before the milestone) ---- */
function auCommissionsOpen() { return auMilestoneReached("administration"); }
function auCommissionsCardHtml() {
  return "";   // entry point is the Kingdom of Aurelune hub (auRealmCardHtml)
  if (!auCommissionsOpen()) return "";
  return card(`<div style="padding:16px;display:flex;align-items:center;gap:12px">
    <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">📮</span></div>
    <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">Royal Commissions</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Requests between Aurelune and its allies</p></div>
    <button data-act="openCommissions" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.mageDeep};color:white">Open</button></div>`);
}
const auRewardText = (r, sc) => [r.gold ? `🪙 ${Math.round(r.gold * sc)}` : "", r.xp ? `✨ ${Math.round(r.xp * sc)} XP` : "",
  ...Object.keys(r.materials || {}).map(k => `${r.materials[k]}× ${k}`), r.treasury ? `🏛️ +${Math.round(r.treasury * sc)} royal funds` : "", ...Object.keys(r.stat || {}).map(k => `${AU_STATS[k].icon} ${AU_STATS[k].name} +${r.stat[k]}`), (r.merits && auMeritsVisible()) ? `🛡️ +${r.merits} merits` : "", r.rep ? `⭐ +${r.rep} reputation` : "", r.aff ? `🤝 +${r.aff} affinity` : ""].filter(Boolean).join(" · ");
function auCommCardHtml(it) {
  const t = AU_COMM_TEMPLATES.find(x => x.id === it.tid); if (!t) return "";
  const st = auCommStatus(it), kd = auKingdom(t.kingdom), [cur, goal] = auCommProgress(it), sc = auCommScale();
  const label = { available: "Available", progress: "In Progress", ready: "Ready to Claim", completed: "Completed" }[st];
  const needs = t.needs ? "Deliver: " + Object.keys(t.needs).map(k => `${t.needs[k]}× ${k} (you have ${state.materials[k] || 0})`).join(", ") : `Progress ${cur}/${goal}`;
  const btn = st === "available" ? `<button data-act="acceptCommission" data-arg="${it.id}" class="disp" style="padding:7px 16px;border-radius:9999px;font-size:11.5px;font-weight:700;background:${C.mageDeep};color:white">Accept</button>`
    : st === "progress" ? `<span style="font-size:11px;color:${C.inkSoft}">Keep going…</span>`
    : st === "ready" ? `<button data-act="claimCommission" data-arg="${it.id}" class="disp" style="padding:7px 16px;border-radius:9999px;font-size:11.5px;font-weight:700;background:${C.gold};color:white">${t.needs ? "Deliver & Claim" : "Claim"}</button>`
    : `<span style="font-size:11px;color:${C.inkSoft}">✅ Done</span>`;
  return `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px">
    <div style="display:flex;justify-content:space-between;gap:8px"><p class="disp" style="font-weight:700;font-size:13px;margin:0">${t.title}</p><span style="font-size:10.5px;font-weight:700;color:${C.mageDeep}">${label}</span></div>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:2px 0 6px">${kd ? kd.name : ""} · ${t.local ? "Citizens of Aurelune" : auRequesterName(t.kingdom)} · ${t.cat}</p>
    <p style="font-size:12px;margin:0 0 4px">${t.text}</p><p style="font-size:11.5px;margin:0 0 4px">${needs}</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 8px">Reward: ${auRewardText(t.reward, sc)}</p><div style="text-align:right">${btn}</div></div>`;
}
function auAidCardHtml(a) {
  const kd = auKingdom(a.kingdom), sc = auCommScale(), c = auComm(), used = c.aidDay[a.id] === today();
  const cost = Math.round(a.cost.gold * sc), ok = auAidAvailable(a), afford = state.player.gold >= cost;
  const conf = ui.commissions && ui.commissions.confirm === a.id;
  const get = auRewardText(a.get, sc) || Object.keys(a.get.potions || {}).map(k => `${a.get.potions[k]}× ${k.replace(/_/g, " ")}`).join(", ");
  const btn = !ok ? `<span style="font-size:11px;color:${C.inkSoft}">Requires ${a.minAff} affinity with ${kd.name}</span>`
    : used ? `<span style="font-size:11px;color:${C.inkSoft}">Requested today</span>`
    : conf ? `<button data-act="confirmAid" data-arg="${a.id}" ${afford ? "" : "disabled"} class="disp" style="padding:7px 14px;border-radius:9999px;font-size:11.5px;font-weight:700;background:${C.gold};color:white">Confirm · ${cost}g</button> <button data-act="cancelAid" class="disp" style="padding:7px 12px;border-radius:9999px;font-size:11.5px;background:${C.card};color:${C.inkSoft}">Cancel</button>`
    : `<button data-act="askAid" data-arg="${a.id}" ${afford ? "" : "disabled"} class="disp" style="padding:7px 16px;border-radius:9999px;font-size:11.5px;font-weight:700;background:${afford ? C.mageDeep : C.creamDeep};color:${afford ? "white" : C.inkSoft}">${afford ? "Request" : "Not enough gold"}</button>`;
  return `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px"><p class="disp" style="font-weight:700;font-size:13px;margin:0">${a.title}</p>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:2px 0 6px">${kd.name} · ${auRequesterName(a.kingdom)}</p>
    <p style="font-size:11.5px;margin:0 0 2px">You spend: 🪙 ${cost}</p><p style="font-size:11.5px;margin:0 0 8px">You receive: ${get}</p><div style="text-align:right">${btn}</div></div>`;
}
function renderCommissionsModal() {
  const v = ui.commissions; if (!v || !auCommissionsOpen()) return "";
  const c = auComm(), tab = v.tab || "in";
  const items = Object.keys(c.items).map(k => c.items[k]).filter(it => it.day === today() || it.claimed);
  const tabBtn = (id, label) => `<button data-act="setCommTab" data-arg="${id}" class="disp" style="flex:1;padding:9px;border-radius:12px;font-size:12px;font-weight:700;background:${tab === id ? C.mageDeep : C.creamDeep};color:${tab === id ? "white" : C.ink}">${label}</button>`;
  const known = AU_KINGDOMS.filter(k => k.role === "ally" && auAllyKnown(k.id));
  const body = tab === "in" || !known.length
    ? (items.length ? items.map(auCommCardHtml).join("") : `<p style="font-size:12px;color:${C.inkSoft}">${known.length ? "No requests today. Check back tomorrow." : "No requests today. Check back tomorrow."}</p>`)
    : (AU_AIDS.filter(a => auAllyKnown(a.kingdom)).map(auAidCardHtml).join("") || `<p style="font-size:12px;color:${C.inkSoft}">No allies are available to help yet.</p>`);
  return `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.7)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;padding:16px 16px 28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><p class="disp" style="font-weight:700;font-size:15px;margin:0">📮 Royal Commissions</p><button data-act="closeCommissions"><span style="color:${C.inkSoft}">✖</span></button></div>
      ${known.length ? `<div style="display:flex;gap:8px;margin-bottom:12px">${tabBtn("in", "Requests")}${tabBtn("out", "Request Assistance")}</div>` : ""}${body}</div></div>`;
}


/* =====================================================================
   Kingdom of Aurelune hub (palace). Opens after ch051; commissions after ch052; treasury after ch055.
   Royal funds are SEPARATE from San and Joel's personal gold.
   ===================================================================== */
function auRealm() {
  if (!state.realm || typeof state.realm !== "object") state.realm = {};
  const r = state.realm;
  if (typeof r.treasury !== "number") r.treasury = 0;
  if (!Array.isArray(r.ledger)) r.ledger = [];
  if (!r.stats || typeof r.stats !== "object") r.stats = {};
  Object.keys(AU_STATS).forEach(k => { if (typeof r.stats[k] !== "number") r.stats[k] = 0; });
  if (typeof r.merits !== "number") r.merits = 0;
  if (!r.done || typeof r.done !== "object") r.done = {};
  return r;
}
/* Kingdom statistics (0-100). Welfare is reserved for petitions/decrees (shown after ch057). */
const AU_STATS = {
  prosperity: { name: "Prosperity",   icon: "\uD83D\uDCC8", note: "Trade and infrastructure" },
  security:   { name: "Security",     icon: "\uD83D\uDEE1\uFE0F", note: "Patrols and defeating threats" },
  trust:      { name: "Public Trust", icon: "\uD83E\uDD1D", note: "Responsible government" },
  welfare:    { name: "Welfare",      icon: "\uD83C\uDF3F", note: "Social support and public services" },
};
const AU_STAT_MAX = 100;
function auRealmStat(k, n) { const r = auRealm(); if (AU_STATS[k]) r.stats[k] = Math.max(0, Math.min(AU_STAT_MAX, r.stats[k] + n)); }
const auStatsVisible = () => auMilestoneReached("administration");
const auMeritsVisible = () => !!(state.chapters && state.chapters.done && state.chapters.done.ch054);   // Joel's merits appear once the Northern Road story is read
/* Hidden for now: Joel's standing toward equal sovereignty. Never shown until the story reveals it. */
const AU_MERITS_RECOGNITION = 100;
const auJoelMeritsReady = () => auRealm().merits >= AU_MERITS_RECOGNITION;
const auRealmCount = (...cats) => cats.reduce((n, k) => n + (auRealm().done[k] || 0), 0);
function auRealmAdd(n, text) {
  const r = auRealm(); r.treasury += n; r.ledger.unshift({ ts: Date.now(), text, amt: n }); r.ledger.length = Math.min(r.ledger.length, 20);
}
function contributeTreasury(n) {
  n = parseInt(n, 10); if (!n || n < 1 || !auMilestoneReached("treasury")) return;
  if (state.player.gold < n) { showToast("Not enough personal gold."); return; }
  state.player.gold -= n; auRealmAdd(n, "Personal contribution"); save(); render(); showToast(`${n} gold given to the royal treasury`);
}
function openRealm() { ui.realm = true; render(); }
function closeRealm() { ui.realm = false; render(); }
function auRealmCardHtml() {
  if (!auMilestoneReached("palace")) return "";
  return card(`<div style="padding:16px;display:flex;align-items:center;gap:12px">
    <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">\uD83C\uDFF0</span></div>
    <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">Kingdom of Aurelune</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">The palace and its administration</p></div>
    <button data-act="openRealm" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Open</button></div>`);
}
function renderRealmModal() {
  if (!ui.realm || !auMilestoneReached("palace")) return "";
  const row = (icon, title, sub, act, btn) => `<div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px">
    <span style="font-size:22px">${icon}</span><div style="flex:1;text-align:left"><b class="disp" style="font-size:13px">${title}</b><div style="font-size:11px;color:${C.inkSoft}">${sub}</div></div>
    ${act ? `<button data-act="${act}" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.mageDeep};color:white">${btn}</button>` : ""}</div>`;
  const sanT = typeof auRoyalTitle === "function" ? auRoyalTitle("san") : null, joelT = typeof auRoyalTitle === "function" ? auRoyalTitle("joel") : null;
  let body = "";
  if (auStatsVisible()) {
    const r = auRealm();
    const keys = Object.keys(AU_STATS).filter(k => k !== "welfare" || auMilestoneReached("decree"));
    const bar = k => `<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:11.5px"><span>${AU_STATS[k].icon} <b>${AU_STATS[k].name}</b> <span style="color:${C.inkSoft}">\u00B7 ${AU_STATS[k].note}</span></span><b>${r.stats[k]}</b></div>
      <div style="height:7px;border-radius:9999px;background:${C.card};overflow:hidden"><div style="height:7px;width:${r.stats[k] / AU_STAT_MAX * 100}%;background:${C.mageDeep}"></div></div></div>`;
    body += `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left"><b class="disp" style="font-size:13px">\uD83D\uDCCA The Kingdom</b><div style="margin-top:8px">${keys.map(bar).join("")}</div>
      ${auMeritsVisible() ? `<div style="font-size:11.5px;border-top:1px solid ${C.card};padding-top:8px">\uD83D\uDEE1\uFE0F <b>Joel\u2019s merits</b> <span style="color:${C.inkSoft}">\u00B7 earned through patrols, escorts and defence</span><span style="float:right;font-weight:700">${r.merits}</span></div>` : ""}</div>`;
  }
  if (auMilestoneReached("administration")) body += row("\uD83D\uDCEE", "Royal Commissions", "Requests from the people of Aurelune", "openCommissions", "Open");
  if (auMilestoneReached("treasury")) {
    const r = auRealm(), g = state.player.gold;
    const led = r.ledger.slice(0, 6).map(l => `<div style="display:flex;justify-content:space-between;font-size:11px;padding:2px 0"><span>${l.text}</span><b>+${l.amt}</b></div>`).join("") || `<div style="font-size:11px;color:${C.inkSoft}">No entries yet. Completed commissions add to the treasury.</div>`;
    const give = n => `<button data-act="contributeTreasury" data-arg="${n}" ${g >= n ? "" : "disabled"} class="disp" style="flex:1;padding:8px;border-radius:12px;font-size:11.5px;font-weight:700;background:${g >= n ? C.mageDeep : C.creamDeep};color:${g >= n ? "white" : C.inkSoft}">Give ${n}</button>`;
    body += `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left">
      <b class="disp" style="font-size:13px">\uD83C\uDFDB\uFE0F Royal Treasury</b>
      <div class="disp" style="font-size:22px;font-weight:700;margin:4px 0">${r.treasury.toLocaleString()} <span style="font-size:11px;color:${C.inkSoft}">royal funds</span></div>
      <div style="font-size:11px;color:${C.inkSoft};margin-bottom:8px">Kept apart from your own purse (\uD83E\uDE99 ${g.toLocaleString()}). The kingdom\u2019s gold belongs to its people.</div>${led}
      <div style="display:flex;gap:8px;margin-top:10px">${give(100)}${give(500)}</div></div>`;
  } else if (auMilestoneReached("administration")) {
    body += row("\uD83C\uDFDB\uFE0F", "Royal Funds", "The palace stewards hold the kingdom\u2019s funds.", "", "");
  }
  if (!body) body = `<p style="font-size:12px;color:${C.inkSoft}">The palace is quiet for now.</p>`;
  return `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.7)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;padding:16px 16px 28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><p class="disp" style="font-weight:700;font-size:15px;margin:0">\uD83C\uDFF0 Kingdom of Aurelune</p><button data-act="closeRealm"><span style="color:${C.inkSoft}">\u2716</span></button></div>
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 12px">${sanT ? `San \u2014 ${sanT}` : ""}${sanT && joelT ? " \u00B7 " : ""}${joelT ? `Joel \u2014 ${joelT}` : ""}</p>${body}
      ${typeof auRoyalCardHtml === "function" && auRoyal().records.length ? `<button data-act="openRoyalRecords" class="disp" style="width:100%;padding:11px;border-radius:14px;font-weight:700;font-size:12.5px;background:${C.creamDeep};color:${C.ink}">\uD83D\uDC51 Royal Records</button>` : ""}</div></div>`;
}

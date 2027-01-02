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
  decree:         { chapter: "ch057" },   // Decree of Freedom and Renewal can be enacted
  advisor:        { chapter: "ch070" },   // Advisor Inbox (Joy)
  family:         { chapter: "ch064" },   // Family & Correspondence
  projects:       { chapter: "ch053" },   // Royal Projects (the bridge)
  petitions:      { chapter: "ch060" },   // Royal Petitions established
  reunion:        { chapter: null },   // planned Arc VII
  equalKing:      { chapter: "ch079" },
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
    text: "Keep the roads clear: win 5 Skirmishes.", goal: 5, counter: "totalCheckIns", reward: { xp: 40, treasury: 30, stat: { security: 3, trust: 1 }, merits: 3 } },
  { id: "aur_escort",   kingdom: "aurelune", local: true, cat: "expedition", minLevel: 5, title: "Escort the Caravan",
    text: "Complete an Expedition on a merchant's behalf.", goal: 1, counter: "expeditionsCompleted", reward: { xp: 70, treasury: 60, stat: { prosperity: 2, security: 2, trust: 1 }, merits: 5 } },
  { id: "aur_omens",    kingdom: "aurelune", local: true, cat: "emergency", minLevel: 10, title: "Disturbance in the Hills",
    text: "Something is troubling the hills: defeat a boss.", goal: 1, counter: "bossesDefeated", reward: { xp: 90, materials: { "Ember Shard": 2 }, treasury: 70, stat: { security: 4, trust: 1 }, merits: 6 } },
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
  if (typeof r.given !== "number") r.given = 0;
  if (!r.decrees || typeof r.decrees !== "object") r.decrees = {};
  if (!r.petitions || typeof r.petitions !== "object") r.petitions = {};
  if (!r.projects || typeof r.projects !== "object") r.projects = {};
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
const AU_SERVICE_MERITS = 20;   // one-time record of Joel\u2019s service when ch074 is read
const auJoelMeritsReady = () => auRealm().merits >= AU_MERITS_RECOGNITION;
const auRealmCount = (...cats) => cats.reduce((n, k) => n + (auRealm().done[k] || 0), 0);
function auRealmAdd(n, text) {
  const r = auRealm(); r.treasury += n; r.ledger.unshift({ ts: Date.now(), text, amt: n }); r.ledger.length = Math.min(r.ledger.length, 20);
}
function contributeTreasury(n) {
  n = parseInt(n, 10); if (!n || n < 1 || !auMilestoneReached("treasury")) return;
  if (state.player.gold < n) { showToast("Not enough personal gold."); return; }
  state.player.gold -= n; auRealm().given += n; auRealmAdd(n, "Personal contribution"); save(); render(); showToast(`${n} gold given to the royal treasury`);
}
function openRealm() { ui.realm = true; ui.realmView = null; ui.petPick = null; auScrollTop(); render(); }
function closeRealm() { ui.realm = false; ui.realmView = null; ui.petPick = null; render(); }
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
  if (ui.realmView === "advisor" && auMilestoneReached("advisor")) return auRealmShell("\uD83D\uDCDC Advisor Inbox", auAdvisorHtml());
  if (ui.realmView === "family" && auMilestoneReached("family")) return auRealmShell("\u2709\uFE0F Family & Correspondence", auFamilyHtml(), true);
  if (ui.realmView === "projects" && auMilestoneReached("projects")) return auRealmShell("\uD83C\uDF09 Royal Projects", auProjectsHtml());
  if (ui.realmView === "decrees" && auMilestoneReached("decree")) return auRealmShell("\uD83D\uDCDC Royal Decrees", auDecreesHtml());
  if (ui.realmView === "petitions" && auMilestoneReached("petitions")) return auRealmShell("\uD83D\uDD4A\uFE0F Royal Petitions", auPetitionsHtml());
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
    const led = r.ledger.slice(0, 6).map(l => `<div style="display:flex;justify-content:space-between;font-size:11px;padding:2px 0"><span>${l.text}</span><b>${l.amt > 0 ? "+" : "\u2212"}${Math.abs(l.amt)}</b></div>`).join("") || `<div style="font-size:11px;color:${C.inkSoft}">No entries yet. Completed commissions add to the treasury.</div>`;
    const give = n => `<button data-act="contributeTreasury" data-arg="${n}" ${g >= n ? "" : "disabled"} class="disp" style="flex:1;padding:8px;border-radius:12px;font-size:11.5px;font-weight:700;background:${g >= n ? C.mageDeep : C.creamDeep};color:${g >= n ? "white" : C.inkSoft}">Give ${n}</button>`;
    body += `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left">
      <b class="disp" style="font-size:13px">\uD83C\uDFDB\uFE0F Royal Treasury</b>
      <div class="disp" style="font-size:22px;font-weight:700;margin:4px 0">${r.treasury.toLocaleString()} <span style="font-size:11px;color:${C.inkSoft}">royal funds</span></div>
      <div style="font-size:11px;color:${C.inkSoft};margin-bottom:8px">Kept apart from your own purse (\uD83E\uDE99 ${g.toLocaleString()}). The kingdom\u2019s gold belongs to its people.</div>${led}
      <div style="display:flex;gap:8px;margin-top:10px">${give(100)}${give(500)}</div></div>`;
  } else if (auMilestoneReached("administration")) {
    body += row("\uD83C\uDFDB\uFE0F", "Royal Funds", "The palace stewards hold the kingdom\u2019s funds.", "", "");
  }
  if (auMilestoneReached("advisor")) { const n = auAdvisorProposals().filter(p => auAdvisorStatus(p.key) === "pending").length; body += row("\uD83D\uDCDC", "Advisor Inbox", n ? `${n} awaiting your decision` : "Reports from Joy, nothing waiting", "openRealmView", "Open").replace('data-act="openRealmView"', 'data-act="openRealmView" data-arg="advisor"'); }
  if (auMilestoneReached("family")) { const n = auLettersUnread(); body += row("\u2709\uFE0F", "Family & Correspondence", n ? `${n} unread` : "Letters and small gifts from home", "openRealmView", "Open").replace('data-act="openRealmView"', 'data-act="openRealmView" data-arg="family"'); }
  if (auMilestoneReached("projects")) body += row("\uD83C\uDF09", "Royal Projects", auProjectDone("bridge") ? "The Old Stone Bridge is open" : "Repair the old stone bridge", "openRealmView", "Open").replace('data-act="openRealmView"', 'data-act="openRealmView" data-arg="projects"');
  if (auMilestoneReached("decree")) body += row("\uD83D\uDCDC", "Royal Decrees", auDecreeOf("freedom").enacted ? "The Decree of Freedom and Renewal is in force" : "A law for the kingdom awaits your seal", "openRealmView", "Open").replace('data-act="openRealmView"', 'data-act="openRealmView" data-arg="decrees"');
  if (auMilestoneReached("petitions")) { const n = AU_PETITIONS.filter(auPetitionVisible).filter(q => !auRealm().petitions[q.id]).length; body += row("\uD83D\uDD4A\uFE0F", "Royal Petitions", n ? `${n} awaiting a reply` : "No petitions waiting", "openRealmView", "Open").replace('data-act="openRealmView"', 'data-act="openRealmView" data-arg="petitions"'); }
  if (!body) body = `<p style="font-size:12px;color:${C.inkSoft}">The palace is quiet for now.</p>`;
  return `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.7)">
    <div id="auRealmScroll" style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;padding:16px 16px 28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><p class="disp" style="font-weight:700;font-size:15px;margin:0">\uD83C\uDFF0 Kingdom of Aurelune</p><button data-act="closeRealm"><span style="color:${C.inkSoft}">\u2716</span></button></div>
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 12px">${sanT ? `San \u2014 ${sanT}` : ""}${sanT && joelT ? " \u00B7 " : ""}${joelT ? `Joel \u2014 ${joelT}` : ""}</p>${body}
      ${typeof auRoyalCardHtml === "function" && auRoyal().records.length ? `<button data-act="openRoyalRecords" class="disp" style="width:100%;padding:11px;border-radius:14px;font-weight:700;font-size:12.5px;background:${C.creamDeep};color:${C.ink}">\uD83D\uDC51 Royal Records</button>` : ""}</div></div>`;
}


/* =====================================================================
   Royal Decrees and Petitions (story-gated: decree after ch057, petitions after ch060).
   All spending comes from the royal treasury, never the player's own gold.
   Petitions are fictional scenarios. Sensitive ones are confidential: they never appear on the public commission board.
   ===================================================================== */
const AU_ROYAL_DECREES = {
  freedom: {
    name: "Decree of Freedom and Renewal", icon: "\uD83D\uDCDC",
    text: "Independent legal assistance, subsidised fees and support for survivors of abuse, regardless of marital status.",
    enact: { label: "Enact the decree", cost: 0, fx: { welfare: 10, trust: 4 } },
    tiers: [
      { name: "Legal Aid Office",          text: "A standing office to guide people through the process.", cost: 300, fx: { welfare: 6, trust: 3 } },
      { name: "Permanent Assistance Fund", text: "A lasting fund for fees, housing and a fresh start.",     cost: 800, fx: { welfare: 8, trust: 3 } },
    ],
  },
};
function auDecreeOf(id) {
  const r = auRealm(); if (!r.decrees[id]) r.decrees[id] = { enacted: 0, tier: 0 };
  return r.decrees[id];
}
const auDecreeTier = id => { const d = auDecreeOf(id); return d.enacted ? d.tier : -1; };   // -1 = not enacted
function auSpend(cost, text) {
  const r = auRealm(); if (r.treasury < cost) { showToast("The royal treasury cannot cover this yet."); return false; }
  if (cost) auRealmAdd(-cost, text); return true;
}
function auApplyFx(fx) {
  Object.keys(fx || {}).forEach(k => { if (k === "merits") auRealm().merits += fx[k]; else auRealmStat(k, fx[k]); });
}
const auFxText = fx => Object.keys(fx || {}).map(k => k === "merits" ? `\uD83C\uDF96\uFE0F +${fx[k]} merits` : `${AU_STATS[k].icon} ${AU_STATS[k].name} +${fx[k]}`).join(" \u00B7 ");
function enactDecree(id) {
  const D = AU_ROYAL_DECREES[id]; if (!D || !auMilestoneReached("decree")) return;
  const d = auDecreeOf(id); if (d.enacted) return;
  if (!auSpend(D.enact.cost, D.name)) return;
  d.enacted = Date.now(); d.tier = 0; auApplyFx(D.enact.fx); save(); render(); showToast(`${D.name} enacted`);
}
function fundDecree(id) {
  const D = AU_ROYAL_DECREES[id]; const d = auDecreeOf(id); if (!D || !d.enacted) return;
  const t = D.tiers[d.tier]; if (!t) return;
  if (!auSpend(t.cost, t.name)) return;
  d.tier++; auApplyFx(t.fx); save(); render(); showToast(`${t.name} established`);
}
const auScrollTop = () => { const e = document.getElementById("auRealmScroll"); if (e) e.scrollTop = 0; };
function openRealmView(v) { ui.realmView = v; ui.petPick = null; auScrollTop(); render(); }
function closeRealmView() { ui.realmView = null; ui.petPick = null; auScrollTop(); render(); }
function auRealmShell(title, inner, noFunds) {
  return `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.7)">
    <div id="auRealmScroll" style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;padding:16px 16px 28px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><button data-act="closeRealmView" class="disp" style="font-size:12px;font-weight:700;color:${C.inkSoft}">\u2039 Kingdom</button><p class="disp" style="font-weight:700;font-size:14px;margin:0">${title}</p><button data-act="closeRealm"><span style="color:${C.inkSoft};font-size:18px">\u2715</span></button></div>
      ${noFunds ? "" : `<div style="font-size:11.5px;color:${C.inkSoft};margin:0 0 10px">Royal funds: <b style="color:${C.ink}">${auRealm().treasury.toLocaleString()}</b></div>`}${inner}</div></div>`;
}
function auDecreesHtml() {
  return Object.keys(AU_ROYAL_DECREES).map(id => {
    const D = AU_ROYAL_DECREES[id], d = auDecreeOf(id), f = auRealm().treasury;
    const btn = (act, arg, label, cost) => `<button data-act="${act}" data-arg="${arg}" ${f >= cost ? "" : "disabled"} class="disp" style="width:100%;padding:10px;border-radius:12px;font-weight:700;font-size:12px;margin-top:8px;background:${f >= cost ? C.mageDeep : C.creamDeep};color:${f >= cost ? "white" : C.inkSoft}">${label}${cost ? ` \u00B7 ${cost} funds` : ""}</button>`;
    let tiers = "";
    if (d.enacted) {
      tiers = D.tiers.map((t, i) => `<div style="padding:10px;border-radius:12px;background:${C.card};margin-top:8px"><b class="disp" style="font-size:12px">${i < d.tier ? "\u2705 " : ""}${t.name}</b><div style="font-size:11px;color:${C.inkSoft}">${t.text}</div><div style="font-size:10.5px;margin-top:3px">${auFxText(t.fx)}</div>${i === d.tier ? btn("fundDecree", id, "Establish", t.cost) : ""}</div>`).join("");
    }
    return `<div style="padding:14px;border-radius:16px;background:${C.creamDeep};text-align:left"><b class="disp" style="font-size:14px">${D.icon} ${D.name}</b>
      <div style="font-size:11.5px;color:${C.inkSoft};margin-top:4px">${D.text}</div>
      ${d.enacted ? `<div style="font-size:11px;margin-top:6px;color:${C.sage}"><b>In force</b> \u00B7 a permanent law of Aurelune</div>${tiers}` : `<div style="font-size:10.5px;margin-top:6px">${auFxText(D.enact.fx)}</div>${btn("enactDecree", id, D.enact.label, D.enact.cost)}`}</div>`;
  }).join("");
}
const AU_PETITIONS = [
  { id: "freedom_fee", cat: "Family Welfare", title: "Freedom Without Fortune", who: "san", confidential: true, needs: "freedom",
    text: "A resident wishes to end her marriage but cannot afford the fees. She asks whether the crown will help.",
    options: [
      { label: "Subsidise her legal fees", cost: 60,  fx: { welfare: 3, trust: 3 } },
      { label: "Comprehensive assistance: legal aid, housing and work", cost: 200, fx: { welfare: 8, trust: 4, prosperity: 1 } },
      { label: "Establish a permanent assistance fund", cost: 500, fx: { welfare: 12, trust: 5 }, needsTier: 2 },
    ] },
  { id: "safe_roof", cat: "Domestic Safety", title: "A Safe Roof", who: "san", confidential: true, needs: "freedom",
    text: "A family asks for a safe place to stay and protection. Assistance is given in confidence and never requires contact or reconciliation with anyone they are leaving.",
    options: [
      { label: "Confidential safe lodging", cost: 120, fx: { welfare: 6, trust: 3, security: 2 } },
      { label: "Lodging with a trusted guard assigned", cost: 180, fx: { welfare: 4, security: 5, trust: 3, merits: 3 } },
    ] },
  { id: "hands_work", cat: "Employment", title: "Hands Without Work", who: "san",
    text: "Several households ask for training and a way to earn a steady living.",
    options: [
      { label: "Open a vocational workshop", cost: 150, fx: { prosperity: 4, welfare: 3 } },
      { label: "Fund guild apprenticeships", cost: 300, fx: { prosperity: 6, welfare: 4, trust: 2 } },
    ] },
  { id: "winter_roof", cat: "Housing", title: "A Roof Before Winter", who: "san",
    text: "Families in the lower town ask for housing before the cold arrives.",
    options: [
      { label: "Raise temporary shelters", cost: 100, fx: { welfare: 5 } },
      { label: "Build a row of affordable homes", cost: 350, fx: { welfare: 7, prosperity: 3, trust: 2 } },
    ] },
  { id: "lean_season", cat: "Merchant Hardship", title: "After the Lean Season", who: "san",
    text: "Market traders ask for help reopening their stalls after a poor season.",
    options: [
      { label: "Offer small recovery loans", cost: 120, fx: { prosperity: 4, trust: 2 } },
      { label: "Waive the market fee for a season", cost: 200, fx: { prosperity: 5, welfare: 1 } },
    ] },
  { id: "north_watch", cat: "Defence", title: "The Northern Watch", who: "joel", needsMerits: true,
    text: "Joel reports that travellers on the northern road want more patrols.",
    options: [
      { label: "Add regular patrols", cost: 100, fx: { security: 5, merits: 4 } },
      { label: "Build a watch post", cost: 300, fx: { security: 8, merits: 6, prosperity: 1 } },
    ] },
  { id: "harbour_watch", cat: "Defence", title: "The Harbour Watch", who: "joel", needsMerits: true,
    text: "The harbour master asks for a steadier guard along the docks at night.",
    options: [
      { label: "Post lantern guards at night", cost: 120, fx: { security: 4, merits: 3, trust: 1 } },
      { label: "Hold joint drills with the local watch", cost: 250, fx: { security: 6, merits: 5, trust: 2 } },
    ] },
];
function auPetitionVisible(q) {
  if (q.needs && auDecreeTier(q.needs) < 0) return false;
  if (q.needsMerits && !auMeritsVisible()) return false;
  return true;
}
function pickPetition(arg) { ui.petPick = arg; render(); }
function resolvePetition(arg) {
  const [id, i] = String(arg).split(":"), q = AU_PETITIONS.find(x => x.id === id), o = q && q.options[+i];
  const r = auRealm(); if (!o || r.petitions[id] || !auMilestoneReached("petitions") || !auPetitionVisible(q)) return;
  if (o.needsTier && auDecreeTier(q.needs) < o.needsTier) return;
  if (!auSpend(o.cost, q.title)) return;
  r.petitions[id] = { choice: +i, ts: Date.now() }; auApplyFx(o.fx); ui.petPick = null; save(); render(); showToast(`Petition answered: ${q.title}`);
}
function auPetitionHtml(q) {
  const res = auRealm().petitions[q.id], f = auRealm().treasury;
  const tag = `<span style="font-size:10px;padding:2px 8px;border-radius:9999px;background:${C.card};color:${C.inkSoft}">${q.cat}${q.confidential ? " \u00B7 \uD83D\uDD12 Confidential" : ""}</span>`;
  if (res) {
    const o = q.options[res.choice];
    return `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left;opacity:.9"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><b class="disp" style="font-size:12.5px">\u2705 ${q.title}</b>${tag}</div>
      <div style="font-size:11px;color:${C.inkSoft};margin-top:4px">Answered: ${o.label}</div><div style="font-size:10.5px;margin-top:3px">${auFxText(o.fx)}</div></div>`;
  }
  const opts = q.options.map((o, i) => {
    const locked = o.needsTier && auDecreeTier(q.needs) < o.needsTier, ok = !locked && f >= o.cost, pick = ui.petPick === `${q.id}:${i}`;
    return `<div style="padding:9px;border-radius:12px;background:${pick ? C.mageSoft : C.card};margin-top:8px;${locked ? "opacity:.55" : ""}">
      <b class="disp" style="font-size:12px">${o.label}</b> <span style="font-size:11px;color:${C.inkSoft}">\u00B7 ${o.cost} funds</span>
      <div style="font-size:10.5px;margin-top:2px">${auFxText(o.fx)}</div>
      ${locked ? `<div style="font-size:10.5px;color:${C.inkSoft};margin-top:2px">Needs the Legal Aid Office (Royal Decrees).</div>` :
        pick ? `<button data-act="resolvePetition" data-arg="${q.id}:${i}" ${ok ? "" : "disabled"} class="disp" style="width:100%;padding:8px;border-radius:10px;font-weight:700;font-size:12px;margin-top:6px;background:${ok ? C.mageDeep : C.creamDeep};color:${ok ? "white" : C.inkSoft}">${ok ? "Confirm this answer" : "Not enough royal funds"}</button>`
        : `<button data-act="pickPetition" data-arg="${q.id}:${i}" class="disp" style="width:100%;padding:7px;border-radius:10px;font-weight:700;font-size:11.5px;margin-top:6px;background:${C.creamDeep};color:${C.ink}">Choose</button>`}</div>`;
  }).join("");
  return `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><b class="disp" style="font-size:13px">${q.title}</b>${tag}</div>
    <div style="font-size:11.5px;color:${C.inkSoft};margin-top:5px">${q.text}</div>${opts}</div>`;
}
function auPetitionsHtml() {
  const list = AU_PETITIONS.filter(auPetitionVisible), r = auRealm();
  const open = list.filter(q => !r.petitions[q.id]), done = list.filter(q => r.petitions[q.id]);
  return (open.length ? open.map(auPetitionHtml).join("") : `<p style="font-size:12px;color:${C.inkSoft};margin:0 0 10px">No petitions are waiting. New ones arrive as the kingdom grows.</p>`)
    + (done.length ? `<p class="disp" style="font-size:11px;font-weight:700;color:${C.inkSoft};margin:14px 0 6px">ANSWERED</p>${done.map(auPetitionHtml).join("")}` : "");
}


/* =====================================================================
   Royal Projects (after ch053): staged works paid from the royal treasury.
   Each stage also asks for a number of completed supply commissions (stone, timber and hands).
   Road patrol (ch054): the first win of the Northern Road fight pays a one-time realm reward.
   ===================================================================== */
const AU_PROJECTS = [
  { id: "bridge", name: "The Old Stone Bridge", icon: "\uD83C\uDF09",
    text: "A small repair. A real difference.",
    stages: [
      { name: "Gather stone and timber", cost: 100, supply: 1, fx: { prosperity: 3, trust: 2 } },
      { name: "Repair the arch",         cost: 250, supply: 3, fx: { prosperity: 4, trust: 2 } },
      { name: "Open the bridge",         cost: 400, supply: 5, fx: { prosperity: 5, trust: 3 } },
    ] },
];
function auProject(id) { const r = auRealm(); if (!r.projects[id]) r.projects[id] = { stage: 0 }; return r.projects[id]; }
const auProjectDone = id => { const P = AU_PROJECTS.find(p => p.id === id); return !!P && auProject(id).stage >= P.stages.length; };
function fundProject(id) {
  const P = AU_PROJECTS.find(p => p.id === id); if (!P || !auMilestoneReached("projects")) return;
  const pr = auProject(id), st = P.stages[pr.stage]; if (!st) return;
  if (auRealmCount("supply") < st.supply) { showToast("More supply commissions are needed first."); return; }
  if (!auSpend(st.cost, `${P.name}: ${st.name}`)) return;
  pr.stage++; auApplyFx(st.fx); save(); render(); showToast(pr.stage >= P.stages.length ? `${P.name} is open` : `${st.name} complete`);
}
function auProjectsHtml() {
  const f = auRealm().treasury, have = auRealmCount("supply");
  return AU_PROJECTS.map(P => {
    const pr = auProject(P.id);
    const stages = P.stages.map((st, i) => {
      const done = i < pr.stage, cur = i === pr.stage, ok = cur && have >= st.supply && f >= st.cost;
      const need = cur ? `<div style="font-size:10.5px;color:${C.inkSoft};margin-top:2px">Needs ${st.supply} supply commission${st.supply > 1 ? "s" : ""} completed (${Math.min(have, st.supply)}/${st.supply}) and ${st.cost} funds</div>` : "";
      return `<div style="padding:10px;border-radius:12px;background:${C.card};margin-top:8px;${!done && !cur ? "opacity:.55" : ""}"><b class="disp" style="font-size:12px">${done ? "\u2705 " : ""}${st.name}</b>
        <div style="font-size:10.5px;margin-top:3px">${auFxText(st.fx)}</div>${need}
        ${cur ? `<button data-act="fundProject" data-arg="${P.id}" ${ok ? "" : "disabled"} class="disp" style="width:100%;padding:9px;border-radius:10px;font-weight:700;font-size:12px;margin-top:6px;background:${ok ? C.mageDeep : C.creamDeep};color:${ok ? "white" : C.inkSoft}">Fund this stage</button>` : ""}</div>`;
    }).join("");
    return `<div style="padding:14px;border-radius:16px;background:${C.creamDeep};text-align:left"><b class="disp" style="font-size:14px">${P.icon} ${P.name}</b>
      <div style="font-size:11.5px;color:${C.inkSoft};margin-top:4px">${P.text}</div>${pr.stage >= P.stages.length ? `<div style="font-size:11px;margin-top:6px;color:${C.sage}"><b>Complete</b></div>` : ""}${stages}</div>`;
  }).join("");
}
const AU_BATTLE_REALM = { bramble: { funds: 60, text: "Supply road defence", fx: { security: 4, merits: 5, trust: 1 } }, shadowwisps: { funds: 80, text: "Northern Road patrol", fx: { security: 5, merits: 5, trust: 1 } } };
function auBattleRealmReward(id) {
  const b = AU_BATTLE_REALM[id]; if (!b) return;
  auRealmAdd(b.funds, b.text); auApplyFx(b.fx);
}


/* =====================================================================
   Family & Correspondence (unlocks with ch064). Game-fiction mail only.
   - Letters are scripted from the chapters. Reading is free and never repeats an event.
   - A contact request is only a request: no reply is invented off-panel.
   - Gifts and the household goal use personal gold only. No rewards, no upkeep, no guilt, no daily tasks.
   - Nothing here touches the royal treasury.
   ===================================================================== */
function auFamily() {
  if (!state.family || typeof state.family !== "object") state.family = {};
  const f = state.family;
  if (!f.read || typeof f.read !== "object") f.read = {};
  if (!f.requests || typeof f.requests !== "object") f.requests = {};
  if (!Array.isArray(f.gifts)) f.gifts = [];
  if (!f.goal || typeof f.goal !== "object") f.goal = { target: 300, deferred: false, sent: 0 };
  return f;
}
const AU_LETTERS = [
  { id: "home_1", chapter: "ch064", from: "Home", title: "A letter from home",
    text: ["A letter from home.", "The words were only the beginning.", "\u201CLook how much he\u2019s grown.\u201D", "\u201CAnd we can write back.\u201D", "Home no longer felt quite so far away."] },
  { id: "home_2", chapter: "ch067", from: "Home", title: "Another little glimpse of home",
    text: ["Another little glimpse of home.", "\u201CThis might make bath time easier.\u201D", "But it cost more than she expected."] },
];
const auLetterOpen = l => auMilestoneReached("family") && !!(state.chapters && state.chapters.done && state.chapters.done[l.chapter]);
const auLettersUnread = () => AU_LETTERS.filter(l => auLetterOpen(l) && !auFamily().read[l.id]).length;
function openLetter(id) {
  const f = auFamily(); ui.letterOpen = ui.letterOpen === id ? null : id;
  if (ui.letterOpen && !f.read[id]) { f.read[id] = Date.now(); save(); }
  render();
}
function sendContactRequest(id) {
  if (!auMilestoneReached("family") || !(state.chapters.done && state.chapters.done.ch065)) return;
  const f = auFamily(); if (f.requests[id]) return;
  f.requests[id] = { ts: Date.now() }; save(); render(); showToast("Request sent");
}
const AU_GIFTS = [
  { id: "sweater", name: "Lilac sweater",      cost: 60 },
  { id: "rattle",  name: "Wooden rattle",      cost: 25 },
  { id: "rabbit",  name: "Plush rabbit",       cost: 40 },
  { id: "horse",   name: "Wooden toy horse",   cost: 50 },
];
function pickGift(id) { ui.giftPick = ui.giftPick === id ? null : id; render(); }
function sendGift(id) {
  const g = AU_GIFTS.find(x => x.id === id); if (!g || !(state.chapters.done && state.chapters.done.ch066)) return;
  if (state.player.gold < g.cost) { showToast("Not enough personal gold."); return; }
  state.player.gold -= g.cost; auFamily().gifts.unshift({ id, ts: Date.now() }); auFamily().gifts.length = Math.min(auFamily().gifts.length, 10);
  ui.giftPick = null; save(); render(); showToast(`${g.name} is on its way to Klyde`);
}
function goalStep(n) { const g = auFamily().goal; g.target = Math.max(100, Math.min(2000, g.target + (parseInt(n, 10) || 0))); save(); render(); }
function goalDefer() { const g = auFamily().goal; g.deferred = !g.deferred; save(); render(); }
function goalSend() {
  const g = auFamily().goal; if (g.sent || g.deferred || !(state.chapters.done && state.chapters.done.ch067)) return;
  if (state.player.gold < g.target) { showToast("Not enough personal gold."); return; }
  state.player.gold -= g.target; g.sent = Date.now(); save(); render(); showToast("The collapsible bath is on its way");
}
function auFamilyHtml() {
  const f = auFamily(), done = c => !!(state.chapters.done && state.chapters.done[c]), gold = state.player.gold;
  const box = inner => `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left">${inner}</div>`;
  const btn = (act, arg, label, on = true, soft = false) => `<button data-act="${act}" ${arg !== undefined ? `data-arg="${arg}"` : ""} ${on ? "" : "disabled"} class="disp" style="padding:8px 14px;border-radius:10px;font-weight:700;font-size:11.5px;background:${on ? (soft ? C.card : C.mageDeep) : C.creamDeep};color:${on ? (soft ? C.ink : "white") : C.inkSoft}">${label}</button>`;
  let out = `<p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Letters from home. Nothing here is required: no replies, no gifts, no schedule.</p>`;
  const letters = AU_LETTERS.filter(auLetterOpen);
  out += letters.map(l => {
    const open = ui.letterOpen === l.id, unread = !f.read[l.id];
    return box(`<div data-act="openLetter" data-arg="${l.id}" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center"><b class="disp" style="font-size:12.5px">${unread ? "\u25CF " : ""}\u2709\uFE0F ${l.title}</b><span style="font-size:10.5px;color:${C.inkSoft}">${l.from}</span></div>
      ${open ? `<div style="font-size:11.5px;color:${C.ink};margin-top:8px;line-height:1.5">${l.text.map(t => `<div>${t}</div>`).join("")}</div>` : ""}`);
  }).join("");
  if (done("ch065")) {
    const req = f.requests.daughter;
    out += box(`<b class="disp" style="font-size:12.5px">\uD83D\uDD4A\uFE0F A request to Mama</b>
      <div style="font-size:11.5px;color:${C.inkSoft};margin:4px 0 8px">\u201CMama, could you help me get in touch with her?\u201D A request is a hope, not a promise. Replies arrive only when the story brings them.</div>
      ${req ? `<div style="font-size:11px;color:${C.sage}"><b>Request sent</b> \u00B7 ${new Date(req.ts).toLocaleDateString()}</div>` : btn("sendContactRequest", "daughter", "Send the request")}`);
  }
  if (done("ch066")) {
    const pick = AU_GIFTS.find(g => g.id === ui.giftPick);
    const list = AU_GIFTS.map(g => `<button data-act="pickGift" data-arg="${g.id}" class="disp" style="padding:7px 10px;border-radius:10px;font-size:11px;font-weight:700;margin:3px 4px 0 0;background:${ui.giftPick === g.id ? C.mageSoft : C.card};color:${C.ink}">${g.name} \u00B7 ${g.cost}</button>`).join("");
    const sent = f.gifts.slice(0, 3).map(x => { const g = AU_GIFTS.find(y => y.id === x.id); return g ? `<div style="font-size:10.5px;color:${C.inkSoft}">${g.name} \u00B7 ${new Date(x.ts).toLocaleDateString()} \u00B7 sent with the courier</div>` : ""; }).join("");
    out += box(`<b class="disp" style="font-size:12.5px">\uD83C\uDF81 A small gift for Klyde</b>
      <div style="font-size:11.5px;color:${C.inkSoft};margin:4px 0 6px">\u201CA small gift could still reach home.\u201D Paid from your own purse (\uD83E\uDE99 ${gold.toLocaleString()}). Optional, and it earns nothing.</div>
      <div>${list}</div>
      ${pick ? `<div style="margin-top:8px">${btn("sendGift", pick.id, `Send ${pick.name} for ${pick.cost} gold`, gold >= pick.cost)}${gold >= pick.cost ? "" : `<span style="font-size:10.5px;color:${C.inkSoft}"> Not enough gold</span>`}</div>` : ""}
      ${sent ? `<div style="margin-top:8px">${sent}</div>` : ""}`);
  }
  if (done("ch067")) {
    const g = f.goal, pct = Math.min(100, Math.round(gold / g.target * 100));
    out += box(`<b class="disp" style="font-size:12.5px">\uD83D\uDECF\uFE0F Household goal: a collapsible bath</b>
      <div style="font-size:11.5px;color:${C.inkSoft};margin:4px 0 6px">\u201CI think we should save first.\u201D \u201CThen we\u2019ll save for it.\u201D A goal, not a bill: nothing is taken until you choose to send it.</div>
      ${g.sent ? `<div style="font-size:11px;color:${C.sage}"><b>Sent</b> \u00B7 ${new Date(g.sent).toLocaleDateString()}</div>` :
      g.deferred ? `<div style="font-size:11px;color:${C.inkSoft}">Postponed for another day.</div><div style="margin-top:8px">${btn("goalDefer", undefined, "Pick it up again", true, true)}</div>` :
      `<div style="display:flex;justify-content:space-between;font-size:11px"><span>Your purse: \uD83E\uDE99 ${gold.toLocaleString()}</span><b>Goal: ${g.target.toLocaleString()}</b></div>
       <div style="height:7px;border-radius:9999px;background:${C.card};overflow:hidden;margin:5px 0 8px"><div style="height:7px;width:${pct}%;background:${C.mageDeep}"></div></div>
       <div style="display:flex;gap:6px;flex-wrap:wrap">${btn("goalStep", -50, "\u2212 50", g.target > 100, true)}${btn("goalStep", 50, "+ 50", g.target < 2000, true)}${btn("goalDefer", undefined, "Postpone", true, true)}${btn("goalSend", undefined, `Send it (${g.target})`, gold >= g.target)}</div>`}`);
  }
  if (done("ch068")) out += `<p style="font-size:11px;color:${C.inkSoft};text-align:center;margin:12px 0 0">\u201CWe can stay close to our families.\u201D</p>`;
  if (!letters.length && !done("ch065")) out += `<p style="font-size:12px;color:${C.inkSoft}">No letters have arrived yet.</p>`;
  return out;
}


/* =====================================================================
   Advisor Inbox (unlocks with ch070). Joy handles routine administration; royal decisions arrive here.
   It is a VIEW over the existing petitions, projects and decrees: approving calls the same actions
   (resolvePetition / fundProject / enactDecree / fundDecree), so nothing is queued or charged twice.
   Defer keeps an item pending; decline only hides it from this inbox (it can be reconsidered, and
   the item stays in its own screen). Confidential petitions are never named in reports.
   Before ch079 San is the approving sovereign and Joel answers defence matters; from ch079 the two are equal.
   ===================================================================== */
function auAdvisorState() {
  if (!state.advisor || typeof state.advisor !== "object") state.advisor = {};
  if (!state.advisor.status || typeof state.advisor.status !== "object") state.advisor.status = {};
  return state.advisor.status;
}
const auAdvisorStatus = key => auAdvisorState()[key] || "pending";
const auEqualSovereigns = () => !!(state.chapters && state.chapters.done && state.chapters.done.ch079);
function auApprover(p) {
  if (p.who === "joel") return "Joel";
  return auEqualSovereigns() && p.type !== "petition" ? "San and Joel, jointly" : "San";
}
function auAdvisorProposals() {
  const out = [], r = auRealm(), f = r.treasury;
  if (auMilestoneReached("decree")) Object.keys(AU_ROYAL_DECREES).forEach(id => {
    const D = AU_ROYAL_DECREES[id], d = auDecreeOf(id);
    if (!d.enacted) out.push({ key: `decree:${id}`, type: "decree", who: "san", title: D.name, sub: D.text, options: [{ label: D.enact.label, cost: D.enact.cost, fx: D.enact.fx, ok: f >= D.enact.cost, why: "Not enough royal funds" }] });
    else { const t = D.tiers[d.tier]; if (t) out.push({ key: `decree:${id}`, type: "decree", who: "san", title: `${D.name}: ${t.name}`, sub: t.text, options: [{ label: "Establish", cost: t.cost, fx: t.fx, ok: f >= t.cost, why: "Not enough royal funds" }] }); }
  });
  if (auMilestoneReached("projects")) AU_PROJECTS.forEach(P => {
    const pr = auProject(P.id), st = P.stages[pr.stage]; if (!st) return;
    const have = auRealmCount("supply"), ok = have >= st.supply && f >= st.cost;
    out.push({ key: `project:${P.id}`, type: "project", who: "san", title: `${P.name}: ${st.name}`, sub: P.text, options: [{ label: "Fund this stage", cost: st.cost, fx: st.fx, ok, why: have < st.supply ? `Needs ${st.supply} supply commissions (${have} done)` : "Not enough royal funds" }] });
  });
  if (auMilestoneReached("petitions")) AU_PETITIONS.filter(auPetitionVisible).forEach(q => {
    if (r.petitions[q.id]) return;
    out.push({ key: `petition:${q.id}`, type: "petition", who: q.who, conf: !!q.confidential, title: q.confidential ? "Confidential petition" : q.title, sub: q.confidential ? q.cat : `${q.cat}. ${q.text}`, pid: q.id,
      options: q.options.map((o, i) => ({ label: o.label, cost: o.cost, fx: o.fx, arg: `${q.id}:${i}`, ok: f >= o.cost && !(o.needsTier && auDecreeTier(q.needs) < o.needsTier), why: o.needsTier && auDecreeTier(q.needs) < o.needsTier ? "Needs the Legal Aid Office" : "Not enough royal funds" })) });
  });
  return out;
}
function advisorPick(k) { ui.advPick = ui.advPick === k ? null : k; render(); }
function advisorSet(a) { const [key, st] = String(a).split("|"); const s = auAdvisorState(); if (st === "pending") delete s[key]; else s[key] = st; ui.advPick = null; save(); render(); }
function advisorApprove(k) {
  const parts = String(k).split(":"); const type = parts[0];
  if (!auMilestoneReached("advisor")) return;
  const before = auRealm().treasury;
  if (type === "decree") { const id = parts[1], d = auDecreeOf(id); d.enacted ? fundDecree(id) : enactDecree(id); }
  else if (type === "project") fundProject(parts[1]);
  else if (type === "petition") resolvePetition(`${parts[1]}:${parts[2]}`);
  ui.advPick = null; render();
}
function auAdvisorHtml() {
  const r = auRealm(), props = auAdvisorProposals(), st = props.map(p => [p, auAdvisorStatus(p.key)]);
  const box = inner => `<div style="padding:12px;border-radius:14px;background:${C.creamDeep};margin-bottom:10px;text-align:left">${inner}</div>`;
  const stats = Object.keys(AU_STATS).filter(k => k !== "welfare" || auMilestoneReached("decree")).map(k => `${AU_STATS[k].icon} ${AU_STATS[k].name} ${r.stats[k]}`).join(" \u00B7 ");
  const answered = Object.keys(r.petitions).length, done = Object.values(r.done).reduce((a, b) => a + b, 0);
  const lines = [`Royal funds: ${r.treasury.toLocaleString()}`, stats, `Commissions completed: ${done}`, `Petitions answered: ${answered}`].filter(Boolean);
  let out = box(`<b class="disp" style="font-size:12.5px">\uD83D\uDCCB Routine report</b><div style="font-size:10.5px;color:${C.inkSoft};margin:2px 0 6px">Imperial Advisor Joy \u00B7 administration, officials and couriers are in hand.</div>${lines.map(l => `<div style="font-size:11.5px">${l}</div>`).join("")}`);
  const card = (p, status) => {
    const picked = key => ui.advPick === key;
    const opts = p.options.map((o, i) => {
      const key = p.type === "petition" ? `${p.key}:${i}` : p.key, pk = picked(key);
      return `<div style="padding:9px;border-radius:12px;background:${pk ? C.mageSoft : C.card};margin-top:8px"><b class="disp" style="font-size:12px">${o.label}</b> <span style="font-size:11px;color:${C.inkSoft}">\u00B7 ${o.cost} funds</span>
        <div style="font-size:10.5px;margin-top:2px">${auFxText(o.fx)}</div>
        ${status !== "pending" ? "" : pk ? `<button data-act="advisorApprove" data-arg="${key}" ${o.ok ? "" : "disabled"} class="disp" style="width:100%;padding:8px;border-radius:10px;font-weight:700;font-size:12px;margin-top:6px;background:${o.ok ? C.mageDeep : C.creamDeep};color:${o.ok ? "white" : C.inkSoft}">${o.ok ? `Approve \u00B7 ${auApprover(p)}` : o.why}</button>` :
        `<button data-act="advisorPick" data-arg="${key}" class="disp" style="width:100%;padding:7px;border-radius:10px;font-weight:700;font-size:11.5px;margin-top:6px;background:${C.creamDeep};color:${C.ink}">Review</button>`}</div>`;
    }).join("");
    const acts = status === "pending" ? `<div style="display:flex;gap:6px;margin-top:8px"><button data-act="advisorSet" data-arg="${p.key}|deferred" class="disp" style="flex:1;padding:7px;border-radius:10px;font-size:11px;font-weight:700;background:${C.card};color:${C.ink}">Defer</button><button data-act="advisorSet" data-arg="${p.key}|declined" class="disp" style="flex:1;padding:7px;border-radius:10px;font-size:11px;font-weight:700;background:${C.card};color:${C.inkSoft}">Decline</button></div>`
      : `<button data-act="advisorSet" data-arg="${p.key}|pending" class="disp" style="width:100%;padding:7px;border-radius:10px;font-size:11px;font-weight:700;margin-top:8px;background:${C.card};color:${C.ink}">${status === "deferred" ? "Bring back to the top" : "Reconsider"}</button>`;
    return box(`<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><b class="disp" style="font-size:12.5px">${p.conf ? "\uD83D\uDD12 " : ""}${p.title}</b><span style="font-size:10px;color:${C.inkSoft}">${p.type}</span></div>
      <div style="font-size:11px;color:${C.inkSoft};margin-top:3px">${p.sub}</div><div style="font-size:10.5px;color:${C.inkSoft};margin-top:3px">For the decision of ${auApprover(p)}</div>${opts}${acts}`);
  };
  const sect = (title, rows, status) => rows.length ? `<p class="disp" style="font-size:11px;font-weight:700;color:${C.inkSoft};margin:12px 0 6px">${title}</p>${rows.map(([p]) => card(p, status)).join("")}` : "";
  const pend = st.filter(x => x[1] === "pending"), def = st.filter(x => x[1] === "deferred"), dec = st.filter(x => x[1] === "declined");
  out += pend.length ? sect("AWAITING YOUR DECISION", pend, "pending") : `<p style="font-size:12px;color:${C.inkSoft};margin:0 0 10px">Nothing needs a royal decision right now.</p>`;
  out += sect("DEFERRED", def, "deferred") + sect("DECLINED", dec, "declined");
  return out;
}

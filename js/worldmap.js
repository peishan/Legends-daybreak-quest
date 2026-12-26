/* =====================================================================
   Aurelune Journey: illustrated world map for the Explore tab.
   A winding celestial trail through every location, drawn as SVG so it
   scales on any screen. Each stop is a tappable hotspot (data-act),
   like the zone maps in the earlier Daybreak games.
   Loaded before app.js.
   ===================================================================== */
const WM_W = 400, WM_STEP = 56, WM_TOP = 150;
const WM_REGIONS = [
  { from: 1,   name: "The Home Lands" },
  { from: 18,  name: "The Reaches" },
  { from: 40,  name: "The Heights" },
  { from: 100, name: "Beyond the Horizon" },
];

function wmOrder() {
  return LOCATIONS.map((l, i) => ({ l, i })).sort((a, b) => (a.l.unlockLv || 1) - (b.l.unlockLv || 1) || a.i - b.i).map(o => o.l);
}
// extra gap before each region after the first, so the banner has its own row
function wmRegionStart(order, r) { return order.findIndex(l => (l.unlockLv || 1) >= r.from); }
function wmPoints(order) {
  const starts = WM_REGIONS.slice(1).map(r => wmRegionStart(order, r)).filter(i => i > 0);
  return order.map((_, i) => ({ x: 200 + 108 * Math.sin(i * 0.72 + 0.4), y: WM_TOP + i * WM_STEP + starts.filter(s => s <= i).length * 44 }));
}

function renderWorldMapSvg() {
  const order = wmOrder(), n = order.length;
  const pts = wmPoints(order);
  const H = pts[n - 1].y + 130;
  const trail = pts.map((p, i) => i === 0 ? `M${p.x.toFixed(1)} ${p.y}` : `S${((pts[i - 1].x + p.x) / 2 + (i % 2 ? 30 : -30)).toFixed(1)} ${((pts[i - 1].y + p.y) / 2).toFixed(1)} ${p.x.toFixed(1)} ${p.y}`).join(" ");
  // deterministic stars
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 70 }, () => `<circle cx="${(rnd() * WM_W).toFixed(0)}" cy="${(rnd() * H).toFixed(0)}" r="${(0.5 + rnd() * 1.1).toFixed(1)}" fill="#F5F0E6" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`).join("");
  // region banners
  const regions = WM_REGIONS.map(r => {
    const idx = order.findIndex(l => (l.unlockLv || 1) >= r.from);
    if (idx < 0) return "";
    const y = idx === 0 ? 62 : pts[idx].y - 46;
    return `<g><line x1="40" x2="360" y1="${y}" y2="${y}" stroke="#D6B36A" stroke-opacity=".35" stroke-dasharray="2 5"/><text x="200" y="${y - 6}" text-anchor="middle" class="wm-region">✦ ${r.name} ✦</text></g>`;
  }).join("");
  const nodes = order.map((loc, i) => {
    const p = pts[i], unlocked = state.player.level >= (loc.unlockLv || 1);
    const remaining = LOCATION_COOLDOWN_MS - (ui.now - (state.locations[loc.id] || 0));
    const ready = unlocked && remaining <= 0;
    const left = p.x > 200, lx = left ? p.x - 26 : p.x + 26, anchor = left ? "end" : "start";
    const sub = unlocked ? (ready ? "Ready" : fmtMs(remaining)) : `Lv.${loc.unlockLv}`;
    const fill = !unlocked ? "#2a2f5a" : ready ? "#8063B7" : "#3B4F95";
    const stroke = !unlocked ? "#4a5190" : ready ? "#D6B36A" : "#9A7B3A";
    return `<g ${unlocked ? `data-act="openZoneDetail" data-arg="${loc.id}"` : ""} style="cursor:${unlocked ? "pointer" : "default"}" opacity="${unlocked ? 1 : .62}">
      ${ready ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="24" fill="none" stroke="#D6B36A" stroke-width="1.5" class="wm-pulse"/>` : ""}
      <circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <text x="${p.x.toFixed(1)}" y="${p.y + 6}" text-anchor="middle" font-size="17">${unlocked ? loc.icon : "🔒"}</text>
      <text x="${lx.toFixed(1)}" y="${p.y - 1}" text-anchor="${anchor}" class="wm-name">${loc.name}</text>
      <text x="${lx.toFixed(1)}" y="${p.y + 11}" text-anchor="${anchor}" class="wm-sub" fill="${ready ? "#D6B36A" : "#B3B0D6"}">${sub}</text>
    </g>`;
  }).join("");
  // frontier marker: the furthest unlocked stop
  let fi = -1; order.forEach((l, i) => { if (state.player.level >= (l.unlockLv || 1)) fi = i; });
  const fp = fi >= 0 ? pts[fi] : null;
  const marker = fp ? `<g transform="translate(${(fp.x + (fp.x > 200 ? 28 : -28)).toFixed(1)} ${fp.y - 22})"><text text-anchor="middle" font-size="15" class="wm-bob">🧙</text></g>` : "";
  return `<div class="wm-frame"><svg viewBox="0 0 ${WM_W} ${H}" width="100%" role="img" aria-label="World map of Aurelune" style="display:block">
    <defs>
      <linearGradient id="wmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171B35"/><stop offset=".5" stop-color="#232A5E"/><stop offset="1" stop-color="#293B78"/></linearGradient>
      <radialGradient id="wmglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8063B7" stop-opacity=".35"/><stop offset="1" stop-color="#8063B7" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${WM_W}" height="${H}" fill="url(#wmsky)"/>${stars}
    <circle cx="330" cy="46" r="70" fill="url(#wmglow)"/>
    <path d="M340 22a22 22 0 1 0 14 40a17 17 0 1 1 -14 -40z" fill="#F5F0E6" opacity=".9"/>
    <path d="${trail}" fill="none" stroke="#C6B4E7" stroke-opacity=".14" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${trail}" fill="none" stroke="#F5F0E6" stroke-opacity=".10" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${trail}" fill="none" stroke="#D6B36A" stroke-width="2.2" stroke-dasharray="3 7" stroke-linecap="round"/>
    ${regions}${nodes}${marker}
    <text x="200" y="${H - 38}" text-anchor="middle" class="wm-region" opacity=".7">More roads will open as you grow</text>
  </svg></div>`;
}

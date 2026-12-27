/* =====================================================================
   Aurelune Journey: world map for the Explore tab.
   Three region maps (Home Lands, Reaches, Heights), each a 1000 x 1400
   canvas with a winding road and a tappable marker per location.
   If a painting exists at region.art it is shown under the markers;
   otherwise a drawn celestial map is used, so the game never breaks.
   To fine-tune marker spots on new artwork, add entries to WM_OVERRIDE
   ({ locationId: [x, y] } in 1000 x 1400 space; "camp" is the start of
   Home Lands). Loaded before app.js.
   ===================================================================== */
const WM_W = 1000, WM_H = 1400;
const WM_REGIONS = [
  { id: "home",    name: "Home Lands", from: 1,  to: 17,   art: "assets/maps/home-lands.webp", camp: true },
  { id: "reaches", name: "Reaches",    from: 18, to: 39,   art: "assets/maps/reaches.webp" },
  { id: "heights", name: "Heights",    from: 40, to: 99,   art: "assets/maps/heights.webp" },
  { id: "beyond",  name: "Beyond",     from: 100, to: 9999, art: "assets/maps/beyond.webp" },   // Lv 100+; drawn map until its painting exists
];
// label side per stop where the default (toward the map centre) would collide: "l" or "r"
const WM_SIDE = { forest: "r", lake: "r", watchtower: "l", waypost: "r" };
const WM_OVERRIDE = {
  // Home Lands painting (assets/maps/home-lands.webp)
  camp: [150, 105], forest: [605, 150], market: [770, 228], fountain: [790, 335], lake: [690, 478],
  watchtower: [440, 505], stormcorner: [290, 648], ruins: [150, 790], senedrahideout: [335, 890],
  peak: [485, 955], grove: [715, 1075], causeway: [790, 1240],
  // Reaches painting (assets/maps/reaches.webp)
  quietstacks: [745, 155], canyon: [715, 335], archive: [445, 470], fernlight: [235, 655],
  cliffs: [255, 835], glassdesert: [695, 960], waypost: [600, 1165],
  // Heights painting (assets/maps/heights.webp)
  duskmere: [720, 130], riftgardens: [800, 258], lastrise: [790, 392], daybreakspire: [500, 525],
  evertide: [480, 785], clockwork: [270, 875], windrest: [250, 1072], unwritten: [335, 1310],
  // Beyond painting (assets/maps/beyond.webp)
  dawnless: [745, 310], horizon: [405, 895],
};

function wmOrder() {
  return LOCATIONS.map((l, i) => ({ l, i })).sort((a, b) => (a.l.unlockLv || 1) - (b.l.unlockLv || 1) || a.i - b.i).map(o => o.l);
}
function wmRegionOf(lv) { return WM_REGIONS.find(r => lv >= r.from && lv <= r.to) || WM_REGIONS[WM_REGIONS.length - 1]; }
function wmStops(region) {
  const stops = wmOrder().filter(l => wmRegionOf(l.unlockLv || 1).id === region.id).map(l => ({ id: l.id, loc: l }));
  if (region.camp) stops.unshift({ id: "camp", loc: null });
  return stops;
}
function wmPoints(stops) {
  const m = stops.length;
  return stops.map((s, i) => WM_OVERRIDE[s.id] ? { x: WM_OVERRIDE[s.id][0], y: WM_OVERRIDE[s.id][1] }
    : { x: 500 + 250 * Math.sin(i * 0.95 + 0.5), y: m === 1 ? 700 : 170 + i * (1060 / (m - 1)) });
}
function wmFrontierRegion() {
  let r = WM_REGIONS[0]; wmOrder().forEach(l => { if (state.player.level >= (l.unlockLv || 1)) r = wmRegionOf(l.unlockLv || 1); }); return r;
}
function setWmRegion(id) { ui.wmRegion = id; render(); }
const WM_ART_MISSING = new Set();   // paintings that failed to load; not requested again this session
function wmArtFail(img) { WM_ART_MISSING.add(img.getAttribute("src")); const f = img.closest(".wm-frame"); if (f) f.classList.remove("has-art"); img.remove(); }

function renderWorldMapSvg() {
  const region = WM_REGIONS.find(r => r.id === ui.wmRegion) || wmFrontierRegion();
  const stops = wmStops(region), pts = wmPoints(stops), n = stops.length;
  const tabs = `<div class="wm-tabs">${WM_REGIONS.map(r => {
    const open = state.player.level >= r.from;
    return `<button class="disp wm-tab${r.id === region.id ? " on" : ""}" data-act="setWmRegion" data-arg="${r.id}">${r.name}<small>${open ? `Lv ${r.from}+` : `🔒 Lv ${r.from}`}</small></button>`;
  }).join("")}</div>`;
  const trail = pts.map((p, i) => i === 0 ? `M${p.x.toFixed(0)} ${p.y.toFixed(0)}` : `S${((pts[i - 1].x + p.x) / 2 + (i % 2 ? 90 : -90)).toFixed(0)} ${((pts[i - 1].y + p.y) / 2).toFixed(0)} ${p.x.toFixed(0)} ${p.y.toFixed(0)}`).join(" ");
  let seed = region.id.length * 13 + 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 80 }, () => `<circle cx="${(rnd() * WM_W).toFixed(0)}" cy="${(rnd() * WM_H).toFixed(0)}" r="${(1.2 + rnd() * 2.6).toFixed(1)}" fill="#F5F0E6" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`).join("");
  const drawn = `<svg class="wm-base" viewBox="0 0 ${WM_W} ${WM_H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="wmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171B35"/><stop offset=".55" stop-color="#232A5E"/><stop offset="1" stop-color="#293B78"/></linearGradient>
    <radialGradient id="wmglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8063B7" stop-opacity=".35"/><stop offset="1" stop-color="#8063B7" stop-opacity="0"/></radialGradient></defs>
    <rect width="${WM_W}" height="${WM_H}" fill="url(#wmsky)"/>${stars}<circle cx="820" cy="140" r="190" fill="url(#wmglow)"/>
    <path d="M850 80a60 60 0 1 0 38 108a46 46 0 1 1 -38 -108z" fill="#F5F0E6" opacity=".9"/>
    <path d="${trail}" fill="none" stroke="#C6B4E7" stroke-opacity=".14" stroke-width="190" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${trail}" fill="none" stroke="#F5F0E6" stroke-opacity=".10" stroke-width="110" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${trail}" fill="none" stroke="#D6B36A" stroke-width="6" stroke-dasharray="8 18" stroke-linecap="round"/></svg>`;
  let fi = -1; stops.forEach((s, i) => { if (!s.loc || state.player.level >= (s.loc.unlockLv || 1)) fi = i; });
  const marks = stops.map((s, i) => {
    const p = pts[i], left = WM_SIDE[s.id] ? WM_SIDE[s.id] === "l" : p.x > 500, lx = left ? p.x - 58 : p.x + 58, anchor = left ? "end" : "start";
    if (!s.loc) return `<g data-act="setTab" data-arg="home" style="cursor:pointer"><circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="44" fill="#863B50" stroke="#D6B36A" stroke-width="7"/><text x="${p.x.toFixed(0)}" y="${(p.y + 15).toFixed(0)}" text-anchor="middle" font-size="42">🏕️</text><text x="${lx.toFixed(0)}" y="${(p.y + 4).toFixed(0)}" text-anchor="${anchor}" class="wm-name">Aurelune Camp</text><text x="${lx.toFixed(0)}" y="${(p.y + 34).toFixed(0)}" text-anchor="${anchor}" class="wm-sub" fill="#D6B36A">Start here</text></g>`;
    const loc = s.loc, unlocked = state.player.level >= (loc.unlockLv || 1);
    const remaining = LOCATION_COOLDOWN_MS - (ui.now - (state.locations[loc.id] || 0)), ready = unlocked && remaining <= 0;
    const sub = unlocked ? (ready ? "Ready" : fmtMs(remaining)) : `Lv.${loc.unlockLv}`;
    const fill = !unlocked ? "#2a2f5a" : ready ? "#8063B7" : "#3B4F95", stroke = !unlocked ? "#4a5190" : ready ? "#D6B36A" : "#9A7B3A";
    return `<g ${unlocked ? `data-act="openZoneDetail" data-arg="${loc.id}"` : ""} style="cursor:${unlocked ? "pointer" : "default"}" opacity="${unlocked ? 1 : .68}">
      ${ready ? `<circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="58" fill="none" stroke="#D6B36A" stroke-width="4" class="wm-pulse"/>` : ""}
      <circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="44" fill="${fill}" stroke="${stroke}" stroke-width="7"/>
      <text x="${p.x.toFixed(0)}" y="${(p.y + 15).toFixed(0)}" text-anchor="middle" font-size="42">${unlocked ? loc.icon : "🔒"}</text>
      <text x="${lx.toFixed(0)}" y="${(p.y + 4).toFixed(0)}" text-anchor="${anchor}" class="wm-name">${loc.name}</text>
      <text x="${lx.toFixed(0)}" y="${(p.y + 34).toFixed(0)}" text-anchor="${anchor}" class="wm-sub" fill="${ready ? "#D6B36A" : "#C6B4E7"}">${sub}</text></g>`;
  }).join("");
  const fp = fi >= 0 ? pts[fi] : null;
  const wiz = fp ? `<text x="${(fp.x + (fp.x > 500 ? 70 : -70)).toFixed(0)}" y="${(fp.y - 52).toFixed(0)}" text-anchor="middle" font-size="40" class="wm-bob">🧙</text>` : "";
  const haveArt = !WM_ART_MISSING.has(region.art);
  return `${tabs}<div class="wm-frame${haveArt ? " has-art" : ""}" style="aspect-ratio:${WM_W}/${WM_H}">${drawn}
    ${haveArt ? `<img class="wm-art" src="${region.art}" alt="${region.name} map" decoding="sync" onerror="wmArtFail(this)" draggable="false" />` : ""}
    <svg class="wm-marks" viewBox="0 0 ${WM_W} ${WM_H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of the ${region.name}">${marks}${wiz}</svg></div>`;
}

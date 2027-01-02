/* =====================================================================
   Daybreak v16.1: character sprites, battle stage, tab banners, music.
   Loaded after rpg.js and before app.js. Overrides chibi() from rpg.js.
   ===================================================================== */

/* ---------------- character sprites ---------------- */
const CHAR_DEFS = {
  hero:     { s:1,    skin:"#f2d0b0", outfit:"#6f4f92", trim:"#d9a441", hair:"#3b2a30", style:"hat",   hat:"#8e6fb0", prop:"staff",  dress:true },
  joel:     { s:1.06, skin:"#e0b48c", outfit:"#3f6fb5", trim:"#cfd5e0", hair:"#2b2124", style:"short", prop:"shield" },
  aisyah:   { s:1,    skin:"#e0b48c", outfit:"#4f9a6a", trim:"#e8d9a0", hair:"#4a2a1c", style:"pony",  prop:"sword" },
  mezstorm: { s:1,    skin:"#f2d0b0", outfit:"#c24f8f", trim:"#f6c7e0", hair:"#e58bb5", style:"long",  prop:"note",   dress:true },
  eliz:     { s:.82,  skin:"#f2d0b0", outfit:"#e98fa3", trim:"#ffffff", hair:"#2b2124", style:"twin",  prop:"heart",  dress:true },
  senedra:  { s:.84,  skin:"#d9a27a", outfit:"#e0a83a", trim:"#fff3c4", hair:"#5a3320", style:"pony",  prop:"star" },
  zaki:     { s:.86,  skin:"#d9a27a", outfit:"#d9733a", trim:"#6b4a33", hair:"#2b2124", style:"spiky", prop:"hammer" },
};
function charBody(id) {
  const d = CHAR_DEFS[id] || CHAR_DEFS.hero;
  let { skin, outfit, trim, hair, style, hat, prop, dress } = d;
  const look = (id === "hero" && typeof heroLook === "function") ? heroLook() : null;
  if (look) outfit = look.outfit;
  const dk = "rgba(0,0,0,.28)";
  // hair behind head
  let back = "";
  if (style === "long") back = `<path d="M-10 -36 Q-12 -14 -8 -12 L8 -12 Q12 -14 10 -36 Z" fill="${hair}"/>`;
  if (style === "pony") back = `<path d="M8 -38 Q20 -36 17 -24 Q14 -30 8 -30 Z" fill="${hair}"/>`;
  if (style === "twin") back = `<circle cx="-11" cy="-31" r="4.6" fill="${hair}"/><circle cx="11" cy="-31" r="4.6" fill="${hair}"/>`;
  const legs = `<rect x="-5.5" y="-9" width="4.4" height="9" rx="1.5" fill="#3a2d33"/><rect x="1.1" y="-9" width="4.4" height="9" rx="1.5" fill="#3a2d33"/>`;
  const bodyPath = dress
    ? `<path d="M-11 -5 L-7 -27 L7 -27 L11 -5 Z" fill="${outfit}"/><path d="M-11 -5 L11 -5 L10 -2 L-10 -2Z" fill="${trim}"/>`
    : `<path d="M-8 -9 L-9 -27 L9 -27 L8 -9 Z" fill="${outfit}"/><rect x="-8.6" y="-14" width="17.2" height="2.6" fill="${trim}"/>`;
  const arms = `<rect x="-12.5" y="-26" width="4" height="12" rx="2" fill="${outfit}"/><rect x="8.5" y="-26" width="4" height="12" rx="2" fill="${outfit}"/><circle cx="-10.5" cy="-13" r="2.3" fill="${skin}"/><circle cx="10.5" cy="-13" r="2.3" fill="${skin}"/>`;
  const head = `<circle cx="0" cy="-35" r="9.4" fill="${skin}"/><circle cx="-5.6" cy="-32" r="1.7" fill="#ff8aa0" opacity=".35"/><circle cx="5.6" cy="-32" r="1.7" fill="#ff8aa0" opacity=".35"/>
    <ellipse cx="-3.4" cy="-35" rx="1.5" ry="2" fill="#2b1f26"/><ellipse cx="3.4" cy="-35" rx="1.5" ry="2" fill="#2b1f26"/><circle cx="-3" cy="-35.8" r=".6" fill="#fff"/><circle cx="3.8" cy="-35.8" r=".6" fill="#fff"/>
    <path d="M-2 -30.6 Q0 -29 2 -30.6" stroke="#b8715c" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  let front = "";
  if (style === "hat") front = `<path d="M-12 -39 L2 -64 L11.5 -39 Z" fill="${hat}"/><ellipse cx="0" cy="-39" rx="14" ry="3.4" fill="${hat}"/><rect x="-10.5" y="-42" width="21" height="3" fill="${trim}"/><circle cx="2" cy="-63" r="2" fill="#f2c14e"/>`;
  else if (style === "short") front = `<path d="M-9.6 -36 Q-9 -47 0 -46.5 Q9 -47 9.6 -36 Q5 -40 0 -39.5 Q-5 -40 -9.6 -36Z" fill="${hair}"/>`;
  else if (style === "pony" || style === "twin") front = `<path d="M-9.6 -36 Q-9.5 -47.5 0 -47 Q9.5 -47.5 9.6 -36 Q4 -41 -1 -40 Q-6 -40.5 -9.6 -36Z" fill="${hair}"/>${style === "twin" ? `<rect x="-11.6" y="-33" width="2.4" height="2.4" fill="#fff"/><rect x="9.2" y="-33" width="2.4" height="2.4" fill="#fff"/>` : ""}`;
  else if (style === "long") front = `<path d="M-10 -34 Q-10.5 -47.5 0 -47 Q10.5 -47.5 10 -34 Q5 -40 0 -39 Q-5 -40 -10 -34Z" fill="${hair}"/>`;
  else if (style === "spiky") front = `<path d="M-9.6 -36 L-8 -48 L-4 -42 L0 -50 L4 -42 L8 -48 L9.6 -36 Q4 -40 0 -39.5 Q-4 -40 -9.6 -36Z" fill="${hair}"/><rect x="-8" y="-43" width="16" height="3.2" rx="1.2" fill="#9a8a60"/><circle cx="-4.5" cy="-41.4" r="2.1" fill="#bfe6f2" stroke="#6b4a33" stroke-width=".8"/><circle cx="4.5" cy="-41.4" r="2.1" fill="#bfe6f2" stroke="#6b4a33" stroke-width=".8"/>`;
  let pr = "";
  if (prop === "staff") pr = look ? heroStaffSvg(look) : `<line x1="16" y1="2" x2="16" y2="-52" stroke="#7a5a3a" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="-56" r="4.5" fill="#f2c14e"/><circle cx="16" cy="-56" r="9" fill="#f2c14e" opacity=".25"/>`;
  if (prop === "shield") pr = `<path d="M-23 -26 L-12 -26 L-12 -14 Q-17.5 -8 -23 -14Z" fill="${trim}" stroke="#7a8190" stroke-width="1"/><path d="M-17.5 -25 V-11" stroke="${outfit}" stroke-width="2"/>`;
  if (prop === "sword") pr = `<line x1="16" y1="-12" x2="16" y2="-42" stroke="#dfe5ee" stroke-width="2.6" stroke-linecap="round"/><rect x="12" y="-14" width="8" height="2.4" fill="#d9a441"/>`;
  if (prop === "hammer") pr = `<line x1="15" y1="-10" x2="15" y2="-34" stroke="#7a5a3a" stroke-width="2.4" stroke-linecap="round"/><rect x="9.5" y="-40" width="11" height="7" rx="1.5" fill="#8a8a96"/>`;
  if (prop === "note") pr = `<text x="15" y="-30" font-size="12" fill="${trim}" font-family="serif">♪</text>`;
  if (prop === "heart") pr = `<text x="11" y="-25" font-size="10" fill="#ff5c7a">♥</text>`;
  if (prop === "star") pr = `<text x="11" y="-25" font-size="10" fill="#ffcf40">★</text>`;
  return `<ellipse cx="0" cy="1" rx="13" ry="3.4" fill="${dk}"/>${look ? heroGearBack(look) : ""}${back}${legs}${bodyPath}${arms}${head}${front}${look ? heroGearFront(look) : ""}${pr}`;
}
function chibi(x, y, o) {
  const id = (o && o.id) || "hero";
  const d = CHAR_DEFS[id] || CHAR_DEFS.hero;
  const act = id === "soel" ? "sceneTalk" : "sceneTalk";
  return `<g class="hot" data-act="${act}" data-arg="${id}" transform="translate(${x} ${y}) scale(${d.s})"><rect x="-18" y="-66" width="36" height="70" fill="transparent"/><g class="bob" style="animation-delay:${(Math.random() * 1.5).toFixed(2)}s">${charBody(id)}</g></g>`;
}
function spriteSvg(id, px) {
  const w = px || 48, h = Math.round(w * 74 / 52);
  return `<svg viewBox="-26 -68 52 74" width="${w}" height="${h}" style="display:block;overflow:visible"><g class="bob">${charBody(id)}</g></svg>`;
}

/* ---------------- battle stage ---------------- */
function enemyIcon(name, boss) {
  const tables = [typeof HUNTING_MONSTERS !== "undefined" ? HUNTING_MONSTERS : [], typeof WANDERING_MONSTERS !== "undefined" ? WANDERING_MONSTERS : [], typeof DRAGONS !== "undefined" ? DRAGONS : [], typeof BOSSES !== "undefined" ? BOSSES : []];
  const clean = String(name || "").replace(/\s*\(.*\)$/, "");
  for (const t of tables) { const f = t.find(m => m.name === clean && m.icon); if (f) return f.icon; }
  const named = { "Scroll Wraith":"📜", "Notification Imp":"📳", "Feed Serpent":"🐍", "Doubt Specter":"🌫️" };
  if (named[clean]) return named[clean];
  const pool = boss ? ["👹", "🐲", "💀", "🦑", "🗿"] : ["👻", "🦇", "🕷️", "🐍", "🫧"];
  return pool[hashDay(clean) % pool.length];
}
function encEnemyList(enc) {
  if (enc.enemies) return enc.enemies.map((e, i) => ({ name: e.name, hp: e.hp, maxHp: e.maxHp, boss: false, target: i === enc.targetIndex }));
  return [{ name: enc.enemyName, hp: enc.enemyHp, maxHp: enc.enemyMaxHp, boss: !!enc.isBoss, target: true }];
}
/* Battle backdrop by zone: an encounter's own zone, else the most recently visited location. */
const AU_BATTLE_BG = {
  ruins: "assets/battle/ruins.webp",
  archive: "assets/battle/cave.webp", fernlight: "assets/battle/cave.webp",   // Hollow Archive, Fernlight Hollow
  duskmere: "assets/battle/cave.webp", riftgardens: "assets/battle/cave.webp", // Duskmere Hollow, Rift Gardens
  peak: "assets/battle/mountain.webp", cliffs: "assets/battle/mountain.webp",   // Frost Ledge peak, Stormwatch Cliffs
  lastrise: "assets/battle/mountain.webp", daybreakspire: "assets/battle/mountain.webp",
  evertide: "assets/battle/shore.webp", lake: "assets/battle/shore.webp",           // Evertide Shore, Moonlit Lake
};
function auBattleBg(enc, night) {
  let z = enc && enc.zone;
  if (!z) { const L = state.locations || {}; z = Object.keys(L).sort((a, b) => (L[b] || 0) - (L[a] || 0))[0]; }
  if (AU_BATTLE_BG[z]) return AU_BATTLE_BG[z];
  return night ? "assets/battle/night.webp" : "assets/battle/forest.webp";   // open-field fights get the painted night sky after dark
}
/* Painted party idle poses: 512x768 canvas, face right, feet on y=720. One shared scale keeps relative heights
   (San = 64 stage units tall); `k` nudges Zaki to ~1.14x San. Missing art falls back to the drawn chibi.
   Soel is a passive familiar and is never drawn as a combatant. */
const AU_PARTY_ART = {
  hero: "san", joel: "joel", aisyah: "aisyah", mezstorm: "mez", eliz: "eliz", senedra: "senedra", zaki: "zaki",
};
const AU_PARTY_K = { zaki: 1.098 };
/* Action poses: shown only for the actor of an existing game action (see auPose calls in app.js), then back to idle. */
const AU_ACTION_ART = { hero: "san", joel: "joel", aisyah: "aisyah", mezstorm: "mez", senedra: "senedra" };   // Eliz and Zaki (support/crafting poses) stay idle until an actor-specific healing or crafting event exists
function auPose(id) { if (!AU_ACTION_ART[id]) return; ui.poseIds = ui.poseIds || {}; ui.poseIds[id] = true; }
function auPoseSettle() {   // called after render: return to idle once the action has played
  if (!ui.poseIds || !Object.keys(ui.poseIds).length || ui.poseTimer) return;
  ui.poseTimer = setTimeout(() => {
    ui.poseTimer = null; ui.poseIds = {};
    document.querySelectorAll("image[data-idle]").forEach(im => { im.setAttribute("href", im.getAttribute("data-idle")); im.removeAttribute("data-idle"); });
  }, 900);
}
function auPartySprite(id, drawn) {
  const f = AU_PARTY_ART[id]; if (!f) return drawn;
  const u = 0.0936 * (AU_PARTY_K[id] || 1), w = 512 * u, h = 768 * u;
  const idle = `assets/party/${f}-idle.webp`, acting = AU_ACTION_ART[id] && ui.poseIds && ui.poseIds[id];
  const src = acting ? `assets/party/${f}-attack.webp` : idle;
  const fail = acting ? `if(this.getAttribute('href')!=='${idle}'){this.setAttribute('href','${idle}');return}` : "";
  return `<g style="display:none">${drawn}</g><ellipse cx="0" cy="2" rx="14" ry="3.5" fill="rgba(0,0,0,.32)"/>` +
    `<image href="${src}"${acting ? ` data-idle="${idle}"` : ""} x="${-w / 2}" y="${-720 * u}" width="${w}" height="${h}" onerror="${fail}this.previousSibling.previousSibling.style.display='';this.previousSibling.remove();this.remove()"/>`;
}
function battleStageHtml(enc) {
  const list = encEnemyList(enc);
  const hitE = ui.fx && ui.fx.enemy, hurtP = ui.fx && ui.fx.player;
  const hitKind = hitE ? hitE.kind : null;
  if (hitKind === "hit" || hitKind === "crit") { rpgSfx("hit"); rpgBuzz(hitKind === "crit" ? 30 : 14); }
  else if (hurtP && hurtP.kind === "retaliation") { rpgSfx("warn"); rpgBuzz(25); }
  const sky = rpgSky(), night = sky.kind === "night" || sky.kind === "evening";
  const party = (state.activeParty || []).map(id => PARTY.find(p => p.id === id)).filter(Boolean).slice(0, 2);
  const lunge = hitKind === "hit" || hitKind === "crit";
  const heroCls = hurtP && hurtP.kind === "retaliation" ? "fx-shake fx-flash" : "";
  const xs = list.length === 1 ? [310] : list.length === 2 ? [270, 350] : [230, 300, 370];
  const ens = list.map((e, i) => {
    const alive = e.hp > 0, big = e.boss, sc = big ? 1.9 : list.length > 1 ? 1.0 : 1.3;
    const pct = Math.max(0, e.hp / e.maxHp * 100), w = big ? 90 : 52, cls = (lunge && e.target) ? "enemyhit" : "";
    return `<g transform="translate(${xs[i]} ${big ? 138 : 134})" opacity="${alive ? 1 : .18}">
      <ellipse cx="0" cy="2" rx="${big ? 40 : 20}" ry="${big ? 8 : 5}" fill="rgba(0,0,0,.35)"/>
      <g class="${cls}"><g class="bob"><g transform="scale(${(big ? 1.9 : list.length > 1 ? 1.0 : 1.3)})">${enemyBody(e.name, big)}</g></g></g>
      ${alive ? `<rect x="${-w / 2}" y="${big ? -92 : -62}" width="${w}" height="6" rx="3" fill="#1c130c" stroke="#000" stroke-width=".6"/><rect x="${-w / 2 + .6}" y="${big ? -91.4 : -61.4}" width="${Math.max(0, (w - 1.2) * pct / 100)}" height="4.8" rx="2.4" fill="#e5484d"/>` : ""}
      ${alive && list.length > 1 && e.target ? `<text x="0" y="${big ? -98 : -68}" font-size="11" text-anchor="middle" fill="#ffe27a">▼</text>` : ""}
      ${lunge && e.target ? `<circle class="burst" cx="0" cy="${big ? -30 : -14}" r="${big ? 34 : 20}" fill="${hitKind === "crit" ? "#ffd34d" : "#ffffff"}"/>` : ""}
    </g>`;
  }).join("");
  const crew = party.map((m, i) => `<g transform="translate(${[30, 118][i]} ${[150, 148][i]})" opacity=".96"><g class="hot0">${auPartySprite(m.id, chibiStatic(m.id))}</g></g>`).join("");
  const stageBg = night ? ["#1a1538", "#3b2a63", "#1d3a2b", "#12261c"] : ["#7cbfe8", "#e9f4dc", "#6fa05a", "#497a43"];
  return `<div style="position:relative;margin-bottom:10px"><div class="scene" style="border-width:2px">
    <svg viewBox="0 0 420 236" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${stageBg[0]}"/><stop offset="1" stop-color="${stageBg[1]}"/></linearGradient>
      <linearGradient id="bgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${stageBg[2]}"/><stop offset="1" stop-color="${stageBg[3]}"/></linearGradient></defs>
      <g transform="translate(0 66)"><rect y="-66" width="420" height="236" fill="url(#bsky)"/>
      <path d="M0 110 Q70 70 150 105 T300 98 T420 108 V170 H0Z" fill="${night ? "#1f2f3f" : "#6f9a9e"}" opacity=".9"/>
      <rect y="120" width="420" height="50" fill="url(#bgr)"/></g>
      <image href="${auBattleBg(enc, night)}" x="0" y="0" width="420" height="236" preserveAspectRatio="xMidYMid meet" onerror="this.remove()"/>
      ${night && auBattleBg(enc, night) !== "assets/battle/night.webp" ? '<rect width="420" height="236" fill="#0f1230" opacity=".5"/>' : sky.kind === "dusk" || sky.kind === "dawn" ? '<rect width="420" height="236" fill="#7a4b8f" opacity=".18"/>' : ""}
      <g transform="translate(0 66)"><g class="${heroCls}"><g transform="translate(${lunge ? 0 : 0} 0)"><g style="${lunge ? "animation:lunge .45s ease-out" : ""}"><g transform="translate(78 150)"><g class="bob">${auPartySprite("hero", charBody("hero"))}</g></g></g></g></g>
      ${crew}${ens}</g>
    </svg></div>
    ${renderFxOverlay("enemy") ? `<div style="position:absolute;right:${list.length === 1 ? 70 : 60}px;top:80px;width:0;height:0">${renderFxOverlay("enemy")}</div>` : ""}
  </div>`;
}
function chibiStatic(id) { const d = CHAR_DEFS[id] || CHAR_DEFS.hero; return `<g transform="scale(${d.s * .92})"><g class="bob" style="animation-delay:${(Math.random()).toFixed(2)}s">${charBody(id)}</g></g>`; }

/* ---------------- tab banners ---------------- */
function bannerStars() {
  return [[30,14],[88,32],[150,10],[212,26],[268,12],[330,34],[384,16],[60,60],[240,58],[356,62]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1:1.5}" fill="#F5F0E6" opacity="${i%2?.45:.75}"/>`).join("");
}
function tabBannerHtml(tab) {
  if (tab === "home") return "";
  const sky = rpgSky(), night = sky.kind === "night" || sky.kind === "evening";
  const wrap = (title, sub, inner, bgA, bgB) => `<div class="scene" style="margin-bottom:14px"><svg viewBox="0 0 420 120" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bgA}"/><stop offset="1" stop-color="${bgB}"/></linearGradient></defs>
    <rect width="420" height="120" fill="url(#tb)"/>${bannerStars()}${inner}
    <rect x="0" y="86" width="420" height="34" fill="rgba(23,27,53,.72)"/><rect x="0" y="86" width="420" height="1.5" fill="#D6B36A" opacity=".7"/>
    <text x="14" y="106" font-size="16" font-weight="700" fill="#F5F0E6" style="letter-spacing:1.2px;font-family:Cinzel,Georgia,serif">${title}</text>
    <text x="14" y="117" font-size="8.5" fill="#C6B4E7">${sub}</text>
    <path d="M392 98a9 9 0 1 0 6 16a7 7 0 1 1 -6 -16z" fill="#D6B36A" opacity=".85"/></svg></div>`;
  const ids = ["hero"].concat((state.activeParty || []).slice(0, 4));
  if (tab === "party") {
    const roster = ["hero", "joel", "aisyah", "mezstorm", "eliz", "senedra", "zaki"].filter(id => id === "hero" || (PARTY.find(p => p.id === id) && state.player.level >= PARTY.find(p => p.id === id).unlockLv));
    const step = 360 / Math.max(roster.length, 1);
    const figs = roster.map((id, i) => { const d = CHAR_DEFS[id]; return `<g transform="translate(${46 + i * step} 90) scale(${d.s * .9})"><g class="bob" style="animation-delay:${(i * .3).toFixed(1)}s">${charBody(id)}</g></g>`; }).join("");
    return wrap("The Roster", "Your party, standing ready", `<rect y="80" width="420" height="10" fill="#293B78"/>${figs}`, "#171B35", "#8063B7");
  }
  if (tab === "bond") {
    const sit = ids.slice(0, 4).map((id, i) => { const d = CHAR_DEFS[id] || CHAR_DEFS.hero; const x = [120, 170, 270, 320][i]; return `<g transform="translate(${x} 90) scale(${d.s * .9})"><g class="bob" style="animation-delay:${(i * .5).toFixed(1)}s">${charBody(id)}</g></g>`; }).join("");
    return wrap("The Fireside", "Spend time. Hear stories. Grow closer", `<circle cx="210" cy="60" r="60" fill="#D6B36A" opacity=".14"/>${campFireSvg(220, 92)}${sit}`, "#171B35", "#863B50");
  }
  if (tab === "quests") {
    const notes = [[40, 18, -6, "#F5F0E6"], [120, 26, 4, "#C6B4E7"], [205, 16, -3, "#E9D7A4"], [290, 24, 5, "#E7DEF5"], [360, 14, -4, "#F5F0E6"]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="50" height="52" fill="${c}" stroke="rgba(0,0,0,.3)"/><circle cx="25" cy="5" r="3" fill="#863B50"/><rect x="7" y="16" width="36" height="2" fill="rgba(0,0,0,.35)"/><rect x="7" y="23" width="30" height="2" fill="rgba(0,0,0,.3)"/><rect x="7" y="30" width="34" height="2" fill="rgba(0,0,0,.3)"/></g>`).join("");
    return wrap("The Quest Board", "Errands, bounties and stories", `<rect width="420" height="86" fill="#293B78"/><g opacity=".22">${Array.from({ length: 12 }).map((_, i) => `<rect x="${i * 36}" width="2" height="86" fill="#000"/>`).join("")}</g>${notes}`, "#171B35", "#293B78");
  }
  if (tab === "craft") {
    return wrap("Alchemy & Forge", "Turn gathered things into good ones", `<rect y="70" width="420" height="16" fill="#232A5E"/><g transform="translate(300 70)"><rect x="-26" y="-14" width="52" height="14" fill="#3B4F95"/><rect x="-34" y="-24" width="68" height="10" rx="3" fill="#293B78"/><path d="M34 -22 L52 -18 L34 -14Z" fill="#293B78"/></g>
      <g transform="translate(90 80)"><ellipse cx="0" cy="4" rx="40" ry="8" fill="rgba(0,0,0,.4)"/><path d="M-34 0 Q0 -50 34 0Z" fill="#B8607A" class="flame"/><path d="M-20 0 Q0 -30 20 0Z" fill="#F2D58F" class="flame"/></g>
      ${Array.from({ length: 8 }).map((_, i) => `<circle class="fly" cx="${80 + i * 22}" cy="${50 - (i % 3) * 8}" r="1.6" fill="#ffb347" style="animation-delay:${i * .4}s"/>`).join("")}
      <g transform="translate(200 90)"><g class="bob">${charBody("hero")}</g></g>`, "#171B35", "#863B50");
  }
  if (tab === "calendar") {
    const phases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"].map((p, i) => `<text x="${34 + i * 50}" y="52" font-size="26" text-anchor="middle" opacity="${.45 + .1 * (i % 3)}">${p}</text>`).join("");
    return wrap("The Almanac", "Days, moons, holidays and cycles", `${night ? "" : ""}<path d="M0 70 Q210 20 420 70" stroke="#D6B36A" stroke-opacity=".5" stroke-width="2" fill="none" stroke-dasharray="4 5"/>${phases}`, "#171B35", "#293B78");
  }
  if (tab === "explore") {
    const route = `<path d="M30 70 C90 20 130 90 200 50 S320 20 390 62" stroke="#D6B36A" stroke-width="2.5" fill="none" stroke-dasharray="3 6" stroke-linecap="round"/>`;
    const marks = [[30, 70, "🏕️"], [118, 48, "🌲"], [200, 50, "🏪"], [290, 40, "⛰️"], [390, 62, "🏰"]].map(([x, y, e]) => `<text x="${x}" y="${y + 6}" font-size="20" text-anchor="middle">${e}</text>`).join("");
    return wrap("The World Map", "Roads, zones, landmarks and the Wilds", `<rect width="420" height="86" fill="#232A5E"/><rect width="420" height="86" fill="rgba(128,99,183,.18)"/>${route}${marks}<text x="372" y="26" font-size="22">🧭</text>`, "#171B35", "#293B78");
  }
  return "";
}

/* ---------------- music ---------------- */
const MUSIC = {
  camp:   { bpm: 66,  wave: "triangle", bass: "sine",     chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], scale: [69, 72, 74, 76, 79, 81], arpEvery: 2, vol: 0.022 },
  battle: { bpm: 132, wave: "square",   bass: "sawtooth", chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], scale: [69, 72, 74, 76, 79, 81, 84], arpEvery: 1, vol: 0.016 },
};
let musicTimer = null, musicNext = 0, musicStep = 0, musicMode = null, musicGain = null;
const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
function musicWanted() { return !!(state && state.settings && state.settings.music) && !document.hidden; }
function musicNote(freq, t, dur, type, vol) {
  const ctx = rpgCtx(); if (!ctx || !musicGain) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + dur + 0.05);
}
function synthTick() {
  const ctx = rpgCtx();
  if (!ctx || !musicWanted()) return;
  const want = (ui.encounter || ui.expedition || (ui.dungeon && ui.dungeon.roomState)) ? "battle" : "camp";
  if (want !== musicMode) { musicMode = want; musicStep = 0; musicNext = ctx.currentTime + 0.05; }
  const m = MUSIC[musicMode], stepDur = 60 / m.bpm / 2;
  while (musicNext < ctx.currentTime + 0.4) {
    const bar = Math.floor(musicStep / 8) % m.chords.length, chord = m.chords[bar], i = musicStep % 8;
    if (i === 0) { chord.forEach(n => musicNote(mf(n), musicNext, stepDur * 7.5, m.wave, m.vol * 0.7)); musicNote(mf(chord[0] - 12), musicNext, stepDur * 3.5, m.bass, m.vol * 1.4); }
    if (musicMode === "battle" && (i === 4 || i % 2 === 0)) musicNote(mf(chord[0] - 12), musicNext, stepDur * 0.9, m.bass, m.vol * 1.1);
    if (i % m.arpEvery === 0) {
      const pick = m.scale[(musicStep * 3 + bar * 2 + (i % 3)) % m.scale.length];
      if ((musicStep * 7 + bar) % 5 !== 0) musicNote(mf(pick), musicNext, stepDur * (musicMode === "battle" ? 0.8 : 1.8), musicMode === "battle" ? "square" : "sine", m.vol * (musicMode === "battle" ? 0.9 : 1.2));
    }
    musicNext += stepDur; musicStep++;
  }
}
/* ---- recorded background music (assets/audio). The synth above is only a fallback if a file cannot load. ---- */
const AU_BGM = { camp: "assets/audio/bgm-camp.mp3", kingdom: "assets/audio/bgm-kingdom.mp3", reading: "assets/audio/bgm-reading.mp3", battle: "assets/audio/bgm-battle.mp3", battleDark: "assets/audio/bgm-battle-dark.mp3", gentle: "assets/audio/bgm-gentle.mp3" };
const AU_DARK_BATTLES = ["guardian", "shadowwisps", "bramble"];   // the tougher Choosing fights use the darker track
let bgmPlayers = [], bgmKey = null, bgmBroken = false;
function auBgmMode() {
  if (ui.storyBattle) return AU_DARK_BATTLES.includes(ui.storyBattle) ? "battleDark" : "battle";
  if (ui.encounter || ui.expedition || (ui.dungeon && ui.dungeon.roomState)) return "battle";
  if (ui.chapters) { const id = ui.chapters.view === "read" ? ui.chapters.id : null; return (id === "ch078" || id === "ch090") ? "gentle" : "reading"; }
  if (ui.realm) return ui.realmView === "family" ? "gentle" : "kingdom";
  return "camp";
}
const auBgmVolume = () => { const v = state.settings && state.settings.musicVolume; return Math.max(0, Math.min(1, typeof v === "number" ? v : 0.6)); };
function bgmPauseAll() { bgmPlayers.forEach(p => { try { p.el.pause(); } catch (e) {} }); bgmPlayers = []; bgmKey = null; }
function bgmTick() {
  const want = auBgmMode(), target = auBgmVolume() * 0.8;
  if (want !== bgmKey) {
    bgmKey = want;
    const el = new Audio(AU_BGM[want]); el.loop = true; el.volume = 0; el.preload = "auto";
    const rec = { key: want, el };
    el.addEventListener("error", () => { if (bgmKey === want) { bgmBroken = true; bgmPauseAll(); musicStep = 0; } });
    bgmPlayers.push(rec);
    const pr = el.play(); if (pr && pr.catch) pr.catch(() => {});
  }
  bgmPlayers = bgmPlayers.filter(p => {
    const up = p.key === bgmKey, step = Math.max(0.02, target * 0.2);
    p.el.volume = Math.max(0, Math.min(1, up ? Math.min(target, p.el.volume + step) : Math.max(0, p.el.volume - step)));
    if (!up && p.el.volume <= 0) { try { p.el.pause(); } catch (e) {} return false; }
    if (up && p.el.paused && p.el.readyState > 1) { const pr = p.el.play(); if (pr && pr.catch) pr.catch(() => {}); }
    return true;
  });
}
function musicTick() {
  if (!musicWanted()) return;
  if (bgmBroken) return synthTick();
  bgmTick();
}
function musicVol(d) {
  const v = Math.max(0, Math.min(1, Math.round((auBgmVolume() + d * 0.1) * 10) / 10));
  state.settings.musicVolume = v; save(); render();
}
function musicStart() {
  const ctx = rpgCtx(); if (!ctx) return;
  if (!musicGain) { musicGain = ctx.createGain(); musicGain.gain.value = 1; musicGain.connect(ctx.destination); }
  musicNext = ctx.currentTime + 0.05; musicMode = null; clearInterval(musicTimer);
  musicTimer = setInterval(musicTick, 180);
}
function musicStop() { clearInterval(musicTimer); musicTimer = null; bgmPauseAll(); }
function toggleMusic() {
  state.settings.music = !state.settings.music;
  save();
  if (state.settings.music) musicStart(); else musicStop();
  render();
}
document.addEventListener("visibilitychange", () => { if (document.hidden) musicStop(); else if (musicWanted()) musicStart(); });
document.addEventListener("click", () => { if (musicWanted() && !musicTimer) musicStart(); }, true);

function rpg2SettingsHtml() {
  const on = !!state.settings.music;
  return `<p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">🎵 Music</p>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Background music for the camp, kingdom, chapters and battles. Off by default; it starts after your first tap.</p>
    <div style="display:flex;gap:6px;margin-bottom:16px"><button data-act="toggleMusic" class="disp" style="flex:1;padding:9px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${on ? C.sage : C.creamDeep};color:${on ? "white" : C.ink}">${on ? "Music: On" : "Music: Off"}</button></div>
    <div style="display:flex;align-items:center;gap:8px;margin:-8px 0 16px"><span style="font-size:11px;color:${C.inkSoft};flex:1">Volume ${Math.round(auBgmVolume() * 100)}%</span><button data-act="musicVolDown" aria-label="Quieter" class="disp" style="width:38px;padding:8px 0;border-radius:12px;font-weight:700;background:${C.creamDeep};color:${C.ink}">\u2212</button><button data-act="musicVolUp" aria-label="Louder" class="disp" style="width:38px;padding:8px 0;border-radius:12px;font-weight:700;background:${C.creamDeep};color:${C.ink}">+</button></div>`;
}

/* ---------------- portraits for cards ---------------- */
/* Painted portraits (assets/characters/portraits). Falls back to the drawn sprite if an image is missing. */
const AU_PORTRAITS = { hero: "san", joel: "joel", aisyah: "aisyah", mezstorm: "mez", eliz: "eliz", senedra: "senedra", zaki: "zaki", soel: "soel" };
function auFaceImg(id, mood) {
  const f = AU_PORTRAITS[id]; if (!f) return "";
  return `<img class="au-face" src="assets/characters/portraits/${f}-${mood || "neutral"}.webp" alt="" data-id="${id}" onerror="auFaceFallback(this)" draggable="false" />`;
}
function auFaceFallback(img) {
  const id = img.dataset.id;
  img.outerHTML = id === "hero" ? heroFaceSvg()
    : `<svg viewBox="-17 -52 34 36" width="100%" height="100%" style="display:block">${charBody(id).replace(/<ellipse[^>]*rgba\(0,0,0,\.28\)[^>]*\/>/, "")}</svg>`;
}
function portraitHtml(m, px, unlocked) {
  const d = CHAR_DEFS[m.id];
  const inner = (unlocked !== false && AU_PORTRAITS[m.id]) ? auFaceImg(m.id)
    : (d && unlocked !== false)
    ? `<svg viewBox="-17 -52 34 36" width="100%" height="100%" style="display:block">${charBody(m.id).replace(/<ellipse[^>]*rgba\(0,0,0,\.28\)[^>]*\/>/, "")}</svg>`
    : `<span style="font-size:${Math.round(px * .5)}px">${unlocked === false ? "🔒" : m.icon}</span>`;
  return `<div style="width:${px}px;height:${px}px;border-radius:50%;background:radial-gradient(circle at 35% 30%, ${m.color}66, ${m.color}22);border:2px solid ${m.color};box-shadow:0 0 0 2px rgba(0,0,0,.25), 0 2px 4px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;${unlocked === false ? "filter:grayscale(1) brightness(.7)" : ""}">${inner}</div>`;
}

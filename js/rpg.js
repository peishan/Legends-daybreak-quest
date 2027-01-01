/* =====================================================================
   Daybreak v16: the RPG layer. HUD, camp scene, dialogue, sound, nav.
   Loaded BEFORE app.js (like expansion.js); everything is called lazily.
   ===================================================================== */

/* ---------------- sound + haptics ---------------- */
let rpgAudio = null;
function rpgSoundOn() { return !!(state && state.settings && state.settings.sound !== false); }
function rpgHapticsOn() { return !!(state && state.settings && state.settings.haptics !== false); }
function rpgCtx() {
  try {
    if (!rpgAudio) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; rpgAudio = new AC(); }
    if (rpgAudio.state === "suspended") rpgAudio.resume();
    return rpgAudio;
  } catch (e) { return null; }
}
function rpgTone(freq, start, dur, type, vol) {
  const ctx = rpgCtx(); if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + start;
  o.type = type || "square"; o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol || 0.04, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
function rpgSfx(kind) {
  if (!rpgSoundOn()) return;
  switch (kind) {
    case "tap":   rpgTone(660, 0, 0.05, "square", 0.025); break;
    case "coin":  rpgTone(988, 0, 0.07, "square", 0.04); rpgTone(1319, 0.07, 0.16, "square", 0.04); break;
    case "good":  rpgTone(523, 0, 0.09, "triangle", 0.06); rpgTone(659, 0.09, 0.09, "triangle", 0.06); rpgTone(784, 0.18, 0.18, "triangle", 0.06); break;
    case "level": [523, 659, 784, 1046, 1319].forEach((f, i) => rpgTone(f, i * 0.1, 0.22, "triangle", 0.07)); rpgTone(1568, 0.55, 0.5, "triangle", 0.06); break;
    case "hit":   rpgTone(180, 0, 0.09, "sawtooth", 0.05); rpgTone(110, 0.05, 0.12, "square", 0.04); break;
    case "win":   [392, 523, 659, 784].forEach((f, i) => rpgTone(f, i * 0.09, 0.2, "square", 0.045)); break;
    case "warn":  rpgTone(220, 0, 0.14, "square", 0.04); break;
  }
}
function rpgBuzz(ms) { try { if (rpgHapticsOn() && navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {} }
function toggleSound() { state.settings.sound = state.settings.sound === false; save(); render(); if (rpgSoundOn()) rpgSfx("good"); }
function toggleHaptics() { state.settings.haptics = state.settings.haptics === false; save(); render(); rpgBuzz(30); }
function rpgOnToast(text) {
  const t = String(text || "");
  if (/^Level up/i.test(t)) { rpgSfx("level"); rpgBuzz([40, 30, 80]); rpgShowBanner("LEVEL UP!", `You are now Level ${state.player.level}`, "⭐"); }
  else if (/defeated|falls|victory|complete|claimed|Grand Prize/i.test(t)) { rpgSfx("win"); rpgBuzz(25); }
  else if (/\+\d+\s?g|gold|treasure|found|gather/i.test(t)) rpgSfx("coin");
  else if (/⚠️|over budget|can't|couldn't/i.test(t)) rpgSfx("warn");
  else rpgSfx("good");
}
function rpgShowBanner(title, sub, icon) {
  ui.banner = { title, sub, icon };
  clearTimeout(ui.bannerTimer);
  ui.bannerTimer = setTimeout(() => { ui.banner = null; render(); }, 2300);
}
document.addEventListener("click", (e) => {
  const el = e.target && e.target.closest && e.target.closest("[data-act]");
  if (!el) return;
  const act = el.getAttribute("data-act");
  if (act === "setTab" || act === "toggleSection") rpgSfx("tap"); else rpgSfx("tap");
  rpgBuzz(8);
}, true);

/* ---------------- toast -> message window + banner ---------------- */
function renderToast() {
  let out = "";
  if (ui.banner) {
    const sparks = Array.from({ length: 14 }).map((_, i) => `<span class="spark" style="left:${8 + Math.random() * 84}%;top:${45 + Math.random() * 25}%;animation-delay:${(Math.random() * .5).toFixed(2)}s">${["✨", "⭐", "💫", "✦"][i % 4]}</span>`).join("");
    out += `<div class="banner">${sparks}<div class="inner"><div style="font-size:38px">${ui.banner.icon || "⭐"}</div><div class="big disp">${escapeHtml(ui.banner.title)}</div><div class="sub">${escapeHtml(ui.banner.sub || "")}</div></div></div>`;
  }
  if (ui.toast) {
    const t = String(ui.toast);
    const icon = /^Level up/i.test(t) ? "⭐" : /defeated|falls/i.test(t) ? "⚔️" : /\+\d+\s?g/i.test(t) ? "🪙" : /⚠️/.test(t) ? "⚠️" : "💬";
    out += `<div class="msgwin"><span style="font-size:20px">${icon}</span><span style="flex:1">${escapeHtml(t)}</span></div>`;
  }
  return out;
}

/* ---------------- HUD ---------------- */
function rpgBar(kind, cur, max) {
  const pct = Math.max(0, Math.min(100, max > 0 ? cur / max * 100 : 0));
  return `<div class="bar ${kind}"><i style="width:${pct}%"></i><span>${kind.toUpperCase()} ${Math.round(cur)}/${Math.round(max)}</span></div>`;
}
function heroFaceSvg() {
  return `<svg viewBox="0 0 64 64" width="100%" height="100%"><g>
    <path d="M10 64 Q32 40 54 64 Z" fill="#4b2f73"/>
    <circle cx="32" cy="34" r="12" fill="#f2d0b0"/>
    <path d="M17 31 L32 2 L47 31 Z" fill="#6f4f92"/>
    <ellipse cx="32" cy="31" rx="19" ry="4.5" fill="#8e6fb0"/>
    <rect x="18" y="28" width="28" height="3" fill="#d9a441"/>
    <circle cx="27.5" cy="35" r="1.6" fill="#3b2a30"/><circle cx="36.5" cy="35" r="1.6" fill="#3b2a30"/>
    <path d="M28 40 Q32 43 36 40" stroke="#b8715c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="9" r="2.2" fill="#f2c14e"/>
  </g></svg>`;
}
function renderHeader() {
  const tLog = todayLog();
  const { charges, msToNext } = getCharges(state, ui.now);
  const cap = effectiveChargeCap();
  const orbs = Array.from({ length: cap }).map((_, i) => `<span class="orb ${i < charges ? "" : "off"}"></span>`).join("");
  const need = xpToNext(state.player.level);
  return `
  <div class="hud">
    <div class="hud-row">
      <div class="hud-portrait">${auFaceImg("hero")}<span class="hud-lv">${state.player.level}</span></div>
      <div style="flex:1;min-width:0">
        <p class="hud-name disp" style="padding-right:140px">${escapeHtml(state.player.name)} ${escapeHtml(activeTitle())}</p>
        <p class="hud-sub">${typeof auRoyalLineHtml === "function" ? auRoyalLineHtml() : ""}${tLog.encounter} · Aurelune Journey</p>
        ${rpgBar("hp", state.player.hp, maxHp())}
        ${rpgBar("mp", state.player.mp, state.player.maxMp)}
        ${rpgBar("xp", state.player.xp, need)}
      </div>
    </div>
    <div class="hud-chips">
      <span class="chip">💰 ${state.player.gold.toLocaleString()}</span>
      <span class="chip" title="Streak">🔥 ${state.streak}</span>
      ${(state.graceTokens || 0) > 0 ? `<span class="chip" title="Grace Tokens protect your streak">🛡️ ${state.graceTokens}</span>` : ""}
      <span class="chip" title="Focus${msToNext ? " · next in " + fmtMs(msToNext) : ""}">${orbs}</span>
    </div>
    <div class="hud-tools">
      <button class="hud-btn" data-act="toggleMusic" aria-label="Music" style="${state.settings.music ? "" : "opacity:.55"}">🎵</button>
      <button class="hud-btn" data-act="toggleSound" aria-label="Sound">${rpgSoundOn() ? "🔊" : "🔇"}</button>
      <button class="hud-btn" data-act="toggleTheme" aria-label="Theme">${state.theme === "dark" ? "☀️" : "🌙"}</button>
      <button class="hud-btn" data-act="openSettings" aria-label="Settings">🎛️</button>
      <button class="hud-btn" data-act="openBackup" aria-label="Backup">⚙️</button>
    </div>
  </div>`;
}

/* ---------------- bottom nav ---------------- */
function renderNav() {
  const tabs = [["home", "🏕️", "Camp"], ["explore", "🗺️", "World"], ["party", "🛡️", "Party"], ["bond", "💞", "Bonds"], ["quests", "📜", "Quests"], ["craft", "⚒️", "Forge"]];
  return `<div class="rnav">${tabs.map(([id, ic, lb]) => `<button data-act="setTab" data-arg="${id}" class="${ui.tab === id ? "on" : ""}"><span class="ic">${ic}</span><span class="lb">${lb}</span></button>`).join("")}</div>`;
}

/* ---------------- accordion sections for the Camp screen ---------------- */
function rpgAccordion(id, icon, title, subtitle, html, defaultOpen) {
  if (!ui.sections) ui.sections = {};
  const open = ui.sections[id] === undefined ? !!defaultOpen : ui.sections[id];
  return `<div>
    <button class="acc-head disp" data-act="toggleSection" data-arg="${id}">
      <span style="font-size:20px">${icon}</span>
      <span class="t">${title}<span class="s">${subtitle}</span></span>
      <span style="font-size:13px;opacity:.9">${open ? "▾" : "▸"}</span>
    </button>
    ${open ? `<div class="acc-body">${html}</div>` : ""}
  </div>`;
}
function toggleSection(id) {
  if (!ui.sections) ui.sections = {};
  const cur = ui.sections[id];
  const def = { adv:true, well:true, home:false, sat:false }[id];
  ui.sections[id] = cur === undefined ? !def : !cur;
  render();
}

/* ---------------- camp scene ---------------- */
function rpgSky() {
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
  let top, bot, kind;
  if (h < 5 || h >= 21) { top = "#171B35"; bot = "#293B78"; kind = "night"; }
  else if (h < 7.5) { top = "#8063B7"; bot = "#F2C9A8"; kind = "dawn"; }
  else if (h < 17) { top = "#7FA2E6"; bot = "#F5F0E6"; kind = "day"; }
  else if (h < 19.5) { top = "#4E3F8F"; bot = "#D98C7E"; kind = "dusk"; }
  else { top = "#171B35"; bot = "#4E3F8F"; kind = "evening"; }
  return { top, bot, kind, h };
}
function chibi(x, y, o) {
  const { cloak, hair, emblem, hat, staff, id, flip } = o;
  const body = `
    <ellipse cx="0" cy="1" rx="13" ry="3.4" fill="rgba(0,0,0,.3)"/>
    <path d="M-10 0 L-7.5 -24 L7.5 -24 L10 0 Z" fill="${cloak}"/>
    <rect x="-7.5" y="-25" width="15" height="3" fill="#d9a441"/>
    ${emblem ? `<text x="0" y="-9" font-size="9" text-anchor="middle">${emblem}</text>` : ""}
    <circle cx="0" cy="-33" r="8" fill="#f2d0b0"/>
    ${hat ? `<path d="M-10.5 -36 L0 -60 L10.5 -36 Z" fill="${hat}"/><ellipse cx="0" cy="-36" rx="12.5" ry="3" fill="${hat}" opacity=".9"/>`
          : `<path d="M-8.5 -35 Q0 -46 8.5 -35 Q4 -38 0 -37 Q-4 -38 -8.5 -35Z" fill="${hair}"/>`}
    <circle cx="-3" cy="-33" r="1.2" fill="#3b2a30"/><circle cx="3" cy="-33" r="1.2" fill="#3b2a30"/>
    <path d="M-2 -29.5 Q0 -28 2 -29.5" stroke="#b8715c" stroke-width="1" fill="none" stroke-linecap="round"/>
    ${staff ? `<line x1="14" y1="0" x2="14" y2="-46" stroke="#7a5a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="14" cy="-50" r="4" fill="#f2c14e"/><circle cx="14" cy="-50" r="7" fill="#f2c14e" opacity=".25"/>` : ""}`;
  return `<g class="hot" data-act="sceneTalk" data-arg="${id}" transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}"><rect x="-16" y="-62" width="32" height="66" fill="transparent"/><g class="bob" style="animation-delay:${(Math.random() * 1.5).toFixed(2)}s">${body}</g></g>`;
}
function soelSprite(x, y) {
  return `<g class="hot" data-act="sceneTalk" data-arg="soel" transform="translate(${x} ${y})"><rect x="-14" y="-24" width="30" height="28" fill="transparent"/>
    <ellipse cx="0" cy="1" rx="11" ry="2.8" fill="rgba(0,0,0,.3)"/>
    <g class="tailwag"><path d="M9 -4 Q20 -6 18 -18" stroke="#8d8d96" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
    <ellipse cx="0" cy="-8" rx="9" ry="7.5" fill="#8d8d96"/><ellipse cx="-1" cy="-6" rx="4.5" ry="5" fill="#f1f1f4"/>
    <circle cx="-6" cy="-16" r="6" fill="#8d8d96"/><path d="M-11 -19 L-10 -26 L-6.5 -21Z M-1.5 -21 L-1 -26 L1.5 -19Z" fill="#8d8d96"/>
    <circle cx="-8" cy="-16" r="1" fill="#2c2c34"/><circle cx="-4" cy="-16" r="1" fill="#2c2c34"/></g>`;
}
function campFireSvg(x, y) {
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="0" cy="2" rx="16" ry="4" fill="rgba(0,0,0,.35)"/>
    <rect x="-12" y="-3" width="24" height="5" rx="2" fill="#5a3b22" transform="rotate(-8)"/><rect x="-12" y="-3" width="24" height="5" rx="2" fill="#6b4a33" transform="rotate(8)"/>
    <g class="flame"><path d="M0 -4 Q-9 -16 0 -30 Q9 -16 0 -4Z" fill="#ff8a1f"/><path d="M0 -4 Q-5 -12 0 -21 Q5 -12 0 -4Z" fill="#ffd34d"/></g>
    <circle cx="0" cy="-14" r="30" fill="#ffb347" opacity=".13"/></g>`;
}
function renderCampScene() {
  const sky = rpgSky(), night = sky.kind === "night" || sky.kind === "evening";
  const party = (state.activeParty || []).map(id => PARTY.find(p => p.id === id)).filter(Boolean).slice(0, 3);
  const spots = [124, 250, 306];
  const crew = party.map((m, i) => chibi(spots[i], 218, { id: m.id, cloak: m.color, hair: ["#3b2a30", "#7a3b2a", "#2c2c44"][i % 3], emblem: m.icon, flip: false }));
  const stars = night ? Array.from({ length: 26 }).map((_, i) => { const r = (n) => ((hashDay(`s${i}${n}`) % 1000) / 1000); return `<circle class="star" cx="${(r(1) * 420).toFixed(0)}" cy="${(r(2) * 120).toFixed(0)}" r="${(0.6 + r(3) * 1.1).toFixed(1)}" fill="#fff" style="animation-delay:${(r(4) * 3).toFixed(1)}s"/>`; }).join("") : "";
  const arcX = 40 + ((sky.h - 6) / 14) * 340;
  const sunY = 110 - Math.sin(Math.max(0, Math.min(1, (sky.h - 6) / 13)) * Math.PI) * 80;
  const orb = night ? `<circle cx="330" cy="46" r="15" fill="#f6f1d9"/><circle cx="323" cy="42" r="15" fill="${sky.top}"/>` : `<circle cx="${arcX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="16" fill="${sky.kind === "dusk" || sky.kind === "dawn" ? "#ffd29a" : "#fff3b0"}"/><circle cx="${arcX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="30" fill="#fff3b0" opacity=".25"/>`;
  const weather = hashDay(today() + "wx") % 6;
  const wx = !night && weather === 0 ? Array.from({ length: 30 }).map((_, i) => `<line class="drop" x1="${(i * 14) % 420}" y1="0" x2="${((i * 14) % 420) - 4}" y2="10" stroke="#cfe6ff" stroke-width="1" opacity=".6" style="animation-delay:${((i * 37) % 90) / 100}s"/>`).join("")
    : night ? Array.from({ length: 7 }).map((_, i) => `<circle class="fly" cx="${60 + i * 52}" cy="${185 + (i % 3) * 14}" r="1.8" fill="#d6ff7a" style="animation-delay:${i * .6}s"/>`).join("") : "";
  const clouds = !night ? `<g class="cloud" opacity=".85"><ellipse cx="0" cy="38" rx="28" ry="8" fill="#fff"/><ellipse cx="14" cy="32" rx="16" ry="8" fill="#fff"/></g>` : "";
  const winGlow = night || sky.kind === "dusk" ? "#ffd27a" : "#9fc4d8";
  const dim = night ? "rgba(10,8,30,.25)" : "rgba(0,0,0,0)";
  const hero = chibi(174, 224, { id: "hero", cloak: "#5A4799", hat: "#8063B7", staff: true, emblem: "" });
  const spk = ui.sceneSpeaker ? sceneLine(ui.sceneSpeaker) : sceneLine(null);
  return `<div>
  <div class="scene au-camp has-art"><svg class="au-old" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Your camp">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky.top}"/><stop offset="1" stop-color="${sky.bot}"/></linearGradient>
    <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? "#1F3548" : "#86B09A"}"/><stop offset="1" stop-color="${night ? "#141C35" : "#5C8C7C"}"/></linearGradient></defs>
    <rect width="420" height="250" fill="url(#sky)"/>
    ${stars}${orb}${clouds}
    <path d="M0 170 Q60 120 130 160 T260 150 T420 165 V250 H0Z" fill="${night ? "#232A5E" : "#A99AD6"}" opacity=".9"/>
    <path d="M0 185 Q90 140 180 178 T340 170 T420 182 V250 H0Z" fill="${night ? "#1B2150" : "#8E7DC4"}"/>
    <rect y="188" width="420" height="62" fill="url(#gr)"/>
    <g fill="${night ? "#0F1430" : "#3F6B63"}"><path d="M14 190 l12 -44 l12 44Z"/><path d="M30 192 l10 -34 l10 34Z"/><path d="M392 192 l14 -50 l14 50Z"/></g>

    <!-- Tavern (left) -->
    <g class="hot" data-act="openTavern" transform="translate(54 186)">
      <rect x="-30" y="-34" width="60" height="34" fill="#6D4A5C"/><path d="M-42 -31 Q-30 -33 -22 -44 L0 -60 L22 -44 Q30 -33 42 -31 Q0 -39 -42 -31Z" fill="#863B50" stroke="#D6B36A" stroke-width="1.2"/>
      <rect x="-7" y="-20" width="14" height="20" fill="#3a2414"/><rect x="-24" y="-26" width="11" height="10" fill="${winGlow}"/><rect x="13" y="-26" width="11" height="10" fill="${winGlow}"/>
      <rect x="-1" y="-54" width="2" height="14" fill="#3a2414"/><text x="0" y="-44" font-size="12" text-anchor="middle">🍺</text>
      <rect class="hl" x="-38" y="-64" width="76" height="68" fill="none" stroke="#fff3d6" stroke-width="2" rx="4"/>
      <text class="hotlabel" x="0" y="59" text-anchor="middle">Tavern</text></g>

    <!-- Forge (left-mid) -->
    <g class="hot" data-act="setTab" data-arg="craft" transform="translate(120 196)">
      <rect x="-14" y="-12" width="28" height="12" fill="#3B4F95"/><rect x="-18" y="-18" width="36" height="7" rx="2" fill="#293B78"/><path d="M14 -16 L26 -13 L14 -11Z" fill="#293B78"/>
      <circle cx="-2" cy="-26" r="3" fill="#D98C7E" opacity=".9"/><circle cx="3" cy="-33" r="2" fill="#F2D58F" opacity=".7"/>
      <rect class="hl" x="-22" y="-40" width="52" height="46" fill="none" stroke="#fff3d6" stroke-width="2" rx="4"/>
      <text class="hotlabel" x="2" y="49" text-anchor="middle">Forge</text></g>

    <!-- Signpost to the World (right-mid) -->
    <g class="hot" data-act="setTab" data-arg="explore" transform="translate(286 196)">
      <rect x="-2" y="-46" width="4" height="46" fill="#4a3a6a"/>
      <path d="M-26 -42 h34 l6 6 l-6 6 h-34Z" fill="#D6B36A"/><path d="M26 -30 h-30 l-6 6 l6 6 h30Z" fill="#C6B4E7"/>
      <text x="-9" y="-35" font-size="7" text-anchor="middle" fill="#171B35">World</text><text x="12" y="-23" font-size="7" text-anchor="middle" fill="#171B35">Wilds</text>
      <rect class="hl" x="-30" y="-50" width="64" height="56" fill="none" stroke="#fff3d6" stroke-width="2" rx="4"/>
      <text class="hotlabel" x="0" y="49" text-anchor="middle">World Map</text></g>

    <!-- Guild hall + quest board (right) -->
    <g class="hot" data-act="setTab" data-arg="quests" transform="translate(372 186)">
      <rect x="-26" y="-40" width="52" height="40" fill="#C6B4E7"/><path d="M-38 -37 Q-26 -39 -18 -50 L0 -66 L18 -50 Q26 -39 38 -37 Q0 -45 -38 -37Z" fill="#293B78" stroke="#D6B36A" stroke-width="1.2"/>
      <rect x="-6" y="-22" width="12" height="22" fill="#171B35"/><rect x="-21" y="-30" width="9" height="9" fill="${winGlow}"/><rect x="12" y="-30" width="9" height="9" fill="${winGlow}"/>
      <rect x="-20" y="-6" width="12" height="9" fill="#F5F0E6" transform="translate(-20 -2)"/><text x="-34" y="3" font-size="8">📜</text>
      <rect class="hl" x="-42" y="-68" width="86" height="76" fill="none" stroke="#fff3d6" stroke-width="2" rx="4"/>
      <text class="hotlabel" x="0" y="59" text-anchor="middle">Quest Board</text></g>

    ${auLanternsSvg(night)}
    ${campDecorSvg(night)}
    <!-- Pond -->
    <g class="hot" data-act="openPond" transform="translate(376 228)"><ellipse cx="0" cy="0" rx="30" ry="8" fill="${night ? "#1f3a5a" : "#5fb3d9"}" stroke="#2f5a7a" stroke-width="1.5"/><ellipse cx="-6" cy="-1" rx="8" ry="2" fill="#fff" opacity=".35"/><g transform="translate(8 -2)"><circle r="2.6" fill="#fff"/><path d="M-2.6 0 A2.6 2.6 0 0 0 2.6 0Z" fill="#d9232d"/></g><rect class="hl" x="-34" y="-12" width="68" height="24" fill="none" stroke="#fff3d6" stroke-width="2" rx="6"/><text class="hotlabel" x="0" y="-12" text-anchor="middle">Pond</text></g>
    <g class="hot" data-act="openKitchen">${campFireSvg(215, 226)}<rect class="hl" x="192" y="196" width="48" height="40" fill="none" stroke="#fff3d6" stroke-width="2" rx="6"/><text class="hotlabel" x="215" y="245" text-anchor="middle">Kitchen</text></g>
    ${heroAuraSvg(174, 224)}${hero}${crew.join("")}${soelSprite(236, 232)}
    ${wx}
    <rect width="420" height="250" fill="${dim}" pointer-events="none"/>
  </svg>
  <img class="au-camp-art" src="assets/camp/camp-${auCampArt(sky.kind)}.webp" alt="Your camp" decoding="sync" onerror="auCampArtFail(this)" draggable="false" />
  <svg class="au-camp-hot" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid slice" aria-hidden="false">
    <g class="hot" data-act="openTavern"><rect x="0" y="60" width="108" height="106" fill="transparent"/><rect class="hl" x="2" y="62" width="104" height="102" rx="6" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="54" y="176" text-anchor="middle">Tavern</text></g>
    <g class="hot" data-act="setTab" data-arg="craft"><rect x="94" y="98" width="76" height="66" fill="transparent"/><rect class="hl" x="95" y="99" width="74" height="64" rx="6" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="132" y="176" text-anchor="middle">Forge</text></g>
    <g class="hot" data-act="setTab" data-arg="explore"><rect x="254" y="98" width="46" height="74" fill="transparent"/><rect class="hl" x="255" y="99" width="44" height="72" rx="6" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="277" y="182" text-anchor="middle">World Map</text></g>
    <g class="hot" data-act="setTab" data-arg="quests"><rect x="306" y="56" width="114" height="108" fill="transparent"/><rect class="hl" x="308" y="58" width="110" height="104" rx="6" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="364" y="176" text-anchor="middle">Quest Board</text></g>
    <g class="hot" data-act="openKitchen"><rect x="160" y="146" width="66" height="66" fill="transparent"/><rect class="hl" x="161" y="147" width="64" height="64" rx="8" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="193" y="222" text-anchor="middle">Kitchen</text></g>
    <g class="hot" data-act="openPond"><rect x="288" y="192" width="132" height="48" fill="transparent"/><rect class="hl" x="290" y="194" width="128" height="44" rx="10" fill="none" stroke="#F5F0E6" stroke-width="2"/><text class="hotlabel" x="354" y="222" text-anchor="middle">Pond</text></g>
    ${campDecorSvg(night, true)}${wx}
  </svg>
  ${auCampFolkHtml(sky.kind)}
  <div class="au-crew">${auCrewHtml()}</div></div>
  <div class="dialog${AU_PORTRAITS[ui.sceneSpeaker] ? " has-face" : ""}" data-act="sceneTalk" data-arg="${ui.sceneSpeaker || ""}">
    ${AU_PORTRAITS[ui.sceneSpeaker] ? `<div class="dlg-face">${auFaceImg(ui.sceneSpeaker)}</div>` : ""}
    <span class="plate disp">${escapeHtml(spk.name)}</span>
    <p>${escapeHtml(spk.text)}</p>
    ${ui.sceneSpeaker === "soel" ? `<button data-act="openSoelCorner" class="disp" style="position:absolute;right:10px;top:-14px;padding:5px 12px;border-radius:9px;font-size:11px;font-weight:800;background:var(--brass);color:#2b1c08">🐾 Soel's Corner</button>` : ""}
    <span class="next">tap a friend ▸</span>
  </div></div>`;
}

/* ---------------- NPC dialogue (reactive to your real habits) ---------------- */
const SCENE_LINES = {
  joel: ["I've got the fire. You take your time.", "Whatever today is, we'll carry it together.", "Sit a minute. The Wilds aren't going anywhere."],
  aisyah: ["Don't just stand there — the day's wasting.", "I counted the coin pouch twice. You're doing fine.", "Little sister energy, activated."],
  mezstorm: ["I've got a tune stuck in my head. Hum with me?", "Chaos is just music nobody's arranged yet.", "The fire sounds nice tonight."],
  eliz: ["I'm keeping track of how you're doing. Quietly.", "You look like you could use a snack.", "Everyone needs one thing today. What's yours?"],
  senedra: ["Race you to the ridge! ...kidding. Mostly.", "I found a shortcut. It's scenic, I swear.", "Faster isn't always better. I'm learning!"],
  zaki: ["I have an idea. It might explode. It's a good idea.", "Almost finished the lantern. Almost.", "Wrong is allowed. Draft one!"],
  soel: ["*slow blink*", "*purrs, deeply unimpressed, deeply approving*", "*curls up beside the fire and guards everyone*"],
  hero: ["Another day at Aurelune Camp.", "The fire's warm, the road's open.", "One step, then another. That's the whole quest."],
};
function sceneLine(id) {
  const who = id && id !== "hero" ? (PARTY.find(p => p.id === id) || { name: "You", id: "hero" }) : { name: "Aurelune Camp", id: "camp" };
  if (!id) {
    const sky = rpgSky();
    const greet = { night: "The camp is quiet. Stars out, fire low.", dawn: "First light over the ridge. A good day to begin.", day: "Sunlight and a busy camp.", dusk: "The sky's turning gold. Wind down when you're ready.", evening: "Evening settles over the camp." }[sky.kind];
    return { name: "Aurelune Camp", text: `${greet} Tap a friend to chat, or a building to go there.` };
  }
  const key = who.id;
  let line = null;
  try {
    const b = habitBuffs();
    if (key === "eliz" && !b.water) line = "Water first, hero. Just a cup. I'll wait.";
    else if (key === "eliz" && b.water && b.food && b.sleep) line = "Water, food, sleep — I checked everything. Proud of you.";
    else if (key === "joel" && !b.sleep && new Date().getHours() >= 21) line = "It's late. Whatever's left can happen tomorrow.";
    else if (key === "joel" && habitBossDefeated && habitBossDefeated() && !habitBossClaimed()) line = "That boss is down. Go claim what it dropped.";
    else if (key === "aisyah" && Object.values(state.bills || {}).some(x => x && x.dueDay && !x.paidThisMonth && new Date().getDate() >= x.dueDay)) line = "A bill's overdue. Not scolding. Just pointing.";
    else if (key === "senedra" && wildsEnsure().actions === 0) line = "Haven't been out in the Wilds today. Race you?";
    else if (key === "zaki" && (state.totalCheckIns || 0) > 0 && !(state.dailyLog && state.dailyLog.crafted)) line = "Haven't crafted anything today. The forge is lonely.";
    else if (key === "mezstorm" && isDateInPeriod(today())) line = "Gentle day, yeah? Rest is allowed. I'll hum quietly.";
    else if (key === "hero" || key === "camp") line = null;
  } catch (e) {}
  if (!line) {
    const aff = (state.affinity && state.affinity[key]) || 0;
    const sn = (typeof SNIPPETS !== "undefined" && SNIPPETS[key] || []).filter(s => s.at <= aff);
    const pool = (SCENE_LINES[key] || SCENE_LINES.hero).concat(sn.map(s => s.line.replace(/^"|"$/g, "")));
    line = pool[Math.floor(Math.random() * pool.length)];
  }
  return { name: key === "hero" ? state.player.name : who.name, text: line };
}
function sceneTalk(id) {
  ui.sceneSpeaker = id || null;
  rpgSfx("good");
  if (id) { try { state.affinity[id] = state.affinity[id] || 0; } catch (e) {} }
  render();
}

/* ---------------- settings block ---------------- */
function rpgSettingsHtml() {
  const on = (v) => v !== false;
  const btn = (act, label, active) => `<button data-act="${act}" class="disp" style="flex:1;padding:9px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${active ? C.sage : C.creamDeep};color:${active ? "white" : C.ink}">${label}</button>`;
  return `<p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">🔊 Sound & Feel</p>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Little chiptune blips, fanfares and a touch of vibration. Quiet by design.</p>
    <div style="display:flex;gap:6px;margin-bottom:16px">${btn("toggleSound", on(state.settings.sound) ? "Sound: On" : "Sound: Off", on(state.settings.sound))}${btn("toggleHaptics", on(state.settings.haptics) ? "Vibration: On" : "Vibration: Off", on(state.settings.haptics))}</div>`;
}


/* Aurelune camp dressing: wisteria hanging off the left edge, lanterns on a string */
function auLanternsSvg(night) {
  const glow = night ? "#F2D58F" : "#D6B36A";
  const lamp = (x, y) => `<g transform="translate(${x} ${y})"><line x1="0" y1="-8" x2="0" y2="0" stroke="#9A7B3A" stroke-width="1"/><ellipse cx="0" cy="5" rx="4.2" ry="5.6" fill="${glow}" ${night ? 'opacity=".95"' : 'opacity=".85"'}/><rect x="-2.4" y="-1" width="4.8" height="1.6" fill="#863B50"/><rect x="-2.4" y="10" width="4.8" height="1.6" fill="#863B50"/>${night ? `<circle cx="0" cy="5" r="11" fill="${glow}" opacity=".18"/>` : ""}</g>`;
  const wist = (x, y, h) => `<g transform="translate(${x} ${y})"><line x1="0" y1="0" x2="0" y2="${h}" stroke="#5E8F7C" stroke-width="1.2"/>${Array.from({ length: Math.round(h / 6) }).map((_, i) => `<ellipse cx="${(i % 2 ? 2.2 : -2.2)}" cy="${4 + i * 6}" rx="${3.4 - i * .18}" ry="3" fill="${i % 2 ? "#8063B7" : "#C6B4E7"}" opacity=".92"/>`).join("")}</g>`;
  return `<path d="M54 130 Q130 152 210 138 T372 132" fill="none" stroke="#9A7B3A" stroke-width="1" opacity=".75"/>
    ${lamp(96, 143)}${lamp(150, 148)}${lamp(212, 139)}${lamp(282, 143)}${lamp(336, 137)}
    <path d="M0 0 H70 Q40 18 0 22Z" fill="#5E8F7C" opacity=".55"/>${wist(10, 6, 38)}${wist(24, 6, 26)}${wist(40, 8, 44)}${wist(56, 6, 30)}`;
}


/* Painted camp (assets/camp): pick the image for the time of day */
function auCampArt(kind) { return kind === "day" ? "day" : (kind === "dawn" || kind === "dusk") ? "dusk" : "night"; }
function auCampArtFail(img) { const sc = img.closest(".au-camp"); if (sc) sc.classList.remove("has-art"); img.remove(); }
/* Who is at camp: the hero, the active party and Soel, as tappable portraits */
/* Living camp: painted idle sprites placed on the camp painting (viewBox 420x250, feet at y).
   Tap a figure to talk (same sceneTalk as the portrait chips). Soel is a passive familiar at cat scale. */
const AU_CAMP_SPOTS = {   // id: [x, feetY, depth scale]. Feet sit clear of the tappable signs (Tavern, Forge, World Map, Quest Board, Kitchen, Pond).
  soel: [140, 238, 1.0], hero: [170, 232, 1.05], joel: [234, 232, 1.05],
  aisyah: [62, 190, 0.9], zaki: [132, 190, 0.9], senedra: [270, 200, 0.92], mezstorm: [334, 190, 0.9], eliz: [262, 238, 1.0],
};
function auCampFolkHtml(kind) {
  const lvl = state.player.level, u = 0.06;
  const who = (passiveActive("soel") ? ["soel"] : []).concat(["hero"]).concat(PARTY.filter(p => p.id !== "soel" && (p.unlockLv || 1) <= lvl).map(p => p.id));
  const mood = kind === "night" || kind === "evening" ? "night" : kind === "dusk" || kind === "dawn" ? "dusk" : "day";
  const figs = who.filter(id => AU_CAMP_SPOTS[id]).map((id, i) => {
    const [x, y, d] = AU_CAMP_SPOTS[id], file = id === "hero" ? "san" : id === "mezstorm" ? "mez" : id;
    const k = (typeof AU_PARTY_K !== "undefined" && AU_PARTY_K[id] || 1) * u * d, w = 512 * k, h = 768 * k;
    return `<g class="au-folk" data-act="sceneTalk" data-arg="${id}" transform="translate(${x} ${y})" style="--d:${(i * 0.45).toFixed(2)}s">
      <ellipse cx="0" cy="1" rx="${id === "soel" ? 6 : 11 * d}" ry="2.2" fill="rgba(0,0,0,.3)"/>
      <rect x="${-w * .32}" y="-20" width="${w * .64}" height="20" fill="transparent"/>
      <g class="au-folk-in"><image pointer-events="none" href="assets/party/${file}-idle.webp" x="${-w / 2}" y="${-720 * k}" width="${w}" height="${h}" onerror="this.closest('.au-folk').remove()"/></g></g>`;
  }).join("");
  return `<svg class="au-camp-folk ${mood}" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid slice" aria-label="The camp family">${mood === "day" ? "" : '<ellipse cx="198" cy="214" rx="70" ry="26" fill="#ffb85c" opacity=".18" pointer-events="none"/>'}${figs}</svg>`;
}
function auCrewHtml() {
  const ids = ["hero"].concat((state.activeParty || []).filter(id => id !== "soel").slice(0, 3), passiveActive("soel") ? ["soel"] : []);
  return ids.filter(id => AU_PORTRAITS[id]).map(id => `<button data-act="sceneTalk" data-arg="${id}" class="au-crew-face${ui.sceneSpeaker === id ? " on" : ""}" aria-label="Talk to ${id === "hero" ? "yourself" : id}">${auFaceImg(id)}</button>`).join("");
}

# Aurelune Journey — notes and "can wait" ideas

Parked items, not scheduled. Nothing here is built unless marked done. Last updated with the branch `ccr-9114a976-149weh`.

## Story and chapters
- Chapters 035–050 and 052–060 are in the game (041–050 = Arc 5, the assignments and coronation; 051–060 = Arc 6). 051–060 all supplied. 061 onward not supplied yet. The appointments shown in 043–046 (Lewis: Valtheris, Mimi: Liorenne, San: sovereign of Aurelune, Joel: guardian of Aurelune) are story only so far — no titles, modals or Royal Records are built (waiting on San's appointment list and text). The Arc IV splash currently switches on once Chapter 035 is complete.
- Chapter 034 lettering was checked by San and is fine (earlier concern was a false alarm).
- Chapter trials (t01–t34) are placeholder objectives built from existing counters; review targets once the pacing is felt in play.
- Soel story hooks: met in 032, adopted in 034 (recorded as `AU_SOEL_STORY`; no gameplay effect). Soel stays unlocked at Level 10 for existing saves.
- The Choosing: kingdom matching (`AU_KINGDOM_MATCH`) is empty until the kingdom list is supplied. The Choosing's underlying system stays a late-story reveal; never show it in player-visible text.
- Royal titles for San and Joel stay locked; royal progression is not built.

## Soel
- Existing mechanics stay as they are: +1 Luck (to-hit), +2 trap sense, Collar and Silver Bell, daily play, bag toggle.
- Extra Aurelune-only abilities (the Keen Senses / Curious Paws / Treasure Seeker / Familiar Bond / Danger Sense ideas) wait until the relevant dungeon mechanics exist (perception, lockpicking, hidden treasure). The proposed +2 values are unconfirmed.
- Soel is never a combatant: no attack pose, combat slot or skill.

## Gear and ring magic
- Done: story-based renames (Initiate's Focus, Ring Focus, Resonant Ring Focus, Choosing Travel Cloak, Choosing Compass Medallion, Amethyst Pendant, Soel's Star Collar) and Joel's Travelling Sword (Joel-only companion weapon).
- Later: painted gear icons (the game still uses emoji for gear).
- Later: San purple and Joel gold casting colours in spell animations (ring-focus look).
- Later: renamed top-tier names (Archmage Ring Focus, Echo Focus, Emberforged Focus) are mechanical; replace with story names if wanted.
- Later: satchel/bedroll as cosmetic or carry-capacity item (no reason in game yet).
- Later: the chapter 031 outfits and the Chapter 026 repair/upgrade materials could feed crafting recipes.

## Art
- Eliz and Zaki action poses are stored (`assets/party/eliz-attack.webp`, `zaki-attack.webp`) but not wired: they wait for an actor-specific healing or crafting event.
- More portrait expressions.
- Boss art (drake, crystal wisp, Chapter 016–018 story battles) waits until their chapters are drafted.
- Replace emoji map pins with small fantasy icons (draw in code first); one pin Dot called a "modern convenience store" could not be found in the code, ask which one.
- Painted icons for the other tab banners.

## Game systems
- Group Forge and Quests options into collapsible sections for phone browsing.
- New-player guidance beyond the Camp objective line (e.g. a short first-run tour).
- Insights screen still reports old carbs/water/sleep data; check whether anything still opens it and remove or rework.
- Drake battle and Chapter 016–018 story battles are not in the game.
- Kingdom management and the Caelora commission board stay hidden until the story milestone ("administration"); research, diplomacy and joint-project commission types are scaffolded but disabled.
- Battle visuals/banners still drawn in some places; "Answer the Call" rename to Skirmish remains in some code paths.

## Housekeeping
- Leftover lifestyle wording and code in the Almanac and some old reminder code (hidden, not removed).
- Docs update for the new modules (journey.js, commissions.js, chapters.js, worldmap.js).
- Full regression pass; real-phone checks: touch, pinch zoom in the comic reader, battle stage controls, PWA install and icon refresh, offline reopening on the device.
- Convert any future chapter art to WebP at q86 (about 560–640KB per chapter).
- Deploys: pushing the branch to `main` publishes to GitHub Pages; only after San approves.

## Royal Petitions and Decrees (idea from GPT; not built, parked until royal titles exist)
Governance layer that sits beside the Royal Commission Board. San governs through legislation and welfare; Joel through defence and security. It needs royal titles, a treasury and kingdom development first (Arc 6 mechanics), so nothing here is built.

**Petitions (player decides how the crown responds)**
| Category | Possible intervention |
| --- | --- |
| Family welfare | Financial help for struggling single parents |
| Dissolution of vows | Subsidised legal and administrative fees |
| Domestic abuse | Confidential assistance, safe accommodation, protection |
| Employment | Vocational training and access to livelihoods |
| Housing | Temporary and affordable housing |
| Merchant hardship | Business recovery after economic crises |

**First decree: "Decree of Freedom and Renewal"** — independent legal assistance, subsidised fees and support for survivors of abuse, regardless of marital status. Story wording (San: "I can afford to finish this process now. But what about the women who cannot?" / Joel: "Then let's make sure they have the same opportunity.") is GPT's draft, not San's; replace with San's own chapter text.

**Example petition: "Freedom Without Fortune"** (Royal Petition · Family Welfare). Options: subsidise her legal fees (low spend, raises public trust) / comprehensive assistance (higher spend, legal aid + housing + employment) / permanent assistance fund (recurring spend, long-term development).

**Design rules to keep**
- Sensitive petitions (abuse, dissolution of vows) are confidential: never shown on the public commission board.
- Assistance must never require a survivor to reconcile with or contact a former partner.
- Petitions and decrees are story-gated like the Commission Board (hidden until the relevant milestone) and use persistent, one-time outcomes.
- No real-life tracking; petitions are fictional scenarios only.

**Proposed remaining Arc 6 chapters (titles are GPT's suggestions; chapters not supplied)**
| Chapter | Proposed title | Milestone |
| --- | --- | --- |
| 057 | A Law for Everyone | San proposes the first welfare decree |
| 058 | The Last Seal | San's former vows are formally dissolved |
| 059 | The Letter Left Unsent | San reflects on her children and her decision to maintain distance |
| 060 | A Kingdom Worth Building | First beneficiaries of the decree; Royal Petitions established |

Open questions for San: which of 051–056 already cover the Arc 6 hub (palace, treasury, settlement); should decrees be permanent unlocks or ongoing treasury costs; wording and tone for the abuse-related petitions; whether Joel gets a matching security/defence petition set.

## Update: Arc 6 as supplied (052–060)
- The actual chapters differ from GPT's proposals: 057 "A Law for Everyone" (the Decree of Freedom and Renewal is written there), 058 "The Last Seal" (dissolution of vows complete), 059 "The Letter Left Unsent", 060 "What We Carry" (Joel's own past; not "A Kingdom Worth Building"). 052 posts the first Royal Commissions; 053–054 are the bridge and the northern road; 055 is the royal ledger (separate private purse, save before spending); 056 the unfinished vow.
- So the Royal Commission Board, treasury ("Royal Ledger") and the first decree all have story anchors now: the board could unlock after 052, a treasury view after 055, and the Decree of Freedom and Renewal after 057. Still unbuilt; waits on San's go-ahead and the appointment/title decisions.
- Reference: `docs/reference/aurelune-main-cast-sheet.webp` is the updated main-cast sheet (San, Joel, Aisyah, Mez, Eliz, Senedra, Zaki, Soel). Not wired into the game. Mez's look on it differs from the in-game idle sprite; check if the in-game art should be refreshed.

## Royal appointments (built)
- `AU_APPOINTMENTS` in js/chapters.js: 043 Lewis (Sovereign of Valtheris), 044 Mimi (Sovereign of Liorenne), 045 San (Sovereign-designate of Aurelune), 046 Joel (Guardian of Aurelune), 050 San (Queen of Aurelune). Awarded when the chapter is completed; `auRoyalSync()` is idempotent (old saves get missing records on next load, rereading never duplicates). Stored in `state.royal` (records, pending modals, flags).
- Separate from equippable titles. Shown on the Camp HUD sub-line, in the award modal, and in Royal Records (Guild & Adventures list).
- Narrative flags only (no UI): ch056 `vowsProceedingsBegun`, ch058 `vowsDissolved`. 059/060 stay story-only chapters with placeholder trials.
- Not built yet: palace hub, treasury, kingdom stats, commissions unlock, petitions/decrees, Joel royal merits, Queen's Consort/King titles (hidden until story).

## Kingdom of Aurelune hub (built, v21.9)
- Hub opens after ch051 (Guild & Adventures list, "Kingdom of Aurelune"). Royal Commissions after ch052 (Aurelune's local requests: supplies, patrols, escort, disturbance; rewards are XP, materials and royal funds, never personal gold). Royal Treasury page after ch055: royal funds are separate from personal gold; commissions pay into it; players can give 100/500 personal gold (one way). Ledger shows last entries.
- Chapters 056, 058, 059, 060 are story-only (no trial). 053/054/055/057 keep placeholder trials until their systems exist (bridge project, northern road patrol, ledger review, first decree).
- Allied-kingdom board still hidden until allies are discovered (tabs appear only then).
- **San's idea: boss/elite fights for the chapters that need one** (e.g. northern road threat in 054, hills disturbance). `aur_omens` already uses "defeat a boss"; a dedicated elite encounter for 054 and the Joel-led patrol should come with the infrastructure/merits batch.
- Next: kingdom stats (Prosperity, Security, Public Trust, Welfare), bridge project and road patrol with Joel's royal merits, petitions and the Decree of Freedom and Renewal, Joel's defence petitions.

## Battle prototype (hosted as-is, v22.0)
- `battle-prototype/index.html` is the supplied standalone prototype (Chapters 16-18: mountain drake, crystal wisps, campfire), unchanged except one fixed "Back to Aurelune Journey" link (bottom-left, points to ../). Entry link sits at the bottom of the Chapters list ("Battle Prototype").
- It has its own state (San 80 HP, Joel 95 HP, Lv 5) and does not touch the save; XP/gold shown there do not carry over.
- Option B (later): re-implement Together!, Bond and mending inside the real combat with the Sovereign art, one-time rewards through the normal system, drake leaves alive; tie to boss/elite fight idea.

## Arc 7 (061-070, Family Reunion) installed, v22.1
- All ten chapters are story-only (no trials; 100g/50xp once). Joy's appointment as Imperial Advisor (ch070) is recorded in Royal Records using the page wording; remove `joy_advisor` in AU_APPOINTMENTS if San doesn't want it.
- Lettering check for San: the brother is "Kyle" in 061/062/063 but "Klyde" in 066.
- Unbuilt Arc 7 mechanics (GPT): family correspondence/letters, couriers (066), gifts and personal spending (066-068: save before spending; no dependence either way), Joy handling everyday administration and sending approval requests (069-070).

## Battle engine refactor (v22.2)
- The prototype is now split: `battle-prototype/index.html` (shell + CSS), `engine.js` (mechanics, unchanged values), `battles.js` (data: `AU_BATTLES`, one entry per fight with chapter, scene, enemyKind, intro text, win text, rewards), and `assets/` (the ten inlined images extracted as files; the three identical wisp images share one file). Party is San and Joel only, by design.
- The standalone page behaves as before. With `?embed=1&battle=<id>` it hides the prototype chrome, shows no prototype XP/gold, and on victory posts `{source:"aurelune-battle", id, result:"win"}` to the parent.
- In the game, chapters carry `battle: "<id>"` (ch017 drake, ch018 wisps). The chapter reader shows a "Story battle" box with a Fight button; the fight opens in a full-screen iframe. A win is saved once in `state.storyBattles.done` and passes that chapter's trial (t17, t18). Replays are practice only. Saves that already completed ch017/ch018 keep the trial passed.
- To add a fight: add an entry to `AU_BATTLES`, set `battle` on the chapter, add the name in `AU_BATTLE_NAMES` (chapters.js) and a trial that checks `auBattleWon(id)`. New scenes/enemies need their CSS scene rule and art; enemy behaviour is keyed on `enemyKind` in `engine.js` (enemyTurn).
- Not done: Choosing-era outfits/ring-magic poses, extra scenes, per-battle party/actions, offline caching of the battle assets (not precached), level scaling.

## Arc VIII plan: "The Making of a King" (071-080) — GPT proposal, chapters NOT supplied
Titles and beats below are proposals for San to approve or replace; nothing is installed. Do not write story; integrate only supplied chapters.
| Ch | Proposed title | Purpose |
| --- | --- | --- |
| 071 | Leadership in Practice | Joel visits the guards and training grounds with San; ways to improve defence |
| 072 | The Road Under Threat | Supply expedition meets danger; Joel coordinates the response |
| 073 | The Guardian's Resolve | Joel protects the expedition and earns his people's respect |
| 074 | Recognition Earned | Reports of Joel's achievements show suitability for greater royal authority |
| 075 | A Letter from Above | Higher authorities propose a formal royal marriage as a requirement for dual sovereignty |
| 076 | Before We Decide | San and Joel talk through previous relationships, vows, fears, expectations |
| 077 | A Choice Made Together | They decide together whether to marry now or postpone |
| 078 | The Wedding of Aurelune | Modest ceremony; Joel becomes Queen's Consort |
| 079 | A King in His Own Right | Joel's achievements recognised; equal sovereign King |
| 080 | Our First Morning | Lighthearted married life, then back to duty |

Progression: Joel Guardian (046) -> Queen's Consort (after the wedding) -> Sovereign King (earned by achievements, not marriage alone).
Conditions: proceed = unlock wedding chapter and later royal progression; postpone = no penalty, play continues, content needing both sovereigns stays pending; Joy keeps running routine administration and forwards approvals.
Continuity locks: ordinary adventurer outfits outside ceremonies; both stay active adventurers after wedding/coronation; former vows resolved before the wedding (ch058 flag `vowsDissolved` already records this); the first intimate encounter is reserved for the planned post-wedding event (nothing to build).

Build notes for when chapters arrive:
- Joel's royal merits: the Northern Road patrol (054) was meant to feed these. Needs the merits counter plus a real patrol/expedition objective, then 071-074 trials can point at it ("Guardian" work: patrols, escorts, defending expeditions).
- The marriage decision (077) needs a persistent choice flag (`state.royal.flags.marriageChoice`: proceed | postpone) that gates 078 and is never a penalty. Only build after San supplies 077.
- Titles "Queen's Consort" (078) and "King" (079) join `AU_APPOINTMENTS`; keep hidden until awarded.
- Caution: ch075's "higher authorities" must use the story's own wording only. Never add player-visible explanation of the Choosing's system, creators or purpose.

## Kingdom stats and Joel's merits (built, v22.3)
- Stats (0-100, `state.realm.stats`): Prosperity, Security, Public Trust, Welfare. Shown in the hub's "The Kingdom" card from ch052; Welfare appears from ch057 and has no source yet (reserved for petitions/decrees).
- Local commissions now give stats: supplies/salvage -> Prosperity (+Trust); patrol -> Security; escort -> Prosperity + Security; hills disturbance -> Security; all +1 Trust.
- Joel's merits (`state.realm.merits`): patrol +2, escort +3, disturbance +4. Shown from ch054 as "Joel's merits" with no mention of any future title. `AU_MERITS_RECOGNITION = 100` and `auJoelMeritsReady()` are hidden hooks for equal sovereignty (Arc VIII); nothing displays or unlocks from them yet.
- Trials t53 ("Complete 3 supply commissions") and t54 ("Complete 3 patrol commissions") now use real commission counts (`state.realm.done[cat]`); saves that already completed those chapters are grandfathered. t55 and t57 are still placeholders (the treasury only unlocks once 055 is done, so 055 cannot require viewing it).

## Camp tap fix and Chapter 011 trial (v22.4)
- Camp: the tappable figures used to cover the World Map / Quest Board signs (Senedra stood in front of the World Map sign and stole its taps). Figures now have a small tap area at their feet only, the images ignore taps, and the figures that overlapped signs were moved clear (aisyah, zaki, senedra, mez, hero, joel).
- Ch011's trial asked for a "Focus session", but the Focus Mode timer card was retired with the lifestyle cards (commit fedd555) and `claimFocusReward` was the only source of the `training` counter, so the trial could not be finished. It is now "Equip a crafted item and win a Skirmish"; saves with a training count still get credit.

## Choosing-era fights, extracted from the comic pages (ch011-049)
Read the pages of ch011-016 and ch019-049. Ch017 (drake) and ch018 (wisps) were not re-read; they are already built.
Real fights (enemy is shown on the page and the chapter ends with the fight resolved):
- ch012 "Beyond the Gates": shadow wolf on the forest trail. Joel and San cast together. Tutorial-scale fight.
- ch016 "The Road Ahead": a purple dragon appears on a snow cliff and the ground gives way. The page is a rescue scene, not a fight; the fight is the already-built ch017 drake battle.
- ch025 "Guardian of the Ruins": stone golem with a green crystal core. The page says the crystal is its source of power, so the weak point is the crystal. Joel shields, San attacks.
- ch029 "Coastal Expedition": giant sea crab at the dock. San attacks and Joel shields ("Joel, now!"). Defend-the-dock theme.
- ch036 "The Mountain Guardian": runed stone guardian. Joel shields ("Stay behind me"), then "Together, then". Soel is on the page but only reacts.
- ch037 "Strength in Harmony": not a fight. San and Joel discover their magic combines (the Together mechanic). Good tutorial hook for the combined attack.
Non-combat trials, must not be turned into fights:
- ch014 bridge and supplies (more than combat), ch022 village supply audit, ch028 rune stepping-stones (Renn, Erynn), ch015 Robin's exclusive-supplier offer, ch011 first lesson (target practice only, no enemy).
Story-only, no fights: 013, 019, 020, 021, 023, 024, 026, 027, 030-035, 038-049.
Notes for implementing: the chapters with enemies on the page are 012 wolf, 017 drake, 018 wisps, 025 golem, 029 crab, 036 guardian. Party stays San and Joel only. Soel is never in combat.

## Royal Decrees and Petitions (v22.5, built)
- Hub rows: "Royal Decrees" after ch057, "Royal Petitions" after ch060 (`AU_MILESTONES.petitions`). Code at the end of js/commissions.js; state in `state.realm.decrees` / `state.realm.petitions`.
- Decree of Freedom and Renewal: enact free (+Welfare, +Trust), then two permanent funded programmes (Legal Aid Office 300, Permanent Assistance Fund 800). Welfare has no other source.
- Petitions: one-time, persistent outcomes, paid from the royal treasury only. Two are confidential (never on the public board) and need the decree; Joel's two defence petitions need ch054 (merits visible) and pay merits and Security. The "permanent fund" option of Freedom Without Fortune needs the Legal Aid Office.
- Code name `AU_ROYAL_DECREES` (journey.js already has an unrelated reserved `AU_DECREES`).
- Petition/decree wording is placeholder gameplay text, not story; replace with San's wording when she supplies it.

## Choosing fights built with placeholders (v22.6)
Fights: wolf (ch012, optional), golem (ch025), crab (ch029), guardian (ch036); t25/t29/t36 now require winning the fight (grandfathered if the chapter is already done). Enemy AI is data-driven via `ai` in battle-prototype/battles.js. Art list and filenames: docs/battle-art-list.md (drop-in replacement).

## Bridge project and Northern Road patrol (v22.7)
- Royal Projects (hub row after ch053): The Old Stone Bridge, 3 stages (100/250/400 funds, needing 1/3/5 completed supply commissions). Stats on each stage.
- ch054 now has an elite fight, Shadow Wisps (Lv 8, 140 HP). t54 = win it (grandfathered). First win pays a one-time realm reward (80 funds, Security +5, Trust +1, 5 merits) via `AU_BATTLE_REALM`.
- t53 stays "Complete 3 supply commissions"; the bridge itself cannot be a 053 trial because the treasury only opens at 055.

## Trials for ch055 and ch057 (v22.8)
- t55 "Every Coin": complete 6 commissions for the crown (total of realm commissions, retroactive; ch055 done counts).
- t57 "A Law for Everyone": give 200 gold from your own purse to the royal treasury (`auRealm().given`, counted from this version; ch057 done counts). The treasury is open by ch057, but the decree itself opens only after 057, so it cannot be the trial.
- All trials now have real objectives; no placeholder trials remain.

## Battle restart bug (v22.9)
The game re-renders #app every 20 s (and on toasts), which rebuilt the battle iframe and restarted the fight from the intro. The battle window is now mounted outside #app (`#auBattleHost`, js/chapters.js), so render() cannot touch it. Rule: anything with live state (iframes, timers, media) must live outside the render() tree.

## Arc 8 installed: chapters 071-080 (v23.0)
- 071 Leadership in Practice, 072 The Road Under Threat, 073 The Guardian's Resolve, 074 Recognition Earned, 075 A Letter from Above, 076 Before We Decide, 077 A Choice Made Together, 078 The Wedding of Aurelune, 079 A King in His Own Right, 080 Our First Morning. All story-only (no trials). Assets in assets/comics/arc08.
- Royal awards: 078 Joel, Queen's Consort of Aurelune (supersedes Guardian); 079 Joel, Sovereign King of Aurelune (supersedes Consort). The Royal Records dimming now works for any superseded title. San's title stays Queen of Aurelune (ch079 shows "Two sovereigns. Equal in authority." but names no new title for San).
- Story flags (no UI): royalLetterReceived (075), marriageChosen (077), wedded (078), dualSovereignty (079).
- Fight candidates: 072/073 show thorn-wrapped stone wolves blocking the supply road; Joel shields the caravan, San casts, "Together, Joel!" (same party pattern as the existing fights). Not built; would need enemy art (thorned stone wolf) and a background (forest road).
- The hidden `auJoelMeritsReady` hook is still unused: ch074 says Joel's achievements are recorded, ch079 says he earned the crown through service. Not gated, because the merits grind would lock the story. Could show a "Recorded achievements" line in the hub after 074 if wanted.

## Bramble Beast fight (v23.1)
- ch073 now has an elite fight, Bramble Beast (Lv 9, 160 HP): t73 = win it (grandfathered). First win: 60 funds, Security +4, Trust +1, 5 merits (`AU_BATTLE_REALM.bramble`). Beast is driven back, not killed. Placeholder art `enemy-bramble-beast.png` and `bg-forest-road.webp` use the filenames from the handoff.
- Handoffs saved in docs/handoffs/ (celestial + relationship canon; gameplay systems 061-080). Canon: the higher authorities and the Fate Mirror must not be identified or shown; parents never relocate; reasons unspecified; Lewis's ambiguity is deliberate; affectionate names Darling/Mahal after the wedding only.
- Not yet built from the systems handoff: Family & Correspondence (064-068), Advisor Inbox (070), the 077 Proceed / Decide Later gate, 078 marriage gating on the 058 flag, 079 requiring the 100-merit threshold, 074 recognition display. Currently 077-079 read freely and award titles on claim.

## Choosing-era battle art installed (v23.2)
Nine generated assets replace the placeholders (same filenames). All battle-prototype assets are now in the service-worker precache so battles work offline. Remaining placeholders: bramble beast and forest road (ch073).

## Family & Correspondence and art (v23.4)
- Hub row "Family & Correspondence" unlocks with ch064 (derived from chapters done, so old saves get it retroactively). State `state.family` = { read, requests, gifts, goal }.
- Letters are scripted from the chapter captions only (064, 067); reading is free and repeatable. 065: "A request to Mama" is only a request, no reply is invented. 066: optional gifts for Klyde (lilac sweater 60, rattle 25, rabbit 40, toy horse 50) paid from personal gold, no rewards, log of the last 10. 067: household goal (collapsible bath) is a target you can raise, lower, postpone, or send for that price; nothing is taken until you press Send. 068: a single quote line, no mechanic. No daily tasks, decay, upkeep or treasury use.
- The advisor inbox (070), 077 Proceed/Decide Later, 078 gating and 079 merit requirement from the systems handoff are still to build.
- Hub modals now keep their scroll position when you tap inside them (ids `auRealmScroll`).
- Bramble beast and forest road art installed; gift prices and the goal's default (300) are guesses.

## Advisor Inbox (v23.5)
- Hub row after ch070 (derived, so old saves get it). It is a view over existing petitions, the bridge project and the Freedom decree/tiers; Approve calls the same actions (resolvePetition, fundProject, enactDecree, fundDecree), so nothing is charged twice. Defer keeps an item pending (moved to "Deferred"); Decline hides it from the inbox only (Reconsider brings it back, and it stays in its own screen). State: `state.advisor.status[key]`.
- Confidential petitions show as "Confidential petition" with only their category; never named in the routine report.
- Approver label: San before ch079 (Joel for defence matters); "San and Joel, jointly" for projects/decrees from ch079. No extra clicks.
- Routine report is read-only and derived (funds, stats, commissions done, petitions answered).
- Not built: advisor proposals for commissions, alliance content, anything from later arcs.

## Arc 9, chapters 081-090 (v23.6)
- Story-only chapters (no trials, standard 100 gold / 50 XP one-time reward), assets/comics/arc09. Chain 081 to 090, each requiring the previous.
- Titles as on the comic pages: Two Crowns, One Kingdom / An Invitation from Valtheris / The Imperial Table / The Wisdom of Liorenne / Opening the Trade Routes / A Request from an Ally / Beyond Their Own Borders / Two Powers in Harmony / The First Accord / Home to You.
- Not built yet: the alliances milestone and any alliance mechanics (Valtheris and Liorenne partnerships, trade, the ch086 crystal-spring commission). The comics show these as story only. The ch087-088 spring scene has no battle and none was added. Left for a design handoff.
- Open: chapters 084-089 show Mimi in Liorenne and ch086 names Mimi in the caption "Following Mimi's request", matching the canon (Mimi's kingdom). Ch081-082 call Joy "Ate Joy".

## Chapter 077 Proceed / Decide Later (v23.7)
- Opening ch077 before the choice shows a gate instead of the comic and the Finish button: "Proceed" or "Decide later". Neutral wording, no new story. Choice persisted in `state.royal.choices.ch077` ("proceed" | "later").
- Decide later: nothing is lost, no timer, no fine. The Royal Records window shows "A decision is waiting" with an Open button while it is pending; the camp objective also says it awaits a decision. Commissions, advisor inbox, family mail and projects are unaffected. Proceed (even after a reload) shows the comic normally; claiming works once.
- Saves that already finished ch077 are grandfathered (no gate). ch078 already needs ch077 done, and ch058 (vowsDissolved) is earlier in the same chain, so the wedding cannot be reached without it. An explicit 058-flag gate on 078 was not added (redundant with the chain).
- Not built: 079 King requires the 100-merit threshold; equalKing milestone.

## Merit rebalance and King gate (v23.8)
- Estimate: fixed merit sources total about 24 (two battle first-wins 10, petitions up to 14); merit commissions appear about 0.8/day (3 of up to 11 templates, 3 offered a day). At the old values 100 merits took about 30 days of daily play.
- Changes: one-time +20 service merits when ch074 is read (`AU_SERVICE_MERITS`, `realm.serviceRecorded`, applied from auRoyalSync, retroactive and idempotent); commission merits x1.5 (patrol 3, escort 5, omens 6). Threshold stays 100. Target: about 2 weeks of casual daily play.
- ch079 ("A King in His Own Right") stays locked until ch078 is done AND merits >= 100, with the lock line "Joel's service is still being recorded (n/100)". Saves that already finished 079 are untouched. equalKing milestone now tied to ch079. Because chapters unlock in order, ch080-090 wait behind 079 for anyone who has not read it.

## Co-op fight counter (v23.9)
- The "fights with 2+ companions" counter (ch037 25 fights, ch046 40 fights) now also counts won Skirmishes and completed Expeditions when 2+ companions are in the active party, in addition to claimed boss/raid/dragon/hunt/regular fights. Free Wilds fights and story battles still do not count. No retroactive catch-up (counting starts at this version).
- ch012's trial ("Complete an Expedition and win a fight with 2+ companions") would have been satisfied by an expedition alone, so expeditions also bump `counters.coopExp` and the trial subtracts it: it still needs one expedition plus one non-expedition fight.

## Co-op catch-up (v23.10)
- One-time +5 on the co-op counter (`AU_COOP_CATCHUP`, stored as `counters.coopCatchup`, capped by lifetime skirmishes+expeditions, applied once when the counter is first read). A save at 14/25 goes to 19/25, then continues normally. Deliberately small so it cannot complete a trial on its own.

## Background music (v23.11)
- Five recorded loops in assets/audio (re-encoded to 96 kbps mp3, about 1 MB each), generated with DaVinci AI (Lyria 3 Pro), instrumental: camp "Duskwood Hearth", kingdom "Crownlit Dawn", reading "Moonlit Pages", battle "Brightsteel Clash", gentle "Hearthlight Embrace". Check the service's licence terms before sharing the game publicly.
- Mode picked by screen (`auBgmMode` in js/rpg2.js): story battle or any fight/expedition/dungeon = battle; chapter reader = reading, except ch078 and ch090 = gentle; Kingdom hub = kingdom, Family & Correspondence = gentle; everything else = camp. About 1 s crossfade, music off by default, paused when the tab is hidden, starts after the first tap (browser rule).
- Volume: Settings has Quieter/Louder in 10% steps (`state.settings.musicVolume`, default 60%, output x0.8). The 🎵 button toggles on/off.
- If a file fails to load the old synth tune is used as a fallback.
- sw.js: audio files are precached best-effort (install does not fail if one is missing) and served with byte-range (206) support, which Safari needs for cached audio. Verified with a node test of the handler; not verified on a real iPhone.
- Not built: the sixth track (Choosing fights); loops have a tiny gap at the loop point (mp3 encoder padding).

## Darker battle track (v23.12)
- assets/audio/bgm-battle-dark.mp3 ("Dawn of Valor", DaVinci AI, about 172 s, 96 kbps) plays for the tougher story fights: Mountain Guardian, Shadow Wisps, Bramble Beast (`AU_DARK_BATTLES` in js/rpg2.js). Other story battles and ordinary fights keep "Brightsteel Clash". Added to the SW audio precache.

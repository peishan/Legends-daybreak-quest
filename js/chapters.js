/* =====================================================================
   Aurelune Journey: comic chapter reader.
   Data-driven. To add a chapter, append to AU_CHAPTERS and drop the
   page images under assets/comics/arcNN/.  Loaded before app.js.
   Chapter fields:
     id, num, title, arc, pages[] (image paths), text (optional narrative),
     objective (optional), reward {gold,xp} (optional),
     requires {level, chapter} (optional unlock rules)
   ===================================================================== */
const AU_CHAPTERS = [
  {
    id: "ch001", num: 1, title: "Never Enough", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch001-never-enough.webp"],
    text: null, trial: "t01",
    reward: { gold: 100, xp: 50 },
    requires: null,
  },
  {
    id: "ch002", num: 2, title: "Letters in the Quiet", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch002-letters-in-the-quiet.webp"],
    text: null, trial: "t02",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch001" },
  },
  {
    id: "ch003", num: 3, title: "The Ultimatum", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch003-the-ultimatum.webp"],
    text: null, trial: "t03",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch002" },
  },
  {
    id: "ch004", num: 4, title: "The Maiden Home", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch004-the-maiden-home.webp"],
    text: null, trial: "t04",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch003" },
  },
  {
    id: "ch005", num: 5, title: "The Door Left Closed", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch005-the-door-left-closed.webp"],
    text: null, trial: "t05",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch004" },
  },
  {
    id: "ch006", num: 6, title: "The Man Behind the Letters", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch006-the-man-behind-the-letters.webp"],
    text: null, trial: "t06",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch005" },
  },
  {
    id: "ch007", num: 7, title: "A Seat by the Hearth", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch007-a-seat-by-the-hearth.webp"],
    text: null, trial: "t07",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch006" },
  },
  {
    id: "ch008", num: 8, title: "Nothing to Lose", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch008-nothing-to-lose.webp"],
    text: null, trial: "t08",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch007" },
  },
  {
    id: "ch009", num: 9, title: "The Weight He Carried", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch009-the-weight-he-carried.webp"],
    text: null, trial: "t09",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch008" },
  },
  {
    id: "ch010", num: 10, title: "The Sorting", arc: "Arc 1",
    pages: ["assets/comics/arc01/aj-ch010-the-sorting.webp"],
    text: null, trial: "t10",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch009" },
  },
  // Arc II
  {
    id: "ch011", num: 11, title: "The First Lesson", arc: "Arc 2",
    pages: ["assets/comics/arc02/aj-ch011-the-first-lesson.webp"], text: null, trial: "t11",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch010" },
  },
  {
    id: "ch012", num: 12, title: "Beyond the Gates", arc: "Arc 2",
    pages: ["assets/comics/arc02/aj-ch012-beyond-the-gates.webp"], text: null, trial: "t12", battle: "wolf", battleOptional: true,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch011" },
  },
  {
    id: "ch013", num: 13, title: "The First Reward", arc: "Arc 2",
    pages: ["assets/comics/arc02/aj-ch013-the-first-reward.webp"], text: null, trial: "t13",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch012" },
  },
  {
    id: "ch014", num: 14, title: "More Than Combat", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch014-more-than-combat.webp"], text: null, trial: "t14",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch013" },
  },
  {
    id: "ch015", num: 15, title: "A Merchant's Bargain", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch015-a-merchants-bargain.webp"], text: null, trial: "t15",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch014" },
  },
  {
    id: "ch016", num: 16, title: "The Road Ahead", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch016-the-road-ahead.webp"], text: null, trial: "t16",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch015" },
  },
  {
    id: "ch017", num: 17, title: "Hold On", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch017-hold-on.webp"], text: null, trial: "t17", battle: "drake",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch016" },
  },
  {
    id: "ch018", num: 18, title: "Beyond the Cave Entrance", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch018-beyond-the-cave-entrance.webp"], text: null, trial: "t18", battle: "wisps",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch017" },
  },
  {
    id: "ch019", num: 19, title: "What We Almost Lost", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch019-what-we-almost-lost.webp"], text: null, trial: "t19",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch018" },
  },
  {
    id: "ch020", num: 20, title: "A New Dawn", arc: "Arc 2",
    pages: ["assets/comics/arc03/aj-ch020-a-new-dawn.webp"], text: null, trial: "t20",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch019" },
  },
  {
    id: "ch021", num: 21, title: "The Next Trial", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch021-the-next-trial.webp"], text: null, trial: "t21",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch020" },
  },
  {
    id: "ch022", num: 22, title: "Beyond Strength", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch022-beyond-strength.webp"], text: null, trial: "t22",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch021" },
  },
  {
    id: "ch023", num: 23, title: "Letters Across the Distance", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch023-letters-across-the-distance.webp"], text: null, trial: "t23",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch022" },
  },
  {
    id: "ch024", num: 24, title: "The Road Beyond", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch024-the-road-beyond.webp"], text: null, trial: "t24",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch023" },
  },
  {
    id: "ch025", num: 25, title: "Guardian of the Ruins", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch025-guardian-of-the-ruins.webp"], text: null, trial: "t25", battle: "golem",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch024" },
  },
  {
    id: "ch026", num: 26, title: "Treasures of the Past", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch026-treasures-of-the-past.webp"], text: null, trial: "t26",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch025" },
  },
  {
    id: "ch027", num: 27, title: "A Gathering of Contestants", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch027-a-gathering-of-contestants.webp"], text: null, trial: "t27",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch026" },
    introduces: ["lewis", "mimi"],
  },
  {
    id: "ch028", num: 28, title: "Different Talents", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch028-different-talents.webp"], text: null, trial: "t28",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch027" },
  },
  {
    id: "ch029", num: 29, title: "Coastal Expedition", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch029-coastal-expedition.webp"], text: null, trial: "t29", battle: "crab",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch028" },
  },
  {
    id: "ch030", num: 30, title: "Towards the Unknown", arc: "Arc 3",
    pages: ["assets/comics/arc03/aj-ch030-towards-the-unknown.webp"], text: null, trial: "t30",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch029" },
  },
  {
    id: "ch031", num: 31, title: "A New Look", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch031-a-new-look.webp"], text: null, trial: "t31",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch030" },
  },
  {
    id: "ch032", num: 32, title: "An Unexpected Encounter", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch032-an-unexpected-encounter.webp"], text: null, trial: "t32",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch031" },
  },
  {
    id: "ch033", num: 33, title: "A Little Trust", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch033-a-little-trust.webp"], text: null, trial: "t33",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch032" },
  },
  {
    id: "ch034", num: 34, title: "Welcome, Soel", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch034-welcome-soel.webp"], text: null, trial: "t34",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch033" },
  },
  {
    id: "ch035", num: 35, title: "Into the Highlands", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch035-into-the-highlands.webp"], text: null, trial: "t35",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch034" },
  },
  {
    id: "ch036", num: 36, title: "The Mountain Guardian", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch036-the-mountain-guardian.webp"], text: null, trial: "t36", battle: "guardian",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch035" },
  },
  {
    id: "ch037", num: 37, title: "Strength in Harmony", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch037-strength-in-harmony.webp"], text: null, trial: "t37",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch036" },
  },
  {
    id: "ch038", num: 38, title: "A Request for Aid", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch038-a-request-for-aid.webp"], text: null, trial: "t38",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch037" },
  },
  {
    id: "ch039", num: 39, title: "The Gathering", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch039-the-gathering.webp"], text: null, trial: "t39",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch038" },
  },
  {
    id: "ch040", num: 40, title: "The Final Invitation", arc: "Arc 4",
    pages: ["assets/comics/arc04/aj-ch040-the-final-invitation.webp"], text: null, trial: "t40",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch039" },
  },
  {
    id: "ch041", num: 41, title: "The Final Choosing", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch041-the-final-choosing.webp"], text: null, trial: "t41",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch040" },
  },
  {
    id: "ch042", num: 42, title: "The First Assignments", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch042-the-first-assignments.webp"], text: null, trial: "t42",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch041" },
  },
  {
    id: "ch043", num: 43, title: "The Sovereign of Valtheris", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch043-the-sovereign-of-valtheris.webp"], text: null, trial: "t43",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch042" },
  },
  {
    id: "ch044", num: 44, title: "The Sovereign of Liorenne", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch044-the-sovereign-of-liorenne.webp"], text: null, trial: "t44",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch043" },
  },
  {
    id: "ch045", num: 45, title: "The Sovereign of Aurelune", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch045-the-sovereign-of-aurelune.webp"], text: null, trial: "t45",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch044" },
  },
  {
    id: "ch046", num: 46, title: "The Guardian of Aurelune", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch046-the-guardian-of-aurelune.webp"], text: null, trial: "t46",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch045" },
  },
  {
    id: "ch047", num: 47, title: "The Weight of a Title", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch047-the-weight-of-a-title.webp"], text: null, trial: "t47",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch046" },
  },
  {
    id: "ch048", num: 48, title: "Roads to Different Kingdoms", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch048-roads-to-different-kingdoms.webp"], text: null, trial: "t48",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch047" },
  },
  {
    id: "ch049", num: 49, title: "The First Glimpse of Aurelune", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch049-the-first-glimpse-of-aurelune.webp"], text: null, trial: "t49",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch048" },
  },
  {
    id: "ch050", num: 50, title: "The Crown of Aurelune", arc: "Arc 5",
    pages: ["assets/comics/arc05/aj-ch050-the-crown-of-aurelune.webp"], text: null, trial: "t50",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch049" },
  },
  {
    id: "ch051", num: 51, title: "A Home of Our Own", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch051-a-home-of-our-own.webp"], text: null, trial: "t51",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch050" },
  },
  {
    id: "ch052", num: 52, title: "The First Royal Commissions", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch052-the-first-royal-commissions.webp"], text: null, trial: "t52",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch051" },
  },
  {
    id: "ch053", num: 53, title: "From Parchment to Stone", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch053-from-parchment-to-stone.webp"], text: null, trial: "t53",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch052" },
  },
  {
    id: "ch054", num: 54, title: "The Northern Road", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch054-the-northern-road.webp"], text: null, trial: "t54", battle: "shadowwisps",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch053" },
  },
  {
    id: "ch055", num: 55, title: "The Royal Ledger", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch055-the-royal-ledger.webp"], text: null, trial: "t55",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch054" },
  },
  {
    id: "ch056", num: 56, title: "The Unfinished Vow", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch056-the-unfinished-vow.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch055" },
  },
  {
    id: "ch057", num: 57, title: "A Law for Everyone", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch057-a-law-for-everyone.webp"], text: null, trial: "t57",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch056" },
  },
  {
    id: "ch058", num: 58, title: "The Last Seal", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch058-the-last-seal.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch057" },
  },
  {
    id: "ch059", num: 59, title: "The Letter Left Unsent", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch059-the-letter-left-unsent.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch058" },
  },
  {
    id: "ch060", num: 60, title: "What We Carry", arc: "Arc 6",
    pages: ["assets/comics/arc06/aj-ch060-what-we-carry.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch059" },
  },
  {
    id: "ch061", num: 61, title: "A Familiar Voice", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch061-a-familiar-voice.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch060" },
  },
  {
    id: "ch062", num: 62, title: "The Weight of Responsibility", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch062-the-weight-of-responsibility.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch061" },
  },
  {
    id: "ch063", num: 63, title: "The Cost of the Epidemic", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch063-the-cost-of-the-epidemic.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch062" },
  },
  {
    id: "ch064", num: 64, title: "Letters from Home", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch064-letters-from-home.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch063" },
  },
  {
    id: "ch065", num: 65, title: "A Father\u2019s Choice", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch065-a-fathers-choice.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch064" },
  },
  {
    id: "ch066", num: 66, title: "Gifts Across Kingdoms", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch066-gifts-across-kingdoms.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch065" },
  },
  {
    id: "ch067", num: 67, title: "Let Us Save First", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch067-let-us-save-first.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch066" },
  },
  {
    id: "ch068", num: 68, title: "Bonds Without Dependence", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch068-bonds-without-dependence.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch067" },
  },
  {
    id: "ch069", num: 69, title: "An Advisor\u2019s Eye", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch069-an-advisors-eye.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch068" },
  },
  {
    id: "ch070", num: 70, title: "The Imperial Advisor", arc: "Arc 7",
    pages: ["assets/comics/arc07/aj-ch070-the-imperial-advisor.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch069" },
  },
  {
    id: "ch071", num: 71, title: "Leadership in Practice", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch071-leadership-in-practice.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch070" },
  },
  {
    id: "ch072", num: 72, title: "The Road Under Threat", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch072-the-road-under-threat.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch071" },
  },
  {
    id: "ch073", num: 73, title: "The Guardian\u2019s Resolve", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch073-the-guardians-resolve.webp"], text: null, trial: "t73", battle: "bramble",
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch072" },
  },
  {
    id: "ch074", num: 74, title: "Recognition Earned", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch074-recognition-earned.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch073" },
  },
  {
    id: "ch075", num: 75, title: "A Letter from Above", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch075-a-letter-from-above.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch074" },
  },
  {
    id: "ch076", num: 76, title: "Before We Decide", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch076-before-we-decide.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch075" },
  },
  {
    id: "ch077", num: 77, title: "A Choice Made Together", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch077-a-choice-made-together.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch076" },
  },
  {
    id: "ch078", num: 78, title: "The Wedding of Aurelune", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch078-the-wedding-of-aurelune.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch077" },
  },
  {
    id: "ch079", num: 79, title: "A King in His Own Right", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch079-a-king-in-his-own-right.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch078" },
  },
  {
    id: "ch080", num: 80, title: "Our First Morning", arc: "Arc 8",
    pages: ["assets/comics/arc08/aj-ch080-our-first-morning.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch079" },
  },
  {
    id: "ch081", num: 81, title: "Two Crowns, One Kingdom", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch081-two-crowns-one-kingdom.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch080" },
  },
  {
    id: "ch082", num: 82, title: "An Invitation from Valtheris", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch082-an-invitation-from-valtheris.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch081" },
  },
  {
    id: "ch083", num: 83, title: "The Imperial Table", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch083-the-imperial-table.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch082" },
  },
  {
    id: "ch084", num: 84, title: "The Wisdom of Liorenne", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch084-the-wisdom-of-liorenne.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch083" },
  },
  {
    id: "ch085", num: 85, title: "Opening the Trade Routes", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch085-opening-the-trade-routes.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch084" },
  },
  {
    id: "ch086", num: 86, title: "A Request from an Ally", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch086-a-request-from-an-ally.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch085" },
  },
  {
    id: "ch087", num: 87, title: "Beyond Their Own Borders", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch087-beyond-their-own-borders.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch086" },
  },
  {
    id: "ch088", num: 88, title: "Two Powers in Harmony", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch088-two-powers-in-harmony.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch087" },
  },
  {
    id: "ch089", num: 89, title: "The First Accord", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch089-the-first-accord.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch088" },
  },
  {
    id: "ch090", num: 90, title: "Home to You", arc: "Arc 9",
    pages: ["assets/comics/arc09/aj-ch090-home-to-you.webp"], text: null, trial: null,
    reward: { gold: 100, xp: 50 },
    requires: { chapter: "ch089" },
  },
  // 091 onward awaiting supplied chapters
];

function auChapterState() {
  if (!state.chapters || typeof state.chapters !== "object") state.chapters = { done: {}, last: null };
  if (!state.chapters.done) state.chapters.done = {};
  return state.chapters;
}
/* ---------- Story battles (engine lives in battle-prototype/, opened in an iframe) ---------- */
function auStoryBattles() {
  if (!state.storyBattles || typeof state.storyBattles !== "object") state.storyBattles = {};
  if (!state.storyBattles.done || typeof state.storyBattles.done !== "object") state.storyBattles.done = {};
  return state.storyBattles;
}
const auBattleWon = id => !!auStoryBattles().done[id];
const auChapterIsDone = id => !!(state.chapters && state.chapters.done && state.chapters.done[id]);
const AU_BATTLE_NAMES = { drake: "Mountain Drake", wisps: "Crystal Wisps", wolf: "Shadow Wolf", golem: "Ruin Guardian", crab: "Tide Crab", guardian: "Mountain Guardian", shadowwisps: "Shadow Wisps", bramble: "Bramble Beast" };
/* The battle window lives outside #app so the game's periodic render() can never rebuild it (that used to reload the iframe and restart the fight). */
function auUnmountBattle() { const h = document.getElementById("auBattleHost"); if (h) h.remove(); }
function openStoryBattle(id) {
  if (!AU_BATTLE_NAMES[id]) return;
  ui.storyBattle = id; auUnmountBattle();
  const h = document.createElement("div");
  h.id = "auBattleHost"; h.style.cssText = "position:fixed;inset:0;z-index:80;background:#1c1530";
  h.innerHTML = `<iframe src="battle-prototype/index.html?embed=1&battle=${id}&v=23.4" title="${AU_BATTLE_NAMES[id]}" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
    <button type="button" aria-label="Close battle" style="position:absolute;top:8px;right:8px;z-index:2;width:34px;height:34px;border-radius:50%;background:rgba(30,20,50,.8);color:#fff;font-size:15px">\u2716</button>`;
  h.querySelector("button").addEventListener("click", closeStoryBattle);
  document.body.appendChild(h);
}
function closeStoryBattle() { ui.storyBattle = null; auUnmountBattle(); render(); }
function renderStoryBattleModal() { return ""; }
window.addEventListener("message", ev => {
  const d = ev.data;
  if (ev.origin !== location.origin || !d || d.source !== "aurelune-battle" || d.result !== "win" || !AU_BATTLE_NAMES[d.id]) return;
  const sb = auStoryBattles(), first = !sb.done[d.id];
  if (first) sb.done[d.id] = Date.now();
  if (first && typeof auBattleRealmReward === "function") auBattleRealmReward(d.id);
  ui.storyBattle = null; auUnmountBattle(); save(); render();
  showToast(first ? `Victory: ${AU_BATTLE_NAMES[d.id]}.` : "Practice battle won.");
});
function auBattleBoxHtml(c) {
  if (!c.battle) return "";
  const won = auBattleWon(c.battle), n = AU_BATTLE_NAMES[c.battle];
  return `<div style="padding:10px 12px;border-radius:12px;background:${C.mageSoft};margin:10px 0;font-size:12px">
    <b>\u2694\uFE0F Story battle \u00B7 ${n}</b><br><span style="color:${C.inkSoft}">San and Joel fight together. ${won ? "Victory recorded. Replays are practice only." : (c.battleOptional ? "Optional. Win it for practice." : "Win it to pass this chapter\u2019s trial.")}</span>
    <div style="margin-top:8px"><button data-act="openStoryBattle" data-arg="${c.battle}" class="disp" style="padding:8px 16px;border-radius:9999px;font-size:12px;font-weight:700;background:${C.mageDeep};color:white">${won ? "Practice again" : "Fight"}</button></div></div>`;
}

function auChapterIndex(id) { return AU_CHAPTERS.findIndex(c => c.id === id); }
function auChapterLock(c) {
  if (c.pending && !(c.pages && c.pages.length)) return "Awaiting artwork";
  if (c.id === "ch079" && !auChapterIsDone("ch079") && auChapterIsDone("ch078") && typeof auJoelMeritsReady === "function" && !auJoelMeritsReady()) return `Joel\u2019s service is still being recorded (${Math.min(auRealm().merits, AU_MERITS_RECOGNITION)}/${AU_MERITS_RECOGNITION})`;
  const r = c.requires; if (!r) return null;
  if (r.level && state.player.level < r.level) return `Reach Level ${r.level}`;
  if (r.chapter && !auChapterState().done[r.chapter]) {
    const p = AU_CHAPTERS[auChapterIndex(r.chapter)];
    return `Finish Chapter ${p ? String(p.num).padStart(3, "0") : "?"} first`;
  }
  return null;
}
function auChNum(c) { return `Chapter ${String(c.num).padStart(3, "0")}`; }

function openChapters() { ui.chapters = { view: "list", id: null }; render(); }
function closeChapters() { ui.chapters = null; render(); }
function openChapter(id) {
  const c = AU_CHAPTERS[auChapterIndex(id)];
  if (!c || auChapterLock(c)) return;
  ui.chapters = { view: "read", id };
  auChapterState().last = id; save(); render();
  setTimeout(() => { const el = document.getElementById("auReader"); if (el) el.scrollTop = 0; }, 0);
}
/* ---------- Chapter 077 gate: Proceed / Decide Later ----------
   Persisted in state.royal.choices.ch077 ("proceed" | "later"). Chapters already read are grandfathered.
   Deciding later costs nothing and never expires; it is reopenable from Royal Records. */
const AU_CHOICE_CH = "ch077";
function auChoice() { const r = auRoyal(); if (!r.choices || typeof r.choices !== "object") r.choices = {}; return r.choices[AU_CHOICE_CH] || null; }
function auChoiceGate(c) { return !!c && c.id === AU_CHOICE_CH && !auChapterIsDone(c.id) && auChoice() !== "proceed"; }
function auChoicePending() { return auChapterIsDone("ch076") && !auChapterIsDone(AU_CHOICE_CH) && auChoice() !== "proceed"; }
function chooseProceed() { auRoyal(); state.royal.choices = state.royal.choices || {}; state.royal.choices[AU_CHOICE_CH] = "proceed"; save(); render(); setTimeout(() => { const el = document.getElementById("auReader"); if (el) el.scrollTop = 0; }, 0); }
function chooseLater() { auRoyal(); state.royal.choices = state.royal.choices || {}; state.royal.choices[AU_CHOICE_CH] = "later"; ui.chapters = { view: "list", id: null }; save(); render(); showToast("Decision kept for later. Nothing is lost."); }
function openPendingChoice() { ui.royalRecords = false; openChapter(AU_CHOICE_CH); }
function auChoiceHtml(c) {
  const later = auChoice() === "later";
  return `<div style="padding:16px;border-radius:16px;background:${C.mageSoft};text-align:center;margin:6px 0 12px">
    <p style="font-size:26px;margin:0">\uD83D\uDC9C</p>
    <p class="disp" style="font-weight:700;font-size:14px;margin:6px 0 4px">A decision for both of you</p>
    <p style="font-size:12px;color:${C.inkSoft};line-height:1.5;margin:0 0 12px">The next pages follow the choice San and Joel make together. Proceed when you are both ready, or leave it for now. Deciding later costs nothing, has no deadline, and the rest of the kingdom carries on meanwhile.${later ? " You chose to wait last time." : ""}</p>
    <button data-act="chooseProceed" class="disp" style="width:100%;padding:12px;border-radius:9999px;font-size:13px;font-weight:700;background:${C.mageDeep};color:white;margin-bottom:8px">Proceed</button>
    <button data-act="chooseLater" class="disp" style="width:100%;padding:11px;border-radius:9999px;font-size:12.5px;font-weight:700;background:${C.creamDeep};color:${C.ink}">Decide later</button>
  </div>`;
}
function chaptersBack() { ui.chapters = { view: "list", id: null }; render(); }
function completeChapter(id) {
  const cs = auChapterState(), c = AU_CHAPTERS[auChapterIndex(id)];
  if (!c || cs.done[id] || auChapterLock(c) || auChoiceGate(c)) return;
  if (c.trial && !auTrialDone(c.trial)) { const t = AU_TRIALS[c.trial]; showToast(`Trial first: ${t.text}`); return; }
  cs.done[id] = Date.now();
  let msg = `${auChNum(c)} complete!`;
  if (c.reward) {
    const up = grantReward(c.reward.gold || 0, c.reward.xp || 0);
    msg += ` +${c.reward.gold || 0}g, +${c.reward.xp || 0} XP${up ? " · Level up!" : ""}`;
  }
  (c.introduces || []).forEach(id => { auCaelora().introduced[id] = true; });   // story hook: characters met in this chapter
  auRoyalSync();
  save(); showToast(msg); render();
}

function auTrialBoxHtml(id, isDone) {
  const t = AU_TRIALS[id]; if (!t) return "";
  const [cur, goal] = auTrialProgress(id), ok = cur >= goal;
  return `<div style="padding:10px 12px;border-radius:12px;background:${C.creamDeep};margin:10px 0;font-size:12px">
    <b>Trial · ${t.name}</b> <span style="color:${C.inkSoft}">(${AU_APTITUDES[t.apt]})</span><br>${t.text}
    <div style="height:6px;border-radius:9999px;background:${C.card};margin-top:6px;overflow:hidden"><div style="height:6px;width:${cur / goal * 100}%;background:${ok ? C.gold : C.mageDeep}"></div></div>
    <span style="font-size:11px;color:${C.inkSoft}">${isDone ? "Reward claimed" : ok ? "Trial passed — claim the reward below" : `${cur}/${goal}`}</span></div>`;
}
function chaptersCardHtml() {
  const cs = auChapterState();
  const done = AU_CHAPTERS.filter(c => cs.done[c.id]).length;
  const next = AU_CHAPTERS.find(c => !cs.done[c.id] && !auChapterLock(c));
  return card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🌙</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Aurelune Chapters</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${next ? `Next: ${auChNum(next)} · ${next.title}` : done ? "All available chapters read." : "No chapters yet."}</p>
      </div>
      <button data-act="openChapters" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">${done ? "Open" : "Read"}</button>
    </div>`);
}

function renderChaptersModal() {
  const v = ui.chapters; if (!v) return "";
  const cs = auChapterState();
  const shell = inner => `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.7)">
    <div id="auReader" style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;max-height:94vh;overflow-y:auto">${inner}</div></div>`;
  if (v.view === "list") {
    const rows = AU_CHAPTERS.map(c => {
      const lock = auChapterLock(c), isDone = !!cs.done[c.id];
      return `<button ${lock ? "disabled" : `data-act="openChapter" data-arg="${c.id}"`} class="disp" style="width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;text-align:left;opacity:${lock ? .55 : 1}">
        <span style="font-size:20px">${lock ? "🔒" : isDone ? "✅" : "📜"}</span>
        <span style="flex:1"><span style="display:block;font-size:10px;color:${C.inkSoft};font-weight:700">${c.arc} · ${auChNum(c)}</span><span style="display:block;font-weight:700;font-size:13px;color:${C.ink}">${c.title}</span>${lock ? `<span style="display:block;font-size:10.5px;color:${C.inkSoft}">${lock}</span>` : ""}</span>
        <span style="color:${C.inkSoft};font-size:12px">${lock ? "" : isDone ? "Replay ▶" : "Read ▶"}</span></button>`;
    }).join("") || `<p style="font-size:12px;color:${C.inkSoft}">No chapters yet.</p>`;
    return shell(`<div style="padding:18px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><p class="disp" style="font-weight:700;font-size:15px;margin:0">🌙 Aurelune Chapters</p><button data-act="closeChapters"><span style="color:${C.inkSoft}">✖</span></button></div>${auChoosingCardHtml()}${rows}<a href="battle-prototype/" class="disp" style="display:block;margin-top:6px;padding:12px;border-radius:12px;background:${C.mageSoft};text-decoration:none;color:${C.ink}"><b style="font-size:13px">\u2694\uFE0F Battle Prototype</b><br><span style="font-size:11px;color:${C.inkSoft}">Playable prototype: Chapters 16\u201318, the drake and the wisps.</span></a></div>`);
  }
  const i = auChapterIndex(v.id), c = AU_CHAPTERS[i]; if (!c) return "";
  const prev = AU_CHAPTERS[i - 1], next = AU_CHAPTERS[i + 1];
  const isDone = !!cs.done[c.id];
  const nav = (ch, label, arrow) => ch && !auChapterLock(ch)
    ? `<button data-act="openChapter" data-arg="${ch.id}" class="disp" style="flex:1;padding:10px;border-radius:12px;font-size:11.5px;font-weight:700;background:${C.creamDeep};color:${C.ink}">${arrow(label)}</button>`
    : `<span style="flex:1"></span>`;
  return shell(`<div style="padding:14px 14px 18px">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
      <button data-act="chaptersBack" class="disp" style="font-size:11.5px;font-weight:700;color:${C.inkSoft}">◀ Chapters</button>
      <button data-act="closeChapters"><span style="color:${C.inkSoft}">✖</span></button></div>
    <p style="font-size:10.5px;font-weight:700;color:${C.inkSoft};margin:0">${c.arc} · ${auChNum(c)}</p>
    <p class="disp" style="font-weight:700;font-size:17px;margin:0 0 10px">${c.title}</p>
    ${auChoiceGate(c) ? auChoiceHtml(c) : `    <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 6px">Tap a page to zoom.</p>
    ${c.pages.map((p, n) => `<img src="${p}" data-act="zoomComic" data-arg="${p}" loading="lazy" alt="${c.title}, page ${n + 1}" style="width:100%;height:auto;display:block;border-radius:12px;margin-bottom:8px;cursor:zoom-in" />`).join("")}
    ${c.text ? `<p style="font-size:12.5px;line-height:1.55;margin:10px 0">${c.text}</p>` : ""}
    ${auBattleBoxHtml(c)}${c.trial ? auTrialBoxHtml(c.trial, isDone) : ""}
    ${isDone
      ? `<p style="text-align:center;font-size:11.5px;color:${C.inkSoft};margin:10px 0">✅ Chapter complete</p>`
      : `<button data-act="completeChapter" ${c.trial && !auTrialDone(c.trial) ? "disabled" : ""} data-arg="${c.id}" class="disp" style="width:100%;padding:12px;border-radius:9999px;font-size:13px;font-weight:700;background:${C.mageDeep};color:white;margin:10px 0">Finish chapter${c.reward ? ` · +${c.reward.gold || 0}g +${c.reward.xp || 0} XP` : ""}</button>`}`}
    <div style="display:flex;gap:8px">${nav(prev, prev && prev.title, t => `◀ ${t}`)}${nav(next, next && next.title, t => `${t} ▶`)}</div>
  </div>`);
}


/* ---------- Camp objective line ---------- */
function auTrialWhere(text) {
  const t = text.toLowerCase();
  if (/treasury/.test(t)) return "Open the Kingdom of Aurelune card in Guild & Adventures, then Royal Treasury.";
  if (/commission/.test(t)) return "Open the Kingdom of Aurelune card in Guild & Adventures, then Royal Commissions.";
  if (/soel/.test(t) && /play/.test(t)) return "Open Soel\u2019s card on the Party tab and tap Play.";
  if (/trinket/.test(t)) return "Craft one in the Forge tab (Soel\u2019s Trinkets) once you have the materials.";
  if (/equip/.test(t)) return "Equip gear from the Party or Forge tab.";
  if (/skirmish/.test(t)) return "Use the big Skirmish button just below (it costs 1 Focus). Wilds, dungeon and Expedition fights don\u2019t count.";
  if (/expedition|raid/.test(t)) return "Start one from Guild & Adventures on the Camp tab.";
  if (/boss/.test(t)) return "Bosses appear on Boss Days and in Guild & Adventures.";
  if (/craft|refine/.test(t)) return "Use the Forge tab.";
  if (/bond|companion/.test(t) && !/fight|expedition/.test(t)) return /party/.test(t) ? "Pick companions on the Party tab." : "Spend time with companions on the Bonds tab.";
  if (/locations/.test(t)) return "Visit places on the World tab.";
  if (/chest/.test(t)) return "Open the Daily Journey Chest on the Camp tab.";
  if (/level/.test(t)) return "Fights and quests all give XP.";
  return "";
}
function auObjectiveHtml() {
  const cs = auChapterState();
  const c = AU_CHAPTERS.find(x => !cs.done[x.id]);
  const box = (inner, act) => `<div ${act ? `data-act="${act}"` : ""} style="padding:12px 14px;border-radius:16px;background:${C.mageSoft};border:1px solid ${C.border};font-size:12px;line-height:1.45;${act ? "cursor:pointer" : ""}">${inner}</div>`;
  if (!c) return box(`<b class="disp" style="font-size:12.5px">\u2728 Current objective</b><br>You\u2019ve read every chapter so far. New chapters will appear here.`, "openChapters");
  const lock = auChapterLock(c);
  if (lock) return box(`<b class="disp" style="font-size:12.5px">\u2728 Current objective</b><br>${auChNum(c)} \u2014 ${lock}.`, "openChapters");
  if (auChoiceGate(c)) return box(`<b class="disp" style="font-size:12.5px">\u2728 Current objective</b><br>${auChNum(c)}, \u201c${c.title}\u201d, awaits your decision. Open it when you are ready.`, "openChapters");
  const t = c.trial ? AU_TRIALS[c.trial] : null;
  if (!t || auTrialDone(c.trial)) return box(`<b class="disp" style="font-size:12.5px">\u2728 Current objective</b><br>${auChNum(c)}, \u201c${c.title}\u201d, is ready. Read it to claim <b>${c.reward.gold}g + ${c.reward.xp} XP</b>. <span style="color:${C.mageDeep};font-weight:700">Open \u25B6</span>`, "openChapters");
  const [cur, goal] = auTrialProgress(c.trial), where = auTrialWhere(t.text);
  return box(`<b class="disp" style="font-size:12.5px">\u2728 Current objective</b> <span style="color:${C.inkSoft}">\u00B7 ${auChNum(c)}</span><br>${t.text} <b>(${cur}/${goal})</b>${where ? `<br><span style="color:${C.inkSoft}">${where}</span>` : ""}`, "openChapters");
}

/* ---------- Full-screen comic zoom (own pinch/pan; page zoom stays disabled for the rest of the game) ---------- */
function zoomComic(src) {
  if (!src || document.getElementById("auZoom")) return;
  const ov = document.createElement("div"); ov.id = "auZoom";
  ov.style.cssText = "position:fixed;inset:0;z-index:300;background:rgba(8,8,18,.97);touch-action:none;overflow:hidden;overscroll-behavior:contain";
  ov.innerHTML = `<img alt="" draggable="false" style="position:absolute;left:0;top:0;width:100%;height:auto;transform-origin:0 0;user-select:none;-webkit-user-drag:none;will-change:transform">
    <div style="position:absolute;top:10px;right:10px;display:flex;gap:8px;z-index:2">
      <button data-z="out" aria-label="Zoom out" style="width:40px;height:40px;border-radius:50%;background:#fffd;font-size:20px;font-weight:700">\u2212</button>
      <button data-z="in" aria-label="Zoom in" style="width:40px;height:40px;border-radius:50%;background:#fffd;font-size:20px;font-weight:700">+</button>
      <button data-z="x" aria-label="Close" style="width:40px;height:40px;border-radius:50%;background:#fffd;font-size:18px;font-weight:700">\u2716</button></div>
    <p style="position:absolute;left:0;right:0;bottom:10px;text-align:center;color:#fffa;font-size:11px;margin:0;pointer-events:none">Pinch, double-tap or use + / \u2212 to zoom \u00B7 drag to move</p>`;
  const img = ov.querySelector("img"); img.src = src;
  let sc = 1, tx = 0, ty = 0;
  const pts = new Map(); let lastDist = 0, lastTap = 0, moved = false;
  const dims = () => ({ vw: ov.clientWidth, vh: ov.clientHeight, w: ov.clientWidth, h: img.clientHeight });
  const clamp = () => { const d = dims(), W = d.w * sc, H = d.h * sc;
    tx = W <= d.vw ? (d.vw - W) / 2 : Math.min(0, Math.max(d.vw - W, tx));
    ty = H <= d.vh ? 0 : Math.min(0, Math.max(d.vh - H, ty)); };
  const apply = () => { clamp(); img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
  const zoomAt = (ns, cx, cy) => { ns = Math.min(5, Math.max(1, ns)); const k = ns / sc; tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; sc = ns; apply(); };
  const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { const z = e.target.closest && e.target.closest("[data-z]"); if (!z) return;
    const d = dims(); if (z.dataset.z === "x") close(); else zoomAt(sc * (z.dataset.z === "in" ? 1.5 : 1 / 1.5), d.vw / 2, d.vh / 2); });
  ov.addEventListener("pointerdown", e => { if (e.target.closest("[data-z]")) return; ov.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false;
    if (pts.size === 2) { const [a, b] = [...pts.values()]; lastDist = Math.hypot(a.x - b.x, a.y - b.y); } });
  ov.addEventListener("pointermove", e => { const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size === 2) { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); const [a, b] = [...pts.values()], dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastDist) zoomAt(sc * dist / lastDist, (a.x + b.x) / 2, (a.y + b.y) / 2); lastDist = dist; moved = true; }
    else { const dx = e.clientX - p.x, dy = e.clientY - p.y; if (Math.abs(dx) + Math.abs(dy) > 2) moved = true; tx += dx; ty += dy; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); apply(); } });
  const up = e => { if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); lastDist = 0;
    if (!moved && pts.size === 0) { const now = Date.now(); if (now - lastTap < 320) { zoomAt(sc > 1.2 ? 1 : 2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now; } };
  ov.addEventListener("pointerup", up); ov.addEventListener("pointercancel", up);
  ov.addEventListener("wheel", e => { e.preventDefault(); zoomAt(sc * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
  img.addEventListener("load", apply);
  document.body.appendChild(ov); apply();
}


/* =====================================================================
   Royal appointments (story-awarded, permanent). Separate from equippable achievement titles.
   Awarded when the chapter is completed (trial passed + claimed); idempotent, so rereading or migrating an old save
   never duplicates a record. Wording is limited to what the chapters themselves show.
   ===================================================================== */
const AU_APPOINTMENTS = [
  { id: "lewis_valtheris", chapter: "ch043", who: "lewis", name: "Lewis",  title: "Sovereign of Valtheris",          kingdom: "Valtheris", icon: "\uD83D\uDC51" },
  { id: "mimi_liorenne",   chapter: "ch044", who: "mimi",  name: "Mimi",   title: "Sovereign of Liorenne",           kingdom: "Liorenne",  icon: "\uD83D\uDC51" },
  { id: "san_designate",   chapter: "ch045", who: "san",   name: "San",    title: "Sovereign-designate of Aurelune", kingdom: "Aurelune",  icon: "\uD83D\uDCDC" },
  { id: "joel_guardian",   chapter: "ch046", who: "joel",  name: "Joel",   title: "Guardian of Aurelune",            kingdom: "Aurelune",  icon: "\uD83D\uDEE1\uFE0F" },
  { id: "san_queen",       chapter: "ch050", who: "san",   name: "San",    title: "Queen of Aurelune",               kingdom: "Aurelune",  icon: "\uD83D\uDC51", supersedes: "san_designate" },
  { id: "joel_consort",    chapter: "ch078", who: "joel",  name: "Joel",   title: "Queen\u2019s Consort of Aurelune",  kingdom: "Aurelune",  icon: "\uD83D\uDC8D", supersedes: "joel_guardian" },
  { id: "joel_king",       chapter: "ch079", who: "joel",  name: "Joel",   title: "Sovereign King of Aurelune",      kingdom: "Aurelune",  icon: "\uD83D\uDC51", supersedes: "joel_consort" },
  { id: "joy_advisor",    chapter: "ch070", who: "joy",   name: "Joy",    title: "Imperial Advisor",                kingdom: "Aurelune",  icon: "\uD83D\uDCDC" },
];
/* Permanent narrative flags (no UI, no abilities): chapter -> flag */
const AU_STORY_FLAGS = { ch056: "vowsProceedingsBegun", ch058: "vowsDissolved", ch075: "royalLetterReceived", ch077: "marriageChosen", ch078: "wedded", ch079: "dualSovereignty" };
function auRoyal() {
  if (!state.royal || typeof state.royal !== "object") state.royal = {};
  const r = state.royal;
  if (!Array.isArray(r.records)) r.records = [];
  if (!r.flags || typeof r.flags !== "object") r.flags = {};
  if (!Array.isArray(r.pending)) r.pending = [];
  return r;
}
function auRoyalSync() {
  const r = auRoyal(), done = auChapterState().done; let changed = false;
  AU_APPOINTMENTS.forEach(a => {
    if (done[a.chapter] && !r.records.some(x => x.id === a.id)) {
      r.records.push({ id: a.id, chapter: a.chapter, ts: done[a.chapter] }); r.pending.push(a.id); changed = true;
    }
  });
  Object.keys(AU_STORY_FLAGS).forEach(ch => { const f = AU_STORY_FLAGS[ch]; if (done[ch] && !r.flags[f]) { r.flags[f] = done[ch]; changed = true; } });
  if (done.ch074 && typeof auRealm === "function") { const rl = auRealm(); if (!rl.serviceRecorded) { rl.serviceRecorded = done.ch074; rl.merits += AU_SERVICE_MERITS; changed = true; } }
  if (changed) save();
}
const auAppointment = id => AU_APPOINTMENTS.find(a => a.id === id);
function auRoyalTitle(who) {   // current royal title for san / joel, or null (royal progression stays locked until awarded)
  const r = auRoyal(); let best = null;
  AU_APPOINTMENTS.forEach(a => { if (a.who === who && r.records.some(x => x.id === a.id)) best = a; });
  return best ? best.title : null;
}
function auRoyalLineHtml() { const t = auRoyalTitle("san"); return t ? `\uD83D\uDC51 ${t} \u00B7 ` : ""; }
function closeRoyalAward() { const r = auRoyal(); r.pending.shift(); save(); render(); }
function openRoyalRecords() { ui.royalRecords = true; render(); }
function closeRoyalRecords() { ui.royalRecords = false; render(); }

function auRoyalCardHtml() {
  auRoyalSync();
  const n = auRoyal().records.length; if (!n) return "";
  return card(`<div style="padding:16px;display:flex;align-items:center;gap:12px">
    <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">\uD83D\uDC51</span></div>
    <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">Royal Records</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${n} appointment${n === 1 ? "" : "s"} on record</p></div>
    <button data-act="openRoyalRecords" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Open</button></div>`);
}
function renderRoyalModal() {
  auRoyalSync();
  const r = auRoyal(), shell = inner => `<div style="position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(10,12,30,.78)"><div style="background:${C.card};border-radius:22px;width:100%;max-width:400px;max-height:90vh;overflow-y:auto;padding:20px;text-align:center">${inner}</div></div>`;
  const pid = r.pending[0], a = pid && auAppointment(pid);
  if (pid && !a) { r.pending.shift(); save(); return ""; }
  if (a) {
    return shell(`<p style="font-size:34px;margin:0">${a.icon}</p>
      <p class="disp" style="font-size:10.5px;font-weight:700;letter-spacing:.08em;color:${C.inkSoft};margin:6px 0 2px">ROYAL APPOINTMENT</p>
      <p class="disp" style="font-weight:700;font-size:18px;margin:0">${a.name}</p>
      <p class="disp" style="font-weight:700;font-size:15px;color:${C.mageDeep};margin:4px 0 10px">${a.title}</p>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 14px">Recorded in the Royal Records \u00B7 ${auChNum(AU_CHAPTERS[auChapterIndex(a.chapter)])}</p>
      <button data-act="closeRoyalAward" class="disp" style="width:100%;padding:12px;border-radius:14px;font-weight:700;font-size:13px;background:${C.mageDeep};color:white">So it is recorded</button>`);
  }
  if (!ui.royalRecords) return "";
  const rows = r.records.slice().sort((x, y) => x.ts - y.ts).map(x => {
    const ap = auAppointment(x.id); if (!ap) return "";
    const old = AU_APPOINTMENTS.some(o => o.supersedes === ap.id && r.records.some(y => y.id === o.id));
    return `<div style="text-align:left;padding:10px 12px;border-radius:12px;background:${C.creamDeep};margin-bottom:8px;${old ? "opacity:.6" : ""}">
      <b class="disp" style="font-size:12.5px">${ap.icon} ${ap.name} \u2014 ${ap.title}</b>
      <div style="font-size:10.5px;color:${C.inkSoft}">${auChNum(AU_CHAPTERS[auChapterIndex(ap.chapter)])} \u00B7 ${new Date(x.ts).toLocaleDateString()}${old ? " \u00B7 superseded" : ""}</div></div>`;
  }).join("");
  const pend = auChoicePending() ? `<div style="text-align:left;padding:10px 12px;border-radius:12px;background:${C.mageSoft};margin-bottom:8px"><b class="disp" style="font-size:12.5px">\uD83D\uDC9C A decision is waiting</b><div style="font-size:10.5px;color:${C.inkSoft};margin:2px 0 6px">${auChNum(AU_CHAPTERS[auChapterIndex(AU_CHOICE_CH)])} \u00B7 no deadline</div><button data-act="openPendingChoice" class="disp" style="width:100%;padding:8px;border-radius:10px;font-size:11.5px;font-weight:700;background:${C.mageDeep};color:white">Open it</button></div>` : "";
  return shell(`<p class="disp" style="font-weight:700;font-size:15px;margin:0 0 12px">\uD83D\uDC51 Royal Records</p>${pend}${rows}
    <button data-act="closeRoyalRecords" class="disp" style="width:100%;padding:11px;border-radius:14px;font-weight:700;font-size:12.5px;background:${C.creamDeep};color:${C.ink};margin-top:4px">Close</button>`);
}

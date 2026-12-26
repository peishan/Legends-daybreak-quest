/* ================= palette ================= */
const LIGHT_THEME = {
  cream:"#FBF4E9", creamDeep:"#F3E7D3", ink:"#4A3B32", inkSoft:"#8A7566",
  mage:"#8E6FB0", mageDeep:"#6F4F92", mageSoft:"#EDE3F7", pink:"#E9A8B4",
  gold:"#D9A441", sage:"#8FA982", sageSoft:"#E6EFDF", card:"#FFFDF8", border:"#E4D4BC",
};
const DARK_THEME = {
  cream:"#1E1815", creamDeep:"#241D19", ink:"#F0E6D8", inkSoft:"#B5A38E",
  mage:"#B79ADB", mageDeep:"#8A6BB8", mageSoft:"#332944", pink:"#EFB3BE",
  gold:"#E8B854", sage:"#9DBB8F", sageSoft:"#2A3527", card:"#2A211C", border:"#4A3D31",
};
let C = LIGHT_THEME;

/* ================= world data ================= */
const PARTY = [
  { id:"joel", name:"Joel", title:"The Steadfast", icon:"🛡️", color:C.mage, bio:"Your partner and shield. Never lets you fight alone.", passive:"+10% Max HP", unlockLv:1 },
  { id:"aisyah", name:"Aisyah", title:"Sisterblade", icon:"⚔️", color:C.sage, bio:"Your sister, sharp-eyed and sharper-tongued.", passive:"+20% Gold found", unlockLv:1 },
  { id:"mezstorm", name:"Mezstorm", title:"Stormsinger", icon:"✨", color:C.pink, bio:"Your other sister. Turns chaos into a song.", passive:"+15% XP earned", unlockLv:3 },
  { id:"eliz", name:"Eliz", title:"Little Healer", icon:"❤️", color:C.pink, bio:"Your niece. Notices everything, says exactly what she means.", passive:"Slow HP regen each call", unlockLv:4 },
  { id:"senedra", name:"Senedra", title:"Swift Scout", icon:"⭐", color:C.gold, bio:"Your niece. Works fast under pressure, always has.", passive:"+chance of bonus material", unlockLv:6 },
  { id:"zaki", name:"Zaki", title:"Silver Tongue", icon:"🔨", color:C.mageDeep, bio:"Your nephew. Always got an idea, a hustle, or both.", passive:"+Attack power", unlockLv:8 },
  { id:"soel", name:"Soel", title:"The Familiar", icon:"🐱", color:C.inkSoft, bio:"Grey and white, and completely in charge.", passive:"+Luck (crit chance)", unlockLv:10 },
];

const MATERIALS = ["Moonherb", "Silver Dust", "Ember Shard", "Starlight Thread", "Slime Gel"];
const MATERIALS_REFINED = ["Herbal Extract", "Silver Ingot", "Ember Core", "Starlight Weave", "Gel Solvent"];

const CHARGE_CAP = 6;
const CHARGE_REGEN_MS = 90 * 60 * 1000;
const LOCATION_COOLDOWN_MS = 3 * 60 * 60 * 1000;
const LANDMARK_COOLDOWN_MS = 2 * 60 * 60 * 1000;
const REST_COOLDOWN_MS = 3 * 60 * 60 * 1000;

const TAVERN_FOODS = [
  { id:"f0", name:"1 Egg", cat:"🥚 Egg & Dairy", fat:5.0, protein:6.0, carbs:0.4, emoji:"🥚" },
  { id:"f1", name:"3 Eggs", cat:"🥚 Egg & Dairy", fat:15.0, protein:18.0, carbs:1.2, emoji:"🥚" },
  { id:"f2", name:"Butter (10ml pkt)", cat:"🥚 Egg & Dairy", fat:8.0, protein:0.0, carbs:0.0, emoji:"🧈" },
  { id:"f3", name:"Butter (30ml)", cat:"🥚 Egg & Dairy", fat:25.0, protein:0.0, carbs:0.0, emoji:"🧈" },
  { id:"f4", name:"Cheddar Cheese (30g)", cat:"🥚 Egg & Dairy", fat:9.0, protein:7.0, carbs:0.2, emoji:"🧀" },
  { id:"f5", name:"Cream Cheese (30g)", cat:"🥚 Egg & Dairy", fat:10.0, protein:2.0, carbs:0.8, emoji:"🧀" },
  { id:"f6", name:"Tatua Cream (dash ~15ml)", cat:"🥚 Egg & Dairy", fat:6.0, protein:0.4, carbs:0.5, emoji:"🫙" },
  { id:"f7", name:"Sahara Greek Yogurt (100g)", cat:"🥚 Egg & Dairy", fat:10.0, protein:6.0, carbs:4.0, emoji:"🍦" },
  { id:"f8", name:"Chobani Greek Yogurt (100g)", cat:"🥚 Egg & Dairy", fat:3.0, protein:10.0, carbs:4.0, emoji:"🍦" },
  { id:"f9", name:"Chicken Drumstick (skin on)", cat:"🍗 Poultry", fat:8.0, protein:22.0, carbs:0.0, emoji:"🍗" },
  { id:"f10", name:"Chicken Thigh (skin on, 100g)", cat:"🍗 Poultry", fat:13.0, protein:21.0, carbs:0.0, emoji:"🍗" },
  { id:"f11", name:"Chicken Breast (skinless, 100g)", cat:"🍗 Poultry", fat:3.0, protein:31.0, carbs:0.0, emoji:"🍗" },
  { id:"f12", name:"Chicken Wing (1 piece)", cat:"🍗 Poultry", fat:7.0, protein:9.0, carbs:0.0, emoji:"🍗" },
  { id:"f13", name:"Chicken Feet (100g)", cat:"🍗 Poultry", fat:15.0, protein:19.0, carbs:0.2, emoji:"🍗" },
  { id:"f14", name:"Chicken Liver (100g)", cat:"🍗 Poultry", fat:5.0, protein:25.0, carbs:1.0, emoji:"🍗" },
  { id:"f15", name:"Whole Chicken 'Isi' (mixed cuts, 100g)", cat:"🍗 Poultry", fat:10.0, protein:24.0, carbs:0.0, emoji:"🍗" },
  { id:"f346", name:"Duck Breast, skin-on (100g)", cat:"🍗 Poultry", fat:28.0, protein:18.0, carbs:0.0, emoji:"🦆" },
  { id:"f347", name:"Duck Breast, skinless (100g)", cat:"🍗 Poultry", fat:5.0, protein:23.0, carbs:0.0, emoji:"🦆" },
  { id:"f16", name:"Pork Belly (100g)", cat:"🥓 Pork", fat:35.0, protein:17.0, carbs:0.0, emoji:"🥓" },
  { id:"f17", name:"Sio Bak / Roast Pork (100g)", cat:"🥓 Pork", fat:30.0, protein:18.0, carbs:0.5, emoji:"🥓" },
  { id:"f18", name:"Char Siew (2 slices)", cat:"🥓 Pork", fat:8.0, protein:12.0, carbs:4.0, emoji:"🥓" },
  { id:"f19", name:"Pig Trotters / Lor (100g)", cat:"🥓 Pork", fat:20.0, protein:20.0, carbs:1.0, emoji:"🥓" },
  { id:"f20", name:"Lup Cheong / Chinese Sausage (1pc)", cat:"🥓 Pork", fat:11.0, protein:6.0, carbs:3.0, emoji:"🌭" },
  { id:"f21", name:"Bacon (2 rashers, grilled)", cat:"🥓 Pork", fat:8.0, protein:10.0, carbs:0.2, emoji:"🥓" },
  { id:"f22", name:"Bacon (4 rashers, grilled)", cat:"🥓 Pork", fat:16.0, protein:20.0, carbs:0.4, emoji:"🥓" },
  { id:"f23", name:"Pork Loin (lean, 100g)", cat:"🥓 Pork", fat:7.0, protein:26.0, carbs:0.0, emoji:"🥩" },
  { id:"f24", name:"Minced Pork (100g)", cat:"🥓 Pork", fat:21.0, protein:17.0, carbs:0.0, emoji:"🥩" },
  { id:"f25", name:"Tenggiri / Mackerel (100g)", cat:"🐟 Seafood & Fish", fat:12.0, protein:24.0, carbs:0.0, emoji:"🐟" },
  { id:"f26", name:"Ikan Bilis / Anchovies, Pusu (20g)", cat:"🐟 Seafood & Fish", fat:2.0, protein:9.0, carbs:0.0, emoji:"🐟" },
  { id:"f27", name:"Sardines, ½ Can in Olive Oil", cat:"🐟 Seafood & Fish", fat:9.0, protein:12.0, carbs:0.0, emoji:"🐟" },
  { id:"f28", name:"Ikan Kembung / Round Scad (100g)", cat:"🐟 Seafood & Fish", fat:8.0, protein:22.0, carbs:0.0, emoji:"🐟" },
  { id:"f29", name:"Salmon (100g)", cat:"🐟 Seafood & Fish", fat:13.0, protein:22.0, carbs:0.0, emoji:"🐟" },
  { id:"f30", name:"Prawns / Udang (100g, no breading)", cat:"🐟 Seafood & Fish", fat:1.0, protein:24.0, carbs:0.5, emoji:"🦐" },
  { id:"f31", name:"Squid / Sotong (100g)", cat:"🐟 Seafood & Fish", fat:1.5, protein:18.0, carbs:3.0, emoji:"🦑" },
  { id:"f32", name:"Crab Meat (100g)", cat:"🐟 Seafood & Fish", fat:1.0, protein:19.0, carbs:0.0, emoji:"🦀" },
  { id:"f33", name:"Catfish / Ikan Keli (100g)", cat:"🐟 Seafood & Fish", fat:7.0, protein:18.0, carbs:0.0, emoji:"🐟" },
  { id:"f34", name:"Pomfret / Ikan Bawal (100g)", cat:"🐟 Seafood & Fish", fat:5.0, protein:20.0, carbs:0.0, emoji:"🐟" },
  { id:"f35", name:"Tilapia (100g)", cat:"🐟 Seafood & Fish", fat:2.0, protein:20.0, carbs:0.0, emoji:"🐟" },
  { id:"f336", name:"Baby Clams / Lala (100g, meat only)", cat:"🐟 Seafood & Fish", fat:1.0, protein:20.0, carbs:2.5, emoji:"🦪" },
  { id:"f337", name:"Baby Clams with Curry (100g, incl. sauce)", cat:"🐟 Seafood & Fish", fat:8.0, protein:18.0, carbs:5.0, emoji:"🦪" },
  { id:"f340", name:"Oysters (100g)", cat:"🐟 Seafood & Fish", fat:2.5, protein:9.0, carbs:4.0, emoji:"🦪" },
  { id:"f341", name:"Mussels (100g)", cat:"🐟 Seafood & Fish", fat:4.0, protein:20.0, carbs:6.0, emoji:"🦪" },
  { id:"f342", name:"Scallops (100g)", cat:"🐟 Seafood & Fish", fat:1.0, protein:17.0, carbs:3.0, emoji:"🦪" },
  { id:"f343", name:"Stingray / Ikan Pari (100g)", cat:"🐟 Seafood & Fish", fat:1.5, protein:22.0, carbs:0.0, emoji:"🐟" },
  { id:"f344", name:"Tuna, fresh (100g)", cat:"🐟 Seafood & Fish", fat:1.0, protein:25.0, carbs:0.0, emoji:"🐟" },
  { id:"f345", name:"Eel / Unagi, grilled plain (100g)", cat:"🐟 Seafood & Fish", fat:15.0, protein:18.0, carbs:0.0, emoji:"🐟" },
  { id:"f348", name:"Cockles / Kupang (100g)", cat:"🐟 Seafood & Fish", fat:1.0, protein:14.0, carbs:4.7, emoji:"🦪" },
  { id:"f349", name:"Sea Bass / Ikan Siakap (100g)", cat:"🐟 Seafood & Fish", fat:2.5, protein:20.0, carbs:0.0, emoji:"🐟" },
  { id:"f350", name:"Garoupa / Grouper (100g)", cat:"🐟 Seafood & Fish", fat:1.5, protein:24.0, carbs:0.0, emoji:"🐟" },
  { id:"f351", name:"Red Snapper / Ikan Merah (100g)", cat:"🐟 Seafood & Fish", fat:1.5, protein:22.0, carbs:0.0, emoji:"🐟" },
  { id:"f352", name:"Cod (100g)", cat:"🐟 Seafood & Fish", fat:1.0, protein:18.0, carbs:0.0, emoji:"🐟" },
  { id:"f36", name:"Tempeh (50g)", cat:"🟫 Plant Protein", fat:4.0, protein:10.0, carbs:4.0, emoji:"🟫" },
  { id:"f37", name:"Tofu / Tau Kwa (100g)", cat:"🟫 Plant Protein", fat:5.0, protein:10.0, carbs:1.5, emoji:"⬜" },
  { id:"f315", name:"Doubao / Fresh Bean Curd Sheet (100g)", cat:"🟫 Plant Protein", fat:8.0, protein:14.0, carbs:3.0, emoji:"🟫" },
  { id:"f316", name:"Dried Bean Curd Sheet / Fuzhu (100g)", cat:"🟫 Plant Protein", fat:9.0, protein:21.0, carbs:10.0, emoji:"🟫" },
  { id:"f401", name:"Lor Egg / Braised Soy Sauce Egg (1 egg)", cat:"🥚 Egg & Dairy", fat:5.0, protein:6.0, carbs:1.0, satFat:1.6, unsatFat:2.9, fiber:0.0, emoji:"🥚" },
  { id:"f402", name:"Egg Tofu (100g)", cat:"🟫 Plant Protein", fat:4.0, protein:6.0, carbs:1.2, satFat:0.8, unsatFat:3.2, fiber:0.0, emoji:"⬜" },
  { id:"f403", name:"Fu Chuk / Dried Beancurd Stick (30g dry)", cat:"🟫 Plant Protein", fat:5.0, protein:13.0, carbs:5.4, satFat:0.8, unsatFat:4.2, fiber:2.4, emoji:"🟫" },
  { id:"f404", name:"Barley Drink, no sugar (250ml)", cat:"🥤 Drinks", fat:0.0, protein:0.0, carbs:1.0, satFat:0.0, unsatFat:0.0, fiber:0.0, emoji:"🥤" },
  { id:"f405", name:"Nona Botanical Beverage Mix, Ginger with Honey (1 sachet, 8g)", cat:"🥤 Drinks", fat:0.0, protein:0.1, carbs:7.8, satFat:0.0, unsatFat:0.0, fiber:0.0, emoji:"🍯" },
  { id:"f406", name:"Primadona Coffee, adaptogen blend (1 sachet, 20g)", cat:"🥤 Drinks", fat:1.5, protein:1.0, carbs:12.0, satFat:1.0, unsatFat:0.5, fiber:0.0, emoji:"☕" },
  { id:"f407", name:"Meishihui Chive Crispy Biscuit (100g)", cat:"🍪 Common Meals", fat:20.0, protein:8.0, carbs:65.0, satFat:9.0, unsatFat:11.0, fiber:2.0, emoji:"🥠" },
  { id:"f408", name:"Meishihui Chive Crispy Biscuit, 1 packet (~20g)", cat:"🍪 Common Meals", fat:4.0, protein:1.6, carbs:13.0, satFat:1.8, unsatFat:2.2, fiber:0.4, emoji:"🥠" },
  { id:"f409", name:"Chicken Sandwich — White Bread (2 slices)", cat:"🥪 Sandwiches", fat:10.0, protein:25.0, carbs:28.0, satFat:2.5, unsatFat:6.5, fiber:1.5, emoji:"🥪" },
  { id:"f410", name:"Chicken Sandwich — Wholemeal Bread (2 slices)", cat:"🥪 Sandwiches", fat:10.5, protein:27.0, carbs:25.0, satFat:2.5, unsatFat:6.8, fiber:5.0, emoji:"🥪" },
  { id:"f411", name:"Chicken Sandwich — Low GI Bread (2 slices)", cat:"🥪 Sandwiches", fat:10.5, protein:26.0, carbs:23.0, satFat:2.5, unsatFat:6.8, fiber:4.5, emoji:"🥪" },
  { id:"f412", name:"Tuna Sandwich — White Bread (2 slices)", cat:"🥪 Sandwiches", fat:11.0, protein:23.0, carbs:28.0, satFat:2.5, unsatFat:7.5, fiber:1.5, emoji:"🥪" },
  { id:"f413", name:"Tuna Sandwich — Wholemeal Bread (2 slices)", cat:"🥪 Sandwiches", fat:11.5, protein:25.0, carbs:25.0, satFat:2.5, unsatFat:7.8, fiber:5.0, emoji:"🥪" },
  { id:"f414", name:"Tuna Sandwich — Low GI Bread (2 slices)", cat:"🥪 Sandwiches", fat:11.5, protein:24.0, carbs:23.0, satFat:2.5, unsatFat:7.8, fiber:4.5, emoji:"🥪" },
  { id:"f415", name:"Egg Sandwich — White Bread (2 slices)", cat:"🥪 Sandwiches", fat:12.0, protein:15.0, carbs:29.0, satFat:3.5, unsatFat:7.0, fiber:1.5, emoji:"🥪" },
  { id:"f416", name:"Egg Sandwich — Wholemeal Bread (2 slices)", cat:"🥪 Sandwiches", fat:12.5, protein:17.0, carbs:26.0, satFat:3.5, unsatFat:7.3, fiber:5.0, emoji:"🥪" },
  { id:"f417", name:"Egg Sandwich — Low GI Bread (2 slices)", cat:"🥪 Sandwiches", fat:12.5, protein:16.0, carbs:24.0, satFat:3.5, unsatFat:7.3, fiber:4.5, emoji:"🥪" },
  { id:"f418", name:"Chicken Quiche (1 slice)", cat:"🍳 Egg & Dairy", fat:18.0, protein:15.0, carbs:15.0, satFat:7.0, unsatFat:9.0, fiber:1.5, emoji:"🥧" },
  { id:"f38", name:"Edamame (100g)", cat:"🟫 Plant Protein", fat:5.0, protein:11.0, carbs:5.0, emoji:"🫛" },
  { id:"f39", name:"Ham (2 slices)", cat:"🟫 Plant Protein", fat:3.0, protein:8.0, carbs:0.5, emoji:"🥓" },
  { id:"f40", name:"Bok Choy / Greens (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:1.5, carbs:1.5, emoji:"🥬" },
  { id:"f312", name:"Konjac Noodles (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.0, protein:0.1, carbs:1.3, emoji:"🍜" },
  { id:"f313", name:"Konjac Noodles, full pack (200g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.0, protein:0.2, carbs:2.6, emoji:"🍜" },
  { id:"f41", name:"Okra / Lady's Finger (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:2.0, carbs:4.0, emoji:"🌿" },
  { id:"f42", name:"Broccoli (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:3.0, carbs:4.0, emoji:"🥦" },
  { id:"f43", name:"Bitter Gourd / Peria (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:1.0, carbs:3.0, emoji:"🥒" },
  { id:"f44", name:"Chayote / Labu Siam (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.1, protein:0.8, carbs:3.5, emoji:"🥒" },
  { id:"f45", name:"Brinjal / Eggplant (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:1.0, carbs:4.0, emoji:"🍆" },
  { id:"f46", name:"Cauliflower (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.3, protein:2.0, carbs:3.0, emoji:"🥦" },
  { id:"f47", name:"Cabbage (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.1, protein:1.0, carbs:4.0, emoji:"🥬" },
  { id:"f48", name:"Cucumber (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.1, protein:0.7, carbs:2.5, emoji:"🥒" },
  { id:"f49", name:"Tomato (1 medium)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:1.0, carbs:3.5, emoji:"🍅" },
  { id:"f50", name:"Spinach (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:2.9, carbs:1.4, emoji:"🥬" },
  { id:"f353", name:"Bayam / Amaranth Leaves (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.3, protein:2.5, carbs:4.0, emoji:"🥬" },
  { id:"f354", name:"Sawi / Mustard Greens (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:2.1, carbs:3.0, emoji:"🥬" },
  { id:"f355", name:"Kangkong / Water Spinach (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:2.6, carbs:3.5, emoji:"🥬" },
  { id:"f356", name:"Midin / Pucuk Paku, Fiddlehead Fern (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:4.0, carbs:4.5, emoji:"🌿" },
  { id:"f357", name:"Daun Ubi / Cassava Leaves, cooked (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:5.0, carbs:5.5, emoji:"🥬" },
  { id:"f358", name:"Pegaga / Asiatic Pennywort (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.9, protein:1.8, carbs:4.5, emoji:"🌿" },
  { id:"f359", name:"Ulam Raja / Cosmos caudatus (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.4, protein:2.9, carbs:0.6, emoji:"🌿" },
  { id:"f360", name:"Sayur Manis / Katuk (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:1.0, protein:6.0, carbs:9.9, emoji:"🥬" },
  { id:"f51", name:"Kailan / Chinese Broccoli (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.3, protein:2.5, carbs:2.0, emoji:"🥬" },
  { id:"f52", name:"Bean Sprouts (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.2, protein:3.0, carbs:3.0, emoji:"🌱" },
  { id:"f53", name:"Capsicum / Bell Pepper (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.3, protein:1.0, carbs:4.5, emoji:"🫑" },
  { id:"f54", name:"Mixed Veg (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.3, protein:2.0, carbs:5.0, emoji:"🥗" },
  { id:"f55", name:"Pumpkin (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:1.0, carbs:6.0, emoji:"🎃" },
  { id:"f56", name:"Pumpkin (1 cup, ~245g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:2.5, carbs:14.5, emoji:"🎃" },
  { id:"f57", name:"Carrot (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.2, protein:0.9, carbs:8.0, emoji:"🥕" },
  { id:"f293", name:"Carrot (50g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:0.5, carbs:4.0, emoji:"🥕" },
  { id:"f294", name:"Carrot, a few pieces (~20g)", cat:"⚠️ Higher-Carb Veg", fat:0.0, protein:0.2, carbs:1.6, emoji:"🥕" },
  { id:"f58", name:"Peas (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.4, protein:5.0, carbs:11.0, emoji:"🟢" },
  { id:"f59", name:"Corn (100g)", cat:"⚠️ Higher-Carb Veg", fat:1.2, protein:3.3, carbs:19.0, emoji:"🌽" },
  { id:"f60", name:"Potato (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:2.0, carbs:17.0, emoji:"🥔" },
  { id:"f363", name:"Tapioca / Cassava, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:1.0, carbs:32.0, emoji:"🍠" },
  { id:"f364", name:"Papaya (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:0.5, carbs:11.0, emoji:"🍈" },
  { id:"f61", name:"½ Potato (~75g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:1.5, carbs:13.0, emoji:"🥔" },
  { id:"f295", name:"Potato (50g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:1.0, carbs:8.5, emoji:"🥔" },
  { id:"f296", name:"Potato, a few bites (~20g)", cat:"⚠️ Higher-Carb Veg", fat:0.0, protein:0.4, carbs:3.4, emoji:"🥔" },
  { id:"f62", name:"Sweet Potato (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:1.6, carbs:17.0, emoji:"🍠" },
  { id:"f297", name:"Sweet Potato (50g)", cat:"⚠️ Higher-Carb Veg", fat:0.1, protein:0.8, carbs:8.5, emoji:"🍠" },
  { id:"f298", name:"Mock Duck / Vegetarian Duck (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:8.0, protein:18.0, carbs:6.0, emoji:"🦆" },
  { id:"f299", name:"Mock Chicken / Vegetarian Chicken (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:10.0, protein:16.0, carbs:8.0, emoji:"🍗" },
  { id:"f300", name:"Mock Char Siu (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:6.0, protein:14.0, carbs:12.0, emoji:"🍢" },
  { id:"f301", name:"Mock Abalone, mushroom-based (3-4pc)", cat:"🌱 Mock Meat (SG/TW)", fat:2.0, protein:4.0, carbs:6.0, emoji:"🍄" },
  { id:"f302", name:"Vegetarian Bak Kwa (2 slices, ~40g)", cat:"🌱 Mock Meat (SG/TW)", fat:4.0, protein:6.0, carbs:14.0, emoji:"🥓" },
  { id:"f303", name:"Luohan Zhai / Buddha's Delight (1 bowl)", cat:"🌱 Mock Meat (SG/TW)", fat:10.0, protein:8.0, carbs:20.0, emoji:"🥘" },
  { id:"f304", name:"Tofu Skin / Beancurd Roll (2 rolls)", cat:"🌱 Mock Meat (SG/TW)", fat:8.0, protein:10.0, carbs:8.0, emoji:"🌯" },
  { id:"f305", name:"Mock Fish / Vegetarian Fish (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:5.0, protein:15.0, carbs:10.0, emoji:"🐟" },
  { id:"f306", name:"Braised Mock Pork Belly (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:12.0, protein:12.0, carbs:8.0, emoji:"🥩" },
  { id:"f307", name:"Vegetarian Satay, no sauce (3 sticks)", cat:"🌱 Mock Meat (SG/TW)", fat:5.0, protein:10.0, carbs:6.0, emoji:"🍢" },
  { id:"f308", name:"Vegetarian Meat Floss (2 tbsp)", cat:"🌱 Mock Meat (SG/TW)", fat:3.0, protein:4.0, carbs:8.0, emoji:"🥣" },
  { id:"f309", name:"Braised Mock Mutton (100g)", cat:"🌱 Mock Meat (SG/TW)", fat:9.0, protein:14.0, carbs:7.0, emoji:"🍖" },
  { id:"f310", name:"Vegetarian Spring Rolls, mock meat filling (2pc)", cat:"🌱 Mock Meat (SG/TW)", fat:8.0, protein:6.0, carbs:16.0, emoji:"🌯" },
  { id:"f311", name:"Mock Prawn / Vegetarian Prawn (4-5pc)", cat:"🌱 Mock Meat (SG/TW)", fat:3.0, protein:8.0, carbs:9.0, emoji:"🍤" },
  { id:"f63", name:"Beetroot (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.2, protein:1.6, carbs:8.0, emoji:"🟣" },
  { id:"f64", name:"Konjac Dry Rice, cooked (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:1.5, carbs:13.7, emoji:"🍚" },
  { id:"f65", name:"Konjac Dry Rice, cooked (½ cup ~80g)", cat:"⚠️ Higher-Carb Veg", fat:0.2, protein:1.2, carbs:11.0, emoji:"🍚" },
  { id:"f66", name:"Mung Beans, boiled (1 cup)", cat:"⚠️ Higher-Carb Veg", fat:0.8, protein:14.0, carbs:32.0, emoji:"🫘" },
  { id:"f67", name:"Mung Beans, boiled (½ cup)", cat:"⚠️ Higher-Carb Veg", fat:0.4, protein:7.0, carbs:16.0, emoji:"🫘" },
  { id:"f68", name:"Black Beans, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.5, protein:8.9, carbs:14.0, emoji:"🫘" },
  { id:"f317", name:"Black Beans, boiled (50g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:4.5, carbs:7.0, emoji:"🫘" },
  { id:"f318", name:"Black Beans, boiled, small side (~30g)", cat:"⚠️ Higher-Carb Veg", fat:0.2, protein:2.7, carbs:4.2, emoji:"🫘" },
  { id:"f69", name:"Chickpeas / Garbanzo, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:2.6, protein:8.9, carbs:18.0, emoji:"🫘" },
  { id:"f319", name:"Chickpeas / Garbanzo, boiled (50g)", cat:"⚠️ Higher-Carb Veg", fat:1.3, protein:4.5, carbs:9.0, emoji:"🫘" },
  { id:"f320", name:"Chickpeas / Garbanzo, boiled, small side (~30g)", cat:"⚠️ Higher-Carb Veg", fat:0.8, protein:2.7, carbs:5.4, emoji:"🫘" },
  { id:"f70", name:"Lentils, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.4, protein:9.0, carbs:14.0, emoji:"🫘" },
  { id:"f71", name:"Kidney Beans, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:0.5, protein:8.7, carbs:14.0, emoji:"🫘" },
  { id:"f321", name:"Kidney Beans, boiled (50g)", cat:"⚠️ Higher-Carb Veg", fat:0.3, protein:4.4, carbs:7.0, emoji:"🫘" },
  { id:"f322", name:"Kidney Beans, boiled, small side (~30g)", cat:"⚠️ Higher-Carb Veg", fat:0.2, protein:2.6, carbs:4.2, emoji:"🫘" },
  { id:"f72", name:"Soya Beans, boiled (100g)", cat:"⚠️ Higher-Carb Veg", fat:9.0, protein:17.0, carbs:6.0, emoji:"🫘" },
  { id:"f73", name:"Edamame, shelled (100g)", cat:"⚠️ Higher-Carb Veg", fat:5.0, protein:11.0, carbs:5.0, emoji:"🫛" },
  { id:"f74", name:"Long Beans / Kacang Panjang (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:0.1, protein:1.8, carbs:3.5, emoji:"🌿" },
  { id:"f75", name:"Winged Beans / Kacang Botol (100g)", cat:"🥦 Vegetables (Lower Carb)", fat:1.0, protein:6.0, carbs:3.0, emoji:"🌿" },
  { id:"f76", name:"Sweet Corn Kernels (½ cup)", cat:"⚠️ Higher-Carb Veg", fat:0.6, protein:1.7, carbs:10.0, emoji:"🌽" },
  { id:"f77", name:"Button Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.3, protein:3.0, carbs:2.5, emoji:"🍄" },
  { id:"f78", name:"Shiitake Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.5, protein:2.2, carbs:6.8, emoji:"🍄" },
  { id:"f79", name:"Enoki Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.3, protein:2.7, carbs:6.0, emoji:"🍄" },
  { id:"f80", name:"Oyster Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.3, protein:3.3, carbs:3.5, emoji:"🍄" },
  { id:"f81", name:"King Oyster Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.4, protein:2.5, carbs:4.0, emoji:"🍄" },
  { id:"f82", name:"Hei'mu'er Black Fungus (50g, dried→soaked)", cat:"🍄 Mushrooms & Fungus", fat:0.1, protein:1.0, carbs:3.0, emoji:"🍄" },
  { id:"f83", name:"White Fungus / Snow Fungus (50g)", cat:"🍄 Mushrooms & Fungus", fat:0.1, protein:0.5, carbs:4.0, emoji:"🍄" },
  { id:"f84", name:"Portobello Mushroom (1 large cap ~100g)", cat:"🍄 Mushrooms & Fungus", fat:0.4, protein:3.1, carbs:3.5, emoji:"🍄" },
  { id:"f85", name:"Straw Mushroom / Cendawan Jerami (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.3, protein:3.5, carbs:3.0, emoji:"🍄" },
  { id:"f86", name:"Abalone Mushroom (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.4, protein:3.0, carbs:4.0, emoji:"🍄" },
  { id:"f87", name:"Shimeji Mushroom, brown (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.5, protein:3.0, carbs:4.5, emoji:"🍄" },
  { id:"f88", name:"Shimeji Mushroom, white (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.4, protein:2.7, carbs:4.0, emoji:"🍄" },
  { id:"f89", name:"Maitake / Hen of the Woods (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.2, protein:1.9, carbs:4.4, emoji:"🍄" },
  { id:"f90", name:"Dried Shiitake, rehydrated (50g)", cat:"🍄 Mushrooms & Fungus", fat:0.3, protein:1.5, carbs:5.0, emoji:"🍄" },
  { id:"f91", name:"Canned Mushrooms, drained (100g)", cat:"🍄 Mushrooms & Fungus", fat:0.2, protein:2.0, carbs:2.5, emoji:"🍄" },
  { id:"f92", name:"Mixed Mushrooms stir-fried (100g)", cat:"🍄 Mushrooms & Fungus", fat:3.0, protein:3.0, carbs:3.5, emoji:"🍄" },
  { id:"f93", name:"Coconut Oil, Virgin (1 tbsp)", cat:"🫒 Fats & Extras", fat:14.0, protein:0.0, carbs:0.0, emoji:"🥥" },
  { id:"f94", name:"Coconut Oil, Refined (1 tbsp)", cat:"🫒 Fats & Extras", fat:14.0, protein:0.0, carbs:0.0, emoji:"🥥" },
  { id:"f95", name:"MCT Oil / Fractionated Coconut (1 tbsp)", cat:"🫒 Fats & Extras", fat:14.0, protein:0.0, carbs:0.0, emoji:"🥥" },
  { id:"f96", name:"Coconut Cream (2 tbsp)", cat:"🫒 Fats & Extras", fat:9.0, protein:0.9, carbs:1.6, emoji:"🥥" },
  { id:"f97", name:"Coconut Milk, full fat (100ml)", cat:"🫒 Fats & Extras", fat:15.0, protein:1.5, carbs:2.8, emoji:"🥥" },
  { id:"f98", name:"Olive Oil (1 tbsp)", cat:"🫒 Fats & Extras", fat:14.0, protein:0.0, carbs:0.0, emoji:"🫒" },
  { id:"f99", name:"Lemon juice (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.1, carbs:1.3, emoji:"🍋" },
  { id:"f100", name:"Lemon (½ whole, squeezed)", cat:"🧄 Aromatics & Condiments", fat:0.1, protein:0.3, carbs:2.5, emoji:"🍋" },
  { id:"f101", name:"Lemon zest (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.1, carbs:0.5, emoji:"🍋" },
  { id:"f102", name:"Ginger, fresh (1 tsp grated)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.1, carbs:0.8, emoji:"🫚" },
  { id:"f103", name:"Ginger, fresh (1 thumb slice)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.2, carbs:1.5, emoji:"🫚" },
  { id:"f104", name:"Spring Onions / Scallions (1 stalk)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.2, carbs:0.7, emoji:"🌿" },
  { id:"f105", name:"Spring Onions (handful, ~30g)", cat:"🧄 Aromatics & Condiments", fat:0.1, protein:0.5, carbs:2.0, emoji:"🌿" },
  { id:"f106", name:"Chives (1 tbsp chopped)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.1, carbs:0.1, emoji:"🌿" },
  { id:"f107", name:"Garlic (1 clove)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.2, carbs:1.0, emoji:"🧄" },
  { id:"f108", name:"Onion (¼ medium)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.3, carbs:2.5, emoji:"🧅" },
  { id:"f109", name:"Chilli / Cili (1 whole)", cat:"🧄 Aromatics & Condiments", fat:0.1, protein:0.3, carbs:1.0, emoji:"🌶️" },
  { id:"f110", name:"Soy Sauce (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:1.0, carbs:1.0, emoji:"🫙" },
  { id:"f111", name:"Fish Sauce (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.9, carbs:0.7, emoji:"🫙" },
  { id:"f112", name:"Oyster Sauce (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.5, carbs:4.0, emoji:"🫙" },
  { id:"f113", name:"Sambal Belacan (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.5, protein:0.3, carbs:1.0, emoji:"🌶️" },
  { id:"f114", name:"Vinegar (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.0, carbs:0.1, emoji:"🫙" },
  { id:"f115", name:"A.K. Sea Salt (pinch)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.0, carbs:0.0, emoji:"🧂" },
  { id:"f116", name:"Black Pepper (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.1, protein:0.2, carbs:1.4, emoji:"🫙" },
  { id:"f117", name:"Turmeric powder (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.2, protein:0.3, carbs:1.4, emoji:"🟡" },
  { id:"f118", name:"Coriander / Cilantro, fresh (1 tbsp)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:0.1, emoji:"🌿" },
  { id:"f119", name:"Lemongrass / Serai (1 stalk)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.2, carbs:2.5, emoji:"🌿" },
  { id:"f120", name:"Pandan Leaf (2-3 leaves)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:0.5, emoji:"🌿" },
  { id:"f121", name:"Kaffir Lime Leaf (2 leaves)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:0.3, emoji:"🍃" },
  { id:"f122", name:"Curry Leaf / Daun Kari (small handful)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.3, carbs:1.0, emoji:"🍃" },
  { id:"f123", name:"Basil, fresh (1 tbsp)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.2, carbs:0.1, emoji:"🌿" },
  { id:"f124", name:"Mint / Daun Pudina (small handful)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.2, carbs:0.5, emoji:"🌿" },
  { id:"f125", name:"Bay Leaf / Daun Salam (2 leaves)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:0.5, emoji:"🍃" },
  { id:"f126", name:"Dill, fresh (1 tbsp)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:0.1, emoji:"🌿" },
  { id:"f127", name:"Rosemary, fresh (1 sprig)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:0.3, emoji:"🌿" },
  { id:"f128", name:"Thyme, fresh (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:0.2, emoji:"🌿" },
  { id:"f129", name:"Galangal / Lengkuas (1 slice)", cat:"🌿 Herbs & Spices", fat:0.0, protein:0.1, carbs:1.0, emoji:"🫚" },
  { id:"f130", name:"Cumin / Jintan Putih (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.5, protein:0.4, carbs:0.9, emoji:"🟤" },
  { id:"f131", name:"Coriander Seed / Jintan Manis (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.3, protein:0.3, carbs:1.0, emoji:"🟤" },
  { id:"f132", name:"Cardamom (2 pods)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:1.0, emoji:"🟢" },
  { id:"f133", name:"Cinnamon (1 tsp ground)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:2.0, emoji:"🟤" },
  { id:"f134", name:"Star Anise (1 piece)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:1.0, emoji:"⭐" },
  { id:"f135", name:"Cloves (3-4 whole)", cat:"🌿 Herbs & Spices", fat:0.3, protein:0.1, carbs:1.4, emoji:"🟤" },
  { id:"f136", name:"Chilli Powder (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.3, protein:0.4, carbs:1.3, emoji:"🌶️" },
  { id:"f137", name:"Paprika (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.3, protein:0.4, carbs:1.2, emoji:"🔴" },
  { id:"f138", name:"Belacan / Shrimp Paste (1 tsp)", cat:"🌿 Herbs & Spices", fat:0.5, protein:2.0, carbs:0.5, emoji:"🟤" },
  { id:"f139", name:"Five Spice Powder (¼ tsp)", cat:"🌿 Herbs & Spices", fat:0.1, protein:0.1, carbs:0.8, emoji:"🟤" },
  { id:"f140", name:"Sesame Seeds (1 tsp)", cat:"🌿 Herbs & Spices", fat:1.5, protein:0.6, carbs:0.7, emoji:"🟡" },
  { id:"f141", name:"Sesame Oil (1 tsp)", cat:"🌿 Herbs & Spices", fat:4.5, protein:0.0, carbs:0.0, emoji:"🟡" },
  { id:"f142", name:"Mayonnaise, full fat (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:10.0, protein:0.1, carbs:0.1, emoji:"🫙" },
  { id:"f143", name:"Mayonnaise, full fat (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:20.0, protein:0.2, carbs:0.2, emoji:"🫙" },
  { id:"f144", name:"Japanese Kewpie Mayo (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:9.0, protein:0.3, carbs:0.5, emoji:"🫙" },
  { id:"f145", name:"Caesar Dressing (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:16.0, protein:1.0, carbs:1.0, emoji:"🥗" },
  { id:"f146", name:"Ranch Dressing (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:14.0, protein:0.4, carbs:1.5, emoji:"🥗" },
  { id:"f147", name:"Olive Oil & Lemon Dressing (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:14.0, protein:0.0, carbs:0.5, emoji:"🫒" },
  { id:"f148", name:"Sesame Ginger Dressing (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:7.0, protein:0.5, carbs:4.0, emoji:"🥗" },
  { id:"f149", name:"Balsamic Vinegar (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:0.0, protein:0.1, carbs:2.7, emoji:"🫙" },
  { id:"f150", name:"Apple Cider Vinegar (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:0.0, protein:0.0, carbs:0.1, emoji:"🫙" },
  { id:"f151", name:"Thousand Island Dressing (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:11.0, protein:0.3, carbs:5.0, emoji:"🥗" },
  { id:"f152", name:"Sour Cream (2 tbsp)", cat:"🥗 Dressings & Sauces", fat:5.0, protein:0.6, carbs:1.0, emoji:"🫙" },
  { id:"f153", name:"Tahini / Sesame Paste (1 tbsp)", cat:"🥗 Dressings & Sauces", fat:8.0, protein:2.6, carbs:1.5, emoji:"🫙" },
  { id:"f154", name:"Lakanto Creamy PB (1 tbsp ~16g)", cat:"🥜 Nut Butters", fat:6.3, protein:3.6, carbs:1.7, emoji:"🥜" },
  { id:"f155", name:"Lakanto Creamy PB (2 tbsp ~32g)", cat:"🥜 Nut Butters", fat:12.6, protein:7.2, carbs:3.4, emoji:"🥜" },
  { id:"f156", name:"Generic Peanut Butter, natural (1 tbsp)", cat:"🥜 Nut Butters", fat:8.0, protein:3.5, carbs:3.0, emoji:"🥜" },
  { id:"f157", name:"Generic Peanut Butter, natural (2 tbsp)", cat:"🥜 Nut Butters", fat:16.0, protein:7.0, carbs:6.0, emoji:"🥜" },
  { id:"f158", name:"Almond Butter (1 tbsp)", cat:"🥜 Nut Butters", fat:9.0, protein:2.4, carbs:1.5, emoji:"🥜" },
  { id:"f159", name:"Lakanto Creamy PB (1 tbsp ~16g)", cat:"🥜 Nut Butters", fat:6.3, protein:3.6, carbs:4.9, emoji:"🥜" },
  { id:"f160", name:"Lakanto Creamy PB (2 tbsp ~32g)", cat:"🥜 Nut Butters", fat:12.5, protein:7.2, carbs:9.8, emoji:"🥜" },
  { id:"f161", name:"Generic Peanut Butter (1 tbsp ~16g)", cat:"🥜 Nut Butters", fat:8.0, protein:3.5, carbs:3.5, emoji:"🥜" },
  { id:"f162", name:"Generic Peanut Butter (2 tbsp ~32g)", cat:"🥜 Nut Butters", fat:16.0, protein:7.0, carbs:7.0, emoji:"🥜" },
  { id:"f163", name:"Almond Butter (1 tbsp)", cat:"🥜 Nut Butters", fat:9.0, protein:2.4, carbs:1.5, emoji:"🥜" },
  { id:"f164", name:"Lakanto Creamy Peanut Butter (1 tbsp ~16g)", cat:"🥜 Nut Butters", fat:6.3, protein:3.6, carbs:2.0, emoji:"🥜" },
  { id:"f165", name:"Lakanto Creamy Peanut Butter (2 tbsp ~32g)", cat:"🥜 Nut Butters", fat:12.6, protein:7.2, carbs:4.0, emoji:"🥜" },
  { id:"f166", name:"Generic Peanut Butter, natural (1 tbsp)", cat:"🥜 Nut Butters", fat:8.0, protein:3.5, carbs:3.0, emoji:"🥜" },
  { id:"f167", name:"Generic Peanut Butter, natural (2 tbsp)", cat:"🥜 Nut Butters", fat:16.0, protein:7.0, carbs:6.0, emoji:"🥜" },
  { id:"f168", name:"Almond Butter (1 tbsp)", cat:"🥜 Nut Butters", fat:9.0, protein:3.4, carbs:1.5, emoji:"🥜" },
  { id:"f323", name:"Almonds, a small handful (~10g)", cat:"🥜 Whole Nuts", fat:5.0, protein:2.1, carbs:2.2, emoji:"🥜" },
  { id:"f324", name:"Almonds, standard serving (28g)", cat:"🥜 Whole Nuts", fat:14.0, protein:6.0, carbs:6.0, emoji:"🥜" },
  { id:"f325", name:"Cashews, a small handful (~10g)", cat:"🥜 Whole Nuts", fat:4.3, protein:1.8, carbs:3.2, emoji:"🥜" },
  { id:"f326", name:"Cashews, standard serving (28g)", cat:"🥜 Whole Nuts", fat:12.0, protein:5.0, carbs:9.0, emoji:"🥜" },
  { id:"f327", name:"Walnuts, a small handful (~10g)", cat:"🥜 Whole Nuts", fat:6.4, protein:1.4, carbs:1.4, emoji:"🥜" },
  { id:"f328", name:"Walnuts, standard serving (28g)", cat:"🥜 Whole Nuts", fat:18.0, protein:4.0, carbs:4.0, emoji:"🥜" },
  { id:"f329", name:"Peanuts, a small handful (~10g)", cat:"🥜 Whole Nuts", fat:5.0, protein:2.5, carbs:1.8, emoji:"🥜" },
  { id:"f330", name:"Peanuts, standard serving (28g)", cat:"🥜 Whole Nuts", fat:14.0, protein:7.0, carbs:5.0, emoji:"🥜" },
  { id:"f331", name:"Pistachios, standard serving (28g)", cat:"🥜 Whole Nuts", fat:13.0, protein:6.0, carbs:8.0, emoji:"🥜" },
  { id:"f332", name:"Macadamia, standard serving (28g)", cat:"🥜 Whole Nuts", fat:21.0, protein:2.0, carbs:4.0, emoji:"🥜" },
  { id:"f169", name:"Lemon Tea, unsweetened (1 cup)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:1.5, emoji:"🍋" },
  { id:"f170", name:"Lemon Tea, sweetened (1 cup)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:18.0, emoji:"🍋" },
  { id:"f171", name:"Lemon Water (1 glass)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:1.5, emoji:"🍋" },
  { id:"f172", name:"Black Tea, plain (1 cup)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:0.5, emoji:"🍵" },
  { id:"f338", name:"Soybean Milk, Vitasoy Unsweetened (250ml)", cat:"☕ Drinks", fat:7.0, protein:11.0, carbs:5.5, emoji:"🥛" },
  { id:"f173", name:"Green Tea, plain (1 cup)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:0.3, emoji:"🍵" },
  { id:"f174", name:"Cowhead Butter Pkt (10g)", cat:"🫒 Fats & Extras", fat:8.0, protein:0.0, carbs:0.0, emoji:"🧈" },
  { id:"f175", name:"Golden Churn Butter Pkt", cat:"🫒 Fats & Extras", fat:8.0, protein:0.0, carbs:0.0, emoji:"🧈" },
  { id:"f176", name:"Nescafé (plain)", cat:"🫒 Fats & Extras", fat:0.0, protein:0.5, carbs:1.0, emoji:"☕" },
  { id:"f177", name:"APC / Jersey Coffee", cat:"🫒 Fats & Extras", fat:2.0, protein:1.0, carbs:2.0, emoji:"☕" },
  { id:"f178", name:"Ayam Penyet (no rice)", cat:"🍱 Common Meals", fat:20.0, protein:35.0, carbs:8.0, emoji:"🍛" },
  { id:"f179", name:"Chicken Rendang (no rice)", cat:"🍱 Common Meals", fat:18.0, protein:28.0, carbs:5.0, emoji:"🍛" },
  { id:"f180", name:"Chicken Masala (no sauce, 100g)", cat:"🍱 Common Meals", fat:8.0, protein:25.0, carbs:4.0, emoji:"🍛" },
  { id:"f339", name:"Chicken Curry with Potatoes (100g, incl. sauce & potato)", cat:"🍱 Common Meals", fat:7.0, protein:11.0, carbs:9.0, emoji:"🍛" },
  { id:"f335", name:"Breaded Chicken Bites, mini cup (~6-8 pcs)", cat:"🍱 Common Meals", fat:9.5, protein:7.0, carbs:8.0, fiber:0.8, emoji:"🍗" },
  { id:"f181", name:"Lelapan (no rice, full)", cat:"🍱 Common Meals", fat:25.0, protein:35.0, carbs:6.0, emoji:"🍱" },
  { id:"f182", name:"Salty Chicken Soup (bowl)", cat:"🍱 Common Meals", fat:15.0, protein:35.0, carbs:3.0, emoji:"🥣" },
  { id:"f183", name:"1 Poppadom", cat:"🍱 Common Meals", fat:3.0, protein:2.0, carbs:8.0, emoji:"🫓" },
  { id:"f184", name:"Foo Yung Egg / Fu Rong Dan (1 omelette)", cat:"🍱 Common Meals", fat:18.0, protein:14.0, carbs:3.0, emoji:"🍳" },
  { id:"f185", name:"Foo Yung Egg with veg & meat filling", cat:"🍱 Common Meals", fat:20.0, protein:18.0, carbs:4.0, emoji:"🍳" },
  { id:"f186", name:"Yong Chap / Yong Tau Fu, broth (5 pcs, no rice)", cat:"🍱 Common Meals", fat:6.0, protein:18.0, carbs:5.0, emoji:"🐟" },
  { id:"f187", name:"Yong Chap stuffed brinjal (2 pcs)", cat:"🍱 Common Meals", fat:4.0, protein:8.0, carbs:3.0, emoji:"🍆" },
  { id:"f188", name:"Yong Chap stuffed bitter gourd (2 pcs)", cat:"🍱 Common Meals", fat:4.0, protein:8.0, carbs:3.0, emoji:"🥒" },
  { id:"f189", name:"Yong Chap stuffed tofu (2 pcs)", cat:"🍱 Common Meals", fat:6.0, protein:10.0, carbs:2.0, emoji:"⬜" },
  { id:"f190", name:"Carrot Cake / Lobakau (3 pcs, no sauce)", cat:"🍱 Common Meals", fat:8.0, protein:3.0, carbs:18.0, emoji:"🟫" },
  { id:"f191", name:"Carrot Cake / Lobakau (3 pcs, with egg)", cat:"🍱 Common Meals", fat:13.0, protein:9.0, carbs:18.0, emoji:"🟫" },
  { id:"f192", name:"Pork Intestine Soup (1 bowl)", cat:"🍱 Common Meals", fat:12.0, protein:22.0, carbs:2.0, emoji:"🥣" },
  { id:"f193", name:"Taiwanese Pork Chop (1 piece, no rice)", cat:"🍱 Common Meals", fat:18.0, protein:28.0, carbs:5.0, emoji:"🥩" },
  { id:"f194", name:"Breaded Roast Pork, Chinese style (100g)", cat:"🍱 Common Meals", fat:22.0, protein:18.0, carbs:8.0, emoji:"🥓" },
  { id:"f195", name:"Adobo, Pork (no rice, 100g)", cat:"🍱 Common Meals", fat:18.0, protein:22.0, carbs:2.0, emoji:"🍛" },
  { id:"f196", name:"Adobo, Chicken (no rice, 100g)", cat:"🍱 Common Meals", fat:10.0, protein:25.0, carbs:2.0, emoji:"🍛" },
  { id:"f197", name:"Tinola, Chicken (1 bowl, no rice)", cat:"🍱 Common Meals", fat:8.0, protein:24.0, carbs:4.0, emoji:"🥣" },
  { id:"f198", name:"Pinakbet (1 serving, no rice)", cat:"🍱 Common Meals", fat:8.0, protein:8.0, carbs:8.0, emoji:"🥗" },
  { id:"f199", name:"Paksiw na Isda / Fish in Vinegar (1 serving)", cat:"🍱 Common Meals", fat:6.0, protein:20.0, carbs:2.0, emoji:"🐟" },
  { id:"f200", name:"Nilaga, Pork (1 bowl, no rice)", cat:"🍱 Common Meals", fat:14.0, protein:24.0, carbs:4.0, emoji:"🥣" },
  { id:"f201", name:"Kare-Kare (no rice, no bagoong, 1 serving)", cat:"🍱 Common Meals", fat:20.0, protein:22.0, carbs:6.0, emoji:"🍲" },
  { id:"f202", name:"Gong Cha Milk Tea, no sugar + powdered milk (M)", cat:"☕ Drinks", fat:3.0, protein:1.5, carbs:8.0, emoji:"🧋" },
  { id:"f203", name:"Teh O Kosong (plain black tea, no sugar)", cat:"☕ Drinks", fat:0.0, protein:0.0, carbs:0.5, emoji:"🍵" },
  { id:"f204", name:"Teh C Kosong (black tea + evap milk, no sugar)", cat:"☕ Drinks", fat:1.5, protein:1.0, carbs:2.5, emoji:"🍵" },
  { id:"f205", name:"Whipping Cream, aerosol (2 tbsp ~15g)", cat:"🫒 Fats & Extras", fat:5.0, protein:0.3, carbs:0.8, emoji:"🫙" },
  { id:"f206", name:"Tom Yum Soup, 1 bowl (no noodles)", cat:"🍜 Thai Dishes", fat:4.0, protein:18.0, carbs:4.0, emoji:"🍲" },
  { id:"f207", name:"Tom Kha Gai, 1 bowl (coconut chicken soup)", cat:"🍜 Thai Dishes", fat:18.0, protein:20.0, carbs:5.0, emoji:"🍲" },
  { id:"f208", name:"Green Curry, chicken (no rice, 1 serving)", cat:"🍜 Thai Dishes", fat:20.0, protein:22.0, carbs:7.0, emoji:"🍛" },
  { id:"f209", name:"Red Curry, chicken (no rice, 1 serving)", cat:"🍜 Thai Dishes", fat:18.0, protein:22.0, carbs:8.0, emoji:"🍛" },
  { id:"f210", name:"Massaman Curry (no rice, 1 serving)", cat:"🍜 Thai Dishes", fat:22.0, protein:20.0, carbs:12.0, emoji:"🍛" },
  { id:"f211", name:"Larb Gai / Thai Chicken Salad (1 serving)", cat:"🍜 Thai Dishes", fat:8.0, protein:25.0, carbs:5.0, emoji:"🥗" },
  { id:"f212", name:"Gai Yang / Thai Grilled Chicken (1 piece)", cat:"🍜 Thai Dishes", fat:12.0, protein:28.0, carbs:2.0, emoji:"🍗" },
  { id:"f213", name:"Thai Basil Stir Fry, no rice (1 serving)", cat:"🍜 Thai Dishes", fat:10.0, protein:22.0, carbs:5.0, emoji:"🌿" },
  { id:"f214", name:"Turmeric Chicken / Ayam Kunyit (1 serving)", cat:"🍜 Thai Dishes", fat:14.0, protein:28.0, carbs:3.0, emoji:"🟡" },
  { id:"f215", name:"Satay, chicken (4 skewers, no sauce)", cat:"🍜 Thai Dishes", fat:8.0, protein:22.0, carbs:1.0, emoji:"🍢" },
  { id:"f216", name:"Satay, chicken (4 skewers + peanut sauce)", cat:"🍜 Thai Dishes", fat:14.0, protein:22.0, carbs:8.0, emoji:"🍢" },
  { id:"f217", name:"Ambuyat (1 serving sago, no sides)", cat:"🇧🇳 Bruneian / Malay", fat:0.2, protein:0.3, carbs:28.0, emoji:"⚠️" },
  { id:"f218", name:"Ikan Bakar / BBQ Fish (1 fillet)", cat:"🇧🇳 Bruneian / Malay", fat:8.0, protein:28.0, carbs:2.0, emoji:"🐟" },
  { id:"f219", name:"Nasi Lemak — rice & sambal only (skip rice)", cat:"🇧🇳 Bruneian / Malay", fat:12.0, protein:8.0, carbs:4.0, emoji:"⚠️" },
  { id:"f220", name:"Nasi Lemak sides only (egg, ikan bilis, sambal)", cat:"🇧🇳 Bruneian / Malay", fat:10.0, protein:10.0, carbs:3.0, emoji:"🍳" },
  { id:"f221", name:"Chicken Curry, Malay style (no rice)", cat:"🇧🇳 Bruneian / Malay", fat:18.0, protein:26.0, carbs:6.0, emoji:"🍛" },
  { id:"f222", name:"Fish Curry, Malay style (no rice)", cat:"🇧🇳 Bruneian / Malay", fat:12.0, protein:24.0, carbs:5.0, emoji:"🐟" },
  { id:"f223", name:"Sayur Lodeh (mixed veg in coconut milk)", cat:"🇧🇳 Bruneian / Malay", fat:10.0, protein:4.0, carbs:8.0, emoji:"🥥" },
  { id:"f224", name:"Gulai Ikan / Fish in Coconut Curry (no rice)", cat:"🇧🇳 Bruneian / Malay", fat:14.0, protein:22.0, carbs:6.0, emoji:"🐟" },
  { id:"f225", name:"Sambal Goreng (1 serving, no rice)", cat:"🇧🇳 Bruneian / Malay", fat:12.0, protein:14.0, carbs:5.0, emoji:"🌶️" },
  { id:"f226", name:"Roti Canai (1 piece, no curry dip)", cat:"🇧🇳 Bruneian / Malay", fat:8.0, protein:4.0, carbs:24.0, emoji:"⚠️" },
  { id:"f227", name:"Laksa, soup only (no noodles)", cat:"🇧🇳 Bruneian / Malay", fat:14.0, protein:18.0, carbs:6.0, emoji:"🍲" },
  { id:"f228", name:"Sup Ayam / Clear Chicken Soup (1 bowl)", cat:"🇧🇳 Bruneian / Malay", fat:6.0, protein:24.0, carbs:3.0, emoji:"🥣" },
  { id:"f229", name:"Sup Tulang / Bone Broth Soup (1 bowl)", cat:"🇧🇳 Bruneian / Malay", fat:8.0, protein:18.0, carbs:2.0, emoji:"🥣" },
  { id:"f230", name:"Pari Bakar / Grilled Stingray (1 serving)", cat:"🇧🇳 Bruneian / Malay", fat:6.0, protein:22.0, carbs:2.0, emoji:"🐟" },
  { id:"f231", name:"Begedil / Potato Fritters (1 piece)", cat:"🇧🇳 Bruneian / Malay", fat:5.0, protein:2.0, carbs:10.0, emoji:"⚠️" },
  { id:"f232", name:"Gado-Gado (no lontong, light peanut sauce)", cat:"🇮🇩 Indonesian", fat:12.0, protein:10.0, carbs:10.0, emoji:"🥗" },
  { id:"f233", name:"Bakso Soup / Meatball Soup (no noodles)", cat:"🇮🇩 Indonesian", fat:8.0, protein:18.0, carbs:4.0, emoji:"🥣" },
  { id:"f234", name:"Opor Ayam / Chicken in Coconut Milk (no rice)", cat:"🇮🇩 Indonesian", fat:20.0, protein:26.0, carbs:5.0, emoji:"🍛" },
  { id:"f235", name:"Rendang, Chicken (no rice, 100g)", cat:"🇮🇩 Indonesian", fat:18.0, protein:28.0, carbs:5.0, emoji:"🍛" },
  { id:"f236", name:"Soto Ayam / Chicken Soup (no rice)", cat:"🇮🇩 Indonesian", fat:8.0, protein:22.0, carbs:4.0, emoji:"🥣" },
  { id:"f237", name:"Cap Cai / Chinese-Indo Stir Fry Veg (no rice)", cat:"🇮🇩 Indonesian", fat:6.0, protein:8.0, carbs:8.0, emoji:"🥗" },
  { id:"f238", name:"Peanut Sauce / Satay Sauce (2 tbsp)", cat:"🧄 Aromatics & Condiments", fat:8.0, protein:3.0, carbs:5.0, emoji:"🥜" },
  { id:"f239", name:"Nam Prik / Thai Chilli Sauce (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.5, protein:0.5, carbs:3.0, emoji:"🌶️" },
  { id:"f240", name:"Kecap Manis / Sweet Soy Sauce (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.5, carbs:8.0, emoji:"🫙" },
  { id:"f241", name:"Tamarind Paste (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.2, carbs:2.0, emoji:"🟤" },
  { id:"f242", name:"Coconut Aminos (1 tbsp, soy sauce sub)", cat:"🧄 Aromatics & Condiments", fat:0.0, protein:0.5, carbs:1.0, emoji:"🫙" },
  { id:"f243", name:"Shrimp Paste / Cincalok (1 tsp)", cat:"🧄 Aromatics & Condiments", fat:0.3, protein:1.5, carbs:0.3, emoji:"🟤" },
  { id:"f244", name:"Tempoyak / Fermented Durian (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:1.0, protein:0.5, carbs:3.0, emoji:"🟡" },
  { id:"f245", name:"Cacah Dipping Sauce (2 tbsp)", cat:"🧄 Aromatics & Condiments", fat:1.0, protein:1.0, carbs:3.0, emoji:"🫙" },
  { id:"f246", name:"Sambal Oelek (1 tbsp)", cat:"🧄 Aromatics & Condiments", fat:0.5, protein:0.3, carbs:2.0, emoji:"🌶️" },
  { id:"f247", name:"Hoisin Sauce (1 tbsp) ⚠️ high sugar", cat:"🧄 Aromatics & Condiments", fat:0.5, protein:0.5, carbs:7.0, emoji:"🫙" },
  { id:"f248", name:"Sinigang, 1 bowl (pork, no rice)", cat:"🍱 Common Meals", fat:12.0, protein:22.0, carbs:8.0, emoji:"🥣" },
  { id:"f249", name:"Sinigang, 1 bowl (fish/seafood, no rice)", cat:"🍱 Common Meals", fat:5.0, protein:20.0, carbs:7.0, emoji:"🥣" },
  { id:"f250", name:"Sinigang, 1 bowl (with kangkong & veg)", cat:"🍱 Common Meals", fat:10.0, protein:20.0, carbs:10.0, emoji:"🥣" },
  { id:"f251", name:"Breaded Prawns (light, Chinese-style, 6pc)", cat:"🍱 Common Meals", fat:8.0, protein:20.0, carbs:8.0, emoji:"🍤" },
  { id:"f252", name:"Concoction: Cream", cat:"☕ Drinks", fat:54.0, protein:1.0, carbs:1.0, emoji:"🥛" },
  { id:"f253", name:"Concoction: Coconut", cat:"☕ Drinks", fat:53.0, protein:0.8, carbs:1.5, emoji:"🥥" },
  { id:"f254", name:"Eggs Boost Breakfast (3 eggs + 10ml butter)", cat:"🥚 Egg & Dairy", fat:23.0, protein:18.0, carbs:1.2, emoji:"🍳" },
  { id:"f255", name:"Turmeric Chicken / Ayam Kunyit (100g)", cat:"🍱 Common Meals", fat:10.0, protein:26.0, carbs:2.0, emoji:"🍗" },
  { id:"f256", name:"Curry Chicken, Malay-style, no rice (bowl)", cat:"🍱 Common Meals", fat:20.0, protein:24.0, carbs:6.0, emoji:"🍛" },
  { id:"f257", name:"Curry Chicken, Indian-style, no rice (bowl)", cat:"🇮🇳 Indian", fat:16.0, protein:25.0, carbs:8.0, emoji:"🍛" },
  { id:"f333", name:"Chana Masala / Chole, no rice (bowl)", cat:"🇮🇳 Indian", fat:12.0, protein:10.0, carbs:30.0, emoji:"🍛" },
  { id:"f334", name:"Masala Fish / Fish Curry, Indian-style, no rice (bowl)", cat:"🇮🇳 Indian", fat:14.0, protein:22.0, carbs:8.0, emoji:"🐟" },
  { id:"f258", name:"Har Gow / Shrimp Dumplings (3pc)", cat:"🥟 Dimsum", fat:4.0, protein:9.0, carbs:8.0, emoji:"🥟" },
  { id:"f259", name:"Siu Mai / Pork & Shrimp Dumplings (3pc)", cat:"🥟 Dimsum", fat:10.0, protein:11.0, carbs:6.0, emoji:"🥟" },
  { id:"f314", name:"Vegetarian Siu Mai, mock prawn/cuttlefish (3pc)", cat:"🥟 Dimsum", fat:6.0, protein:7.0, carbs:7.0, emoji:"🥟" },
  { id:"f260", name:"Char Siu Bao / BBQ Pork Bun, steamed (1pc)", cat:"🥟 Dimsum", fat:6.0, protein:8.0, carbs:28.0, emoji:"🥟" },
  { id:"f261", name:"Char Siu Sou / BBQ Pork Pastry, baked (1pc)", cat:"🥟 Dimsum", fat:12.0, protein:6.0, carbs:20.0, emoji:"🥐" },
  { id:"f262", name:"Chee Cheong Fun / Rice Noodle Rolls, plain (3pc)", cat:"🥟 Dimsum", fat:2.0, protein:3.0, carbs:22.0, emoji:"🍥" },
  { id:"f263", name:"Egg Tart / Dan Tat (1pc)", cat:"🥟 Dimsum", fat:9.0, protein:3.0, carbs:18.0, emoji:"🥧" },
  { id:"f264", name:"Turnip Cake / Lo Bak Go, pan-fried (2 slices)", cat:"🥟 Dimsum", fat:8.0, protein:3.0, carbs:14.0, emoji:"🍘" },
  { id:"f265", name:"Spring Roll / Chun Guen (2pc)", cat:"🥟 Dimsum", fat:9.0, protein:4.0, carbs:15.0, emoji:"🌯" },
  { id:"f266", name:"Lo Mai Gai / Sticky Rice in Lotus Leaf (1pc)", cat:"🥟 Dimsum", fat:9.0, protein:12.0, carbs:45.0, emoji:"🍙" },
  { id:"f267", name:"Custard Bun / Nai Wong Bao, steamed (1pc)", cat:"🥟 Dimsum", fat:7.0, protein:4.0, carbs:26.0, emoji:"🥮" },
  { id:"f268", name:"Phoenix Claws / Braised Chicken Feet (100g)", cat:"🥟 Dimsum", fat:8.0, protein:14.0, carbs:5.0, emoji:"🍗" },
  { id:"f269", name:"Steamed Pork Ribs, black bean sauce (100g)", cat:"🥟 Dimsum", fat:14.0, protein:16.0, carbs:3.0, emoji:"🍖" },
  { id:"f270", name:"Plain Congee / Rice Porridge (1 bowl)", cat:"🥟 Dimsum", fat:1.0, protein:4.0, carbs:30.0, emoji:"🥣" },
  { id:"f271", name:"Wu Gok / Deep-fried Taro Dumpling (1pc)", cat:"🥟 Dimsum", fat:10.0, protein:3.0, carbs:16.0, emoji:"🥟" },
  { id:"f272", name:"Curry Puff, chicken (1pc)", cat:"🥟 Dimsum", fat:8.0, protein:2.0, carbs:14.0, emoji:"🥐" },
  { id:"f273", name:"Satay, chicken or beef, no sauce (3 sticks)", cat:"🍢 Street Food", fat:6.0, protein:15.0, carbs:4.0, emoji:"🍢" },
  { id:"f361", name:"Cucur Sayur / Vegetable Fritter (1pc)", cat:"🍢 Street Food", fat:9.0, protein:4.0, carbs:28.0, emoji:"🥠" },
  { id:"f362", name:"Tauhu Sumbat / Stuffed Tofu (1pc)", cat:"🍢 Street Food", fat:15.0, protein:10.0, carbs:20.0, emoji:"🧈" },
  { id:"f274", name:"Satay Peanut Sauce (2 tbsp)", cat:"🍢 Street Food", fat:8.0, protein:3.0, carbs:6.0, emoji:"🥜" },
  { id:"f275", name:"Roti Canai / Prata, plain (1pc)", cat:"🍢 Street Food", fat:8.0, protein:4.0, carbs:30.0, emoji:"🫓" },
  { id:"f276", name:"Nasi Lemak, rice+egg+anchovies+sambal (1 plate)", cat:"🍢 Street Food", fat:15.0, protein:6.0, carbs:45.0, emoji:"🍚" },
  { id:"f277", name:"Curry Laksa, with noodles (1 bowl)", cat:"🍢 Street Food", fat:20.0, protein:15.0, carbs:35.0, emoji:"🍜" },
  { id:"f278", name:"Pad Thai (1 plate)", cat:"🍢 Street Food", fat:12.0, protein:15.0, carbs:45.0, emoji:"🍜" },
  { id:"f279", name:"Banh Mi sandwich (1 whole)", cat:"🍢 Street Food", fat:14.0, protein:18.0, carbs:40.0, emoji:"🥖" },
  { id:"f280", name:"Pisang Goreng / Fried Banana (2pc)", cat:"🍢 Street Food", fat:8.0, protein:2.0, carbs:30.0, emoji:"🍌" },
  { id:"f281", name:"Popiah / Fresh Spring Roll (1pc)", cat:"🍢 Street Food", fat:4.0, protein:5.0, carbs:20.0, emoji:"🌯" },
  { id:"f282", name:"Otak-Otak / Grilled Fish Cake (2pc)", cat:"🍢 Street Food", fat:6.0, protein:8.0, carbs:4.0, emoji:"🐟" },
  { id:"f283", name:"Kaya Toast with butter (2 slices)", cat:"🍢 Street Food", fat:12.0, protein:5.0, carbs:30.0, emoji:"🍞" },
  { id:"f284", name:"Murtabak, chicken (1 slice)", cat:"🍢 Street Food", fat:14.0, protein:12.0, carbs:25.0, emoji:"🥟" },
  { id:"f285", name:"Mee Goreng / Fried Noodles (1 plate)", cat:"🍢 Street Food", fat:14.0, protein:12.0, carbs:50.0, emoji:"🍜" },
  { id:"f286", name:"Cendol dessert (1 bowl)", cat:"🍢 Street Food", fat:8.0, protein:2.0, carbs:35.0, emoji:"🍧" },
  { id:"f287", name:"Fish Ball Skewers (5pc)", cat:"🍢 Street Food", fat:2.0, protein:10.0, carbs:8.0, emoji:"🍢" },
  { id:"f288", name:"Kuih, assorted sweet (2pc)", cat:"🍢 Street Food", fat:4.0, protein:1.0, carbs:22.0, emoji:"🍡" },
  { id:"f289", name:"Hainanese Chicken Rice, chicken only, no rice (1 serve)", cat:"🍢 Street Food", fat:14.0, protein:26.0, carbs:2.0, emoji:"🍗" },
  { id:"f290", name:"Bakso / Meatball Soup (1 bowl)", cat:"🍢 Street Food", fat:8.0, protein:14.0, carbs:10.0, emoji:"🍲" },
  { id:"f291", name:"Halo-Halo dessert (1 cup)", cat:"🍢 Street Food", fat:6.0, protein:3.0, carbs:40.0, emoji:"🍨" },
  { id:"f292", name:"Banh Xeo / Savory Crepe (1pc)", cat:"🍢 Street Food", fat:12.0, protein:10.0, carbs:20.0, emoji:"🥞" },
  { id:"f420", name:"Miki Prune Extract (55g serving)", cat:"🍹 Drinks", fat:0.0, protein:1.2, carbs:36.0, satFat:0.0, unsatFat:0.0, fiber:0.0, kcal:150, emoji:"🍑" },
  { id:"f421", name:"Marigold Greek Style Yoghurt — Vanilla High Protein (100g)", cat:"🥚 Egg & Dairy", fat:6.3, protein:6.3, carbs:13.7, satFat:1.5, unsatFat:4.8, fiber:0.4, kcal:94, emoji:"🍦" },
  { id:"f422", name:"SlimPlanet Protein Shake — Nutty Chocolate (45g / 3 scoops)", cat:"🥤 Drinks", fat:1.0, protein:21.0, carbs:20.0, satFat:1.0, unsatFat:0.0, fiber:0.0, kcal:155, emoji:"🥤" },
  { id:"f423", name:"Mee Hoon / Rice Vermicelli, cooked (100g)", cat:"🍜 Rice & Noodles", fat:0.2, protein:1.8, carbs:23.9, satFat:0.0, unsatFat:0.2, fiber:1.0, kcal:107, emoji:"🍜" },
  { id:"f424", name:"Penang Char Kway Teow (1 plate, estimate)", cat:"🍜 Rice & Noodles", fat:32.0, protein:26.0, carbs:88.0, satFat:8.0, unsatFat:24.0, fiber:2.0, kcal:745, emoji:"🍜" },
  { id:"f425", name:"Sambal Kway Teow (1 plate, estimate)", cat:"🍜 Rice & Noodles", fat:28.0, protein:20.0, carbs:80.0, satFat:7.0, unsatFat:21.0, fiber:2.0, kcal:680, emoji:"🌶️" },
  { id:"f426", name:"Plain Kway Teow / Flat Rice Noodles (100g cooked)", cat:"🍜 Rice & Noodles", fat:0.3, protein:1.8, carbs:24.0, satFat:0.0, unsatFat:0.3, fiber:0.5, kcal:110, emoji:"🍜" },
  { id:"f427", name:"Lao Shu Fen / Silver Needle Noodles (100g cooked)", cat:"🍜 Rice & Noodles", fat:0.3, protein:1.8, carbs:25.0, satFat:0.0, unsatFat:0.3, fiber:0.5, kcal:112, emoji:"🍜" },
  { id:"f428", name:"Kway Chap Noodles (1 portion, plain)", cat:"🍜 Rice & Noodles", fat:0.5, protein:2.0, carbs:30.0, satFat:0.1, unsatFat:0.4, fiber:0.6, kcal:135, emoji:"🍜" },
  { id:"f429", name:"Yellow Mee / Yellow Noodles (100g cooked)", cat:"🍜 Rice & Noodles", fat:1.0, protein:4.0, carbs:25.0, satFat:0.2, unsatFat:0.8, fiber:1.0, kcal:125, emoji:"🍜" },
  { id:"f430", name:"Mee Sua / Wheat Vermicelli (100g cooked)", cat:"🍜 Rice & Noodles", fat:0.4, protein:3.0, carbs:27.0, satFat:0.1, unsatFat:0.3, fiber:1.0, kcal:130, emoji:"🍜" },
  { id:"f431", name:"White Bread (1 slice)", cat:"🍞 Bread", fat:1.0, protein:3.0, carbs:13.0, fiber:0.6, kcal:70, emoji:"🍞" },
  { id:"f432", name:"White Bread (2 slices)", cat:"🍞 Bread", fat:2.0, protein:6.0, carbs:26.0, fiber:1.2, kcal:140, emoji:"🍞" },
  { id:"f433", name:"Wholemeal Bread (1 slice)", cat:"🍞 Bread", fat:1.2, protein:4.0, carbs:12.0, fiber:2.2, kcal:75, emoji:"🍞" },
  { id:"f434", name:"Wholemeal Bread (2 slices)", cat:"🍞 Bread", fat:2.4, protein:8.0, carbs:24.0, fiber:4.4, kcal:150, emoji:"🍞" },
  { id:"f435", name:"Low GI Bread (1 slice)", cat:"🍞 Bread", fat:1.2, protein:4.0, carbs:11.0, fiber:2.5, kcal:70, emoji:"🍞" },
  { id:"f436", name:"Low GI Bread (2 slices)", cat:"🍞 Bread", fat:2.4, protein:8.0, carbs:22.0, fiber:5.0, kcal:140, emoji:"🍞" },
  { id:"f438", name:"Red Bean Bread — backup (1 serving, 70g)", cat:"🍞 Bread", fat:6.9, protein:6.4, carbs:39.1, kcal:245, emoji:"🍞" },
  { id:"f439", name:"Sweet Milk Bread, yellow pack — backup (1 serving, 70g)", cat:"🍞 Bread", fat:6.2, protein:1.7, carbs:47.2, kcal:250, emoji:"🍞" },
  { id:"f437", name:"Burger / Sandwich Cheese Slice (1 slice)", cat:"🥚 Egg & Dairy", fat:4.0, protein:2.5, carbs:1.0, satFat:2.5, unsatFat:1.2, kcal:50, emoji:"🧀" },

];

// Convenience options: keep one familiar base entry and add a clearly labelled ½-portion choice.
// Nutrition fields are scaled from the base entry; non-numeric metadata is preserved.
function addHalfPortionOptions(items) {
  const numericFields = ["fat","protein","carbs","satFat","unsatFat","fiber","kcal"];
  const existingIds = new Set(items.map(x => x.id));
  const additions = [];
  const eligible = items.filter(x =>
    x.cat === "🍱 Common Meals" ||
    /noodle|mee hoon|kway teow|lao shu fen|kway chap|rice noodle/i.test(x.name) && !/no noodles/i.test(x.name) ||
    (x.cat === "🍢 Street Food" && /laksa|pad thai|mee goreng/i.test(x.name))
  );
  for (const base of eligible) {
    const id = base.id + "_05";
    if (existingIds.has(id)) continue;
    const item = { ...base, id, name: base.name.replace(/\s*\(½ portion\)|\s*\(0\.5 portion\)$/i, "") + " (½ portion)" };
    for (const key of numericFields) {
      if (typeof base[key] === "number") item[key] = Math.round(base[key] * 0.5 * 10) / 10;
    }
    additions.push(item);
  }
  items.push(...additions);
}
addHalfPortionOptions(TAVERN_FOODS);

const HUNTING_MONSTERS = [
  { id:"h_wraithling", name:"Wraithling", icon:"👻", hpMod:0.7, tier:"Common", intro:"A Wraithling flickers at the edge of the clearing, small but persistent." },
  { id:"h_gnat", name:"Notification Gnat", icon:"🪰", hpMod:0.6, tier:"Common", intro:"A Notification Gnat buzzes an erratic, irritating loop around your head." },
  { id:"h_sprite", name:"Feed Sprite", icon:"🦋", hpMod:0.85, tier:"Common", intro:"A Feed Sprite darts between the trees, quick and hard to pin down." },
  { id:"h_wisp", name:"Doubt Wisp", icon:"💭", hpMod:1.0, tier:"Uncommon", intro:"A Doubt Wisp drifts low, murmuring half-finished worries." },
  { id:"h_slime", name:"Idle Slime", icon:"🫧", hpMod:0.9, tier:"Uncommon", intro:"An Idle Slime oozes forward, sluggish but surprisingly resilient." },
  { id:"h_wraith", name:"Scroll Wraith", icon:"📜", hpMod:1.2, tier:"Rare", intro:"A Scroll Wraith unspools from a torn page, feeding on wasted minutes." },
  { id:"h_serpent", name:"Feed Serpent", icon:"🐍", hpMod:1.35, tier:"Rare", intro:"A Feed Serpent coils tight, hungry for your attention." },
  { id:"h_specter", name:"Doubt Specter", icon:"🌫️", hpMod:1.5, tier:"Elite", intro:"A Doubt Specter looms, insisting you should just check one more thing." },
  { id:"h_imp", name:"Notification Imp", icon:"📳", hpMod:0.85, tier:"Uncommon", intro:"A Notification Imp buzzes at the edge of your vision, all noise, no substance." },
];

const MONSTER_CODEX = HUNTING_MONSTERS.map(m => ({ name:m.name, icon:m.icon, tier:m.tier, intro:m.intro }));

const DRAGON_SIGN_COST = 5;
const DRAGONS = [
  { id:"dragon_procrastination", name:"The Procrastination Wyrm", icon:"🐉", hpMult:1.0,
    intro:"The ground splits, and something vast and coiled rises from beneath — the Procrastination Wyrm, built from every task put off just one more day.",
    phaseLines:["It shudders, sheds a layer of old excuses — lighter now, and worse for it.", "Down to its last coils. Whatever it was putting off, it's out of time too."],
    ability:{ type:"debuff", stat:"hit", amount:5, rounds:2, line:"It whispers that there's still time, plenty of time — your next strike hesitates." } },
  { id:"dragon_burnout", name:"The Burnout Drake", icon:"🐲", hpMult:1.3,
    intro:"The sky dims as the Burnout Drake descends, wings made of every unrested night stitched together.",
    phaseLines:["A wing-full of exhaustion sloughs off it, and for a moment it looks almost small.", "Barely airborne now. Whatever kept it going was never going to last forever."],
    ability:{ type:"heal", frac:0.1, line:"It pulls exhaustion from the air itself, patching its wounds with borrowed hours." } },
];

const MERCENARIES = [
  { id:"merc_scout", name:"Wandering Scout", icon:"🏹", cost:80, dmgBonus:8, hitBonus:2, line:"A scout falls in beside you, bow already drawn." },
  { id:"merc_blade", name:"Blade for Hire", icon:"⚔️", cost:150, dmgBonus:16, hitBonus:3, line:"A mercenary blade nods once and takes position." },
  { id:"merc_veteran", name:"Veteran Duelist", icon:"🗡️", cost:250, dmgBonus:26, hitBonus:5, line:"A grizzled duelist rolls their shoulders. They've done this before." },
];

const WANDERING_MONSTERS = [
  { name:"Wraithling", icon:"👻" },
  { name:"Feed Sprite", icon:"🦋" },
  { name:"Notification Gnat", icon:"🪰" },
  { name:"Doubt Wisp", icon:"💭" },
  { name:"Idle Slime", icon:"🫧" },
];

const LOCATIONS = [
  { id:"forest", landmarks:[{id:"moonherb_grove",name:"The Moonherb Grove",icon:"🌿"}, {id:"soels_trail",name:"Soel's Trail",icon:"🐾"}], name:"Whispering Forest", icon:"🌲", unlockLv:1, flavor:[
    "A patch of Moonherb glows faintly between the roots.",
    "The wraiths avoid this place. You take a slow breath.",
    "Something rustles overhead — just Soel, following at a distance.",
  ]},
  { id:"market", landmarks:[{id:"aisyahs_stall",name:"Aisyah's Stall",icon:"🏪"}, {id:"coin_well",name:"The Coin Well",icon:"🪙"}], name:"Market Row", icon:"🏪", unlockLv:1, flavor:[
    "A trader waves you over, then just as quickly gets distracted.",
    "Aisyah's voice carries from a stall two rows down, haggling loudly.",
    "You pocket a few coins someone dropped near the fountain.",
  ]},
  { id:"fountain", landmarks:[{id:"banner_wall",name:"The Banner Wall",icon:"🚩"}, {id:"mezstorms_perch",name:"Mezstorm's Perch",icon:"🎵"}], name:"Guildhall Fountain", icon:"🏛️", unlockLv:1, flavor:[
    "Legends banners hang overhead, snapping gently in the wind.",
    "You toss a coin in. It doesn't come back, but you feel lighter.",
    "Mezstorm is humming something new here. You linger to listen.",
  ]},
  { id:"lake", landmarks:[{id:"joels_dock",name:"Joel's Dock",icon:"⚓"}, {id:"starlit_shallows",name:"The Starlit Shallows",icon:"✨"}], name:"Moonlit Lake", icon:"🌊", unlockLv:1, flavor:[
    "The water is still enough to see the whole sky in it.",
    "Joel's usual spot on the dock is empty, but still warm.",
    "A Starlight Thread catches the light just beneath the surface.",
  ]},
  { id:"watchtower", landmarks:[{id:"zakis_ring",name:"Zaki's Pitch Corner",icon:"📣"}, {id:"high_overlook",name:"The High Overlook",icon:"🔭"}], name:"Old Watchtower", icon:"⛰️", unlockLv:1, flavor:[
    "From up here, the whole map feels smaller and kinder.",
    "Zaki left a half-finished flyer for some new idea leaning against the wall again.",
    "No wraiths reach this high. Just wind, and a little quiet.",
  ]},
  { id:"ruins", landmarks:[{id:"buried_banner",name:"The Buried Banner",icon:"🏺"}, {id:"rubble_vault",name:"The Rubble Vault",icon:"💎"}], name:"Sunken Ruins", icon:"🏺", unlockLv:5, flavor:[
    "Old Legends banners, faded, half-buried in silt.",
    "Something valuable glints beneath the rubble.",
    "The quiet here feels older than the guild itself.",
  ]},
  { id:"peak", landmarks:[{id:"frost_ledge",name:"The Frost Ledge",icon:"❄️"}, {id:"long_view",name:"The Long View",icon:"🏔️"}], name:"Frostpeak Summit", icon:"❄️", unlockLv:8, flavor:[
    "The wind up here clears your head completely.",
    "You can see zones stretching in every direction from this ridge.",
    "Frost-laced Starlight Thread grows only this high up.",
  ]},
  { id:"grove", landmarks:[{id:"elder_tree",name:"The Elder Tree",icon:"🌳"}, {id:"soels_roots",name:"Soel's Roots",icon:"🐱"}], name:"Elder Grove", icon:"🌳", unlockLv:12, flavor:[
    "The oldest tree here has watched the guild for generations.",
    "Soel refuses to leave once he's settled in the roots.",
    "Everything feels a little more possible in this grove.",
  ]},
  { id:"causeway", landmarks:[{id:"joels_post",name:"Joel's Waiting Post",icon:"🛡️"}, {id:"travelers_glint",name:"The Traveler's Glint",icon:"✨"}], name:"Silver Causeway", icon:"🌉", unlockLv:15, flavor:[
    "The bridge here is older than the guild, but it still holds every time you cross it.",
    "Joel says this is where he first waited for you, and never really stopped.",
    "Something glints between the planks, embedded from some traveler long gone.",
  ]},
  { id:"canyon", landmarks:[{id:"zakis_racetrack",name:"Zaki's Photo Spot",icon:"📸"}, {id:"ember_bed",name:"The Ember Bed",icon:"🔥"}], name:"Emberfall Canyon", icon:"🌋", unlockLv:20, flavor:[
    "Heat shimmers here, but never enough to actually burn anything down.",
    "Zaki keeps insisting this canyon would make great content, if he ever brought his gear.",
    "Ember Shards litter the canyon floor like the fire simply gave up and left them.",
  ]},
  { id:"archive", landmarks:[{id:"mez_writing_nook",name:"Mezstorm's Writing Nook",icon:"📝"}, {id:"unfinished_shelf",name:"The Unfinished Shelf",icon:"📚"}], name:"The Hollow Archive", icon:"📚", unlockLv:25, flavor:[
    "Shelves of unfinished books line the walls, none of them judgmental about it.",
    "Mezstorm comes here to write when the guild hall gets too loud.",
    "Something about the quiet here makes finishing things feel possible again.",
  ]},
  { id:"cliffs", landmarks:[{id:"aisyahs_ledge",name:"Aisyah's Ledge",icon:"🌬️"}, {id:"storm_edge",name:"The Storm Edge",icon:"⚡"}], name:"Stormwatch Cliffs", icon:"🌩️", unlockLv:30, flavor:[
    "The wind up here could knock you over, if you let it.",
    "Aisyah dares you to lean into the gusts. You don't, but you want to.",
    "Storms pass fast from this height. So does most everything, if you wait it out.",
  ]},
  { id:"glassdesert", landmarks:[{id:"senedras_dig",name:"Senedra's Rest Break",icon:"⛺"}, {id:"mirror_dunes",name:"The Mirror Dunes",icon:"🔮"}], name:"The Glass Desert", icon:"🏜️", unlockLv:35, flavor:[
    "Sand turned to glass somewhere back when the guild was still five chairs and a fire.",
    "Everything here reflects a little, including you, whether you like it or not.",
    "Senedra comes out here specifically because nothing can page her. She's usually right about that too.",
  ]},
  { id:"duskmere", landmarks:[{id:"elizs_spot",name:"Eliz's Resting Spot",icon:"💤"}, {id:"in_between",name:"The In-Between",icon:"🌆"}], name:"Duskmere Hollow", icon:"🌆", unlockLv:40, flavor:[
    "The light never quite finishes setting here — always dusk, never dark.",
    "Eliz calls it \"the in-between place.\" Somehow that fits perfectly.",
    "It's the kind of quiet that feels earned instead of empty.",
  ]},
  { id:"riftgardens", landmarks:[{id:"soels_stalk",name:"Soel's Hidden Stalk",icon:"🌸"}, {id:"bloom_maze",name:"The Bloom Maze",icon:"🌌"}], name:"The Rift Gardens", icon:"🌌", unlockLv:45, flavor:[
    "Flowers grow in patterns that don't quite make sense, and bloom anyway.",
    "Soel disappears into the tallest stalks and reappears somewhere else entirely, smug about it.",
    "Something about this place feels like it's holding space for whoever needs it next.",
  ]},
  { id:"daybreakspire", landmarks:[{id:"guild_gathering",name:"The Guild Gathering",icon:"🎉"}, {id:"spires_peak",name:"The Spire's Peak",icon:"🌅"}], name:"Daybreak Spire", icon:"🌅", unlockLv:50, flavor:[
    "The highest point on the whole map, built from nothing but everyone who ever answered a Call.",
    "The whole guild is waiting at the top, unsurprised you made it.",
    "This is Daybreak. Not an ending — just what it's called, every time you get here.",
  ]},
  { id:"evertide", landmarks:[{id:"joels_tidepool",name:"Joel's Tidepool",icon:"🌊"}, {id:"returning_current",name:"The Returning Current",icon:"🐚"}], name:"Evertide Shore", icon:"🌊", unlockLv:55, flavor:[
    "The tide here never fully goes out — it just keeps circling back, patient and unbothered.",
    "Joel says he likes it because nothing here demands to be finished. It just returns.",
    "You've noticed you keep returning too, some mornings without even deciding to.",
  ]},
  { id:"clockwork", landmarks:[{id:"mez_rhythm_room",name:"Mezstorm's Rhythm Room",icon:"⚙️"}, {id:"gear_works",name:"The Gear Works",icon:"🔧"}], name:"The Clockwork Quarter", icon:"⚙️", unlockLv:60, flavor:[
    "Gears turn everywhere here, none of them urgent, all of them steady.",
    "Mezstorm writes to the rhythm of it, humming along without meaning to.",
    "It's less about hitting every beat perfectly and more about the beat just continuing.",
  ]},
  { id:"windrest", landmarks:[{id:"elizs_terrace",name:"Eliz's Top Terrace",icon:"🍃"}, {id:"quiet_steps",name:"The Quiet Steps",icon:"🪜"}], name:"Windrest Terraces", icon:"🍃", unlockLv:65, flavor:[
    "Stepped gardens climb the hillside here, each level a little quieter than the last.",
    "Eliz insists the top terrace is \"for tired legends only.\" You qualify, most days.",
    "The wind moves slow up here, like it's got nowhere urgent to be either.",
  ]},
  { id:"unwritten", landmarks:[{id:"senedras_map",name:"Senedra's Off Day",icon:"🌤️"}, {id:"soft_edge",name:"The Soft Edge",icon:"🌫️"}], name:"The Unwritten Chapter", icon:"📖", unlockLv:70, flavor:[
    "This far out, the map itself goes soft at the edges — less charted, more possible.",
    "Senedra says even she doesn't have a plan for what's out here. She seems to like it that way.",
    "It occurs to you that nothing here was ever going to have a final page. That was always kind of the point.",
  ]},
  { id:"stormcorner", landmarks:[{id:"mez_sheet_pile",name:"Mezstorm's Sheet Pile",icon:"🎼"}, {id:"half_verse_nook",name:"The Half-Verse Nook",icon:"🎶"}], name:"Stormsinger's Corner", icon:"🎶", unlockLv:3, flavor:[
    "Mezstorm's claimed this corner of the guild hall as hers, sheet music stacked in organized chaos.",
    "She hums half-finished melodies at you like they're inside jokes you're supposed to get.",
    "A verse catches in your head for the rest of the day. You don't mind.",
  ]},
  { id:"senedrahideout", landmarks:[{id:"senedras_filing",name:"Senedra's Old Station",icon:"🗃️"}, {id:"treasure_wall",name:"The Keepsake Wall",icon:"💍"}], name:"Senedra's Hideout", icon:"🗝️", unlockLv:7, flavor:[
    "A cramped little nook behind the Guildhall, clearly set up by someone who's used to making her own space work.",
    "She's got a whole filing system for her supplies. It makes sense to no one but her, and she likes it that way.",
    "There's a small shelf of things she's held onto since she was on her own — nothing valuable, exactly. Just hers.",
  ]},
  { id:"quietstacks", landmarks:[{id:"old_logs_shelf",name:"The Old Logs Shelf",icon:"📖"}, {id:"first_entry",name:"Your First Entry",icon:"✍️"}], name:"The Quiet Stacks", icon:"📗", unlockLv:18, flavor:[
    "A smaller, cozier cousin to the Hollow Archive, mostly full of everyone's old training logs.",
    "You find an entry from your own first week. Rougher handwriting. Same stubbornness though.",
    "It's strange, reading your own beginning like it belongs to someone else. In a way, it does.",
  ]},
  { id:"fernlight", landmarks:[{id:"soels_fern_patch",name:"Soel's Fern Patch",icon:"🌿"}, {id:"quiet_hollow",name:"The Quiet Hollow",icon:"🍀"}], name:"Fernlight Hollow", icon:"🌿", unlockLv:28, flavor:[
    "Ferns grow thick enough here to blur out most of the noise from the rest of the map.",
    "Soel's found his way here more than once, which is as close to an endorsement as he gives anything.",
    "You sit a while. Nothing needs to happen. That's sort of the whole point of the Hollow.",
  ]},
  { id:"waypost", landmarks:[{id:"joels_cache",name:"Joel's Supply Cache",icon:"🎒"}, {id:"marker_stone",name:"The Marker Stone",icon:"🪧"}], name:"The Waypost", icon:"🛤️", unlockLv:38, flavor:[
    "A little waypost marker, half-built by whoever passed through before you, added onto by everyone since.",
    "Joel's left supplies here more than once, quietly, without ever mentioning it.",
    "You leave a little something too, for whoever's next. That's just how the Waypost works.",
  ]},
  { id:"lastrise", landmarks:[{id:"rest_stop",name:"The Party's Rest Stop",icon:"🥾"}, {id:"final_overlook",name:"The Final Overlook",icon:"🏔️"}], name:"The Last Rise", icon:"⛰️", unlockLv:48, flavor:[
    "The final stretch before the Spire, steep enough that everyone stops to catch their breath here.",
    "The whole party's oddly quiet on this climb, like they know what's coming and don't want to rush it.",
    "You look back at how far the map stretches behind you. Then you keep climbing.",
  ]},
  { id:"dawnless", landmarks:[{id:"quiet_bell",name:"The Quiet Bell",icon:"🔔"}, {id:"unfinished_road",name:"The Unfinished Road",icon:"🛤️"}], name:"The Dawnless Reach", icon:"🌑", unlockLv:100, flavor:[
    "The sky here hasn't decided what colour to be. You find, to your surprise, that you don't mind waiting.",
    "Joel stops to tie his boot and says nothing, which is how you know he feels it too: the strange, enormous calm.",
    "Soel walks ahead without hurry. If the Reach had a rule, it would be: you're allowed to be unfinished.",
  ]},
  { id:"horizon", landmarks:[{id:"first_light_stone",name:"The First Light Stone",icon:"🪨"}, {id:"long_table",name:"The Long Table",icon:"🍽️"}], name:"Horizon's Edge", icon:"🌅", unlockLv:110, flavor:[
    "Everyone you've met on this road is somehow already here, setting a very long table at the edge of the world.",
    "The sun doesn't rise so much as arrive, quietly, like someone who's been rooting for you the whole time.",
    "You sit. You eat. For once the map has nothing left to demand, and you realise that was always allowed.",
  ]},
];

const ENCOUNTER_CYCLE = ["Gathering Day", "Crafting Day", "Boss Day", "Guild Day", "Rest Day"];

// Chinese lunar calendar 1st/15th days for 2026, verified day-by-day against Hong Kong/Beijing (UTC+8, same zone as Brunei).
// Recurring birthdays and family days (MM-DD keyed, so these repeat every year regardless of calendar year shown).
const BIRTHDAYS = {
  "09-18": { name:"San", icon:"🎂", type:"birthday" },
  "10-08": { name:"Joel", icon:"🎂", type:"birthday" },
  "10-06": { name:"Mezstorm", icon:"🎂", type:"birthday" },
  "12-21": { name:"Aisyah", icon:"🎂", type:"birthday" },
  "01-03": { name:"Eliz", icon:"🎂", type:"birthday" },
  "01-24": { name:"Senedra", icon:"🎂", type:"birthday" },
  "03-22": { name:"Zaki", icon:"🎂", type:"birthday" },
  "12-20": { name:"Parents' Anniversary", icon:"💐", type:"family" },
  "09-02": { name:"Dad's Birthday", icon:"💐", type:"family" },
  "03-17": { name:"Mum's Birthday", icon:"💐", type:"family" },
};
const BIRTHDAY_MOMENTS = [
  { id:"bday_san", companionId:null, month:9, day:18, title:"Not Coordinated, But There", icon:"🎂",
    pages:[
      "You wake up to find the guild hall already decorated, badly, with banners clearly made by committee and zero coordination.",
      "Nobody quite agrees on the plan, everyone showed up anyway, and it turns out that's the whole point of a birthday around here.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_joel", companionId:"joel", month:10, day:8, title:"He Insists He Doesn't Need Anything", icon:"🎂",
    pages:[
      "Joel insists he doesn't need anything for his birthday, the way he insists on most things about himself, which is exactly why you ignore him and plan something anyway.",
      "He pretends to be annoyed about the fuss. He is visibly, quietly pleased the entire evening. You've learned to read the difference.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_mezstorm", companionId:"mezstorm", month:10, day:6, title:"An Audience, Please", icon:"🎂",
    pages:[
      "Mezstorm's birthday request is, as always, just \"an audience, please\" — and you deliver, dragging half the guild hall to hear whatever she's been working on.",
      "She plays like it's just practice. It is very clearly not just practice. Happy birthday, apparently, means something different when you're a musician.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_aisyah", companionId:"aisyah", month:12, day:21, title:"The Day After", icon:"🎂",
    pages:[
      "Aisyah's birthday always lands the day after her parents' anniversary, which she insists is a coincidence and everyone privately agrees is not.",
      "She spends half the party doing math on how much everyone's gifts cost. It's not about the money. It's just how she shows she noticed.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_eliz", companionId:"eliz", month:1, day:3, title:"Forty-One Days Exactly", icon:"🎂",
    pages:[
      "Eliz has been counting down to her birthday for exactly forty-one days, and she informs you of this precisely, first thing in the morning.",
      "She wants the same cake as last year, in the same order, with the same candles. You make sure it happens exactly that way. Some traditions matter more for staying the same.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_senedra", companionId:"senedra", month:1, day:24, title:"Physically Intercepted", icon:"🎂",
    pages:[
      "Senedra almost works straight through her own birthday, the way she almost works through everything, until you physically intercept her at the door.",
      "She lets herself be pulled away for exactly one evening. It's not nothing, coming from her. It might be everything, actually.",
    ], reward:{gold:30,xp:25} },
  { id:"bday_zaki", companionId:"zaki", month:3, day:22, title:"A Pitch Meeting, Somehow", icon:"🎂",
    pages:[
      "Zaki turns his own birthday into a pitch meeting somehow, unveiling three new business ideas before anyone's even cut the cake.",
      "You tell him to just enjoy the day for once. He hears you, nods seriously, and immediately starts a fourth pitch. Some things aren't fixable, and that's fine.",
    ], reward:{gold:30,xp:25} },
];

const LUNAR_VEG_DAYS_2026 = [
  "2026-01-03","2026-01-19",
  "2026-02-02","2026-02-17",
  "2026-03-03","2026-03-19",
  "2026-04-02","2026-04-17",
  "2026-05-01","2026-05-17","2026-05-31",
  "2026-06-15","2026-06-29",
  "2026-07-14","2026-07-28",
  "2026-08-13","2026-08-27",
  "2026-09-11","2026-09-25",
  "2026-10-10","2026-10-24",
  "2026-11-09","2026-11-23",
  "2026-12-09","2026-12-23",
];
// Brunei public holidays 2026, per official/published sources. Islamic dates are estimates until confirmed closer to the date.
const BRUNEI_HOLIDAYS_2026 = {
  "2026-01-01": "New Year's Day",
  "2026-01-17": "Israk Mikraj",
  "2026-02-17": "Lunar New Year",
  "2026-02-19": "First Day of Ramadhan",
  "2026-02-23": "National Day",
  "2026-03-07": "Nuzul Al-Quran",
  "2026-03-21": "Hari Raya Aidil Fitri",
  "2026-03-22": "Hari Raya Aidil Fitri Holiday",
  "2026-03-23": "Hari Raya Aidil Fitri Holiday",
  "2026-03-24": "Hari Raya Aidil Fitri Holiday",
  "2026-05-27": "Hari Raya Aidil Adha",
  "2026-06-01": "Royal Brunei Armed Forces Day (in lieu)",
  "2026-06-17": "Al-Hijra (Hijri New Year)",
  "2026-07-15": "H.M. The Sultan's Birthday",
  "2026-08-25": "Prophet Muhammad's Birthday",
  "2026-12-25": "Christmas Day",
  "2026-12-26": "Christmas Day (in lieu)",
};

const SIDE_QUESTS = [
  { id:"sq_moonherb", title:"Moonherb for the Healer", giver:"A traveling herbalist", icon:"🌿",
    pickupZone:"forest", pickupLandmark:"moonherb_grove", turninZone:"forest", turninLandmark:"moonherb_grove",
    intro:"\"My stock's run dry and my back won't forgive another full day of digging. Bring me 5 Moonherb and I'll make it worth your while.\"",
    type:"fetch", need:{"Moonherb":5}, reward:{gold:25,xp:20},
    complete:"\"Bless you. That'll keep the shelves stocked a good while.\"" },
  { id:"sq_wraithlings", title:"Clear the Wraithlings", giver:"A nervous guard", icon:"👻",
    pickupZone:"grove", pickupLandmark:"soels_roots", turninZone:"grove", turninLandmark:"soels_roots",
    intro:"\"They've been thick around the roots lately. Thin them out — five ought to do it — and I'll rest easier on watch.\"",
    type:"kill", target:"Wraithling", need:5, reward:{gold:30,xp:25},
    complete:"\"Quieter already. Appreciate it, truly.\"" },
  { id:"sq_ledger", title:"The Missing Collateral", giver:"A flustered merchant", icon:"💰",
    pickupZone:"market", pickupLandmark:"aisyahs_stall", turninZone:"market", turninLandmark:"coin_well",
    intro:"\"I owe a debt I can't cover in coin. Three Silver Ingot would settle it — drop them at the fountain, the creditor waits there.\"",
    type:"fetch", need:{"Silver Ingot":3}, reward:{gold:35,xp:25},
    complete:"\"Debt's clear. You've no idea what that's worth to me.\"" },
  { id:"sq_ember_pests", title:"Ember Pest Control", giver:"A canyon prospector", icon:"🪰",
    pickupZone:"canyon", pickupLandmark:"ember_bed", turninZone:"canyon", turninLandmark:"ember_bed",
    intro:"\"Notification Imps are swarming my claim, six of them at least. Can't dig with that racket going. Handle it?\"",
    type:"kill", target:"Notification Imp", need:6, reward:{gold:40,xp:30},
    complete:"\"Silence at last. Back to digging.\"" },
  { id:"sq_archive_thread", title:"Thread for the Archive", giver:"The archive keeper", icon:"📚",
    pickupZone:"archive", pickupLandmark:"mez_writing_nook", turninZone:"archive", turninLandmark:"mez_writing_nook",
    intro:"\"Binding old pages takes proper thread. Starlight Thread, specifically — four should hold the whole shelf together.\"",
    type:"fetch", need:{"Starlight Thread":4}, reward:{gold:35,xp:30},
    complete:"\"The shelf holds. So does the story on it, now.\"" },
  { id:"sq_storm_supplies", title:"Storm-Battered Supplies", giver:"A stranded courier", icon:"📦",
    pickupZone:"cliffs", pickupLandmark:"aisyahs_ledge", turninZone:"waypost", turninLandmark:"joels_cache",
    intro:"\"The storm scattered my delivery. If you're headed toward the Waypost anyway, three Slime Gel would replace what I lost.\"",
    type:"fetch", need:{"Slime Gel":3}, reward:{gold:45,xp:35},
    complete:"\"Delivered after all. You've saved my whole route.\"" },
  { id:"sq_glassy_menace", title:"The Glassy Menace", giver:"A desert wanderer", icon:"🐍",
    pickupZone:"glassdesert", pickupLandmark:"senedras_dig", turninZone:"glassdesert", turninLandmark:"senedras_dig",
    intro:"\"Feed Serpents nest in the glass dunes this time of year. Five fewer would let me dig in peace.\"",
    type:"kill", target:"Feed Serpent", need:5, reward:{gold:50,xp:40},
    complete:"\"The dunes are mine again. My thanks, truly.\"" },
  { id:"sq_quiet_hours", title:"Quiet Hours", giver:"A tired shopkeeper", icon:"💭",
    pickupZone:"duskmere", pickupLandmark:"elizs_spot", turninZone:"duskmere", turninLandmark:"elizs_spot",
    intro:"\"Doubt Wisps keep circling my stall past closing. Five gone would let me actually rest.\"",
    type:"kill", target:"Doubt Wisp", need:5, reward:{gold:50,xp:40},
    complete:"\"First quiet evening in weeks. Thank you.\"" },
  { id:"sq_garden_petals", title:"Petals for the Garden", giver:"A garden hermit", icon:"🌌",
    pickupZone:"riftgardens", pickupLandmark:"soels_stalk", turninZone:"riftgardens", turninLandmark:"soels_stalk",
    intro:"\"The garden's hungry for something finer than dirt. Five Starlight Weave would coax the strange blooms open.\"",
    type:"fetch", need:{"Starlight Weave":5}, reward:{gold:60,xp:45},
    complete:"\"Look at that. It bloomed. It actually bloomed.\"" },
  { id:"sq_tideglass", title:"Tideglass Delivery", giver:"A shore trader", icon:"🌊",
    pickupZone:"evertide", pickupLandmark:"joels_tidepool", turninZone:"clockwork", turninLandmark:"mez_rhythm_room",
    intro:"\"Four Gel Solvent, delivered to the Clockwork Quarter. Long walk for old knees — you'd be doing me a real favor.\"",
    type:"fetch", need:{"Gel Solvent":4}, reward:{gold:65,xp:50},
    complete:"\"Right on time. The gears thank you, somehow.\"" },
  { id:"sq_regret_cull", title:"The Regret Cull", giver:"A quiet stranger", icon:"🫧",
    pickupZone:"fernlight", pickupLandmark:"quiet_hollow", turninZone:"fernlight", turninLandmark:"quiet_hollow",
    intro:"\"Idle Slimes have a way of piling up here if no one clears them. Six would set things right again.\"",
    type:"kill", target:"Idle Slime", need:6, reward:{gold:55,xp:45},
    complete:"\"Cleared. Feels lighter around here already.\"" },
  { id:"sq_final_delivery", title:"The Final Delivery", giver:"A guild courier", icon:"🗺️",
    pickupZone:"lastrise", pickupLandmark:"rest_stop", turninZone:"daybreakspire", turninLandmark:"guild_gathering",
    intro:"\"Last leg of the route, and the hardest. Three Legend Shard, straight to the Spire. Think you can manage it?\"",
    type:"fetch", need:{"Legend Shard":3}, reward:{gold:150,xp:120},
    complete:"\"Delivered to the top of the world. Fitting, really.\"" },
];

const SPECIALIZATIONS = [
  { id:"evoker", name:"Evoker", icon:"🔥", unlockLv:15,
    desc:"Your damage spells hit 15% harder.",
    flavor:"You've stopped fighting the instinct to go straight for the source. Every bolt, every burst — a little more force behind it than it used to have." },
  { id:"enchanter", name:"Enchanter", icon:"⏱️", unlockLv:15,
    desc:"Haste, Improved Haste, and Time Stop cost 30% less MP.",
    flavor:"Bending a moment costs less once you've done it enough times. The trick was never brute force — it was knowing exactly where to push." },
  { id:"necromancer", name:"Necromancer", icon:"🩸", unlockLv:15,
    desc:"Vampiric Touch heals you for the full damage dealt, not half.",
    flavor:"You've learned to take back everything a fight costs you, not just some of it. Nothing wasted. Nothing left on the table." },
  { id:"abjurer", name:"Abjurer", icon:"🛡️", unlockLv:15,
    desc:"Boss retaliation against you is reduced by 25%, always.",
    flavor:"You've gotten better at bracing before the hit lands, not just after. Some of it still gets through. Less of it, every time." },
  { id:"diviner", name:"Diviner", icon:"🔮", unlockLv:15,
    desc:"+2 to every attack roll, permanently.",
    flavor:"You've started seeing the opening a half-second before it's there. Not luck. Just paying closer attention than most people bother to." },
];

const SPELLS = [
  { id:"arcane_bolt", name:"Arcane Bolt", icon:"🪄", mpCost:0, unlockLv:1, kind:"attack",
    autoHit:false, diceCount:2, diceSides:6, desc:"Free, reliable. No MP cost." },
  { id:"magic_missile", name:"Magic Missile", icon:"✨", mpCost:3, unlockLv:1, kind:"attack",
    autoHit:true, diceCount:3, diceSides:4, flatBonus:3, desc:"Never misses. 3d4+3 damage." },
  { id:"acid_arrow", name:"Melf's Acid Arrow", icon:"🧪", mpCost:5, unlockLv:5, kind:"attack",
    autoHit:false, diceCount:2, diceSides:4, dot:true, dotDice:[1,4], desc:"Hits, then burns for bonus damage next round." },
  { id:"chromatic_orb", name:"Chromatic Orb", icon:"🔮", mpCost:6, unlockLv:10, kind:"attack",
    autoHit:false, diceCount:4, diceSides:6, desc:"Heavy single burst of elemental damage." },
  { id:"vampiric_touch", name:"Vampiric Touch", icon:"🩸", mpCost:7, unlockLv:15, kind:"attack",
    autoHit:false, diceCount:2, diceSides:8, vampiric:true, desc:"Damage that heals you for half." },
  { id:"haste", name:"Haste", icon:"⏱️", mpCost:8, unlockLv:20, kind:"buff", effect:"haste", desc:"Attack twice this round." },
  { id:"stoneskin", name:"Stoneskin", icon:"🗿", mpCost:8, unlockLv:25, kind:"buff", effect:"stoneskin", desc:"Absorbs the next hit a boss lands on you." },
  { id:"fireball", name:"Fireball", icon:"🔥", mpCost:12, unlockLv:30, kind:"attack",
    autoHit:true, diceCount:6, diceSides:6, desc:"Massive damage. Never misses." },
  { id:"meteor_swarm", name:"Meteor Swarm", icon:"☄️", mpCost:16, unlockLv:40, kind:"attack",
    autoHit:true, diceCount:8, diceSides:6, desc:"Never misses. A rain of fire built for Raid bosses." },
  { id:"improved_haste", name:"Improved Haste", icon:"⏩", mpCost:14, unlockLv:50, kind:"buff", effect:"improved_haste", desc:"Attack three times this round." },
  { id:"power_word_wound", name:"Power Word: Wound", icon:"💥", mpCost:20, unlockLv:60, kind:"attack",
    autoHit:true, diceCount:10, diceSides:6, flatBonus:25, desc:"Never misses. Raw magical force, no roll required." },
  { id:"time_stop", name:"Time Stop", icon:"⌛", mpCost:26, unlockLv:70, kind:"buff", effect:"time_stop", desc:"Attack four times before time resumes. The ultimate spell." },
  { id:"sunfire", name:"Sunfire", icon:"🌞", mpCost:22, unlockLv:80, kind:"attack",
    autoHit:true, diceCount:12, diceSides:6, vampiric:true, desc:"Never misses. Devastating light, and it mends you a little too." },
  { id:"wish", name:"Wish", icon:"🌠", mpCost:35, unlockLv:90, kind:"attack",
    autoHit:true, diceCount:16, diceSides:6, flatBonus:20, fullHeal:true, desc:"Never misses. The biggest hit you have — and it costs you nothing in HP to cast it." },
];

const ENEMIES = [
  { id:"wraith", name:"Scroll Wraith", intro:"A Scroll Wraith flickers into being, feeding on wasted minutes.", hpMod:1 },
  { id:"imp", name:"Notification Imp", intro:"A Notification Imp buzzes at the edge of your vision — all noise, no substance.", hpMod:0.85 },
  { id:"serpent", name:"Feed Serpent", intro:"A Feed Serpent uncoils from an endless scroll, hungry for your attention.", hpMod:1.15 },
  { id:"specter", name:"Doubt Specter", intro:"A Doubt Specter murmurs that you should just check one more thing.", hpMod:1 },
];

const BOSSES = [
  { id:"endless_scroll", name:"The Endless Scroll", minLv:1,
    intro:"The Endless Scroll unfurls before you — everything you were trying to avoid, given a shape.",
    hpMult:4.2, phaseLines:["It thins at the edges, but keeps trying to regenerate.", "Down to its last threads. It's losing its grip."],
    ability:{ type:"summon", name:"Fresh Distraction", icon:"📜", hpFrac:0.12, line:"The scroll unravels further, spawning a fresh distraction to slow you down." } },
  { id:"notif_king", name:"The Notification King", minLv:1,
    intro:"The Notification King rises, crowned in a hundred unread badges.",
    hpMult:4.5, phaseLines:["His crown flickers — a few badges finally clear.", "Nearly silent now. Just one left, blinking."],
    ability:{ type:"debuff", stat:"hit", amount:3, rounds:2, line:"A fresh wave of pings scrambles your focus — your next few casts feel harder to land." } },
  { id:"doomscroll_leviathan", name:"The Doomscroll Leviathan", minLv:10,
    intro:"The Doomscroll Leviathan rises from a feed that never bottoms out, coiled from a thousand half-read headlines.",
    hpMult:4.6, phaseLines:["Its coils slacken — the feed is running dry.", "One last loop. It knows it's almost out of scroll."],
    ability:{ type:"heal", frac:0.07, line:"It gorges on another headline, regenerating a portion of its coils." } },
  { id:"multitask_hydra", name:"The Multitasking Hydra", minLv:10,
    intro:"The Multitasking Hydra splits its attention six ways at once, and somehow finishes none of them.",
    hpMult:4.8, phaseLines:["Two heads have gone still, half-finished.", "Only one head keeps darting between tasks — tired, but stubborn."],
    ability:{ type:"summon", name:"Splitting Head", icon:"🐍", hpFrac:0.14, line:"A second head splits off, darting toward you on its own." } },
  { id:"burnout_wraithking", name:"The Burnout Wraith King", minLv:20,
    intro:"The Burnout Wraith King doesn't attack so much as insist you have nothing left to give. You disagree.",
    hpMult:5.0, phaseLines:["His crown of exhaustion dims — you're still standing.", "He's running on fumes now. So were you, once. Not today."],
    ability:{ type:"debuff", stat:"mp", amount:6, rounds:1, line:"He insists you have nothing left to give — some of your Focus drains away." } },
  { id:"perfectionists_mirror", name:"The Perfectionist's Mirror", minLv:20,
    intro:"The Perfectionist's Mirror shows you every version of this that could've gone better. None of them are real.",
    hpMult:5.2, phaseLines:["The glass cracks — the reflection stops looking so certain.", "It's just glass now, catching light instead of doubt."],
    ability:{ type:"heal", frac:0.08, line:"It shows you a 'better' version of this fight, and reflects the difference back into itself." } },
  { id:"procrastination_titan", name:"The Procrastination Titan", minLv:30,
    intro:"The Procrastination Titan moves slowly, but it's been building momentum since long before you noticed it.",
    hpMult:5.5, phaseLines:["It stumbles — momentum was all it had.", "Down to its knees. Starting was always the hard part, for both of you."],
    ability:{ type:"debuff", stat:"hit", amount:4, rounds:2, line:"\"You'll get to it later,\" it murmurs. The thought is more convincing than it should be." } },
  { id:"inbox_devourer", name:"The Inbox Devourer", minLv:30,
    intro:"The Inbox Devourer swells with every unread thread, each one a little louder than the last.",
    hpMult:5.7, phaseLines:["Its swell recedes — a few threads finally closed.", "Nearly hollow now. Almost inbox zero. Almost."],
    ability:{ type:"summon", name:"Unread Thread", icon:"📧", hpFrac:0.13, line:"A new thread pushes to the top, loud and unread, demanding attention of its own." } },
  { id:"overwhelm_colossus", name:"The Overwhelm Colossus", minLv:40,
    intro:"The Overwhelm Colossus is built from everything at once — every task, every ping, stacked into something enormous and loud.",
    hpMult:6.0, phaseLines:["It staggers — turns out 'everything at once' was never one thing.", "One piece left standing. You've been breaking this down the whole time."],
    ability:{ type:"debuff", stat:"hit", amount:4, rounds:2, line:"Everything piles on at once — the noise alone makes it hard to line up your next cast." } },
  { id:"midnight_scroll", name:"The Midnight Scroll", minLv:40,
    intro:"The Midnight Scroll only appears this late, whispering just one more, just one more, until the sky goes pale.",
    hpMult:6.2, phaseLines:["The whisper falters — the sky's already lightening.", "Nearly dawn. It can't survive daybreak, and neither can the excuse."],
    ability:{ type:"heal", frac:0.09, line:"\"Just one more,\" it whispers, and feeds on the hour a little longer." } },
  { id:"relapse_tide", name:"The Relapse Tide", minLv:50,
    intro:"The Relapse Tide rolls in unannounced, carrying pieces of habits you thought you'd already outgrown.",
    hpMult:6.4, phaseLines:["The tide pulls back a little — it doesn't get to keep everything.", "Nearly out to sea. Old habits don't get the last word here."],
    ability:{ type:"summon", name:"Old Habit", icon:"🌊", hpFrac:0.15, line:"An old habit resurfaces in the tide, dragging alongside the current." } },
  { id:"comparison_specter", name:"The Comparison Specter", minLv:50,
    intro:"The Comparison Specter shows you everyone else's Daybreak, dazzling and distracting from your own.",
    hpMult:6.6, phaseLines:["Its projections flicker — other people's timelines were never the point.", "Down to a whisper. Your pace was always going to be the right one."],
    ability:{ type:"debuff", stat:"hit", amount:3, rounds:2, line:"It shows you someone else's pace, someone else's progress — just enough to make you second-guess your next move." } },
  { id:"imposters_mask", name:"The Imposter's Mask", minLv:60,
    intro:"The Imposter's Mask settles over everything you've built, insisting none of it was really earned.",
    hpMult:6.8, phaseLines:["The mask slips — just enough to see what's underneath.", "It can't hold its shape much longer. Neither could the doubt it was made of."],
    ability:{ type:"debuff", stat:"hit", amount:4, rounds:2, line:"It whispers that you got here by luck, not effort — and for a moment, your next cast wavers." } },
  { id:"decision_fog", name:"The Decision Fog", minLv:60,
    intro:"The Decision Fog rolls in thick, spawning a dozen equally-good options that all somehow feel like the wrong one.",
    hpMult:7.0, phaseLines:["The fog thins — one option was always going to be fine.", "Nearly clear now. Turns out most choices weren't as heavy as they felt."],
    ability:{ type:"summon", name:"Extra Option", icon:"❓", hpFrac:0.14, line:"Another option splits off from the fog, just to make the choosing harder." } },
  { id:"executive_golem", name:"The Executive Function Golem", minLv:70,
    intro:"The Executive Function Golem is built entirely of half-started plans, each one propping up the last.",
    hpMult:7.2, phaseLines:["A few half-plans crumble off it — it's lighter now, less sure of its own shape.", "Barely holding together. Most of what made it big was never finished to begin with."],
    ability:{ type:"heal", frac:0.08, line:"It bolts on another half-formed plan, patching itself back together with good intentions." } },
  { id:"rumination_wraith", name:"The Rumination Wraith", minLv:70,
    intro:"The Rumination Wraith loops the same three minutes of the day, over and over, refusing to let them go.",
    hpMult:7.4, phaseLines:["The loop stutters — it can't quite finish replaying that moment again.", "Barely a whisper now. Some minutes just aren't worth keeping on repeat."],
    ability:{ type:"debuff", stat:"mp", amount:7, rounds:1, line:"It drags you back through the same replayed moment — some of your Focus goes with it." } },
  { id:"analysis_colossus", name:"The Analysis Paralysis Colossus", minLv:80,
    intro:"The Analysis Paralysis Colossus considers every possible angle before moving, and so, apparently, must you.",
    hpMult:7.6, phaseLines:["It hesitates mid-motion — turns out not every angle needed considering.", "Barely upright. Overthinking was always heavier than the decision itself."],
    ability:{ type:"debuff", stat:"hit", amount:5, rounds:2, line:"It lays out every possible outcome at once, and your next cast gets lost somewhere in the options." } },
  { id:"shouldhave_specter", name:"The Should-Have Specter", minLv:80,
    intro:"The Should-Have Specter drags a chorus of old regrets behind it, each one demanding equal airtime.",
    hpMult:7.8, phaseLines:["One of the old regrets finally goes quiet — it didn't need saying anymore.", "Down to a murmur. Most of what it carried was already forgiven, it just hadn't noticed."],
    ability:{ type:"summon", name:"Old Regret", icon:"💭", hpFrac:0.15, line:"An old regret peels off from the chorus, insisting on one more turn in the spotlight." } },
  { id:"burnout_undertow", name:"The Burnout Undertow", minLv:90,
    intro:"The Burnout Undertow doesn't announce itself. It just quietly pulls, a little more each day, until pulling is all there is.",
    hpMult:8.0, phaseLines:["The pull weakens — you're swimming against it now, not just holding on.", "Barely a current left. It only ever won by going unnoticed, and you've noticed."],
    ability:{ type:"heal", frac:0.09, line:"It pulls a little more from the quiet hours, refilling itself on what you didn't rest enough to protect." } },
  { id:"final_excuse", name:"The Final Excuse", minLv:90,
    intro:"The Final Excuse is smaller than the others, almost reasonable-sounding. That's what makes it dangerous.",
    hpMult:8.2, phaseLines:["It stumbles over its own reasoning — even it doesn't fully believe this one.", "Nearly out of ways to sound convincing. There's really nothing left to excuse."],
    ability:{ type:"debuff", stat:"hit", amount:4, rounds:2, line:"\"Just this once,\" it offers, reasonable as ever — and just for a moment, it almost sounds right." } },
  { id:"hollow_victory", name:"The Hollow Victory", minLv:100,
    intro:"The Hollow Victory wears the shape of everything you've already won, insisting none of it was ever quite enough.",
    hpMult:9.0, phaseLines:["It flickers — for a second it can't decide what 'enough' was even supposed to mean.", "Barely a shape left. Winning was never going to feel like this one described it."],
    ability:{ type:"summon", name:"Unmet Bar", icon:"📏", hpFrac:0.16, line:"It raises the bar again, just out of reach, just to keep the win from ever landing." } },
  { id:"burnout_colossus", name:"The Burnout Colossus", icon:"🗿", minLv:100, hpMult:5.2,
    intro:"The Burnout Colossus stands where the road ends, built from every 'one more push' you ever mistook for strength.",
    phaseLines:["A crack runs through its chest, and out of it spills something that looks suspiciously like rest.", "It sags. Whatever it was holding up, it no longer has to."],
    ability:{ type:"heal", frac:0.08, line:"It drags a deadline out of thin air and drinks the urgency, mending itself." } },
  { id:"all_or_nothing", name:"The All-or-Nothing Titan", icon:"⚖️", minLv:110, hpMult:5.8,
    intro:"The All-or-Nothing Titan holds a scale with only two pans: perfect, and ruined. Nothing in between has ever fit.",
    phaseLines:["The scale wobbles. A third pan, small and ordinary, has appeared. It says 'good enough'.", "The Titan lowers its scale. It looks almost relieved to be put down."],
    ability:{ type:"debuff", stat:"hit", amount:4, rounds:2, line:"It tells you one missed day ruins everything. Your next strike wavers, believing it for half a breath." } },
];
function pickBossForLevel(level) {
  const bucket = level < 10 ? 1 : Math.floor(level/10) * 10;
  let pool = BOSSES.filter(b => b.minLv === bucket);
  if (!pool.length) pool = BOSSES.filter(b => b.minLv <= level && b.minLv >= 50);
  if (!pool.length) pool = BOSSES.filter(b => b.minLv <= level);
  return pool[hashDay(today() + "-boss") % pool.length];
}

const RECIPES = [
  { id:"health_draught", type:"potion", name:"Health Draught", needs:{"Moonherb":2,"Silver Dust":1}, effect:"Restore 30 HP instantly", icon:"🧪" },
  { id:"focus_elixir", type:"potion", name:"Focus Elixir", needs:{"Starlight Thread":1,"Ember Shard":1}, effect:"+2 bonus damage next Call", icon:"🧪" },
  { id:"greater_health_draught", type:"potion", name:"Greater Health Draught", needs:{"Herbal Extract":1,"Silver Ingot":1}, effect:"Restore 60 HP instantly", icon:"🧪" },
  { id:"refine_herb", type:"refine", name:"Refine Herbal Extract", needs:{"Moonherb":3}, produces:{material:"Herbal Extract", qty:1}, effect:"3 Moonherb → 1 Herbal Extract", icon:"🔥" },
  { id:"refine_silver", type:"refine", name:"Refine Silver Ingot", needs:{"Silver Dust":3}, produces:{material:"Silver Ingot", qty:1}, effect:"3 Silver Dust → 1 Silver Ingot", icon:"🔥" },
  { id:"refine_ember", type:"refine", name:"Refine Ember Core", needs:{"Ember Shard":3}, produces:{material:"Ember Core", qty:1}, effect:"3 Ember Shard → 1 Ember Core", icon:"🔥" },
  { id:"refine_starlight", type:"refine", name:"Refine Starlight Weave", needs:{"Starlight Thread":3}, produces:{material:"Starlight Weave", qty:1}, effect:"3 Starlight Thread → 1 Starlight Weave", icon:"🔥" },
  { id:"refine_gel", type:"refine", name:"Refine Gel Solvent", needs:{"Slime Gel":3}, produces:{material:"Gel Solvent", qty:1}, effect:"3 Slime Gel → 1 Gel Solvent", icon:"🔥" },
  { id:"apprentice_staff", type:"equipment", slot:"weapon", name:"Apprentice Staff", needs:{"Ember Shard":2,"Silver Dust":2}, gold:30, effect:"+3 Attack", bonus:{atk:3}, icon:"🪄" },
  { id:"woven_robe", type:"equipment", slot:"armor", name:"Woven Robe", needs:{"Slime Gel":3,"Starlight Thread":1}, gold:25, effect:"+15 Max HP", bonus:{hp:15}, icon:"🛡️" },
  { id:"lucky_charm", type:"equipment", slot:"trinket", name:"Lucky Charm", needs:{"Moonherb":1,"Starlight Thread":2}, gold:40, effect:"+Crit chance", bonus:{luck:1}, icon:"💎" },
  { id:"journeyman_staff", type:"equipment", slot:"weapon", name:"Journeyman Staff", needs:{"Ember Core":2,"Silver Ingot":1}, gold:60, requiresCrafted:"apprentice_staff", effect:"+7 Attack", bonus:{atk:7}, icon:"🪄" },
  { id:"enchanted_robe", type:"equipment", slot:"armor", name:"Enchanted Robe", needs:{"Gel Solvent":2,"Starlight Weave":1}, gold:55, requiresCrafted:"woven_robe", effect:"+32 Max HP", bonus:{hp:32}, icon:"🛡️" },
  { id:"radiant_charm", type:"equipment", slot:"trinket", name:"Radiant Charm", needs:{"Silver Ingot":1,"Starlight Weave":2}, gold:70, requiresCrafted:"lucky_charm", effect:"+2 Luck (bigger crit chance)", bonus:{luck:2}, icon:"💎" },
  { id:"masters_staff", type:"equipment", slot:"weapon", name:"Master's Staff", needs:{"Ember Core":3,"Legend Shard":2}, gold:120, requiresCrafted:"journeyman_staff", effect:"+14 Attack", bonus:{atk:14}, icon:"🪄" },
  { id:"guardian_plate", type:"equipment", slot:"armor", name:"Guardian Plate", needs:{"Gel Solvent":3,"Legend Shard":2}, gold:110, requiresCrafted:"enchanted_robe", effect:"+55 Max HP", bonus:{hp:55}, icon:"🛡️" },
  { id:"sovereign_charm", type:"equipment", slot:"trinket", name:"Sovereign Charm", needs:{"Starlight Weave":2,"Legend Shard":2}, gold:130, requiresCrafted:"radiant_charm", effect:"+3 Luck (bigger crit chance)", bonus:{luck:3}, icon:"💎" },
  { id:"archmage_staff", type:"equipment", slot:"weapon", name:"Archmage Staff", needs:{"Ember Core":2,"Legend Shard":4}, gold:200, requiresCrafted:"masters_staff", effect:"+22 Attack", bonus:{atk:22}, icon:"🪄" },
  { id:"aegis_of_the_guild", type:"equipment", slot:"armor", name:"Aegis of the Guild", needs:{"Gel Solvent":2,"Legend Shard":4}, gold:190, requiresCrafted:"guardian_plate", effect:"+90 Max HP", bonus:{hp:90}, icon:"🛡️" },
  { id:"crown_of_daybreak", type:"equipment", slot:"trinket", name:"Crown of Daybreak", needs:{"Starlight Weave":2,"Legend Shard":4}, gold:210, requiresCrafted:"sovereign_charm", effect:"+5 Luck (bigger crit chance)", bonus:{luck:5}, icon:"💎" },
  { id:"echostaff", type:"equipment", slot:"weapon", name:"Echostaff", needs:{"Echo Shard":3,"Ember Core":2}, gold:300, requiresCrafted:"archmage_staff", effect:"+32 Attack, +3 INT", bonus:{atk:32}, abilityBonus:{int:3}, icon:"⚡" },
  { id:"everguard_aegis", type:"equipment", slot:"armor", name:"Everguard Aegis", needs:{"Echo Shard":3,"Gel Solvent":2}, gold:280, requiresCrafted:"aegis_of_the_guild", effect:"+130 Max HP, +3 CON", bonus:{hp:130}, abilityBonus:{con:3}, icon:"🌊" },
  { id:"diadem_of_the_unwritten", type:"equipment", slot:"trinket", name:"Diadem of the Unwritten", needs:{"Echo Shard":3,"Starlight Weave":2}, gold:310, requiresCrafted:"crown_of_daybreak", effect:"+7 Luck, +3 WIS, +2 CHA", bonus:{luck:7}, abilityBonus:{wis:3,cha:2}, icon:"📖" },
  { id:"ring_vigor", type:"equipment", slot:"ring", name:"Ring of Vigor", needs:{"Slime Gel":2,"Silver Dust":1}, gold:20, effect:"+12 Max HP", bonus:{hp:12}, icon:"💍" },
  { id:"ring_precision", type:"equipment", slot:"ring", name:"Ring of Precision", needs:{"Starlight Thread":2,"Moonherb":1}, gold:20, effect:"+2 DEX", bonus:{}, abilityBonus:{dex:2}, icon:"💍" },
  { id:"ring_focus", type:"equipment", slot:"ring", name:"Ring of Focus", needs:{"Ember Shard":2,"Moonherb":1}, gold:20, effect:"+2 INT", bonus:{}, abilityBonus:{int:2}, icon:"💍" },
  { id:"ring_fortune", type:"equipment", slot:"ring", name:"Ring of Fortune", needs:{"Starlight Weave":1,"Silver Ingot":1}, gold:55, effect:"+2 Luck", bonus:{luck:2}, icon:"💍" },
  { id:"amulet_focus", type:"equipment", slot:"amulet", name:"Amulet of Focus", needs:{"Starlight Thread":2,"Ember Shard":1}, gold:25, effect:"+2 INT, +1 WIS", bonus:{}, abilityBonus:{int:2,wis:1}, icon:"🔯" },
  { id:"amulet_greater_focus", type:"equipment", slot:"amulet", name:"Greater Amulet of Focus", needs:{"Starlight Weave":2,"Ember Core":1}, gold:90, requiresCrafted:"amulet_focus", effect:"+4 INT, +2 WIS", bonus:{}, abilityBonus:{int:4,wis:2}, icon:"🔯" },
  { id:"cloak_wanderer", type:"equipment", slot:"cloak", name:"Wanderer's Cloak", needs:{"Slime Gel":2,"Moonherb":1}, gold:25, effect:"+10 Max HP, +1 Luck", bonus:{hp:10,luck:1}, icon:"🧣" },
  { id:"cloak_guardian", type:"equipment", slot:"cloak", name:"Guardian's Cloak", needs:{"Gel Solvent":2,"Herbal Extract":1}, gold:90, requiresCrafted:"cloak_wanderer", effect:"+25 Max HP, +2 CON", bonus:{hp:25}, abilityBonus:{con:2}, icon:"🧣" },
  { id:"emberforged_blade", type:"equipment", slot:"weapon", name:"Emberforged Blade", needs:{"Legend Shard":5,"Echo Shard":5}, gold:400, requiresCrafted:"echostaff", forgeTier:true, effect:"+40 Attack, +4 INT", bonus:{atk:40}, abilityBonus:{int:4}, icon:"🔥" },
  { id:"aegis_eternal", type:"equipment", slot:"armor", name:"Aegis Eternal", needs:{"Legend Shard":5,"Echo Shard":5}, gold:400, requiresCrafted:"everguard_aegis", forgeTier:true, effect:"+160 Max HP, +4 CON", bonus:{hp:160}, abilityBonus:{con:4}, icon:"🔱" },
  { id:"forgemasters_seal", type:"equipment", slot:"trinket", name:"The Forgemaster's Seal", needs:{"Legend Shard":6,"Echo Shard":6}, gold:500, requiresCrafted:"diadem_of_the_unwritten", forgeTier:true, effect:"+9 Luck, +4 WIS, +3 CHA — Raids cost 1 less Focus", bonus:{luck:9}, abilityBonus:{wis:4,cha:3}, icon:"⚒️" },
  { id:"undying_ember", type:"equipment", slot:"weapon", name:"The Undying Ember", needs:{"Ascendant Core":4,"Legend Shard":4,"Echo Shard":4}, gold:650, requiresCrafted:"emberforged_blade", ascendantTier:true, effect:"+55 Attack, +5 INT", bonus:{atk:55}, abilityBonus:{int:5}, icon:"🌠" },
  { id:"the_unbreaking", type:"equipment", slot:"armor", name:"The Unbreaking", needs:{"Ascendant Core":4,"Legend Shard":4,"Echo Shard":4}, gold:650, requiresCrafted:"aegis_eternal", ascendantTier:true, effect:"+200 Max HP, +5 CON", bonus:{hp:200}, abilityBonus:{con:5}, icon:"🌌" },
  { id:"endless_circuit", type:"equipment", slot:"trinket", name:"The Endless Circuit", needs:{"Ascendant Core":5,"Legend Shard":5,"Echo Shard":5}, gold:750, requiresCrafted:"forgemasters_seal", ascendantTier:true, effect:"+12 Luck, +5 WIS, +4 CHA — Expeditions cost 1 less Focus", bonus:{luck:12}, abilityBonus:{wis:5,cha:4}, icon:"♾️" },
  { id:"dragons_eye", type:"equipment", slot:"trinket", name:"Dragon's Eye", needs:{"Dragon Scale":3}, gold:400, dragonTier:true, effect:"+10 Luck, +5 STR, +5 INT", bonus:{luck:10}, abilityBonus:{str:5,int:5}, icon:"🐉" },
];

const QUEST_CHAINS = [
  { id:"chain_light", title:"First Light", icon:"🌅", steps:[
      { desc:"Answer 3 Calls", goal:3, track:"totalCheckIns", reward:{gold:20,xp:15} },
      { desc:"Reach a 5-day streak", goal:5, track:"streak", reward:{gold:30,xp:25} },
      { desc:"Craft your first item", goal:1, track:"craftCount", reward:{gold:35,xp:30} },
  ]},
  { id:"chain_market", title:"Market Row Regular", icon:"🏪", steps:[
      { desc:"Visit 2 different locations in one day", goal:2, track:"locationsToday", reward:{gold:20,xp:0} },
      { desc:"Gather 5 Moonherb", goal:5, track:"mat:Moonherb", reward:{gold:25,xp:20} },
      { desc:"Refine your first material", goal:1, track:"refineCount", reward:{gold:35,xp:30} },
  ]},
  { id:"chain_guild", title:"Guild Hall Regular", icon:"🏛️", steps:[
      { desc:"Complete 3 Guild Days", goal:3, track:"guildDays", reward:{gold:35,xp:30} },
      { desc:"Reach Level 5", goal:5, track:"level", reward:{gold:40,xp:0} },
      { desc:"Defeat a Boss", goal:1, track:"bossesDefeated", reward:{gold:60,xp:50} },
  ]},
];

const MILESTONE_QUESTS = [
  { id:"q_fullmoon", name:"The Full Moon", desc:"Answer 25 Calls total", goal:25, track:"totalCheckIns", reward:{gold:100,xp:80} },
  { id:"q_bonded", name:"Bonded", desc:"Fully bond with any companion", goal:1, track:"maxBond", reward:{gold:50,xp:40} },
  { id:"q_lv20", name:"Seasoned Mage", desc:"Reach Level 20", goal:20, track:"level", reward:{gold:150,xp:0} },
  { id:"q_calls100", name:"Century of Calls", desc:"Answer 100 Calls total", goal:100, track:"totalCheckIns", reward:{gold:200,xp:150} },
  { id:"q_streak30", name:"Unbroken", desc:"Reach a 30-day streak", goal:30, track:"streak", reward:{gold:180,xp:140} },
  { id:"q_lv35", name:"Veteran of Daybreak", desc:"Reach Level 35", goal:35, track:"level", reward:{gold:280,xp:0} },
  { id:"q_bosses10", name:"Boss Slayer", desc:"Defeat 10 bosses", goal:10, track:"bossesDefeated", reward:{gold:250,xp:200} },
  { id:"q_calls250", name:"The Long Habit", desc:"Answer 250 Calls total", goal:250, track:"totalCheckIns", reward:{gold:350,xp:280} },
  { id:"q_lv50", name:"Living Legend", desc:"Reach Level 50", goal:50, track:"level", reward:{gold:500,xp:0} },
  { id:"q_bosses25", name:"Colossus Slayer", desc:"Defeat 25 bosses", goal:25, track:"bossesDefeated", reward:{gold:450,xp:350} },
  { id:"q_lv60", name:"Beyond Daybreak", desc:"Reach Level 60", goal:60, track:"level", reward:{gold:650,xp:0} },
  { id:"q_lv70", name:"The Unwritten Legend", desc:"Reach Level 70", goal:70, track:"level", reward:{gold:900,xp:0} },
];

const TASK_POOL = [
  { id:"t_calls2", desc:"Answer 2 Calls today", goal:2, calc: () => todayLog().count, reward:{gold:8,xp:6} },
  { id:"t_roam2", desc:"Visit 2 different locations today", goal:2, calc: () => questValue("locationsToday"), reward:{gold:8,xp:0} },
  { id:"t_make1", desc:"Craft or refine 1 item today", goal:1, calc: () => (state.dailyLog.crafted||0) + (state.dailyLog.refined||0), reward:{gold:10,xp:8} },
  { id:"t_potion1", desc:"Use a potion today", goal:1, calc: () => state.dailyLog.potionsUsed||0, reward:{gold:6,xp:6} },
  { id:"t_material3", desc:"Gather 3 materials today", goal:3, calc: () => state.dailyLog.materialsGathered||0, reward:{gold:9,xp:5} },
];

const DAY_QUESTS = [
  { id:"dq_lost_charm", title:"Eliz's Missing Piece", giver:"eliz", icon:"❤️",
    intro:'"I had exactly one Starlight Thread and now I don\'t. It has to be somewhere near the lake. Will you look?"',
    type:"fetch", track:"mat:Starlight Thread", goal:1,
    complete:"You spot a glint by the shore and scoop it up. Eliz counts it twice before she believes it's really back.",
    reward:{gold:15,xp:12} },
  { id:"dq_zaki_practice", title:"Zaki Needs a Testimonial", giver:"zaki", icon:"🔨",
    intro:'"I\'m building a pitch and I need proof people actually use this stuff. Answer one Call today so I\'ve got a real example?"',
    type:"fetch", track:"totalCheckInsToday", goal:1,
    complete:'"Perfect," he says, already typing notes. "You\'re basically my star client."',
    reward:{gold:10,xp:15} },
  { id:"dq_soel_nap", title:"Soel's Sunny Spot", giver:"soel", icon:"🐱",
    intro:"He wants his favorite napping spot — the Watchtower — visited and cleared of dust.",
    type:"fetch", track:"visit:watchtower", goal:1,
    complete:"Soel curls up there, one slow blink of thanks.",
    reward:{gold:10,xp:10} },
  { id:"dq_mez_song", title:"Mezstorm's Missing Verse", giver:"mezstorm", icon:"✨",
    intro:'"I need quiet to finish this verse. Rest today instead of grinding?"',
    type:"fetch", track:"restToday", goal:1,
    complete:"She hums the finished line back to you. It's about you, a little.",
    reward:{gold:12,xp:12} },
  { id:"dq_senedra_map", title:"Senedra's Supply Run", giver:"senedra", icon:"⭐",
    intro:'"I\'ve got deliveries stacked up and no time to make two trips. Check two spots for me?"',
    type:"fetch", track:"locationsToday", goal:2,
    complete:'"Efficient," she says, already sorting through what you found. "Wish everyone moved this fast."',
    reward:{gold:14,xp:10} },
  { id:"dq_aisyah_debt", title:"Aisyah's Market Debt", giver:"aisyah", icon:"⚔️",
    intro:'"Ugh, I owe the fruit stall 15 gold. Spot me? I\'m good for it."',
    type:"choice",
    options:[
      { label:"Lend her the gold (-15g)", effect:{gold:-15,xp:12}, result:'She grins. "Knew I could count on you."' },
      { label:"Tell her to handle it", effect:{xp:6}, result:'She laughs. "Fair enough. I\'ll figure it out."' },
    ]},
  { id:"dq_joel_choice", title:"Joel's Question", giver:"joel", icon:"🛡️",
    intro:'"Rough day or good one — talk about it, or just fight something?"',
    type:"choice",
    options:[
      { label:"Talk it out", effect:{xp:15}, result:'"Thanks for telling me. I\'ve got you."' },
      { label:"Just fight something", effect:{gold:15}, result:'"Say no more." He tosses you a potion worth of coin.' },
    ]},
];

const STORY_CHAPTERS = [
  { id:"ch1", title:"The First Ember", icon:"🔥", unlockLv:1,
    pages:[
      "Legends wasn't always a guild for keeping people afloat. It started smaller — a firelit table, five chairs, and a promise: whatever comes for you, we come too.",
      "You remember the day Joel put a Focus Charge in your hand and said, \"This one's yours now.\" You didn't know yet what it would hold back.",
      "The Scroll Wraiths were already here then, thin as smoke, easy to ignore. They're patient. They wait for tired hands.",
      "But so does the guild. And the guild doesn't blink first.",
    ], reward:{gold:10,xp:10} },
  { id:"ch2", title:"Cracks in the Feed", icon:"📜", unlockLv:3,
    pages:[
      "Mezstorm noticed it first — a hum under the market noise, low and constant, like something scrolling that never stops.",
      "\"It's getting louder,\" she said. \"Not because it's stronger. Because we're listening for it now.\"",
      "That's the trick of a Scroll Wraith: it doesn't grow until you feed it. Every ignored Call is a scrap it gets to keep.",
      "You started answering more Calls that week — not because you had to, but because you finally understood what you were choosing between.",
    ], reward:{gold:14,xp:12} },
  { id:"ch3", title:"The Wraith That Doesn't Sleep", icon:"👻", unlockLv:5,
    pages:[
      "Aisyah found the Sunken Ruins first, half by accident, chasing a merchant who owed her coin.",
      "\"There's something old down here,\" she said when she came back. \"Not dangerous. Just... tired. Like it forgot why it was still going.\"",
      "You went to see for yourself. The Ruins were quiet in a way the rest of the map wasn't — no wraiths, no noise, just dust settling on something that used to matter.",
      "Aisyah didn't say it, but you both knew: that's what waits for anything left unanswered long enough. You left with a little more Moonherb, and a little more resolve.",
    ], reward:{gold:16,xp:14} },
  { id:"ch4", title:"Watchtower Vigil", icon:"⛰️", unlockLv:7,
    pages:[
      "Zaki dragged a folding chair and a half-charged phone up the Watchtower stairs and refused to explain why until you'd climbed all of them with him.",
      "\"Highest point on the map,\" he said, out of breath. \"Best light too. But mostly — nothing reaches you up here. Not even the noise.\"",
      "You stood there a while, the whole guild's little world laid out below — Market Row, the Fountain, the Lake catching the last of the light.",
      "It occurred to you that this was the first time in weeks you'd stood still on purpose. Zaki grinned like he'd planned that part too, phone forgotten in his pocket.",
    ], reward:{gold:18,xp:16} },
  { id:"ch5", title:"The Notification King's Shadow", icon:"👑", unlockLv:9,
    pages:[
      "Word reached the guild hall before you did: something crowned in badges was gathering strength near the old signal towers.",
      "\"He feeds on the ping before the message,\" Mezstorm said. \"The dread of checking, more than what's actually there.\"",
      "Joel offered to face him alongside you. Aisyah offered gold for information instead — hire it out, keep your energy for yourself.",
      "Both are good instincts. The guild's never been about doing it alone, but it's not about never trusting yourself either. What feels right, this time?",
    ], choice:{
      options:[
        { label:"Face him together with Joel", effect:{gold:20,xp:20}, result:"You and Joel answer the call side by side. The Notification King's crown flickers — smaller now, watched instead of feared." },
        { label:"Send Aisyah to scout it out first", effect:{gold:35,xp:8}, result:"Aisyah comes back with coin and a plan. \"Knowledge first,\" she says. \"Then you swing.\"" },
      ]} },
  { id:"ch6", title:"What the Chest Remembered", icon:"📦", unlockLv:11,
    pages:[
      "Whatever you decided about that sealed chest, weeks back, it changed something small and lasting — the kind of thing only the guild notices.",
      "Aisyah still brings it up sometimes, unprompted, like it proved something she already suspected about you.",
      "Legends keeps its memory that way. Not in trophies. In the way people talk about you when you're not in the room.",
      "You're starting to like what they'd say.",
    ], reward:{gold:20,xp:20} },
  { id:"ch7", title:"Frostpeak, Clear Sky", icon:"❄️", unlockLv:13,
    pages:[
      "The climb to Frostpeak Summit is longer than it looks from the Watchtower. Senedra came along on a rare day off, no pager, no kit, just her.",
      "\"Still worth it,\" she said, unbothered by the empty-handed climb, already scanning the horizon out of habit anyway.",
      "You found yourself agreeing. Some places aren't about what you find. They're about what gets quiet in you once you're standing there.",
      "Starlight Thread grows only this high, brittle and rare. You gathered a little, mostly as an excuse to stay a while longer.",
    ], reward:{gold:22,xp:22} },
  { id:"ch8", title:"Daybreak", icon:"🌅", unlockLv:16,
    pages:[
      "There's no final wraith to slay. That was never really the shape of this story.",
      "The guild hall looks the same as it always has — Joel by the door, Aisyah counting coin she'll spend by evening, Mezstorm humming something new, Soel claiming the warmest spot without asking.",
      "What's different is you. Quieter mornings. Fewer scrolls you didn't mean to fall into. A streak that means something because you kept choosing it, not because you had to.",
      "Daybreak was never a place you'd arrive at once and stay. It's just what it's called every time you answer the Call instead of the feed. Which, lately, is most days.",
    ], reward:{gold:40,xp:40} },
  { id:"ch9", title:"The Causeway Between", icon:"🌉", unlockLv:15,
    pages:[
      "The Silver Causeway is older than anyone currently in the guild, but it still holds every time you cross it — which feels, lately, like a decent metaphor for a lot of things.",
      "Joel's waited at the far end more times than he'll admit. \"Habit,\" he calls it, like it's nothing. It's not nothing.",
      "You ask him once why he never gets tired of it. He just shrugs. \"You always show up eventually. Waiting's easy when you know that.\"",
      "You don't have a clever answer for that. You just cross the bridge a little steadier than you did the last time.",
    ], reward:{gold:20,xp:18} },
  { id:"ch10", title:"What the Canyon Burns Away", icon:"🌋", unlockLv:20,
    pages:[
      "Emberfall Canyon runs hot enough to make you sweat just standing at the rim, though nothing here has actually caught fire in years.",
      "Zaki's convinced this place would make incredible footage for the cafe's page. He never brings the gear. He just talks about it, happily, the whole walk down.",
      "\"You seem lighter today,\" he says, not really about the walk. You know what he means.",
      "Some fires burn things down. This one just seems to burn off whatever was slowing you down to begin with.",
    ], reward:{gold:24,xp:20} },
  { id:"ch11", title:"The Hollow Archive's Quiet", icon:"📚", unlockLv:25,
    pages:[
      "Shelves of half-finished books line the Hollow Archive, and somehow none of them make you feel bad about your own unfinished things.",
      "Mezstorm's here often, scribbling verses she'll abandon halfway. \"Not everything needs finishing,\" she says. \"Some things just need starting enough times.\"",
      "You browse a shelf of old guild records — decades of half-logged Calls, streaks broken and rebuilt, nothing that reads like failure so much as just... continuing.",
      "You leave with one of Mezstorm's verses stuck in your head and the quiet certainty that unfinished isn't the same as unworthy.",
    ], reward:{gold:28,xp:24} },
  { id:"ch12", title:"Leaning Into the Wind", icon:"🌩️", unlockLv:30,
    pages:[
      "Stormwatch Cliffs earn their name honestly — the wind here doesn't ask permission.",
      "Aisyah stands right at the edge, arms out, daring the gusts to actually knock her down. They never quite manage it.",
      "\"Come on,\" she calls back. \"You can't out-plan a storm. You just have to be in it.\"",
      "Some days call for careful footing. Some days, apparently, call for leaning all the way in. Which kind is today?",
    ], choice:{
      options:[
        { label:"Lean into the wind with her", effect:{gold:15,xp:30}, result:"You do. It's terrifying and a little bit perfect. Aisyah whoops like you've just won something." },
        { label:"Hang back and let the storm pass", effect:{gold:35,xp:10}, result:"You wait it out instead, and she doesn't push. \"Your storm, your call,\" she says, settling in beside you." },
      ]} },
  { id:"ch13", title:"Glass and Reflection", icon:"🏜️", unlockLv:35,
    pages:[
      "The Glass Desert catches the light strangely — every dune throws back a warped, glinting version of whoever's standing on it.",
      "Senedra studies her own reflection longer than usual, the way she probably double-checks an address before a long delivery.",
      "You catch your own reflection in a shard — tired, but recognizably yourself. Not the flattering kind of tired. The honest kind.",
      "It occurs to you that most of this map has been some version of that: not flattering, just honest, and somehow still worth showing up for.",
    ], reward:{gold:30,xp:26} },
  { id:"ch14", title:"The In-Between Place", icon:"🌆", unlockLv:40,
    pages:[
      "Duskmere Hollow never quite finishes setting — the light stays gold and low, permanently caught between day and dark.",
      "Eliz loves it here specifically because nothing has to be decided yet. \"It's not day or night,\" she explains solemnly. \"It's just... resting.\"",
      "You sit with her a while, doing nothing in particular, which used to feel like failing and now mostly just feels like Tuesday.",
      "Some places exist just to hold the pause. Turns out you needed one of those more than you'd admit.",
    ], reward:{gold:34,xp:30} },
  { id:"ch15", title:"What Blooms Anyway", icon:"🌌", unlockLv:45,
    pages:[
      "The Rift Gardens grow in patterns that shouldn't work — colors and shapes clashing wildly, blooming regardless.",
      "Soel vanishes into the tallest stalks and reappears somewhere entirely different, insufferably smug about it, like the garden exists solely for his convenience.",
      "You think about how little sense some of your good days make from the outside — how they don't follow any tidy order either, and bloom anyway.",
      "The garden doesn't need permission to be beautiful in a strange shape. Neither, it turns out, do you.",
    ], reward:{gold:38,xp:34} },
  { id:"ch16", title:"The Second Daybreak", icon:"🌅", unlockLv:50,
    pages:[
      "Daybreak Spire is the highest point on the whole map, built — the old records say — from nothing but every Call anyone in the guild ever answered.",
      "The whole party's here when you reach the top: Joel, Aisyah, Mezstorm, Eliz, Senedra, Zaki, Soel curled smugly somewhere warm. Nobody looks surprised you made it.",
      "You'd think there'd be more ceremony to it. There isn't. Just familiar faces, ordinary light, and the quiet, solid feeling of having kept showing up.",
      "Turns out Daybreak was never a single sunrise. It's just what it's called, every time. This one included.",
    ], reward:{gold:60,xp:60} },
  { id:"ch17", title:"The Tide Comes Back", icon:"🌊", unlockLv:55,
    pages:[
      "You thought Daybreak Spire was the end of something. Turns out it was just a good place to catch your breath.",
      "Evertide Shore doesn't ask you to arrive anywhere new. It just asks you to keep showing up, the way the tide does.",
      "Joel doesn't seem surprised you're still going. \"Didn't think you'd stop,\" he says. \"You never really do.\"",
      "Some stories end at the mountaintop. Yours, apparently, just keeps circling back to the water.",
    ], reward:{gold:70,xp:65} },
  { id:"ch18", title:"Steady Gears", icon:"⚙️", unlockLv:60,
    pages:[
      "The Clockwork Quarter runs on nothing but rhythm — no single gear matters more than the turning itself.",
      "Mezstorm's found a new verse here, one that doesn't resolve so much as loop, comfortably, on purpose.",
      "You realize most of what's carried you this far wasn't any one big moment. It was just the turning. Day after day, gear after gear.",
      "Nobody throws a parade for consistency. But here, in the Quarter, it's the only thing anyone's actually celebrating.",
    ], reward:{gold:75,xp:70} },
  { id:"ch19", title:"Windrest", icon:"🍃", unlockLv:65,
    pages:[
      "Windrest Terraces climb higher than anywhere else on the map, but somehow feel like the softest place you've been.",
      "Eliz meets you on the top terrace, unsurprised, like she'd been saving you a seat the whole time.",
      "\"Tired legends only,\" she reminds you, patting the ground beside her. You sit. You qualify.",
      "It's a strange kind of victory, being tired from good things instead of bad ones. You could get used to this kind.",
    ], reward:{gold:80,xp:75} },
  { id:"ch20", title:"The Unwritten Chapter", icon:"📖", unlockLv:70,
    pages:[
      "This far out, even the map admits it doesn't know what's next. The edges just go soft, uncharted, waiting.",
      "The whole guild's gathered again — not for an ending this time, just because you asked, and they came, the way they always do.",
      "Senedra hands you a blank page instead of her usual quick assessment. \"Your turn to call it,\" she says, entirely serious for once.",
      "You don't know what the next chapter says yet. Nobody does. But you pick up the pen anyway, because that's always been the actual trick — not finishing the story, just staying in it.",
    ], reward:{gold:120,xp:120} },
  { id:"ch21", title:"Half-Finished Melodies", icon:"🎶", unlockLv:3,
    pages:[
      "Mezstorm's corner of the guild hall looks like chaos until you realize every scrap of paper is numbered, in order, by a system only she understands.",
      "\"Most of these never get finished,\" she admits, not sounding bothered by it. \"Some songs are just for the writing, not the performing.\"",
      "You ask if that ever feels like a waste. She looks genuinely confused by the question. \"It's practice. Practice isn't wasted, it's just quiet.\"",
      "You think about that walking back — how much of what you do here isn't a finished song either. Just practice. Just quiet, useful practice.",
    ], reward:{gold:12,xp:10} },
  { id:"ch22", title:"What She Keeps", icon:"🗝️", unlockLv:7,
    pages:[
      "Senedra's hideout is a nook barely big enough for two people, stocked half with spare supplies and half with things that don't obviously belong together.",
      "She hands you a battered old keychain. \"Basically worthless,\" she says, daring you to disagree. You don't.",
      "Her filing system, you realize, isn't really about the objects — it's about deciding something mattered enough to keep, back when she didn't have much room to keep anything.",
      "You still have the keychain, weeks later. Turns out she was right about it mattering. Just not for the reason she first gave you.",
    ], reward:{gold:14,xp:12} },
  { id:"ch23", title:"Your Own Handwriting", icon:"📗", unlockLv:18,
    pages:[
      "The Quiet Stacks hold years of old guild training logs, stacked loosely by whoever last needed the shelf space.",
      "You find your own first entry by accident — cramped handwriting, a Focus count of exactly one, and a note that just says \"tired but did it.\"",
      "It's strange, meeting your own beginning like a stranger. Rougher. Less sure. Recognizably still you.",
      "You almost write something back to that version of yourself. Instead you just close the book gently, and let the log speak for itself.",
    ], reward:{gold:20,xp:18} },
  { id:"ch24", title:"The Hollow's Quiet Cousin", icon:"🌿", unlockLv:28,
    pages:[
      "Fernlight Hollow doesn't get much traffic — most of the guild prefers louder places to prove something in.",
      "Soel's clearly found it before you, curled in a fern patch like he's been coming here for years.",
      "You sit down next to him. He doesn't move away, which from Soel counts as an invitation.",
      "Nothing happens for a while. That turns out to be exactly what you needed to happen.",
    ], reward:{gold:28,xp:24} },
  { id:"ch25", title:"What the Waypost Holds", icon:"🛤️", unlockLv:38,
    pages:[
      "The Waypost is a modest little shelter, clearly built and rebuilt by dozens of hands over the years.",
      "You find a small stash of supplies tucked in the corner — no note, but you recognize Joel's habit of leaving things for people he'll never meet.",
      "You add something of your own before you go. Not because anyone asked. Just because that's what the Waypost is for.",
      "It occurs to you that most of the guild's kindness works exactly like this — quiet, unclaimed, and passed forward anyway.",
    ], reward:{gold:34,xp:30} },
  { id:"ch26", title:"The Last Rise", icon:"⛰️", unlockLv:48,
    pages:[
      "The climb to Daybreak Spire gets steep right at the end, steep enough that even Zaki stops narrating it for once.",
      "Nobody talks much on this stretch. Not from exhaustion — more like everyone's saving something for the top.",
      "You look back at the whole map stretched out behind you: the Forest, the Market, the Ruins, the Cliffs, all of it smaller from up here.",
      "It's a strange kind of proud, seeing how far back the path goes. You turn back around and keep climbing.",
    ], reward:{gold:40,xp:36} },
  { id:"ch27", title:"Three Houses, One Family", icon:"🏠", unlockLv:10,
    pages:[
      "It comes up sideways, the way these things always do — Mezstorm mentions, half-joking, that she's the only one of the three of you still \"unclaimed,\" and Aisyah nearly chokes on her tea defending herself. San's got her steady thing in Joel. Aisyah's got a husband of her own, even if he's currently a very long way from here. Growing up, none of you even shared the same house at the same time — three sisters, three different roofs, spaced out by years and, later, by an ocean or two.",
      "\"Do you miss him?\" San asks Aisyah later, quieter, meaning it. Aisyah considers the question like she's actually going to answer it honestly instead of deflecting. \"Every day,\" she admits. \"But we make it work. Guess it runs in the family — Mom and Dad still haven't lived in the same house in years, and they're still just as married as ever.\" She says it like a fact, not a complaint. You're starting to think that might be exactly the point.",
    ], reward:{gold:35,xp:30} },
];

const STRONGHOLD_STAGES = [
  { id:"sh1", title:"The Old Tower", icon:"🗼", unlockLv:12,
    pages:[
      "There's a tower on the edge of guild territory — half-collapsed, ivy-thick, abandoned long before anyone currently in the guild was born.",
      "Aisyah dares you to claim it. \"Free real estate,\" she says, like that settles everything.",
      "You climb to the top floor anyway, mostly out of curiosity. The view is better than it has any right to be.",
      "By the time you climb back down, you've already started planning where the bookshelves go. Some decisions make themselves.",
    ], reward:{gold:40,xp:35} },
  { id:"sh2", title:"A Rival's Claim", icon:"⚔️", unlockLv:20,
    pages:[
      "A traveling mage arrives at the tower's door, unimpressed, insisting the tower was promised to her guild years ago.",
      "She's not wrong, exactly. The paperwork is real. It's just also thirty years old and nobody's touched it since.",
      "Joel offers to handle it quietly — guild contacts, a fair settlement. Mezstorm just wants to duel her for it, mostly for the drama.",
      "Either way, the tower's future gets decided today.",
    ], choice:{
      options:[
        { label:"Let Joel negotiate a settlement", effect:{gold:60,xp:20}, result:"Joel handles it in an afternoon, calm as ever. The rival mage leaves with coin and no hard feelings." },
        { label:"Let Mezstorm duel for it", effect:{gold:20,xp:60}, result:"Mezstorm wins in three moves, mostly on style. The rival mage leaves impressed despite herself." },
      ]} },
  { id:"sh3", title:"First Apprentice", icon:"📚", unlockLv:30,
    pages:[
      "A kid shows up at the tower gate, maybe fifteen, insisting she's ready to learn \"real magic\" immediately.",
      "She is not ready. You tell her so. She stays anyway, sitting on the front step until you give in.",
      "Eliz adores her instantly. Senedra is convinced she's secretly a spy. Neither is true, probably.",
      "It's strange, having someone else's whole future partly in your hands now. You start taking the lessons more seriously than you expected to.",
    ], reward:{gold:70,xp:60} },
  { id:"sh4", title:"What the Tower Remembers", icon:"🌀", unlockLv:40,
    pages:[
      "Something old wakes up in the tower's lowest floor — a leftover ward, or a leftover grudge, nobody's sure which.",
      "It doesn't attack so much as insist, over and over, that the tower was never really yours to claim.",
      "You spend three straight days answering it back. Not with force. Just with proof: the mended roof, the full shelves, the apprentice asleep in the study.",
      "Eventually it goes quiet. Not defeated, exactly. Just outnumbered by evidence.",
    ], reward:{gold:100,xp:90} },
  { id:"sh5", title:"The Tower's Purpose", icon:"🕯️", unlockLv:50,
    pages:[
      "Your apprentice asks, one evening, what the tower is actually for. You realize you don't have a tidy answer.",
      "It's not a monument. It's not really a fortress either, despite the old stonework.",
      "\"It's just somewhere that's still standing because people kept choosing to keep it standing,\" you tell her, and it sounds truer out loud than you expected.",
      "She writes that down like it's important. Maybe it is.",
    ], reward:{gold:120,xp:110} },
  { id:"sh6", title:"The Warden's Sigil", icon:"🗝️", unlockLv:60,
    pages:[
      "The old rival mage returns, years later, not for the tower this time — just curious what became of it.",
      "She finds a working tower, a trained apprentice, and shelves that are, against all odds, still organized.",
      "\"Fine,\" she admits. \"You actually earned it.\" She leaves behind an old sigil, a tower-warden's mark, passed down through whoever holds a stronghold honestly.",
      "You hang it by the door. Not for show. Just so the tower remembers this part too.",
    ], reward:{gold:200,xp:180}, grantsItem:"tower_wardens_sigil" },
];

const BOUNTY_GEAR = [
  { id:"bounty_ring", slot:"trinket", name:"Hunter's Signet", effect:"+3 Luck, +2 DEX", bonus:{luck:3}, abilityBonus:{dex:2}, icon:"💍" },
  { id:"bounty_cloak", slot:"armor", name:"Bounty Hunter's Cloak", effect:"+45 Max HP, +2 CON", bonus:{hp:45}, abilityBonus:{con:2}, icon:"🧥" },
  { id:"bounty_blade", slot:"weapon", name:"Wraithbane Blade", effect:"+12 Attack, +2 STR", bonus:{atk:12}, abilityBonus:{str:2}, icon:"🗡️" },
  { id:"tower_wardens_sigil", slot:"trinket", name:"Tower-Warden's Sigil", effect:"+4 Luck, +2 WIS — Dungeon Crawls cost 1 less Focus", bonus:{luck:4}, abilityBonus:{wis:2}, icon:"🗝️" },
];
const BOUNTY_GEAR_MILESTONES = [3, 7, 12];

const COMPANION_GEAR = [
  { id:"comp_blade", name:"Companion's Blade", icon:"⚔️", slot:"weapon", dmgBonus:3, hitBonus:0, needs:{"Ember Shard":2,"Silver Dust":1}, gold:25 },
  { id:"comp_greatblade", name:"Companion's Greatblade", icon:"🗡️", slot:"weapon", dmgBonus:9, hitBonus:2, needs:{"Legend Shard":2}, gold:120 },
  { id:"comp_gauntlets", name:"Companion's Gauntlets", icon:"🥊", slot:"gloves", dmgBonus:5, hitBonus:1, needs:{"Ember Core":2,"Silver Ingot":1}, gold:60 },
  { id:"comp_war_gloves", name:"Companion's War Gloves", icon:"🧤", slot:"gloves", dmgBonus:8, hitBonus:3, needs:{"Legend Shard":2}, gold:130 },
  { id:"comp_charm", name:"Companion's Charm", icon:"🍀", slot:"armor", dmgBonus:0, hitBonus:2, needs:{"Starlight Thread":2,"Moonherb":1}, gold:25 },
  { id:"comp_sigil", name:"Companion's Sigil", icon:"🔱", slot:"armor", dmgBonus:4, hitBonus:3, needs:{"Legend Shard":2}, gold:100 },
  { id:"comp_ward", name:"Companion's Ward", icon:"🛡️", slot:"armor", dmgBonus:0, hitBonus:5, needs:{"Echo Shard":2}, gold:140 },
  { id:"comp_trinket_luck", name:"Companion's Lucky Charm", icon:"💎", slot:"trinket", dmgBonus:0, hitBonus:2, needs:{"Moonherb":2,"Silver Dust":1}, gold:30 },
  { id:"comp_trinket_power", name:"Companion's Power Trinket", icon:"💠", slot:"trinket", dmgBonus:6, hitBonus:2, needs:{"Echo Shard":2}, gold:130 },
  { id:"comp_ring_might", name:"Companion's Ring of Might", icon:"💍", slot:"ring", dmgBonus:3, hitBonus:0, needs:{"Ember Shard":2,"Slime Gel":1}, gold:35 },
  { id:"comp_ring_swift", name:"Companion's Ring of Swiftness", icon:"💍", slot:"ring", dmgBonus:0, hitBonus:3, needs:{"Starlight Thread":2,"Silver Dust":1}, gold:35 },
  { id:"comp_amulet_vigor", name:"Companion's Amulet of Vigor", icon:"🔯", slot:"amulet", dmgBonus:4, hitBonus:1, needs:{"Gel Solvent":2,"Herbal Extract":1}, gold:70 },
  { id:"comp_amulet_grand", name:"Grand Companion Amulet", icon:"🔯", slot:"amulet", dmgBonus:7, hitBonus:4, needs:{"Legend Shard":3}, gold:180 },
  { id:"comp_cloak_shadow", name:"Companion's Shadow Cloak", icon:"🧣", slot:"cloak", dmgBonus:1, hitBonus:3, needs:{"Slime Gel":2,"Starlight Thread":1}, gold:45 },
  { id:"comp_cloak_storm", name:"Companion's Storm Cloak", icon:"🧣", slot:"cloak", dmgBonus:5, hitBonus:3, needs:{"Echo Shard":2,"Legend Shard":1}, gold:160 },
];

const FAMILIAR_TRINKETS = [
  { id:"soel_collar", name:"Soel's Collar", icon:"🔔", luckBonus:1, trapBonus:0, needs:{"Starlight Thread":2,"Moonherb":1}, gold:20 },
  { id:"soel_bell", name:"Soel's Silver Bell", icon:"🎐", luckBonus:0, trapBonus:3, needs:{"Silver Ingot":1,"Starlight Weave":1}, gold:50 },
];

const HIT_LIST = [
  { id:"hl_wraith", icon:"🎯", target:"Scroll Wraith", goal:3, reward:{gold:25,xp:20} },
  { id:"hl_imp", icon:"🎯", target:"Notification Imp", goal:2, reward:{gold:20,xp:18} },
  { id:"hl_serpent", icon:"🎯", target:"Feed Serpent", goal:2, reward:{gold:22,xp:20} },
  { id:"hl_specter", icon:"🎯", target:"Doubt Specter", goal:3, reward:{gold:26,xp:22} },
  { id:"hl_wraithling", icon:"🎯", target:"Wraithling", goal:3, reward:{gold:18,xp:14} },
  { id:"hl_gnat", icon:"🎯", target:"Notification Gnat", goal:3, reward:{gold:18,xp:14} },
  { id:"hl_anymix", icon:"🎯", target:"any", goal:5, reward:{gold:30,xp:25} },
];

const SELL_PRICES = {
  "Moonherb":2, "Silver Dust":2, "Ember Shard":2, "Starlight Thread":2, "Slime Gel":2,
  "Herbal Extract":5, "Silver Ingot":5, "Ember Core":5, "Starlight Weave":5, "Gel Solvent":5,
};
const POTION_SELL = { health_draught:5, focus_elixir:6, greater_health_draught:10 };

const MIMI_STOCK = [
  { id:"health_draught", price:15 },
  { id:"focus_elixir", price:18 },
  { id:"greater_health_draught", price:35 },
];
const AISY_STOCK = [
  { id:"comp_blade", price:45 },
  { id:"comp_gauntlets", price:110 },
  { id:"comp_charm", price:45 },
  { id:"comp_trinket_luck", price:55 },
  { id:"comp_ring_might", price:65 },
  { id:"comp_ring_swift", price:65 },
  { id:"comp_amulet_vigor", price:130 },
  { id:"comp_cloak_shadow", price:85 },
];

const WEEKLY_TASK = { desc:"Answer 10 Calls this week", goal:10, reward:{gold:80,xp:60} };

const BOUNTY_POOL = [
  { id:"b_skirmish2", icon:"⚔️", desc:"Defeat 2 wandering monsters today", goal:2, calc: () => state.dailyLog.skirmishToday||0, reward:{gold:14,xp:10} },
  { id:"b_rest1", icon:"🌙", desc:"Rest at least once today", goal:1, calc: () => state.dailyLog.restToday||0, reward:{gold:10,xp:8} },
  { id:"b_calls3", icon:"🪄", desc:"Answer 3 Calls today", goal:3, calc: () => todayLog().count, reward:{gold:12,xp:10} },
  { id:"b_explore3", icon:"🧭", desc:"Visit 3 different locations today", goal:3, calc: () => questValue("locationsToday"), reward:{gold:12,xp:0} },
];

const BOND_COOLDOWN_MS = 4 * 60 * 60 * 1000;
const BOND_ACTIVITIES = {
  joel: { label:"Go on a Date", icon:"💛", lines:[
    "You and Joel slip away for a quiet dinner, just the two of you, no guild business allowed.",
    "He takes you somewhere new this time — nothing fancy, just good, and entirely his idea for once.",
    "Halfway through the evening he just reaches for your hand, no reason needed.",
    "You end up talking for hours about nothing important. It's the best kind of evening.",
  ]},
  aisyah: { label:"Hang Out", icon:"🛍️", lines:[
    "You and Aisyah wander the market with no actual shopping list, which is somehow the whole point.",
    "She talks your ear off about her latest scheme. You let her. It's kind of the best part of your week.",
    "You end up splitting a ridiculous snack neither of you needed, arguing about nothing in particular.",
    "She drags you to look at a stall \"just for fun,\" then somehow talks the vendor down anyway.",
  ]},
  mezstorm: { label:"Watch Her Play", icon:"🎵", lines:[
    "You sit in on one of Mezstorm's practice sessions, no audience pressure, just her and the half-finished songs.",
    "She plays you something new, still rough at the edges. You tell her it's good. You mean it.",
    "Halfway through a song she stops, laughs at herself, and starts over. You wouldn't want it any other way.",
    "She hands you a spare instrument and insists you \"just try,\" badly, together.",
  ]},
  eliz: { label:"Spend Time Together", icon:"❤️", lines:[
    "You sit with Eliz while she sorts something into careful little piles, content just to be nearby.",
    "She shows you her latest project in careful, precise detail. You listen to all of it.",
    "Neither of you says much. It's the comfortable kind of quiet.",
    "She teaches you the exact right way to do something very specific. You take it seriously, because she does.",
  ]},
  senedra: { label:"Catch Up", icon:"⭐", lines:[
    "You catch Senedra between shifts for once, and she actually sits still long enough to talk.",
    "She tells you about a delivery she made against every odd today, trying to play it down. You don't let her.",
    "It's a short visit — she's always got somewhere to be — but she makes the most of it.",
    "She checks in on you the way she checks on everyone, quick and thorough and quietly caring.",
  ]},
  zaki: { label:"Grab Coffee", icon:"🔨", lines:[
    "You meet Zaki at the cafe he co-owns. He insists on comping your matcha. He always does.",
    "He pitches you two new ideas before your drink even arrives. You love that about him.",
    "For once he's not hustling — just talking, easy and unhurried, which suits him too.",
    "He asks how you're actually doing, and means it, underneath all the usual charm.",
  ]},
  soel: { label:"Pet Him", icon:"🐱", lines:[
    "Soel demands attention with a pointed stare, then melts the second you actually pet him.",
    "He headbutts your hand until you get the message, then settles in like he planned this all along.",
    "A slow, deliberate blink. In cat, that's practically a declaration of love.",
    "He purrs like it's a personal favor to you, then immediately falls asleep mid-pet.",
  ]},
};

const GIFT_COOLDOWN_MS = 12 * 60 * 60 * 1000;
const COMPANION_GIFTS = {
  joel: { material:"Silver Ingot", line:"Joel turns it over in his hands, already thinking about what he'll reinforce with it. \"Good find,\" he says, meaning it." },
  aisyah: { material:"Starlight Weave", line:"Aisyah's eyes light up doing mental math on resale value, then she pockets it anyway, unsold. \"...I'm keeping this one.\"" },
  mezstorm: { material:"Starlight Thread", line:"Mezstorm holds it up to the light, already humming something new. \"This one's got a sound to it,\" she says, delighted." },
  eliz: { material:"Ember Shard", line:"Eliz examines it with total focus, turning it slowly to catch the light from every angle. She adds it to a very particular pile." },
  senedra: { material:"Gel Solvent", line:"Senedra checks it over fast, professional, then actually smiles. \"Perfect, I was just about to run out.\"" },
  zaki: { material:"Herbal Extract", line:"Zaki's already narrating a new menu item in his head. \"This could be huge,\" he says, dead serious about a leaf." },
  soel: { material:"Moonherb", line:"Soel sniffs it once, rolls onto it dramatically, and refuses to move for the next twenty minutes." },
};
function giftCompanion(companionId) {
  const member = PARTY.find(p => p.id === companionId);
  const gift = COMPANION_GIFTS[companionId];
  if (!member || !gift || state.player.level < member.unlockLv) return;
  if ((state.materials[gift.material]||0) < 1) return;
  const last = state.giftCooldowns[companionId] || 0;
  if (ui.now - last < GIFT_COOLDOWN_MS) return;
  state.materials[gift.material] -= 1;
  state.giftCooldowns[companionId] = ui.now;
  state.affinity[companionId] = (state.affinity[companionId]||0) + 3;
  const leveledUp = grantReward(3, 3);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`🎁 ${gift.line}`);
}

const ACHIEVEMENTS = [
  { id:"ach_level10", title:"Getting Started", icon:"🌱", desc:"Reach Level 10", check: () => state.player.level >= 10, reward:{gold:20,xp:0} },
  { id:"ach_level50", title:"Halfway There", icon:"⭐", desc:"Reach Level 50", check: () => state.player.level >= 50, reward:{gold:60,xp:0} },
  { id:"ach_ascend1", title:"Ascended", icon:"🌟", desc:"Reach Ascension Rank 1", check: () => (state.ascensionRank||0) >= 1, reward:{gold:100,xp:0} },
  { id:"ach_ascend5", title:"Beyond Ascension", icon:"🌠", desc:"Reach Ascension Rank 5", check: () => (state.ascensionRank||0) >= 5, reward:{gold:300,xp:0} },
  { id:"ach_century", title:"Century Club", icon:"🪄", desc:"Answer 100 Calls", check: () => state.totalCheckIns >= 100, reward:{gold:50,xp:40} },
  { id:"ach_bossslayer", title:"Boss Slayer", icon:"💀", desc:"Defeat 10 bosses", check: () => (state.bossesDefeated||0) >= 10, reward:{gold:60,xp:50} },
  { id:"ach_everyshadow", title:"Every Shadow", icon:"👑", desc:"Defeat every unique boss at least once", check: () => BOSSES.every(b => (state.bossesKilled[b.id]||0) > 0), reward:{gold:150,xp:120} },
  { id:"ach_raidvet", title:"Raid Veteran", icon:"🛡️", desc:"Complete 10 Raids", check: () => (state.raidsCompleted||0) >= 10, reward:{gold:70,xp:60} },
  { id:"ach_forge", title:"Forge-Touched", icon:"⚒️", desc:"Craft a Forge-tier item", check: () => RECIPES.some(r => r.forgeTier && state.crafted.includes(r.id)), reward:{gold:80,xp:60} },
  { id:"ach_ascendant", title:"Ascendant", icon:"🌌", desc:"Craft an Ascendant-tier item", check: () => RECIPES.some(r => r.ascendantTier && state.crafted.includes(r.id)), reward:{gold:150,xp:100} },
  { id:"ach_traveler", title:"World Traveler", icon:"🗺️", desc:"Visit every zone", check: () => LOCATIONS.every(l => !!state.locations[l.id]), reward:{gold:100,xp:80} },
  { id:"ach_corners", title:"Every Corner", icon:"🔍", desc:"Discover all landmarks", check: () => LOCATIONS.every(l => (l.landmarks||[]).every(lm => !!state.landmarkVisits[lm.id])), reward:{gold:120,xp:100} },
  { id:"ach_family", title:"Found Family", icon:"💞", desc:"Max bond with all 6 companions", check: () => PARTY.filter(p=>p.id!=="soel").every(p => { const tiers = SNIPPETS[p.id]||[]; return tiers.length && (state.affinity[p.id]||0) >= tiers[tiers.length-1].at; }), reward:{gold:100,xp:80} },
  { id:"ach_stories", title:"Every Story Told", icon:"📖", desc:"Complete every companion questline", check: () => Object.values(COMPANION_QUESTS).flat().every(q => state.companionQuestProgress.read.includes(q.id)), reward:{gold:150,xp:120} },
  { id:"ach_guildlegend", title:"Guild Legend", icon:"🏅", desc:"Reach the top Guild Standing tier", check: () => (state.reputation||0) >= REPUTATION_TIERS[REPUTATION_TIERS.length-1].min, reward:{gold:100,xp:0} },
  { id:"ach_errands", title:"Errand Runner", icon:"🗒️", desc:"Complete every Side Quest", check: () => SIDE_QUESTS.every(q => state.completedSideQuests.includes(q.id)), reward:{gold:100,xp:80} },
  { id:"ach_hunter", title:"The Hunt Never Ends", icon:"🏹", desc:"Defeat every huntable monster type", check: () => MONSTER_CODEX.every(m => (state.huntingKills[m.name]||0) > 0), reward:{gold:60,xp:50} },
  { id:"ach_ketostreak", title:"Carb Target Streak", icon:"🎯", desc:"Hit a 7-day Tavern streak", check: () => (state.tavern.streak||0) >= 7, reward:{gold:50,xp:40} },
];

ACHIEVEMENTS.push(...EXPANSION_ACHIEVEMENTS, ...FISHING_ACHIEVEMENTS, ...KITCHEN_ACHIEVEMENTS);

const SNIPPETS = {
  joel: [
    { at:3, line:'"Didn\'t even have to ask — knew you\'d show up."' },
    { at:8, line:'"Take the win. I\'ll take the next one with you."' },
    { at:15, line:'"You keep choosing this. That\'s the whole thing, San."' },
  ],
  aisyah: [
    { at:3, line:'"See, this is more useful than doomscrolling."' },
    { at:8, line:'"Don\'t tell Mezstorm, but I\'m proud of you."' },
    { at:15, line:'"Little sister energy: unstoppable today."' },
  ],
  mezstorm: [
    { at:3, line:'"New song idea, working title: \'San Logs Off.\'"' },
    { at:8, line:'"You\'ve got rhythm now. I can hear it."' },
    { at:15, line:'"Okay, officially impressed. Don\'t let it go to your head."' },
  ],
  eliz: [
    { at:3, line:'"You did the thing four times this week. I counted."' },
    { at:8, line:'"I like when you\'re around. It\'s easier to focus."' },
  ],
  senedra: [
    { at:3, line:'"Nice reflexes back there. I\'d trust you on a call."' },
    { at:8, line:'"You don\'t panic. I respect that more than you know."' },
  ],
  zaki: [
    { at:3, line:'"I could sell this energy you\'ve got going. Seriously."' },
    { at:8, line:'"You\'re basically my favorite client. Don\'t tell the others."' },
  ],
  soel: [
    { at:3, line:"*settles onto your lap like this was always the plan*" },
    { at:8, line:"*one slow blink — the highest compliment he gives*" },
  ],
};

const COMPANION_QUESTS = {
  joel: [
    { id:"cq_joel_1", title:"What He Doesn't Say", icon:"🛡️", affReq:5, pages:[
      "Joel's easy to overlook when nothing's wrong — he shows up, he waits, he doesn't make noise about it. You've started noticing how much of that is a choice, not just his nature.",
      "You ask him, half-joking, if he ever gets tired of being the steady one. He goes quiet a beat too long before answering.",
      "\"Sometimes,\" he admits. \"Doesn't mean I'd trade it. Just means it costs something, is all.\"",
      "You don't have a fix for that. You just sit with him a while, which turns out to be most of what he actually wanted.",
    ], reward:{gold:30,xp:25} },
    { id:"cq_joel_2", title:"The Weight He Carries", icon:"🛡️", affReq:12, pages:[
      "You catch Joel at the Watchtower, later than usual, looking at the map like it owes him an explanation.",
      "\"Just thinking about how many times you've needed me not to fall apart,\" he says. \"Never really asked what happens if I do.\"",
      "It's the closest he's come to admitting he needs looking after too. You tell him plainly: he doesn't have to hold it alone anymore.",
      "He doesn't say much back. But the next morning, he lets you carry something first, for once. Small thing. Big thing.",
    ], reward:{gold:50,xp:45} },
    { id:"cq_joel_3", title:"Steady, Both Ways", icon:"🛡️", affReq:20, pages:[
      "It's a quiet day, nothing urgent, and Joel brings it up anyway — the thing he's been circling for weeks.",
      "\"I used to think my job was just holding the door,\" he says. \"Making sure you had somewhere steady to come back to.\"",
      "\"Turns out you did the same for me. Took me a while to notice, because you never made it look like effort.\"",
      "Neither of you says the bigger word out loud. You don't need to. It's already been true for a long time.",
    ], reward:{gold:80,xp:70} },
    { id:"cq_joel_4", title:"The Door He Holds Open", icon:"🛡️", affReq:28, pages:[
      "Joel has started leaving a second mug out in the mornings. He pretends it's habit.",
      "\"You were up late again,\" he says, not a question. \"I'm not going to lecture you. I just want the morning to be easy.\"",
      "You realise this is what he does instead of speeches: he shrinks the day down until it's small enough to carry.",
      "You drink the tea. It's exactly the temperature you like, which is a small miracle, and also not a coincidence at all.",
    ], reward:{gold:110,xp:90} },
    { id:"cq_joel_5", title:"Both Hands Free", icon:"🛡️", affReq:36, pages:[
      "On the Last Rise, Joel stops and hands you the heavy pack. Just for a minute, he says. Then he sits down on a rock and breathes.",
      "He's quiet for a long time. \"I used to think steady meant never needing anything,\" he says.",
      "\"Turns out it means letting someone see you need it, and staying anyway.\"",
      "You carry the pack the rest of the climb. Neither of you mentions it. Both of you remember it.",
    ], reward:{gold:160,xp:130} },
  ],
  aisyah: [
    { id:"cq_aisyah_1", title:"The Ledger", icon:"⚔️", affReq:5, pages:[
      "Aisyah keeps a running tally of everything — favors, gold, who owes who a drink. You always assumed it was a bit.",
      "Turns out it's not entirely a bit. \"Keeps things fair,\" she says, a little defensive. \"Nobody gets forgotten that way.\"",
      "You realize, slowly, that the ledger isn't about money. It's about making sure she's never the one left holding nothing.",
      "You tell her she doesn't need a tally with you. She waves it off, but she closes the book a little faster than usual.",
    ], reward:{gold:35,xp:25} },
    { id:"cq_aisyah_2", title:"What She's Building Toward", icon:"⚔️", affReq:12, pages:[
      "Aisyah finally admits, over market noise, that she wants her own stall someday. Something that's just hers, not borrowed guild space.",
      "\"Sounds small,\" she says, before you can react. \"It's not, though. Not to me.\"",
      "You tell her it doesn't sound small at all. She looks briefly, uncharacteristically, like she might actually believe you.",
      "She changes the subject fast, but she starts saving differently after that. On purpose, this time.",
    ], reward:{gold:55,xp:45} },
    { id:"cq_aisyah_3", title:"Little Sister, Whole Person", icon:"⚔️", affReq:20, pages:[
      "Aisyah corners you near the Fountain, unusually serious for her. \"I need you to know something,\" she says.",
      "\"I didn't stick around the guild because you needed a sister. I stuck around because I wanted to. Different thing.\"",
      "It's the most sincere she's been in front of you, maybe ever, and she immediately looks like she regrets it.",
      "\"Anyway,\" she says, already walking off. \"Don't make it weird.\" You don't. But you don't forget it either.",
    ], reward:{gold:90,xp:75} },
    { id:"cq_aisyah_4", title:"Her Own Stall", icon:"⚔️", affReq:28, pages:[
      "Aisyah drags you to the far corner of Market Row, where a tiny empty stall sits under a faded awning. \"Don't say anything yet,\" she warns.",
      "She's measured it twice. She's drawn the shelves. She has a name picked out and then crossed out and then picked out again.",
      "\"If it flops, I'll be embarrassed,\" she admits. \"But I'd rather be embarrassed than wonder.\"",
      "You tell her you'll be her first customer, and her loudest critic. She laughs, and for once it isn't a defence.",
    ], reward:{gold:110,xp:90} },
    { id:"cq_aisyah_5", title:"Opening Day", icon:"⚔️", affReq:36, pages:[
      "The awning is new, the shelves are crooked, and Aisyah is pacing like a general before a siege.",
      "The first customer is Soel, who sits in the middle of the stall and refuses to leave. Business, somehow, picks up.",
      "By evening the ledger has more in it than she expected, and she shows you the page like it's a medal.",
      "\"Don't make it weird,\" she says, eyes shining. You don't. You just buy something you don't need and call it support.",
    ], reward:{gold:160,xp:130} },
  ],
  mezstorm: [
    { id:"cq_mez_1", title:"The Unfinished Verse", icon:"✨", affReq:5, pages:[
      "Mezstorm's been humming the same four bars for weeks, never finishing them. You finally ask why.",
      "\"Finished songs have to be good,\" she says. \"Unfinished ones just have to exist.\" It's the most honest thing she's said about her own fear.",
      "You tell her the four bars are already good. She looks genuinely startled that you meant it.",
      "She doesn't finish the song that day. But she keeps humming it where you can hear, which feels like its own kind of progress.",
    ], reward:{gold:30,xp:25} },
    { id:"cq_mez_2", title:"Stage Fright, Loudly", icon:"✨", affReq:12, pages:[
      "The guild hall wants Mezstorm to actually perform something, publicly, for once. She's been dodging it for a year.",
      "\"What if it's not as good out loud as it is in my head,\" she admits, quieter than you've ever heard her.",
      "You remind her that half of what she's already given you — the little verses, the hummed jokes — was never polished either. It mattered anyway.",
      "She performs three shaky, wonderful minutes at the next Guild Day. Doesn't stick the landing. Gets an ovation regardless.",
    ], reward:{gold:55,xp:50} },
    { id:"cq_mez_3", title:"The Song About You", icon:"✨", affReq:20, pages:[
      "Mezstorm finally plays you the song she's been circling all this time. It's about you, mostly. She doesn't say that part out loud.",
      "It's not perfect. A few chords are clearly patched together last-minute. You don't care even slightly.",
      "\"Working title's still 'San Logs Off,'\" she admits, almost shy. \"Never found anything better to call it.\"",
      "You tell her not to change it. Some things are exactly right the way they started.",
    ], reward:{gold:90,xp:75} },
    { id:"cq_mezstorm_4", title:"The Song Without Words", icon:"✨", affReq:28, pages:[
      "Mezstorm hums something at the fire that you've never heard before. When you ask, she says it isn't finished.",
      "\"It doesn't have words yet,\" she says. \"Words make it a promise. I'm not sure I'm ready to promise it.\"",
      "You tell her songs are allowed to be drafts. She looks at you like that's news.",
      "She hums it again, slower. By the end you're humming along, and neither of you pretends otherwise.",
    ], reward:{gold:110,xp:90} },
    { id:"cq_mezstorm_5", title:"Chaos, Arranged", icon:"✨", affReq:36, pages:[
      "The Guild hall is a storm of half-built decorations, and Mezstorm is conducting it like an orchestra.",
      "\"It looks like a mess,\" she says. \"It's a mess with a plan. Those are different.\"",
      "You realise this has always been her gift: she doesn't tidy the chaos, she gives it a rhythm.",
      "When the last lantern is hung, the whole room hums. She bows, ridiculous and glowing, and you applaud anyway.",
    ], reward:{gold:160,xp:130} },
  ],
  eliz: [
    { id:"cq_eliz_1", title:"Counted Right", icon:"❤️", affReq:4, pages:[
      "Eliz has started keeping track of things — how many Calls you've answered this week, which day the guild hall is loudest, exactly how many steps from the fountain to the door.",
      "\"You did it four times,\" she tells you, matter-of-fact, holding up four fingers. It takes you a second to realize she means good days.",
      "She doesn't do it for praise. Counting just makes the world hold still a little, she says, and you believe her.",
      "You start noticing patterns too, after a while. Maybe that's just what happens when someone shows you where to look.",
    ], reward:{gold:20,xp:20} },
    { id:"cq_eliz_2", title:"Too Loud, Too Fast", icon:"❤️", affReq:8, pages:[
      "The guild hall gets loud and bright all at once — a delivery, three conversations, someone dropping a crate — and Eliz goes still in a way that isn't calm.",
      "You don't ask her to explain. You just get her somewhere quieter, and wait, and let the quiet do the work.",
      "\"Too much, all together,\" she finally says, once it's just the two of you. \"Not bad. Just too much.\"",
      "She doesn't apologize, and you don't expect her to. You just remember, next time, to watch for the moment before it gets loud.",
    ], reward:{gold:35,xp:30} },
    { id:"cq_eliz_3", title:"What She'll Remember", icon:"❤️", affReq:14, pages:[
      "You catch Eliz explaining to Senedra, with total confidence, exactly how you handle a hard day. Most of the details are slightly off.",
      "All of it is generous. She's been paying closer attention than you realized, and she's decided who you are from it — someone steadier than you always feel.",
      "You don't correct her. Some inaccuracies are worth letting stand.",
      "It occurs to you that this is what she'll remember, eventually — not the details, just the shape of someone who kept showing up.",
    ], reward:{gold:60,xp:55} },
    { id:"cq_eliz_4", title:"Everything She Noticed", icon:"❤️", affReq:28, pages:[
      "Eliz hands you a folded paper. Inside is a list: every time you looked tired this month, and what helped.",
      "\"Water helped on Tuesday,\" she reads, solemn. \"Sleeping helped most. Aunty snacks also helped, but only a bit.\"",
      "It's the most thorough care report you've ever received, and you're a little undone by it.",
      "\"I'm not telling you what to do,\" she adds. \"I just want you to know somebody's paying attention.\"",
    ], reward:{gold:110,xp:90} },
    { id:"cq_eliz_5", title:"The Little Healer's Rounds", icon:"❤️", affReq:36, pages:[
      "Eliz has made rounds of the Guild with a tiny satchel: a plaster for Joel, a sweet for Senedra, a pat for Soel.",
      "\"Everyone needs one thing,\" she explains. \"You just have to ask what it is, and then actually do it.\"",
      "She saves you for last. Her satchel is nearly empty, but she finds a ribbon at the bottom and ties it round your wrist.",
      "\"For luck,\" she says. It's the best-made luck you've ever owned.",
    ], reward:{gold:160,xp:130} },
  ],
  senedra: [
    { id:"cq_sen_1", title:"Fast Hands", icon:"⭐", affReq:4, pages:[
      "Senedra moves through a delivery run the way most people move through a grocery list — quick, unbothered, already three steps ahead.",
      "\"Comes with the job,\" she says, when you mention it. \"Miss one deadline and the whole week backs up. You learn to move or you don't last.\"",
      "You watch her resort an entire delivery queue in under a minute, calm the whole time, already planning the next route before she's finished the first.",
      "It's a specific kind of competence — the kind you only get from doing the hard version of reliable, over and over, until it's just how you're built.",
    ], reward:{gold:20,xp:20} },
    { id:"cq_sen_2", title:"Since She Was Young", icon:"⭐", affReq:8, pages:[
      "Senedra doesn't talk about it much, but it comes up sideways: she's been taking care of herself, and often everyone around her, since she was a lot younger than she should have needed to be.",
      "\"Nobody was going to do it for me,\" she says, simply, no self-pity in it. \"So I got good at it fast.\"",
      "You tell her that's not nothing — that fast isn't the same as easy. She shrugs, but she doesn't argue.",
      "It explains a lot, you think. The competence. The refusal to be caught off guard. The quiet insistence on handling things herself, even now.",
    ], reward:{gold:35,xp:30} },
    { id:"cq_sen_3", title:"Letting Someone Else Drive", icon:"⭐", affReq:14, pages:[
      "For once, Senedra lets you take point on something — a small thing, barely worth mentioning, except that she never does this.",
      "\"Don't get used to it,\" she warns, only half joking, watching you handle it like she's ready to step back in at any second.",
      "You don't mess it up. She relaxes, slightly, in a way you're not sure she notices herself doing.",
      "It's not a big moment. But for someone who's spent this long being the one everyone else leans on, it might be.",
    ], reward:{gold:60,xp:55} },
    { id:"cq_senedra_4", title:"Faster Isn't Always Better", icon:"⭐", affReq:28, pages:[
      "Senedra reaches the ridge first, as usual, then waits there for you instead of racing ahead.",
      "\"I realised I keep winning and not seeing anything,\" she says, a bit sheepish. \"Look at the valley.\"",
      "You look. The mist is lifting off the river in long gold ribbons, and you would have missed it at full speed.",
      "She grins. \"New rule. First to the top waits for everyone else.\" It might be the best rule anyone has made.",
    ], reward:{gold:110,xp:90} },
    { id:"cq_senedra_5", title:"The Long Way Round", icon:"⭐", affReq:36, pages:[
      "Senedra picks the slowest path home on purpose, the one that winds through the old orchard.",
      "She tells you about the shortcuts she used to take and the things she skipped on the way.",
      "\"Turns out the scenic route is also a route,\" she says. \"It just takes longer to be proud of.\"",
      "You walk it together, no hurry, and arrive at dusk feeling like you've actually gone somewhere.",
    ], reward:{gold:160,xp:130} },
  ],
  zaki: [
    { id:"cq_zaki_1", title:"The Pitch", icon:"🔨", affReq:4, pages:[
      "Zaki's got an idea. Zaki always has an idea. This one involves the guild, some kind of promotion, and — somehow — matcha.",
      "\"Hear me out,\" he says, already three sentences into the hear-me-out before you've agreed to anything.",
      "Half the pitch doesn't make sense. The other half is, annoyingly, kind of brilliant. That's usually how it goes with him.",
      "You don't say yes. You also don't say no fast enough, which he correctly reads as a yes in progress.",
    ], reward:{gold:20,xp:20} },
    { id:"cq_zaki_2", title:"Freelance, Always", icon:"🔨", affReq:8, pages:[
      "You ask Zaki, once, if he ever wants something steadier than juggling five different gigs at once. He looks genuinely confused by the question.",
      "\"Steady's fine for some people,\" he says. \"I just work better when I'm building something. Doesn't matter how small.\"",
      "He counts it off on his fingers — the marketing work, the cafe, the odd jobs, the favor he's doing for Aisyah this week. None of it looks exhausting to him. All of it looks like fun.",
      "You realize the hustle isn't a phase he's going through. It's just how he's wired — always building, always kind about it, never precious about the plan changing.",
    ], reward:{gold:35,xp:30} },
    { id:"cq_zaki_3", title:"Good at This On Purpose", icon:"🔨", affReq:14, pages:[
      "The cafe he co-owns has its best week yet, and somehow the credit traces straight back to an idea Zaki had at two in the morning.",
      "\"Told you it'd work,\" he says, insufferably pleased with himself, though he immediately turns around and gives half the praise away to his co-owner.",
      "That's the part people miss about him, you think — under the hustle and the charm, he's genuinely generous with credit. He wants people around him to win too.",
      "You tell him that. He waves it off, embarrassed for exactly one second, then pivots straight back into pitching you on the next idea.",
    ], reward:{gold:60,xp:55} },
    { id:"cq_zaki_4", title:"The Idea Notebook", icon:"🔨", affReq:28, pages:[
      "Zaki shows you a battered notebook full of ideas: a collapsible kettle, a lantern that tells time, a cart that pulls itself.",
      "\"Most of them won't work,\" he says cheerfully. \"The trick is to be wrong quickly and cheaply.\"",
      "You think about how many of your own ideas died waiting to be perfect first.",
      "He tears out a blank page and hands it to you. \"Draft one. Wrong is allowed.\" You write your first line before you can argue.",
    ], reward:{gold:110,xp:90} },
    { id:"cq_zaki_5", title:"Built to Last", icon:"🔨", affReq:36, pages:[
      "Zaki's lantern-that-tells-time finally works, mostly, if you hold it at an angle and don't ask questions.",
      "He lights it in the Guild courtyard and everyone gathers around, because some things you simply have to witness.",
      "\"It's not perfect,\" he says. \"But it's ours, and it'll still work when the fancy ones break.\"",
      "You think that's maybe the best description of the whole Guild, and tell him so. He pretends not to hear, grinning.",
    ], reward:{gold:160,xp:130} },
  ],
  soel: [
    { id:"cq_soel_1", title:"His Own Terms", icon:"🐱", affReq:5, pages:[
      "Soel showed up on the guild doorstep long before you did, technically. Nobody quite remembers whose idea it was to keep him.",
      "He doesn't act rescued. If anything, the arrangement seems to run the other way around, and he's made his peace with looking after all of you.",
      "You catch him doing a slow perimeter check of the guild hall most evenings, like he's confirming everyone's still where they're supposed to be.",
      "He'd never admit to worrying. He also never misses a night.",
    ], reward:{gold:20,xp:20} },
    { id:"cq_soel_2", title:"The Bag Isn't a Cage", icon:"🐱", affReq:12, pages:[
      "Some days Soel heads straight for the bag on his own, no prompting, and settles in before you've even asked.",
      "It'd be easy to assume he just wants out of the noise. That's part of it. But you notice he still tracks everything from in there, ears never fully at rest.",
      "\"He's not hiding,\" Joel tells you once, amused. \"He's just choosing his vantage point.\"",
      "You stop apologizing for the bag after that. It was never a cage. It's just where he keeps watch from, some days.",
    ], reward:{gold:35,xp:30} },
    { id:"cq_soel_3", title:"The Blink", icon:"🐱", affReq:20, pages:[
      "It's a quiet night, nothing urgent, and Soel climbs up beside you without any of his usual ceremony.",
      "You've learned by now what the slow blink means. He gives you two of them, back to back, which you're fairly sure has never happened before.",
      "\"Don't let it go to your head,\" you imagine Joel would say, except Joel isn't here, and there's no one to perform indifference for.",
      "You blink back, slow and deliberate, the way you've learned to. He seems satisfied. That's rare, and you know it.",
    ], reward:{gold:60,xp:55} },
    { id:"cq_soel_4", title:"Night Rounds", icon:"🐱", affReq:28, pages:[
      "You wake at some hour that doesn't deserve a name to find Soel sitting at the foot of the bed, facing the door.",
      "He doesn't look at you. He doesn't need to. The whole room has the particular calm of a place being guarded.",
      "You say thank you quietly. His ear flicks once. That's as much as he'll ever acknowledge it.",
      "You fall asleep to the sound of nothing happening, which is exactly what he's been working so hard to protect.",
    ], reward:{gold:90,xp:70} },
    { id:"cq_soel_5", title:"The Sunbeam Treaty", icon:"🐱", affReq:36, pages:[
      "There's a patch of sun on the Guild floor that Soel considers his. Somehow you've been added to the arrangement.",
      "You sit in the corner of it. He permits this, then slowly rearranges himself so one paw rests against your shoe.",
      "Nothing is said. Nothing needs to be. The treaty is clearly signed.",
      "Later, Joel finds you both asleep in the light and quietly closes the door.",
    ], reward:{gold:140,xp:110} },
  ],
};

/* ================= pure helpers ================= */
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
const hashDay = (s) => { let h = 0; for (let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i)) >>> 0; return h; };
const encounterForDate = (dateStr) => ENCOUNTER_CYCLE[hashDay(dateStr) % ENCOUNTER_CYCLE.length];
function nowShifted() {
  const resetHour = (state && state.settings && typeof state.settings.dayResetHour === "number") ? state.settings.dayResetHour : 8;
  return new Date(Date.now() - resetHour * 3600000);
}
const today = () => dayKey(nowShifted());
const xpToNext = (level) => 50 + level * 25;
const fmtMs = (ms) => { const m = Math.max(1, Math.ceil(ms/60000)); return m < 60 ? `${m}m` : `${Math.floor(m/60)}h ${m%60}m`; };
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function isoWeekKey(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${weekNo}`;
}

function challengeScale(level) {
  const over = Math.max(0, level - 50);
  return 1 + over * 0.025;
}
function rewardScale(level) {
  const over = Math.max(0, level - 50);
  return 1 + over * 0.02;
}
function encAC(isBoss) {
  return (isBoss ? 12 : 9) + (state.eliteMode ? 2 : 0);
}
function canUseEliteMode() { return state.player.level >= 50; }
function toggleEliteMode() {
  if (!canUseEliteMode()) return;
  state.eliteMode = !state.eliteMode;
  save(); render();
  showToast(state.eliteMode ? "⚔️ Elite Mode ON — enemies hit harder, everything's worth more." : "Elite Mode off — back to standard difficulty.");
}

function effectiveChargeCap() { return CHARGE_CAP + (state.ascensionRank||0) + (state ? habitFocusBonus() : 0); }

function nextAscensionLevel() { return 50 + (state.ascensionRank||0) * 20; }
function canAscend() { return state.player.level >= nextAscensionLevel(); }
function ascensionTitle(rank) { return rank <= 0 ? null : `Ascended ${rank}`; }
function ascend() {
  if (!canAscend()) return;
  state.ascensionRank = (state.ascensionRank||0) + 1;
  const rank = state.ascensionRank;
  const leveledUp = grantReward(100 * rank, 80 * rank);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`You've Ascended — Rank ${rank}. Max Focus is now ${effectiveChargeCap()}.`);
}
function getCharges(s, now) {
  const cap = effectiveChargeCap();
  if (s.charges >= cap) return { charges: cap, msToNext: null };
  const elapsed = now - s.chargeAnchor;
  const gained = Math.floor(elapsed / CHARGE_REGEN_MS);
  const charges = Math.min(cap, s.charges + gained);
  const msToNext = charges >= cap ? null : CHARGE_REGEN_MS - (elapsed % CHARGE_REGEN_MS);
  return { charges, msToNext };
}
function settleCharges(s, now) {
  const { charges } = getCharges(s, now);
  const stillRegenning = charges < effectiveChargeCap();
  return { charges, chargeAnchor: stillRegenning ? now - ((now - s.chargeAnchor) % CHARGE_REGEN_MS) : s.chargeAnchor };
}
function spendCharge(s, now, amount) {
  const settled = settleCharges(s, now);
  if (settled.charges < amount) return null;
  const wasFull = settled.charges >= effectiveChargeCap();
  return { charges: settled.charges - amount, chargeAnchor: wasFull ? now : settled.chargeAnchor };
}

function defaultState() {
  return {
    saveSchemaVersion: 5,
    theme: "light",
    player: { name:"San", level:1, xp:0, gold:15, hp:60, maxHp:60, mp:30, maxMp:30 },
    equipment: { weapon:null, armor:null, trinket:null, ring1:null, ring2:null, amulet:null, cloak:null },
    materials: {}, potions: {}, totalCheckIns:0, streak:0, lastCheckInDate:null,
    daysLog: {}, guildDays:0, crafted:[], questsClaimed:[], focusBuff:0,
    charges: CHARGE_CAP, chargeAnchor: Date.now(), locations:{}, landmarkVisits:{}, affinity:{},
    craftCount:0, refineCount:0, bossesDefeated:0,
    dailyLog: { date:null, crafted:0, refined:0, potionsUsed:0, materialsGathered:0, skirmishToday:0, restToday:0, enemyKillsToday:{} },
    dailyTasksClaimed: { date:null, ids:[] },
    weeklyTaskClaimed: { week:null, done:false },
    lastIdleClaim: Date.now(),
    activeSideQuests: [],
    completedSideQuests: [],
    sideQuestKillProgress: {},
    huntingKills: {},
    dragonSigns: 0,
    hiredMercenary: null,
    bondCooldowns: {},
    settings: { dietMode: "Mediterranean", carbLimit: 200, vegDayCarbLimit: 225, notificationsEnabled: false, slackDayCarbLimit: 250, periodSweetBiteBonus: 20, calorieGoal: 1800, reminderHour: 20, dayResetHour: 8, textScale: 1, mapView: "path" },
    visit: { last:null },
    wilds: null,
    fishing: null,
    mealBuff: null, cookbook: {}, cooked: 0, soelPet: null,
    chapters: { done: {}, last: null }, habitHistory: {}, habitBoss: null, habitBossWins: 0, treasure: null, gentle: null, balancedPlate: null,
    tavernRankClaimed: 0, eventsClaimed: [], keepsakes: [], unlockedTitles: [], activeTitle: null,
    comeback: null,
    comebackBoostUntil: null,
    slackDays: [],
    weightLog: [],
    calendarNotes: {},
    eliteMode: false,
    medPrn: {},
    tavernLog: {},
    sickness: { episodes: [] },
    bills: {
      electricity: { dueDay: 25, paidThisMonth: false, monthKey: null, streak: 0 },
      phone: { dueDay: 10, paidThisMonth: false, monthKey: null, streak: 0 },
      wifi: { dueDay: 25, dueEndDay: 28, paidThisMonth: false, monthKey: null, streak: 0 },
      electricTopup: { dueDay: 1, paidThisMonth: false, monthKey: null, streak: 0 },
    },
    notebookEntries: [],
    cycles: { periods: [] },
    wellnessLog: {},
    wellnessXpLedger: {},
    workouts: { version:1, sessions:[] },
    achievementsClaimed: [],
    birthdaysCelebrated: { year:null, ids:[] },
    bossesKilled: {},
    raidsCompleted: 0,
    dungeonsCompleted: 0,
    expeditionsCompleted: 0,
    focusSessionsCompleted: 0,
    waterGoalHits: 0,
    weeklyGuildClaimed: { week:null, claimed:false },
    weeklyRecapSeen: { week:null },
    tavernFavorites: [],
    soelPlay: { date:null, count:0 },
    graceTokens: 0,
    graceMilestoneReached: 0,
    giftCooldowns: {},
    questChainProgress: { chain_light:0, chain_market:0, chain_guild:0 },
    water: { date:null, count:0, goal:8 },
    tavern: { date:null, carbsToday:0, fatToday:0, proteinToday:0, log:[], streak:0, lastGoodDate:null },
    dailyReminders: { date:null, morningWater:false, fedSoel:false, sleptEarly:false, vitaminD3:false, breakfastPrimadona:false, collagenProbiotics:false, slendacor:false, slimplanetShake:false, nyo3:false, amitriptyline:false, magnesium:false, ashwagandha:false, lCarnitine:false },
    focusSession: null,
    vigilTier: 0,
    questFlags: { chestFound:false, chestChoice:null, aisyahBonus:false },
    lastRest: 0, skirmishCount: 0,
    dayQuest: { date:null, claimed:false, choiceMade:null },
    storyProgress: { read:[], flags:{} },
    strongholdProgress: { read:[], flags:{} },
    companionQuestProgress: { read:[] },
    hitListClaimed: { date:null, claimed:false },
    hitListCompletions: 0,
    activeParty: [],
    companionGearOwned: {},
    companionGear: {},
    companionEquipment: {},
    companionProgress: {},
    familiarOut: true,
    familiarTrinket: null,
    familiarTrinketOwned: {},
    specialization: null,
    reputation: 0,
    repBonusClaimed: false,
    ascensionRank: 0,
    adventure2: { version: 2, date: null, routeId: null, started: false, completed: false, node: 0, enemyHp: 0, enemyMaxHp: 0, enemyId: null, guard: false, phase: 1, log: [], loot: [], wins: 0, lastReward: null },
    sleepTracker: { version: 1, activeStart: null, sessions: [] },
    soelCare: { lastDewormDate: "2026-08-06", dewormIntervalMonths: 2, lastSpotOnDate: "2026-07-04", spotOnIntervalMonths: 2 },
  };
}

/* ================= state ================= */
let state = null;
const ui = { editingPeriod:null, showAddPeriod:false, showSleepBackfill:false, tab:"home", encounter:null, toast:null, toastTimer:null, monthCursor:new Date(), now:Date.now(), showBackup:false, importMsg:"", showChest:false, skirmish:null, showStory:false, storyPage:0, expedition:null, dungeon:null, showSpecPicker:false, showRepBonus:false, repBonusPage:0, showStronghold:false, strongholdPage:0, showCompanionQuest:null, companionQuestPage:0, fx:null, showZoneDetail:null, showHuntingGrounds:false, showBestiary:false, showAchievements:false, showTavern:false, showInsights:false, showSettings:false, showJournal:false, journalTab:"story", journalReplay:null, showDragonHunt:false, gistBusy:false, gistMsg:"", showBirthday:false, birthdayPage:0, showNotebook:false, showCycles:false, showDay:null, showWeightHistory:false, showCustomFoodForm:false, showMedHistory:false, showSickTracker:false, tavernLogDate:null, editingTavernEntry:null, adventure2:false };

function isPlainObject(v) {
  return !!v && typeof v === "object" && !Array.isArray(v) && !(v instanceof Date);
}
function mergeDefaults(def, saved) {
  if (!isPlainObject(def) || !isPlainObject(saved)) return saved === undefined ? def : saved;
  const result = { ...def };
  Object.keys(saved).forEach(k => {
    try {
      const savedVal = saved[k];
      if (isPlainObject(def[k]) && isPlainObject(savedVal)) {
        result[k] = mergeDefaults(def[k], savedVal);
      } else {
        // Arrays and scalar values are intentionally preserved exactly from the save.
        result[k] = savedVal;
      }
    } catch (e) {
      // Keep the default for a malformed individual field.
    }
  });
  return result;
}
function migrateSave(parsed) {
  if (!isPlainObject(parsed)) throw new Error("Save is not an object");
  if (!parsed.player || !isPlainObject(parsed.player)) throw new Error("Save has no player data");
  const migrated = JSON.parse(JSON.stringify(parsed));
  const version = Number(migrated.saveSchemaVersion || 1);

  // Additive migrations only: never delete old fields or reset player progress.
  if (version < 2) {
    if (!isPlainObject(migrated.settings)) migrated.settings = {};
    if (migrated.settings.vegDayCarbLimit == null) migrated.settings.vegDayCarbLimit = 50;
    if (migrated.settings.slackDayCarbLimit == null) migrated.settings.slackDayCarbLimit = 80;
    if (migrated.settings.periodSweetBiteBonus == null) migrated.settings.periodSweetBiteBonus = 20;
    if (migrated.settings.dayResetHour == null) migrated.settings.dayResetHour = 8;
    if (migrated.settings.textScale == null) migrated.settings.textScale = 1;
    if (migrated.settings.mapView == null) migrated.settings.mapView = "path";
  }
  if (version < 3) {
    if (!isPlainObject(migrated.adventure2)) migrated.adventure2 = {};
  }
  if (version < 4) {
    if (!isPlainObject(migrated.sleepTracker)) migrated.sleepTracker = { version: 1, activeStart: null, sessions: [] };
    if (!Array.isArray(migrated.sleepTracker.sessions)) migrated.sleepTracker.sessions = [];
    if (migrated.sleepTracker.activeStart == null) migrated.sleepTracker.activeStart = null;
    migrated.sleepTracker.version = 1;
  }
  if (version < 5) {
    if (!isPlainObject(migrated.settings)) migrated.settings = {};
    migrated.settings.dietMode = "Mediterranean";
    // User explicitly switched from LCHF to a Mediterranean-style pattern.
    // 150 g/day is an app target for the transition, not a definition of Mediterranean eating.
    migrated.settings.carbLimit = 200;
    if (migrated.settings.vegDayCarbLimit == null || Number(migrated.settings.vegDayCarbLimit) < 225) migrated.settings.vegDayCarbLimit = 225;
    if (migrated.settings.slackDayCarbLimit == null || Number(migrated.settings.slackDayCarbLimit) < 250) migrated.settings.slackDayCarbLimit = 250;
  }
  if (!isPlainObject(migrated.soelCare)) migrated.soelCare = {};
  if (migrated.soelCare.lastDewormDate == null) migrated.soelCare.lastDewormDate = "2026-08-06";
  if (migrated.soelCare.dewormIntervalMonths == null) migrated.soelCare.dewormIntervalMonths = 2;
  if (migrated.soelCare.lastSpotOnDate == null) migrated.soelCare.lastSpotOnDate = "2026-07-04";
  migrated.soelCare.spotOnIntervalMonths = 2;
  migrated.saveSchemaVersion = 5;
  return migrated;
  if (!isPlainObject(migrated.workouts)) migrated.workouts={version:1,sessions:[]};
  if (!Array.isArray(migrated.workouts.sessions)) migrated.workouts.sessions=[];
  if (!isPlainObject(migrated.wellnessXpLedger)) migrated.wellnessXpLedger={};
  if (!isPlainObject(migrated.sleepTracker)) migrated.sleepTracker={version:1,activeStart:null,sessions:[]};
  if (!Array.isArray(migrated.sleepTracker.sessions)) migrated.sleepTracker.sessions=[];
  migrated.saveSchemaVersion=5;
}
function backupCurrentSaveForImport() {
  try {
    const current = localStorage.getItem("legends-save");
    if (current) {
      localStorage.setItem("legends-save-before-import", current);
      localStorage.setItem("legends-save-backup", current);
    }
  } catch (e) {}
}
function tryReadSave(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === "object") ? parsed : null;
  } catch (e) { return null; }
}
let lastLoadRecovery = null;
function load() {
  let rawPrimaryExists = false;
  try { rawPrimaryExists = localStorage.getItem("legends-save") !== null; } catch (e) {}
  let primary = tryReadSave("legends-save");
  let source = "primary";

  if (rawPrimaryExists && !primary) {
    primary = tryReadSave("legends-save-backup");
    source = primary ? "backup" : "none";
  }

  try {
    state = mergeDefaults(defaultState(), primary ? migrateSave(primary) : {});
    migrateCompanionGear();
    migrateFamiliar();
  } catch (e) {
    if (source !== "backup") {
      const backup = tryReadSave("legends-save-backup");
      try {
        state = mergeDefaults(defaultState(), backup ? migrateSave(backup) : {});
        migrateCompanionGear();
        migrateFamiliar();
        source = backup ? "backup" : "none";
      } catch (e2) {
        state = defaultState();
        source = "none";
      }
    } else {
      state = defaultState();
      source = "none";
    }
  }

  if (source === "backup") lastLoadRecovery = "backup";
  else if (source === "none" && rawPrimaryExists) lastLoadRecovery = "default";
  else lastLoadRecovery = null;

  // Existing schema-5 saves may still contain the old 30g LCHF target.
  // Upgrade only clearly legacy low-carb values; do not overwrite deliberate higher targets.
  if (state.settings && (state.settings.dietMode === "Mediterranean" || Number(state.settings.carbLimit) <= 50) && Number(state.settings.carbLimit) <= 50) {
    state.settings.dietMode = "Mediterranean";
    state.settings.carbLimit = 200;
    if (Number(state.settings.vegDayCarbLimit) <= 50) state.settings.vegDayCarbLimit = 225;
    if (Number(state.settings.slackDayCarbLimit) <= 80) state.settings.slackDayCarbLimit = 250;
    try { localStorage.setItem("legends-save", JSON.stringify(state)); } catch (e) {}
  }
  applyTheme();
}
function applyTheme() {
  C = state.theme === "dark" ? DARK_THEME : LIGHT_THEME;
  const root = document.documentElement;
  root.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  Object.entries(C).forEach(([k,v]) => root.style.setProperty(`--${k}`, v));
}
function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  save(); render();
}
function migrateFamiliar() {
  if (state.activeParty && state.activeParty.includes("soel")) {
    state.activeParty = state.activeParty.filter(id => id !== "soel");
  }
  if (state.companionEquipment && state.companionEquipment.soel) {
    delete state.companionEquipment.soel;
  }
}
function migrateCompanionGear() {
  if (!state.companionGear) return;
  Object.entries(state.companionGear).forEach(([companionId, itemId]) => {
    if (!itemId) return;
    const item = COMPANION_GEAR.find(g => g.id === itemId);
    if (!item) return;
    if (!state.companionEquipment[companionId]) state.companionEquipment[companionId] = {};
    if (!state.companionEquipment[companionId][item.slot]) {
      state.companionEquipment[companionId][item.slot] = itemId;
    }
  });
  state.companionGear = {};
}
function save() {
  try {
    state.saveSchemaVersion = 5;
    const prior = localStorage.getItem("legends-save");
    if (prior) localStorage.setItem("legends-save-backup", prior);
    localStorage.setItem("legends-save", JSON.stringify(state));
  } catch (e) {}
}

/* ================= derived helpers ================= */
function todayLog() { return state.daysLog[today()] || { count:0, encounter: encounterForDate(today()), bossDone:false }; }
function findGearItem(id) { return RECIPES.find(x => x.id === id) || BOUNTY_GEAR.find(x => x.id === id); }
function equippedBonus() {
  return Object.values(state.equipment).reduce((acc, id) => {
    if (!id) return acc;
    const r = findGearItem(id);
    if (!r) return acc;
    return { atk: acc.atk + (r.bonus.atk||0), hp: acc.hp + (r.bonus.hp||0), luck: acc.luck + (r.bonus.luck||0) };
  }, { atk:0, hp:0, luck:0 });
}

const ABILITY_GROWTH_ORDER = ["int","dex","con","wis","cha","str"];
function baseAbilityScores(level) {
  const scores = { str:10, dex:10, con:10, int:10, wis:10, cha:10 };
  const points = Math.floor(level/5);
  for (let i=0; i<points; i++) scores[ABILITY_GROWTH_ORDER[i % ABILITY_GROWTH_ORDER.length]] += 1;
  return scores;
}
function equipmentAbilityBonus() {
  const bonus = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
  Object.values(state.equipment).forEach(id => {
    if (!id) return;
    const item = findGearItem(id);
    if (item && item.abilityBonus) Object.entries(item.abilityBonus).forEach(([k,v]) => { bonus[k] = (bonus[k]||0) + v; });
  });
  return bonus;
}
function abilityScores() {
  const base = baseAbilityScores(state.player.level);
  const eq = equipmentAbilityBonus();
  const total = {};
  Object.keys(base).forEach(k => total[k] = base[k] + eq[k]);
  return total;
}
function abilityMod(score) { return Math.floor((score-10)/2); }

function companionLevel(id) { return (state.companionProgress[id] && state.companionProgress[id].level) || 1; }
function companionXp(id) { return (state.companionProgress[id] && state.companionProgress[id].xp) || 0; }
function companionXpToNext(level) { return 20 + level*10; }
function companionLevelBonus(id) { return Math.floor((companionLevel(id)-1) * 1.5); }
function gainCompanionXp(id, amount) {
  if (!state.companionProgress[id]) state.companionProgress[id] = { level:1, xp:0 };
  const prog = state.companionProgress[id];
  prog.xp += amount;
  let leveledUp = false;
  while (prog.xp >= companionXpToNext(prog.level)) {
    prog.xp -= companionXpToNext(prog.level);
    prog.level += 1;
    leveledUp = true;
  }
  return leveledUp;
}

function maxHp() { return state.player.maxHp + equippedBonus().hp + abilityMod(abilityScores().con)*5; }
function passiveActive(id) { const m = PARTY.find(x=>x.id===id); return m && state.player.level >= m.unlockLv; }
function familiarActive() { return passiveActive("soel") && state.familiarOut; }
function familiarTrinketBonus() {
  const item = state.familiarTrinket ? FAMILIAR_TRINKETS.find(t => t.id === state.familiarTrinket) : null;
  return item ? { luckBonus: item.luckBonus, trapBonus: item.trapBonus } : { luckBonus:0, trapBonus:0 };
}
function familiarLuckBonus() {
  if (!familiarActive()) return 0;
  return 1 + familiarTrinketBonus().luckBonus;
}
function familiarTrapBonus() {
  if (!familiarActive()) return 0;
  return 2 + familiarTrinketBonus().trapBonus;
}
function questValue(track) {
  if (track === "level") return state.player.level;
  if (track === "streak") return state.streak;
  if (track === "totalCheckIns") return state.totalCheckIns;
  if (track === "guildDays") return state.guildDays;
  if (track === "craftCount") return state.craftCount || 0;
  if (track === "refineCount") return state.refineCount || 0;
  if (track === "bossesDefeated") return state.bossesDefeated || 0;
  if (track === "locationsToday") return LOCATIONS.filter(l => dayKey(new Date(state.locations[l.id]||0)) === today()).length;
  if (track === "maxBond") return PARTY.some(m => {
    const tiers = SNIPPETS[m.id] || [];
    return tiers.length && (state.affinity[m.id]||0) >= tiers[tiers.length-1].at;
  }) ? 1 : 0;
  if (track.startsWith("mat:")) return state.materials[track.slice(4)] || 0;
  return 0;
}
function canAfford(recipe) {
  const goldOk = (recipe.gold||0) <= state.player.gold;
  const matsOk = Object.entries(recipe.needs).every(([m,q]) => (state.materials[m]||0) >= q);
  const prereqOk = !recipe.requiresCrafted || state.crafted.includes(recipe.requiresCrafted);
  return goldOk && matsOk && prereqOk;
}
function carbLimitForDate(dateKey) {
  if (state.slackDays && state.slackDays.includes(dateKey)) return state.settings.slackDayCarbLimit;
  let base = LUNAR_VEG_DAYS_2026.includes(dateKey) ? state.settings.vegDayCarbLimit : state.settings.carbLimit;
  const pDay = periodDayNumber(dateKey);
  if (pDay && pDay <= 2) base += state.settings.periodSweetBiteBonus;
  return base;
}
function effectiveCarbLimit() { return carbLimitForDate(today()); }
function isSlackDayToday() { return state.slackDays && state.slackDays.includes(today()); }
function toggleSlackDay(dateKey) {
  dateKey = dateKey || today();
  const idx = state.slackDays.indexOf(dateKey);
  if (idx >= 0) { state.slackDays.splice(idx, 1); }
  else { state.slackDays.push(dateKey); }
  save(); render();
  showToast(idx >= 0 ? "Slack Day removed." : `🍰 Slack Day on — carb limit raised to ${state.settings.slackDayCarbLimit}g today. Enjoy it, then back to normal tomorrow.`);
}
function isVegDayToday() { return LUNAR_VEG_DAYS_2026.includes(today()); }
function ensureDaily() {
  const t = today();
  autoEndPeriods();
  checkComeback(t);
  const mk = monthKey(nowShifted());
  ["electricity","electricTopup","phone","wifi"].forEach(billId => {
    const bill = state.bills[billId];
    if (bill.monthKey && bill.monthKey !== mk) {
      bill.streak = bill.paidThisMonth ? bill.streak + 1 : 0;
    }
    if (bill.monthKey !== mk) {
      bill.monthKey = mk;
      bill.paidThisMonth = false;
    }
  });
  if (state.water && state.water.date && state.water.date !== t) {
    const prevDate = state.water.date;
    state.wellnessLog[prevDate] = {
      waterCount: state.water.count,
      waterGoal: state.water.goal,
      waterHit: state.water.count >= state.water.goal,
      carbs: state.tavern ? state.tavern.carbsToday : 0,
      fat: state.tavern ? state.tavern.fatToday : 0,
      protein: state.tavern ? state.tavern.proteinToday : 0,
      kcal: state.tavern ? tavernKcalForEntries(state.tavern.log) : 0,
      carbsOk: state.tavern ? state.tavern.carbsToday <= carbLimitForDate(prevDate) : null,
      sleptEarly: state.dailyReminders ? !!state.dailyReminders.sleptEarly : false,
      morningWater: state.dailyReminders ? !!state.dailyReminders.morningWater : false,
      fedSoel: state.dailyReminders ? !!state.dailyReminders.fedSoel : false,
      focusSessions: state.dailyLog ? (state.dailyLog.focusSessionsToday||0) : 0,
    };
  }
  if (!state.dailyLog || state.dailyLog.date !== t) state.dailyLog = { date:t, crafted:0, refined:0, potionsUsed:0, materialsGathered:0, skirmishToday:0, restToday:0, enemyKillsToday:{}, focusSessionsToday:0 };
  if (!state.dailyTasksClaimed || state.dailyTasksClaimed.date !== t) state.dailyTasksClaimed = { date:t, ids:[] };
  if (!state.water || state.water.date !== t) state.water = { date:t, count:0, goal:(state.water && state.water.goal) || 8 };
  if (!state.tavern || state.tavern.date !== t) {
    const prevDate = state.tavern ? state.tavern.date : null;
    const prevCarbs = state.tavern ? state.tavern.carbsToday : 0;
    let streak = state.tavern ? state.tavern.streak : 0;
    let lastGoodDate = state.tavern ? state.tavern.lastGoodDate : null;
    if (prevDate) {
      state.tavernLog[prevDate] = state.tavern.log;
      const wasGood = prevCarbs <= carbLimitForDate(prevDate);
      if (wasGood) {
        const wasConsecutive = lastGoodDate && (new Date(prevDate) - new Date(lastGoodDate))/86400000 === 1;
        streak = (wasConsecutive || !lastGoodDate) ? streak + 1 : 1;
        lastGoodDate = prevDate;
      } else {
        streak = 0;
      }
    }
    state.tavern = { date:t, carbsToday:0, fatToday:0, proteinToday:0, log:[], streak, lastGoodDate };
    state.tavernLog[t] = state.tavern.log;
  }
  if (!state.dailyReminders || state.dailyReminders.date !== t) state.dailyReminders = { ...(state.dailyReminders || {}), date:t, morningWater:false, fedSoel:false, sleptEarly:false, vitaminD3:false, breakfastPrimadona:false, collagenProbiotics:false, slendacor:false, slimplanetShake:false, nyo3:false, amitriptyline:false, magnesium:false, ashwagandha:false, lCarnitine:false };
  if (!state.soelPlay || state.soelPlay.date !== t) state.soelPlay = { date:t, count:0 };
  if (!state.dayQuest || state.dayQuest.date !== t) state.dayQuest = { date:t, claimed:false, choiceMade:null };
  if (!state.hitListClaimed || state.hitListClaimed.date !== t) state.hitListClaimed = { date:t, claimed:false };
  if (!state.dailyLog.enemyKillsToday) state.dailyLog.enemyKillsToday = {};
  if (state.dailyLog.skirmishToday === undefined) state.dailyLog.skirmishToday = 0;
  if (state.dailyLog.restToday === undefined) state.dailyLog.restToday = 0;
  if (state.dailyLog.focusSessionsToday === undefined) state.dailyLog.focusSessionsToday = 0;
}
function grantReward(gold, xp) {
  xp = Math.round(xp * habitXpMult());
  gold = Math.round(gold * habitGoldMult());
  state.player.gold += gold;
  let newXp = state.player.xp + xp, leveledUp = false;
  while (newXp >= xpToNext(state.player.level)) {
    newXp -= xpToNext(state.player.level);
    state.player.level += 1; state.player.maxHp += 8; state.player.maxMp += 4;
    leveledUp = true;
  }
  state.player.xp = newXp;
  return leveledUp;
}

const REPUTATION_TIERS = [
  { min:0, title:"Newcomer" },
  { min:5, title:"Familiar Face" },
  { min:15, title:"Trusted Face" },
  { min:30, title:"Guild Regular" },
  { min:50, title:"Well Liked" },
  { min:75, title:"Guild Confidant" },
  { min:110, title:"Living Legend of the Guild" },
];
function reputationTier(rep) {
  let tier = REPUTATION_TIERS[0];
  for (const t of REPUTATION_TIERS) { if (rep >= t.min) tier = t; else break; }
  return tier;
}
function nextReputationTier(rep) {
  return REPUTATION_TIERS.find(t => t.min > rep) || null;
}
function reputationDiscount() { return Math.min(0.25, (state.reputation||0) * 0.0025); }
function trackKill(name) {
  state.dailyLog.enemyKillsToday[name] = (state.dailyLog.enemyKillsToday[name]||0) + 1;
  state.huntingKills[name] = (state.huntingKills[name]||0) + 1;
  (state.activeSideQuests||[]).forEach(qid => {
    const sq = SIDE_QUESTS.find(q => q.id === qid);
    if (sq && sq.type === "kill" && sq.target === name) {
      state.sideQuestKillProgress[qid] = (state.sideQuestKillProgress[qid]||0) + 1;
    }
  });
}

function sideQuestState(id) {
  if (state.completedSideQuests.includes(id)) return "completed";
  if (state.activeSideQuests.includes(id)) return "active";
  return "available";
}
function sideQuestProgress(sq) {
  if (sq.type === "fetch") {
    const have = Object.keys(sq.need)[0];
    return { have: Math.min(state.materials[have]||0, sq.need[have]), need: sq.need[have] };
  }
  const have = Math.min(state.sideQuestKillProgress[sq.id]||0, sq.need);
  return { have, need: sq.need };
}
function sideQuestReady(sq) {
  if (sq.type === "fetch") return Object.entries(sq.need).every(([m,q]) => (state.materials[m]||0) >= q);
  return (state.sideQuestKillProgress[sq.id]||0) >= sq.need;
}
function pickupSideQuest(id) {
  const sq = SIDE_QUESTS.find(q => q.id === id);
  if (!sq || sideQuestState(id) !== "available") return;
  state.activeSideQuests.push(id);
  save(); render();
  showToast(`Quest picked up: ${sq.title}`);
}
function turninSideQuest(id) {
  const sq = SIDE_QUESTS.find(q => q.id === id);
  if (!sq || !state.activeSideQuests.includes(id) || !sideQuestReady(sq)) return;
  if (sq.type === "fetch") Object.entries(sq.need).forEach(([m,q]) => { state.materials[m] -= q; });
  state.activeSideQuests = state.activeSideQuests.filter(qid => qid !== id);
  state.completedSideQuests.push(id);
  delete state.sideQuestKillProgress[id];
  gainReputation(2);
  const leveledUp = grantReward(sq.reward.gold||0, sq.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(sq.complete);
}

function gainReputation(amount) { state.reputation = (state.reputation||0) + amount; }

const IDLE_CAP_MINUTES = 480;
const IDLE_MIN_MINUTES = 15;
function idleElapsedMinutes() { return Math.floor((Date.now() - (state.lastIdleClaim || Date.now())) / 60000); }
function idleRewardAvailable() { return idleElapsedMinutes() >= IDLE_MIN_MINUTES; }
function idleRewardPreview() {
  const minutes = Math.min(IDLE_CAP_MINUTES, idleElapsedMinutes());
  const gold = Math.floor(minutes/5) * 2;
  const xp = Math.floor(minutes/5) * 1;
  const materialCount = Math.floor(minutes/60);
  return { minutes, gold, xp, materialCount };
}
function claimIdleReward() {
  const { minutes, gold, xp, materialCount } = idleRewardPreview();
  if (minutes < IDLE_MIN_MINUTES) return;
  ensureDaily();
  const drops = {};
  for (let i=0;i<materialCount;i++) { const m = MATERIALS[Math.floor(Math.random()*MATERIALS.length)]; drops[m] = (drops[m]||0) + 1; }
  Object.entries(drops).forEach(([m,q]) => { state.materials[m] = (state.materials[m]||0) + q; state.dailyLog.materialsGathered += q; });
  const leveledUp = grantReward(gold, xp);
  state.lastIdleClaim = Date.now();
  save(); render();
  const dropsStr = Object.entries(drops).map(([m,q]) => `${q}× ${m}`).join(", ");
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Welcome back! +${gold}g +${xp}xp${dropsStr ? `, ${dropsStr}` : ""}`);
}

function weeklyGuildRewardAvailable() {
  const wk = isoWeekKey(new Date());
  return !(state.weeklyGuildClaimed && state.weeklyGuildClaimed.week === wk && state.weeklyGuildClaimed.claimed);
}
function weeklyGuildRewardAmounts() {
  const tier = reputationTier(state.reputation||0);
  const tierIndex = Math.max(0, REPUTATION_TIERS.indexOf(tier));
  return { gold: 40 + tierIndex*20, xp: 30 + tierIndex*15, tierTitle: tier.title };
}
function claimWeeklyGuildReward() {
  if (!weeklyGuildRewardAvailable()) return;
  const wk = isoWeekKey(new Date());
  const { gold, xp } = weeklyGuildRewardAmounts();
  state.weeklyGuildClaimed = { week: wk, claimed: true };
  gainReputation(2);
  const leveledUp = grantReward(gold, xp);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Weekly Guild Reward claimed! +${gold}g +${xp}xp`);
}

/* ================= returning-player rewards ================= */
const COMEBACK_TIERS = [
  { minDays:30, title:"The Long Road Home", icon:"🌅", gold:300, xp:200, materials:15, potions:{ health_draught:3, focus_elixir:2 }, grace:2, boostDays:5 },
  { minDays:14, title:"A Hero Returns", icon:"🏰", gold:160, xp:110, materials:10, potions:{ health_draught:2, focus_elixir:1 }, grace:1, boostDays:4 },
  { minDays:7,  title:"Welcome Back, Adventurer", icon:"🎒", gold:90, xp:60, materials:6, potions:{ health_draught:2 }, grace:1, boostDays:3 },
  { minDays:4,  title:"Good to See You Again", icon:"☕", gold:50, xp:35, materials:4, potions:{ health_draught:1 }, grace:0, boostDays:3 },
  { minDays:2,  title:"You Came Back!", icon:"🌤️", gold:25, xp:18, materials:2, potions:{}, grace:0, boostDays:2 },
];
function daysBetweenKeys(a, b) { return Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000); }
function checkComeback(t) {
  if (!state.visit || typeof state.visit !== "object") state.visit = { last:null };
  const last = state.visit.last || state.lastCheckInDate;
  if (state.visit.last === t) return;
  state.visit.last = t;
  if (!last) return;
  const gap = daysBetweenKeys(last, t);
  if (gap < 2) return;
  if (state.comeback && !state.comeback.claimed) {
    if (gap > state.comeback.gapDays) state.comeback.gapDays = gap;
  } else {
    state.comeback = { gapDays: gap, since: last, claimed: false };
  }
  save();
}
function comebackTier(gapDays) { return COMEBACK_TIERS.find(tier => gapDays >= tier.minDays) || null; }
function comebackRewardAvailable() { return !!(state.comeback && !state.comeback.claimed && comebackTier(state.comeback.gapDays)); }
function comebackBoostActive() { return !!(state && state.comebackBoostUntil && state.comebackBoostUntil >= today()); }
function claimComebackReward() {
  if (!comebackRewardAvailable()) return;
  const tier = comebackTier(state.comeback.gapDays);
  const scale = rewardScale(state.player.level);
  const gold = Math.round(tier.gold * scale), xp = Math.round(tier.xp * scale);
  const drops = {};
  for (let i=0;i<tier.materials;i++) { const m = MATERIALS[Math.floor(Math.random()*MATERIALS.length)]; drops[m] = (drops[m]||0) + 1; }
  Object.entries(drops).forEach(([m,q]) => { state.materials[m] = (state.materials[m]||0) + q; });
  Object.entries(tier.potions).forEach(([id,q]) => { state.potions[id] = (state.potions[id]||0) + q; });
  if (tier.grace) state.graceTokens = Math.min(3, (state.graceTokens||0) + tier.grace);
  state.comebackBoostUntil = addDaysKey(today(), tier.boostDays - 1);
  state.comeback.claimed = true;
  state.comebackClaims = (state.comebackClaims||0) + 1;
  const leveledUp = grantReward(gold, xp);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`${tier.icon} Welcome back! +${gold}g +${xp}xp · 1.5× XP for ${tier.boostDays} days`);
}
function comebackCardHtml() {
  if (comebackRewardAvailable()) {
    const gap = state.comeback.gapDays, tier = comebackTier(gap), scale = rewardScale(state.player.level);
    const perks = [`+${Math.round(tier.gold*scale)}g`, `+${Math.round(tier.xp*scale)}xp`, `${tier.materials} materials`]
      .concat(Object.entries(tier.potions).map(([id,q]) => `${q}× ${id.replace(/_/g," ")}`))
      .concat(tier.grace ? [`${tier.grace} streak shield${tier.grace>1?"s":""}`] : [])
      .concat([`1.5× XP for ${tier.boostDays} days`]);
    return card(`
      <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.pink}33, ${C.gold}22, ${C.cream})">
        <div style="width:46px;height:46px;border-radius:14px;background:${C.pink}44;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:24px">${tier.icon}</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13.5px;margin:0">${tier.title}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">The guild kept your seat warm for ${gap} days. No guilt — here's a gift.</p>
          <p style="font-size:10.5px;color:${C.mageDeep};margin:4px 0 0;font-weight:600">${perks.join(" · ")}</p>
        </div>
        <button data-act="claimComebackReward" class="disp" style="padding:8px 16px;border-radius:9999px;font-size:11.5px;font-weight:700;flex-shrink:0;background:${C.pink};color:white">Claim</button>
      </div>`);
  }
  if (comebackBoostActive()) {
    return card(`<div style="padding:10px 16px;display:flex;align-items:center;gap:10px;background:${C.pink}22"><span style="font-size:18px">✨</span><p style="font-size:11.5px;margin:0;color:${C.ink}"><b>Comeback Blessing</b> — 1.5× XP until ${state.comebackBoostUntil}</p></div>`);
  }
  return "";
}

function weeklyRecapAvailable() {
  const wk = isoWeekKey(new Date());
  if (state.weeklyRecapSeen && state.weeklyRecapSeen.week === wk) return false;
  return insightsSummary(7).daysLogged > 0;
}
function dismissWeeklyRecap() {
  state.weeklyRecapSeen = { week: isoWeekKey(new Date()) };
  save(); render();
}

function currentChapter() {
  return STORY_CHAPTERS.find(c => state.player.level >= c.unlockLv && !state.storyProgress.read.includes(c.id)) || null;
}
function nextLockedChapter() {
  return STORY_CHAPTERS.find(c => !state.storyProgress.read.includes(c.id) && state.player.level < c.unlockLv) || null;
}
function currentStrongholdStage() {
  return STRONGHOLD_STAGES.find(s => state.player.level >= s.unlockLv && !state.strongholdProgress.read.includes(s.id)) || null;
}
function nextLockedStrongholdStage() {
  return STRONGHOLD_STAGES.find(s => !state.strongholdProgress.read.includes(s.id) && state.player.level < s.unlockLv) || null;
}
function currentCompanionQuest(companionId) {
  const quests = COMPANION_QUESTS[companionId];
  if (!quests) return null;
  const aff = state.affinity[companionId] || 0;
  return quests.find(q => aff >= q.affReq && !state.companionQuestProgress.read.includes(q.id)) || null;
}
function ensureBirthdayYear() {
  const y = new Date().getFullYear();
  if (state.birthdaysCelebrated.year !== y) state.birthdaysCelebrated = { year:y, ids:[] };
}
function currentBirthdayMoment() {
  ensureBirthdayYear();
  const now = new Date();
  return BIRTHDAY_MOMENTS.find(b => b.month === now.getMonth()+1 && b.day === now.getDate() && !state.birthdaysCelebrated.ids.includes(b.id)) || null;
}
function openBirthdayMoment() {
  const b = currentBirthdayMoment();
  if (!b) return;
  ui.showBirthday = true;
  ui.birthdayPage = 0;
  render();
}
function closeBirthdayMoment() { ui.showBirthday = false; render(); }
function birthdayMomentNext() {
  const b = currentBirthdayMoment();
  if (!b) return;
  if (ui.birthdayPage < b.pages.length - 1) { ui.birthdayPage += 1; render(); return; }
  ensureBirthdayYear();
  state.birthdaysCelebrated.ids.push(b.id);
  const leveledUp = grantReward(b.reward.gold||0, b.reward.xp||0);
  if (b.companionId) state.affinity[b.companionId] = (state.affinity[b.companionId]||0) + 1;
  ui.showBirthday = false;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`🎂 Happy birthday, ${b.companionId ? PARTY.find(p=>p.id===b.companionId).name : "San"}!`);
}
function todaysHitList() {
  const idx = hashDay(today() + "-hitlist") % HIT_LIST.length;
  return HIT_LIST[idx];
}
function hitListValue(target) {
  const kills = state.dailyLog.enemyKillsToday || {};
  if (target === "any") return Object.values(kills).reduce((a,b) => a+b, 0);
  return kills[target] || 0;
}
function dayQuestValue(track) {
  if (track === "totalCheckInsToday") return todayLog().count;
  if (track === "restToday") return state.dailyLog.restToday || 0;
  if (track === "locationsToday") return questValue("locationsToday");
  if (track.startsWith("visit:")) {
    const locId = track.slice(6);
    const last = state.locations[locId] || 0;
    return (last && dayKey(new Date(last)) === today()) ? 1 : 0;
  }
  if (track.startsWith("mat:")) return questValue(track);
  return 0;
}
function todaysDayQuest() {
  const idx = hashDay(today() + "-dayquest") % DAY_QUESTS.length;
  return DAY_QUESTS[idx];
}
function todaysTasks() {
  const idxs = TASK_POOL.map((_,i) => i);
  let s = hashDay(today() + "-tasks");
  const picked = [];
  while (picked.length < 3 && idxs.length) {
    s = (s * 1103515245 + 12345) >>> 0;
    picked.push(idxs.splice(s % idxs.length, 1)[0]);
  }
  return picked.map(i => TASK_POOL[i]);
}
function todaysBounties() {
  const idxs = BOUNTY_POOL.map((_,i) => i);
  let s = hashDay(today() + "-bounties");
  const picked = [];
  while (picked.length < 2 && idxs.length) {
    s = (s * 1103515245 + 12345) >>> 0;
    picked.push(idxs.splice(s % idxs.length, 1)[0]);
  }
  return picked.map(i => BOUNTY_POOL[i]);
}
function weeklyCallsCount() {
  const wk = isoWeekKey(new Date());
  return Object.entries(state.daysLog).reduce((sum, [dateStr, entry]) =>
    isoWeekKey(new Date(dateStr)) === wk ? sum + (entry.count||0) : sum, 0);
}

/* ================= actions ================= */
function showToast(text) {
  try { rpgOnToast(text); } catch (e) {}
  ui.toast = text;
  clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => { ui.toast = null; render(); }, 2600);
  render();
}

function raidCost() { return state.equipment.trinket === "forgemasters_seal" ? 3 : 4; }
function expeditionCost() { return state.equipment.trinket === "endless_circuit" ? 2 : 3; }
function beginRaid() {
  const cost = raidCost();
  const { charges } = getCharges(state, ui.now);
  if (charges < cost) return;
  if ((state.activeParty||[]).length < 3) { showToast("Bring at least 3 companions before starting a Raid."); return; }
  const boss = pickBossForLevel(state.player.level);
  const enemyMaxHp = Math.round((18 + state.player.level*6) * boss.hpMult * 1.8 * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
  ui.encounter = { isBoss:true, isRaid:true, bossId:boss.id, enemyName:`${boss.name} (Raid)`, cost, phaseSeen:0, enemyHp:enemyMaxHp, enemyMaxHp, log:[boss.intro], resolved:false };
  render();
}

function hireMercenary(mercId) {
  const merc = MERCENARIES.find(m => m.id === mercId);
  if (!merc || state.player.gold < merc.cost) return;
  state.player.gold -= merc.cost;
  state.hiredMercenary = mercId;
  save(); render();
  showToast(`${merc.icon} ${merc.line}`);
}
function dismissMercenary() { state.hiredMercenary = null; save(); render(); }
function openDragonHunt() { ui.showDragonHunt = true; render(); }
function closeDragonHunt() { ui.showDragonHunt = false; render(); }

function beginDragonHunt(dragonId) {
  const dragon = DRAGONS.find(d => d.id === dragonId);
  if (!dragon) return;
  if ((state.dragonSigns||0) < DRAGON_SIGN_COST) return;
  if ((state.activeParty||[]).length < 5) { showToast("Bring at least 5 companions before hunting a dragon."); return; }
  const cost = 4;
  const { charges } = getCharges(state, ui.now);
  if (charges < cost) return;
  state.dragonSigns -= DRAGON_SIGN_COST;
  const enemyMaxHp = Math.round((30 + state.player.level*8) * dragon.hpMult * 2.2 * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
  const log = [dragon.intro];
  const mercenaryId = state.hiredMercenary;
  if (mercenaryId) {
    const merc = MERCENARIES.find(m => m.id === mercenaryId);
    if (merc) log.push(`${merc.icon} ${merc.name} joins the hunt.`);
    state.hiredMercenary = null;
  }
  ui.encounter = { isBoss:true, isDragon:true, bossId:dragon.id, mercenaryId, enemyName:dragon.name, cost, phaseSeen:0, enemyHp:enemyMaxHp, enemyMaxHp, log, resolved:false };
  ui.showDragonHunt = false;
  save(); render();
}

function applyMercenaryStrike(enc) {
  if (!enc.mercenaryId || encAllDefeated(enc)) return;
  const merc = MERCENARIES.find(m => m.id === enc.mercenaryId);
  if (!merc) return;
  const roll = rollD20();
  const hitBonus = Math.floor(state.player.level/4) + merc.hitBonus;
  const AC = encAC(enc.isBoss);
  if (roll === 1) { enc.log.push(`${merc.name} swings and misses.`); return; }
  const isCrit = roll === 20;
  if (!isCrit && roll + hitBonus < AC) { enc.log.push(`${merc.name}'s strike glances off.`); return; }
  let dmg = rollDice(1,8) + merc.dmgBonus;
  if (isCrit) dmg = dmg * 2;
  encDealDamage(enc, dmg);
  enc.log.push(`${merc.name} strikes for ${dmg}${isCrit ? " (critical!)" : ""}.`);
}

function rollEnemyCount(level) {
  if (level < 5) return 1;
  const roll = Math.random();
  if (roll < 0.5) return 1;
  if (roll < 0.85) return 2;
  return 3;
}

function beginCall() {
  const { charges } = getCharges(state, ui.now);
  const tLog = todayLog();
  const isBossDay = tLog.encounter === "Boss Day" && !tLog.bossDone;
  const cost = isBossDay ? 2 : 1;
  if (charges < cost) return;
  if (isBossDay) {
    const boss = pickBossForLevel(state.player.level);
    const enemyMaxHp = Math.round((18 + state.player.level*6) * boss.hpMult * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
    ui.encounter = { isBoss:true, bossId:boss.id, enemyName:boss.name, cost, phaseSeen:0, enemyHp:enemyMaxHp, enemyMaxHp, log:[boss.intro], resolved:false };
  } else {
    const count = rollEnemyCount(state.player.level);
    const chosen = Array.from({length: count}).map(() => ENEMIES[Math.floor(Math.random()*ENEMIES.length)]);
    const enemies = chosen.map(e => {
      const maxHp = Math.round((18 + state.player.level*6) * e.hpMod * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
      return { name: e.name, hp: maxHp, maxHp };
    });
    const introLines = count === 1 ? [chosen[0].intro] : [`${count} enemies close in around you.`, ...chosen.map(e => e.intro)];
    ui.encounter = { isBoss:false, cost, enemies, targetIndex:0, log: introLines, resolved:false };
  }
  render();
}

function openHuntingGrounds() { ui.showHuntingGrounds = true; render(); }
function closeHuntingGrounds() { ui.showHuntingGrounds = false; render(); }
function beginHunt(monsterId) {
  const monster = HUNTING_MONSTERS.find(m => m.id === monsterId);
  if (!monster) return;
  const { charges } = getCharges(state, ui.now);
  const cost = 1;
  if (charges < cost) return;
  const enemyMaxHp = Math.round((20 + state.player.level*5.5) * monster.hpMod * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
  ui.encounter = { isBoss:false, isHunt:true, cost, enemies:[{ name:monster.name, hp:enemyMaxHp, maxHp:enemyMaxHp }], targetIndex:0, log:[monster.intro], resolved:false };
  ui.showHuntingGrounds = false;
  render();
}

function rollD20() { return 1 + Math.floor(Math.random()*20); }
function rollDice(count, sides) { let t = 0; for (let i=0;i<count;i++) t += 1 + Math.floor(Math.random()*sides); return t; }

function encAllDefeated(enc) {
  if (enc.enemies) return enc.enemies.every(e => e.hp <= 0);
  return enc.enemyHp <= 0;
}
function encDealDamage(enc, dmg, targetIdx) {
  if (enc.enemies) {
    const idx = targetIdx !== undefined ? targetIdx : enc.targetIndex;
    const target = enc.enemies[idx];
    if (!target) return;
    target.hp = Math.max(0, target.hp - dmg);
    if (target.hp <= 0 && idx === enc.targetIndex) {
      const nextAlive = enc.enemies.findIndex(e => e.hp > 0);
      if (nextAlive >= 0) enc.targetIndex = nextAlive;
    }
  } else {
    enc.enemyHp = Math.max(0, enc.enemyHp - dmg);
  }
}
function encRandomAliveIndex(enc) {
  if (!enc.enemies) return -1;
  const aliveIdxs = enc.enemies.map((e,i)=>i).filter(i => enc.enemies[i].hp > 0);
  if (!aliveIdxs.length) return -1;
  return aliveIdxs[Math.floor(Math.random()*aliveIdxs.length)];
}
function selectTarget(idx) {
  const enc = ui.encounter;
  if (!enc || !enc.enemies) return;
  const i = parseInt(idx, 10);
  if (enc.enemies[i] && enc.enemies[i].hp > 0) { enc.targetIndex = i; render(); }
}

function rollAndApplyDamage(enc, isBoss, spell) {
  const eb = equippedBonus();
  const abs = abilityScores();
  const dexMod = abilityMod(abs.dex);
  const intMod = abilityMod(abs.int);
  const focusBonus = state.focusBuff > 0 ? 2 : 0;
  const evokerMult = state.specialization === "evoker" ? 1.15 : 1;
  const divinerBonus = state.specialization === "diviner" ? 2 : 0;

  if (spell.autoHit) {
    let dmg = Math.round((rollDice(spell.diceCount, spell.diceSides) + (spell.flatBonus||0) + intMod + focusBonus) * evokerMult);
    encDealDamage(enc, dmg);
    enc.log.push(`${spell.name} strikes true for ${dmg} damage.`);
    pushFx("enemy", `-${dmg}`, "hit");
    if (spell.vampiric) { const heal = state.specialization === "necromancer" ? dmg : Math.round(dmg/2); state.player.hp = Math.min(maxHp(), state.player.hp + heal); enc.log.push(`You drain ${heal} HP back.`); pushFx("player", `+${heal}`, "heal"); }
    if (spell.fullHeal) { state.player.hp = maxHp(); enc.log.push(`You're restored completely — ${maxHp()}/${maxHp()} HP.`); pushFx("player", "FULL HEAL", "heal"); }
    if (spell.dot) enc.acidTick = rollDice(spell.dotDice[0], spell.dotDice[1]);
    return;
  }

  const luckBonus = eb.luck + familiarLuckBonus();
  const debuffPenalty = (enc.hitPenaltyRounds > 0) ? (enc.hitPenalty||0) : 0;
  const hitBonus = Math.floor(state.player.level/4) + luckBonus + dexMod + divinerBonus - debuffPenalty;
  const AC = encAC(isBoss);
  const roll = rollD20();

  if (roll === 1) {
    enc.log.push(`${spell.name} fizzles completely on a natural 1.`);
    pushFx("enemy", "FIZZLE", "fumble");
    return;
  }
  const isCrit = roll === 20;
  const total = roll + hitBonus;
  if (!isCrit && total < AC) {
    enc.log.push(`You roll ${roll} (+${hitBonus} = ${total}) vs AC ${AC} — ${spell.name} slips past.`);
    pushFx("enemy", "MISS", "miss");
    return;
  }
  let dmg = Math.round((rollDice(spell.diceCount, spell.diceSides) + Math.round(state.player.level*0.8) + eb.atk + intMod + focusBonus + (passiveActive("zaki")?2:0)) * evokerMult);
  if (isCrit) dmg = dmg * 2;
  encDealDamage(enc, dmg);
  enc.log.push(isCrit ? `Natural 20! ${spell.name} critically hits for ${dmg} damage!` : `You roll ${roll} (+${hitBonus} = ${total}) — ${spell.name} hits for ${dmg} damage.`);
  pushFx("enemy", `-${dmg}`, isCrit ? "crit" : "hit");
  if (spell.vampiric) { const heal = state.specialization === "necromancer" ? dmg : Math.round(dmg/2); state.player.hp = Math.min(maxHp(), state.player.hp + heal); enc.log.push(`You drain ${heal} HP back.`); pushFx("player", `+${heal}`, "heal"); }
  if (spell.dot) enc.acidTick = rollDice(spell.dotDice[0], spell.dotDice[1]);
}

const REP_BONUS_SCENE = {
  title: "The Guild Remembers", icon: "🏅",
  pages: [
    "Word travels fast in a guild this size, and lately what it's been saying is about you.",
    "Aisyah brings it up first, typically blunt about it: \"You're basically a fixture at this point. Might as well get a nameplate.\"",
    "Joel says it more simply, the way he says most things that matter: \"People notice when someone keeps showing up. We noticed.\"",
    "Nobody makes a big thing of it. That's sort of the point — you didn't do this for a ceremony. You did it because you kept choosing to. This is just what that adds up to, eventually.",
  ],
  reward: { gold:150, xp:100 },
};
function openRepBonus() {
  if ((state.reputation||0) < 75 || state.repBonusClaimed) return;
  ui.showRepBonus = true;
  ui.repBonusPage = 0;
  render();
}
function closeRepBonus() { ui.showRepBonus = false; render(); }
function repBonusNext() {
  if (!ui.showRepBonus) return;
  if (ui.repBonusPage < REP_BONUS_SCENE.pages.length - 1) { ui.repBonusPage += 1; render(); return; }
  state.repBonusClaimed = true;
  const leveledUp = grantReward(REP_BONUS_SCENE.reward.gold, REP_BONUS_SCENE.reward.xp);
  ui.showRepBonus = false;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast("The guild remembers. +150g +100xp");
}

function chooseSpecialization(id) {
  if (state.specialization) return;
  const spec = SPECIALIZATIONS.find(s => s.id === id);
  if (!spec || state.player.level < spec.unlockLv) return;
  state.specialization = id;
  ui.showSpecPicker = false;
  save(); render();
  showToast(`You've specialized as a${["a","e","i","o","u"].includes(spec.name[0].toLowerCase())?"n":""} ${spec.name}.`);
}
function openSpecPicker() {
  if (state.specialization || state.player.level < 15) return;
  ui.showSpecPicker = true;
  render();
}
function closeSpecPicker() { ui.showSpecPicker = false; render(); }

function performSpell(enc, isBoss, spellId) {
  const spell = SPELLS.find(s => s.id === spellId) || SPELLS[0];
  const isHasteFamily = spell.kind === "buff" && (spell.effect === "haste" || spell.effect === "improved_haste" || spell.effect === "time_stop");
  const effectiveCost = (isHasteFamily && state.specialization === "enchanter") ? Math.round(spell.mpCost * 0.7) : spell.mpCost;
  if (state.player.level < spell.unlockLv || state.player.mp < effectiveCost) return;
  state.player.mp -= effectiveCost;

  if (enc.acidTick) {
    encDealDamage(enc, enc.acidTick);
    enc.log.push(`The acid burns for ${enc.acidTick} more damage.`);
    enc.acidTick = 0;
    if (encAllDefeated(enc)) return;
  }

  if (spell.kind === "buff") {
    if (spell.effect === "haste") {
      enc.log.push("You cast Haste — time seems to slow around you.");
      rollAndApplyDamage(enc, isBoss, SPELLS[0]);
      if (!encAllDefeated(enc)) rollAndApplyDamage(enc, isBoss, SPELLS[0]);
    } else if (spell.effect === "improved_haste") {
      enc.log.push("You cast Improved Haste — you move in triplicate.");
      for (let i=0;i<3 && !encAllDefeated(enc);i++) rollAndApplyDamage(enc, isBoss, SPELLS[0]);
    } else if (spell.effect === "time_stop") {
      enc.log.push("You cast Time Stop — the world holds still around you.");
      for (let i=0;i<4 && !encAllDefeated(enc);i++) rollAndApplyDamage(enc, isBoss, SPELLS[0]);
    } else if (spell.effect === "stoneskin") {
      enc.log.push("Your skin turns to stone — the next blow will glance off.");
      enc.stoneskinReady = true;
    }
    return;
  }

  rollAndApplyDamage(enc, isBoss, spell);
}

function applyPartyStrikes(enc, isBoss) {
  const strMod = abilityMod(abilityScores().str);
  const leveledCompanions = [];
  (state.activeParty||[]).forEach(pid => {
    if (encAllDefeated(enc)) return;
    const member = PARTY.find(p => p.id === pid);
    if (!member || state.player.level < member.unlockLv) return;
    const equipped = state.companionEquipment[pid] || {};
    const slotKeys = ["weapon","armor","gloves","trinket","amulet","cloak","ring1","ring2"];
    let gearHit = 0, gearDmg = 0;
    slotKeys.forEach(sk => {
      const item = equipped[sk] ? COMPANION_GEAR.find(g => g.id === equipped[sk]) : null;
      if (item) { gearHit += item.hitBonus; gearDmg += item.dmgBonus; }
    });
    const lvlBonus = companionLevelBonus(pid);
    const roll = rollD20();
    const hitBonus = Math.floor(state.player.level/4) + gearHit + Math.floor(lvlBonus/3);
    const AC = encAC(isBoss);
    const targetIdx = enc.enemies ? encRandomAliveIndex(enc) : undefined;
    const targetName = enc.enemies ? (enc.enemies[targetIdx] ? enc.enemies[targetIdx].name : member.name) : null;
    if (gainCompanionXp(pid, 2)) leveledCompanions.push(member.name);
    if (roll === 1) { enc.log.push(`${member.name} swings and misses completely.`); return; }
    const isCrit = roll === 20;
    if (!isCrit && roll + hitBonus < AC) { enc.log.push(`${member.name}'s strike glances off.`); return; }
    let pdmg = rollDice(1,6) + Math.round(2 + state.player.level*0.5) + strMod + gearDmg + lvlBonus;
    if (isCrit) pdmg = pdmg * 2;
    encDealDamage(enc, pdmg, targetIdx);
    enc.log.push(`${member.name} strikes ${targetName ? targetName+" " : ""}for ${pdmg}${isCrit ? " (critical!)" : ""}.`);
  });
  if (leveledCompanions.length) {
    setTimeout(() => showToast(`${leveledCompanions.join(", ")} leveled up!`), 350);
  }
}

function triggerBossAbility(enc, boss) {
  const ability = boss.ability;
  if (!ability) return;
  if (ability.type === "heal") {
    const healAmt = Math.max(1, Math.round(enc.enemyMaxHp * ability.frac));
    enc.enemyHp = Math.min(enc.enemyMaxHp, enc.enemyHp + healAmt);
    enc.log.push(`${ability.line} (+${healAmt} HP)`);
  } else if (ability.type === "debuff") {
    if (ability.stat === "hit") {
      enc.hitPenalty = ability.amount;
      enc.hitPenaltyRounds = ability.rounds;
      enc.log.push(`${ability.line} (-${ability.amount} to-hit for ${ability.rounds} rounds)`);
    } else if (ability.stat === "mp") {
      const drained = Math.min(state.player.mp, ability.amount);
      state.player.mp -= drained;
      enc.log.push(`${ability.line} (-${drained} MP)`);
    }
  } else if (ability.type === "summon") {
    if (!enc.bossAdd || enc.bossAdd.hp <= 0) {
      const addMaxHp = Math.max(5, Math.round(enc.enemyMaxHp * ability.hpFrac));
      enc.bossAdd = { name: ability.name, icon: ability.icon, hp: addMaxHp, maxHp: addMaxHp };
      enc.log.push(`${ability.line} (${ability.name} joins the fight)`);
    } else {
      enc.log.push(ability.line);
    }
  }
}

function attackBossAddCore(enc) {
  if (!enc || enc.resolved || !enc.bossAdd || enc.bossAdd.hp <= 0) return;
  const abs = abilityScores();
  const debuffPenalty = (enc.hitPenaltyRounds > 0) ? (enc.hitPenalty||0) : 0;
  const hitBonus = Math.floor(state.player.level/4) + abilityMod(abs.dex) - debuffPenalty;
  const roll = rollD20();
  if (roll === 1) {
    enc.log.push(`You swing at ${enc.bossAdd.name} and miss completely.`);
  } else {
    const isCrit = roll === 20;
    const AC = 8;
    if (!isCrit && roll + hitBonus < AC) {
      enc.log.push(`You roll ${roll} (+${hitBonus}) vs AC ${AC} — your strike on ${enc.bossAdd.name} misses.`);
    } else {
      let dmg = rollDice(2,6) + Math.round(state.player.level*0.6) + abilityMod(abs.int);
      if (isCrit) dmg = dmg * 2;
      enc.bossAdd.hp = Math.max(0, enc.bossAdd.hp - dmg);
      enc.log.push(`You strike ${enc.bossAdd.name} for ${dmg}${enc.bossAdd.hp <= 0 ? " — it's destroyed!" : ""}.`);
    }
  }
  resolveBossRoundAftermath(enc);
}
function attackBossAdd() { attackBossAddCore(ui.encounter); }

function findBossOrDragon(id) { return BOSSES.find(b => b.id === id) || DRAGONS.find(d => d.id === id); }

function resolveBossRoundAftermath(enc) {
  if (enc.hitPenaltyRounds > 0) { enc.hitPenaltyRounds -= 1; if (enc.hitPenaltyRounds <= 0) enc.hitPenalty = 0; }
  const boss = findBossOrDragon(enc.bossId);
  const ratio = enc.enemyHp / enc.enemyMaxHp;
  if (enc.phaseSeen === 0 && ratio <= 0.66) { enc.log.push(boss.phaseLines[0]); enc.phaseSeen = 1; triggerBossAbility(enc, boss); }
  else if (enc.phaseSeen === 1 && ratio <= 0.33) { enc.log.push(boss.phaseLines[1]); enc.phaseSeen = 2; triggerBossAbility(enc, boss); }
  if (enc.stoneskinReady) {
    enc.log.push("Your Stoneskin absorbs the blow completely!");
    enc.stoneskinReady = false;
    pushFx("player", "BLOCKED", "miss");
  } else {
    const wisMod = abilityMod(abilityScores().wis);
    let baseRetaliation = enc.isDragon ? Math.round(10 + Math.random()*12) : enc.isRaid ? Math.round(7 + Math.random()*9) : Math.round(3 + Math.random()*5);
    if (enc.bossAdd && enc.bossAdd.hp > 0) baseRetaliation += 3;
    let retaliation = Math.max(1, baseRetaliation - wisMod);
    if (state.specialization === "abjurer") retaliation = Math.max(1, Math.round(retaliation * 0.75));
    state.player.hp = Math.max(1, state.player.hp - retaliation);
    enc.log.push(`It hits back for ${retaliation} damage. (${state.player.hp}/${maxHp()} HP)`);
    pushFx("player", `-${retaliation}`, "retaliation");
  }
  save(); render();
}

function castSpell(spellId) {
  const enc = ui.encounter;
  if (!enc || enc.resolved) return;
  performSpell(enc, enc.isBoss, spellId || "arcane_bolt");
  applyPartyStrikes(enc, enc.isBoss);
  if (enc.mercenaryId) applyMercenaryStrike(enc);

  if (encAllDefeated(enc)) { resolveVictory(); render(); return; }

  if (enc.isBoss) {
    resolveBossRoundAftermath(enc);
    return;
  } else if (enc.enemies) {
    const aliveCount = enc.enemies.filter(e => e.hp > 0).length;
    if (aliveCount >= 2) {
      if (enc.stoneskinReady) {
        enc.log.push("Your Stoneskin absorbs the blow completely!");
        enc.stoneskinReady = false;
      } else {
        const wisMod = abilityMod(abilityScores().wis);
        const retaliation = Math.max(0, Math.round(1 + Math.random()*3) - wisMod);
        if (retaliation > 0) {
          state.player.hp = Math.max(1, state.player.hp - retaliation);
          enc.log.push(`Surrounded by ${aliveCount} — you take ${retaliation} damage. (${state.player.hp}/${maxHp()} HP)`);
        }
      }
      save();
    }
  }
  render();
}

function resolveVictory() {
  const enc = ui.encounter;
  const isBoss = enc.isBoss;
  const enemyCount = enc.enemies ? enc.enemies.length : 1;
  const mult = (isBoss ? 3 : 1) * (enc.isRaid ? 2.2 : 1) * (enc.enemies ? (0.7 + enemyCount*0.4) : 1) * rewardScale(state.player.level) * (state.eliteMode ? 1.75 : 1);
  const goldBonus = (passiveActive("aisyah") ? (state.questFlags.aisyahBonus ? 1.35 : 1.2) : 1) * (1 + abilityMod(abilityScores().cha)*0.05);
  const xpBonus = passiveActive("mezstorm") ? 1.15 : 1;
  let baseGold = Math.round((6 + Math.random()*8) * goldBonus * mult * habitGoldMult());
  let baseXp = Math.round((10 + Math.random()*8 + state.streak) * xpBonus * mult * habitXpMult());
  const dropCount = (Math.random() < (passiveActive("senedra")?0.65:0.4) ? 2 : 1) + (isBoss ? 2 : 0) + (enc.isRaid ? 2 : 0) + Math.max(0, enemyCount-1) + (state.eliteMode ? 1 : 0);
  let drops = {};
  const dropCountFinal = dropCount + (habitBuffs().sleep && Math.random() < 0.5 ? 1 : 0) + mealDrops();
  for (let i=0;i<dropCountFinal;i++){ const m = MATERIALS[Math.floor(Math.random()*MATERIALS.length)]; drops[m]=(drops[m]||0)+1; }
  if (isBoss) {
    drops["Legend Shard"] = (drops["Legend Shard"]||0) + (state.player.level >= 40 ? 2 : 1) + (enc.isRaid ? 2 : 0);
    if (enc.bossId === "relapse_tide" || enc.bossId === "comparison_specter") {
      drops["Echo Shard"] = (drops["Echo Shard"]||0) + 1 + (enc.isRaid ? 1 : 0);
    }
    if (enc.isRaid && state.player.level >= 60) {
      drops["Ascendant Core"] = (drops["Ascendant Core"]||0) + 1;
    }
    if (enc.isDragon) {
      drops["Dragon Scale"] = (drops["Dragon Scale"]||0) + 2 + Math.floor(Math.random()*2);
    }
  }
  if (enc.isFree) { const fr = wildsScaleRewards(enc, { gold: baseGold, xp: baseXp }); baseGold = fr.gold; baseXp = fr.xp; drops = fr.drops; }
  enc.resolved = true;
  const victoryLine = isBoss ? `${enc.enemyName} shatters into scattered light.`
    : enc.enemies ? (enemyCount > 1 ? "The last of them dissolves into motes of light." : `${enc.enemies[0].name} dissolves into motes of light.`)
    : `${enc.enemyName} dissolves into motes of light.`;
  enc.log.push(victoryLine, `+${baseGold} gold, +${baseXp} XP`);
  enc.reward = { gold: baseGold, xp: baseXp, drops };
}

function claimCall() {
  const enc = ui.encounter;
  if (!enc || !enc.resolved) return;
  if (enc.isFree) return claimFreeFight();
  const { gold, xp, drops } = enc.reward;
  const cost = enc.cost || 1;
  const wasBoss = enc.isBoss;
  const t = today();
  const tLog = todayLog();
  ensureDaily();

  const isNewDay = state.lastCheckInDate !== t;
  const prevDate = state.lastCheckInDate ? new Date(state.lastCheckInDate) : null;
  const wasYesterday = prevDate && (new Date(t) - prevDate)/86400000 === 1;
  const streakWouldBreak = isNewDay && prevDate && !wasYesterday;
  const usedGrace = streakWouldBreak && (state.graceTokens||0) > 0;
  const newStreak = isNewDay ? ((wasYesterday || !prevDate || usedGrace) ? (prevDate ? state.streak+1 : 1) : 1) : state.streak;

  let newXp = state.player.xp + xp, newLevel = state.player.level;
  let newMaxHp = state.player.maxHp, newMaxMp = state.player.maxMp, leveledUp = false;
  while (newXp >= xpToNext(newLevel)) { newXp -= xpToNext(newLevel); newLevel++; newMaxHp += 8; newMaxMp += 4; leveledUp = true; }

  Object.entries(drops).forEach(([m,q]) => { state.materials[m] = (state.materials[m]||0) + q; state.dailyLog.materialsGathered += q; });

  const dayEntry = { count: tLog.count + 1, encounter: tLog.encounter, bossDone: tLog.bossDone || (wasBoss && !enc.isRaid) };
  const newGuildDays = tLog.encounter === "Guild Day" && tLog.count === 0 ? state.guildDays + 1 : state.guildDays;
  if (wasBoss) { state.bossesDefeated = (state.bossesDefeated||0) + 1; state.bossesKilled[enc.bossId] = (state.bossesKilled[enc.bossId]||0) + 1; if (enc.isRaid) state.raidsCompleted = (state.raidsCompleted||0) + 1; }
  else if (enc.enemies) enc.enemies.forEach(e => trackKill(e.name));
  else trackKill(enc.enemyName);
  const foundDragonSign = !!enc.isHunt && Math.random() < 0.15;
  if (foundDragonSign) state.dragonSigns = (state.dragonSigns||0) + 1;

  const spent = spendCharge(state, ui.now, cost);
  if (!spent) { ui.encounter = null; render(); return; }

  const unlockedIds = PARTY.filter(m => newLevel >= m.unlockLv).map(m => m.id);
  const chosen = unlockedIds[Math.floor(Math.random()*unlockedIds.length)];
  const newAff = (state.affinity[chosen]||0) + 1;
  const hitSnippet = (SNIPPETS[chosen]||[]).find(sn => sn.at === newAff);

  state.player.xp = newXp; state.player.level = newLevel;
  state.player.maxHp = newMaxHp; state.player.maxMp = newMaxMp;
  state.player.hp = Math.min(newMaxHp, state.player.hp + (passiveActive("eliz")?6:0) + 20);
  state.player.gold += gold;
  state.totalCheckIns += 1; state.streak = newStreak; state.lastCheckInDate = t;
  if (usedGrace) state.graceTokens = Math.max(0, state.graceTokens - 1);
  if (newStreak > 0 && newStreak % 7 === 0 && newStreak > (state.graceMilestoneReached||0)) {
    state.graceTokens = Math.min(3, (state.graceTokens||0) + 1);
    state.graceMilestoneReached = newStreak;
  }
  state.daysLog[t] = dayEntry; state.guildDays = newGuildDays;
  state.focusBuff = Math.max(0, state.focusBuff - 1);
  state.charges = spent.charges; state.chargeAnchor = spent.chargeAnchor;
  state.affinity[chosen] = newAff;

  ui.encounter = null;
  save(); render();

  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${newLevel}.`), 300);
  else if (usedGrace) setTimeout(() => showToast(`🛡️ A Grace Token protected your streak — still at ${newStreak}. (${state.graceTokens} left)`), 300);
  else if (foundDragonSign) setTimeout(() => showToast(`🐉 A Dragon Sign! You now have ${state.dragonSigns}.`), 300);
  else if (hitSnippet) { const name = PARTY.find(m=>m.id===chosen).name; setTimeout(() => showToast(`${name}: ${hitSnippet.line}`), 300); }
  else showToast(wasBoss ? "Boss defeated. That's a good break." : "Call answered. The scroll can wait.");
}

function trainingAttack() {
  const goldBonus = (passiveActive("aisyah") ? (state.questFlags.aisyahBonus ? 1.35 : 1.2) : 1) * (1 + abilityMod(abilityScores().cha)*0.05);
  const gold = Math.round((2 + Math.random()*3) * goldBonus);
  const xp = 3 + Math.floor(Math.random()*3);
  const dropMat = Math.random() < 0.2 ? MATERIALS[Math.floor(Math.random()*MATERIALS.length)] : null;
  ensureDaily();
  if (dropMat) { state.materials[dropMat] = (state.materials[dropMat]||0) + 1; state.dailyLog.materialsGathered += 1; }
  state.trainingHits = (state.trainingHits||0) + 1;
  const leveledUp = grantReward(gold, xp);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Dummy struck! +${gold}g +${xp}xp${dropMat ? `, +1 ${dropMat}` : ""}`);
}

function visitLocation(id) {
  const loc = LOCATIONS.find(l => l.id === id);
  if (state.player.level < (loc.unlockLv||1)) return;
  const last = state.locations[id] || 0;
  if (ui.now - last < LOCATION_COOLDOWN_MS) return;
  ensureDaily();
  const line = loc.flavor[Math.floor(Math.random()*loc.flavor.length)];
  const gold = 5 + Math.floor(Math.random()*16);
  const foundMaterial = Math.random() < 0.4;
  const bonusMaterial = foundMaterial && Math.random() < 0.3;
  const mat = MATERIALS[Math.floor(Math.random()*MATERIALS.length)];
  const mat2 = MATERIALS[Math.floor(Math.random()*MATERIALS.length)];
  state.locations[id] = ui.now;
  state.player.gold += gold;
  if (foundMaterial) { state.materials[mat] = (state.materials[mat]||0) + 1; state.dailyLog.materialsGathered += 1; }
  if (bonusMaterial) { state.materials[mat2] = (state.materials[mat2]||0) + 1; state.dailyLog.materialsGathered += 1; }

  let chestJustFound = false;
  let skirmishEnemy = null;
  if (state.player.level >= 3 && !state.questFlags.chestFound && !state.questFlags.chestChoice && Math.random() < 0.16) {
    state.questFlags.chestFound = true;
    chestJustFound = true;
  } else if (Math.random() < 0.28) {
    skirmishEnemy = WANDERING_MONSTERS[Math.floor(Math.random()*WANDERING_MONSTERS.length)];
  }

  save(); render();
  showToast(`${line} (+${gold}g${foundMaterial ? `, +1 ${mat}` : ""}${bonusMaterial ? `, +1 ${mat2}` : ""})`);
  if (chestJustFound) setTimeout(() => { ui.showChest = true; render(); }, 1600);
  else if (skirmishEnemy) setTimeout(() => { ui.skirmish = { ...skirmishEnemy, resolved:false }; render(); }, 1400);
}

function visitLandmark(combinedArg) {
  const [zoneId, landmarkId] = combinedArg.split("|");
  const loc = LOCATIONS.find(l => l.id === zoneId);
  if (!loc || state.player.level < (loc.unlockLv||1)) return;
  const lm = (loc.landmarks||[]).find(l => l.id === landmarkId);
  if (!lm) return;
  const last = state.landmarkVisits[landmarkId] || 0;
  if (ui.now - last < LANDMARK_COOLDOWN_MS) return;
  ensureDaily();
  const line = loc.flavor[Math.floor(Math.random()*loc.flavor.length)];
  const gold = 4 + Math.floor(Math.random()*13);
  const foundMaterial = Math.random() < 0.32;
  const mat = MATERIALS[Math.floor(Math.random()*MATERIALS.length)];
  state.landmarkVisits[landmarkId] = ui.now;
  state.player.gold += gold;
  if (foundMaterial) { state.materials[mat] = (state.materials[mat]||0) + 1; state.dailyLog.materialsGathered += 1; }

  let chestJustFound = false;
  let skirmishEnemy = null;
  if (state.player.level >= 3 && !state.questFlags.chestFound && !state.questFlags.chestChoice && Math.random() < 0.11) {
    state.questFlags.chestFound = true;
    chestJustFound = true;
  } else if (Math.random() < 0.20) {
    skirmishEnemy = WANDERING_MONSTERS[Math.floor(Math.random()*WANDERING_MONSTERS.length)];
  }

  save(); render();
  showToast(`${lm.icon} ${lm.name}: ${line} (+${gold}g${foundMaterial ? `, +1 ${mat}` : ""})`);
  if (chestJustFound) setTimeout(() => { ui.showChest = true; render(); }, 1600);
  else if (skirmishEnemy) setTimeout(() => { ui.skirmish = { ...skirmishEnemy, resolved:false }; render(); }, 1400);
}
function openZoneDetail(zoneId) { ui.showZoneDetail = zoneId; render(); }
function closeZoneDetail() { ui.showZoneDetail = null; render(); }

function craft(id) {
  const r = RECIPES.find(x => x.id === id);
  if (!canAfford(r)) return;
  ensureDaily();
  Object.entries(r.needs).forEach(([m,q]) => { state.materials[m] -= q; });

  if (r.type === "refine") {
    state.materials[r.produces.material] = (state.materials[r.produces.material]||0) + r.produces.qty;
    state.refineCount = (state.refineCount||0) + 1;
    state.dailyLog.refined += 1;
    save(); render();
    showToast(`Refined ${r.produces.material}.`);
    return;
  }

  state.player.gold -= (r.gold||0);
  if (r.type === "potion") {
    state.potions[r.id] = (state.potions[r.id]||0) + 1;
  } else {
    if (r.requiresCrafted) {
      const idx = state.crafted.indexOf(r.requiresCrafted);
      if (idx >= 0) state.crafted.splice(idx, 1);
      if (state.equipment[r.slot] === r.requiresCrafted) state.equipment[r.slot] = r.id;
    }
    if (!state.crafted.includes(r.id)) state.crafted.push(r.id);
  }
  state.craftCount = (state.craftCount||0) + 1;
  state.dailyLog.crafted += 1;
  save(); render();
  showToast(`Crafted ${r.name}.`);
}
function equip(id) {
  const r = findGearItem(id);
  if (!r || r.slot === "ring" || !state.crafted.includes(id)) return;
  state.equipment[r.slot] = r.id;
  save(); render();
  showToast(`${r.name} equipped.`);
}
function equipRing(combinedArg) {
  const [itemId, targetSlot] = combinedArg.split("|");
  if (targetSlot !== "ring1" && targetSlot !== "ring2") return;
  const r = findGearItem(itemId);
  if (!r || r.slot !== "ring" || !state.crafted.includes(itemId)) return;
  state.equipment[targetSlot] = itemId;
  save(); render();
  showToast(`${r.name} equipped to ${targetSlot === "ring1" ? "Ring 1" : "Ring 2"}.`);
}
function usePotion(id) {
  const r = RECIPES.find(x => x.id === id);
  if (!state.potions[id]) return;
  ensureDaily();
  state.potions[id] -= 1;
  if (id === "health_draught") state.player.hp = Math.min(maxHp(), state.player.hp + 30);
  if (id === "greater_health_draught") state.player.hp = Math.min(maxHp(), state.player.hp + 60);
  if (id === "focus_elixir") state.focusBuff += 1;
  state.dailyLog.potionsUsed += 1;
  save(); render();
  showToast(`Used ${r.name}.`);
}
function claimQuest(id) {
  const q = MILESTONE_QUESTS.find(x => x.id === id);
  if (!q || state.questsClaimed.includes(id) || questValue(q.track) < q.goal) return;
  state.questsClaimed.push(id);
  const leveledUp = grantReward(q.reward.gold||0, q.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Quest claimed: ${q.name}`);
}
function claimChainStep(chainId) {
  const chain = QUEST_CHAINS.find(c => c.id === chainId);
  const idx = state.questChainProgress[chainId] || 0;
  if (idx >= chain.steps.length) return;
  const step = chain.steps[idx];
  if (questValue(step.track) < step.goal) return;
  const leveledUp = grantReward(step.reward.gold||0, step.reward.xp||0);
  state.questChainProgress[chainId] = idx + 1;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`${chain.title} — step complete!`);
}
function claimTask(id) {
  ensureDaily();
  if (state.dailyTasksClaimed.ids.includes(id)) return;
  const task = TASK_POOL.concat(BOUNTY_POOL).find(t => t.id === id);
  if (!task || task.calc() < task.goal) return;
  state.dailyTasksClaimed.ids.push(id);
  const leveledUp = grantReward(task.reward.gold||0, task.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Task complete: ${task.desc}`);
}
function claimWeeklyTask() {
  const wk = isoWeekKey(new Date());
  if (state.weeklyTaskClaimed && state.weeklyTaskClaimed.week === wk && state.weeklyTaskClaimed.done) return;
  if (weeklyCallsCount() < WEEKLY_TASK.goal) return;
  state.weeklyTaskClaimed = { week: wk, done: true };
  const leveledUp = grantReward(WEEKLY_TASK.reward.gold, WEEKLY_TASK.reward.xp);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Weekly task complete: ${WEEKLY_TASK.desc}`);
}

function claimDayQuest() {
  ensureDaily();
  const q = todaysDayQuest();
  if (q.type !== "fetch" || state.dayQuest.claimed) return;
  if (dayQuestValue(q.track) < q.goal) return;
  state.dayQuest.claimed = true;
  state.affinity[q.giver] = (state.affinity[q.giver]||0) + 1;
  gainReputation(2);
  const leveledUp = grantReward(q.reward.gold||0, q.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(q.complete);
}

function chooseDayQuest(optionIdx) {
  ensureDaily();
  const q = todaysDayQuest();
  if (q.type !== "choice" || state.dayQuest.claimed) return;
  const opt = q.options[optionIdx];
  if (!opt) return;
  state.dayQuest.claimed = true;
  state.dayQuest.choiceMade = optionIdx;
  state.affinity[q.giver] = (state.affinity[q.giver]||0) + 1;
  gainReputation(2);
  const leveledUp = grantReward(opt.effect.gold||0, opt.effect.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(opt.result);
}

function claimHitList() {
  ensureDaily();
  const b = todaysHitList();
  if (state.hitListClaimed.claimed) return;
  if (hitListValue(b.target) < b.goal) return;
  state.hitListClaimed.claimed = true;
  state.hitListCompletions = (state.hitListCompletions||0) + 1;
  gainReputation(1);
  let gearMsg = "";
  const milestoneIdx = BOUNTY_GEAR_MILESTONES.indexOf(state.hitListCompletions);
  if (milestoneIdx >= 0 && BOUNTY_GEAR[milestoneIdx] && !state.crafted.includes(BOUNTY_GEAR[milestoneIdx].id)) {
    state.crafted.push(BOUNTY_GEAR[milestoneIdx].id);
    gearMsg = ` A bounty reward awaits in your Craft tab: ${BOUNTY_GEAR[milestoneIdx].name}!`;
  }
  const leveledUp = grantReward(b.reward.gold||0, b.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Hit List cleared: ${b.target === "any" ? "5 monsters" : b.target}.${gearMsg}`);
}

const MAX_ACTIVE_PARTY = PARTY.filter(p => p.id !== "soel").length;

function canAffordCompanionGear(item) {
  const goldOk = (item.gold||0) <= state.player.gold;
  const matsOk = Object.entries(item.needs).every(([m,q]) => (state.materials[m]||0) >= q);
  return goldOk && matsOk;
}
function craftCompanionGear(id) {
  const item = COMPANION_GEAR.find(x => x.id === id);
  if (!item || !canAffordCompanionGear(item)) return;
  Object.entries(item.needs).forEach(([m,q]) => { state.materials[m] -= q; });
  state.player.gold -= (item.gold||0);
  state.companionGearOwned[id] = (state.companionGearOwned[id]||0) + 1;
  save(); render();
  showToast(`Crafted ${item.name}.`);
}
function assignCompanionGear(combinedArg) {
  const [companionId, targetSlot, itemId] = combinedArg.split("|");
  const member = PARTY.find(p => p.id === companionId);
  if (!member || state.player.level < member.unlockLv || companionId === "soel") return;
  const validSlots = ["weapon","armor","gloves","trinket","amulet","cloak","ring1","ring2"];
  if (!validSlots.includes(targetSlot)) return;
  if (!state.companionEquipment[companionId]) state.companionEquipment[companionId] = {};
  const current = state.companionEquipment[companionId][targetSlot];
  if (current) { state.companionGearOwned[current] = (state.companionGearOwned[current]||0) + 1; state.companionEquipment[companionId][targetSlot] = null; }
  if (itemId && itemId !== "none") {
    if (!state.companionGearOwned[itemId] || state.companionGearOwned[itemId] <= 0) return;
    const item = COMPANION_GEAR.find(g => g.id === itemId);
    const expectedItemSlot = (targetSlot === "ring1" || targetSlot === "ring2") ? "ring" : targetSlot;
    if (!item || item.slot !== expectedItemSlot) return;
    state.companionGearOwned[itemId] -= 1;
    state.companionEquipment[companionId][targetSlot] = itemId;
  }
  save(); render();
}

function toggleFamiliarOut() {
  if (!passiveActive("soel")) return;
  state.familiarOut = !state.familiarOut;
  save(); render();
  showToast(state.familiarOut ? "Soel hops out, alert and unbothered." : "Soel tucks himself into the bag, safe and unimpressed.");
}

const SOEL_PLAY_LINES = [
  "Soel swats at your hand, misses on purpose, then does it again.",
  "He flops dramatically onto his side, demanding belly access he will absolutely regret.",
  "A brief, chaotic zoomie across the room. Gone as fast as it started.",
  "He bats a small object off a nearby surface, maintaining eye contact the whole time.",
  "Soel headbutts your hand, hard, then acts like nothing happened.",
  "He chases a patch of light for a few seconds before losing all interest.",
];
const SOEL_PLAY_CAP = 5;
function playWithSoel() {
  if (!passiveActive("soel")) return;
  ensureDaily();
  if (state.soelPlay.count >= SOEL_PLAY_CAP) return;
  state.soelPlay.count += 1;
  const line = SOEL_PLAY_LINES[Math.floor(Math.random()*SOEL_PLAY_LINES.length)];
  state.player.gold += 1;
  save(); render();
  showToast(`🐾 ${line}`);
}
function canAffordFamiliarTrinket(item) {
  const goldOk = (item.gold||0) <= state.player.gold;
  const matsOk = Object.entries(item.needs).every(([m,q]) => (state.materials[m]||0) >= q);
  return goldOk && matsOk;
}
function craftFamiliarTrinket(id) {
  const item = FAMILIAR_TRINKETS.find(x => x.id === id);
  if (!item || !canAffordFamiliarTrinket(item)) return;
  Object.entries(item.needs).forEach(([m,q]) => { state.materials[m] -= q; });
  state.player.gold -= (item.gold||0);
  state.familiarTrinketOwned[id] = (state.familiarTrinketOwned[id]||0) + 1;
  save(); render();
  showToast(`Crafted ${item.name}.`);
}
function assignFamiliarTrinket(itemId) {
  const current = state.familiarTrinket;
  if (current) { state.familiarTrinketOwned[current] = (state.familiarTrinketOwned[current]||0) + 1; state.familiarTrinket = null; }
  if (itemId && itemId !== "none") {
    if (!state.familiarTrinketOwned[itemId] || state.familiarTrinketOwned[itemId] <= 0) return;
    state.familiarTrinketOwned[itemId] -= 1;
    state.familiarTrinket = itemId;
  }
  save(); render();
}

function toggleActiveParty(id) {
  if (id === "soel") return;
  const member = PARTY.find(p => p.id === id);
  if (!member || state.player.level < member.unlockLv) return;
  const idx = state.activeParty.indexOf(id);
  if (idx >= 0) {
    state.activeParty.splice(idx, 1);
  } else {
    if (state.activeParty.length >= MAX_ACTIVE_PARTY) { showToast("Your whole unlocked party is already fighting alongside you."); return; }
    state.activeParty.push(id);
  }
  save(); render();
}

const EXPEDITION_WAVES = 3;

const DUNGEON_ROOMS = [
  { type:"combat" },
  { type:"branch", intro:"The passage splits ahead.", options:[
      { label:"Narrow tunnel — risk a trap", next:"trap" },
      { label:"Wide hall — safer, guaranteed find", next:"treasure" },
    ]},
  { type:"combat" },
  { type:"rest" },
  { type:"branch", intro:"Two more paths open up.", options:[
      { label:"Push through more resistance — bonus reward", next:"combat" },
      { label:"Slip past quietly — safe find", next:"treasure" },
    ]},
  { type:"combat" },
  { type:"boss" },
];
const DUNGEON_COST = 4;
function dungeonCost() { return state.equipment.trinket === "tower_wardens_sigil" ? DUNGEON_COST - 1 : DUNGEON_COST; }

function beginDungeon() {
  const cost = dungeonCost();
  const { charges } = getCharges(state, ui.now);
  if (charges < cost) return;
  ui.dungeon = { roomIndex:-1, overrideType:null, cost, cumGold:0, cumXp:0, cumDrops:{}, roomState:null, resolved:false };
  advanceDungeonRoom();
  render();
}
function closeDungeon() {
  if (ui.dungeon && !ui.dungeon.resolved) { ui.dungeon = null; render(); }
}
function advanceDungeonRoom() {
  const dg = ui.dungeon;
  dg.roomIndex += 1;
  if (dg.roomIndex >= DUNGEON_ROOMS.length) { dg.resolved = true; dg.roomState = { type:"complete" }; return; }
  const template = DUNGEON_ROOMS[dg.roomIndex];
  const type = dg.overrideType || template.type;
  dg.overrideType = null;
  if (type === "combat") {
    const enemy = ENEMIES[Math.floor(Math.random()*ENEMIES.length)];
    const mult = 1 + dg.roomIndex*0.12;
    const enemyMaxHp = Math.round((16 + state.player.level*5) * enemy.hpMod * mult * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
    dg.roomState = { type:"combat", enemyName:enemy.name, enemyHp:enemyMaxHp, enemyMaxHp, log:[enemy.intro], resolved:false };
  } else if (type === "boss") {
    const boss = pickBossForLevel(state.player.level);
    const enemyMaxHp = Math.round((18 + state.player.level*6) * boss.hpMult * 1.3 * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
    dg.roomState = { type:"boss", isBoss:true, bossId:boss.id, enemyName:boss.name, phaseSeen:0, enemyHp:enemyMaxHp, enemyMaxHp, log:[boss.intro], resolved:false };
  } else if (type === "trap") {
    dg.roomState = { type:"trap", resolved:false, log:[] };
  } else if (type === "treasure") {
    dg.roomState = { type:"treasure", resolved:false, log:[] };
  } else if (type === "rest") {
    dg.roomState = { type:"rest", resolved:false, log:[] };
  } else if (type === "branch") {
    dg.roomState = { type:"branch", options:template.options, intro:template.intro, resolved:false };
  }
}
function resolveDungeonCombatVictory(room) {
  const dg = ui.dungeon;
  const goldBonus = (passiveActive("aisyah") ? (state.questFlags.aisyahBonus ? 1.35 : 1.2) : 1) * (1 + abilityMod(abilityScores().cha)*0.05);
  const xpBonus = passiveActive("mezstorm") ? 1.15 : 1;
  const mult = room.type === "boss" ? 3 : 1;
  const g = Math.round((6 + Math.random()*8) * goldBonus * mult);
  const x = Math.round((10 + Math.random()*8) * xpBonus * mult);
  dg.cumGold += g; dg.cumXp += x;
  if (Math.random() < 0.5) { const m = MATERIALS[Math.floor(Math.random()*MATERIALS.length)]; dg.cumDrops[m] = (dg.cumDrops[m]||0) + 1; }
  if (room.type === "boss") {
    dg.cumDrops["Legend Shard"] = (dg.cumDrops["Legend Shard"]||0) + (state.player.level >= 40 ? 2 : 1);
    state.bossesDefeated = (state.bossesDefeated||0) + 1;
  }
  room.resolved = true;
  room.reward = { gold:g, xp:x };
  room.log.push(`${room.enemyName} falls. (+${g}g +${x}xp)`);
}
function castDungeonSpell(spellId) {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState) return;
  const room = dg.roomState;
  if (room.resolved || (room.type !== "combat" && room.type !== "boss")) return;
  const isBoss = room.type === "boss";
  performSpell(room, isBoss, spellId || "arcane_bolt");
  applyPartyStrikes(room, isBoss);
  if (room.enemyHp <= 0) { room.enemyHp = 0; resolveDungeonCombatVictory(room); render(); return; }
  if (isBoss) {
    resolveBossRoundAftermath(room);
  } else {
    const wisMod = abilityMod(abilityScores().wis);
    const retaliation = Math.max(1, Math.round(2 + Math.random()*4) - wisMod);
    state.player.hp = Math.max(1, state.player.hp - retaliation);
    room.log.push(`It strikes back for ${retaliation} damage. (${state.player.hp}/${maxHp()} HP)`);
    save(); render();
  }
}
function attackDungeonBossAdd() { attackBossAddCore(ui.dungeon && ui.dungeon.roomState); }
function continueDungeon() {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState || !dg.roomState.resolved) return;
  if (dg.roomState.type === "boss") { dg.resolved = true; render(); return; }
  advanceDungeonRoom();
  render();
}
function resolveDungeonTrap() {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState || dg.roomState.type !== "trap" || dg.roomState.resolved) return;
  const abs = abilityScores();
  const roll = rollD20();
  const trapBonus = familiarTrapBonus();
  const bonus = Math.floor(state.player.level/4) + abilityMod(abs.dex) + trapBonus;
  const DC = 12;
  const success = roll === 20 || (roll !== 1 && roll + bonus >= DC);
  const familiarNote = trapBonus > 0 ? " Soel's ears twitch toward it first." : "";
  if (success) {
    const g = 8 + Math.floor(Math.random()*8);
    ui.dungeon.cumGold += g;
    dg.roomState.log = [`You roll ${roll} (+${bonus}) — you spot the trigger and step past it cleanly.${familiarNote} (+${g}g)`];
  } else {
    const dmg = 5 + Math.floor(Math.random()*8);
    state.player.hp = Math.max(1, state.player.hp - dmg);
    dg.roomState.log = [`You roll ${roll} (+${bonus}) — the floor gives way. You take ${dmg} damage. (${state.player.hp}/${maxHp()} HP)`];
  }
  dg.roomState.resolved = true;
  save(); render();
}
function collectDungeonTreasure() {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState || dg.roomState.type !== "treasure" || dg.roomState.resolved) return;
  const g = 10 + Math.floor(Math.random()*10);
  dg.cumGold += g;
  const mat = MATERIALS[Math.floor(Math.random()*MATERIALS.length)];
  dg.cumDrops[mat] = (dg.cumDrops[mat]||0) + 1;
  dg.roomState.log = [`You find ${g}g and a stash of ${mat}.`];
  dg.roomState.resolved = true;
  save(); render();
}
function restDungeonRoom() {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState || dg.roomState.type !== "rest" || dg.roomState.resolved) return;
  const healHp = Math.round(maxHp()*0.25);
  const healMp = Math.round(state.player.maxMp*0.25);
  state.player.hp = Math.min(maxHp(), state.player.hp + healHp);
  state.player.mp = Math.min(state.player.maxMp, state.player.mp + healMp);
  dg.roomState.log = [`You catch your breath. (+${healHp} HP, +${healMp} MP)`];
  dg.roomState.resolved = true;
  save(); render();
}
function chooseDungeonBranch(idx) {
  const dg = ui.dungeon;
  if (!dg || !dg.roomState || dg.roomState.type !== "branch" || dg.roomState.resolved) return;
  const opt = dg.roomState.options[idx];
  if (!opt) return;
  dg.overrideType = opt.next;
  dg.roomState.resolved = true;
  dg.roomState.chosenLabel = opt.label;
  save(); render();
}
function claimDungeon() {
  const dg = ui.dungeon;
  if (!dg || !dg.resolved) return;
  const spent = spendCharge(state, ui.now, dg.cost || DUNGEON_COST);
  if (!spent) { ui.dungeon = null; render(); return; }
  state.charges = spent.charges; state.chargeAnchor = spent.chargeAnchor;
  ensureDaily();
  Object.entries(dg.cumDrops).forEach(([m,q]) => { state.materials[m] = (state.materials[m]||0) + q; state.dailyLog.materialsGathered += q; });
  gainReputation(6);
  state.dungeonsCompleted = (state.dungeonsCompleted||0) + 1;
  const leveledUp = grantReward(dg.cumGold, dg.cumXp);
  ui.dungeon = null;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Dungeon cleared! +${dg.cumGold}g +${dg.cumXp}xp`);
}

function beginExpedition() {
  const cost = expeditionCost();
  const { charges } = getCharges(state, ui.now);
  if (charges < cost) return;
  const enemy = ENEMIES[Math.floor(Math.random()*ENEMIES.length)];
  const enemyMaxHp = Math.round((16 + state.player.level*5) * enemy.hpMod * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
  ui.expedition = { wave:1, cost, enemyName:enemy.name, enemyHp:enemyMaxHp, enemyMaxHp,
    log:[`Wave 1: ${enemy.intro}`], resolved:false, cumGold:0, cumXp:0, drops:{} };
  render();
}

function closeExpedition() {
  if (ui.expedition && !ui.expedition.resolved) { ui.expedition = null; render(); }
}

function castExpeditionSpell(spellId) {
  const exp = ui.expedition;
  if (!exp || exp.resolved) return;
  const isFinalWave = exp.wave === EXPEDITION_WAVES;
  performSpell(exp, isFinalWave, spellId || "arcane_bolt");
  applyPartyStrikes(exp, isFinalWave);

  if (exp.enemyHp <= 0) {
    const goldBonus = (passiveActive("aisyah") ? (state.questFlags.aisyahBonus ? 1.35 : 1.2) : 1) * (1 + abilityMod(abilityScores().cha)*0.05);
    const xpBonus = passiveActive("mezstorm") ? 1.15 : 1;
    const g = Math.round((5 + Math.random()*6) * goldBonus);
    const x = Math.round((8 + Math.random()*6) * xpBonus);
    exp.cumGold += g; exp.cumXp += x;
    if (Math.random() < 0.5) { const m = MATERIALS[Math.floor(Math.random()*MATERIALS.length)]; exp.drops[m] = (exp.drops[m]||0) + 1; }
    exp.log.push(`${exp.enemyName} falls. (+${g}g +${x}xp)`);
    if (exp.wave < EXPEDITION_WAVES) {
      exp.wave += 1;
      const nextEnemy = ENEMIES[Math.floor(Math.random()*ENEMIES.length)];
      const mult = exp.wave === EXPEDITION_WAVES ? 1.5 : 1.15;
      exp.enemyName = nextEnemy.name;
      exp.enemyMaxHp = Math.round((16 + state.player.level*5) * nextEnemy.hpMod * mult * challengeScale(state.player.level) * (state.eliteMode?1.5:1));
      exp.enemyHp = exp.enemyMaxHp;
      exp.log.push(`Wave ${exp.wave}${exp.wave === EXPEDITION_WAVES ? " — a tougher foe emerges" : ""}: ${nextEnemy.intro}`);
    } else {
      exp.resolved = true;
      exp.cumGold += 15; exp.cumXp += 15;
      exp.log.push("The expedition is clear. (+15g +15xp completion bonus)");
    }
    render();
    return;
  }

  if (isFinalWave) {
    if (exp.stoneskinReady) {
      exp.log.push("Your Stoneskin absorbs the blow completely!");
      exp.stoneskinReady = false;
    } else {
      const wisMod = abilityMod(abilityScores().wis);
      const retaliation = Math.max(1, Math.round(3 + Math.random()*4) - wisMod);
      state.player.hp = Math.max(1, state.player.hp - retaliation);
      exp.log.push(`It hits back for ${retaliation} damage. (${state.player.hp}/${maxHp()} HP)`);
    }
    save();
  } else {
    exp.log.push("It strikes back, but you hold your ground.");
  }
  render();
}

function claimExpedition() {
  const exp = ui.expedition;
  if (!exp || !exp.resolved) return;
  const spent = spendCharge(state, ui.now, exp.cost);
  if (!spent) { ui.expedition = null; render(); return; }
  state.charges = spent.charges; state.chargeAnchor = spent.chargeAnchor;
  ensureDaily();
  Object.entries(exp.drops).forEach(([m,q]) => { state.materials[m] = (state.materials[m]||0) + q; state.dailyLog.materialsGathered += q; });
  gainReputation(5);
  state.expeditionsCompleted = (state.expeditionsCompleted||0) + 1;
  const leveledUp = grantReward(exp.cumGold, exp.cumXp);
  ui.expedition = null;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Expedition complete! +${exp.cumGold}g +${exp.cumXp}xp`);
}

function restNow() {
  if (Date.now() - (state.lastRest||0) < REST_COOLDOWN_MS) return;
  state.player.hp = maxHp();
  state.player.mp = state.player.maxMp;
  state.lastRest = Date.now();
  ensureDaily();
  state.dailyLog.restToday = (state.dailyLog.restToday||0) + 1;
  save(); render();
  showToast("You rest a while. HP and MP fully restored.");
}

function fightSkirmish() {
  const enc = ui.skirmish;
  if (!enc || enc.resolved) return;
  ensureDaily();
  const goldBonus = (passiveActive("aisyah") ? (state.questFlags.aisyahBonus ? 1.35 : 1.2) : 1) * (1 + abilityMod(abilityScores().cha)*0.05);
  const gold = Math.round((4 + Math.random()*6) * goldBonus);
  const xp = Math.round(5 + Math.random()*5);
  const dropMat = Math.random() < 0.5 ? MATERIALS[Math.floor(Math.random()*MATERIALS.length)] : null;
  if (dropMat) { state.materials[dropMat] = (state.materials[dropMat]||0) + 1; state.dailyLog.materialsGathered += 1; }
  const leveledUp = grantReward(gold, xp);
  state.skirmishCount = (state.skirmishCount||0) + 1;
  state.dailyLog.skirmishToday = (state.dailyLog.skirmishToday||0) + 1;
  trackKill(enc.name);
  ui.skirmish = null;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`${enc.name} defeated! +${gold}g +${xp}xp${dropMat ? `, +1 ${dropMat}` : ""}`);
}

function buyFromMimi(id) {
  const stock = MIMI_STOCK.find(x => x.id === id);
  if (!stock) return;
  const price = Math.round(stock.price * (1 - reputationDiscount()));
  if (state.player.gold < price) return;
  state.player.gold -= price;
  state.potions[id] = (state.potions[id]||0) + 1;
  save(); render();
  showToast(`Bought ${RECIPES.find(x=>x.id===id).name} from Mimi for ${price}g.`);
}
function buyFromAisy(id) {
  const stock = AISY_STOCK.find(x => x.id === id);
  if (!stock) return;
  const price = Math.round(stock.price * (1 - reputationDiscount()));
  if (state.player.gold < price) return;
  state.player.gold -= price;
  state.companionGearOwned[id] = (state.companionGearOwned[id]||0) + 1;
  save(); render();
  showToast(`Bought ${COMPANION_GEAR.find(x=>x.id===id).name} from Aisy for ${price}g.`);
}

function sellMaterial(name) {
  const qty = state.materials[name] || 0;
  if (qty <= 0) return;
  const price = Math.round((SELL_PRICES[name] || 1) * (1 + reputationDiscount()));
  state.materials[name] -= 1;
  state.player.gold += price;
  save(); render();
  showToast(`Sold 1 ${name} to Lewis for ${price}g.`);
}

function sellPotion(id) {
  const qty = state.potions[id] || 0;
  if (qty <= 0) return;
  const price = Math.round((POTION_SELL[id] || 4) * (1 + reputationDiscount()));
  state.potions[id] -= 1;
  state.player.gold += price;
  save(); render();
  showToast(`Sold 1 ${RECIPES.find(x=>x.id===id).name} to Jonathan for ${price}g.`);
}

function sellEquipment(id) {
  if (!state.crafted.includes(id)) return;
  if (Object.values(state.equipment).includes(id)) return;
  const r = findGearItem(id);
  if (!r) return;
  const price = Math.round(Math.max(5, Math.round((r.gold||20) * 0.4)) * (1 + reputationDiscount()));
  state.crafted.splice(state.crafted.indexOf(id), 1);
  state.player.gold += price;
  save(); render();
  showToast(`Sold ${r.name} to Jonathan for ${price}g.`);
}

function usePotionInFight() {
  const enc = ui.encounter;
  if (!enc || !enc.isBoss || enc.resolved) return;
  const id = state.potions.greater_health_draught > 0 ? "greater_health_draught" : (state.potions.health_draught > 0 ? "health_draught" : null);
  if (!id) return;
  state.potions[id] -= 1;
  const heal = id === "greater_health_draught" ? 60 : 30;
  state.player.hp = Math.min(maxHp(), state.player.hp + heal);
  enc.log.push(`You drink a potion and recover ${heal} HP.`);
  pushFx("player", `+${heal}`, "heal");
  save(); render();
}

function openStory() {
  const ch = currentChapter();
  if (!ch) return;
  ui.showStory = true;
  ui.storyPage = 0;
  render();
}
function closeStory() { ui.showStory = false; render(); }
function storyNext() {
  const ch = currentChapter();
  if (!ch) return;
  if (ui.storyPage < ch.pages.length - 1) { ui.storyPage += 1; render(); return; }
  if (ch.choice) { render(); return; }
  finishChapter(ch, ch.reward);
}
function storyChoice(idx) {
  const ch = currentChapter();
  if (!ch || !ch.choice) return;
  const opt = ch.choice.options[idx];
  if (!opt) return;
  state.storyProgress.flags[ch.id] = idx;
  finishChapter(ch, opt.effect, opt.result);
}
function finishChapter(ch, reward, resultText) {
  state.storyProgress.read.push(ch.id);
  gainReputation(3);
  const leveledUp = grantReward(reward.gold||0, reward.xp||0);
  ui.showStory = false;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(resultText || `Chapter complete: ${ch.title}`);
}

function openJournal() { ui.showJournal = true; ui.journalTab = "story"; render(); }
function closeJournal() { ui.showJournal = false; render(); }
function setJournalTab(tab) { ui.journalTab = tab; render(); }
function journalEntryLookup(type, id, companionId) {
  if (type === "story") return STORY_CHAPTERS.find(c => c.id === id);
  if (type === "stronghold") return STRONGHOLD_STAGES.find(s => s.id === id);
  if (type === "companion") return (COMPANION_QUESTS[companionId]||[]).find(q => q.id === id);
  if (type === "sidequest") {
    const sq = SIDE_QUESTS.find(q => q.id === id);
    if (!sq) return null;
    return { id: sq.id, title: sq.title, icon: sq.icon, pages: [sq.intro, sq.complete] };
  }
  return null;
}
function openJournalEntry(combinedArg) {
  const [type, id, companionId] = combinedArg.split("|");
  const entry = journalEntryLookup(type, id, companionId);
  if (!entry) return;
  ui.journalReplay = { type, id, companionId: companionId||null, page: 0 };
  render();
}
function closeJournalReplay() { ui.journalReplay = null; render(); }
function journalReplayNext() {
  if (!ui.journalReplay) return;
  const { type, id, companionId } = ui.journalReplay;
  const entry = journalEntryLookup(type, id, companionId);
  if (!entry) { ui.journalReplay = null; render(); return; }
  if (ui.journalReplay.page < entry.pages.length - 1) { ui.journalReplay.page += 1; render(); return; }
  ui.journalReplay = null;
  render();
}

function openCompanionQuest(companionId) {
  const q = currentCompanionQuest(companionId);
  if (!q) return;
  ui.showCompanionQuest = companionId;
  ui.companionQuestPage = 0;
  render();
}
function closeCompanionQuest() { ui.showCompanionQuest = null; render(); }
function companionQuestNext() {
  const companionId = ui.showCompanionQuest;
  if (!companionId) return;
  const q = currentCompanionQuest(companionId);
  if (!q) return;
  if (ui.companionQuestPage < q.pages.length - 1) { ui.companionQuestPage += 1; render(); return; }
  finishCompanionQuest(companionId, q);
}
function finishCompanionQuest(companionId, q) {
  state.companionQuestProgress.read.push(q.id);
  state.affinity[companionId] = (state.affinity[companionId]||0) + 1;
  gainReputation(3);
  const leveledUp = grantReward(q.reward.gold||0, q.reward.xp||0);
  ui.showCompanionQuest = null;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`${PARTY.find(p=>p.id===companionId).name}: ${q.title} complete!`);
}

function openStronghold() {
  const s = currentStrongholdStage();
  if (!s) return;
  ui.showStronghold = true;
  ui.strongholdPage = 0;
  render();
}
function closeStronghold() { ui.showStronghold = false; render(); }
function strongholdNext() {
  const s = currentStrongholdStage();
  if (!s) return;
  if (ui.strongholdPage < s.pages.length - 1) { ui.strongholdPage += 1; render(); return; }
  if (s.choice) { render(); return; }
  finishStrongholdStage(s, s.reward);
}
function strongholdChoice(idx) {
  const s = currentStrongholdStage();
  if (!s || !s.choice) return;
  const opt = s.choice.options[idx];
  if (!opt) return;
  state.strongholdProgress.flags[s.id] = idx;
  finishStrongholdStage(s, opt.effect, opt.result);
}
function finishStrongholdStage(s, reward, resultText) {
  state.strongholdProgress.read.push(s.id);
  gainReputation(4);
  let itemMsg = "";
  if (s.grantsItem && !state.crafted.includes(s.grantsItem)) {
    state.crafted.push(s.grantsItem);
    const item = BOUNTY_GEAR.find(g => g.id === s.grantsItem);
    itemMsg = item ? ` The ${item.name} awaits in your Craft tab.` : "";
  }
  const leveledUp = grantReward(reward.gold||0, reward.xp||0);
  ui.showStronghold = false;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast((resultText || `Stronghold: ${s.title} complete!`) + itemMsg);
}

function drinkWater() {
  ensureDaily();
  if (state.water.count >= state.water.goal) return;
  state.water.count += 1;
  if (state.water.count === state.water.goal) {
    state.waterGoalHits = (state.waterGoalHits||0) + 1;
    const leveledUp = grantReward(5, 5);
    save(); render();
    if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
    else showToast("Hydration goal reached! +5g +5xp");
    return;
  }
  save(); render();
  showToast(`+1 cup logged. (${state.water.count}/${state.water.goal})`);
}

function backfillLogIds(arr) {
  arr.forEach((e, i) => { if (!e.logId) e.logId = `legacy_${today()}_${i}_${Math.random().toString(36).slice(2,7)}`; });
  return arr;
}
function tavernLogArray(dateKey) {
  if (dateKey === today()) { ensureDaily(); backfillLogIds(state.tavern.log); return state.tavern.log; }
  if (!state.tavernLog[dateKey]) state.tavernLog[dateKey] = [];
  backfillLogIds(state.tavernLog[dateKey]);
  return state.tavernLog[dateKey];
}
function entryKcal(e) {
  if (e && e.kcal != null && !isNaN(Number(e.kcal))) return Number(e.kcal);
  return Math.round(((e.fat||0)*9 + (e.protein||0)*4 + (e.carbs||0)*4));
}
function tavernKcalForEntries(entries) { return Math.round((entries||[]).reduce((s,e) => s + entryKcal(e), 0)); }
function tavernKcalForDate(dateKey) { return tavernKcalForEntries(tavernLogArray(dateKey)); }
function calorieGoal() { return Number(state.settings.calorieGoal) || 1800; }
function setCalorieGoal(value) {
  const v = parseInt(value, 10);
  if (!v || v < 800 || v > 5000) return;
  state.settings.calorieGoal = v;
  save(); render();
}
function syncTavernTotals() {
  const entries = state.tavern.log;
  state.tavern.carbsToday = Math.round(entries.reduce((s,e) => s+e.carbs, 0) * 10) / 10;
  state.tavern.fatToday = Math.round(entries.reduce((s,e) => s+e.fat, 0) * 10) / 10;
  state.tavern.proteinToday = Math.round(entries.reduce((s,e) => s+e.protein, 0) * 10) / 10;
}
function tavernMacrosForDate(dateKey) {
  if (dateKey === today()) { ensureDaily(); return { carbs: state.tavern.carbsToday, fat: state.tavern.fatToday, protein: state.tavern.proteinToday }; }
  const entries = state.tavernLog[dateKey] || [];
  return {
    carbs: Math.round(entries.reduce((s,e) => s+e.carbs, 0) * 10) / 10,
    fat: Math.round(entries.reduce((s,e) => s+e.fat, 0) * 10) / 10,
    protein: Math.round(entries.reduce((s,e) => s+e.protein, 0) * 10) / 10,
  };
}
function tavernDateOptions() {
  const arr = [];
  for (let i=0;i<7;i++) arr.push(dayKey(new Date(nowShifted().getTime() - i*86400000)));
  return arr;
}
function activeTavernLogDate() { return (ui.tavernLogDate && tavernDateOptions().includes(ui.tavernLogDate)) ? ui.tavernLogDate : today(); }
function selectTavernLogDate(dateKey) { ui.tavernLogDate = dateKey; render(); }
function deleteTavernEntry(arg) {
  const [dateKey, logId] = arg.split("|");
  const arr = tavernLogArray(dateKey);
  const idx = arr.findIndex(e => e.logId === logId);
  if (idx === -1) return;
  arr.splice(idx, 1);
  if (dateKey === today()) syncTavernTotals();
  if (ui.editingTavernEntry && ui.editingTavernEntry.logId === logId) ui.editingTavernEntry = null;
  save(); render();
  showToast("Entry removed.");
}
function openEditTavernEntry(arg) {
  const [dateKey, logId] = arg.split("|");
  ui.editingTavernEntry = { dateKey, logId };
  render();
}
function closeEditTavernEntry() { ui.editingTavernEntry = null; render(); }
function saveEditTavernEntry() {
  if (!ui.editingTavernEntry) return;
  const { dateKey, logId } = ui.editingTavernEntry;
  const arr = tavernLogArray(dateKey);
  const entry = arr.find(e => e.logId === logId);
  if (!entry) return;
  const nameEl = document.getElementById("editEntryName");
  const carbsEl = document.getElementById("editEntryCarbs");
  const fatEl = document.getElementById("editEntryFat");
  const proteinEl = document.getElementById("editEntryProtein");
  const before = entryKcal(entry), macrosBefore = `${entry.carbs}|${entry.fat}|${entry.protein}`;
  if (nameEl && nameEl.value.trim()) entry.name = nameEl.value.trim();
  if (carbsEl) entry.carbs = Math.max(0, parseFloat(carbsEl.value) || 0);
  if (fatEl) entry.fat = Math.max(0, parseFloat(fatEl.value) || 0);
  if (proteinEl) entry.protein = Math.max(0, parseFloat(proteinEl.value) || 0);
  const kcalEl = document.getElementById("editEntryKcal");
  const kcalTyped = kcalEl ? parseFloat(kcalEl.value) : NaN;
  if (!isNaN(kcalTyped) && kcalTyped >= 0 && Math.round(kcalTyped) !== before) entry.kcal = Math.round(kcalTyped);
  else if (macrosBefore !== `${entry.carbs}|${entry.fat}|${entry.protein}`) entry.kcal = Math.round(entry.fat*9 + entry.protein*4 + entry.carbs*4);
  else entry.kcal = before;
  entry.overBudget = tavernMacrosForDate(dateKey).carbs > carbLimitForDate(dateKey);
  if (dateKey === today()) syncTavernTotals();
  ui.editingTavernEntry = null;
  save(); render();
  showToast("Entry updated.");
}

function orderTavernItem(itemId) {
  ensureDaily();
  const item = TAVERN_FOODS.find(i => i.id === itemId);
  if (!item) return;
  const dateKey = activeTavernLogDate();
  const macros = tavernMacrosForDate(dateKey);
  const limit = carbLimitForDate(dateKey);
  const wouldExceed = (macros.carbs + item.carbs) > limit;
  const arr = tavernLogArray(dateKey);
  arr.push({ logId: `log_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, id: item.id, name: item.name, icon: item.emoji, carbs: item.carbs, fat: item.fat, protein: item.protein, satFat: item.satFat, unsatFat: item.unsatFat, fiber: item.fiber, kcal: item.kcal != null ? item.kcal : entryKcal(item), overBudget: wouldExceed });
  if (dateKey === today()) { state.tavernFavorites = [itemId, ...state.tavernFavorites.filter(id => id !== itemId)].slice(0, 8); syncTavernTotals(); }
  wellnessLedgerForDate(dateKey).foodLogs.push(arr[arr.length-1].logId);
  const leveledUp = grantReward(2, 2);
  afterMealLogged(dateKey);
  save(); render();
  const dayLabel = dateKey === today() ? "today" : dateKey;
  const newTotal = tavernMacrosForDate(dateKey).carbs;
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else if (wouldExceed) showToast(`⚠️ ${item.name} pushed you over budget — ${newTotal}g carbs on ${dayLabel}.`);
  else showToast(`${item.emoji} ${item.name} logged. ${newTotal}/${limit}g carbs on ${dayLabel}.`);
}

function toggleCustomFoodForm() { ui.showCustomFoodForm = !ui.showCustomFoodForm; render(); }
function orderCustomFood() {
  ensureDaily();
  const nameEl = document.getElementById("customFoodName");
  const carbsEl = document.getElementById("customFoodCarbs");
  const fatEl = document.getElementById("customFoodFat");
  const proteinEl = document.getElementById("customFoodProtein");
  if (!nameEl || !carbsEl) return;
  const name = nameEl.value.trim() || "Off-menu bite";
  const carbs = parseFloat(carbsEl.value) || 0;
  const fat = parseFloat(fatEl.value) || 0;
  const protein = parseFloat(proteinEl.value) || 0;
  const kcalEl = document.getElementById("customFoodKcal");
  const kcalRaw = kcalEl ? parseFloat(kcalEl.value) : NaN;
  const kcal = !isNaN(kcalRaw) && kcalRaw >= 0 ? Math.round(kcalRaw) : Math.round(fat*9 + protein*4 + carbs*4);
  if (carbs < 0 || fat < 0 || protein < 0) return;
  const dateKey = activeTavernLogDate();
  const macros = tavernMacrosForDate(dateKey);
  const limit = carbLimitForDate(dateKey);
  const wouldExceed = (macros.carbs + carbs) > limit;
  const arr = tavernLogArray(dateKey);
  arr.push({ logId: `log_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, id: `custom_${Date.now()}`, name, icon: "🍽️", carbs, fat, protein, kcal, overBudget: wouldExceed, custom: true });
  if (dateKey === today()) syncTavernTotals();
  nameEl.value = ""; carbsEl.value = ""; fatEl.value = ""; proteinEl.value = ""; if (kcalEl) kcalEl.value = "";
  ui.showCustomFoodForm = false;
  wellnessLedgerForDate(dateKey).foodLogs.push(arr[arr.length-1].logId);
  const leveledUp = grantReward(2, 2);
  afterMealLogged(dateKey);
  save(); render();
  const dayLabel = dateKey === today() ? "today" : dateKey;
  const newTotal = tavernMacrosForDate(dateKey).carbs;
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else if (wouldExceed) showToast(`⚠️ ${name} logged, over budget — ${newTotal}g carbs on ${dayLabel}.`);
  else showToast(`🍽️ ${name} logged. ${newTotal}/${limit}g carbs on ${dayLabel}.`);
}

function openTavern() { ui.showTavern = true; render(); }
function closeTavern() { ui.showTavern = false; render(); }
function filterTavernFoods(query) {
  const q = query.toLowerCase();
  const rows = document.querySelectorAll("[data-food-row]");
  const visibleCats = new Set();
  rows.forEach(el => {
    const match = el.getAttribute("data-searchtext").includes(q);
    el.style.display = match ? "" : "none";
    if (match) visibleCats.add(el.getAttribute("data-cat"));
  });
  document.querySelectorAll("[data-cat-header]").forEach(el => {
    el.style.display = visibleCats.has(el.getAttribute("data-cat-header")) ? "" : "none";
  });
}

const REMINDER_LABELS = {
  morningWater: { icon:"💧", label:"Morning Water", desc:"A mouthful, right when you wake up." },
  fedSoel: { icon:"🐱", label:"Feed Soel", desc:"He's not subtle about reminding you either." },
  sleptEarly: { icon:"🌙", label:"Sleep Early", desc:"Lights out before midnight." },
  supplements: { icon:"💊", label:"Afternoon Supplements", desc:"Legacy supplement entry retained for save compatibility.", days:[1,2,3,4,5,6], infoOnly:true },
  vitaminD3: { icon:"☀️", label:"Vitamin D3 — 1,000 IU", desc:"Daily supplement." },
  breakfastPrimadona: { icon:"☕", label:"Primadona Coffee + Breakfast", desc:"8:30 AM · Take with breakfast." },
  collagenProbiotics: { icon:"🧬", label:"Collagen + Glutathione + Probiotics", desc:"10:00 AM." },
  slendacor: { icon:"💊", label:"Slendacor — 2 capsules", desc:"12:00 PM after lunch." },
  slimplanetShake: { icon:"🥤", label:"SlimPlanet Shake", desc:"2:00–4:00 PM · 45g (3 scoops) with ½ cup low-fat milk." },
  nyo3: { icon:"🌙", label:"NYO3 — 2 softgels", desc:"With dinner." },
  amitriptyline: { icon:"🌛", label:"Amitriptyline", desc:"8:30–9:00 PM · As prescribed." },
  magnesium: { icon:"🌌", label:"Magnesium Glycinate", desc:"10:00–10:30 PM." },
  methyleneBluePaused: { icon:"⏸️", label:"Methylene Blue — Paused", desc:"Afternoon · Informational only; remains paused.", infoOnly:true },
  ashwagandha: { icon:"🌿", label:"Ashwagandha", desc:"10:00 AM · Tracking entry only; take according to your own plan." },
  lCarnitine: { icon:"⚡", label:"L-Carnitine", desc:"Before workout · Monday / Wednesday / Friday.", workoutOnly:true },
  coughLinctusMorning: { icon:"🍯", label:"Cough Linctus — Morning", desc:"While you're sick, 3x daily.", sickOnly:true },
  coughLinctusAfternoon: { icon:"🍯", label:"Cough Linctus — Afternoon", desc:"While you're sick, 3x daily.", sickOnly:true },
  coughLinctusNight: { icon:"🍯", label:"Cough Linctus — Night", desc:"While you're sick, 3x daily.", sickOnly:true },
  mucolyticMorning: { icon:"💊", label:"Carboxymethylcysteine — Morning", desc:"While you're sick, 3x daily.", sickOnly:true },
  mucolyticAfternoon: { icon:"💊", label:"Carboxymethylcysteine — Afternoon", desc:"While you're sick, 3x daily.", sickOnly:true },
  mucolyticNight: { icon:"💊", label:"Carboxymethylcysteine — Night", desc:"While you're sick, 3x daily.", sickOnly:true },
  magnesium: { icon:"🌌", label:"Magnesium Glycinate", desc:"~9:30 PM, before amitriptyline." },
  amitriptyline: { icon:"🌛", label:"Amitriptyline", desc:"~10:00 PM, before sleep." },
  periodMeds: { icon:"🩸", label:"Tranexamic + Mefenamic Acid", desc:"Period days only.", periodOnly:true },
  acv: { icon:"🍏", label:"Apple Cider Vinegar", desc:"With water, at night." },
  healthCheckup: { icon:"🩺", label:"Yearly Health Checkup", desc:"August 31st.", onlyDate:"08-31" },
};
function workoutDayNumber(dateKey) { return new Date(dateKey + "T00:00:00").getDay(); }
function isWorkoutDay(dateKey) { const d = workoutDayNumber(dateKey); return d === 1 || d === 3 || d === 5; }
function workoutSessionsForWeek(dateKey=today()) {
  const d = new Date(dateKey + "T00:00:00");
  const monday = new Date(d);
  const day = monday.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + diff);
  return [0,2,4].map(offset => { const x=new Date(monday); x.setDate(monday.getDate()+offset); return dayKey(x); });
}
function workoutLogged(dateKey) { return !!(state.workouts && state.workouts.sessions && state.workouts.sessions.includes(dateKey)); }
function logWorkout(dateKey=today()) {
  if (!isWorkoutDay(dateKey) || dateKey > today()) return;
  if (!state.workouts) state.workouts={version:1,sessions:[]};
  if (workoutLogged(dateKey)) return;
  state.workouts.sessions.push(dateKey);
  state.workouts.sessions = Array.from(new Set(state.workouts.sessions)).sort();
  const leveledUp = grantReward(0,8);
  const l = wellnessLedgerForDate(dateKey);
  l.workout = true;
  if (dateKey === today() && isWorkoutDay(today())) state.dailyReminders.lCarnitine = true;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`🏋️ Workout logged. +8 XP`);
}
function workoutStats() {
  const sessions = (state.workouts && state.workouts.sessions) || [];
  const cutoff = new Date(today()+"T00:00:00"); cutoff.setDate(cutoff.getDate()-27);
  return { recent: sessions.filter(x => new Date(x+"T00:00:00") >= cutoff).length, total:sessions.length };
}

function reminderAppliesToday(key) {
  const info = REMINDER_LABELS[key];
  if (!info) return true;
  if (info.days && !info.days.includes(nowShifted().getDay())) return false;
  if (info.workoutOnly && !isWorkoutDay(today())) return false;
  if (info.periodOnly && !isDateInPeriod(today())) return false;
  if (info.sickOnly && !isDateSick(today())) return false;
  if (info.onlyDate && today().slice(5) !== info.onlyDate) return false;
  if (key === "sleptEarly") {
    const d = nowShifted().getDay();
    if (d === 6) return false; // Saturday night — no early-sleep reminder.
    if (BRUNEI_HOLIDAYS_2026[today()]) return false; // Public-holiday night — no early-sleep reminder.
  }
  return true;
}
function wellnessLedgerForDate(dateKey){
  if (!state.wellnessXpLedger) state.wellnessXpLedger={};
  if (!state.wellnessXpLedger[dateKey]) state.wellnessXpLedger[dateKey]={reminders:[],foodLogs:[],dailyBonus:false,workout:false};
  return state.wellnessXpLedger[dateKey];
}
function maybeGrantWellnessDailyBonus(dateKey){
  const ledger=wellnessLedgerForDate(dateKey);
  if (ledger.dailyBonus) return false;
  const active=["breakfastPrimadona","collagenProbiotics","slendacor","slimplanetShake","nyo3","amitriptyline","magnesium","ashwagandha"].filter(k => state.dailyReminders && state.dailyReminders[k] !== undefined);
  const keys = active.length ? active : [];
  if (keys.length && keys.every(k => !!state.dailyReminders[k])) { ledger.dailyBonus=true; return grantReward(10,10); }
  return false;
}

function toggleReminder(key) {
  ensureDaily();
  if (!REMINDER_LABELS[key] || REMINDER_LABELS[key].infoOnly || !reminderAppliesToday(key)) return;
  const turningOn=!state.dailyReminders[key];
  state.dailyReminders[key]=turningOn;
  if (turningOn) {
    const ledger=wellnessLedgerForDate(today());
    const already=ledger.reminders.includes(key);
    let leveledUp=false;
    if(!already){ ledger.reminders.push(key); leveledUp=grantReward(5,4); }
    const bonus=maybeGrantWellnessDailyBonus(today()); leveledUp=leveledUp||bonus;
    save(); render();
    if(leveledUp) setTimeout(()=>showToast(`Level up! You are now Level ${state.player.level}.`),300);
    else if(!already) showToast(`${REMINDER_LABELS[key].icon} ${REMINDER_LABELS[key].label} logged. +5g +4xp`);
  } else { save(); render(); }
}


const BILL_LABELS = { electricity:{icon:"💡",label:"Electric bill check"}, electricTopup:{icon:"🔮",label:"Electric bill top-up"}, phone:{icon:"📱",label:"Phone bill"}, wifi:{icon:"📡",label:"WiFi bill"} };
const MONTHLY_UPKEEP = {
  electricCheck:{icon:"💡",title:"Check the Lantern Grid",real:"Electric bill check",billId:"electricity",dueDay:25},
  electricTopup:{icon:"🔮",title:"Recharge the Mana Crystal",real:"Electric bill top-up",billId:"electricTopup",dueDay:1},
  phoneBill:{icon:"📱",title:"Renew the Communication Crystal",real:"Phone bill",billId:"phone",dueDay:10},
  wifiBill:{icon:"📡",title:"Renew the Guild Scrying Link",real:"WiFi bill",billId:"wifi",dueDay:25,dueEndDay:28}
};
function monthlyUpkeepStatus(task,todayDate){
  const b=state.bills[task.billId]||{}; const done=!!b.paidThisMonth; const end=task.dueEndDay||task.dueDay;
  if(done)return {done:true,text:"✔️ Completed this month"};
  if(todayDate<task.dueDay)return {done:false,text:`Due ${task.dueDay}${ordinalSuffix(task.dueDay)} · ${task.dueDay-todayDate} day${task.dueDay-todayDate===1?"":"s"} to go`};
  if(todayDate<=end)return {done:false,text:task.dueEndDay?`Due ${task.dueDay}${ordinalSuffix(task.dueDay)}–${end}${ordinalSuffix(end)}`:`Due today`};
  return {done:false,text:`Overdue · was due ${task.dueEndDay?`the ${end}${ordinalSuffix(end)}`:`the ${task.dueDay}${ordinalSuffix(task.dueDay)}`}`};
}
function markMonthlyUpkeepDone(taskId){
  ensureDaily(); const task=MONTHLY_UPKEEP[taskId]; if(!task)return; const b=state.bills[task.billId]; if(!b||b.paidThisMonth)return;
  b.paidThisMonth=true; const onTime=nowShifted().getDate()<= (task.dueEndDay||task.dueDay); const leveledUp=grantReward(5,onTime?4:3); save(); render();
  if(leveledUp)setTimeout(()=>showToast(`Level up! You are now Level ${state.player.level}.`),300); else showToast(`${task.icon} ${task.title} completed. +${onTime?4:3} XP`);
}
function ordinalSuffix(n){if(n%10===1&&n%100!==11)return"st";if(n%10===2&&n%100!==12)return"nd";if(n%10===3&&n%100!==13)return"rd";return"th";}
function markBillPaid(billId){
  ensureDaily();
  const bill=state.bills[billId];
  if(!bill || bill.paidThisMonth)return;
  const dueEnd=bill.dueEndDay||bill.dueDay;
  const day=nowShifted().getDate();
  const onTime=day<=dueEnd;
  bill.paidThisMonth=true;
  bill.monthKey=monthKey(nowShifted());
  const leveledUp=grantReward(5,onTime?4:3);
  save(); render();
  if(leveledUp)setTimeout(()=>showToast(`Level up! You are now Level ${state.player.level}.`),300);
  else showToast(`${BILL_LABELS[billId]?.icon||"📋"} ${BILL_LABELS[billId]?.label||"Bill"} marked paid. +${onTime?4:3} XP`);
}
function setBillDueDay(arg){
  const parts=String(arg||"").split("|");
  const billId=parts[0];
  const value=Math.max(1,Math.min(28,Math.round(Number(parts[1]))));
  if(!state.bills[billId] || !Number.isFinite(value))return;
  state.bills[billId].dueDay=value;
  if(state.bills[billId].dueEndDay && state.bills[billId].dueEndDay<value) state.bills[billId].dueEndDay=value;
  save(); render();
}
function renderBillsCard(){
  ensureDaily(); const day=nowShifted().getDate();
  const rows=Object.entries(MONTHLY_UPKEEP).map(([id,t])=>{const st=monthlyUpkeepStatus(t,day);return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0"><span style="font-size:18px">${t.icon}</span><div style="flex:1"><p style="font-size:12px;font-weight:700;margin:0">${t.title}</p><p style="font-size:9.5px;color:${C.inkSoft};margin:2px 0 0">${t.real} · ${t.dueEndDay?`${t.dueDay}th–${t.dueEndDay}th`:`${t.dueDay}${ordinalSuffix(t.dueDay)}`} monthly</p><p style="font-size:10px;color:${C.inkSoft};margin:2px 0 0">${st.text}</p></div><button data-act="markMonthlyUpkeepDone" data-arg="${id}" ${st.done?"disabled":""} class="disp" style="padding:5px 9px;border-radius:9999px;font-size:10px;font-weight:700;background:${st.done?C.creamDeep:C.sage};color:${st.done?C.inkSoft:"white"}">${st.done?"Done":"Mark Done"}</button></div>`;}).join("");
  return card(`<div style="padding:16px"><p class="disp" style="font-weight:700;font-size:14px;margin:0 0 2px;color:${C.mageDeep}">🏰 Guild Upkeep</p><p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Real-world bills translated into Daybreak quests.</p>${rows}</div>`);
}

function addNotebookEntry() {
  const ta = document.getElementById("notebookInput");
  if (!ta || !ta.value.trim()) return;
  const isFirst = state.notebookEntries.length === 0;
  state.notebookEntries.unshift({ id: `note_${Date.now()}`, text: ta.value.trim(), date: today() });
  ta.value = "";
  if (isFirst) grantReward(5, 5);
  save(); render();
}
function deleteNotebookEntry(id) {
  state.notebookEntries = state.notebookEntries.filter(n => n.id !== id);
  save(); render();
}
function openNotebook() { ui.showNotebook = true; render(); }
function closeNotebook() { ui.showNotebook = false; render(); }

function cycleActivePeriod() {
  const periods = state.cycles.periods;
  if (!periods.length) return null;
  const last = periods[periods.length-1];
  return last.end ? null : last;
}
const PERIOD_AUTO_END_DAYS = 5;
const addDaysKey = (key, n) => dayKey(new Date(new Date(key + "T00:00:00").getTime() + n*86400000));
function autoEndPeriods() {
  if (!state || !state.cycles || !Array.isArray(state.cycles.periods)) return;
  const t = today();
  let changed = false;
  state.cycles.periods.forEach(p => {
    if (p.end) return;
    const lastDay = addDaysKey(p.start, PERIOD_AUTO_END_DAYS - 1);
    if (t > lastDay) { p.end = lastDay; p.autoEnded = true; changed = true; }
  });
  if (changed) save();
}
function startPeriod() {
  if (cycleActivePeriod()) return;
  state.cycles.periods.push({ start: today(), end: null });
  const isFirst = state.cycles.periods.length === 1;
  grantReward(isFirst ? 5 : 3, isFirst ? 5 : 3);
  save(); render();
  showToast("🩸 Logged. Take it easy today.");
}
function endPeriod() {
  const active = cycleActivePeriod();
  if (!active) return;
  active.end = today();
  save(); render();
  showToast("Logged — thanks for keeping track.");
}
function periodsOverlap(a, b) {
  const aEnd = a.end || addDaysKey(a.start, PERIOD_AUTO_END_DAYS - 1);
  const bEnd = b.end || addDaysKey(b.start, PERIOD_AUTO_END_DAYS - 1);
  return a.start <= bEnd && b.start <= aEnd;
}
function openAddPastPeriod() { ui.showAddPeriod = true; ui.editingPeriod = null; render(); }
function closeAddPastPeriod() { ui.showAddPeriod = false; render(); }
function openEditPeriod(indexStr) { ui.editingPeriod = parseInt(indexStr, 10); ui.showAddPeriod = false; render(); }
function closeEditPeriod() { ui.editingPeriod = null; render(); }
function readPeriodForm(prefix) {
  const startEl = document.getElementById(prefix + "Start"), endEl = document.getElementById(prefix + "End");
  const start = startEl ? startEl.value : "", end = endEl ? endEl.value : "";
  if (!start) { showToast("Pick a start date."); return null; }
  if (start > today()) { showToast("Start date can't be in the future."); return null; }
  if (end && end < start) { showToast("End date can't be before the start date."); return null; }
  if (end && end > today()) { showToast("End date can't be in the future."); return null; }
  return { start, end: end || null };
}
function savePeriodEdit() {
  const idx = ui.editingPeriod;
  const periods = state.cycles.periods;
  if (idx == null || !periods[idx]) return;
  const vals = readPeriodForm("editPeriod");
  if (!vals) return;
  const updated = { ...periods[idx], start: vals.start, end: vals.end };
  delete updated.autoEnded;
  if (periods.some((p, i) => i !== idx && periodsOverlap(updated, p))) { showToast("That overlaps another logged period."); return; }
  periods[idx] = updated;
  periods.sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
  ui.editingPeriod = null;
  autoEndPeriods();
  save(); render();
  showToast("Period updated.");
}
function saveAddPastPeriod() {
  const vals = readPeriodForm("addPeriod");
  if (!vals) return;
  const periods = state.cycles.periods;
  if (periods.some(p => periodsOverlap(vals, p))) { showToast("That overlaps another logged period."); return; }
  periods.push(vals);
  periods.sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
  ui.showAddPeriod = false;
  autoEndPeriods();
  save(); render();
  showToast("Past period added.");
}
function deleteCycleEntry(indexStr) {
  const index = parseInt(indexStr, 10);
  if (isNaN(index) || index < 0 || index >= state.cycles.periods.length) return;
  state.cycles.periods.splice(index, 1);
  save(); render();
}
function cycleStats() {
  const periods = state.cycles.periods;
  if (!periods.length) return null;
  const starts = periods.map(p => new Date(p.start));
  const cycleLengths = [];
  for (let i=1;i<starts.length;i++) cycleLengths.push(Math.round((starts[i]-starts[i-1])/86400000));
  const avgCycle = cycleLengths.length ? Math.round(cycleLengths.reduce((a,b)=>a+b,0)/cycleLengths.length) : null;
  const completed = periods.filter(p => p.end);
  const periodLengths = completed.map(p => Math.round((new Date(p.end)-new Date(p.start))/86400000)+1);
  const avgPeriod = periodLengths.length ? Math.round(periodLengths.reduce((a,b)=>a+b,0)/periodLengths.length) : null;
  const lastStart = starts[starts.length-1];
  const daysSinceLastStart = Math.round((new Date(today())-lastStart)/86400000);
  const predictedNext = avgCycle ? new Date(lastStart.getTime() + avgCycle*86400000) : null;
  return { avgCycle, avgPeriod, daysSinceLastStart, predictedNext, totalLogged: periods.length };
}
function isDateInPeriod(dateKey) {
  return state.cycles.periods.some(p => dateKey >= p.start && dateKey <= (p.end || today()));
}
function periodDayNumber(dateKey) {
  const p = state.cycles.periods.find(p => dateKey >= p.start && dateKey <= (p.end || today()));
  if (!p) return null;
  return Math.round((new Date(dateKey) - new Date(p.start)) / 86400000) + 1;
}
function isDatePredictedPeriod(dateKey) {
  const stats = cycleStats();
  if (!stats || !stats.predictedNext) return false;
  const predStart = dayKey(stats.predictedNext);
  const predEnd = dayKey(new Date(stats.predictedNext.getTime() + (stats.avgPeriod||5)*86400000));
  return dateKey >= predStart && dateKey <= predEnd;
}
function openCycles() { ui.showCycles = true; render(); }
function closeCycles() { ui.showCycles = false; ui.editingPeriod = null; ui.showAddPeriod = false; render(); }

/* ================= calendar day notes / reminders ================= */
function openDay(dateKey) { ui.showDay = dateKey; render(); }
function closeDay() { ui.showDay = null; render(); }
function addDayNote() {
  const ta = document.getElementById("dayNoteInput");
  const dateKey = ui.showDay;
  if (!ta || !ta.value.trim() || !dateKey) return;
  if (!state.calendarNotes[dateKey]) state.calendarNotes[dateKey] = [];
  state.calendarNotes[dateKey].push({ id: `note_${Date.now()}`, text: ta.value.trim(), done: false });
  ta.value = "";
  save(); render();
}
function deleteDayNote(combinedArg) {
  const [dateKey, id] = combinedArg.split("|");
  if (!state.calendarNotes[dateKey]) return;
  state.calendarNotes[dateKey] = state.calendarNotes[dateKey].filter(n => n.id !== id);
  if (!state.calendarNotes[dateKey].length) delete state.calendarNotes[dateKey];
  save(); render();
}
function toggleDayNoteDone(combinedArg) {
  const [dateKey, id] = combinedArg.split("|");
  const note = state.calendarNotes[dateKey] && state.calendarNotes[dateKey].find(n => n.id === id);
  if (!note) return;
  note.done = !note.done;
  save(); render();
}

/* ================= weigh-ins ================= */
function logWeight() {
  const inp = document.getElementById("weightInput");
  if (!inp || !inp.value) return;
  const v = parseFloat(inp.value);
  if (isNaN(v) || v <= 0 || v > 500) return;
  const existingIdx = state.weightLog.findIndex(w => w.date === today());
  if (existingIdx >= 0) state.weightLog[existingIdx].weight = v;
  else state.weightLog.push({ date: today(), weight: v });
  state.weightLog.sort((a,b) => a.date < b.date ? -1 : 1);
  inp.value = "";
  const isFirst = state.weightLog.length === 1;
  if (isFirst) grantReward(5, 5);
  save(); render();
  showToast(`⚖️ Weight logged: ${v}`);
}
function deleteWeightEntry(dateKey) {
  state.weightLog = state.weightLog.filter(w => w.date !== dateKey);
  save(); render();
}
function openWeightHistory() { ui.showWeightHistory = true; render(); }
function closeWeightHistory() { ui.showWeightHistory = false; render(); }
function weightStats() {
  const log = state.weightLog;
  if (!log.length) return null;
  const first = log[0], latest = log[log.length-1];
  const change = latest.weight - first.weight;
  let recentChange = null;
  if (log.length >= 2) recentChange = latest.weight - log[log.length-2].weight;
  return { first, latest, change, recentChange, count: log.length };
}

/* ================= sickness tracker ================= */
function sickActiveEpisode() {
  const eps = state.sickness.episodes;
  if (!eps.length) return null;
  const last = eps[eps.length-1];
  return last.end ? null : last;
}
function startSickEpisode() {
  if (sickActiveEpisode()) return;
  state.sickness.episodes.push({ start: today(), end: null });
  save(); render();
  showToast("🤒 Logged. Cough Linctus and Carboxymethylcysteine are now active in your Daily Reminders.");
}
function endSickEpisode() {
  const active = sickActiveEpisode();
  if (!active) return;
  active.end = today();
  save(); render();
  showToast("Glad you're feeling better — cough meds are back off your list.");
}
function deleteSickEntry(indexStr) {
  const index = parseInt(indexStr, 10);
  if (isNaN(index) || index < 0 || index >= state.sickness.episodes.length) return;
  state.sickness.episodes.splice(index, 1);
  save(); render();
}
function isDateSick(dateKey) {
  return state.sickness.episodes.some(e => dateKey >= e.start && dateKey <= (e.end || today()));
}
function sickDayNumber(dateKey) {
  const e = state.sickness.episodes.find(e => dateKey >= e.start && dateKey <= (e.end || today()));
  if (!e) return null;
  return Math.round((new Date(dateKey) - new Date(e.start)) / 86400000) + 1;
}
function openSickTracker() { ui.showSickTracker = true; render(); }
function closeSickTracker() { ui.showSickTracker = false; render(); }

/* ================= Date helpers ================= */
// Add calendar months to an ISO date (YYYY-MM-DD) without timezone drift.
function addMonthsToDate(dateStr, months){
  const m = Number(months) || 0;
  const parts = String(dateStr || "").split("-").map(Number);
  if(parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return String(dateStr || "");
  const y = parts[0], mo = parts[1], d = parts[2];
  const target = new Date(y, (mo - 1) + m, 1);
  // Clamp to the last valid day of the target month.
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  const day = Math.min(d, lastDay);
  return `${target.getFullYear()}-${String(target.getMonth()+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
}

/* ================= Soel care ================= */
function ensureSoelCare(){
  if(!isPlainObject(state.soelCare)) state.soelCare={};
  if(!state.soelCare.lastDewormDate) state.soelCare.lastDewormDate="2026-08-06";
  if(!state.soelCare.dewormIntervalMonths) state.soelCare.dewormIntervalMonths=2;
  if(!state.soelCare.lastSpotOnDate) state.soelCare.lastSpotOnDate="2026-07-04";
  state.soelCare.spotOnIntervalMonths=2;
  return state.soelCare;
}
function soelDueDate(dateStr, months){ return addMonthsToDate(dateStr, Number(months)||1); }
function markSoelDewormed(){ const s=ensureSoelCare(); s.lastDewormDate=today(); save(); render(); showToast("🐱 Soel's deworming logged. Next due: "+soelDueDate(s.lastDewormDate,s.dewormIntervalMonths)+"."); }
function markSoelSpotOn(){ const s=ensureSoelCare(); s.lastSpotOnDate=today(); save(); render(); showToast("🐱 Soel's spot-on logged. Next due: "+soelDueDate(s.lastSpotOnDate,s.spotOnIntervalMonths)+"."); }
function renderSoelCareCard(){
  const s=ensureSoelCare();
  const dewormDue=soelDueDate(s.lastDewormDate,s.dewormIntervalMonths), spotDue=soelDueDate(s.lastSpotOnDate,s.spotOnIntervalMonths);
  const dewormOver=today()>=dewormDue, spotOver=today()>=spotDue;
  const status=(due,over)=>over?`<span style="color:#E85B5B;font-weight:700">Due / overdue</span>`:`Next due ${due}`;
  return card(`<div style="padding:16px">
    <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px;color:${C.mageDeep}">🐱 Soel Care</p>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 10px">Based on Soel's recorded care intervals. These are reminders, not veterinary advice.</p>
    <div style="display:flex;flex-direction:column;gap:9px">
      <div style="display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:12px;background:${dewormOver?"#E85B5B18":C.creamDeep}">
        <span style="font-size:18px">💊</span><div style="flex:1"><b style="font-size:12px">Deworming</b><div style="font-size:10px;color:${C.inkSoft};margin-top:2px">Last ${s.lastDewormDate} · ${status(dewormDue,dewormOver)}</div></div>
        <button data-act="markSoelDewormed" class="disp" style="padding:6px 9px;border-radius:10px;font-size:10px;font-weight:700;background:${dewormOver?"#E85B5B":C.sage};color:white">${dewormOver?"Log now":"Log"}</button>
      </div>
      <div style="display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:12px;background:${spotOver?"#E85B5B18":C.creamDeep}">
        <span style="font-size:18px">🧴</span><div style="flex:1"><b style="font-size:12px">Spot-on</b><div style="font-size:10px;color:${C.inkSoft};margin-top:2px">Last ${s.lastSpotOnDate} · ${status(spotDue,spotOver)}</div></div>
        <button data-act="markSoelSpotOn" class="disp" style="padding:6px 9px;border-radius:10px;font-size:10px;font-weight:700;background:${spotOver?"#E85B5B":C.sage};color:white">${spotOver?"Log now":"Log"}</button>
      </div>
    </div>
  </div>`);
}

/* ================= sleep tracker ================= */
function ensureSleepTracker() {
  if (!isPlainObject(state.sleepTracker)) state.sleepTracker = { version:1, activeStart:null, sessions:[] };
  if (!Array.isArray(state.sleepTracker.sessions)) state.sleepTracker.sessions = [];
  if (state.sleepTracker.version == null) state.sleepTracker.version = 1;
  return state.sleepTracker;
}
function sleepDateKey(timestamp) { return dayKey(new Date(timestamp)); }
function sleepDurationLabel(ms) {
  const mins = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h <= 0) return `${m}m`;
  return `${h}h ${m}m`;
}
function sleepClock(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour:"numeric", minute:"2-digit" });
}
function sleepDateLabel(timestamp) {
  return new Date(timestamp).toLocaleDateString([], { month:"short", day:"numeric" });
}
function activeSleep() {
  const st = ensureSleepTracker();
  return st.activeStart ? Number(st.activeStart) : null;
}
function startSleep() {
  const st = ensureSleepTracker();
  if (st.activeStart) { showToast(`🌙 Sleep is already tracking since ${sleepClock(st.activeStart)}.`); return; }
  st.activeStart = Date.now();
  save(); render();
  showToast(`🌙 Sleep tracking started at ${sleepClock(st.activeStart)}.`);
}
function finishSleep() {
  const st = ensureSleepTracker();
  const start = activeSleep();
  if (!start) return;
  const end = Date.now();
  const durationMs = Math.max(0, end - start);
  st.sessions.push({
    id: `sleep_${start}`,
    startAt: start,
    endAt: end,
    durationMin: Math.round(durationMs / 60000),
    sleepDate: sleepDateKey(start),
    wakeDate: sleepDateKey(end),
  });
  if (st.sessions.length > 120) st.sessions = st.sessions.slice(-120);
  st.activeStart = null;
  save(); render();
  showToast(`☀️ Wake-up logged — ${sleepDurationLabel(durationMs)} tracked.`);
}
function openSleepBackfill(){ ui.showSleepBackfill=true; render(); }
function closeSleepBackfill(){ ui.showSleepBackfill=false; render(); }
function saveSleepBackfill(){
  const startEl=document.getElementById("sleepBackfillStart");
  const endEl=document.getElementById("sleepBackfillEnd");
  if(!startEl||!endEl||!startEl.value||!endEl.value) return;
  const start=new Date(startEl.value).getTime(); const end=new Date(endEl.value).getTime();
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start) { showToast("⚠️ Wake time must be after sleep time."); return; }
  if(end-start>36*3600000) { showToast("⚠️ That sleep period is over 36 hours — please check the times."); return; }
  const st=ensureSleepTracker();
  st.sessions.push({id:`sleep_manual_${start}`,startAt:start,endAt:end,durationMin:Math.round((end-start)/60000),sleepDate:sleepDateKey(start),wakeDate:sleepDateKey(end),manual:true});
  st.sessions.sort((a,b)=>Number(a.startAt)-Number(b.startAt));
  if(st.sessions.length>120) st.sessions=st.sessions.slice(-120);
  ui.showSleepBackfill=false; save(); render();
  showToast(`🌙 Sleep backfilled — ${sleepDurationLabel(end-start)} tracked.`);
}

function sleepSummary(days=30) {
  const st = ensureSleepTracker();
  const cutoff = Date.now() - days * 86400000;
  const sessions = st.sessions.filter(s => Number(s.endAt) >= cutoff && Number(s.startAt) <= Date.now());
  const total = sessions.reduce((n,s) => n + Math.max(0, Number(s.durationMin)||0), 0);
  return { sessions, count:sessions.length, avgMin:sessions.length ? Math.round(total/sessions.length) : 0 };
}
function renderSleepTrackerCard() {
  const st = ensureSleepTracker();
  const start = activeSleep();
  if (start) {
    const elapsed = Math.max(0, Date.now() - start);
    return card(`
      <div style="padding:16px">
        <div style="display:flex;align-items:center;gap:12px">
          <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:21px">🌙</span></div>
          <div style="flex:1">
            <p class="disp" style="font-weight:700;font-size:13px;margin:0">Sleep Tracker · Sleeping</p>
            <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Started ${sleepClock(start)} · ${sleepDurationLabel(elapsed)} so far</p>
          </div>
        </div>
        <button data-act="finishSleep" class="disp" style="width:100%;margin-top:12px;padding:11px;border-radius:16px;font-weight:700;font-size:12.5px;background:${C.mageDeep};color:white">☀️ I’m Awake — Stop Tracker</button>
      </div>`);
  }
  const last = st.sessions.length ? st.sessions[st.sessions.length-1] : null;
  const summary = sleepSummary(30);
  return card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:21px">🌙</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Sleep Tracker</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Tap before you sleep, then tap again when you wake.</p>
        </div>
      </div>
      ${last ? `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:10px;padding:9px 10px;border-radius:12px;background:${C.creamDeep}"><span style="font-size:10.5px;color:${C.inkSoft}">Last sleep · ${sleepDateLabel(last.startAt)}</span><b class="disp" style="font-size:12px;color:${C.mageDeep}">${sleepDurationLabel(Number(last.durationMin)*60000)}</b></div>` : `<p style="font-size:10.5px;color:${C.inkSoft};margin:10px 0 0">No sleep sessions recorded yet.</p>`}
      <button data-act="startSleep" class="disp" style="width:100%;margin-top:10px;padding:10px;border-radius:16px;font-weight:700;font-size:12.5px;background:${C.mageDeep};color:white">🌙 Start Sleep Tracking</button><button data-act="openSleepBackfill" class="disp" style="width:100%;margin-top:7px;padding:9px;border-radius:16px;font-weight:700;font-size:11.5px;background:${C.creamDeep};color:${C.mageDeep}">📝 Forgot to start? Enter sleep & wake times</button>
      ${summary.count ? `<p style="font-size:9.5px;color:${C.inkSoft};margin:8px 0 0;text-align:center">${summary.count} session${summary.count===1?'':'s'} in the last 30 days · avg ${sleepDurationLabel(summary.avgMin*60000)}</p>` : ""}
    </div>`);
}

/* ================= as-needed medicine ================= */
const MED_PRN_LABELS = {
  paracetamol: { label: "Paracetamol", icon: "⚪" },
  paracetamol_codeine: { label: "Paracetamol/Codeine", icon: "🔴" },
};
function logPrnMed(type) {
  if (!MED_PRN_LABELS[type]) return;
  const t = today();
  if (!state.medPrn[t]) state.medPrn[t] = [];
  const timeLabel = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  state.medPrn[t].push({ id: `prn_${Date.now()}`, type, time: timeLabel });
  save(); render();
  showToast(`${MED_PRN_LABELS[type].icon} ${MED_PRN_LABELS[type].label} logged at ${timeLabel}.`);
}
function deletePrnMed(arg) {
  const [dateKey, id] = arg.split("|");
  if (!state.medPrn[dateKey]) return;
  state.medPrn[dateKey] = state.medPrn[dateKey].filter(e => e.id !== id);
  if (!state.medPrn[dateKey].length) delete state.medPrn[dateKey];
  save(); render();
}
function openMedHistory() { ui.showMedHistory = true; render(); }
function closeMedHistory() { ui.showMedHistory = false; render(); }

const FOCUS_DURATIONS = [5, 10, 15, 20];
function bondWithCompanion(companionId) {
  const member = PARTY.find(p => p.id === companionId);
  const activity = BOND_ACTIVITIES[companionId];
  if (!member || !activity || state.player.level < member.unlockLv) return;
  const last = state.bondCooldowns[companionId] || 0;
  if (ui.now - last < BOND_COOLDOWN_MS) return;
  state.bondCooldowns[companionId] = ui.now;
  state.affinity[companionId] = (state.affinity[companionId]||0) + 2;
  const line = activity.lines[Math.floor(Math.random()*activity.lines.length)];
  const leveledUp = grantReward(4, 4);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`${activity.icon} ${line}`);
}

function openInsights() { ui.showInsights = true; render(); }
function closeInsights() { ui.showInsights = false; render(); }
function insightsSummary(days) {
  const entries = [];
  for (let i = 1; i <= days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    if (state.wellnessLog[key]) entries.push(state.wellnessLog[key]);
  }
  const count = entries.length;
  const sum = (fn) => entries.reduce((s,e) => s + (fn(e)||0), 0);
  const avg = (fn) => count ? Math.round((sum(fn)/count) * 10) / 10 : 0;
  return {
    daysLogged: count,
    waterHitDays: entries.filter(e=>e.waterHit).length,
    carbsOkDays: entries.filter(e=>e.carbsOk).length,
    sleptEarlyDays: entries.filter(e=>e.sleptEarly).length,
    morningWaterDays: entries.filter(e=>e.morningWater).length,
    fedSoelDays: entries.filter(e=>e.fedSoel).length,
    totalFocusSessions: sum(e=>e.focusSessions),
    avgCarbs: avg(e=>e.carbs), avgFat: avg(e=>e.fat), avgProtein: avg(e=>e.protein),
  };
}

function openBestiary() { ui.showBestiary = true; render(); }
function closeBestiary() { ui.showBestiary = false; render(); }
function openAchievements() { ui.showAchievements = true; render(); }
function closeAchievements() { ui.showAchievements = false; render(); }
function claimAchievement(id) {
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach || state.achievementsClaimed.includes(id) || !ach.check()) return;
  state.achievementsClaimed.push(id);
  const leveledUp = grantReward(ach.reward.gold||0, ach.reward.xp||0);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`🏆 Achievement unlocked: ${ach.title}!`);
}

let focusNotifyTimeout = null;
function scheduleFocusNotification() {
  clearTimeout(focusNotifyTimeout);
  if (!state.settings.notificationsEnabled || !state.focusSession) return;
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  const remaining = focusRemainingMs();
  if (remaining <= 0) return;
  focusNotifyTimeout = setTimeout(() => {
    try { new Notification("Focus session complete!", { body: "Nice work — come back and claim your reward.", icon: "icon-192.png" }); } catch (e) {}
  }, remaining);
}
function startFocusMode(minutes) {
  const dur = parseInt(minutes, 10);
  if (!FOCUS_DURATIONS.includes(dur) || state.focusSession) return;
  state.focusSession = { startedAt: Date.now(), durationMin: dur };
  save(); render();
  scheduleFocusNotification();
}
function cancelFocusMode() {
  state.focusSession = null;
  clearTimeout(focusNotifyTimeout);
  save(); render();
}
function focusRemainingMs() {
  if (!state.focusSession) return 0;
  const totalMs = state.focusSession.durationMin * 60000;
  const elapsed = Date.now() - state.focusSession.startedAt;
  return Math.max(0, totalMs - elapsed);
}
function claimFocusReward() {
  if (!state.focusSession || focusRemainingMs() > 0) return;
  ensureDaily();
  const dur = state.focusSession.durationMin;
  const gold = dur * 2, xp = dur * 2;
  state.focusSession = null;
  clearTimeout(focusNotifyTimeout);
  state.dailyLog.focusSessionsToday = (state.dailyLog.focusSessionsToday||0) + 1;
  const leveledUp = grantReward(gold, xp);
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`Focus session complete! +${gold}g +${xp}xp`);
}

function requestNotificationPermission() {
  if (typeof Notification === "undefined") { showToast("Notifications aren't supported in this browser."); return; }
  Notification.requestPermission().then(perm => {
    state.settings.notificationsEnabled = perm === "granted";
    save(); render();
    scheduleFocusNotification();
    scheduleHabitReminder();
    showToast(perm === "granted" ? "Notifications enabled — your Focus timer will ping you when it's done." : "Notifications weren't allowed. You can change this in your browser's site settings.");
  }).catch(() => showToast("Couldn't request notification permission here."));
}
function disableNotifications() {
  state.settings.notificationsEnabled = false;
  clearTimeout(focusNotifyTimeout);
  save(); render();
}
function openSettings() { ui.showSettings = true; render(); }
function closeSettings() { ui.showSettings = false; render(); }
function setCarbLimit(value) {
  const v = parseInt(value, 10);
  if (!v || v < 5 || v > 300) return;
  state.settings.carbLimit = v;
  save(); render();
}
function setVegDayCarbLimit(value) {
  const v = parseInt(value, 10);
  if (!v || v < 5 || v > 300) return;
  state.settings.vegDayCarbLimit = v;
  save(); render();
}
function setWaterGoal(value) {
  const v = parseInt(value, 10);
  if (!v || v < 1 || v > 20) return;
  ensureDaily();
  state.water.goal = v;
  save(); render();
}
function setSlackDayCarbLimit(value) {
  const v = parseInt(value, 10);
  if (!v || v < 5 || v > 200) return;
  state.settings.slackDayCarbLimit = v;
  save(); render();
}
function setPeriodSweetBiteBonus(value) {
  const v = parseInt(value, 10);
  if (isNaN(v) || v < 0 || v > 100) return;
  state.settings.periodSweetBiteBonus = v;
  save(); render();
}
function setDayResetHour(value) {
  const v = parseInt(value, 10);
  if (isNaN(v) || v < 0 || v > 23) return;
  state.settings.dayResetHour = v;
  save(); render();
  showToast(v === 0 ? "Daily reset set to midnight." : `Daily reset set to ${v}am.`);
}
function setTextScale(value) {
  const v = parseFloat(value);
  if (isNaN(v) || v < 1 || v > 1.5) return;
  state.settings.textScale = v;
  save(); render();
}
function toggleMapView() {
  state.settings.mapView = state.settings.mapView === "list" ? "path" : "list";
  save(); render();
}
function applyTextScale() {
  const scale = state.settings.textScale || 1;
  if (scale === 1) return;
  const app = document.getElementById("app");
  if (!app) return;
  const walker = document.createTreeWalker(app, NodeFilter.SHOW_ELEMENT);
  let node;
  while ((node = walker.nextNode())) {
    const fs = node.style && node.style.fontSize;
    if (fs) {
      const match = fs.match(/^([\d.]+)px$/);
      if (match) node.style.fontSize = (parseFloat(match[1]) * scale).toFixed(1) + "px";
    }
  }
}
function fmtMMSS(ms) {
  const totalSec = Math.max(0, Math.ceil(ms/1000));
  const m = Math.floor(totalSec/60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2,"0")}`;
}

function vigilGoal() { return 15 + (state.vigilTier||0) * 10; }
function claimVigil() {
  if (state.totalCheckIns < vigilGoal()) return;
  const tier = (state.vigilTier||0) + 1;
  const leveledUp = grantReward(20 + tier*5, 15 + tier*5);
  state.vigilTier = tier;
  save(); render();
  if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
  else showToast(`The Unending Vigil continues — Tier ${tier} reached!`);
}

function chestChoice(choice) {
  if (!ui.showChest) return;
  state.questFlags.chestChoice = choice;
  ui.showChest = false;
  if (choice === "open") {
    const leveledUp = grantReward(80, 20);
    save(); render();
    if (leveledUp) setTimeout(() => showToast(`Level up! You are now Level ${state.player.level}.`), 300);
    else showToast("The chest cracks open — gold spills out. (+80g +20xp)");
  } else {
    state.questFlags.aisyahBonus = true;
    save(); render();
    showToast("Aisyah grins as she appraises it. Her instincts sharpen for good.");
  }
}

function setTab(id) { ui.tab = id; render(); }
function monthShift(delta) { ui.monthCursor = new Date(ui.monthCursor.getFullYear(), ui.monthCursor.getMonth()+delta, 1); render(); }
function openBackup() { ui.showBackup = true; ui.importMsg = ""; render(); }
function closeBackup() { ui.showBackup = false; render(); }
function closeEncounter() { if (ui.encounter && !ui.encounter.resolved) { ui.encounter = null; render(); } }

async function copyBackup() {
  try { await navigator.clipboard.writeText(JSON.stringify(state)); ui.importMsg = "Copied! Paste it somewhere safe."; }
  catch (e) { ui.importMsg = "Couldn't auto-copy — select the text above and copy manually."; }
  renderBackupMsg();
  setTimeout(() => { ui.importMsg = ""; renderBackupMsg(); }, 3000);
}
function preserveStreaksOnRestore(parsed) {
  if (parsed && typeof parsed === "object") {
    parsed.streak = Math.max(parsed.streak || 0, state.streak || 0);
    if (!parsed.tavern) parsed.tavern = {};
    parsed.tavern.streak = Math.max(parsed.tavern.streak || 0, (state.tavern && state.tavern.streak) || 0);
    parsed.graceTokens = Math.max(parsed.graceTokens || 0, state.graceTokens || 0);
  }
  return parsed;
}

function loadGistCreds() {
  try {
    const raw = localStorage.getItem("legends-gist-creds");
    return raw ? JSON.parse(raw) : { token:"", gistId:"", lastSync:null };
  } catch (e) { return { token:"", gistId:"", lastSync:null }; }
}
function saveGistCreds(creds) {
  try { localStorage.setItem("legends-gist-creds", JSON.stringify(creds)); } catch (e) {}
}
function saveGistCredsFromForm() {
  const tokenEl = document.getElementById("gistTokenInput");
  const idEl = document.getElementById("gistIdInput");
  const creds = loadGistCreds();
  if (tokenEl && tokenEl.value.trim()) creds.token = tokenEl.value.trim();
  if (idEl && idEl.value.trim()) creds.gistId = idEl.value.trim();
  saveGistCreds(creds);
  ui.gistMsg = "Saved. You can push or pull now.";
  render();
}
function clearGistCreds() {
  saveGistCreds({ token:"", gistId:"", lastSync:null });
  ui.gistMsg = "GitHub credentials cleared from this device.";
  render();
}
async function pushToGist() {
  const creds = loadGistCreds();
  if (!creds.token) { ui.gistMsg = "Add your GitHub token first, then Save."; render(); return; }
  ui.gistBusy = true; ui.gistMsg = ""; render();
  try {
    const body = {
      description: "Legends: Daybreak Quest — save backup",
      public: false,
      files: { "legends-save.json": { content: JSON.stringify(state, null, 2) } },
    };
    const url = creds.gistId ? `https://api.github.com/gists/${creds.gistId}` : "https://api.github.com/gists";
    const method = creds.gistId ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Authorization": `token ${creds.token}`, "Accept": "application/vnd.github+json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const data = await res.json();
    creds.gistId = data.id;
    creds.lastSync = Date.now();
    saveGistCreds(creds);
    ui.gistMsg = `Backed up to Gist! (${new Date().toLocaleTimeString()})`;
  } catch (e) {
    ui.gistMsg = "Push failed — check your token has the 'gist' scope and you're online.";
  }
  ui.gistBusy = false;
  render();
}
async function pullFromGist() {
  const creds = loadGistCreds();
  if (!creds.token || !creds.gistId) { ui.gistMsg = "Need both a token and a Gist ID saved first."; render(); return; }
  ui.gistBusy = true; ui.gistMsg = ""; render();
  try {
    const res = await fetch(`https://api.github.com/gists/${creds.gistId}`, {
      headers: { "Authorization": `token ${creds.token}`, "Accept": "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const data = await res.json();
    const file = data.files && data.files["legends-save.json"];
    if (!file) throw new Error("No save file found in that Gist.");
    const parsed = JSON.parse(file.content);
    if (!parsed || typeof parsed !== "object" || !parsed.player) throw new Error("bad shape");
    backupCurrentSaveForImport();
    state = mergeDefaults(defaultState(), preserveStreaksOnRestore(migrateSave(parsed)));
    save();
    creds.lastSync = Date.now();
    saveGistCreds(creds);
    ui.gistMsg = `Restored from Gist! (${new Date().toLocaleTimeString()})`;
  } catch (e) {
    ui.gistMsg = "Pull failed — check your token, Gist ID, and connection.";
  }
  ui.gistBusy = false;
  render();
}
function restoreBackup() {
  const ta = document.getElementById("importTextarea");
  try {
    const parsed = JSON.parse(ta.value.trim());
    if (!parsed || typeof parsed !== "object" || !parsed.player) throw new Error("bad shape");
    backupCurrentSaveForImport();
    state = mergeDefaults(defaultState(), preserveStreaksOnRestore(migrateSave(parsed)));
    save();
    ui.importMsg = "Restored safely! Your previous save was backed up first.";
    renderBackupMsg();
    setTimeout(() => { ui.showBackup = false; render(); }, 1200);
  } catch (e) {
    ui.importMsg = "That didn't look like a valid backup — check for missing characters.";
    renderBackupMsg();
  }
}
function renderBackupMsg() {
  const el = document.getElementById("backupMsg");
  if (el) el.textContent = ui.importMsg;
}

function exportSaveFile() {
  try {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `daybreak-quest-save-${today()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    ui.importMsg = "Save file downloaded!";
    renderBackupMsg();
    setTimeout(() => { ui.importMsg = ""; renderBackupMsg(); }, 3000);
  } catch (e) {
    ui.importMsg = "Couldn't download a file here — try the copy/paste backup below instead.";
    renderBackupMsg();
  }
}
function triggerImportFile() {
  const input = document.getElementById("importFileInput");
  if (input) input.click();
}
function handleImportFile(fileInput) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || typeof parsed !== "object" || !parsed.player) throw new Error("bad shape");
      backupCurrentSaveForImport();
      state = mergeDefaults(defaultState(), preserveStreaksOnRestore(migrateSave(parsed)));
      save();
      ui.importMsg = "Save imported safely! Your previous save was backed up first.";
      renderBackupMsg();
      setTimeout(() => { ui.showBackup = false; render(); }, 1200);
    } catch (err) {
      ui.importMsg = "That file didn't look like a valid save.";
      renderBackupMsg();
    }
  };
  reader.readAsText(file);
  fileInput.value = "";
}


const DAYBREAK_BUILD = "2026.09.05-expedition-v3";

/* ================= ADVENTURE 2.0 ================= */
const ADVENTURE2_ROUTES = [
  {id:"lantern",name:"Lantern Road",icon:"🏮",tone:["#5d467d","#b27c9a"],intro:"A quiet road glows beneath old lanterns. Something has been following the party since dusk.",boss:{id:"lantern_wraith",name:"Lantern Wraith",icon:"👻",max:92,desc:"It feeds on abandoned paths and grows stronger when travelers lose their nerve."}},
  {id:"ruins",name:"Forgotten Ruins",icon:"🏛️",tone:["#705d48","#b18d62"],intro:"Broken pillars rise from the earth. A sealed chamber hums beneath the stones.",boss:{id:"stone_warden",name:"Stone Warden",icon:"🗿",max:108,desc:"An ancient guardian wakes when the party disturbs the forgotten seal."}},
  {id:"grove",name:"Whispering Grove",icon:"🌲",tone:["#46644f","#8fa982"],intro:"The trees whisper names the party has never heard. A trail appears where there was none.",boss:{id:"rootbound",name:"Rootbound Guardian",icon:"🌳",max:100,desc:"The grove's protector tests whether the travelers can move forward without rushing."}},
  {id:"tide",name:"Tidal Pass",icon:"🌊",tone:["#416b78","#7fb4bb"],intro:"Water moves against the current. Something enormous circles beneath the pass.",boss:{id:"tidefang",name:"Tidefang",icon:"🐉",max:116,desc:"A river beast strikes from below, then vanishes before the party can answer."}},
  {id:"spire",name:"Starlit Spire",icon:"✨",tone:["#4d477d","#7d9ac2"],intro:"A staircase of pale light climbs into the night. Every step reveals another possible road.",boss:{id:"starbound",name:"Starbound Sentinel",icon:"🛡️",max:124,desc:"A celestial sentinel demands a deliberate final choice."}}
];
const ADVENTURE2_ENCOUNTERS = [
  {id:"threadling",name:"Threadling Pack",icon:"🕷️",max:54,weak:"cast",desc:"Fast little creatures split apart whenever they are struck carelessly."},
  {id:"emberhound",name:"Ember Hound",icon:"🐺",max:64,weak:"attack",desc:"It circles the party, waiting for an opening."},
  {id:"doubtstalker",name:"Doubt Stalker",icon:"🌑",max:70,weak:"exploit",desc:"It grows stronger when the party hesitates."},
  {id:"marshling",name:"Marshling",icon:"🦎",max:60,weak:"guard",desc:"Its shell turns aside reckless attacks."}
];
function ensureAdventure2(){
  if(!state.adventure2) state.adventure2={version:2,date:null,routeId:null,started:false,completed:false,node:0,enemyHp:0,enemyMaxHp:0,enemyId:null,guard:false,phase:1,log:[],loot:[],wins:0,lastReward:null};
  const d=today();
  if(state.adventure2.date!==d){
    const seed=d.split('').reduce((n,c)=>((n*31)+c.charCodeAt(0))>>>0,17);
    const route=ADVENTURE2_ROUTES[seed%ADVENTURE2_ROUTES.length];
    state.adventure2={version:2,date:d,routeId:route.id,started:false,completed:false,node:0,enemyHp:0,enemyMaxHp:0,enemyId:null,guard:false,phase:1,log:[],loot:[],wins:state.adventure2.wins||0,lastReward:null};
  }
  return state.adventure2;
}
function ad2Route(){const a=ensureAdventure2();return ADVENTURE2_ROUTES.find(r=>r.id===a.routeId)||ADVENTURE2_ROUTES[0];}
function ad2LifestyleBuffs(){
  const e=state.lifestyleQuest?.checkIns?.[today()];
  return {active:!!e?.active, coconut:!!e?.coconutFree, milk:!!e?.milkUsed, fiber:!!e?.fiber, vitaminD:!!e?.vitaminD};
}
function ad2Log(msg){const a=ensureAdventure2();a.log.push(msg);if(a.log.length>16)a.log.shift();}
function ad2Damage(kind){
  const level=Number(state.player?.level||1); const buffs=ad2LifestyleBuffs(); let dmg=Math.max(8,Math.round(level*.72));
  if(kind==='cast') dmg+=Math.round(level*.55); else if(kind==='attack') dmg+=Math.round(level*.35); else if(kind==='exploit') dmg+=Math.round(level*.45);
  if(buffs.active)dmg+=6;if(buffs.coconut)dmg+=3;if(buffs.vitaminD)dmg+=2;
  return dmg;
}
function ad2Start(){
  const a=ensureAdventure2();if(a.completed){showToast("Today's expedition is already complete. A new road opens tomorrow.");return;}
  a.started=true;a.node=1;a.phase=1;a.guard=false;a.log=[];a.loot=[];ad2Log(`${ad2Route().icon} ${ad2Route().intro}`);save();render();
}
function ad2SetEnemy(enemy){const a=ensureAdventure2();a.enemyId=enemy.id;a.enemyHp=enemy.max;a.enemyMaxHp=enemy.max;a.guard=false;}
function ad2Encounter(){const a=ensureAdventure2();if(a.enemyId)return ADVENTURE2_ENCOUNTERS.find(e=>e.id===a.enemyId)||null;const seed=(a.date||today()).split('').reduce((n,c)=>n+c.charCodeAt(0),0);const e=ADVENTURE2_ENCOUNTERS[seed%ADVENTURE2_ENCOUNTERS.length];ad2SetEnemy(e);return e;}
function ad2EnemyTurn(){const a=ensureAdventure2();const e=a.enemyId&&ADVENTURE2_ENCOUNTERS.find(x=>x.id===a.enemyId);if(!e)return;let hit=Math.max(3,Math.round(e.max*.13));if(a.guard)hit=Math.floor(hit*.35);if(state.player)state.player.hp=Math.max(0,(state.player.hp||state.player.maxHp||100)-hit);ad2Log(`${e.icon} ${e.name} strikes for ${hit}.`);a.guard=false;}
function ad2Combat(kind){
  const a=ensureAdventure2();if(!a.started||a.completed)return;const e=ad2Encounter();if(!e)return;
  if(kind==='guard'){a.guard=true;ad2Log('🛡️ The party braces for the next blow.');ad2EnemyTurn();save();render();return;}
  let dmg=ad2Damage(kind);let bonus='';
  if(kind===e.weak){dmg+=12;bonus=' Weakness exploited!';}
  if(kind==='exploit' && !ad2LifestyleBuffs().fiber){dmg=Math.max(5,dmg-8);bonus=' The opening was hard to find.';}
  a.enemyHp=Math.max(0,a.enemyHp-dmg);ad2Log(`${kind==='cast'?'🔮':kind==='attack'?'⚔️':'🎯'} You deal ${dmg} damage.${bonus}`);
  if(a.enemyHp<=0){a.wins=(a.wins||0)+1;a.node=2;a.enemyId=null;a.enemyHp=0;a.enemyMaxHp=0;ad2Log(`✨ ${e.name} falls. The road opens.`);save();render();return;}
  ad2EnemyTurn();save();render();
}
function ad2Choice(choice){
  const a=ensureAdventure2();if(!a.started||a.completed)return;
  if(choice==='scout'){ad2Log('👁️ Aisyah scouts ahead. The party finds a safer line.');a.loot.push({icon:'🧭',name:'Scout’s Find'});}
  if(choice==='press'){ad2Log('⚔️ Joel keeps the party moving. The next fight starts with momentum.');a.loot.push({icon:'🔥',name:'Momentum'});}
  if(choice==='camp'){ad2Log('🏕️ Eliz steadies the party. Everyone gets a moment to recover.');if(state.player)state.player.hp=Math.min(state.player.maxHp||999,(state.player.hp||0)+18);a.loot.push({icon:'💚',name:'Rested'});}
  if(choice==='ruin'){ad2Log('🗝️ The party investigates a side chamber and finds a hidden cache.');a.loot.push({icon:'🗝️',name:'Hidden Cache'});}
  if(choice==='continue'){ad2Log('🛤️ You take the direct road. It is riskier, but the reward is better.');a.loot.push({icon:'💎',name:'Bold Route'});}
  if(choice==='talk'){ad2Log('💬 The party listens instead of striking. A hidden weakness is revealed.');a.loot.push({icon:'🪶',name:'Revelation'});}
  a.node=3;a.enemyId=null;a.enemyHp=0;a.enemyMaxHp=0;save();render();
}
function ad2BossStart(){
  const a=ensureAdventure2();const r=ad2Route();if(a.node<3||a.completed)return;a.enemyId=r.boss.id;a.enemyMaxHp=r.boss.max;a.enemyHp=r.boss.max;a.phase=1;a.node=4;a.guard=false;ad2Log(`👑 ${r.boss.name} emerges. ${r.boss.desc}`);save();render();
}
function ad2BossAttack(kind){
  const a=ensureAdventure2();const r=ad2Route();const b=r.boss;if(a.node!==4||a.completed)return;
  if(kind==='guard'){
    a.guard=true;
    ad2Log('🛡️ The party raises its guard. The next Guardian strike is heavily reduced.');
    let hit=Math.max(5,Math.round(b.max*(a.phase===3?.18:.12)));
    hit=Math.floor(hit*.4);
    if(ad2LifestyleBuffs().active)hit=Math.max(2,hit-4);
    if(state.player)state.player.hp=Math.max(0,(state.player.hp||state.player.maxHp||100)-hit);
    ad2Log(`${b.icon} ${b.name} retaliates for ${hit}.`);
    a.guard=false;save();render();return;
  }
  let dmg=ad2Damage(kind);
  if(kind==='exploit')dmg+=15;
  if(kind==='cast'&&a.phase===2)dmg+=8;
  if(kind==='attack'&&a.phase===3)dmg+=10;
  if(a.loot.some(x=>x.name==='Momentum'))dmg+=5;
  a.enemyHp=Math.max(0,a.enemyHp-dmg);
  ad2Log(`💥 ${kind==='cast'?'🔮 San':kind==='attack'?'⚔️ San':'🎯 San'} hits ${b.name} for ${dmg}.`);
  const ratio=a.enemyHp/a.enemyMaxHp;
  const nextPhase=ratio<=.33?3:ratio<=.66?2:1;
  if(nextPhase!==a.phase){a.phase=nextPhase;ad2Log(`⚡ ${b.name} enters Phase ${a.phase}. The battle changes!`);}
  if(a.enemyHp<=0){
    a.completed=true;a.node=5;a.wins=(a.wins||0)+1;
    const gold=35+Math.min(40,Number(state.player.level||1));
    const xp=30+Math.min(35,Math.floor(Number(state.player.level||1)/2));
    a.lastReward={gold,xp};a.loot.push({icon:'🏆',name:'Boss Trophy'});
    const leveled=grantReward(gold,xp);save();render();
    showToast(`👑 ${b.name} defeated! +${gold}g +${xp} XP${leveled?' — Level up!':''}`);return;
  }
  let hit=Math.max(5,Math.round(b.max*(a.phase===3?.18:.12)));
  if(ad2LifestyleBuffs().active)hit=Math.max(3,hit-4);
  if(state.player)state.player.hp=Math.max(0,(state.player.hp||state.player.maxHp||100)-hit);
  ad2Log(`${b.icon} ${b.name} retaliates for ${hit}.`);save();render();
}
function ad2Finish(){const a=ensureAdventure2();if(!a.completed)return;ui.adventure2=false;save();render();}
function ad2Close(){ui.adventure2=false;render();}
function ad2RestartPreview(){const a=ensureAdventure2();if(a.completed){showToast('The next expedition arrives tomorrow.');return;}a.started=false;a.node=0;a.enemyId=null;a.enemyHp=0;a.enemyMaxHp=0;a.log=[];a.loot=[];a.phase=1;save();render();}
function renderAdventure2Card(){
  const a=ensureAdventure2(),r=ad2Route();const ready=!a.started&&!a.completed;const progress=a.completed?100:(a.node>=5?100:Math.round((a.node/5)*100));
  return card(`<div class="ad2-shell" style="padding:0;overflow:hidden"><div class="ad2-hero" style="background:linear-gradient(145deg,${r.tone[0]},${r.tone[1]})"><div class="ad2-kicker">ADVENTURE 2.0 • DAILY EXPEDITION</div><div class="ad2-title">${r.icon} ${r.name}</div><div class="ad2-sub">${a.completed?'Expedition complete. The party has returned safely.':r.intro}</div><div class="ad2-route">${['🗺️','⚔️','❓','👑','🏆'].map((x,i)=>`<div class="ad2-node ${a.node>i?'done':''} ${a.node===i?'active':''}"><span>${x}</span>${['Road','Fight','Choice','Boss','Chest'][i]}</div>${i<4?'<div class="ad2-line"></div>':''}`).join('')}</div></div><div style="padding:12px"><div class="ad2-grid"><div class="ad2-stat"><b>${a.wins||0}</b><span>Encounters won</span></div><div class="ad2-stat"><b>${progress}%</b><span>Today's route</span></div><div class="ad2-stat"><b>${a.completed?'✓':'—'}</b><span>Boss</span></div></div><div style="margin-top:10px"><button data-act="openAdventure2" class="ad2-primary">${ready?'🧭 Enter Today’s Expedition':a.completed?'🏆 View Expedition':'⚔️ Resume Expedition'}</button></div><p class="ad2-small" style="margin:9px 2px 0">Your real-world progress can give the party small advantages, but missed days never create penalties.</p></div></div>`);
}
function openAdventure2(){ensureAdventure2();ui.adventure2=true;render();}
function renderAdventure2Modal(){
  if(!ui.adventure2)return '';
  const a=ensureAdventure2(),r=ad2Route();
  if(!a.started)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2Intro(a,r)}</div></div>`;
  if(a.completed)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2Complete(a,r)}</div></div>`;
  if(a.node===1)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2Fight(a,r,false)}</div></div>`;
  if(a.node===2)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2Choice(a,r)}</div></div>`;
  if(a.node===3)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2BossIntro(a,r)}</div></div>`;
  if(a.node===4)return `<div class="ad2-overlay"><div class="ad2-modal">${renderAdventure2Fight(a,r,true)}</div></div>`;
  return '';
}
function renderAdventure2Intro(a,r){return `<div class="ad2-hero" style="background:linear-gradient(145deg,${r.tone[0]},${r.tone[1]})"><div class="ad2-kicker">DAILY EXPEDITION</div><div class="ad2-title">${r.icon} ${r.name}</div><div class="ad2-sub">${r.intro}</div></div><div style="padding:14px"><p class="disp" style="font-size:14px;font-weight:800;margin:0 0 5px">Choose how to begin.</p><p class="ad2-small">There is no wrong choice. Different approaches simply lead to different small rewards.</p><div class="ad2-choice"><button data-act="ad2IntroChoice" data-arg="scout"><b>👁️ Scout the road</b><span>Safer route. Aisyah looks for an opening.</span></button><button data-act="ad2IntroChoice" data-arg="press"><b>⚔️ Press forward</b><span>Start aggressively and build Momentum.</span></button><button data-act="ad2IntroChoice" data-arg="camp"><b>🏕️ Camp briefly</b><span>Recover a little before the journey continues.</span></button></div><button data-act="ad2StartAfterIntro" class="ad2-primary" style="margin-top:10px">Begin Expedition</button><button data-act="ad2Close" class="ad2-secondary" style="margin-top:7px">Leave for now</button></div>`;}

function ad2IntroChoice(choice){
  const a=ensureAdventure2();if(a.started||a.completed)return;
  a.started=true;a.node=1;a.phase=1;a.log=[];a.loot=[];
  if(choice==='scout'){a.loot.push({icon:'🧭',name:'Scout’s Find'});ad2Log('👁️ Aisyah scouts ahead. The party gains a safer opening.');}
  if(choice==='press'){a.loot.push({icon:'🔥',name:'Momentum'});ad2Log('⚔️ Joel keeps the party moving. The party starts with Momentum.');}
  if(choice==='camp'){a.loot.push({icon:'💚',name:'Rested'});if(state.player)state.player.hp=Math.min(state.player.maxHp||999,(state.player.hp||0)+18);ad2Log('🏕️ Eliz steadies the party. Everyone gets a moment to recover.');}
  const e=ad2Encounter();ad2Log(`⚔️ ${e.name} blocks the road.`);save();render();
}

function renderAdventure2Fight(a,r,boss){const e=boss?r.boss:ad2Encounter();const hp=Math.max(0,a.enemyHp),pct=Math.round(hp/(a.enemyMaxHp||1)*100);const act=boss?'ad2BossAttack':'ad2Attack';return `<div class="ad2-enemy ${boss?'ad2-boss':''}"><div class="ad2-enemy-top"><div class="ad2-enemy-icon">${e.icon}</div><div style="flex:1"><p class="disp" style="font-weight:800;font-size:15px;margin:0">${e.name}</p><p class="ad2-small" style="margin:2px 0 0">${boss?`Phase ${a.phase} • ${e.desc}`:e.desc}</p></div></div><div class="ad2-hp"><i style="width:${pct}%"></i></div><div style="display:flex;justify-content:space-between;font-size:9px;color:var(--inkSoft);margin-top:3px"><span>Enemy HP</span><b>${hp}/${a.enemyMaxHp}</b></div><div class="ad2-actions"><button class="ad2-action" data-act="${act}" data-arg="attack"><b>⚔️ Attack</b><span>Reliable damage</span></button><button class="ad2-action" data-act="${act}" data-arg="cast"><b>🔮 Cast</b><span>High magic damage</span></button><button class="ad2-action" data-act="${act}" data-arg="exploit"><b>🎯 Exploit</b><span>Big if the opening is real</span></button><button class="ad2-action" data-act="${act}" data-arg="guard"><b>🛡️ Guard</b><span>Reduce the next hit</span></button></div></div><div class="ad2-log" style="margin-top:9px">${a.log.map(x=>`<p>${escapeHtml(x)}</p>`).join('')}</div><button data-act="ad2Close" class="ad2-secondary" style="margin-top:9px">Pause expedition</button>`;}
function renderAdventure2Choice(a,r){return `<div class="ad2-hero" style="background:linear-gradient(145deg,${r.tone[0]},${r.tone[1]})"><div class="ad2-kicker">THE ROAD SPLITS</div><div class="ad2-title">❓ A moment to choose</div><div class="ad2-sub">The party has earned a breath. What happens next is up to you.</div></div><div style="padding:14px"><div class="ad2-choice"><button data-act="ad2Choice" data-arg="ruin"><b>🗝️ Investigate the ruins</b><span>Search for a hidden cache.</span></button><button data-act="ad2Choice" data-arg="continue"><b>🛤️ Take the direct road</b><span>Riskier, but stronger momentum into the boss.</span></button><button data-act="ad2Choice" data-arg="talk"><b>💬 Listen to the whispers</b><span>Learn something that may reveal a weakness.</span></button></div></div>`;}
function renderAdventure2BossIntro(a,r){const b=r.boss;return `<div class="ad2-hero" style="background:linear-gradient(145deg,${r.tone[0]},${r.tone[1]})"><div class="ad2-kicker">GUARDIAN CHAMBER</div><div class="ad2-title">👑 ${b.name}</div><div class="ad2-sub">${b.desc}</div></div><div style="padding:14px"><div class="ad2-enemy ad2-boss"><div class="ad2-enemy-top"><div class="ad2-enemy-icon">${b.icon}</div><div><p class="disp" style="font-weight:800;font-size:14px;margin:0">Final encounter</p><p class="ad2-small" style="margin:3px 0 0">Three phases. The boss changes tactics as its HP falls.</p></div></div></div><button data-act="ad2BossStart" class="ad2-primary" style="margin-top:10px">⚔️ Face the Guardian</button><button data-act="ad2Close" class="ad2-secondary" style="margin-top:7px">Pause expedition</button></div>`;}
function renderAdventure2Complete(a,r){const reward=a.lastReward||{gold:0,xp:0};return `<div class="ad2-hero" style="background:linear-gradient(145deg,${r.tone[0]},${r.tone[1]})"><div class="ad2-kicker">EXPEDITION COMPLETE</div><div class="ad2-title">🏆 ${r.name} Cleared</div><div class="ad2-sub">The party returns with stories, loot, and one more road behind them.</div></div><div style="padding:14px"><div class="ad2-reward"><div class="ad2-reward-icon">🎁</div><div><b>Expedition Reward</b><div style="font-size:11px;margin-top:2px">+${reward.gold} gold · +${reward.xp} XP</div></div></div><div style="margin-top:10px"><p class="disp" style="font-weight:800;font-size:12px;margin:0 0 6px">Loot found</p>${a.loot.map(x=>`<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);font-size:11px"><span style="font-size:18px">${x.icon}</span><b>${x.name}</b></div>`).join('')}</div><button data-act="ad2Finish" class="ad2-primary" style="margin-top:12px">Return to Explore</button></div>`;}
function ad2StartAfterIntro(){const a=ensureAdventure2();a.started=true;a.node=1;a.phase=1;a.log=[];a.loot=[];ad2Log(`${ad2Route().icon} ${ad2Route().intro}`);const e=ad2Encounter();ad2Log(`⚔️ ${e.name} blocks the road.`);save();render();}

function ad2Attack(kind){
  const a=ensureAdventure2();
  if(a.node===4){ad2BossAttack(kind);return;}
  ad2Combat(kind);
}

/* ================= action dispatch ================= */
const ACTIONS = { beginCall, castSpell, claimCall, visitLocation, craft, equip, equipRing, usePotion, claimQuest,
  claimChainStep, claimTask, claimWeeklyTask, drinkWater, orderTavernItem, claimVigil, chestChoice,
  restNow, fightSkirmish, claimDayQuest, chooseDayQuest, sellMaterial, sellPotion, sellEquipment, usePotionInFight,
  openStory, closeStory, storyNext, storyChoice, claimHitList, trainingAttack,
  openStronghold, closeStronghold, strongholdNext, strongholdChoice,
  toggleActiveParty, beginExpedition, closeExpedition, castExpeditionSpell, claimExpedition,
  craftCompanionGear, assignCompanionGear, beginRaid, selectTarget, attackBossAdd,
  toggleFamiliarOut, craftFamiliarTrinket, assignFamiliarTrinket,
  beginDungeon, closeDungeon, castDungeonSpell, attackDungeonBossAdd, continueDungeon,
  resolveDungeonTrap, collectDungeonTreasure, restDungeonRoom, chooseDungeonBranch, claimDungeon,
  chooseSpecialization, openSpecPicker, closeSpecPicker,
  openRepBonus, closeRepBonus, repBonusNext,
  setTab, monthPrev: () => monthShift(-1), monthNext: () => monthShift(1),
  openBackup, closeBackup, copyBackup, restoreBackup, closeEncounter, toggleTheme, buyFromMimi, buyFromAisy,
  openCompanionQuest, closeCompanionQuest, companionQuestNext, ascend,
  visitLandmark, openZoneDetail, closeZoneDetail,
  openChapters, closeChapters, openChapter, chaptersBack, completeChapter, claimIdleReward, claimComebackReward, sceneTalk, toggleSection, toggleSound, toggleHaptics, toggleMusic, openPond, closePond, pondTab, pondCast, pondReel, openKitchen, closeKitchen, cookDish, openSoelCorner, closeSoelCorner, soelFeed, soelPet, soelPlay, soelSwat, soelGift, wildsWander, wildsFight, wildsSetZone, claimHabitBoss, claimGentleReward, claimDailyTreasure, claimSeasonalEvent, setActiveTitle, setReminderHour, claimWeeklyGuildReward, dismissWeeklyRecap,
  pickupSideQuest, turninSideQuest,
  toggleReminder, startFocusMode, cancelFocusMode, claimFocusReward,
  exportSaveFile, triggerImportFile,
  startSleep, finishSleep, openSleepBackfill, closeSleepBackfill, saveSleepBackfill, logWorkout, markSoelDewormed, markSoelSpotOn,
  openHuntingGrounds, closeHuntingGrounds, beginHunt,
  openTavern, closeTavern,
  openInsights, closeInsights,
  playWithSoel, giftCompanion,
  openSettings, closeSettings, setCarbLimit, setVegDayCarbLimit, setWaterGoal, requestNotificationPermission, disableNotifications,
  openJournal, closeJournal, setJournalTab, openJournalEntry, closeJournalReplay, journalReplayNext,
  hireMercenary, dismissMercenary, openDragonHunt, closeDragonHunt, beginDragonHunt,
  markBillPaid, setBillDueDay, markMonthlyUpkeepDone, addNotebookEntry, deleteNotebookEntry, openNotebook, closeNotebook,
  startPeriod, endPeriod, deleteCycleEntry, openAddPastPeriod, closeAddPastPeriod, openEditPeriod, closeEditPeriod, savePeriodEdit, saveAddPastPeriod, openCycles, closeCycles,
  saveGistCredsFromForm, clearGistCreds, pushToGist, pullFromGist,
  openBirthdayMoment, closeBirthdayMoment, birthdayMomentNext,
  bondWithCompanion,
  openBestiary, closeBestiary, openAchievements, closeAchievements, claimAchievement,
  openDay, closeDay, addDayNote, deleteDayNote, toggleDayNoteDone, toggleSlackDay,
  logWeight, deleteWeightEntry, openWeightHistory, closeWeightHistory,
  setSlackDayCarbLimit, setCalorieGoal, setPeriodSweetBiteBonus, toggleCustomFoodForm, orderCustomFood, setDayResetHour, toggleEliteMode,
  logPrnMed, deletePrnMed, openMedHistory, closeMedHistory,
  startSickEpisode, endSickEpisode, deleteSickEntry, openSickTracker, closeSickTracker,
  selectTavernLogDate, deleteTavernEntry, openEditTavernEntry, closeEditTavernEntry, saveEditTavernEntry, setTextScale, toggleMapView, openAdventure2, ad2Close, ad2StartAfterIntro, ad2Choice, ad2IntroChoice, ad2BossStart, ad2BossAttack, ad2Finish, ad2Attack };

document.getElementById("app").addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.getAttribute("data-act");
  const arg = el.getAttribute("data-arg");
  if (ACTIONS[act]) {
    try { ACTIONS[act](arg); }
    catch (err) { if (window.__daybreakShowError) window.__daybreakShowError(err); else console.error(err); }
  }
});
document.getElementById("app").addEventListener("change", (e) => {
  if (e.target && e.target.id === "importFileInput") handleImportFile(e.target);
});

/* ================= render ================= */
function card(inner, extraStyle) {
  return `<div class="rpg-card" style="background:${C.card};border:1px solid ${C.border};border-radius:20px;${extraStyle||""}">${inner}</div>`;
}

function pushFx(target, text, kind) { ui.fx = ui.fx || {}; ui.fx[target] = { text, kind }; }

function renderSceneHeader(icon, title, subtitle, colorA, colorB) {
  return `
    <div style="position:relative;height:140px;border-radius:20px;overflow:hidden;margin-bottom:14px;background:linear-gradient(160deg, ${colorA}, ${colorB})">
      <div style="position:absolute;inset:0;opacity:.16;font-size:110px;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg) scale(1.4)">${icon}</div>
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
        <span style="font-size:56px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.3))">${icon}</span>
      </div>
      <div style="position:absolute;left:0;right:0;bottom:0;padding:10px 16px;background:linear-gradient(to top, rgba(0,0,0,.5), transparent)">
        <p class="disp" style="font-weight:700;font-size:15px;color:white;margin:0;text-shadow:0 1px 4px rgba(0,0,0,.45)">${title}</p>
        ${subtitle ? `<p style="font-size:10.5px;color:rgba(255,255,255,.9);margin:1px 0 0;text-shadow:0 1px 3px rgba(0,0,0,.4)">${subtitle}</p>` : ""}
      </div>
    </div>`;
}

function renderFxOverlay(target) {
  if (!ui.fx || !ui.fx[target]) return "";
  const fx = ui.fx[target];
  const styles = {
    hit:    { color:"#E85B5B", anim:"fxFloat", size:22, weight:800 },
    crit:   { color:C.gold,    anim:"fxFloatBig", size:30, weight:900 },
    miss:   { color:C.inkSoft, anim:"fxFloat", size:16, weight:700 },
    fumble: { color:C.inkSoft, anim:"fxFloat", size:15, weight:700 },
    heal:   { color:"#5FAE5F", anim:"fxFloat", size:22, weight:800 },
    retaliation: { color:"#E85B5B", anim:"fxFloat", size:20, weight:800 },
  };
  const s = styles[fx.kind] || styles.hit;
  return `<div style="position:absolute;left:50%;top:38%;pointer-events:none;z-index:5;animation:${s.anim} .95s ease-out forwards;font-family:'Poppins','Segoe UI',sans-serif;font-weight:${s.weight};font-size:${s.size}px;color:${s.color};text-shadow:0 2px 6px rgba(0,0,0,.15);white-space:nowrap">${fx.text}</div>`;
}

function renderHeaderLegacy() {
  const tLog = todayLog();
  const { charges } = getCharges(state, ui.now);
  return `
  <div style="background:linear-gradient(135deg, ${C.mageSoft}, ${C.cream});border-bottom:1px solid ${C.border};padding:24px 20px 16px">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div>
        <p style="color:${C.inkSoft};font-size:12px;margin:0">${tLog.encounter} · ${charges}/${effectiveChargeCap()} Focus</p>
        <h1 class="disp" style="font-weight:700;font-size:22px;color:${C.mageDeep};margin:2px 0 0">Legends: Daybreak Quest</h1>
      </div>
      <div style="display:flex;align-items:center;gap:12px">
        <div style="display:flex;align-items:center;gap:4px;color:${C.gold}">
          <span style="font-size:18px;${state.streak>0?"":"filter:grayscale(1) opacity(.35)"}">🔥</span>
          <span class="disp" style="font-weight:700">${state.streak}</span>
        </div>
        ${(state.graceTokens||0) > 0 ? `<div style="display:flex;align-items:center;gap:3px;color:${C.mage}" title="Grace Tokens — auto-protect your streak if you miss a day"><span style="font-size:16px">🛡️</span><span class="disp" style="font-weight:700;font-size:13px">${state.graceTokens}</span></div>` : ""}
        <button data-act="toggleTheme" aria-label="Toggle light/dark theme"><span style="font-size:18px;color:${C.inkSoft}">${state.theme === "dark" ? "☀️" : "🌙"}</span></button>
        <button data-act="openSettings" aria-label="Settings"><span style="font-size:18px;color:${C.inkSoft}">🎛️</span></button>
        <button data-act="openBackup" aria-label="Backup and restore"><span style="font-size:18px;color:${C.inkSoft}">⚙️</span></button>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:16px;margin-top:16px">
      <div style="position:relative;width:68px;height:68px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="68" height="68" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r="30" fill="${C.mageSoft}" stroke="${C.border}" stroke-width="2"/>
          <circle cx="34" cy="34" r="30" fill="none" stroke="${C.mage}" stroke-width="4"
            stroke-dasharray="${(state.player.xp / xpToNext(state.player.level)) * 188.5} 188.5"
            stroke-linecap="round" transform="rotate(-90 34 34)"/>
        </svg>
        <span style="position:absolute;font-size:26px">🪄</span>
      </div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:16px;margin:0">${escapeHtml(state.player.name)} ${escapeHtml(activeTitle())} · Lv.${state.player.level}</p>
        <div style="display:flex;gap:12px;margin-top:4px">
          <div style="display:flex;align-items:center;gap:4px"><span style="font-size:14px">❤️</span><span style="font-size:13px">${state.player.hp}/${maxHp()}</span></div>
          <div style="display:flex;align-items:center;gap:4px"><span style="font-size:14px">✨</span><span style="font-size:13px">${state.player.mp}/${state.player.maxMp}</span></div>
          <div style="display:flex;align-items:center;gap:4px"><span style="font-size:14px">💎</span><span style="font-size:13px">${state.player.gold}g</span></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderToastLegacy() {
  if (!ui.toast) return "";
  return `<div style="position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:60;padding:8px 16px;border-radius:9999px;box-shadow:0 10px 25px rgba(74,59,50,.15);background:${C.mageDeep};color:white;font-size:13px;font-weight:600">${escapeHtml(ui.toast)}</div>`;
}

function renderHome() {
  const tLog = todayLog();
  const { charges, msToNext } = getCharges(state, ui.now);
  const isBossDay = tLog.encounter === "Boss Day" && !tLog.bossDone;
  const callCost = isBossDay ? 2 : 1;
  const ready = charges >= callCost;

  const zaps = Array.from({length: effectiveChargeCap()}).map((_,i) =>
    `<span style="font-size:16px;${i < charges ? "" : "filter:grayscale(1) opacity(.3)"}">⚡</span>`).join("");

  const callCard = card(`
    <div style="padding:20px;text-align:center">
      <p style="color:${C.inkSoft};font-size:13px;margin:0 0 4px">${isBossDay ? "A boss looms today — takes a bit longer, pays out a lot better." : (charges > 0 ? "A Scroll Wraith stirs nearby. Answer the call instead of the feed." : "Out of Focus for now — but the world's still open to wander.")}</p>
      <h2 class="disp" style="font-weight:700;font-size:18px;margin:0 0 14px">${isBossDay ? "Boss Day" : "Answer the Call"}</h2>
      <button data-act="beginCall" ${ready ? "" : "disabled"} style="width:100%;padding:12px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;font-size:15px;
        background:${ready ? (isBossDay ? `linear-gradient(135deg, ${C.gold}, ${C.pink})` : `linear-gradient(135deg, ${C.mage}, ${C.mageDeep})`) : C.creamDeep};
        color:${ready ? "white" : C.inkSoft}" class="disp">
        <span>${isBossDay ? "🏆" : "🪄"}</span>
        <span>${ready ? (isBossDay ? "Face the Boss (2 Focus)" : "Cast & Answer") : "No Focus Left"}</span>
      </button>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:12px">${zaps}</div>
      <p style="color:${C.inkSoft};font-size:11px;margin-top:8px">${charges >= effectiveChargeCap() ? "Focus full" : `Next Focus in ${fmtMs(msToNext)}`} · ${tLog.count} calls answered today</p>
    </div>
  `);

  const restRemaining = REST_COOLDOWN_MS - (ui.now - (state.lastRest||0));
  const restReady = restRemaining <= 0;
  const restCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🌙</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Rest</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${restReady ? "Fully restore HP and MP." : `Resting again in ${fmtMs(restRemaining)}`}</p>
      </div>
      <button data-act="restNow" ${restReady ? "" : "disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${restReady ? C.mageDeep : C.creamDeep};color:${restReady ? "white" : C.inkSoft}">Rest</button>
    </div>
  `);

  const sleepCard = renderSleepTrackerCard();

  const { charges: expCharges } = getCharges(state, ui.now);
  const expCostVal = expeditionCost();
  const expReady = expCharges >= expCostVal;
  const partyNames = state.activeParty.map(id => PARTY.find(p=>p.id===id)?.name).filter(Boolean).join(" & ");
  const expeditionCard = card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🗺️</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Expedition</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">3-wave dungeon run · costs ${expCostVal} Focus${expCostVal<3?" (Endless Circuit)":""}${partyNames ? ` · with ${partyNames}` : ""}</p>
        </div>
        <button data-act="beginExpedition" ${expReady ? "" : "disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${expReady ? C.pink : C.creamDeep};color:${expReady ? "white" : C.inkSoft}">Begin</button>
      </div>
      ${!partyNames ? `<p style="font-size:10.5px;color:${C.inkSoft};margin:8px 0 0">Pick companions to bring along on the Party tab.</p>` : ""}
    </div>
  `);

  const raidCostVal = raidCost();
  const raidReady = expCharges >= raidCostVal && state.activeParty.length >= 3;
  const raidCard = card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">💀</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Raid</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">One brutal boss · costs ${raidCostVal} Focus${raidCostVal<4?" (Forgemaster's Seal)":""} · needs 3+ companions${partyNames ? ` · with ${partyNames}` : ""}</p>
        </div>
        <button data-act="beginRaid" ${raidReady ? "" : "disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${raidReady ? C.pink : C.creamDeep};color:${raidReady ? "white" : C.inkSoft}">Begin</button>
      </div>
      ${state.activeParty.length < 3 ? `<p style="font-size:10.5px;color:${C.inkSoft};margin:8px 0 0">Bring at least 3 companions on the Party tab to unlock this.</p>` : ""}
    </div>
  `);

  const dungeonCostVal = dungeonCost();
  const dungeonReady = expCharges >= dungeonCostVal;
  const dungeonCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🕯️</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Dungeon Crawl</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">7 rooms · fights, traps, treasure, a boss · costs ${dungeonCostVal} Focus${dungeonCostVal<DUNGEON_COST?" (Tower-Warden's Sigil)":""}</p>
      </div>
      <button data-act="beginDungeon" ${dungeonReady ? "" : "disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${dungeonReady ? C.mageDeep : C.creamDeep};color:${dungeonReady ? "white" : C.inkSoft}">Begin</button>
    </div>
  `);

  const focusModeCard = (() => {
    if (state.focusSession) {
      const remaining = focusRemainingMs();
      const done = remaining <= 0;
      const totalMs = state.focusSession.durationMin * 60000;
      const pct = Math.min(100, ((totalMs - remaining) / totalMs) * 100);
      return card(`
        <div style="padding:16px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">⏳</span></div>
            <div style="flex:1">
              <p class="disp" style="font-weight:700;font-size:13px;margin:0">Focus Mode</p>
              <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${done ? "Time's up!" : `${fmtMMSS(remaining)} left · ${state.focusSession.durationMin} min session`}</p>
            </div>
          </div>
          <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-bottom:12px">
            <div style="height:6px;width:${pct}%;background:${done ? C.sage : C.pink};transition:width 1s linear"></div>
          </div>
          ${done
            ? `<button data-act="claimFocusReward" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;background:${C.sage};color:white">Claim Reward</button>`
            : `<button data-act="cancelFocusMode" class="disp" style="width:100%;padding:8px;border-radius:16px;font-weight:600;background:${C.creamDeep};color:${C.inkSoft};font-size:12px">Cancel Session</button>`}
        </div>
      `);
    }
    const durationButtons = FOCUS_DURATIONS.map(d => `<button data-act="startFocusMode" data-arg="${d}" class="disp" style="flex:1;padding:8px;border-radius:12px;font-size:12px;font-weight:700;background:${C.mageSoft};color:${C.mageDeep}">${d}m</button>`).join("");
    return card(`
      <div style="padding:16px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">⏳</span></div>
          <div style="flex:1">
            <p class="disp" style="font-weight:700;font-size:13px;margin:0">Focus Mode</p>
            <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Pick a length and get something done.</p>
          </div>
        </div>
        <div style="display:flex;gap:6px">${durationButtons}</div>
      </div>
    `);
  })();

  const idleCard = idleRewardAvailable() ? (() => {
    const { minutes, gold, xp, materialCount } = idleRewardPreview();
    return card(`
      <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.sageSoft}, ${C.cream})">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.sage}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🎁</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Welcome Back</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Away ${fmtMs(minutes*60000)} · +${gold}g +${xp}xp${materialCount>0?` +${materialCount} materials`:""}</p>
        </div>
        <button data-act="claimIdleReward" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.sage};color:white">Collect</button>
      </div>
    `);
  })() : "";

  const weeklyGuildCard = weeklyGuildRewardAvailable() ? (() => {
    const { gold, xp, tierTitle } = weeklyGuildRewardAmounts();
    return card(`
      <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.gold}22, ${C.cream})">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.gold}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🏛️</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Weekly Guild Reward</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">As "${tierTitle}" — +${gold}g +${xp}xp this week</p>
        </div>
        <button data-act="claimWeeklyGuildReward" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.gold};color:white">Claim</button>
      </div>
    `);
  })() : "";

  const weeklyRecapCard = weeklyRecapAvailable() ? (() => {
    const s = insightsSummary(7);
    return card(`
      <div style="padding:16px;background:linear-gradient(135deg, ${C.sageSoft}, ${C.cream})">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <div style="width:42px;height:42px;border-radius:12px;background:${C.sage}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">📊</span></div>
          <div style="flex:1">
            <p class="disp" style="font-weight:700;font-size:13px;margin:0">Your Week in Review</p>
            <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${s.daysLogged} days logged</p>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
          <span style="font-size:10.5px;padding:4px 10px;border-radius:9999px;background:${C.card}">💧 ${s.waterHitDays}/${s.daysLogged} water</span>
          <span style="font-size:10.5px;padding:4px 10px;border-radius:9999px;background:${C.card}">🍺 ${s.carbsOkDays}/${s.daysLogged} carbs</span>
          <span style="font-size:10.5px;padding:4px 10px;border-radius:9999px;background:${C.card}">🌙 ${s.sleptEarlyDays}/${s.daysLogged} sleep</span>
          <span style="font-size:10.5px;padding:4px 10px;border-radius:9999px;background:${C.card}">⏳ ${s.totalFocusSessions} focus</span>
        </div>
        ${weeklyWinsHtml()}
        <button data-act="dismissWeeklyRecap" class="disp" style="width:100%;padding:8px;border-radius:16px;font-size:11.5px;font-weight:700;background:${C.sage};color:white">Nice, thanks</button>
      </div>
    `);
  })() : "";

  const birthdayMoment = currentBirthdayMoment();
  const birthdayCard = birthdayMoment ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.pink}33, ${C.gold}22)">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">${birthdayMoment.icon}</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">${birthdayMoment.companionId ? `${PARTY.find(p=>p.id===birthdayMoment.companionId).name}'s Birthday` : "Your Birthday"}</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Today's a special day.</p>
      </div>
      <button data-act="openBirthdayMoment" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.pink};color:white">Celebrate</button>
    </div>
  `) : "";

  const specCard = (state.player.level >= 15 && !state.specialization) ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.mageSoft}, ${C.cream})">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mage}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">📖</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Arcane Specialization Ready</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Choose a school of magic — permanent, one time.</p>
      </div>
      <button data-act="openSpecPicker" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Choose</button>
    </div>
  `) : "";

  const ascensionCard = canAscend() ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.gold}33, ${C.mageSoft})">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.gold}55;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🌟</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Ascension Ready${state.ascensionRank>0?` — Rank ${state.ascensionRank} → ${state.ascensionRank+1}`:""}</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Permanent — nothing resets. +1 Max Focus, forever, every time.</p>
      </div>
      <button data-act="ascend" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.gold};color:white">Ascend</button>
    </div>
  `) : "";

  const eliteModeCard = canUseEliteMode() ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;background:${state.eliteMode ? `linear-gradient(135deg, #E85B5B33, ${C.mageSoft})` : C.card}">
      <div style="width:42px;height:42px;border-radius:12px;background:${state.eliteMode?'#E85B5B55':C.creamDeep};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">⚔️</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Elite Mode ${state.eliteMode?"— ON":""}</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${state.eliteMode ? "Tougher enemies, harder to hit — and everything pays out more." : "Optional — raises enemy HP/AC and reward payouts across the board."}</p>
      </div>
      <button data-act="toggleEliteMode" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${state.eliteMode?'#E85B5B':C.creamDeep};color:${state.eliteMode?'white':C.ink}">${state.eliteMode?"Turn Off":"Turn On"}</button>
    </div>
  `) : "";

  const repBonusCard = ((state.reputation||0) >= 75 && !state.repBonusClaimed) ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg, ${C.gold}22, ${C.cream})">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.gold}33;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🏅</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">The Guild Has Something to Say</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Your standing has earned you a moment with the whole party.</p>
      </div>
      <button data-act="openRepBonus" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.gold};color:white">Read</button>
    </div>
  `) : "";

  const roamCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px;cursor:pointer" data-act="setTab" data-arg="explore">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.sageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🧭</span></div>
      <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">Free Roam</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">No Focus needed — wander the map any time.</p></div>
      <span style="color:${C.inkSoft}">▶</span>
    </div>
  `);

  const { charges: huntCharges } = getCharges(state, ui.now);
  const huntReady = huntCharges >= 1;
  const huntingCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🏹</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Hunting Grounds</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Choose your target · costs 1 Focus · real fight, not a popup</p>
      </div>
      <button data-act="openHuntingGrounds" ${huntReady?"":"disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${huntReady ? C.pink : C.creamDeep};color:${huntReady ? "white" : C.inkSoft}">Hunt</button>
    </div>
  `);

  const dragonSignsHave = state.dragonSigns||0;
  const dragonReady = dragonSignsHave >= DRAGON_SIGN_COST;
  const dragonCard = card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:${dragonReady?0:10}px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.gold}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🐉</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Dragon Hunt</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">World boss · needs 5+ companions · Dragon Signs: ${dragonSignsHave}/${DRAGON_SIGN_COST}</p>
        </div>
        ${dragonReady ? `<button data-act="openDragonHunt" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.gold};color:white">Hunt</button>` : ""}
      </div>
      ${!dragonReady ? `<div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep}"><div style="height:6px;width:${Math.min(100,(dragonSignsHave/DRAGON_SIGN_COST)*100)}%;background:${C.gold}"></div></div><p style="font-size:10px;color:${C.inkSoft};margin:6px 0 0">Dragon Signs drop rarely from Hunting Grounds kills.</p>` : ""}
    </div>
  `);

  const codexCard = card(`
    <div style="padding:16px;display:flex;gap:6px">
      <button data-act="openBestiary" class="disp" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 3px;border-radius:14px;background:${C.mageSoft};color:${C.mageDeep}">
        <span style="font-size:17px">🐾</span><span style="font-size:9.5px;font-weight:700">Bestiary</span>
      </button>
      <button data-act="openAchievements" class="disp" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 3px;border-radius:14px;background:${C.gold}22;color:${C.mageDeep}">
        <span style="font-size:17px">🏆</span><span style="font-size:9.5px;font-weight:700">Achievements</span>
      </button>
      <button data-act="openInsights" class="disp" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 3px;border-radius:14px;background:${C.sageSoft};color:${C.sage}">
        <span style="font-size:17px">📊</span><span style="font-size:9.5px;font-weight:700">Insights</span>
      </button>
      <button data-act="openJournal" class="disp" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 3px;border-radius:14px;background:${C.pink}22;color:${C.mageDeep}">
        <span style="font-size:17px">📖</span><span style="font-size:9.5px;font-weight:700">Journal</span>
      </button>
    </div>
  `);

  const materialChips = MATERIALS.map(m => `
    <div style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.creamDeep}">
      <span style="font-size:12px">${m}</span><span class="disp" style="font-size:12px;font-weight:700;color:${C.mageDeep}">${state.materials[m]||0}</span>
    </div>`).join("");

  const refinedChips = MATERIALS_REFINED.filter(m => (state.materials[m]||0) > 0).map(m => `
    <div style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.mageSoft}">
      <span style="font-size:12px">${m}</span><span class="disp" style="font-size:12px;font-weight:700;color:${C.mageDeep}">${state.materials[m]}</span>
    </div>`).join("");

  const potionChips = Object.entries(state.potions).filter(([,q]) => q > 0).map(([id,q]) => {
    const r = RECIPES.find(x => x.id === id);
    return `<button data-act="usePotion" data-arg="${id}" style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.sageSoft}">
      <span style="font-size:12px">🧪</span><span style="font-size:12px">${r.name} ×${q}</span></button>`;
  }).join("");

  const legendChip = (state.materials["Legend Shard"]||0) > 0 ? `
    <div style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.gold}22;border:1px solid ${C.gold}">
      <span style="font-size:12px">✨ Legend Shard</span><span class="disp" style="font-size:12px;font-weight:700;color:${C.gold}">${state.materials["Legend Shard"]}</span>
    </div>` : "";

  const echoChip = (state.materials["Echo Shard"]||0) > 0 ? `
    <div style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.mage}22;border:1px solid ${C.mage}">
      <span style="font-size:12px">🌀 Echo Shard</span><span class="disp" style="font-size:12px;font-weight:700;color:${C.mageDeep}">${state.materials["Echo Shard"]}</span>
    </div>` : "";

  const ascendantChip = (state.materials["Ascendant Core"]||0) > 0 ? `
    <div style="display:flex;align-items:center;gap:4px;padding:6px 12px;border-radius:9999px;background:${C.pink}22;border:1px solid ${C.pink}">
      <span style="font-size:12px">🌌 Ascendant Core</span><span class="disp" style="font-size:12px;font-weight:700;color:${C.pink}">${state.materials["Ascendant Core"]}</span>
    </div>` : "";

  const satchelCard = card(`
    <div style="padding:16px">
      <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 10px;color:${C.mageDeep}">Satchel</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${materialChips}</div>
      ${refinedChips ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${refinedChips}</div>` : ""}
      ${legendChip ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${legendChip}</div>` : ""}
      ${echoChip ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${echoChip}</div>` : ""}
      ${ascendantChip ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${ascendantChip}</div>` : ""}
      ${potionChips ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${potionChips}</div>` : ""}
    </div>
  `);

  const chapterReady = currentChapter();
  const chapterLocked = !chapterReady ? nextLockedChapter() : null;
  const chronicleCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">📖</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">The Chronicle</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${chapterReady ? `New chapter: ${chapterReady.title}` : chapterLocked ? `Next chapter unlocks at Level ${chapterLocked.unlockLv}` : "You're all caught up."}</p>
      </div>
      ${chapterReady ? `<button data-act="openStory" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Read</button>` : ""}
    </div>
  `);

  const stageReady = currentStrongholdStage();
  const stageLocked = !stageReady ? nextLockedStrongholdStage() : null;
  const strongholdCard = (stageReady || stageLocked) ? card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🗼</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Your Stronghold</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${stageReady ? `New stage: ${stageReady.title}` : `Next stage unlocks at Level ${stageLocked.unlockLv}`}</p>
      </div>
      ${stageReady ? `<button data-act="openStronghold" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Visit</button>` : ""}
    </div>
  `) : "";

  const workoutDates=workoutSessionsForWeek();
  const workoutCard=card(`<div style="padding:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:10px"><div style="width:42px;height:42px;border-radius:12px;background:${C.sageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🏋️</span></div><div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">Training Grounds</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Workouts · Monday / Wednesday / Friday · +8 XP each</p></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${workoutDates.map(d=>{const done=workoutLogged(d);const past=d<=today();const label=new Date(d+"T00:00:00").toLocaleDateString([], {weekday:"short"});return `<button data-act="logWorkout" data-arg="${d}" ${done||!past?"disabled":""} class="disp" style="padding:9px 4px;border-radius:12px;font-size:10.5px;font-weight:700;background:${done?C.sageSoft:past?C.mageSoft:C.creamDeep};color:${done?C.sage:past?C.mageDeep:C.inkSoft}">${done?"✔️ ":""}${label}<br><span style="font-size:9px">${d.slice(5)}</span></button>`;}).join("")}</div><p style="font-size:9.5px;color:${C.inkSoft};margin:8px 0 0;text-align:center">${workoutStats().recent} workout${workoutStats().recent===1?"":"s"} in the last 28 days</p></div>`);
  const wellnessCard = renderWellness();
  const soelCareCard = renderSoelCareCard();
  const tavernCard = renderTavern();
  const billsCard = renderBillsCard();
  const notebookCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">📓</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Notebook</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${state.notebookEntries.length ? `${state.notebookEntries.length} note${state.notebookEntries.length===1?"":"s"} kept` : "Jot anything down, anytime."}</p>
      </div>
      <button data-act="openNotebook" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.mageDeep};color:white">Open</button>
    </div>
  `);

  const cyclesActive = cycleActivePeriod();
  const cyclesStats = cycleStats();
  const cyclesCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🩸</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Cycle Tracker</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${cyclesActive ? `Day ${Math.round((new Date(today())-new Date(cyclesActive.start))/86400000)+1} of current period` : cyclesStats && cyclesStats.predictedNext ? `Next predicted: ${dayKey(cyclesStats.predictedNext)}` : "Not tracked yet."}</p>
      </div>
      <button data-act="openCycles" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.pink};color:white">Open</button>
    </div>
  `);

  const sickActive = sickActiveEpisode();
  const sickCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🤒</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Sick Tracker</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${sickActive ? `Day ${sickDayNumber(today())} sick — cough meds active below` : "Not sick right now."}</p>
      </div>
      <button data-act="openSickTracker" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.mageDeep};color:white">Open</button>
    </div>
  `);

  const wStats = weightStats();
  const weighInCard = card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:${wStats?10:0}px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.sageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">⚖️</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">Weigh-In</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${wStats ? `Latest: ${wStats.latest.weight} (${wStats.latest.date})${wStats.recentChange!==null ? ` · ${wStats.recentChange>0?"+":""}${wStats.recentChange.toFixed(1)} vs last` : ""}` : "Log your weight whenever you weigh in."}</p>
        </div>
        ${wStats ? `<button data-act="openWeightHistory" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.sage};color:white">History</button>` : ""}
      </div>
      <div style="display:flex;gap:8px">
        <input id="weightInput" type="number" step="0.1" inputmode="decimal" placeholder="e.g. 68.5" style="flex:1;padding:9px 12px;border-radius:12px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12.5px;color:${C.ink}" />
        <button data-act="logWeight" class="disp" style="padding:9px 16px;border-radius:12px;font-size:12px;font-weight:700;background:${C.mageDeep};color:white">Log</button>
      </div>
    </div>
  `);

  const todayMedPrn = state.medPrn[today()] || [];
  const prnRows = todayMedPrn.map(e => `
    <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:${C.creamDeep};border-radius:10px;margin-bottom:5px">
      <span style="font-size:13px">${MED_PRN_LABELS[e.type].icon}</span>
      <p style="flex:1;font-size:11.5px;color:${C.ink};margin:0">${MED_PRN_LABELS[e.type].label} <span style="color:${C.inkSoft}">· ${e.time}</span></p>
      <button data-act="deletePrnMed" data-arg="${today()}|${e.id}"><span style="color:${C.inkSoft};font-size:10px">✖</span></button>
    </div>`).join("");
  const prnCard = card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">💊</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">As-Needed Medicine</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Paracetamol, alone or with codeine.</p>
        </div>
        ${Object.keys(state.medPrn).length ? `<button data-act="openMedHistory" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.pink};color:white">History</button>` : ""}
      </div>
      ${prnRows}
      <div style="display:flex;gap:8px;margin-top:${prnRows?6:0}px">
        <button data-act="logPrnMed" data-arg="paracetamol" class="disp" style="flex:1;padding:9px 6px;border-radius:12px;font-size:11.5px;font-weight:700;background:${C.creamDeep};color:${C.ink}">⚪ Paracetamol</button>
        <button data-act="logPrnMed" data-arg="paracetamol_codeine" class="disp" style="flex:1;padding:9px 6px;border-radius:12px;font-size:11.5px;font-weight:700;background:${C.creamDeep};color:${C.ink}">🔴 +Codeine</button>
      </div>
    </div>
  `);

  const todayNotes = state.calendarNotes[today()] || [];
  const pendingTodayNotes = todayNotes.filter(n => !n.done);
  const remindersCard = pendingTodayNotes.length ? card(`
    <div style="padding:16px">
      <p class="disp" style="font-weight:700;font-size:13px;margin:0 0 10px">🔔 Today's Reminders</p>
      ${pendingTodayNotes.map(n => `
        <div style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;background:${C.creamDeep};border-radius:12px;margin-bottom:6px">
          <button data-act="toggleDayNoteDone" data-arg="${today()}|${n.id}" style="flex-shrink:0;margin-top:1px"><span style="font-size:14px">⬜</span></button>
          <p style="flex:1;font-size:12.5px;color:${C.ink};margin:0;white-space:pre-wrap">${escapeHtml(n.text)}</p>
        </div>`).join("")}
    </div>
  `) : "";

  const grp = (...parts) => parts.join("");
  return `<div style="display:flex;flex-direction:column;gap:16px">
    ${renderCampScene()}
    ${comebackCardHtml()}${quickStripHtml()}${callCard}${birthdayCard}${idleCard}${weeklyGuildCard}${weeklyRecapCard}${eventCardHtml()}${heroStatsCardHtml()}${gentleCardHtml()}${treasureCardHtml()}${nudgeCardHtml()}${focusModeCard}
    ${rpgAccordion("adv", "⚔️", "Guild & Adventures", "Specializations, raids, dungeons, hunts", grp(specCard, ascensionCard, eliteModeCard, repBonusCard, expeditionCard, raidCard, dungeonCard, chronicleCard, chaptersCardHtml(), strongholdCard, restCard, roamCard, huntingCard, dragonCard, codexCard), true)}
    ${rpgAccordion("well", "🍺", "Tavern & Wellness", "Meals, water, sleep, workouts, supplements", grp(tavernCard, wellnessCard, remindersCard, sleepCard, workoutCard), true)}
    ${rpgAccordion("home", "🏠", "Homestead Ledger", "Bills, notes, cycle, health, Soel's care", grp(billsCard, notebookCard, cyclesCard, sickCard, weighInCard, soelCareCard, prnCard), false)}
    ${rpgAccordion("sat", "🎒", "Satchel", "Materials & potions", satchelCard, false)}
  </div>`;
}

function renderBillsCard() {
  const todayDate = nowShifted().getDate();
  const rows = Object.entries(BILL_LABELS).map(([billId, info]) => {
    const bill = state.bills[billId];
    const overdue = !bill.paidThisMonth && todayDate > bill.dueDay;
    const daysLeft = bill.dueDay - todayDate;
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 0;${overdue?"animation:tavernGlitter 1.6s ease-in-out infinite":""}">
        <span style="font-size:18px">${info.icon}</span>
        <div style="flex:1">
          <p style="font-size:12px;font-weight:700;margin:0;color:${overdue?"#E85B5B":C.ink}">${info.label}</p>
          <p style="font-size:10px;color:${overdue?"#E85B5B":C.inkSoft};margin:1px 0 0">${bill.paidThisMonth ? `✔️ Paid this month${bill.streak>0?` · 🔥 ${bill.streak}mo streak`:""}` : overdue ? `Overdue — was due the ${bill.dueDay}${ordinalSuffix(bill.dueDay)}` : `Due the ${bill.dueDay}${ordinalSuffix(bill.dueDay)} · ${daysLeft>=0?daysLeft+" days left":""}`}</p>
        </div>
        <button data-act="markBillPaid" data-arg="${billId}" ${bill.paidThisMonth?"disabled":""} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:${bill.paidThisMonth?C.creamDeep:(overdue?"#E85B5B":C.sage)};color:${bill.paidThisMonth?C.inkSoft:"white"}">${bill.paidThisMonth?"✔️ Paid":"Mark Paid"}</button>
      </div>`;
  }).join("");
  return card(`
    <div style="padding:16px">
      <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px;color:${C.mageDeep}">📋 Bills</p>
      ${rows}
    </div>
  `);
}
function ordinalSuffix(n) {
  if (n % 10 === 1 && n % 100 !== 11) return "st";
  if (n % 10 === 2 && n % 100 !== 12) return "nd";
  if (n % 10 === 3 && n % 100 !== 13) return "rd";
  return "th";
}

function renderWellness() {
  ensureDaily();
  const wGoal=state.water.goal;
  const drops=Array.from({length:wGoal}).map((_,i)=>`<span style="font-size:16px">${i<state.water.count?"💧":"🌫️"}</span>`).join("");
  const waterDone=state.water.count>=wGoal;
  const reminderRows=Object.entries(REMINDER_LABELS).map(([key,info])=>{
    const done=!!state.dailyReminders[key]; const applies=reminderAppliesToday(key);
    if(info.infoOnly)return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;opacity:.7"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:16px">${info.icon}</span><div><p style="font-size:12px;margin:0">${info.label}</p><p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${info.desc}</p></div></div><span style="font-size:10px;color:${C.inkSoft}">Info</span></div>`;
    return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;opacity:${applies?1:.5}"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:16px">${info.icon}</span><div><p style="font-size:12px;margin:0">${info.label}</p><p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${applies?info.desc:"Not needed today"}</p></div></div><button data-act="toggleReminder" data-arg="${key}" ${applies?"":"disabled"} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${done?C.sageSoft:C.mageSoft};color:${done?C.sage:C.mageDeep}">${done?"✔️ Done":"Mark Done"}</button></div>`;
  }).join("");
  const ledger=wellnessLedgerForDate(today());
  const wellnessXp=(ledger.reminders||[]).length*4+(ledger.foodLogs||[]).length*2+(ledger.dailyBonus?10:0)+(ledger.workout?8:0);
  return card(`<div style="padding:16px"><p class="disp" style="font-weight:700;font-size:14px;margin:0 0 10px;color:${C.mageDeep}">Wellness</p><div style="display:flex;align-items:center;justify-content:space-between"><div><p style="font-size:12.5px;margin:0">Hydration</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${state.water.count}/${wGoal} cups</p></div><button data-act="drinkWater" ${waterDone?"disabled":""} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${waterDone?C.sageSoft:C.mage};color:${waterDone?C.sage:"white"}">${waterDone?"Done":"+1 Cup"}</button></div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;margin-bottom:12px">${drops}</div><div style="padding:10px 12px;border-radius:14px;background:${C.mageSoft};display:flex;align-items:center;justify-content:space-between"><div><p style="font-size:12px;font-weight:700;margin:0;color:${C.mageDeep}">✨ Wellness XP today</p><p style="font-size:10px;color:${C.inkSoft};margin:2px 0 0">Food +2 · supplements +4 · workout +8</p></div><span class="disp" style="font-size:15px;font-weight:800;color:${C.mageDeep}">${wellnessXp} XP</span></div><div style="border-top:1px solid ${C.border};padding-top:6px;margin-top:10px"><p style="font-size:12.5px;font-weight:700;color:${C.mageDeep};margin:6px 0 0">Daily Schedule</p>${reminderRows}</div></div>`);
}

function macroRatio(fat, protein, carbs) {
  const fatCal = fat*9, proteinCal = protein*4, carbCal = carbs*4;
  const total = fatCal + proteinCal + carbCal;
  if (total <= 0) return { fatPct:0, proteinPct:0, carbPct:0 };
  return {
    fatPct: Math.round((fatCal/total)*100),
    proteinPct: Math.round((proteinCal/total)*100),
    carbPct: Math.round((carbCal/total)*100),
  };
}
function renderTavern() {
  ensureDaily();
  const carbs = state.tavern.carbsToday;
  const overBudget = carbs > effectiveCarbLimit();
  const pct = Math.min(100, (carbs / effectiveCarbLimit()) * 100);
  const barColor = overBudget ? "#E85B5B" : (pct > 75 ? C.gold : C.sage);
  const todayEntries = tavernLogArray(today());
  const logRows = todayEntries.slice().reverse().slice(0, 5).map(entry => `
    <button data-act="openEditTavernEntry" data-arg="${today()}|${entry.logId}" class="disp" style="display:flex;align-items:center;gap:8px;padding:5px 0;width:100%;text-align:left;${entry.overBudget ? "animation:tavernGlitter 1.6s ease-in-out infinite" : ""}">
      <span style="font-size:14px">${entry.icon}</span>
      <span style="font-size:11px;color:${entry.overBudget ? "#E85B5B" : C.ink};flex:1;font-weight:${entry.overBudget?700:400}">${escapeHtml(entry.name)}</span>
      <span style="font-size:10px;color:${C.inkSoft}">${entryKcal(entry)} kcal · F${entry.fat} P${entry.protein} C${entry.carbs}</span>
      <span style="font-size:9px;color:${C.inkSoft}">✏️</span>
    </button>`).join("");
  const kcalToday = tavernKcalForEntries(state.tavern.log), kcalGoal = calorieGoal();
  const kcalOver = kcalToday > kcalGoal, kcalPct = Math.min(100, kcalToday / kcalGoal * 100);
  const ratio = macroRatio(state.tavern.fatToday, state.tavern.proteinToday, carbs);
  return card(`
    <div style="padding:16px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:14px;margin:0;color:${C.mageDeep}">🍺 The Tavern</p>
        <button data-act="openTavern" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.mageDeep};color:white">Log a Meal</button>
      </div>
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Keeping carbs under ${effectiveCarbLimit()}g today.${isSlackDayToday()?" 🍰 Slack Day — limit raised.":isVegDayToday()?" 🌱 Vegetarian Day — limit relaxed.":(periodDayNumber(today())&&periodDayNumber(today())<=2)?" 🩸 Period sweet-bite bonus applied.":""} ${state.tavern.streak > 0 ? `🔥 ${state.tavern.streak} day streak` : ""}</p>
      <p style="font-size:10px;color:${C.mageDeep};margin:-4px 0 10px;font-weight:600">🏅 ${tavernRankLine()}</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">
        <div style="text-align:center;padding:8px;border-radius:12px;background:${C.creamDeep}"><p style="font-size:9.5px;color:${C.inkSoft};margin:0">Fat</p><p class="disp" style="font-size:15px;font-weight:700;margin:2px 0 0;color:#D9A441">${state.tavern.fatToday}g</p></div>
        <div style="text-align:center;padding:8px;border-radius:12px;background:${C.creamDeep}"><p style="font-size:9.5px;color:${C.inkSoft};margin:0">Protein</p><p class="disp" style="font-size:15px;font-weight:700;margin:2px 0 0;color:${C.sage}">${state.tavern.proteinToday}g</p></div>
        <div style="text-align:center;padding:8px;border-radius:12px;background:${C.creamDeep}"><p style="font-size:9.5px;color:${C.inkSoft};margin:0">Carbs</p><p class="disp" style="font-size:15px;font-weight:700;margin:2px 0 0;color:${overBudget?"#E85B5B":C.ink}">${carbs}g</p></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <span style="font-size:11px;color:${C.inkSoft}">🔥 Calories</span>
        <span style="font-size:11px;font-weight:700;color:${kcalOver ? "#E85B5B" : C.ink}">${kcalToday} / ${kcalGoal} kcal${kcalOver ? "" : ` · ${kcalGoal - kcalToday} left`}</span>
      </div>
      <div style="height:8px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-bottom:10px">
        <div style="height:8px;width:${kcalPct}%;background:${kcalOver ? "#E85B5B" : (kcalPct > 85 ? C.gold : C.pink)}"></div>
      </div>
      ${(state.tavern.fatToday+state.tavern.proteinToday+carbs) > 0 ? `
      <div style="margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;margin-bottom:3px"><span style="font-size:10px;color:${C.inkSoft}">LCHF Ratio (by calories)</span><span style="font-size:10px;color:${C.inkSoft}">${ratio.fatPct}F · ${ratio.proteinPct}P · ${ratio.carbPct}C</span></div>
        <div style="height:8px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};display:flex">
          <div style="height:8px;width:${ratio.fatPct}%;background:#D9A441"></div>
          <div style="height:8px;width:${ratio.proteinPct}%;background:${C.sage}"></div>
          <div style="height:8px;width:${ratio.carbPct}%;background:#E85B5B"></div>
        </div>
      </div>` : ""}
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <span style="font-size:11px;color:${C.inkSoft}">Carb budget</span>
        <span style="font-size:11px;font-weight:700;color:${overBudget ? "#E85B5B" : C.ink}">${carbs}g / ${effectiveCarbLimit()}g</span>
      </div>
      <div style="height:8px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};${state.tavern.log.length?"margin-bottom:12px":""};${overBudget ? "animation:tavernGlitter 1.6s ease-in-out infinite" : ""}">
        <div style="height:8px;width:${pct}%;background:${barColor}"></div>
      </div>
      ${state.tavern.log.length ? `<div style="border-top:1px solid ${C.border};padding-top:8px">${logRows}</div>` : ""}
    </div>
  `);
}

function renderTavernModal() {
  if (!ui.showTavern) return "";
  const logDate = activeTavernLogDate();
  const isToday = logDate === today();
  const dayMacros = tavernMacrosForDate(logDate);
  const carbs = dayMacros.carbs;
  const dayLimit = carbLimitForDate(logDate);
  const dateChips = tavernDateOptions().map((d, i) => {
    const label = i === 0 ? "Today" : i === 1 ? "Yesterday" : new Date(d + "T00:00:00").toLocaleDateString("default", { weekday: "short" });
    const active = d === logDate;
    return `<button data-act="selectTavernLogDate" data-arg="${d}" class="disp" style="flex-shrink:0;padding:7px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${active?C.mageDeep:C.creamDeep};color:${active?"white":C.ink}">${label}</button>`;
  }).join("");
  const dayEntries = tavernLogArray(logDate);
  const dayOverBudget = carbs > dayLimit;
  const dayLogRows = dayEntries.slice().reverse().map(entry => `
    <button data-act="openEditTavernEntry" data-arg="${logDate}|${entry.logId}" class="disp" style="display:flex;align-items:center;gap:8px;padding:6px 8px;width:100%;text-align:left;background:${C.creamDeep};border-radius:10px;margin-bottom:5px">
      <span style="font-size:14px">${entry.icon}</span>
      <span style="font-size:11.5px;color:${C.ink};flex:1">${escapeHtml(entry.name)}</span>
      <span style="font-size:10px;color:${C.inkSoft}">${entryKcal(entry)} kcal · F${entry.fat} P${entry.protein} C${entry.carbs}</span>
      <span style="font-size:9px;color:${C.inkSoft}">✏️</span>
    </button>`).join("");
  const dayKcal = tavernKcalForEntries(dayEntries);
  const dateLogSection = `
    <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px">${dateChips}</div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
      <span style="font-size:11.5px;font-weight:700;color:${C.ink}">${isToday ? "Today" : logDate}</span>
      <span style="font-size:11.5px;font-weight:700;color:${dayOverBudget?"#E85B5B":C.ink}">${carbs}g / ${dayLimit}g carbs</span>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-bottom:6px"><span style="font-size:11.5px;font-weight:700;color:${dayKcal>calorieGoal()?"#E85B5B":C.ink}">🔥 ${dayKcal} / ${calorieGoal()} kcal</span></div>
    ${dayEntries.length ? `<div style="margin-bottom:12px">${dayLogRows}</div>` : `<p style="font-size:11px;color:${C.inkSoft};margin:0 0 12px">Nothing logged for ${isToday?"today":"this day"} yet.</p>`}
  `;
  const favRow = state.tavernFavorites.length ? (() => {
    const chips = state.tavernFavorites.map(id => {
      const item = TAVERN_FOODS.find(f => f.id === id);
      if (!item) return "";
      const wouldExceed = (carbs + item.carbs) > dayLimit;
      return `<button data-act="orderTavernItem" data-arg="${item.id}" class="disp" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 10px;border-radius:12px;background:${wouldExceed?"rgba(232,91,91,0.12)":C.mageSoft};flex-shrink:0;min-width:64px">
        <span style="font-size:16px">${item.emoji}</span>
        <span style="font-size:9px;font-weight:700;color:${C.mageDeep};text-align:center;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60px">${escapeHtml(item.name)}</span>
      </button>`;
    }).join("");
    return `
      <p class="disp" style="font-weight:700;font-size:11px;color:${C.mageDeep};margin:0 0 6px">⭐ Recently Logged</p>
      <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid ${C.border}">${chips}</div>`;
  })() : "";
  let currentCat = null;
  const rows = TAVERN_FOODS.map(item => {
    const wouldExceed = (carbs + item.carbs) > dayLimit;
    const header = item.cat !== currentCat ? (() => {
      currentCat = item.cat;
      return `<p data-cat-header="${escapeHtml(item.cat)}" class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:14px 0 6px">${item.cat}</p>`;
    })() : "";
    return `${header}
      <div data-food-row data-cat="${escapeHtml(item.cat)}" data-searchtext="${escapeHtml(item.name.toLowerCase())}" style="display:flex;align-items:center;gap:10px;padding:8px 10px;background:${wouldExceed?"rgba(232,91,91,0.1)":C.creamDeep};border-radius:12px;margin-bottom:6px">
        <span style="font-size:18px">${item.emoji}</span>
        <div style="flex:1">
          <p style="font-size:12px;font-weight:600;margin:0;color:${C.ink}">${escapeHtml(item.name)}</p>
          <p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${entryKcal(item)} kcal · F ${item.fat}g · P ${item.protein}g · <span style="color:${wouldExceed?"#E85B5B":C.inkSoft};font-weight:${wouldExceed?700:400}">C ${item.carbs}g</span>${item.fiber!==undefined?` · Fiber ${item.fiber}g`:""}</p>${item.satFat!==undefined?`<p style="font-size:9px;color:${C.inkSoft};margin:1px 0 0">Sat ${item.satFat}g · Unsat ${item.unsatFat}g</p>`:""}
        </div>
        <button data-act="orderTavernItem" data-arg="${item.id}" class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:${C.mageDeep};color:white">Log</button>
      </div>`;
  }).join("");
  const customFoodSection = ui.showCustomFoodForm ? `
    <div style="padding:12px;border-radius:14px;background:${C.mageSoft};margin-bottom:12px">
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:0 0 8px">🍽️ Log Something Off-Menu</p>
      <input id="customFoodName" type="text" placeholder="What was it? (optional)" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink};margin-bottom:6px" />
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <div style="flex:1">
          <p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Carbs (g)</p>
          <input id="customFoodCarbs" type="number" step="0.1" inputmode="decimal" placeholder="0" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink}" />
        </div>
        <div style="flex:1">
          <p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Fat (g)</p>
          <input id="customFoodFat" type="number" step="0.1" inputmode="decimal" placeholder="0" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink}" />
        </div>
        <div style="flex:1">
          <p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Protein (g)</p>
          <input id="customFoodProtein" type="number" step="0.1" inputmode="decimal" placeholder="0" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink}" />
        </div>
        <div style="flex:1">
          <p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Calories</p>
          <input id="customFoodKcal" type="number" step="1" inputmode="numeric" placeholder="auto" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink}" />
        </div>
      </div>
      <button data-act="orderCustomFood" class="disp" style="width:100%;padding:9px;border-radius:12px;font-weight:700;font-size:12px;background:${C.mageDeep};color:white">Log It</button>
      <p style="font-size:9.5px;color:${C.inkSoft};margin:6px 0 0">A one-off — this won't be added to your regular menu. Leave calories blank to estimate them from the macros.</p>
    </div>`
    : `<button data-act="toggleCustomFoodForm" class="disp" style="width:100%;padding:9px;border-radius:12px;font-weight:700;font-size:11.5px;background:${C.mageSoft};color:${C.mageDeep};margin-bottom:12px">🍽️ Log Something Off-Menu (one-off)</button>`;
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:88vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🍺 The Tavern</p>
        <button data-act="closeTavern"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${dateLogSection}
      ${favRow}
      <input type="text" placeholder="Search foods…" oninput="filterTavernFoods(this.value)" style="width:100%;padding:10px 14px;border-radius:9999px;border:1px solid ${C.border};background:${C.creamDeep};color:${C.ink};font-size:13px;margin-bottom:10px" />
      ${customFoodSection}
      ${rows}
    </div>
  </div>`;
}

function renderEditTavernEntryModal() {
  if (!ui.editingTavernEntry) return "";
  const { dateKey, logId } = ui.editingTavernEntry;
  const arr = tavernLogArray(dateKey);
  const entry = arr.find(e => e.logId === logId);
  if (!entry) return "";
  return `<div style="position:fixed;inset:0;z-index:56;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">${entry.icon} Edit Entry</p>
        <button data-act="closeEditTavernEntry"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 10px">${dateKey}${dateKey===today()?" (today)":""}</p>
      <input id="editEntryName" type="text" value="${escapeHtml(entry.name)}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12px;color:${C.ink};margin-bottom:8px" />
      <div style="display:flex;gap:6px;margin-bottom:14px">
        <div style="flex:1"><p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Carbs (g)</p><input id="editEntryCarbs" type="number" step="0.1" inputmode="decimal" value="${entry.carbs}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12px;color:${C.ink}" /></div>
        <div style="flex:1"><p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Fat (g)</p><input id="editEntryFat" type="number" step="0.1" inputmode="decimal" value="${entry.fat}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12px;color:${C.ink}" /></div>
        <div style="flex:1"><p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Protein (g)</p><input id="editEntryProtein" type="number" step="0.1" inputmode="decimal" value="${entry.protein}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12px;color:${C.ink}" /></div>
        <div style="flex:1"><p style="font-size:9px;color:${C.inkSoft};margin:0 0 3px">Calories</p><input id="editEntryKcal" type="number" step="1" inputmode="numeric" value="${entryKcal(entry)}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.creamDeep};font-size:12px;color:${C.ink}" /></div>
      </div>
      <div style="display:flex;gap:8px">
        <button data-act="deleteTavernEntry" data-arg="${dateKey}|${logId}" class="disp" style="flex:1;padding:11px;border-radius:14px;font-weight:700;font-size:12.5px;background:${C.creamDeep};color:#E85B5B">Delete</button>
        <button data-act="saveEditTavernEntry" class="disp" style="flex:2;padding:11px;border-radius:14px;font-weight:700;font-size:12.5px;background:${C.mageDeep};color:white">Save Changes</button>
      </div>
    </div>
  </div>`;
}

function renderExplore() {
  const adventureCard = renderAdventure2Card();
  const trainingCard = card(`
    <div style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.pink}22;display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🎯</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">Training Grounds</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">No Focus, no cooldown — grind freely, small steady rewards.</p>
      </div>
      <button data-act="trainingAttack" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${C.pink};color:white">Attack</button>
    </div>
  `);

  const nodes = LOCATIONS.map((loc, i) => {
    const unlocked = state.player.level >= (loc.unlockLv||1);
    const isLeft = i % 2 === 0;
    const last = state.locations[loc.id] || 0;
    const remaining = LOCATION_COOLDOWN_MS - (ui.now - last);
    const ready = unlocked && remaining <= 0;
    const nodeContent = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:84px">
        <button data-act="openZoneDetail" data-arg="${loc.id}" ${!unlocked ? "disabled" : ""} class="disp" style="width:54px;height:54px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:22px;background:${unlocked ? (ready ? C.sage : C.sageSoft) : C.creamDeep};border:3px solid ${unlocked ? C.sage : C.border};opacity:${unlocked ? 1 : 0.6};box-shadow:0 2px 6px rgba(74,59,50,.15)">${unlocked ? loc.icon : "🔒"}</button>
        <p class="disp" style="font-size:9.5px;font-weight:700;text-align:center;margin:0;color:${unlocked?C.ink:C.inkSoft};line-height:1.2">${loc.name}</p>
        <p style="font-size:8.5px;color:${C.inkSoft};margin:0;text-align:center">${unlocked ? (ready ? "Ready" : fmtMs(remaining)) : `Lv.${loc.unlockLv}`}</p>
      </div>`;
    return `<div style="display:flex;justify-content:${isLeft ? "flex-start" : "flex-end"};position:relative;z-index:1;margin-bottom:6px">${nodeContent}</div>`;
  }).join("");

  const listRows = LOCATIONS.map(loc => {
    const unlocked = state.player.level >= (loc.unlockLv||1);
    const last = state.locations[loc.id] || 0;
    const remaining = LOCATION_COOLDOWN_MS - (ui.now - last);
    const ready = unlocked && remaining <= 0;
    return `<button data-act="openZoneDetail" data-arg="${loc.id}" ${!unlocked ? "disabled" : ""} class="disp" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 14px;border-radius:14px;background:${C.card};border:1px solid ${C.border};margin-bottom:8px;opacity:${unlocked?1:0.6}">
        <span style="width:42px;height:42px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:20px;background:${unlocked ? (ready ? C.sage : C.sageSoft) : C.creamDeep};border:2px solid ${unlocked ? C.sage : C.border};flex-shrink:0">${unlocked ? loc.icon : "🔒"}</span>
        <span style="flex:1">
          <p class="disp" style="font-size:12.5px;font-weight:700;margin:0;color:${unlocked?C.ink:C.inkSoft}">${loc.name}</p>
          <p style="font-size:10.5px;color:${C.inkSoft};margin:1px 0 0">${unlocked ? (ready ? "Ready to explore" : `Ready in ${fmtMs(remaining)}`) : `Unlocks at Lv.${loc.unlockLv}`}</p>
        </span>
      </button>`;
  }).join("");

  const isListView = state.settings.mapView === "list";
  const mapToggle = `<button data-act="toggleMapView" class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.creamDeep};color:${C.ink};flex-shrink:0">${isListView ? "🗺️ Map View" : "📋 List View"}</button>`;

  return `<div style="display:flex;flex-direction:column;gap:12px">
    ${adventureCard}
    ${wildsCardHtml()}
    ${trainingCard}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 -2px">
      <p style="color:${C.inkSoft};font-size:12px;margin:0">${isListView ? "Your unlocked stops — tap one to look around inside." : "Your path through the Legends map — tap a stop to look around inside."}</p>
      ${mapToggle}
    </div>
    ${isListView ? `<div>${listRows}</div>` : `
    <div style="position:relative;padding:4px 4px 0">
      <div style="position:absolute;left:50%;top:0;bottom:24px;width:3px;background:${C.border};transform:translateX(-50%);z-index:0"></div>
      ${nodes}
    </div>`}
  </div>`;
}

function renderCharacterSheet() {
  const scores = abilityScores();
  const eb = equippedBonus();
  const abs = { str: abilityMod(scores.str), dex: abilityMod(scores.dex), con: abilityMod(scores.con), int: abilityMod(scores.int), wis: abilityMod(scores.wis), cha: abilityMod(scores.cha) };
  const useDarkStone = state.theme !== "dark";
  const gold = useDarkStone ? "#c9a746" : "#A9832F";
  const goldBright = useDarkStone ? "#e0c568" : "#8B6F1F";
  const parchment = useDarkStone ? "#e8dcc0" : "#4A3B32";
  const parchDim = useDarkStone ? "#a99b7c" : "#8A7566";
  const stoneDark = useDarkStone ? "#1a1411" : "#D9C9A8";
  const stoneBg = useDarkStone ? "#241d18" : "#EDE0C4";
  const stonePanel = useDarkStone ? "#2c2119" : "#F3E9D6";
  const panelBorder = useDarkStone ? "#3d3226" : "#D3C09A";
  const green = useDarkStone ? "#7fbf7f" : "#4A8F4A";
  const red = useDarkStone ? "#d67a7a" : "#B84040";
  const outerBorder = useDarkStone ? "#6b5330" : "#B89A5E";
  const portraitAccent = useDarkStone ? "#4a3c28" : "#C9B37E";
  const emptySlotBorder = useDarkStone ? "#4a3f30" : "#C9B896";

  const abLabels = [["str","STR"],["dex","DEX"],["con","CON"],["int","INT"],["wis","WIS"],["cha","CHA"]];

  const radarChart = (() => {
    const cx = 90, cy = 88, R = 62, minV = 6, maxV = 26;
    const angleFor = i => (Math.PI/180) * (-90 + i*60);
    const pointFor = (i, frac) => { const a = angleFor(i); return [cx + R*frac*Math.cos(a), cy + R*frac*Math.sin(a)]; };
    const gridColor = useDarkStone ? "#5a4a36" : "#C9B896";
    const ringPolys = [0.25,0.5,0.75,1].map(frac => {
      const pts = abLabels.map((_,i) => pointFor(i, frac).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="${gridColor}" stroke-width="1" opacity="0.45"/>`;
    }).join("");
    const axisLines = abLabels.map((_,i) => {
      const [x,y] = pointFor(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${gridColor}" stroke-width="1" opacity="0.4"/>`;
    }).join("");
    const dataPts = abLabels.map(([k],i) => {
      const frac = Math.max(0.04, Math.min(1, (scores[k]-minV)/(maxV-minV)));
      return pointFor(i, frac).join(",");
    }).join(" ");
    const labelEls = abLabels.map(([k,label],i) => {
      const [x,y] = pointFor(i, 1.24);
      return `<text x="${x}" y="${y}" font-size="11" font-weight="700" fill="${gold}" text-anchor="middle" dominant-baseline="middle">${label}</text>`;
    }).join("");
    return `<svg width="180" height="176" viewBox="0 0 180 176" style="display:block;margin:0 auto">
      ${ringPolys}${axisLines}
      <polygon points="${dataPts}" fill="${useDarkStone ? "rgba(201,167,70,.28)" : "rgba(169,131,47,.22)"}" stroke="${gold}" stroke-width="2.5"/>
      ${labelEls}
    </svg>`;
  })();

  const statChipsCompact = abLabels.map(([k,label]) => {
    const score = scores[k];
    const mod = abs[k];
    const modColor = mod > 0 ? green : mod < 0 ? red : parchDim;
    return `<span style="font-size:10.5px;color:${parchDim};margin-right:10px">${label} <b style="color:${parchment}">${score}</b> <span style="color:${modColor}">${mod>=0?"+":""}${mod}</span></span>`;
  }).join("");

  const luckB = eb.luck + familiarLuckBonus();
  const lvlBonus = Math.floor(state.player.level/4);
  const divinerB = state.specialization === "diviner" ? 2 : 0;
  const totalHit = lvlBonus + luckB + abs.dex + divinerB;
  const lvlDmg = Math.round(state.player.level*0.8);
  const totalDmg = lvlDmg + eb.atk + abs.int;
  const evokerNote = state.specialization === "evoker" ? ` <span style="color:${gold}">× 1.15 (Evoker)</span>` : "";

  const modLine = (label, val) => val ? `<p style="font-size:10px;color:${parchDim};margin:1px 0">${label}: <span style="color:${parchment}">${val>=0?"+":""}${val}</span></p>` : "";

  const breakdownPanel = `
    <div style="margin-top:10px;background:${stonePanel};border:1px solid ${panelBorder};border-radius:6px;padding:10px 12px">
      <p style="font-size:11px;font-weight:700;color:${gold};letter-spacing:0.5px;margin:0 0 6px">ATTACK ROLL MODIFIERS</p>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">
        <span style="font-size:10.5px;color:${parchDim}">To-Hit Bonus</span>
        <span style="font-size:13px;font-weight:700;color:${parchment}">+${totalHit}</span>
      </div>
      ${modLine("Level", lvlBonus)}${modLine("DEX", abs.dex)}${modLine("Gear Luck", luckB)}${modLine("Diviner", divinerB)}
      <div style="height:1px;background:${panelBorder};margin:8px 0"></div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">
        <span style="font-size:10.5px;color:${parchDim}">Spell Damage Bonus</span>
        <span style="font-size:13px;font-weight:700;color:${parchment}">+${totalDmg}${evokerNote}</span>
      </div>
      ${modLine("Level", lvlDmg)}${modLine("Gear ATK", eb.atk)}${modLine("INT", abs.int)}
    </div>`;

  const spec = state.specialization ? SPECIALIZATIONS.find(s => s.id === state.specialization) : null;
  const tier = reputationTier(state.reputation||0);
  const feats = [
    spec ? `${spec.icon} ${spec.name}` : null,
    `🏅 ${tier.title}`,
    (state.ascensionRank||0) > 0 ? `🌟 ${ascensionTitle(state.ascensionRank)} (Max Focus +${state.ascensionRank})` : null,
  ].filter(Boolean);
  const featsPanel = `
    <div style="margin-top:10px;background:${stonePanel};border:1px solid ${panelBorder};border-radius:6px;padding:10px 12px">
      <p style="font-size:11px;font-weight:700;color:${gold};letter-spacing:0.5px;margin:0 0 6px">TITLES & SPECIALIZATION</p>
      ${feats.map(f => `<p style="font-size:11.5px;color:${parchment};margin:3px 0">${f}</p>`).join("")}
      <p style="font-size:9.5px;color:${parchDim};margin:6px 0 0">DEX: to-hit · INT: spell damage · CON: Max HP · WIS: reduces boss damage · CHA: gold found · STR: companion damage</p>
    </div>`;

  const slotLabels = [["weapon","🪄"],["armor","🛡️"],["cloak","🧣"],["amulet","🔯"],["trinket","💎"],["ring1","💍"],["ring2","💍"]];
  const gearSlots = slotLabels.map(([slotKey,icon]) => {
    const itemId = state.equipment[slotKey];
    const item = itemId ? findGearItem(itemId) : null;
    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:52px">
        <div style="width:42px;height:42px;border-radius:9999px;background:${item ? `radial-gradient(circle at 35% 30%, ${portraitAccent}, ${stonePanel})` : stoneDark};border:2px solid ${item ? gold : emptySlotBorder};display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:${item ? "0 0 6px rgba(201,167,70,.4)" : "none"}">${icon}</div>
        <p style="font-size:8px;color:${item ? parchment : parchDim};margin:0;text-align:center;line-height:1.15;font-weight:${item?700:400}">${item ? item.name.split(" ").slice(0,2).join(" ") : "—"}</p>
      </div>`;
  }).join("");
  const gearPanel = `
    <div style="margin-top:10px;background:${stonePanel};border:1px solid ${panelBorder};border-radius:6px;padding:12px">
      <p style="font-size:11px;font-weight:700;color:${gold};letter-spacing:0.5px;margin:0 0 10px">EQUIPPED GEAR</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between">${gearSlots}</div>
    </div>`;

  return `
    <div style="background:linear-gradient(160deg, ${stoneBg}, ${stoneDark});border:3px solid ${outerBorder};border-radius:10px;padding:3px;box-shadow:0 4px 14px rgba(0,0,0,.35)">
      <div style="border:1px solid ${gold};border-radius:8px;padding:14px">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <div style="width:52px;height:52px;border-radius:9999px;background:radial-gradient(circle at 35% 30%, ${portraitAccent}, ${stonePanel});border:2px solid ${gold};display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🪄</div>
          <div>
            <p class="disp" style="font-weight:700;font-size:15px;margin:0;color:${goldBright};letter-spacing:0.5px">${escapeHtml(state.player.name)}</p>
            <p style="font-size:10.5px;color:${parchDim};margin:1px 0 0">Level ${state.player.level} Mage${spec ? ` · ${spec.name}` : ""}</p>
          </div>
        </div>
        ${radarChart}
        <div style="display:flex;flex-wrap:wrap;justify-content:center;margin-top:6px">${statChipsCompact}</div>
        ${breakdownPanel}
        ${gearPanel}
        ${featsPanel}
      </div>
    </div>`;
}

function renderBond() {
  const cards = PARTY.map(m => {
    const unlocked = state.player.level >= m.unlockLv;
    const activity = BOND_ACTIVITIES[m.id];
    const aff = state.affinity[m.id] || 0;
    const tiers = SNIPPETS[m.id] || [];
    const nextTier = tiers.find(t => aff < t.at);
    if (!unlocked) {
      return card(`
        <div style="padding:14px;display:flex;align-items:center;gap:12px;opacity:0.55">
          <div style="width:42px;height:42px;border-radius:9999px;background:${C.creamDeep};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">🔒</span></div>
          <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0">${m.name}</p><p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">Unlocks at Level ${m.unlockLv}</p></div>
        </div>
      `);
    }
    const last = state.bondCooldowns[m.id] || 0;
    const remaining = BOND_COOLDOWN_MS - (ui.now - last);
    const ready = remaining <= 0;
    const gift = COMPANION_GIFTS[m.id];
    const giftLast = state.giftCooldowns[m.id] || 0;
    const giftRemaining = GIFT_COOLDOWN_MS - (ui.now - giftLast);
    const giftReady = giftRemaining <= 0;
    const giftStock = gift ? (state.materials[gift.material]||0) : 0;
    const giftRow = gift ? `
      <div style="margin-top:10px;padding-top:10px;border-top:1px solid ${C.border};display:flex;align-items:center;gap:10px">
        <span style="font-size:16px">🎁</span>
        <div style="flex:1">
          <p style="font-size:11px;color:${C.ink};margin:0">Favorite: <span style="font-weight:700">${gift.material}</span> <span style="color:${C.inkSoft}">(${giftStock} in satchel)</span></p>
          <p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${giftReady ? "Ready to gift" : `Resting · ${fmtMs(giftRemaining)}`}</p>
        </div>
        <button data-act="giftCompanion" data-arg="${m.id}" ${(giftReady && giftStock>0)?"":"disabled"} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:${(giftReady && giftStock>0) ? C.gold : C.creamDeep};color:${(giftReady && giftStock>0) ? "white" : C.inkSoft}">Gift</button>
      </div>` : "";
    return card(`
      <div style="padding:14px">
        <div style="display:flex;align-items:center;gap:12px">
          ${portraitHtml(m, 48)}
          <div style="flex:1">
            <p class="disp" style="font-weight:700;font-size:13px;margin:0">${m.name}</p>
            <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${activity.icon} ${activity.label}${ready ? "" : ` · ${fmtMs(remaining)}`}</p>
          </div>
          <button data-act="bondWithCompanion" data-arg="${m.id}" ${ready?"":"disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${ready ? m.color : C.creamDeep};color:${ready ? "white" : C.inkSoft}">${ready ? activity.label : "Resting"}</button>
        </div>
        <div style="margin-top:10px">
          <div style="height:5px;border-radius:9999px;overflow:hidden;background:${C.creamDeep}">
            <div style="height:5px;background:${m.color};width:${nextTier ? Math.min(100,(aff/nextTier.at)*100) : 100}%"></div>
          </div>
          <p style="font-size:10px;color:${C.inkSoft};margin:3px 0 0">Bond ${aff}${nextTier ? ` · next at ${nextTier.at}` : " · fully bonded"}</p>
        </div>
        ${giftRow}
      </div>
    `);
  }).join("<div style='height:10px'></div>");
  return `<div>
    <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 4px">💞 Bond</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 14px">Spend deliberate time with someone — resets every few hours, separate for each person.</p>
    ${cards}
  </div>`;
}

function renderParty() {
  const items = PARTY.map(m => {
    const unlocked = state.player.level >= m.unlockLv;
    const aff = state.affinity[m.id] || 0;
    const tiers = SNIPPETS[m.id] || [];
    const unlockedLines = tiers.filter(t => aff >= t.at);
    const nextTier = tiers.find(t => aff < t.at);
    const bondBlock = unlocked && tiers.length > 0 ? `
      <div style="margin-top:12px">
        <div style="height:5px;border-radius:9999px;overflow:hidden;background:${C.creamDeep}">
          <div style="height:5px;background:${m.color};width:${nextTier ? Math.min(100,(aff/nextTier.at)*100) : 100}%"></div>
        </div>
        <p style="font-size:10px;color:${C.inkSoft};margin:3px 0 0">Bond ${aff}${nextTier ? ` · next at ${nextTier.at}` : " · fully bonded"}</p>
        ${unlockedLines.length ? `<div style="display:flex;flex-direction:column;gap:4px;margin-top:8px">${unlockedLines.map(t=>`<p style="font-size:11.5px;color:${C.inkSoft};font-style:italic;margin:0">${escapeHtml(t.line)}</p>`).join("")}</div>` : ""}
      </div>` : "";
    const isSoel = m.id === "soel";
    const cq = unlocked ? currentCompanionQuest(m.id) : null;
    const companionQuestBtn = cq ? `
      <button data-act="openCompanionQuest" data-arg="${m.id}" class="disp" style="margin-top:10px;padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${C.gold};color:white">📜 Personal Quest: ${cq.title}</button>` : "";
    const isActive = state.activeParty.includes(m.id);
    const activeToggle = (unlocked && !isSoel) ? `
      <button data-act="toggleActiveParty" data-arg="${m.id}" class="disp" style="margin-top:10px;padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${isActive ? m.color : C.creamDeep};color:${isActive ? "white" : C.inkSoft}">${isActive ? "⚔️ Fighting alongside you" : "Bring on Expeditions & fights"}</button>` : "";
    const levelBar = (unlocked && !isSoel) ? (() => {
      const lvl = companionLevel(m.id);
      const xp = companionXp(m.id);
      const toNext = companionXpToNext(lvl);
      return `
        <div style="margin-top:8px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px">
            <span style="font-size:10.5px;font-weight:700;color:${m.color}">Lv.${lvl}</span>
            <span style="font-size:9px;color:${C.inkSoft}">${xp}/${toNext} XP</span>
          </div>
          <div style="height:5px;border-radius:9999px;overflow:hidden;background:${C.creamDeep}">
            <div style="height:5px;width:${Math.min(100,(xp/toNext)*100)}%;background:${m.color}"></div>
          </div>
        </div>`;
    })() : "";
    const equipped = state.companionEquipment[m.id] || {};
    const gearChipRow = (unlocked && !isSoel) ? (() => {
      const slotLabels = [["weapon","⚔️"],["armor","🛡️"],["gloves","🧤"],["trinket","💎"],["amulet","🔯"],["cloak","🧣"],["ring1","💍1"],["ring2","💍2"]];
      const chips = slotLabels.map(([slotKey,icon]) => {
        const itemId = equipped[slotKey];
        const item = itemId ? COMPANION_GEAR.find(g => g.id === itemId) : null;
        return `
          <div style="min-width:64px;flex:1;padding:6px 6px;border-radius:10px;background:${item?C.mageSoft:C.creamDeep};text-align:center">
            <p style="font-size:9px;color:${C.inkSoft};margin:0">${icon}</p>
            <p style="font-size:9.5px;font-weight:700;color:${item?C.mageDeep:C.inkSoft};margin:2px 0 0;line-height:1.2">${item ? item.name.replace("Companion's ","").replace("Companion ","") : "Empty"}</p>
          </div>`;
      }).join("");
      return `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px">${chips}</div>`;
    })() : "";
    const renderSlotPicker = (targetSlot, slotLabel, itemSlotType) => {
      const itemSlot = itemSlotType || targetSlot;
      const assignedId = equipped[targetSlot];
      const assignedGear = assignedId ? COMPANION_GEAR.find(g => g.id === assignedId) : null;
      const availableGear = COMPANION_GEAR.filter(g => g.slot === itemSlot && (state.companionGearOwned[g.id]||0) > 0);
      return `
        <div style="margin-top:8px">
          <p style="font-size:10px;color:${C.inkSoft};margin:0 0 5px">${slotLabel}: ${assignedGear ? `${assignedGear.icon} ${assignedGear.name}` : "Empty"}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${assignedGear ? `<button data-act="assignCompanionGear" data-arg="${m.id}|${targetSlot}|none" class="disp" style="padding:4px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.creamDeep};color:${C.inkSoft}">Unequip</button>` : ""}
            ${availableGear.map(g => `<button data-act="assignCompanionGear" data-arg="${m.id}|${targetSlot}|${g.id}" class="disp" style="padding:4px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.mageSoft};color:${C.mageDeep}">${g.icon} ${g.name} (${state.companionGearOwned[g.id]})</button>`).join("")}
            ${(!assignedGear && availableGear.length === 0) ? `<span style="font-size:9.5px;color:${C.inkSoft};font-style:italic">Craft gear for this slot in the Craft tab</span>` : ""}
          </div>
        </div>`;
    };
    const gearPicker = (unlocked && !isSoel) ? `
      <div style="margin-top:10px;padding-top:10px;border-top:1px solid ${C.border}">
        ${renderSlotPicker("weapon", "⚔️ Weapon")}
        ${renderSlotPicker("armor", "🛡️ Armor")}
        ${renderSlotPicker("gloves", "🧤 Gloves")}
        ${renderSlotPicker("trinket", "💎 Trinket")}
        ${renderSlotPicker("amulet", "🔯 Amulet")}
        ${renderSlotPicker("cloak", "🧣 Cloak")}
        ${renderSlotPicker("ring1", "💍 Ring 1", "ring")}
        ${renderSlotPicker("ring2", "💍 Ring 2", "ring")}
      </div>` : "";
    const familiarBagToggle = (unlocked && isSoel) ? `
      <button data-act="toggleFamiliarOut" class="disp" style="margin-top:10px;padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${state.familiarOut ? m.color : C.creamDeep};color:${state.familiarOut ? "white" : C.inkSoft}">${state.familiarOut ? "🐱 Out & Alert" : "🎒 Safely Bagged"}</button>
      <button data-act="playWithSoel" ${state.soelPlay.count>=SOEL_PLAY_CAP?"disabled":""} class="disp" style="margin-top:10px;margin-left:8px;padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;background:${state.soelPlay.count>=SOEL_PLAY_CAP?C.creamDeep:C.pink};color:${state.soelPlay.count>=SOEL_PLAY_CAP?C.inkSoft:"white"}">🐾 Play (${state.soelPlay.count}/${SOEL_PLAY_CAP})</button>` : "";
    const familiarTrinketPicker = (unlocked && isSoel) ? (() => {
      const assignedId = state.familiarTrinket;
      const assignedItem = assignedId ? FAMILIAR_TRINKETS.find(t => t.id === assignedId) : null;
      const availableItems = FAMILIAR_TRINKETS.filter(t => (state.familiarTrinketOwned[t.id]||0) > 0);
      if (!assignedItem && availableItems.length === 0) return "";
      return `
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid ${C.border}">
          <p style="font-size:10px;color:${C.inkSoft};margin:0 0 5px">💍 Trinket: ${assignedItem ? `${assignedItem.icon} ${assignedItem.name}` : "Empty"}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${assignedItem ? `<button data-act="assignFamiliarTrinket" data-arg="none" class="disp" style="padding:4px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.creamDeep};color:${C.inkSoft}">Unequip</button>` : ""}
            ${availableItems.map(t => `<button data-act="assignFamiliarTrinket" data-arg="${t.id}" class="disp" style="padding:4px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.mageSoft};color:${C.mageDeep}">${t.icon} ${t.name} (${state.familiarTrinketOwned[t.id]})</button>`).join("")}
          </div>
        </div>`;
    })() : "";
    return card(`
      <div style="padding:14px;opacity:${unlocked ? 1 : 0.55}">
        <div style="display:flex;align-items:center;gap:12px">
          ${portraitHtml(m, 52, unlocked)}
          <div style="flex:1">
            <p class="disp" style="font-weight:700;font-size:14px;margin:0">${m.name} <span style="font-weight:500;color:${C.inkSoft};font-size:12px">· ${m.title}</span></p>
            <p style="font-size:12px;color:${C.inkSoft};margin:2px 0 0">${unlocked ? m.bio : `Unlocks at Level ${m.unlockLv}`}</p>
            ${unlocked ? `<p style="font-size:11px;color:${m.color};margin:3px 0 0;font-weight:700">${m.id === "aisyah" && state.questFlags.aisyahBonus ? "+35% Gold found (Sealed Chest bond)" : m.passive}${isSoel && !state.familiarOut ? " (inactive while bagged)" : ""}</p>` : ""}
          </div>
        </div>
        ${levelBar}
        ${gearChipRow}
        ${companionQuestBtn}
        ${activeToggle}
        ${gearPicker}
        ${familiarBagToggle}
        ${familiarTrinketPicker}
        ${bondBlock}
      </div>
    `);
  }).join("<div style='height:12px'></div>");
  return `<div>
    ${renderCharacterSheet()}
    <div style="height:16px"></div>
    <p style="font-size:12px;color:${C.inkSoft};margin:0 0 12px">Bring your unlocked companions to strike alongside you in every fight, Expedition, and Raid. Soel's a familiar, not a fighter — he lends passive luck and trap sense instead.</p>
    ${items}
  </div>`;
}

function renderQuests() {
  ensureDaily();
  const tasks = todaysTasks();
  const taskRows = tasks.map((t,i) => {
    const val = t.calc();
    const complete = val >= t.goal;
    const claimed = state.dailyTasksClaimed.ids.includes(t.id);
    return `
      <div style="padding:12px 14px;${i>0?`border-top:1px solid ${C.border};`:""}display:flex;align-items:center;justify-content:space-between;gap:8px">
        <div style="flex:1">
          <p style="font-size:12.5px;margin:0">${t.desc}</p>
          <div style="height:5px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:6px">
            <div style="height:5px;width:${Math.min(100,(val/t.goal)*100)}%;background:${complete?C.sage:C.mage}"></div>
          </div>
        </div>
        ${claimed ? `<span style="font-size:14px;flex-shrink:0">✔️</span>` : complete ? `<button data-act="claimTask" data-arg="${t.id}" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600;flex-shrink:0">Claim</button>` : `<span style="font-size:11px;color:${C.inkSoft};flex-shrink:0">${Math.min(val,t.goal)}/${t.goal}</span>`}
      </div>`;
  }).join("");

  const hl = todaysHitList();
  const hlVal = hitListValue(hl.target);
  const hlComplete = hlVal >= hl.goal;
  const nextGearIdx = BOUNTY_GEAR_MILESTONES.findIndex(m => m > (state.hitListCompletions||0));
  const gearHint = nextGearIdx >= 0 ? `${BOUNTY_GEAR_MILESTONES[nextGearIdx] - (state.hitListCompletions||0)} more clears until ${BOUNTY_GEAR[nextGearIdx].name}` : "All bounty gear unlocked";
  const hitListCard = card(`
    <div style="padding:14px">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <p class="disp" style="font-weight:700;font-size:14px;margin:0">🎯 Hit List</p>
        <span style="font-size:11px;color:${C.inkSoft}">${state.hitListCompletions||0} cleared</span>
      </div>
      <p style="font-size:12px;color:${C.inkSoft};margin:2px 0 0">${hl.target === "any" ? "Defeat 5 monsters of any kind today" : `Defeat ${hl.goal}× ${hl.target}`}</p>
      <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
        <div style="height:6px;width:${Math.min(100,(hlVal/hl.goal)*100)}%;background:${hlComplete?C.sage:C.pink}"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
        <span style="font-size:11px;color:${C.inkSoft}">${Math.min(hlVal,hl.goal)}/${hl.goal} · ${hl.reward.gold}g +${hl.reward.xp}xp</span>
        ${state.hitListClaimed.claimed ? `<span style="font-size:14px">✔️</span>` : hlComplete ? `<button data-act="claimHitList" class="disp" style="padding:4px 12px;border-radius:9999px;background:${C.pink};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
      </div>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:8px 0 0;font-style:italic">${gearHint}</p>
    </div>
  `);

  const bounties = todaysBounties();
  const bountyRows = bounties.map((b,i) => {
    const val = b.calc();
    const complete = val >= b.goal;
    const claimed = state.dailyTasksClaimed.ids.includes(b.id);
    return `
      <div style="padding:12px 14px;${i>0?`border-top:1px solid ${C.border};`:""}display:flex;align-items:center;justify-content:space-between;gap:8px">
        <div style="flex:1">
          <p style="font-size:12.5px;margin:0">${b.icon} ${b.desc}</p>
          <div style="height:5px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:6px">
            <div style="height:5px;width:${Math.min(100,(val/b.goal)*100)}%;background:${complete?C.sage:C.gold}"></div>
          </div>
        </div>
        ${claimed ? `<span style="font-size:14px;flex-shrink:0">✔️</span>` : complete ? `<button data-act="claimTask" data-arg="${b.id}" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.gold};color:white;font-size:11px;font-weight:600;flex-shrink:0">Claim</button>` : `<span style="font-size:11px;color:${C.inkSoft};flex-shrink:0">${Math.min(val,b.goal)}/${b.goal}</span>`}
      </div>`;
  }).join("");

  const wk = isoWeekKey(new Date());
  const weeklyDone = state.weeklyTaskClaimed && state.weeklyTaskClaimed.week === wk && state.weeklyTaskClaimed.done;
  const weeklyVal = weeklyCallsCount();
  const weeklyComplete = weeklyVal >= WEEKLY_TASK.goal;
  const weeklyCard = card(`
    <div style="padding:14px">
      <p class="disp" style="font-weight:700;font-size:13px;margin:0 0 4px;color:${C.gold}">This Week</p>
      <p style="font-size:12.5px;margin:0">${WEEKLY_TASK.desc}</p>
      <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
        <div style="height:6px;width:${Math.min(100,(weeklyVal/WEEKLY_TASK.goal)*100)}%;background:${weeklyComplete?C.sage:C.gold}"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
        <span style="font-size:11px;color:${C.inkSoft}">${Math.min(weeklyVal,WEEKLY_TASK.goal)}/${WEEKLY_TASK.goal} · ${WEEKLY_TASK.reward.gold}g +${WEEKLY_TASK.reward.xp}xp</span>
        ${weeklyDone ? `<span style="font-size:14px">✔️</span>` : weeklyComplete ? `<button data-act="claimWeeklyTask" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.gold};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
      </div>
    </div>
  `);

  const chainItems = QUEST_CHAINS.map(chain => {
    const idx = state.questChainProgress[chain.id] || 0;
    const done = idx >= chain.steps.length;
    const step = done ? null : chain.steps[idx];
    const val = done ? 0 : questValue(step.track);
    const complete = !done && val >= step.goal;
    return card(`
      <div style="padding:14px">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <p class="disp" style="font-weight:700;font-size:14px;margin:0">${chain.icon} ${chain.title}</p>
          <span style="font-size:11px;color:${C.inkSoft}">${done ? "Complete" : `Step ${idx+1}/${chain.steps.length}`}</span>
        </div>
        ${done ? `<p style="font-size:12px;color:${C.sage};margin:6px 0 0">All steps complete. 🎉</p>` : `
          <p style="font-size:12px;color:${C.inkSoft};margin:2px 0 0">${step.desc}</p>
          <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
            <div style="height:6px;width:${Math.min(100,(val/step.goal)*100)}%;background:${complete?C.sage:C.mage}"></div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span style="font-size:11px;color:${C.inkSoft}">${Math.min(val,step.goal)}/${step.goal} · ${step.reward.gold}g${step.reward.xp?` +${step.reward.xp}xp`:""}</span>
            ${complete ? `<button data-act="claimChainStep" data-arg="${chain.id}" class="disp" style="padding:4px 12px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
          </div>
        `}
      </div>
    `);
  }).join("<div style='height:12px'></div>");

  const milestoneItems = MILESTONE_QUESTS.map(q => {
    const val = questValue(q.track);
    const complete = val >= q.goal;
    const claimed = state.questsClaimed.includes(q.id);
    return card(`
      <div style="padding:14px">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <p class="disp" style="font-weight:700;font-size:14px;margin:0">${q.name}</p>
          <span>${claimed ? "✔️" : complete ? "⭐" : "📜"}</span>
        </div>
        <p style="font-size:12px;color:${C.inkSoft};margin:2px 0 0">${q.desc}</p>
        <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
          <div style="height:6px;width:${Math.min(100,(val/q.goal)*100)}%;background:${complete?C.sage:C.mage}"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
          <span style="font-size:11px;color:${C.inkSoft}">${Math.min(val,q.goal)}/${q.goal} · ${q.reward.gold}g${q.reward.xp?` +${q.reward.xp}xp`:""}</span>
          ${complete && !claimed ? `<button data-act="claimQuest" data-arg="${q.id}" class="disp" style="padding:4px 12px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
        </div>
      </div>
    `);
  }).join("<div style='height:12px'></div>");

  const dq = todaysDayQuest();
  const giver = PARTY.find(p => p.id === dq.giver);
  const dqUnlocked = state.player.level >= giver.unlockLv;
  let dqBody;
  if (!dqUnlocked) {
    dqBody = `<p style="font-size:12px;color:${C.inkSoft};margin:6px 0 0">${giver.name} hasn't joined yet — unlocks at Level ${giver.unlockLv}.</p>`;
  } else if (dq.type === "choice") {
    dqBody = state.dayQuest.claimed
      ? `<p style="font-size:12px;color:${C.sage};margin:6px 0 0">${dq.options[state.dayQuest.choiceMade].result}</p>`
      : `<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${dq.options.map((opt,i) => `<button data-act="chooseDayQuest" data-arg="${i}" class="disp" style="padding:10px;border-radius:14px;font-size:12.5px;font-weight:600;background:${C.mageSoft};color:${C.mageDeep};text-align:left">${opt.label}</button>`).join("")}</div>`;
  } else {
    const val = dayQuestValue(dq.track);
    const complete = val >= dq.goal;
    dqBody = state.dayQuest.claimed
      ? `<p style="font-size:12px;color:${C.sage};margin:6px 0 0">${dq.complete}</p>`
      : `
        <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
          <div style="height:6px;width:${Math.min(100,(val/dq.goal)*100)}%;background:${complete?C.sage:C.mage}"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
          <span style="font-size:11px;color:${C.inkSoft}">${Math.min(val,dq.goal)}/${dq.goal} · ${dq.reward.gold}g +${dq.reward.xp}xp</span>
          ${complete ? `<button data-act="claimDayQuest" class="disp" style="padding:4px 12px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
        </div>`;
  }
  const dayQuestCard = card(`
    <div style="padding:14px">
      <p class="disp" style="font-weight:700;font-size:14px;margin:0">${dq.icon} ${dq.title}</p>
      <p style="font-size:12px;color:${C.inkSoft};font-style:italic;margin:4px 0 0">${dq.intro}</p>
      ${dqBody}
    </div>
  `);

  const vigilGoalVal = vigilGoal();
  const vigilVal = state.totalCheckIns;
  const vigilComplete = vigilVal >= vigilGoalVal;
  const vigilCard = card(`
    <div style="padding:14px">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <p class="disp" style="font-weight:700;font-size:14px;margin:0">♾️ The Unending Vigil</p>
        <span style="font-size:11px;color:${C.inkSoft}">Tier ${state.vigilTier||0}</span>
      </div>
      <p style="font-size:12px;color:${C.inkSoft};margin:2px 0 0">An active quest with no end — keep answering calls to advance it.</p>
      <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
        <div style="height:6px;width:${Math.min(100,(vigilVal/vigilGoalVal)*100)}%;background:${vigilComplete?C.sage:C.mage}"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
        <span style="font-size:11px;color:${C.inkSoft}">${Math.min(vigilVal,vigilGoalVal)}/${vigilGoalVal} total calls</span>
        ${vigilComplete ? `<button data-act="claimVigil" class="disp" style="padding:4px 12px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600">Claim</button>` : ""}
      </div>
    </div>
  `);

  const activeSideQuestCards = state.activeSideQuests.map(qid => {
    const sq = SIDE_QUESTS.find(q => q.id === qid);
    if (!sq) return "";
    const prog = sideQuestProgress(sq);
    const ready = sideQuestReady(sq);
    const turninLoc = LOCATIONS.find(l => l.id === sq.turninZone);
    const turninLm = (turninLoc && turninLoc.landmarks || []).find(l => l.id === sq.turninLandmark);
    return card(`
      <div style="padding:14px">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">${sq.icon} ${sq.title}</p>
        <p style="font-size:11px;color:${C.inkSoft};font-style:italic;margin:3px 0 0">${sq.giver}</p>
        <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-top:8px">
          <div style="height:6px;width:${Math.min(100,(prog.have/prog.need)*100)}%;background:${ready?C.sage:C.mage}"></div>
        </div>
        <p style="font-size:10.5px;color:${C.inkSoft};margin:6px 0 0">${prog.have}/${prog.need} ${sq.type==="kill"?sq.target+"s defeated":Object.keys(sq.need)[0]} · Turn in at ${turninLm ? `${turninLm.icon} ${turninLm.name}` : "?"}, ${turninLoc ? turninLoc.name : "?"}</p>
      </div>
    `);
  }).join("<div style='height:10px'></div>");
  const sideQuestSection = state.activeSideQuests.length ? `
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">🗺️ Side Quests</p>
      ${activeSideQuestCards}
    </div>` : `
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">🗺️ Side Quests</p>
      ${card(`<div style="padding:14px"><p style="font-size:12px;color:${C.inkSoft};margin:0">No active side quests. Explore landmarks on the map to find people who need help.</p></div>`)}
    </div>`;

  return `<div style="display:flex;flex-direction:column;gap:18px">
    ${sideQuestSection}
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">📖 Today's Story Quest</p>
      ${dayQuestCard}
    </div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">Active Quest</p>
      ${vigilCard}
    </div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">Bounty Hunting</p>
      ${hitListCard}
    </div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">📌 Bounty Board</p>
      ${card(bountyRows)}
    </div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">Today's Tasks</p>
      ${card(taskRows)}
    </div>
    <div>${weeklyCard}</div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">Quest Chains</p>
      ${chainItems}
    </div>
    <div>
      <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 10px">Milestones</p>
      ${milestoneItems}
    </div>
  </div>`;
}

function renderRecipeRow(r) {
  const afford = canAfford(r);
  const isEquip = r.type === "equipment";
  const isRing = r.slot === "ring";
  const already = isEquip && state.crafted.includes(r.id);
  const equipped = isEquip && !isRing && state.equipment[r.slot] === r.id;
  const needsStr = Object.entries(r.needs).map(([m,q]) => `${q}× ${m}`).join(", ") + (r.gold ? ` + ${r.gold}g` : "");
  const prereqNote = r.requiresCrafted && !state.crafted.includes(r.requiresCrafted)
    ? `<p style="font-size:10.5px;color:${C.pink};margin:2px 0 0">Requires ${RECIPES.find(x=>x.id===r.requiresCrafted).name}</p>` : "";
  let actionBtn;
  if (isEquip && already && isRing) {
    const inRing1 = state.equipment.ring1 === r.id, inRing2 = state.equipment.ring2 === r.id;
    actionBtn = `<div style="display:flex;gap:6px;flex-shrink:0">
      <button data-act="equipRing" data-arg="${r.id}|ring1" ${inRing1?"disabled":""} class="disp" style="padding:6px 9px;border-radius:9999px;font-size:10px;font-weight:700;background:${inRing1?C.sageSoft:C.mageSoft};color:${inRing1?C.sage:C.mageDeep}">${inRing1?"Ring 1 ✓":"→ Ring 1"}</button>
      <button data-act="equipRing" data-arg="${r.id}|ring2" ${inRing2?"disabled":""} class="disp" style="padding:6px 9px;border-radius:9999px;font-size:10px;font-weight:700;background:${inRing2?C.sageSoft:C.mageSoft};color:${inRing2?C.sage:C.mageDeep}">${inRing2?"Ring 2 ✓":"→ Ring 2"}</button>
    </div>`;
  } else if (isEquip && already) {
    actionBtn = `<button data-act="equip" data-arg="${r.id}" ${equipped?"disabled":""} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${equipped?C.sageSoft:C.mageSoft};color:${equipped?C.sage:C.mageDeep}">${equipped?"Equipped":"Equip"}</button>`;
  } else {
    actionBtn = `<button data-act="craft" data-arg="${r.id}" ${afford?"":"disabled"} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${afford?C.mageDeep:C.creamDeep};color:${afford?"white":C.inkSoft}">${r.type==="refine"?"Refine":"Craft"}</button>`;
  }
  return card(`
    <div style="padding:14px;display:flex;align-items:center;gap:12px">
      <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">${r.icon}</span></div>
      <div style="flex:1">
        <p class="disp" style="font-weight:700;font-size:13px;margin:0">${r.name}</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${r.effect}</p>
        <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${needsStr}</p>
        ${prereqNote}
      </div>
      ${actionBtn}
    </div>
  `);
}

function renderBountyGear() {
  const owned = BOUNTY_GEAR.filter(g => state.crafted.includes(g.id));
  if (!owned.length) return "";
  const rows = owned.map(r => {
    const equipped = state.equipment[r.slot] === r.id;
    return card(`
      <div style="padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">${r.icon}</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">${r.name}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${r.effect}</p>
          <p style="font-size:10.5px;color:${C.pink};margin:2px 0 0">Bounty-exclusive</p>
        </div>
        <button data-act="equip" data-arg="${r.id}" ${equipped?"disabled":""} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${equipped?C.sageSoft:C.mageSoft};color:${equipped?C.sage:C.mageDeep}">${equipped?"Equipped":"Equip"}</button>
      </div>
    `);
  }).join("<div style='height:10px'></div>");
  return `<p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">Bounty Rewards</p>${rows}`;
}

function renderTraders() {
  const disc = reputationDiscount();
  const matRows = MATERIALS.concat(MATERIALS_REFINED).filter(m => (state.materials[m]||0) > 0).map(m => {
    const price = Math.round((SELL_PRICES[m] || 1) * (1 + disc));
    return `
      <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid ${C.border}">
        <span style="font-size:12.5px">${m} ×${state.materials[m]}</span>
        <button data-act="sellMaterial" data-arg="${m}" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.mageDeep};color:white;font-size:11px;font-weight:600">Sell 1 for ${price}g</button>
      </div>`;
  }).join("");

  const potionRows = Object.entries(state.potions).filter(([,q]) => q > 0).map(([id,q]) => {
    const r = RECIPES.find(x => x.id === id);
    const price = Math.round((POTION_SELL[id] || 4) * (1 + disc));
    return `
      <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid ${C.border}">
        <span style="font-size:12.5px">${r.name} ×${q}</span>
        <button data-act="sellPotion" data-arg="${id}" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.gold};color:white;font-size:11px;font-weight:600">Sell 1 for ${price}g</button>
      </div>`;
  }).join("");

  const spareEquip = state.crafted.filter(id => !Object.values(state.equipment).includes(id));
  const equipRows = spareEquip.map(id => {
    const r = findGearItem(id);
    if (!r) return "";
    const price = Math.round(Math.max(5, Math.round((r.gold||20) * 0.4)) * (1 + disc));
    return `
      <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid ${C.border}">
        <span style="font-size:12.5px">${r.name}</span>
        <button data-act="sellEquipment" data-arg="${id}" class="disp" style="padding:4px 10px;border-radius:9999px;background:${C.gold};color:white;font-size:11px;font-weight:600">Sell for ${price}g</button>
      </div>`;
  }).join("");

  const tier = reputationTier(state.reputation||0);
  const nextTier = nextReputationTier(state.reputation||0);
  const repNote = disc > 0
    ? `Your standing as "${tier.title}" earns you +${Math.round(disc*100)}% on every sale here.`
    : `Build your Guild Standing (quests, chapters, expeditions) to earn better prices here.`;

  return `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">Guild Standing: ${tier.title} (${state.reputation||0}${nextTier ? `, next at ${nextTier.min}` : ""})</p>
    <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 12px">${repNote}</p>
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">Lewis · Materials Trader</p>
    ${card(matRows || `<div style="padding:14px"><p style="font-size:12px;color:${C.inkSoft};margin:0">Nothing to sell — Lewis only buys raw and refined materials.</p></div>`)}
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">Jonathan · Gear & Potions Trader</p>
    ${card((potionRows+equipRows) || `<div style="padding:14px"><p style="font-size:12px;color:${C.inkSoft};margin:0">Nothing to sell — Jonathan buys potions and spare equipment.</p></div>`)}
  `;
}

function renderCompanionGearSection() {
  const slotLabels = { weapon:"⚔️ Weapon", armor:"🛡️ Armor", gloves:"🧤 Gloves", trinket:"💎 Trinket", amulet:"🔯 Amulet", cloak:"🧣 Cloak", ring:"💍 Ring" };
  const rows = COMPANION_GEAR.map(item => {
    const affordable = canAffordCompanionGear(item);
    const owned = state.companionGearOwned[item.id] || 0;
    const needsStr = Object.entries(item.needs).map(([m,q]) => `${q}× ${m}`).join(", ") + (item.gold ? ` + ${item.gold}g` : "");
    const statStr = [slotLabels[item.slot] || item.slot, item.dmgBonus ? `+${item.dmgBonus} dmg` : "", item.hitBonus ? `+${item.hitBonus} to-hit` : ""].filter(Boolean).join(" · ");
    return card(`
      <div style="padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">${item.icon}</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">${item.name}${owned ? ` <span style="color:${C.inkSoft};font-weight:500">×${owned} owned</span>` : ""}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${statStr}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${needsStr}</p>
        </div>
        <button data-act="craftCompanionGear" data-arg="${item.id}" ${affordable ? "" : "disabled"} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${affordable ? C.mageDeep : C.creamDeep};color:${affordable ? "white" : C.inkSoft}">Craft</button>
      </div>
    `);
  }).join("<div style='height:10px'></div>");
  return `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">Companion Gear</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Craft here, then assign to companions on the Party tab.</p>
    ${rows}
  `;
}

function renderFamiliarTrinketSection() {
  const rows = FAMILIAR_TRINKETS.map(item => {
    const affordable = canAffordFamiliarTrinket(item);
    const owned = state.familiarTrinketOwned[item.id] || 0;
    const needsStr = Object.entries(item.needs).map(([m,q]) => `${q}× ${m}`).join(", ") + (item.gold ? ` + ${item.gold}g` : "");
    const statStr = [item.luckBonus ? `+${item.luckBonus} Luck` : "", item.trapBonus ? `+${item.trapBonus} trap sense` : ""].filter(Boolean).join(" · ");
    return card(`
      <div style="padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:12px;background:${C.mageSoft};display:flex;align-items:center;justify-content:center;flex-shrink:0"><span style="font-size:20px">${item.icon}</span></div>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">${item.name}${owned ? ` <span style="color:${C.inkSoft};font-weight:500">×${owned} owned</span>` : ""}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${statStr}</p>
          <p style="font-size:11px;color:${C.inkSoft};margin:2px 0 0">${needsStr}</p>
        </div>
        <button data-act="craftFamiliarTrinket" data-arg="${item.id}" ${affordable ? "" : "disabled"} class="disp" style="padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${affordable ? C.mageDeep : C.creamDeep};color:${affordable ? "white" : C.inkSoft}">Craft</button>
      </div>
    `);
  }).join("<div style='height:10px'></div>");
  return `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">Soel's Trinkets</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">One trinket slot for your familiar — craft here, assign on the Party tab.</p>
    ${rows}
  `;
}

function renderForgeSection() {
  const forgeItems = RECIPES.filter(r => r.forgeTier);
  const rows = forgeItems.map(renderRecipeRow).join("<div style='height:10px'></div>");
  const ascendantItems = RECIPES.filter(r => r.ascendantTier);
  const ascendantRows = ascendantItems.map(renderRecipeRow).join("<div style='height:10px'></div>");
  const dragonItems = RECIPES.filter(r => r.dragonTier);
  const dragonRows = dragonItems.map(renderRecipeRow).join("<div style='height:10px'></div>");
  return `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">⚒️ The Forge</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Cael the Forgemaster doesn't craft from scratch — bring a finished Mythic piece and enough Legend and Echo Shards, and she'll remake it into something that didn't exist before.</p>
    ${rows}
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">🌌 Ascendant Tier</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Cael's rarest work — she'll only attempt it with a Forge piece already in hand, and Ascendant Cores, which only settle out of the fiercest Raids at Level 60+.</p>
    ${ascendantRows}
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">🐉 Dragon-Forged</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Made from Dragon Scale — dropped only by hunting an actual dragon down.</p>
    ${dragonRows}
  `;
}

function renderShops() {
  const disc = reputationDiscount();
  const mimiRows = MIMI_STOCK.map(stock => {
    const r = RECIPES.find(x => x.id === stock.id);
    const price = Math.round(stock.price * (1 - disc));
    const affordable = state.player.gold >= price;
    return `
      <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid ${C.border}">
        <div style="flex:1"><span style="font-size:12.5px">${r.icon} ${r.name}</span><p style="font-size:10px;color:${C.inkSoft};margin:2px 0 0">${r.effect}</p></div>
        <button data-act="buyFromMimi" data-arg="${stock.id}" ${affordable?"":"disabled"} class="disp" style="padding:4px 10px;border-radius:9999px;background:${affordable?C.mageDeep:C.creamDeep};color:${affordable?"white":C.inkSoft};font-size:11px;font-weight:600;flex-shrink:0">Buy for ${price}g</button>
      </div>`;
  }).join("");

  const aisyRows = AISY_STOCK.map(stock => {
    const item = COMPANION_GEAR.find(x => x.id === stock.id);
    const price = Math.round(stock.price * (1 - disc));
    const affordable = state.player.gold >= price;
    const slotLabels = { weapon:"⚔️ Weapon", armor:"🛡️ Armor", gloves:"🧤 Gloves", trinket:"💎 Trinket", amulet:"🔯 Amulet", cloak:"🧣 Cloak", ring:"💍 Ring" };
    return `
      <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid ${C.border}">
        <div style="flex:1"><span style="font-size:12.5px">${item.icon} ${item.name}</span><p style="font-size:10px;color:${C.inkSoft};margin:2px 0 0">${slotLabels[item.slot]} · ${item.dmgBonus?`+${item.dmgBonus} dmg `:""}${item.hitBonus?`+${item.hitBonus} to-hit`:""}</p></div>
        <button data-act="buyFromAisy" data-arg="${stock.id}" ${affordable?"":"disabled"} class="disp" style="padding:4px 10px;border-radius:9999px;background:${affordable?C.mageDeep:C.creamDeep};color:${affordable?"white":C.inkSoft};font-size:11px;font-weight:600;flex-shrink:0">Buy for ${price}g</button>
      </div>`;
  }).join("");

  return `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">Mimi · Potion Seller</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Ready-made potions for gold — no materials needed.</p>
    ${card(mimiRows)}
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 4px">Aisy · Gear Exchange</p>
    <p style="font-size:11px;color:${C.inkSoft};margin:0 0 10px">Basic companion gear for every slot, ready to buy. Her finer stock still needs Legend and Echo Shards, brought to the Craft bench yourself.</p>
    ${card(aisyRows)}
  `;
}

function renderCraft() {
  const potions = RECIPES.filter(r => r.type === "potion");
  const refines = RECIPES.filter(r => r.type === "refine");
  const equips = RECIPES.filter(r => r.type === "equipment" && !r.forgeTier && !r.ascendantTier && !r.dragonTier);
  const section = (title, list) => list.length ? `
    <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:16px 0 8px">${title}</p>
    ${list.map(renderRecipeRow).join("<div style='height:10px'></div>")}
  ` : "";
  return `<div>
    <p class="disp" style="font-weight:700;font-size:14px;color:${C.mageDeep};margin:0 0 4px">Alchemy & Forge</p>
    ${section("Potions", potions)}
    ${section("Refining", refines)}
    ${section("Equipment", equips)}
    ${renderForgeSection()}
    ${renderBountyGear()}
    ${renderCompanionGearSection()}
    ${renderFamiliarTrinketSection()}
    ${renderShops()}
    ${renderTraders()}
  </div>`;
}

function renderCalendar() {
  const y = ui.monthCursor.getFullYear(), m = ui.monthCursor.getMonth();
  const first = new Date(y, m, 1);
  const startPad = first.getDay();
  const days = new Date(y, m+1, 0).getDate();
  const colors = { "Gathering Day":C.sage, "Crafting Day":C.gold, "Boss Day":C.pink, "Guild Day":C.mage, "Rest Day":C.inkSoft };
  let cells = "";
  for (let i=0;i<startPad;i++) cells += `<div></div>`;
  for (let d=1; d<=days; d++) {
    const dt = new Date(y, m, d);
    const key = dayKey(dt);
    const log = state.daysLog[key];
    const enc = log ? log.encounter : encounterForDate(key);
    const isToday = key === today();
    const col = colors[enc] || C.inkSoft;
    const isVegDay = LUNAR_VEG_DAYS_2026.includes(key);
    const holidayName = BRUNEI_HOLIDAYS_2026[key];
    const mmdd = key.slice(5);
    const specialDay = BIRTHDAYS[mmdd];
    const isBirthday = specialDay && specialDay.type === "birthday";
    const isFamilyDay = specialDay && specialDay.type === "family";
    const inPeriod = isDateInPeriod(key);
    const isPredictedPeriod = !inPeriod && isDatePredictedPeriod(key);
    const hasNotes = !!(state.calendarNotes[key] && state.calendarNotes[key].length);
    const isSlackDay = state.slackDays && state.slackDays.includes(key);
    const tagRow = (isVegDay || holidayName || specialDay || inPeriod || isPredictedPeriod || hasNotes || isSlackDay) ? `<div style="display:flex;gap:1px;margin-top:1px">${inPeriod?`<span style="font-size:7px">🩸</span>`:isPredictedPeriod?`<span style="font-size:7px">🔮</span>`:""}${isVegDay?`<span style="font-size:7px">🌱</span>`:""}${holidayName?`<span style="font-size:7px">🎉</span>`:""}${specialDay?`<span style="font-size:7px">${specialDay.icon}</span>`:""}${isSlackDay?`<span style="font-size:7px">🍰</span>`:""}${hasNotes?`<span style="font-size:7px">📌</span>`:""}</div>` : "";
    const titleParts = [holidayName, isVegDay?"Vegetarian Day":null, isBirthday?`${specialDay.name}'s Birthday`:null, isFamilyDay?specialDay.name:null, inPeriod?"Period":null, isPredictedPeriod?"Predicted Period":null, isSlackDay?"Slack Day":null, hasNotes?`${state.calendarNotes[key].length} note(s)`:null].filter(Boolean);
    cells += `<button data-act="openDay" data-arg="${key}" title="${escapeHtml(titleParts.join(" · "))}" style="aspect-ratio:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:8px;background:${inPeriod?C.pink+"33":log ? col+"33" : C.creamDeep};border:${isToday ? `2px solid ${C.mageDeep}` : inPeriod ? `1px solid ${C.pink}` : isPredictedPeriod ? `1px dashed ${C.pink}` : isBirthday ? `1px solid ${C.pink}` : holidayName ? `1px solid ${C.gold}` : isVegDay ? `1px solid ${C.sage}` : "1px solid transparent"}">
      <span style="font-size:11px;font-weight:${log?700:400};color:${C.ink}">${d}</span>
      ${log ? `<div style="width:4px;height:4px;border-radius:4px;background:${col};margin-top:1px"></div>` : ""}
      ${tagRow}
    </button>`;
  }
  const legend = ENCOUNTER_CYCLE.map(e => `<div style="display:flex;align-items:center;gap:4px"><div style="width:8px;height:8px;border-radius:8px;background:${colors[e]}"></div><span style="font-size:11px;color:${C.inkSoft}">${e}</span></div>`).join("");
  return `<div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <button data-act="monthPrev" class="disp" style="width:40px;height:40px;border-radius:9999px;background:${C.creamDeep};color:${C.mageDeep};font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center">◀</button>
      <p class="disp" style="font-weight:700;margin:0;font-size:15px">${ui.monthCursor.toLocaleString("default",{month:"long",year:"numeric"})}</p>
      <button data-act="monthNext" class="disp" style="width:40px;height:40px;border-radius:9999px;background:${C.creamDeep};color:${C.mageDeep};font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center">▶</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px">
      ${["S","M","T","W","T","F","S"].map(d=>`<p style="text-align:center;font-size:10px;color:${C.inkSoft};margin:0">${d}</p>`).join("")}
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${cells}</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">
      ${legend}
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🌱</span><span style="font-size:11px;color:${C.inkSoft}">Vegetarian Day</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🎉</span><span style="font-size:11px;color:${C.inkSoft}">Holiday</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🎂</span><span style="font-size:11px;color:${C.inkSoft}">Birthday</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">💍</span><span style="font-size:11px;color:${C.inkSoft}">Family Date</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🩸</span><span style="font-size:11px;color:${C.inkSoft}">Period</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🔮</span><span style="font-size:11px;color:${C.inkSoft}">Predicted Period</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">📌</span><span style="font-size:11px;color:${C.inkSoft}">Note / Reminder</span></div>
      <div style="display:flex;align-items:center;gap:4px"><span style="font-size:10px">🍰</span><span style="font-size:11px;color:${C.inkSoft}">Slack Day</span></div>
    </div>
    <p style="font-size:10px;color:${C.inkSoft};margin:8px 0 0">Lunar days and Brunei holidays are marked for 2026. Birthdays, family dates, and cycles repeat/predict every year. Tap ◀▶ above to browse other months. Tap any day to add a reminder, mark it a Slack Day, or see what it is.</p>
  </div>`;
}

function renderSpellPicker(actionName) {
  const buttons = SPELLS.filter(s => state.player.level >= s.unlockLv).map(s => {
    const isHasteFamily = s.kind === "buff" && (s.effect === "haste" || s.effect === "improved_haste" || s.effect === "time_stop");
    const cost = (isHasteFamily && state.specialization === "enchanter") ? Math.round(s.mpCost * 0.7) : s.mpCost;
    const affordable = state.player.mp >= cost;
    return `<button data-act="${actionName}" data-arg="${s.id}" ${affordable ? "" : "disabled"} title="${escapeHtml(s.desc)}" class="disp" style="flex:1;min-width:70px;padding:8px 6px;border-radius:12px;font-size:10.5px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:2px;background:${affordable ? C.mageSoft : C.creamDeep};color:${affordable ? C.mageDeep : C.inkSoft}">
      <span style="font-size:16px">${s.icon}</span>
      <span>${s.name}</span>
      <span style="font-size:9.5px;color:${C.inkSoft}">${cost>0 ? `${cost} MP` : "Free"}</span>
    </button>`;
  }).join("");
  return `
    <div style="display:flex;align-items:center;gap:4px;margin-bottom:8px">
      <span style="font-size:12px">✨</span><span style="font-size:12px;font-weight:700;color:${C.mageDeep}">${state.player.mp}/${state.player.maxMp} MP</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${buttons}</div>`;
}

function renderEncounterModal() {
  const enc = ui.encounter;
  if (!enc) return "";
  const isMulti = !!enc.enemies;
  const titleText = isMulti ? (enc.enemies.length > 1 ? `${enc.enemies.length} Enemies` : enc.enemies[0].name) : `${enc.enemyName}${enc.isBoss ? " · Boss" : ""}`;
  const logLines = enc.log.map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
  const enemyFxClass = (ui.fx && ui.fx.enemy && (ui.fx.enemy.kind === "hit" || ui.fx.enemy.kind === "crit")) ? (ui.fx.enemy.kind === "crit" ? "fx-shake fx-flash" : "fx-flash") : "";
  const enemyBars = isMulti
    ? enc.enemies.map((e,i) => {
        const alive = e.hp > 0;
        const isTarget = i === enc.targetIndex;
        const ePct = (e.hp / e.maxHp) * 100;
        return `<button data-act="selectTarget" data-arg="${i}" ${alive ? "" : "disabled"} class="${isTarget && alive ? enemyFxClass : ""}" style="width:100%;text-align:left;padding:8px 10px;border-radius:12px;margin-bottom:6px;background:${alive ? (isTarget ? C.mageSoft : C.creamDeep) : C.creamDeep};opacity:${alive ? 1 : 0.5};border:${isTarget && alive ? `2px solid ${C.mage}` : "2px solid transparent"};position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
            <span style="font-size:12px;font-weight:${isTarget?700:500};color:${C.ink}">${isTarget && alive ? "🎯 " : ""}${e.name}${alive ? "" : " (defeated)"}</span>
          </div>
          <div style="height:8px;border-radius:9999px;overflow:hidden;background:${C.card}">
            <div style="height:8px;width:${ePct}%;background:${C.pink};transition:width .3s"></div>
          </div>
          
        </button>`;
      }).join("")
    : "";
  const bossAddBar = (enc.isBoss && enc.bossAdd && enc.bossAdd.hp > 0) ? `
    <div style="padding:8px 10px;border-radius:12px;margin-bottom:12px;background:${C.creamDeep};border:1px solid ${C.border}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <span style="font-size:12px;font-weight:600;color:${C.ink}">${enc.bossAdd.icon} ${enc.bossAdd.name}</span>
        <button data-act="attackBossAdd" class="disp" style="padding:3px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.mageDeep};color:white">Attack</button>
      </div>
      <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.card}">
        <div style="height:6px;width:${(enc.bossAdd.hp/enc.bossAdd.maxHp)*100}%;background:${C.gold};transition:width .3s"></div>
      </div>
    </div>` : "";
  const debuffNote = (enc.hitPenaltyRounds > 0) ? `<p style="font-size:10.5px;color:${C.pink};margin:0 0 8px">⚠️ -${enc.hitPenalty} to-hit for ${enc.hitPenaltyRounds} more round${enc.hitPenaltyRounds>1?"s":""}</p>` : "";
  const actionBtn = !enc.resolved
    ? `${renderSpellPicker("castSpell")}
       ${(enc.isBoss || (enc.enemies && enc.enemies.length >= 2)) && (state.potions.health_draught>0 || state.potions.greater_health_draught>0) ? `<button data-act="usePotionInFight" class="disp" style="width:100%;padding:10px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;margin-top:4px;background:${C.sageSoft};color:${C.sage}"><span>🧪</span><span>Drink Potion</span></button>` : ""}`
    : `<button data-act="claimCall" class="disp" style="width:100%;padding:12px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;background:${C.gold};color:white"><span>🏆</span><span>Claim Reward</span></button>`;
  return `<div style="position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.45)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">${titleText}</p>
        ${!enc.resolved ? `<button data-act="closeEncounter"><span style="color:${C.inkSoft}">✖</span></button>` : ""}
      </div>
      ${battleStageHtml(enc)}
      ${enemyBars}
      ${bossAddBar}
      ${debuffNote}
      ${(enc.isBoss || (enc.enemies && enc.enemies.length >= 2) || (ui.fx && ui.fx.player)) ? `<div style="position:relative;display:flex;align-items:center;gap:6px;margin:8px 0 12px"><span style="font-size:12px;color:${C.inkSoft}">❤️ Your HP</span><span style="font-size:12px;font-weight:700;color:${C.ink}">${state.player.hp}/${maxHp()}</span>${renderFxOverlay("player")}</div>` : ""}
      <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px;max-height:120px;overflow-y:auto">${logLines}</div>
      ${actionBtn}
    </div>
  </div>`;
}

function renderExpeditionModal() {
  const exp = ui.expedition;
  if (!exp) return "";
  const pct = (exp.enemyHp / exp.enemyMaxHp) * 100;
  const logLines = exp.log.map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
  const waveDots = Array.from({length: EXPEDITION_WAVES}).map((_,i) => `<span style="width:7px;height:7px;border-radius:7px;background:${i < exp.wave || (i === exp.wave-1 && exp.resolved) ? C.pink : C.creamDeep}"></span>`).join("");
  const enemyFxClass = (ui.fx && ui.fx.enemy && (ui.fx.enemy.kind === "hit" || ui.fx.enemy.kind === "crit")) ? (ui.fx.enemy.kind === "crit" ? "fx-shake fx-flash" : "fx-flash") : "";
  const actionBtn = !exp.resolved
    ? `${renderSpellPicker("castExpeditionSpell")}
       ${exp.wave === EXPEDITION_WAVES && (state.potions.health_draught>0 || state.potions.greater_health_draught>0) ? `<button data-act="usePotionInFight" class="disp" style="width:100%;padding:10px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;margin-top:4px;background:${C.sageSoft};color:${C.sage}"><span>🧪</span><span>Drink Potion</span></button>` : ""}`
    : `<button data-act="claimExpedition" class="disp" style="width:100%;padding:12px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;background:${C.gold};color:white"><span>🏆</span><span>Claim Rewards</span></button>`;
  return `<div style="position:fixed;inset:0;z-index:51;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.45)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🗺️ Expedition · Wave ${exp.wave}/${EXPEDITION_WAVES}</p>
        ${!exp.resolved ? `<button data-act="closeExpedition"><span style="color:${C.inkSoft}">✖</span></button>` : ""}
      </div>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px">${waveDots}</div>
      ${battleStageHtml({ enemyName: exp.enemyName, enemyHp: exp.enemyHp, enemyMaxHp: exp.enemyMaxHp, isBoss: exp.wave === EXPEDITION_WAVES })}
      <p class="disp" style="font-weight:700;font-size:13px;margin:0 0 8px">${exp.enemyName}</p>
      <div class="${enemyFxClass}" style="position:relative;height:10px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-bottom:12px">
        <div style="height:10px;width:${pct}%;background:${C.pink};transition:width .3s"></div>
        ${renderFxOverlay("enemy")}
      </div>
      ${(exp.wave === EXPEDITION_WAVES || (ui.fx && ui.fx.player)) ? `<div style="position:relative;display:flex;align-items:center;gap:6px;margin-bottom:12px"><span style="font-size:12px;color:${C.inkSoft}">❤️ Your HP</span><span style="font-size:12px;font-weight:700;color:${C.ink}">${state.player.hp}/${maxHp()}</span>${renderFxOverlay("player")}</div>` : ""}
      <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px;max-height:120px;overflow-y:auto">${logLines}</div>
      ${actionBtn}
    </div>
  </div>`;
}

function renderRepBonusModal() {
  if (!ui.showRepBonus) return "";
  const page = REP_BONUS_SCENE.pages[ui.repBonusPage];
  const isLastPage = ui.repBonusPage >= REP_BONUS_SCENE.pages.length - 1;
  const dots = REP_BONUS_SCENE.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===ui.repBonusPage ? C.gold : C.creamDeep}"></span>`).join("");
  return `<div style="position:fixed;inset:0;z-index:54;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeRepBonus"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(REP_BONUS_SCENE.icon, REP_BONUS_SCENE.title, "Guild Standing", C.gold, C.mageDeep)}
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:110px">${escapeHtml(page)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      <button data-act="repBonusNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.gold}, ${C.mageDeep});color:white">${isLastPage ? "Finish" : "Continue"}</button>
    </div>
  </div>`;
}

function renderSpecPickerModal() {
  if (!ui.showSpecPicker) return "";
  const cards = SPECIALIZATIONS.map(spec => `
    <button data-act="chooseSpecialization" data-arg="${spec.id}" class="disp" style="width:100%;text-align:left;padding:14px;border-radius:16px;margin-bottom:8px;background:${C.mageSoft};border:1px solid ${C.border}">
      <p style="font-weight:700;font-size:14px;margin:0;color:${C.mageDeep}">${spec.icon} ${spec.name}</p>
      <p style="font-size:11.5px;color:${C.ink};margin:4px 0 0">${spec.desc}</p>
      <p style="font-size:11px;color:${C.inkSoft};font-style:italic;margin:6px 0 0">${spec.flavor}</p>
    </button>`).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <p class="disp" style="font-weight:700;font-size:16px;margin:0">Choose Your Specialization</p>
        <button data-act="closeSpecPicker"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:12px;color:${C.inkSoft};margin:0 0 16px">This is permanent — choose thoughtfully.</p>
      ${cards}
    </div>
  </div>`;
}

function renderDungeonModal() {
  const dg = ui.dungeon;
  if (!dg) return "";
  const roomDots = DUNGEON_ROOMS.map((_,i) => `<span style="width:7px;height:7px;border-radius:7px;background:${i < dg.roomIndex || dg.resolved ? C.mageDeep : (i === dg.roomIndex ? C.pink : C.creamDeep)}"></span>`).join("");
  const room = dg.roomState;
  let body = "";
  let closeBtn = !dg.resolved ? `<button data-act="closeDungeon"><span style="color:${C.inkSoft}">✖</span></button>` : "";

  if (dg.resolved) {
    const dropsStr = Object.entries(dg.cumDrops).map(([m,q]) => `${q}× ${m}`).join(", ");
    body = `
      <p class="disp" style="font-weight:700;font-size:16px;margin:0 0 8px">🏆 Dungeon Cleared</p>
      <p style="font-size:13px;color:${C.inkSoft};margin:0 0 16px">Total: ${dg.cumGold}g, ${dg.cumXp}xp${dropsStr ? `, ${dropsStr}` : ""}</p>
      <button data-act="claimDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.gold};color:white">Claim Rewards</button>`;
  } else if (room.type === "combat" || room.type === "boss") {
    const pct = (room.enemyHp / room.enemyMaxHp) * 100;
    const logLines = room.log.map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
    const enemyFxClass = (ui.fx && ui.fx.enemy && (ui.fx.enemy.kind === "hit" || ui.fx.enemy.kind === "crit")) ? (ui.fx.enemy.kind === "crit" ? "fx-shake fx-flash" : "fx-flash") : "";
    const bossAddBar = (room.type === "boss" && room.bossAdd && room.bossAdd.hp > 0) ? `
      <div style="padding:8px 10px;border-radius:12px;margin-bottom:12px;background:${C.creamDeep};border:1px solid ${C.border}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <span style="font-size:12px;font-weight:600;color:${C.ink}">${room.bossAdd.icon} ${room.bossAdd.name}</span>
          <button data-act="attackDungeonBossAdd" class="disp" style="padding:3px 10px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.mageDeep};color:white">Attack</button>
        </div>
        <div style="height:6px;border-radius:9999px;overflow:hidden;background:${C.card}">
          <div style="height:6px;width:${(room.bossAdd.hp/room.bossAdd.maxHp)*100}%;background:${C.gold};transition:width .3s"></div>
        </div>
      </div>` : "";
    const debuffNote = (room.hitPenaltyRounds > 0) ? `<p style="font-size:10.5px;color:${C.pink};margin:0 0 8px">⚠️ -${room.hitPenalty} to-hit for ${room.hitPenaltyRounds} more round${room.hitPenaltyRounds>1?"s":""}</p>` : "";
    body = `
      ${battleStageHtml({ enemyName: room.enemyName, enemyHp: room.enemyHp, enemyMaxHp: room.enemyMaxHp, isBoss: room.type === "boss" })}
      <p class="disp" style="font-weight:700;font-size:13px;margin:0 0 8px">${room.type === "boss" ? "👹 " : ""}${room.enemyName}${room.type === "boss" ? " · Boss Room" : ""}</p>
      <div class="${enemyFxClass}" style="position:relative;height:10px;border-radius:9999px;overflow:hidden;background:${C.creamDeep};margin-bottom:12px">
        <div style="height:10px;width:${pct}%;background:${C.pink};transition:width .3s"></div>
        ${renderFxOverlay("enemy")}
      </div>
      ${bossAddBar}
      ${debuffNote}
      <div style="position:relative;display:flex;align-items:center;gap:6px;margin-bottom:12px"><span style="font-size:12px;color:${C.inkSoft}">❤️ Your HP</span><span style="font-size:12px;font-weight:700;color:${C.ink}">${state.player.hp}/${maxHp()}</span>${renderFxOverlay("player")}</div>
      <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px;max-height:110px;overflow-y:auto">${logLines}</div>
      ${!room.resolved
        ? `${renderSpellPicker("castDungeonSpell")}
           ${(state.potions.health_draught>0 || state.potions.greater_health_draught>0) ? `<button data-act="usePotionInFight" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;margin-top:4px;background:${C.sageSoft};color:${C.sage}">🧪 Drink Potion</button>` : ""}`
        : `<button data-act="continueDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.mageDeep};color:white">${room.type === "boss" ? "Continue to Rewards" : "Continue Deeper"}</button>`}`;
  } else if (room.type === "trap") {
    const logLines = (room.log||[]).map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
    body = `
      <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px">🪤 A Trap</p>
      <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">Something's rigged in this passage. Proceed carefully, or risk it.</p>
      <div style="margin-bottom:12px">${logLines}</div>
      ${!room.resolved
        ? `<button data-act="resolveDungeonTrap" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.mage}, ${C.mageDeep});color:white">Proceed Carefully</button>`
        : `<button data-act="continueDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.mageDeep};color:white">Continue Deeper</button>`}`;
  } else if (room.type === "treasure") {
    const logLines = (room.log||[]).map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
    body = `
      <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px">📦 A Quiet Room</p>
      <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">Nothing dangerous here — just worth searching.</p>
      <div style="margin-bottom:12px">${logLines}</div>
      ${!room.resolved
        ? `<button data-act="collectDungeonTreasure" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.gold};color:white">Search the Room</button>`
        : `<button data-act="continueDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.mageDeep};color:white">Continue Deeper</button>`}`;
  } else if (room.type === "rest") {
    const logLines = (room.log||[]).map(l => `<p style="font-size:12.5px;color:${C.inkSoft};margin:0">${escapeHtml(l)}</p>`).join("");
    body = `
      <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px">🌙 A Safe Alcove</p>
      <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">Quiet enough to catch your breath before going on.</p>
      <div style="margin-bottom:12px">${logLines}</div>
      ${!room.resolved
        ? `<button data-act="restDungeonRoom" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.sage};color:white">Rest a Moment</button>`
        : `<button data-act="continueDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.mageDeep};color:white">Continue Deeper</button>`}`;
  } else if (room.type === "branch") {
    body = !room.resolved
      ? `
        <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 6px">🔀 A Fork</p>
        <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">${room.intro}</p>
        <div style="display:flex;flex-direction:column;gap:8px">${room.options.map((opt,i) => `<button data-act="chooseDungeonBranch" data-arg="${i}" class="disp" style="padding:12px;border-radius:16px;font-size:13px;font-weight:600;background:${C.mageSoft};color:${C.mageDeep};text-align:left">${opt.label}</button>`).join("")}</div>`
      : `
        <p class="disp" style="font-weight:700;font-size:14px;margin:0 0 8px">🔀 A Fork</p>
        <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">You chose: ${room.chosenLabel}</p>
        <button data-act="continueDungeon" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:${C.mageDeep};color:white">Continue Deeper</button>`;
  }

  return `<div style="position:fixed;inset:0;z-index:52;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.45)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🕯️ Dungeon Crawl · Room ${Math.min(dg.roomIndex+1, DUNGEON_ROOMS.length)}/${DUNGEON_ROOMS.length}</p>
        ${closeBtn}
      </div>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:14px">${roomDots}</div>
      ${body}
    </div>
  </div>`;
}

function renderBackupModal() {
  if (!ui.showBackup) return "";
  const backupText = escapeHtml(JSON.stringify(state));
  return `<div style="position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.45)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">Backup & Restore</p>
        <button data-act="closeBackup"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:12px;color:${C.inkSoft};margin:0 0 8px">Your save is local to this browser. Export a JSON file before major updates. Imports are additive: old progress is preserved and newer fields are filled with safe defaults.</p>
      <div style="padding:10px 12px;border-radius:14px;background:${C.mageSoft};color:${C.mageDeep};font-size:11px;line-height:1.45;margin-bottom:10px"><b>🛡️ Safe Import</b><br>Before replacing the current save, Daybreak makes a separate <b>legends-save-before-import</b> copy and keeps the normal backup too.</div>
      <div style="display:flex;gap:8px">
        <button data-act="exportSaveFile" class="disp" style="flex:1;padding:10px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;background:${C.mageDeep};color:white;font-weight:600;font-size:13px"><span>⬇️</span><span>Export Save</span></button>
        <button data-act="triggerImportFile" class="disp" style="flex:1;padding:10px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;background:${C.gold};color:white;font-weight:600;font-size:13px"><span>⬆️</span><span>Import Save</span></button>
      </div>
      <input type="file" id="importFileInput" accept="application/json,.json" style="display:none" />
      <div style="border-top:1px solid ${C.border};margin-top:16px;padding-top:16px">
        <p style="font-size:11px;color:${C.inkSoft};margin:0 0 8px">Or copy/paste as text:</p>
        <textarea readonly onfocus="this.select()" style="width:100%;height:60px;font-size:10px;background:${C.creamDeep};border:1px solid ${C.border};border-radius:12px;padding:8px;color:${C.inkSoft}">${backupText}</textarea>
        <button data-act="copyBackup" class="disp" style="width:100%;padding:8px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;background:${C.mageSoft};color:${C.mageDeep};font-weight:600;font-size:12px"><span>📋</span><span>Copy Backup Text</span></button>
        <textarea id="importTextarea" placeholder="Paste backup text here…" style="width:100%;height:60px;font-size:10px;background:${C.creamDeep};border:1px solid ${C.border};border-radius:12px;padding:8px;color:${C.ink};margin-top:8px"></textarea>
        <button data-act="restoreBackup" class="disp" style="width:100%;padding:8px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;background:${C.creamDeep};color:${C.inkSoft};font-weight:600;font-size:12px"><span>📥</span><span>Restore from Text</span></button>
      </div>
      ${renderGistSection()}
      <p id="backupMsg" style="font-size:12px;color:${C.mageDeep};margin-top:10px;text-align:center">${escapeHtml(ui.importMsg)}</p>
    </div>
  </div>`;
}

function renderGistSection() {
  const creds = loadGistCreds();
  const hasToken = !!creds.token;
  const hasGist = !!creds.gistId;
  const lastSyncText = creds.lastSync ? new Date(creds.lastSync).toLocaleString() : "Never";
  return `
    <div style="border-top:1px solid ${C.border};margin-top:16px;padding-top:16px">
      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 4px">☁️ GitHub Gist Backup</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 10px">Extra offsite copy, just in case. Needs a <a href="https://github.com/settings/tokens/new" target="_blank" style="color:${C.mage}">classic GitHub token</a> with only the <b>gist</b> scope checked — nothing else. Stored only on this device, sent only to GitHub's own servers.</p>
      <input type="password" id="gistTokenInput" placeholder="${hasToken ? "Token saved (leave blank to keep it)" : "ghp_... classic token, gist scope only"}" style="width:100%;padding:8px 12px;border-radius:9999px;border:1px solid ${C.border};background:${C.creamDeep};color:${C.ink};font-size:11px;margin-bottom:6px" />
      <input type="text" id="gistIdInput" placeholder="${hasGist ? `Gist ID: ${creds.gistId} (leave blank to keep)` : "Gist ID (leave blank to create a new one)"}" style="width:100%;padding:8px 12px;border-radius:9999px;border:1px solid ${C.border};background:${C.creamDeep};color:${C.ink};font-size:11px;margin-bottom:8px" />
      <button data-act="saveGistCredsFromForm" class="disp" style="width:100%;padding:8px;border-radius:16px;font-weight:600;font-size:12px;background:${C.mageSoft};color:${C.mageDeep};margin-bottom:8px">Save Credentials</button>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <button data-act="pushToGist" ${ui.gistBusy?"disabled":""} class="disp" style="flex:1;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.mageDeep};color:white">${ui.gistBusy?"Working…":"⬆️ Push"}</button>
        <button data-act="pullFromGist" ${ui.gistBusy?"disabled":""} class="disp" style="flex:1;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.gold};color:white">${ui.gistBusy?"Working…":"⬇️ Pull"}</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <p style="font-size:10px;color:${C.inkSoft};margin:0">Last synced: ${lastSyncText}</p>
        ${hasToken || hasGist ? `<button data-act="clearGistCreds" class="disp" style="font-size:10px;color:${C.inkSoft};text-decoration:underline">Clear</button>` : ""}
      </div>
      ${ui.gistMsg ? `<p style="font-size:11px;color:${C.mageDeep};margin:8px 0 0;text-align:center">${escapeHtml(ui.gistMsg)}</p>` : ""}
    </div>`;
}

function renderBirthdayModal() {
  if (!ui.showBirthday) return "";
  const b = currentBirthdayMoment();
  if (!b) { ui.showBirthday = false; return ""; }
  const accentColor = b.companionId ? PARTY.find(p=>p.id===b.companionId).color : C.pink;
  const subtitle = b.companionId ? `${PARTY.find(p=>p.id===b.companionId).name}'s Birthday` : "Your Birthday";
  const page = b.pages[ui.birthdayPage];
  const isLastPage = ui.birthdayPage >= b.pages.length - 1;
  const dots = b.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===ui.birthdayPage ? accentColor : C.creamDeep}"></span>`).join("");
  return `<div style="position:fixed;inset:0;z-index:57;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeBirthdayMoment"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(b.icon, b.title, subtitle, accentColor, C.gold)}
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:90px">${escapeHtml(page)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      <button data-act="birthdayMomentNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${accentColor}, ${C.gold});color:white">${isLastPage ? "Finish" : "Continue"}</button>
    </div>
  </div>`;
}

function renderJournalReplayModal() {
  if (!ui.journalReplay) return "";
  const { type, id, companionId, page } = ui.journalReplay;
  const entry = journalEntryLookup(type, id, companionId);
  if (!entry) { ui.journalReplay = null; return ""; }
  let subtitle = "The Chronicle", accentColor = C.mage;
  if (type === "stronghold") { subtitle = "Your Stronghold"; accentColor = C.gold; }
  else if (type === "sidequest") { subtitle = "Side Quest"; accentColor = C.sage; }
  else if (type === "companion") { const m = PARTY.find(p=>p.id===companionId); subtitle = `${m.name}'s Story`; accentColor = m.color; }
  const pageText = entry.pages[page];
  const isLastPage = page >= entry.pages.length - 1;
  const dots = entry.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===page ? accentColor : C.creamDeep}"></span>`).join("");
  return `<div style="position:fixed;inset:0;z-index:58;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeJournalReplay"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(entry.icon, entry.title, subtitle, accentColor, C.mageDeep)}
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 8px;font-style:italic">📖 Rereading — already completed</p>
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:110px">${escapeHtml(pageText)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      <button data-act="journalReplayNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${accentColor}, ${C.mageDeep});color:white">${isLastPage ? "Close" : "Continue"}</button>
    </div>
  </div>`;
}

function periodForm(prefix, start, end, saveAct, cancelAct, saveLabel) {
  const inputStyle = `width:100%;padding:8px 10px;border-radius:10px;border:1px solid ${C.border};background:${C.card};font-size:12px;color:${C.ink}`;
  return `<div style="padding:12px;border-radius:14px;background:${C.mageSoft};margin:-2px 0 10px">
    <div style="display:flex;gap:8px;margin-bottom:8px">
      <div style="flex:1"><p style="font-size:9.5px;color:${C.inkSoft};margin:0 0 3px">Started</p><input id="${prefix}Start" type="date" max="${today()}" value="${start}" style="${inputStyle}" /></div>
      <div style="flex:1"><p style="font-size:9.5px;color:${C.inkSoft};margin:0 0 3px">Ended (blank = auto, ${PERIOD_AUTO_END_DAYS} days)</p><input id="${prefix}End" type="date" max="${today()}" value="${end}" style="${inputStyle}" /></div>
    </div>
    <div style="display:flex;gap:8px">
      <button data-act="${cancelAct}" class="disp" style="flex:1;padding:9px;border-radius:12px;font-weight:700;font-size:12px;background:${C.creamDeep};color:${C.ink}">Cancel</button>
      <button data-act="${saveAct}" class="disp" style="flex:2;padding:9px;border-radius:12px;font-weight:700;font-size:12px;background:${C.mageDeep};color:white">${saveLabel}</button>
    </div>
  </div>`;
}

function renderCyclesModal() {
  if (!ui.showCycles) return "";
  const active = cycleActivePeriod();
  const stats = cycleStats();
  const statRows = stats ? `
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:16px">
      <div style="text-align:center;padding:10px;border-radius:12px;background:${C.creamDeep}"><p style="font-size:9.5px;color:${C.inkSoft};margin:0">Avg. Cycle Length</p><p class="disp" style="font-size:16px;font-weight:700;margin:2px 0 0;color:${C.pink}">${stats.avgCycle ? stats.avgCycle+"d" : "—"}</p></div>
      <div style="text-align:center;padding:10px;border-radius:12px;background:${C.creamDeep}"><p style="font-size:9.5px;color:${C.inkSoft};margin:0">Avg. Period Length</p><p class="disp" style="font-size:16px;font-weight:700;margin:2px 0 0;color:${C.mageDeep}">${stats.avgPeriod ? stats.avgPeriod+"d" : "—"}</p></div>
    </div>
    ${stats.predictedNext ? `<p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 16px;text-align:center">🔮 Next period predicted around <b style="color:${C.ink}">${dayKey(stats.predictedNext)}</b></p>` : ""}
  ` : `<p style="font-size:12px;color:${C.inkSoft};margin:0 0 16px">Log a couple of cycles and predictions will show up here.</p>`;
  const actionButton = active
    ? `<button data-act="endPeriod" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;font-size:13px;background:${C.mageDeep};color:white;margin-bottom:16px">End Period (started ${active.start})</button>`
    : `<button data-act="startPeriod" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;font-size:13px;background:${C.pink};color:white;margin-bottom:16px">🩸 Start Period Today</button>`;
  const history = state.cycles.periods.slice().reverse().map((p, revIdx) => {
    const idx = state.cycles.periods.length - 1 - revIdx;
    const len = p.end ? Math.round((new Date(p.end)-new Date(p.start))/86400000)+1 : null;
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:${C.creamDeep};border-radius:12px;margin-bottom:6px">
        <span style="font-size:14px">🩸</span>
        <div style="flex:1">
          <p style="font-size:11.5px;color:${C.ink};margin:0">${p.start} ${p.end ? `→ ${p.end}` : "(ongoing)"}</p>
          ${len ? `<p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${len} day${len===1?"":"s"}${p.autoEnded ? " · auto-ended — tap ✏️ to set the real end date" : ""}</p>` : ""}
        </div>
        <button data-act="openEditPeriod" data-arg="${idx}" title="Edit dates"><span style="color:${C.inkSoft};font-size:11px">✏️</span></button>
        <button data-act="deleteCycleEntry" data-arg="${idx}"><span style="color:${C.inkSoft};font-size:11px">✖</span></button>
      </div>
      ${ui.editingPeriod === idx ? periodForm("editPeriod", p.start, p.end || "", "savePeriodEdit", "closeEditPeriod", "Save Dates") : ""}`;
  }).join("");
  const addForm = ui.showAddPeriod
    ? periodForm("addPeriod", "", "", "saveAddPastPeriod", "closeAddPastPeriod", "Add Period")
    : `<button data-act="openAddPastPeriod" class="disp" style="width:100%;padding:10px;border-radius:14px;font-weight:600;font-size:12px;background:${C.creamDeep};color:${C.ink};margin-bottom:16px">➕ Add / Backtrack a Past Period</button>`;
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🩸 Cycle Tracker</p>
        <button data-act="closeCycles"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${statRows}
      ${actionButton}
      ${addForm}
      ${history || `<p style="font-size:12px;color:${C.inkSoft}">Nothing logged yet.</p>`}
    </div>
  </div>`;
}

function renderSickModal() {
  if (!ui.showSickTracker) return "";
  const active = sickActiveEpisode();
  const actionButton = active
    ? `<button data-act="endSickEpisode" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;font-size:13px;background:${C.mageDeep};color:white;margin-bottom:16px">Mark Recovered (started ${active.start})</button>`
    : `<button data-act="startSickEpisode" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;font-size:13px;background:${C.mage};color:white;margin-bottom:16px">🤒 Mark Sick Day 1</button>`;
  const helper = active
    ? `<p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 16px;text-align:center">Cough Linctus and Carboxymethylcysteine are active in your Daily Reminders (3x a day) until you mark yourself recovered.</p>`
    : `<p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 16px;text-align:center">Marking Day 1 turns on Cough Linctus and Carboxymethylcysteine reminders automatically — recovering turns them back off.</p>`;
  const history = state.sickness.episodes.slice().reverse().map((e, revIdx) => {
    const idx = state.sickness.episodes.length - 1 - revIdx;
    const len = e.end ? Math.round((new Date(e.end)-new Date(e.start))/86400000)+1 : null;
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:${C.creamDeep};border-radius:12px;margin-bottom:6px">
        <span style="font-size:14px">🤒</span>
        <div style="flex:1">
          <p style="font-size:11.5px;color:${C.ink};margin:0">${e.start} ${e.end ? `→ ${e.end}` : "(ongoing)"}</p>
          ${len ? `<p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${len} day${len===1?"":"s"}</p>` : ""}
        </div>
        <button data-act="deleteSickEntry" data-arg="${idx}"><span style="color:${C.inkSoft};font-size:11px">✖</span></button>
      </div>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🤒 Sick Tracker</p>
        <button data-act="closeSickTracker"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${helper}
      ${actionButton}
      ${history || `<p style="font-size:12px;color:${C.inkSoft}">Nothing logged yet.</p>`}
    </div>
  </div>`;
}

function renderNotebookModal() {
  if (!ui.showNotebook) return "";
  const entries = state.notebookEntries.map(n => `
    <div style="padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
        <p style="font-size:12.5px;color:${C.ink};margin:0;white-space:pre-wrap;flex:1">${escapeHtml(n.text)}</p>
        <button data-act="deleteNotebookEntry" data-arg="${n.id}"><span style="color:${C.inkSoft};font-size:12px">✖</span></button>
      </div>
      <p style="font-size:9.5px;color:${C.inkSoft};margin:6px 0 0">${n.date}</p>
    </div>`).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">📓 Notebook</p>
        <button data-act="closeNotebook"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <textarea id="notebookInput" placeholder="Jot something down…" style="width:100%;height:70px;font-size:12.5px;background:${C.creamDeep};border:1px solid ${C.border};border-radius:12px;padding:10px;color:${C.ink};margin-bottom:8px"></textarea>
      <button data-act="addNotebookEntry" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.mageDeep};color:white;margin-bottom:16px">Add Note</button>
      ${entries || `<p style="font-size:12px;color:${C.inkSoft}">Nothing yet — your notes will show up here.</p>`}
    </div>
  </div>`;
}

function renderDayModal() {
  const dateKey = ui.showDay;
  if (!dateKey) return "";
  const dt = new Date(dateKey + "T00:00:00");
  const isToday = dateKey === today();
  const isPast = dateKey < today();
  const notes = state.calendarNotes[dateKey] || [];
  const isSlackDay = state.slackDays && state.slackDays.includes(dateKey);
  const inPeriod = isDateInPeriod(dateKey);
  const pDay = periodDayNumber(dateKey);
  const isVegDay = LUNAR_VEG_DAYS_2026.includes(dateKey);
  const holidayName = BRUNEI_HOLIDAYS_2026[dateKey];
  const specialDay = BIRTHDAYS[dateKey.slice(5)];
  const tags = [
    isToday ? "Today" : null,
    inPeriod ? `Period${pDay ? ` · day ${pDay}` : ""}` : null,
    isVegDay ? "🌱 Vegetarian Day" : null,
    holidayName || null,
    specialDay ? `${specialDay.icon} ${specialDay.name}` : null,
  ].filter(Boolean);
  const noteRows = notes.map(n => `
    <div style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;background:${n.done?C.sageSoft:C.creamDeep};border-radius:12px;margin-bottom:6px">
      <button data-act="toggleDayNoteDone" data-arg="${dateKey}|${n.id}" style="flex-shrink:0;margin-top:1px"><span style="font-size:14px">${n.done?"✅":"⬜"}</span></button>
      <p style="flex:1;font-size:12.5px;color:${C.ink};margin:0;white-space:pre-wrap;text-decoration:${n.done?"line-through":"none"};opacity:${n.done?0.6:1}">${escapeHtml(n.text)}</p>
      <button data-act="deleteDayNote" data-arg="${dateKey}|${n.id}"><span style="color:${C.inkSoft};font-size:12px">✖</span></button>
    </div>`).join("");
  const carbForDay = carbLimitForDate(dateKey);
  return `<div style="position:fixed;inset:0;z-index:54;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">${dt.toLocaleDateString("default",{weekday:"long",month:"long",day:"numeric"})}</p>
        <button data-act="closeDay"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${tags.length ? `<p style="font-size:11px;color:${C.inkSoft};margin:0 0 14px">${escapeHtml(tags.join(" · "))}</p>` : `<div style="margin-bottom:14px"></div>`}

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">🔔 Notes & Reminders</p>
      <textarea id="dayNoteInput" placeholder="${isToday?"Something you need to do today…":"Add a note for this day…"}" style="width:100%;height:56px;font-size:12.5px;background:${C.creamDeep};border:1px solid ${C.border};border-radius:12px;padding:10px;color:${C.ink};margin-bottom:8px"></textarea>
      <button data-act="addDayNote" data-arg="${dateKey}" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.mageDeep};color:white;margin-bottom:12px">Add</button>
      ${noteRows || `<p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 16px">No notes for this day yet.</p>`}

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.gold};margin:16px 0 6px">🍰 Slack Day</p>
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 8px">${isSlackDay ? `On — carb limit is ${carbForDay}g for this day.` : `A planned, guilt-free higher-carb day. Turning it on for ${dateKey} raises the limit to ${state.settings.slackDayCarbLimit}g just for that day — everything resets back to normal the next day.`}</p>
      <button data-act="toggleSlackDay" data-arg="${dateKey}" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${isSlackDay?C.creamDeep:C.gold};color:${isSlackDay?C.inkSoft:"white"}">${isSlackDay?"Remove Slack Day":"Mark as Slack Day"}</button>
    </div>
  </div>`;
}

function renderWeightHistoryModal() {
  if (!ui.showWeightHistory) return "";
  const rows = state.weightLog.slice().reverse().map((w,i,arr) => {
    const prev = arr[i+1];
    const diff = prev ? +(w.weight - prev.weight).toFixed(1) : null;
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:${C.creamDeep};border-radius:12px;margin-bottom:6px">
        <div style="flex:1">
          <p style="font-size:12.5px;color:${C.ink};margin:0;font-weight:600">${w.weight}</p>
          <p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${w.date}${diff!==null ? ` · ${diff>0?"+":""}${diff}` : ""}</p>
        </div>
        <button data-act="deleteWeightEntry" data-arg="${w.date}"><span style="color:${C.inkSoft};font-size:11px">✖</span></button>
      </div>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">⚖️ Weigh-Ins</p>
        <button data-act="closeWeightHistory"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${rows || `<p style="font-size:12px;color:${C.inkSoft}">Nothing logged yet.</p>`}
    </div>
  </div>`;
}

function renderMedHistoryModal() {
  if (!ui.showMedHistory) return "";
  const dateKeys = Object.keys(state.medPrn).sort().reverse();
  const rows = dateKeys.map(dateKey => {
    const prn = state.medPrn[dateKey] || [];
    const prnLine = prn.map(e => `${MED_PRN_LABELS[e.type].icon} ${e.time}`).join(", ");
    return `
      <div style="padding:10px 12px;background:${C.creamDeep};border-radius:12px;margin-bottom:6px">
        <p style="font-size:11.5px;font-weight:700;color:${C.ink};margin:0 0 3px">${dateKey}${dateKey===today()?" (today)":""}</p>
        <p style="font-size:10.5px;color:${C.inkSoft};margin:0">${prnLine}</p>
      </div>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">💊 As-Needed Medicine History</p>
        <button data-act="closeMedHistory"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      ${rows || `<p style="font-size:12px;color:${C.inkSoft}">Nothing logged yet.</p>`}
    </div>
  </div>`;
}

function renderJournalModal() {
  if (!ui.showJournal) return "";
  const tabs = [["story","📖 Chronicle"],["companion","💞 Companions"],["sidequest","🗺️ Side Quests"],["stronghold","🗼 Stronghold"]];
  const tabButtons = tabs.map(([id,label]) => `<button data-act="setJournalTab" data-arg="${id}" class="disp" style="flex:1;padding:8px 3px;border-radius:12px;font-size:10px;font-weight:700;background:${ui.journalTab===id?C.mageDeep:C.creamDeep};color:${ui.journalTab===id?"white":C.inkSoft}">${label}</button>`).join("");

  let bodyHtml = "";
  if (ui.journalTab === "story") {
    const readChapters = STORY_CHAPTERS.filter(c => state.storyProgress.read.includes(c.id));
    bodyHtml = readChapters.length ? readChapters.map(c => `
      <button data-act="openJournalEntry" data-arg="story|${c.id}" class="disp" style="width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;text-align:left">
        <span style="font-size:20px">${c.icon}</span>
        <span style="flex:1;font-weight:700;font-size:12.5px;color:${C.ink}">${c.title}</span>
        <span style="color:${C.inkSoft};font-size:12px">▶</span>
      </button>`).join("") : `<p style="font-size:12px;color:${C.inkSoft}">No chapters read yet — they'll show up here as you go.</p>`;
  } else if (ui.journalTab === "stronghold") {
    const readStages = STRONGHOLD_STAGES.filter(s => state.strongholdProgress.read.includes(s.id));
    bodyHtml = readStages.length ? readStages.map(s => `
      <button data-act="openJournalEntry" data-arg="stronghold|${s.id}" class="disp" style="width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;text-align:left">
        <span style="font-size:20px">${s.icon}</span>
        <span style="flex:1;font-weight:700;font-size:12.5px;color:${C.ink}">${s.title}</span>
        <span style="color:${C.inkSoft};font-size:12px">▶</span>
      </button>`).join("") : `<p style="font-size:12px;color:${C.inkSoft}">No Stronghold stages read yet.</p>`;
  } else if (ui.journalTab === "sidequest") {
    const readSideQuests = SIDE_QUESTS.filter(q => state.completedSideQuests.includes(q.id));
    bodyHtml = readSideQuests.length ? readSideQuests.map(q => `
      <button data-act="openJournalEntry" data-arg="sidequest|${q.id}" class="disp" style="width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;text-align:left">
        <span style="font-size:20px">${q.icon}</span>
        <div style="flex:1"><span style="font-weight:700;font-size:12.5px;color:${C.ink};display:block">${q.title}</span><span style="font-size:10px;color:${C.inkSoft}">${q.giver}</span></div>
        <span style="color:${C.inkSoft};font-size:12px">▶</span>
      </button>`).join("") : `<p style="font-size:12px;color:${C.inkSoft}">No side quests completed yet — explore landmarks on the map to find them.</p>`;
  } else {
    bodyHtml = PARTY.map(m => {
      const quests = COMPANION_QUESTS[m.id] || [];
      const readQuests = quests.filter(q => state.companionQuestProgress.read.includes(q.id));
      if (!readQuests.length) return "";
      const rows = readQuests.map(q => `
        <button data-act="openJournalEntry" data-arg="companion|${q.id}|${m.id}" class="disp" style="width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;text-align:left">
          <span style="font-size:20px">${q.icon}</span>
          <span style="flex:1;font-weight:700;font-size:12.5px;color:${C.ink}">${q.title}</span>
          <span style="color:${C.inkSoft};font-size:12px">▶</span>
        </button>`).join("");
      return `<p class="disp" style="font-weight:700;font-size:12px;color:${m.color};margin:10px 0 6px">${m.name}</p>${rows}`;
    }).join("");
    if (!bodyHtml) bodyHtml = `<p style="font-size:12px;color:${C.inkSoft}">No companion stories read yet — grow your bond to unlock them.</p>`;
  }

  return `<div style="position:fixed;inset:0;z-index:56;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">📖 Journal</p>
        <button data-act="closeJournal"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:14px">${tabButtons}</div>
      ${bodyHtml}
    </div>
  </div>`;
}

function renderStoryModal() {
  if (!ui.showStory) return "";
  const ch = currentChapter();
  if (!ch) { ui.showStory = false; return ""; }
  const page = ch.pages[ui.storyPage];
  const isLastPage = ui.storyPage >= ch.pages.length - 1;
  const dots = ch.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===ui.storyPage ? C.mageDeep : C.creamDeep}"></span>`).join("");
  const showChoice = isLastPage && ch.choice;
  return `<div style="position:fixed;inset:0;z-index:57;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeStory"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(ch.icon, ch.title, "The Chronicle", C.mage, C.mageDeep)}
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:110px">${escapeHtml(page)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      ${showChoice
        ? `<div style="display:flex;flex-direction:column;gap:8px">${ch.choice.options.map((opt,i) => `<button data-act="storyChoice" data-arg="${i}" class="disp" style="padding:12px;border-radius:16px;font-size:13px;font-weight:600;background:${C.mageSoft};color:${C.mageDeep};text-align:left">${opt.label}</button>`).join("")}</div>`
        : `<button data-act="storyNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.mage}, ${C.mageDeep});color:white">${isLastPage ? "Finish Chapter" : "Continue"}</button>`}
    </div>
  </div>`;
}

function renderCompanionQuestModal() {
  if (!ui.showCompanionQuest) return "";
  const companionId = ui.showCompanionQuest;
  const q = currentCompanionQuest(companionId);
  if (!q) { ui.showCompanionQuest = null; return ""; }
  const member = PARTY.find(p => p.id === companionId);
  const page = q.pages[ui.companionQuestPage];
  const isLastPage = ui.companionQuestPage >= q.pages.length - 1;
  const dots = q.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===ui.companionQuestPage ? member.color : C.creamDeep}"></span>`).join("");
  return `<div style="position:fixed;inset:0;z-index:57;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeCompanionQuest"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(q.icon, q.title, `${member.name}'s Story`, member.color, C.mageDeep)}
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:110px">${escapeHtml(page)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      <button data-act="companionQuestNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${member.color}, ${C.mageDeep});color:white">${isLastPage ? "Finish" : "Continue"}</button>
    </div>
  </div>`;
}

function renderStrongholdModal() {
  if (!ui.showStronghold) return "";
  const s = currentStrongholdStage();
  if (!s) { ui.showStronghold = false; return ""; }
  const page = s.pages[ui.strongholdPage];
  const isLastPage = ui.strongholdPage >= s.pages.length - 1;
  const dots = s.pages.map((_,i) => `<span style="width:6px;height:6px;border-radius:6px;background:${i===ui.strongholdPage ? C.mageDeep : C.creamDeep}"></span>`).join("");
  const showChoice = isLastPage && s.choice;
  return `<div style="position:fixed;inset:0;z-index:57;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeStronghold"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(s.icon, s.title, "Your Stronghold", C.gold, C.mageDeep)}
      <p style="font-size:13.5px;line-height:1.6;color:${C.ink};min-height:110px">${escapeHtml(page)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 16px">${dots}</div>
      ${showChoice
        ? `<div style="display:flex;flex-direction:column;gap:8px">${s.choice.options.map((opt,i) => `<button data-act="strongholdChoice" data-arg="${i}" class="disp" style="padding:12px;border-radius:16px;font-size:13px;font-weight:600;background:${C.mageSoft};color:${C.mageDeep};text-align:left">${opt.label}</button>`).join("")}</div>`
        : `<button data-act="strongholdNext" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.mage}, ${C.mageDeep});color:white">${isLastPage ? "Finish Stage" : "Continue"}</button>`}
    </div>
  </div>`;
}

function renderSkirmishModal() {
  if (!ui.skirmish) return "";
  const enc = ui.skirmish;
  return `<div style="position:fixed;inset:0;z-index:56;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;text-align:center">
      <p style="font-size:40px;margin:0 0 8px">${enc.icon}</p>
      <p class="disp" style="font-weight:700;font-size:16px;margin:0 0 4px">A wild ${enc.name} appears!</p>
      <p style="font-size:12px;color:${C.inkSoft};margin:0 0 16px">A quick skirmish — no Focus needed.</p>
      <button data-act="fightSkirmish" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.mage}, ${C.mageDeep});color:white">⚔️ Strike!</button>
    </div>
  </div>`;
}

function renderZoneDetailModal() {
  if (!ui.showZoneDetail) return "";
  const loc = LOCATIONS.find(l => l.id === ui.showZoneDetail);
  if (!loc) { ui.showZoneDetail = null; return ""; }
  const unlocked = state.player.level >= (loc.unlockLv||1);
  if (!unlocked) { ui.showZoneDetail = null; return ""; }
  const last = state.locations[loc.id] || 0;
  const remaining = LOCATION_COOLDOWN_MS - (ui.now - last);
  const ready = remaining <= 0;
  const flavorLine = loc.flavor[hashDay(loc.id + today()) % loc.flavor.length];
  const landmarkRows = (loc.landmarks||[]).map(lm => {
    const lmLast = state.landmarkVisits[lm.id] || 0;
    const lmRemaining = LANDMARK_COOLDOWN_MS - (ui.now - lmLast);
    const lmReady = lmRemaining <= 0;
    const pickupQuest = SIDE_QUESTS.find(sq => sq.pickupZone === loc.id && sq.pickupLandmark === lm.id && sideQuestState(sq.id) === "available");
    const turninQuest = SIDE_QUESTS.find(sq => sq.turninZone === loc.id && sq.turninLandmark === lm.id && sideQuestState(sq.id) === "active");
    const questBadge = pickupQuest
      ? `<div style="margin-top:8px;padding:10px;background:${C.gold}22;border:1px solid ${C.gold};border-radius:12px">
          <p class="disp" style="font-weight:700;font-size:11.5px;margin:0;color:${C.mageDeep}">${pickupQuest.icon} ${pickupQuest.title}</p>
          <p style="font-size:10px;color:${C.inkSoft};margin:3px 0 0;font-style:italic">${pickupQuest.giver}: "${pickupQuest.intro.length > 90 ? pickupQuest.intro.slice(0,90)+"…\"" : pickupQuest.intro}</p>
          <button data-act="pickupSideQuest" data-arg="${pickupQuest.id}" class="disp" style="margin-top:6px;padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${C.gold};color:white">Accept Quest</button>
        </div>`
      : turninQuest ? (() => {
          const prog = sideQuestProgress(turninQuest);
          const ready = sideQuestReady(turninQuest);
          return `<div style="margin-top:8px;padding:10px;background:${ready?C.sageSoft:C.creamDeep};border:1px solid ${ready?C.sage:C.border};border-radius:12px">
            <p class="disp" style="font-weight:700;font-size:11.5px;margin:0;color:${C.mageDeep}">${turninQuest.icon} ${turninQuest.title}</p>
            <p style="font-size:10px;color:${C.inkSoft};margin:3px 0 0">${prog.have}/${prog.need} ${turninQuest.type === "kill" ? turninQuest.target+"s defeated" : Object.keys(turninQuest.need)[0]}</p>
            <button data-act="turninSideQuest" data-arg="${turninQuest.id}" ${ready?"":"disabled"} class="disp" style="margin-top:6px;padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${ready?C.sage:C.card};color:${ready?"white":C.inkSoft}">${ready?"Turn In":"Not Ready"}</button>
          </div>`;
        })() : "";
    return `
      <div style="padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px">
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:20px">${lm.icon}</span>
          <div style="flex:1"><p class="disp" style="font-weight:700;font-size:12.5px;margin:0">${lm.name}</p><p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${lmReady ? "Ready to explore" : `Resting · ${fmtMs(lmRemaining)}`}</p></div>
          <button data-act="visitLandmark" data-arg="${loc.id}|${lm.id}" ${lmReady?"":"disabled"} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:${lmReady?C.sage:C.card};color:${lmReady?"white":C.inkSoft}">Explore</button>
        </div>
        ${questBadge}
      </div>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:56;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="position:relative;background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:88vh;overflow-y:auto">
      <div style="position:absolute;top:32px;right:32px;z-index:2"><button data-act="closeZoneDetail"><span style="color:white;background:rgba(0,0,0,.3);border-radius:9999px;width:26px;height:26px;display:flex;align-items:center;justify-content:center">✖</span></button></div>
      ${renderSceneHeader(loc.icon, loc.name, `Unlocked at Level ${loc.unlockLv}`, C.sage, C.mageDeep)}
      <p style="font-size:12.5px;color:${C.inkSoft};font-style:italic;margin:0 0 14px">${flavorLine}</p>
      <div style="display:flex;align-items:center;gap:10px;padding:12px;background:${C.mageSoft};border-radius:14px;margin-bottom:14px">
        <span style="font-size:22px">${loc.icon}</span>
        <div style="flex:1"><p class="disp" style="font-weight:700;font-size:13px;margin:0;color:${C.mageDeep}">Explore the Whole Zone</p><p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">${ready ? "Ready" : `Resting · ${fmtMs(remaining)}`}</p></div>
        <button data-act="visitLocation" data-arg="${loc.id}" ${ready?"":"disabled"} class="disp" style="padding:6px 14px;border-radius:9999px;font-size:11px;font-weight:700;flex-shrink:0;background:${ready?C.mageDeep:C.card};color:${ready?"white":C.inkSoft}">Visit</button>
      </div>
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:0 0 8px">Landmarks</p>
      ${landmarkRows}
    </div>
  </div>`;
}

function renderDragonHuntModal() {
  if (!ui.showDragonHunt) return "";
  const { charges } = getCharges(state, ui.now);
  const canHunt = charges >= 4 && (state.activeParty||[]).length >= 5 && (state.dragonSigns||0) >= DRAGON_SIGN_COST;
  const dragonRows = DRAGONS.map(d => {
    const kills = state.bossesKilled[d.id] || 0;
    return `
      <button data-act="beginDragonHunt" data-arg="${d.id}" ${canHunt?"":"disabled"} class="disp" style="width:100%;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:${C.creamDeep};margin-bottom:8px;text-align:left;opacity:${canHunt?1:0.5}">
        <span style="font-size:28px">${d.icon}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">${d.name}</p>
          <p style="font-size:10px;margin:2px 0 0;color:${C.inkSoft}">Slain: ${kills}</p>
        </div>
      </button>`;
  }).join("");
  const mercRows = MERCENARIES.map(m => {
    const affordable = state.player.gold >= m.cost;
    const hired = state.hiredMercenary === m.id;
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:${hired?C.sageSoft:C.creamDeep};border-radius:14px;margin-bottom:8px">
        <span style="font-size:20px">${m.icon}</span>
        <div style="flex:1"><p style="font-size:12px;font-weight:700;margin:0">${m.name}</p><p style="font-size:10px;color:${C.inkSoft};margin:1px 0 0">+${m.dmgBonus} dmg, +${m.hitBonus} to-hit — one fight only</p></div>
        ${hired
          ? `<button data-act="dismissMercenary" class="disp" style="padding:5px 10px;border-radius:9999px;font-size:10px;font-weight:700;background:${C.card};color:${C.inkSoft}">Dismiss</button>`
          : `<button data-act="hireMercenary" data-arg="${m.id}" ${affordable?"":"disabled"} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;background:${affordable?C.gold:C.card};color:${affordable?"white":C.inkSoft}">${m.cost}g</button>`}
      </div>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🐉 Dragon Hunt</p>
        <button data-act="closeDragonHunt"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 14px">${canHunt ? "Costs 4 Focus and 5 Dragon Signs. A true world boss — bring your full party." : "Not ready yet — need 5+ Focus, 5+ active companions, and enough Dragon Signs."}</p>
      ${dragonRows}
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:16px 0 8px">Hire a Mercenary (optional)</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 10px">Gold buys one extra striker for your next hunt — no bond, no history, just muscle.</p>
      ${mercRows}
    </div>
  </div>`;
}

function renderHuntingGroundsModal() {
  if (!ui.showHuntingGrounds) return "";
  const { charges } = getCharges(state, ui.now);
  const canHunt = charges >= 1;
  const tierColor = { Common:C.inkSoft, Uncommon:C.sage, Rare:C.mage, Elite:C.gold };
  const rows = HUNTING_MONSTERS.map(m => {
    const kills = state.huntingKills[m.name] || 0;
    return `
      <button data-act="beginHunt" data-arg="${m.id}" ${canHunt?"":"disabled"} class="disp" style="width:100%;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:${C.creamDeep};margin-bottom:8px;text-align:left;opacity:${canHunt?1:0.5}">
        <span style="font-size:26px">${m.icon}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:13px;margin:0">${m.name}</p>
          <p style="font-size:10px;margin:2px 0 0;color:${tierColor[m.tier]};font-weight:700">${m.tier}</p>
        </div>
        <div style="text-align:right">
          <p style="font-size:10px;color:${C.inkSoft};margin:0">Slain</p>
          <p class="disp" style="font-size:14px;font-weight:700;color:${C.mageDeep};margin:0">${kills}</p>
        </div>
      </button>`;
  }).join("");
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🏹 Hunting Grounds</p>
        <button data-act="closeHuntingGrounds"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 14px">${canHunt ? "Pick a target. Costs 1 Focus, real combat, no random popups." : "Not enough Focus to hunt right now."}</p>
      ${rows}
    </div>
  </div>`;
}

function renderSettingsModal() {
  if (!ui.showSettings) return "";
  const carbPresets = [100, 130, 150, 180, 200, 225];
  const carbButtons = carbPresets.map(v => `<button data-act="setCarbLimit" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.settings.carbLimit===v?C.mageDeep:C.creamDeep};color:${state.settings.carbLimit===v?"white":C.ink}">${v}g</button>`).join("");
  const vegCarbPresets = [130, 150, 180, 200, 225];
  const vegCarbButtons = vegCarbPresets.map(v => `<button data-act="setVegDayCarbLimit" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.settings.vegDayCarbLimit===v?C.sage:C.creamDeep};color:${state.settings.vegDayCarbLimit===v?"white":C.ink}">${v}g</button>`).join("");
  const slackCarbPresets = [150, 180, 200, 225, 250];
  const slackCarbButtons = slackCarbPresets.map(v => `<button data-act="setSlackDayCarbLimit" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.settings.slackDayCarbLimit===v?C.gold:C.creamDeep};color:${state.settings.slackDayCarbLimit===v?"white":C.ink}">${v}g</button>`).join("");
  const kcalPresets = [1400, 1600, 1800, 2000, 2200];
  const kcalButtons = kcalPresets.map(v => `<button data-act="setCalorieGoal" data-arg="${v}" class="disp" style="flex:1;padding:8px 2px;border-radius:12px;font-size:11.5px;font-weight:700;background:${calorieGoal()===v?C.pink:C.creamDeep};color:${calorieGoal()===v?"white":C.ink}">${v}</button>`).join("");
  const periodBonusPresets = [0, 10, 20, 30];
  const periodBonusButtons = periodBonusPresets.map(v => `<button data-act="setPeriodSweetBiteBonus" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.settings.periodSweetBiteBonus===v?C.pink:C.creamDeep};color:${state.settings.periodSweetBiteBonus===v?"white":C.ink}">+${v}g</button>`).join("");
  const resetHourPresets = [0, 4, 6, 8, 10];
  const resetHourLabel = (h) => h === 0 ? "12am" : h < 12 ? `${h}am` : h === 12 ? "12pm" : `${h-12}pm`;
  const resetHourButtons = resetHourPresets.map(v => `<button data-act="setDayResetHour" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.settings.dayResetHour===v?C.mageDeep:C.creamDeep};color:${state.settings.dayResetHour===v?"white":C.ink}">${resetHourLabel(v)}</button>`).join("");
  const textScalePresets = [{v:1,label:"Normal"},{v:1.15,label:"Large"},{v:1.3,label:"Larger"}];
  const textScaleButtons = textScalePresets.map(p => `<button data-act="setTextScale" data-arg="${p.v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:${12*p.v}px;font-weight:700;background:${state.settings.textScale===p.v?C.mageDeep:C.creamDeep};color:${state.settings.textScale===p.v?"white":C.ink}">${p.label}</button>`).join("");
  const waterPresets = [6, 8, 10, 12];
  const waterButtons = waterPresets.map(v => `<button data-act="setWaterGoal" data-arg="${v}" class="disp" style="flex:1;padding:8px 4px;border-radius:12px;font-size:12px;font-weight:700;background:${state.water.goal===v?C.mage:C.creamDeep};color:${state.water.goal===v?"white":C.ink}">${v} cups</button>`).join("");
  const notifSupported = typeof Notification !== "undefined";
  const notifGranted = notifSupported && Notification.permission === "granted";
  const notifStatus = !notifSupported ? "Not supported in this browser"
    : notifGranted && state.settings.notificationsEnabled ? "Enabled — Focus timer will ping you"
    : notifGranted ? "Permission granted, but turned off here"
    : Notification.permission === "denied" ? "Blocked — check your browser's site settings to allow"
    : "Not enabled yet";
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🎛️ Settings</p>
        <button data-act="closeSettings"><span style="color:${C.inkSoft}">✖</span></button>
      </div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">Mediterranean Carb Target</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Mediterranean eating does not have a fixed carb limit. Your current transition target is ${state.settings.carbLimit}g/day; this is a practical tracking target, not a definition of the diet.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${carbButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.sage};margin:0 0 6px">🌱 Vegetarian Day Carb Limit</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">More forgiving on lunar 1st/15th (2×/month) — currently ${state.settings.vegDayCarbLimit}g/day, vegetarian meals lean carbier.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${vegCarbButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.gold};margin:0 0 6px">🍰 Slack Day Carb Limit</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">The limit for any day you mark as a Slack Day from the Calendar — currently ${state.settings.slackDayCarbLimit}g. Use it deliberately, not automatically.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${slackCarbButtons}</div>

      ${rpgSettingsHtml()}
      ${rpg2SettingsHtml()}
      ${titleSettingsHtml()}
      ${reminderSettingsHtml()}
      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.pink};margin:0 0 6px">🔥 Daily Calorie Goal</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Shown beside your carb budget in the Tavern — currently ${calorieGoal()} kcal/day. A guide, not a rule.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${kcalButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.pink};margin:0 0 6px">🍬 Period Sweet-Bite Bonus</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Extra carbs allowed on day 1–2 of your period (on top of your normal limit) — currently +${state.settings.periodSweetBiteBonus}g.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${periodBonusButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">🌅 Daily Reset Time</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">When your "day" rolls over — carbs, water, streak, reminders, all of it. Currently ${resetHourLabel(state.settings.dayResetHour)}. Log anything before that time and it still counts toward the previous day.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${resetHourButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">🔠 Text Size</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Scales text across the whole app.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${textScaleButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">Water Goal</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Currently ${state.water.goal} cups/day.</p>
      <div style="display:flex;gap:6px;margin-bottom:16px">${waterButtons}</div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">📋 Bill Due Days</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">Which day of the month each bill is due.</p>
      <div style="display:flex;gap:8px;margin-bottom:16px">
        ${Object.entries(BILL_LABELS).map(([billId,info]) => `
          <div style="flex:1;display:flex;align-items:center;gap:6px;padding:8px 10px;background:${C.creamDeep};border-radius:12px">
            <span style="font-size:14px">${info.icon}</span>
            <input type="number" min="1" max="28" value="${state.bills[billId].dueDay}" onchange="ACTIONS.setBillDueDay('${billId}|'+this.value)" style="width:36px;border:none;background:transparent;font-size:13px;font-weight:700;color:${C.ink}" />
          </div>`).join("")}
      </div>

      <p class="disp" style="font-weight:700;font-size:12.5px;color:${C.mageDeep};margin:0 0 6px">Notifications</p>
      <p style="font-size:10.5px;color:${C.inkSoft};margin:0 0 8px">${notifStatus}. Only covers your Focus timer finishing — this app can't reliably notify you after it's fully closed.</p>
      ${state.settings.notificationsEnabled && notifGranted
        ? `<button data-act="disableNotifications" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.creamDeep};color:${C.inkSoft}">Turn Off</button>`
        : `<button data-act="requestNotificationPermission" class="disp" style="width:100%;padding:10px;border-radius:16px;font-weight:600;font-size:12.5px;background:${C.mageDeep};color:white" ${notifSupported?"":"disabled"}>Enable Notifications</button>`}
    </div>
  </div>`;
}

function renderInsightsModal() {
  if (!ui.showInsights) return "";
  const w7 = insightsSummary(7);
  const w30 = insightsSummary(30);
  const sleep30 = sleepSummary(30);
  const statRow = (label, value, sub) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid ${C.border}">
      <span style="font-size:12px;color:${C.ink}">${label}</span>
      <div style="text-align:right">
        <span class="disp" style="font-size:13px;font-weight:700;color:${C.mageDeep}">${value}</span>
        ${sub ? `<p style="font-size:9.5px;color:${C.inkSoft};margin:0">${sub}</p>` : ""}
      </div>
    </div>`;
  const section = (title, s) => s.daysLogged === 0 ? `
    <div style="margin-bottom:16px">
      <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:0 0 6px">${title}</p>
      <p style="font-size:11px;color:${C.inkSoft};margin:0">Not enough days logged yet — check back after a few more days.</p>
    </div>` : `
    <div style="margin-bottom:16px">
      <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:0 0 6px">${title} <span style="font-weight:400;color:${C.inkSoft};font-size:11px">(${s.daysLogged} days logged)</span></p>
      ${statRow("💧 Water goal hit", `${s.waterHitDays}/${s.daysLogged}`)}
      ${statRow("🍺 Carb budget kept", `${s.carbsOkDays}/${s.daysLogged}`)}
      ${statRow("🌙 Slept early", `${s.sleptEarlyDays}/${s.daysLogged}`)}
      ${statRow("💧 Morning water", `${s.morningWaterDays}/${s.daysLogged}`)}
      ${statRow("🐱 Fed Soel", `${s.fedSoelDays}/${s.daysLogged}`)}
      ${statRow("⏳ Focus sessions", s.totalFocusSessions)}
      ${statRow("Avg. daily macros", `F${s.avgFat} P${s.avgProtein} C${s.avgCarbs}`)}
    </div>`;
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">📊 Insights</p>
        <button data-act="closeInsights"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:11px;color:${C.inkSoft};margin:0 0 14px">Everything real-life, pulled together. Today isn't counted until it rolls over.</p>
      <div style="margin-bottom:16px">
        <p class="disp" style="font-weight:700;font-size:13px;color:${C.mageDeep};margin:0 0 6px">🌙 Sleep Tracking <span style="font-weight:400;color:${C.inkSoft};font-size:11px">(last 30 days)</span></p>
        ${sleep30.count ? `${statRow("Sessions", sleep30.count)}${statRow("Average sleep", sleepDurationLabel(sleep30.avgMin*60000))}` : `<p style="font-size:11px;color:${C.inkSoft};margin:0">No completed sleep sessions yet. Start the tracker before bed and stop it when you wake.</p>`}
      </div>
      ${calorieChartHtml()}
      ${habitHeatmapHtml()}
      ${section("Last 7 Days", w7)}
      ${section("Last 30 Days", w30)}
    </div>
  </div>`;
}

function renderBestiaryModal() {
  if (!ui.showBestiary) return "";
  const monsterRows = MONSTER_CODEX.map(m => {
    const kills = state.huntingKills[m.name] || 0;
    const discovered = kills > 0;
    const tierColor = { Common:C.inkSoft, Uncommon:C.sage, Rare:C.mage, Elite:C.gold };
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;opacity:${discovered?1:0.55}">
        <span style="font-size:24px;filter:${discovered?"none":"grayscale(1)"}">${discovered ? m.icon : "❓"}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:12.5px;margin:0">${discovered ? m.name : "???"}</p>
          <p style="font-size:10px;margin:2px 0 0;color:${discovered?tierColor[m.tier]:C.inkSoft};font-weight:700">${discovered ? m.tier : "Undiscovered"}</p>
          ${discovered ? `<p style="font-size:10.5px;color:${C.inkSoft};margin:3px 0 0;font-style:italic">${m.intro}</p>` : ""}
        </div>
        <div style="text-align:right;flex-shrink:0">
          <p style="font-size:10px;color:${C.inkSoft};margin:0">Slain</p>
          <p class="disp" style="font-size:15px;font-weight:700;color:${C.mageDeep};margin:0">${kills}</p>
        </div>
      </div>`;
  }).join("");
  const bossRows = BOSSES.map(b => {
    const kills = state.bossesKilled[b.id] || 0;
    const discovered = kills > 0;
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;opacity:${discovered?1:0.55}">
        <span style="font-size:24px;filter:${discovered?"none":"grayscale(1)"}">${discovered ? "💀" : "❓"}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:12.5px;margin:0">${discovered ? b.name : "???"}</p>
          <p style="font-size:10px;margin:2px 0 0;color:${C.mage};font-weight:700">Level ${b.minLv}+</p>
          ${discovered ? `<p style="font-size:10.5px;color:${C.inkSoft};margin:3px 0 0;font-style:italic">${b.intro}</p>` : ""}
        </div>
        <div style="text-align:right;flex-shrink:0">
          <p style="font-size:10px;color:${C.inkSoft};margin:0">Slain</p>
          <p class="disp" style="font-size:15px;font-weight:700;color:${C.mageDeep};margin:0">${kills}</p>
        </div>
      </div>`;
  }).join("");
  const dragonRows = DRAGONS.map(d => {
    const kills = state.bossesKilled[d.id] || 0;
    const discovered = kills > 0;
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:${C.creamDeep};border-radius:14px;margin-bottom:8px;opacity:${discovered?1:0.55}">
        <span style="font-size:24px;filter:${discovered?"none":"grayscale(1)"}">${discovered ? d.icon : "❓"}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:12.5px;margin:0">${discovered ? d.name : "???"}</p>
          <p style="font-size:10px;margin:2px 0 0;color:${C.gold};font-weight:700">World Boss</p>
          ${discovered ? `<p style="font-size:10.5px;color:${C.inkSoft};margin:3px 0 0;font-style:italic">${d.intro}</p>` : ""}
        </div>
        <div style="text-align:right;flex-shrink:0">
          <p style="font-size:10px;color:${C.inkSoft};margin:0">Slain</p>
          <p class="disp" style="font-size:15px;font-weight:700;color:${C.mageDeep};margin:0">${kills}</p>
        </div>
      </div>`;
  }).join("");
  const monstersFound = MONSTER_CODEX.filter(m => (state.huntingKills[m.name]||0) > 0).length;
  const bossesFound = BOSSES.filter(b => (state.bossesKilled[b.id]||0) > 0).length;
  const dragonsFound = DRAGONS.filter(d => (state.bossesKilled[d.id]||0) > 0).length;
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">📖 Bestiary</p>
        <button data-act="closeBestiary"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 14px">${monstersFound}/${MONSTER_CODEX.length} monsters · ${bossesFound}/${BOSSES.length} bosses · ${dragonsFound}/${DRAGONS.length} dragons</p>
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:0 0 8px">Monsters</p>
      ${monsterRows}
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:16px 0 8px">Bosses</p>
      ${bossRows}
      <p class="disp" style="font-weight:700;font-size:12px;color:${C.mageDeep};margin:16px 0 8px">🐉 World Bosses</p>
      ${dragonRows}
    </div>
  </div>`;
}

function renderAchievementsModal() {
  if (!ui.showAchievements) return "";
  const rows = ACHIEVEMENTS.map(ach => {
    const claimed = state.achievementsClaimed.includes(ach.id);
    const done = ach.check();
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:${claimed?C.sageSoft:C.creamDeep};border-radius:14px;margin-bottom:8px;opacity:${done||claimed?1:0.6}">
        <span style="font-size:24px">${claimed ? "🏆" : ach.icon}</span>
        <div style="flex:1">
          <p class="disp" style="font-weight:700;font-size:12.5px;margin:0">${ach.title}</p>
          <p style="font-size:10.5px;color:${C.inkSoft};margin:2px 0 0">${ach.desc}${ach.progress && !claimed ? ` · <b>${ach.progress()[0]}/${ach.progress()[1]}</b>` : ""}</p>
        </div>
        ${claimed
          ? `<span style="font-size:10.5px;font-weight:700;color:${C.sage};flex-shrink:0">✔️ Done</span>`
          : `<button data-act="claimAchievement" data-arg="${ach.id}" ${done?"":"disabled"} class="disp" style="padding:5px 12px;border-radius:9999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:${done?C.gold:C.card};color:${done?"white":C.inkSoft}">${done?"Claim":"Locked"}</button>`}
      </div>`;
  }).join("");
  const claimedCount = state.achievementsClaimed.length;
  return `<div style="position:fixed;inset:0;z-index:53;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px;max-height:85vh;overflow-y:auto">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <p class="disp" style="font-weight:700;font-size:15px;margin:0">🏆 Achievements</p>
        <button data-act="closeAchievements"><span style="color:${C.inkSoft}">✖</span></button>
      </div>
      <p style="font-size:11.5px;color:${C.inkSoft};margin:0 0 14px">${claimedCount}/${ACHIEVEMENTS.length} unlocked</p>
      ${rows}
    </div>
  </div>`;
}

function renderChestModal() {
  if (!ui.showChest) return "";
  return `<div style="position:fixed;inset:0;z-index:55;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)">
    <div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px">
      ${renderSceneHeader("📦", "A Sealed Chest", "Whispering Forest", C.gold, C.sage)}
      <p style="font-size:12.5px;color:${C.inkSoft};margin:0 0 16px">Half-buried near the path, an old chest sealed with a merchant's mark. Crack it open now, or bring it to Aisyah unopened?</p>
      <button data-act="chestChoice" data-arg="open" class="disp" style="width:100%;padding:12px;border-radius:16px;margin-bottom:8px;font-weight:600;background:linear-gradient(135deg, ${C.gold}, ${C.pink});color:white">Break the seal now (+80g +20xp)</button>
      <button data-act="chestChoice" data-arg="aisyah" class="disp" style="width:100%;padding:12px;border-radius:16px;font-weight:600;background:linear-gradient(135deg, ${C.mage}, ${C.mageDeep});color:white">Bring it to Aisyah unopened (permanent gold bonus)</button>
    </div>
  </div>`;
}

function renderNavLegacy() {
  const tabs = [["home","🪄","Home"], ["explore","🧭","Explore"], ["party","👥","Party"], ["bond","💞","Bond"], ["quests","📜","Quests"], ["craft","🔨","Craft"], ["calendar","📦","Calendar"]];
  const items = tabs.map(([id,icon,label]) => `
    <button data-act="setTab" data-arg="${id}" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;flex:1;color:${ui.tab===id ? C.mageDeep : C.inkSoft}">
      <span style="font-size:18px">${icon}</span>
      <span style="font-size:11px;font-weight:${ui.tab===id?700:500}">${label}</span>
    </button>`).join("");
  return `<div style="position:fixed;bottom:0;left:0;right:0;display:flex;background:${C.card};border-top:1px solid ${C.border}">${items}</div>`;
}

function renderContent() {
  if (ui.tab === "home") return renderHome();
  const banner = tabBannerHtml(ui.tab);
  if (ui.tab === "explore") return banner + renderExplore();
  if (ui.tab === "party") return banner + renderParty();
  if (ui.tab === "bond") return banner + renderBond();
  if (ui.tab === "quests") return banner + renderQuests();
  if (ui.tab === "craft") return banner + renderCraft();
  if (ui.tab === "calendar") return banner + renderCalendar();
  return "";
}

function render() {
  ensureDaily();
  recordHabitDay();
  const html = `
    ${renderHeader()}
    ${renderToast()}
    <div style="padding:20px 20px 96px">${renderContent()}</div>
    ${renderEncounterModal()}
    ${renderExpeditionModal()}
    ${renderDungeonModal()}
    ${renderSpecPickerModal()}
    ${renderRepBonusModal()}
    ${renderStoryModal()}
    ${renderStrongholdModal()}
    ${renderCompanionQuestModal()}
    ${renderSkirmishModal()}
    ${renderChestModal()}
    ${renderHuntingGroundsModal()}
    ${renderDragonHuntModal()}
    ${renderBestiaryModal()}
    ${renderInsightsModal()}
    ${renderSettingsModal()}
    ${renderTavernModal()}
    ${renderEditTavernEntryModal()}
    ${renderAchievementsModal()}
    ${renderJournalModal()}
    ${renderJournalReplayModal()}
    ${renderBirthdayModal()}
    ${renderNotebookModal()}
    ${renderCyclesModal()}
    ${renderSickModal()}
    ${renderDayModal()}
    ${renderWeightHistoryModal()}
    ${renderMedHistoryModal()}
    ${renderZoneDetailModal()}
    ${renderBackupModal()}
    ${ui.showSleepBackfill ? `<div style="position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(74,59,50,.5)"><div style="background:${C.card};border-radius:24px 24px 0 0;width:100%;max-width:480px;padding:20px"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><p class="disp" style="font-weight:700;font-size:15px;margin:0">📝 Backfill Sleep</p><button data-act="closeSleepBackfill"><span style="color:${C.inkSoft}">✖</span></button></div><p style="font-size:11px;color:${C.inkSoft};margin:0 0 12px">If you forgot to start the tracker, enter when you actually fell asleep and when you woke. This is added to your sleep history without changing your live tracker.</p><label style="font-size:10px;color:${C.inkSoft}">Sleep started</label><input id="sleepBackfillStart" type="datetime-local" style="width:100%;margin:4px 0 10px;padding:9px;border-radius:12px;border:1px solid ${C.border};background:${C.creamDeep};color:${C.ink}"><label style="font-size:10px;color:${C.inkSoft}">Wake time</label><input id="sleepBackfillEnd" type="datetime-local" style="width:100%;margin:4px 0 12px;padding:9px;border-radius:12px;border:1px solid ${C.border};background:${C.creamDeep};color:${C.ink}"><button data-act="saveSleepBackfill" class="disp" style="width:100%;padding:11px;border-radius:16px;font-weight:700;background:${C.mageDeep};color:white">Save Sleep Session</button></div></div>` : ""}
    ${renderAdventure2Modal()}
    ${renderPondModal()}
    ${renderChaptersModal()}
    ${renderKitchenModal()}
    ${renderSoelModal()}
    ${renderNav()}
  `;
  document.getElementById("app").innerHTML = html;
  applyTextScale();
  ui.fx = null;
}

/* ================= init ================= */
try {
  load();
  render();
  scheduleFocusNotification();
  scheduleHabitReminder();
  if (lastLoadRecovery === "backup") {
    setTimeout(() => showToast("Recovered your save from a backup — everything should be here except your very last session."), 500);
  } else if (lastLoadRecovery === "default") {
    setTimeout(() => showToast("Couldn't recover your save this time — starting fresh. Sorry about that."), 500);
  }
  let lastTimedRender = Date.now();
  setInterval(() => {
    try {
      ui.now = Date.now();
      const sleeping = !!activeSleep();
      if (!ui.showBackup && ui.editingPeriod == null && !ui.showAddPeriod && (sleeping || ui.now - lastTimedRender >= 20000)) { lastTimedRender = ui.now; render(); }
    } catch (err) { if (window.__daybreakShowError) window.__daybreakShowError(err); }
  }, 1000);
} catch (err) {
  if (window.__daybreakShowError) window.__daybreakShowError(err);
  else console.error(err);
}

// Service workers are useful for the deployed PWA, but they should never interfere
// with local development/testing on localhost.
if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:") && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then(reg => reg.update()).catch(() => {});
  });
}

# Story-battle art list (Choosing era)

**Status:** delivered and installed (v23.2): enemy-wolf, golem, crab, guardian, shadowwisps and bg-forest, ruins, coast, highlands. Chapter 073's `enemy-bramble-beast.png` and `bg-forest-road.webp` are installed too (v23.4). No placeholders remain.

The four new fights run on placeholder art. Replace each file with your own, **keeping the same filename**, and the game picks it up with no code change. Put enemy files in `battle-prototype/assets/`, same folder as `drake.png`.

## Enemies (PNG, transparent background, 512 x 512, centred, facing left toward San and Joel)
Match the existing `drake.png` / `wisp.png` style: painted, soft rim light, same palette family (purples, gold accents), no background, no text, creature fills about 85% of the canvas with a little margin at the bottom for the shadow.

| File | Chapter | What the comic page shows | Prompt notes |
| --- | --- | --- | --- |
| `enemy-wolf.png` | 012 Beyond the Gates | A grey-violet shadow wolf with amber glowing eyes, prowling low, faint lilac mist around its fur. Small and lean (first fight). | side view, crouched to pounce, facing left |
| `enemy-golem.png` | 025 Guardian of the Ruins | A large rocky golem made of purple-grey stone slabs with gold edge lines and moss, with a glowing **green crystal** set in the chest (the story says the crystal is its source of power). | front three-quarter view, big fists, crystal clearly visible |
| `enemy-crab.png` | 029 Coastal Expedition | A giant teal-and-coral sea crab with barnacles, big claws raised, water streaming off it. | front view, claws raised, shallow sea splash at the feet |
| `enemy-guardian.png` | 036 The Mountain Guardian | An ancient stone guardian covered in glowing **gold runes** on a weathered stone body, overgrown with moss and small pink flowers, golden eyes. | front view, huge arch-like shoulders, one fist lifted |

### Added for chapter 054
| `enemy-shadowwisps.png` | 054 The Northern Road | Three dark-violet flame-like wisps with glowing yellow-white eyes, drifting together over a forest road (they look like the crystal wisps but darker and shadowy). | three wisps grouped, facing left |
| `enemy-bramble-beast.png` | 073 The Guardian's Resolve | A large bramble-and-stone beast: mossy angular grey stone plates, thorny vines wrapped around it, glowing **violet** eyes, small purple flowers. The comic shows smaller companion beasts behind it (not needed as separate art). | side/three-quarter view, snarling, facing left |

## Backgrounds (WebP, 1280 x 720, landscape, no characters)
Keep the lower third calm and low-contrast (San and Joel stand there). Match `bg-mountain.webp` and `bg-cavern.webp` in style.

| File | Chapter | Scene |
| --- | --- | --- |
| `bg-forest.webp` | 012 | Sunlit forest trail with ferns, purple wisteria flowers and a distant glimpse of the academy gates and city on a hill. |
| `bg-ruins.webp` | 025 | Overgrown ancient ruins by a lake: broken arches, a domed crescent-moon structure in the distance, wisteria, blue sky. |
| `bg-coast.webp` | 029 | Coastal fishing village dock with wooden pier, crates and nets, boats on blue water, rocky headland. |
| `bg-highlands.webp` | 036 | Flowered highland with a ring of standing stones and an arch, waterfalls and misty green cliffs, soft sunset light. |

## Optional later (not built)
- Attack poses or hit frames for enemies (currently they lunge and flash).
- Choosing-era outfits for San and Joel (lilac capelet and burgundy cloak are used now).

Current placeholders: flat dark silhouettes with glowing eyes, and plain gradient backgrounds. The fights are fully playable with them.

| `bg-forest-road.webp` | 073 | A woodland supply road under wisteria and big trees, soft purple light, a few covered wagons optional in the distance. |

The 054 fight reuses `bg-forest.webp` (a forest road with wisteria would suit it).

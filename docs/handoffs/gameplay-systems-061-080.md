# Aurelune Journey — Gameplay Systems 061–080

Implementation handoff for Claude Code / Cirrus. Design brief, not an already implemented patch.

## Purpose

Complete the family, administration, earned kingship and marriage systems introduced by the comics through Chapter 080. Extend the existing Kingdom of Aurelune hub instead of creating a second kingdom-management engine. Preserve all chapter art and the current Read Chapter → objective/purpose modal → Continue flow.

## Repository baseline

Reviewed `peishan/Legends-daybreak-quest`, main, commit `e75cb8c38ee833d2fcb9aee9660bf6b99136cd30`. Recheck HEAD and current tests before implementation.

- `js/chapters.js`: 061–070 are present, initially story-only (100 gold / 50 XP each, no trial); 071–080 need installation. Royal appointments and flags are already handled by the existing Royal Records sync.
- `js/commissions.js`: realm treasury, ledger, four kingdom statistics, Joel's merits, commissions, petitions, decrees, projects and milestone registry already exist.
- `js/journey.js`, `battle-prototype/battles.js`: existing story battle engine, chapter trial support and one-time win state; keep practice replays reward-free.
- Joy's Imperial Advisor appointment is registered at 070. Existing reunion, equalKing and alliances milestone entries are not yet linked to chapter unlocks. Do not enable alliances prematurely.
- Personal gold and Royal Treasury are separate. Personal contributions are one-way; the royal treasury is not a household wallet.
- `auJoelMeritsReady()` already uses the 100-merit recognition threshold. Reuse it rather than creating a parallel merit system; balance playthrough before adjusting existing values.
- Royal titles derive from the most recent applicable appointment, not from equippable achievement titles. Existing records are historical and must remain visible.

## 1. Family and Correspondence

Unlock with 064. Add a compact Family & Correspondence section within the existing kingdom interface. Implement as game-fiction mail, not a real-world messaging service.

| Chapter | System / story |
|---|---|
| 061–063 | Preserve existing comic narrative and rewards; no additional mechanics without a story requirement. |
| 064 | Magical letters and moving pictures from family. First entries scripted; read/reopen archived correspondence. |
| 065 | Joel can request contact with his daughter through Mama. A request is not a guarantee of a reply. |
| 066 | Courier gifts: a small personal gift can be sent to Klyde. |
| 067 | Voluntary household savings goal; postpone the expensive collapsible bathtub. |
| 068 | Mutual independence between the couple and extended family. No new obligation or dependence metric. |
| 069 | Story recognition; no artificial trial. |
| 070 | Imperial Advisor appointment and administrative inbox. |

Implementation:
- Correspondence entries have stable IDs, sender, chapter unlock, read state, text and optional story artwork. Unread indicators are useful. Existing comic art stands in for magical moving pictures initially; no requirement for animation.
- Distinguish a contact request, a sent letter and a confirmed reply. Do not manufacture off-panel family responses unless scripted.
- Provide optional gifts using personal gold only. Show price and explicit confirmation; reject purchases without funds. Track pending/posted/in transit/delivered only as appropriate for the story. A courier receipt must not award repeatedly or create a gold/XP farming loop.
- Savings goal: player can earmark, adjust or defer a household purchase with personal funds. No automatic purchase or deduction on chapter claim; any reserved amount must still belong to the player's balance and cannot be counted twice. Prefer a simple savings target indicator for MVP rather than introducing banking.
- Gifts, contact and savings must never be compulsory daily tasks. No relationship decay, forced upkeep, compulsory remittances, dependency meter or guilt penalties.
- Mama, San's parents and family remain in their own homes. Future visits may be permitted both ways; no permanent relocation and no explanation of the distinct reasons until the author establishes them. San is never forced to contact her sons. No mandatory reconciliation or contact.
- Keep real-world lifestyle/financial tracking out of the game. These are fictional game-gold and story systems.

## 2. Imperial Advisor — Joy

Unlock the Advisor Inbox when Chapter 070 is completed, reusing the `AU_APPOINTMENTS` Royal Records entry.

- Joy remains in Aurelune during San and Joel's travels. She handles routine administration, officials, petitions, supplies and courier coordination, not sovereign authority.
- Routine reports are read-only; matters requiring royal decisions arrive by magical correspondence. The same inbox is reachable from the Kingdom hub during expeditions so the player does not have to return physically to Aurelune.
- Reuse existing projects, decrees, petitions and commission actions wherever possible. A proposal links to an existing underlying action rather than maintaining duplicate queues or spending the treasury twice.
- Show the cost, affected kingdom stats, and any requirements before the player approves. Approve, defer or decline; deferring retains the pending item. Approval validates funds/requirements at the moment of commitment. Every accepted transaction is idempotent.
- Confidential petitions remain confidential, not exposed in public reports. Do not automatically publish personal details.
- Before 079, San remains Queen and primary sovereign approver. Joel has Guardian responsibilities, particularly defence/security. Joy is not a substitute monarch.
- After 079, San and Joel have equal sovereign authority. Suggested role specialisation: San focuses on civil administration and welfare, Joel on defence and security, while major joint projects/diplomatic decisions can be joint approvals. Do not make every ordinary action require duplicate clicks; both characters are controlled by the same player.
- Keep early content available whether or not the wedding or kingship progression is completed.

## 3. Guard duty and Joel's earned recognition

| Chapter | Recommended objective |
|---|---|
| 071 | Complete the guard-training story; optionally reuse an existing relevant commission/training action if the approved comic requires it. Do not add a mandatory real-time Focus timer. |
| 072 | Bramble-beast threat is introduced; story setup. |
| 073 | Win the scripted bramble-beast encounter. |
| 074 | Record the recognition Joel earned through his service. Use the existing merit system. |

- The Bramble Beast battle is the only new mandatory fight proposed in this arc. Reuse `AU_BATTLES`, chapter battle/trial wiring, `auBattleWon(id)`, and the existing mounted battle host. One-time win triggers the objective; repeat attempts/practice cannot duplicate merits, realm rewards or claim XP.
- Party: San and Joel. Keep existing Together! combined magic available before the wedding. Soel is a noncombatant familiar; retain existing Luck/to-hit effect, no extra combat slot.
- Comic depicts a larger bramble-stone beast and smaller companions. Use a representative encounter entity/pack with existing engine; don't create a new multi-enemy engine solely for this scene. The creatures are driven away, not killed.
- Create original art if needed: transparent 512×512 left-facing bramble beast (`enemy-bramble-beast.png`), 1280×720 woodland road background (`bg-forest-road.webp`), using current asset conventions. Mossy angular stone plates, thorny vines, violet eyes, purple flowers. Check actual engine path/format before integration.
- First victory may grant a one-time merit and realm reward through existing `AU_BATTLE_REALM`/equivalent pattern. Exact values are balancing decisions, not locked canon.
- At 074, show Joel's service recognition in records and optionally show progress toward earned kingship. Existing 100-merit requirement is the baseline. Avoid an unexpectedly long grind: test normal commission/story progression and propose a threshold/reward rebalance if needed. Do not silently change it.
- Recognition is independent from marriage; wedding is not itself merit. Title progression should reflect both personal achievement and the required royal ceremony.

## 4. Marriage and royal appointments

| Chapter | Trigger and effect |
|---|---|
| 075 | Letter from higher authorities. A royal marriage proposal; no celestial reveal. |
| 076 | Joel openly shares his almost-marriage story. Story-only. He was never married; San's earlier vows were already dissolved at 058. |
| 077 | Mutual choice to proceed. Persist choice before allowing the acceptance-path comic to be read. |
| 078 | Wedding, once the choice is to proceed and prior vow dissolution is confirmed. Record marriage and Joel as Queen's Consort. |
| 079 | Recognise Joel as equal King only after the wedding and the existing earned merit requirement are met. |
| 080 | First morning together; story-only. Future affectionate names: Darling / Mahal (love). |

Choice:
- Before opening the confirmed acceptance scene at 077, show a choice to Proceed or Decide Later. Use story context after 076; don't force the player to see contradictory dialogue.
- The choice belongs to both characters. Persist it across reloads. A deferred decision is reopenable through one Royal Household/Records entry without replaying earlier chapters; only marriage-dependent story/advanced royal development waits. Existing ordinary commissions, expeditions, advisor inbox, family mail and kingdom projects still function. There is no punitive decay, forced countdown, gold fine or real-time day requirement.
- Do not introduce a renewed divorce task or arrange mandatory contact with San's former partner. Reuse `state.royal.flags.vowsDissolved` from the existing 058 story.
- Link new marriage and consort records to 078; retain Guardian appointment history. Link the equal-sovereign milestone and King appointment to 079, not the wedding. Model supersession with the existing appointment framework so the active title changes correctly. Keep the Queen's title intact.
- No automatic claim of King solely from marrying, holding a ceremonial crown, or spending gold.
- Unlock appropriate advanced joint-authority commissions/projects at equal kingship. Actual catalogue/costs can be added by later story where established; don't fabricate alliance mechanics early.
- No new wedding combat bonus, romance currency, relationship grind or explicit intimacy system. Existing combined combat remains unchanged. Later intimacy and any additional powers remain story-led.
- Coronation attire is ceremonial. San and Joel retain ordinary/adventuring attire in their usual gameplay.

## 5. State and interface

Prefer small additive extensions to the existing state/migration. Suggested data (adapt naming to repository):
- A correspondence store: stable IDs, read flags, optional scripted replies/requests, gift transactions.
- A household savings target (if implemented), not a duplicate currency.
- Advisor proposal IDs with status and references to existing action IDs.
- A persisted marriage decision, wedding/consort record and equal-King appointment using existing Royal Records flags and appointment sync, not a second standalone relationship system.
- Battle first-win state already exists; reuse it.
- Continue using existing realm stats, treasury ledger, project and petition state, and merits.

Within the Kingdom hub, favour a small set of expandable sections: Family & Correspondence, Advisor Inbox, Royal Household (choice/savings when relevant), existing Royal Records. Reuse existing UI styles and mobile layout. Do not duplicate navigational destinations or show locked spoilers.

Migration:
- Preserve legacy saves, bases, rewards and story completion. Initialise added state only when absent.
- For saves that already cleared 064–070, unlock corresponding sections retroactively. Do not replay completed chapters, grant rewards again, or duplicate advisor appointment.
- Derive fixed milestones from completed chapter/appointment state where possible. Set stable flags only when appropriate. Save migration and sync must be idempotent.
- If ordering conflict is found between deployed chapter text and this brief, retain user-approved comic/narrative and update the implementation plan.

## 6. Suggested build order

1. Recheck current repository; install approved 071–080 chapter art and text with reward/claim data and existing reader navigation.
2. Implement 064–068 Family & Correspondence, gift, savings and optional choice flows. Retroactive unlock test.
3. Implement 070 Advisor Inbox and reuse real kingdom transactions. No duplicate state or authority.
4. Integrate 073 battle and 074 recognition; test one-time rewards and existing merit gate.
5. Implement the 077 decision gate, 078 marriage/consort, 079 earned equal King, and 080 story-only objective. Wire equalKing milestone; do not set alliances yet.
6. Playtest using both existing progressed save and new save, then review balancing and mobile layout before deploying.

## 7. Acceptance tests

- Existing 001–070 progression and saved rewards continue to work; all existing tests pass.
- Clearing 064–070 opens correct menus; migrating an old completed save opens them without new rewards or duplicate records.
- Reading an archived letter or reopening a request does not create a duplicate event. A contact request does not automatically fabricate a family reply.
- A purchased gift spends only personal gold once; an insufficient-funds attempt leaves all state unchanged; treasure and ledger are unaffected. No forced gifts or contact.
- Postponing the bathtub makes no payment. Savings goal changes cannot mint money.
- Advisor inbox works away from the capital. A deferred proposal stays pending, a rejected one does not debit funds, and approval applies the actual project/decree/petition exactly once. Confidential data stays private.
- 073 victory completes objective once, remains credited after reload, and cannot farm rewards via practice. Battle presentation does not restart on ordinary app render. The beasts' retreat matches the comic.
- 074 recognition does not grant King; existing 100-merit threshold can be checked without corrupting merits or requiring unrelated grind.
- Decide Later leaves 077+ marriage-dependent path pending with no punishment. Proceed after reload opens the correct comic. It cannot accidentally allow wedding with unfinished dissolution. Confirm the existing 058 flag is correctly synced.
- 078 gives consort record and leaves King locked until merits are met; 079 requires both wedding and merit; once complete, both are equal sovereigns. Historical Guardian record remains. No repeated claim awards.
- 080 is story-only; neither 078 nor 080 creates a mandatory romance action or relationship statistic.
- Test normal Chapter Read → purpose → Continue, focus state, navigation, saving/loading, small-screen menus, no dead ends when declining an optional action.

## Deferred / not in this implementation

- Exact new prices, merit reward amounts and any merit threshold adjustment require balancing review.
- Detailed advanced royal project catalogue, inter-kingdom travel/reunions as story unlocks, alliances/diplomacy, celestial authorities, Fate Mirror and future arrivals stay reserved for later arcs.
- Actual animated magical pictures may be implemented later. Static story art is sufficient for the initial mail reader.
- Parents may eventually visit but do not relocate; no new party members or introductions solely to fill mechanics.
- No new systems solely for Lewis's relationship ambiguity, and no premature celestial explanation.

No repository changes or deployment are included in this document.

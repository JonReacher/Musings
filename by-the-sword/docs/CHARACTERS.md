# By The Sword character roster

**100 potential customers in 12 towns.** The [character data](CHARACTERS.json) contains their voices, purchase details, portrait cues, contacts and script references. This is a design draft against `453b41f`. The playable customer book still contains 15 people.

| Current role | Count | What exists today |
| --- | ---: | --- |
| Repeat buyer | 15 | [Customers](../customers.ts) already supplies all three requests, the base purse, craft focus and three fixed contacts. |
| Career patron | 4 | Roan, Enid, the Royal Steward and Edric issue [letters](../career.ts). Their addresses supply their home regions. Their personal requests are proposals. |
| Career fighter | 4 | [Two fights](../commission-fights.ts) name or describe these fighters. None buys directly in the current customer book. |
| Demo client | 8 | The [separate demo](../encounters/commissions.js) gives each a commission. Its rewards and outcomes stay there. |
| Demo opponent | 6 | Six additional opponents appear only there. Sir Beran and Will Fen already count as career fighters. |
| Design only | 1 | The [Outlaw King](GAME_DESIGN.md#meeting-someone) has no live buyer script. Hroth is a working name. |
| Proposed | 62 | New people, including Earl the Peasant and Markus the King of Thornburh. |

Only the first five groups have scripts. The 100 slots follow the [customer design](GAME_DESIGN.md#customers-and-introductions). The Master Blacksmith, Mira, Aldwin, Hild, Godric, Edith, Leofric and Eadric the heir retain their separate workshop roles. The patrol scout and other witnesses keep their existing lines.

## Reading the roster

Each row shows a proposed display title, home town and three possible purchases. The JSON keeps the exact script label in `scriptName`. Where the game is silent, names, homes, affiliations, authority, casting and portrait cues are suggestions. The display name can change independently of the saved ID.

In the proposed expansion, draw A or B first, then use the other and C. After that, change a fitting using actual purchase history. A player can sell suitable stock, decline or take other work. Each order is for a new item. A copy has its own number. Use the original item's history for repairs and resales. The named letters, gift preferences, set terms and village lots remain separate.

For example, Earl first needs a straight knife to open grain sacks. On another visit a blister makes him ask for a short guard. When his son gets a strip of land, he asks for a flax grip the boy can spot in the furrows. Markus wants the stepped pommel of his father’s seal, a brown standard for his road wardens and a ten-fluted guild mace. Neither customer requires moving the workshop.

## Farm and woodland (12)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Alda the Eel Catcher | Proposed | Dunstanmere | Dagger (curved blade) | Axe (compact head) | Dagger (flax grip) |
| Brida the Swineherd | Proposed | Oakhaven | Polearm (winged head) | Dagger (curved blade) | Axe (compact head) |
| Earl the Peasant | Proposed | Acworth | Dagger (straight blade) | Dagger (short guard) | Dagger (flax grip) |
| Fara the Reed Cutter | Proposed | Bastards Haven | Dagger (curved blade) | Axe (compact head) | Dagger (stepped pommel) |
| Frida the Goose Girl | Proposed | Brackenford | Dagger (straight blade) | Dagger (short guard) | Dagger (flax grip) |
| Gervase the Kennel Master | Proposed | Ashwold Keep | Polearm (winged head) | Dagger (short guard) | Axe (chestnut binding) |
| Ida the Orchard Keeper | Proposed | Ashwold Keep | Dagger (straight blade) | Axe (compact head) | Dagger (curved blade) |
| Maud the Falconer | Proposed | Ashwold Keep | Dagger (short guard) | Dagger (curved blade) | Axe (flax binding) |
| Tilly the Honey Seller | Proposed | Oakhaven | Dagger (straight blade) | Dagger (curved blade) | Dagger (flax grip) |
| Ulf the Drover | Repeat buyer | Wulfhamstead | Axe (twin head) | Dagger (plain guard) | Axe (flax binding) |
| Wynfrith the Shepherdess | Proposed | Wulfhamstead | Dagger (curved blade) | Axe (compact head) | Dagger (plain guard) |
| Wynneth the Smallholder | Proposed | Stanburh | Dagger (curved blade) | Axe (compact head) | Dagger (chestnut grip) |

## Craft and labour (21)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Adam Cooper the Barrel Maker | Demo client | Oakhaven | Sword (straight blade) | Axe (compact head) | Dagger (curved blade) |
| Aldhelm the Castle Builder | Proposed | Thorncastel | Axe (twin head) | Mace (shaft with 2 bands) | Dagger (straight blade) |
| Bess the Laundress | Proposed | Thorncastel | Dagger (short guard) | Dagger (straight blade) | Dagger (stepped pommel) |
| Candida the Bell Founder | Proposed | Thornburh | Axe (twin head) | Dagger (straight blade) | Mace (crown with 5 flutes) |
| Cenric the Shipwright | Repeat buyer | Hrafnaburh | Axe (twin head) | Axe (chestnut binding) | Axe (compact head) |
| Damon the Musician | Proposed | Dunstanmere | Dagger (short guard) | Dagger (straight blade) | Dagger (plain pommel) |
| Dunstan the Wheelwright | Proposed | Oakhaven | Axe (compact head) | Dagger (straight blade) | Axe (twin head) |
| Elsin the Chronicler | Proposed | Eorlstan | Dagger (straight blade) | Dagger (flax grip) | Dagger (curved blade) |
| Fenna the Tanner | Proposed | Thorncastel | Dagger (curved blade) | Axe (shaft with 2 bands) | Dagger (chestnut grip) |
| Letta the Midwife | Proposed | Ashwold Keep | Dagger (straight blade) | Dagger (flax grip) | Dagger (plain pommel) |
| Mildred the Bookbinder | Proposed | Thornburh | Dagger (straight blade) | Dagger (curved blade) | Dagger (chestnut grip) |
| Osric the Village Carpenter | Repeat buyer | Acworth | Dagger (straight blade) | Dagger (short guard) | Dagger (flax grip) |
| Othen the Dyer | Proposed | Wulfhamstead | Dagger (straight blade) | Dagger (chestnut grip) | Axe (twin head) |
| Piers the Mason | Proposed | Stanburh | Axe (compact head) | Dagger (straight blade) | Axe (flax binding) |
| Roan the Guildmaster | Career patron | Thornburh | Sword (straight blade) | Mace (crown with 10 flutes) | Sword (plain pommel) |
| Sæwyn the Sailmaker | Repeat buyer | Hrafnaburh | Dagger (curved blade) | Dagger (straight blade) | Dagger (stepped pommel) |
| Salome the Stone Carver | Proposed | Stanburh | Dagger (straight blade) | Axe (compact head) | Dagger (curved blade) |
| Sigurd the Boat Builder | Proposed | Dunstanmere | Axe (twin head) | Dagger (straight blade) | Axe (chestnut binding) |
| Tova the Net Mender | Proposed | Hrafnaburh | Dagger (curved blade) | Dagger (flax grip) | Dagger (stepped pommel) |
| Wade the Lime Burner | Proposed | Stanburh | Axe (twin head) | Dagger (flax grip) | Axe (shaft with 2 bands) |
| Wyn the Weaver | Repeat buyer | Wulfhamstead | Dagger (curved blade) | Dagger (flax grip) | Dagger (short guard) |

## Trade and travel (16)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Aldith the Collector | Repeat buyer | Wulfhamstead | Dagger (stepped pommel) | Sword (plain guard) | Sword (stepped pommel) |
| Alys the Barge Owner | Proposed | Brackenford | Axe (twin head) | Polearm (winged head) | Sword (chestnut grip) |
| Bea the Innkeeper | Proposed | Brackenford | Dagger (curved blade) | Mace (shaft with 2 bands) | Axe (compact head) |
| Edwin the Stablemaster | Repeat buyer | Acworth | Dagger (flax grip) | Dagger (plain pommel) | Dagger (curved blade) |
| Githa the Charcoal Seller | Proposed | Oakhaven | Dagger (short guard) | Axe (flax binding) | Mace (crown with 5 flutes) |
| Grim the Bog Iron Trader | Proposed | Bastards Haven | Axe (twin head) | Mace (shaft with 2 bands) | Polearm (winged head) |
| Linnet the Packhorse Dealer | Proposed | Wulfhamstead | Axe (flax binding) | Dagger (short guard) | Polearm (leaf head) |
| Matthias the Travelling Merchant | Repeat buyer | Acworth | Dagger (curved blade) | Axe (compact head) | Dagger (short guard) |
| Nell the Factor | Repeat buyer | Wulfhamstead | Dagger (curved blade) | Dagger (straight blade) | Dagger (flax grip) |
| Petra the Quarry Owner | Proposed | Stanburh | Axe (twin head) | Mace (crown with 5 flutes) | Polearm (leaf head) |
| Ralph Ward the Toll Farmer | Demo opponent | Brackenford | Sword (straight blade) | Dagger (plain pommel) | Polearm (chestnut banner) |
| Runa the Ferrywoman | Proposed | Bastards Haven | Axe (flax binding) | Polearm (winged head) | Dagger (straight blade) |
| Signe the Salt Merchant | Proposed | Hrafnaburh | Axe (compact head) | Dagger (straight blade) | Polearm (winged head) |
| Simon the Carter | Demo client | Brackenford | Mace (crown with 5 flutes) | Axe (twin head) | Dagger (short guard) |
| Wilmot the Post Rider | Proposed | Eorlstan | Dagger (curved blade) | Axe (compact head) | Mace (flax binding) |
| Wulfric the Iron Merchant | Repeat buyer | Hrafnaburh | Axe (compact head) | Dagger (straight blade) | Axe (flax binding) |

## Guard and levy (16)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Alf the Forester | Proposed | Oakhaven | Axe (twin head) | Polearm (leaf head) | Dagger (chestnut grip) |
| Baldric the Marshal | Proposed | Eorlstan | Polearm (leaf head) | Sword (plain guard) | Mace (crown with 10 flutes) |
| Beorn the Patrolman | Career fighter | Acworth | Sword (short guard) | Dagger (curved blade) | Sword (flax grip) |
| Bram the Beadle | Proposed | Thornburh | Mace (crown with 10 flutes) | Polearm (leaf head) | Dagger (short guard) |
| Eadmund the Lake Warden | Proposed | Dunstanmere | Polearm (winged head) | Mace (crown with 5 flutes) | Polearm (flax banner) |
| Garth the Bridge Guard | Proposed | Brackenford | Polearm (winged head) | Mace (flax binding) | Polearm (leaf head) |
| Gunn the Wall Guard | Proposed | Thorncastel | Polearm (leaf head) | Axe (compact head) | Polearm (flax banner) |
| Iven the Quartermaster | Repeat buyer | Acworth | Sword (straight blade) | Sword (flax grip) | Sword (short guard) |
| Keld the Customs Officer | Proposed | Hrafnaburh | Polearm (flax banner) | Mace (crown with 5 flutes) | Sword (short guard) |
| Leof the Watchman | Repeat buyer | Hrafnaburh | Sword (stepped pommel) | Sword (chestnut grip) | Sword (short guard) |
| Orm the Hill Scout | Proposed | Stanburh | Polearm (winged head) | Dagger (short guard) | Axe (chestnut binding) |
| Orman the Orchard Reeve | Proposed | Ashwold Keep | Polearm (leaf head) | Mace (flax binding) | Axe (compact head) |
| Osbert the Gate Sergeant | Proposed | Thornburh | Polearm (winged head) | Mace (shaft with 2 bands) | Sword (short guard) |
| Robert Pike the Bailiff | Demo opponent | Dunstanmere | Sword (straight blade) | Mace (crown with 10 flutes) | Polearm (leaf head) |
| Thea the Toll Keeper | Proposed | Stanburh | Mace (shaft with 2 bands) | Polearm (flax banner) | Dagger (curved blade) |
| Wystan the Retiring Captain | Career fighter | Acworth | Sword (straight blade) | Sword (short guard) | Dagger (plain pommel) |

## Knights and fighters (9)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Morgan the Mercenary | Proposed | Thorncastel | Mace (crown with 10 flutes) | Sword (flax grip) | Polearm (winged head) |
| Sir Aldred the Shield Breaker | Demo client | Eorlstan | Mace (crown with 5 flutes) | Mace (chestnut binding) | Sword (stepped pommel) |
| Sir Beran the Finalist | Career fighter | Dunstanmere | Sword (short guard) | Sword (straight blade) | Dagger (stepped pommel) |
| Sir Giles the Veteran | Demo opponent | Thornburh | Sword (flax grip) | Sword (straight blade) | Mace (chestnut binding) |
| Sir Hugh the Challenger | Demo client | Thornburh | Sword (plain guard) | Dagger (short guard) | Sword (plain pommel) |
| Sir Martin the Tilt Rider | Demo opponent | Stanburh | Sword (straight blade) | Polearm (chestnut banner) | Sword (plain pommel) |
| Sir Oswin the Long Arm | Demo client | Thorncastel | Sword (straight blade) | Polearm (winged head) | Sword (plain guard) |
| Sir Reynold the Sheriff | Demo opponent | Ashwold Keep | Sword (plain guard) | Polearm (winged head) | Sword (chestnut grip) |
| Sir Tobin the Feinter | Demo client | Dunstanmere | Sword (plain guard) | Sword (plain pommel) | Polearm (flax banner) |

## Outlaws and rebels (9)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Audrey the Horse Thief | Proposed | Brackenford | Dagger (curved blade) | Axe (compact head) | Dagger (plain pommel) |
| Hroth the Outlaw King | Design only | Bastards Haven | Sword (chestnut grip) | Polearm (leaf head) | Sword (plain guard) |
| Hugh the Red | Demo opponent | Bastards Haven | Mace (crown with 5 flutes) | Dagger (short guard) | Mace (flax binding) |
| Lark the Poacher | Proposed | Oakhaven | Dagger (chestnut grip) | Axe (compact head) | Dagger (short guard) |
| Ned Clay the Rebel | Demo client | Bastards Haven | Mace (crown with 5 flutes) | Axe (twin head) | Mace (chestnut binding) |
| Sable the Fen Runner | Proposed | Bastards Haven | Dagger (plain pommel) | Axe (compact head) | Dagger (flax grip) |
| Wat Miller the Renegade | Demo client | Bastards Haven | Sword (plain pommel) | Dagger (curved blade) | Sword (short guard) |
| Will Fen the Rebel | Career fighter | Bastards Haven | Mace (crown with 10 flutes) | Dagger (short guard) | Axe (compact head) |
| Wren the Outlaw | Repeat buyer | Acworth | Dagger (short guard) | Dagger (plain pommel) | Dagger (curved blade) |

## Court and household (12)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Adela the Ambassador | Proposed | Eorlstan | Sword (stepped pommel) | Dagger (chestnut grip) | Sword (short guard) |
| Æthel the Cupbearer | Proposed | Eorlstan | Dagger (short guard) | Dagger (plain pommel) | Axe (compact head) |
| Agnes the Household Steward | Repeat buyer | Acworth | Sword (stepped pommel) | Sword (plain guard) | Sword (straight blade) |
| Edric the King of Eorlstan | Career patron | Eorlstan | Sword (straight blade) | Sword (stepped pommel) | Mace (crown with 5 flutes) |
| Elflæd the Seal Keeper | Proposed | Thornburh | Dagger (straight blade) | Sword (plain guard) | Dagger (stepped pommel) |
| Enid the Lady of Ashwick | Career patron | Ashwold Keep | Sword (stepped pommel) | Dagger (curved blade) | Sword (straight blade) |
| Freyda the Castellan | Proposed | Thorncastel | Polearm (chestnut banner) | Sword (short guard) | Mace (crown with 10 flutes) |
| Hereward the Royal Steward | Career patron | Eorlstan | Sword (plain guard) | Polearm (flax banner) | Sword (chestnut grip) |
| Mara the Landowner | Repeat buyer | Acworth | Sword (chestnut grip) | Sword (short guard) | Sword (stepped pommel) |
| Markus the King of Thornburh | Proposed | Thornburh | Sword (stepped pommel) | Polearm (chestnut banner) | Mace (crown with 10 flutes) |
| Meriel the Lady of the Mere | Proposed | Dunstanmere | Sword (chestnut grip) | Polearm (leaf head) | Sword (stepped pommel) |
| Ysabel the Queen of Thorncastel | Proposed | Thorncastel | Sword (stepped pommel) | Mace (chestnut binding) | Sword (plain guard) |

## Church and charity (5)

| Character | Current role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Aedan the Lay Brother | Proposed | Brackenford | Axe (compact head) | Dagger (straight blade) | Mace (chestnut binding) |
| Cuthred the Almoner | Proposed | Eorlstan | Dagger (plain guard) | Axe (twin head) | Polearm (chestnut banner) |
| Ewan the Hermit | Proposed | Oakhaven | Dagger (plain pommel) | Dagger (straight blade) | Axe (compact head) |
| Guthlac the Road Priest | Proposed | Thorncastel | Dagger (plain pommel) | Polearm (leaf head) | Axe (flax binding) |
| Hereswith the Abbess | Proposed | Ashwold Keep | Axe (twin head) | Sword (plain guard) | Dagger (straight blade) |

## Script and art constraints

- **River Gate.** Keep Osric’s mill warning tied to the paid apprentice knife. Keep Edwin’s four training shoes separate from his later 24. Matthias buys three fair daggers. Agnes orders a Swept guard for her lord. Preserve their [village checks](../shift.ts) alongside the repeat requests.
- **Last Crossing.** Lady Mara gives her retiring brother a sword. Wystan is a proposed name. The favoured fittings are straight blade, plain guard, chestnut grip and plain pommel. Keep the counterattack preference and either Marl Ford result against Sir Beran. The gift checks hammer, while personal orders use quench.
- **First Light.** Iven favours reach with a straight blade, short guard, flax grip and stepped pommel. Fit affects referrals. The sword faces Will Fen’s mace. Offer Beorn, the proposed patrolman, work only after confirmed survival. If he falls, the scout reports it. [Second Watch](../patrol.ts) matches the actual blade on either branch. Keep Tide Line separate. Replaying a fight never pays again.
- **Discretion and trade.** Wren must see a dagger, keeps sales private by default and never makes referrals. Preserve her rivalry with Mara. Keep Wulfric’s supplier introduction via Wren or Nell independent of customer access. Aldith’s ID stays `collector`. Preserve her [matching guards and Iven’s weight tolerance](../set-trade.ts).
- **Court.** Nell can introduce Ashwick and Roan can introduce Highcourt. Keep the existing letter gates. Ordinary purchases cannot grant court access. For a fresh royal invitation preserve three distinct excellent briefs, 15 guild points and a qualifying outside referral with trust 4 and standing 6. Keep earned access on earlier saves. Hereward is a working name for the Royal Steward. King Edric remains at Highcourt in Eorlstan.
- **Crowns.** Use the [atlas](../atlas/roads.ts) spelling Thornburh. Markus rules a separate starting realm. No one starts as High King or receives [Excalibur](SPECIAL_SWORDS.md) by rank alone. Keep Bastards Haven as the seat of independent Bastards Reach. Seasonal changes preserve town keys and past sales.
- **Casting.** Follow [Roles in early England](GAME_DESIGN.md#roles-in-early-england). Captains are men. The buyer can speak for a household, guard or guild when the position warrants it. Keep Iven’s mail collar, Mara’s letter, Nell’s scales, Wren’s torn green cloak and Wulfric’s two bars. His gaze meets the player. Use the approved style and vary the others’ gaze. Aldred’s squire Edwin and the stablemaster have separate roles. Wat’s brother Ned has no confirmed link to Ned Clay.

## Before enabling the expansion

1. **Test one order from each family.** The 300 requests use [existing parts](../partNames.ts), with type and slot indexed from zero and part IDs from one. All use Tier I variants 1 or 6. Smithing opens daggers at 10, swords at 12, axes at 30, maces at 50 and polearms at 70. Keep early customers available. A base purse varies by up to 20% per seed. Balance the proposed purses in play.
2. **Check the second purchase first.** In [differentDetail](../customer-trade.ts), matching slot 2 on the first sale can select slot 3 on a mace or polearm. Both have only slots 0 through 2. Choose another valid slot and test a prior matching binding or banner. Keep all four slots for swords and daggers. Demo flange counts and wheel pommels remain demo specifications.
3. **Keep save history.** [validNetwork](../customers.ts) currently expects 15. Version new worlds separately. Preserve the original first draws, existing contacts, order terms, ownership, debts and reports. Add six proposed district IDs only after checking regional standing, travel, gift and cargo paths. No new trade counter or courier route follows from a home address.
4. **Draw one fourth contact.** Keep both neighbours and the work or story tie. For expanded new worlds, use a separate seeded draw from each pair of distant options. Never redraw a saved relationship. The 512 sample graphs reached all 100 from Osric, Nell and Cenric independently with no outgoing edges from Wren or Beorn. This measures connectivity only. Test actual introductions, access, deaths, refusals, saturation, world 22 and the [replayability comparisons](GAME_DESIGN.md#replayability-tests) before release.

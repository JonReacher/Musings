# By The Sword character roster

**150 customers in 12 towns.** Both [opening choices](../README.md#starting-a-career) create the same [customer book](../README.md#customers-across-twelve-towns). The [profile data](CHARACTERS.json) supplies three needs per buyer, their home, purse, work preferences, contacts and base lines. See [customer access](#customer-access) for how to meet people and earn repeat work.

The source roles below record where each character appeared at revision `453b41f`. “Proposed” identifies people created for the roster. All seven groups can buy from independent smiths and apprentices.

| Source role | Count | Earlier appearance |
| --- | ---: | --- |
| Repeat buyer | 15 | The original three districts in [Customers](../customers.ts). |
| Career patron | 4 | Roan, Enid, the Royal Steward and Edric issue [letters](../career.ts). |
| Career fighter | 4 | [Two fights](../commission-fights.ts) name or describe these fighters. |
| Demo client | 8 | The [separate demo](../encounters/commissions.js) gives each a commission. Its rewards and outcomes stay there. |
| Demo opponent | 6 | Six additional opponents from the demo. Sir Beran and Will Fen already count as career fighters. |
| Design only | 1 | The [Outlaw King](GAME_DESIGN.md#meeting-someone). Hroth was a working name. |
| Proposed | 112 | New people, including Earl the Peasant and Markus the King of Thornburh. |

The 150 slots follow the [customer design](GAME_DESIGN.md#customers-and-introductions). The Master Blacksmith, Mira, Aldwin, Hild, Godric, Edith, Leofric and Eadric the heir retain their separate workshop roles. The patrol scout and other witnesses keep their existing lines.

## The 50 additions

| New customers | People | Swords | Polearms | Maces | Axes | Daggers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Knights](#new-knights) | 20 | 23 | 13 | 9 | 7 | 8 |
| [Professional fighters](#new-professional-fighters) | 10 | 10 | 3 | 6 | 5 | 6 |
| [Outlaws](#new-outlaws) | 20 | 12 | 12 | 12 | 12 | 12 |
| **Total** | 50 | 45 | 28 | 27 | 24 | 26 |

Each new outlaw requests three different weapon types. All ten possible trios occur twice. Torvald the Toll King wants a mace to count his tolls, a polearm to fly his banner and a sword to mark his rank. Tansy the Inn Thief orders a mace for her partner, a dagger for herself and an axe for the gang’s store.

## Reading the roster

Each row shows a display title, home town and three possible purchases. The book uses `scriptName` where present. The display name can change independently of the saved ID. See the [portrait index](#buyer-portraits) for the characters with artwork.

Draw A or B first, then use the other and C. After that, change a fitting using actual purchase history. A player can sell suitable stock, decline or take other work. Each order is for a new item. A copy has its own number. Use the original item's history for repairs and resales. The named letters, gift preferences, set terms and village lots remain separate.

For example, Earl may need a straight knife to open grain sacks. On another visit a blister makes him ask for a short guard. When his son gets a strip of land, he asks for a flax grip the boy can spot in the furrows. Markus wants the stepped pommel of his father’s seal, a brown standard for his road wardens and a ten-fluted guild mace. Neither customer requires moving the workshop.

## Buyer portraits

In **Commissions → Customers**, all 150 buyers have portraits. Browse the [full sheets](portrait-sheets/README.md) or select a name below for the individual game portrait. [Sheet 10](portrait-sheets/Sheet-10.png) shows [Iven](../textures/portraits/iven.webp), [Lady Mara](../textures/portraits/mara.webp), [Nell](../textures/portraits/nell.webp), [Wren](../textures/portraits/wren.webp) and [Wulfric](../textures/portraits/wulfric.webp) with the master blacksmith. Sheets 1–9 below read left to right, six across.

| No. | Sheet 1 | Occupation | Sheet 2 | Occupation |
| --- | --- | --- | --- | --- |
| 01 | [Earl](../textures/portraits/earl.webp) | Peasant | [Cenric](../textures/portraits/cenric.webp) | Shipwright |
| 02 | [Markus](../textures/portraits/markus.webp) | King of Thornburh | [Maud](../textures/portraits/maud.webp) | Falconer |
| 03 | [Alda](../textures/portraits/alda.webp) | Eel Catcher | [Edric](../textures/portraits/edric.webp) | King of Eorlstan |
| 04 | [Sir Beran](../textures/portraits/beran.webp) | Tournament Finalist | [Githa](../textures/portraits/githa.webp) | Charcoal Seller |
| 05 | [Wyn](../textures/portraits/wyn.webp) | Weaver | [Leof](../textures/portraits/leof.webp) | Harbour Watchman |
| 06 | [Hroth](../textures/portraits/hroth.webp) | Outlaw King | [Aldith](../textures/portraits/collector.webp) | Collector |
| 07 | [Osric](../textures/portraits/osric.webp) | Village Carpenter | [Wystan](../textures/portraits/wystan.webp) | Retiring Guard Captain |
| 08 | [Enid](../textures/portraits/enid.webp) | Lady of Ashwick | [Wynfrith](../textures/portraits/wynfrith.webp) | Shepherdess |
| 09 | [Edwin](../textures/portraits/edwin.webp) | Stablemaster | [Damon](../textures/portraits/damon.webp) | Musician |
| 10 | [Hereswith](../textures/portraits/abbess.webp) | Abbess | [Ysabel](../textures/portraits/ysabel.webp) | Queen of Thorncastel |
| 11 | [Roan](../textures/portraits/roan.webp) | Guildmaster | [Jory](../textures/portraits/jory.webp) | Prize Fighter |
| 12 | [Sæwyn](../textures/portraits/saewyn.webp) | Sailmaker | [Runa](../textures/portraits/runa.webp) | Ferrywoman |
| 13 | [Agnes](../textures/portraits/agnes.webp) | Household Steward | [Will Fen](../textures/portraits/will.webp) | Rebel |
| 14 | [Ulf](../textures/portraits/ulf.webp) | Drover | [Adela](../textures/portraits/adela.webp) | Ambassador |
| 15 | [Thea](../textures/portraits/thea.webp) | Toll Keeper | [Ewan](../textures/portraits/ewan.webp) | Hermit |
| 16 | [Matthias](../textures/portraits/matthias.webp) | Travelling Merchant | [Tansy](../textures/portraits/tansy.webp) | Inn Thief |
| 17 | [Sable](../textures/portraits/sable.webp) | Fen Runner | [Hereward](../textures/portraits/steward.webp) | Royal Steward |
| 18 | [Beorn](../textures/portraits/beorn.webp) | Patrolman | [Grim](../textures/portraits/grim.webp) | Bog Iron Trader |

| Sheet | Top row | Middle row | Bottom row |
| --- | --- | --- | --- |
| 3 | [Gervase the Kennel Master](../textures/portraits/gervase.webp) · [Fara the Reed Cutter](../textures/portraits/fara.webp) · [Cuthred the Almoner](../textures/portraits/cuthred.webp) · [Wulf the Wolf Hunter](../textures/portraits/wulf.webp) · [Alf the Forester](../textures/portraits/alf.webp) · [Candida the Bell Founder](../textures/portraits/candida.webp) | [Sir Oger of the East Tower](../textures/portraits/oger.webp) · [Rusk the False Beadle](../textures/portraits/rusk.webp) · [Sir Tobin the Feinter](../textures/portraits/tobin.webp) · [Alys the Barge Owner](../textures/portraits/alys.webp) · [Piers the Mason](../textures/portraits/piers.webp) · [Sir Ulfstan the Grey](../textures/portraits/ulfstan.webp) | [Sir Aldred the Shield Breaker](../textures/portraits/aldred.webp) · [Lark the Poacher](../textures/portraits/lark.webp) · [Keld the Customs Officer](../textures/portraits/keld.webp) · [Halvar the Wharf Wolf](../textures/portraits/halvar.webp) · [Sir Anselm the Oath Witness](../textures/portraits/anselm.webp) · [Stig the Ring Champion](../textures/portraits/stig.webp) |
| 4 | [Adam Cooper the Barrel Maker](../textures/portraits/adam.webp) · [Frida the Goose Girl](../textures/portraits/frida.webp) · [Guthlac the Road Priest](../textures/portraits/guthlac.webp) · [Cadan the Shield Wrestler](../textures/portraits/cadan.webp) · [Baldric the Marshal](../textures/portraits/baldric.webp) · [Fenna the Tanner](../textures/portraits/fenna.webp) | [Sir Swithin the Queen’s Shield](../textures/portraits/swithin.webp) · [Vane the Deserter](../textures/portraits/vane.webp) · [Hugh the Red](../textures/portraits/hughred.webp) · [Bea the Innkeeper](../textures/portraits/bea.webp) · [Sigurd the Boat Builder](../textures/portraits/sigurd.webp) · [Sir Lucan of the Quarry](../textures/portraits/lucan.webp) | [Sir Giles the Veteran](../textures/portraits/giles.webp) · [Elflæd the Seal Keeper](../textures/portraits/elflaed.webp) · [Orm the Hill Scout](../textures/portraits/orm.webp) · [Goran the Wool Raider](../textures/portraits/goran.webp) · [Sir Perrin the King’s Courier](../textures/portraits/perrin.webp) · [Brand the Exile](../textures/portraits/brand.webp) |
| 5 | [Aldhelm the Castle Builder](../textures/portraits/aldhelm.webp) · [Ida the Orchard Keeper](../textures/portraits/ida.webp) · [Sir Aldous the Ferryman’s Son](../textures/portraits/aldous.webp) · [Rolf the Breach Fighter](../textures/portraits/rolf.webp) · [Bram the Beadle](../textures/portraits/bram.webp) · [Letta the Midwife](../textures/portraits/letta.webp) | [Sir Eirik the Keel Knight](../textures/portraits/eirik.webp) · [Moss the Deer Thief](../textures/portraits/moss.webp) · [Ned Clay the Rebel](../textures/portraits/ned.webp) · [Linnet the Packhorse Dealer](../textures/portraits/linnet.webp) · [Wade the Lime Burner](../textures/portraits/wade.webp) · [Sir Taran the Bridge Knight](../textures/portraits/taran.webp) | [Sir Hugh the Challenger](../textures/portraits/hugh.webp) · [Freyda the Castellan](../textures/portraits/freyda.webp) · [Orman the Orchard Reeve](../textures/portraits/orman.webp) · [Bryn the Charcoal Smuggler](../textures/portraits/bryn.webp) · [Sir Ansgar the Boar Knight](../textures/portraits/ansgar.webp) · [Veig the Marsh Raider](../textures/portraits/veig.webp) |
| 6 | [Dunstan the Wheelwright](../textures/portraits/dunstan.webp) · [Tilly the Honey Seller](../textures/portraits/tilly.webp) · [Sir Bennet the Left-Handed](../textures/portraits/bennet.webp) · [Bjarni the Deck Fighter](../textures/portraits/bjarni.webp) · [Eadmund the Lake Warden](../textures/portraits/eadmund.webp) · [Mildred the Bookbinder](../textures/portraits/mildred.webp) | [Sir Garin of the Wool Road](../textures/portraits/garin.webp) · [Odd the Island Reaver](../textures/portraits/odd.webp) · [Wat Miller the Renegade](../textures/portraits/wat.webp) · [Petra the Quarry Owner](../textures/portraits/petra.webp) · [Ralph Ward the Toll Farmer](../textures/portraits/ralph.webp) · [Sir Felix the Pilgrim](../textures/portraits/felix.webp) | [Sir Martin the Tilt Rider](../textures/portraits/martin.webp) · [Osyth the Coin Clipper](../textures/portraits/osyth.webp) · [Osbert the Gate Sergeant](../textures/portraits/osbert.webp) · [Kitt the Quarry Fugitive](../textures/portraits/kitt.webp) · [Sir Everard of the Orchard](../textures/portraits/everard.webp) · [Torvald the Toll King](../textures/portraits/torvald.webp) |
| 7 | [Elsin the Chronicler](../textures/portraits/elsin.webp) · [Wynneth the Smallholder](../textures/portraits/wynneth.webp) · [Sir Corwin the Bell Knight](../textures/portraits/corwin.webp) · [Kenelm the Caravan Guard](../textures/portraits/kenelm.webp) · [Garth the Bridge Guard](../textures/portraits/garth.webp) · [Salome the Stone Carver](../textures/portraits/salome.webp) | [Sir Bryce the Green Mantle](../textures/portraits/bryce.webp) · [Swan the Drowned Man](../textures/portraits/swan.webp) · [Æthel the Cupbearer](../textures/portraits/aethel.webp) · [Signe the Salt Merchant](../textures/portraits/signe.webp) · [Simon the Carter](../textures/portraits/simon.webp) · [Radulf the Sword Tutor](../textures/portraits/radulf.webp) | [Sir Oswin the Long Arm](../textures/portraits/oswin.webp) · [Nesta the Cattle Rustler](../textures/portraits/nesta.webp) · [Robert Pike the Bailiff](../textures/portraits/robert.webp) · [Odo the Bridge Brigand](../textures/portraits/odo.webp) · [Sir Remy of the Shallows](../textures/portraits/remy.webp) · [Marn the Wreck Thief](../textures/portraits/marn.webp) |
| 8 | [Othen the Dyer](../textures/portraits/othen.webp) · [Brida the Swineherd](../textures/portraits/brida.webp) · [Sir Durand the Surety](../textures/portraits/durand.webp) · [Lewin the Duel Second](../textures/portraits/lewin.webp) · [Gunn the Wall Guard](../textures/portraits/gunn.webp) · [Bess the Laundress](../textures/portraits/bess.webp) | [Sir Conrad the Unhorsed](../textures/portraits/conrad.webp) · [Sybil the Fence](../textures/portraits/sybil.webp) · [Aedan the Lay Brother](../textures/portraits/aedan.webp) · [Tova the Net Mender](../textures/portraits/tova.webp) · [Wilmot the Post Rider](../textures/portraits/wilmot.webp) · [Osmund the Hired Champion](../textures/portraits/osmund.webp) | [Sir Reynold the Sheriff](../textures/portraits/reynold.webp) · [Audrey the Horse Thief](../textures/portraits/audrey.webp) · [Morgan the Mercenary](../textures/portraits/morgan.webp) · [Barden the Black Banner](../textures/portraits/barden.webp) · [Sir Ivor the Ransomed](../textures/portraits/ivor.webp) · [Hakon the River Pirate](../textures/portraits/hakon.webp) |
| 9 | [Meriel the Lady of the Mere](../textures/portraits/meriel.webp) · [Adela the Ambassador](../textures/portraits/adela.webp) · [Alys the Barge Owner](../textures/portraits/alys.webp) · [Guthlac the Road Priest](../textures/portraits/guthlac.webp) · [Sir Lucan of the Quarry](../textures/portraits/lucan.webp) · [Sir Everard of the Orchard](../textures/portraits/everard.webp) | Alternate poses | Alternate poses |

Sheet 9 supplies Meriel and the current portraits of Adela, Alys, Guthlac, Sir Lucan and Sir Everard. Their links throughout this index open the current artwork. The other two rows offer alternate poses for these six.

Look for Beorn as **Iven’s patrolman**, Wystan as **Mara’s brother** and Hereward as **Royal Steward**. All three keep their story names. King Edric of Eorlstan and King Markus of Thornburh are different buyers.

The [roster](../roster.ts) uses `portraitBasis` from [the profiles](CHARACTERS.json). Each profile records the sheet number for the active portrait. Every WebP uses the saved buyer ID as its filename. Use the [portrait guide](GAME_DESIGN.md#meeting-someone) for the next sheet.

## Farm and woodland (12)

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Alda the Eel Catcher | Proposed | Dunstanmere | Dagger (curved blade) | Axe (compact head) | Dagger (flax grip) |
| Brida the Swineherd | Proposed | Oakhaven | Polearm (winged head) | Dagger (curved blade) | Axe (compact head) |
| Earl the Peasant | Proposed | Acworth | Knife (sheepsfoot blade) | Knife (short guard) | Knife (flax grip) |
| Fara the Reed Cutter | Proposed | Bastards Haven | Dagger (curved blade) | Axe (compact head) | Dagger (stepped pommel) |
| Frida the Goose Girl | Proposed | Brackenford | Knife (sheepsfoot blade) | Knife (short guard) | Knife (flax grip) |
| Gervase the Kennel Master | Proposed | Ashwold Keep | Polearm (winged head) | Dagger (short guard) | Axe (chestnut binding) |
| Ida the Orchard Keeper | Proposed | Ashwold Keep | Dagger (straight blade) | Axe (compact head) | Dagger (curved blade) |
| Maud the Falconer | Proposed | Ashwold Keep | Dagger (short guard) | Dagger (curved blade) | Axe (flax binding) |
| Tilly the Honey Seller | Proposed | Oakhaven | Knife (sheepsfoot blade) | Knife (drop point blade) | Knife (flax grip) |
| Ulf the Drover | Repeat buyer | Wulfhamstead | Axe (twin head) | Dagger (plain guard) | Axe (flax binding) |
| Wynfrith the Shepherdess | Proposed | Wulfhamstead | Dagger (curved blade) | Axe (compact head) | Dagger (plain guard) |
| Wynneth the Smallholder | Proposed | Stanburh | Dagger (curved blade) | Axe (compact head) | Dagger (chestnut grip) |

## Craft and labour (21)

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Adam Cooper the Barrel Maker | Demo client | Oakhaven | Sword (straight blade) | Axe (compact head) | Dagger (curved blade) |
| Aldhelm the Castle Builder | Proposed | Thorncastel | Axe (twin head) | Mace (shaft with 2 bands) | Dagger (straight blade) |
| Bess the Laundress | Proposed | Thorncastel | Dagger (short guard) | Dagger (straight blade) | Dagger (stepped pommel) |
| Candida the Bell Founder | Proposed | Thornburh | Axe (twin head) | Dagger (straight blade) | Mace (crown with 5 flutes) |
| Cenric the Shipwright | Repeat buyer | Hrafnaburh | Axe (twin head) | Axe (chestnut binding) | Axe (compact head) |
| Damon the Musician | Proposed | Dunstanmere | Dagger (short guard) | Dagger (straight blade) | Dagger (plain pommel) |
| Dunstan the Wheelwright | Proposed | Oakhaven | Axe (compact head) | Dagger (straight blade) | Axe (twin head) |
| Elsin the Chronicler | Proposed | Eorlstan | Knife (sheepsfoot blade) | Knife (flax grip) | Knife (drop point blade) |
| Fenna the Tanner | Proposed | Thorncastel | Dagger (curved blade) | Axe (shaft with 2 bands) | Dagger (chestnut grip) |
| Letta the Midwife | Proposed | Ashwold Keep | Knife (sheepsfoot blade) | Knife (flax grip) | Knife (plain pommel) |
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

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Aldith the Collector | Repeat buyer | Wulfhamstead | Dagger (stepped pommel) | Sword (plain guard) | Sword (stepped pommel) |
| Alys the Barge Owner | Proposed | Brackenford | Axe (twin head) | Polearm (winged head) | Sword (chestnut grip) |
| Bea the Innkeeper | Proposed | Brackenford | Dagger (curved blade) | Mace (shaft with 2 bands) | Axe (compact head) |
| Edwin the Stablemaster | Repeat buyer | Acworth | Knife (flax grip) | Knife (plain pommel) | Knife (drop point blade) |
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

| Character | Source role | Home | A | B | C |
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

## Knights and fighters (39)

### Original knights and fighters

| Character | Source role | Home | A | B | C |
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

### New knights

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Sir Aldous the Ferryman’s Son | Proposed | Acworth | Sword (straight blade) | Polearm (winged head) | Dagger (short guard) |
| Sir Bennet the Left-Handed | Proposed | Acworth | Sword (short guard) | Mace (chestnut binding) | Sword (stepped pommel) |
| Sir Corwin the Bell Knight | Proposed | Thornburh | Mace (crown with 10 flutes) | Sword (flax grip) | Polearm (leaf head) |
| Sir Durand the Surety | Proposed | Thornburh | Sword (plain guard) | Dagger (plain pommel) | Sword (stepped pommel) |
| Sir Anselm the Oath Witness | Proposed | Eorlstan | Sword (straight blade) | Polearm (flax banner) | Mace (crown with 5 flutes) |
| Sir Perrin the King’s Courier | Proposed | Eorlstan | Dagger (curved blade) | Sword (short guard) | Axe (compact head) |
| Sir Ansgar the Boar Knight | Proposed | Ashwold Keep | Polearm (winged head) | Sword (chestnut grip) | Dagger (plain guard) |
| Sir Everard of the Orchard | Proposed | Ashwold Keep | Axe (twin head) | Sword (plain pommel) | Polearm (chestnut banner) |
| Sir Remy of the Shallows | Proposed | Dunstanmere | Sword (flax grip) | Polearm (leaf head) | Axe (shaft with 2 bands) |
| Sir Ivor the Ransomed | Proposed | Dunstanmere | Mace (crown with 5 flutes) | Sword (plain guard) | Dagger (stepped pommel) |
| Sir Oger of the East Tower | Proposed | Thorncastel | Polearm (shaft with 2 bands) | Mace (flax binding) | Sword (short guard) |
| Sir Swithin the Queen’s Shield | Proposed | Thorncastel | Sword (stepped pommel) | Mace (crown with 10 flutes) | Sword (straight blade) |
| Sir Eirik the Keel Knight | Proposed | Hrafnaburh | Axe (compact head) | Sword (chestnut grip) | Polearm (winged head) |
| Sir Garin of the Wool Road | Proposed | Wulfhamstead | Sword (plain guard) | Dagger (straight blade) | Polearm (flax banner) |
| Sir Bryce the Green Mantle | Proposed | Oakhaven | Polearm (leaf head) | Axe (flax binding) | Sword (short guard) |
| Sir Conrad the Unhorsed | Proposed | Oakhaven | Mace (shaft with 2 bands) | Sword (plain pommel) | Dagger (curved blade) |
| Sir Ulfstan the Grey | Proposed | Stanburh | Sword (stepped pommel) | Mace (chestnut binding) | Polearm (leaf head) |
| Sir Lucan of the Quarry | Proposed | Stanburh | Axe (twin head) | Polearm (winged head) | Sword (straight blade) |
| Sir Taran the Bridge Knight | Proposed | Brackenford | Polearm (chestnut banner) | Sword (short guard) | Mace (crown with 5 flutes) |
| Sir Felix the Pilgrim | Proposed | Brackenford | Dagger (flax grip) | Sword (plain guard) | Axe (compact head) |

### New professional fighters

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Radulf the Sword Tutor | Proposed | Acworth | Sword (plain guard) | Dagger (plain pommel) | Sword (short guard) |
| Jory the Prize Fighter | Proposed | Thornburh | Mace (crown with 10 flutes) | Axe (compact head) | Sword (flax grip) |
| Osmund the Hired Champion | Proposed | Eorlstan | Sword (straight blade) | Mace (shaft with 2 bands) | Dagger (stepped pommel) |
| Wulf the Wolf Hunter | Proposed | Ashwold Keep | Polearm (winged head) | Dagger (curved blade) | Axe (chestnut binding) |
| Cadan the Shield Wrestler | Proposed | Dunstanmere | Mace (crown with 5 flutes) | Sword (plain pommel) | Polearm (shaft with 2 bands) |
| Rolf the Breach Fighter | Proposed | Thorncastel | Axe (twin head) | Mace (flax binding) | Sword (short guard) |
| Bjarni the Deck Fighter | Proposed | Hrafnaburh | Sword (short guard) | Axe (compact head) | Dagger (flax grip) |
| Kenelm the Caravan Guard | Proposed | Wulfhamstead | Polearm (leaf head) | Mace (chestnut binding) | Dagger (straight blade) |
| Lewin the Duel Second | Proposed | Brackenford | Sword (stepped pommel) | Dagger (short guard) | Sword (straight blade) |
| Stig the Ring Champion | Proposed | Bastards Haven | Mace (crown with 10 flutes) | Axe (shaft with 2 bands) | Sword (chestnut grip) |

## Outlaws and rebels (29)

### Original outlaws and rebels

| Character | Source role | Home | A | B | C |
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

### New outlaws

| Character | Source role | Home | A | B | C |
| --- | --- | --- | --- | --- | --- |
| Brand the Exile | Proposed | Bastards Haven | Sword (plain guard) | Polearm (chestnut banner) | Dagger (stepped pommel) |
| Veig the Marsh Raider | Proposed | Bastards Haven | Polearm (winged head) | Sword (short guard) | Axe (twin head) |
| Torvald the Toll King | Proposed | Bastards Haven | Mace (crown with 10 flutes) | Polearm (flax banner) | Sword (stepped pommel) |
| Marn the Wreck Thief | Proposed | Bastards Haven | Axe (compact head) | Sword (chestnut grip) | Dagger (curved blade) |
| Osyth the Coin Clipper | Proposed | Bastards Haven | Dagger (straight blade) | Mace (chestnut binding) | Sword (plain pommel) |
| Hakon the River Pirate | Proposed | Acworth | Sword (short guard) | Axe (flax binding) | Mace (crown with 5 flutes) |
| Nesta the Cattle Rustler | Proposed | Acworth | Polearm (leaf head) | Dagger (short guard) | Axe (shaft with 2 bands) |
| Rusk the False Beadle | Proposed | Thornburh | Mace (crown with 10 flutes) | Dagger (plain pommel) | Polearm (flax banner) |
| Vane the Deserter | Proposed | Eorlstan | Axe (chestnut binding) | Polearm (winged head) | Mace (shaft with 2 bands) |
| Moss the Deer Thief | Proposed | Ashwold Keep | Dagger (curved blade) | Mace (crown with 5 flutes) | Axe (compact head) |
| Odd the Island Reaver | Proposed | Dunstanmere | Polearm (shaft with 2 bands) | Dagger (flax grip) | Sword (straight blade) |
| Swan the Drowned Man | Proposed | Dunstanmere | Axe (twin head) | Polearm (leaf head) | Sword (plain pommel) |
| Barden the Black Banner | Proposed | Thorncastel | Sword (flax grip) | Mace (crown with 10 flutes) | Polearm (winged head) |
| Sybil the Fence | Proposed | Thorncastel | Dagger (stepped pommel) | Axe (compact head) | Sword (plain guard) |
| Halvar the Wharf Wolf | Proposed | Hrafnaburh | Mace (shaft with 2 bands) | Sword (short guard) | Dagger (chestnut grip) |
| Goran the Wool Raider | Proposed | Wulfhamstead | Axe (shaft with 2 bands) | Mace (flax binding) | Sword (stepped pommel) |
| Bryn the Charcoal Smuggler | Proposed | Oakhaven | Dagger (straight blade) | Axe (twin head) | Polearm (chestnut banner) |
| Kitt the Quarry Fugitive | Proposed | Stanburh | Polearm (winged head) | Mace (crown with 5 flutes) | Dagger (plain pommel) |
| Odo the Bridge Brigand | Proposed | Brackenford | Mace (chestnut binding) | Axe (compact head) | Polearm (shaft with 2 bands) |
| Tansy the Inn Thief | Proposed | Brackenford | Mace (flax binding) | Dagger (short guard) | Axe (flax binding) |

## Court and household (12)

| Character | Source role | Home | A | B | C |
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

| Character | Source role | Home | A | B | C |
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

<a id="before-enabling-the-expansion"></a>

## Customer access

This catalogue is for development. Customers introduce themselves through actual business, a witnessed event, travel or a recommendation. Only the selected visitor receives a meeting record. A visit to a town leaves its other residents undisclosed. A public example can draw a collector to a particular weapon by number. First meetings, loyalty and trust compete with the evidence for a referral on the [same daily draw](../commission-arrivals.ts).

[Personal traits](../relationships.ts) use separate seeded draws for loyalty, generosity, ambition, risk tolerance, preferred material and design style. The shop shows the effects through words, circumstances, pricing and opportunities. The roster, hidden ratings and links stay internal.

1. **Find work.** The 450 requests use [existing parts](../partNames.ts), with type and slot indexed from zero and part IDs from one. Named fittings use Tier I variants 1 or 6. Buyers can request a [higher weapon tier](GAME_DESIGN.md#requests-and-repeat-work) through a free slot. Their usual purse sets the limit for their station and their current budget must cover the work. Most buyers wait for Smithing 10 for daggers, 12 for swords, 30 for axes, 50 for maces and 70 for polearms. Early trade contacts can discuss a job before the smith learns the recipe. Visit a town, work locally or earn an introduction. Roan, Enid, the Steward and Edric require access to their letter or evidence of earlier service on it. Beorn must survive First Light and the report must arrive.
2. **Listen for the reason.** [Personal lines](../customer-dialogue.ts) and [lines by occupation and weapon](../commission-dialogue.ts) use the chosen request. There are four ordinary readings per purpose. A fifth can recall a previous purchase from the same family. The smith can choose some parts freely. [Repeat requests](../customer-trade.ts) can use those choices as a point of comparison, including a binding on a mace or a banner on a polearm. The requested change always uses a slot the weapon has.
3. **Keep history.** [Both openings](../new-career.ts) create all 150 buyers. An apprentice can earn a recommendation or accept an order between lessons. Delivering First Light keeps the same [customer book](../customers.ts), including contacts, terms, ownership and reports. Districts group addresses without adding markets or courier routes.
4. **Draw one fourth contact.** Keep both neighbours and the work or story tie. Pick one of the profile’s distant options once per career. Edwin, Wren, Nell, Aldith and Leof have additional possibilities to keep familiar introductions in play. A personal purse varies by up to 20% per seed. [Simulations](../dialogue.test.ts) check reach, introductions, refusal, patrol outcomes, 15 purchases per buyer and save transfer. Check pacing, purse balance and variety with players as part of the [replayability comparisons](GAME_DESIGN.md#replayability-tests).

### Household funds

The [roster](CHARACTERS.json) gives nine buyers a fixed `household` allowance in addition to the personal draw. Each figure below is a starting budget. A new personal enquiry can carry a lean week’s purse or extra household or levy funds. The visit saves its own amount. Each buyer keeps the same three needs, access rules and contacts.

| Buyer and authority | Low | Usual | High |
| --- | ---: | ---: | ---: |
| Hroth and his outlaw guard | 365 | 400 | 435 |
| Adela under royal warrant | 372 | 405 | 438 |
| Meriel of the Mere | 382 | 416 | 450 |
| Royal Steward for Highcourt | 391 | 425 | 459 |
| Lady Enid of Ashwick | 416 | 452 | 488 |
| Lady Mara and her estate | 423 | 460 | 497 |
| Queen Ysabel | 500 | 539 | 578 |
| King Markus | 518 | 558 | 598 |
| King Edric | 562 | 605 | 648 |

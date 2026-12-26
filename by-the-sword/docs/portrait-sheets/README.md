# By The Sword portrait sheets

[Sheet 1](Sheet-01.png) sets the visual style. Look at Earl’s flattened hair, the cord at his wrist and the weight he rests on his sack. Let each person’s work, means and habits shape their appearance. See the [portrait guide](../GAME_DESIGN.md#meeting-someone) and the [buyer index](../CHARACTERS.md#buyer-portraits).

Read left to right, then down. The first nine sheets have six columns. The last three have three.

| Sheet | Top row | Middle row | Bottom row |
| --- | --- | --- | --- |
| [1](Sheet-01.png) | Earl, Markus, Alda, Sir Beran, Wyn, Hroth | Osric, Enid, Edwin, Hereswith, Roan, Sæwyn | Agnes, Ulf, Thea, Matthias, Sable, Beorn |
| [2](Sheet-02.png) | Cenric, Maud, Edric, Githa, Leof, Aldith | Wystan, Wynfrith, Damon, Ysabel, Jory, Runa | Will Fen, Adela, Ewan, Tansy, Hereward, Grim |
| [3](Sheet-03.png) | Gervase, Fara, Cuthred, Wulf, Alf, Candida | Sir Oger, Rusk, Sir Tobin, Alys, Piers, Sir Ulfstan | Sir Aldred, Lark, Keld, Halvar, Sir Anselm, Stig |
| [4](Sheet-04.png) | Adam Cooper, Frida, Guthlac, Cadan, Baldric, Fenna | Sir Swithin, Vane, Hugh the Red, Bea, Sigurd, Sir Lucan | Sir Giles, Elflæd, Orm, Goran, Sir Perrin, Brand |
| [5](Sheet-05.png) | Aldhelm, Ida, Sir Aldous, Rolf, Bram, Letta | Sir Eirik, Moss, Ned Clay, Linnet, Wade, Sir Taran | Sir Hugh, Freyda, Orman, Bryn, Sir Ansgar, Veig |
| [6](Sheet-06.png) | Dunstan, Tilly, Sir Bennet, Bjarni, Eadmund, Mildred | Sir Garin, Odd, Wat Miller, Petra, Ralph Ward, Sir Felix | Sir Martin, Osyth, Osbert, Kitt, Sir Everard, Torvald |
| [7](Sheet-07.png) | Elsin, Wynneth, Sir Corwin, Kenelm, Garth, Salome | Sir Bryce, Swan, Æthel, Signe, Simon, Radulf | Sir Oswin, Nesta, Robert Pike, Odo, Sir Remy, Marn |
| [8](Sheet-08.png) | Othen, Brida, Sir Durand, Lewin, Gunn, Bess | Sir Conrad, Sybil, Aedan, Tova, Wilmot, Osmund | Sir Reynold, Audrey, Morgan, Barden, Sir Ivor, Hakon |
| [9](Sheet-09.png) | Meriel, Adela, Alys, Guthlac, Sir Lucan, Sir Everard | Second poses | Third poses |

| Sheet | Top row | Bottom row |
| --- | --- | --- |
| [10 · Story](Sheet-10.png) | Iven, Lady Mara, Nell | Wren, Wulfric, master blacksmith |
| [11 · Assistants](Sheet-11.png) | Mira, Aldwin, Hild | Godric, Edith, Leofric |
| [12 · Lessons](Sheet-12.png) | Hammer demonstration, proud, wry | Dagger inspection, proud, wry |
| [13 · Local forges](Sheet-13.png) | Hemma, Cuthred, Una | Alwyn, Sigrun, Wiga |
| [14 · Local forges](Sheet-14.png) | Burga, Dene, Frida | Godwine, Orri, Eadgyth |
| [15 · Guild pupils](Sheet-15.png) | Bess, Gytha, Arve | Osgar, Idis, Leofrun |
| [16 · Guild pupils](Sheet-16.png) | Wistan, Mildred, Ebbe | Elfric, Svala, Winne |
| [17 · Story](Sheet-17.png) | Eadric, clerk, surviving scout | Studies only · Tournament knight, patrolman, Lady Mara examining Last Crossing |

The 12 rivals use `rival-` IDs and the 12 pupils use `pupil-` IDs. This keeps names such as Frida and Bess separate from the existing buyers. Eadric is the former apprentice. King Edric, Wystan and Beorn retain their original portraits. The lower row of Sheet 17 is reference art. See also [the house scenes and concept studies](../house-art/README.md).

## Export the portraits

The game loads individual [WebPs](../../textures/portraits/) by saved ID. The full PNGs stay here for reference. Sheet 9’s first row supplies Meriel and replaces the earlier poses for Adela, Alys, Guthlac, Sir Lucan and Sir Everard. The two other rows are alternatives for future use.

From `by-the-sword/`, run `node docs/portrait-sheets/export.cjs` with ImageMagick 7 installed to regenerate all 190 WebPs. Add `--house` to export only Sheets 13–17. The [export script](export.cjs) lists IDs in sheet order and checks buyer assignments against [CHARACTERS.json](../CHARACTERS.json) before writing. If the grid changes, check the dividers before exporting.

Sheets 1–9 use 252 × 336 crops. Sheets 10–17 use 438 × 584 crops (429 × 572 on Sheet 14 to clear the divider) resized to the existing 540 × 720 dialogue and workshop format. Run `node assets.test.cjs` and rebuild the game after an export. With the build served on port 3000, run `node portrait-assets.browser.test.cjs` to check all 190 portraits and both missing-image paths.

# River Gate illustrations

The game loads the WebP for the current page and small illustrations of available deeds. Run `node docs/house-art/export.cjs` from `by-the-sword/` with ImageMagick 7 to repeat the eight crops. The source files stay in the documentation. Each sheet is 1536 × 1024. A five-pixel inset on each edge of each panel gives the same 758 × 502 frame as the older house art.

| Source sheet | Upper left | Upper right | Lower left | Lower right |
| --- | --- | --- | --- | --- |
| [Works](Works.png) | Oakwood coppice | Three-stream bloomery | Water hammer | Carters’ yard |
| [House](House.png) | Hall of blades | Shops | Carriage | Books |

The Works page shows its first holding in the large frame. Each holding also has its own picture beside its results. An estate visitor with a known buyer ID gets that buyer’s portrait. The actual displayed weapon still comes from the career. For the rivals, pupils and other faces, see [the portrait register](../portrait-sheets/README.md).

## Studies outside the playable game

| Source sheet | Upper left | Upper right | Lower left | Lower right |
| --- | --- | --- | --- | --- |
| [Workshop studies](Workshop-studies.png) | Bastards Reach cave forge | Castle armoury | Rain at River Gate | Assistants at work |
| [Commission studies](Commission-studies.png) | King Edric with a sample sword | The smuggler | Orchard in Winter | The King’s Swallows |

[Sheet 17](../portrait-sheets/Sheet-17.png) also includes Lady Mara inspecting Last Crossing. The illustrated swords in the studies are fixed examples. They cannot represent a particular player’s sale. These studies do not unlock locations, change the rules, add sound or replace the animated workshop.

Run `node assets.test.cjs`, then `npm run build`. Serve `dist/` locally on port 3000. Run `node house-art.browser.test.cjs` for the ledger layouts and `node portrait-assets.browser.test.cjs` for portrait decoding and fallbacks.

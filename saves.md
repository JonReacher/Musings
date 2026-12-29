# Local game backups

A backup captures what a game has already written to the main page’s localStorage and IndexedDB. Use the game’s own Save action first. A backup can also include preferences and sign-in tokens. Keep the files private. Compression does not encrypt them.

- Restoring replaces all localStorage keys and the contents of every backed-up IndexedDB store for this game and player. Midnight keeps each game in its own partition, even when two games use the same website. Close the selected game tab before restoring.
- Missing databases can be recreated. Databases added after capture are left in place. A changed database version, store layout or index definition stops the restore. A database’s internal auto-increment counter may stay ahead of its old value.
- Each database is written in one transaction. Chromium has no single transaction spanning multiple databases and localStorage. Keep a safety copy until you have verified your progress after reloading. Active games and server synchronization can overwrite restored data.
- These backups exclude running memory, cookies, sessionStorage, caches, private file systems, other origins such as embedded game frames, and server-side progress. A site that stores only settings may produce a backup with no playable progress.
- The limit is 48 MiB of serialized data before gzip compression, including the base64 representation of binary values. Unsupported data types, such as opaque browser handles, stop capture. Empty storage produces no backup.

## File formats and library refreshes

Midnight writes `.midnight` files and can read earlier `.orbit` backups. Import adds a version to the selected game and profile. Restore is a separate action. Both formats are tied to the exact game launcher address. Keep a separate copy of important backups. If upgrading from Orbit, close the earlier app before starting Midnight.

Refreshing the library adds new launchers without moving game storage or deleting existing backups. Renaming a card keeps its address. A game published under a different folder will get separate storage. Use the game's own export and import features to transfer progress between addresses where available.

## Testing the storage engine

With development dependencies installed, run `npx --no-install electron tests/saves.electron.cjs`. The test uses a temporary in-memory browser session and synthetic fixtures, including typed arrays, shared references, blobs, a changed schema, and attempts to restore data on the wrong site.

# Ad filtering

Each session has a local request filter. It blocks subresources matching known ad hosts and selected YouTube advertising endpoints. The ad filter ignores top-level page requests. The separate **Trusted sites only** control in Safety can restrict those destinations. The counter records canceled requests, so hidden placements and skipped ads do not increase it. If a game needs an ad to grant a reward or start a level, turn off filtering for that site and reload the page.

On YouTube, the browser hides common promoted placements and clicks a visible Skip button when the player offers one. It leaves shared video URLs alone to protect playback. Unskippable commercials, embedded players on other sites, creator sponsorships and ads stitched into the video may still appear. YouTube changes can affect these features. The browser does not dismiss service notices or simulate completed ad views.

## Filter data

The bundled domain snapshot works offline. The update function contacts [EasyList](https://easylist.to/easylist/easylist.txt) over HTTPS, accepts only unconditional domain rules, and replaces the saved list after validation. It sends no browsing history and requests no cookies. It does not download executable code or update the browser. Failure keeps the current list in memory. If the saved list is missing or invalid at startup, Midnight uses the bundled copy. This domain subset does not implement the full EasyList syntax or exceptions.

The domain data is adapted under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) from The EasyList authors (https://easylist.to/). See [the included notice](EASYLIST-NOTICE.txt).

## Tests

Run `node --test tests/filters.test.cjs` for matching, script behavior and simulated list updates. Run `npx --no-install electron tests/filters.electron.cjs` for a synthetic YouTube player and network requests in an isolated Electron session. This checks the app's integration without relying on commercial inventory or a live YouTube account.

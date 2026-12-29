# Midnight 1.2

A desktop browser for playing several games, controlling background activity and keeping local saves together. The launcher includes Ghost Commander, By The Sword, Ghostkey, Earthshift, La Bella Finca and Brutal Tour from jonragland.com. Starfall works offline.

## Start on Windows 10 or 11, 64-bit

1. Right-click the Windows ZIP and choose **Extract All**. Keep the extracted files together, in a new folder.
2. Open the **Midnight** folder and run **Midnight.exe**, marked with a black star. Windows may show an unknown publisher warning because this personal build is unsigned. You do not need administrator access, an installer or Node.js.
3. Select **Play game** for Ghost Commander. Use **Add game** for another game's final web address. Selecting the same game again returns you to its tab.

### Keeping your Windows graphics preference

Close Midnight before upgrading. Windows saves graphics settings by the full path of the executable. If you already selected AMD, extract the new ZIP and put the entire new Midnight folder where the old one was, keeping the previous copy elsewhere. In a different location, add the new `Midnight.exe` under **Windows Settings → System → Display → Graphics settings** and select the option that names your Radeon. Player data and backups live outside the program folder.

## Verify your GPU

1. Open **Performance → Graphics**. **Prefer AMD** is the Windows default in Midnight. Select a specific detected AMD model if you have multiple Radeon adapters. **High performance** requests Windows’ performance GPU regardless of brand. **Windows default** delegates selection to the OS and Chromium. Keep hardware acceleration enabled. Restart after changing those controls.
2. Click **Check GPU** to run a small, local WebGL 2 test. The name comes from the renderer. **Adapter details and Windows verification** also shows available adapters, driver information, the raw WebGL result and the running executable’s path. The hardware list alone cannot tell you which card is drawing a game.
3. Launch **Ghost Commander** from the library and enter a mission. Wait a few seconds for **Game AMD** in the toolbar. Click the readout or open **Performance → Game renderers** to see the actual renderer name and sample time. The last reading remains visible when the game is paused. **Game CPU** means the game chose its CPU renderer. **Software** indicates software WebGL. **Waiting** means a mission has not started yet. An unknown result means there was insufficient information to identify the renderer.
4. For an independent check, enable the **PID** and **GPU engine** columns in Windows Task Manager → Details. While playing, locate Midnight’s GPU process using the PID shown on the Performance page. Match the GPU number under Task Manager → Performance to the model. The engine column can be blank when idle or paused.

The AMD request uses the Windows ANGLE D3D11 backend in this build. The graphics driver, Windows, device availability and the game can affect the result. If two GPUs share the same PCI device ID, their individual instances cannot be distinguished by the preference control. The browser check measures the browser’s own WebGL 2 context. Midnight also reads existing game contexts in supported Ghost Commander, Earthshift and Brutal Tour screens. Other games and WebGPU workloads may use a different renderer.

### Upgrading from Orbit Arcade

Close Orbit first. Keep a separate copy of important saves. Midnight checks for an existing `%APPDATA%\Orbit Arcade` or `%APPDATA%\orbit-arcade` library on first launch. If found, Midnight uses that directory in place, including the same game storage, profiles, settings and backups. An existing Midnight library or an explicit user data directory takes priority. Avoid switching back to Orbit after creating Midnight backups, because the earlier app only understands the older file format.

## Discover games from Musings

**Settings → Game discovery** controls the automatic check. Both switches start on.

- **Check when Midnight opens** reads the public [Musings gallery on GitHub](https://github.com/JonReacher/Musings/blob/main/apps.html) and [published gallery](https://jonragland.com/apps.html) in the background. **Check now** runs the same check from the library or Settings. The status below the switches shows the source, time, eligible listings and additions at the last successful check.
- To add a game, publish a new top-level folder with an `index.html` and a descriptive `<title>` using the site's existing workflow. Once the gallery is updated, launch Midnight or click **Check now**. Publication and caching may take a few minutes. A repo listing can appear before the game is live.
- Midnight looks for **Game** cards. **Include automatic listings** also picks up new folders that the Pages workflow initially labels **Browser app**. These can include non-games. Turn this off for future game-tagged entries only. Hide unwanted titles via **… → Hide game**. A hidden game's backups remain accessible.
- New titles show a **New** badge until opened. Games without cover art get a local night landscape and can appear in the Last played banner. Repeat checks leave existing launch addresses, saved games, favorites, manual names, hidden items and per-game behavior intact. Moving a project to another folder gives it a new address and a separate storage area. A removed listing stays in your library.
- The launcher reads the two public files without a GitHub account or browsing cookies. Only direct top-level project links at `https://jonragland.com/` are eligible. The parser ignores scripts and caches supported cover images from that site. A check never launches a game, modifies the repo or installs software.
- If one source fails, Midnight uses the other. If both fail, the last saved library remains available. Online games still need their websites. You can always use **Add game** for projects with custom paths or different gallery layouts.

## Browsing safety

For a games-only setup, open **Safety** and enable both switches. Both are optional and start off.

- **Trusted sites only** restricts tab destinations to the listed HTTPS sites for jonragland.com and YouTube, the offline game and any exact HTTPS origins you add. Add only sites you recognize. Other subdomains count separately. Save and close any open unlisted tabs first. This setting can block searches, account sign-ins and redirects. It does not block embedded resources, third-party scripts, gallery requests or filter-list checks.
- **Block website downloads** cancels website downloads, including a game's own file exports. Midnight's local backups and export button continue to work.
- Web tabs are sandboxed, validate HTTPS certificates and run without access to Node.js or the launcher's controls. Camera, microphone, location and notification permissions are denied. A site's content can still be compromised, ask for personal information or load unsafe third-party content. Ad blocking cannot verify a site's safety.
- Keep backup files private. They can contain sign-in tokens and are stored without encryption. Only import backups you trust. Local player profiles separate saves but do not protect them from someone with access to your Windows account.
- Midnight has **no automatic browser updater**. Game discovery and ad-filter downloads cannot patch Chromium, Electron or Windows. Use a fully updated browser on a supported operating system for banking, email and sensitive accounts. [Standard Windows 10 Home and Pro support ended October 14, 2025](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro). Extended Security Updates and certain long-term servicing editions have separate schedules.
- Some provider sign-ins, DRM playback, permissions and third-party popups may be unavailable.

## Tune gameplay

- In **Settings → When switching tabs**, choose **Pause**, **Reduce activity** or **Keep running**. Pause is the default. For a game-specific setting, use the three dots next to its name in **All games**. That choice overrides the browser setting.
- **Pause** asks Chromium to freeze scripts and timers in that tab. A game can also have its own pause behavior or advance according to wall-clock time. Server timers and other players continue. For co-op choose **Keep running** and keep the host tab active.
- **Reduce activity** uses Chromium's normal background limits. **Keep running** turns off browser throttling for that game, which can increase CPU use. Background games are muted by default.
- **Game mode** suspends silent regular web tabs while playing. Tabs already playing audible media are left alone. **Keep the screen awake** is optional. Changing hardware acceleration takes effect on restart.
- **Ghost Commander graphics** starts on High in new profiles and upgrades from the previous “Use game settings” default with acceleration enabled. High and Enhanced request WebGL 2 without overwriting the game’s saved settings. Laptop uses the CPU. Existing explicit presets and acceleration opt-outs are preserved. If the game reports software protection after a prior failure, check the in-game graphics diagnostics before retrying WebGL. Reopen the game from the library after changing presets.
- The toolbar shows combined Midnight CPU and working-set memory, including shared pages. FPS estimates the page's animation callback rate. The game's own frame counter is more precise. Performance depends on the website, drivers and hardware.
- Use the profile button at bottom left to create another player. This permits two sessions of the same game. Profiles separate game data and logins. They share settings and the launcher and have no password barrier.

## Back up and restore

1. Launch the game from the library. Use its own Save command or reach a checkpoint first.
2. Press **Ctrl+S** or click the disk in the address bar. Wait for **Backup saved**. Changed data is also backed up every two minutes by default, when switching away, and when closing an active game. Choose the interval and number of automatic versions in Settings.
3. Open **Game saves**, select a game, and view its backups. Use the download icon to export an individual private `.midnight` file. Use **Import backup** with a `.midnight` or older `.orbit` file and the same game address to bring a trusted file back into the library.
4. To restore, close that game's tab, choose a version and select **Restore**. Midnight makes a safety copy of existing local data before replacement. Launch again to see the result. Use the trash button only for versions you no longer need.

A new Midnight profile starts with fresh storage. Other browsers' progress stays in those browsers. Where available, use the game's own export and import tools to transfer an existing save. Keep your original until you verify it in Midnight.

Each game and player has its own storage, even for games hosted on the same website. **Ghost Commander** stores squad, armory, custom missions and preferences. It cannot resume a live firefight from a backup. A backup is limited to localStorage and IndexedDB saved by the game's main origin. Server-side progress, cross-origin frames and live memory are excluded. Files can contain preferences or sign-in data and are not encrypted. See [save details](saves.md).

The app folder can be moved. New installations normally store persistent browser data in `%APPDATA%\Midnight`. The **Backups folder** button locates your actual backup files. Keep another copy of important saves on a separate drive.

## Browse and filter ads

Enter a web address or search term in the address bar. Search terms go to DuckDuckGo when the destination is allowed. Use the YouTube shortcut on the left. The toolbar shield shows how many requests were blocked. Click it to allow a site and reload. Save your progress first.

Midnight uses a local domain list, additional YouTube request rules, promoted-item hiding and the player's visible skip button. Some video ads can still play. Filter refresh is optional and separate from browser updates. See [filter details](filters.md).

## Shortcuts

| Keys | Action |
| --- | --- |
| Ctrl+L | Focus address bar |
| Ctrl+T / Ctrl+W | New tab / close tab |
| Ctrl+Tab / Ctrl+Shift+Tab | Next / previous tab |
| Ctrl+Shift+T | Reopen the last closed site or game |
| Ctrl+S | Back up a game |
| F11 / Esc | Toggle fullscreen / leave fullscreen |
| Ctrl+R or F5 | Reload the website |
| Alt+Left / Alt+Right | Back / forward |
| Ctrl+plus / Ctrl+minus / Ctrl+0 | Zoom in / out / reset |

## Building and testing

Use Node.js 24 with the included lockfile. Run `npm ci`, then `npm start`. To create a Windows ZIP in `dist`, run `npm run build`. The packager verifies the pinned Electron archive, includes only runtime files, applies the Windows icon and version metadata, restricts Electron runtime options and reads back every ZIP entry.

- `npm test` checks AMD selection, renderer classification, discovery, address handling, trust rules, filters, backup retention, profile selection and file binding.
- `npm run test:app` checks tab behavior, fullscreen, backups, restore, persistence, isolated profiles and same-site games.
- `node tests/graphics-app.cjs` checks graphics preferences, the toolbar, the game context and the Performance page. Pass the owner's local `ridgeline/index.html` to exercise the real benchmark. The Linux test fixture uses a software WebGL driver.
- On a Windows CI runner run `./tests/windows-gpu.ps1 ./dist/Midnight-1.2.0-Windows-x64.zip` in PowerShell 7 to check startup and the GPU process arguments when available.
- `node tests/interface.cjs` checks the UI with local fixtures. Set `LIVE_CATALOG=1` for an additional check against the public gallery.
- Run `npx --no-install electron tests/catalog.electron.cjs` for simulated publication, manual refresh, offline behavior, blocked navigation, download controls and saves for a new game.
- Run `npx --no-install electron tests/upgrade.electron.cjs` to check the previous profile and backup format.
- Run `npx --no-install electron tests/saves.electron.cjs` and `npx --no-install electron tests/filters.electron.cjs` for the storage engine and synthetic YouTube player.
- `node tests/ghost.cjs path/to/ridgeline/index.html` checks the real game using the owner's local copy. The game itself is not redistributed.

The app was exercised in Linux Electron using isolated profiles and a virtual display. The Windows package was cross-built and checked for x64 format and contents. Physical Radeon hardware, live YouTube ad inventory and online multiplayer require separate verification. The Linux test switch used for the virtual display is absent from the Windows application.

## Credits

Game links and cover images come from Jon Ragland's Musings project for this personal build. Inter and Space Grotesk use the SIL Open Font License. Icons are from Lucide. Their licenses are included under `ui`. The application archive includes the MIT license for parse5 and the BSD 2-Clause license for entities. The Electron and Chromium notices ship with the executable. The adapted domain list from the EasyList authors is distributed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), with details in [EASYLIST-NOTICE.txt](EASYLIST-NOTICE.txt).

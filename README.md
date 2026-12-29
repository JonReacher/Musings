# Musings

Things I build for fun. Every project in this repo runs in the browser, with nothing to install.

**See them all at [jonragland.com](https://jonragland.com).**

## Projects

| Project | What it is | Live |
|---|---|---|
| [GD&T Quiz](gdt-quiz/) | Practice geometric dimensioning and tolerancing with 100 illustrated questions and targeted follow-ups | [jonragland.com/gdt-quiz](https://jonragland.com/gdt-quiz/) |
| [Ghostkey](ghostkey/) | Learn Python through 24 rescue missions, side contracts and a command-line project | [jonragland.com/ghostkey](https://jonragland.com/ghostkey/) |
| [Physics Lab](physics/) | Explore energy and entropy with interactive demos of the first two laws of thermodynamics | [jonragland.com/physics](https://jonragland.com/physics/) |
| [Backyard Planner](backyard-planner/) | A 3D designer for a real backyard: gardens, pools, fencing, lighting and more | [jonragland.com/backyard-planner](https://jonragland.com/backyard-planner/) |
| [Brutal Tour](brutal-tour/) | Drive an EOD robot down a training lane and render an inert training aid safe | [jonragland.com/brutal-tour](https://jonragland.com/brutal-tour/) |
| [Family Dinner Board](dinner-board/) | A weekly dinner planner with recipes and a grocery list | [jonragland.com/dinner-board](https://jonragland.com/dinner-board/) |
| [Green Bay Packers Gameday](packers-gameday/) | Follow a Packers game live on a 2D field, with every play of the drive | [jonragland.com/packers-gameday](https://jonragland.com/packers-gameday/) |
| [La Bella Finca](la-bella-finca/) | A cigar business simulator: grow, cure and roll tobacco, build a brand, then open a flagship shop in the city and take it global | [jonragland.com/la-bella-finca](https://jonragland.com/la-bella-finca/) |
| [By The Sword](by-the-sword/) | Run a medieval smithy in first person and build a reputation through commissions | [jonragland.com/by-the-sword](https://jonragland.com/by-the-sword/) |
| [Ghost Commander](ridgeline/) | Lead a mountain rescue solo or with a friend, or build your own mission | [jonragland.com/ridgeline](https://jonragland.com/ridgeline/) |
| [Ghost Studio](ghost-studio/) | Edit Ghost Commander missions overhead or in 3D, playtest and export them | [jonragland.com/ghost-studio](https://jonragland.com/ghost-studio/) |
| [Earthshift](earthshift/) | Restore a lunar relay station in first person and explore the Moon by rover | [jonragland.com/earthshift](https://jonragland.com/earthshift/) |
| [Browser Game Character](browser-game-character/) | Walk and run a 3D character across Khepri Basin | [jonragland.com/browser-game-character](https://jonragland.com/browser-game-character/) |

## How the site works

On [jonragland.com](https://jonragland.com), **Enter** opens the [app gallery](https://jonragland.com/apps.html). Each project lives at `jonragland.com/<folder-name>/`.

GitHub Pages serves the root of `main`. On each push to `main`, [Publish By The Sword](.github/workflows/pages.yml) tests and rebuilds the game. When the output changes, the workflow commits just the generated files and checks the Pages build. See [publishing and recovery](by-the-sword/README.md#publishing).

Add an app in a top-level folder with an `index.html`. The Pages workflow runs `python3 .github/update-apps.py` to list new apps by page title. For a custom screenshot, description and tags, copy a card in `apps.html` above the automatic section. The script skips existing cards and the old `makers-mark` redirect.

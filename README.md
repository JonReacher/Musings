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
| [Earthshift](earthshift/) | Restore a lunar relay station in first person and explore the Moon by rover | [jonragland.com/earthshift](https://jonragland.com/earthshift/) |

Each project's folder has its own README with more detail.

[GhostEngine](GhostEngine/) provides the shared graphics profiles, adaptive resolution, GPU timing and WebGL recovery used by Ghost Commander. Its [browser dashboard](GhostEngine/index.html) lets you try graphics profiles and benchmark a repeatable 3D flyby. See the [instructions](GhostEngine/README.md#open-the-dashboard) for setup and comparisons.

## How the site works

This repo is published with GitHub Pages at [jonragland.com](https://jonragland.com). The `index.html` at the root is the home page that links to each project, and every project folder is served at `jonragland.com/<folder-name>/`.

GitHub Pages serves the root of `main`. On each push to `main`, [Publish By The Sword](.github/workflows/pages.yml) tests and rebuilds the game. When the output changes, the workflow commits just the generated files and checks the Pages build. See [publishing and recovery](by-the-sword/README.md#publishing).

To add a project, put its folder in the repo with an `index.html` inside, then copy one of the cards in `apps.html`.

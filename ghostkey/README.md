# GHOSTKEY
Learn Python by hacking. Static site, no build step.

Run locally (workers and fetch need http, not file://):

    python3 -m http.server 8000   # then open http://localhost:8000

Files: index.html, style.css, game.js (UI and game logic), engine.js and worker.js (Python runtime),
levels/lessons.json (lessons, drills, build steps, skip exams), levels/contracts.json (contracts, fixers, tools).

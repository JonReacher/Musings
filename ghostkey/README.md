# GHOSTKEY
Learn Python by hacking. Static site, no build step.

Run locally (Web Workers need http, not file://):

    python3 -m http.server 8000   # then open http://localhost:8000

Files: index.html (markup), style.css, game.js (levels, contracts, UI), engine.js (Python runtime bridge), worker.js (Pyodide worker).

# GD&T Quiz

Practice geometric dimensioning and tolerancing with 48 drawing-based questions. The quiz uses **ASME Y14.5-2018** conventions and millimeters. The SVG figures are original, simplified excerpts for instruction. Use the dimensions and assumptions in the question. For production decisions, check the complete drawing, applicable standard and inspection requirements.

## Run

Open `gdt-quiz/index.html` in a recent browser, or serve the Musings checkout and visit [the quiz](http://127.0.0.1:4173/gdt-quiz/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

The app requires no installation, build, server-side code or external services. It uses the local Inter and IBM Plex Mono fonts already in Musings, with system fallbacks.

## Take the quiz

- Select one of five answers or enter a number in millimeters and press **Check answer**. Each first answer earns zero or one point immediately. The explanation shows how to interpret the control or work through the calculation.
- Enlarge a drawing to zoom in. **Reference** has a symbol key and quick reminders. **Question map** lets you jump to a topic or return to flagged items. A skipped question remains unanswered and comes back before results.
- Use **A–E** to answer, **F** to flag, **←** and **→** to navigate and **Escape** to close a panel.
- Review scores by section or retry missed questions without changing the original score. Restart clears the attempt and reshuffles the answer choices. Progress stays in this browser when local storage is available.

| Questions | Practice |
|---|---|
| 01–06 | Read dimensions, controls and datums, then assess a bowed pin under Rule #1 |
| 07–12 | Evaluate form and orientation using free and datum-constrained zones |
| 13–18 | Build datum reference frames, interpret targets and calculate available movement |
| 19–24 | Convert coordinate errors to diametric position and check tilted axes |
| 25–30 | Calculate bonus tolerance, virtual condition and shared datum movement |
| 31–36 | Interpret profile disposition and distinguish circular from total runout |
| 37–42 | Compare composite and separate controls, projected zones and functional gages |
| 43–48 | Allocate assembly tolerances, reconcile inspection results and find a feasible common setup |

## Maintain and verify

`drawings.js` creates the figures and text alternatives. `questions.js` holds 30 multiple-choice and 18 numeric problems. The first choice in the source is the answer key. `quiz.js` shuffles the displayed order and stores it with each attempt. When changing question or choice identities, increment the storage key version.

With the local server running as above, use Python Playwright and Chromium to run the optional browser checks.

```sh
python3 gdt-quiz/tests/quiz.py
```

Set `CHROME` to a local Chromium executable or `QUIZ_URL` to a different test URL as needed. The checks use an independent answer key, recompute the numeric answers, check all figures at five widths, and exercise scoring, navigation, recovery, review and retries.

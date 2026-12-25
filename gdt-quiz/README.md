# GD&T Quiz

Practice geometric dimensioning and tolerancing with **100 drawing-based questions across 50 topics**. Each topic comes up twice in its section, first as a foundation question and later as an application. The quiz uses **ASME Y14.5-2018** conventions and millimeters. The SVG figures are original, simplified excerpts for instruction. Use the dimensions and assumptions in the question. For production decisions, check the complete drawing, applicable standard and inspection requirements.

## Run

Open `gdt-quiz/index.html` in a recent browser, or serve the Musings checkout and visit [the quiz](http://127.0.0.1:4173/gdt-quiz/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

The app requires no installation, build, server-side code or external services. It uses the local Inter and IBM Plex Mono fonts already in Musings, with system fallbacks.

## Take the quiz

- Select one of five answers or enter a number in millimeters and press **Check answer**. Each first answer earns zero or one point immediately. The main quiz includes 36 five-choice questions and 64 numerical problems.
- After a miss, read how the feature works, the reasoning for that drawing and a practical inspection check. The foundational multiple-choice questions also explain the specific error in your chosen answer.
- Select **Start follow-up**. Answer **two in a row correctly** on that topic to continue. A miss provides another worked example and resets the streak. **Review** reopens the original drawing and explanation. There is no attempt limit. Numerical examples vary the data and the task. Conceptual cases rotate through a finite set and can recur with extended practice.
- Practice scores stay separate. Completing a follow-up round preserves the first-attempt score and the second scheduled question on that topic. A reload restores the current exercise and streak when storage is available.
- Enlarge a drawing to zoom in. **Reference** has a symbol key and quick reminders. **Question map** pairs the two questions for each topic. You can jump between questions or return to flags outside follow-up rounds. A skipped question remains unanswered and comes back before results.
- Use **A–E** to answer, **F** to flag, **←** and **→** to navigate and **Escape** to close a panel.
- Review scores by section or retry missed questions without changing the original score. Restart and **Retry missed** randomly move every choice to another letter. Reloading, navigating and reviewing preserve the current order. Progress stays in this browser when local storage is available.

| Questions | Practice |
|---|---|
| 01–12 | Read dimensions, controls and datums, then assess a bowed pin under Rule #1 |
| 13–28 | Evaluate form and orientation using free and datum-constrained zones |
| 29–40 | Build datum reference frames, interpret targets and calculate available movement |
| 41–52 | Convert coordinate errors to diametric position and check tilted axes |
| 53–64 | Calculate bonus tolerance, virtual condition and shared datum movement |
| 65–76 | Interpret profile disposition and distinguish circular from total runout |
| 77–88 | Compare composite and separate controls, projected zones and functional gages |
| 89–100 | Allocate assembly tolerances, reconcile inspection results and find a feasible common setup |

## Maintain and verify

`drawings.js` creates the figures and text alternatives. `questions.js` holds the foundations and distractor feedback. `topics.js` pairs each foundation with its teaching notes and application generator. Variant 0 supplies the scheduled application. Positive variants supply the practice questions. Each assembled choice list has the key first. `quiz.js` randomly selects an order that moves each choice from its prior position. Saved attempts preserve their displayed order, including the letters used for feedback. When changing question or choice identities, increment the storage key version.

With the local server running as above, use Python Playwright and Chromium to run the optional browser checks.

```sh
python3 gdt-quiz/tests/quiz.py
```

Set `CHROME` to a local Chromium executable or `QUIZ_URL` to a different test URL as needed. The checks use an independent answer key, recompute the numeric answers, check all figures at five widths, and exercise scoring, navigation, follow-up streaks, repeated misses, recovery, review and retries.

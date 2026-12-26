# By The Sword sessions

Start a new cloud task in Musings on the branch containing the last handoff.
Send **“Continue By The Sword.”** Use the current number and title for the chat, for example **By The Sword — 34 · Return**.

## Gameplay expansion

Use the [four-phase brief](GAMEPLAY_EXPANSION.md) and [current handoff](SESSION_HANDOFF.md). Each expansion session covers one phase. Read the current rules and [save interfaces](CAREER_INTERFACES.md), compare two choices from the same career, check a reload and record the result before moving on. The completed sandbox numbering stays at 36. Through Phase 3, rerun the [manufacturing comparison](CAREER_PACING.md#phase-3-with-different-manufacturing-histories) and the [collector journey](../identity.browser.test.cjs) when changing ordinary arrivals, ownership or recognition.

## UX improvement sessions

The [UX improvement roadmap](UX_ROADMAP.md) is a separate workstream. The owner prioritized five workshop interfaces on one branch. See the [handoff](SESSION_HANDOFF.md) and [screenshots](ux-checks/README.md) before starting further work. The original ticket sequence begins with UX-00A–H. It is not part of the completed numbered sandbox sessions. Begin with **“Implement By The Sword UX-00A”** and complete its presence/discovery prerequisites in order. To work on one later change, prompt **“Implement By The Sword UX-01”** (substitute the desired ticket), following that ticket's [Codex template](UX_ROADMAP.md#reusable-codex-prompt-one-ticket-at-a-time) and linked [visual reference gallery](ux-examples/reference-images/README.md). Treat all linked images as **examples, not approved final UI**. Implement one ticket per branch/PR, preserve controller access and v14 saves, record test results, and stop before the next ticket.

## Debug sessions

Send **“Continue By The Sword debug.”** Use the first open [debug session](DEBUG_SESSIONS.md) and its own ID, for example **By The Sword — Debug D01 · First nails at the Forge**. To target a particular issue, send **“By The Sword debug D04.”** Check that row’s prerequisites first.

Follow [Resume](#resume) and [Finish a session](#finish-a-session) using the debug table for scope and progress. Keep the row open until its checks pass. Update affected player instructions and tests with each fix. Record results, outstanding player checks and the exact next debug action in the [handoff](SESSION_HANDOFF.md) and log. Mark a verified row with a link to its evidence. Stop after one row. Keep the sandbox number, next action and roadmap intact.

## Topic starters

The optional topic starters below organize discussions. They preserve the same numbered progress.
For a specific change, add the goal to the end. A title alone doesn't transfer chat history.

| Suggested title | Starter |
| --- | --- |
| By The Sword — Sandbox | Continue By The Sword from the [active sandbox roadmap](CAMPAIGN_ROADMAP.md#sandbox-development). |
| By The Sword — Combat | Continue By The Sword — Combat from the handoff. |
| By The Sword — Graphics | Continue By The Sword — Graphics from the handoff. |
| By The Sword — Economy | Continue By The Sword — Economy from the handoff. See [negotiating a sale](GAME_DESIGN.md#negotiating-a-sale) and [what a fortune buys](GAME_DESIGN.md#what-a-fortune-buys). |
| By The Sword — World Map | Continue By The Sword — World Map from the handoff. |
| By The Sword — Forge tuning | Use the [playtest and calibration notes](FORGE_TUNING.md) for this separate task. |
| By The Sword — Bug Fixes | Continue By The Sword — Bug Fixes from the handoff. For the opening playtest use [Debug](#debug-sessions). |

## Resume

1. Read [the handoff](SESSION_HANDOFF.md), [the sandbox design](GAME_DESIGN.md#sandbox-career) and [the replayability tests](GAME_DESIGN.md#replayability-tests), then check the latest relevant [log entry](DEVELOPMENT_LOG.md), [decisions](DECISIONS.md) and Git history. From the repository root run `git status -sb` and `git log -5 --oneline -- by-the-sword`.
2. State what is complete, what is uncertain and the next check. Follow the user's current request. A plain continuation resumes the earliest unfinished active sandbox row. An explicit debug request follows the [debug sessions](#debug-sessions). Historical log entries about the cave no longer set priorities. Separate tasks keep the numbered position intact.
3. Use the [sandbox roadmap](CAMPAIGN_ROADMAP.md#sandbox-development) or [debug table](DEBUG_SESSIONS.md) for the selected session’s prerequisites and stopping point. See the [game README](../README.md) for builds and tests. Test in `dist/` and let the [release workflow](../README.md#publishing) update generated files after the merge to `main`.

## Finish a session

- Refresh the heading, progress table and scope in [the handoff](SESSION_HANDOFF.md). Record the last verified number, current number and title, what changed, checks passed or outstanding, blockers and the exact first action for the next chat. Update affected topic notes.
- For a gameplay change, describe the new choice for the smith, how a different choice can change later opportunities, and which replayability checks were tried or remain open. Distinguish automated results from player feedback.
- If a prerequisite or required check is missing, keep the same number and state how to resume. Only after the row passes, mark it verified, point to the immediately following row and stop. After the final row, record completion. Never infer completion from a chat title or an earlier setup test.
- Append a dated [development log](DEVELOPMENT_LOG.md) entry with topic, starting revision, changes and files, checks and outcomes, remaining risks and the next action. Label untested work. Record durable choices and their rationale in [decisions](DECISIONS.md).
- Include the notes with the work in the same change. Report the branch and commit if available, plus any uncommitted work. Never describe changes as merged without checking.
- A new cloud task sees the files on its starting revision. Continue on the same branch or merge the work before starting from main. If sessions overlap, reconcile both log entries and handoff rows when combining changes. Keep work on shared saves and UI sequential.

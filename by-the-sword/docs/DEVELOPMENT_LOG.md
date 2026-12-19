# By The Sword · Development log

Append entries in chronological order. Keep current tasks in [the handoff](SESSION_HANDOFF.md).

## Baseline · 0e2212c · Session setup

- PR #33 documented the campaign direction and numbered [roadmap](CAMPAIGN_ROADMAP.md). The preceding map work is in PR #32.
- Earlier cloud setup verified the build, workshop assets, all nine simulation suites and the Chromium straw knight trial. These results apply to the baseline only.
- Added repository instructions, [session starters](SESSIONS.md), a handoff, this log and [decisions](DECISIONS.md). No game code, save data or published assets changed.
- Remote HEAD matched the baseline. Documentation links and anchors passed validation. Verify the starting revision before continuing. The initial Mara-first suggestion was superseded below.

## Entry format

Use a heading with the date, topic and starting revision. Include the change and affected files, checks with results, outstanding risks or decisions, and one concrete next action.

## 2026-12-19 · Session order · 24d2b3a

Updated AGENTS.md, SESSIONS.md, SESSION_HANDOFF.md, CAMPAIGN_ROADMAP.md and DECISIONS.md to track the first unfinished row. Checked the sequence and documentation links. No gameplay changed or game tests ran. Session 01 remains unstarted. Begin by checking existing URLs and save restores before the rename.

## 2026-12-19 · Session 01 · Identity · 4dedd9e

Moved the game to `by-the-sword/`, changed the title and header, refreshed the gallery screenshot and updated apps.html, AGENTS.md, both READMEs, workshop.py and current documentation paths. Kept revision-specific links intact. Added a same-origin forwarding page at the old path. No changes to gameplay, save code or release bundles.

Verified the original checkout in local Chromium. Saved day one at Rest, slept and captured both saves. Reload restored day two and loading the named slot restored day one. Repeated with the captured storage after the move, including the old URL with a query and fragment and a direct visit to the new URL. The old index, gallery link, image and brand also passed. npm ci and bash build.sh passed, and local Markdown file targets resolved. Production routing remains untested until release.

Session 01 verified. Start 02 by tracing the River Gate layout and the walking and journal station lookups in first.ts, interior.ts and workshop.ts.

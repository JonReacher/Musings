# By The Sword sessions

Start a new cloud task in Musings on the branch containing the last handoff.
Use a title below if naming is available. Paste the matching starter as the first message.
For a specific change, add the goal to the end. A title alone doesn't transfer chat history.

| Suggested title | Starter |
| --- | --- |
| By The Sword — Campaign | Continue By The Sword — Campaign from the handoff. |
| By The Sword — Combat | Continue By The Sword — Combat from the handoff. |
| By The Sword — Graphics | Continue By The Sword — Graphics from the handoff. |
| By The Sword — Economy | Continue By The Sword — Economy from the handoff. |
| By The Sword — World Map | Continue By The Sword — World Map from the handoff. |
| By The Sword — Bug Fixes | Continue By The Sword — Bug Fixes from the handoff. |

## Resume

1. Read [the handoff](SESSION_HANDOFF.md), then check the latest relevant [log entry](DEVELOPMENT_LOG.md), [decisions](DECISIONS.md) and Git history. From the repository root run `git status -sb` and `git log -5 --oneline -- makers-mark`.
2. State what is complete, what is uncertain and the next check. Follow the user's current request. For a topic with no open task, inspect the listed starting point and ask for the intended change before inventing a feature.
3. Use the [campaign roadmap](CAMPAIGN_ROADMAP.md) for prerequisites and stopping points. See the [game README](../README.md) for builds and tests. Keep release bundles and deployment separate from development.

## Finish a session

- Update the affected row in [the handoff](SESSION_HANDOFF.md). Keep one current summary per topic. Update the default next step when the priority changes. Preserve unrelated rows and unresolved issues.
- Append a dated [development log](DEVELOPMENT_LOG.md) entry with topic, starting revision, changes and files, checks and outcomes, remaining risks and the next action. Label untested work. Record durable choices and their rationale in [decisions](DECISIONS.md).
- Include the notes with the work in the same change. Report the branch and commit if available, plus any uncommitted work. Never describe changes as merged without checking.
- A new cloud task sees the files on its starting revision. Continue on the same branch or merge the work before starting from main. If sessions overlap, reconcile both log entries and handoff rows when combining changes. Keep work on shared saves and UI sequential.

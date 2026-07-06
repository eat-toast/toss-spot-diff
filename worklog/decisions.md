# Decisions

## 2026-07-07

- Keep worklog files inside the project at `worklog/`, not in the higher-level workspace root, so Toss game context does not mix with sibling projects.
- Treat `worklog/CURRENT.md` as the first file to read when resuming work.
- Use dated files such as `worklog/2026-07-07.md` for detailed daily history.
- Use this file for durable decisions that should outlive a single work session.
- Keep Toss and Microsoft versions as separate app shells over one shared game core instead of duplicating the game.

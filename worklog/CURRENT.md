# Current Worklog

Last updated: 2026-07-07

## Current State

- The project now separates platform shells from shared game code.
- Toss-specific files live in `apps/toss`.
- Microsoft Store/PWA-specific files live in `apps/microsoft`.
- Shared gameplay, level data, answer coordinates, and level images live in `packages/game-core`.
- Platform and QA docs live in `docs`.

## Verified

- `npm run lint` passed after the folder split.
- `npm run build:toss` passed and generated `game-spot-diff.ait`.
- `npm run build:ms` passed and generated `apps/microsoft/dist`.

## Next

- Prepare Microsoft Store assets under `apps/microsoft/public/store-assets`.
- Decide whether the Microsoft version remains PWA-first or gets MSIX/Electron packaging.
- Confirm what Toss accepts as rating evidence: Store URL, visible age rating, IARC certification code, and screenshots.
- Keep future levels under `packages/game-core/src/levels`.

## Watchouts

- `package-lock.json` was not refreshed for the new workspace layout because offline npm cache lacked `react-native`.
- Do not duplicate game logic between `apps/toss` and `apps/microsoft`; put shared behavior in `packages/game-core`.
- AIT build failed once when the app package declared `@toss-spot-diff/game-core` as a dependency. The app now imports the shared core by relative path.

## Start Here

1. Read this file.
2. Check `git status --short`.
3. Open the relevant platform checklist in `docs/platforms`.
4. After working, update this file and append a dated note in `worklog/YYYY-MM-DD.md`.

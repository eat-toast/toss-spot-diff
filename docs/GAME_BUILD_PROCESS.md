# Game Build Process

This document describes how to build and extend the shared spot-the-difference game used by the Toss and Microsoft builds.

For answer coordinate rules and level QA details, always read `DIFFERENCE_GAME_NOTES.md` first.

## Goal

Build a very small Apps in Toss game that can be tested quickly:

1. Show two similar images side by side.
2. Let the user tap differences in the right image.
3. Count found differences.
4. Provide an answer reveal mode for QA.
5. Build the target platform artifact.

## Project Structure

- `packages/game-core/src/SpotDiffGame.tsx`: game state, level data, hotspot rendering
- `packages/game-core/src/SpotDiffGame.css`: mobile layout, side-by-side board, answer/found marker styling
- `packages/game-core/src/levels`: shared level images and metadata
- `apps/toss/granite.config.ts`: Apps in Toss app metadata
- `apps/microsoft`: Microsoft Store/PWA app shell
- `docs/DIFFERENCE_GAME_NOTES.md`: coordinate rules, current answers, level QA checklist

## Build Loop

1. Define the level concept.
2. Draw the original scene and changed scene.
3. Record each answer in image pixel coordinates.
4. Turn on `정답보기` and visually inspect every marker.
5. Tap every answer and confirm score changes correctly.
6. Run `npm run lint`.
7. Run `npm run build:toss` or `npm run build:ms`.
8. Upload the target platform artifact only after visual QA passes.

## Difference Design Rules

Good differences are easy to explain and easy to tap:

- Use clear changes: color, size, position, missing object, added object.
- Avoid tiny pixel-level differences.
- Keep every answer at least one tappable radius away from another answer.
- Make the right image the interactive image.
- Keep the left image as a stable reference.
- Keep the number of differences small for early MVP testing.

For this MVP, use 5 answers per level.

## Coordinate Workflow

The current image-based level uses the source image pixel space.

When adding a difference:

1. Find the changed visual element in the right image.
2. Choose the center point in image pixel coordinates.
3. Set `x`, `y`, and `radius` in the `differences` array.
4. Do not write hotspot positions as percentages.
5. Let the code convert image coordinates to CSS percentages.

The exact coordinate rule lives in `DIFFERENCE_GAME_NOTES.md`.

## QA Checklist

Before shipping a new level:

1. Open the local app.
2. Press `정답보기`.
3. Confirm every numbered ring is centered on the actual changed object.
4. Confirm the ring is large enough to tap comfortably.
5. Press `숨기기`.
6. Tap each difference manually.
7. Confirm the score reaches `5/5`.
8. Press `다시하기`.
9. Confirm score resets to `0/5`.
10. Run `npm run lint`.
11. Run the target build command.

## Common Mistake

Do not separate the visible difference from its answer coordinate in your thinking.

Bad workflow:

1. Draw two scenes.
2. Guess answer percentages later.

Better workflow:

1. Create the changed object.
2. Immediately write its answer coordinate next to the level data.
3. Verify it with `정답보기`.

The next refactor should move toward data-defined scene objects so each changed object and its answer hotspot live together.

## Platform Commands

Start local development:

```bash
npm run dev
npm run dev:toss
npm run dev:ms
```

Run checks:

```bash
npm run lint
npm run build:toss
npm run build:ms
```

The Toss build creates an `.ait` artifact under `apps/toss`. The Microsoft build creates a web build under `apps/microsoft/dist`.

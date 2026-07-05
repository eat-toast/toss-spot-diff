# Game Build Process

This document describes how to build and extend the Toss spot-the-difference game.

For answer coordinate rules and level QA details, always read `DIFFERENCE_GAME_NOTES.md` first.

## Goal

Build a very small Apps in Toss game that can be tested quickly:

1. Show two similar images side by side.
2. Let the user tap differences in the right image.
3. Count found differences.
4. Provide an answer reveal mode for QA.
5. Build an `.ait` artifact for Toss console upload.

## Project Structure

- `src/App.tsx`: game state, SVG scene, difference data, hotspot rendering
- `src/App.css`: mobile layout, side-by-side board, answer/found marker styling
- `granite.config.ts`: Apps in Toss app metadata
- `DIFFERENCE_GAME_NOTES.md`: coordinate rules, current answers, level QA checklist
- `GAME_BUILD_PROCESS.md`: overall game-making workflow

## Build Loop

1. Define the level concept.
2. Draw the original scene and changed scene.
3. Record each answer in SVG coordinates.
4. Turn on `정답보기` and visually inspect every marker.
5. Tap every answer and confirm score changes correctly.
6. Run `npm run lint`.
7. Run `npm run build`.
8. Upload the generated `.ait` file only after visual QA passes.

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

The scene SVG uses `viewBox="0 0 320 420"`.

When adding a difference:

1. Find the changed visual element in the right image.
2. Choose the center point in SVG coordinates.
3. Set `svgX`, `svgY`, and `radius` in the `differences` array.
4. Do not write hotspot positions as percentages.
5. Let the code convert SVG coordinates to CSS percentages.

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
11. Run `npm run build`.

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

## Apps in Toss Commands

Start local development:

```bash
npm run dev
```

Run checks:

```bash
npm run lint
npm run build
```

The build creates:

```text
toss-spot-diff.ait
```

Upload this `.ait` file in the Apps in Toss console after QA passes.

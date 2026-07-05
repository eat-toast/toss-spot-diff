# Difference Game Notes

## Coordinate rule

The scene SVG uses `viewBox="0 0 320 420"`.
Store answer hotspots in the same SVG coordinate system:

- `svgX`: center x of the changed element
- `svgY`: center y of the changed element
- `radius`: tappable radius around the changed element

Do not store answer positions as hand-written percentages. Convert from SVG coordinates in code so the answer marker stays aligned with the drawing.

## Current level answers

1. Sun color and position: `(264, 70)`
2. Kite color and position: `(216, 128)`
3. Left window color: `(91, 240)`
4. Flower size: `(254, 322)`
5. Ball color: `(64, 323)`

## QA flow for every new level

1. Turn on `정답보기`.
2. Check each numbered marker is centered on the visual difference in the right image.
3. Tap each marker once and confirm the score increases by one.
4. Run `npm run lint`.
5. Run `npm run build` and upload the generated `.ait` only after the visual check passes.

## Better production workflow

For the next version, define each scene element as data instead of drawing the two SVGs by hand. A level can then describe differences like:

- original: `{ fill: "#FF6B8A" }`
- changed: `{ fill: "#FFE066" }`
- answer: `{ svgX: 64, svgY: 323, radius: 24 }`

That keeps the visible change and answer hotspot next to each other in the same data object.

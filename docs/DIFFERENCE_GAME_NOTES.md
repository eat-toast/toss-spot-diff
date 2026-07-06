# Difference Game Notes

## Coordinate rule

The current image-based level uses the original image pixel space.
Store answer hotspots in the same image coordinate system:

- `x`: center x of the changed element
- `y`: center y of the changed element
- `radius`: tappable radius around the changed element

Do not store answer positions as hand-written percentages. Convert from image coordinates in code so the answer marker stays aligned with the drawing.

## Current level answers

1. 파라솔 무늬: `(226, 719)`
2. 서핑보드 줄무늬: `(392, 907)`
3. 모래성 깃발: `(679, 861)`
4. 비치볼 색상: `(890, 1082)`
5. 사라진 조개: `(505, 1430)`

## QA flow for every new level

1. Turn on `정답보기`.
2. Check each numbered marker is centered on the visual difference in the right image.
3. Tap each marker once and confirm the score increases by one.
4. Run `npm run lint`.
5. Run the target build command and upload only after the visual check passes.

## Better production workflow

For the next version, define each generated difference as structured data next to the image metadata. A level can then describe differences like:

- original: `{ fill: "#FF6B8A" }`
- changed: `{ fill: "#FFE066" }`
- answer: `{ x: 890, y: 1082, radius: 58 }`

That keeps the visible change and answer hotspot next to each other in the same data object.

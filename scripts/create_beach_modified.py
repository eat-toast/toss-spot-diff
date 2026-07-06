from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
LEVEL_DIR = ROOT / "packages" / "game-core" / "src" / "levels" / "beach_01"
ORIGINAL = LEVEL_DIR / "original.png"
MODIFIED = LEVEL_DIR / "modified.png"


def main() -> None:
    image = Image.open(ORIGINAL).convert("RGBA")
    overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # These edits mirror the answer coordinates in metadata.json and App.tsx.
    draw.ellipse((181, 674, 271, 764), fill=(47, 128, 237, 225))
    draw.rounded_rectangle((371, 772, 413, 1016), radius=21, fill=(45, 211, 111, 230))
    draw.polygon([(660, 836), (714, 852), (660, 874)], fill=(47, 128, 237, 255))
    draw.ellipse((828, 1020, 952, 1144), fill=(139, 92, 246, 210))
    draw.ellipse((431, 1388, 579, 1472), fill=(247, 217, 155, 245))

    Image.alpha_composite(image, overlay).convert("RGB").save(MODIFIED, quality=95)
    print(MODIFIED)


if __name__ == "__main__":
    main()

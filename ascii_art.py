"""Command-line ASCII art converter (companion to the web app).

Usage: python ascii_art.py photo.jpg [width] > out.txt
Requires: pip install pillow
"""
import sys
from PIL import Image, ImageOps

CHARS = " .:-=+*#%@"  # lightest -> densest


def to_ascii(path, width=110, chars=CHARS):
    img = ImageOps.autocontrast(Image.open(path).convert("L"))
    w, h = img.size
    height = max(1, int(width * h / w * 0.5))
    img = img.resize((width, height))
    px = img.tobytes()
    dense_first = chars[::-1]  # dark pixel -> dense character
    n = len(dense_first) - 1
    return "\n".join(
        "".join(dense_first[px[y * width + x] * n // 255] for x in range(width))
        for y in range(height)
    )


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    print(to_ascii(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 110))

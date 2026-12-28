"""Generates every logo file in public/brand (and the site icon) from one set of numbers.

    python3 scripts/brand-logo.py path/to/Geist-SemiBold.ttf|woff2   # needs fonttools + brotli

The mark: an up arrow that is also a roof, lifted off a folded base by one even gap.
Keep MARK in sync with src/components/ui/Logo.tsx and films/launch/lib.js.
"""
import math
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

# Half width, slope rise, vertical band thickness, gap, base bar height (100-unit box).
HALF, RISE, BAND, GAP, BASE, APEX = 42, 30, 22, 9.5, 20, 6
n = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
L, C, R = 50 - HALF, 50, 50 + HALF
top = APEX + BAND + GAP            # apex of the base's slope
low = 94                           # bottom edge
inner = C - (low - BASE - (top + BAND)) * HALF / RISE
ROOF = f"M{L} {APEX+RISE}L{C} {APEX}L{R} {APEX+RISE}V{APEX+RISE+BAND}L{C} {APEX+BAND}L{L} {APEX+RISE+BAND}Z"
FOLD = f"M{L} {n(top+RISE)}L{C} {n(top)}V{n(top+BAND)}L{n(inner)} {low-BASE}H{R}V{low}H{L}Z"
MARK = ROOF + FOLD
INK, GREEN, WHITE = "#0a0f0c", "#19e36b", "#ffffff"

font = TTFont(sys.argv[1])
gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm

def word(text, size, x, base, track=-0.045):
    pen, s = SVGPathPen(gs, lambda v: f"{v:.1f}".rstrip("0").rstrip(".")), size / upm
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, base)))
        x += gs[g].width * s + track * size
    return pen.getCommands(), x

def svg(w, h, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img" aria-label="Elevated Tech">{body}</svg>\n'

out = Path(__file__).parent.parent / "public/brand"; out.mkdir(exist_ok=True)
W, end = word("Elevated Tech", 74, 122, 77)
for name, mark, text in (("logo", INK, INK), ("logo-white", GREEN, WHITE), ("logo-mono-white", WHITE, WHITE)):
    (out / f"{name}.svg").write_text(svg(math.ceil(end + 8), 100, f'<path fill="{mark}" d="{MARK}"/><path fill="{text}" d="{W}"/>'))
for name, c in (("mark-ink", INK), ("mark-green", GREEN), ("mark-white", WHITE)):
    (out / f"{name}.svg").write_text(svg(100, 100, f'<path fill="{c}" d="{MARK}"/>'))
tile = lambda r, k: svg(512, 512, f'<rect width="512" height="512" rx="{r}" fill="{INK}"/><g transform="translate({256-50*k:g} {256-50*k:g}) scale({k:g})"><path fill="{GREEN}" d="{MARK}"/></g>')
(out / "app-icon.svg").write_text(tile(116, 3.1))
(out / "avatar.svg").write_text(tile(0, 2.7))
(out.parent.parent / "src/app/icon.svg").write_text(tile(116, 3.6))
print(MARK)

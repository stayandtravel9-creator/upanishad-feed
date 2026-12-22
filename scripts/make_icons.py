"""Draws the app icons in the palette's colours.

Usage: python3 scripts/make_icons.py "#062A30" "#F6B93B"   (ground, accent)
Needs: pip install cairocffi
"""
import math, os, sys
import cairocffi as cairo

ground, accent = sys.argv[1], sys.argv[2]
rgb = lambda h: tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
root = os.path.join(os.path.dirname(__file__), '..')

def draw(path, size, bg, scale, mono=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    x = cairo.Context(s)
    if bg:
        x.set_source_rgb(*rgb(ground)); x.paint()
    col = (1, 1, 1) if mono else rgb(accent)
    for r, a, w in [(0.36, 0.35, 0.012), (0.25, 0.6, 0.014), (0.14, 1.0, 0.018)]:
        x.set_source_rgba(*col, 1.0 if mono else a); x.set_line_width(size * w * scale)
        x.arc(size / 2, size / 2, size * r * scale, 0, 2 * math.pi); x.stroke()
    x.set_source_rgba(*col, 1); x.arc(size / 2, size / 2, size * 0.05 * scale, 0, 2 * math.pi); x.fill()
    s.write_to_png(os.path.join(root, path))

draw('assets/icon.png', 1024, True, 1.0)
draw('assets/android-icon-foreground.png', 1024, False, 0.62)
draw('assets/android-icon-monochrome.png', 1024, False, 0.62, mono=True)
draw('assets/splash-icon.png', 1024, False, 0.8)
draw('assets/favicon.png', 64, True, 1.0)
for n in (192, 512, 180):
    draw(f'pwa/icon-{n}.png', n, True, 1.0)
s = cairo.ImageSurface(cairo.FORMAT_ARGB32, 1024, 1024); x = cairo.Context(s); x.set_source_rgb(*rgb(ground)); x.paint()
s.write_to_png(os.path.join(root, 'assets/android-icon-background.png'))
print('icons drawn')

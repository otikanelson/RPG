"""Draws what the windows of the game are made of: the page, the slate in the shop, and the leather of the bag.

    python3 tools/draw-paper.py Assets/Images/UI

It needs: pip install numpy opencv-python pillow. It writes Paper, Slate and Leather (all .webp).
The style files use them in styles/base.css."""
import sys
import numpy as np, cv2
from PIL import Image
OUT = sys.argv[1] + '/'

def noise(w, h, cells, seed, ch=None):
    g = np.random.RandomState(seed).rand(max(2, int(h / w * cells)) + 2, cells + 2).astype(np.float32)
    return cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)

def grid(w, h):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    return x, y

def paper(w, h, seed, base=(186, 160, 117), rough=1.0):
    """Old paper, as light: 1 = the base color."""
    p = sum(a * noise(w, h, c, seed + i) for i, (c, a) in enumerate(((3, .36), (9, .24), (30, .14), (120, .10), (420, .16))))
    fibre = cv2.GaussianBlur(np.random.RandomState(seed + 9).rand(h, w).astype(np.float32), (0, 0), sigmaX=5, sigmaY=.7)
    p = np.clip((p - .5) + (fibre - .5) * .35, -.5, .5) * rough
    img = np.array(base, np.float32)[None, None] * (1 + p[..., None] * np.array([.34, .42, .52], np.float32))
    # brown specks, the kind that old paper gets
    r = np.random.RandomState(seed + 20); x, y = grid(w, h); m = np.zeros((h, w), np.float32)
    for _ in range(int(w * h / 26000)):
        cx, cy, size = r.uniform(0, w), r.uniform(0, h), r.uniform(.8, 3.2); m = np.maximum(m, r.uniform(.12, .34) * np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / size ** 2))
    img *= (1 - m)[..., None]
    return img

def stain(img, cx, cy, r, a, seed):
    h, w = img.shape[:2]; x, y = grid(w, h)
    d = np.hypot(x - cx, y - cy) / r + (noise(w, h, 12, seed) - .5) * .5
    m = np.clip(1.15 - d, 0, 1) ** .6 * .5 + np.exp(-((d - 1.1) / .06) ** 2) * .55
    img *= (1 - a * m)[..., None]
    return img

def save(name, rgb, alpha=None, q=55):
    rgb = np.clip(rgb, 0, 255).astype(np.uint8)
    im = Image.fromarray(rgb, 'RGB') if alpha is None else Image.fromarray(np.dstack([rgb, np.clip(alpha * 255, 0, 255).astype(np.uint8)]), 'RGBA')
    im.save(OUT + name + '.webp', quality=q, method=6, alpha_quality=70)
    print(name, im.size)

def clean_page():
    """One clean page, for the windows and for the journal."""
    w = h = 800; img = paper(w, h, 120, (190, 164, 121)); stain(img, 640, 130, 120, .08, 131); stain(img, 120, 690, 90, .06, 132); x, y = grid(w, h)
    edge = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)); img *= (1 - .30 * np.exp(-edge / 34))[..., None]
    save('Paper', img, None, 72)

def slate():
    """The slate in Ragnor's shop. A lot of chalk has been wiped off it."""
    w, h = 1000, 720; r = np.random.RandomState(77); g = .5 + .5 * (noise(w, h, 6, 401) - .5) + .30 * (noise(w, h, 40, 402) - .5) + .34 * (r.rand(h, w).astype(np.float32) - .5)
    img = g[..., None] * np.array([58, 62, 62], np.float32); dust = np.zeros((h, w), np.float32)
    for i in range(16):                                                      # a wet sleeve has gone over it
        x0, y0, t, L = r.uniform(0, w), r.uniform(0, h), r.normal(0, .35), r.uniform(160, 460); one = np.zeros((h, w), np.float32)
        cv2.line(one, (int(x0), int(y0)), (int(x0 + L * np.cos(t)), int(y0 + L * np.sin(t))), 1.0, int(r.uniform(26, 60)), cv2.LINE_AA); dust = np.maximum(dust, cv2.GaussianBlur(one, (0, 0), 13) * r.uniform(.3, 1))
    streak = cv2.GaussianBlur(r.rand(h, w).astype(np.float32), (0, 0), sigmaX=22, sigmaY=1.3); img += (dust * (12 + 260 * (streak - .5)))[..., None]
    save('Slate', img, None, 52)

def leather():
    """Grey. The color comes from styles/base.css. It repeats without a seam."""
    n = 256; r = np.random.RandomState(3); pts = r.rand(1500, 2) * n; x, y = grid(n, n); best = np.full((n, n), 1e9, np.float32); second = best.copy()
    for px, py in pts:
        dx, dy = np.abs(x - px), np.abs(y - py); d = np.hypot(np.minimum(dx, n - dx), np.minimum(dy, n - dy)); second = np.where(d < best, best, np.minimum(second, d)); best = np.minimum(best, d)
    g = np.clip((second - best) / 3.4, 0, 1) ** .6; g = .55 + .16 * g - .012 * best; g += .3 * (np.roll(g, 1, 0) - np.roll(g, -1, 0))
    save('Leather', np.repeat((g * 200)[..., None], 3, 2), None, 50)

for f in (clean_page, slate, leather): f()

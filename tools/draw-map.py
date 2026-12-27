"""Draws the paper map of Beggerit.

    python3 tools/draw-map.py Assets/Images/UI/MapBeggerit.webp

It needs: pip install numpy scipy opencv-python cairocffi pillow, and three fonts installed on the computer:
English Towne (Assets/fonts), IM Fell English and Indie Flower (both free, from Google Fonts).
Everything is in map units: 1600 across, 960 down. data/MapData.js uses the same units, so move a place in both.
Tobin's notes are in NOTES, the streets in ROADS, and the places further down, one function each."""
import sys, math, random
import numpy as np, cv2, cairocffi as cairo
from scipy.spatial import cKDTree
W, H = 1600, 960
S = float(sys.argv[2]) if len(sys.argv) > 2 else 1.25
R = random.Random(11)
INK = (0.115, 0.07, 0.045)
RED = (0.42, 0.10, 0.06)

# ------------------------------------------------------------------ where everything is
P = dict(ASHEN=(120, 585), SQUARE=(455, 585), SHOP=(545, 372), ALLEY=(668, 500), BAZAAR=(880, 370), CHAPEL=(870, 165),
         HALL=(1108, 325), ROW=(865, 535), PASSAGES=(1035, 485), LANTERN=(1040, 645), GATE=(1238, 640))
ROADS = {
    'ASHEN SQUARE': [(120, 602), (190, 572), (250, 577), (318, 572), (390, 575), (455, 592)],
    'SQUARE SHOP': [(455, 592), (468, 520), (505, 455), (545, 398)],
    'SQUARE LANTERN': [(455, 592), (560, 655), (660, 670), (760, 690), (900, 704), (1040, 676)],
    'SHOP ALLEY': [(545, 398), (590, 420), (640, 450), (668, 505)],
    'ALLEY LANTERN': [(668, 505), (700, 575), (780, 618), (880, 632), (970, 640), (1040, 676)],
    'ALLEY BAZAAR': [(668, 505), (712, 470), (752, 415), (880, 380)],
    'BAZAAR CHAPEL': [(880, 380), (890, 300), (866, 240), (870, 190)],
    'BAZAAR ROW': [(880, 380), (888, 440), (872, 490), (865, 552)],
    'BAZAAR PASSAGES': [(880, 380), (950, 412), (1000, 445), (1035, 500)],
    'BAZAAR HALL': [(880, 380), (960, 362), (1030, 366), (1108, 368)],
    'PASSAGES HALL': [(1035, 500), (1080, 460), (1102, 420), (1108, 368)],
    'LANTERN GATE': [(1040, 676), (1100, 692), (1170, 672), (1238, 668)],
    'forest': [(1238, 668), (1300, 676), (1370, 650), (1440, 668), (1500, 650), (1560, 640)],
    'bridge': [(745, 690), (748, 745), (752, 800), (760, 860), (770, 915), (780, 965)],
}
WALL = [(318, 560), (326, 410), (396, 240), (556, 130), (760, 76), (962, 72), (1124, 132), (1216, 268), (1246, 450), (1240, 640), (1206, 800), (1082, 884), (884, 916), (660, 906), (470, 860), (352, 735)]
RIVER = [(-30, 812), (120, 790), (240, 752), (352, 742), (470, 706), (580, 722), (700, 752), (820, 772), (950, 768), (1080, 748), (1214, 772), (1320, 826), (1440, 832), (1630, 872)]

def smooth(pts, n=14):
    """Catmull-Rom through the points."""
    q = [pts[0]] + list(pts) + [pts[-1]]; out = []
    for i in range(1, len(q) - 2):
        p0, p1, p2, p3 = map(np.array, (q[i-1], q[i], q[i+1], q[i+2]))
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * ((2*p1) + (-p0+p2)*t + (2*p0-5*p1+4*p2-p3)*t*t + (-p0+3*p1-3*p2+p3)*t**3)))
    return out + [tuple(pts[-1])]
def offset(pts, d):
    a = np.array(pts, float); t = np.gradient(a, axis=0); t /= np.linalg.norm(t, axis=1)[:, None] + 1e-9
    return [tuple(p) for p in a + np.stack([-t[:, 1], t[:, 0]], 1) * d]

road = {k: smooth(v) for k, v in ROADS.items()}
river = smooth(RIVER, 24)

# Tobin's own notes. (words, middle, foot, width, turn, arrow, crossed out, in the town: keep the houses away)
NOTES = [      # width 0: worked out below
    ('us', 612, 366, 0, -8, [(593, 360), (584, 357), (576, 360)], False, True),
    ('door sticks', 440, 326, 0, -5, [(502, 318), (512, 325), (514, 338)], False, True),
    ('bites', 742, 298, 0, 4, [(712, 294), (700, 300), (695, 312)], False, True),
    ('bites!!', 408, 496, 0, -4, [(446, 492), (458, 499), (461, 511)], False, True),
    ('will feed you', 636, 226, 0, -5, [(710, 216), (722, 222), (725, 235)], False, True),
    ('will feed you', 1012, 262, 0, 4, None, True, True),
    ('will feed you too', 590, 842, 0, 3, None, True, True),
    ('will feed you', 1034, 158, 0, 4, [(1112, 164), (1122, 172), (1122, 186)], False, True),
    ('soup!', 1142, 612, 0, -8, [(1112, 612), (1102, 611), (1091, 616)], False, True),
    ('cold', 600, 742, 0, 9, None, False, False),
    ('not allowed', 1322, 562, 0, -6, [(1377, 556), (1392, 560), (1399, 577)], False, False),
]
_c = cairo.Context(cairo.ImageSurface(cairo.FORMAT_ARGB32, 4, 4)); _c.select_font_face('Indie Flower'); _c.set_font_size(28)
NOTES = [(n[0], n[1], n[2], _c.text_extents(n[0])[4]) + n[4:] for n in NOTES]
# ------------------------------------------------------------------ the paper
def noise(w, h, cells, seed):
    g = np.random.RandomState(seed).rand(int(h / w * cells) + 2, cells + 2).astype(np.float32)
    return cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)
w, h = int(W * S), int(H * S)
paper = np.zeros((h, w), np.float32)
for i, (c, a) in enumerate(((5, .34), (13, .24), (40, .16), (150, .12), (520, .14))): paper += a * noise(w, h, c, 30 + i)
fibre = cv2.GaussianBlur(np.random.RandomState(4).rand(h, w).astype(np.float32), (0, 0), sigmaX=5, sigmaY=.7)
paper = np.clip(paper + (fibre - .5) * .55 - .5, -.5, .5)
base = np.array([92, 134, 164], np.float32)          # B G R of old paper
img = base[None, None] * (1 + paper[..., None] * np.array([.75, .62, .5], np.float32))
# darker towards the edges, and stains
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); u, v = xx / w, yy / h
edge = np.minimum(np.minimum(u, 1 - u) * W, np.minimum(v, 1 - v) * H)
rough = (noise(w, h, 16, 71) - .5) * 26 + (noise(w, h, 60, 72) - .5) * 14 + (noise(w, h, 260, 73) - .5) * 5
torn = edge + rough                                    # how far from the torn edge
burn = np.clip(1 - (torn - 9) / 46, 0, 1) ** 2
img *= (1 - .78 * burn)[..., None]
img *= (1 - .30 * np.clip(((u - .5) ** 2 * 2.6 + (v - .5) ** 2 * 2.6), 0, 1))[..., None]
def stain(cx, cy, r, a, seed, ring=False):
    d = np.hypot(xx / S - cx, (yy / S - cy)) / r + (noise(w, h, 22, seed) - .5) * (.1 if ring else .5)
    m = np.exp(-((d - 1) / .035) ** 2) * (.55 + .45 * noise(w, h, 9, seed + 1)) if ring else np.clip(1.15 - d, 0, 1) ** .6 * .55 + np.exp(-((d - 1.1) / .06) ** 2) * .6
    return 1 - a * m
for args in ((1330, 150, 120, .16, 81), (250, 880, 150, .15, 83), (690, 260, 90, .09, 85), (1470, 880, 170, .2, 87)): img *= stain(*args)[..., None]
img *= stain(1148, 566, 43, .30, 91, True)[..., None]       # somebody has put a mug down on it
# folds
for pos, vert in ((400, 1), (800, 1), (1200, 1), (480, 0)):
    d = ((xx if vert else yy) / S - pos) + (noise(w, h, 7, int(pos) + vert) - .5) * 5
    img *= (1 - .26 * np.exp(-((d - 1.1) / 1.5) ** 2) + .13 * np.exp(-((d + 2.2) / 2.4) ** 2) - .05 * np.exp(-(d / 14) ** 2))[..., None]
alpha = np.clip((torn - 6) * 1.3, 0, 1)

surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h); c = cairo.Context(surf); c.scale(S, S)
c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)

# ------------------------------------------------------------------ the pen
def path(pts, close=False, wob=.45):
    first = True
    for i, (x, y) in enumerate(pts):
        x += R.uniform(-wob, wob); y += R.uniform(-wob, wob)
        if first: c.move_to(x, y); first = False
        else: c.line_to(x, y)
    if close: c.close_path()
def line(pts, lw=1.1, a=.86, col=INK, close=False, wob=.45):
    path(pts, close, wob); c.set_source_rgba(*col, a); c.set_line_width(lw * R.uniform(.85, 1.15)); c.stroke()
def fill(pts, col, a=1, wob=0):
    path(pts, True, wob); c.set_source_rgba(*col, a); c.fill()
PAPER = (0.70, 0.565, 0.40)
def shape(pts, wash=None, lw=1.1, a=.88, body=PAPER, ba=.93):
    fill(pts, body, ba)
    if wash: fill(pts, wash[:3], wash[3])
    line(pts, lw, a, close=True)
def hatch(poly, step=2.6, ang=60, lw=.55, a=.6):
    c.save(); path(poly, True, 0); c.clip()
    xs, ys = zip(*poly); cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2; r = math.hypot(max(xs)-min(xs), max(ys)-min(ys))/2 + 2
    dx, dy = math.cos(math.radians(ang)), math.sin(math.radians(ang)); t = -r
    while t < r:
        x, y = cx - dy*t, cy + dx*t; line([(x-dx*r, y-dy*r), (x+dx*r, y+dy*r)], lw, a, wob=.3); t += step * R.uniform(.8, 1.25)
    c.restore()
def ell(x, y, rx, ry, n=30, a0=0, a1=360): return [(x + rx*math.cos(math.radians(a0+(a1-a0)*i/n)), y + ry*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
ROOF = [(.50, .22, .13, .42), (.44, .20, .12, .36), (.36, .22, .14, .34), (.55, .30, .16, .34), (.30, .25, .22, .34)]
GLOW = (.80, .38, .08, .75)

def house(x, y, k=1.0, side=None, wash=None, smoke=False, tall=1.0):
    """A small house seen from the south, a little from above. x, y = the middle of its foot."""
    wash = wash or R.choice(ROOF); side = side if side is not None else R.random() < .5
    ww, hh = 12*k*R.uniform(.9, 1.2), 8.5*k*tall*R.uniform(.9, 1.2); d = 10*k*R.uniform(.8, 1.3); rh = 8*k*R.uniform(.9, 1.2); m = R.choice((-1, 1))
    X = lambda t: x + m*t
    if side:                                             # the long side of the roof
        l = ww + d
        front = [(X(-l/2), y), (X(l/2), y), (X(l/2), y-hh), (X(-l/2), y-hh)]; shape(front, None, .95)
        shape([(X(-l/2-1.5), y-hh+.8), (X(l/2+1.5), y-hh+.8), (X(l/2-2.2*k), y-hh-rh), (X(-l/2+2.2*k), y-hh-rh)], wash, 1.0)
        for i in range(3): t = (i+1)/4; line([(X(-l/2+2*k*t), y-hh-rh*t), (X(l/2-2*k*t), y-hh-rh*t)], .4, .4)
        for i in range(R.randint(1, 3)): wx = X(-l/2 + l*(i+.6)/3.4); fill([(wx, y-hh*.72), (wx+1.9*k, y-hh*.72), (wx+1.9*k, y-hh*.3), (wx, y-hh*.3)], INK, .75)
    else:
        a, b = X(-ww/2-d*.35), X(ww/2-d*.35); e = X(ww/2-d*.35+d)
        sidew = [(b, y), (e, y-d*.32), (e, y-hh-d*.32), (b, y-hh)]; shape(sidew, None, .95); hatch(sidew, 2.1*max(1, k*.8), 90, .5, .62)
        mid = (a+b)/2; top = (mid, y-hh-rh)
        shape([(a, y), (b, y), (b, y-hh), top, (a, y-hh)], None, .95)
        shape([(b+m*1.2, y-hh+1), (e+m*1.2, y-hh-d*.32+1), (mid+m*d, y-hh-rh-d*.32), top], wash, 1.0)
        for i in range(3): t = (i+1)/4; line([(b+(mid-b)*t, y-hh-rh*t), (e+(mid-b)*t, y-hh-rh*t-d*.32)], .4, .4)
        line([(a-m*1.2, y-hh+1), top], 1.2); fill([(mid-1.2*k, y), (mid+1.2*k, y), (mid+1.2*k, y-hh*.5), (mid-1.2*k, y-hh*.5)], INK, .8)
        if R.random() < .6: fill([(mid-.8*k, y-hh*1.05), (mid+.8*k, y-hh*1.05), (mid+.8*k, y-hh*.78), (mid-.8*k, y-hh*.78)], INK, .7)
    if smoke:
        px, py = X(2), y-hh-rh; line([(px, py), (px, py-5)], 2); line([(px, py-6), (px+3, py-11), (px-1, py-17), (px+4, py-24)], .7, .5)

def tree(x, y, k=1.0, kind=None):
    kind = kind or ('fir' if R.random() < .62 else 'leaf')
    if kind == 'bare':                                    # a trunk and a few broken arms
        line([(x, y), (x+R.uniform(-1, 1)*k, y-13*k), (x+R.uniform(-2, 2)*k, y-25*k)], 1.7*k)
        for i in range(R.randint(1, 3)):
            t = R.uniform(.4, .85); s = R.choice((-1, 1)); line([(x, y-25*k*t), (x+s*5*k, y-25*k*t-4*k), (x+s*6.5*k, y-25*k*t-8*k)], .9*k)
        line([(x-4*k, y+.6), (x+5*k, y+.6)], .6, .5); return
    if kind == 'fir':
        hgt = R.uniform(24, 34)*k; wd = hgt*.3
        out = [(x, y-hgt)]
        for i in range(1, 5): t = i/4; out += [(x+wd*t, y-hgt+(hgt-4*k)*t), (x+wd*t*.55, y-hgt+(hgt-4*k)*t-1.5*k)]
        left = [(2*x-a, b) for a, b in reversed(out[1:])]
        body = out+left; line([(x, y), (x, y-6*k)], 1.8*k); shape(body, (.13, .15, .10, .50), .95)
        hatch([(x, y-hgt)]+out[1:]+[(x, y-4*k)], 2.4*k, 75, .55, .7)
    else:
        r = R.uniform(8, 11)*k; line([(x, y), (x, y-9*k)], 1.8*k)
        cy = y-9*k-r*.8; blob = [(x+(r+R.uniform(-1.4, 1.4)*k)*math.cos(t), cy+(r*.95+R.uniform(-1.4, 1.4)*k)*math.sin(t)) for t in np.linspace(0, 2*math.pi, 15)[:-1]]
        shape(blob, (.17, .16, .09, .46), .95); hatch([p for p in blob if p[0] > x-1] + [(x, cy-r), (x, cy+r)][::-1], 2.6*k, 40, .5, .55)

def tower(x, y, r=9, hh=24, cone=True, wash=(.44, .20, .12, .4)):
    fill([(x-r, y), (x+r, y), (x+r, y-hh), (x-r, y-hh)], PAPER, .97); fill(ell(x, y, r, r*.36, 16, 0, 180), PAPER, .97)
    line([(x-r, y-hh), (x-r, y)]); line([(x+r, y-hh), (x+r, y)]); line(ell(x, y, r, r*.36, 16, 0, 180))
    hatch([(x+r*.15, y+r*.3), (x+r, y), (x+r, y-hh), (x+r*.15, y-hh)], 2, 90, .55, .7)
    if cone: shape([(x-r-2, y-hh+1), (x, y-hh-r*2.1), (x+r+2, y-hh+1), (x, y-hh+r*.5)], wash, 1.1); hatch([(x, y-hh-r*2.1), (x+r+2, y-hh+1), (x, y-hh+r*.5)], 2.1, 62, .5, .6)
    else:
        for i in range(4): xx0 = x-r-1+i*(2*r+2)/4; shape([(xx0, y-hh), (xx0+r*.34, y-hh), (xx0+r*.34, y-hh-4), (xx0, y-hh-4)], None, .9)
        line([(x-r-1, y-hh), (x+r+1, y-hh)], 1.2)
    fill([(x-1.3, y-hh*.62), (x+1.3, y-hh*.62), (x+1.3, y-hh*.36), (x-1.3, y-hh*.36)], INK, .85)

def text(s, x, y, size, font='IM FELL English', a=.85, col=INK, rot=0, italic=False, space=0, align=.5):
    c.save(); c.select_font_face(font, cairo.FONT_SLANT_ITALIC if italic else cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL); c.set_font_size(size)
    widths = [c.text_extents(ch)[4] + space for ch in s]; total = sum(widths) if space else c.text_extents(s)[4]
    c.translate(x, y); c.rotate(math.radians(rot)); c.translate(-total*align, 0); c.set_source_rgba(*col, a)
    if space:
        for ch, wd in zip(s, widths): c.move_to(0, 0); c.show_text(ch); c.translate(wd, 0)
    else: c.move_to(0, 0); c.show_text(s)
    c.restore(); return total

# ------------------------------------------------------------------ the ground
def fields(x0, y0, cols, rows, cw, ch, rot):
    c.save(); c.translate(x0, y0); c.rotate(math.radians(rot))
    for i in range(cols):
        for j in range(rows):
            if R.random() < .12: continue
            x, y = i*cw+R.uniform(-3, 3), j*ch+R.uniform(-3, 3); q = [(x, y), (x+cw-7, y+R.uniform(-3, 3)), (x+cw-7, y+ch-7), (x+R.uniform(-3, 3), y+ch-7)]
            line(q, .8, .55, close=True); hatch(q, R.choice((4, 5, 6)), R.choice((0, 90, 8, 82)), .6, .42)
    c.restore()
fields(60, 660, 3, 2, 62, 40, -9); fields(70, 455, 3, 2, 60, 38, 7); fields(196, 402, 2, 1, 56, 36, -12); fields(170, 850, 4, 2, 66, 36, 4)

# the river
def ribbon(pts, half): return offset(pts, half) + offset(pts, -half)[::-1]
fill(ribbon(river, 21), (.34, .38, .38), .40); fill(ribbon(river, 21), PAPER, .15)
for d, lw, a in ((21, 1.7, .9), (-21, 1.7, .9), (17.5, .6, .55), (-17.5, .6, .55)): line(offset(river, d), lw, a, wob=.5)
for i in range(330):
    k = R.randrange(3, len(river)-9); d = R.uniform(-15, 15); seg = offset(river[k:k+R.randint(3, 6)], d); line(seg, .55, .42, wob=.2)

# roads: two faint lines, and the paper between them a little lighter
RW = {'forest': 6.5, 'ASHEN SQUARE': 6.5, 'LANTERN GATE': 6.5, 'bridge': 6, 'PASSAGES HALL': 0}
for k, pts in road.items():
    r = RW.get(k, 5)
    if not r: continue
    fill(ribbon(pts, r), (.80, .68, .50), .34)
for k, pts in road.items():
    r = RW.get(k, 5)
    if r and k in ('forest', 'ASHEN SQUARE', 'LANTERN GATE', 'bridge'):
        for d in (r, -r): line(offset(pts, d), .8, .5, wob=.6)

# open squares
for (x, y, rx, ry) in ((455, 590, 58, 33), (880, 382, 112, 54)):
    fill(ell(x, y, rx, ry), (.80, .68, .50), .42); line(ell(x, y, rx, ry, 60), .7, .5, wob=.7)
    for i in range(int(rx*1.6)):
        t, q = R.uniform(0, 6.28), R.uniform(.1, .95)**.5; px, py = x+rx*q*math.cos(t), y+ry*q*math.sin(t); line(ell(px, py, 2.6, 1.3, 5, 180, 360), .45, .38)

# ------------------------------------------------------------------ everything that stands up, from the back to the front
things = []                    # (y, function)
def put(y, f): things.append((y, f))

# the town wall
def wall_piece(a, b):
    (x1, y1), (x2, y2) = a, b; n = max(2, int(math.hypot(x2-x1, y2-y1)/7)); hgt = 11
    steep = abs(y2-y1) > abs(x2-x1)*1.3
    if steep:
        q = [(x1-4.5, y1-hgt), (x1+4.5, y1-hgt), (x2+4.5, y2-hgt), (x2-4.5, y2-hgt)]; shape(q, (.80, .68, .50, .5), 1.1)
        m = int(abs(y2-y1)/6)
        for i in range(m):
            t = (i+.3)/m; ax, ay = x1+(x2-x1)*t, y1+(y2-y1)*t-hgt
            for sd in (-5.5, 5.5): shape([(ax+sd-1.5, ay), (ax+sd+1.5, ay), (ax+sd+1.5, ay-3), (ax+sd-1.5, ay-3)], None, .7)
        return
    q = [(x1, y1), (x2, y2), (x2, y2-hgt), (x1, y1-hgt)]; shape(q, None, 1.0)
    if y1 > 500 or x1 > 1150: hatch(q, 3.4, 90, .45, .45)
    for i in range(n):
        t = (i+.2)/n; t2 = (i+.72)/n; ax, ay, bx, by = x1+(x2-x1)*t, y1+(y2-y1)*t-hgt, x1+(x2-x1)*t2, y1+(y2-y1)*t2-hgt
        shape([(ax, ay), (bx, by), (bx, by-3.4), (ax, ay-3.4)], None, .8)
gates = {(318, 560), (1240, 640)}
for i, a in enumerate(WALL):
    b = WALL[(i+1) % len(WALL)]; L = math.hypot(b[0]-a[0], b[1]-a[1]); n = max(1, round(L/78))
    for k in range(n):
        p = (a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n); q = (a[0]+(b[0]-a[0])*(k+1)/n, a[1]+(b[1]-a[1])*(k+1)/n)
        put(max(p[1], q[1])-1, lambda p=p, q=q: wall_piece(p, q))
        if a not in gates or k: put(p[1]+3, lambda p=p: tower(p[0], p[1]+3, 7.5, 20))
# where the river goes through the wall
for (x, y) in ((352, 752), (1214, 782)):
    def watergate(x=x, y=y):
        shape([(x-30, y+16), (x+30, y+16), (x+30, y-20), (x-30, y-20)], None, 1.1)
        fill(ell(x, y+15, 19, 23, 20, 180, 360), INK, .8)
        for i in range(-2, 3): line([(x+i*7, y+15), (x+i*7, y-4+abs(i)*4)], 1, 1, (.6, .48, .33))
        for i in range(6): shape([(x-30+i*10.6, y-20), (x-24+i*10.6, y-20), (x-24+i*10.6, y-25), (x-30+i*10.6, y-25)], None, .8)
    put(y+15, watergate)

# the two gates
def gate(x, y, k, open_dir=1):
    tower(x-20*k, y+4, 12*k, 44*k, False); 
    q = [(x-10*k, y+3), (x+10*k, y+3), (x+10*k, y-34*k), (x-10*k, y-34*k)]; shape(q, None, 1.2); hatch(q, 3, 90, .5, .4)
    fill([(x-8*k, y+3)] + ell(x, y-14*k, 8*k, 11*k, 14, 180, 360) + [(x+8*k, y+3)], INK, .88)
    for i in range(3): line([(x-5*k+i*5*k, y-22*k), (x-5*k+i*5*k, y-13*k)], .9, .9, (.62, .5, .35))
    for i in range(4): shape([(x-10*k+i*5.4*k, y-34*k), (x-7*k+i*5.4*k, y-34*k), (x-7*k+i*5.4*k, y-38*k), (x-10*k+i*5.4*k, y-38*k)], None, .8)
    tower(x+20*k, y+4, 12*k, 44*k, False)
    for s in (-1, 1): line([(x+s*20*k, y-46*k), (x+s*20*k, y-62*k)], 1.1); fill([(x+s*20*k, y-62*k), (x+s*20*k+12*k, y-58*k), (x+s*20*k, y-54*k)], RED, .8)
put(652, lambda: gate(318, 575, .8)); put(918, lambda: gate(769, 914, .62)); put(738, lambda: gate(1238, 668, 1.22))
put(702, lambda: house(1286, 700, 1.0, False))      # the guard's hut, outside the gate

# places
def fountain():
    x, y = 455, 594
    for rx, ry, up in ((24, 10, 0), (24, 10, 5)): shape(ell(x, y-up, rx, ry), (.3, .36, .38, .25) if up else None, 1.2)
    shape([(x-3.5, y-5), (x+3.5, y-5), (x+2, y-24), (x-2, y-24)], None, 1.1); shape(ell(x, y-24, 11, 4.4), (.3, .36, .38, .3), 1.1); line([(x, y-25), (x, y-33)], 1.4)
    for s in (-1, 1): line([(x, y-33), (x+s*7, y-34), (x+s*10, y-26)], .8, .7); line([(x+s*11, y-23), (x+s*14, y-15), (x+s*14, y-8)], .7, .6)
put(604, fountain)
def shop():
    x, y = 545, 392; house(x, y, 2.5, False, (.44, .20, .12, .5), True)
    line([(x-27, y-22), (x-42, y-22)], 1.6); line([(x-38, y-22), (x-38, y-18)], .9)
    shape([(x-43, y-18), (x-33, y-18), (x-33, y-7), (x-43, y-7)], None, 1.1); fill([(x-40, y-9), (x-36, y-9), (x-36, y-13), (x-37.3, y-15), (x-38.7, y-15), (x-40, y-13)], RED, .85)
    for i in range(4): shape([(x-28-i*2, y+2+i*3), (x-12-i*2, y+2+i*3), (x-12-i*2, y+5+i*3), (x-28-i*2, y+5+i*3)], (0, 0, 0, .12*i), .9)      # steps down from the street
put(394, shop)
def alley():
    # a crooked dark lane between houses that are far too close to each other
    for (hx, hy, k, t) in ((640, 470, 1.35, 1.8), (662, 462, 1.3, 2.1), (690, 468, 1.35, 1.9), (628, 496, 1.4, 1.9), (706, 500, 1.4, 1.8)): house(hx, hy, k, False, (.25, .20, .17, .5), False, t)
    lane = smooth([(662, 540), (670, 520), (661, 503), (673, 486), (668, 472)], 10); fill(ribbon(lane, 4.6), INK, .85)
    for (hx, hy, k, t) in ((632, 526, 1.45, 1.8), (694, 530, 1.5, 2.0), (640, 552, 1.3, 1.5), (676, 556, 1.3, 1.6)): house(hx, hy, k, False, (.25, .20, .17, .5), False, t)
put(552, alley)
def stall(x, y, k, col):
    line([(x-7*k, y), (x-7*k, y-9*k)], .9); line([(x+7*k, y), (x+7*k, y-9*k)], .9); shape([(x-7*k, y-3*k), (x+7*k, y-3*k), (x+7*k, y), (x-7*k, y)], None, .8)
    shape([(x-9*k, y-8*k), (x+9*k, y-8*k), (x+6.5*k, y-14*k), (x-6.5*k, y-14*k)], None, 1.0)
    for i in range(3): a = -9+i*7; fill([(x+a*k, y-8*k), (x+(a+3.5)*k, y-8*k), (x+(a+3.5)*.72*k, y-14*k), (x+a*.72*k, y-14*k)], col, .62)
for i, (sx, sy) in enumerate(((800, 368), (826, 352), (936, 352), (962, 370), (808, 398), (838, 414), (926, 416), (956, 402), (870, 346), (904, 344), (848, 384), (914, 386))):
    put(sy, lambda sx=sx, sy=sy, i=i: stall(sx, sy, 1.12, (RED, (.62, .36, .12), (.25, .28, .28))[i % 3]))
def clock():
    x, y = 882, 400; b = 13; hh = 78
    shape([(x-b, y), (x+b, y), (x+b, y-hh), (x-b, y-hh)], None, 1.4); hatch([(x+1, y), (x+b, y), (x+b, y-hh), (x+1, y-hh)], 2.5, 90, .6, .6)
    shape([(x-b-3, y-hh), (x+b+3, y-hh), (x+b, y-hh-26), (x-b, y-hh-26)], None, 1.4)
    shape(ell(x, y-hh-13, 9.4, 9.4), (.86, .76, .58, .9), 1.5); line([(x, y-hh-13), (x, y-hh-20)], 1.3); line([(x, y-hh-13), (x+4.6, y-hh-16)], 1.3)
    shape([(x-b-3, y-hh-25), (x+b+3, y-hh-25), (x, y-hh-62)], (.30, .25, .22, .5), 1.4); hatch([(x, y-hh-25), (x+b+3, y-hh-25), (x, y-hh-62)], 2.4, 65, .6, .65); line([(x, y-hh-62), (x, y-hh-72)], 1.2)
    for i in range(3): fill([(x-1.6, y-14-i*20), (x+1.6, y-14-i*20), (x+1.6, y-22-i*20), (x-1.6, y-22-i*20)], INK, .85)
    fill([(x-4, y)] + ell(x, y-7, 4, 5, 10, 180, 360) + [(x+4, y)], INK, .9)
put(401, clock)
def chapel():
    x, y = 870, 186
    nave = [(x-6, y), (x+44, y-6), (x+44, y-30), (x-6, y-26)]; shape(nave, None, 1.3); hatch(nave, 3, 90, .5, .4)
    shape([(x-8, y-25), (x+46, y-29), (x+38, y-50), (x-6, y-48)], (.30, .25, .22, .5), 1.3)
    for i in range(4): t = (i+1)/5; line([(x-8+2*t, y-25-23*t), (x+46-8*t, y-29-21*t)], .5, .5)
    for i in range(3): px = x+5+i*13; fill([(px, y-6-i), (px, y-15-i)] + ell(px+2.6, y-15-i, 2.6, 4, 8, 180, 360) + [(px+5.2, y-6-i)], (.20, .32, .14), .9)
    shape([(x-22, y+2), (x-4, y+2), (x-4, y-52), (x-22, y-52)], None, 1.4); hatch([(x-13, y+2), (x-4, y+2), (x-4, y-52), (x-13, y-52)], 2.3, 90, .55, .6)
    shape([(x-25, y-51), (x-1, y-51), (x-13, y-104)], (.30, .25, .22, .55), 1.4); hatch([(x-13, y-51), (x-1, y-51), (x-13, y-104)], 2.3, 72, .55, .65)
    line(ell(x-13, y-108, 4, 4), 1.3)
    fill([(x-17, y+2)] + ell(x-13, y-9, 4, 6, 10, 180, 360) + [(x-9, y+2)], INK, .9); shape(ell(x-13, y-38, 4.4, 4.4), (.20, .32, .14, .6), 1.1)
    for i in range(4): sx = x-40+(i % 2)*-9+(i//2)*98; sy = y+4+(i % 2)*4; line([(sx, sy), (sx, sy-12)], 2.2); line(ell(sx, sy-15, 1.8, 2.3, 8), 1.1)      # the four saints
put(188, chapel)
def hall():
    x, y = 1108, 366
    for i in range(5): shape([(x-46+i*3, y-i*4), (x+46-i*3, y-i*4), (x+46-i*3, y-4-i*4), (x-46+i*3, y-4-i*4)], (.9, .84, .7, .6), 1.0)
    y -= 20; body = [(x-40, y), (x+40, y), (x+40, y-44), (x-40, y-44)]; shape(body, None, 1.5)
    hatch([(x+14, y), (x+40, y), (x+40, y-44), (x+14, y-44)], 2.8, 90, .55, .5)
    for i in range(6): px = x-36+i*14.4; shape([(px-2, y), (px+2, y), (px+2, y-40), (px-2, y-40)], None, .9)
    shape([(x-44, y-43), (x+44, y-43), (x, y-68)], None, 1.5); line(ell(x, y-52, 5, 5), 1.0)
    shape([(x-22, y-55)] + ell(x, y-58, 24, 32, 22, 180, 360) + [(x+22, y-55)], (.30, .28, .27, .5), 1.4); hatch([(x+4, y-56)] + ell(x, y-58, 24, 32, 14, 280, 360), 2.4, 90, .55, .6)
    shape([(x-44, y-43), (x+44, y-43), (x, y-68)], None, 1.5); line([(x, y-90), (x, y-104)], 1.4)
    fill([(x-8, y), (x-8, y-26)] + ell(x, y-26, 8, 8, 12, 180, 360) + [(x+8, y)], INK, .92); line([(x, y), (x, y-33)], .9, .9, (.6, .48, .33))
put(367, hall)
def row():
    # one long line of houses that runs downhill, with hooks over the doors
    x0, y0 = 822, 512
    for i in range(5):
        x, y = x0+i*3, y0+i*13; house(x, y, 1.35, False, (.50, .16, .09, .5))
        x, y = x0+72+i*2, y0+4+i*13; house(x, y, 1.35, False, (.50, .16, .09, .5))
    for i in range(3): hx, hy = 846+i*3, 512+i*17; line([(hx, hy), (hx+7, hy), (hx+7, hy+4), (hx+4.4, hy+6)], 1.3)
put(568, row)
def drain():
    x, y = 1035, 500; shape([(x-24, y), (x-24, y-20)] + ell(x, y-20, 24, 17, 18, 180, 360) + [(x+24, y)], None, 1.5)
    for i in range(7): t = math.radians(180+i*30); line([(x+15*math.cos(t), y-18+13*math.sin(t)), (x+24*math.cos(t), y-20+17*math.sin(t))], .9, .7)
    fill([(x-15, y), (x-15, y-17)] + ell(x, y-17, 15, 13, 16, 180, 360) + [(x+15, y)], INK, .9)
    for i in range(4): line([(x-9+i*6, y), (x-9+i*6, y-27+abs(i-1.5)*2)], 1.3, .95, (.62, .50, .35))
    line([(x-14, y+1), (x-18, y+8), (x-9, y+13), (x-14, y+20)], 1, .55); line([(x+2, y+1), (x-2, y+8), (x+6, y+14)], 1, .5)
put(501, drain)
def lantern():
    # four floors, and each one leans out a little further than the one below
    x, y = 1040, 664; lean = 0; fl = 17; bw = 34
    for i in range(4):
        w0 = bw+i*5; q = [(x-w0/2+lean, y-i*fl), (x+w0/2+lean, y-i*fl), (x+w0/2+lean+2.4, y-(i+1)*fl), (x-w0/2+lean+2.4, y-(i+1)*fl)]
        sd = [q[1], (q[1][0]+12, q[1][1]-5), (q[2][0]+12, q[2][1]-5), q[2]]; shape(sd, None, 1.2); hatch(sd, 2.2, 90, .55, .65); shape(q, None, 1.4)
        line([(q[0][0], q[0][1]), (q[1][0], q[1][1])], 1.8)
        for j in range(3 if i else 2):
            wx = q[0][0]+6+j*(w0-8)/3+(9 if not i and j else 0); sk = 1
            fill([(wx, q[0][1]-5), (wx+5, q[0][1]-5), (wx+5+sk, q[0][1]-12), (wx+sk, q[0][1]-12)], GLOW[:3], .95); line([(wx, q[0][1]-5), (wx+5, q[0][1]-5), (wx+5+sk, q[0][1]-12), (wx+sk, q[0][1]-12)], .9, .9, close=True)
        lean += 3.4
    ty = y-4*fl; l, r = x-28+lean, x+30+lean
    shape([(r-3, ty+1), (r+13, ty-5), (r-1, ty-32), (l+(r-l)*.52, ty-27)], (.44, .20, .12, .5), 1.3)
    shape([(l-3, ty+2), (r-1, ty+2), (l+(r-l)*.52, ty-29)], (.44, .20, .12, .55), 1.5); hatch([(l-3, ty+2), (r-1, ty+2), (l+(r-l)*.52, ty-29)], 3, 0, .5, .45)
    line([(r-6, ty-12), (r-5, ty-34)], 3.4); line([(r-5, ty-37), (r, ty-46), (r-7, ty-55), (r+1, ty-67), (r-4, ty-76)], 1, .5)
    fill([(x-13, y), (x-13, y-13), (x-5, y-13), (x-5, y)], INK, .9)
    # the sign
    sx, sy = x-24, y-22; line([(sx+8, sy), (sx-15, sy)], 1.8); line([(sx-10, sy), (sx-10, sy+4)], 1)
    c.save(); g = cairo.RadialGradient(sx-10, sy+10, 1, sx-10, sy+10, 26); g.add_color_stop_rgba(0, .95, .55, .12, .55); g.add_color_stop_rgba(1, .95, .55, .12, 0); c.set_source(g); c.arc(sx-10, sy+10, 26, 0, 7); c.fill(); c.restore()
    shape([(sx-14, sy+5), (sx-6, sy+5), (sx-5, sy+15), (sx-15, sy+15)], GLOW, 1.3); line([(sx-10, sy+5), (sx-10, sy+15)], .8)
    # the river door: steps down to the water, and a boat
    for i in range(5): line([(x+110-i, y+34+i*5), (x+126-i, y+35+i*5)], 1.3, .85)
put(676, lantern)
def boat(x, y): shape([(x-15, y-3), (x+15, y-3), (x+9, y+4), (x-9, y+4)], (.35, .22, .12, .5), 1.2); line([(x+2, y-3), (x+20, y-13)], 1.1); line([(x-15, y-3), (x-22, y-12)], .7, .6)
put(735, lambda: boat(1084, 738)); put(712, lambda: boat(1008, 768))
def bridge():
    top = smooth([(738, 716), (741, 742), (745, 770), (750, 800)], 8)
    fill(ribbon(top, 11), PAPER, 1); 
    for d in (11, -11): line(offset(top, d), 1.9); line(offset(top, d*.72), .7, .6)
    for i in range(0, len(top), 2): a, b = offset(top, 8)[i], offset(top, -8)[i]; line([a, b], .5, .45)
    for (bx, by) in ((729, 742), (733, 768)): fill(ell(bx, by, 4, 9, 14, 90, 270), INK, .8)
    tower(728, 806, 8, 24, True); tower(772, 806, 8, 24, True)
put(700, bridge)
def steps():
    for i in range(5): line([(500-i, 672+i*5), (516-i, 673+i*5)], 1.4, .85)
    line([(498, 670), (493, 696)], 1); line([(518, 671), (513, 697)], 1)
put(698, steps)
def stones():
    for i in range(16):
        x, y = 905+(i % 6)*15+R.uniform(-3, 3), 835+(i//6)*17+R.uniform(-3, 3); shape([(x-3, y), (x-3, y-6)] + ell(x, y-6, 3, 3, 8, 180, 360) + [(x+3, y)], None, .9); line([(x-5, y+.6), (x+6, y+.6)], .6, .5)
    line(ell(944, 848, 60, 34, 40), .9, .55, wob=1)
put(880, stones)
def signpost():
    x, y = 120, 606; line([(x, y), (x+1, y-46)], 3); line([(x-5, y+1), (x+7, y+1)], 1, .6)
    shape([(x+1, y-44), (x+27, y-42), (x+32, y-37.5), (x+27, y-33), (x+1, y-34)], None, 1.3); shape([(x, y-31), (x-22, y-28), (x-27, y-24), (x-22, y-20), (x, y-21)], None, 1.3)
    line([(x+6, y-39), (x+23, y-38)], .8, .7); line([(x-6, y-26), (x-19, y-24)], .8, .7)
put(607, signpost)
for (x, y) in ((262, 498), (238, 640), (60, 520), (150, 720), (300, 398)): put(y, lambda x=x, y=y: house(x, y, 1.15, None, None, R.random() < .4))
for (x, y) in ((205, 520), (222, 530), (40, 648), (300, 470), (262, 330), (284, 350), (246, 352), (44, 440), (238, 820), (560, 60), (600, 44), (640, 62), (470, 110), (430, 138), (1100, 50), (1140, 76)): put(y, lambda x=x, y=y: tree(x, y, .95, 'leaf'))

# the houses of the town
poly = np.array(WALL, np.float32)
inside = lambda x, y: cv2.pointPolygonTest(poly, (float(x), float(y)), True)
streets = {k: cKDTree(np.array(v)) for k, v in road.items()}; water = cKDTree(np.array(river))
keep = [(455, 588, 62, 40), (545, 376, 48, 44), (668, 512, 62, 62), (880, 372, 122, 74), (870, 160, 62, 66), (1108, 330, 60, 66), (866, 530, 62, 60), (1035, 490, 34, 32), (1046, 624, 58, 66), (1238, 640, 60, 52), (1156, 716, 20, 26), (745, 760, 50, 60), (944, 846, 72, 44), (318, 575, 36, 40), (507, 684, 22, 22), (882, 300, 22, 60),
        (352, 752, 38, 30), (1214, 782, 38, 30), (1006, 652, 30, 28), (769, 905, 36, 34)]
LABEL = [(455, 640, 74, 16), (545, 420, 76, 13), (668, 582, 56, 14), (880, 446, 86, 15), (870, 210, 78, 14), (1108, 390, 62, 14), (866, 596, 66, 14), (1035, 530, 74, 14), (1040, 722, 108, 11), (1238, 716, 58, 14)] + [(n[1], n[2]-5, n[3]/2+9, 9) for n in NOTES if n[7]]
spots = []
def free(x, y, gap):
    if inside(x, y) < 17 or inside(x, y-14) < 6: return False
    if any(((x-a)/rx)**2+((y-6-b)/ry)**2 < 1 for a, b, rx, ry in keep): return False
    if any(rx and abs(x-a) < rx and abs(y-7-b) < ry+7 for a, b, rx, ry in LABEL): return False
    if water.query((x, y-4))[0] < 33: return False
    for k, t in streets.items():
        if t.query((x, y-4))[0] < (RW.get(k, 5) or 0)+9.5: return False
    return all(((x-a)/gap)**2+((y-b)/(gap*.72))**2 > 1 for a, b in spots)
for _ in range(26000):
    x, y = R.uniform(320, 1246), R.uniform(80, 912); south = y > water.data[water.query((x, y))[1]][1]
    if south and R.random() < .55: continue
    if free(x, y, 24.5 if not south else 31): spots.append((x, y))
for x, y in spots: put(y, lambda x=x, y=y: house(x, y, R.uniform(.92, 1.16), None, None, R.random() < .05))
print('houses', len(spots))

# the forest: first bare trunks, then a few trees, then nothing else
ft = streets['forest']; done = []
def far(x, y, g): return all(((x-a)/g)**2+((y-b)/(g*.62))**2 > 1 for a, b in done)
WORD = (1452, 520, 92, 40)
for _ in range(9000):
    x, y = R.uniform(1262, 1592), R.uniform(66, 940); deep = 1352+26*math.sin(y/70)+18*math.sin(y/23)
    if ft.query((x, y-8))[0] < 15 or water.query((x, y-6))[0] < 30: continue
    if math.hypot(x-1238, y-640) < 74 or (abs(x-1286) < 26 and abs(y-692) < 26) or inside(x, y) > -26: continue
    if abs(x-WORD[0]) < WORD[2] and abs(y-14-WORD[1]) < WORD[3]: continue
    if abs(x-1322) < 72 and abs(y-14-553) < 24: continue
    if x < deep:
        near = math.hypot(x-1290, y-660) < 210
        if near and R.random() < .5 and far(x, y, 33): done.append((x, y)); put(y, lambda x=x, y=y: tree(x, y, R.uniform(.8, 1.15), 'bare'))
        elif not near and R.random() < .12 and far(x, y, 40): done.append((x, y)); put(y, lambda x=x, y=y: tree(x, y, .9))
    elif far(x, y, 17.5 if x > deep+34 else 23): done.append((x, y)); put(y, lambda x=x, y=y, d=deep: tree(x, y, R.uniform(.9, 1.2), None if x > d+20 or R.random() < .5 else 'bare'))

for y, f in sorted(things, key=lambda t: t[0]): f()

# ------------------------------------------------------------------ what is written on it
text('Beggerit', 205, 148, 92, 'English Towne', .9)
line([(66, 172), (150, 176), (205, 172), (262, 176), (344, 171)], 1.6, .8); text('and what is around it', 205, 200, 25, italic=True, a=.8)
text('The Forest', 1452, 530, 40, italic=True, a=.92)
def along(s, pts, size, d, start, a=.8):
    q = offset(pts, d); c.save(); c.select_font_face('IM FELL English', cairo.FONT_SLANT_ITALIC); c.set_font_size(size); k = start
    for ch in s:
        (x, y), (x2, y2) = q[k], q[min(k+3, len(q)-1)]; adv = c.text_extents(ch)[4]+3.4
        c.save(); c.translate(x, y); c.rotate(math.atan2(y2-y, x2-x)); c.set_source_rgba(*INK, a); c.move_to(0, 0); c.show_text(ch); c.restore()
        g = 0
        while g < adv and k < len(q)-1: g += math.hypot(q[k+1][0]-q[k][0], q[k+1][1]-q[k][1]); k += 1
    c.restore()
fine = smooth(RIVER, 160); along('The River', fine, 25, 8, int(len(fine)*.05))

# the compass
def compass(x, y, r):
    for rr, lw in ((r, 1.5), (r*.92, .7), (r*.42, .8)): line(ell(x, y, rr, rr, 60), lw, .8, wob=.4)
    for i in range(8):
        t = math.radians(i*45-90); L = r*1.16 if i % 2 == 0 else r*.72; wdt = r*.17 if i % 2 == 0 else r*.12
        tip = (x+L*math.cos(t), y+L*math.sin(t)); a = (x+wdt*math.cos(t+math.pi/4)*1.4, y+wdt*math.sin(t+math.pi/4)*1.4); b = (x+wdt*math.cos(t-math.pi/4)*1.4, y+wdt*math.sin(t-math.pi/4)*1.4)
        shape([(x, y), a, tip], None, 1.0); shape([(x, y), b, tip], (*INK, .82), 1.0)
    for s, dx, dy in (('N', 0, -r*1.34), ('S', 0, r*1.62), ('E', r*1.42, r*.13), ('W', -r*1.42, r*.13)): text(s, x+dx, y+dy, 27, a=.9)
compass(128, 318, 42)

# Tobin's own notes: round, careless handwriting. Somebody else has crossed out some of the grandmothers.
PEN = (.13, .07, .16)
def note(s, x, y, rot):
    for dx, dy in ((0, 0), (.7, .2), (.3, .8)): text(s, x+dx, y+dy, 28, 'Indie Flower', .8, PEN, rot)
def arrow(pts):
    q = smooth(pts, 8); line(q, 1.8, .9, PEN); (x, y), (x0, y0) = q[-1], q[-4]; t = math.atan2(y-y0, x-x0)
    for s in (2.6, -2.6): line([(x, y), (x+7*math.cos(t+s), y+7*math.sin(t+s))], 1.8, .9, PEN)
def cross(x, y, wd, rot=0):
    c.save(); c.translate(x, y); c.rotate(math.radians(rot))
    for d in (-3.5, 2): line([(-wd/2-6, d+1.5), (wd/2+6, d-1.5)], 2.3, .95, INK)
    c.restore()

for words, x, y, wd, rot, tip, out, _ in NOTES:
    note(words, x, y, rot)
    if tip: arrow(tip)
    if out: cross(x, y-7, wd, rot)
# ------------------------------------------------------------------ the ink goes onto the paper
buf = np.frombuffer(surf.get_data(), np.uint8).reshape(h, w, 4).astype(np.float32)
ia = buf[..., 3:4] / 255; rgb = buf[..., :3]
grain = 1 - .22 * np.clip(noise(w, h, 420, 95) - .45, 0, 1)[..., None]          # the pen skips a little on rough paper
light = img / base                                                                # folds, stains and dirt lie over the ink as well
inked = rgb * (light * .85 + .15)
out = img * (1 - ia * grain) + inked * grain
out = np.clip(out, 0, 255).astype(np.uint8)
from PIL import Image
im = Image.fromarray(np.dstack([out[..., ::-1], (alpha * 255).astype(np.uint8)]), 'RGBA')
im.save(sys.argv[1], quality=52, method=6) if sys.argv[1].endswith('webp') else im.save(sys.argv[1])
print(im.size)

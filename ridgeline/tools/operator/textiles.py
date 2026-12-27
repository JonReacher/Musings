"""Author a 1024² atlas for glTF. Runtime isolates each page for mipmapping."""

from io import BytesIO

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates

from mesh import smooth

# Insets in the insignia page. Coordinates run clockwise from bottom left.
BADGES = {'crest': (14, 12, 224, 242), 'flag': (242, 12, 502, 162),
          'name': (14, 265, 495, 337), 'aid': (256, 172, 339, 255),
          'serial': (14, 348, 330, 432), 'watch': (352, 355, 493, 496)}


def badge(name):
    x, y, u, v = BADGES[name]
    return np.array([[x, v], [u, v], [u, y], [x, y]])/512.


def print_dye():
    """Warp independent dye plates for long brush strokes with broken edges."""
    rng = np.random.default_rng(7749)
    y, x = np.mgrid[:512, :512]/512.

    def field(w, h, u=x, v=y):
        return map_coordinates(rng.normal(size=(h, w)), [v*h, u*w], mode='grid-wrap')

    # A common irregular bias on the cutting table makes the overprint
    # break up the large panels without turning the pattern into pixels.
    dx = x + .042*field(6, 7) + .009*field(18, 21)
    dy = y + .046*field(5, 4) + .017*field(12, 15)
    # Stagger the cuts and stretch the dye along the twill. Keep some
    # large uninterrupted shapes for legibility at squad distances.
    dy += .145*x+.105*y
    base = field(5, 7, dx, dy) + .42*field(12, 14, dx, dy)
    olive = field(7, 9, dx, dy) + .38*field(13, 21, dx, dy)
    reed = field(6, 13, dx, dy) + .43*field(11, 20, dx, dy)
    umber = field(6, 11, dx, dy) + .37*field(13, 22, dx, dy)
    fleck = .172*field(33, 39, dx, dy) + .066*field(75, 74)
    art = np.full((512, 512, 3), [89., 104., 74.])

    def plate(mask, color):
        amount = smooth(.5 + mask*7)
        art[:] += (color-art)*amount[:, :, None]

    plate(base+fleck, [51, 82, 63])
    plate(olive+fleck-.39, [105, 87, 68])
    plate(umber-.60-.42*fleck, [51, 58, 48])
    plate(reed-.96-.54*fleck, [155, 148, 112])
    plate(olive-1.13+fleck, [66, 56, 49])
    plate(field(8, 22, dx, dy)+.5*fleck-1.11, [30, 39, 35])
    cotton = 1 + .076*field(12, 14) + .052*field(38, 42) + .061*rng.normal(size=x.shape)
    cotton += np.where(((x*512 % 7) < 1) | ((y*512 % 7) < 1), .043, -.016)
    # Brushed peaks and fine herringbone sit within the dyed cloth.
    cotton += .033*np.sin(2*np.pi*(y*211 + x*122*np.sign(np.sin(y*101))))
    return np.clip(art*cotton[..., None], 1, 255).astype('u1')


def patches():
    canvas = Image.new('RGB', (512, 512), '#444836')
    pen = ImageDraw.Draw(canvas)
    ink, stitch, lettering = '#282e26', '#a9ac88', '#c3c39a'

    def tape(text, center, size, tint=lettering):
        font = ImageFont.load_default(size=size)
        pen.text(center, text, font=font, fill=tint, anchor='mm', stroke_width=max(1, size//34))

    for key in ['name', 'flag', 'aid', 'serial']:
        x, y, u, v = BADGES[key]
        pen.rounded_rectangle((x, y, u, v), 5, '#414735', ink, width=6)
        for t in range(x+9, u-12, 7):
            for h in [y+8, v-8]:
                pen.line((t, h, t+4, h), '#838266', 1)
    # Personal crest. A morning star rises above the cut through two ridges.
    shield = [(24, 34), (119, 17), (214, 34), (207, 175), (119, 235), (31, 175)]
    pen.polygon(shield, ink, stitch, 7)
    pen.line([(39, 49), (119, 34), (200, 49)], '#717961', 3)
    pen.polygon([(43, 158), (101, 73), (127, 127), (152, 100), (198, 158),
                 (153, 131), (117, 160), (99, 114)], lettering)
    pen.polygon([(49, 169), (117, 188), (190, 169), (119, 216)], '#9a9c7a')
    pen.polygon([(153, 47), (158, 62), (173, 67), (158, 72), (153, 87),
                 (148, 72), (133, 67), (148, 62)], lettering)
    for i in range(7):
        pen.rectangle((255, 25+19*i, 489, 33+19*i), stitch)
    pen.rectangle((255, 25, 360, 93), '#353d2f')
    for i in range(6):
        for j in range(4):
            pen.ellipse((263+16*i, 32+15*j, 268+16*i, 37+15*j), lettering)
    tape('G H O S T   /   C M D', (255, 300), 40)
    pen.rectangle((290, 188, 305, 239), lettering)
    pen.rectangle((272, 206, 323, 221), lettering)
    tape('GC  /  214', (94, 390), 23)
    rng = np.random.default_rng(4)
    x = 161
    while x < 314:
        w = int(rng.integers(1, 5))
        pen.rectangle((x, 368, x+w, 412), lettering)
        x += w + int(rng.integers(2, 6))
    pen.ellipse(BADGES['watch'], '#1c2927', '#556863', 6)
    for i in range(12):
        v = np.array([np.cos(i*np.pi/6), np.sin(i*np.pi/6)])
        pen.line([tuple([422, 425]+v*r) for r in (52, 60)], stitch, 3)
    tape('06:04', (422, 424), 26, '#96c6ae')
    y, x = np.mgrid[:512, :512]
    noise = .078*rng.standard_normal(x.shape) + .084*np.sin(2*x + .77*y)
    return np.clip(np.asarray(canvas)*(1 + noise[..., None]), 1, 255).astype('u1')


def canvas_weave():
    rng = np.random.default_rng(781)
    y, x = np.mgrid[:512, :512]
    nap = gaussian_filter(rng.standard_normal(x.shape), [2., .32])
    cord = .5+.5*np.sin(x*1.9)*np.sin(y*2.47)
    lum = 232 - 19*cord + nap*27 + 6*rng.standard_normal(x.shape)
    lum += 89*gaussian_filter(rng.standard_normal(x.shape), 3.3)
    lum += 112*gaussian_filter(rng.standard_normal(x.shape), [1.6,14.])
    # Occasional faded warp, dark weft and transverse bar tacks.
    lum += np.where(y%21==0,9,0) - np.where(y%21==1,15,0)
    lum += np.where((x%27<2)&(y%6<4),18,0)
    lum[480:, 480:] = 255
    return np.tile(np.clip(lum, 0, 255)[..., None].astype('u1'), (1, 1, 3))


def atlas(portrait):
    pixels = np.empty((1024, 1024, 3), 'u1')
    pixels[:512, :512] = print_dye()
    pixels[:512, 512:] = np.asarray(portrait)
    pixels[512:, :512] = patches()
    pixels[512:, 512:] = canvas_weave()
    target = BytesIO()
    Image.fromarray(pixels).save(target, 'JPEG', quality=91, subsampling=0, optimize=True)
    return target.getvalue()

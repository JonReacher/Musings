"""Generate the quantized rig parts used by encounters/models.js. Requires NumPy."""

from pathlib import Path
import struct
import zlib
import numpy as np
from math import sin, cos, radians, pi, exp, sqrt
from functools import lru_cache

V = lambda *x: np.array(x, float)
I = np.eye(4)
X, Y, Z = np.eye(3)


def unit(v):
    return v / max(1e-9, np.linalg.norm(v))


def tr(x, y=0, z=0):
    m = I.copy()
    m[:3, 3] = x if np.ndim(x) else (x, y, z)
    return m


def sc(x, y=None, z=None):
    return np.diag([x, x if y == None else y, x if z == None else z, 1])


def rot(a, n):
    c, s = cos(radians(a)), sin(radians(a))
    m = I.copy()
    i = (n + 1) % 3
    j = (n + 2) % 3
    m[i, i] = m[j, j] = c
    m[i, j] = -s
    m[j, i] = s
    return m


def rx(a):
    return rot(a, 0)


def ry(a):
    return rot(a, 1)


def rz(a):
    return rot(a, 2)


def at(m, x=0, y=0, z=0):
    return m[:3, 3] + m[:3, :3] @ V(x, y, z)


def axis(p, d, side=Y):
    z = unit(d)
    x = unit(np.cross(side, z))
    if np.linalg.norm(x) < 0.5:
        x = unit(np.cross(X, z))
    m = tr(p)
    m[:3, :3] = np.column_stack([x, np.cross(z, x), z])
    return m


def between(a, b, side=Y):
    return axis(a, b - a, side) @ sc(1, 1, np.linalg.norm(b - a))


def mesh(xyz, normals, uv, ind=None):
    a = np.hstack(
        (
            np.array(xyz).reshape(-1, 3),
            np.array(normals).reshape(-1, 3),
            np.array(uv).reshape(-1, 2),
        )
    )
    return (
        a,
        (
            np.array(ind, dtype="i4").flatten()
            if ind is not None
            else np.arange(len(a), dtype="i4")
        ),
    )


def surface(p, u=None, v=None, loop=False):
    p = np.array(p)
    h, w, _ = p.shape
    dy = np.gradient(p, axis=0)
    dx = np.gradient(p, axis=1)
    if loop:
        dx[:, 0] = dx[:, -1] = p[:, 1] - p[:, -2]
    n = np.cross(dx, dy)
    n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-12)
    if u is None:
        u = np.linspace(0, 1, w)
    if v is None:
        v = np.linspace(0, 1, h)
    uv = np.stack(np.meshgrid(u, v), axis=2)
    s = (np.arange(h - 1)[:, None] * w + np.arange(w - 1)).reshape(-1, 1)
    return mesh(p, n, uv, s + [0, 1, w + 1, 0, w + 1, w])


def panels(faces):
    p = []
    n = []
    uv = []
    idx = []
    for face in faces:
        a = np.array(face)
        j = len(p)
        normal = unit(np.cross(a[1] - a[0], a[2] - a[0]))
        for k, v in enumerate(a):
            p.append(v)
            n.append(normal)
            uv.append((v[1], v[2]))
            if k > 1:
                idx.extend([j, j + k - 1, j + k])
    return mesh(p, n, uv, idx)


def combine(chunks):
    aa = []
    ii = []
    offset = 0
    for (a, idx), m in chunks:
        b = a.copy()
        b[:, :3] = a[:, :3] @ m[:3, :3].T + m[:3, 3]
        b[:, 3:6] = a[:, 3:6] @ np.linalg.inv(m[:3, :3])
        aa.append(b)
        ii.append(idx + offset)
        offset += len(b)
    return np.vstack(aa), np.hstack(ii)


def loft(rings, n=48, ruche=0, span=(-180, 180), point=0, twist=0):
    ang = np.linspace(*np.radians(span), n + 1)
    pts = []
    zlist = []
    rr = []
    for row in rings:
        z, x, y, dx, dy, fl = (list(row) + [0] * 6)[:6]
        if y == 0:
            y = x
        a = ang + twist * z
        f = 1 + ruche * (fl or 1) * (
            0.62 * np.sin(a * 13 + z * 3)
            + 0.43 * np.cos(a * 23 + z * 4)
            + 0.21 * np.sin(a * 32 + z * 5)
        )
        pts.append(
            np.stack(
                [
                    dx + x * f * np.cos(a) + point * np.exp(-abs(ang) * 6),
                    dy + y * f * np.sin(a),
                    z + np.zeros_like(a),
                ],
                -1,
            )
        )
        zlist.append(z)
        rr.append((x + y) * 0.5)
    return surface(pts, ang * max(rr), zlist, abs(span[1] - span[0]) == 360)


@lru_cache(None)
def sphere(n=16):
    return small(
        [(sin(a), cos(a)) for a in np.linspace(-pi / 2, pi / 2, n // 2 + 1)], n
    )


unitbox = panels(
    [
        [(x, y, z) for x, y, z in v]
        for v in [
            [(-1, -1, -1), (-1, -1, 1), (-1, 1, 1), (-1, 1, -1)],
            [(1, -1, -1), (1, 1, -1), (1, 1, 1), (1, -1, 1)],
            [(-1, -1, -1), (1, -1, -1), (1, -1, 1), (-1, -1, 1)],
            [(1, 1, -1), (-1, 1, -1), (-1, 1, 1), (1, 1, 1)],
            [(-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)],
            [(-1, -1, -1), (-1, 1, -1), (1, 1, -1), (1, -1, -1)],
        ]
    ]
)
cyl = loft([(0, 0.001), (0.0002, 1), (0.9998, 1), (1, 0.001)], 9)


def small(rings, n=48, *args, **kw):
    return loft(rings, max(5, round(n * 0.49)), *args, **kw)


class Part:
    def __init__(self):
        self.items = {}

    def add(self, model, material, tf=I):
        if isinstance(material, str):
            material = (material, 0)
        self.items.setdefault(material, []).append((model, tf))

    def ball(self, p, r, m, n=16):
        if np.isscalar(r) and r < 0.012:
            n = 5
        self.add(sphere(n), m, tr(p) @ (sc(*r) if np.ndim(r) else sc(r)))

    def bar(self, a, b, r, m):
        self.add(cyl, m, between(np.array(a), np.array(b)) @ sc(r, r, 1))

    def box(self, p, sz, material, tf=I):
        self.add(unitbox, material, tr(p) @ tf @ sc(*np.multiply(sz, 0.5)))

    def band(self, z, x, y, h, m, dx=0, n=52, span=(-180, 180), point=0):
        self.add(
            small(
                [
                    (z - h / 2, x - 0.003, y - 0.003, dx),
                    (z - h * 0.42, x, y, dx),
                    (z + h * 0.42, x, y, dx),
                    (z + h * 0.5, x - 0.003, y - 0.003, dx),
                ],
                n=n,
                span=span,
                point=point,
            ),
            m,
        )


steel = ("b7bfc1", 1)
iron = ("72757a", 2)
gold = ("bf8a43", 3)
brass = ("735127", 3)
dark = "151311"
lining = "211d17"
mail = ("666663", 4)
belt = ("3d2116", 6)
leather = ("55321c", 6)
vellum = ("eed49a", 5)
navy = ("23804c", 5)
scarlet = ("b9271b", 5)


def helm(blue):
    b = Part()
    r = [
        (-0.139, 0.134, 0.117, 0.018),
        (-0.125, 0.143, 0.12, 0.018),
        (-0.005, 0.15, 0.125, 0.01),
        (0.06, 0.14, 0.123, 0.004),
        (0.128, 0.119, 0.104, -0.004),
        (0.14, 0.112, 0.102, -0.004),
        (0.141, 0.0001),
    ]
    b.add(small(r, 64, point=0.01), iron if blue else steel)
    b.band(-0.131, 0.145, 0.122, 0.014, steel, 0.018, n=64, point=0.011)
    b.band(0.126, 0.124, 0.11, 0.017, steel, -0.004, n=64)
    b.band(0.058, 0.145, 0.126, 0.014, iron, 0.005, n=64)
    b.band(0.001, 0.158, 0.131, 0.026, dark, 0.009, span=(-61, 61), point=0.012)
    b.band(-0.008, 0.158, 0.131, 0.007, steel, 0.012, span=(-64, 64), point=0.012)
    b.band(
        0.014,
        0.156,
        0.133,
        0.016,
        gold if blue else steel,
        0.011,
        span=(-80, 80),
        point=0.014,
    )
    b.add(
        small(
            [
                (-0.135, 0.153, 0.124, 0.018),
                (-0.06, 0.155, 0.129, 0.017),
                (-0.015, 0.158, 0.132, 0.011),
            ],
            56,
            span=(-73, 73),
            point=0.014,
        ),
        steel if blue else iron,
    )
    b.add(
        small(
            [
                (-0.14, 0.16, 0.126, 0.017),
                (-0.015, 0.163, 0.133, 0.012),
                (0.015, 0.166, 0.13, 0.009),
                (0.063, 0.15, 0.131, 0.003),
                (0.122, 0.133, 0.11, -0.005),
            ],
            14,
            span=(-5.5, 5.5),
            point=0.017,
        ),
        gold if blue else steel,
    )
    for side in [-1, 1]:
        for j in range(4):
            for i in range(6 - j // 2):
                a = side * (0.25 + i * 0.157 + (j % 2) * 0.068)
                b.ball(
                    (0.014 + 0.158 * cos(a), 0.131 * sin(a), -0.034 - j * 0.021),
                    0.0064,
                    dark,
                    10,
                )
        a = side * 1.2
        for i in range(5):
            b.ball(
                (0.014 + 0.154 * cos(a), 0.127 * sin(a), -0.021 * i - 0.022),
                0.004,
                brass,
                10,
            )
    for z, x, y, o in [
        (-0.125, 0.147, 0.123, 0.017),
        (0.021, 0.157, 0.133, 0.01),
        (0.062, 0.146, 0.127, 0.004),
        (0.124, 0.124, 0.111, -0.004),
    ]:
        for a in np.arange(0.1, 6.28, 0.315):
            b.ball(
                (o + x * cos(a) + 0.008 * exp(-abs(a) * 6), y * sin(a), z),
                0.0043,
                gold if blue else iron,
                8,
            )
    for z in [-0.113, -0.069, -0.024, 0.027, 0.073, 0.109]:
        b.ball((0.197 - max(z, 0) * 0.39, 0, z), 0.005, iron if blue else brass, 10)
    for s in [-1, 1]:
        b.bar((0.014, s * 0.129, -0.068), (-0.06, s * 0.116, -0.094), 0.006, brass)
        b.ball((-0.063, s * 0.115, -0.094), 0.011, gold, 12)
    return b


def coat(blue):
    b = Part()
    col = navy if blue else scarlet
    b.add(
        small(
            [
                (-0.092, 0.126, 0.145),
                (0.20, 0.122, 0.151),
                (0.374, 0.126, 0.182),
                (0.447, 0.124, 0.177),
                (0.48, 0.101, 0.145),
                (0.514, 0.096, 0.14),
                (0.575, 0.097, 0.095),
                (0.611, 0.106, 0.096),
            ],
            72,
            0.021,
        ),
        mail,
    )
    b.add(
        small(
            [
                (-0.135, 0.166, 0.194),
                (0.033, 0.146, 0.17),
                (0.146, 0.163, 0.184),
                (0.22, 0.178, 0.205),
                (0.354, 0.181, 0.223),
                (0.413, 0.162, 0.237),
                (0.46, 0.153, 0.237),
                (0.495, 0.113, 0.176),
                (0.515, 0.091, 0.137),
            ],
            80,
            0.043,
        ),
        (col[0], 11),
    )
    b.add(
        small(
            [
                (0.454, 0.153, 0.167),
                (0.490, 0.155, 0.19),
                (0.526, 0.13, 0.152),
                (0.557, 0.115, 0.107),
                (0.611, 0.105, 0.103),
            ],
            56,
            0.026,
        ),
        mail,
    )
    b.band(0.06, 0.16, 0.184, 0.053, belt)
    b.band(0.04, 0.162, 0.186, 0.005, leather)
    b.band(0.081, 0.16, 0.185, 0.005, leather)
    b.box((0.165, 0, 0.06), (0.013, 0.086, 0.06), gold)
    b.box((0.174, 0, 0.061), (0.01, 0.057, 0.04), belt)
    b.box((0.182, -0.021, 0.06), (0.006, 0.067, 0.007), gold)
    for a in np.arange(0.46, 6.1, 0.35):
        b.ball((0.161 * cos(a), 0.186 * sin(a), 0.061), 0.006, gold, 10)
    for s in [-1, 1]:
        b.ball((-0.015, 0.218 * s, 0.405), (0.112, 0.088, 0.112), mail, 24)
        b.add(
            small(
                [
                    (0.393, 0.090, 0.077, 0.008, 0.202 * s),
                    (0.451, 0.090, 0.066, 0, 0.19 * s),
                    (0.502, 0.066, 0.064, 0, 0.15 * s),
                ],
                42,
                0.025,
            ),
            col,
        )
        b.box((-0.005, s * 0.199, -0.013), (0.108, 0.051, 0.14), leather, rx(-9 * s))
        b.box((-0.005, s * 0.227, 0.02), (0.113, 0.014, 0.06), belt)
        b.ball((0, s * 0.233, 0.006), 0.009, gold)
    for sg in [1, -1]:
        fn = lambda y, z: (sg * (0.189 - 0.57 * y * y - 1.1 * (z - 0.33) ** 2), y, z)
        faces = []
        if blue:
            for i in [-1, 1]:
                faces.append(
                    [
                        fn(0, 0.235),
                        fn(i * 0.126, 0.323),
                        fn(i * 0.126, 0.373),
                        fn(0, 0.285),
                    ]
                )
        else:
            faces.append(
                [
                    fn(-0.022, 0.146),
                    fn(0.022, 0.146),
                    fn(0.022, 0.395),
                    fn(-0.022, 0.395),
                ]
            )
            faces.append(
                [
                    fn(-0.116, 0.268),
                    fn(0.116, 0.268),
                    fn(0.116, 0.307),
                    fn(-0.116, 0.307),
                ]
            )
        pass
    return b


def skirts(blue):
    b = Part()
    col = navy if blue else scarlet
    b.add(
        small(
            [
                (-0.252, 0.19, 0.211),
                (-0.199, 0.173, 0.196),
                (-0.116, 0.156, 0.177),
                (0, 0.143, 0.172),
            ],
            80,
            0.032,
        ),
        mail,
    )
    for s in [0, 180]:
        m = rz(s)
        b.add(
            small(
                [
                    (-0.33, 0.278, 0.28, -0.01),
                    (-0.27, 0.253, 0.273),
                    (-0.125, 0.202, 0.232),
                    (-0.02, 0.174, 0.201),
                    (0.043, 0.151, 0.179),
                ],
                104,
                0.08,
                span=(6, 174),
                twist=0.09,
            ),
            col,
            m,
        )
        b.add(
            small(
                [(-0.317, 0.277, 0.281, -0.01), (-0.303, 0.272, 0.278, -0.008)],
                104,
                0.08,
                span=(6, 174),
                twist=0.09,
            ),
            ("b99051", 5),
            m,
        )
    return b


def arm(upper=True):
    b = Part()
    if upper:
        b.add(
            small(
                [
                    (-0.14, 0.068),
                    (0.02, 0.096),
                    (0.25, 0.09),
                    (0.55, 0.076),
                    (0.8, 0.07),
                    (1.06, 0.071),
                ],
                44,
                0.046,
            ),
            mail,
        )
        b.band(0.82, 0.073, 0.073, 0.071, belt)
    else:
        b.ball((0, 0, 0.024), (0.078, 0.076, 0.204), mail)
        b.add(
            small(
                [
                    (0.0, 0.067),
                    (0.21, 0.076),
                    (0.34, 0.069),
                    (0.75, 0.052),
                    (0.96, 0.044),
                    (1, 0.044),
                ],
                44,
                0.045,
            ),
            mail,
        )
        b.band(0.8, 0.054, 0.055, 0.066, belt)
        b.band(0.95, 0.055, 0.055, 0.086, leather)
    return b


def legs(upper):
    b = Part()
    if upper:
        b.add(
            small(
                [
                    (-0.1, 0.093),
                    (0.15, 0.115),
                    (0.45, 0.107),
                    (0.7, 0.089),
                    (0.92, 0.077),
                    (1.07, 0.069),
                ],
                48,
                0.036,
            ),
            mail,
        )
        b.band(0.858, 0.086, 0.086, 0.06, belt)
        b.ball((0, 0, 1.0), (0.085, 0.087, 0.183), iron)
        b.ball((-0.052, 0, 0.97), (0.048, 0.097, 0.165), steel)
    else:
        b.add(
            small(
                [
                    (0, 0.073),
                    (0.14, 0.069),
                    (0.27, 0.073),
                    (0.51, 0.064),
                    (0.83, 0.048),
                    (1, 0.049),
                ],
                40,
                0.025,
            ),
            mail,
        )
        b.band(0.165, 0.077, 0.076, 0.052, belt)
        b.band(0.765, 0.055, 0.055, 0.062, leather)
        b.band(0.92, 0.056, 0.056, 0.057, belt)
    return b


def shoe():
    b = Part()
    b.add(
        small(
            [
                (0.004, 0.147, 0.059, 0.059),
                (0.026, 0.156, 0.064, 0.063),
                (0.064, 0.143, 0.062, 0.055),
                (0.099, 0.075, 0.061, 0.003),
                (0.138, 0.058, 0.06),
            ],
            40,
        ),
        leather,
    )
    b.band(0.016, 0.155, 0.067, 0.021, lining, 0.06)
    b.ball((0.054, 0, 0.060), (0.156, 0.064, 0.046), mail, 24)
    b.band(0.113, 0.073, 0.064, 0.028, belt, 0.001)
    return b


def shield(blue):
    b = Part()
    col = "247348" if blue else "b3271d"

    def outline(y, z):
        return (0.095 - 1.03 * y * y, y, z)

    def width(t):
        return 0.287 * min(1, 0.025 + 1.93 * t**0.73)

    def surf(off, scale=1):
        return surface(
            [
                [
                    (x + off, y, z)
                    for x, y, z in [
                        outline(v * width(t) * scale, (0.717 * t - 0.404) * scale)
                        for v in np.linspace(-1, 1, 14)
                    ]
                ]
                for t in np.linspace(0, 1, 13)
            ]
        )

    b.add(surf(-0.031), ("694022", 8))
    b.add(surf(-0.036, 0.94), ("613d24", 8))
    b.add(surf(0), ("41291a", 8))
    b.add(surf(0.004, 0.954), (col, 8))
    b.add(surf(0.007, 0.912), ("d3ae6e", 8))
    b.add(surf(0.009, 0.889), (col, 8))
    border = []
    for s in [-1, 1]:
        border.extend(
            [
                outline(width(t) * s, 0.717 * t - 0.404)
                for t in np.linspace(0, 1, 32)[::s]
            ]
        )
    border.extend([outline(y, 0.313) for y in []])
    for s in [-1, 1]:
        for t in np.linspace(0, 1, 12):
            x, y, z = outline(width(t) * s, 0.717 * t - 0.404)
            b.ball((x - 0.012, y, z), (0.013, 0.006, 0.009), brass, 10)
    for j in range(3):
        path = (
            [outline(t, 0.313) for t in np.linspace(-0.287, 0.287, 13)]
            if j == 2
            else [
                outline(width(t) * (-1 if j == 0 else 1), 0.717 * t - 0.404)
                for t in np.linspace(0, 1, 13)
            ]
        )
        for p, q in zip(path, path[1:]):
            b.add(
                panels([[p, q, np.array(q) - X * 0.033, np.array(p) - X * 0.033]]), belt
            )
            b.bar(p, q, 0.006, leather)
        for p in path[1:-1:3]:
            b.ball(p, 0.006, brass, 8)

    def badge(y, z):
        return (0.111 - 1.03 * y * y, y, z)

    def graphic(a, b0, lo, hi):
        b.add(
            surface(
                [[badge(v, f(v)) for v in np.linspace(a, b0, 18)] for f in (lo, hi)]
            ),
            ("f0d8a1", 8),
        )

    if blue:
        for d in [0, 0.123]:
            graphic(
                -0.233,
                0.233,
                lambda y: -0.042 + d - 0.62 * abs(y),
                lambda y: 0.031 + d - 0.62 * abs(y),
            )
    else:
        graphic(-0.042, 0.042, lambda y: -0.31 + 0.72 * abs(y), lambda y: 0.268)
        graphic(-0.248, 0.248, lambda y: 0.034, lambda y: 0.116)
    for y in [-0.11, 0.116]:
        for z in [-0.095, 0.098]:
            b.ball(badge(y, z), 0.008, brass, 10)
        b.bar((0.010, y, -0.108), (-0.093, y, -0.065), 0.016, belt)
        b.bar((-0.093, y, 0.065), (0.010, y, 0.108), 0.016, belt)
        b.bar((-0.093, y, -0.065), (-0.093, y, 0.065), 0.016, belt)
    return b


def sword(blue):
    b = Part()
    L = 0.81 if blue else 0.90
    b.bar((0, 0, -0.103), (0, 0, 0.056), 0.017, belt)
    for d in np.arange(-0.095, 0.058, 0.008):
        b.band(d, 0.018, 0.018, 0.002, leather, n=12)
    b.bar((0, -0.022, -0.122), (0, 0.022, -0.122), 0.04, gold if blue else steel)
    b.bar((0, -0.025, -0.122), (0, 0.025, -0.122), 0.027, brass if blue else iron)
    b.bar((0, -0.026, -0.122), (0, 0.026, -0.122), 0.016, gold if blue else steel)
    b.box((0, 0, 0.063), (0.245, 0.019, 0.023), gold if blue else steel)
    for s in [-1, 1]:
        b.box(
            (s * 0.12, 0, 0.063),
            (0.029, 0.024, 0.031),
            gold if blue else steel,
            ry(-s * 9),
        )
        b.box((s * 0.078, 0, 0.063), (0.007, 0.021, 0.025), brass)
    sections = []
    for t, w, d in [
        (0, 0.030, 0.005),
        (0.14, 0.028, 0.005),
        (0.63, 0.021, 0.004),
        (0.88, 0.014, 0.003),
        (0.995, 0.004, 0.002),
        (1, 0.001, 0.001),
    ]:
        sections.append(
            [
                (w * x, d * y, 0.074 + L * t)
                for x, y in [
                    (-1, 0),
                    (-0.44, 1),
                    (-0.18, 0.71),
                    (0.18, 0.71),
                    (0.44, 1),
                    (1, 0),
                    (0.44, -1),
                    (0.18, -0.71),
                    (-0.18, -0.71),
                    (-0.44, -1),
                ]
            ]
        )
    for j in range(10):
        b.add(
            panels(
                [
                    [a[j - 1], a[j], n[j], n[j - 1]]
                    for a, n in zip(sections, sections[1:])
                ]
            ),
            ("fbfcff", 10) if j in (1, 5, 6, 0) else ("858583", 2),
        )
    b.box((0, 0, 0.113), (0.008, 0.013, 0.006), brass)
    return b


def hand():
    b = Part()
    b.ball((0, 0.018, 0), (0.048, 0.048, 0.061), mail, 24)
    b.ball((-0.02, -0.007, 0.026), (0.037, 0.035, 0.025), leather, 16)
    for k in range(4):
        b.ball((0.016, -0.014, 0.031 - k * 0.022), (0.031, 0.033, 0.016), mail, 16)
    return b


def face(rogue=False):
    b = Part()
    hide = ("bc8055", 5)
    lip = "79412a"
    hair = ("3d2418" if rogue else "62361c", 6)
    clo = ("23804c", 5)
    b.add(
        loft(
            [
                (-0.16, 0.053, 0.06, 0.018),
                (-0.09, 0.07, 0.075, 0.008),
                (-0.055, 0.084, 0.081),
            ],
            35,
        ),
        hide,
    )
    b.add(
        loft(
            [
                (-0.116, 0.045, 0.041, 0.047),
                (-0.091, 0.083, 0.07, 0.028),
                (-0.057, 0.093, 0.092, 0.014),
                (-0.02, 0.104, 0.096, 0.009),
                (0.026, 0.105, 0.092, 0.005),
                (0.055, 0.109, 0.09),
                (0.091, 0.082, 0.08),
                (0.125, 0.006),
            ],
            44,
        ),
        hide,
    )
    b.add(
        loft(
            [
                (-0.146, 0.026, 0.038, 0.068),
                (-0.128, 0.056, 0.06, 0.054),
                (-0.092, 0.095, 0.083, 0.029),
                (-0.051, 0.1, 0.093, 0.014),
                (-0.042, 0.094, 0.095, 0.01),
            ],
            36,
            0.045,
        ),
        hair,
    )
    b.add(
        loft(
            [
                (-0.032, 0.117, 0.102, -0.017),
                (0.028, 0.11, 0.101, -0.011),
                (0.081, 0.092, 0.102, -0.009),
                (0.107, 0.052, 0.071),
            ],
            42,
            0.05,
            span=(66, 294),
        ),
        hair,
    )
    b.ball((0.094, 0, -0.065), (0.025, 0.04, 0.016), lip)
    b.ball((0.119, 0, -0.061), (0.007, 0.031, 0.0045), dark)
    for s in [-1, 1]:
        b.ball((0.099, 0.04 * s, 0.001), (0.009, 0.021, 0.007), "5a3a27")
        b.ball((0.107, 0.038 * s, 0.002), (0.003, 0.015, 0.0046), "c3ad87")
        b.ball((0.109, 0.038 * s, 0.002), (0.003, 0.005, 0.0055), "27201b")
        b.bar((0.112, 0.014 * s, 0.011), (0.091, 0.062 * s, 0.027), 0.009, hair)
        b.ball((-0.013, 0.09 * s, -0.02), (0.022, 0.018, 0.044), hide)
        b.bar((0.123, 0.004 * s, -0.044), (0.099, 0.052 * s, -0.064), 0.011, hair)
        b.bar((0.004, 0.093 * s, 0.031), (0.049, 0.08 * s, -0.069), 0.017, hair)
    b.add(
        loft(
            [
                (-0.036, 0.017, 0.02, 0.115),
                (-0.023, 0.021, 0.018, 0.112),
                (0.017, 0.011, 0.01, 0.102),
            ],
            26,
        ),
        hide,
    )
    if rogue:
        # Iron war hat, padded coif and chin strap.
        b.add(
            loft(
                [
                    (-0.196, 0.177, 0.181),
                    (-0.154, 0.154, 0.16),
                    (-0.12, 0.133, 0.139),
                    (0.047, 0.121, 0.118),
                ],
                40,
                0.05,
                span=(55, 305),
            ),
            ("483326", 6),
        )
        b.add(
            loft(
                [
                    (-0.192, 0.164, 0.164),
                    (-0.147, 0.154, 0.158),
                    (-0.124, 0.133, 0.136),
                ],
                36,
                0.05,
            ),
            clo,
        )
        b.add(
            loft(
                [
                    (-0.017, 0.207, 0.181),
                    (-0.005, 0.21, 0.181),
                    (0.052, 0.143, 0.141),
                    (0.104, 0.137, 0.126),
                    (0.152, 0.108, 0.095),
                    (0.188, 0.05, 0.036),
                    (0.196, 0.001),
                ],
                44,
            ),
            iron,
        )
        b.add(loft([(-0.017, 0.209, 0.181), (-0.008, 0.139, 0.116)], 50), "302923")
        b.band(-0.011, 0.214, 0.185, 0.012, steel, n=44)
        b.band(0.066, 0.151, 0.143, 0.041, belt, n=44)
        b.band(0.082, 0.15, 0.14, 0.008, steel, n=44)
        b.add(
            loft(
                [
                    (0.039, 0.157, 0.149),
                    (0.102, 0.14, 0.129),
                    (0.157, 0.11, 0.098),
                    (0.197, 0.014, 0.009),
                ],
                8,
                span=(-6, 6),
            ),
            steel,
        )
        for j in range(14):
            q = 2 * pi * j / 14
            b.ball((0.151 * cos(q), 0.142 * sin(q), 0.062), 0.006, brass)
        for m in [-1, 1]:
            b.bar((-0.034, 0.111 * m, 0.027), (0.059, 0.083 * m, -0.121), 0.011, belt)
            b.ball((-0.02, 0.113 * m, 0.012), 0.009, brass)
    else:
        cap = ("624026", 6)
        b.add(
            loft(
                [
                    (0.045, 0.125, 0.111),
                    (0.078, 0.13, 0.117, -0.012),
                    (0.116, 0.105, 0.097, -0.026),
                    (0.138, 0.072, 0.074, -0.034),
                    (0.154, 0.0001, 0, -0.025),
                ],
                45,
                0.072,
            ),
            cap,
        )
        b.band(0.056, 0.133, 0.117, 0.043, clo)
        b.band(0.037, 0.133, 0.118, 0.008, belt)
    return b


def roundel():
    b = Part()
    b.add(
        loft(
            [
                (-0.042, 0.001),
                (-0.039, 0.135),
                (-0.025, 0.235),
                (0.002, 0.233),
                (0.006, 0.18),
                (0.018, 0.11),
                (0.071, 0.082),
                (0.094, 0.04),
                (0.097, 0.001),
            ],
            64,
        ),
        iron,
        ry(90),
    )
    b.add(
        loft([(0.003, 0.224), (0.015, 0.212), (0.011, 0.105)], 64),
        ("23804c", 8),
        ry(90),
    )
    for a in np.arange(0, 6.28, 0.52):
        b.ball((0.011, 0.179 * cos(a), 0.179 * sin(a)), 0.009, brass)
    b.bar((-0.079, -0.097, 0), (-0.079, 0.097, 0), 0.015, belt)
    for s in [1, -1]:
        b.bar((-0.079, 0.085 * s, 0), (0, 0.085 * s, 0), 0.012, iron)
    return b


def mace():
    p = Part()
    p.add(
        loft(
            [
                (-0.133, 0.007),
                (-0.119, 0.027),
                (-0.112, 0.022),
                (0.022, 0.019),
                (0.14, 0.018),
                (0.489, 0.022),
                (0.55, 0.025),
            ],
            32,
        ),
        ("9c6539", 8),
    )
    p.bar((0, 0, -0.102), (0, 0, 0.108), 0.023, ("285b34", 6))
    for i in range(15):
        p.band(-0.093 + 0.014 * i, 0.024, 0.024, 0.003, belt, n=15)
    for h in [-0.106, 0.116, 0.426, 0.474]:
        p.band(h, 0.028, 0.028, 0.015, gold, n=22)
    p.add(loft([(0.41, 0.025), (0.48, 0.032), (0.55, 0.032)], 24), iron)
    return p


def crown():
    p = Part()
    p.add(
        loft(
            [
                (-0.083, 0.021),
                (-0.062, 0.038),
                (0.065, 0.039),
                (0.088, 0.03),
                (0.098, 0.001),
            ],
            32,
        ),
        steel,
    )
    for k in range(6):
        v = [
            (0.024, -0.049),
            (0.067, -0.041),
            (0.092, 0.025),
            (0.085, 0.048),
            (0.038, 0.071),
            (0.025, 0.068),
        ]
        rows = [[(x, y, z) for x, z in v] for y in [-0.008, 0.008]]
        m = rz(60 * k)
        p.add(panels(rows), iron, m)
        for j in range(6):
            p.add(
                panels([[rows[0][j - 1], rows[1][j - 1], rows[1][j], rows[0][j]]]),
                steel,
                m,
            )
    p.band(0.069, 0.042, 0.042, 0.014, gold, n=28)
    return p


def civilian():
    b = Part()
    b.add(
        loft(
            [(-0.31, 0.26, 0.266), (-0.14, 0.214, 0.232), (0.035, 0.156, 0.18)],
            64,
            0.068,
        ),
        ("23804c", 5),
    )
    b.add(
        loft([(-0.29, 0.258, 0.268), (-0.272, 0.257, 0.261)], 64, 0.067), ("c4a26b", 5)
    )
    return b


def heroCoat():
    b = coat(True)
    for l in [-1, 1]:
        for n in range(7):
            b.ball((l * 0.182, 0.115 * (n / 3 - 1), 0.127), 0.006, brass)
    return b


allparts = dict(
    helm=helm(True),
    helmB=helm(False),
    coat=heroCoat(),
    skirt=skirts(True),
    upper=arm(),
    lower=arm(False),
    thigh=legs(True),
    calf=legs(False),
    boot=shoe(),
    hand=hand(),
    heater=shield(True),
    cross=shield(False),
    sword=sword(True),
    shaft=mace(),
    mace=crown(),
    cap=face(),
    hood=face(True),
    buckler=roundel(),
    smock=civilian(),
)
out = bytearray()
for name, o in allparts.items():
    vv = []
    indices = []
    ofs = 0
    for (col, k), chunks in o.items.items():
        a, i = combine(chunks)
        n = a[:, 3:6]
        n /= np.maximum(1e-8, np.linalg.norm(n, axis=1, keepdims=True))
        val = np.hstack(
            [
                a[:, :3] * 23000,
                n * 125,
                a[:, 6:8] * 10000,
                np.tile([*bytes.fromhex(col), k], (len(a), 1)),
            ]
        )
        vv.append(np.rint(val).astype("i4"))
        indices.append(i + ofs)
        ofs += len(a)
    v, inv = np.unique(np.vstack(vv), axis=0, return_inverse=True)
    v = v.reshape(-1, 12)
    idx = inv.flatten()[np.hstack(indices)].reshape(-1, 3)
    idx = idx[
        (idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 2] != idx[:, 0])
    ]
    print(name, len(v), len(idx))
    out.extend(struct.pack("<B", len(name)))
    out.extend(name.encode())
    out.extend(struct.pack("<II", len(v), idx.size))
    for i in range(12):
        out.extend(v[:, i].astype("<i2" if i in [0, 1, 2, 6, 7] else "u1").tobytes())
    out.extend(np.diff(idx.flatten(), prepend=0).astype("<i2").tobytes())
print("packed", len(zlib.compress(out, 9)))
(Path(__file__).parent / "encounters" / "assets" / "fighters.bin").write_bytes(
    zlib.compress(out, 9)
)

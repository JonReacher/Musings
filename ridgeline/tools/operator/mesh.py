"""Mesh authoring primitives. All input is in metres, +Y up, -Z forward."""

from math import pi

import numpy as np
from scipy.spatial.transform import Rotation

# Albedo in display space, roughness, metallic. The same tables drive the
# stand-alone glTF preview and custom in-game packed material attributes.
FABRICS = {
    'camo': (0xffffff, .91, 0), 'pine': (0x3d493a, .89, 0), 'lichen': (0xa69e79, .89, 0),
    'bark': (0x584839, .89, 0), 'moss': (0x647251, .89, 0), 'strap': (0x646b4f, .85, 0),
    'pad': (0x444a38, .72, .02), 'rig': (0x576648, .87, 0), 'rim': (0x7e8164, .8, 0),
    'dark': (0x32362b, .76, 0), 'boot': (0x605749, .71, .01), 'rubber': (0x242724, .71, 0),
    'glove': (0x5c5946, .82, .01), 'seam': (0x494639, .85, 0), 'gun': (0x292f2e, .55, .6),
    'rail': (0x434946, .52, .62), 'iron': (0x5d625b, .46, .74), 'metal': (0x85887d, .38, .78),
    'lens': (0x223a40, .19, .43), 'id': (0x7dc4a0, .79, 0), 'patch': (0x273b34, .88, 0),
    'paper': (0xcdcbaa, .8, 0), 'light': (0xebe8d4, .48, .2), 'amber': (0xb47f43, .54, .18),
    'face': (0xb9896c, .69, 0), 'skin': (0xb0876a, .72, 0), 'hair': (0x312620, .91, 0),
    'white': (0xd8c6af, .53, 0), 'eye': (0x4a3424, .24, 0), 'harness': (0x424e38, .84, 0),
    'patch2': (0x68b097, .8, 0), 'ceramic': (0x444943, .6, .07), 'bronze': (0x98885e, .65, .14),
    'decal': (0xffffff, .84, 0), 'cloth': (0x626346, .87, 0), 'rescue': (0xc15c23, .85, 0),
    'trousers': (0xffffff, .91, 0),
}
CHANNELS = list(FABRICS)
I = np.eye(3)
X, Y, Z = I


def unit(v):
    a = np.asarray(v, dtype=float)
    return a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)


def rot(x=0, y=0, z=0):
    return Rotation.from_euler('xyz', [x, y, z]).as_matrix()


def frame(axis, right=X):
    """Make a right-handed frame with local Y along the sweep."""
    up = unit(axis)
    if abs(np.dot(right, up)) > .98:
        right = Y if abs(up[1]) < .98 else Z
    front = unit(np.cross(right, up))
    return np.stack((np.cross(up, front), up, front), axis=1)


def smooth(v):
    v = np.clip(v, 0., 1.)
    return (3 - 2*v)*v*v


def normals_at(p, f):
    """Angle weighting keeps a diagonal between long faces invisible."""
    n = np.zeros_like(p)
    a, b, c = p[f.T]
    face = unit(np.cross(b-a, c-a))
    for i in range(3):
        u = unit(p[f[:, (i+1) % 3]] - p[f[:, i]])
        v = unit(p[f[:, (i+2) % 3]] - p[f[:, i]])
        angle = np.arccos(np.clip((u*v).sum(1), -1, 1))
        np.add.at(n, f[:, i], face*angle[:, None])
    return unit(n)


def srgb(color):
    return np.array([color >> 16, (color >> 8) & 255, color & 255]) / 255.


def edge_wear(p, f, n, channel, color):
    """Burnish exposed edges and darken recessed folds in bind space."""
    if channel not in ('camo','trousers','rig','strap','harness','glove','boot','bronze',
                       'rail','gun','ceramic','rubber','cloth','rescue','pad'):
        return
    a = f.ravel()
    b = f[:,[1,2,0]].ravel()
    direction = unit(p[a]-p[b])
    bend = np.bincount(a,(direction*n[a]).sum(1),minlength=len(p))
    bend -= np.bincount(b,(direction*n[b]).sum(1),minlength=len(p))
    bend /= np.maximum(1,2*np.bincount(a,minlength=len(p)))
    x,y,z = p.T
    fleck = .55+.24*np.sin(143*x-67*y+83*z)+.21*np.sin(228*z+287*y-54*x)
    gain = .31 if channel in ('bronze','gun','rail','ceramic','rubber') else .19
    worn = fleck*smooth((bend-.074)/.31)
    color *= (1.+gain*worn-.22*smooth(-bend/.17))[:,None]
    if channel in ('trousers','boot','ceramic'):
        dust = smooth((.612-y)/.49)*(.017+.075*fleck+.096*worn)
        color += (srgb(0x806e54)-color)*dust[:,None]


def skin_weights(bone, n):
    joints = np.zeros((n, 4), 'u1')
    weights = np.zeros_like(joints)
    if isinstance(bone, tuple):
        a, b, mix = bone
        joints[:, 0], joints[:, 1] = a, b
        weights[:, 1] = np.rint(np.clip(mix, 0, 1)*255)
    else:
        joints[:, 0] = bone
    weights[joints[:, 0] == joints[:, 1], 1] = 0
    weights[:, 0] = 255 - weights[:, 1]
    # Keep the rigid path in the runtime skinning loop cheap.
    swap = weights[:, 1] > 127
    joints[swap, :2] = joints[swap, 1::-1]
    weights[swap, :2] = weights[swap, 1::-1]
    joints[weights == 0] = 0
    return joints, weights


def weave_uv(p, normals, scale):
    # Planar islands on the dominant axis, in units of one tile.
    n = np.abs(normals).mean(0)
    axes = [[2, 1], [0, 2], [0, 1]][n.argmax()]
    q = p[:, axes]
    return np.clip(.5 + (q - q.mean(0))*scale, .025, .975)


class Mesh:
    def __init__(self, bind, lod):
        self.bind = bind
        self.lod = lod
        self.parts = {'body': [], 'kit': [], 'scout': []}
        self.outfit = 'body'

    def add(self, vertices, faces, bone, channel, color=None, normals=None, uv=None):
        p = np.asarray(vertices, dtype=float).reshape((-1, 3))
        f = np.asarray(faces, dtype=np.int32).reshape((-1, 3))
        if not len(f):
            return
        n = len(p)
        norm = normals_at(p, f) if normals is None else unit(normals)
        base, roughness, metal = FABRICS[channel]
        if color is None:
            color = base
        if np.isscalar(color):
            color = srgb(int(color))
        color = np.broadcast_to(color, p.shape).copy()
        edge_wear(p,f,norm,channel,color)
        texture = 0
        if channel == 'face' and uv is not None:
            texture = 2
            color.fill(1.)
        elif channel in ('camo','trousers'):
            texture = 1
            if uv is None:
                # Radial cloth projection across the helmet crown.
                if p[:, 1].mean() > 1.58:
                    uv = .5 + (p[:, (0, 2)] + [0, .058]) * (1.28 + 6.3*(1.9-p[:, 1:2]))
                else:
                    uv = weave_uv(p, norm, 1.8)
        elif channel == 'decal':
            texture = 3
        elif channel in ('rig', 'strap', 'pad', 'harness', 'glove', 'cloth', 'boot', 'rescue', 'rim'):
            texture = 4
            if uv is None:
                uv = weave_uv(p, norm, 2.15)
        # Texture page zero is a white texel (inside a white gutter) in the
        # glTF atlas. The game skips those fetches altogether.
        if texture:
            tx = np.clip(np.reshape(uv, (n, 2)), .005, .995)
            uv = (tx + [(texture-1) % 2, (texture-1)//2])*.5
        else:
            uv = np.full((n, 2), .987)
        dye = np.tile([CHANNELS.index(channel), texture, round(roughness*255), round(metal*255)], (n, 1))
        joints, weights = skin_weights(bone, n)
        self.parts[self.outfit].append((p, f, norm, color, uv, joints, weights, dye))

    def pack(self, group):
        parts = self.parts[group]
        offsets = np.cumsum([0]+[len(r[0]) for r in parts])
        return tuple(np.concatenate([r[j]+offsets[i] if j == 1 else r[j] for i, r in enumerate(parts)])
                     for j in range(8))

    def grid(self, points, bone, channel, color=None, uv=None, wrap=False, reverse=False,
             caps=False, seam=False):
        """Quad strip. Rings advance along +Y, clockwise in the XZ plane."""
        rows, cols, _ = points.shape
        p = points.reshape((-1, 3))
        ids = np.arange(len(p)).reshape(rows, cols)
        g = ids if not wrap else np.column_stack((ids, ids[:, 0]))
        a, b, c, d = g[:-1, :-1], g[1:, :-1], g[1:, 1:], g[:-1, 1:]
        f = np.stack((a, b, c, a, c, d), axis=2).reshape(-1, 3)
        if caps:
            ends = []
            # An unwrapped ring already repeats the first point at the end.
            for k in range(1, cols-1-int(seam)):
                ends.extend([[ids[0, 0], ids[0, k], ids[0, k+1]],
                             [ids[-1, 0], ids[-1, k+1], ids[-1, k]]])
            f = np.concatenate((f, ends))
        if reverse:
            f = f[:, ::-1]
        norm = normals_at(p, f)
        if seam:
            # Both sides of an unwrapped cloth seam still belong to one surface.
            ends = unit(norm[ids[:, 0]] + norm[ids[:, -1]])
            norm[ids[:, 0]] = norm[ids[:, -1]] = ends
        self.add(p, f, bone, channel, color, norm, uv)

    def loft(self, center, rows, bone, channel, color=None, basis=I, sides=12, power=1.,
             caps=True, turn=0.):
        """Horizontal profiles (height, half-width, depth radius[, dx, dz])."""
        t = np.arange(sides)*(2*pi/sides) + turn
        a = np.stack((np.cos(t), np.zeros_like(t), np.sin(t)), axis=1)
        a = np.sign(a) * np.abs(a)**power
        p = []
        for y, w, d, *offset in rows:
            x, z = offset or (0, 0)
            p.append([x, y, z] + a * [w, 1, d])
        self.grid(np.array(p) @ basis.T + center, bone, channel, color, wrap=True, caps=caps)

    def block(self, c, size, bone, channel, color=None, radius=.003, basis=I):
        """Chamfered corners with a flat central panel and rounded shoulders."""
        x, y, z = np.array(size)*.5
        r = min(radius, x*.78, y*.78, z*.78)
        if r < .0002 or self.lod:
            # Keep crisp edges without the cost of a full rounded profile.
            p = np.array([[-x, -y, -z], [x, -y, -z], [x, -y, z], [-x, -y, z],
                          [-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]])
            q = np.array([[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1],
                          [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]])
            ids = np.arange(6)[:, None]*4 + np.array([0, 1, 2, 0, 2, 3])
            self.add(p[q.ravel()] @ basis.T + c, ids.reshape(-1, 3), bone, channel, color)
            return
        row = np.array([[x-r, -z], [x, -z+r], [x, z-r], [x-r, z],
                        [-x+r, z], [-x, z-r], [-x, -z+r], [-x+r, -z]])
        rings = []
        for h, inset in [(-y, r*.7), (-y+r, 0), (y-r, 0), (y, r*.7)]:
            xz = row * (1-inset/np.array([x, z]))
            rings.append(np.column_stack((xz[:, 0], np.full(8, h), xz[:, 1])))
        self.grid(np.array(rings) @ basis.T + c, bone, channel, color, wrap=True, caps=True)

    def pipe(self, path, radius, bone, channel, color=None, sides=6, caps=True, axis=X):
        """Parallel-transport the section along the seam, hose or cable."""
        p = np.asarray(path)
        r = np.broadcast_to(radius, len(p))
        a = np.arange(sides)*2*pi/sides
        circles = []
        for k, point in enumerate(p):
            tang = p[min(k+1, len(p)-1)]-p[max(0, k-1)]
            basis = frame(tang, axis)
            axis = basis[:, 0]
            circles.append(point + (np.cos(a)[:, None]*axis+np.sin(a)[:, None]*basis[:, 2])*r[k])
        self.grid(np.array(circles), bone, channel, color, wrap=True, caps=caps)

    def panel(self, center, right, up, bone, channel, color=None, uv=None):
        """A single-sided patch with full edge vectors. Outward = right × up."""
        x, y = np.array(right)*.5, np.array(up)*.5
        positions = center + np.array([-x-y, x-y, x+y, -x+y])
        self.add(positions, [(0, 1, 2), (0, 2, 3)], bone, channel, color, uv=uv)

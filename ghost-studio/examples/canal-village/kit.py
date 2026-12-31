"""Pack a small library of house parts and their placements, in metres.

Keep the source UVs and normals, including when clipping through the two
sides of a hut. The wall mask is sampled *after* all cuts and transforms.
"""
import base64
import json
import struct
import zlib

import numpy as np
from PIL import Image, ImageDraw

WHITE = 0xffffff
PLANK = (3, .846, .04, .94, .9)
BOARDS = (1, .016, .017, .46, .397)
TIN = (1, .015, .79, .456, .965)
BANK = (0, .001, .75, 1., 1.)


def rotate(x, z, turn):
    return ((x, z), (-z, x), (-x, -z), (z, -x))[turn % 4]


def clip(poly, axis, plane, sign):
    result = []
    for p, q in zip(poly, poly[1:] + poly[:1]):
        a, b = sign*(p[axis]-plane), sign*(q[axis]-plane)
        if a*b < 0:
            result.append(p+(q-p)*(a/(a-b)))
        if b >= 0:
            result.append(q)
    return result


def cut(mesh, openings):
    # Only cut the wall at the requested plane. Splitting across the
    # entire house also removes furniture and door jambs on the far wall.
    v, n, uv, ix = mesh
    packed = np.column_stack((v, n, uv))
    for axis, plane, center, half, top in openings:
        side = 2-axis
        out = []
        for tri in packed[ix]:
            if (abs(tri[:,axis]-plane).max() > .58 or tri[:,side].max() <= center-half
                    or tri[:,side].min() >= center+half or tri[:,1].min() >= top):
                out.append(tri)
                continue
            inner = list(tri)
            for a, edge, sign in [(side, center-half, -1), (side, center+half, 1), (1, top, 1)]:
                outer = clip(inner, a, edge, sign)
                for i in range(1, len(outer)-1):
                    out.append([outer[0], outer[i], outer[i+1]])
                inner = clip(inner, a, edge, -sign)
        packed = np.asarray(out).reshape(-1, 8)
        ix = np.arange(len(packed)).reshape(-1, 3)
    # Clipping returns independent triangles. Share identical vertices
    # without welding UV seams or the hard normals along a fold.
    if openings:
        packed, ix = np.unique(packed, axis=0, return_inverse=True)
        ix = ix.reshape(-1, 3)
    return packed[:,:3], packed[:,3:6], packed[:,6:], ix


def mask(vertices, faces):
    # 10 cm local scan, then run-length encode rectangles in both axes.
    p = vertices[faces]
    p = p[(p[:,:,1].max(1) >= .29) & (p[:,:,1].min(1) <= 1.71)]
    if not len(p):
        return []
    base = np.floor(p[:,:,[0,2]].min((0,1))*10)
    end = np.ceil(p[:,:,[0,2]].max((0,1))*10)
    image = Image.new('L', tuple((end-base+1).astype(int)))
    draw = ImageDraw.Draw(image)
    for tri in p:
        poly = clip(clip(list(tri), 1, .29, 1), 1, 1.71, -1)
        if len(poly) >= 3:
            draw.polygon([tuple(np.rint(q[[0,2]]*10-base)) for q in poly], fill=1)
    boxes, last = [], {}
    for row, line in enumerate(np.asarray(image)):
        now = {}
        for a, b in np.flatnonzero(np.diff(line, prepend=0, append=0)).reshape(-1, 2):
            rect = last.get((a,b))
            if rect is None:
                rect = [a, row, b, row+1]
                boxes.append(rect)
            rect[3] = row+1
            now[a,b] = rect
        last = now
    return ((np.asarray(boxes)+np.tile(base, 2)-.5)/10).tolist() if boxes else []


def solid_panels(p, faces):
    """Find guaranteed solid rectangles on clipped walls, in millimetres.

    Split at every vertex. Within a strip, a triangle's lower and upper
    edges are linear. Connect intervals only if they overlap at *both*
    ends of the strip, so even a narrow window breaks the chain.
    """
    result = []
    for axis in (0, 2):
        planes = {}
        for tri in p[faces]:
            if tri[0,axis] == tri[1,axis] == tri[2,axis]:
                planes.setdefault(int(tri[0,axis]), []).append(tri[:,[2-axis,1]].tolist())
        for plane, triangles in planes.items():
            cuts = sorted({x for tri in triangles for x,y in tri})
            runs = []
            for a,b in zip(cuts, cuts[1:]):
                bands = []
                for tri in triangles:
                    edges = []
                    for (x,y),(u,v) in zip(tri,tri[1:]+tri[:1]):
                        if min(x,u) <= a and b <= max(x,u):
                            slope = (v-y)/(u-x)
                            edges.append((y+(a-x)*slope,y+(b-x)*slope))
                    if len(edges) == 2:
                        bands.append(sorted(edges, key=sum))
                high = (200,200)
                for bottom,top in sorted(bands, key=lambda pair:sum(pair[0])):
                    if any(l > h+1e-6 for l,h in zip(bottom,high)):
                        continue
                    high = tuple(map(max,high,top))
                height = int(min(high))
                if height < 2100:
                    continue
                if runs and runs[-1][1] == a:
                    runs[-1][1] = b
                    runs[-1][2] = min(height,runs[-1][2])
                else:
                    runs.append([a,b,height])
            for a,b,h in runs:
                if b-a >= 900:
                    result.append([axis,plane,a+40,b-40,h-40])
    return result



def sheet(points, material):
    page, a, b, c, d = material
    v = np.array(points, dtype=float)
    n = np.cross(v[1]-v[0], v[2]-v[0])
    return page, v, np.tile(n/np.linalg.norm(n), (4,1)), np.array([(a,d),(c,d),(c,b),(a,b)]), np.array([[0,1,2],[2,3,0]])


class Kit:
    def __init__(self, pieces):
        self.pieces = pieces
        self.payload = bytearray()
        self.library = {}
        self.masks = []
        self.panels = []
        self.instances = []
        self.triangles = 0

    def source(self, index, openings):
        _, page, v, n, uv, ix = self.pieces[index]
        v = v*.84
        v -= (v.max(0)+v.min(0))/2
        v[:,1] -= v[:,1].min()
        # Take the overhang in on party walls so two neighbouring roof
        # sheets never cut through each other. Do not shrink the doors.
        if index in (6, 209):
            for axis, limit in [(0, 2.52), (2, 2.57 if index == 6 else 5.04)]:
                x = v[:,axis]
                x[:] = x-.79*np.sign(x)*np.maximum(0, abs(x)-limit)
        if index == 355:
            # The hall was a backdrop. Reflect the finished outer slope
            # and eaves, then continue the lining under the loose tin.
            # Use the opposite gable's own three vertices at the far end.
            outer = ix[[88,89,90,126,127,128,129,130],::-1].ravel()
            lining = ix[122:126,::-1].ravel()
            underside = v[lining].copy()
            end = underside[:,2] > 7
            x = underside[end,0]
            underside[end] = v[ix[121,np.where(x < -1, 0, np.where(x > 1, 1, 2))]]
            patches = np.vstack((v[outer]*[-1,1,1], underside))
            n = np.vstack((n, n[outer]*[-1,1,1], n[lining]*[1,1,-1]))
            uv = np.vstack((uv, uv[outer], uv[lining]))
            ix = np.vstack((ix, np.arange(len(v), len(v)+len(patches)).reshape(-1,3)))
            v = np.vstack((v, patches))
        if index == 209:
            # The source leaves three faces of an open cabinet behind
            # the gable. Remove it where the new end door opens.
            z = v[ix,2]
            cabinet = (z.min(1) > -5) & (z.max(1) < -3.6)
            assert cabinet.sum() == 8
            ix = ix[~cabinet]
        return page, *cut((v, n, uv, ix), openings)

    def put(self, item, x, z, y=0, turn=0, scale=(1,1,1), tint=WHITE, doors=(), fine=False, nav=True):
        key = item, turn % 4, scale, doors, fine, nav, y if nav else 0
        if key not in self.library:
            page, p, normals, uv, ix = self.source(item, doors) if isinstance(item, int) else sheet(*item)
            p = p*scale
            n = normals/scale
            n /= np.maximum(1e-8, np.linalg.norm(n, axis=1)[:,None])
            for a in [p, n]:
                a[:,0], a[:,2] = rotate(a[:,0].copy(), a[:,2].copy(), turn)
            v = np.rint(p*1000).astype('<i4')
            self.library[key] = len(self.library), len(ix)
            self.masks.append(mask(v/1000+[0,y,0], ix) if nav else [])
            self.panels.append(solid_panels(v, ix) if item in (6, 209, 355) else [])
            data = self.payload
            data += struct.pack('<4H', len(v), ix.size, page, 32768 if fine else 0)
            data += v.tobytes()+np.rint(uv*4096).astype('<i4').tobytes()
            data += np.rint(n*32767).astype('<i2').tobytes()+ix.astype('<u2').tobytes()
            data += bytes(-len(data) % 4)
        index, triangles = self.library[key]
        self.triangles += triangles
        self.instances.append([index, round(x*1000), round(y*1000), round(z*1000), tint])

    def export(self, out, **metadata):
        payload = dict(**metadata, triangles=self.triangles, masks=self.masks, panels=self.panels, instances=self.instances,
                       geometry=base64.b64encode(zlib.compress(self.payload, 9)).decode())
        (out/'settlement.json').write_text(json.dumps(payload, separators=(',',':'))+'\n')
        print(len(self.library), 'parts,', len(self.instances), 'placements,', self.triangles, 'faces')

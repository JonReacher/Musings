"""Bake 00amza's Slum Area Village Lowpoly for Ghost Studio. See README.md."""
import base64
from hashlib import sha256
import io
import json
from pathlib import Path
import struct
import sys
import zlib

import numpy as np
from PIL import Image, ImageDraw

out = Path(__file__).resolve().parents[3] / 'ridgeline/assets/canal-village'
source = Path(sys.argv[1]).read_bytes()
if sha256(source).hexdigest() != 'c08c95b7edacfa48ac2a293b9f5f1fd6abfb356b8c6a82f6e8033697c967935a':
    raise ValueError('This conversion expects the original slum_area_village_lowpoly.glb.')
length = struct.unpack_from('<I', source, 12)[0]
doc = json.loads(source[20:20+length])
binary = memoryview(source)[28+length:]


def view(index):
    info = doc['bufferViews'][index]
    start = info.get('byteOffset', 0)
    return binary[start:start + info['byteLength']]


def read(index):
    row = doc['accessors'][index]
    size = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[row['type']]
    return np.frombuffer(view(row['bufferView']), {5126: '<f4', 5125: '<u4'}[row['componentType']],
                         row['count'] * size, row.get('byteOffset', 0)).reshape(-1, size)


def visit(index, parent):
    node = doc['nodes'][index]
    transform = parent @ np.array(node.get('matrix', np.eye(4))).reshape(4, 4).T
    if 'mesh' in node:
        part, = doc['meshes'][node['mesh']]['primitives']
        mat = doc['materials'][part['material']]['pbrMetallicRoughness']
        name = node['name'].removeprefix('CHS_')
        # Duplicate physics skin and a flat placeholder for a baked water shadow.
        if not name.startswith(('water_coll', 'WATER_shadow')):
            attrs = part['attributes']
            positions = read(attrs['POSITION']) @ transform[:3, :3].T + transform[:3, 3]
            normals = read(attrs['NORMAL']) @ np.linalg.inv(transform[:3, :3])
            normals /= np.maximum(1e-8, np.linalg.norm(normals, axis=1)[:, None])
            faces = read(part['indices']).reshape(-1, 3)
            if np.linalg.det(transform[:3, :3]) < 0:
                faces = faces[:, ::-1]
            yield name, mat['baseColorTexture']['index'], positions, normals, read(attrs['TEXCOORD_0']), faces
    for child in node.get('children', []):
        yield from visit(child, transform)


# World units are metres. Centre the six-unit street grid, preserving the
# two raised approaches. A 1.14-unit oil drum is 96 cm tall at this scale.
scale = .84
origin = np.array([11.5, 0., 42.5])
pieces = list(visit(0, np.eye(4)))
channels = [[-3.5,-3.5,2.5,26.5], [14.5,14.5,20.5,44.5], [20.5,38.5,38.5,44.5],
            [32.5,44.5,38.5,50.5], [-15.5,32.5,-9.5,38.5], [-15.5,38.5,2.5,52.5],
            [2.5,44.5,8.5,50.5]]
# Fill just underneath the street tiles around the cut banks. Several
# backdrop huts have no bottom and would otherwise reveal the terrain cut.
xs = sorted({x + i for r in channels for x in r[::2] for i in (-6,0,6)})
zs = sorted({z + i for r in channels for z in r[1::2] for i in (-6,0,6)})
for x, u in zip(xs, xs[1:]):
    for z, t in zip(zs, zs[1:]):
        if any(x >= a and z >= b and u <= c and t <= d for a,b,c,d in channels):
            continue
        if not any(x < c+5 and z < d+5 and u > a-5 and t > b-5 for a,b,c,d in channels):
            continue
        p = np.array([[x,-.045,z],[x,-.045,t],[u,-.045,t],[u,-.045,z]])
        pieces.append(('bank', 2, p, np.tile([0,1,0], (4,1)), (p[:,[0,2]]+3.5)/6, np.array([[0,1,2],[2,3,0]])))

# Landing boards and sloped ways out of each cut. They are real boards
# both in the render and the surface index. Clear the north fence at the lip.
for x,z,w,d,base,top in [
    (1.33,-2.61,1.04,4.43,.04,1.67),
    (-11.26,-38.84,2.45,5.7,.015,-1.68),
    (-10.89,-22.28,1.91,5.54,-1.68,.008),
    (3.34,-23.69,1.74,4.4,.015,-1.68),
    (5.08,-22.08,1.62,4.38,-1.68,.025),
    (14.24,-3.61,2.0,4.88,.008,-1.68),
    (17.76,-2.44,2.01,4.52,-1.68,.012)]:
    p = np.array([[x,base,z],[x,top,z+d],[x+w,top,z+d],[x+w,base,z]])
    n = np.cross(p[1]-p[0],p[2]-p[0])
    n /= np.linalg.norm(n)
    pieces.append(('lavka_ramp',1,p/scale+origin,np.tile(n,(4,1)),
        np.array([[.01,.02],[.45,.02],[.45,.4],[.01,.4]]),np.array([[0,1,2],[2,3,0]])))


# Return from the east gallery to the street, clear of the rail posts.
p = np.array([[13.14,.02,22.29],[13.14,.02,23.29],[17.43,1.68,23.29],[17.43,1.68,22.29]])
n = np.cross(p[1]-p[0],p[2]-p[0])
pieces.append(('lavka_ramp',1,p/scale+origin,np.tile(n/np.linalg.norm(n),(4,1)),
    np.array([[.01,.02],[.01,.4],[.45,.4],[.45,.02]]),np.array([[0,1,2],[2,3,0]])))

# Sample the standing body against the real wall and prop triangles, then
# merge identical runs vertically into the engine's padded walk rectangles.
# Keep thin walls even when they fall exactly between navigation cells.
rate = 10
size = 112 * rate
walls = Image.new('L', (size, size))
draw = ImageDraw.Draw(walls)
def point(x,z):
    return (round((x+44)*rate), round((z+14)*rate))

def clip(poly, limit, direction):
    result = []
    for a,b in zip(poly, poly[1:] + poly[:1]):
        if (a[1] < limit) != (b[1] < limit):
            result.append(a + (b-a) * ((limit-a[1])/(b[1]-a[1])))
        if (b[1]-limit)*direction >= 0:
            result.append(b)
    return result


def rects(image):
    boxes, last = [], {}
    for row, line in enumerate(np.asarray(image)):
        runs = np.flatnonzero(np.diff(line, prepend=0, append=0)).reshape(-1, 2)
        now = {}
        for left, right in runs:
            box = last.get((left,right))
            if box is None:
                box = [left,row,right,row+1]
                boxes.append(box)
            box[3] = row+1
            now[left,right] = box
        last = now
    return np.round((np.array(boxes)/rate - [55.5,56.5]*2)*scale, 3).tolist()


# Open the old backdrop ring into the new neighbourhoods. Cut the actual
# sheets, including the render, shot and navigation copies, at the same
# door jambs. The original millimetre precision is retained at each seam.
# (normal axis, plane, centre along the wall, half-width, lintel height)
openings = [
    (2, -38.58, -10.1, 1.5, 2.42),
    (0, -23.52, -4.75, 1.50, 2.45), (0, 22.68, -.40, 1.58, 2.45),
    (0, 17.64, 19.25, 1.64, 2.5), (0, -12.60, 29.65, 1.37, 3.27),
    (2, 39.2, .05, 1.74, 3.45), (2, 31.92, -10.1, 1.32, 3.27),
    (2, -18.48, .2, 1.35, 2.42), (2, -23.52, .2, 1.35, 2.42),
    (2, -18.48, 5.07, 1.34, 2.42), (2, -23.52, 5.07, 1.34, 2.42),
    (2, 1.68, 1.64, .81, 3.22), (2, 1.68, -.18, 1.18, 2.38), (2, -8.40, -.18, 1.18, 2.38),
    (2, -3.36, -10.1, 1.12, 2.38), (2, -13.44, -10.1, 1.12, 2.38),
    (0, -2.52, -5.7, 1.14, 2.38), (0, -7.56, -5.7, 1.14, 2.38),
    (0, -12.60, -6.7, 1.06, 2.38), (2, -8.4, -14.16, 1, 2.38),
    (2, 6.72, 5.15, 1.21, 2.38), (2, 1.68, 5.15, 1.21, 2.38),
    (2, -23.52, 14.02, 1, 2.42), (0, 17.64, -20.84, 1.6, 2.46),
    (0, -22.68, 9.23, 1.47, 2.48), (0, -12.6, -26.03, 1.56, 2.45),
]


def trim(poly, axis, cut, direction):
    out = []
    for p,q in zip(poly,poly[1:]+poly[:1]):
        a,b = (p[axis]-cut)*direction,(q[axis]-cut)*direction
        if a*b < 0:
            out.append(p+(q-p)*(a/(a-b)))
        if b >= 0:
            out.append(q)
    return out


def doors(v, normal, uv, faces):
    packed = np.column_stack(((v-origin)*scale, normal, uv))
    for axis, plane, center, half, lintel in openings:
        side = 2-axis
        if abs(packed[:,axis]-plane).min() > .65:
            continue
        rows = []
        for tri in packed[faces]:
            if (abs(tri[:,axis]-plane).max() > .65 or tri[:,side].max() <= center-half or
                    tri[:,side].min() >= center+half or tri[:,1].min() >= lintel):
                rows.append(tri)
                continue
            inner = list(tri)
            for coord, edge, sign in [(side,center-half,-1),(side,center+half,1),(1,lintel,1)]:
                outer = trim(inner,coord,edge,sign)
                for i in range(1,len(outer)-1):
                    rows.append([outer[0],outer[i],outer[i+1]])
                inner = trim(inner,coord,edge,-sign)
        if not rows:
            return None
        packed = np.asarray(rows).reshape(-1,8)
        faces = np.arange(len(packed)).reshape(-1,3)
    return packed[:,:3]/scale+origin,packed[:,3:6],packed[:,6:],faces


payload = bytearray()
chart = []
count = 0
for name, layer, vertices, normal, uv, faces in pieces:
    v = vertices.copy()
    if name.startswith('hut_') and v[:,1].min() > 1.2:
        # Two distant set pieces were hanging above the source's perimeter.
        v[:,1] -= v[:,1].min()
    if name.startswith('NON_floor') and .6 < v[:,1].min() < .8:
        v[:,1] = 1
    if name.startswith('hut_WOODEN_kulisa') and v[:,2].mean() > 75 and v[:,0].mean() < -10:
        v[:,1] += 1-v[:,1].min()
    if name.startswith(('hut','plot','zataras')):
        result = doors(v,normal,uv,faces)
        if result is None:
            continue
        v, normal, uv, faces = result
    if name.startswith(('floor','NON_floor','hut','lavka')) and not 'WATER' in name:
        # Render the site plan using projected outlines in map coordinates.
        category = 2 if name.startswith('hut') else 1 if name.startswith('lavka') else 0
        for tri in v[faces]:
            if category == 2 and tri[:,1].min() < 2.5:
                continue
            if category == 1 and (tri[:,1].max() > .2 or tri[:,1].min() < -2):
                continue
            a,b,c = (tri-origin)[:,[0,2]]*scale
            if abs(np.linalg.det([b-a,c-a])) > .8:
                chart.append([category,*np.round([*a,*b,*c],2).tolist()])
    if layer != 6 and name not in ('bank','lavka_ramp') and ('floor' not in name or 'WATER' in name and v[:,1].max() > .5):
        for tri in v[faces]:
            x,_,z = tri.mean(0)
            floor = 0 if 'WATER' in name else 1 if -40 < x < 20.5 and z >= (68.5 if x < 14.5 else 74.5) else 0
            if tri[:,1].max() < floor+.32 or tri[:,1].min() > floor+1.8:
                continue
            poly = clip(clip(list(tri),floor+.32,1),floor+1.8,-1)
            if len(poly) >= 3:
                draw.polygon([point(x,z) for x,y,z in poly],fill=1)

    # Quantise positions to millimetres, UVs to 1/4096 and normals to snorm16.
    # Each source part keeps its own bounds for projectile and view queries.
    p = np.rint((v-origin)*scale*1000).astype('<i4')
    n = np.rint(normal*32767).astype('<i2')
    st = np.rint(uv*4096).astype('<i4')
    payload += struct.pack('<4H',len(p),faces.size,layer,0)
    payload += p.tobytes() + st.tobytes() + n.tobytes() + faces.astype('<u2').tobytes()
    payload += bytes(-len(payload)%4)
    count += len(faces)

out.mkdir(exist_ok=True, parents=True)
data = dict(scale=scale, origin=origin.tolist(), channels=channels, chart=chart,
            walls=rects(walls), triangles=count,
            geometry=base64.b64encode(zlib.compress(payload, 9)).decode())
(out/'site.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
# Each tile becomes a separate repeating layer, including the UVs outside
# the unit square. The source declares opaque materials even for RGBA PNGs.
atlas = Image.new('RGB',(3072,3072))
for i, tex in enumerate(doc['textures']):
    img = Image.open(io.BytesIO(view(doc['images'][tex['source']]['bufferView']))).convert('RGB')
    atlas.paste(img.resize((1024,1024),Image.Resampling.LANCZOS), (i%3*1024,i//3*1024))
atlas.save(out/'atlas.webp', quality=90, method=5)
print(len(pieces), 'parts,', count, 'faces,', len(data['walls']), 'navigation rectangles')
from districts import build
build(out, pieces)

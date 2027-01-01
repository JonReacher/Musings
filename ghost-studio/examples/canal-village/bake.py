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

from core import grade, level, quay, restore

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
channels = [[-3.5,-3.5,2.5,26.5], [14.5,14.5,20.5,44.5], [20.5,38.5,26.5,44.5],
            [32.5,44.5,38.5,50.5], [-15.5,32.5,-9.5,38.5], [-15.5,38.5,2.5,52.5],
            [2.5,44.5,8.5,50.5]]
# The source floors overlap, stop short of the edge and leave open
# undersides at the raised southern street. Stitch the tiles together,
# keeping the source material assignment, ramps and exact canal cuts.
scene = [part for part in pieces if not part[0].startswith(('floor_', 'NON_floor', 'lavka_sestup_2_')) and part[1] != 6]
scene.extend(quay(pieces, channels, origin, scale))


def plank(points, layer=3, uv=((.86,.88),(.93,.88),(.93,.05),(.86,.05))):
    p = np.array(points)
    n = np.cross(p[1]-p[0],p[2]-p[0])
    scene.append(('lavka_ramp',layer,p/scale+origin,np.tile(n/np.linalg.norm(n),(4,1)),
                  np.asarray(uv),np.array([[0,1,2],[2,3,0]])))


def boards(x, u, z, t, nw, se, along_x=False):
    ne,sw = (se,nw) if along_x else (nw,se)
    p = np.array([[x,nw,z],[x,sw,t],[u,se,t],[u,ne,z]])
    uv = np.array([[.01,.02],[.45,.02],[.45,.4],[.01,.4]])
    plank(p,1,uv[[0,3,2,1]] if along_x else uv)
    # Solid-looking edges at eye level when approaching along the bed.
    for a,b in ((p[0],p[1]),(p[2],p[3])) if not along_x else ((p[1],p[2]),(p[3],p[0])):
        plank([a,a-[0,.086,0],b-[0,.086,0],b])


# Carry the gate over the footprint of a collapsed stair, with the
# landing at the same level on either side of the turn.
boards(-20.59,-17.84,-8.53,-4.13,.038,.038,True)
boards(-22.75,-20.59,-8.53,-2.0,.038,.038)
boards(-22.23,-20.61,-2.0,1.8,.038,.038)
boards(-22.16,-20.01,1.8,8.46,.038,.038)
boards(-20.61,-16.71,-1.93,-.29,.05,-1.68,True)
# The north lip of this ramp is too high to step over from mid-channel.
# Mark its actual side in the squad grid, keeping the foot clear.
west_lip = [-20.61,-1.93,-16.71,-1.93]
for x,z in [(-20.67,-2.18),(-17.93,-4.25),(-22.08,1.91),(-20.14,1.91),(-20.14,5.65)]:
    for a,b in [(.075,.075),(-.075,.075)]:
        plank([(x-a,-1.68,z-b),(x+a,-1.68,z+b),(x+a,.115,z+b),(x-a,.115,z-b)])
boards(-18.74,-17.19,2.31,7.59,-1.68,.025)
# Both ends of the north cut and the two arms of the eastern drain.
boards(-11.26,-8.81,-38.84,-33.14,.015,-1.68)
boards(-11.78,-10.23,-22.28,-16.74,-1.68,.045)
boards(3.34,5.08,-23.69,-19.29,.015,-1.68)
boards(5.29,6.89,-22.08,-17.92,-1.68,.068)
boards(3.88,5.48,-4.13,1.84,-1.68,.016)
boards(18.04,22.83,5.37,6.61,-1.68,.026,True)
# The two galleries carry a second, independent walkable layer.
boards(1.33,2.37,-2.61,1.82,.04,1.67)
boards(13.14,17.43,22.29,23.29,.02,1.68,True)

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
    # The restored warehouse backs meet the gallery and two outer lanes.
    (0, 17.64, 22.96, 1.08, 3.77), (0, 17.64, 32.59, 1.3, 2.47),
    (2, 36.96, 12.3, 1.56, 2.45), (0, -27.72, -18.34, 1.14, 2.48),
    (2, -28.56, -21, 1.31, 2.46), (0, -17.64, -26.3, 1.21, 2.42),
    (0, 22.68, 5.97, .86, 2.39), (0, 27.72, -.3, 1.47, 2.38), (0, -28.56, -5.53, 1.36, 2.42),
    (2, 36.96, -10.1, 1.28, 3.25), (2, -37.8, -3.5, 1.16, 2.41),
    (2, -9.24, 20.65, 1.2, 2.4), (0, 30.63, 4.85, 1.2, 2.38),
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


def doors(v, normal, uv, faces, cuts):
    packed = np.column_stack(((v-origin)*scale, normal, uv))
    for axis, plane, center, half, lintel in cuts:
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


# Cut handrail gaps where the new ramps reach the existing decks.
landings = [(2,7.34,-17.965,.83,1.6), (2,-16.87,-11.005,.85,1.6),
            (2,-18.12,6.09,.86,1.6)]


payload = bytearray()
chart = []
count = 0
for name, layer, vertices, normal, uv, faces in scene:
    v = vertices.copy()
    # Register tilted perimeter scenery with the nearest level pad. Pull
    # the two outlying huts back within the complete street surface.
    if name.startswith('hut_WOODEN_kulisa'):
        if name.startswith('hut_WOODEN_kulisa_8_'):
            v[:,0] += 1
            v[:,2] -= 21.35
        x,_,z = (v.mean(0)-origin)*scale
        v[:,1] += level(x,z)/scale - v[:,1].min()
    if name.startswith('boxes_wooden_15_'):
        v[:,1] -= v[:,1].min()
    if name.startswith('kce_CHS_'):
        # The awning next to the high street stands over the lower lane.
        # Extend its posts to the street without lowering the headroom.
        v[v[:,1] < 1.1,1] -= 1
    if name.startswith('plech_15_'):
        # Keep the discarded sheet beside the north ramp, clear of its foot.
        v[:,0] += .8
    if name.startswith('hut_kulisa_10_'):
        v[:,0] -= 1.5
    if name.startswith('hut_'):
        v,normal,uv,faces = restore(name,v,normal,uv,faces)
    if name.startswith(('hut','plot','zataras','lavka_bok','lavka_uzka')):
        cuts = landings if name.startswith('lavka') else openings
        result = doors(v,normal,uv,faces,cuts)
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
    if layer != 6 and name not in ('bank','bed','lavka_ramp') and ('floor' not in name or 'WATER' in name and v[:,1].max() > .5):
        for tri in v[faces]:
            x,_,z = tri.mean(0)
            floor = 0 if 'WATER' in name else level((x-origin[0])*scale,(z-origin[2])*scale)/scale
            if tri[:,1].max() < floor+.32 or tri[:,1].min() > floor+1.8:
                continue
            poly = clip(clip(list(tri),floor+.32,1),floor+1.8,-1)
            if len(poly) >= 3:
                draw.polygon([point(x,z) for x,y,z in poly],fill=1)

    # Quantise positions to millimetres, UVs to 1/4096 and normals to snorm16.
    # Each source part keeps its own bounds for projectile and view queries.
    p = np.rint((v-origin)*scale*1000).astype('<i4')
    assert (abs(p[:,0]) <= 42840).all() and p[:,2].min() >= -43680 and p[:,2].max() <= 47040, name
    n = np.rint(normal*32767).astype('<i2')
    st = np.rint(uv*4096).astype('<i4')
    payload += struct.pack('<4H',len(p),faces.size,layer,0)
    payload += p.tobytes() + st.tobytes() + n.tobytes() + faces.astype('<u2').tobytes()
    payload += bytes(-len(payload)%4)
    count += len(faces)

out.mkdir(exist_ok=True, parents=True)
data = dict(scale=scale, origin=origin.tolist(), channels=channels, grade=grade, chart=chart,
            walls=rects(walls)+[west_lip], triangles=count,
            geometry=base64.b64encode(zlib.compress(payload, 9)).decode())
(out/'site.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
print(len(scene), 'parts,', count, 'faces,', len(data['walls']), 'navigation rectangles')
if '--site-only' in sys.argv:
    sys.exit(0)
# Each tile becomes a separate repeating layer, including the UVs outside
# the unit square. The source declares opaque materials even for RGBA PNGs.
atlas = Image.new('RGB',(3072,3072))
for i, tex in enumerate(doc['textures']):
    img = Image.open(io.BytesIO(view(doc['images'][tex['source']]['bufferView']))).convert('RGB')
    atlas.paste(img.resize((1024,1024),Image.Resampling.LANCZOS), (i%3*1024,i//3*1024))
# Keep 64% of the original chroma around (2R + 5G + B) / 8. The
# small red and blue offsets match the cooler shadows of the shared kit.
albedo = (.73, .225, .045, -2,
          .09, .865, .045,  0,
          .09, .225, .685,  2)
atlas.convert('RGB', albedo).save(out/'atlas.webp', quality=91, method=6)

from settlement import build
build(out, pieces)

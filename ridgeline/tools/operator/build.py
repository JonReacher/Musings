"""Rebuild the in-game GLB from the repository's CC0 head and field patterns."""

import argparse
from copy import deepcopy
import json
from pathlib import Path
import struct
import subprocess
import tempfile

from embreex.mesh_construction import TriangleMesh
from embreex.rtcore_scene import EmbreeScene
import numpy as np
from scipy.spatial.transform import Rotation

from carbine import build_carbine, cradle, MUZZLE
from equipment import build_kit
from glb import TYPES
from head import build_head, build_cap, skin_texture
from mesh import CHANNELS, Mesh, X, Y, frame, normals_at, srgb, unit
from props import GEAR
from textiles import atlas
from uniform import build_uniform

HERE = Path(__file__).resolve().parent

# Source proportions and weapon cradle retained from the game's field rig.
# Joints are in parent-first order, positions in object space, in metres.
SKELETON = [
    ('Hips', -1, 0, .9934768, -.0071040),
    ('Spine', 0, 0, 1.0850312, .0266557),
    ('Spine1', 1, 0, 1.1552662, .0167101),
    ('Spine2', 2, 0, 1.2194651, .0263480),
    ('Neck', 3, 0, 1.5835924, -.0157960),
    ('Head', 4, 0, 1.6856184, -.0495191),
    ('LeftShoulder', 3, -.0249267, 1.5044377, -.0286244),
    ('LeftArm', 6, -.2114396, 1.4739330, -.0225213),
    ('LeftForeArm', 7, -.2046894, 1.3402816, -.2557412),
    ('LeftHand', 8, -.0198712, 1.3760995, -.4639989),
    ('RightShoulder', 3, .0249267, 1.5044377, -.0286244),
    ('RightArm', 10, .2114396, 1.4739330, -.0225213),
    ('RightForeArm', 11, .3097561, 1.2416164, -.1155947),
    ('RightHand', 12, .1503138, 1.3734871, -.3053319),
    ('LeftUpLeg', 0, -.1155289, .9875395, .0040430),
    ('LeftLeg', 14, -.1581749, .5421374, -.0323546),
    ('LeftFoot', 15, -.2093618, .0760677, -.0196222),
    ('LeftToeBase', 16, -.2129634, .0085797, -.1545121),
    ('RightUpLeg', 0, .1155289, .9875395, .0040430),
    ('RightLeg', 18, .1581748, .5421374, -.0323546),
    ('RightFoot', 19, .2093618, .0760677, -.0196222),
    ('RightToeBase', 20, .2129634, .0085797, -.1545121),
    ('Carbine', 3, .126, 1.505, -.115),
]
rest = np.array([s[2:] for s in SKELETON])
mag = rest[22]+cradle(rest)@[0,-.107,-.35]
SKELETON.append(('Magazine', 22, *mag))
for name, joint in [('LeftKneecap',15),('RightKneecap',19),('LeftElbow',8),('RightElbow',12)]:
    SKELETON.append((name, joint-1, *rest[joint]))
BIND = np.array([s[2:] for s in SKELETON])


def distance_head(mesh):
    # Five eight-point rings from collar to brow. Mirror the right profile
    # about the nose and nape, keeping the near rig's joint pivots.
    mesh.outfit = 'body'
    half = np.array([
        [[0,1501,-84], [44,1501,-70], [71,1501,-36], [65,1501,18], [0,1501,54]],
        [[0,1584,-87], [38,1584,-73], [62,1584,-41], [57,1584,7], [0,1584,43]],
        [[0,1610,-165], [31,1619,-147], [64,1635,-91], [65,1641,-19], [0,1642,45]],
        [[0,1686,-181], [31,1688,-154], [70,1687,-108], [79,1688,-22], [0,1686,58]],
        [[0,1770,-160], [32,1770,-155], [68,1771,-115], [77,1762,-26], [0,1760,60]],
    ], float)
    p = np.concatenate((half, half[:, -2:0:-1]*[-1,1,1]), axis=1).reshape(-1,3)*.001
    rings = np.arange(len(p)).reshape(-1,8)
    a = rings[:-1].ravel()
    b = np.roll(rings[:-1], -1, axis=1).ravel()
    f = np.column_stack((a,a+8,b+8,a,b+8,b)).reshape(-1,3)
    n = normals_at(p,f)
    bones = np.repeat([3,4,5,5,5],8)

    # The sideways portrait occupies sixteen triangles from jaw to brow.
    # Share normals across the UV seam. Fade the temples into the buzz cut.
    portrait = np.repeat((a >= 16) & np.isin(a%8, [6,7,0,1]), 2)
    front = rings[2:, [-2,-1,0,1,2]]
    u = [[369,397,423,397,369], [254,255,249,255,254], [110,105,104,105,110]]
    v = [[45,206,256,306,467], [58,198,256,314,454], [101,194,256,318,411]]
    uv = np.zeros((len(p),2))
    uv[front] = np.stack((u,v),axis=2)/512.
    shade = np.interp(p[:,1], [1.5,1.584,1.644,1.678,1.74], [.55,.79,.94,1.,.83])
    shade *= 1.-.69*np.clip((p[:,2]+.099)/.069,0,1)*np.clip((p[:,1]-1.63)/.055,0,1)
    for painted in (False,True):
        ids, rev = np.unique(f[portrait == painted], return_inverse=True)
        mesh.add(p[ids],rev.reshape(-1,3),bones[ids],'face' if painted else 'skin',
                 color=None if painted else shade[ids,None]*srgb(0xb18368),
                 normals=n[ids],uv=uv[ids] if painted else None)

    # The dark rim and ear cups remain visible at a few pixels per head.
    t = np.arange(8)*np.pi/4
    for field in (True,False):
        mesh.outfit = 'kit' if field else 'scout'
        cut = 1727+25*np.cos(t) if field else 1746+11*np.cos(t)
        width, depth = (107,134) if field else (93,126)
        height = 1868 if field else 1856
        rows = [(cut,1.), (cut+14,1.02), (np.full(8,1814),.95), (np.full(8,height),.59)]
        q = np.array([np.stack((width*r*np.sin(t), y, -54-depth*r*np.cos(t)), axis=1)
                      for y,r in rows])*.001
        dye = np.ones(3) if field else srgb(0x3f443e)
        tint = np.repeat([.27,1.,.97,.9],8)[:,None]*dye
        mesh.grid(q,5,'camo' if field else 'cloth',tint,wrap=True,caps=True)
        if field:
            for side in (-1,1):
                mesh.loft([0,1.696,-.041],[(.063,.074,.058),(.115,.055,.042)],5,
                          'pad',basis=frame(side*X,Y),sides=4,turn=.78)


def bake(parts, count):
    """Cosine-weighted short-range occlusion baked in bind space. Restrict
    the radius so the elbow and arms can freely move away from the chest."""
    if not count:
        return
    scene = EmbreeScene()
    meshes = [TriangleMesh(scene,p.astype('f'),f.astype('i')) for p,f,*_ in parts]
    for p, _, n, c, *_ in parts:
        tangent = unit(np.cross(n,np.where(abs(n[:,1:2]) < .94, Y, X)))
        other = np.cross(n,tangent)
        start = (p+.0012*n).astype('f')
        shade = np.zeros(len(p))
        for j in range(count):
            a = 2.39996323*j
            r = np.sqrt((j+.5)/count)
            ray = r*(np.cos(a)*tangent+np.sin(a)*other) + np.sqrt(1-r*r)*n
            hit = scene.run(start,ray.astype('f'),query='DISTANCE')
            shade += np.maximum(0,1-np.sqrt(np.minimum(1,hit/.114)))
        c *= np.clip(1-.81*shade[:,None]/count,.48,1.)


def rescue_coat(body):
    # The scout has no plates, headset, or helmet to cast shadows onto the
    # shirt or face. Keep separate shade, weave and albedo for that outfit.
    p, f, n, col, uv, j, w, kit = body
    col, uv, kit = col.copy(), uv.copy(), kit.copy()
    dyed = kit[:,1] == 1
    # Shirt and trousers overlap at the waist, so split by garment.
    shirt = dyed & (kit[:,0] != CHANNELS.index('trousers'))
    col[shirt] *= srgb(0xcf6227)
    col[dyed & ~shirt] *= srgb(0x444e58)
    uv[dyed] += .5
    kit[dyed,1] = 4
    return p, f, n, col, uv, j, w, kit


class Export:
    def __init__(self):
        self.binary = bytearray()
        self.doc = doc = {
            'asset': {
                'version':'2.0', 'generator':'Ghost Commander / tools/operator',
                'copyright':'Ghost Commander. Base human anatomy, skin and eye reference from MakeHuman / MPFB, CC0.',
                'extras':{'forward':'-Z','up':'+Y','units':'meters',
                          'channels':CHANNELS, 'muzzle':MUZZLE.tolist()}},
            'accessors':[], 'bufferViews':[], 'nodes':[], 'meshes':[], 'scene':0,
            'extensionsUsed':['MSFT_lod'], 'scenes':[], 'materials':[
                {'name':'Field kit', 'doubleSided':True,
                 'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':.81}}],
            'textures':[{'source':0}], 'images':[{'name':'Field atlas', 'mimeType':'image/jpeg'}],
        }
        doc['images'][0]['bufferView'] = self.buffer(atlas(skin_texture()))
        for i,(name,parent,*_) in enumerate(SKELETON):
            t = BIND[i] if parent<0 else BIND[i]-BIND[parent]
            doc['nodes'].append({'name':('mixamorig:' if i<22 else '')+name,'translation':t.tolist()})
            if parent>=0:
                doc['nodes'][parent].setdefault('children',[]).append(i)
        inv = np.tile(np.eye(4), (len(BIND),1,1))
        inv[:,3,:3] = -BIND
        doc['skins'] = [{'name':'Field rig','skeleton':0,'joints':list(range(len(BIND))),
                         'inverseBindMatrices':self.stream(inv,'MAT4')}]

    def buffer(self, data, target=None):
        self.binary.extend(b'\0'*(-len(self.binary)%4))
        record = {'buffer':0, 'byteOffset':len(self.binary), 'byteLength':len(data)}
        if target:
            record['target'] = target
        self.binary.extend(data)
        views = self.doc['bufferViews']
        views.append(record)
        return len(views)-1

    def stream(self, array, shape, dtype=5126, normalized=False, bounds=False, target=None):
        a = np.asarray(array,dtype=TYPES[dtype])
        assert np.isfinite(a).all()
        desc = {'bufferView':self.buffer(a.tobytes(),target),'type':shape,'componentType':dtype,'count':len(a)}
        if normalized:
            desc['normalized'] = True
        if bounds:
            desc['min'] = a.reshape(len(a),-1).min(axis=0).tolist()
            desc['max'] = a.reshape(len(a),-1).max(axis=0).tolist()
        streams = self.doc['accessors']
        streams.append(desc)
        return len(streams)-1

    def geometry(self, data, shared=None, rigid=False):
        p,f,n,col,uv,j,w,kit = data
        assert len(p)<65535 and f.max()<len(p) and f.min()>=0
        assert np.allclose(np.linalg.norm(n,axis=1),1.) and (w.sum(axis=1)==255).all()
        c = np.where(col<.04045,col/12.92,((col+.055)/1.055)**2.4)
        linear = np.column_stack([c,np.ones(len(p))])
        attrs = {
            'COLOR_0':self.stream(np.rint(np.clip(linear,0,1)*65535),'VEC4',5123,True,target=34962),
            'TEXCOORD_0':self.stream(np.rint(uv*65535),'VEC2',5123,True,target=34962)}
        if shared:
            return {**shared,'attributes':{**shared['attributes'],**attrs}}
        attrs['POSITION'] = self.stream(p,'VEC3',bounds=True,target=34962)
        attrs['NORMAL'] = self.stream(n,'VEC3',target=34962)
        if not rigid:
            attrs['JOINTS_0'] = self.stream(j,'VEC4',5121,target=34962)
            attrs['WEIGHTS_0'] = self.stream(w,'VEC4',5121,True,target=34962)
        return {'attributes':attrs,'indices':self.stream(f.ravel(),'SCALAR',5123,target=34963),'material':0}

    def kit(self, primitive, data):
        # Save the second byte for the game's build-time lighting pass.
        # The top three bits of the final byte select the material page.
        kit = data[7].copy()
        kit[:,3] = (kit[:,1]<<5) | np.rint(kit[:,3]*31./255).astype('u1')
        kit[:,1] = 0
        primitive['attributes']['_KIT'] = self.stream(kit,'VEC4',5121,target=34962)

    def characters(self, samples):
        levels = []
        for lod in range(3):
            mesh = Mesh(BIND,lod)
            build_uniform(mesh)
            build_kit(mesh)
            build_carbine(mesh)
            if lod<2:
                build_head(mesh,lod)
                mesh.outfit = 'scout'
                build_cap(mesh,lod)
            else:
                distance_head(mesh)
            body, combat, rescue = (mesh.pack(k) for k in ['body','kit','scout'])
            unarmed = rescue_coat(body)
            bake([body,combat],samples)
            bake([unarmed,rescue],samples)
            print('LOD',lod,'operator',len(body[1])+len(combat[1]),'scout',len(body[1])+len(rescue[1]),'triangles')
            common = self.geometry(body)
            meshes = [[common,self.geometry(combat)],
                      [self.geometry(unarmed,common),self.geometry(rescue)]]
            # Adjacent body and kit attributes let the lighting pass modify
            # one typed array spanning both primitives, without repacking.
            for pair, outfits in zip(meshes, [(body,combat),(unarmed,rescue)]):
                for primitive, outfit in zip(pair, outfits):
                    self.kit(primitive, outfit)
            levels.append(meshes)
        # Share body streams between the field uniform and unarmed rescue
        # outfit. Both are ordinary glTF scenes with three detail levels.
        for index,name in enumerate(['Operator','Scout']):
            # A node can only have one parent in Three.js. Give the second
            # scene its own skeleton, sharing the immutable bind matrices.
            offset = len(self.doc['nodes']) if index else 0
            if index:
                for source in self.doc['nodes'][:len(BIND)]:
                    node = deepcopy(source)
                    node['name'] = 'Scout '+node['name']
                    if 'children' in node:
                        node['children'] = [k+offset for k in node['children']]
                    self.doc['nodes'].append(node)
                self.doc['skins'].append({**self.doc['skins'][0],'name':'Scout rig','skeleton':offset,
                                          'joints':[i+offset for i in range(len(BIND))]})
            root = len(self.doc['nodes'])
            self.doc['scenes'].append({'name':name,'nodes':[offset,root]})
            for lod,level in enumerate(levels):
                label = name+' / '+['field','patrol','ridge'][lod]
                node = {'name':label,'skin':index,'mesh':len(self.doc['meshes'])}
                if not lod:
                    node['extensions'] = {'MSFT_lod':{'ids':[root+1,root+2]}}
                self.doc['nodes'].append(node)
                self.doc['meshes'].append({'name':label,'primitives':level[index]})

    def equipment(self, samples):
        self.gear = {}
        for name,make in GEAR.items():
            mesh = Mesh(BIND,0)
            make(mesh)
            data = mesh.pack('body')
            bake([data],samples)
            piece = self.geometry(data,rigid=True)
            self.kit(piece,data)
            index = len(self.doc['nodes'])
            self.gear[name] = index
            node = {'name':name,'mesh':len(self.doc['meshes'])}
            if name in ('empty','stowed'):
                node['translation'] = (-BIND[18]).tolist()
                self.doc['nodes'][18]['children'].append(index)
            else:
                self.doc['scenes'][0]['nodes'].append(index)
            if name!='stowed':
                node['scale'] = [0,0,0]
            self.doc['nodes'].append(node)
            self.doc['meshes'].append({'name':name,'primitives':[piece]})

    def animate(self, clip):
        # Solver matrices already include inverse bind. Restore object
        # transforms and make each joint local before exporting its tracks.
        frames = np.array(clip['frames']).reshape(-1,len(BIND),3,4)
        times = self.stream(np.arange(len(frames))/clip['fps'],'SCALAR',bounds=True)
        global_pose = np.tile(np.eye(4),(len(frames),len(BIND),1,1))
        global_pose[:,:,:3] = frames
        global_pose[:,:,:3,3] += np.einsum('fbxy,by->fbx',frames[:,:,:,:3],BIND)
        channels, samplers = [], []
        offset = self.doc['skins'][int(clip['scout'])]['skeleton']
        def track(i,path,values,step=False):
            values = np.array(values)
            node = self.doc['nodes'][i]
            default = node.get(path,{'rotation':[0,0,0,1],'scale':[1,1,1],'translation':[0,0,0]}[path])
            if path=='rotation':
                # Choose the short arc even in viewers without antipodal handling.
                for j in range(1,len(values)):
                    if values[j-1]@values[j]<0:
                        values[j] *= -1
            if clip['name'] in ('Idle','Scout idle'):
                default = node[path] = values[0].tolist()
            if np.max(np.abs(values-default))<1e-5:
                return
            channels.append({'sampler':len(samplers),'target':{'node':i,'path':path}})
            sampler = {'input':times,'output':self.stream(values,'VEC'+str(values.shape[1]))}
            if step:
                sampler['interpolation'] = 'STEP'
            samplers.append(sampler)

        for i,(_,parent,*_) in enumerate(SKELETON):
            local = global_pose[:,i]
            if parent>=0:
                local = np.linalg.inv(global_pose[:,parent])@local
            track(i+offset,'translation',local[:,:3,3])
            track(i+offset,'rotation',Rotation.from_matrix(local[:,:3,:3]).as_quat())
        # Handheld objects share the rig controller's exact transforms.
        # Hide them with a step at pickup and release to avoid shrinking.
        for name,states in clip['gear'].items():
            visible = np.array([s is not None for s in states])
            if not visible.any():
                continue
            ids = np.flatnonzero(visible)
            nearest = [states[ids[np.argmin(abs(ids-i))]] for i in range(len(states))]
            for path in ['translation','rotation','scale']:
                v = np.array([s[path] for s in nearest])
                if path=='scale':
                    v[~visible] = 0
                track(self.gear[name],path,v,path=='scale' and name!='sling')
            if name=='blade':
                for part,show in [('stowed',~visible),('empty',visible)]:
                    track(self.gear[part],'scale',np.repeat(show[:,None],3,axis=1),True)
        self.doc.setdefault('animations',[]).append({'name':clip['name'],'channels':channels,'samplers':samplers})

    def save(self, path):
        self.binary.extend(b'\0'*(-len(self.binary)%4))
        self.doc['buffers'] = [{'byteLength':len(self.binary)}]
        text = json.dumps(self.doc,separators=(',',':'),ensure_ascii=False).encode()
        text += b' '*(-len(text)%4)
        header = struct.pack('<4sIII4s',b'glTF',2,len(text)+len(self.binary)+28,len(text),b'JSON')
        path.write_bytes(header+text+struct.pack('<I4s',len(self.binary),b'BIN\0')+self.binary)


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--samples', type=int, default=80)
    args.add_argument('--output',type=Path,default=HERE.parents[1]/'assets/alpine-soldier.glb')
    settings = args.parse_args()
    export = Export()
    export.characters(settings.samples)
    export.equipment(settings.samples)
    with tempfile.TemporaryDirectory(dir=settings.output.parent) as tmp:
        rest_path = Path(tmp)/'rest.glb'
        export.save(rest_path)
        raw = subprocess.check_output(['node',HERE/'motion.mjs',rest_path])
        for clip in json.loads(raw):
            export.animate(clip)
    export.save(settings.output)
    print('Wrote',settings.output,settings.output.stat().st_size,'bytes')

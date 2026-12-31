"""Restore the missing sides of 00amza's backdrop and build a continuous quay.

The mesh-specific face selections here refer to the SHA-pinned GLB in bake.py.
Geometry is repaired in source units. The grade table also goes to the game
(in metres) so navigation samples the same ramps as the rendered street.
"""
import numpy as np

# xmin, zmin, xmax, zmax, north and south elevation, in metres.
grade = [
    [-37.80, 19.32, -27.72, 21.84, 0, .84],
    [-12.60, 19.32,  -7.56, 21.84, 0, .84],
    [ -7.56, 16.80,  -2.52, 21.84, .84, .84],
    [-37.80, 21.84,   2.52, 26.88, .84, .84],
    [  2.52, 24.36,   7.56, 26.88, 0, .84],
    [-37.80, 26.88,   7.56, 42.00, .84, .84],
    [-37.80, 42.00,   7.56, 47.04, .84, 0],
]


def level(x, z, edge=None):
    """Pick a tile at its centre, then evaluate either edge of its slope."""
    for a, b, c, d, lo, hi in grade:
        if a <= x < c and b <= z < d:
            return lo + (hi-lo)*((z if edge is None else edge)-b)/(d-b)
    return 0.


def restore(name, v, normals, uv, f):
    """Complete roof pitches and return walls with the source's own UV seams."""
    tri = v[f]
    extra = []

    def reflect(indices, anchor, across):
        across = across.copy()
        across[1] = 0
        across /= np.linalg.norm(across)
        mirror = np.eye(3) - 2 * np.outer(across, across)
        selected = f[indices, ::-1].flatten()
        extra.append(((v[selected]-anchor) @ mirror + anchor, normals[selected] @ mirror, uv[selected]))

    def panel(a, b, h, tex):
        p = np.array([a,b,b+[0,h,0],a+[0,h,0]])
        n = np.cross(p[1]-p[0],p[2]-p[0])
        ix = [0,1,2,2,3,0]
        extra.append((p[ix],np.tile(n/np.linalg.norm(n),(6,1)),np.array(tex)[ix]))

    if name.startswith('hut_WOODEN_kulisa'):
        # Mirror just the finished roof slope and fascia at the ridge, even
        # for huts at oblique angles. The gables already span both halves.
        ridge = tri[41,0]
        reflect([*range(13,18), *range(39,47)], ridge, ridge-tri[1,0])
        side = 2*(ridge-tri[1,0])
        side[1] = 0
        a,b = tri[0,:2]+side
        height = a[1]-tri[1,0,1]
        a[1] = b[1] = tri[1,0,1]
        # A staggered rear door and low window. The skewed huts face
        # diagonal lanes, so give them a second exit on the opposite
        # long wall. Aligned huts receive their cuts from the street plan.
        def facade(start, end, outward):
            def point(t, y, offset=0):
                return start + t*(end-start) + [0,y,0] + offset*outward

            for left,right,lo,hi in [(0,.17,0,height),(.39,.5,0,height),(.5,.64,0,height),
                                     (.87,1,0,height),(.17,.39,2.76,height),
                                     (.64,.87,0,1.04),(.64,.87,2.38,height)]:
                # Match the two uncut five-metre wall sheets. The atlas
                # edge beyond u=.84 contains the timber for the framing.
                start_u = .5 if left >= .5 else 0
                tex = [(.01+1.46*(t-start_u), .28+.54*y/height) for t,y in
                       ((left,lo),(right,lo),(right,hi),(left,hi))]
                panel(point(left,lo),point(right,lo),hi-lo,tex)
            timber = [(.862,.91),(.931,.91),(.931,.04),(.862,.04)]
            for left,right,lo,hi in [(.17,.39,0,2.76),(.64,.87,1.04,2.38)]:
                for t in (left,right):
                    panel(point(t,lo,.006), point(t,lo,.10), hi-lo, timber)
                panel(point(left-.006,hi,.048),point(right+.006,hi,.048),.13,timber)

        facade(a,b,side/np.linalg.norm(side))
        if min(abs(side[0]),abs(side[2])) > .01:
            f = np.delete(f,[1,2,7,8],axis=0)
            facade(b-side,a-side,-side/np.linalg.norm(side))
    elif name.startswith('hut_BIG_') and len(f) == 75:
        # Two gable sheds were built for an exterior view from one corner.
        # The entrance face, eaves and gable are complete on that side.
        ridge = tri[23,1]
        reflect([0,1,17,18,23,24,37,38],ridge,np.array([1.,0,0]))
        front,back = tri[0,:2]
        reflect([14,15,16],(front+back)/2,back-front)
        a = back.copy()
        a[1] = front[1]
        b = a.copy()
        b[0] = 2*ridge[0]-a[0]
        panel(a,b,back[1]-front[1],[(1,0),(1,1.17),(.52,1.17),(.52,0)])
    elif name.startswith('hut_kulisa'):
        a,b = tri[1,0].copy(),tri[13,0].copy()
        h = b[1]-a[1]
        b[1] = a[1]
        # Recess tin slightly inside the timber corner. Adjacent walls
        # would otherwise share the same plane and flicker under movement.
        inset = (tri[1,1]-a)*.004
        inset[1] = 0
        panel(a+inset,b+inset,h+.035,[(1,0),(1,.62),(.49,.62),(.49,0)])
    else:
        return v,normals,uv,f
    p,n,t = (np.concatenate(group) for group in zip(*extra))
    return (np.vstack((v,p)),np.vstack((normals,n)),np.vstack((uv,t)),
            np.vstack((f,np.arange(len(v),len(v)+len(p)).reshape(-1,3))))


def quay(pieces, channels, origin, scale):
    """Build a single tiled skin, deriving the vertical returns from its edges."""
    def face(name, layer, points, uv):
        p = np.asarray(points,dtype=float)
        n = np.cross(p[1]-p[0],p[2]-p[0])
        n /= np.linalg.norm(n)
        faces = [[0,1,2]] if np.allclose(p[2],p[3]) else [[0,1,2],[2,3,0]]
        return name,layer,p,np.tile(n,(len(p),1)),np.asarray(uv),np.array(faces)

    # Reuse the paving from the corresponding street tiles. Discard tilted
    # scenery patches and overlapping underlays instead of stacking surfaces.
    paving = []
    for name,mat,v,*_ in pieces:
        if name.startswith(('floor_', 'NON_floor')) and mat in (2,4):
            a,_,b = v.min(0)
            c,_,d = v.max(0)
            paving.append((a,b,c,d,mat))
    # Include every turn of a bank and every change in slope. All
    # boundaries are on whole or half source units.
    def breaks(first, last, axis):
        return sorted({i+origin[axis] for i in range(first,last+1,6)}
                      | {coord for r in channels for coord in r[axis//2::2]}
                      | {round(coord/scale+origin[axis],1) for r in grade
                         for coord in r[axis//2:4:2]})

    xs,zs = breaks(-51,51,0),breaks(-52,56,2)
    edges = {}
    for x,u in zip(xs,xs[1:]):
        for z,t in zip(zs,zs[1:]):
            i,j = (x+u)/2,(z+t)/2
            wet = any(a<i<c and b<j<d for a,b,c,d in channels)
            mat = next((m for a,b,c,d,m in paving if a<i<c and b<j<d),2)
            north,south = (level((i-origin[0])*scale, (j-origin[2])*scale,
                                 (edge-origin[2])*scale)/scale for edge in (z,t))
            p = np.array([(x,north,z),(x,south,t),(u,south,t),(u,north,z)])
            uv = (p[:,[0,2]]+3.5)/6
            if wet:
                p[:,1] = -1.75 if i < 8.5 and j > 32 else -1.5
                yield face('water',6,p.copy(),uv)
                p[:,1] = -2
                yield face('bed',2,p,uv)
            else:
                yield face('floor_quay',mat,p,uv)
            for a,b in zip(p,np.roll(p,-1,axis=0)):
                key = (*a[::2],*b[::2])
                pair = edges.pop((*b[::2],*a[::2]),None)
                if pair is None:
                    edges[key] = (a,b)
                    continue
                c,d = pair
                if max(abs(a[1]-d[1]),abs(b[1]-c[1])) < .0001:
                    continue
                # At the foot of a ramp the exposed return is triangular.
                if abs(a[1]-d[1]) < .0001:
                    a,b,c,d = b,c,d,a
                elif abs(b[1]-c[1]) < .0001:
                    a,b,c,d = c,d,a,b
                wall = np.array([a,b,c,d])
                uv = [(np.linalg.norm(r[::2]-a[::2])/6,.75+(wall[:,1].max()-r[1])/8) for r in wall]
                yield face('floor_WATER_lip' if wall[:,1].min()>=0 else 'bank',0,wall,uv)
    # Only the four outside edges may be unpaired and they must all meet
    # the surrounding districts at exactly street level.
    for a,b in edges.values():
        assert (a[0]==b[0] and a[0] in (xs[0],xs[-1])) or (a[2]==b[2] and a[2] in (zs[0],zs[-1]))
        assert np.allclose([a[1],b[1]],0)

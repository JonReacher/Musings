"""Cut, wrinkle and skin the jacket and cargo trousers around the bind skeleton."""

from math import pi

import numpy as np

from mesh import X, Y, Z, frame, rot, smooth, srgb, unit
from textiles import badge


def chain(u, keys, bones):
    """A continuous sequence of two-influence blends across a garment."""
    v = np.interp(u.ravel(), keys, np.arange(len(bones)))
    i = np.minimum(v.astype(int), len(bones)-2)
    ids = np.array(bones)
    return ids[i], ids[i+1], smooth(v-i)


def stretch(heights, sides, simple):
    t = np.linspace(-pi, pi, sides+1)
    return np.meshgrid(t, heights if not simple else sorted(set(heights)))


def creases(t, y, phase):
    """Bias seams stay fairly straight, compressed fabric fans out diagonally."""
    knot = y*87 + .73*np.sin(3*t+phase) + 1.36*np.sin(t+7*y+phase)
    dart = np.sin(knot) - .33*np.sin(2*knot+.75)
    pinch = np.cos(t*5+y*25+phase)*np.sin(y*37-3*t)
    return dart*.68 + .32*pinch + .14*np.sin(7*t+15*y)


def trousers(m, sign, leg):
    # A continuous inside seam opens into the front and back rise above
    # the saddle. Both cut pieces share identical hips at the centre line.
    knee, ankle = m.bind[leg+1], m.bind[leg+2]
    y0 = knee[1]
    rows = [
        (.185, .061, .064), (.194, .067, .064), (.216, .067, .072),
        (.224, .081, .079), (.248, .085, .082), (.272, .078, .073),
        (.298, .077, .076), (.337, .084, .080), (.394, .078, .075),
        (.453, .068, .069), (.493, .073, .078), (.543, .075, .082),
        (.588, .079, .086), (.632, .085, .092), (.698, .089, .095),
        (.782, .099, .100), (.842, .104, .109), (.907, .109, .117),
        (.964, .104, .119), (1.028, .105, .112), (1.088, .094, .106)]
    h, rx, rz = np.array(rows).T
    if m.lod == 0:
        rings = np.unique(np.r_[h, np.arange(.263, .465, .014), np.arange(.587, .84, .017),
                                .874, .932, .992, 1.057])
    elif m.lod == 1:
        rings = h[[0, 2, 4, 5, 7, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20]]
    else:
        rings = h[[0, 4, 9, 11, 13, 16, 19]]
    t, y = stretch(rings, [18, 10, 6][m.lod], m.lod)
    phase = sign*2.16
    w = np.interp(y, h, rx)
    d = np.interp(y, h, rz)
    boot = smooth((.445-y)/.16)
    weight = np.minimum(1, smooth((y-.203)/.04))*smooth((1.-y)/.19)
    wrinkle = (.0044+boot*.0028)*creases(t, y, phase) + .0019*np.cos(5*t+y*9+phase)
    wrinkle += np.exp(-((y-.254-.015*np.cos(2*t+sign))/.018)**2)*.006
    # Bias the front and inside of the thigh toward the crossing seam.
    small = .002*np.cos(2*t+sign) + .0016*np.sin(3*t+phase)
    w += weight*(wrinkle+small)
    d += weight*wrinkle
    curve = smooth((y-.843)/.13)
    waist = smooth((y-.981)/.091)
    midx = np.interp(y, [ankle[1], y0, .794, .843, 1.], [abs(ankle[0]), abs(knee[0]), .126, .104, .104])
    midz = np.interp(y, [.17, .32, y0, .88, 1.], [-.02, .003, knee[2], .004, .001])
    x = np.maximum(0., midx+w*np.cos(t))
    z = midz+d*np.sin(t)
    # Wrap the upper edge around the pelvis, easing the fly into the belt.
    x = x*(1-curve) + (.189-.011*waist)*np.cos(t*.5)*curve
    z = z*(1-curve) + (.003 + (.148-.023*waist)*np.sin(t*.5))*curve
    x[(y>=.842) & (np.abs(t)>3.14)] = 0
    y = y + .003*weight*np.sin(3*t+phase)*(1-curve)*smooth(x/.03)
    p = np.stack((x*sign, y, z), axis=2)
    # Centre-front/back seams are bound to the pelvis on both sides.
    joint = 24 + int(sign == 1)
    bones = chain(y + .102*smooth((.105-x)/.09), [y0-.096, y0, y0+.096, .812, 1.026],
                  [leg+1, joint, leg, leg, 0])
    seam = x.ravel() < .001
    bones[2][seam] = 1.
    bones[1][seam] = 0
    # Alternate the cut direction of the two legs. Mirrored print at
    # the fly and seat makes an otherwise organic pattern look stamped.
    if sign<0:
        uv = np.stack((.555-t*.132,.946-(y-.18)*.91),axis=2)
    else:
        uv = np.stack((.429+t*.129,.054+(y-.18)*.97),axis=2)
    # The folds carry their own shadow between the larger bent surfaces.
    # Add a second press line at the fly inside the split seat.
    valleys = np.clip(-wrinkle*155.,0,1.)*weight
    shade = 1.-.21*valleys-.138*smooth((y-.755)/.085)*smooth((.034-x)/.034)
    shade *= 1.-.14*smooth((.402-y)/.129)
    m.grid(p,bones,'trousers',np.repeat(shade.reshape(-1,1),3,axis=1),uv,reverse=sign<0)
    if m.lod == 0:
        # Lightweight raised cargo seam down the front outside of the calf.
        where = np.argmin(abs(t[0]+.67))
        line = p[(y[:, 0] > .237) & (y[:, 0] < .456), where].copy()
        line += [sign*.001, 0, -.001]
        m.pipe(line, .00165, leg+1, 'seam', 0x776f50, sides=4)
    m.outfit = 'kit'
    knee_pad(m, knee, leg, joint)
    if m.lod < 2:
        cargo(m, knee, leg, sign)
        # Bellows and a bound flap on the scout's unarmoured hiking pants.
        m.outfit = 'scout'
        basis = frame(m.bind[leg]-knee)
        bag = knee+basis@[sign*.095,.204,.006]
        m.loft(bag,[(-.093,.013,.052),(-.079,.023,.066),(.064,.026,.07),(.085,.014,.063)],
               leg,'cloth',0x414a4f,basis,8,.46,pi/8)
        m.block(bag+basis@[sign*.014,.05,0],[.035,.066,.14],leg,'cloth',0x505962,
                radius=.008,basis=basis)
        if not m.lod:
            for z in [-.042,.042]:
                m.block(bag+basis@[sign*.032,.031,z],[.005,.022,.018],leg,'dark',
                        0x303536,basis=basis)
    m.outfit = 'body'
    boot_model(m, ankle, leg+2, sign)


def knee_pad(m, knee, leg, joint):
    # The cap follows half the knee angle. The two separate straps stay
    # square to the thigh and shin instead of collapsing across the bend.
    n = [14, 8, 5][m.lod]
    if m.lod < 2:
        for side in [-1, 1]:
            a = leg+1 if side == -1 else leg
            axis = unit((m.bind[leg] if side == 1 else m.bind[leg+2])-knee)
            c = knee + axis*.098
            w, d = (.089, .097) if side == 1 else (.076, .078)
            core = [(-.021,w,d),(.021,w,d)]
            if not m.lod:
                core = [(-.022,w-.012,d-.012),*core,(.022,w-.012,d-.012)]
            m.loft(c, core, a, 'dark', 0x34382d,
                   frame(axis), n, caps=False)
            if not m.lod:
                m.loft(c, [(-.015,w+.0016,d+.0016), (.014,w+.0016,d+.0016)],
                       a, 'harness', basis=frame(axis), sides=n, caps=False)
    # Two materials share the same swept outline. The shell curves over the
    # patella and returns to the rubber at each side of the knee.
    mount = rot(-pi/2, 0, 0)
    if m.lod:
        m.loft(knee, [(.021,.06,.095), (.066,.081,.11), (.089,.07,.093)],
               joint, 'rubber', 0x30332d, mount, n, .69)
        m.loft(knee, [(.068,.074,.086), (.104,.061,.076), (.118,.03,.046)],
               joint, 'ceramic', 0x373d3c, mount, n, .81)
        return

    def shield(rows, material, tint, power):
        a = np.arange(20)*pi/10
        c, s = np.cos(a), np.sin(a)
        x = np.sign(c)*abs(c)**power
        y = np.sign(s)*abs(s)**power
        rings, colors = [], []
        for z, w, h, light in rows:
            # A slight taper at the shin. Recess the leading edge of the
            # lower return for the second line of overmoulding.
            dx = w*x*(1+.058*y)
            dy = h*y+.004
            dz = -z+.011*x*x*w/.078
            rings.append(knee+np.stack((dx,dy,dz),axis=1))
            colors.append(light*(1.+.032*np.sin(5*a+z*190))[:,None]*tint)
        m.grid(np.array(rings),joint,material,np.vstack(colors),wrap=True,caps=True)
    shield([(.018,.06,.086,.68),(.047,.077,.106,.84),(.062,.081,.11,.94),
            (.074,.08,.106,1.1),(.079,.077,.103,.85),(.085,.073,.099,.9),
            (.092,.064,.077,.86)],'pad',np.array([.208,.229,.176]),.72)
    shield([(.073,.068,.088,.61),(.088,.073,.091,.85),(.095,.072,.089,1.22),
            (.097,.069,.086,.8),(.099,.067,.083,1.01),(.108,.055,.072,1.04),
            (.116,.036,.054,1.05),(.121,.017,.026,1.13),(.122,.005,.008,1.09)],
           'ceramic',np.array([.185,.207,.204]),.84)
    for side in [-1, 1]:
        for end in [-1,1]:
            base = knee + [side*(.053+.002*end),end*.052+.004,-.094]
            post = [.002*side,.0018*end,-.006]
            m.pipe([base,base+post],.0058,joint,'gun',0x242824,8)
            m.pipe([base+post,base+1.31*np.array(post)],.0032,joint,'iron',0x7a7d70,7)
    # Pressed ribs emerge flush with the curve. The shell behind them has
    # several short rings so a tiny rib cannot cast a long triangular shadow.
    for y, z in [(-.057,-.114),(-.045,-.117)]:
        edge = [knee+[x,y,z+.009*(x/.034)**2] for x in np.linspace(-.035,.035,9)]
        m.pipe(edge, [.001,.0022,.003,.003,.003,.003,.003,.0022,.001],joint,'rubber',0x282c29,6)


def cargo(m, knee, leg, sign):
    # Outside bellows pocket and the thin webbing of the drop leg panel.
    basis = frame(m.bind[leg]-knee)
    center = knee + basis @ [sign*.09, .224, .011]
    m.loft(center, [(-.099,.019,.064),(-.081,.033,.075),(.064,.029,.075),(.09,.017,.066)],
           leg, 'camo', basis=basis, sides=8, power=.42, turn=pi/8)
    m.block(center + basis @ [sign*.018,.055,0], [.037,.068,.152],leg,'harness',basis=basis,radius=.009)
    for j in [0,1]:
        b = knee + basis @ [0,.166+j*.111, .003]
        w = .098+.006*j
        strap = [(-.018,w,w+.006),(.018,w,w+.006)]
        if not m.lod:
            strap = [(-.021,w-.012,w-.006),*strap,(.021,w-.012,w-.006)]
        m.loft(b, strap, leg, 'strap', 0x424636,
               basis, 14 if not m.lod else 9, caps=False)
        if m.lod:
            continue
        buckle = b + basis @ [sign*.067,0,-w*.835]
        face = basis @ rot(0,-sign*.66,0)
        m.block(buckle,[.056,.044,.014],leg,'dark',basis=face)
        m.block(buckle-face[:,2]*.007,[.036,.031,.009],leg,'strap',basis=face)
    if not m.lod:
        for z in [-.048, .048]:
            m.block(center+basis @ [sign*.037,.023,z],[.009,.033,.023],leg,'strap',basis=basis)
            m.block(center+basis @ [sign*.043,.007,z],[.006,.016,.028],leg,'gun',basis=basis)


def boot_model(m, ankle, foot, sign):
    # A continuous upper bends from the welt to the shin. A second rigid
    # cylinder here would pierce the sides of the boot as the heel lifts.
    shin = foot-1
    c = ankle.copy()
    c[1] = 0
    axis = frame(m.bind[shin]-ankle)
    sole = np.array([[.043,-.218],[.058,-.202],[.064,-.176],[.063,-.132],
                     [.054,-.069],[.053,.029],[.047,.064],[.028,.082],
                     [-.028,.082],[-.047,.064],[-.053,.03],[-.05,-.047],
                     [-.063,-.112],[-.067,-.158],[-.063,-.193],[-.049,-.214],
                     [-.024,-.225],[.013,-.226]])
    if m.lod:
        sole = sole[[0,2,4,6,8,10,12,14,16]] if m.lod==1 else sole[[0,3,6,9,12,15]]
    sx, sz = sole.T
    forward = smooth((-sz-.127)/.104)
    rear = smooth((sz-.035)/.06)
    arch = smooth((sz+.109)/.054)*smooth((.016-sz)/.057)
    radial = unit(np.column_stack((sx/.062,(sz+.069)/.154)))

    def ring(y, w=1, depth=1, dz=0):
        yp = y+.009*forward**2+.004*rear**2
        return np.stack([sx*w*sign, yp, sz*depth+dz],axis=-1)+c

    def shaft(y, w, d, dz=0):
        x = radial[:,0]*w*sign
        z = radial[:,1]*d+dz
        return ankle+np.column_stack((x,np.full(len(x),y),z))@axis.T

    tread = [ring(.004+.01*arch),ring(.028,1.025),ring(.035,1.01)]
    if not m.lod:
        tread.insert(1,ring(.014+.006*arch,1.027,1.004))
    m.grid(np.array(tread),foot,'rubber',0x20221e,wrap=True,caps=True,reverse=sign<0)

    rows = [(ring(.024,.966,.985),0,0x302e29),
            (ring(.042,1.006,.994),0,0x464238),
            (ring(.07-.011*forward,1.008,.991),0,0x615746),
            (ring(.091-.029*forward,.981,.942,.002),0,0x776958),
            (ring(.105-.023*forward,.956,.809,.012),0,0x635b4e),
            (ring(.123-.013*forward,.934,.674,.021),.06,0x594e40),
            (shaft(.063,.058,.078,-.006),.28,0x484437),
            (shaft(.079,.061,.073),.55,0x5b5244),
            (shaft(.096,.061,.071),.78,0x564b3e),
            (shaft(.111,.059,.069),.94,0x38342e),
            (shaft(.137,.062,.069),1,0x534b3e),
            (shaft(.153,.063,.066),1,0x302e27)]
    if m.lod:
        rows = [rows[k] for k in ([0,2,3,5,7,10,11] if m.lod==1 else [0,3,7,11])]
    p = np.array([row[0] for row in rows])
    # The tongue is shaded between two leather stays. Leather near the
    # sole is darkened all around, with dust on the exposed toe cap.
    front = smooth((-radial[:,1]-.56)/.42)
    tint = np.array([srgb(row[2]) for row in rows])[:,None,:]*[.62,.685,.739]
    tint = tint*(1.-front[None,:,None]*smooth((p[:,:,1:2]-.09)/.05)*.32)
    weights = np.repeat([row[1] for row in rows], len(sx))
    m.grid(p,(foot,shin,weights),'boot',tint.reshape(-1,3),wrap=True,caps=True,reverse=sign<0)
    if m.lod == 2:
        return

    collar = [(.102,.06,.069),(.105,.066,.074),(.122,.067,.074),(.127,.064,.07)]
    m.loft(ankle,collar,shin,'rubber',0x34332e,axis,12,caps=False)
    if m.lod:
        return
    # Welt, raised toe bumper, chevron tread and stitched heel counter.
    welt = [ring(.026,1.026,1.006),ring(.033,1.042,1.01),ring(.039,1.026,1.001)]
    m.grid(np.array(welt),foot,'boot',0x363431,wrap=True,reverse=sign<0)
    for region, cols, height in [(0,[13,14,15,16,17,0,1,2],.058),
                                 (1,[5,6,7,8,9,10],.108)]:
        lower, upper = p[1,cols].copy(),p[2+region*2,cols].copy()
        upper[:,1] = np.minimum(height,upper[:,1])
        upper[:,1] += .009*region*rear[cols]-.011*abs(sx[cols])/.065
        bias = np.stack((sign*sx[cols],np.zeros(len(cols)),(sz[cols]+.067)*.54),axis=-1)
        bias = unit(bias)*.0026
        m.grid(np.stack([lower+bias,upper+bias]),foot,'boot',
               0x2f2d27 if region else 0x36352e,reverse=sign<0)
        m.pipe(upper+bias,.00145,foot,'seam',0x6b6556,4)
    for i in [0,1,2,3,5,6,7,8]:
        z = -.199+.031*i
        width = .057 if i<4 else .048
        for s in [-1,1]:
            m.block(c+[s*width*.65,.009,z],[width*.66,.015,.02],foot,'rubber',radius=0,
                    basis=rot(0,s*.29,0))
    # Laces follow the tongue into the instep and tuck below the blousing
    # band. Their anchors share the ankle blend so they cannot fly off.
    stays = []
    for side in [-1,1]:
        line = np.array([[.032*side,.082,-.164], [.037*side,.097,-.137],
                         [.036*side,.113,-.109], [.036*side,.133,-.085],
                         [.036*side,.151,-.068], [.037*side,.168,-.062]])
        line = line+(np.minimum(1,np.arange(len(line))*.17)[:,None]*
                     ((axis[:,1]-Y)*(line[:,1:2]-.076)))
        line += c
        stays.append(line)
    progress = np.array([.0,.0,.06,.22,.49,.78])
    for side, line in zip([-1,1],stays):
        m.pipe(line,.009,(foot,shin,progress.repeat(6)),'boot',0x49473e,6)
        for j, anchor in enumerate(line):
            raised = unit([0,1-j*.14,-.1-j*.21])
            m.pipe([anchor+.006*raised,anchor+.009*raised],.0068,(foot,shin,progress[j]),
                   'iron',0x393933,6)
        # Raised leather quarter panels follow the lateral ankle bones.
        guard = p[2:10,3:6] if side==1 else p[2:10,10:13]
        edge = guard.copy()
        edge[:,:,0] += .002*side*sign
        edge[:,1,1] += .01
        patch = np.repeat([row[1] for row in rows[2:10]],3)
        m.grid(edge,(foot,shin,patch),'boot',0x34332d,reverse=sign<0)
        m.pipe(edge[:,1],.0015,(foot,shin,patch[1::3].repeat(4)),'seam',0x665e51,4)
    for j in range(len(stays[0])-1):
        for s in [0,1]:
            a,b = stays[s][j],stays[1-s][j+1]
            normal = unit([0,1-.15*j,-.14-.22*j])
            knot = .5*(a+b)+(.018+.003*s)*normal
            blend = np.linspace(progress[j],progress[j+1],3).repeat(5)
            m.pipe([a+.01*normal,knot,b+.01*normal],.0036,(foot,shin,blend),'dark',0x282924,5)


def rescue_jacket(m, p, uv):
    # The unarmoured shell hangs outside the waistband. Reshape the lower
    # panel and its hem around the hips. Leave room to bend at the waist.
    m.outfit = 'scout'
    x, y, z = np.moveaxis(p.copy(),2,0)
    hips = smooth((1.177-y)/.179)
    x *= 1+.154*hips
    z *= 1+.299*hips
    y -= .022*hips
    coat = np.stack([x,y,z],axis=2)
    # Cut the dark yoke into the shell. Both sides of the seam use
    # identical positions and weights, even after mesh simplification.
    split = [-4,-2,-2][m.lod]
    coat[split,:,1] -= .017*np.maximum(0,coat[split,:,2]/.14)
    lower = coat[:split+1]
    weights = chain(lower[...,1],[1.028,1.11,1.18,1.249],[0,1,2,3])
    tint = srgb(0xcf6227)*(1+.046*creases(uv[...,0]*6,y,.46))[...,None]
    m.grid(lower,weights,'rescue',tint[:split+1].reshape(-1,3),uv=uv[:split+1],seam=True)
    panel = coat[split:]
    m.grid(panel,3,'cloth',0x45463e,seam=True)
    if m.lod==2:
        return
    skirt = coat[0]
    rim = np.stack([skirt*[.82,1,.8]+[0,.008,0],skirt+[0,-.006,0],
                    skirt*[1.008,1,1.008]+[0,.003,0],skirt*[.991,1,.994]+[0,.017,0]])
    m.grid(rim,0,'cloth',0x413b32,seam=True)
    # Follow the exact row positions and blend weights of the coat. This
    # keeps the zip in the cloth through the scout's full running cycle.
    front = coat[:-1,coat.shape[1]//2].copy()
    front[:,2] -= .001
    front[-1] = [0,1.491,-.137]
    zipper = chain(front[:,1],[1.028,1.11,1.18,1.249],[0,1,2,3])
    m.pipe(front,.007,tuple(a.repeat(6) for a in zipper),'rubber',0x373634,6)
    m.block([0,1.471,-.144],[.013,.037,.007],3,'iron')
    m.block([-.084,1.399,-.136],[.09,.030,.01],3,'patch',0x343739,basis=rot(0,.35))
    m.panel(np.array([-.083,1.4,-.142]),[-.081,0,.027],[0,.022,0],3,'decal',uv=badge('serial'))
    if m.lod:
        return
    # Short reflective piping follows the cut around the shoulders.
    m.pipe(panel[0]*[1.008,1,1.011],.0035,3,'rim',0xb9ae8d,5)
    for s in [-1,1]:
        # Slanted covered hip pockets with a contrasting zipper pull.
        lip = np.array([[s*.142,1.069,-.1],[s*.125,1.127,-.097],
                        [s*.102,1.17,-.098],[s*.077,1.214,-.111]])
        bone = chain(lip[:,1],[1.028,1.11,1.18,1.249],[0,1,2,3])
        m.pipe(lip,.007,tuple(a.repeat(6) for a in bone),'rescue',0xa5451c,6)
        m.pipe(lip+[s*.002,0,-.006],.0032,tuple(a.repeat(4) for a in bone),'rubber',0x43372d,4)
        m.block(lip[-1]+[s*.008,-.012,-.008],[.01,.026,.009],2,'iron',0x716e59,
                basis=rot(0,0,.49*s))


def jacket(m):
    # A loose bloused shirt tucked under the hip belt and plate carrier.
    rows = [
        (.988,.177,.126,-.002),(1.026,.183,.132,-.002),(1.074,.176,.126,.003),
        (1.1,.186,.134,.007),(1.143,.176,.121,.005),(1.19,.173,.123,.004),
        (1.252,.179,.129,.005),(1.31,.191,.137,.003),(1.372,.204,.141,-.002),
        (1.433,.225,.137,-.006),(1.479,.241,.126,-.009),(1.514,.215,.11,-.01),
        (1.542,.153,.093,-.013),(1.562,.084,.079,-.014)]
    if m.lod == 1:
        rows = rows[::2]+rows[-1:]
    elif m.lod == 2:
        rows = [rows[k] for k in [0, 5, 10, 13]]
    h, width, depth, z = np.array(rows).T
    t, y = np.meshgrid(np.linspace(-pi,pi,[25,15,8][m.lod]),h)
    bias = .004*creases(t,y,-.3)
    x = (width[:, None]+bias)*np.sin(t)
    z = z[:,None]-(depth[:, None]+bias)*np.cos(t)
    y += np.maximum(0,np.cos(3*t+.6)) * .009 * smooth((1.19-y)/.09)
    p = np.stack((x,y,z),axis=2)
    bone = chain(y,[1.018,1.095,1.18,1.249],[0,1,2,3])
    uv = np.stack((.5+.148*t,.88-1.23*(y-.985)),axis=2)
    m.outfit = 'kit'
    m.grid(p, bone, 'camo', uv=uv, seam=True)
    rescue_jacket(m,p,uv)
    m.outfit = 'body'
    collar = np.array([0,1.526,-.016])
    # Ribbed undershirt rising from the clavicle. Follow the base of the
    # neck a little at its upper edge to conceal the cut when looking up.
    n = [24,12,7][m.lod]
    h = np.array([-.045,.004,.028,.036,.042,.045,.038])
    w = np.array([.127,.108,.087,.089,.086,.079,.056])
    d = np.array([.108,.096,.084,.086,.084,.079,.058])
    if m.lod:
        h,w,d = (a[[0,2,4,6]] for a in [h,w,d])
    t, y = np.meshgrid(np.arange(n)*2*pi/n,h)
    x = w[:,None]*np.sin(t)
    z = -d[:,None]*np.cos(t)
    bias = .018*np.cos(t) * smooth((y+.045)/.076)
    band = np.stack((x,y-bias,z),axis=2)+collar
    bone = (3,4,.45*smooth((y.ravel()+.018)/.06))
    m.grid(band,bone,'cloth',0x464936,wrap=True,caps=True)
    if m.lod == 2:
        return
    # Both insides of the standing collar have a lining and bound edges.
    # The lower front dives into the shirt, leaving the upper edge open.
    for side in [-1,1]:
        t, y = np.meshgrid(np.linspace(.018,pi,15 if not m.lod else 7),
                           np.array([0.,.36,.68,.93,1.]) if not m.lod else [0.,.57,1.])
        back = (1.-np.cos(t))*.5
        height = (1.437+.073*back)*(1-y)+(1.573+.023*back-.049*np.exp(-t*t*1.44))*y
        height += .003*np.sin(4*t+.27*side)*y*smooth((pi-t)/.34)
        x = side*((.132-.029*y-.011*back)*np.sin(t)+.029*np.exp(-2*t)*y)
        x[:,-1] = 0.
        z = -(.131-.027*y)*np.cos(t)-.013
        p = np.stack((x,height,z),axis=2)
        inner = p - np.stack((.008*side*np.sin(t),y*.002,-.009*np.cos(t)),axis=2)
        edge = .5*(inner+p)
        uv = np.stack([.5+side*.123*(t-pi),.73-.16*y],axis=2)
        m.grid(p,3,'camo',uv=uv,reverse=side<0)
        m.grid(inner,3,'harness',0x50533b,reverse=side>0)
        m.grid(np.stack([p[-1],inner[-1]]),3,'rim',0x6a694c,reverse=side<0)
        m.grid(np.stack([inner[:,0],p[:,0]]),3,'strap',reverse=side<0)
        if not m.lod:
            m.pipe(np.vstack([edge[:-1,0],edge[-1]]),.0052,3,'strap',0x737054,sides=6)
            m.pipe(p[-2]+[0,.001,0],.0016,3,'seam',0x414432,sides=4)
            if side==1:
                m.pipe(p[:,-1]+[0,0,.0013],.0026,3,'seam',0x56573e,sides=5)


def sleeve(m, side, arm):
    shoulder, elbow, wrist = m.bind[arm:arm+3]
    upper = unit(elbow-shoulder)
    lower = unit(wrist-elbow)
    l, k = np.linalg.norm(elbow-shoulder), np.linalg.norm(wrist-elbow)
    end = l+k
    profile = np.array([[-.084,.012],[-.068,.042],[-.041,.067],[-.006,.08],[.046,.084],
                        [.116,.081],[.173,.076],[.223,.066],[.249,.066],[.274,.069],
                        [.295,.073],[.33,.074],[.38,.069],[.43,.063],[.475,.056],
                        [.493,.059],[.52,.047],[end,.041]])
    ring = profile[:, 0]
    if m.lod == 0:
        # Some crease samples land exactly on an existing section.
        ring = np.unique(np.around(np.r_[ring,np.arange(.059,.249,.021),
                                        np.arange(.314,.488,.016)],7))
    elif m.lod == 1:
        ring = ring[[0,2,4,6,8,9,10,12,14,17]]
    else:
        ring = ring[[1,4,9,12,17]]
    t, y = np.meshgrid(np.linspace(-pi,pi,[17,10,6][m.lod]), ring)
    radius = np.interp(y,*profile.T)
    phase = 1.5*side
    folds = creases(t, y, phase)
    wrinkle = smooth((y+.036)/.144)*smooth((.524-y)/.081)
    # Thicker folds stack at the inner elbow and at the tightened cuff.
    radius += (.005+.0035*np.exp(-((y-.268)/.067)**2))*folds*wrinkle
    radius *= 1+.033*np.sin(t*3+.43+y*10)+.012*np.cos(t*5-y*2)
    # The cuff compresses the last fold under the watch and glove. Keep
    # the cloth inside both rings even at the low-resolution vertices.
    if m.lod<2:
        snug = np.interp(y-end, [-.085,-.069,-.038,-.018,0], [.072,.049,.046,.039,.036])
        radius = np.minimum(radius, snug)
    radius[:, 0] = radius[:, -1]
    p = []
    for i, s in enumerate(ring):
        f = smooth((s-l+.064)/.125)
        axis = unit((1-f)*upper+f*lower)
        c = elbow + (s-l)*(upper if s<l else lower)
        basis = frame(axis)
        profile_x = radius[i]*np.cos(t[i])*side
        profile_z = radius[i]*np.sin(t[i])*.94
        p.append(c+profile_x[:,None]*basis[:,0]+profile_z[:,None]*basis[:,2])
    p = np.array(p)
    mid = 26 if side < 0 else 27
    bones = chain(y, [-.08,-.049,l-.072,l,l+.084], [3,arm,arm,mid,arm+1])
    uv = np.stack((.5+.094*t+.137*side,.18+(y+.084)*1.11),axis=2)
    tints = 1.-.23*wrinkle*np.clip(-folds,0,1.)-.094*smooth((y-.427)/.062)
    m.grid(p,bones,'camo',np.repeat(tints.reshape(-1,1),3,axis=1),uv,reverse=side<0,seam=True,caps=True)
    if m.lod == 2:
        return
    axis = frame(lower)
    # Cinched cuff and fabric watch band.
    m.loft(wrist,[(-.068,.055,.057),(-.061,.059,.061),(-.024,.054,.055),
                   (-.018,.045,.047),(.012,.042,.043)],
           arm+1,'dark',0x3f4335,axis,12,caps=False)
    if not m.lod:
        m.loft(wrist,[(-.055,.061,.063),(-.031,.057,.059)],arm+1,'strap',0x646347,axis,14,caps=False)
    if side < 0 and not m.lod:
        watch = wrist+axis@[-.057,-.041,0]
        dial = np.stack((axis[:,1],-axis[:,2],-axis[:,0]),axis=1)
        m.block(watch,[.046,.049,.014],arm+1,'rubber',basis=dial,radius=.005)
        m.panel(watch+dial[:,2]*.0075,dial[:,0]*.039,dial[:,1]*.039,arm+1,'decal',uv=badge('watch'))
    m.outfit = 'kit'
    field = frame(upper)
    # Outside sleeve pouch with a merrowed shield, subdued identity strip
    # and keeper. All follow the upper arm, including when the gun is raised.
    pivot = shoulder+field@[side*.073,.115,.005]
    base = np.stack((side*field[:,2],-field[:,1],side*field[:,0]),axis=1)
    if side<0:
        m.outfit = 'scout'
        m.block(pivot,[.086,.115,.03],arm,'rescue',0xb64a22,basis=base,radius=.012)
        m.block(pivot+.016*base[:,2],[.079,.026,.009],arm,'cloth',0x484944,basis=base)
        m.block(pivot+.021*base[:,2],[.07,.012,.003],arm,'rim',0xb5b4a1,basis=base)
        m.outfit = 'kit'
    m.block(pivot,[.112,.143,.033],arm,'harness',basis=base,radius=.012)
    m.block(pivot+.016*base[:,2],[.098,.13,.009],arm,'pad',0x424937,basis=base)
    m.block(pivot+base@[0,-.049,.022],[.088,.018,.006],arm,'id',basis=base,radius=.0015)
    mark = 'crest' if side<0 else 'flag'
    m.panel(pivot+base@[0,.011,.0213],base[:,0]*.09,base[:,1]*(.097 if side<0 else .062),
            arm,'decal',uv=badge(mark))
    if not m.lod:
        # Return the guard down both sides of the sleeve. Its lowest ring
        # remains inside the elbow even at full flexion.
        support = frame(unit(upper-lower))
        m.loft(elbow,[(.012,.045,.06),(.036,.06,.077),(.051,.059,.074),
                      (.059,.054,.068),(.066,.048,.059)],mid,'harness',0x494c37,support,14,.78)
        m.loft(elbow,[(.049,.051,.064),(.062,.048,.059),(.066,.044,.056),
                      (.068,.045,.057),(.072,.039,.049),(.076,.023,.033)],mid,
               'ceramic',0x29302e,support,12,.73)
        for s in [-1,1]:
            pin = elbow+support@[.032*s,.069,.022*s]
            m.pipe([pin,pin+support[:,1]*.005],.0048,mid,'rail',sides=7)
        for i in [-1,1]:
            arc = [[-.027,.072,i*.038],[0,.075,i*.038],[.027,.072,i*.038]]
            m.pipe(elbow+np.asarray(arc)@support.T,.0022,mid,'rubber',0x41453a,5)
    m.outfit = 'body'


def build_uniform(m):
    jacket(m)
    for side,arm,leg in [(-1,7,14),(1,11,18)]:
        trousers(m,side,leg)
        sleeve(m,side,arm)

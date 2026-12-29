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


def thigh_bands(bind, leg, sign):
    """Mounts measured up the femur, following the taper into the seat."""
    knee = bind[leg+1]
    basis = frame(bind[leg]-knee)
    for offset, distance, width in [(.004,.172,.094), (.008,.26,.103)]:
        center = knee + basis @ [-sign*offset,distance,.003]
        yield center, basis, width, width+.009


def trousers(m, sign, leg):
    # A continuous inside seam opens into the front and back rise above
    # the saddle. Both cut pieces share identical hips at the centre line.
    knee, ankle = m.bind[leg+1], m.bind[leg+2]
    y0 = knee[1]
    # The bloused hem rests above a tall boot. Keep the shin straight at
    # the front and put the fullness of the calf toward the back.
    rise = .825
    rows = [
        (.257, .051, .058), (.264, .057, .062), (.273, .070, .067),
        (.286, .076, .072), (.301, .074, .070), (.318, .069, .068),
        (.341, .073, .071), (.369, .075, .076), (.394, .072, .072),
        (.432, .065, .066), (.477, .066, .071), (y0, .069, .074),
        (.565, .073, .078), (.62, .079, .085), (.698, .086, .094),
        (.777, .096, .103), (rise, .102, .111), (.902, .107, .118),
        (.964, .104, .117), (1.028, .099, .111), (1.088, .094, .104)]
    h, rx, rz = np.array(rows).T
    if m.lod == 0:
        # A fold may coincide with a profile row after export to float32.
        rings = np.unique(np.round(np.r_[h, np.arange(.292, .472, .014), np.arange(.578, .82, .017),
                                         .874, .932, .992, 1.057], 6))
    elif m.lod == 1:
        rings = h[[0, 2, 4, 5, 7, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20]]
    else:
        rings = h[[0, 3, 9, 11, 13, 16, 19]]
    t, y = stretch(rings, [18, 10, 6][m.lod], m.lod)
    phase = sign*2.16
    w = np.interp(y, h, rx)
    d = np.interp(y, h, rz)
    boot = smooth((.409-y)/.13)
    weight = smooth((y-.257)/.032)*smooth((1.-y)/.19)
    wrinkle = (.0038+boot*.0024)*creases(t, y, phase) + .0016*np.cos(5*t+y*9+phase)
    wrinkle += np.exp(-((y-.292-.013*np.cos(2*t+sign))/.014)**2)*.004
    # Bias the front and inside of the thigh toward the crossing seam.
    small = .002*np.cos(2*t+sign) + .0016*np.sin(3*t+phase)
    w += weight*(wrinkle+small)
    d += weight*wrinkle
    curve = smooth((y-rise)/.14)
    waist = smooth((y-.981)/.091)
    midx = np.interp(y, [ankle[1], y0, .758, rise, 1.], [abs(ankle[0]), abs(knee[0]), .126, .102, .102])
    midz = np.interp(y, [.257, .359, .432, y0, .88, 1.], [-.023, -.006, -.02, knee[2], .004, .001])
    x = np.maximum(0., midx+w*np.cos(t))
    z = midz+d*np.sin(t)
    # Wrap the upper edge around the pelvis, easing the fly into the belt.
    x = x*(1-curve) + (.184-.013*waist)*np.cos(t*.5)*curve
    z = z*(1-curve) + (.002 + (.143-.021*waist)*np.sin(t*.5))*curve
    x[(y>=rise) & (np.abs(t)>3.14)] = 0
    y = y + .003*weight*np.sin(3*t+phase)*(1-curve)*smooth(x/.03)
    p = np.stack((x*sign, y, z), axis=2)
    # The hem and the boot collar share a cross-section perpendicular to
    # the shin. A horizontal cut would expose the inner edge on one side.
    shin = frame(knee-ankle)
    hem = np.stack((sign*w*np.cos(t), (y-ankle[1])/shin[1,1], d*np.sin(t)),axis=2)
    p += smooth((.329-y)/.057)[...,None]*(ankle+hem@shin.T-p)
    # Lay the fabric beneath the drop-leg straps in their sloping frame.
    # Ease the compression out on either side, preserving the cargo folds.
    if m.lod < 2:
        for center, basis, width, depth in thigh_bands(m.bind,leg,sign):
            local = (p-center)@basis
            radius = np.hypot(local[...,0]/width,local[...,2]/depth)
            under = smooth((.051-np.abs(local[...,1]))/.026)
            pinch = under*(1-.94/np.maximum(.94,radius))
            local[...,1] = 0
            p -= (local*pinch[...,None])@basis.T
    # Centre-front/back seams are bound to the pelvis on both sides.
    joint = 24 + int(sign == 1)
    saddle = smooth((.105-x)/.09)*smooth((y-.791)/.034)
    bones = chain(y + .102*saddle, [y0-.09, y0, y0+.09, .793, 1.026],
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
        line = p[(y[:, 0] > .268) & (y[:, 0] < .43), where].copy()
        line += [sign*.001, 0, -.001]
        m.pipe(line, .00165, leg+1, 'seam', 0x776f50, sides=4)
    m.outfit = 'kit'
    knee_pad(m, knee, leg, joint)
    if m.lod < 2:
        cargo(m, knee, leg, sign)
        # Bellows and a bound flap on the scout's unarmoured hiking pants.
        m.outfit = 'scout'
        basis = frame(m.bind[leg]-knee)
        bag = knee+basis@[sign*.092,.227,.006]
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
            c = knee + axis*.088
            w, d = (.080, .089) if side == 1 else (.071, .072)
            core = [(-.018,w,d),(.018,w,d)]
            if not m.lod:
                core = [(-.019,w-.009,d-.009),*core,(.019,w-.009,d-.009)]
            m.loft(c, core, a, 'dark', 0x34382d,
                   frame(axis), n, caps=False)
            if not m.lod:
                m.loft(c, [(-.012,w+.0016,d+.0016), (.012,w+.0016,d+.0016)],
                       a, 'harness', basis=frame(axis), sides=n, caps=False)
    # Two materials share the same swept outline. The shell curves over the
    # patella and returns to the rubber at each side of the knee.
    mount = rot(-pi/2, 0, 0)
    if m.lod:
        m.loft(knee, [(.017,.058,.081), (.058,.071,.093), (.079,.061,.079)],
               joint, 'rubber', 0x30332d, mount, n, .69)
        m.loft(knee, [(.06,.063,.077), (.091,.055,.063), (.102,.027,.038)],
               joint, 'ceramic', 0x373d3c, mount, n, .81)
        return

    def shield(rows, material, tint, power):
        a = np.arange(16)*pi/8
        c, s = np.cos(a), np.sin(a)
        x = np.sign(c)*abs(c)**power
        y = np.sign(s)*abs(s)**power
        rings, colors = [], []
        for z, w, h, light in rows:
            # A slight taper at the shin. Recess the leading edge of the
            # lower return for the second line of overmoulding.
            dx = w*x*(1+.092*y)
            dy = h*y
            dz = -z+.010*x*x*w/.067
            rings.append(knee+np.stack((dx,dy,dz),axis=1))
            colors.append(light*(1.+.032*np.sin(5*a+z*190))[:,None]*tint)
        m.grid(np.array(rings),joint,material,np.vstack(colors),wrap=True,caps=True)
    shield([(.016,.056,.077,.68),(.042,.069,.09,.84),(.055,.072,.093,.94),
            (.065,.071,.09,1.1),(.07,.068,.088,.85),(.076,.064,.084,.9),
            (.081,.056,.066,.86)],'pad',np.array([.208,.229,.176]),.77)
    shield([(.064,.059,.071,.61),(.074,.063,.074,.85),(.08,.062,.072,1.22),
            (.082,.060,.07,.8),(.084,.058,.068,1.01),(.094,.049,.056,1.04),
            (.101,.034,.039,1.05),(.104,.016,.021,1.13),(.105,.005,.007,1.09)],
           'ceramic',np.array([.185,.207,.204]),.94)
    for side in [-1, 1]:
        for end in [-1,1]:
            base = knee + [side*(.045+.003*end),end*.04,-.078]
            post = [.002*side,.0018*end,-.006]
            m.pipe([base,base+post],.0058,joint,'gun',0x242824,8)
            m.pipe([base+post,base+1.31*np.array(post)],.0032,joint,'iron',0x7a7d70,7)
    # Pressed ribs emerge flush with the curve. The shell behind them has
    # several short rings so a tiny rib cannot cast a long triangular shadow.
    for y, z in [(-.043,-.10),(-.033,-.102)]:
        edge = [knee+[x,y,z+.009*(x/.03)**2] for x in np.linspace(-.031,.031,9)]
        m.pipe(edge, [.001,.0022,.003,.003,.003,.003,.003,.0022,.001],joint,'rubber',0x282c29,6)


def cargo(m, knee, leg, sign):
    # Outside bellows pocket and the thin webbing of the drop leg panel.
    basis = frame(m.bind[leg]-knee)
    center = knee + basis @ [sign*.089, .234, .007]
    m.loft(center, [(-.096,.016,.06),(-.081,.027,.07),(.064,.025,.07),(.087,.014,.06)],
           leg, 'camo', basis=basis, sides=8, power=.42, turn=pi/8)
    m.block(center + basis @ [sign*.015,.055,0], [.03,.064,.142],leg,'harness',basis=basis,radius=.008)
    for b, axis, w, d in thigh_bands(m.bind,leg,sign):
        strap = [(-.016,w,d),(.016,w,d)]
        if not m.lod:
            strap = [(-.019,w-.01,d-.01),*strap,(.019,w-.01,d-.01)]
        m.loft(b, strap, leg, 'strap', 0x424636,
               axis, 14 if not m.lod else 9, caps=False)
        if m.lod:
            continue
        buckle = b + axis @ [sign*w*.638,0,-d*.80]
        face = axis @ rot(0,-sign*.66,0)
        m.block(buckle,[.056,.044,.014],leg,'dark',basis=face)
        m.block(buckle-face[:,2]*.007,[.036,.031,.009],leg,'strap',basis=face)
    if not m.lod:
        for z in [-.048, .048]:
            m.block(center+basis @ [sign*.03,.023,z],[.009,.033,.023],leg,'strap',basis=basis)
            m.block(center+basis @ [sign*.036,.007,z],[.006,.016,.028],leg,'gun',basis=basis)


def boot_model(m, ankle, foot, sign):
    # A continuous upper bends from the welt to the shin. A second rigid
    # cylinder here would pierce the sides of the boot as the heel lifts.
    shin = foot-1
    c = ankle.copy()
    c[1] = 0
    axis = frame(m.bind[shin]-ankle)
    sole = np.array([[.037,-.218],[.052,-.202],[.057,-.176],[.055,-.132],
                     [.046,-.069],[.045,.029],[.04,.064],[.024,.082],
                     [-.024,.082],[-.04,.064],[-.046,.03],[-.044,-.047],
                     [-.055,-.112],[-.059,-.158],[-.056,-.193],[-.043,-.214],
                     [-.021,-.225],[.011,-.226]])
    if m.lod:
        sole = sole[[0,2,4,6,8,10,12,14,16]] if m.lod==1 else sole[[0,3,6,9,12,15]]
    sx, sz = sole.T
    forward = smooth((-sz-.127)/.104)
    rear = smooth((sz-.035)/.06)
    arch = smooth((sz+.109)/.054)*smooth((.016-sz)/.057)
    radial = unit(np.column_stack((sx/.055,(sz+.069)/.154)))

    def ring(y, w=1, depth=1, dz=0):
        yp = y+.009*forward**2+.004*rear**2
        return np.stack([sx*w*sign, yp, sz*depth+dz],axis=-1)+c

    def shaft(y, w, d, dz=0):
        x = radial[:,0]*w*sign
        z = radial[:,1]*d+dz
        return ankle+np.column_stack((x,np.full(len(x),y),z))@axis.T

    # The distant sole includes the thickness of the omitted tread blocks.
    base = .0015 if m.lod else .004
    tread = [ring(base+.009*arch),ring(.024,1.025),ring(.03,1.01)]
    if not m.lod:
        tread.insert(1,ring(.014+.006*arch,1.027,1.004))
    m.grid(np.array(tread),foot,'rubber',0x20221e,wrap=True,caps=True,reverse=sign<0)

    rows = [(ring(.022,.966,.985),0,0x302e29),
            (ring(.038,1.006,.994),0,0x464238),
            (ring(.066-.012*forward,1.008,.991),0,0x615746),
            (ring(.085-.029*forward,.981,.942,.002),0,0x776958),
            (ring(.101-.023*forward,.956,.809,.012),0,0x635b4e),
            (ring(.119-.013*forward,.934,.674,.021),.06,0x594e40),
            (shaft(.062,.05,.073,-.007),.28,0x484437),
            (shaft(.078,.049,.067,-.004),.55,0x5b5244),
            (shaft(.096,.047,.063),.78,0x564b3e),
            (shaft(.115,.046,.06),.94,0x38342e),
            (shaft(.15,.05,.061),1,0x534b3e),
            (shaft(.184,.054,.063),1,0x302e27),
            (shaft(.215,.054,.064),1,0x36322b)]
    if m.lod:
        rows = [rows[k] for k in ([0,2,3,5,7,9,12] if m.lod==1 else [0,3,7,12])]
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

    collar = [(.157,.05,.06),(.163,.055,.065),(.182,.056,.066),(.19,.055,.064)]
    m.loft(ankle,collar,shin,'rubber',0x34332e,axis,12,caps=False)
    if m.lod:
        return
    # Welt, raised toe bumper, chevron tread and stitched heel counter.
    welt = [ring(.022,1.026,1.006),ring(.028,1.042,1.01),ring(.034,1.026,1.001)]
    m.grid(np.array(welt),foot,'boot',0x363431,wrap=True,reverse=sign<0)
    for region, cols, height in [(0,[13,14,15,16,17,0,1,2],.055),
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
        width = .05 if i<4 else .041
        for s in [-1,1]:
            m.block(c+[s*width*.65,.009,z],[width*.66,.015,.02],foot,'rubber',radius=0,
                    basis=rot(0,s*.29,0))
    # Laces follow the tongue into the instep and tuck below the blousing
    # band. Their anchors share the ankle blend so they cannot fly off.
    stays = []
    for side in [-1,1]:
        line = np.array([[.028*side,.077,-.164], [.031*side,.092,-.137],
                         [.031*side,.11,-.109], [.03*side,.133,-.081],
                         [.03*side,.157,-.062], [.029*side,.181,-.053],
                         [.029*side,.207,-.05]])
        line = line+(np.minimum(1,np.arange(len(line))*.17)[:,None]*
                     ((axis[:,1]-Y)*(line[:,1:2]-.076)))
        line += c
        stays.append(line)
    progress = np.array([.0,.0,.06,.22,.57,.86,1.])
    for side, line in zip([-1,1],stays):
        m.pipe(line,.008,(foot,shin,progress.repeat(5)),'boot',0x49473e,5)
        for j, anchor in enumerate(line):
            raised = unit([0,1-j*.155,-.1-j*.21])
            m.pipe([anchor+.006*raised,anchor+.009*raised],.006,(foot,shin,progress[j]),
                   'iron',0x393933,5)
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
            knot = .5*(a+b)+(.016+.003*s)*normal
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
    split = -4 if not m.lod else -3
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
        (.988,.170,.122,-.002),(1.026,.172,.125,-.002),(1.074,.168,.121,.003),
        (1.1,.174,.127,.007),(1.143,.164,.117,.005),(1.19,.167,.121,.004),
        (1.252,.177,.129,.005),(1.31,.191,.137,.003),(1.372,.205,.143,-.002),
        (1.433,.220,.138,-.006),(1.479,.230,.126,-.009),(1.515,.212,.111,-.01),
        (1.543,.155,.094,-.013),(1.556,.082,.072,-.014)]
    if m.lod == 1:
        rows = rows[::2]+rows[-1:]
    elif m.lod == 2:
        rows = [rows[k] for k in [0, 5, 10, 12, 13]]
    h, width, depth, z = np.array(rows).T
    t, y = np.meshgrid(np.linspace(-pi,pi,[25,15,9][m.lod]),h)
    bias = .004*creases(t,y,-.3)
    x = (width[:, None]+bias)*np.sin(t)
    z = z[:,None]-(depth[:, None]+bias)*np.cos(t)
    y += np.maximum(0,np.cos(3*t+.6)) * .009 * smooth((1.19-y)/.09)
    # Scoop the shirt away from the throat, keeping its top edge under
    # the ribbed undershirt even when the shoulders rise to meet the stock.
    y -= .058*np.maximum(0,np.cos(t))**3 * smooth((y-1.43)/.126)
    p = np.stack((x,y,z),axis=2)
    bone = chain(y,[1.018,1.095,1.18,1.249],[0,1,2,3])
    uv = np.stack((.5+.148*t,.88-1.23*(y-.985)),axis=2)
    m.outfit = 'kit'
    m.grid(p, bone, 'camo', uv=uv, seam=True)
    rescue_jacket(m,p,uv)
    m.outfit = 'body'
    collar = np.array([0,1.513,-.016])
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
    bias = (.033*np.cos(t)-.014*np.maximum(0,-np.cos(t))**2)*smooth((y+.045)/.076)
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
        height = (1.437+.073*back)*(1-y)+(1.558+.022*back-.067*np.exp(-t*t*1.44))*y
        # A raised rear stand protects the nape but clears the jaw on turns.
        height += .029*back**3*y
        height += .003*np.sin(4*t+.27*side)*y*smooth((pi-t)/.34)
        x = side*((.132-.035*y-.011*back)*np.sin(t)+.047*np.exp(-2*t)*y)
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
    # Keep the folds and sleeve break relative to the elbow and wrist.
    # The deltoid rounds into the upper arm, narrowing above the elbow.
    # The forearm is fullest just below it, then tapers into the glove.
    profile = np.array([[-.067,.012],[-.056,.036],[-.036,.055],[-.008,.069],[.041,.076],
                        [.109,.074],[.171,.069],[l-.077,.061],[l-.034,.058],[l,.059],
                        [l+.036,.064],[l+.071,.065],[l+.118,.059],[l+.158,.054],
                        [end-.087,.05],[end-.074,.052],[end-.035,.042],[end,.038]])
    ring = profile[:, 0]
    if m.lod == 0:
        # Some crease samples land exactly on an existing section.
        ring = np.unique(np.around(np.r_[ring,np.arange(.058,l-.015,.022),
                                        np.arange(l+.018,end-.081,.017)],6))
    elif m.lod == 1:
        ring = ring[[0,2,4,6,8,9,10,12,14,17]]
    else:
        ring = ring[[1,4,9,12,17]]
    t, y = np.meshgrid(np.linspace(-pi,pi,[17,10,6][m.lod]), ring)
    radius = np.interp(y,*profile.T)
    phase = 1.5*side
    folds = creases(t, y, phase)
    wrinkle = smooth((y+.036)/.144)*smooth((end-.044-y)/.074)
    # Thicker folds stack at the inner elbow and at the tightened cuff.
    radius += (.0037+.0027*np.exp(-((y-l)/.067)**2))*folds*wrinkle
    radius *= 1+.033*np.sin(t*3+.43+y*10)+.012*np.cos(t*5-y*2)
    # The cuff compresses the last fold under the watch and glove. Keep
    # the cloth inside both rings even at the low-resolution vertices.
    if m.lod<2:
        snug = np.interp(y-end, [-.085,-.062,-.038,-.018,0], [.064,.047,.042,.037,.035])
        radius = np.minimum(radius, snug)
    radius[:, 0] = radius[:, -1]
    # Sweep each ring and its centre through the same bend angle. This
    # rounds the sleeve when the scout straightens a bent arm.
    alignment = np.clip(upper@lower,-1.,1.)
    bend = np.arccos(alignment)
    normal = unit(lower-upper*alignment)
    p = []
    for i, s in enumerate(ring):
        angle = smooth((s-l+.088)/.176)*bend
        axis = np.cos(angle)*upper + np.sin(angle)*normal
        c = elbow + (s-l)*axis
        basis = frame(axis)
        profile_x = radius[i]*np.cos(t[i])*side
        profile_z = radius[i]*np.sin(t[i])*.94
        p.append(c+profile_x[:,None]*basis[:,0]+profile_z[:,None]*basis[:,2])
    p = np.array(p)
    # Tuck the sleeve head under the yoke. The crown rides the clavicle
    # during a shrug while the outer deltoid rolls with the raised arm.
    cap = smooth((.065-y)/.129)
    p[...,0] -= side*.025*cap
    p[...,1] -= .013*cap
    mid = 26 if side < 0 else 27
    bones = chain(y, [-.067,.005,l-.078,l,l+.078], [arm-1,arm,arm,mid,arm+1])
    uv = np.stack((.5+.094*t+.137*side,.18+(y+.084)*1.11),axis=2)
    tints = 1.-.23*wrinkle*np.clip(-folds,0,1.)-.094*smooth((y-end+.115)/.062)
    m.grid(p,bones,'camo',np.repeat(tints.reshape(-1,1),3,axis=1),uv,reverse=side<0,seam=True,caps=True)
    if m.lod == 2:
        return
    axis = frame(lower)
    # Cinched cuff and fabric watch band.
    m.loft(wrist,[(-.064,.049,.051),(-.058,.052,.054),(-.024,.048,.05),
                   (-.018,.043,.044),(.012,.04,.041)],
           arm+1,'dark',0x3f4335,axis,12,caps=False)
    if not m.lod:
        m.loft(wrist,[(-.054,.054,.056),(-.03,.051,.053)],arm+1,'strap',0x646347,axis,12,caps=False)
    if side < 0 and not m.lod:
        watch = wrist+axis@[-.051,-.041,0]
        dial = np.stack((axis[:,1],-axis[:,2],-axis[:,0]),axis=1)
        m.block(watch,[.046,.049,.014],arm+1,'rubber',basis=dial,radius=.005)
        m.panel(watch+dial[:,2]*.0075,dial[:,0]*.039,dial[:,1]*.039,arm+1,'decal',uv=badge('watch'))
    m.outfit = 'kit'
    field = frame(upper)
    # Outside sleeve pouch with a merrowed shield, subdued identity strip
    # and keeper. All follow the upper arm, including when the gun is raised.
    pivot = shoulder+field@[side*.066,.147,.005]
    base = np.stack((side*field[:,2],-field[:,1],side*field[:,0]),axis=1)
    if side<0:
        m.outfit = 'scout'
        m.block(pivot,[.086,.115,.03],arm,'rescue',0xb64a22,basis=base,radius=.012)
        m.block(pivot+.016*base[:,2],[.079,.026,.009],arm,'cloth',0x484944,basis=base)
        m.block(pivot+.021*base[:,2],[.07,.012,.003],arm,'rim',0xb5b4a1,basis=base)
        m.outfit = 'kit'
    m.block(pivot,[.100,.128,.024],arm,'harness',basis=base,radius=.011)
    m.block(pivot+.012*base[:,2],[.089,.116,.008],arm,'pad',0x424937,basis=base)
    m.block(pivot+base@[0,-.044,.018],[.079,.015,.005],arm,'id',basis=base,radius=.0015)
    mark = 'crest' if side<0 else 'flag'
    m.panel(pivot+base@[0,.011,.017],base[:,0]*.081,base[:,1]*(.087 if side<0 else .056),
            arm,'decal',uv=badge(mark))
    if not m.lod:
        # Return the guard down both sides of the sleeve. Its lowest ring
        # remains inside the elbow even at full flexion.
        support = frame(unit(upper-lower))
        m.loft(elbow,[(.011,.04,.051),(.032,.052,.068),(.046,.052,.066),
                      (.053,.047,.06),(.058,.043,.053)],mid,'harness',0x494c37,support,12,.78)
        m.loft(elbow,[(.044,.045,.056),(.054,.042,.052),(.059,.039,.05),
                      (.063,.034,.043),(.067,.021,.029)],mid,
               'ceramic',0x29302e,support,10,.73)
        for s in [-1,1]:
            pin = elbow+support@[.028*s,.060,.019*s]
            m.pipe([pin,pin+support[:,1]*.005],.0044,mid,'rail',sides=6)
        for i in [-1,1]:
            arc = [[-.024,.063,i*.033],[0,.066,i*.033],[.024,.063,i*.033]]
            m.pipe(elbow+np.asarray(arc)@support.T,.0022,mid,'rubber',0x41453a,5)
    m.outfit = 'body'


def build_uniform(m):
    jacket(m)
    for side,arm,leg in [(-1,7,14),(1,11,18)]:
        trousers(m,side,leg)
        sleeve(m,side,arm)

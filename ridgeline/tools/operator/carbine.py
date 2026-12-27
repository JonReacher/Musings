"""Third-person field carbine and fitted gloves in the local weapon frame."""

from math import pi

import numpy as np

from mesh import Mesh, X, Y, Z, frame, rot, unit
from textiles import badge


MUZZLE = np.array([-.0140781371,1.3712863036,-1.0206327969])


def cradle(bind):
    z = unit(bind[22]-MUZZLE)
    x = unit(np.cross(Y,z))
    return np.stack((x,np.cross(z,x),z),axis=1)


def rifle(m):
    n = [14,7,5][m.lod]
    # The comb sits against the right cheek. A separate joint carries
    # the magazine throughout insertion and extraction.
    m.block([0,-.021,-.106],[.053,.077,.207],22,'bronze',0x8a7c50,radius=.011)
    m.block([0,-.027,-.005],[.059,.123,.024],22,'rubber',radius=.009)
    m.block([0,-.007,-.278],[.061,.079,.217],22,'bronze',0xa49162,radius=.009)
    m.block([0,-.048,-.349],[.063,.056,.088],22,'bronze',0x827450,radius=.006)
    m.block([0,-.085,-.215],[.032,.116,.043],22,'gun',0x2c312a,basis=rot(-.218))
    m.block([0,-.004,-.503],[.062,.065,.247],22,'bronze',0x988857,radius=.013)
    m.block([0,.031,-.403],[.036,.014,.435],22,'gun')
    m.pipe([[0,0,-.6],[0,0,-.799]],.013,22,'gun',sides=n)
    m.pipe([[0,0,-.775],[0,0,-.925]],.021,22,'rail',0x373b34,sides=n)
    m.block([0,-.119,-.35],[.039,.147,.077],23,'rail',0x464942,radius=.007,basis=rot(.07))
    m.block([0,.042,-.325],[.049,.035,.086],22,'rubber')
    m.pipe([[0,.082,-.371],[0,.082,-.281]],.033,22,'gun',0x353b37,sides=n)
    if m.lod == 2:
        return
    m.block([0,-.192,-.356],[.045,.012,.081],23,'gun')
    for sign in [-1,1]:
        m.pipe([[0,.082,-.325+sign*.046],[0,.082,-.325+sign*.048]],.0265,22,'lens',sides=n)
        m.block([sign*.031,.0005,-.511],[.004,.021,.211],22,'pad',0x393b32,radius=0)
    if m.lod:
        return
    # Rails, port inserts, action detail and lightly worn outer corners.
    m.block([0,.012,-.091],[.055,.025,.161],22,'pad',0x686044,radius=.009)
    m.block([0,-.05,-.116],[.027,.052,.121],22,'pad',0x6d6340,radius=.004,basis=rot(.223))
    m.block([0,-.067,-.264],[.019,.009,.076],22,'gun')
    m.block([0,-.049,-.295],[.019,.04,.008],22,'gun')
    m.pipe([[0,-.036,-.247],[0,-.055,-.252],[0,-.059,-.258]],.004,22,'iron')
    for i in range(23):
        z = -.207-i*.018
        if -.375 < z < -.28:
            continue
        m.block([0,.04,z],[.041,.009,.008],22,'rail',radius=0)
    for sign in [-1,1]:
        def side(x,y,z,w,h,d,channel,c=None):
            m.block([sign*x,y,z],[w,h,d],22,channel,c,radius=0)
        for z in [-.326,-.348,-.37]:
            m.block([sign*.0202,-.131,z],[.003,.097,.008],23,'iron',0x64685a,basis=rot(.07),radius=0)
        for j in range(6):
            side(.0335,.0005,-.427-.032*j,.002,.01,.021,'gun',0x171f1d)
            side(.0305,-.018,-.427-.032*j,.003,.004,.019,'metal',0xb2a575)
        for j in range(4):
            side(.0266,-.019,-.04-.027*j,.002,.021,.007,'pad',0x605739)
        side(.031,-.003,-.266,.004,.019,.098,'gun')
        side(.033,.001,-.276,.004,.012,.069,'iron')
        side(.029,-.018,-.345,.007,.027,.057,'pad',0x494e3e)
        for z in [-.199,-.366,-.392,-.59]:
            m.pipe([[sign*.029,-.017,z],[sign*.035,-.017,z]],.0052,22,'rail',sides=7)
        m.pipe([[0,.082,-.325+sign*.036],[0,.082,-.325+sign*.046]],.036,22,'rail',sides=16)
        m.pipe([[sign*.028,.082,-.324],[sign*.046,.082,-.324]],.012,22,'gun',sides=10)
        m.pipe([[sign*.044,.082,-.324],[sign*.048,.082,-.324]],.013,22,'rail',sides=10)
    m.panel(np.array([.033,-.018,-.345]),-.048*Z,.015*Y,22,'decal',uv=badge('serial'))
    m.pipe([[0,.112,-.324],[0,.123,-.324]],.012,22,'gun',sides=12)
    m.pipe([[0,.122,-.324],[0,.126,-.324]],.013,22,'rail',sides=12)
    for z,r in [(-.644,.018),(-.757,.019),(-.781,.023),(-.905,.0225),(-.92,.0225)]:
        m.pipe([[0,0,z],[0,0,z-.006]],r,22,'gun',sides=n)
    m.pipe([[0,0,-.924],[0,0,-.927]],.011,22,'rubber',0x101513,sides=12)


def hand(m, wrist, bone, unarmed=False):
    """Fit the glove to its wrist pivot. Profiles are in millimetres in the
    weapon frame, or in the forearm frame for the unarmed scout."""
    left = bone == 9
    if unarmed:
        axis = frame(wrist-m.bind[bone-1])
        if m.lod:
            m.loft(wrist,[(-.022,.042,.044),(.023,.039,.044),(.082,.032,.049),
                          (.122,.024,.044),(.138,.016,.035)],bone,'glove',basis=axis,sides=6)
            return
    elif m.lod:
        tip = np.array([-.032,-.043,-.506] if left else [.027,-.079,-.249])
        ball = np.array([-.044,-.043,-.455] if left else [.038,-.086,-.219])
        m.pipe([wrist,ball,tip],[.04,.05,.039],bone,'glove',sides=7 if m.lod==1 else 5)
        if m.lod==1:
            end = [0,-.03,-.487] if left else [-.016,-.079,-.24]
            m.pipe([ball,end],.034,bone,'dark',sides=6)
        return

    # Bind the rolled wrist edge to the sleeve so sharp wrist rotations
    # cannot open a gap between the opposing surfaces.
    cuff = axis if unarmed else cradle(m.bind).T @ frame(m.bind[bone]-m.bind[bone-1])
    m.loft(wrist,[(.007,.044,.045),(.014,.044,.045),(.018,.038,.039)],
           bone-1,'rubber',0x35372e,basis=cuff,sides=12)

    # Canvas, suede, knuckle rubber and edge binding. Each fingertip
    # continues its own surface with a change in colour at the contact pad.
    colors = np.array([[124,116,91],[99,92,68],[55,57,44],[45,47,36]])/255.

    def section(rows, broad, sides=7):
        """Sweep rows of (x, y, z, width radius, depth radius, palette index)."""
        table = np.asarray(rows,float)
        centers = table[:,:3]
        if unarmed:
            mirror = np.array([-1 if left else 1,1,1])
            # Let the relaxed palm tilt gently out from the forearm.
            centers[:,0] += .15*np.maximum(0,centers[:,1]-14)
            centers = (centers*mirror) @ axis.T + wrist*1000.
            broad = axis @ (broad*mirror)
        angle = np.arange(sides)*(2*pi/sides)
        cross = np.stack((np.cos(angle),np.sin(angle)),axis=1)
        cross = np.sign(cross)*np.abs(cross)**.87
        rings = []
        for i,point in enumerate(centers):
            tangent = centers[min(i+1,len(centers)-1)]-centers[max(0,i-1)]
            basis = frame(tangent,broad)
            broad = basis[:,0]
            rings.append(point+(cross*table[i,3:5]) @ basis[:,[0,2]].T)
        p = np.array(rings)*.001
        dye = np.repeat(colors[table[:,5].astype(int)],sides,axis=0)
        m.grid(p,bone,'glove',color=dye,wrap=True,caps=True)
        return p

    # Form a segmented guard directly on the back of each metacarpal.
    # The bevels sink into the canvas, allowing a little flex space.
    def guard(r,c,dr,dc):
        a = np.array([-1.,-.76,0.,.76,1.])
        t,u = np.meshgrid(a,a,indexing='ij')
        row = r+dr*t*(1.-.13*u**4)
        col = c+dc*u*(1.-.13*t**4)
        i,j = row.astype(int),np.floor(col).astype(int)
        x,y = (row-i)[...,None],(col-j)[...,None]
        def sample(k):
            return palm[k,j]*(1.-y)+palm[k,(j+1)%palm.shape[1]]*y
        p = sample(i)*(1.-x)+sample(i+1)*x
        normal = unit(np.cross(np.gradient(p,axis=0),np.gradient(p,axis=1)))
        t = np.maximum(abs(t),abs(u))
        depth = np.interp(t,[0.,.76,1.],[.006,.004,-.002])
        color = np.where((t<1.)[...,None],colors[2],colors[3])
        m.grid(p+depth[...,None]*normal,bone,'rubber',color=color.reshape(-1,3))

    if unarmed:
        # Stagger the knuckles and fingertips in a relaxed grasp.
        palm = section([(0,-20,0,38,39,3),(0,-5,0,43,43,2),(0,7,0,41,44,2),
                 (0,18,0,34,41,1),(0,52,0,25,45,0),(0,85,0,21,44,0),
                 (-3,101,0,14,37,1)],X,10)
        for c in [-1.73,-.55,.55,1.73]:
            guard(4.67,c,.84,.48)
        for j,length in enumerate([77,86,80,63]):
            z = -32+j*21
            section([(2,81,z,11,13,0),(3,99,z,11,12,0),
                     (0,99+.23*length,z,10,11,1),(-7,99+.47*length,z,10,10,0),
                     (-18,99+.62*length,z,9,10,1),(-31,99+.65*length,z,9,9,2),
                     (-37,99+.63*length,z,5,6,3)],Z)
        section([(-9,30,-12,17,18,0),(-15,48,-33,18,19,0),
                 (-23,70,-49,15,14,1),(-30,89,-46,12,11,2),
                 (-34,100,-38,10,10,2),(-35,104,-33,6,5,3)],X)
        return

    if left:
        palm = section([(-98,-79,-375,32,31,3),(-91,-75,-382,38,37,2),
                        (-84,-68,-391,38,37,2),(-73,-59,-403,37,34,1),
                        (-63,-49,-421,36,30,0),(-55,-43,-444,34,25,0),
                        (-50,-43,-474,29,21,0),(-46,-45,-498,24,18,0),
                        (-42,-49,-516,15,11,1),(-41,-48,-520,6,5,1)],Y,12)
        # Thenar pad fills the cup between the thumb and first knuckles.
        section([(-50,-58,-424,22,10,1),(-35,-54,-439,24,14,1),
                 (-30,-54,-470,24,13,1),(-34,-51,-494,19,11,1),
                 (-38,-50,-513,9,8,1)],X,8)
        thumb = section([(-84,-60,-395,18,19,1),(-69,-30,-421,25,25,0),
                         (-58,-14,-441,22,21,0),(-51,0,-455,18,18,0),
                         (-48,11,-474,16,15,1),(-44,16,-488,14,14,1),
                         (-43,17,-499,12,12,2),(-42,17,-505,9,9,2),
                         (-42,17,-509,4,4,3)],X,10)
        for j,tip in enumerate([-9,-5,-11,-20]):
            z = -510+23*j
            w = [10.7,11.2,10.5,9.6][j]
            section([(-44,-48,z,w,12,1),(-30,-51,z,w,13,0),
                     (-12,-50,z,w,12.4,0),(7,-48,z+1,w,12,0),
                     (24,-46,z+2,w,11,2),(36,-37,z+3,w,10.7,0),
                     (41,(tip-43)*.5,z+5,w*.94,10.7,2),
                     (42,tip-4,z+6,w*.88,10.1,2),(42,tip+1,z+7,w*.68,8,2),
                     (41,tip+4,z+7,4,4,3)],Z)
    else:
        palm = section([(59,-109,-193,34,31,3),(53,-103,-201,38,36,2),
                        (49,-99,-209,40,31,2),(45,-95,-217,43,26,1),
                        (40,-92,-225,44,23,0),(35,-90,-233,43,19,0),
                        (30,-89,-241,40,13,1),(26,-88,-246,36,6,1)],Y,12)
        thumb = section([(46,-78,-219,16,18,0),(37,-69,-200,20,19,0),
                         (24,-70,-183,14,16,0),(10,-71,-179,13,14,1),
                         (-8,-71,-180,12,13,1),(-20,-70,-190,11,12,2),
                         (-27,-65,-204,11,11,2),(-28,-64,-213,8,8,2),
                         (-28,-64,-217,4,4,3)],Y,9)
        # The index is separated from the gripping fingers by the trigger guard.
        section([(42,-65,-230,12,13,0),(28,-55,-253,9,11,0),
                 (12,-54,-265,8,10,1),(-1,-54,-264,8,10,0),
                 (-12,-54,-257,8,9,1),(-19,-55,-246,8,9,2),
                 (-21,-56,-237,8,8,2),(-21,-56,-232,4,4,3)],Y)
        for j,y in enumerate([-81,-102,-122]):
            z = -215-.22*(y+85)
            w = [10.5,10.25,9.2][j]
            section([(42,y,z-14,w,13,0),(31,y,z-25,w,12,0),
                     (16,y,z-31,w,12,0),(-2,y-1,z-32,w,11,1),
                     (-18,y-2,z-29,w,11,0),(-26,y-3,z-19,w,10.5,1),
                     (-26,y-2,z-3,w*.93,10.5,2),(-24,y-1,z+8,w*.86,9,2),
                     (-22,y,z+14,w*.5,5,3)],Y)
    if left:
        for r in [4.54,5.53,6.49,7.46]:
            guard(r,3.26,.45,1.34)
        for j in [2,3,4,6]:
            m.pipe(thumb[j,3:8],.0025 if j<6 else .0018,bone,'rubber',0x393c31,sides=4)
        for i in (3,7):
            m.pipe(thumb[1:7,i],.00105,bone,'seam',0xafa582,sides=4,caps=False)
    else:
        for c in [7.31,8.43,9.44,10.54]:
            guard(4.69,c,1.58,.495)
        for j in (2,3):
            m.pipe(thumb[j,[7,8,0,1,2]],.0023,bone,'rubber',0x393c31,sides=4)
        for i in (7,11):
            m.pipe(palm[3:7,i],.001,bone,'seam',0xafa582,sides=4,caps=False)


def rescue_gloves(m):
    m.outfit = 'scout'
    for bone in [9,13]:
        hand(m,m.bind[bone],bone,unarmed=True)


def build_carbine(m):
    origin = m.bind[22]
    basis = cradle(m.bind)
    work = Mesh(m.bind, m.lod)
    rifle(work)
    for j in [9,13]:
        hand(work, (m.bind[j]-origin)@basis, j)
    for p, f, n, c, uv, b, w, dye in work.parts['body']:
        m.parts['kit'].append((p@basis.T+origin,f,n@basis.T,c,uv,b,w,dye))
    rescue_gloves(m)

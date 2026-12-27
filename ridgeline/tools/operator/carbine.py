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


def hand(m, wrist, bone):
    """A glove lofts from the wrist band into the metacarpals. Each finger
    rolls successively under the palm and around its contact surface."""
    left = bone == 9
    tip = np.array([-.032,-.043,-.506] if left else [.027,-.079,-.249])
    ball = np.array([-.044,-.043,-.455] if left else [.038,-.086,-.219])
    if m.lod:
        m.pipe([wrist,ball,tip],[.04,.05,.039],bone,'glove',sides=7 if m.lod==1 else 5)
        if m.lod==1:
            end = [0,-.03,-.487] if left else [-.016,-.079,-.24]
            m.pipe([ball,end],.034,bone,'dark',sides=6)
        return
    axis = frame(tip-wrist,Y)
    length = np.linalg.norm(tip-wrist)
    m.loft(wrist, [(-.024,.041,.041),(0,.044,.042),(.03,.048,.041),
                   (.058,.045,.032),(.82*length,.043,.03),(length,.034,.024),
                   (length+.009,.027,.018)],bone,'glove',basis=axis,sides=12,power=.82)
    m.loft(wrist,[(-.021,.043,.043),(-.014,.047,.046),(.007,.047,.044),(.011,.041,.043)],
           bone,'rubber',0x31332d,basis=axis,sides=12)
    if left:
        m.block([-.065,-.042,-.457],[.019,.064,.088],bone,'glove',0x4a4a38,radius=.009,basis=rot(0,.24,-.35))
        thumb = [[-.074,-.047,-.41],[-.057,-.017,-.439],[-.044,.007,-.463],
                 [-.039,.02,-.488],[-.029,.021,-.505]]
    else:
        m.block([.055,-.087,-.224],[.016,.067,.047],bone,'glove',0x474836,radius=.008,basis=rot(-.18))
        thumb = [[.042,-.073,-.184],[.022,-.05,-.175],[-.015,-.044,-.19],[-.026,-.059,-.21]]
    m.pipe(thumb, np.linspace(.022,.011,len(thumb)),bone,'glove',0x71694d,sides=9)
    for j in range(4):
        if left:
            z = -.509+.022*j
            path = [[-.05,-.05,z],[-.026,-.052,z],[.011,-.049,z+.002],
                    [.037,-.036,z+.004],[.04,-.011+.002*j,z+.007]]
        else:
            y = -.057-j*.022
            path = [[.046,y,-.233],[.025,y,-.249],[-.003,y,-.248],
                    [-.023,y,-.235],[-.023,y,-.214]]
            if j==0:
                path = [[.042,-.064,-.231],[.031,-.048,-.25],[.015,-.046,-.269],
                        [-.001,-.052,-.262],[-.01,-.054,-.254]]
        m.pipe(path,[.012,.013,.0118,.0105,.0095],bone,'glove',0x716a51,sides=8)
        m.pipe(path[-2:], [.011,.0088],bone,'rubber',0x3b3e31,sides=8)
        c = np.array(path[0])
        if left:
            m.pipe([c+[-.008,0,0],c+[-.013,.021,.003]],.0104,bone,'pad',0x383c33)
        else:
            m.pipe([c,c+[.01,0,-.014]],.0104,bone,'pad',0x383c33)


def rescue_gloves(m):
    m.outfit = 'scout'
    for bone,side in [(9,-1),(13,1)]:
        wrist = m.bind[bone]
        axis = frame(wrist-m.bind[bone-1])
        def p(x,y,z):
            return wrist+axis@[x*side,y,z]
        m.loft(wrist,[(-.022,.042,.044),(.023,.039,.044),(.082,.032,.049),
                       (.122,.024,.044),(.138,.016,.035)],bone,'glove',basis=axis,sides=10 if not m.lod else 6)
        if m.lod:
            continue
        for j in range(4):
            z = -.031+j*.021
            m.pipe([p(.004,.091,z),p(-.006,.136,z),p(-.023,.15,z),p(-.04,.14,z)],
                   [.014,.011,.01,.008],bone,'glove',0x686149,sides=7)
        m.pipe([p(-.012,.037,-.018),p(-.027,.059,-.042),p(-.04,.104,-.032)],
               [.02,.019,.014],bone,'glove',sides=8)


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

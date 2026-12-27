"""Plate carrier, pockets, webbing, IFAK, headset lead and field radio."""

from math import pi

import numpy as np

from mesh import I, X, Y, Z, rot, unit
from textiles import badge


def pouch(m, center, size, bone, basis=I, fabric='rig', flap='strap'):
    """A bellows pocket with a soft bottom, overlapping flap and closure."""
    w, h, d = np.asarray(size)/2
    if m.lod:
        m.block(center, size, bone, fabric, basis=basis)
        return
    profile = [(-h,w*.8,d*.82),(-h*.87,w*.98,d),(-h*.32,w,d*.97),
               (.37*h,.98*w,d*.93),(.82*h,w*.96,d*.92),(h,w*.9,d*.79)]
    m.loft(center, profile, bone, fabric, basis=basis, sides=10, power=.47)
    # Flap bends around the packed top and sits proud of the front face.
    flap_profile = [(.19*h,w*.93,.005,0,d*.99),(.25*h,w*.99,.009,0,d),
                    (.75*h,w,.009,0,d*.97),(.95*h,w*.97,.009,0,.83*d),
                    (1.05*h,w*.82,.008,0,.31*d),(h*1.02,w*.79,.004,0,-d*.63)]
    m.loft(center, flap_profile, bone, flap, basis=basis, sides=8, power=.46, turn=pi/8)
    m.pipe([center+basis@[x*w, .265*h, d+.0085] for x in [-.8,0,.8]],.0014,bone,'rim',sides=4)
    m.block(center + basis@[0, -.05*h, d*.96], [.36*w,h*.8,.009], bone, 'harness', basis=basis, radius=0)
    m.block(center + basis@[0, -.22*h, d+.005], [.51*w,.28*h,.008], bone, 'dark', basis=basis, radius=0)


def shoulders(m, side):
    # Shoulder yoke, contoured over the clavicle and into the back panel.
    track = np.array([[.121,1.367,-.164],[.121,1.45,-.153],[.127,1.52,-.112],
                      [.132,1.553,-.074],[.135,1.565,-.021],[.135,1.555,.041],
                      [.129,1.514,.105],[.121,1.46,.132],[.117,1.389,.156]])
    track[:,0] *= side
    forward = unit(np.gradient(track,axis=0))
    n = np.cross(forward,X)
    # The tangent crossed with X points up and outwards over the yoke.
    ring = np.array([[.029,0],[.036,-.005],[.036,-.024],[.031,-.03],
                     [-.031,-.03],[-.036,-.024],[-.036,-.005],[-.029,0]])
    p = track[:,None,:]+ring[None,:,0,None]*X+ring[None,:,1,None]*n[:,None,:]
    m.grid(p,3,'rig',wrap=True,caps=True)
    if not m.lod:
        for offset in [-.028,.028]:
            m.pipe(track+offset*X+.001*n, .0028, 3, 'rim',sides=5)
        m.pipe(track+.001*n, .003, 3, 'strap',sides=4)
        buckle = track[1]+[0,.015,-.007]
        b = rot(.433,side*-.08,0)
        m.block(buckle,[.065,.052,.014],3,'dark',basis=b)
        m.block(buckle-b[:,2]*.008,[.046,.029,.007],3,'strap',basis=b)
        m.block(buckle-b[:,2]*.012,[.033,.008,.004],3,'iron',basis=b,radius=0)


def belt(m):
    anchor = np.array([0,1.044,0.])
    n = 24 if not m.lod else 12
    m.loft(anchor, [(-.042,.19,.14),(-.03,.197,.147),(.032,.195,.144),(.04,.191,.14)],
           0,'dark',sides=n,caps=False)
    m.loft(anchor,[(-.024,.2,.15),(.022,.198,.148)],0,'harness',sides=n,caps=False)
    m.block([0,1.044,-.153],[.081,.054,.016],0,'iron',0x54574c)
    m.block([0,1.044,-.163],[.054,.039,.007],0,'rubber')
    if not m.lod:
        for x in [-.068,.068]:
            m.block([x,1.044,-.141],[.019,.064,.014],0,'strap',basis=rot(0,-x*4,0))
        for i in range(3):
            m.block([0,1.034+i*.01,-.168],[.032,.003,.003],0,'iron',radius=0)
    for s in [-1,1]:
        pouch(m, np.array([.177*s,1.045,.046]), [.096,.103,.072],0,rot(0,s*1.18),'pad')
    pouch(m,np.array([.03,1.038,.159]),[.157,.108,.071],0,rot(0,.12),'harness','rig')
    m.panel(np.array([.035,1.025,.2]),.049*X,.049*Y,0,'decal',uv=badge('aid'))


def back(m):
    # Hydration carrier follows the thoracic plate. Each webbing run is
    # tensioned against the pack, with small bartacks between the loops.
    center = np.array([.014,1.311,.201])
    sections = [(-.201,.091,.042),(-.177,.112,.066),(-.101,.119,.073),
                (.082,.119,.068),(.159,.109,.059),(.189,.089,.044)]
    m.loft(center, sections,3,'rig',basis=I,sides=14 if not m.lod else 8,power=.57)
    m.block([.018,1.311,.26],[.178,.321,.037],3,'harness',radius=.017)
    for i in range(6 if not m.lod else 3):
        h = 1.184 + i*(.041 if not m.lod else .082)
        m.block([.018,h,.277],[.172,.023,.011],3,'strap',radius=.002)
        if m.lod:
            continue
        for x in [-.046,-.014,.018,.05,.082]:
            m.panel(np.array([x,h,.2835]),.0025*X,.022*Y,3,'seam')
    m.block([.017,1.449,.276],[.183,.042,.013],3,'dark')
    m.panel(np.array([.017,1.449,.283]),.167*X,.028*Y,3,'decal',uv=badge('name'))
    # IFF strip below the tape, visible to the other players at a glance.
    m.block([.017,1.417,.281],[.097,.012,.008],3,'id',radius=.001)
    if not m.lod:
        for x in [-.078,.108]:
            seam = [[x,1.151,.25],[x,1.205,.264],[x,1.38,.264],[x,1.455,.247],[x,1.485,.218]]
            m.pipe(seam,.0041,3,'rim',sides=5)
        m.pipe([[-.035,1.486,.238],[-.023,1.518,.197],[.047,1.518,.197],[.066,1.486,.238]],
               .008,3,'strap',sides=7)
    pouch(m,np.array([.15,1.221,.168]),[.1,.152,.109],3,rot(0,.55))
    # Radio, short whip, push-to-talk switch and the cable over the yoke.
    radio = np.array([-.134,1.355,.184])
    m.block(radio,[.09,.23,.093],3,'dark',radius=.015)
    m.block(radio+[0,-.036,.009],[.105,.174,.111],3,'pad',radius=.013)
    m.block(radio+[0,.01,.063],[.105,.038,.009],3,'strap',radius=.003)
    m.block(radio+[0,.095,.046],[.069,.023,.008],3,'rubber')
    m.pipe([[-.155,1.441,.19],[-.156,1.524,.19],[-.168,1.647,.196],[-.182,1.752,.218]],
           [.011,.007,.0048,.004],3,'rubber',sides=7)
    if not m.lod:
        m.pipe([[-.182,1.743,.217],[-.183,1.76,.22]],.005,3,'gun')
        m.pipe([[-.113,1.462,.199],[-.113,1.495,.199]],.013,3,'rail',sides=9)
        m.pipe([[-.119,1.474,.185],[-.137,1.527,.12],[-.146,1.568,.048],
                [-.144,1.577,-.025],[-.153,1.551,-.098],[-.164,1.456,-.154],
                [-.145,1.415,-.183]],.0048,3,'rubber')
        m.block([-.135,1.393,-.181],[.052,.079,.023],3,'gun',radius=.007)
        for i in range(5):
            m.block([-.135,1.384+i*.008,-.194],[.035,.004,.003],3,'rail',radius=0)


def front(m):
    # Segmented plate and tension bands, with the top clipped for the arms.
    c = np.array([0,1.314,-.133])
    p = [(-.185,.148,.035),(-.148,.168,.049),(-.02,.167,.056),
         (.075,.152,.056),(.153,.112,.039),(.169,.094,.021)]
    m.loft(c,p,3,'rig',sides=12 if not m.lod else 8,power=.47)
    m.block([0,1.322,-.187],[.271,.165,.016],3,'harness',radius=.007)
    if not m.lod:
        for i in range(3):
            m.block([0,1.329+i*.035,-.196],[.234,.019,.008],3,'strap',radius=.002)
    # Embroidered subdued patch and side-colour thread.
    m.block([.039,1.406,-.197],[.126,.073,.011],3,'patch')
    m.panel(np.array([.039,1.406,-.203]),-.115*X,.063*Y,3,'decal',uv=badge('flag'))
    m.block([-.064,1.419,-.198],[.06,.018,.006],3,'id',radius=.001)
    if not m.lod:
        m.panel(np.array([-.066,1.392,-.201]),-.064*X,.02*Y,3,'decal',uv=badge('serial'))
    # Pleated ammunition pouches follow a shallow arc across the chest.
    for i in [-1.5,-.5,.5,1.5]:
        x = .073*i
        p = np.array([x,1.245,-.209+.011*i*i])
        basis = rot(0,pi-.171*i)
        pouch(m,p,[.072,.173,.081],3,basis,'pad','rig')
        if not m.lod:
            m.block(p + basis@[0,.062,.05],[.027,.049,.006],3,'strap',basis=basis,radius=.002)
            m.block(p + basis@[0,.022,.048],[.014,.016,.008],3,'dark',basis=basis,radius=.003)


def build_kit(m):
    m.outfit = 'kit'
    n = [22,12,7][m.lod]
    rows = [(1.105,.166,.127),(1.14,.189,.154),(1.231,.197,.157),
            (1.36,.206,.155),(1.421,.188,.142),(1.462,.142,.13)]
    if m.lod == 2:
        rows = rows[::2]
    m.loft([0,0,0],rows,3,'harness',sides=n,power=.8)
    if m.lod == 2:
        m.loft([0,1.304,.178],[(-.2,.141,.073),(.01,.157,.092),(.182,.129,.066)],
               3,'rig',sides=6,power=.57)
        m.panel(np.array([0,1.35,.275]),.116*X,.034*Y,3,'id')
        return
    for side in [-1,1]:
        shoulders(m,side)
        if not m.lod:
            for y in [1.188,1.243,1.302]:
                m.block([.191*side,y,.003],[.022,.031,.16],3,'strap',radius=.005)
    front(m)
    back(m)
    belt(m)

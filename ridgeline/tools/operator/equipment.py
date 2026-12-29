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
    track = np.array([[.119,1.371,-.17],[.119,1.457,-.16],[.124,1.52,-.114],
                      [.129,1.554,-.074],[.131,1.571,-.021],[.131,1.562,.041],
                      [.127,1.521,.105],[.12,1.462,.132],[.117,1.389,.156]])
    track[:,0] *= side
    if m.lod == 2:
        # Keep the same arch between the two plates in the shadow mesh.
        arc = track[1::2].copy()
        arc[:,1] -= .01
        arc[:,2] *= .88
        m.grid(np.stack((arc-.035*X,arc+.035*X),axis=1),3,'rig')
        return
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
    anchor = np.array([0,1.049,0.])
    n = 24 if not m.lod else 12
    m.loft(anchor, [(-.033,.175,.13),(-.027,.181,.135),(.026,.18,.134),(.031,.176,.129)],
           0,'dark',sides=n,caps=False)
    m.loft(anchor,[(-.019,.184,.138),(.018,.183,.137)],0,'harness',sides=n,caps=False)
    m.block([0,1.049,-.141],[.074,.047,.015],0,'iron',0x54574c)
    m.block([0,1.049,-.15],[.049,.033,.007],0,'rubber')
    if not m.lod:
        for x in [-.068,.068]:
            m.block([x,1.049,-.129],[.018,.053,.014],0,'strap',basis=rot(0,-x*4,0))
        for i in range(3):
            m.block([0,1.04+i*.009,-.155],[.03,.003,.003],0,'iron',radius=0)


def back(m):
    # Hydration carrier follows the thoracic plate. Each webbing run is
    # tensioned against the pack, with small bartacks between the loops.
    center = np.array([.01,1.35,.193])
    sections = [(-.21,.069,.044),(-.186,.083,.066),(-.101,.088,.072),
                (.093,.088,.068),(.166,.082,.059),(.195,.069,.044)]
    m.loft(center, sections,3,'rig',basis=I,sides=14 if not m.lod else 8,power=.57)
    m.block(center+[0,0,.057],[.142,.347,.035],3,'harness',radius=.016)
    for i in range(6 if not m.lod else 3):
        h = center[1]-.146 + i*(.046 if not m.lod else .092)
        m.block([.01,h,.267],[.14,.025,.011],3,'strap',radius=.002)
        if m.lod:
            continue
        for x in [-.044,-.017,.01,.037,.064]:
            m.panel(np.array([x,h,.2735]),.0025*X,.024*Y,3,'seam')
    m.block(center+[0,.151,.073],[.149,.041,.013],3,'dark')
    m.panel(center+[0,.151,.08],.14*X,.026*Y,3,'decal',uv=badge('name'))
    # IFF strip below the tape, visible to the other players at a glance.
    m.block(center+[0,.116,.076],[.09,.012,.008],3,'id',radius=.001)
    if not m.lod:
        for x in [-.061,.081]:
            seam = [[x,1.18,.24],[x,1.23,.25],[x,1.41,.248],[x,1.493,.231],[x,1.524,.214]]
            m.pipe(seam,.0041,3,'rim',sides=5)
        m.pipe([[-.035,1.517,.23],[-.023,1.562,.19],[.043,1.562,.19],[.055,1.517,.23]],
               .008,3,'strap',sides=7)
    # Pack the bulk above the narrow belt so the entire load follows the
    # ribcage. The low transverse first aid pocket caps the hydration bag.
    for s in [-1,1]:
        pouch(m,np.array([.186*s,1.211,.016]),[.122,.139,.069],3,rot(0,s*1.48),'pad')
    pouch(m,np.array([.145,1.246,.16]),[.109,.145,.096],3,rot(0,.55))
    pouch(m,np.array([.0,1.116,.166]),[.272,.097,.089],3,I,'harness','rig')
    m.panel(np.array([.075,1.107,.214]),.043*X,.043*Y,3,'decal',uv=badge('aid'))
    # Radio, short whip, push-to-talk switch and the cable over the yoke.
    radio = np.array([-.131,1.369,.174])
    m.block(radio,[.09,.23,.093],3,'dark',radius=.015)
    m.block(radio+[0,-.036,.009],[.105,.174,.111],3,'pad',radius=.013)
    m.block(radio+[0,.01,.063],[.105,.038,.009],3,'strap',radius=.003)
    m.block(radio+[0,.095,.046],[.069,.023,.008],3,'rubber')
    m.pipe([[-.15,1.462,.184],[-.151,1.524,.185],[-.154,1.674,.192]],
           [.01,.006,.004],3,'rubber',sides=7)
    if not m.lod:
        m.pipe([[-.154,1.668,.192],[-.154,1.682,.192]],.005,3,'gun')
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
    p = [(-.21,.146,.035),(-.166,.169,.049),(-.02,.171,.056),
         (.085,.156,.056),(.166,.123,.04),(.194,.102,.021)]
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
        x = .076*i
        p = np.array([x,1.228,-.209+.011*i*i])
        basis = rot(0,pi-.171*i)
        pouch(m,p,[.075,.19,.081],3,basis,'pad','rig')
        if not m.lod:
            m.block(p + basis@[0,.062,.05],[.027,.049,.006],3,'strap',basis=basis,radius=.002)
            m.block(p + basis@[0,.022,.048],[.014,.016,.008],3,'dark',basis=basis,radius=.003)


def build_kit(m):
    m.outfit = 'kit'
    n = [22,12,7][m.lod]
    rows = [(1.082,.164,.124),(1.135,.184,.15),(1.231,.199,.157),
            (1.36,.205,.155),(1.428,.189,.142),(1.479,.149,.122)]
    if m.lod == 2:
        rows = rows[::2]
    m.loft([0,0,0],rows,3,'harness',sides=n,power=.8)
    for side in [-1,1]:
        shoulders(m,side)
        if not m.lod:
            for y in [1.266,1.31,1.354]:
                m.block([.191*side,y,.003],[.022,.031,.16],3,'strap',radius=.005)
    if m.lod == 2:
        m.loft([0,1.307,-.12],[(-.195,.135,.088),(-.06,.158,.112),(.18,.104,.048)],
               3,'rig',sides=6,power=.48)
        m.loft([0,1.33,.178],[(-.26,.136,.067),(.01,.151,.092),(.206,.112,.062)],
               3,'rig',sides=6,power=.57)
        m.panel(np.array([0,1.386,.275]),.116*X,.034*Y,3,'id')
        m.loft([0,1.049,0],[(-.032,.185,.139),(.031,.184,.138)],0,'harness',sides=8,caps=False)
        return
    front(m)
    back(m)
    belt(m)

"""Rigid gear used in the GLB clips and by the live field controller."""

from math import pi

import numpy as np

from mesh import Z, rot


def sheath(m, full):
    # Lay the scabbard along the outer cargo pocket on the right thigh.
    c = np.array([.265,.733,.01])
    basis = rot(-.045,0,.088)
    def at(x,y,z):
        return c+basis@[x,y,z]
    m.loft(c,[(-.097,.012,.015),(-.079,.019,.029),(.062,.021,.034),(.082,.02,.034)],
           0,'harness',0x363f31,basis,10,.47)
    m.block(at(0,.081,0),[.051,.021,.076],0,'rubber',basis=basis,radius=.005)
    for d in [-.034,.056]:
        m.block(at(-.008,d,0),[.074,.026,.084],0,'strap',0x50583e,basis=basis,radius=.005)
        m.block(at(.029,d,.012),[.008,.021,.025],0,'dark',basis=basis,radius=.0015)
    for h in [-.061,.014]:
        m.pipe([at(.016,h,0),at(.022,h,0)],.005,0,'rail',sides=7)
    if full:
        m.block(at(0,.095,0),[.03,.011,.08],0,'gun',basis=basis)
        m.loft(at(0,.15,0),[(-.055,.017,.021),(-.014,.018,.019),(.05,.016,.018),
                             (.067,.019,.022)],0,'rubber',0x32382e,basis,9,.74)
        for i in range(4):
            m.loft(at(0,.111+.024*i,0),[(0,.0183,.021),(.005,.0185,.021)],0,
                   'rubber',0x1c211c,basis,9,caps=False)
        m.block(at(0,.217,0),[.034,.009,.042],0,'iron',basis=basis)


def blade(m):
    m.loft([0,0,0],[(-.069,.02,.018),(-.051,.017,.014),(.012,.019,.016),
                    (.058,.016,.015)],0,'rubber',0x303328,sides=10)
    m.block([0,.056,0],[.081,.011,.027],0,'rail')
    # The double bevel shares the tip, with independent edge normals.
    for s in [-1,1]:
        z = .004*s
        points = [[-.017,.061,0],[.004,.061,z],[.004,.21,z],[-.017,.182,0],
                  [.009,.247,0],[.017,.061,0],[.017,.209,0]]
        for col,faces in [(0xb8bdb4,[[0,1,2],[0,2,3],[3,2,4]]),
                          (0x5a6464,[[1,5,6],[1,6,2],[2,6,4]])]:
            sub = np.array(faces)
            ids,remap = np.unique(sub.ravel(),return_inverse=True)
            m.add(np.array(points)[ids],remap.reshape(-1,3)[:,::s],0,'metal',col)


def sling(m):
    m.block([0,0,0],[.036,1,.009],0,'harness',0x383c2e,radius=0)
    for side in [-1,1]:
        m.block([side*.016,0,0],[.003,1,.01],0,'strap',radius=0)
    for h in [-.38,-.29]:
        m.block([0,h,0],[.042,.046,.013],0,'gun',radius=.002)


def binoculars(m):
    # The rubber eyecups sit at +Z, objective lenses look down -Z.
    mount = rot(pi/2,0,0)
    for side in [-1,1]:
        c = np.array([side*.037,0,0])
        m.loft(c,[(-.068,.038,.038),(-.036,.039,.038),(.013,.036,.035),
                  (.044,.027,.028)],0,'harness',0x383f31,mount,14)
        m.loft(c,[(-.078,.04,.04),(-.062,.04,.04),(-.058,.038,.038)],
               0,'rubber',0x1e231e,mount,14)
        m.loft(c,[(.036,.027,.027),(.056,.026,.026),(.062,.029,.029)],
               0,'rubber',0x1b221e,mount,12)
        for j in range(3):
            z = .016+j*.006
            r = .035-j*.0014
            m.loft(c,[(z,r,r),(z+.003,r,r)],0,'rubber',0x222721,mount,12,caps=False)
        m.loft(c,[(-.081,.012,.012),(-.08,.029,.029),(-.078,.034,.034)],
               0,'lens',0x254749,mount,16)
        m.pipe([c+Z*.061,c+Z*.063],.021,0,'lens',0x1b383c,sides=12)
    m.block([0,0,0],[.067,.047,.077],0,'harness',radius=.009)
    m.pipe([[0,.012,.01],[0,.032,.01]],.016,0,'gun',sides=12)


GEAR = {'stowed':lambda m:sheath(m,True), 'empty':lambda m:sheath(m,False),
        'blade':blade,'sling':sling,'binoculars':binoculars}

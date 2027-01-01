"""Four authored neighbourhoods around 00amza's original centre. All units in metres."""
import base64
from collections import defaultdict
from math import ceil, cos, floor, hypot, pi, sin
import json
import random
import struct
import zlib

import numpy as np

# Individual swatches on the model's material sheets, coordinates from the top left.
tin = (1, .015, .79, .456, .965)
board = (1, .016, .017, .46, .397)
plaster = (1, .025, .24, .446, .41)
beam = (3, .846, .04, .94, .9)
stripe = (0, .02, .003, .975, .032)
enamel = (0, .355, .014, .399, .029)
grate = (3, .025, .022, .77, .248)
cobble = (4,)
mud = (2,)
water = (6,)
cloth = (7, .03, .063, .94, .957)
blue = (0, .009, .18, .24, .39)
red = (0, .417, .18, .508, .31)
cream, grey, iron, white = 0xffedc2, 0xabb0b5, 0x4b545f, 0xffffff
saffron, coral, jade, azure = 0xffb338, 0xe56942, 0x68c688, 0x60bbef
rng = random.Random(8234)
pick = rng.choice
batches = defaultdict(list)
# The plan keeps the original chart colours for overhead navigation.
# Export the muted material tints once, preserving all geometry indices.
material_tints = {
    0xffedc2:0xf1e4c5, 0x71999e:0x7293a2, 0xe56942:0xbd7258, 0x60bbef:0x72b1de,
    0x68c688:0x71b9a2, 0xffb338:0xdbaf6b, 0xff5741:0xcd6455, 0x589399:0x608c9c,
    0x47739d:0x4d7093, 0x86b8cb:0x89b0c9, 0x4fbaaa:0x66abaf, 0xdf9965:0xc19a7c,
    0xffd582:0xe8cfa0, 0xb37b72:0xa07e77, 0xdf7953:0xbb7f67, 0xe5af59:0xcbab7c,
    0xe58561:0xc18b75, 0xa7bd6a:0x92a567, 0x57a392:0x64989a, 0xa6bc58:0x8a9f59,
    0x8daa50:0x789152, 0x599455:0x578252, 0x4a7c60:0x4b7870,
}
palette = [white]
walls, plan = [], []


def face(points, mat=tin, color=white, uv=None, faces=None):
    p = np.array(points, dtype=float)
    if uv is None:
        if len(mat) == 1:
            uv = p[:, [0, 2]] / (5.1 if mat == cobble else 7.7)
        else:
            _, u, v, s, t = mat
            uv = [(u,t),(s,t),(s,v),(u,v)][:len(p)]
    if faces is None:
        faces = [(0,1,2),(2,3,0)] if len(p)==4 else [(0,1,2)]
    if color not in palette:
        palette.append(color)
    span = np.sort(np.ptp(p,axis=0))
    # Small hardware is included in the engine's existing trim batches.
    detail = span[2]<1.62 or span[1]<.24
    k = (bool(detail),*np.floor(p.mean(0)[[0,2]]/10).astype(int),mat[0],palette.index(color))
    batches[k].append((p,uv,faces))


def line(x,z,u,v,b,t,mat=board,color=white):
    face([(x,b,z),(u,b,v),(u,t,v),(x,t,z)],mat,color)
    if b < 1.53 and t > .33:
        walls.append([min(x,u),min(z,v),max(x,u),max(z,v)])


def pad(x,z,w,d,y,mat=cobble,c=white,rise=0):
    face([(x,y,z),(x+w,y,z),(x+w,y+rise,z+d),(x,y+rise,z+d)],mat,c)


def block(x,z,w,d,b,t,mat=beam,c=white):
    if b < 1.53 and t > .33:
        walls.append([x,z,x+w,z+d])
    for a,h,i,j in [(x,z,x+w,z),(x+w,z,x+w,z+d),(x+w,z+d,x,z+d),(x,z+d,x,z)]:
        face([(a,b,h),(i,b,j),(i,t,j),(a,t,h)],mat,c)
    pad(x,z,w,d,t,mat,c)
    if b>.05:
        pad(x,z,w,d,b,mat,c)


def drum(x,z,b,t,r,s,mat,c,n=12):
    for j in range(n):
        a,d=j*2*pi/n,(j+1)*2*pi/n
        p=(x+r*cos(a),b,z+r*sin(a))
        q=(x+r*cos(d),b,z+r*sin(d))
        u=(x+s*cos(d),t,z+s*sin(d))
        v=(x+s*cos(a),t,z+s*sin(a))
        face([p,q,u,v],mat,c)
        if s:
            face([u,v,(x,t,z)],mat,c)
        if b>1.6:
            face([p,q,(x,b,z)],mat,c)
    if b<1.53:
        for j in range(-4,4):
            half=r*(1-((j+.5)/4)**2)**.5
            walls.append([x-half,z+j*r/4,x+half,z+(j+1)*r/4])


def kit(key,x,z,y=0,angle=0):
    # Recompose individual details, never an entire building or street.
    _,layer,verts,_,uv,ix=props[key]
    c,s=cos(angle),sin(angle)
    p=verts-(verts.min(0)+verts.max(0))/2
    p[:,1]-=p[:,1].min()
    p=p @ np.array([[c,0,s],[0,1,0],[-s,0,c]])*.84+[x,y,z]
    face(p,(layer,),white,uv,ix)
    a,b,d=p.min(0)
    i,h,j=p.max(0)
    if b<1.53 and h>.33:
        walls.append([a,d,i,j])


def hut(x,z,w,d,c,mode='home',turn=False):
    # Two through doors plus a window or loading hatch. Door placement,
    # orientation, offset ridge, wall construction and eaves vary independently.
    plan.append([x,z,w,d,c])
    if turn:
        w,d=d,w
    def at(a,b):
        return (x+b,z+a) if turn else (x+a,z+b)
    def wall(a,b,i,j,lo,hi,m,tint):
        line(*at(a,b),*at(i,j),lo,hi,m,tint)
    def floorpad(a,b,i,j,h,m,tint):
        pad(*at(a,b),*((j,i) if turn else (i,j)),h,m,tint)
    hangar=mode=='shed'
    shop=mode=='shop'
    h=pick([4.5,5.4,6]) if hangar else pick([2.81,3.12,3.36,3.65])
    ridge=h+pick([.46,.85,1.44,1.95])
    offset=pick([.28,.5,.66])*w
    mat=pick([board,plaster,tin]) if not hangar else tin
    roof=pick([tin,tin,board])
    trim=pick([cream,grey,iron])
    floorpad(-.19,-.2,w+.38,d+.4,.055,cobble,pick([cream,grey,white]))
    for b,direction in [(0,-1),(d,1)]:
        opening=min(w-1.2,pick([4.2,5.1,6]) if hangar else w*.59 if shop and b==0 else pick([1.65,2,2.45]))
        start=(w-opening)*pick([.2,.5,.8])
        end=start+opening
        top=3.9 if hangar else 2.39
        for a,i in [(0,start),(end,w)]:
            wall(a,b,i,b,.03,h,mat,c)
            wall(a,b+.022*direction,i,b+.022*direction,.04,.48,tin,trim)
        wall(start,b,end,b,top,h,mat,c)
        for a in [start,end]:
            wall(a-.054,b+.04*direction,a+.054,b+.04*direction,.04,top,beam,cream)
        face([(at(0,b)[0],h,at(0,b)[1]),(at(w,b)[0],h,at(w,b)[1]),
              (at(offset,b)[0],ridge,at(offset,b)[1])],tin,trim)
        if b==0 and (shop or hangar or rng.random()<.32):
            reach=2 if shop else 1.2
            floorpad(-.07,-reach,w+.14,reach,top+.13,tin,c)
            wall(-.07,-reach,w+.07,-reach,top,top+.16,stripe if hangar else enamel,white if hangar else c)
            for a in [.09,w-.09]:
                wall(a-.055,-reach+.08,a+.055,-reach+.08,0,top+.13,beam,white)
    for a,i,k in [(0,-.25,offset),(w,w+.25,offset)]:
        left=d*pick([.14,.26,.38])
        right=left+d*.46
        sill=.94 if not shop else .31
        for b,j,lo,hi in [(0,left,.03,h),(right,d,.03,h),(left,right,.03,sill),(left,right,2.27,h)]:
            wall(a,b,a,j,lo,hi,mat,c)
        floorpad(a-.14,left-.1,.28,right-left+.2,sill+.02,board,trim)
        if (int(x+z+a)%3)!=0:
            for b in [left-.52,right+.04]:
                wall(a+(-.06 if a==0 else .06),b,a+(-.06 if a==0 else .06),b+.48,sill,2.27,grate,trim)
        if hangar:
            wall(a+(-.03 if a==0 else .03),0,a+(-.03 if a==0 else .03),d,h-1.2,h-.32,grate,cream)
        for b in [0,d]:
            wall(a-.08,b+(.04 if b else -.04),a+.08,b+(.04 if b else -.04),0,h,beam,grey)
        def roofpoint(j,b,t):
            u,v=at(j,b)
            return (u,t,v)
        face([roofpoint(i,-.4,h-.03),roofpoint(i,d+.4,h-.03),
              roofpoint(k,d+.4,ridge),roofpoint(k,-.4,ridge)],roof,trim)
        wall(i,-.4,i,d+.4,h-.17,h,tin,iron)
    if hangar:
        for j in range(1,4):
            b=d*j/4
            wall(.03,b,w-.03,b,h-.18,h,beam,iron)
            wall(w*.5-.08,b,w*.5+.08,b,h-.18,h+.32,beam,iron)
        for b in [-.07,d+.07]:
            wall(.01,b,w-.01,b,h-.34,h-.045,stripe,cream)
    if rng.random()<.77:
        # Low storage along a solid piece of side wall.
        kit(pick(['box_wood','box','barel']),*at(.72,.85),.055)
    if rng.random()<.5:
        floorpad(offset-.12,-.46,.24,d+.92,ridge+.02,tin,iron)


def flags(a,b,h,n):
    x,z=a
    u,v=b
    for j in range(n):
        def p(t,drop=0):
            return (x+(u-x)*t,h-sin(t*pi)*.8-drop,z+(v-z)*t)
        t=j/n
        f=(j+1)/n
        face([p(t),p(f),p(f,.03),p(t,.03)],beam,iron)
        face([p(t),p(f-.012),p((t+f)*.5,.62)],enamel,pick([saffron,coral,azure,jade,white]))


def streets():
    # The timber perimeter marks the actual end of the map. No interior
    # cordons. Split long surfaces for the scene and projectile tile indices.
    for side in [-1,1]:
        a=side*127.84
        for i in range(-128,128,8):
            for x,z,u,v in [(a,i,a,i+8),(i,a,i+8,a)]:
                line(x,z,u,v,-.1,2.7,board,grey)
                line(x,z,u,v,2.7,2.93,tin,iron)
                line(x,z,u,v,2.93,3.36,grate,iron)
                if i%24==0:
                    block(x-.095,z-.095,.19,.19,0,3.4,beam,white)
    # Different widths, surfaces and bends delineate the destinations.
    for x,z,w,d,c in [(-48,-48,96,5,grey),(-48,44,96,5,cream),(-49,-43,5,87,white),
                      (44,-43,5,87,grey),(-80,-72,7,166,white),(-74,-7,31,8,white),
                      (-42,-74,90,8,cream),(-3,-116,7,73,cream),(49,-5,66,10,grey),
                      (72,-94,8,180,grey),(91,45,9,61,grey),(-72,70,144,6,white),
                      (-6,49,6,21,cream),(31,76,7,42,white),(-80,-99,55,6,cream)]:
        plan.append([x,z,w,d,0])
        for i in range(x,x+w,10):
            for j in range(z,z+d,10):
                pad(i,j,min(x+w-i,10),min(z+d-j,10),.016+(w>d)*.008,cobble,c)


def west():
    # Tidal inlet, trawlers, cross-piers and a striped beacon.
    for z in range(-75,75,10):
        pad(-119,z,32,10,-.55,water,0x71999e)
    for z,x,w,d in [(-55,-121,39,3),(-23,-112,29,4),(8,-123,40,5),(37,-105,22,3),(58,-121,39,3)]:
        for i in range(x,x+w,5):
            pad(i,z,min(5,x+w-i),d,.14,board,cream)
            for j in [z+.08,z+d-.18]:
                block(i,j,.19,.19,-1.3,.42,beam)
        plan.append([x,z,w,d,0xc8976e])
        # Slipways on either side join piers to the shallow bottom.
        for j in [z-4,z+d]:
            for u in [-93]+([-115] if x<-114 else []):
                pad(u,j,2.36,4,-1.24 if j<z else .14,board,cream,1.38 if j<z else -1.38)
        for a,b in [(max(-119,x),-115),(-112.64,-93),(-90.64,-86)]:
            if max(x,a)>=b:
                continue
            for side in [z,z+d]:
                line(max(a,x),side,b,side,-1.3,.13,board,grey)
                walls.append([max(a,x),side,b,side])
    for x,z,l,c in [(-99,-43,9,coral),(-109,-17,7,azure),(-103,16,10,jade),(-98,46,8,saffron)]:
        ring=[(-1.6,-l/2),(1.6,-l/2),(1.7,l/4),(0,l/2),(-1.7,l/4)]
        for i,(a,b) in enumerate(ring):
            u,v=ring[i-1]
            face([(x+a*.7,-.69,z+b*.8),(x+u*.7,-.69,z+v*.8),(x+u,.34,z+v),(x+a,.34,z+b)],tin,c)
            face([(x+a,.34,z+b),(x+u,.34,z+v),(x,.34,z)],board,cream)
        block(x-.98,z-l*.4,1.96,1.7,.34,1.62,plaster,white)
        block(x-.105,z,.21,.21,.34,l*.91,beam)
        face([(x,.99,z+.13),(x,.99,z+l*.39),(x,l*.83,z+.13)],enamel,c)
    # Changed profile, lantern glazing and an external gallery.
    for i in range(6):
        drum(-104,-80,i*3,(i+1)*3,4-i*.38,4-(i+1)*.38,tin,white if i%2==0 else 0xff5741)
    drum(-104,-80,18,18.4,3.3,3.3,tin,iron)
    drum(-104,-80,18.4,21,1.58,1.58,enamel,saffron)
    drum(-104,-80,21,23,2.4,0,tin,iron)
    for i in range(12):
        a,b=i*pi/6,(i+1)*pi/6
        def edge(t,y,r):
            return (-104+r*cos(t),y,-80+r*sin(t))
        face([edge(a,18.4,1.63),edge(a+.08,18.4,1.63),edge(a+.08,21,1.63),edge(a,21,1.63)],tin,iron)
        face([edge(a,19.34,3.24),edge(b,19.34,3.24),edge(b,19.44,3.24),edge(a,19.44,3.24)],tin,iron)
        face([edge(a,18.4,3.24),edge(a+.035,18.4,3.24),edge(a+.035,19.34,3.24),edge(a,19.34,3.24)],tin,iron)
    plan.append([-108,-84,8,8,coral])
    for i,(x,z,w,d) in enumerate([
        (-122,-118,19,9),(-98,-116,10,18),(-118,-100,11,8),(-98,-90,12,12),(-81,-119,14,13),
        (-85,-90,11,10),(-71,-86,15,12),(-68,-68,11,15),(-59,-116,14,12),
        (-87,-48,6,10),(-70,-48,10,7),(-56,-46,6,14),(-68,-34,14,8),(-86,-34,5,9),
        (-71,-21,9,12),(-58,-22,7,9),(-88,-16,6,18),(-67,5,13,7),(-69,16,7,14),
        (-58,19,7,18),(-88,19,6,11),(-84,43,8,11),(-71,40,12,12),(-68,56,16,9),
        (-113,76,20,9),(-88,74,11,11),(-121,92,11,23),(-104,97,15,8),(-94,109,9,12)]):
        hut(x,z,w,d,pick([azure,0x589399,0x47739d,cream,0x86b8cb]),'shed' if w>=17 else 'home' if i%3 else 'shop',d>w)
    for z in [-60,-19,4,32,60]:
        kit('barel',-82,z)
        kit('box',-83,z+.52)
    flags((-87,-12),(-62,-20),5,19)


def north():
    # An octagonal roofed well, a clock on four open piers and stalls
    # beneath overlapping sun sails. A diagonal aisle leads into the square.
    pad(-41,-116,94,65,.011,mud)
    for x in [-4,4]:
        for z in [-89,-81]:
            block(x-.48,z-.48,.96,.96,0,10,plaster,cream)
    block(-4.8,-89.8,9.6,9.6,7.8,8.54,tin,coral)
    block(-3.76,-88.76,7.52,7.52,8.54,14,plaster,saffron)
    for side in [-1,1]:
        for axis in [0,1]:
            def clock(u,v,t=3.81):
                return (side*t,11.21+v,-85+u) if axis else (u,11.21+v,-85+side*t)
            for i in range(12):
                a,b=i*pi/6,(i+1)*pi/6
                face([clock(0,0),clock(2*cos(a),2*sin(a)),clock(2*cos(b),2*sin(b))],enamel,cream)
                face([clock(1.5*cos(a),1.5*sin(a),3.83),clock(1.88*cos(a-.06),1.88*sin(a-.06),3.83),
                      clock(1.88*cos(a+.06),1.88*sin(a+.06),3.83)],enamel,iron)
            for a in [.69,2.58]:
                face([clock(-.12,0,3.86),clock(.09,-.16,3.86),clock(1.52*cos(a),1.52*sin(a),3.86)],enamel,iron)
    drum(0,-85,14,18.7,6.34,0,board,0x4fbaaa,8)
    plan.append([-4,-89,8,8,saffron])
    for j in range(4):
        for i in range(4):
            x=-34+i*6+j*1.25 if i<2 else 1+i*7-j*1.28
            z=-60-j*10
            w=pick([3.7,4,4.5])
            c=pick([coral,azure,jade,saffron,cream])
            pad(x,z,w,4.2,3.15,cloth,c,.48)
            line(x,z,x+w,z,2.8,3.15,enamel,c)
            for k in [0,w-.085]:
                block(x+k,z+.08,.085,.085,0,3.2,beam)
                block(x+k,z+4,.085,.085,0,3.65,beam)
            block(x+.21,z+.5,w-.42,.85,0,.84,board,cream)
            if (i+j)%3:
                kit('box_wood',x+.98,z+.9,.84)
            plan.append([x,z,w,4,c])
    for j in range(4):
        flags((-34+j,-60-j*10),(31-j,-58-j*10),5.6+(j%2)*.6,46)
    for i,(x,z,w,d) in enumerate([
        (-39,-121,14,12),(-21,-118,13,8),(-4,-120,12,15),(14,-119,21,9),(41,-120,8,17),
        (-39,-104,23,8),(11,-104,17,9),(33,-98,13,13),(-51,-90,11,16),
        (-52,-69,10,18),(32,-78,14,8),(28,-65,8,12),(39,-62,11,9),
        (-38,-54,13,5),(12,-55,11,6),(-23,-44,7,8),(12,-42,10,8),
        (-37,-33,7,18),(27,-41,11,9),(34,-26,8,6)]):
        hut(x,z,w,d,pick([saffron,coral,cream,0xdf9965,0xffd582]),'shop' if i%4 else 'home',d>w)
    for x,z in [(-10,-61),(32,-109),(-44,-97)]:
        drum(x,z,0,.79,2.26,2.26,cobble,grey)
        drum(x,z,.79,.87,2,2,cloth,azure)
        drum(x,z,.87,2.2,.32,.32,plaster,cream)
        drum(x,z,2.2,2.5,.34,1.16,tin,cream)


def east():
    # Long north-south sidings, a travelling crane, open-ended freight
    # sheds, an elevated crossing with approaches at both ends.
    for x in [87,98]:
        for z in range(-115,42,8):
            pad(x-2,z,4,8,.029,mud,grey)
            for j in range(8):
                pad(x-1.34,z+j,2.68,.27,.052,board)
            for i in [-.8,.8]:
                block(x+i,z,.13,8,.055,.14,tin,iron)
    for x in [82,104]:
        for z in [-19,-11]:
            block(x,z,.9,.9,0,12,tin,saffron)
            block(x-.32,z-.32,1.53,1.53,.02,1.3,tin,iron)
            line(x,z-.34,x+.9,z-.34,.94,1.25,stripe)
        block(x,z-8,1,9,11.1,12,tin,iron)
    for z in [-19,-11]:
        block(78,z,31,.93,12,13.4,tin,saffron)
        for i in range(6):
            x=78+i*5
            face([(x,13.4,z),(x+.2,13.4,z),(x+5,15,z),(x+4.8,15,z)],tin,iron)
            face([(x,15,z),(x+.2,15,z),(x+5,13.4,z),(x+4.8,13.4,z)],tin,iron)
        block(78,z,31,.27,14.96,15.28,tin,saffron)
    block(102,-17.6,3.8,4,9,12,plaster,coral)
    block(101.95,-17.65,3.9,4.1,10,11,tin,iron)
    for z in [-17,-13]:
        block(94,z,.083,.083,6,12,beam,iron)
    block(92,-18,4,6,4,6.6,red)
    # Bridge crosses *above* both rail lines with continuous sloping ramps.
    # Leave the service track open under the bridge between its piers.
    for z in [17,21]:
        for x,u,b,t in [(57,69,.06,2.155),(116,125,1.9455,.06)]:
            face([(x,0,z),(u,0,z),(u,t,z),(x,b,z)],board,grey)
            walls.append([x,z,u,z])
    for x,u,base,top in [(57,81,.06,4.25),(81,105,4.25,4.25),(105,125,4.25,.06)]:
        face([(x,base,17),(x,base,21),(u,top,21),(u,top,17)],board,cream)
        for z in [17,21]:
            face([(x,base-.17,z),(u,top-.17,z),(u,top,z),(x,base,z)],tin,coral)
            face([(x,base+1,z),(u,top+1,z),(u,top+1.13,z),(x,base+1.13,z)],tin,saffron)
            for i in range(6):
                k=i/6
                y=base+(top-base)*k
                block(x+(u-x)*k,z,.125,.125,0 if i%3==0 else y,1.12+y,beam,grey)
    plan.append([57,17,68,4,coral])
    # Water tank on a four-legged trestle.
    for x in [60,66]:
        for z in [-49,-43]:
            block(x,z,.49,.49,0,8,beam,iron)
    drum(63,-46,8,8.85,5.9,5.9,tin,iron)
    drum(63,-46,8.85,14,5,5,tin,coral)
    drum(63,-46,14,15.85,5.47,0,board,iron)
    for x,z,w,d in [(57,-121,19,22),(55,-95,11,18),(54,-72,15,19),(55,-38,12,20),
                    (107,-119,14,31),(108,-81,12,12),(105,-63,15,22),(111,-33,10,17),
                    (52,-13,13,6),(54,29,14,17),(106,29,16,13),(54,52,14,26),
                    (103,51,10,14),(76,56,10,18),(106,72,15,20)]:
        hut(x,z,w,d,pick([0xdf7953,0xb37b72,0xa5b5bc,0xe5af59]),'shed',x>100 and d<=22)
    for x,z in [(87,-103),(98,-84),(98,-69),(87,-59),(87,-42),(98,31),(87,40)]:
        block(x-1.6,z-5,3.2,10,.15,.96,board,iron)
        for k in [-4,3]:
            block(x-1.71,z+k,3.42,1.15,.08,.65,tin,iron)
        if z!=-42:
            block(x-1.49,z-4.7,2.98,9.4,.96,3.57,pick([red,blue,tin]))
        else:
            for i in range(4):
                kit('box',x,z+i*1.6,.96)
    for x,z in [(60,11),(103,-5),(76,34),(75,-55),(79,-84),(117,-9),(66,88)]:
        for j in range(rng.randrange(2,6)):
            kit(pick(['barel','box','box_wood']),x+1.4*(j%2),z+1.5*(j//2))


def south():
    # Painted court, open bleachers, leafy plaza and a bandstand.
    pad(-27,80,44,31,.027,cobble,jade)
    plan.append([-27,80,44,31,jade])
    for z in [85,105]:
        pad(-21,z,32,.14,.05,enamel)
    for x in [-21,-5,11]:
        pad(x,85,.14,20,.05,enamel)
    for x in [-21,11]:
        s=1 if x<0 else -1
        pad(x,92,s*6,6,.046,cobble,coral)
        block(x-s*.65,94.86,.26,.26,0,3.4,tin,iron)
        block(x-s*.64,94,.18,2,2.9,4.2,plaster,white)
        drum(x,95,2.98,3.04,.32,.32,enamel,coral,8)
    for j in range(32):
        a,b=j*pi/16,(j+1)*pi/16
        face([(-5+r*cos(t),.052,95+r*sin(t)) for r,t in [(3,a),(3,b),(3.14,b),(3.14,a)]],enamel)
    for k in range(5):
        for x,w in [(-23,10),(-10,14),(7,6)]:
            block(x,107+k*.79,w,.79,0,(k+1)*.29,board,jade if k%2 else cream)
    for x,z,w,d in [(-70,79,13,11),(-53,76,16,9),(-78,99,9,20),(-63,97,21,9),
                    (-64,112,12,10),(-44,111,9,9),(-39,90,7,18),(-30,115,18,7),
                    (4,115,16,6),(23,89,6,19),(26,114,15,7),(47,111,16,11),
                    (71,99,14,21),(77,81,9,10),(93,111,17,11),(113,98,9,18),
                    (-39,58,20,7),(-15,54,6,13),(6,53,11,13),(24,58,19,8),
                    (48,84,11,9)]:
        hut(x,z,w,d,pick([jade,0xa7bd6a,cream,0x57a392,0xe58561]),pick(['home','shop']),d>w)
    drum(52,102,0,.3,7.8,7.8,board,white)
    for j in range(8):
        x,z=52+6.9*cos(j*pi/4),102+6.9*sin(j*pi/4)
        block(x,z,.21,.21,.3,5.36,beam,cream)
    drum(52,102,5.3,9.2,8.4,1,tin,jade,8)
    drum(52,102,9.2,10,1.3,.52,enamel,saffron)
    flags((-39,60),(-10,55),5,21)
    flags((6,54),(35,58),6,21)
    for x,z in [(-42,79),(-27,72),(17,77),(-27,111),(18,110),(41,87),(39,102),(64,103),
                (97,87),(96,103),(-71,95),(-52,101),(-45,54),(-33,83),(23,53),(49,67),(-7,63),
                (-106,89),(-74,-50),(-38,-64),(29,-77),(15,-111),(-25,-108),(-18,-57)]:
        h=rng.uniform(4.5,8.3)
        drum(x,z,0,h,.32,.13,beam,cream,6)
        for i in range(10):
            t=i*2.4
            r=pick([3.5,4.1,4.4])
            c=pick([0x599455,0x8daa50,0xa6bc58,0x4a7c60])
            def p(k,b,y):
                return (x+k*cos(t)-b*sin(t),h+y,z+k*sin(t)+b*cos(t))
            q=p(r/2,0,1)
            for s in [-1,1]:
                edge=p(r/2,s*.63,.51)
                face([p(0,0,0),q,edge],board,c)
                face([q,p(r,0,-1.42+i*.24),edge],board,c)


def outfit():
    # Utility lines follow the curb. Vary the sag and drop the service
    # cables toward the shopfronts. Standard-height contrasting lamp heads.
    for path in [[(-73,-67),(-73,-43),(-73,-19),(-73,2),(-73,20),(-73,44),(-73,66)],
                 [(46,2),(65,2),(81,2),(106,2),(124,2)],
                 [(-42,45),(-21,45),(1,45),(22,45),(42,45)],
                 [(50,-105),(50,-82),(50,-58),(50,-33),(50,-9)],
                 [(-44,-44),(-24,-44),(-6,-44),(11,-44),(32,-44)]]:
        for j,(x,z) in enumerate(path):
            block(x-.11,z-.11,.22,.22,0,6.25,beam)
            block(x-.135,z-.135,.27,.27,.56,.98,stripe)
            block(x-.82,z-.1,1.64,.2,5.67,5.82,beam)
            block(x+.36,z-.2,.54,.4,5.39,5.65,enamel,cream)
            if j:
                u,v=path[j-1]
                for d in [-.42,.42]:
                    def wire(k,l):
                        return (x+(u-x)*k+d,5.85-sin(k*pi)*(1.12+d*.41)+l,z+(v-z)*k+d)
                    for t in range(5):
                        face([wire(t/5,0),wire((t+1)/5,0),wire((t+1)/5,.04),wire(t/5,.04)],beam,iron)
    # Transit sheds, fish racks, loose stacks, and a wooden shade structure
    # under the trees at the upper end of the court.
    for x,z,w,d,c in [(-23,-70,10,9,saffron),(6,-78,6,13,coral),(-11,-91,5,11,jade),
                      (-86,-63,9,6,azure),(-86,31,12,6,cream),(16,78,12,4,coral),
                      (44,71,19,4,jade),(76,-34,7,9,cream)]:
        for u in [x,x+w]:
            for v in [z,z+d]:
                block(u-.075,v-.075,.15,.15,0,4.68,beam,white)
        corners=[(x,4.65,z),(x+w,4.65,z),(x+w,4.65,z+d),(x,4.65,z+d)]
        for i in range(4):
            face([corners[i-1],corners[i],(x+w/2,3.98,z+d/2)],enamel,c)
        if z>70:
            for i in [0,1]:
                block(x+.3+i*w/2,z+.82,w*.4,.61,0,.48,board,cream)
        elif x<0 and z<0:
            kit('box',x+1,z+1)
            kit('box_wood',x+2,z+1.13)
    for x,z in [(-61,-5),(-50,-2),(-68,-39),(-70,32),(-62,37),(-45,18),
                (-52,25),(-40,-1),(25,-31),(34,-14),(-9,-53),(24,-44),
                (44,-31),(66,-6),(114,10),(101,-29),(77,64),(82,86),
                (-31,66),(-24,79),(-36,85),(10,68),(17,60),(41,93)]:
        for i in range(rng.randrange(2,5)):
            kit(pick(['barel','box_wood','box']),x+i%2*1.31,z+i//2*1.31,0,rng.uniform(-.31,.31))
    # Open fruit boxes and striped sunshades along the inner bazaar.
    for i in range(6):
        x=-8 if i%2 else 7
        z=-54-i*4
        c=pick([coral,azure,saffron])
        block(x,z,2.1,1.35,0,.81,board)
        block(x+.98,z+.58,.12,.12,.81,3.31,beam)
        for j in range(8):
            t,u=j*pi/4,(j+1)*pi/4
            face([(x+1+2*cos(t),2.73,z+.66+2*sin(t)),(x+1+2*cos(u),2.73,z+.66+2*sin(u)),
                  (x+1,3.31,z+.66)],enamel,c if j%2 else white)
        for k in range(3):
            block(x+.1+.66*k,z+.14,.55,1.02,.81,1.12,plaster,pick([coral,saffron,jade]))
    for x,z in [(-96,89),(-109,91),(-47,100),(89,103),(115,-39),(-33,-84)]:
        block(x,z,3,3,0,.49,board)
        for j in range(3):
            kit('box_wood',x+.7+j*.85,z+1.33,.49)
        kit('box',x+1.47,z+1.33,1.04)


def build(out,source):
    global props
    props={}
    for key in ['box','box_wood','barel']:
        props[key]=next(p for p in source if p[0].startswith(key+'_') and
                        (key!='box' or not p[0].startswith('box_wood')))
    streets()
    west()
    north()
    east()
    south()
    outfit()
    data=bytearray()
    count=0
    for (detail,_,_,layer,color),parts in batches.items():
        vs,st,ix=[],[],[]
        for p,uv,faces in parts:
            ix.extend(np.asarray(faces)+len(vs))
            st.extend(uv)
            vs.extend(p)
        v=np.array(vs)
        f=np.array(ix)
        triangles=v[f]
        normals=np.cross(triangles[:,1]-triangles[:,0],triangles[:,2]-triangles[:,0])
        normals/=np.maximum(1e-8,np.linalg.norm(normals,axis=1)[:,None])
        n=np.zeros_like(v)
        for j in range(3):
            n[f[:,j]]=normals
        data+=struct.pack('<4H',len(v),f.size,layer,color+(32768 if detail else 0))
        data+=np.rint(v*1000).astype('<i4').tobytes()+np.rint(np.asarray(st)*4096).astype('<i4').tobytes()
        data+=np.rint(n*32767).astype('<i2').tobytes()+f.astype('<u2').tobytes()+bytes(-(len(v)*26+f.size*2)%4)
        count+=len(f)
    result=dict(palette=[material_tints.get(c,c) for c in palette],plan=plan,walls=np.round(walls,3).tolist(),triangles=count,
                geometry=base64.b64encode(zlib.compress(data,9)).decode())
    (out/'districts.json').write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(len(batches),'district parts,',count,'faces,',len(walls),'navigation rectangles')

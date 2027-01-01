"""The outlying wards of Canal Village. Each address is one GLB street module.

The watercourses, through routes, upper walks and named junctions are
authored. Divide the resulting islands into plots *after* reserving these
routes. No whole copy of the original village is placed in the extension.
"""
from collections import Counter, deque
import random

from kit import Kit, BANK, BOARDS, PLANK, TIN, WHITE, rotate

STEP = 5.04
HALF = STEP/2
LEFT, TOP, RIGHT, BOTTOM = -37, -38, 37, 37
DIRS = [(1,0), (0,1), (-1,0), (0,-1)]
# Street address (0,0) has the original six-unit grid's half-tile offset.
def world(i, j):
    return round(STEP*i, 3), round(STEP*j+4.2, 3)


def add(p, direction, length=1):
    dx, dz = DIRS[direction % 4]
    return p[0]+dx*length, p[1]+dz*length


def path(*nodes):
    yield nodes[0]
    for (x,z), (u,v) in zip(nodes, nodes[1:]):
        assert x == u or z == v
        while (x,z) != (u,v):
            x += (x < u)-(x > u)
            z += (z < v)-(z > v)
            yield x, z


# Cut the banks before drawing streets. Branches share the same bed and
# water height, with a retaining face only where the neighbour is dry.
cuts = [
    [(-33,25),(-22,25),(-22,20),(-13,20),(-13,24),(3,24),(3,19),(15,19),
     (15,14),(21,14),(21,18),(28,18),(28,9),(34,9)],
    [(-26,32),(-26,25),(-26,16),(-31,16),(-31,8),(-22,8),(-22,2),
     (-17,2),(-17,-6),(-25,-6),(-25,-16),(-31,-16),(-31,-29)],
    [(9,33),(9,27),(17,27),(17,31),(25,31),(25,26),(31,26)],
    [(-33,-23),(-20,-23),(-20,-18),(-12,-18),(-12,-22),(-5,-22),
     (-5,-16),(8,-16),(8,-21),(14,-21),(14,-27),(24,-27),(24,-20),(32,-20)],
    [(29,-31),(29,-20),(29,-13),(18,-13),(18,-7),(25,-7),(25,1),(14,1),
     (14,8),(20,8),(20,14)],
    [(-25,-33),(-17,-33),(-17,-29),(-9,-29),(-9,-33),(0,-33),(0,-27),(7,-27),(7,-34)],
    [(-17,2),(-12,2),(-12,11),(-18,11),(-18,16)],
    [(-5,24),(-5,31),(-13,31),(-13,34)],
    [(34,-3),(30,-3),(30,3),(25,3),(25,1)],
    [(-4,-11),(-4,-13),(1,-13),(1,-16)],
]

# Two main approaches on each bank, then the side connections. Avoid a
# single firing corridor all the way from the tree line to the old village.
streets = [
    [(0,37),(0,34),(-3,34),(-3,29),(0,29),(0,26),(-2,26),(-2,22),(1,22),
     (1,17),(-3,17),(-3,14),(0,14),(0,9)],
    [(0,35),(5,35),(5,31),(12,31),(12,25),(7,25),(7,17),(4,17),(4,13),(8,13),(8,9)],
    [(-3,32),(-10,32),(-10,27),(-8,27),(-8,22),(-16,22),(-16,18),(-9,18),(-9,14),(-6,14),(-6,9)],
    [(-2,-10),(-2,-14),(-1,-14),(-1,-19),(4,-19),(4,-24),(2,-24),(2,-29),
     (4,-29),(4,-35),(2,-35),(2,-38)],
    [(5,-10),(5,-13),(10,-13),(10,-18),(15,-18),(15,-23),(10,-23),(10,-31),(4,-31)],
    [(-6,-10),(-6,-14),(-9,-14),(-9,-20),(-3,-20),(-3,-26),(-12,-26),(-12,-31),(-6,-31),(-6,-36),(2,-36)],
    [(9,-2),(12,-2),(12,-6),(20,-6),(20,-10),(23,-10),(23,-16),(28,-16),
     (28,-18),(34,-18),(34,-9),(31,-9),(31,-5),(37,-5)],
    [(9,5),(11,5),(11,3),(19,3),(19,-2),(27,-2),(27,5),(33,5),(33,12),
     (24,12),(24,16),(19,16),(19,10),(11,10),(11,6),(9,6)],
    [(10,-13),(15,-13),(15,-10),(20,-10)],
    [(11,10),(11,22),(21,22),(21,28),(29,28),(29,22),(33,22),(33,12)],
    [(-9,-2),(-15,-2),(-15,-9),(-20,-9),(-20,-14),(-15,-14),(-15,-20),
     (-26,-20),(-26,-25),(-34,-25),(-34,-13),(-28,-13),(-28,-4),(-32,-4),(-32,3),(-37,3)],
    [(-9,5),(-20,5),(-20,0),(-24,0),(-24,4),(-32,4),(-32,3)],
    [(-20,5),(-20,13),(-25,13),(-25,10),(-34,10),(-34,20),(-29,20),
     (-29,28),(-18,28),(-18,24),(-16,24),(-16,22)],
    [(-12,-26),(-22,-26),(-22,-31),(-27,-31),(-27,-25)],
    [(10,-31),(18,-31),(18,-24),(26,-24),(26,-29),(32,-29)],
    [(-25,13),(-25,18),(-20,18),(-20,21),(-16,21)],
    [(-1,-19),(-1,-23),(-3,-23)], [(1,17),(4,17)], [(-3,29),(-8,29)],
]

# Start, direction of ascent, number of level bays. Two ramps per gallery.
galleries = [
    (-5,32,0,4), (-10,16,0,5), (5,15,0,4), (16,20,0,5),
    (-24,10,1,4), (-33,22,0,4), (-14,-10,1,5), (-33,-12,0,5),
    (-18,-27,0,5), (-9,-25,0,4), (6,-14,0,4), (11,-32,0,5),
    (21,-25,1,5), (22,-15,0,4), (12,-9,1,4), (17,5,0,5),
    (32,-1,1,5), (11,29,0,3), (30,16,1,4),
]

# Centre, paint for cloth and metal, local slang on the field map.
quarters = [
    ((-21,23),0xdeb58e,'Ropewalk'), ((2,30),0xc2e1e6,'South Steps'),
    ((22,25),0xce9a86,'Kilns'), ((25,1),0xd4be94,'Tin Row'),
    ((-26,-2),0x8cb2e0,'Blue Bend'), ((-21,-25),0xadc47c,'The Yards'),
    ((0,-26),0xd09790,'Red Cut'), ((22,-25),0x99c9d1,'Dry Docks'),
]


def layout(rng):
    grid = {}
    for z in range(TOP, BOTTOM+1):
        for x in range(LEFT, RIGHT+1):
            # Short spurs thin out among the trees at the corners.
            corner = abs(x)+abs(z) > 61+rng.randrange(5)
            edge = min(x-LEFT, RIGHT-x, z-TOP, BOTTOM-z)
            kind = ' ' if corner or edge < rng.randrange(3) else '?'
            grid[x,z] = 'O' if abs(x) <= 8 and -9 <= z <= 8 else kind
    for cut in cuts:
        for p in path(*cut):
            assert grid[p] != 'O'
            grid[p] = '~'
    for street in streets:
        cells = list(path(*street))
        for i,p in enumerate(cells):
            if grid[p] == '~':
                axis = '-' if cells[i-1][1] == cells[i+1][1] else '|'
                assert cells[i-1][0] == cells[i+1][0] or cells[i-1][1] == cells[i+1][1]
                grid[p] = axis
            else:
                assert grid[p] != 'O'
                grid[p] = '.'
    for x,z,d,n in galleries:
        for i in range(-1,n+3):
            p = add((x,z),d,i)
            assert grid[p] in '?. ', (p,grid[p])
            grid[p] = '.' if i in (-1,n+2) else 'G'
    # Every straight reach has a crossing and a way up from the bed.
    # Leave the elbows open for wading and the intersections clear.
    for p in list(grid):
        if grid[p] != '~':
            continue
        liquid = '~|-<>^v'
        along = [d for d in range(4) if grid.get(add(p,d)) in liquid]
        if len(along) != 2 or along[1]-along[0] != 2:
            continue
        d = 1-along[0]
        if any(grid[add(p,a)] not in '?.' for a in [d, d+2]):
            continue
        near = ''.join(grid.get(add(p,along[0],i),' ') for i in range(-4,5))
        if not set(near).intersection('-|') and rng.random() < .52:
            grid[p] = '-|'[d]
            for a in [d,d+2]:
                grid[add(p,a)] = '.'
        elif not set(near).intersection('>v<^'):
            a = rng.choice([d,d+2])
            grid[p] = '>v<^'[a]
            grid[add(p,a)] = '.'
    # Divide the islands with short lanes, favouring a turn or a through
    # connection over parallel streets. Never consume a bridge landing.
    plots = [p for p,t in grid.items() if t == '?']
    rng.shuffle(plots)
    for start in plots:
        if grid[start] != '?' or any(grid.get(add(start,d)) in ('.','G') for d in range(4)):
            continue
        if rng.random() < .41:
            continue
        d = rng.randrange(4)
        for direction in [d, d+2]:
            p = start
            for i in range(rng.randrange(3,8)):
                if i and grid.get(p) != '?':
                    break
                contacts = [a for a in range(4) if grid.get(add(p,a)) in ('.','G')]
                if i and len(contacts) >= 2:
                    break
                grid[p] = '.'
                if i > 1 and rng.random() < .33:
                    direction += rng.choice([-1,1])
                p = add(p, direction)
    join_lanes(grid)
    return grid


def join_lanes(grid):
    # Start at the forest, follow legal bridge axes, and punch the shortest
    # gap to each isolated back street. Cross an upper walk underneath or go
    # around its ramps. The result remains connected without entering a hut.
    def neighbors(p):
        for d in range(4):
            q = add(p,d)
            if q not in grid:
                continue
            if any(grid[cell] in '-|' and grid[cell] != '-|'[d%2] for cell in (p,q)):
                continue
            yield q
    network = {p for p,k in grid.items() if k in ' O'}
    queue = deque(sorted(network))
    while queue:
        p = queue.popleft()
        for q in neighbors(p):
            if q not in network and grid[q] in '.-|':
                network.add(q)
                queue.append(q)
    for start,kind in grid.items():
        if start in network or kind != '.':
            continue
        queue = deque([start])
        parents = {start:None}
        while queue:
            p = queue.popleft()
            if p in network:
                while p is not None:
                    network.add(p)
                    if grid[p] == '?':
                        grid[p] = '.'
                    p = parents[p]
                break
            for q in neighbors(p):
                if q in parents or grid[q] not in ' O.?-|':
                    continue
                parents[q] = p
                if grid[q] == '?':
                    queue.append(q)
                else:
                    queue.appendleft(q)


def nearest(p):
    return min(quarters, key=lambda q:(q[0][0]-p[0])**2+(q[0][1]-p[1])**2)


def sheet(a,b,c,d,h,material=BOARDS,rise=0):
    return ((a,h,b),(a,h,d),(c,h+rise,d),(c,h+rise,b)), material


def panel(x,z,u,v,lo,hi,material=PLANK):
    return ((x,lo,z),(u,lo,v),(u,hi,v),(x,hi,z)), material


def groundwork(kit, g, p, rng):
    x,z = world(*p)
    kind = g[p]
    if kind == 'O' or kind == ' ':
        return
    liquid = '~|-<>^v'
    if kind not in liquid:
        # Paved fronts and dirt courts use the original repeating sheets.
        paved = kind != '.' or (p[0]+p[1])%7 == 1 or rng.random() < .28
        kit.put(24 if paved else 391,x,z,turn=rng.randrange(4),nav=False)
        for d in range(4):
            if g.get(add(p,d),' ') == ' ':
                kit.put(panel(HALF,-HALF,HALF,HALF,-.24,0,BANK),x,z,turn=d,nav=False)
        return
    kit.put(sheet(-HALF,-HALF,HALF,HALF,-1.68,(2,0,0,1,1)),x,z,nav=False)
    kit.put(sheet(-HALF,-HALF,HALF,HALF,-1.32,(6,0,0,1,1)),x,z,nav=False)
    for d in range(4):
        if g.get(add(p,d),' ') not in liquid:
            kit.put(panel(HALF,-HALF,HALF,HALF,-1.68,0,BANK),x,z,turn=d,nav=False)
    if kind in '-|':
        # Keep a solid bearer below the irregular original planks. The
        # bridge has headroom to go under it crouched as well as over.
        d = '-|'.index(kind)+2*rng.randrange(2)
        kit.put(sheet(-HALF,-1.53,HALF,1.53,-.057),x,z,turn=d,nav=False)
        kit.put(28,x,z,-1.654,turn=d)
    elif kind in '>v<^':
        d = '>v<^'.index(kind)
        kit.put(sheet(-1.86,-1,2.61,1,-1.68,rise=1.72),x,z,turn=d,nav=False)
        for s in (-1,1):
            kit.put((( (-1.86,-1.68,s),(2.61,.04,s),(2.61,-.10,s),(-1.86,-1.82,s) ),PLANK),
                    x,z,turn=d,nav=False)
    elif rng.random() < .16:
        # A tyre or drum in the water by a dry wall, never in a landing.
        bank = next((d for d in range(4) if g[add(p,d)] not in liquid), None)
        if bank is not None:
            u,v = rotate(1.98,-.88,bank)
            kit.put(163,x+u,z+v,-1.68,turn=bank,fine=True,nav=False)


def overpass(kit, start, d, length):
    # The raised street is a second route, not the navigation surface.
    # Posts carry the floor 2.56 m above the lower cross streets. Both
    # ramps fit within their own bay and rise to the exact landing edge.
    tint = nearest(start)[1]
    for j in range(length+2):
        x,z = world(*add(start,d,j))
        if j in (0,length+1):
            turn = d if j == 0 else d+2
            kit.put(sheet(-HALF,-1.09,HALF,1.09,.012,rise=2.548),x,z,turn=turn)
            for s in (-1.09,1.09):
                kit.put((((-HALF,.01,s),(HALF,2.56,s),(HALF,2.36,s),(-HALF,-.19,s)),PLANK),x,z,turn=turn)
            continue
        # An upstairs lean-to at one end, open to the catwalk on two sides.
        house = j == 1 or j == length-1
        width = 2.36 if house else 1.09
        kit.put(sheet(-HALF,-width,HALF,width,2.56),x,z,turn=d)
        for side in [-width,width]:
            kit.put(panel(-HALF,side,HALF,side,2.36,2.56),x,z,turn=d)
            for a in [-2.36,2.36]:
                kit.put(panel(a-.09,side,a+.09,side,0,2.5),x,z,turn=d)
                kit.put(panel(a,side-.09,a,side+.09,0,2.5),x,z,turn=d)
            if not house:
                # Broken waist rails allow a drop into the adjacent lane.
                kit.put(panel(-2.42,side,.86,side,2.55,3.37,TIN),x,z,turn=d,tint=tint)
        if house:
            kit.put(52,x,z,2.56,turn=d,scale=(.94,.89,.95),nav=False)
            for side in [-2.23,2.23]:
                kit.put(panel(-2.38,side,2.38,side,2.56,3.55,TIN),x,z,turn=d,tint=tint)
                kit.put(panel(-2.38,side,2.38,side,4.47,5.31),x,z,turn=d)
            u,v = rotate(-.66,1.61,d)
            kit.put(10,x+u,z+v,2.56,turn=d,fine=True,nav=False)


def plots(kit, g, rng):
    # Infill the parts of the old, unbuilt backdrop wider than two houses.
    # They sit on the core's own ground. Reserve the canal and gate axes.
    for i,j in [(-8,-7),(-8,-6),(-8,-4),(-7,-8),(-7,-7),(-6,-6),(-6,-5),
                (-5,-9),(-5,-8),(2,-8),(3,-8),(5,-9),(5,-8),(5,-6),(6,-6),
                (7,-8),(7,-5),(8,-6),(8,-3),(7,-3),(6,6),(7,6),(5,7),(5,8)]:
        g[i,j] = '?'
    vacant = [p for p,t in g.items() if t == '?']
    rng.shuffle(vacant)
    # Halls need exits on at least two sides and room for all four
    # threshold aprons. They get the actual loft and timber trusses.
    for x,z in vacant:
        if g[x,z] != '?' or rng.random() > .58:
            continue
        for d in rng.sample([0,1],2):
            w,h = (3,2) if d else (2,3)
            area = [(x+i,z+j) for i in range(w) for j in range(h)]
            if not all(g.get(p) == '?' for p in area):
                continue
            entries = [((x-1,z),(x+w,z+h-1),(x+w-1,z-1),(x,z+h)),
                       ((x-1,z+h-1),(x+w,z),(x,z-1),(x+w-1,z+h))][d]
            if sum(g.get(p) == '.' for p in entries)<2 or any(g.get(p) in ('~','G') for p in entries):
                continue
            for p in entries:
                if g.get(p) == '?':
                    g[p] = '.'
            for p in area:
                g[p] = 'H'
            a,b = world(x+(w-1)/2,z+(h-1)/2)
            color = rng.choice([WHITE,0xf2e4d1,0xc5d3de,nearest((x,z))[1]])
            kit.put(355,a,b,turn=d,scale=(.876,1,.921),tint=color)
            kit.put(356,a,b,3.41,turn=d,scale=(.876,1,.921),fine=True,nav=False)
            for side in (-1,1):
                u,v = rotate(-2.9*side,.7*side,d)
                kit.put(20,a+u,b+v,turn=d)
            break
    # Pair adjoining parcels. The timber houses have four real openings,
    # wide enough to double back through a building when a lane is watched.
    for p in vacant:
        if g[p] != '?':
            continue
        if rng.random() < .12:
            g[p] = '.'
            continue
        for d in rng.sample(range(4),4):
            q = add(p,d+1)
            if g.get(q) != '?':
                continue
            g[p] = g[q] = 'T'
            a,b = world((p[0]+q[0])/2,(p[1]+q[1])/2)
            color = rng.choice([WHITE,WHITE,0xdce4c6,0xeddacc,nearest(p)[1]])
            width = rng.choice([.77,.91,.95])
            height = rng.choice([.96,1.,1.17,1.31])
            doors = ((0,-2.52,-2.55,1.13,2.39), (0,2.52,2.6,1.13,2.39),
                     (2,5.04,.09,1.21,2.39), (2,-5.04,-.65,1.24,2.39))
            kit.put(209,a,b,turn=d,scale=(width,height,.968),doors=doors,tint=color)
            if rng.random() < .6:
                u,v = rotate(-2.52*width-.1,2.2,d)
                kit.put(2,a+u,b+v,1.83*height,turn=d,fine=True,nav=False)
            if rng.random() < .67:
                u,v = rotate(1.13,-.68,d)
                kit.put(rng.choice([10,163,19]),a+u,b+v,turn=d,fine=True)
            break
    for p in vacant:
        if g[p] != '?':
            continue
        # Turn the recessed shopfront towards an actual lane or quay.
        def frontage(d):
            return sum(g.get(add(p,a)) in ('.','G','-','|',' ') for a in (d+2,d+3))
        d = max(rng.sample(range(4),4),key=frontage)
        a,b = world(*p)
        color = rng.choice([WHITE,WHITE,0xf0e2d1,0xd5e8ef,nearest(p)[1]])
        if rng.random() < .19:
            g[p] = 'S'
            kit.put(52,a,b,turn=d,scale=(.96,1,.98))
            kit.put(panel(2.34,-2.4,2.34,2.4,0,1.17,TIN),a,b,turn=d,tint=color)
            u,v = rotate(1.44,-1.26,d)
            kit.put(163,a+u,b+v,turn=d)
            continue
        g[p] = 'h'
        width = rng.choice([.79,.92,.96])
        depth = rng.choice([.79,.89,.93])
        height = rng.choice([.92,1.,1.12,1.24])
        doors = ((0,2.53,1.12,1.,2.6),(2,2.47,-1.22,1.,2.6))
        kit.put(6,a,b,turn=d,scale=(width,height,depth),tint=color,doors=doors)
        if rng.random() < .32:
            u,v = rotate(-1.45,-.83,d)
            kit.put(10,a+u,b+v,.118*height,turn=d,scale=(.88,1,.88),fine=True)


def lanes(kit, g, rng):
    for p,kind in g.items():
        if kind != '.':
            continue
        a,b = world(*p)
        sides = [d for d in range(4) if g.get(add(p,d)) in ('T','h','H','S')]
        color = nearest(p)[1]
        # Dress a single wall, leaving the middle of the alley open and
        # at least a metre at each corner to turn into the next lane.
        if not sides:
            if rng.random() < .48:
                kit.put(52,a,b,turn=rng.randrange(4),scale=(.92,.96,.91))
            continue
        d = rng.choice(sides)
        def prop(index,x,z,y=0,turnOffset=0,**options):
            u,v = rotate(x,z,d)
            kit.put(index,a+u,b+v,y,turn=d+turnOffset,**options)
        choice = rng.random()
        if choice < .15:
            prop(20,1.44,0,scale=(.88,rng.choice([.56,.85,1]),.8))
        elif choice < .41:
            prop(19,1.69,-.59)
            prop(163,1.72,.58)
            if rng.random() < .6:
                prop(10,1.68,-.59,.644,fine=True)
        elif choice < .52:
            prop(12,2.05,0,scale=(1,.89,.64))
        elif choice < .7:
            prop(10,1.62,.49)
        # Never set the free pole of a line or the edge of an awning
        # across a threshold, even if the wall behind the stall is solid.
        if any(g.get(add(p,k),' ') in '~|-<>^vG' for k in range(4)):
            continue
        if choice > .18 and rng.random() < .23:
            # Sagging canvas, originally draped from a frame on the water.
            # A batten and two stakes support the free end, even next to
            # a recessed doorway. Cables run from one pole to the other.
            prop(42,1.43,0,2.37,tint=color,nav=False)
            for end in [-2.49,2.49]:
                prop(panel(2.41,end,2.54,end,0,3.71),0,0)
                prop(panel(.17,end,.3,end,0,3.71),0,0)
                prop(panel(.17,end,2.54,end,3.55,3.7),0,0)
            prop(panel(.23,-2.49,.23,2.49,3.56,3.68),0,0)
        elif choice > .55 and rng.random() < .3:
            prop(161,0,0,-.08,scale=(.456,1,1),fine=True)
            if rng.random() < .64:
                prop(57,1.54,0,3.02,turnOffset=1,fine=True,nav=False)


def build(out, pieces):
    kit = Kit(pieces)
    rng = random.Random(883)
    g = layout(rng)
    for p in g:
        groundwork(kit,g,p,rng)
    for x,z,d,length in galleries:
        overpass(kit,(x,z),d,length)
    plots(kit,g,rng)
    lanes(kit,g,rng)
    rows = [''.join(g[i,j] for i in range(LEFT,RIGHT+1)) for j in range(TOP,BOTTOM+1)]
    print(Counter(g.values()))
    kit.export(out, origin=[-189,-189.84], step=STEP, rows=rows,
               names=[[name,*world(*p)] for p,_,name in quarters])

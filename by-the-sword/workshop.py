"""Run with Blender 4.3 in background from by-the-sword. Coordinates in game metres."""
import bpy
import random
from math import cos, sin, pi
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(72)
rand = random.uniform
groups = {}

def mesh(name, points, faces, tint):
    verts, polys, colors = groups.setdefault(name, ([], [], []))
    offset = len(verts)
    verts.extend((x, -z, y) for x,y,z in points)
    polys.extend(tuple(offset+i for i in face) for face in faces)
    colors.extend([(*tint, 1)] * len(points))

def stone(x,y,z,w,h,d,angle=0,taper=0,shade=1):
    points=[]
    for k in [-1,1]:
        for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]:
            u=i*(w+j*taper)/2+rand(-.012,.012)
            v=j*h/2+rand(-.009,.009)
            points.append((x+u*cos(angle)-v*sin(angle),y+v*cos(angle)+u*sin(angle),z+k*d/2+rand(-.022,.022)))
    b=rand(.53,.98)*shade
    mesh('Gritstone',points,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],(b,b*rand(.78,.97),b*.72))

def course(a,b,y,z,h,d,shade=1):
    while b-a>.08:
        w=rand(.33,.67) if b-a>.91 else b-a
        stone(a+w/2,y,z,w-.009,h-.008,d,shade=shade)
        a+=w

# Quoins and smoke-stained segmental arch. The keystone projects past the ring.
for i in range(3):
    course(-1.34,1.34,.124+i*.245,-3.59,.245,1.52)
for i in range(5):
    for s in [-1,1]:
        stone(1.108*s,.86+.204*i,-3.56,.44,.204,1.47,shade=.85)
    course(-.91,.91,.86+.204*i,-3.95,.204,.34,.25)
for i in range(-6,7):
    a=i*.185
    stone(1.04*sin(a),1.39+1.04*cos(a),-3.51,.19,.46 if not i else .55,1.52 if i else 1.64,-a,.041,.78)
# Recessed spandrels behind the outer rim and blackened throat.
for j in range(4):
    y=1.875+j*.2
    for side in [-1,1]:
        inner=[1.13,.96,.77,.48][j]
        stone(side*(1.31+inner)/2,y,-3.54,1.31-inner,.196,1.4,shade=.64)
    course(-.93,.93,y,-3.98,.205,.31,.16)
for j in range(4):
    w=1.21-.157*j
    course(-w,w,2.694+j*.245,-3.64,.25,1.32-.14*j,.74)
for j in range(6):
    course(-.59,.59,3.66+j*.214,-3.65,.217,.86)
course(-.68,.68,4.95,-3.65,.18,1.04)
# Lower wall and stone plinths
for j in range(5):
    course(-5,-1.33,.113+j*.225,-4.32,.225,.24)
    for s in [-1,1]:
        stone(s*3.38,.113+j*.225,4.27,.53,.225,.42)
for s in [-1,1]:
    for i in range(6):
        stone(s*(.25+.49*(i%3)),.006,-2.55+.48*(i//3),.48,.048,.46,shade=.45)

# Revolved earthenware with rolled lips, and fluted, tied canvas sacks.
def lathe(name,x,y,z,profile,color,n=24,pleats=0):
    pts=[]; faces=[]
    for j,(r,h) in enumerate(profile):
        for i in range(n):
            a=i*2*pi/n
            radius=r*(1+pleats*(.46*sin(7*a+h)+.54*cos(5*a-h)))
            pts.append((x+radius*cos(a)+pleats*h*.6,y+h+r*pleats*sin(3*a),z+radius*sin(a)))
            if j:
                k=j*n+i; l=j*n+(i+1)%n
                faces.append((k-n,k,l,l-n))
    mesh(name,pts,faces,color)

for x,y,z,s in [(4.31,.934,-3.64,.78),(3.67,.934,-3.96,.48),(4.72,1.59,.63,.63),(4.72,1.59,1,.46),(4.71,2.19,1.78,.69)]:
    lathe('Clay',x,y,z,[(r*s,h*s) for r,h in [(.084,0),(.092,.017),(.088,.038),(.15,.14),(.157,.22),(.146,.26),(.082,.33),(.074,.375),(.09,.385),(.089,.41),(.062,.409),(.058,.335),(.125,.23),(.001,.05)]],(.43,.147,.058))
    for h in [.18,.207,.24]:
        lathe('Clay',x,y,z,[(.156*s,h*s),(.16*s,(h+.006)*s),(.155*s,(h+.012)*s)],(.78,.45,.21))
for x,z,s in [(-2.49,-3.27,.9),(-3.08,-3.32,.96),(2.48,-3.29,.85),(-4.52,2.95,1.22)]:
    lathe('Linen',x,0,z,[(r*s,h*s) for r,h in [(.19,0),(.24,.09),(.245,.24),(.212,.43),(.08,.56),(.058,.59),(.103,.67),(.11,.695),(.073,.68),(.001,.57)]],(.61,.43,.24),36,.12)
    for h in [.568,.585,.602]:
        lathe('Linen',x+.04*s,0,z,[(.074*s,h*s),(.085*s,(h+.009)*s),(.073*s,(h+.018)*s)],(.17,.07,.035))

for name,(coords,faces,colors) in groups.items():
    data=bpy.data.meshes.new(name)
    data.from_pydata(coords,[],faces)
    obj=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj
    attr=data.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='POINT')
    for c,v in zip(attr.data,colors):
        c.color=v
    if name=='Gritstone':
        mod=obj.modifiers.new('Chipped arrises','BEVEL')
        mod.width=.024
        mod.segments=1
        bpy.ops.object.modifier_apply(modifier=mod.name)
    uv=data.uv_layers.new()
    for face in data.polygons:
        face.use_smooth=name!='Gritstone'
        axis=max(range(3),key=lambda i:abs(face.normal[i]))
        for i in face.loop_indices:
            p=data.vertices[data.loops[i].vertex_index].co
            uv.data[i].uv=(p[1 if axis==0 else 0]*.78,p[1 if axis==2 else 2]*.78)
bpy.ops.export_scene.gltf(filepath=str(Path.cwd()/'textures/workshop.glb'),export_materials='NONE',export_vertex_color='ACTIVE',export_yup=True)

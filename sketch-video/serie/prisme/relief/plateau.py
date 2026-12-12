"""Blender 4.x. Géométrie, orbites, jeu et projection de la caméra pour Persona."""
import bpy, math, json, os
from pathlib import Path
from mathutils import Vector
from math import sin, cos, radians, pi, exp

OUT=Path(os.getcwd())/'out'
OUT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.resolution_x=1080
sc.render.resolution_y=1920
sc.render.resolution_percentage=100
sc.render.fps=24
sc.frame_start=1
sc.frame_end=144
sc.world=bpy.data.worlds.new("Papier")
sc.world.color=(1,1,1)
def obj(name,data=None,parent=None):
    ob=bpy.data.objects.new(name,data)
    sc.collection.objects.link(ob)
    ob.parent=parent
    if data is None:ob.empty_display_size=17
    return ob
def mat(name,rgb):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*rgb,1)
    return m
bone=mat("Ivoire",(.94,.91,.85))
ink=mat("Graphite",(.06,.055,.059))
yellow=mat("Repère",(.93,.65,.08))
def cv(x,y,z):return Vector((x,-z,-y))
def mesh(name,verts,faces,material,parent=None):
    data=bpy.data.meshes.new(name)
    data.from_pydata([cv(*v) for v in verts],[],faces)
    data.update()
    ob=obj(name,data,parent)
    ob.data.materials.append(material)
    for p in data.polygons:p.use_smooth=True
    return ob
# Hauteur depuis la ligne des yeux, largeur à la tempe, profondeur occipitale,
# avant du visage, relief médian et largeur de l'arête nasale, relief malaire.
rings=[
(-123,1,-9,-8,0,9,0),(-120,24,-39,19,0,9,0),(-113,44,-59,40,0,9,0),
(-103,57,-76,54,0,9,0),(-87,72,-94,69,0,9,0),(-67,81,-103,78,0,10,0),
(-43,85,-106,83,0,10,-1),(-27,85,-107,84,1,11,0),(-18,84,-106,85,2,12,0),
(-12,84,-105,83,3,11,-2),(-5,83,-103,79,6,9,-4),(2,82,-101,78,7,9,-4),
(10,82,-100,79,11,9,-1),(18,82,-98,80,16,10,1),(26,81,-94,81,22,10,2),
(33,80,-91,81,27,11,2),(37,79,-89,80,29,12,2),(41,78,-86,80,26,13,2),
(45,77,-83,80,19,14,1),(49,76,-77,80,8,14,0),(53,76,-70,81,2,10,-1),
(58,75,-62,83,0,10,-1),(63,74,-54,85,1,10,-1),(67,73,-46,87,1,8,-2),
(71,72,-36,85,1,8,-2),(75,71,-28,84,2,9,-2),(79,69,-18,86,1,9,-2),
(84,67,-6,84,1,9,-2),(89,64,5,80,0,9,-1),(95,59,15,80,0,9,0),
(101,52,24,82,0,9,0),(108,43,33,83,0,9,0),(115,32,41,81,0,9,0),
(120,22,48,76,0,9,0),(123,12,54,70,0,9,0),(124,1,61,62,0,9,0)]
def depth(row,a):
    y,w,b,f,n,r,cheek=row
    x=w*sin(a);co=cos(a)
    if co<0:return (x,y,(-b*co if b<0 else -b*co)+(1+co)*max(0,b*.77))
    z0=max(0,b*.77)
    z=z0+(f-z0)*co**.78
    z+=n*exp(-.5*(x/r)**2)+cheek*exp(-.5*((abs(x)-39)/13)**2)
    return (x,y,z)
# Pour une tranche dont l'arrière a dépassé l'axe du cou, refermer la section
# vers le menton. L'anneau conserve sa tangente aux deux tempes.
def surface(row,a):
    x,y,z=depth(row,a)
    if row[2]>0:
        edge=row[2]+(row[3]-row[2])*.27
        if cos(a)<0:z=edge+(edge-row[2])*cos(a)
        else:z+=(edge-row[2]*.77)*(1-cos(a)**.78)
    return x,y,z
N=128
verts=[surface(r,2*pi*i/N) for r in rings for i in range(N)]
faces=[(j*N+i,(j+1)*N+i,(j+1)*N+(i+1)%N,j*N+(i+1)%N) for i in range(N) for j in range(len(rings)-1)]
pivot=obj("01 • Articulation cervicale")
head=mesh("02 • Visage — 36 sections",verts,faces,bone,pivot)
def sphere(name,x,y,z,rx,ry,rz,m,parent):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16)
    o=bpy.context.object
    o.name=name;o.parent=parent;o.location=cv(x,y,z);o.scale=(rx,rz,ry);o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    return o
eyes=[]
for i in [-1,1]:
    sphere("Pavillon",i*81,20,-7,11,30,17,bone,pivot)
    sphere("Globe",i*34,1,61,16,15,16,bone,pivot)
    eyes.append(sphere("Pupille",i*34,1,77,5.6,6,2,ink,pivot))
body=obj("03 • Appui des épaules")
sphere("Cou",0,121,-8,48,102,53,bone,body)
sphere("Blouse",0,402,-16,212,267,102,bone,body)
board=obj("04 • Négatoscope")
mesh("Cliché du 8 octobre",[(-160,-220,0),(160,-220,0),(160,220,0),(-160,220,0)],[(0,3,2,1)],ink,board)
sphere("Repère de lecture",0,0,0,10,10,3,yellow,board)
cam=obj("05 • Travelling",bpy.data.cameras.new("Portrait"))
cam.data.sensor_fit='HORIZONTAL';cam.data.sensor_width=36;cam.data.lens=97
cam.data.clip_start=1;cam.data.clip_end=9000
sc.camera=cam
for f,label in [(1,"Le cliché"),(16,"Découverte"),(58,"Regard"),(65,"Rotation cervicale"),(97,"Retour au trait"),(125,"Détail")]:
    sc.timeline_markers.new(label,frame=f)
def key(o,loc,rx=0,ry=0,rz=0):
    o.location=cv(*loc);o.rotation_euler=tuple(map(radians,(rx,ry,rz)))
    for prop in ['location','rotation_euler']:o.keyframe_insert(data_path=prop)
def ease(a,b):
    v=max(0,min(1,(t-a)/(b-a)))
    return v*v*(3-2*v)
def hold(a,b,c,d):return ease(a,b)-ease(c,d)
def table(o):
    # Coordonnées homogènes vers le cadre logique 540 × 960. Matrice Blender
    # de la caméra évaluée avec le véritable objectif et le rapport portrait.
    trans=projection @ cam.matrix_world.inverted() @ o.matrix_world
    cols=[]
    for p in [(1,0,0),(0,1,0),(0,0,1),(0,0,0)]:
        v=trans @ Vector((*cv(*p),float(not any(p))))
        cols.append([round(i,7) for i in ((v.w+v.x)*270,(v.w-v.y)*480,v.w)])
    return cols
timeline=[]
for frame in range(1,145):
    sc.frame_set(frame)
    t=(frame-1)/24
    travel=hold(.51,1.66,4.21,5.07)
    turn=hold(2.51,3.32,3.91,4.6)
    see=hold(2.36,2.52,3.76,3.93)
    blink=hold(1.62,1.71,1.74,1.86)+hold(2.65,2.74,2.76,2.89)+hold(4.09,4.18,4.2,4.3)
    lift=hold(2.44,2.98,3.44,4.15)
    breathe=sin(2*pi*t*.38)
    lean=hold(.5,2.24,2.55,3.22)+ease(4.06,4.84)
    yaw=73-49*turn+3*hold(.6,1.41,1.48,2.26)+1.2*breathe
    pitch=6+5*lean-10*lift+1.6*breathe
    key(pivot,(19*lean+2*breathe,8*lean-8*lift+2*breathe,9*turn),pitch,-3+6*turn,yaw)
    key(body,(5*lean,3*breathe,0),0,0,51-15*hold(2.69,3.49,4.05,4.71))
    for j,eye in enumerate(eyes):
        key(eye,((2*j-1)*34+4-10*see,2+1.5*lean-4*see,77))
    key(board,(326,70,90),0,-2.3,-29)
    cam.location=cv(343-304*travel+14*sin(t*1.1),66+8*travel+7*sin(t*1.5),1080-105*travel-430*ease(4.17,5.62))
    cam.rotation_euler=(radians(90),0,radians(1.2-2.7*travel))
    for prop in ['location','rotation_euler']:cam.keyframe_insert(data_path=prop)
    bpy.context.view_layer.update()
    projection=cam.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=1080,y=1920)
    timeline.append(dict(h=table(pivot),b=table(body),p=table(board),yaw=yaw,pitch=pitch,blink=blink,turn=turn,see=see,lift=lift,travel=travel,lean=lean))
sc.frame_set(53)
for ob in sc.objects:ob.select_set(False)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'Persona-plateau.blend'),compress=True)
data=dict(poses=timeline,rows=rings,sides=N,points=[[round(x,3) for x in v] for v in verts])
(OUT/'plateau.json').write_text(json.dumps(data,separators=(',',':')))

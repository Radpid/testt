"""Plan de la relecture. Blender 4.3 / Cycles CPU. Les unités représentent 10 cm."""
import bpy,math,sys,os
from pathlib import Path
from mathutils import Vector, Matrix
from math import sin,cos,pi,radians
O=Path.cwd()/'out'/'cinema'
F=O/'frames'
F.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.name='Après la garde | Clichés sur verre'
S.render.engine='CYCLES'
S.cycles.samples=3
S.cycles.use_denoising=False
S.cycles.use_adaptive_sampling=False
S.cycles.max_bounces=1
S.cycles.use_light_tree=False
S.cycles.use_animated_seed=False
S.render.resolution_x=720
S.render.resolution_y=1280
S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG'
S.render.image_settings.color_mode='RGB'
S.render.image_settings.compression=11
S.render.fps=24
S.render.use_persistent_data=True
S.view_settings.view_transform='Standard'
S.world=bpy.data.worlds.new('Salle obscurcie')
S.world.color=(.03,.026,.027)
S.frame_start=1;S.frame_end=156
S.render.filepath=str(F/'f')
def color(h):
    return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in [0,2,4])+(1,)
def material(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;m.node_tree.nodes.clear()
    tree=m.node_tree
    def N(k,x,y=0):
        v=tree.nodes.new('ShaderNode'+k);v.location=(x,y);return v
    def link(a,b,i=0,j=0):tree.links.new(a.outputs[i],b.inputs[j])
    glow=N('Emission',400)
    out=N('OutputMaterial',600)
    link(glow,out)
    return m,N,link,glow
def metal(name,colors,coords='Normal'):
    m,N,l,out=material(name)
    geo=N('NewGeometry',-750)
    mathNode=N('VectorMath',-500);mathNode.operation='DOT_PRODUCT'
    mathNode.inputs[1].default_value=(-.38,.73,.47)
    l(geo,mathNode,coords)
    remap=N('MapRange',-280);remap.inputs[1].default_value=-1
    remap.inputs[2].default_value=1
    l(mathNode,remap,1)
    ramp=N('ValToRGB',-65);r=ramp.color_ramp
    for k,h in enumerate(colors):
        w=r.elements[k] if k<2 else r.elements.new(k/(len(colors)-1))
        w.position=k/(len(colors)-1);w.color=color(h)
    l(remap,ramp);l(ramp,out)
    return m
def solid(name,fill):
    m,N,l,o=material(name);o.inputs[0].default_value=color(fill);return m
black=metal('Laque sombre',['0d0e10','171619','222123','101014','424142','242427','2b2727','524c48','a5a6a0'])
chrome=metal('Chromé brossé',['0d0e10','151619','a9a69d','373233','18181b','c8c8bc','74716e','fffcf0','ffffff'])
zinc=metal('Aluminium',['171616','676760','595755','e8e4d7','aeacaa','646362','d5d4ca','fefced'])
paper=metal('Coque ivoire',['393732','63625d','bfbeb6','bcbab2','e6e5dc','faf9ea'])
wax=metal('Vernis bouton d’or',['5a350f','755125','956a28','d68918','f0a41a','ffca39','ffdd64','ffeab0'])
wood=metal('Bois brut',['5d5441','a78f6c','c5b794','a6835a','efd8ad','fdf7df'])
yellow=solid('Jaune Persona','f8ce4e')
rubber=solid('Caoutchouc','18181b')
lit=solid('Opaline','fffef4')
shade=solid('Ombre de contact','79776f')
deep=solid('Fente','303033')
ivory=solid('Encre blanche','fcfbee')
def obj(n,data=None,parent=None):
    v=bpy.data.objects.new(n,data);S.collection.objects.link(v);v.parent=parent
    if not data:v.empty_display_size=.1
    return v
def put(o,n,p,m,parent):
    o.name=n;o.parent=parent;o.location=p;o.data.materials.append(m)
    return o
def cube(n,p,d,m,r=0,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o=put(bpy.context.object,n,p,m,parent)
    for v in o.data.vertices:
        for i in range(3):v.co[i]*=d[i]
    if r:
        f=o.modifiers.new('Bords polis','BEVEL');f.width=r;f.segments=4
        o.modifiers.new('Lissage','WEIGHTED_NORMAL')
    return o
def cyl(n,p,r,h,m,parent=None,r2=None,k=48):
    bpy.ops.mesh.primitive_cone_add(vertices=k,radius1=r,radius2=r if r2 is None else r2,depth=h)
    return put(bpy.context.object,n,p,m,parent)
def screw(x,y,z,parent=None):
    cyl('Œillet',(x,y,z),.052,.008,black,parent)
    cyl('Rondelle',(x,y,z+.004),.044,.01,chrome,parent,.04)
    cyl('Tête',(x,y,z+.011),.033,.01,zinc,parent,.031)
    cube('Fente',(x,y,z+.016),(.049,.009,.002),black,0,parent).rotation_euler.z=x*4+y
def text(n,caption,p,sz,mat,parent=None):
    cu=bpy.data.curves.new(n,'FONT');cu.body=caption;cu.align_x='CENTER';cu.align_y='CENTER';cu.size=sz
    ob=obj(n,cu,parent);ob.location=p;ob.data.materials.append(mat);return ob
def curve(n,xyz,width,m,parent=None):
    cv=bpy.data.curves.new(n,'CURVE');cv.dimensions='3D';cv.bevel_depth=width;cv.bevel_resolution=3
    sp=cv.splines.new('POLY');sp.points.add(len(xyz)-1)
    for p,v in zip(sp.points,xyz):p.co=(*v,1)
    ob=obj(n,cv,parent);cv.materials.append(m);return ob
cube('Mur du service',(0,0,-.8),(44,40,.1),deep)
cube('Cadre émaillé',(0,0,-.36),(11,5.84,.49),black,.11)
cube('Biseau',(0,0,-.17),(10.9,5.71,.19),chrome,.063)
cube('Châssis',(0,0,-.10),(10.75,5.61,.14),paper,.042)
cube('Joint',(0,0,-.053),(10.52,5.11,.104),black,.037)
cube('Verre diffusant',(0,0,-.005),(10.44,5.04,.018),lit,.008)
for s in [-1,1]:
    cube('Traverse',(0,s*2.88,-.198),(10.8,.028,.027),zinc,.01)
    cube('Liseré',(0,s*2.52,.017),(10.51,.018,.02),chrome,.005)
    for x in range(-4,5):screw(x+0.32,s*2.68,-.022)
for i in range(88):
    if i%18>14:continue
    cube('Ouïe de ventilation',(-4.05+.096*i,-2.682,-.025),(.041,.114,.036),rubber,.015)
cube('Interrupteur',(-1.598,2.668,.01),(.65,.231,.124),black,.034)
cube('Témoin',(-1.715,2.668,.084),(.3,.145,.05),yellow,.021)
cube('Bouton',(-1.412,2.668,.084),(.19,.145,.05),chrome,.02)
cube('Fixation',(0,2.338,.047),(10.49,.153,.104),black,.022)
cube('Glissière',(0,2.346,.111),(10.49,.073,.047),chrome,.017)
lightmats=[]
def film(path,parent,z):
    m,N,l,out=material('Négatif '+path)
    tex=N('TexImage',-750);tex.image=bpy.data.images.load(str(O/(path+'.png')));tex.image.pack()
    tex.extension='EXTEND'
    geo=N('NewGeometry',-1140,-480)
    vec=N('VectorMath',-908,-415);vec.operation='DOT_PRODUCT';vec.inputs[1].default_value=(.85,-.54,-.17);l(geo,vec,'Incoming')
    ramp=N('ValToRGB',-690,-378);cr=ramp.color_ramp
    cr.elements[0].position=.0;cr.elements[0].color=(0,0,0,1);cr.elements[1].position=.45;cr.elements[1].color=(0,0,0,1)
    for i,k in [(.084,.014),(.14,.004),(.185,.037),(.199,.012),(.235,.001),(.39,.012)]:
        cr.elements.new(i).color=(k,k,k*.93,1)
    l(vec,ramp,1)
    plus=N('MixRGB',20,0);plus.blend_type='ADD';plus.inputs[0].default_value=.77;l(tex,plus,0,1);l(ramp,plus,0,2);l(plus,out)
    lightmats.append(out)
    # La plaque est une feuille de film légèrement voilée, relevée en bas.
    vv=[];ff=[];uv=[];nx=21;ny=30
    for j in range(ny+1):
        for i in range(nx+1):
            u=i/nx;v=j/ny
            vv.append(((u-.5)*3.2,(v-.5)*4.4,z+.115*(1-v)**8*(.17+.8*u)+.021*sin(pi*u)*sin(v*pi)))
            uv.append((u,v))
            if i*j:
                a=len(vv)-1;ff.append((a-nx-2,a-nx-1,a,a-1))
    mesh=bpy.data.meshes.new('Feuille '+path);mesh.from_pydata(vv,[],ff);mesh.update()
    film=obj('Cliché '+path,mesh,parent);mesh.materials.append(m)
    layer=mesh.uv_layers.new()
    for loop in mesh.loops:layer.data[loop.index].uv=uv[loop.vertex_index]
    for poly in mesh.polygons:poly.use_smooth=True
    thick=film.modifiers.new('Épaisseur acétate','SOLIDIFY');thick.thickness=.006
    cube('Ombre portée',(.024,-.038,z-.014),(3.23,4.42,.007),shade,.003,parent)
    for x in (-1.124,1.124):
        cube('Chariot',(x,2.303,z+.105),(.349,.203,.119),chrome,.031,parent)
        cube('Pince',(x,2.168,z+.14),(.257,.321,.042),black,.017,parent)
        cube('Mors',(x,2.085,z+.185),(.235,.139,.04),zinc,.016,parent)
        cube('Filet',(x,2.058,z+.209),(.188,.014,.009),black,.003,parent)
        cyl('Rivet',(x,2.226,z+.168),.048,.025,chrome,parent,.036)
        cyl('Axe',(x,2.226,z+.18),.022,.025,deep,parent)
        for side in (-1,1):cyl('Pivot',(x+.099*side,2.172,z+.176),.026,.067,chrome,parent).rotation_euler.y=pi/2
october=obj('08 octobre • Lecture initiale')
november=obj('25 novembre • Contrôle')
film('oct',october,.105);film('nov',november,.14)
pencil=obj('Crayon jaune • Pivot à la pointe')
cyl('Mine',(0,0,.043),.011,.086,yellow,pencil,.035)
cyl('Cèdre',(0,0,.187),.035,.204,wood,pencil,.092,12)
cyl('Corps hexagonal',(0,0,1.626),.093,2.676,wax,pencil,None,6)
for i in range(6):
    a=pi*i/3
    cyl('Filet vernis',(.092*cos(a),.092*sin(a),1.588),.0025,2.59,yellow,pencil,None,8)
for i in range(3):cyl('Virole',(0,0,2.97+i*.048),.096,.036,chrome,pencil)
cyl('Embout',(0,0,3.126),.092,.15,black,pencil)
def trace(u):
    a=-.28+u*5.985
    return (.082+.498*cos(a)+.21*sin(a)+.009*sin(7*a),-.015+.385*sin(a)+.189*cos(a)+.008*cos(3*a),.132)
circle=curve('Crayon gras sur verre',[trace(i/144) for i in range(145)],.014,yellow,october)
for i,p in enumerate(circle.data.splines[0].points):p.radius=(.73+.16*sin(.77*i)+.1*cos(2*i))*min(1,.22+i/6,.14+(144-i)/8)
cam=obj('Travelling',bpy.data.cameras.new('Objectif macro'))
cam.data.sensor_fit='VERTICAL';cam.data.sensor_height=36;cam.data.lens=48;cam.data.clip_start=.025;cam.data.clip_end=90;S.camera=cam
cam.data.dof.use_dof=True
cam.data.dof.aperture_fstop=1.5
cam.data.dof.aperture_blades=8
def ease(t,a,b):
    v=min(1.,max(0.,(t-a)/(b-a)))
    return v*v*(3-2*v)
def key(o,path):o.keyframe_insert(data_path=path)
for f in range(1,157):
    S.frame_set(f);t=(f-1)/24
    u=ease(t,-.43,1.9);v=ease(t,1.9,3.06);w=ease(t,3.40,4.45);k=ease(t,4.51,6.6)
    # Les deux films coulissent sur la même glissière.
    october.location.x=-1.626*v+1.626*w
    november.location.x=5.86-4.234*v+1.626*w
    for ob in (october,november):key(ob,'location')
    x=-.99+1.07*u+.55*v-.50*w;y=1.83-1.6*u-.1*v-.21*w+.066*k
    z=3.12+5.25*u+3.35*v-7.95*w-.34*k
    cam.location=(x-1.86+1.6*u+1.03*v-1.28*w+.15*k,y-1.16+.86*u+.45*v-.36*w,z)
    forward=(Vector((x,y,.121))-cam.location).normalized()
    right=forward.cross(Vector((0,1,0))).normalized()
    up=right.cross(forward).normalized()
    cam.rotation_euler=Matrix((right,up,-forward)).transposed().to_euler()
    cam.rotation_euler.rotate_axis('Z',radians(-9+13*u-8*v+9*w-6*k))
    cam.data.dof.focus_distance=(Vector((x,y,.165))-cam.location).length
    key(cam,'location');key(cam,'rotation_euler');key(cam.data.dof,'focus_distance')
    flash=.41+.55*ease(t,.15,.22)-.34*ease(t,.23,.26)+.43*ease(t,.28,.36)
    for material_node in lightmats:
        material_node.inputs[1].default_value=flash;key(material_node.inputs[1],'default_value')
    progress=ease(t,4.29,5.76)
    circle.data.bevel_factor_end=max(.00001,progress);key(circle.data,'bevel_factor_end')
    px,py,pz=trace(progress)
    approach=1-ease(t,3.89,4.29)+ease(t,5.75,6.22)
    pencil.location=(px+3.45*approach,py-1.49*approach,pz+approach*.55)
    pencil.rotation_euler=(radians(24+3*sin(6.28*progress)),radians(53+4*cos(6.28*progress)),radians(-18+7*progress))
    key(pencil,'location');key(pencil,'rotation_euler')
for n,s in [(1,'08 OCT.'),(50,'Arrivée de la seconde radio'),(79,'Deux dates'),(104,'Le trait était déjà là')]:S.timeline_markers.new(s,frame=n)
S.frame_set(42)
bpy.ops.wm.save_as_mainfile(filepath=str(O/'Negatoscope.blend'),compress=True)

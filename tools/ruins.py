"""Original scene. Run from the project root using Blender 5 in background mode."""
import bpy as b, sys, os, random
from math import *
from mathutils import Vector
from random import uniform as u, choice as pick
random.seed(77)
exporting = globals().get('TEMPLE_EXPORT', False)
b.ops.wm.read_factory_settings(use_empty=True)
s = b.context.scene
s.render.engine = 'CYCLES'
s.cycles.max_bounces = 0
s.cycles.use_denoising = True
final = 'final' in sys.argv
s.cycles.samples = 19 if final else 5
s.render.resolution_x, s.render.resolution_y = (2200, 1100) if final else (1080,540)
s.view_settings.view_transform = 'AgX'
s.view_settings.look = 'AgX - Medium High Contrast'
s.world = b.data.worlds.new('Sky')
s.world.color = (.4,.74,1)
s.world.use_nodes = True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.51,1.52,2.4,1)
b.ops.object.light_add(type='SUN',rotation=(.83,-.44,-.58))
sun=b.context.object.data
sun.energy=5.5
sun.color=(1,.81,.56)
sun.angle=.072
b.ops.object.camera_add(location=(3,-10,3.8))
cam=s.camera=b.context.object
cam.rotation_euler=(Vector((0,.3,1.64))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=35
mats=[]
factors=[]
palette=[]
def material(name,rgb,noise=False,glow=0):
    m=b.data.materials.new('Source.'+name if exporting else name)
    palette.append(tuple(rgb))
    if exporting:
        mats.append(m)
        return len(mats)-1
    m.use_nodes=True
    nd=m.node_tree.nodes
    link=m.node_tree.links.new
    def new(t):return nd.new('ShaderNode'+t)
    rgb=tuple(rgb)+(1,)
    col=new('RGB').outputs[0]
    col.default_value=rgb
    if noise:
        coord=new('TexCoord').outputs['Object']
        for scale,contrast in [(2,.64),(25,.78)]:
            tex=new('TexNoise')
            link(coord,tex.inputs[0])
            tex.inputs['Scale'].default_value=scale
            tex.inputs['Detail'].default_value=5
            ramp=new('ValToRGB')
            link(tex.outputs[0],ramp.inputs[0])
            a,c=ramp.color_ramp.elements
            a.position=.4
            a.color=(contrast,contrast,contrast,1)
            c.position=.55
            mix=new('MixRGB')
            mix.blend_type='MULTIPLY'
            mix.inputs[0].default_value=1
            link(col,mix.inputs[1]);link(ramp.outputs[0],mix.inputs[2])
            col=mix.outputs[0]
    emit=new('Emission')
    link(col, emit.inputs[0])
    output=nd.get('Material Output').inputs[0]
    if glow:
        emit.inputs[1].default_value=glow
        link(emit.outputs[0],output)
    else:
        diffuse=new('BsdfDiffuse')
        link(col,diffuse.inputs[0])
        ao=new('AmbientOcclusion')
        ao.samples=3
        ao.inputs['Distance'].default_value=1.5
        val=new('Math')
        val.operation='POWER'
        val.inputs[1].default_value=1.55
        link(ao.outputs['AO'],val.inputs[0])
        tint=new('MixRGB')
        tint.blend_type='MULTIPLY'
        tint.inputs[0].default_value=1
        tint.inputs[2].default_value=(.34,.52,.79,1)
        link(col,tint.inputs[1]);link(tint.outputs[0],emit.inputs[0])
        factors.append((link,ao,val,emit))
        emit.inputs[1].default_value=1
        add=new('AddShader')
        link(emit.outputs[0],add.inputs[0]);link(diffuse.outputs[0],add.inputs[1]);link(add.outputs[0],output)
    mats.append(m)
    return len(mats)-1

stone=[material('Limestone',[.60*i,.56*i,.48*i],True) for i in (.73,.94,1.12,.88,1.04)]
dark=material('Slate',(.12,.155,.19),True)
grass=[material('Grass',i) for i in [(.27,.57,.035),(.52,.79,.048),(.073,.34,.08),(.055,.185,.045),(.77,.84,.086)]]
trunk=material('Trunk',(.16,.074,.048))
gilt,bronze,steel,bright,leather,ruby,red,gold,azure=[material('Sword',i) for i in [(1,.51,.034),(.48,.16,.012),(.20,.36,.57),(.89,1,1),(.029,.021,.062),(.52,.003,.026),(1,.006,.014),(1,.85,.19),(.018,.19,.30)]]
gem=material('Gem',(0,.82,1),False,3)
cloud=[material('Distant',c,False,1) for c in [(1.9,2.4,2.5),(.30,.73,1.21),(.13,.41,.69),(.073,.25,.32),(.053,.21,.23)]]
pools={}
part='scene'
def mesh(verts,faces,mat,bevel=0):
    if exporting and part == 'motes':
        return
    v,f,m=pools.setdefault((bevel,part if exporting else 'scene'),([],[],[]))
    n=len(v)
    v.extend(verts)
    f.extend([tuple(a+n for a in face) for face in faces])
    m.extend(mat if type(mat)==list else [mat]*len(faces))
def box(x,y,z,w,d,h,mat=None,bevel=.04,rot=0,tilt=0):
    v=[]
    for a,b1,c in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
        dx=w*a/2*cos(tilt)+h*c/2*sin(tilt)
        dz=h*c/2*cos(tilt)-w*a/2*sin(tilt)
        dy=d*b1/2
        v.append((x+dx*cos(rot)-dy*sin(rot),y+dx*sin(rot)+dy*cos(rot),z+dz))
    mesh(v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],pick(stone) if mat==None else mat,bevel)
def ring(x,y,z,r,h,mat,n=12,top=None,jitter=0,bev=.016):
    v=[]
    for a in range(2):
        for i in range(n):
            angle=(i+.5)*tau/n
            k=(top if a and top!=None else r)*u(1-jitter,1+jitter)
            v.append((x+k*cos(angle),y+k*sin(angle),z+a*h))
    mesh(v,[tuple(reversed(range(n))),tuple(range(n,n*2))]+[(i,(i+1)%n,n+(i+1)%n,i+n) for i in range(n)],mat,bev)
def lump(x,y,z,r,depth,h,mat,n=8):
    v=[(x,y,z-h),(x,y,z+h)]
    for level in [-.42,.37]:
        for i in range(n):
            t=i*tau/n+level*.44
            v.append((x+r*cos(t)*u(.64,1.22),y+depth*sin(t)*u(.64,1.2),z+h*(level+u(-.26,.26))))
    f=[]
    for i in range(n):
        a,b1=i+2,(i+1)%n+2
        f.extend([(0,b1,a),(1,a+n,b1+n),(a,b1,b1+n),(a,b1+n,a+n)])
    mesh(v,f,mat)
def tuft(x,y,z,size=1,leaves=False):
    for i in range(12):
        t=u(0,tau)
        co,si=cos(t),sin(t)
        h=size*u(.12,.43)
        w=h*(.24 if leaves else .079)
        d=h*u(.33,1.65)
        dx,dy=x+co*d*.25,y+si*d*.25
        v=[(dx,dy,z),(dx+co*d*.44-si*w,dy+si*d*.44+co*w,z+h*.66),(dx+co*d,dy+si*d,z+h*(.63 if leaves else 1)),(dx+co*d*.44+si*w,dy+si*d*.44-co*w,z+h*.66),(dx+co*d*.41,dy+si*d*.41,z+h*.83)]
        mesh(v,[(0,1,4),(4,1,2),(0,4,3),(4,2,3)],pick(grass[1:4] if leaves else grass))
def ivy(x,y,z,length):
    for _ in range(7):
        a=x+u(-.57,.57)
        for j in range(int(length*u(3,10))):
            a+=u(-.08,.08)
            lump(a,y-u(0,.086),z-j*.104,.094,.051,.121,pick(grass[:4]),5)
# Flagstones, fallen masonry and a broken arcade
box(0,0,-.44,20,14,.62,dark)
for j in range(-5,7):
    for i in range(-7,8):
        x=i*1.12+(j%2)*.55
        box(x,j*.9,-.15+u(-.037,.04),1.105,.89,.30,None,.048,u(-.026,.026))
for x,y,n in [(-4.3,.0,7),(-3,2.76,8),(2.6,3.64,8),(4.5,-.05,9),(-5,5,7),(5.7,5,5),(-1.85,5.3,3),(3.35,.1,2),(-3.16,-1.47,2)]:
    box(x,y,.19,1.58,1.58,.44)
    box(x,y,.49,1.37,1.37,.19)
    box(x,y,.635,1.17,1.17,.13,dark)
    for i in range(n):
        box(x,y,.996+i*.6,1.12,1.12,.598,None,.046,u(-.045,.045))
    zz=.704+n*.6
    box(x,y,zz,1.34,1.34,.21)
    box(x,y,zz+.19,1.55,1.55,.18)
    for h in [1.32,zz-.6]:
        if h>zz-.23:continue
        box(x,y,h,1.19,1.19,.115,dark,.018)
        box(x,y,h+.12,1.22,1.22,.136,stone[4],.025)
    if n>2:
        box(x,y-.574,2.23,.54,.054,.54,dark,.018,0,pi/4)
        box(x,y-.617,2.23,.43,.09,.43,stone[2],.018,0,pi/4)
        box(x,y-.682,2.23,.22,.07,.22,bronze,.013,0,pi/4)
    ivy(x,y-.69,zz+.29 if n<6 else 4.7,u(.8,2.4))
    tuft(x,y,zz+.275,2,True)
for j in range(13):
    a=pi*(j+.5)/13
    box(-.2+2.86*cos(a),3.12,3.32+2.86*sin(a),.8,1.16,.671,None,.035,0,-a)
for j in range(100):
    x=pick([-1,1])*u(1.63,5.8)
    y=u(-3.5,4)
    k=u(.095,.58) if abs(x)>2.17 else u(.06,.22)
    box(x,y,k*.31,k*1.24,k,k*.73,None,.021,u(0,tau),u(-.32,.32))
for j in range(440):
    x,y=u(-5,5),u(-3.5,5)
    if abs(x)<1.55 and y<2.1:continue
    if abs(x)<2.1 and y<1 and u(0,1)<.7:continue
    size=u(.2,1.33)
    lump(x,y,-.035,.25*size,.29*size,.14*size,pick(grass[:4]))
    tuft(x,y,.033,size,j%4==0)
    if j%4==0:
        for i in range(5):lump(x+u(-.14,.14),y+u(-.14,.14),u(.12,.35)*size,.036,.036,.038,pick([gold,gilt,bright]),5)
# Mountains and forest
for i in range(5):
    for j in range(29):
        y=36-6.7*i
        x=u(-.91,.54)*y
        h= u(3,11)-i*1.47
        if i>=3:h=u(.12,2.4)
        lump(x,y,0,3.2 if i<3 else 1.7,2.4,h,cloud[i])
for x,y in [(-5,2.6),(4.6,4.4),(-4.9,7.3),(2.7,7.2),(-6,4)]:
    ring(x,y,0,.4,6,trunk,8,.27)
    for _ in range(90):
        z=u(2.7,7)
        lump(x+u(-2.2,2.2),y+u(-1.8,1.8),z,.75,.66,.68,pick(grass[:4]))
# Stone dais
X,Y=.48,-.42
for z,r,h,m,t in [(0,1.47,.19,stone[1],1.47),(.19,1.38,.13,dark,1.34),(.32,1.36,.18,stone[2],1.27),(.50,1.1,.048,bronze,1.1),(.548,1,.04,dark,1),(.586,.92,.17,stone[0],.79),(.756,.8,.11,stone[2],.82)]:
    ring(X,Y,z,r,h,m,12,t,0,.023)
for i in range(20):
    a=tau*i/20
    box(X+cos(a)*.59,Y+sin(a)*.59,.869,.21,.056,.008,bronze,.002,a)
for j in range(9):
    a=u(0,tau)
    tuft(X+cos(a)*1.41,Y+sin(a)*1.41,.1,.79)
# Blade, fuller, guard, jewel, grip, pennant
part='sword'
def sword(profile,y,depth,m,bev=.009):
    # Reflected halves need opposite winding for back-face culling in glTF.
    if exporting and sum(x*b1-a*z for (x,z),(a,b1) in zip(profile,profile[1:]+profile[:1]))<0:
        profile=profile[::-1]
    v=[(X+x,Y+y+k*depth,z) for k in (-.5,.5) for x,z in profile]
    n=len(profile)
    mesh(v,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],m,bev)
sword([(-.10,.78),(.10,.78),(.18,2.06),(.254,2.29),(0,2.46),(-.254,2.29),(-.18,2.06)],0,.095,bright,.014)
sword([(0,.79),(.085,2.09),(.15,2.34),(-.15,2.34),(-.083,2.09)],-.052,.009,steel,0)
sword([(0,1.38),(.029,2.11),(0,2.28),(-.029,2.11)],-.061,.006,gem,0)
for k in [-1,1]:
    sword([(k*x,z) for x,z in [(-.04,2.27),(.39,2.36),(.58,2.29),(.74,2.51),(.36,2.46),(0,2.57)]],0,.22,gilt,.026)
    sword([(k*x,z) for x,z in [(0,2.35),(.55,2.39),(.67,2.47),(.34,2.43),(0,2.51)]],-.117,.019,gold,.006)
for z,w,y,m in [(2.4,.375,-.13,bronze),(2.42,.313,-.164,gilt),(2.42,.219,-.19,azure),(2.42,.136,-.218,gem)]:
    box(X,Y+y,z,w,.071,w,m,.014,0,pi/4)
ring(X,Y,2.49,.082,.76,leather)
for i in range(7):
    ring(X,Y,2.57+i*.1,.088,.022,bronze)
for z in [2.54,2.61,3.19,3.25]:
    ring(X,Y,z,.125,.065,gilt)
box(X,Y,3.36,.22,.19,.22,gilt,.026,0,pi/4)
box(X,Y-.097,3.36,.115,.06,.115,gem,.013,0,pi/4)
for j in range(2):
    vs=[];fs=[]
    for i in range(27):
        t=i/26
        for edge in [0,1]:
            vs.append((X+t*(1.9-j*.42)-edge*.12*t,Y+.22*sin(t*8)+t*.19,2.74+sin(t*7.9)*.14+t*(.16-j*.48)-edge*.23*(1-t**4)))
        if i:fs.append((2*i-2,2*i-1,2*i+1,2*i))
    mesh(vs,fs,ruby if j else red)
ring(X,Y,2.65,.134,.15,red,9,.11)
part='scene'
for i in range(130):
    y=u(8,21)
    x=u(-.9,.38)*y
    ht=u(1.7,5) - 1.8*exp(-((x+y*.22)/3)**2)
    for j in range(4):
        ring(x,y,-1+ht*(.15+j*.19),ht*(.31-.04*j),ht*.53,cloud[3 if y>13 else 4],7,0,.24,0)
# Keep the random stream identical when the runtime supplies its own motes.
part='motes'
for i in range(200):
    x,y=u(-5,5),u(-2,6)
    r=u(.006,.022)
    lump(x,y,u(.1,4.7),r,r,r,pick([gold,gold,gem]),4)
part='scene'
for i in range(4):
    for j in range(5):box(-6+i*.1,1.3*j, .4+i*.84,1.48,1.28,.825)
for (bevel,section),(v,f,indices) in pools.items():
    data=b.data.meshes.new('Ruins')
    data.from_pydata(v,[],f)
    for mat in mats:data.materials.append(mat)
    data.polygons.foreach_set('material_index',indices)
    obj=b.data.objects.new('Sword' if section=='sword' else 'Ruins',data)
    s.collection.objects.link(obj)
    if bevel:
        mod=obj.modifiers.new('Edges','BEVEL')
        mod.width=bevel
        mod.segments=2
        mod.use_clamp_overlap=False
def render(name):
    if exporting or ('focus-only' in sys.argv and name != 'focus'):
        return
    s.render.filepath=os.path.abspath('.work/scene-'+name+'.png')
    b.ops.render.render(write_still=True)
render('base')
for link,ao,val,emit in factors:
    link(val.outputs[0],emit.inputs[1])
render('far')
if final:
    for link,ao,val,emit in factors:
        ao.inputs['Distance'].default_value=.36
    render('near')
    # Focus is measured along the camera axis, not from the world origin.
    direction = cam.rotation_euler.to_quaternion() @ Vector((0,0,-1))
    blade = (Vector((X,Y,1.75)) - cam.location).dot(direction)
    print('Sword focus distance', blade)
    for dist,label in [(blade,'focus'),(15,'back'),(7.5,'front')]:
        cam.data.dof.use_dof=True
        cam.data.dof.focus_distance=dist
        cam.data.dof.aperture_fstop=.12
        render(label)

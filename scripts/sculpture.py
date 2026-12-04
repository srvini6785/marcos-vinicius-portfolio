"""Run from the repo with blender -b --factory-startup -P scripts/sculpture.py.
Build the layered knot, export compact sweep frames and render a WebGL-free poster.
The browser reconstructs the same rounded profiles from the sampled Blender path.
"""
from math import sin, cos, tau, pi, sqrt
from pathlib import Path
from mathutils import Vector, Euler
import bpy, json, os

root = Path(__file__).resolve().parents[1]
out = root / 'public' / 'art'
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 5
scene.render.resolution_x = scene.render.resolution_y = 920
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.quality = 94
scene.render.filepath = str(out / 'matter.webp')
scene.world = bpy.data.worlds.new('Night')
scene.world.color = (.035, .055, .1)
scene.view_settings.look = 'Medium High Contrast'

def path(t):
    return Vector((sin(t) + 2*sin(2*t), cos(t) - 2*cos(2*t), -1.12*sin(3*t)))

def frame(t):
    p = path(t)
    tangent = (path(t+.0001)-path(t-.0001)).normalized()
    width = Vector((tangent.y, -tangent.x, 0)).normalized()
    depth = tangent.cross(width).normalized()
    tilt = .78*sin(3*t+.4) + .36*cos(2*t-.8) + .35
    return p, width*cos(tilt) + depth*sin(tilt), depth*cos(tilt) - width*sin(tilt)

def surface(name, color, rough, power=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = .97
    if power:
        bsdf.inputs['Emission'].default_value = (.035,.35,1,1)
        bsdf.inputs['Emission Strength'].default_value = power
    return mat

materials = [
    surface('Palladium',(.69,.76,.86),.19),
    surface('Titanium',(.19,.25,.36),.23),
    surface('Cobalt',(.21,.57,1),.15,3.8),
    surface('Platinum',(.87,.91,.97),.125),
]
# width, vertical centre, half-height, material
layers = [
    (.497,-.506,.052,3),(.586,-.399,.04,1),(.605,-.335,.013,2),
    (.674,-.233,.072,0),(.68,-.139,.011,3),(.709,-.072,.033,1),
    (.721,.01,.03,3),(.716,.075,.012,2),(.702,.153,.042,1),
    (.68,.307,.09,0),(.58,.431,.014,3),(.542,.502,.042,3)
]
steps = 360
frames = [frame(tau*i/steps) for i in range(steps)]
# Quantised vectors, not baked triangles. All layers share the same spine.
data = {'layers':layers,'frames':[[round(v*8000) for vec in f for v in vec] for f in frames]}
(root / 'src' / 'data' / 'sweep.json').write_text(json.dumps(data, separators=(',',':')))
rig = bpy.data.objects.new('Digital Matter',None)
scene.collection.objects.link(rig)
rig.rotation_euler = (.20,-.34,-.36)
rig.location.y = .2
for k,(w,offset,h,material) in enumerate(layers):
    points, faces = [], []
    sides = 24
    for i,(p,a,b) in enumerate(frames):
        for j in range(sides):
            angle = tau*j/sides
            dx = cos(angle)
            dy = sin(angle)
            x = w*dx*(1+.16*dy*dy)
            y = offset + h*dy*(1+.40*dx*dx)
            points.append(p+a*x+b*y)
            v = i*sides+j
            n = i*sides+(j+1)%sides
            faces.append((v,n,(n+sides)%(steps*sides),(v+sides)%(steps*sides)))
    mesh = bpy.data.meshes.new('Lamella')
    mesh.from_pydata(points,[],faces)
    mesh.update()
    mesh.polygons.foreach_set('use_smooth',[True]*len(faces))
    part = bpy.data.objects.new('Fold %02d'%k, mesh)
    scene.collection.objects.link(part)
    part.parent = rig
    part.data.materials.append(materials[material])

def panel(loc, energy, width, height, color):
    bpy.ops.object.light_add(type='AREA', location=loc)
    light = bpy.context.object
    light.rotation_euler = (-light.location).to_track_quat('-Z','Y').to_euler()
    light.data.shape = 'RECTANGLE'
    light.data.energy = energy
    light.data.size = width
    light.data.size_y = height
    light.data.color = color

panel((-4,6,4),1100,6,2,(.82,.91,1))
panel((5,2,-3),1500,2,8,(.65,.8,1))
panel((2,-5,1),700,4,1,(.35,.58,1))
panel((4,5,1),800,1,7,(1,1,1))
panel((-6,-1,0),750,.5,5,(.45,.73,1))
panel((0,0,-5),650,4,5,(.19,.46,1))
panel((1,1,6),180,6,1,(.9,.95,1))
bpy.ops.object.camera_add(location=(0,0,14))
scene.camera = bpy.context.object
scene.camera.data.type = 'ORTHO'
scene.camera.data.ortho_scale = 8
if os.environ.get('SAVE_SCULPTURE'):
    bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE_SCULPTURE'])
bpy.ops.render.render(write_still=True)

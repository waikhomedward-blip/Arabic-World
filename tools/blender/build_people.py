# Arabic World: realistic cast from MakeHuman MPFB2 (CC0) in headless Blender.
# blender -b --python tools/blender/build_people.py -- <out_dir> [render]
# Hard rules built in: the head is a smooth featureless shape (no eyes/nose/mouth/ears), modest ankle-length thobe.
import bpy, bmesh, sys, os, math
from mathutils import Vector
args = sys.argv[sys.argv.index('--') + 1:]
out = args[0]; os.makedirs(out, exist_ok=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService

def new_human(height=0.55, weight=0.5, muscle=0.55, age=0.5):
    macro = {"gender": 1.0, "age": age, "muscle": muscle, "weight": weight, "proportions": 0.6, "height": height,
             "cupsize": 0.5, "firmness": 0.5, "race": {"asian": 0.34, "caucasian": 0.33, "african": 0.33}}
    body = HumanService.create_human(macro_detail_dict=macro, scale=0.1)
    rig = HumanService.add_builtin_rig(body, "game_engine", import_weights=True)
    for m in list(body.modifiers):
        if m.type == 'MASK': body.modifiers.remove(m)
    # bake the macro shape keys into the mesh so later edits are the final shape
    bpy.context.view_layer.objects.active = body; body.select_set(True)
    if body.data.shape_keys: bpy.ops.object.shape_key_remove(all=True, apply_mix=True)
    return body, rig

def split(src, groups, name, drop=False):
    """New object with only the vertices in `groups` (by any weight). drop=True: the rest instead."""
    o = src.copy(); o.data = src.data.copy(); o.name = name; bpy.context.scene.collection.objects.link(o)
    idx = {o.vertex_groups[g].index for g in groups if g in o.vertex_groups}
    bm = bmesh.new(); bm.from_mesh(o.data); dl = bm.verts.layers.deform.active
    rm = [v for v in bm.verts if (any(i in v[dl] for i in idx)) == drop]
    bmesh.ops.delete(bm, geom=rm, context='VERTS'); bm.to_mesh(o.data); bm.free()
    return o

BONES = set()
def dominant(o, v):
    best, name = 0, ''
    for g in v.groups:
        n = o.vertex_groups[g.group].name
        if n in BONES and g.weight > best: best, name = g.weight, n
    return name

def smooth_head(body, rig):
    """Hard rule 1: the whole head becomes a plain egg (no eyes, nose, mouth or ears), blended into the neck."""
    me = body.data
    hv = [v for v in me.vertices if dominant(body, v) in ('head',)]
    xs = [v.co.x for v in hv]; ys = [v.co.y for v in hv]; zs = [v.co.z for v in hv]
    top = max(zs); chin = min(zs)
    c = Vector(((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2 + 0.006, top - (top - chin) * 0.47))
    rx = (max(xs) - min(xs)) / 2 * 0.86; ry = rx * 1.16; rz = top - c.z
    lo = c.z - rz * 1.25
    for v in hv:
        d = v.co - c
        n = Vector((d.x / rx, d.y / ry, d.z / rz)); L = n.length or 1
        target = c + Vector((n.x / L * rx, n.y / L * ry, n.z / L * rz))
        t = min(1.0, max(0.0, (v.co.z - lo) / (rz * 0.35)))
        v.co = v.co.lerp(target, t)
    # relax the seam: a few Laplacian passes on the head and upper neck only
    g = body.vertex_groups.new(name='aw_head_smooth')
    g.add([v.index for v in me.vertices if dominant(body, v) in ('head', 'neck_01')], 1.0, 'REPLACE')
    m = body.modifiers.new('aw_smooth', 'SMOOTH'); m.vertex_group = g.name; m.factor = 0.6; m.iterations = 12
    bpy.context.view_layer.objects.active = body
    arm = [x for x in body.modifiers if x.type == 'ARMATURE']
    for x in arm: x.show_viewport = False
    bpy.ops.object.modifier_apply(modifier=m.name)
    for x in arm: x.show_viewport = True
    return c, rx, ry, rz

def inflate(o, dist_fn):
    me = o.data; me.calc_normals_split() if hasattr(me, 'calc_normals_split') else None
    for v in me.vertices: v.co += v.normal * dist_fn(v.co)

def build(name='man', **macro):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    body, rig = new_human(**macro)
    H = body.dimensions.z
    BONES.clear(); BONES.update(b.name for b in rig.data.bones)
    smooth_head(body, rig)
    hip = rig.data.bones['pelvis'].head_local.z
    # thobe upper: MPFB's tights proxy (clean garment topology with sleeves), cut below the hips
    keepb = {'pelvis', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r',
             'lowerarm_l', 'lowerarm_r', 'neck_01', 'thigh_l', 'thigh_r'}
    neck_top = rig.data.bones['neck_01'].head_local.z + 0.03
    upper = split(body, ['helper-tights'], name + '_thobe_upper')
    bm = bmesh.new(); bm.from_mesh(upper.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < hip - 0.16], context='VERTS'); bm.to_mesh(upper.data); bm.free()
    inflate(upper, lambda co: (0.018 if abs(co.x) < 0.2 else 0.03) * (1.0 if co.z > hip + 0.02 else 0.7))
    m = upper.modifiers.new('relax', 'LAPLACIANSMOOTH'); m.lambda_factor = 0.6; m.iterations = 5; m.use_volume_preserve = True
    # thobe skirt: the MPFB skirt helper, loosened and lengthened to the ankle
    skirt = split(body, ['helper-skirt'], name + '_thobe_skirt')
    zs = [v.co.z for v in skirt.data.vertices]; zt, zb = max(zs), min(zs)
    for v in skirt.data.vertices:
        t = (zt - v.co.z) / (zt - zb)                  # 0 at waist, 1 at hem
        v.co.z = zt - t * (zt - 0.06 * H / 1.78)           # hem just above the ankle
        k = 1.0 + 0.05 + 0.14 * t ** 1.3
        v.co.x *= k; v.co.y *= k
    thobe = join_and_drape(name, upper, skirt, body, rig, hip)
    # body: keep only what shows (head, neck, hands, feet); helpers go
    keep = split(body, ['body'], name + '_body')
    # under the thobe the body sinks 1.5 cm, so skin can never show through the cloth in any pose
    for v in keep.data.vertices:
        if dominant(keep, v) in keepb and hip - 0.10 < v.co.z < neck_top - 0.04: v.co -= v.normal * 0.015
        elif dominant(keep, v) in ('thigh_l', 'thigh_r', 'calf_l', 'calf_r'): v.co -= v.normal * 0.02
    bpy.data.objects.remove(body)
    th = [thobe]
    for o in [keep] + th:
        o.modifiers.clear(); m = o.modifiers.new('Armature', 'ARMATURE'); m.object = rig; o.parent = rig
    return rig, keep, th

def apply_mod(o, m):
    bpy.context.view_layer.objects.active = o
    for x in o.modifiers:
        if x.type == 'ARMATURE': x.show_viewport = False
    bpy.ops.object.modifier_apply(modifier=m.name)

def join_and_drape(name, upper, skirt, body, rig, hip):
    """One thobe: smooth the inflated upper, join the skirt, weld, then a short cloth simulation so the
    fabric hangs from the shoulders and breaks into real folds over the body."""
    apply_mod(upper, upper.modifiers['relax'])
    sd = skirt.modifiers.new('sub', 'SUBSURF'); sd.levels = 1; sd.subdivision_type = 'SIMPLE'; apply_mod(skirt, sd)
    bpy.ops.object.select_all(action='DESELECT')
    upper.select_set(True); skirt.select_set(True); bpy.context.view_layer.objects.active = upper
    bpy.ops.object.join(); th = upper; th.name = name + '_thobe'
    bm = bmesh.new(); bm.from_mesh(th.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.004); bm.to_mesh(th.data); bm.free()
    # collision body (a copy of the clothed-region body, slightly fattened so cloth never pokes through)
    col = split(body, ['body'], name + '_collider')
    col.modifiers.clear(); cm = col.modifiers.new('c', 'COLLISION'); col.collision.thickness_outer = 0.012; col.collision.cloth_friction = 6
    # pin group: everything above the waist stays put; the skirt is free below the hips
    pin = th.vertex_groups.new(name='aw_pin')
    pin.add([v.index for v in th.data.vertices if v.co.z > hip - 0.06], 1.0, 'REPLACE')
    for x in list(th.modifiers): th.modifiers.remove(x)
    cl = th.modifiers.new('cloth', 'CLOTH'); st = cl.settings
    st.quality = 6; st.mass = 0.25; st.tension_stiffness = 12; st.compression_stiffness = 12; st.shear_stiffness = 6
    st.bending_stiffness = 0.08; st.air_damping = 1.5; st.vertex_group_mass = 'aw_pin'
    cl.collision_settings.distance_min = 0.008; cl.collision_settings.use_self_collision = False
    sc = bpy.context.scene; sc.frame_start = 1; sc.frame_end = 60
    cl.point_cache.frame_start = 1; cl.point_cache.frame_end = 60
    for f in range(1, 61): sc.frame_set(f)
    bpy.context.view_layer.objects.active = th
    bpy.ops.object.modifier_apply(modifier=cl.name)
    sc.frame_set(1)
    bpy.data.objects.remove(col)
    return th

def look(path, objs):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.scene.collection.objects.link(cam)
    cam.location = (1.6, -3.6, 1.15); cam.rotation_euler = (math.radians(86), 0, math.radians(24)); cam.data.lens = 45
    bpy.context.scene.camera = cam
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); bpy.context.scene.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(55), 0, math.radians(40)); sun.data.energy = 4.5; sun.data.angle = math.radians(1.5)
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.color = (0.55, 0.62, 0.72)
    cloth = bpy.data.materials.new('cloth'); cloth.use_nodes = True
    p = cloth.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = (0.82, 0.80, 0.76, 1); p.inputs['Roughness'].default_value = 0.85
    p.inputs['Sheen Weight'].default_value = 0.4
    skin = bpy.data.materials.new('skin'); skin.use_nodes = True
    q = skin.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value = (0.45, 0.30, 0.22, 1); q.inputs['Roughness'].default_value = 0.6
    for o in objs:
        o.data.materials.clear(); o.data.materials.append(cloth if 'thobe' in o.name else skin)
        bpy.context.view_layer.objects.active = o
        o.data.shade_smooth() if hasattr(o.data, 'shade_smooth') else None
    gp = bpy.ops.mesh.primitive_plane_add(size=8); g = bpy.context.active_object; gm = bpy.data.materials.new('g'); gm.diffuse_color = (0.55, 0.5, 0.45, 1)
    s = bpy.context.scene; s.render.engine = 'BLENDER_EEVEE_NEXT'; s.render.resolution_x = 700; s.render.resolution_y = 1000
    s.render.filepath = path; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    rig, body, thobe = build()
    if 'render' in args: look(os.path.join(out, 'step_a.png'), [body] + thobe)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, 'man.blend'))
    print('DONE', len(body.data.vertices), [len(o.data.vertices) for o in thobe])

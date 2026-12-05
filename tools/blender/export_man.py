# Export the retargeted MPFB man (man_anim.blend) as one skinned mesh + the 10 clips, for the game.
#   blender -b <out>/man_anim.blend --python tools/blender/export_man.py -- <out.glb>
# Vertex colour COLOR_0 carries per-vertex data for the game (app/src/world/humanModel.ts, dressedFromBlender):
#   R = region (0 head, 1/3 skin, 2/3 cloth, 1 foot), G = height above the ground / body height.
import bpy, bmesh, sys
out = sys.argv[sys.argv.index('--') + 1]
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
meshes = [o for o in bpy.data.objects if o.type == 'MESH' and o.parent == rig]
for o in [o for o in bpy.data.objects if o.type not in ('ARMATURE',) and o not in meshes]: bpy.data.objects.remove(o)
H = max(v.co.z for o in meshes for v in o.data.vertices)
bones = {b.name for b in rig.data.bones}
def dom(o, v):
    best, n = 0, ''
    for g in v.groups:
        nm = o.vertex_groups[g.group].name
        if nm in bones and g.weight > best: best, n = g.weight, nm
    return n
neck_z = rig.data.bones['neck_01'].head_local.z
for o in meshes:
    me = o.data
    if 'aw' in me.color_attributes: me.color_attributes.remove(me.color_attributes['aw'])
    ca = me.color_attributes.new('aw', 'FLOAT_COLOR', 'POINT')
    cloth = 'thobe' in o.name
    for v in me.vertices:
        d = dom(o, v)
        if cloth: r = 2 / 3
        elif d == 'Head' or (d == 'neck_01' and v.co.z > neck_z + 0.04): r = 0.0
        elif d.startswith(('foot_', 'ball_')) or v.co.z < 0.13: r = 1.0
        else: r = 1 / 3
        ca.data[v.index].color = (r, v.co.z / H, 0, 1)
    me.color_attributes.active_color = ca
    for g in list(o.vertex_groups):                    # only bone weights go to the game
        if g.name not in bones: o.vertex_groups.remove(g)
bpy.ops.object.select_all(action='DESELECT')
for o in meshes: o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
# strict rule (Edward, 5 Dec): measure the hem against the ankle joint before export; Suite R reads this
cloth_low = min(v.co.z for o in meshes if 'thobe' in o.name for v in o.data.vertices)
ankle = max(rig.data.bones['foot_l'].head_local.z, rig.data.bones['foot_r'].head_local.z)
assert cloth_low >= ankle + 0.02 - 1e-6, f'thobe hem {cloth_low:.3f} m is below the ankle limit {ankle + 0.02:.3f} m'
# hard rule 1 (no faces), measured: eyes, a nose or lips would show as creases on the head. The sharpest angle
# between neighbouring faces of the head must stay small (a smooth egg is a few degrees). Suite R reads this.
import math
crease = 0.0
for o in meshes:
    if 'thobe' in o.name: continue
    me = o.data; ca = me.color_attributes['aw']
    head = {v.index for v in me.vertices if ca.data[v.index].color[0] < 0.01}
    faces = [f for f in me.polygons if all(i in head for i in f.vertices)]
    by_edge = {}
    for f in faces:
        for k in f.edge_keys: by_edge.setdefault(k, []).append(f.normal.copy())
    for ns in by_edge.values():
        if len(ns) == 2: crease = max(crease, math.degrees(ns[0].angle(ns[1], 0)))
MEASURE = {'hemM': round(cloth_low, 4), 'ankleM': round(ankle, 4), 'heightM': round(H, 4), 'headCreaseDeg': round(crease, 1)}
print('HEAD CREASE', round(crease, 1))
bpy.ops.object.join(); man = bpy.context.active_object; man.name = 'Man'
for m in man.data.materials: pass
man.data.materials.clear()
bm = bmesh.new(); bm.from_mesh(man.data); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(man.data); bm.free()
rig.name = 'Armature'
for a in bpy.data.actions: a.use_fake_user = True
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_animations=True,
    export_animation_mode='ACTIONS', export_skins=True, export_all_influences=False, export_def_bones=False,
    export_vertex_color='ACTIVE', export_attributes=False, export_normals=True, export_texcoords=False,
    export_materials='NONE', export_apply=False, export_yup=True, export_force_sampling=True, export_frame_step=1,
    export_optimize_animation_size=True)
print('EXPORTED', out, len(man.data.vertices), [a.name for a in bpy.data.actions])
import json, os
json.dump(MEASURE, open(os.path.splitext(out)[0] + '.measure.json', 'w'))

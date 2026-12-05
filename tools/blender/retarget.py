# Retarget the game's animation clips (Quaternius, CC0, in app/public/models/man.glb) onto the MPFB body built by
# build_people.py, then export one glb the game can load. Headless:
#   blender -b <out>/man.blend --python tools/blender/retarget.py -- <out> <source man.glb> [preview]
# Method: for every frame and every matched bone, the target's world rotation = source world rotation × inverse of
# the source rest × the target rest (rotation deltas measured from each rig's own rest pose), applied in hierarchy order
# with no viewport updates. The pelvis also gets the source's root motion, scaled by leg length.
import bpy, sys, os, math
from mathutils import Matrix, Quaternion, Vector
args = sys.argv[sys.argv.index('--') + 1:]
out, src_path = args[0], args[1]

tgt = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
for b in tgt.data.bones:                       # the game expects Quaternius names
    if b.name == 'head': b.name = 'Head'
    if b.name == 'Root': b.name = 'root'
for o in bpy.data.objects:                     # vertex groups follow the bone names
    if o.type == 'MESH':
        for g in o.vertex_groups:
            if g.name == 'head': g.name = 'Head'
            if g.name == 'Root': g.name = 'root'
bpy.ops.import_scene.gltf(filepath=src_path)
src = next(o for o in bpy.context.selected_objects if o.type == 'ARMATURE')
for o in list(bpy.context.selected_objects):    # source meshes are not needed
    if o.type == 'MESH': bpy.data.objects.remove(o)
CLIPS = {'Idle_Loop', 'Idle_Talking_Loop', 'Walk_Loop', 'Walk_Formal_Loop',
           'Sitting_Idle_Loop', 'Sitting_Talking_Loop', 'Interact', 'PickUp_Table', 'Fixing_Kneeling', 'Push_Loop'}
clean = lambda n: n.replace('_Armature', '').split('.')[0]
actions = [a for a in bpy.data.actions if clean(a.name) in CLIPS]
print('ACTIONS', [a.name for a in actions])

pairs = [b.name for b in tgt.data.bones if b.name in src.pose.bones]
order = [b.name for b in tgt.data.bones]       # bones are stored parent-before-child
def rot3(m): return m.to_3x3().normalized()
Ws = src.matrix_world; Wt = tgt.matrix_world
rest_s = {n: rot3(Ws @ src.data.bones[n].matrix_local) for n in pairs}
rest_t = {n: rot3(Wt @ tgt.data.bones[n].matrix_local) for n in pairs}
# The rigs rest in different poses (source T-pose, MPFB A-pose). Align each target bone's rest direction to the
# source's first (minimal world rotation), so rotation changes are measured from the same pose on both rigs.
def bdir(arm, w, n): b = arm.data.bones[n]; return ((w @ b.tail_local) - (w @ b.head_local)).normalized()
for n in pairs:
    align = bdir(tgt, Wt, n).rotation_difference(bdir(src, Ws, n)).to_matrix()
    rest_t[n] = align @ rest_t[n]
leg = lambda arm, w: (w @ arm.data.bones['pelvis'].head_local).z
scale = leg(tgt, Wt) / max(1e-4, leg(src, Ws))
src_pelvis_rest = Ws @ src.data.bones['pelvis'].head_local
tgt_pelvis_rest = Wt @ tgt.data.bones['pelvis'].head_local
Wt_inv = Wt.inverted(); Wt_rot_inv = rot3(Wt).inverted()

for pb in tgt.pose.bones: pb.rotation_mode = 'QUATERNION'   # MPFB defaults to Euler; keys are quaternions
if not tgt.animation_data: tgt.animation_data_create()
if not src.animation_data: src.animation_data_create()
sc = bpy.context.scene
for act in actions:
    src.animation_data.action = act
    f0, f1 = int(act.frame_range[0]), int(act.frame_range[1])
    new = bpy.data.actions.new('RT_' + clean(act.name)); new.use_fake_user = True
    tgt.animation_data.action = new
    for f in range(f0, f1 + 1):
        sc.frame_set(f)
        arm = {}
        for n in order:
            tb = tgt.data.bones[n]; pb = tgt.pose.bones[n]
            if tb.parent: base = arm[tb.parent.name] @ (tb.parent.matrix_local.inverted() @ tb.matrix_local)
            else: base = tb.matrix_local.copy()
            if n in rest_s:
                ws = rot3(Ws @ src.pose.bones[n].matrix)
                want_world = ws @ rest_s[n].inverted() @ rest_t[n]
                want = Wt_rot_inv @ want_world                           # armature space
                basis_rot = base.to_3x3().normalized().inverted() @ want
                basis = basis_rot.to_4x4()
                if n == 'pelvis':                                        # root motion, scaled to this body
                    sp = Ws @ (src.pose.bones[n].matrix.translation)
                    wp = tgt_pelvis_rest + (sp - src_pelvis_rest) * scale
                    ap = Wt_inv @ wp
                    basis.translation = base.inverted() @ ap
            else:
                basis = Matrix.Identity(4)
            pb.matrix_basis = basis
            arm[n] = base @ basis
            if n in rest_s:
                pb.keyframe_insert('rotation_quaternion', frame=f, group=n)
                if n == 'pelvis': pb.keyframe_insert('location', frame=f, group=n)
    print('RETARGETED', act.name, f0, f1)
bpy.data.objects.remove(src)
for a in actions: bpy.data.actions.remove(a)
for a in bpy.data.actions: a.name = a.name.replace('RT_', '')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, 'man_anim.blend'))

if 'preview' in args:                                                  # filmstrip of every clip, for review
    cam = bpy.data.objects.get('cam')
    for a in [x for x in bpy.data.actions if x.use_fake_user]:
        tgt.animation_data.action = a
        f0, f1 = int(a.frame_range[0]), int(a.frame_range[1])
        for k, f in enumerate([f0 + (f1 - f0) * i // 3 for i in range(4)]):
            sc.frame_set(f); sc.render.resolution_x = 360; sc.render.resolution_y = 520
            sc.render.filepath = os.path.join(out, f'clip_{a.name}_{k}.png'); bpy.ops.render.render(write_still=True)
print('DONE')

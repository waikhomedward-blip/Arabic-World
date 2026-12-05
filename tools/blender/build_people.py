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

def rebuild_head(body, c, rx, ry, rz):
    """Hard rule 1, made certain: projecting the face onto an egg leaves its folds (eye sockets, lips, ears) as
    overlapping layers that still shade like features. So every body vertex of the head above the jaw is removed
    and the hole is closed with a clean egg cap, ring by ring from the cut edge to the crown."""
    me = body.data; bm = bmesh.new(); bm.from_mesh(me)
    dl = bm.verts.layers.deform.active
    gi = {g.name: g.index for g in body.vertex_groups}
    hb, bg = gi['head'], gi['body']
    cut = c.z - rz * 0.8
    def dom_head(v):
        w = v[dl]; best = max(((w[k], k) for k in w.keys() if body.vertex_groups[k].name in BONES), default=(0, -1))
        return best[1] == hb
    nb_i = gi['neck_01']
    def dom_any(v):
        w = v[dl]; return max(((w[k], k) for k in w.keys() if body.vertex_groups[k].name in BONES), default=(0, -1))[1]
    gone = [v for v in bm.verts if bg in v[dl] and v.co.z > cut and (dom_head(v) or (dom_any(v) == nb_i and (v.co - c).length < max(rx, ry) * 1.25))]
    bmesh.ops.delete(bm, geom=gone, context='VERTS')
    edge = [e for e in bm.edges if e.is_boundary and all(bg in v[dl] and v.co.z > cut - 0.06 and abs(v.co.x - c.x) < rx * 1.6 for v in e.verts)]
    # walk the boundary into one ordered loop
    nb = {}
    for e in edge:
        a, b = e.verts; nb.setdefault(a, []).append(b); nb.setdefault(b, []).append(a)
    loops, seen = [], set()
    for st in nb:
        if st in seen: continue
        lp = [st]; prev = None; seen.add(st)
        while True:
            nxt = [x for x in nb[lp[-1]] if x is not prev and (x not in seen or x is st)]
            if not nxt or nxt[0] is st: break
            prev = lp[-1]; lp.append(nxt[0]); seen.add(nxt[0])
        loops.append(lp)
    print('LOOPS', [(len(l), round(min(v.co.z for v in l) - c.z, 3), round(max(v.co.z for v in l) - c.z, 3), round(sum(v.co.y for v in l) / len(l) - c.y, 3)) for l in loops])
    loop = max(loops, key=len)
    # any other loop is the rim of the mouth's inner surface; drop that whole piece if it is now an island
    outer = set(loop)
    for lp in loops:
        if lp is loop: continue
        isle, todo = set(lp), list(lp)
        while todo:
            v = todo.pop()
            for e in v.link_edges:
                w = e.other_vert(v)
                if w not in isle: isle.add(w); todo.append(w)
        assert not (isle & outer), 'inner loop is joined to the head surface'
        print('ISLAND removed', len(isle))
        bmesh.ops.delete(bm, geom=list(isle), context='VERTS')
    M = 14; rows = [loop]
    for j in range(1, M):
        f = j / M; row = []
        for b in loop:
            d = b.co - c; th = math.atan2(d.y / ry, d.x / rx)
            ph0 = math.asin(max(-1, min(1, d.z / rz)))
            ph = ph0 + (math.pi / 2 - ph0) * f
            egg = c + Vector((rx * math.cos(ph) * math.cos(th), ry * math.cos(ph) * math.sin(th), rz * math.sin(ph)))
            v = bm.verts.new(egg); v[dl][hb] = 1.0; v[dl][bg] = 1.0; row.append(v)
        rows.append(row)
    pole = bm.verts.new(c + Vector((0, 0, rz))); pole[dl][hb] = 1.0; pole[dl][bg] = 1.0
    n = len(loop)
    for j in range(M - 1):
        for i in range(n):
            bm.faces.new((rows[j][i], rows[j][(i + 1) % n], rows[j + 1][(i + 1) % n], rows[j + 1][i]))
    for i in range(n): bm.faces.new((rows[-1][i], rows[-1][(i + 1) % n], pole))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    # soften the seam where the cap meets the jaw: relax two rings above it and two below
    band = set(loop) | set(rows[1]) | set(rows[2])
    for _ in range(2): band |= {e.other_vert(v) for v in list(band) for e in v.link_edges if e.other_vert(v).co.z < cut + 0.01}
    for _ in range(6): bmesh.ops.smooth_vert(bm, verts=list(band), factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    for f in bm.faces: f.smooth = True
    bm.to_mesh(me); bm.free()
    print('HEAD rebuilt: removed', len(gone), 'verts, loop', n)

def inflate(o, dist_fn):
    me = o.data; me.calc_normals_split() if hasattr(me, 'calc_normals_split') else None
    for v in me.vertices: v.co += v.normal * dist_fn(v.co)

def build(name='man', **macro):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    body, rig = new_human(**macro)
    H = body.dimensions.z
    BONES.clear(); BONES.update(b.name for b in rig.data.bones)
    c, rx, ry, rz = smooth_head(body, rig)
    rebuild_head(body, c, rx, ry, rz)
    hip = rig.data.bones['pelvis'].head_local.z
    # STRICT RULE (Edward, 5 Dec): the thobe never falls below the ankle. Hem >= ankle joint + 2 cm, folds included.
    hem_z = rig.data.bones['foot_l'].head_local.z + 0.025
    neck_top = rig.data.bones['neck_01'].head_local.z + 0.03
    keepb = {'pelvis', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r',
             'lowerarm_l', 'lowerarm_r', 'neck_01', 'thigh_l', 'thigh_r'}
    full = split(body, ['body'], name + '_bodyfull')
    thobe = make_thobe(name, full, rig, hip, hem_z)
    thobe = drape(thobe, full, hip, rig)
    sleeve_weights(thobe, rig)
    bpy.data.objects.remove(full)
    # body: keep only what shows (head, neck, hands, feet); helpers go
    keep = split(body, ['body'], name + '_body')
    # the legs never show under an ankle-length robe: remove them (feet and ankles stay)
    ankle = 0.13 * H / 1.78
    # Skin under the cloth is removed, not just sunk: sinking it 1.5 cm still let it poke through at the shoulder,
    # chest and side in motion (RC-6, seen in the motion harness). Kept: head, neck inside the collar, hands with
    # 7 cm of wrist (seen inside the cuff), feet. The cloth is drawn double-sided so its inside reads as cloth.
    wrist = {s: rig.data.bones['hand_' + s].head_local for s in 'lr'}
    hidden = []
    for v in keep.data.vertices:
        b = dominant(keep, v)
        if b not in keepb or not (ankle < v.co.z < neck_top - 0.04): continue
        if b.startswith('lowerarm_') and (v.co - wrist[b[-1]]).length < 0.07: continue
        hidden.append(v.index)
    hidden = set(hidden)
    bm = bmesh.new(); bm.from_mesh(keep.data)
    dl = bm.verts.layers.deform.active; gn = {g.index: g.name for g in keep.vertex_groups}
    def dom2(v):
        best, n = 0, ''
        for gi, w in v[dl].items():
            if gn[gi] in BONES and w > best: best, n = w, gn[gi]
        return n
    bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index in hidden or (dom2(v) in ('thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'pelvis') and v.co.z > ankle)], context='VERTS')
    bm.to_mesh(keep.data); bm.free()
    bpy.data.objects.remove(body)
    th = [thobe]
    for o in [keep] + th:
        o.modifiers.clear(); m = o.modifiers.new('Armature', 'ARMATURE'); m.object = rig; o.parent = rig
    return rig, keep, th

SLEEVE, SLEEVE_ORDER = {}, []
def sleeve_weights(th, rig=None):
    """The sleeve's top sets into the shoulder like a seam: near the shoulder it follows the collarbone and chest,
    and hands over to the upper arm by a third of the way down. So lowering the arm folds the cloth at the armpit
    instead of lifting a shoulder pad."""
    vg = {g.name: g for g in th.vertex_groups}
    for i, (sd, t) in SLEEVE.items():
        b = min(1.0, max(0.0, (t - 0.06) / 0.26)); b = b * b * (3 - 2 * b)
        v = th.data.vertices[i]
        cur = {th.vertex_groups[g.group].name: g.weight * b for g in v.groups}
        for n, w in (('clavicle_' + sd, 0.65), ('spine_03', 0.35)): cur[n] = cur.get(n, 0) + w * (1 - b)
        tot = sum(cur.values()) or 1
        for n, w in cur.items():
            if n in vg: vg[n].add([i], w / tot, 'REPLACE')
    # the body of the robe follows only the spine: arm bones never dent the chest (they did: bulges like a bust)
    armpit = min(rig.data.bones['upperarm_l'].head_local.z, rig.data.bones['upperarm_r'].head_local.z) - 0.07
    armish = ('upperarm_', 'lowerarm_', 'hand_')
    for v in th.data.vertices:
        if v.index in SLEEVE: continue
        cur = {th.vertex_groups[g.group].name: g.weight for g in v.groups}
        drop = [n for n in cur if n.startswith(armish + ('clavicle_',)) and v.co.z < armpit]   # above the armpit the shoulder still carries it
        if not drop: continue
        for n in drop: vg[n].remove([v.index]); cur.pop(n)
        if not cur: cur = {'spine_03': 1.0}
        tot = sum(cur.values())
        for n, w in cur.items(): vg[n].add([v.index], w / tot, 'REPLACE')
    # spread the weights so the cloth bends in long curves, not in rolls between bones
    me = th.data; nbr = [[] for _ in me.vertices]
    for e in me.edges: a, b = e.vertices; nbr[a].append(b); nbr[b].append(a)
    W = [{th.vertex_groups[g.group].name: g.weight for g in v.groups} for v in me.vertices]
    for _ in range(8):
        new = []
        for i, w in enumerate(W):
            acc = {}
            for j in nbr[i]:
                for n, x in W[j].items(): acc[n] = acc.get(n, 0) + x / len(nbr[i])
            m = {n: 0.5 * w.get(n, 0) + 0.5 * acc.get(n, 0) for n in set(w) | set(acc)}
            new.append(m)
        W = new
    for i, w in enumerate(W):
        w = {n: x for n, x in w.items() if x > 0.01}; tot = sum(w.values()) or 1
        for g in list(me.vertices[i].groups): th.vertex_groups[g.group].remove([i])
        for n, x in sorted(w.items(), key=lambda kv: -kv[1])[:4]: vg[n].add([i], x / tot, 'REPLACE')

def make_thobe(name, body, rig, hip, hem_z):
    """A tailored thobe, built like a garment: one tube from collar to hem (oval per height from the body plus ease;
    straight below the chest, a gentle flare to the hem) and two set-in sleeves along the arm bones. Weights are
    copied from the body, then the robe hangs from the hips (robe_weights)."""
    B = rig.data.bones
    cx, cy = B['pelvis'].head_local.x, B['pelvis'].head_local.y
    chest = B['spine_03'].head_local.z
    shoulder = (B['clavicle_l'].head_local.z + B['clavicle_r'].head_local.z) / 2
    neck = B['neck_01'].head_local.z
    arms = {s: (B['upperarm_' + s].head_local.copy(), B['hand_' + s].head_local.copy()) for s in 'lr'}
    def on_arm(co):
        for sd in 'lr':
            p0, p1 = arms[sd]; ax = p1 - p0; L = ax.length; u = ax.normalized()
            t = (co - p0).dot(u) / L
            if t > -0.05 and (co - (p0 + u * max(0, t) * L)).length < 0.11: return True
        return False
    # body envelope per 2 cm band (left, right, front, back half-widths), torso only
    env = {}
    for v in body.data.vertices:
        if v.co.z > neck + 0.02 or v.co.z < hem_z - 0.02 or on_arm(v.co) or abs(v.co.x - cx) > 0.22: continue   # hands hang beside the hips
        k = int(v.co.z / 0.02); e = env.setdefault(k, [0.0, 0.0, 0.0, 0.0])
        dx, dy = v.co.x - cx, v.co.y - cy
        e[0] = max(e[0], dx); e[1] = max(e[1], -dx); e[2] = max(e[2], -dy); e[3] = max(e[3], dy)
    def width(z):
        k = int(z / 0.02)
        near = [env[x] for x in range(k - 2, k + 3) if x in env]
        return [max(e[j] for e in near) for j in range(4)] if near else [0.12, 0.12, 0.1, 0.1]
    cw = [max(a, b) for a, b in zip(width(chest), width(chest - 0.06))]
    armpit = min(arms['l'][0].z, arms['r'][0].z) - 0.07
    SEG = 48; rings = []; SLEEVE.clear(); SLEEVE_ORDER.clear()
    # band collar: a short upright band close round the neck (thobes have no roll or cowl)
    nk = [v.co for v in body.data.vertices if abs(v.co.z - (neck + 0.03)) < 0.012 and abs(v.co.x - cx) < 0.09]
    nwx = max(abs(p.x - cx) for p in nk); nwy = max(abs(p.y - cy) for p in nk)
    band = [nwx + 0.013, nwx + 0.013, nwy + 0.013, nwy + 0.013]
    z = neck + 0.04; top = neck; run = None
    while z > hem_z - 1e-6:
        w = width(z)
        if z < chest: w = [max(a, c * 0.97) for a, c in zip(w, cw)]           # hangs straight below the chest
        if z < armpit:                                                         # a man's robe: never narrower going down
            run = w = [max(a, b) for a, b in zip(w, run)] if run else w        # from the armpit (no waist, no hourglass)
            run = list(w)
        if z < hip: f = 1 + 0.10 * ((hip - z) / (hip - hem_z)) ** 1.4; w = [a * f for a in w]   # gentle flare
        ease = 0.012 if z > shoulder else 0.035
        if z > armpit:                                                         # above the armpit the sleeve takes over:
            w = [min(a, cw[j] * 1.02) if j < 2 else a for j, a in enumerate(w)]  # no square shoulder shelf
        if z >= neck - 1e-6:
            rings.append((z, list(band))); z -= 0.01; continue
        if z > shoulder:                                                       # collar seam to shoulder: follow the slope
            w = [min(a, b - ease + (top - z) * 2.4) for a, b in zip(w, band)]
        rings.append((z, [a + ease for a in w])); z -= 0.02 if z < shoulder else 0.01
    rings[-1] = (hem_z, rings[-1][1])
    bm = bmesh.new(); grid = []
    for z, (l, r, fr, bk) in rings:
        row = []
        for k in range(SEG):
            a = 2 * math.pi * k / SEG; c, s_ = math.cos(a), math.sin(a)
            x = cx + (l if c >= 0 else r) * c; y = cy + (bk if s_ >= 0 else fr) * s_
            row.append(bm.verts.new((x, y, z)))
        grid.append(row)
    for i in range(len(grid) - 1):
        for k in range(SEG):
            bm.faces.new((grid[i][k], grid[i][(k + 1) % SEG], grid[i + 1][(k + 1) % SEG], grid[i + 1][k]))
    # sleeves: tubes from inside the shoulder to the wrist, wide, a little narrower at the cuff
    for sd in 'lr':
        p0, p1 = arms[sd]; u = (p1 - p0).normalized(); L = (p1 - p0).length
        start = p0 - u * 0.06                                                  # set well into the shoulder
        ref = Vector((0, 0, 1)); side = u.cross(ref).normalized(); upv = side.cross(u).normalized()
        SS, RS = 24, 26; srows = []
        for j in range(RS + 1):
            t = j / RS; c0 = start + u * ((L + 0.05 - 0.005) * t)
            r = 0.082 * (1 - t) + 0.066 * t                                    # loose, nearly straight, a little narrower at the cuff
            # a set-in sleeve: near the shoulder its upper half lies down along the shoulder slope (no ridge above it)
            flat = 0.35 + 0.65 * min(1.0, t / 0.3)
            srows.append([bm.verts.new(c0 + (side * math.cos(2 * math.pi * k / SS) + upv * math.sin(2 * math.pi * k / SS) * (flat if math.sin(2 * math.pi * k / SS) > 0 else 1)) * r) for k in range(SS)])
            for v in srows[-1]: SLEEVE[len(SLEEVE_ORDER)] = (sd, t); SLEEVE_ORDER.append(v)
        for j in range(RS):
            for k in range(SS):
                bm.faces.new((srows[j][k], srows[j][(k + 1) % SS], srows[j + 1][(k + 1) % SS], srows[j + 1][k]))
    bm.verts.index_update()
    remap = {v.index: SLEEVE[k] for k, v in enumerate(SLEEVE_ORDER)}; SLEEVE.clear(); SLEEVE.update(remap); SLEEVE_ORDER.clear()
    me = bpy.data.meshes.new(name + '_thobe'); bm.normal_update(); bm.to_mesh(me); bm.free()
    th = bpy.data.objects.new(name + '_thobe', me); bpy.context.scene.collection.objects.link(th)
    for f in me.polygons: f.use_smooth = True
    # recalc normals outward
    bpy.context.view_layer.objects.active = th; th.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    # skin weights from the body (nearest surface), then the robe hangs from the hips
    for g in body.vertex_groups:
        if g.name in BONES: th.vertex_groups.new(name=g.name)
    dt = th.modifiers.new('w', 'DATA_TRANSFER'); dt.object = body; dt.use_vert_data = True
    dt.data_types_verts = {'VGROUP_WEIGHTS'}; dt.vert_mapping = 'POLYINTERP_NEAREST'; dt.layers_vgroup_select_src = 'ALL'; dt.layers_vgroup_select_dst = 'NAME'
    bpy.context.view_layer.objects.active = th; bpy.ops.object.modifier_apply(modifier=dt.name)
    for g in list(th.vertex_groups):
        if g.name not in BONES: th.vertex_groups.remove(g)
    return th

def loosen(upper, rig, hip):
    """A thobe hangs from the shoulders: below the chest the cloth falls straight (never following waist or belly),
    each height is a smooth oval with 3.5 cm of ease, and sleeves are wide tubes around the arm bones."""
    B = rig.data.bones
    cx, cy = B['pelvis'].head_local.x, B['pelvis'].head_local.y
    chest = B['spine_03'].head_local.z
    shoulder = (B['clavicle_l'].head_local.z + B['clavicle_r'].head_local.z) / 2
    arms = {s: (B['upperarm_' + s].head_local, B['hand_' + s].head_local) for s in 'lr'}
    me = upper.data
    gnames = {g.index: g.name for g in upper.vertex_groups}
    def bone_of(v):
        best, n = 0, ''
        for g in v.groups:
            nm = gnames[g.group]
            if nm in BONES and g.weight > best: best, n = g.weight, nm
        return n
    torso, sleeves = [], []
    def on_arm(v):                                   # by geometry, so underarm vertices go with their sleeve
        sd = 'l' if v.co.x > cx else 'r'; p0, p1 = arms[sd]; ax = p1 - p0; L = ax.length
        t = (v.co - p0).dot(ax.normalized()) / L
        return t > 0.08 and (v.co - (p0 + ax.normalized() * t * L)).length < 0.13
    for v in me.vertices:
        (sleeves if on_arm(v) else torso).append(v)
    # envelope per 2 cm band: half-widths left/right/front/back
    band = lambda z: int(z / 0.02)
    env = {}
    for v in torso:
        e = env.setdefault(band(v.co.z), [0, 0, 0, 0])
        dx, dy = v.co.x - cx, v.co.y - cy
        e[0] = max(e[0], dx); e[1] = max(e[1], -dx); e[2] = max(e[2], -dy); e[3] = max(e[3], dy)  # left, right, front(-y), back(+y)
    ks = sorted(env)
    ref = env[min(ks, key=lambda k: abs(k - band(chest)))]
    for k in ks:                                     # below the chest: never narrower than the chest (cloth hangs)
        if k * 0.02 < chest: env[k] = [max(a, b * 0.98) for a, b in zip(env[k], ref)]
    for i in range(len(ks)):                         # soften band-to-band jumps
        k = ks[i]; nb = [env[x] for x in ks[max(0, i - 2): i + 3]]
        env[k] = [sum(e[j] for e in nb) / len(nb) for j in range(4)]
    ease = 0.035
    for v in torso:
        if v.co.z > shoulder + 0.01: v.co += v.normal * 0.012; continue     # collar and shoulder tops: just off the skin
        e = env[band(v.co.z)]
        dx, dy = v.co.x - cx, v.co.y - cy
        a = (e[0] if dx >= 0 else e[1]) + ease; b = (e[2] if dy < 0 else e[3]) + ease
        ang = math.atan2(dy / b, dx / a)
        tx, ty = cx + a * math.cos(ang), cy + b * math.sin(ang)
        w = min(1.0, max(0.0, (shoulder - v.co.z) / 0.08))                  # blend in below the shoulder line
        v.co.x += (tx - v.co.x) * w; v.co.y += (ty - v.co.y) * w
    for v in sleeves:                                 # wide sleeves, a little narrower at the cuff
        sd = 'l' if v.co.x > cx else 'r'
        p0, p1 = arms[sd]; ax = (p1 - p0); L = ax.length; ax = ax.normalized()
        t = min(1.0, max(0.0, (v.co - p0).dot(ax) / L))
        foot = p0 + ax * (t * L); d = v.co - foot
        if d.length < 1e-5: continue
        r = 0.088 * (1 - t) + 0.062 * t
        v.co = foot + d.normalized() * max(d.length + 0.012, r)

def apply_mod(o, m):
    bpy.context.view_layer.objects.active = o
    for x in o.modifiers:
        if x.type == 'ARMATURE': x.show_viewport = False
    bpy.ops.object.modifier_apply(modifier=m.name)

def drape(th, body, hip, rig):
    """Cloth simulation: everything above the hips is pinned; below, the robe falls and folds over the body."""
    col = body.copy(); col.data = body.data.copy(); bpy.context.scene.collection.objects.link(col)
    col.modifiers.clear(); col.modifiers.new('c', 'COLLISION'); col.collision.thickness_outer = 0.012; col.collision.cloth_friction = 6
    pin = th.vertex_groups.new(name='aw_pin')
    pin.add([v.index for v in th.data.vertices if v.co.z > hip - 0.04], 1.0, 'REPLACE')
    cl = th.modifiers.new('cloth', 'CLOTH'); st = cl.settings
    st.quality = 6; st.mass = 0.25; st.tension_stiffness = 14; st.compression_stiffness = 14; st.shear_stiffness = 6
    st.bending_stiffness = 0.12; st.air_damping = 1.5; st.vertex_group_mass = 'aw_pin'
    cl.collision_settings.distance_min = 0.008
    sc = bpy.context.scene; sc.frame_start = 1; sc.frame_end = 60
    cl.point_cache.frame_start = 1; cl.point_cache.frame_end = 60
    for f in range(1, 61): sc.frame_set(f)
    bpy.context.view_layer.objects.active = th; bpy.ops.object.modifier_apply(modifier=cl.name)
    sc.frame_set(1); bpy.data.objects.remove(col); th.vertex_groups.remove(th.vertex_groups['aw_pin'])
    lift_hem(th, rig)
    robe_weights(th, hip)
    return th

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
    pin = th.vertex_groups.get('aw_pin') or th.vertex_groups.new(name='aw_pin')     # the whole upper is pinned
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
    lift_hem(th, rig)
    robe_weights(th, hip)
    return th

def lift_hem(th, rig):
    """Strict rule: nothing of the robe below the ankle joint + 2 cm (cloth simulation can sag; this lifts it)."""
    limit = rig.data.bones['foot_l'].head_local.z + 0.02
    for v in th.data.vertices:
        if v.co.z < limit: v.co.z = limit
    low = min(v.co.z for v in th.data.vertices)
    assert low >= limit - 1e-6, f'hem {low:.3f} below ankle limit {limit:.3f}'
    print('HEM', round(low, 3), 'ANKLE', round(limit - 0.02, 3))

def robe_weights(th, hip):
    """Below the waist a robe hangs from the hips and is pushed by the legs, never split by them: the pelvis carries
    it, each thigh pulls only gently (more toward the hem), blended smoothly across the middle."""
    G = {n: (th.vertex_groups.get(n) or th.vertex_groups.new(name=n)) for n in ('pelvis', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r')}
    bone_groups = [g for g in th.vertex_groups if g.name in BONES]
    zs = [v.co.z for v in th.data.vertices]; zb = min(zs)
    top = hip + 0.02
    for v in th.data.vertices:
        if v.co.z >= top: continue
        t = min(1.0, (top - v.co.z) / (top - zb))
        for g in bone_groups: g.remove([v.index])
        legs = 0.5 * t ** 1.1
        side = min(1.0, max(0.0, 0.5 + v.co.x / 0.16))            # +x is the left leg
        G['pelvis'].add([v.index], 1.0 - legs, 'REPLACE')
        if legs > 0:
            G['thigh_l'].add([v.index], legs * side, 'REPLACE')
            G['thigh_r'].add([v.index], legs * (1 - side), 'REPLACE')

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

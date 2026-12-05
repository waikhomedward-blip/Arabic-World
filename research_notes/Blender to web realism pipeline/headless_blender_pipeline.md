# Headless Blender pipeline for realistic, face-free, phone-ready characters (three.js r170)

Research date: 5 Dec 2026. Method: MPFB2 source cloned and read directly (github.com/makehumancommunity/mpfb2, HEAD d9648f3, 26 Nov 2026, extension version 2.0.18), plus web search. Note on access: from this cloud session `static.makehumancommunity.org` and `docs.blender.org` did NOT resolve (network allowlist), so those pages are cited from search-result snippets only; anything taken from them should be re-checked once those hosts are allowed. No Blender binary is installed in the session (`which blender` empty; 4 cores), so nothing below was executed — scripts are assembled from source code and docs, not tested.

Project-rule note: MPFB's own sample scripts use example asset and variable names that do not fit this project's all-male cast; they are deliberately not reproduced here. Use only male macro settings and pick male skin files by listing the pack (see below).

## 1. MPFB2 fully headless: install, create a male human, game-engine rig, skin, no eyes/brows/lashes, asset packs

### Takeaway
Yes, MPFB2 is designed to be scriptable and its own test suite runs in background mode (`blender -b file.blend -P test_headless.py`); the documented API is `HumanService.create_human()`, `HumanObjectProperties.set_value()`, `TargetService.reapply_macro_details()`, `HumanService.add_builtin_rig(basemesh, "game_engine")`, `HumanService.set_character_skin(..., skin_type="GAMEENGINE")`. A fresh basemesh carries no eyes/eyebrows/eyelashes — those are separate MHCLO "bodypart" assets you simply never add, which suits the no-face rule; the head still has modelled facial relief (nose/lips/eye sockets) in the mesh itself, which must be smoothed away.

### Cited Findings
- MPFB is a Blender extension: manifest `id = "mpfb"`, `version = "2.0.18"`, `blender_version_min = "4.2.0"`, licence GPL-3.0-or-later (code) — [mpfb2/src/mpfb/blender_manifest.toml](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/blender_manifest.toml). It is listed on the official extensions platform — [extensions.blender.org/add-ons/mpfb](https://extensions.blender.org/add-ons/mpfb/).
- Headless install: `blender --command extension install-file -r REPO -e /path/to/package.zip`; `-r` names the repository, `-e` enables after install, `--no-prefs` treats user preferences as read-only — [Blender manual, Extensions Command Line Arguments (4.2)](https://docs.blender.org/manual/en/4.2/advanced/command_line/extension_arguments.html). Whether the default local repo id is `user_default` was not confirmed; run `blender --command extension repo-list` first (same page) — see Gaps.
- Official headless pattern: `"$BLENDER_EXE" -b "$SCRIPT_DIR/testdata/test_scene.blend" -P "$SCRIPT_DIR/test_headless.py"` (runs pytest inside Blender) — [mpfb2/test/execute_tests_headless.bash](https://github.com/makehumancommunity/mpfb2/blob/master/test/execute_tests_headless.bash); the README says this runs "without opening the blender GUI" but requires running MPFB from a source clone (symlinked addon dir) — [mpfb2/test/README.md](https://github.com/makehumancommunity/mpfb2/blob/master/test/README.md).
- Importing MPFB from a script: because extension modules get a prefixed package name (e.g. `bl_ext.user_default.mpfb`), every sample uses a `dynamic_import()` helper that scans `sys.modules` for a name ending in `mpfb.services.humanservice` and returns the attribute — [script_samples/01_create_a_basic_human.py](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/01_create_a_basic_human.py). Ten samples exist (basic human, targets, default rig, rigify, skin, body-part assets, list packs, list clothes, list targets, complete FBX export) — [script_samples/index.md](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/index.md).
- Signature: `create_human(mask_helpers=True, detailed_helpers=True, extra_vertex_groups=True, feet_on_ground=True, scale=0.1, macro_detail_dict=None)`; it loads the base mesh, sets each macro via `HumanObjectProperties.set_value`, calls `TargetService.reapply_macro_details`, adds a MASK modifier "Hide helpers" on vertex group `body`, and applies transforms so feet sit on the ground — [humanservice.py L1558-1623](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/humanservice.py).
- Macro keys and defaults: `gender, age, muscle, weight, proportions, height` (+ two more) default 0.5; `race: {asian, caucasian, african}` default 0.33 each — `TargetService.get_default_macro_info_dict()` [targetservice.py L932-956](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/targetservice.py). In `data/targets/macrodetails/macro.json` the Gender macro runs from low to `"high": "male"` over -0.01..1.01, i.e. **gender = 1.0 is fully male** — [macro.json](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/data/targets/macrodetails/macro.json). (One MPFB sample's variable naming implies the opposite; the macro file is authoritative.)
- Individual (non-macro) targets: `TargetService.load_target(obj, os.path.join(LocationService.get_mpfb_data("targets"), "nose", "nose-volume-incr.target.gz"), weight=1.0)` — [script_samples/02](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/02_working_with_modeling_targets.py). The same mechanism can be used to flatten facial features (nose/lips/eye targets with negative "decr" variants) — inference, see below.
- Built-in rigs shipped in `data/rigs/standard/`: `default`, `default_no_toes`, `game_engine`, `mixamo`, `mixamo_unity`, `cmu_mb`, `openpose` (plus Rigify metarigs) — [data/rigs/standard](https://github.com/makehumancommunity/mpfb2/tree/master/src/mpfb/data/rigs/standard). `add_builtin_rig(basemesh, rig_name, *, import_weights=True, operator=None)` — [humanservice.py L1626](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/humanservice.py).
- The `game_engine` rig has 53 bones with Unreal-mannequin names: `Root, pelvis, spine_01..03, neck_01, head, clavicle_l/r, upperarm_l/r, lowerarm_l/r, hand_l/r, thumb/index/middle/ring/pinky_01..03_l/r, thigh_l/r, calf_l/r, foot_l/r, ball_l/r` (read from `rig.game_engine.json`) — [rig.game_engine.json](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/data/rigs/standard/rig.game_engine.json). The `mixamo` rig has 52 bones named `mixamorig:Hips`, `mixamorig:Spine`, ... — [rig.mixamo.json](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/data/rigs/standard/rig.mixamo.json).
- Skin: `set_character_skin(mhmat_file, basemesh, bodyproxy=None, skin_type="ENHANCED_SSS", material_instances=True, ...)`; skin types seen in code: `MAKESKIN`, `GAMEENGINE`, `ENHANCED`, `ENHANCED_SSS` — [docs/services/humanservice.md](https://github.com/makehumancommunity/mpfb2/blob/master/docs/services/humanservice.md), [humanservice.py L150-175](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/humanservice.py). The export sample uses `skin_type="GAMEENGINE"` with the `game_engine` rig and `material_type="GAMEENGINE"` for MHCLO assets — [script_samples/10_complete_character_export_fbx.py](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/10_complete_character_export_fbx.py).
- Skin files are found with `AssetService.find_asset_absolute_path("<name>.mhmat", asset_subdir="skins")`, which returns None if the system pack is not installed — [script_samples/05_setting_skin.py](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/05_setting_skin.py). Eyes/eyebrows/eyelashes/teeth/tongue/hair/clothes are all added explicitly with `HumanService.add_mhclo_asset(path, basemesh, asset_type="Eyes"|"Eyebrows"|...)` — [script_samples/06_adding_basic_assets.py](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/06_adding_basic_assets.py); `unload_mhclo_asset(basemesh, asset)` removes one — [humanservice.md](https://github.com/makehumancommunity/mpfb2/blob/master/docs/services/humanservice.md).
- Export helpers: `ExportService.create_character_copy(basemesh, name_suffix="_export")`, then `ExportService.bake_modifiers_remove_helpers(export_basemesh, bake_masks=True, bake_subdiv=True, remove_helpers=True, also_proxy=True)` before calling an exporter — [script_samples/10](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/10_complete_character_export_fbx.py).
- Low-poly body proxies are a supported asset type (`asset_subdir: "proxymeshes"`, `AssetService.list_proxy_assets()`) — [assetservice.py](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/assetservice.py).
- Asset packs (headless): pack zips are extracted into MPFB's user-data dir by `AssetService.fix_and_extract_asset_pack_zip(zip_path, LocationService.get_user_data())` (the same call the UI "load pack" operator uses) — [assetservice.py L1012](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/assetservice.py), [loadpack.py L92, L248](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/ui/apply_assets/assetlibrary/operators/loadpack.py). The user-data dir defaults to `bpy.utils.extension_path_user("...mpfb")`, overridable by addon preference `mpfb_user_data`; `mpfb_second_root` adds an extra asset "data" directory (subdirs `clothes`, `hair`, ...) — [locationservice.py L29-48](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/services/locationservice.py), [_preferences.py L34-43](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/_preferences.py). After extracting: `AssetService.rescan_pack_metadata()`, `get_pack_names()`, `system_assets_pack_is_installed()` — [script_samples/07](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/07_listing_asset_packs.py).
- Where packs come from: the MakeHuman asset-pack index says MPFB2 users "will want at least the Makehuman system assets" (proxies, eyes, teeth…), installed via MPFB "apply assets → library settings → asset packs" — [Asset Packs index](https://static.makehumancommunity.org/assets/assetpacks/index.html), [Asset Packs FAQ](https://static.makehumancommunity.org/assets/assetpacks/faq.html). Core assets are CC0 but some packs differ (e.g. "System eye materials 03" is CC-BY) — check each pack — [Asset Packs](https://static.makehumancommunity.org/assets/assetpacks.html), [MakeHuman licence](https://static.makehumancommunity.org/about/license.html). A CC0 natural-male skins pack exists per the 2022-11-22 release notes — [Release 2022-11-22](https://static.makehumancommunity.org/assets/assetpacks/release_20221122.html).
- MPFB code licence GPL-3.0+; MPFB assets have their own `LICENSE.ASSETS.md` in the repo — [mpfb2 repo root](https://github.com/makehumancommunity/mpfb2). (Output meshes made with the CC0 base mesh are not GPL; check LICENSE.ASSETS.md before shipping.)

Assembled script (untested, from the sources above):
```bash
# one-time install (extension zip from extensions.blender.org or a source build)
blender --command extension repo-list
blender --command extension install-file -r user_default -e ./mpfb-2.0.18.zip
blender -b --python make_man.py -- --out man_mpfb.glb
```
```python
import bpy, sys, importlib
def imp(mod, key):
    for m in list(sys.modules):
        if m.endswith(mod): return getattr(importlib.import_module(m), key)
    raise ValueError(mod)
HumanService   = imp("mpfb.services.humanservice", "HumanService")
TargetService  = imp("mpfb.services.targetservice", "TargetService")
AssetService   = imp("mpfb.services.assetservice", "AssetService")
LocationService= imp("mpfb.services.locationservice", "LocationService")
ExportService  = imp("mpfb.services.exportservice", "ExportService")
ObjectService  = imp("mpfb.services.objectservice", "ObjectService")

# packs: extract once (CC0 system assets + a male skins pack)
for z in ["/packs/makehuman_system_assets.zip"]:
    AssetService.fix_and_extract_asset_pack_zip(z, LocationService.get_user_data())
AssetService.rescan_pack_metadata()

macro = TargetService.get_default_macro_info_dict()
macro.update(gender=1.0, age=0.5, muscle=0.55, weight=0.5, height=0.55)
macro["race"] = {"asian": 0.2, "caucasian": 0.4, "african": 0.4}
body = HumanService.create_human(macro_detail_dict=macro)
# smooth the face: load "decr" nose/lip/eye targets here with TargetService.load_target(...)
HumanService.add_builtin_rig(body, "game_engine")
skin = AssetService.find_asset_absolute_path("<male skin>.mhmat", asset_subdir="skins")
HumanService.set_character_skin(skin, body, skin_type="GAMEENGINE")
# deliberately NO eyes / eyebrows / eyelashes / teeth / tongue assets
root = ExportService.create_character_copy(body, name_suffix="_export")
mesh = ObjectService.find_object_of_type_amongst_nearest_relatives(root, "Basemesh")
ExportService.bake_modifiers_remove_helpers(mesh, bake_masks=True, bake_subdiv=True, remove_helpers=True, also_proxy=True)
```

### Inferences
- Because no eye/brow/lash meshes are added, the face rule is mostly about geometry: the base head has eye sockets, nose and lips. Options: (a) load "decr" facial targets at weight 1.0 to flatten; (b) after export-copy, sculpt-free smoothing in bpy (select the head vertex group, `bmesh.ops.smooth_vert` many iterations, or a Smooth/Corrective Smooth modifier limited to a "face" vertex group) and then replace the skin texture's face region with a flat tint; (c) cover most of the head with the ghutra and make the visible face area a smooth ovoid. A ghutra hides most of it anyway.
- The skin .mhmat textures contain painted facial features (lips, brows) on the UV face region; for the no-face rule either paint that UV region to flat skin tone in a script (PIL on the albedo, using the head UV island bounds) or use `GAMEENGINE` skin with a plain base colour.
- The bundled `game_engine` rig naming (pelvis, spine_01, thigh_l…) matches the naming the project's current Quaternius rig already uses in `app/src/world/World.tsx` and `humanModel.ts` (`pelvis`, `spine_01`, `spine_02`, `thigh_l`, `Head`, `root`), with only case differences (`Root`/`root`, `head`/`Head`). That makes retargeting the existing Quaternius clips close to a rename + rest-pose correction (section 4).

### Gaps
- Exact repo id for `install-file` (`user_default` assumed) not confirmed — docs host blocked; verify with `repo-list`.
- Direct download URL and exact filenames for the system-assets zip and male skin `.mhmat` files could not be fetched (host blocked). Use `AssetService.get_asset_names_in_pack(...)` after install to list skins.
- Whether MPFB's addon `register()` fully completes in `-b` mode for the extension (vs. source-symlink) install was not tested; the official headless test path uses a source symlink.
- Exact names of facial "decr" targets for flattening not enumerated (run `script_samples/09_listing_bundled_targets.py`).

## 2. Loose robes (thobe, ghutra) that look real, cheaply

### Takeaway
Pipeline: model a simple thobe (cylinder-ish tube with sleeves) and ghutra (square cloth) procedurally in bpy → simulate a short cloth drop on the posed MPFB body with the body as collision and the shoulders/head band pinned → apply the cloth result as the high-poly → bake normal + AO onto a decimated low-poly with Cycles CPU (`bake(type='NORMAL'|'AO', use_selected_to_active=True, cage_extrusion=...)`) → skin the low-poly with Data Transfer weights from the body. Search found no tested public end-to-end headless script for this; the pieces are standard API.

### Cited Findings
- Cloth cache: baking and point caches are documented in the manual; editing a baked cloth cache "is not currently working", so changing pinning means freeing and re-baking — [Blender manual, Cloth cache](https://docs.blender.org/manual/en/4.2/physics/cloth/settings/cache.html).
- Pinning is set through the cloth settings' vertex group (the old `use_pin_cloth` boolean was removed from the API; pin is driven by `cloth.settings.vertex_group_mass`) — [Blender issue #88135](https://projects.blender.org/blender/blender/issues/88135); a developer report shows bake → change pin group → bake again workflow — [T29310](https://developer.blender.org/T29310).
- Point-cache bakes on library overrides are not intended to work across save/reload — [issue #82503](https://projects.blender.org/blender/blender/issues/82503); so keep the sim in a local, non-linked file.
- Bake settings: `use_selected_to_active` bakes selected (high) onto active (low); `cage_extrusion` inflates the active object for ray casting; `max_ray_distance` limits matching (0 = no limit); `cage_object` can replace auto cage — [BakeSettings (4.0 API)](https://docs.blender.org/api/4.0/bpy.types.BakeSettings.html).
- MPFB itself can fit MHCLO clothing to a body and refit after shape changes (`ClothesService.fit_clothes_to_human`, `HumanService.refit`), and MHCLO assets get delete-groups (MASK modifiers on the body under the clothes) — [docs/services/humanservice.md](https://github.com/makehumancommunity/mpfb2/blob/master/docs/services/humanservice.md). MPFB also has a MakeClothes path to turn your own mesh into an .mhclo — [MakeTarget/MakeClothes in MPFB2](https://static.makehumancommunity.org/assets/creatingassets/maketarget/maketarget_in_mpfb2.html).

Assembled bpy outline (untested; standard API names):
```python
# thobe: tube from neck to ankle, flare 1.25x at hem, sleeve tubes; ~3-5k quads for the sim
mod = thobe.modifiers.new("Cloth", 'CLOTH'); s = mod.settings
s.quality = 5; s.mass = 0.3; s.tension_stiffness = s.compression_stiffness = 15
s.bending_stiffness = 0.5          # cotton-like soft folds
s.vertex_group_mass = "pin_shoulders"   # pinned neck/shoulder ring
mod.collision_settings.use_self_collision = True
mod.collision_settings.distance_min = 0.005
body.modifiers.new("Collision", 'COLLISION'); body.collision.thickness_outer = 0.01
scene.frame_start, scene.frame_end = 1, 40
mod.point_cache.frame_end = 40
with bpy.context.temp_override(scene=scene, active_object=thobe, point_cache=mod.point_cache):
    bpy.ops.ptcache.bake(bake=True)
scene.frame_set(40); bpy.ops.object.modifier_apply(modifier="Cloth")   # freeze high-poly
# low-poly: duplicate, Decimate(ratio≈0.15) or remesh; UV unwrap (smart_project)
scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'; scene.cycles.samples = 32
bpy.ops.object.bake(type='NORMAL', use_selected_to_active=True, cage_extrusion=0.02, margin=8)
bpy.ops.object.bake(type='AO', use_selected_to_active=True, cage_extrusion=0.02, margin=8)
# skin weights: Data Transfer from body
dt = low.modifiers.new("W", 'DATA_TRANSFER'); dt.object = body
dt.use_vert_data = True; dt.data_types_verts = {'VGROUP_WEIGHTS'}
dt.vert_mapping = 'POLYINTERP_NEAREST'; dt.layers_vgroup_select_src = 'ALL'; dt.layers_vgroup_select_dst = 'NAME'
bpy.ops.object.datalayers_transfer(...)  # or modifier_apply after generate_data_layers
```

### Inferences
- For an ankle-length thobe, copying leg weights straight from the body makes the skirt tear between the legs during walking. Better: transfer weights, then blend the lower skirt toward `pelvis` (and ~30-50 % each `thigh_l/r`, averaged across the centre), exactly the trick the current code-built skirt already uses (`buildSkirt` with pelvis/thigh weights in `humanModel.ts`).
- Poke-through: (a) delete or MASK the body polygons under the thobe (MPFB does this for MHCLO via delete groups) — saves triangles too; (b) push the thobe 1-2 cm out with a Displace/Shrinkwrap offset before baking weights.
- The ghutra can be a 1×1 m square draped over a cap-shaped collider with the head band pinned, then the agal a torus (two black rings) parented to `head`. Bake folds once in a neutral pose; it stays rigid on the `head` bone in game, so no skinning error.
- CPU timing: a 40-frame cloth sim at quality 5 on ~4k verts and a 1024² normal+AO bake at 32 samples are typically seconds to a few minutes on 4 cores — this is an experience-based estimate, no benchmark source found (see Gaps).

### Gaps
- No source with measured CPU times for cloth sim or Cycles baking on a 4-core machine was found.
- No public, tested, headless "simulate garment → bake → skin" repo was found.
- `bpy.ops.ptcache.bake` context-override requirements in background mode on Blender 4.2+/5.x were not verified (only old 2.57 operator docs surfaced).

## 3. Realistic fabric and skin for the web (three.js r170 + glTF)

### Takeaway
Use MeshPhysicalMaterial (or MeshStandardMaterial where sheen is too costly) with high roughness for cotton, a subtle sheen layer, a tiling detail/normal map, and baked AO; glTF carries sheen via `KHR_materials_sheen`, which three.js reads into `sheen`, `sheenColor`, `sheenRoughness`. Skin on phones = albedo + gentle roughness (~0.5-0.6), no SSS; fake translucency with a warmer albedo and slightly lifted shadows.

### Cited Findings
- glTF sheen: `sheenColor = sheenColorFactor × sheenColorTexture.rgb`; `sheenRoughness = sheenRoughnessFactor × sheenRoughnessTexture.a` — [KHR_materials_sheen spec](https://wallabyway.github.io/Khronos-glTF-repo-GHPages-test/extensions/2.0/Khronos/KHR_materials_sheen); gltf-transform supports it via `KHRMaterialsSheen` — [gltf-transform.dev](https://gltf-transform.dev/modules/extensions/classes/KHRMaterialsSheen).
- Blender glTF export of sheen: per Blender docs, sheen is exported when a Velvet BSDF is placed alongside the Principled BSDF (Sheen Color from the Velvet node's Color), and sheen models are not fully compatible between Blender and glTF — [Blender manual glTF 2.0 (3.5)](https://docs.blender.org/manual/en/3.5/addons/import_export/scene_gltf2.html). This is older documentation; Blender 4.x rewrote Principled sheen and the export path may have changed — unverified.
- three.js GLTFExporter lists `KHR_materials_sheen` among supported extensions — [GLTFExporter source](https://app.unpkg.com/super-three@0.177.0/files/examples/jsm/exporters/GLTFExporter.js).
- AO and light maps: since r151/r152 any texture can pick UV set 0-3 via `texture.channel`; GLTFLoader leaves `.channel = 0` unless the glTF texture info specifies `texCoord`, so an AO baked on a second UV set must be exported with `texCoord: 1` or set `aoMap.channel = 1` in code — [three.js forum: what is texture.channel for](https://discourse.threejs.org/t/documentation-what-exactly-is-texture-channel-for/81168), [forum: lightmap uses wrong uv in gltf](https://discourse.threejs.org/t/lightmap-uses-wrong-uv-in-loaded-gltf-model/57434). The AO map uses the red channel — same thread.

### Inferences
- Suggested values (starting points, not sourced benchmarks): white cotton thobe `color #ECE8DF`, `roughness 0.85-0.95`, `metalness 0`, `sheen 0.3-0.5`, `sheenRoughness 0.6-0.8`, `sheenColor` near white; ghutra (white or red-check) same with a tiling weave normal map at `normalScale 0.2-0.4`; agal black wool `roughness 0.95`, no sheen. Skin: `roughness 0.55-0.65`, slight `sheen 0.1` warm tint can soften the "plastic" look cheaply.
- Under AgX, very white fabric reads grey unless albedo is ~0.85-0.9; validate in a phone screenshot.
- Cost control: MeshPhysicalMaterial with only sheen enabled adds one lobe; for crowds use MeshStandardMaterial with baked AO and the normal map, and reserve sheen for near characters.
- Bake the folds' AO into the same 1024² albedo-sized texture set (AO packed in R of an ORM texture) to keep to one material per character — fits the ≤150 draw-call budget.

### Gaps
- Whether Blender 4.2-5.x's glTF exporter now writes `KHR_materials_sheen` directly from Principled sheen sockets was not confirmed (docs host blocked). Fallback: set sheen in three.js at load time by material name, or add the extension with gltf-transform scripting.

## 4. Animation: retarget Quaternius/Mixamo clips headless, or fit the new body to the old rig

### Takeaway
The cheapest robust route is to keep the existing Quaternius skeleton and animations and bind the new MPFB-made clothed mesh to it (Armature modifier + weight transfer, or generate weights with `parent_set(type='ARMATURE_AUTO')`), because MPFB's `game_engine` rig already uses the same UE-mannequin bone vocabulary. Full retargeting headless needs a custom script (no turnkey CLI retargeter found).

### Cited Findings
- MPFB `game_engine` rig bone names (UE style) — [rig.game_engine.json](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/data/rigs/standard/rig.game_engine.json); MPFB also offers a `mixamo` rig with `mixamorig:*` names — [rig.mixamo.json](https://github.com/makehumancommunity/mpfb2/blob/master/src/mpfb/data/rigs/standard/rig.mixamo.json).
- Existing project rig uses `pelvis`, `spine_01..03`, `upperarm_l`, `thigh_l/r`, `Head`, `root` — [app/src/world/World.tsx L147](../../app/src/world/World.tsx), [app/src/world/humanModel.ts L51, L145](../../app/src/world/humanModel.ts) (local repo).
- Retarget tools: ReNim (Blender add-on, bone-map JSON + bake; notes Mixamo armatures come with a rotation offset to apply first) — [anasrar/ReNim](https://github.com/anasrar/ReNim); mixaify (Mixamo→Rigify, Blender 5, assumes default names, interactive) — [netherby/mixaify-retarget](https://github.com/netherby/mixaify-retarget); Blender's old `retarget.py` shows the rest-relative matrix approach — [archived retarget.py](https://projects.blender.org/archive/blender-archive/raw/commit/4ef1e67ce8245e03ff41c00a09be98d65dfe49f5/release/scripts/modules/retarget.py).
- Users report Mixamo clip mangling from rig orientation / unapplied transforms — [Adobe community thread](https://community.adobe.com/t5/mixamo-discussions/combining-mixamo-animations-in-blender-mangles-most-characters-but-not-xbot-or-ybot/m-p/12574495).

### Inferences
- Route A (recommended): import `man.glb` (Quaternius rig + clips), import the MPFB body+thobe, scale/align to the Quaternius rest pose (both are roughly T/A-pose — verify), parent with `bpy.ops.object.parent_set(type='ARMATURE_AUTO')` or Data Transfer weights from the Quaternius body mesh, then export with all actions. No retarget math; the clips stay byte-identical.
- Route B: keep MPFB `game_engine` rig and retarget: rename map is near identity (`root→Root`, `Head→head`), add `Copy Rotation` (world space, with rest-pose offset via a temp "rest" action) constraints from source to target per bone, `bpy.ops.nla.bake(frame_start, frame_end, only_selected=False, visual_keying=True, clear_constraints=True, bake_types={'POSE'})` per action. Root/pelvis translation must be scaled by height ratio.
- Hand bones: Quaternius UAL may include fewer finger bones; unmapped fingers just stay at rest.

### Gaps
- Exact Quaternius bone list and rest pose (T vs A) not re-read from `man.glb` in this pass; `docs/ASSET_LOG.md` and `tools/build-man.mjs` hold the provenance.
- No tested headless retarget script found publicly for UE-mannequin→MPFB.

## 5. Export and optimisation for phones

### Takeaway
Export GLB from bpy with skinning + animations + selected objects, then run gltf-transform (meshopt compression, KTX2/WebP textures, optional simplify). Budget: about 8-15k triangles for a hero character, 3-6k for background NPCs, one 1024² (hero) / 512² (crowd) texture set — these targets are engineering estimates, not sourced.

### Cited Findings
- `gltf-transform optimize` defaults to Meshopt compression and exposes `--simplify-ratio` and `--simplify-lock-border` — [glTF-Transform CHANGELOG](https://www.github.com/donmccurdy/glTF-Transform/blob/main/CHANGELOG.md); documented example `gltf-transform optimize input.glb output.glb --compress draco --texture-compress webp`; forum use `--compress meshopt --texture-compress webp --texture-size 512` — [CLI quickstart](https://gltf-transform.dev/cli), [Babylon forum](https://forum.babylonjs.com/t/about-the-gltf-transform-tool/49116). KTX2 (UASTC / ETC1S) has separate commands that require KTX-Software — [CLI quickstart](https://gltf-transform.dev/cli), [npm @gltf-transform/cli](https://www.npmjs.com/package/@gltf-transform/cli).
- MPFB export prep: `create_character_copy` + `bake_modifiers_remove_helpers(...)` — [script_samples/10](https://github.com/makehumancommunity/mpfb2/blob/master/script_samples/10_complete_character_export_fbx.py).

Commands (assembled; check flags with `gltf-transform optimize -h` on the installed version):
```bash
# from bpy (Blender 4.2+ exporter names)
# bpy.ops.export_scene.gltf(filepath="man.glb", export_format='GLB', use_selection=True,
#   export_skins=True, export_animations=True, export_apply=True, export_yup=True,
#   export_texcoords=True, export_normals=True, export_tangents=False, export_draco_mesh_compression_enable=False)
npx gltf-transform optimize man.glb man.opt.glb --compress meshopt --texture-compress webp --texture-size 1024
npx gltf-transform etc1s man.opt.glb man.ktx.glb       # or: uastc for normal maps (needs `toktx`)
```

### Inferences
- Draco does not compress skin weights/animation as well as meshopt and needs a decoder wasm; meshopt (`MeshoptDecoder` from three/examples) is the better default for skinned characters.
- Use UASTC for normal maps, ETC1S for albedo/ORM; or WebP if KTX-Software can't be installed in the cloud box.
- Decimate in Blender (`Decimate` modifier, `ratio`) before UV/bake rather than gltf-transform simplify, so normal maps are baked against the final low-poly.

### Gaps
- No authoritative source found for per-character triangle budgets on mid-range phones in 2026.
- Exact current flag names for `export_scene.gltf` in Blender 4.2-5.x not re-verified (docs host blocked).

## 6. Environment realism: baked AO / lightmaps for the modular street

### Takeaway
Bake AO (and optionally full lighting for the fixed 08:00-11:00 sun) into a second UV set per module in Cycles CPU, export with `TEXCOORD_1`, and in three.js set `aoMap`/`lightMap` with `channel = 1`. Since the sun moves only between 08:00 and 11:00, AO-only bakes plus real-time sun are the safer choice.

### Cited Findings
- three.js `texture.channel` 0-3 selects the UV set since r151/r152; GLTFLoader defaults channel 0 unless the file's `texCoord` says otherwise; setting `lightMap.channel = 1` fixed a glTF lightmap reading the wrong UVs — [forum thread 81168](https://discourse.threejs.org/t/documentation-what-exactly-is-texture-channel-for/81168), [forum thread 57434](https://discourse.threejs.org/t/lightmap-uses-wrong-uv-in-loaded-gltf-model/57434). AO uses the texture's red channel — same thread.
- Cycles bake API (`type='AO'`, margin, selected-to-active, cage) — [BakeSettings (4.0)](https://docs.blender.org/api/4.0/bpy.types.BakeSettings.html).

### Inferences
- bpy: add UV map "LM" (`mesh.uv_layers.new(name="LM")`, `bpy.ops.uv.lightmap_pack()` or `smart_project(island_margin=0.02)`), make it active for baking, create an Image Texture node (not connected) selected in each material, `bpy.ops.object.bake(type='AO')` with `scene.cycles.samples` 64-128, denoise via `scene.cycles.use_denoising` (OpenImageDenoise runs on CPU). Use one shared atlas per module set to avoid extra draw calls.
- Bake time on 4 cores for a 1024² AO at 64 samples on a few-thousand-triangle module: likely tens of seconds to a few minutes — estimate, not sourced.

### Gaps
- No measured CPU bake times found.

## 7. Concrete example scripts and repos that run headless

### Takeaway
The best concrete, maintained example is MPFB2 itself: `script_samples/01-10` plus the headless pytest runner. Retargeting and cloth-to-bake steps need project-written scripts; ReNim's bone-map approach is the most adaptable reference.

### Cited Findings
- MPFB2 script samples (create human, targets, rig, rigify, skin, assets, packs, full export) — [script_samples](https://github.com/makehumancommunity/mpfb2/tree/master/script_samples); headless runner — [execute_tests_headless.bash](https://github.com/makehumancommunity/mpfb2/blob/master/test/execute_tests_headless.bash); service docs — [docs/services](https://github.com/makehumancommunity/mpfb2/tree/master/docs/services).
- ReNim — [github.com/anasrar/ReNim](https://github.com/anasrar/ReNim); mixaify — [github.com/netherby/mixaify-retarget](https://github.com/netherby/mixaify-retarget).
- Third-party MPFB repo fork exists (Ashafix/mpfb2) — [github.com/Ashafix/mpfb2](https://github.com/Ashafix/mpfb2) (not inspected).
- MPFB randomisation and batch generation are documented features (useful for a varied all-male crowd from one script) — [MPFB randomization docs](https://static.makehumancommunity.org/mpfb/docs/randomization/index.html), [batch generation](https://static.makehumancommunity.org/mpfb/docs/randomization/batch.html).

### Inferences
- A single `tools/blender/build_characters.py` run as `blender -b -P tools/blender/build_characters.py -- --variant elder` could produce 4-6 male variants (age/weight/height macros, kufi vs ghutra) sharing one skeleton and one clip set; crowd variety then costs no extra animation data.
- Blender itself must be installed in the cloud box (official Linux tarball from download.blender.org — host allowlist needed) and MPFB plus asset packs downloaded once; both hosts are currently unreachable from this session.

### Gaps
- Blender download host, `static.makehumancommunity.org` and `docs.blender.org` were not reachable from this session; a network-allowlist change is needed before any of this can be run or verified here.

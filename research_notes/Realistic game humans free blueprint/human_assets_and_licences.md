# Free, legally reusable realistic 3D humans and clothing for a phone-first web game (as of Dec 2026)

Research date: 2 Dec 2026. Method: web search plus page fetches. Several primary licence pages could not be fetched from this session (the network blocked unrealengine.com, helpx.adobe.com, static.makehumancommunity.org, studio.blender.org, cgchannel.com). For those, findings rest on search-result extracts of the official pages, and the exact clause wording has to be checked by hand before anything ships. Nothing below is legal advice.

## 1. Licences and practical use outside the home engine (2026 status)

### Takeaway
The only sources that are clearly safe for a public GitHub repo plus a free web game are **MakeHuman/MPFB2 core assets (CC0)**, **Quaternius/Kenney (CC0)** and **Microsoft Rocketbox (MIT, attribution only by keeping the licence notice; repo archived Oct 2026)**. MetaHuman (UE EULA since 5.6), Mixamo, Reallusion, Daz, VRoid and SMPL-X all carry redistribution, AI, personal-use, per-asset or non-commercial limits that conflict with committing raw meshes to a public repo. Ready Player Me shut down in Jan 2026.

### Cited Findings
**MakeHuman / MPFB2 (best fit)**
- MakeHuman says its core assets are released under CC0, which it describes as leaving users free to use the assets and derivatives as they wish. A 2020 licence change made CC0 the default for assets, replacing AGPL, so that output could be used without restriction — [MakeHuman licence page](https://static.makehumancommunity.org/about/license.html); [What changed in 2020](https://static.makehumancommunity.org/oldsite/faq/what_changed_regarding_the_license_in_2020.html) (search extracts; the pages could not be fetched).
- MPFB2 add-on **code is GPL-3.0-or-later**, and its bundled assets are CC0 — [Blender Extensions: MPFB](https://extensions.blender.org/add-ons/mpfb/). GPL code that runs only inside Blender does not pass to the exported meshes (inference; check the MPFB FAQ).
- **Clothing licences vary per asset.** Many community asset packs are CC0, but some items are CC-BY, so each asset has to be checked — [MakeHuman Asset Packs](https://static.makehumancommunity.org/assets/assetpacks/index.html); [Asset Packs FAQ](https://static.makehumancommunity.org/assets/assetpacks/faq.html).
- Release history: MPFB 2.0.8 (first stable 2.0, 28 Jan 2025) moved distribution to the Blender extension platform. 2.0.11 (22 Sep 2025) added early geometry-nodes hair. 2.0.12 (18 Oct 2025) fixed bugs. 2.0.14 (25 Feb 2026) focused on "export copies". 2.0.15 (5 May 2026) added a **face operations panel**. 2.0.16 reorganised the UI around Rigify. The beta 2 notes mention a "game engine" rig with a root-bone fix — [MPFB 2.0.8](https://static.makehumancommunity.org/mpfb/releases/release_208.html), [2.0.11](https://static.makehumancommunity.org/mpfb/releases/release_2011.html), [2.0.12](https://static.makehumancommunity.org/mpfb/releases/release_2012.html), [2.0.14](https://static.makehumancommunity.org/mpfb/releases/release_2014.html), [2.0.15](https://static.makehumancommunity.org/mpfb/releases/release_2015.html), [2.0.16](https://static.makehumancommunity.org/mpfb/releases/release_2016.html), [beta 2](https://static.makehumancommunity.org/mpfb/releases/release_20b2.html).
- MakeClothes (the tool for making clothes that fit MakeHuman bodies) was rebuilt as a module inside MPFB in 2.0 beta 1 (2024) — [MPFB 2.0 beta 1](https://static.makehumancommunity.org/mpfb/releases/release_20b1.html).
- CG Channel covered MPFB 2 as an open-source Blender character-generation plug-in on 11 Mar 2025 — [CG Channel](https://www.cgchannel.com/2025/03/check-out-open-source-blender-character-generation-plugin-mpfb-2).

**Microsoft Rocketbox**
- "The library of avatars is now released under MIT License." It has 115 characters, described as "relatively low-poly", with hipoly/midpoly/lowpoly/ultralowpoly mesh levels, FBX files with textures, and 417 animations. Facial blendshapes were added in 2/2022 (15 visemes, 48 FACS) and ARKit blendshapes in 6/2022. **"This repository was archived by the owner on Oct 2, 2026"** (read-only) — [GitHub microsoft/Microsoft-Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox).
- Note: Rocketbox heads are modelled with full faces (eyes, nose, mouth, blendshapes), so the face would have to be removed and re-sculpted (inference). The cast includes non-male avatars; only male bodies may be used or committed (project rule).

**Epic MetaHuman**
- From June 2025 (UE 5.6), MetaHuman is covered by the standard Unreal Engine EULA: free under $1M/year revenue. MetaHuman characters and clothing can be sold on marketplaces or used in other DCC apps and engines such as Unity and Godot, as "non-engine products" with no 5% royalty — [Digital Production, 5 Jun 2025](https://digitalproduction.com/2025/06/05/metahumans-graduate-ready-for-unity-godot-and-the-fab-cash-register/); [CG Channel, 4 Jun 2025](https://www.cgchannel.com/2025/06/you-can-now-sell-metahumans-or-use-them-in-unity-or-godot/) (search extract).
- The old MetaHuman Creator EULA still covers cloud MHC on UE 5.5 and earlier. It is "personal, non-exclusive, non-transferable, non-sublicensable" and forbids products that compete with MetaHuman or UE — [MHC EULA](https://www.unrealengine.com/eula/mhc) (search extract).
- In the UE EULA, Non-Engine Products contain no Engine Code and no Starter Content in source format. Epic's FAQ says assets made in UE can be used in other engines royalty-free if they are not UE-Only Content — [UE EULA](https://www.unrealengine.com/en-US/eula/unreal); [UE FAQ](https://gateway.unrealengine.com/en-US/faq) (search extracts).
- The EULA change log says a recent update **adds a restriction on using MetaHuman digital characters and animation curves with AI or similar technologies** — [UE EULA change log](https://www.unrealengine.com/eula-change-log/unreal) (search extract). A separate update (29 Oct 2026) lets developers opt in to AI training on their UE/MetaHuman projects — [Epic announcement](https://unrealengine.com/ue-devs-can-now-choose-to-train-ai-models-on-their-projects); [Game Developer](https://www.gamedeveloper.com/programming/epic-is-updating-the-eula-to-allow-ai-training-on-outputs-from-unreal-engine-and-metahuman).
- No source found says whether **raw MetaHuman meshes and textures may sit in a public GitHub repo** (as opposed to a compiled build). The UE EULA has historically limited public sharing of Licensed Technology and Content in source form (not verified for the 2026 text) — gap.

**Ready Player Me**
- Netflix acquired Ready Player Me (announced 19 Dec 2025). The services, including the avatar creator and PlayerZero, wound down on **31 Jan 2026** (one outlet says 30 Jan) — [TechCrunch](https://techcrunch.com/2025/12/19/netflix-acquires-gaming-avatar-maker-ready-player-me/); [Road to VR](https://roadtovr.com/netflix-acquires-xr-avatar-startup-ready-player-me/); [BetaNews](https://betanews.com/2025/12/22/netflix-jumps-further-into-gaming-with-acquisition-of-ready-player-me/). Not usable.

**Mixamo (Adobe)**
- The official FAQ says characters and animations may be used "royalty free for personal, commercial, and non-profit projects". It also has a restrictions list, which the search extract did not include — [Adobe Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html).
- An Adobe community FAQ (2022) says the main limit is **redistributing raw character or animation files** (for example in asset packs), that Mixamo content may not be used to train ML models, and that credit is optional — [Adobe community FAQ](https://community.adobe.com/t5/mixamo-discussions/mixamo-faq-licensing-royalties-ownership-eula-and-tos/td-p/13234775). Its status is unclear in 2026.
- Implication: Mixamo characters inside a game build are fine, but committing raw Mixamo FBX/GLB to a **public repo** is a raw-file redistribution risk. Mixamo's **auto-rigger** on your own CC0 mesh is a different case: the uploaded mesh is yours (inference).

**Reallusion Character Creator**
- The Export License lets iContent be converted "into FBX, OBJ or BVH formats". glTF export is still an open feature request (CC4 4.12) — [Reallusion content policy](https://www.reallusion.com/license/content.html); [glTF feedback tracker](https://www.reallusion.com/FeedBackTracker/Issue/glTF-export-support).
- The Content EULA says 3D art derived from the Content is allowed **only for personal use** unless a further licence applies — [Reallusion Content EULA](https://www.reallusion.com/Content/EULA/EULA.htm) (search extract). CC4 is also paid software. Reject for a $0 public-repo project.

**Daz 3D**
- "If no Interactive License options are offered for a product, it is not an option for using in an app, game, or video game (as a 3D asset)." Interactive licences are bought per asset — [Daz Interactive Licenses](https://www.daz3d.com/interactive-license-info); [Daz EULA](https://www.daz3d.com/eula). Reject (costs money, per-asset terms).

**VRoid Studio (pixiv)**
- Preset meshes, textures and items may be used commercially "provided that no special clauses are indicated". Restriction: you may not build an app that generates or outputs 3D models made from VRoid meshes. Creator-made models carry their own VRM terms — [VRoid Studio Guidelines](https://vroid.com/en/studio/guidelines); [VRoid conditions of use](https://developer.vroid.com/en/guidelines/conditions_of_use.html). The style is anime, not realistic, and the default faces are prominent. Poor fit.

**SMPL / SMPL-X / Meshcapade**
- The SMPL-X model licence is for academic research only, and commercial use needs a Meshcapade licence. Published prices differ between pages (€1,500 or €2,000 per year for micro companies, up to €25k for SMEs). R&D tiers forbid shipping products — [SMPL-X model licence](https://smpl-x.is.tue.mpg.de/modellicense.html); [Meshcapade body models](https://meshcapade.com/assets/body-models). A third-party blog says Epic acquired Meshcapade in 2026; **unverified** — [dev.to](https://dev.to/arkadiuss/a-3d-body-scan-for-nine-cents-without-smpl-4me1). Reject.

**Quaternius**
- Universal Base Characters (Aug 2025): CC0, "free to use in personal, educational and commercial projects". 6 models in Superhero/Regular/Teen proportions. Tagged **stylized**. Source files are paid; the standard download is free — [itch.io](https://quaternius.itch.io/universal-base-characters); [quaternius.com](https://quaternius.com/packs/universalbasecharacters.html). This is the current base, and it is why the cast reads as mannequins.
- An OpenGameArt comment (Apr 2025) points to a "Vitruvian Project" with CC0 photoreal humans. It is a user comment and has not been checked — [OpenGameArt](https://opengameart.org/comment/108809).

**Ready-made thobes and ghutras**
- No CC0 thobe or ghutra model was found. Sketchfab has an "Arab hat" (ghutra/agal) under **CC-BY** (Sep 2023, 34.5k triangles), so credit is required — [Sketchfab](https://sketchfab.com/3d-models/arab-hat-free-896dafc1c3134a40baed2b40d387a626). A free Sketchfab "Moroccan robe" carries a NoAI notice, so it is not CC0-compatible — [Sketchfab](https://sketchfab.com/3d-models/moroccan-robe-ramadan-mubarak-aa2bbe88363c49778328068960d65c6f). The remaining thobe/kandura models are paid royalty-free (CGTrader, RenderHub, TurboSquid) — [CGTrader](https://www.cgtrader.com/3d-models/character/man/middle-aged-saudi-man-in-thobe-and-checked-ghutra); [TurboSquid free middle-eastern](https://www.turbosquid.com/Search/3D-Models/middle-eastern?free=true).

### Inferences
- Rank for this project: (1) MPFB2 male body (CC0) plus self-made garments; (2) Rocketbox male bodies (MIT) after removing face detail, keeping the MIT notice in the repo; (3) MetaHuman only if Epic's EULA clearly allows public-repo source assets (unverified, plus an AI restriction and heavy meshes); everything else rejected.
- Thobe, ghutra and agal will have to be **made in-house** (Blender cloth sim). That is fine because our own output can be CC0.
- MPFB's 2026 "face operations panel" may help smooth the face. Check whether MPFB targets can flatten eyes, nose and mouth; otherwise sculpt the head smooth in Blender.

### Gaps
- Exact current wording of the UE EULA (2026) on public source distribution and the MetaHuman AI clause; Mixamo's official restrictions list; the MPFB licensing FAQ. The pages were blocked here and have to be checked by hand.
- Blender Studio "Realistic Human Research" asset licence (believed to be CC-BY; unverified, page blocked) — [Blender Studio](https://studio.blender.org/training/realistic-human-research/chapter/baking-and-exporting).
- Style3D free tier, CLO, and Sketchfab CC0 human searches were not done (search budget ran out).

## 2. Realistic clothing for thobes and headwear

### Takeaway
No free ready-made CC0 thobe or ghutra exists. The practical route is Blender's built-in cloth simulation on a simple thobe pattern, then baking the folds into a normal map (and AO) on a low-poly game mesh. Forum guidance confirms the steps and the usual pitfalls.

### Cited Findings
- Simulate the drape in a cloth sim instead of hand-painting wrinkles: "It's extremely difficult, IMO, to hand draw an image map to generate wrinkles appropriate for the cloth you're simulating" — [Daz forum](https://www.daz3d.com/forums/discussion/comment/7039581/).
- Blender high-to-low normal bake for game models: select high-poly, then shift-select low-poly ("The order is important"). The low-poly needs a non-overlapping UV unwrap — [Blender Artists, Blender 4.5 bake](https://blenderartists.org/t/normal-baking-in-blender-4-5-high-poly-to-low-poly-workflow/1604801); [Sims4Studio tutorial](https://sims4studio.com/thread/9064/tutorial-normal-bump-baking-blender); [styly](https://styly.cc/tips/maku-blender-normalmap-bake).
- Typical failure: dark or light distortions "almost all ... on garment folds" when the cage does not cover the high-poly — [Adobe community](https://community.adobe.com/questions-59/baking-high-to-low-poly-cloth-producing-terrible-results-help-628563); [Sims4Studio](https://sims4studio.com/thread/26976/bake-cloth-wrinkles).
- Blender Studio's "Realistic Human Research" course has a chapter on baking and exporting a realistic character — [Blender Studio](https://studio.blender.org/training/realistic-human-research/chapter/baking-and-exporting) (content not fetched).

### Inferences
- Thobe recipe: model a simple T-shaped thobe as flat panels in Blender, sew and simulate it on the MPFB male in an A-pose with gravity, then add subdivision and a light sculpt. Bake normal + AO onto a ~2–4k-triangle low-poly copy, and skin it to the body rig (Data Transfer for weights). Do the same for a ghutra draped over a cap and for the agal, which is a torus with a simple twist normal map.
- Use a **tiling cotton weave detail normal** (CC0 from ambientCG or Poly Haven; licences not checked here) as a second, finer layer for close-up realism.
- Loose robes hide leg motion. Shipped games commonly add a few skirt/hem bones driven by simple spring physics, or vertex-shader sway. A cheap version in three.js: 2–4 extra hem bones with damped spring code. No GDC source was retrieved to confirm Assassin's Creed or Ghost of Tsushima methods — gap.

### Gaps
- GDC/SIGGRAPH talks (Ghost of Tsushima kimono, Assassin's Creed robes) were not retrieved.
- Style3D free-tier terms were not researched.

## 3. Running realistic humans on phones in WebGL

### Takeaway
Plain SkinnedMesh per part scales badly. Keep each character to **one skinned mesh** (body plus clothes merged, one material or atlas), use LODs, and throttle distant animation updates. MeshPhysicalMaterial (needed for sheen) costs noticeably more per pixel. Use it only on near characters, or fake sheen in MeshStandardMaterial. No source gave a hard mobile triangle budget.

### Cited Findings
- 20 avatars built from 10+ parts each made 200+ skinned meshes and a rendering bottleneck, which led to a custom InstancedSkinnedMesh — [DEV Community](https://dev.to/sagacheng/using-instancedskinnedmesh-in-threejs-enabling-the-rendering-of-hundreds-of-3d-characters-on-screen-simultaneously-15gm).
- three.js InstancedMesh does not support skinning out of the box; community InstancedSkinnedMesh versions exist — [three.js forum](https://discourse.threejs.org/t/instancing-fbx-models/24494); [three.js forum 100–1000 skinned meshes](https://discourse.threejs.org/t/optimization-of-large-amounts-100-1000-of-skinned-meshes-cpu-bottlenecks/58196).
- LOD with fewer bones and reduced geometry for distant characters; throttling skeleton updates saves CPU — [three.js forum](https://discourse.threejs.org/t/animated-instanced-skinned-meshes-gltf/41958/7); [page 2](https://discourse.threejs.org/t/optimization-of-large-amounts-100-1000-of-skinned-meshes-cpu-bottlenecks/58196?page=2).
- One draw call for a large crowd using merged geometry and per-vertex IDs — [three.js forum](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928).
- 25 animated skinned characters ran at 120 fps on desktop (not mobile) — [three.js forum](https://discourse.threejs.org/t/tips-for-optimizing-skinned-boned-characters/47326).
- MeshPhysicalMaterial costs more per pixel, and each extra feature adds to that cost. Swapping one large object to Lambert/Basic doubled mobile performance in one report — [three.js forum](https://discourse.threejs.org/t/meshphysicalmaterial-can-i-measure-how-much-more-expensive-it-is/60398); [three.js forum sheen](https://discourse.threejs.org/t/meshphysicalmaterial-s-sheen/31901).

### Inferences (not source-backed here; check against the project's own phone tests)
- Suggested budget for ≤150 draw calls: hero/near NPCs ~8–15k triangles, one draw call each (merged body + clothes, 1024² atlas, KTX2/Basis); mid ~3–5k; far 500–1.5k or impostors. About 6–10 animated characters on screen.
- Skin: there is no SSS in MeshStandardMaterial. Fake it with a warm albedo, roughness ~0.5–0.6, and a slight red tint in a baked AO/cavity map. Because the head is featureless, skin realism mostly shows on hands, feet, forearms and neck.
- White thobe cloth: roughness ~0.8–0.9 and a baked fold normal. Use sheen (KHR_materials_sheen / `sheen`, `sheenColor`, `sheenRoughness`) only on the nearest LOD, if phone profiling allows. Watch AgX tone mapping on bright white cloth in morning sun: keep thobe albedo around 0.75–0.85, not 1.0, so folds stay visible.
- Compression: gltf-transform with meshopt (or Draco) for geometry and KTX2 (ETC1S for albedo, UASTC for normals). Standard practice; no source retrieved here.

### Gaps
- No measured mobile benchmarks for sheen or for skinned characters per scene on mid-range Android; the project's own Playwright device runs have to measure this.
- Khronos KHR_materials_sheen spec and three.js docs pages were not fetched.

## 4. Best realism-per-hour route and step-by-step pipeline

### Takeaway
**MPFB2 (CC0) in Blender → smooth featureless head → self-made thobe, ghutra and agal with Blender cloth sim → bake folds → merge, decimate, LOD → glTF with meshopt + KTX2 → three.js.** It is the only route that is free, realistic, all-CC0 or own-made, fine for a public repo, and fully editable to meet the no-face rule. Rocketbox (MIT) male bodies are a fallback or reference for body realism.

### Cited Findings
- MPFB2: CC0 assets, GPL plug-in, Blender extension platform, game-engine rig, MakeClothes module, face operations panel (2026) — see section 1 sources ([Blender Extensions](https://extensions.blender.org/add-ons/mpfb/); [MPFB 2.0.15](https://static.makehumancommunity.org/mpfb/releases/release_2015.html)).
- Cloth bake method — see section 2 sources.

### Inferences (proposed pipeline)
1. Install Blender 4.x + MPFB2 from extensions.blender.org. Make 4–6 **male** bodies of varied age and build, with realistic proportions. Use only CC0 skins; record each asset's licence in `docs/SOURCES.md`.
2. **Head:** delete eyes, eyebrows and lashes. Sculpt the face region smooth (Smooth/Flatten brushes or a smooth-head shape key) so there is no eye socket, nose or mouth relief, and bake that into the base mesh. Optional short beard or stubble only if it shows no facial features (it may suggest a face; check with Edward / Suite R).
3. Rig with MPFB's **game-engine rig** (fewer bones than Rigify). Optionally retarget animations from our own or CC0 sources (Quaternius animation packs are CC0). Mixamo-sourced animation files should not be committed raw.
4. Clothes: model the thobe (long sleeves, ankle length, loose), sirwal, kufi/taqiyah cap, ghutra (square cloth sim over the cap), agal (torus) and sandals. Simulate in Blender cloth, apply, then make a low-poly retopo or decimated copy and bake normal + AO. Skin with Data Transfer weights and add 2–4 hem bones.
5. Delete body faces hidden under the thobe, to save triangles and avoid poke-through. Merge into one mesh and one material with a texture atlas.
6. LODs: LOD0 ~10–15k triangles, LOD1 ~4k, LOD2 ~1k (Decimate). Export glTF 2.0, then `gltf-transform` meshopt + KTX2 + resize to 1024².
7. three.js: MeshStandardMaterial by default, sheen only on LOD0 if profiling allows. One SkinnedMesh per character, animation throttled with distance.
8. Suite R: check screenshots for no faces, and keep the non-male MPFB/Rocketbox presets out of the repo entirely.

### Gaps
- Real effort (hours) per character was not sourced; estimate from the first prototype.
- MPFB's export options for glTF directly vs. FBX → Blender glTF exporter were not confirmed (Blender's own glTF exporter is the usual route).

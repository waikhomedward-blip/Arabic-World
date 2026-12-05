# Realism cues: what makes real-time 3D read as photographic, and what a phone three.js game can afford (late 2026)

Method note: these notes come from web-search excerpts. Fetching full pages failed because hosts such as www-users.cse.umn.edu, mdpi.com and environmentart.substack.com are outside this session's allowed network. Quoted findings are as reported in search snippets. Where I could not see the primary text, I mark the gap. Cost figures without a citation are my engineering estimates and are labelled as inferences.

## 1. Perceptual cues of photorealism ranked by impact (vision science, VFX, games)

### Takeaway
Controlled studies point to **lighting/shadow naturalness** (soft penumbrae, plausible light), **surface micro-roughness / non-perfect surfaces** and **colour naturalness** as the strongest measurable drivers of "looks like a photo". Practitioner sources add **rounded edges catching light** and **grounding/contact shadows**. Camera "lens" effects (chromatic aberration, heavy grain, heavy vignette) are widely seen as hurting realism when overdone.

### Cited Findings
- Rademacher, Lengyel, Cutrell and Whitted (EGWR 2001) ran controlled human-subject experiments on shadow softness, surface smoothness, number of lights, number of objects and shape variety — [Eurographics DL](https://diglib.eg.org/handle/10.2312/EGWR.EGWR01.235-248); [Microsoft Research](https://www.microsoft.com/en-us/research/?p=154198)
- As summarised by a later paper (Kluge & Staadt), Rademacher et al. found "a significant correlation between the shadow penumbra angle and the perceived realism", that "smoothness or roughness of the displayed object has a significant influence", and only "borderline significance on the number of objects" — [arXiv 2407.01767](https://arxiv.org/html/2407.01767v1). The direction of the roughness effect (rougher = more real) is widely cited, but I could not confirm it from the primary text (see Gaps).
- Fan et al. (CVPR 2014; 2,520 images, half photos, half CG, rated by people) found perceived realism "most related to image naturalness, familiarity, aesthetics, and semantics", and found that lighting naturalness correlated with realism — [CVPR 2014 paper](https://openaccess.thecvf.com/content_cvpr_2014/papers/Fan_An_Automated_Estimator_2014_CVPR_paper.pdf)
- Fan et al. TPAMI (2017/2018): colour naturalness correlates with realism (ρ = .45) and colour combination less so (ρ = .20). Image type (photo vs CG) "does not necessarily indicate image realism level" — [ResearchGate: Image Visual Realism](https://www.researchgate.net/publication/319388381_Image_Visual_Realism_From_Human_Perception_to_Machine_Computation); [NUS dataset paper](https://ncript.comp.nus.edu.sg/site/ncript-top/visualrealism/pdf/paper1_downsized.pdf)
- A 2025 review of architectural renderings (Journal of Imaging, MDPI) identifies six perceptual cue categories and reports that "lighting/shadow visual cues frequently outweigh all other pictorial visual cues" for spatial judgement in rendered environments — [MDPI J. Imaging 12(3):113](https://mdpi.com/2313-433X/12/3/113). I saw only the search snippet; I could not see the six categories themselves.
- Autodesk: "One reason computer-generated imagery can look unrealistic is that by default, the edges of objects are geometrically sharp… In the real world, most edges are slightly rounded, chamfered, worn… Such edges tend to catch the light and create highlights" — [3ds Max Round Corners help](https://help.autodesk.com/cloudhelp/2016/ENU/3DSMax/files/GUID-2BE2265A-E1BA-40ED-9D0B-A627054CA963.htm)
- Contrast as a depth cue (Vision Research, 1994): lower-contrast regions are seen as farther away. Contrast acts as a pictorial cue that simulates aerial perspective — [SCU research portal](https://researchportal.scu.edu.au/esploro/outputs/journalArticle/Contrast-as-a-depth-cue/991012820590902368). Aerial perspective is the reduced contrast of distant objects caused by airlight — [AMS Glossary](https://glossary.ametsoc.org/wiki/Aerial_perspective). It reduces the contrast of all spatial frequencies, so it is not the same as blur — [Eclectic Light](https://eclecticlight.co/2015/04/23/making-space-4-aerial-perspective/)
- Lens effects: critics call chromatic aberration a "faux lens effect", and note that real CA in modern lenses is "extremely small and usually corrected in software". Heavy grain is called "visual tinnitus", and vignette and grain can "mask a lack of detail" — [PC Gamer on CA](https://www.pcgamer.com/chromatic-aberration-is-the-actual-worst); [PC Gamer, six effects](https://www.pcgamer.com/six-terrible-graphical-effects-that-need-to-stop); [GOG forum](https://gog.com/forum/general/the_unholy_trinity_of_terrible_postprocessing_effects/page1). These are opinion sources, not studies.
- Camera realism, from the opposite direction: Unrecord's UE5 trailer was called "nearly indistinguishable from real camera footage", largely because of its wide bodycam lens, distortion and handheld motion — [Wikipedia: Unrecord](https://en.wikipedia.com/wiki/Unrecord); [80.lv tutorial](https://80.lv/articles/tutorial-setting-up-an-unrecord-style-bodycam-effect-in-ue5)

### Inferences — ranked list for this game (impact × affordability on phones)
1. **Light and shadow naturalness: sun/sky balance, soft shadow edges, AO/contact.** This has the strongest study evidence (penumbra, lighting naturalness). In three.js: PCFSoftShadowMap or VSM with a slightly wider penumbra; a cool hemisphere/sky fill so shade reads blue-grey against warm sun; baked AO (Blender, in lightmap or vertex colour) for architecture (zero runtime cost); N8AO only as an optional "high" tier.
2. **Colour naturalness: white balance, saturation, contrast.** Colour naturalness correlated with realism at ρ ≈ .45 (Fan). This lines up with the judge's notes that contrast and warmth are slightly high. In three.js: lower the sun's colour temperature offset, use AgX, add a mild LUT. The cost is about zero (one LUT lookup in a merged pass).
3. **Imperfect, non-uniform surfaces: micro-roughness variation, stains, wear.** Rademacher's roughness effect supports this, as does the judge's note that walls look "clean and flat". In three.js: a tiling grime/detail texture at a second UV scale, vertex-colour dirt masks, and a few alpha decals. Cost: one extra texture fetch per fragment, plus a few draw calls for decals.
4. **Edges that catch light: bevels and chamfers.** Autodesk and practitioners explain why sharp edges look fake, and this matches the judge's "too few edges / fine detail" note. In three.js: bevel the silhouette and hero edges in Blender (2–3 segments), use weighted normals, and add edge-wear masks. The cost is vertex count only; no extra draw calls.
5. **Aerial perspective and sky share.** Contrast is a depth cue. Raise the camera pitch or lower the horizon so the sky shows, and use a faint exponential fog tinted to the sky colour. Fog costs about nothing (built-in).
6. **Grounding: contact shadows under people, props and door bottoms.** In three.js: blob/capsule-style shadow decals (one quad per character, or instanced). Cost: about 1 draw call for all of them if instanced.
7. **Camera behaviour: phone-like FOV, eye height, slight handheld drift.** See section 4.
8. **Secondary motion: cloth sway, idle weight shifts.** See section 3.
9. **Lens effects: subtle vignette only; slight grain optional; no chromatic aberration.** Low or negative value when overdone.

### Gaps
- I could not see the full Rademacher et al. paper or the UNC thesis ([techreports.cs.unc.edu/papers/03-031.pdf](https://techreports.cs.unc.edu/papers/03-031.pdf)) for effect sizes or the direction of the roughness effect.
- I could not open the MDPI 2025 review to list its six cue categories (host blocked).
- I found no published study that ranks bevels, decals or grain against each other numerically. The ranking above is my synthesis.

## 2. Architecture: how real limewash, coral stone and teak age, and cheap shader techniques

### Takeaway
Real old Hijazi walls are lime-plastered coral/limestone, and salt and moisture damage them. The tell-tale signs are staining where water runs or collects (below sills, at the base of walls from rising damp, under eaves and rawasheen), bulging or soft patches, cracks at stiff repairs, and plaster loss exposing coral blocks. In three.js, bake curvature/AO masks to vertex colours or textures, then blend in grime with world-space noise. That gets most of the look for about one extra texture fetch.

### Cited Findings
- Historic Jeddah stone is "a mixture of calcareous limestone and corallite stones". The bedding plaster is lime-based and the decorative plaster is gypsum. Sea salt (halite) and atmospheric sulphur/phosphorus were found on degraded surfaces — [EGU 2017 abstract](https://meetingorganizer.copernicus.org/EGU2017/EGU2017-4912.pdf?pdf); [Bristol thesis record](https://research-information.bris.ac.uk/en/studentTheses/environmental-degradation-of-historical-materials-in-jeddah-saudi/)
- A "thick coat of white or ochre plaster shields the coral stones from humidity, heat and salinity" — [Arab News](https://www.arabnews.pk/node/2097316). So the colour palette is not only pure white; ochre plaster is authentic too.
- In historic lime plaster generally, rising damp, leaking roofs and failed rainwater goods cause bulging or soft patches, and "staining is usually present" — [New Forest NPA, plasters and renders](https://www.newforestnpa.gov.uk/document/plasters-and-renders/)
- Salts migrating from sills and copings stain and decay the material below them. Acid rain reacting with limestone sills causes "run-off white staining" — [Designing Buildings: pattern staining](https://www.designingbuildings.co.uk/wiki/Pattern_staining_and_soiling_in_stonework)
- Rigid cement or gypsum repairs crack at the edges where they meet lime. Old renders crack from structural movement or salt build-up at the interface — [New Forest NPA](https://www.newforestnpa.gov.uk/document/plasters-and-renders/); [NI technical note](https://www.communities-ni.gov.uk/articles/technical-note-historic-external-wall-finishes)
- The joint below a window sill is a weak point for water entry — [UCL Open Environment](https://journals.uclpress.co.uk/ucloe/article/id/3623/)
- Building losses (context for patching and decay): about 1,000 historic buildings in the 1970s, about 350 by 2010 — [UNESCO dossier](https://whc.unesco.org/document/167416)
- Technique: shaders cannot see neighbouring geometry, so curvature must be precomputed into textures or vertex attributes — [GameDev.net](https://gamedev.net/forums/topic/712351-how-to-make-mesh-edges-to-be-worn-out/). Blender Geometry Nodes can pack edge_wear, dirt and rust into the RGB channels of a vertex colour — [StraySpark blog](https://www.strayspark.studio/blog/procedural-weathering-blender-geometry-nodes). Add noise to the curvature mask to break up uniformity — [Arnold curvature docs](https://help.autodesk.com/cloudhelp/ENU/AR-3DSMax/files/arnold-3dsmax/ax-tutorials/ax-shading/arnold_for_3ds_max_ax_shading_ax_curvature_shader_html.html)
- A TSL/MeshPhysicalNodeMaterial package offers edge wear driven by curvature, AO or world-space patterns. These are the author's claims, unverified — [@interverse/three-layered-material](https://www.pkgstats.com/pkg:@interverse/three-layered-material)
- Blender's shader-only Bevel node is "very expensive" (≈20% render slow-down) and does not change the silhouette. Use the geometric Bevel modifier for silhouettes — [Blender manual](https://docs.blender.org/manual/en/4.0/render/shader_nodes/input/bevel.html)

### Inferences — cheap recipe per material (three.js r170, phones)
- **Limewash walls (biggest win for "clean and flat"):**
  (a) Bake in Blender: AO plus a "drip" gradient (world-Z distance below each sill or rawshan opening) plus a base "rising damp" band (0–60 cm, irregular top edge from noise). Pack these into vertex colour RGB. Zero runtime cost.
  (b) One shared greyscale grime/plaster-variation texture (512–1024 px, tiling) sampled at world-space XY/ZY (biplanar, not triplanar, to save one fetch). Multiply it into albedo (±5–10%) and roughness (0.75–0.95). This takes 1–2 texture fetches and no draw calls.
  (c) Slightly off-plumb geometry: jitter wall vertices 1–3 cm, sag roof lines, round all corners with a 2–4 cm bevel. Vertex cost only.
  (d) Spalled patches showing coral blocks: 5–15 alpha-cutout decals, merged into one mesh per block. About 1–2 draw calls.
- **Coral stone (exposed):** a pitted albedo with high roughness (≈0.9) and a normal map. Darker, brownish salt and soot bloom near the ground.
- **Teak rawasheen:** grey-brown sun-bleached top surfaces, darker protected undersides (a vertex-colour AO bake), and vertical grain streaks with darker water runs below the louvres. Bevel the frame edges so they catch the morning sun.
- **Paving:** dark grime in the joints (from the AO bake), worn smoother and lighter along the walking line (a vertex-colour or second-UV mask), and a few stain decals.
- The judge's "too few edges" note suggests real detail at window frames, cornices and rawasheen slats (geometry or normal maps) matters more than texture noise.

### Gaps
- I found no source specific to how rawasheen teak decays; the Jeddah restoration manual's pathology chapter was not accessible ([Scribd](https://www.scribd.com/document/718291015/11-Jeddah-Restoration-Manual)).
- I found no published phone-GPU timings for biplanar vs triplanar in three.js. The fetch counts above are from shader structure.

## 3. People at mid distance (3–15 m): what matters and what doesn't

### Takeaway
At 3–15 m a phone screen shows a figure only about 50–300 px tall. What sells it: silhouette and proportion, posture with weight shifted to one leg, cloth that hangs and moves, white cloth shading correctly in sun vs shade, and a soft contact shadow under the feet. Fine details (fingers, seams, textures) barely register. "Mannequin" reads come mostly from stiffness, identical synchronised idles, and floating feet.

### Cited Findings
- Capsule shadows "ground the character in indirectly lit areas" and give soft shadows in direct light. The technique was popularised by The Last of Us (SIGGRAPH 2013) — [Unreal docs: capsule shadows](https://dev.epicgames.com/documentation/en-us/unreal-engine/capsule-shadows-overview-in-unreal-engine); [Unity capsule shadows repo citing TLOU](https://github.com/MaxHT0x/Unity-Capsule-Shadows)
- Screen-space contact shadows are a depth-buffer ray march for fine contact detail. They are off by default in UE — [Unreal docs: contact shadows](https://dev.epicgames.com/documentation/en-us/unreal-engine/contact-shadows-in-unreal-engine)
- Use several blended idles with "weight shift, head look… adjusting clothing" to prevent the "statue stare". Start each NPC's cycle at a random phase — [MoCap Online open-world guide](https://mocaponline.com/blogs/mocap-news/open-world-game-animation-guide). Use 3–8 idle variants per archetype, with randomised speed and start time — [MoCap Online NPC guide](https://mocaponline.com/blogs/mocap-news/npc-animation) (vendor blogs)
- Procedural layers: breathing, weight shift, posture variation and foot IK on top of an idle, with per-character rhythm, so crowds do not move in unison — [Unreal forum, Idle Weaver](https://forums.unrealengine.com/t/araz-creates-idle-weaver-procedural-npc-motion-and-behaviour-system/2839748)
- Farid and Bravo studied how resolution and JPEG compression affect whether observers can tell CG people from photos (lower resolution makes CG harder to spot) — [Farid, Berkeley](https://farid.berkeley.edu/downloads/publications/diginv11.pdf). Note that the study concerns faces, which this game does not render.

### Inferences — priority list for faceless thobe figures
1. **Grounding:** a soft dark ellipse under each figure (a blob-shadow quad, or instanced for all NPCs, about 1 draw call) plus the real sun shadow. Removes the "floating" feel. Very cheap.
2. **Posture and proportion:** head about 1/7.5 of height, slightly forward head and shoulders, weight on one hip, arms not symmetric, slight differences in height and build. Costs nothing (authoring only).
3. **Idle variety:** 3–5 idle clips, random phase and speed ±10%, plus procedural breathing (chest scale 1–2%) and slow head turns. CPU cost only.
4. **Thobe drape:** model vertical folds that hang from the shoulders and pool slightly at the hem. Add a widening A-line at the bottom with a 2–4 cm hem gap above the ground, and folds at the elbows. Bake fold AO into vertex colour. A ghutra falling over the shoulders with soft folds and the agal ring as a silhouette cue. Secondary motion: a cheap vertex-shader hem sway (sin of time × walk speed, weighted by height above the knee). About zero cost.
5. **White cloth shading:** keep albedo about 0.75–0.85 (not 1.0) so sunlit white does not clip under AgX. Roughness about 0.8–0.9, optional sheen (MeshPhysicalMaterial sheen costs more; use only on the near-player tier). Shaded sides must go cool blue-grey from sky fill, not neutral grey. Small variation in white per person (cream, off-white, light grey).
6. **Not worth it at this distance:** finger detail, fabric weave textures, cloth simulation, facial anything (also prohibited by the hard rules).

### Gaps
- I found no perception study specific to mid-distance clothed figures. The priorities above are synthesised from practitioner sources and grounding/shadow evidence.

## 4. Camera/lens choices that read as a real phone photo

### Takeaway
Phone main cameras are about 24–26 mm full-frame equivalent. In three.js (vertical FOV) for a landscape 16:9 frame that is roughly a 45–50° vertical FOV (≈70–74° horizontal). For portrait it is about 70–75° vertical. Place the camera at eye height (≈1.5–1.6 m), keep it nearly level so vertical walls stay vertical, and in narrow streets let 20–35% sky into the upper frame.

### Cited Findings
- "26mm equivalent" means the same FOV as a 26 mm lens on full frame. That is about 75–80° diagonal. One calculation gives 67.3° × 53.06° for a 4:3 photo — [UniquePhoto Q&A](https://www.uniquephoto.com/community/qa/what-angle-of-view-does-the-iphone-xs-rear-wide-camera-have); [Google Store explainer](https://store.google.com/gb/magazine/how-smartphone-cameras-work?hl=en-GB)
- Recent flagship main cameras use about 24 mm equivalent. There is a 2025 debate that phones are "too wide", and some 2026 phones offer 35 mm — [Fast Company](https://www.fastcompany.com/91437799/smartphone-cameras-too-wide-35mm); [Android Authority, vivo X300 Ultra 35mm](https://androidauthority.com/vivo-x300-ultra-35mm-camera-hands-on-3670999)
- Wide lenses make near objects look closer and bigger; a 50 mm lens is closer to human perspective — [Police1](https://www.police1.com/officer-safety/uncovering-the-hidden-distortions-in-body-worn-camera-footage)

### Inferences
- three.js `PerspectiveCamera.fov` is vertical. For a 26 mm equivalent the full-frame vertical is 2·atan(12/26) ≈ 49.5° (36×24 frame). On a 9:16 portrait screen, horizontal ≈ 30°, which feels like a telephoto crop. For portrait phone play, use a vertical FOV of about 60–70° (similar to a person holding the phone upright), or simply match the horizontal FOV to about 50–55°. These numbers are my own calculation.
- Phone photos of Historic Jeddah streets are usually taken standing, with a slight upward tilt toward the rawasheen, which shows a lot of sky. The judge's "too little sky" note suggests pitching up 5–10° or lowering the horizon to about the lower 40% of the frame. Phone cameras apply perspective correction only sometimes, so slightly converging verticals are fine and even read as more "photographic".
- Handheld micro-drift (≈0.1–0.3° of low-frequency noise on rotation) gives a strong "real camera" cue for almost no cost, as in Unrecord. Keep it subtle for comfort (Unrecord added settings because of motion sickness — [Wikipedia: Unrecord](https://en.wikipedia.com/wiki/Unrecord)).

### Gaps
- I found no study measuring which FOV game players perceive as "phone-like". The 26 mm figure comes from hardware specs.

## 5. Post-processing pipeline in three.js on phones (pmndrs postprocessing) and costs

### Takeaway
Use one merged EffectPass (pmndrs) with: tone mapping (AgX, or a LUT after it), a mild vignette, optional very faint noise, and SMAA or nothing (use MSAA on the render target if affordable). Add N8AO only on capable devices, at half resolution with the "Performance" preset. Keep bloom off, or set a high threshold (only the sunlit white limewash should glow faintly). Skip chromatic aberration and DOF on phones.

### Cited Findings
- pmndrs `EffectPass` "automatically organizes and merges any given combination of effects", minimising render operations "without the performance penalties of traditional pass chaining" — [pmndrs/postprocessing README](https://github.com/pmndrs/postprocessing); [README 6.39.6](https://cdn.jsdelivr.net/npm/postprocessing@6.39.6/README.md). A perf demo lets you toggle merging to see the impact on iGPUs and mobile — [discussion #461](https://www.github.com/pmndrs/postprocessing/discussions/461)
- N8AO: `halfRes = true` gives a "typical 2x–4x performance boost" at some cost to fine detail and temporal stability. Depth-aware upsampling is on by default and should stay on. The "Performance" preset (8 AO samples, 4 denoise samples, radius 12) is aimed at mobile; "Low" (16 samples) at high-end mobile. The react-postprocessing wrapper defaults halfRes to false — [N8AO GitHub](https://github.com/N8python/n8ao); [npm n8ao](https://npmjs.com/package/n8ao); [react-postprocessing N8AO docs](https://react-postprocessing.docs.pmnd.rs/effects/n8ao). The preset table comes from mirrored READMEs; measure on devices.
- A forum user reported the pmndrs version of N8AO was "night and day" faster than the vanilla pass — [three.js forum](https://discourse.threejs.org/t/best-ssao-that-is-on-par-with-sketchfab-quality-performance/54284.md)
- Ghosting artifacts have been reported with R3F postprocessing plus N8AO — [three.js forum](https://discourse.threejs.org/t/weird-ghosting-duplication-effect-with-r3f-postprocessing-n8ao/68359)
- AgX in three.js is "less saturated than ACES Filmic by design". three.js lacks Blender's AgX "Looks" (e.g. Punchy). Blender's Punchy darkens the whole image to add contrast. One community AgX uses Punchy power 1.35 and saturation 1.4 — [three.js forum: AgX](https://discourse.threejs.org/t/is-agx-tonemapping-implemented-correctly/60609); [Blender manual: Displays and Views](https://docs.blender.org/manual/en/dev/render/color_management/displays_views.html); [Sam-Izdat AgX gist](https://gist.github.com/Sam-Izdat/c1f7ea42a778a10754f1aa167ebf7f35); [three.js PR #27413](https://github.com/mrdoob/three.js/pull/27413)
- Opinion sources say CA, heavy grain and heavy vignette hurt more than they help (see section 1).

### Inferences — suggested phone pipeline and rough cost (my estimates, measure on device)
| Stage | Setting | Rough cost on a mid phone |
|---|---|---|
| Render | DPR capped at 1.5–2, MSAA 4× on the composer target if supported | baseline |
| Baked AO/dirt in vertex colours | always on | ≈0 |
| N8AO | halfRes, Performance preset, intensity low, only "high" tier | the largest post cost; probably 1–3 ms at half res (unverified) |
| Bloom (mipmapBlur) | luminanceThreshold ≈0.9–1.0, intensity ≤0.3, or off | several blur passes; moderate |
| AgX tone mapping | keep, lower exposure ~0.1 EV; ≤ Punchy | ≈0 (merged) |
| LUT3D | one 32³ LUT: cool the shadows slightly, cut warmth, soften contrast | ≈0 (merged) |
| Vignette | darkness ≈0.2–0.3, offset ≈0.3 | ≈0 (merged) |
| Noise | opacity ≈0.02–0.04, or off | ≈0 (merged); can hide banding |
| ChromaticAberration / DOF | off | n/a |
- The judge's "contrast slightly high, warmth slightly high" note maps directly to a LUT plus sun/sky colour changes, not to adding new effects.

### Gaps
- I found no published ms timings for pmndrs bloom, N8AO or merged EffectPass on specific phone GPUs; profile on the 5 lab devices.
- I could not confirm whether three.js (by r170 or later) has added AgX Looks.

## Published comparisons and studies (summary pointers)
- Rademacher et al. 2001 (EGWR): soft shadows and surface roughness drive perceived realism — [EG DL](https://diglib.eg.org/handle/10.2312/EGWR.EGWR01.235-248)
- Fan et al. CVPR 2014 / TPAMI 2017: naturalness (lighting, colour), familiarity, aesthetics — [CVPR](https://openaccess.thecvf.com/content_cvpr_2014/papers/Fan_An_Automated_Estimator_2014_CVPR_paper.pdf)
- Farid and Bravo: CG vs photo of people, with resolution and compression effects — [Farid PDF](https://farid.berkeley.edu/downloads/publications/diginv11.pdf)
- MDPI J. Imaging 2025 review: lighting and shadow cues dominate in architectural renderings — [MDPI](https://mdpi.com/2313-433X/12/3/113)
- No confirmed Rockstar or Ubisoft GDC talk on city weathering turned up in searches. A GDC session on the weathered world of Indiana Jones and the Great Circle (Adobe-presented) exists — [GDC schedule](https://schedule.gdconf.com/session/aged-by-adventure-craftingthetime-worn-world-of-indiana-jones-and-the-great-circle-presented-by-adobe/917545). A page claiming to describe GTA VI material layers is from an unofficial domain and should not be trusted — [rockstar-files.pages.dev](https://rockstar-files.pages.dev/reports/04_technical/0323_Material_Layers.html)

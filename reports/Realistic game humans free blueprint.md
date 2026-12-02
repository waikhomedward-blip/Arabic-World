# Assemble the free blueprint nobody packaged

Nobody has given away one complete "realistic street with people" kit that Arabic World can adopt as is. The famous free releases are Epic's City Sample and MetaHuman, and Unity's Enemies, The Heretic and Book of the Dead. Their licences tie them to one engine, forbid non-commercial or redistribution use, or ban redistributing source assets, and a public GitHub repo is exactly that. They are also built for desktop or console GPUs. What *is* given away, under CC0 or MIT, is a set of parts that fit the stack the game already uses. The parts are **three.js** (MIT), **MakeHuman/MPFB2** bodies (CC0 assets), **Quaternius** animations (CC0), **Poly Haven** HDRIs and photoscanned textures (CC0), **CMU motion capture** (commercial use allowed, with credit), **Blender** for cloth simulation and light baking, and optionally **TRELLIS.2** (MIT) for props. Put together, these parts are the blueprint. Honestly, the ceiling on a phone browser in late 2026 is a photoreal-looking *street* and stylised-realistic, well-lit *people* at the level of good game NPCs, not film digital humans. No engine reaches photoreal people in a phone browser. The no-face rule helps here, because it removes the hardest and most uncanny part of digital humans. For robed, faceless men, realism comes from cloth folds, posture, motion variety, grounding and light, not from skin shaders. The way to avoid many rounds of revision is to fix the target once, make "no face" a structural guarantee rather than an art judgement, script the pipeline so it can be re-run, and let automated lab gates reject bad output before Edward sees it. Two caveats apply throughout. Several licence pages could not be fetched during research, so some wording comes from search excerpts and must be checked by hand. And none of the phone budgets below has been measured on a real phone yet.

## The famous giveaways are free to download but not free to ship

The obvious place to look for a "blueprint someone gave away" is the AAA showcase releases. All of them fail on licence before performance even comes up. Epic's content licence defines **"UE-Only Content"**, which may be used only together with Unreal Engine code ([Epic Content License Agreement](https://www.unrealengine.com/en-US/eula/content)). Forum users report that City Sample carries that label ([UE forum](https://forums.unrealengine.com/t/license-question-city-sample/1185301)). Fab's Standard License applies to free items too. It forbids distributing content "on a standalone basis" to third parties and forbids deriving data from it ([Fab licences](https://dev.epicgames.com/documentation/en-us/fab/licenses-and-pricing-in-fab)). On the Unity side, **The Heretic** digital human is "restricted ... for educational and non-commercial use only" ([Asset Store](https://assetstore.unity.com/packages/templates/the-heretic-digital-human-hdrp-168620)). The Digital Human Package sits under the Unity Companion License, which only covers use "using a valid Engine License" ([Unity Companion License](https://unity.com/legal/licenses/unity-companion-license)). Standard Asset Store terms let you ship a compiled game but not "share the source files of those assets" ([Unity forum](https://discussions.unity.com/t/asset-licensing-ask-a-question/246323); [Asset Store EULA](https://unity.com/legal/as-terms)). A public repo shares exactly those files. Enemies alone is a **3.2 GB HDRP project** ([Asset Store](https://assetstore.unity.com/packages/essentials/tutorial-projects/enemies-248975)), orders of magnitude beyond a phone-browser budget.

Character-creator services fail the same test. **MetaHuman** moved under the standard Unreal EULA in June 2025 and can now be used in other engines ([CG Channel](https://www.cgchannel.com/2025/06/you-can-now-sell-metahumans-or-use-them-in-unity-or-godot/)). But the EULA change log adds a restriction on using MetaHuman characters "with AI or similar technologies" ([UE EULA change log](https://www.unrealengine.com/eula-change-log/unreal)), and no source confirms that raw MetaHuman meshes may sit in a public repo. **Ready Player Me** shut down on 31 January 2026 after Netflix bought it ([TechCrunch](https://techcrunch.com/2025/12/19/netflix-acquires-gaming-avatar-maker-ready-player-me/)). Mixamo is royalty-free in games, but Adobe's FAQ forbids redistributing "character or animation raw files" ([Adobe community FAQ](https://community.adobe.com/t5/mixamo-discussions/mixamo-faq-licensing-royalties-ownership-eula-and-tos/td-p/13234775)), and a web game publishes its `.glb` files. Reallusion content is personal-use for derived 3D art ([Reallusion EULA](https://www.reallusion.com/Content/EULA/EULA.htm)). Daz needs a paid per-asset interactive licence ([Daz](https://www.daz3d.com/interactive-license-info)). SMPL-X is for academic research only ([SMPL-X licence](https://smpl-x.is.tue.mpg.de/modellicense.html)). VRoid is anime-styled with prominent faces ([VRoid guidelines](https://vroid.com/en/studio/guidelines)). The verdicts:

| Source | Licence reality | Verdict for Arabic World |
|---|---|---|
| MakeHuman / MPFB2 core assets | CC0. Plug-in code is GPL, but it runs only inside Blender | **Adopt** (male bodies only) |
| Quaternius UAL1/UAL2, Universal Base Characters | CC0 | **Adopt** (animations already in use) |
| Poly Haven HDRIs, textures, models | CC0 | **Adopt** |
| Microsoft Rocketbox | MIT; repo archived 2 Oct 2026; 115 avatars with full faces, mixed cast | Fallback, male bodies only, faces removed, keep the MIT notice |
| CMU mocap | Commercial use OK; no resale "even in converted form" | Adopt for gap-fill clips, with credit; keep raw BVH out of the repo |
| Meshy free tier | CC BY 4.0 with credit | Usable for props, credited |
| Mixamo, ActorCore, Rokoko packs | Use in a game is OK; raw redistribution is restricted or unaddressed | Avoid, or confirm first |
| MetaHuman | UE EULA; AI clause; public-repo status unknown | Avoid |
| Unity Heretic/Enemies, Epic City Sample, Fab | Non-commercial, engine-locked, or no source redistribution | Reference talks only |
| Reallusion, Daz, SMPL-X, VRoid, Ready Player Me | Personal-use, paid, research-only, wrong style, or defunct | Reject |

These AAA projects still have value as *documentation*: how they lit and dressed a scene. Their assets just cannot ship. Rocketbox is the one large realistic library under MIT, with **115 characters, four mesh LODs and 417 animations** ([GitHub](https://github.com/microsoft/Microsoft-Rocketbox)). But every head has a full face with blendshapes, so it is better as a body-realism reference than as the base.

## Stay on three.js: no engine makes photoreal people on a phone browser

Switching engines would not buy realism. Unreal has no web export. Godot's web builds are limited to its Compatibility renderer: "if you are developing for web, Compatibility is the only choice" ([Godot docs](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html)). Unity's mobile-browser support targets high-end phones, and its WebGPU path is still "experimental" ([Unity manual](https://docs.unity3d.com/Manual/WebGPU-limitations.html); [Unity roadmap](https://activation.unity3d.com/roadmap/415-web-mobile-browser-support)). Its digital-human tech is tied to HDRP in any case. PlayCanvas is MIT and a peer of three.js, not a leap ahead. Needle Engine's free tier is non-commercial only ([Needle EULA](https://needle.tools/eula)). Meanwhile three.js has moved forward. **r186 (September 2026) ships a native `GaussianSplat` renderer** for both WebGL and WebGPU ([Radiance Fields](https://radiancefields.com/three.js-ships-its-native-gaussian-splat-renderer-and-splat-raycasting-in-r186)). Its TSL post-processing includes official TRAA and SSGI nodes ([three.js manual](https://threejs.org/manual/en/webgpu-postprocessing.html)). WebGPU is on by default in iOS 26 Safari ([web.dev](https://web.dev/blog/webgpu-supported-major-browsers)), although one developer reports Safari 26.2 bugs that made WebGPU "completely unusable" for them ([WebKit bug 301627](https://bugs.webkit.org/show_bug.cgi?id=301627)). The game is on **three r170**, so these features need an upgrade. That upgrade crosses the r182 shadow-type change, so shadow bias will need re-tuning.

Gaussian splats are the one technology that gives truly photographic backgrounds in a browser. **Spark** (MIT, from World Labs) blends splats with three.js meshes and "renders fast even on low-powered mobile devices" ([Spark README](https://raw.githubusercontent.com/sparkjsdev/spark/main/README.md)). Spark 2.0 adds level-of-detail streaming because mobile browsers cap GPU memory ([World Labs](https://worldlabs.ai/blog/spark-2.0)). It needs three ≥ r179/r180 ([migration guide](https://sparkjs.dev/docs/0.1-2.0-migration-guide/)). For Arabic World, splats collide with three hard rules. A capture of a real street will contain real passers-by and their faces. The light is baked in, so it cannot follow the 08:00–11:00 clock or match the characters. And freedom-of-panorama law varies by country, with Saudi Arabia's position not found ([Wikipedia](https://en.wikipedia.org/wiki/Freedom_of_panorama)). The real Al-Balad scans, such as Factum Foundation's ~10M-triangle façades ([Factum](https://factumfoundation.org/our-projects/digitisation/traditional-buildings-al-balad/)), have unverified licences. They are proportion reference, not assets. The only clean splat is one rendered from the team's *own* Blender street, and that is a later, optional distant backdrop. No independent phone frame-rate benchmark for Spark or for r186 splats was found.

## The blueprint: four free parts on the existing stack

The working formula is the combination below. Each step can be scripted, so a change means re-running the pipeline, not redoing art.

**People: MPFB2 bodies, made faceless at the mesh level.** MakeHuman's core assets have been **CC0 since its 2020 licence change**, and exports from an official build can be used commercially without credit ([MakeHuman licence](https://static.makehumancommunity.org/about/license.html)). MPFB2 is the Blender extension for it. Its add-on code is GPL-3.0, but its assets are CC0 ([Blender Extensions](https://extensions.blender.org/add-ons/mpfb/)). It has a "game engine" rig with fewer bones ([MPFB beta 2](https://static.makehumancommunity.org/mpfb/releases/release_20b2.html)), a built-in MakeClothes module ([MPFB 2.0 beta 1](https://static.makehumancommunity.org/mpfb/releases/release_20b1.html)), and from version 2.0.15 (May 2026) a face operations panel ([MPFB 2.0.15](https://static.makehumancommunity.org/mpfb/releases/release_2015.html)). Community clothing assets carry mixed CC0 and CC-BY licences and must be checked one by one ([asset packs FAQ](https://static.makehumancommunity.org/assets/assetpacks/faq.html)). The recipe has five steps:

1. Make four to six male bodies of varied age and build.
2. Delete the eyes, brows and lashes.
3. Sculpt the face region smooth and bake it into the base mesh, so no eye socket, nose or mouth relief survives.
4. Rig with the game-engine rig.
5. Only the approved male presets ever enter the repo.

Whether the face panel can flatten features directly, or whether hand sculpting is needed, is untested.

**Clothes: made in-house, because nobody gives away a CC0 thobe.** The search found no CC0 thobe or ghutra. The one free "Arab hat" is CC-BY at 34.5k triangles ([Sketchfab](https://sketchfab.com/3d-models/arab-hat-free-896dafc1c3134a40baed2b40d387a626)), and the realistic thobe models are paid ([CGTrader](https://www.cgtrader.com/3d-models/character/man/middle-aged-saudi-man-in-thobe-and-checked-ghutra)). The proven route is Blender cloth simulation. Practitioners say it is "extremely difficult ... to hand draw an image map to generate wrinkles" ([Daz forum](https://www.daz3d.com/forums/discussion/comment/7039581/)). The drape is then baked high-to-low onto a game mesh with a non-overlapping UV unwrap ([Blender Artists](https://blenderartists.org/t/normal-baking-in-blender-4-5-high-poly-to-low-poly-workflow/1604801)). The common failure is distortion on folds when the bake cage misses the high-poly mesh ([Adobe community](https://community.adobe.com/questions-59/baking-high-to-low-poly-cloth-producing-terrible-results-help-628563)).

Model the thobe as flat panels: long-sleeved, ankle-length and loose. Then make a sirwal, kufi, a ghutra simulated over the cap, a torus agal and sandals. Simulate them on the body, bake normal and AO maps onto a 2–4k-triangle shell, transfer the skin weights, and add two to four hem bones. Delete the body under the robe, merge everything to one mesh and one atlas, and add a fine CC0 cotton-weave detail normal from Poly Haven's `rough_linen` set or similar. Being own-made, these garments can be CC0 too. The hem-bone spring is an inference from shipped-game practice. The Ghost of Tsushima and Assassin's Creed robe talks were not retrieved.

**Motion: Quaternius first, CMU for gaps, retargeted offline.** Quaternius's Universal Animation Library gives **120+ clips (UAL1) and 130+ (UAL2, January 2026)**, all CC0 on one humanoid rig ([Quaternius](https://quaternius.com/packs/universalanimationlibrary.html); [Digital Production](https://digitalproduction.com/2026/02/10/130-animations-one-rig-zero-drama/)). That is the same rig the game already uses, so no retargeting is needed. The free tier of UAL2 has about 70% of the clips. CMU's mocap is "free for all uses" and may go into commercial products, but not be resold "even in converted form" ([CMU via Papers with Code](https://paperswithcode.com/dataset/cmu-motion-capture)). That makes it the best real-capture source for sweeping, kneeling, carrying and talking. Credit each clip, and keep raw BVH out of the repo.

Retarget offline in Blender with the free Retarget extension ([Blender Extensions](https://extensions.blender.org/add-ons/retarget/)), driven headless by a saved bone map. Do not use three.js `retargetClip` at runtime: users report distorted BVH results ([three.js forum](https://discourse.threejs.org/t/fixing-skeletonutils-retarget-and-retargetclip-functions/65149)). Leave out the tempting research datasets:

- **ZeroEGGS** breaks the cast rules (its performer is outside the all-male cast) and is CC BY-NC-ND ([GitHub](https://github.com/ubisoft/ubisoft-laforge-ZeroEGGS)).
- **Bandai Namco** is NC and includes styles outside the all-male cast ([GitHub](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset)).
- **GVHMR** is non-commercial ([LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE)), and it depends on SMPL.
- The **AI4Animation browser port** is CC BY-NC ([GitHub](https://github.com/sweriko/ai4anim-webgpu)).

Rokoko Create's free text-to-motion caps exports at about five FBX clips a month ([Rokoko pricing](https://rokoko.com/pricing/)). Its *output* licence was not found, so it waits until confirmed. The biggest content gap is that no CC0 dataset of male conversational gestures exists.

**World and light: CC0 surfaces, baked morning sun.** Poly Haven's HDRIs, textures and models are all CC0, "for absolutely any purpose" ([Poly Haven](https://polyhaven.com/license)). Its coral-stone, lime-plaster, teak, paving and linen sets match the street. The lighting recipe from the earlier street research still holds:

- Set the equinox sun from 20° elevation at 08:00 to 59° at 11:00 ([NOAA](https://gml.noaa.gov/grad/solcalc/)).
- Bake AO and sky visibility.
- Add a warm hemisphere bounce.
- Use one fitted, cached shadow map.
- Add sun-tinted haze.
- Tone map with AgX ([three.js forum](https://discourse.threejs.org/t/tone-mapping-overview/75204)).

Ship textures at 1k as KTX2: ETC1S for colour and UASTC for normal maps ([Don McCurdy](https://www.donmccurdy.com/2024/02/11/web-texture-formats/)). One addition matters for people specifically: **keep thobe albedo around 0.75–0.85, not pure white**, so folds survive AgX in morning sun. This is a working value, not a measured one.

**Phone budget for people.** Many separate skinned parts per character choke three.js. Twenty avatars of 10+ parts became 200+ skinned meshes and forced a custom instancing solution ([DEV Community](https://dev.to/sagacheng/using-instancedskinnedmesh-in-threejs-enabling-the-rendering-of-hundreds-of-3d-characters-on-screen-simultaneously-15gm)). So each man is **one skinned mesh, one material**, with animation updates throttled by distance ([three.js forum](https://discourse.threejs.org/t/optimization-of-large-amounts-100-1000-of-skinned-meshes-cpu-bottlenecks/58196)). `MeshPhysicalMaterial` sheen costs noticeably more per pixel, and swapping one big object to a cheaper material doubled mobile performance in one report ([three.js forum](https://discourse.threejs.org/t/meshphysicalmaterial-can-i-measure-how-much-more-expensive-it-is/60398)). Use sheen only on the nearest LOD, if profiling allows. Background men use the one-draw-call instanced crowd ([three.js forum](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928)). The proposed budget is unsourced and must be measured in the lab:

| Tier | Triangles | Texture | On screen |
|---|---|---|---|
| Near / hero (LOD0) | ~10–15k | one 1024² KTX2 atlas | 1–3 |
| Mid (LOD1) | ~3–5k | same atlas, lower mip | 3–6 |
| Far (LOD2 / instanced crowd) | ~0.5–1.5k | shared | many, 1–3 draw calls total |

## Faceless men look alive through motion, not more polygons

With no faces, the eye reads life from bodies. Emotion in gait comes from a small number of joints: head inclination and the amplitude of arms and upper body ([Roether, Tübingen](https://www.compsens.uni-tuebingen.de/compsens//files/publications/thesisroether2011.pdf)). That is where the cheapest realism lives. The game already has procedural head turn, breathing, weight shift and noise-driven thobe sway in `app/src/world/humanModel.ts`. The sway is "animated noise, not a cloth simulation", weighted toward the hem. The next gains are all engineering on the existing `AnimationMixer`, standard practice rather than cited:

- **Break the sync.** Give each NPC a random start phase, a speed of 0.9–1.1×, and a new idle variant every 6–15 s with a 0.4–0.8 s crossfade. This removes the "synchronised robots" look.
- **Additive clips.** Small nod, open-hand, shrug and weight-shift clips play at 20–60% weight over any idle, using three.js additive blending, so a few clips make many combinations.
- **Gestures on speech.** The dialogue engine already knows line timing. Fire a beat gesture on the first stressed word and at clause breaks, and have listeners nod at the speaker's pauses.
- **Look-at with lag.** A damped spring spreads a head turn across spine (20%), neck (30%) and head (50%).
- **Cloth that reacts.** Drive the hem sway from pelvis velocity, so the robe lags when a man starts or stops walking.

Full motion matching is not worth it. The only browser demo is non-commercial, and these NPCs follow scripted spots, not player steering. Every clip still passes a name blocklist (dance, fight, and any style outside the all-male cast), so motion never drifts into what reads as dance.

## AI generators help with props, and gates prevent revision loops

Image-to-3D generation is real but narrow in use. **TRELLIS.2 is MIT on both code and weights**, with no restriction on outputs, and exports PBR GLBs ([GitHub](https://github.com/microsoft/TRELLIS.2)). But it needs a **24 GB NVIDIA GPU**, and its raw output is about 1M triangles with 4K textures, roughly hundreds of times a phone prop budget. Whether a free hosted demo or a free Colab GPU can run it is unconfirmed. Hunyuan3D 2.1 is strong, but its licence territory **excludes the EU, UK and South Korea**, and it requires generated content to be labelled as machine-generated ([LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)). Edward's location would decide whether he holds any licence at all. Stable Fast 3D and SPAR3D are free under $1M revenue ([Stability](https://stability.ai/news/introducing-stable-fast-3d)). Meshy's free tier is CC BY 4.0 with credit ([Meshy help](https://help.meshy.ai/en/articles/9992001-can-i-use-my-generated-assets-for-commercial-projects)). Tripo's free terms contradict each other ([Tripo help](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially)), so it is excluded under the unclear-licence rule. A 2026 paper warns that benchmarks "systematically overestimate deployment readiness" because they skip topology, UVs and rigging ([arXiv 2604.23629](https://arxiv.org/html/2604.23629v2)).

So use generators for lanterns, pots, crates, benches and doors. Do not use them for modular walls, and never for heads. For any generated clothing shell, delete everything above the neck and attach the code-made smooth head. Then "no face" is guaranteed by the mesh, not hoped for from a prompt.

Avoiding repeated revision is mostly a process question. Revisions pile up when "realistic" stays a matter of taste and every check needs a human. The notes point to a gate that rejects bad output automatically, in the lab, before Edward looks:

- A face detector such as MediaPipe's BlazeFace (Apache-2.0) runs on rendered turntables and texture atlases.
- An OCR or script detector catches accidental Arabic or Quranic-looking text in textures.
- A skin-pixel ratio confirms that only hands, feet and neck show.
- A mesh check confirms no vertices sit above the neck plane except the approved head primitive.
- Polycount and texture budgets are enforced.
- Every file in `app/public` must have a licence-manifest entry in `docs/SOURCES.md` naming tool, version, licence link, date and source.

Pair the gate with one fixed target that does not drift: the sun table, albedo ranges, LOD budget and a reference board of the team's own photos. Then build **one pilot character and three props** end to end before scaling. That pilot puts real hours and real phone timings behind every estimate here. None has been measured yet, and the realism-per-hour ranking is judgement, not data.

## Conclusion

The search for a single benefactor's blueprint answers itself. The people who give the most away, MakeHuman, Quaternius, Poly Haven, Microsoft's TRELLIS team and the three.js maintainers, each give away one *layer*, never a whole game. Whoever gives away a whole game keeps the licence tight. The free blueprint therefore exists only as an assembly, and Arabic World's hard rules turn out to be assets in that assembly. Faceless heads remove the uncanny valley that defeats web digital humans. Loose thobes hide body imperfection and let cloth folds, the cheapest realism cue there is, do the work. A fixed 08:00–11:00 sun makes light baking a one-time job.

What changes going forward is where the effort goes. It goes not into hunting better assets but into a scripted Blender pipeline: MPFB2 body, smoothed head, cloth-simulated garments, bake, LOD, KTX2. Behind it sits a lab gate that rejects faces, exposed skin, unclear licences and over-budget meshes automatically. Two decisions need Edward: whether CC-BY assets with credit (Meshy, the Sketchfab hat) are acceptable alongside CC0, and, only if Hunyuan3D is ever wanted, which country he is in. Everything else can proceed within the hard rules at $0.

## Prioritised action list

| # | Action | Why | Effort |
|---|---|---|---|
| 1 | Pilot: one MPFB2 male body, faceless head baked in, cloth-simulated thobe + ghutra + agal, three LODs, glTF + meshopt + KTX2 | Puts real hours, triangles and phone timings on the whole pipeline before scaling | Medium |
| 2 | Add lab gates: face detector, skin ratio, neck-plane mesh check, polycount, licence manifest, clip-name blocklist | Turns hard rules into automatic rejects, so fewer revision rounds | Medium |
| 3 | Inventory UAL1 + UAL2 Standard, export the chosen clips as one compressed animation glb | Zero-risk motion variety on the current rig | Small |
| 4 | Variety layer: random phase and speed, idle rotation, additive nods and gestures, speech-timed beats, velocity-driven hem sway | The largest "alive" gain for faceless figures | Small–Medium |
| 5 | CMU gap-fill (sweep, kneel, carry, talk) retargeted headless in Blender, credited per clip | Real mocap for everyday actions without licence risk | Medium |
| 6 | Apply the earlier lighting and material plan (equinox sun, baked AO, bounce, AgX, Poly Haven 1k KTX2), and keep thobe albedo at 0.75–0.85 | The street carries most of the photoreal impression | Medium |
| 7 | Plan the three r170 → r186+ upgrade behind a flag (re-tune shadow bias past r182) | Unlocks TSL post-processing, native splats and Spark | Medium |
| 8 | Optional later: TRELLIS.2 props via free GPU (confirm access), Spark backdrop rendered from the team's own Blender street | Extra realism without real-world faces or licence doubt | Medium |
| 9 | Ask Edward: is CC-BY with credit acceptable? (and his country, only if Hunyuan3D is wanted) | Settles the only open licence-policy questions | Small |

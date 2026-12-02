# Free "blueprints" for photoreal real-time scenes with people — what is given away, licences, phone-browser fit (researched 2 Dec 2026)

Method note: web search worked; direct page fetches to unrealengine.com, unity.com and cgchannel.com were blocked by this session's network allowlist, so licence wording below comes from search-result excerpts of the official pages (marked) rather than full-text reads. Re-check exact text before any adoption decision.

## 1. Free full-scene and digital-human releases and their licences

### Takeaway
The famous "everything given away" AAA releases (Epic City Sample / Matrix Awakens, Unity Enemies / The Heretic, Book of the Dead) are free to download but are NOT a usable blueprint for Arabic World: their art is engine-locked, non-commercial, or forbidden to redistribute in source form (which a public GitHub repo is), and they are built for desktop/console GPUs. The truly free-to-ship (CC0/MIT) building blocks are smaller: Poly Haven (CC0 HDRIs/textures/models), MakeHuman exports (CC0), Quaternius animations (CC0), and MIT-licensed web renderers.

### Cited Findings
**Epic (Unreal)**
- Epic's Content Licence Agreement defines "UE-Only Content" as Licensed Content designated for use only with Unreal Engine and Unreal Engine-based products; the UE EULA says UE-Only Content may be used only in combination with the Engine Code (search excerpt of official page) — [Epic Content License Agreement](https://www.unrealengine.com/en-US/eula/content)
- Forum users report City Sample's description carries "UE-Only Content - Licensed for Use Only with Unreal Engine-based Products"; City Sample Crowds described as restricted to Unreal. Another poster disputes the scope — user commentary, not an Epic ruling — [UE forum: City Sample licence](https://forums.unrealengine.com/t/license-question-city-sample/1185301); [UE forum: FAB UE-only content](https://forums.unrealengine.com/t/fab-ue-only-content-licensing/2082870)
- Fab "Standard License": same terms whether free or paid; Fab summary says use "is not limited to Unreal Engine" (any compatible tool), but you may not distribute content on a standalone basis to third parties except collaborators, and may not reverse engineer / "derive source code or data from the Content"; Fab says its summary is not legally binding, the full EULA governs — [Fab licences and pricing](https://dev.epicgames.com/documentation/en-us/fab/licenses-and-pricing-in-fab); [UE forum on Fab free = Standard](https://forums.unrealengine.com/t/all-free-assets-including-ue-ones-are-now-standard-license-on-fab-meaning-no-commercial-use/2080626); [Fab CLA](https://www.fab.com/cla)
- Unreal has no web export (well-known; not re-verified this session — see Gaps).

**Unity**
- Enemies (Asset Store): free, ~3.2 GB, HDRP; use requires accepting the EULA in the package's license.txt — [Asset Store: Enemies](https://assetstore.unity.com/packages/essentials/tutorial-projects/enemies-248975); [Unity Enemies page](https://unity.com/demos/enemies)
- The Heretic digital human: "The digital character in this package is provided under a restricted license for educational and non-commercial use only and attribution to Unity is required" (search excerpt of the listing) — [Asset Store: The Heretic Digital Human](https://assetstore.unity.com/packages/templates/the-heretic-digital-human-hdrp-168620)
- Digital Human Package (skin/eye/hair/tension tech from Heretic + Enemies, Nov 2022 update) is under the Unity Companion License, which permits commercial use — [CG Channel, 2 Nov 2022](https://www.cgchannel.com/2022/11/download-unitys-updated-free-digital-human-package/)
- Unity Companion License (page dated 29 Oct 2024): "companion" use means use in connection with authoring or distributing content "using a valid Engine License"; older v1.0 text: "No other exercise of the license granted herein is permitted." i.e. tied to the Unity engine — [Unity Companion License](https://unity.com/legal/licenses/unity-companion-license); [changelog](https://unity.com/legal/licenses/unity-companion-license/changelog)
- Book of the Dead environment (2018): free; Unity staff said the Quixel content is under the standard Asset Store EULA and commercial use is allowed ("Yes. All of it.") — [Unity forum thread](https://discussions.unity.com/t/book-of-the-dead-environment/705542); [Asset Store listing](https://assetstore.unity.com/packages/essentials/tutorial-projects/book-of-the-dead-environment-121175)
- Standard Asset Store terms: buyers agree not to "use, reproduce, duplicate, publicly display ... copy, modify, adapt ... distribute, transfer" assets except as the EULA allows; forum consensus: you may ship a compiled game but "not allowed to share the source files of those assets" — [Asset Store Terms and EULA](https://unity.com/legal/as-terms); [EULA FAQ](https://assetstore.unity.com/browse/eula-faq); [Unity forum](https://discussions.unity.com/t/asset-licensing-ask-a-question/246323)

**Truly permissive building blocks**
- Poly Haven: HDRIs, textures and 3D models all CC0; "you can use them for absolutely any purpose, including commercial work"; photoscanned PBR textures ≥8k; HDRIs 16k+ unclipped; no generative AI — [Poly Haven licence](https://polyhaven.com/license); [Poly Haven FAQ](https://polyhaven.com/faq)
- MakeHuman: software AGPL; models exported from an official, unmodified build are CC0 (commercial and closed-source OK, no attribution); does NOT cover user-contributed community assets — [MakeHuman licence](https://static.makehumancommunity.org/about/license.html); [MakeHuman FAQ: selling models](https://static.makehumancommunity.org/oldsite/faq/can_i_sell_models_created_with_makehuman.html); [2020 licence change FAQ](https://static.makehumancommunity.org/oldsite/faq/what_changed_regarding_the_license_in_2020.html)
- Quaternius Universal Animation Library 1 & 2: CC0, 120–130+ animations on one humanoid rig, glTF/FBX/OBJ; free Standard tier, paid pay-what-you-want Source (.blend) tier — [Quaternius UAL](https://quaternius.com/packs/universalanimationlibrary.html); [UAL 2](https://quaternius.com/packs/universalanimationlibrary2.html); [OpenGameArt CC0 listing](https://opengameart.org/content/universal-animation-library); [Digital Production, 10 Feb 2026](https://digitalproduction.com/2026/02/10/130-animations-one-rig-zero-drama/)

### Inferences
- For a public GitHub repo, any Unity Asset Store or Fab content is effectively off-limits (redistribution of source assets prohibited); Epic UE-Only content is doubly off-limits (engine lock). Heretic character is non-commercial; Enemies character terms unconfirmed but under the Asset Store EULA family — treat as unusable.
- These releases are still valuable as *documentation/talks* (how skin, hair, lighting were done), not as shippable assets.
- MakeHuman bodies are natively faceless-able: the project would still need to remove eyes/brows/mouth geometry and textures (hard rule 1), and dress in modest clothing (MakeHuman clothing assets shipped with official build are covered; community clothes are not).

### Gaps
- Could not fetch Enemies' license.txt text; character licence terms unconfirmed.
- Could not fetch Epic Content Licence or Fab EULA full text (host blocked); quotations are from search excerpts.
- Did not verify NVIDIA samples, Godot official realistic demos (e.g. TPS demo), or ambientCG licence (search returned nothing for ambientCG).
- Unreal's lack of web export not re-verified this session.

## 2. Free web-specific realism stacks (pmndrs, path-tracing/baking, Gaussian splats) and legality of real-world captures

### Takeaway
The free, permissively licensed web realism stack in late 2026 is: Blender (Cycles) baked lighting → glTF, plus three.js's own TSL post-processing (SSGI, TRAA) on WebGPURenderer, plus Gaussian splats (three.js native GaussianSplat since r186, or MIT-licensed Spark / PlayCanvas SuperSplat) for photoreal backgrounds. pmndrs realism-effects is WebGL-era and stalled. Splat captures of real streets are legally murky (freedom of panorama varies by country) and splats of people are a non-starter (faces).

### Cited Findings
- three.js r186 (npm three 0.186.0, shipped 8 Sep 2026) adds a native `GaussianSplat` renderer written in TSL (WebGL and WebGPU backends), loaders for PLY, SPZ, .splat, .ksplat and glTF `KHR_gaussian_splatting`, raycasting, frustum culling, spherical harmonics — [Radiance Fields: r186 ships native splats](https://radiancefields.com/three.js-ships-its-native-gaussian-splat-renderer-and-splat-raycasting-in-r186); [three.js docs: GaussianSplat](https://threejs.org/docs/pages/GaussianSplat.html)
- A guide says r186's native renderer has no LoD/streaming and suits single-object or single-room scenes; WebGL2 fallback reportedly uses JS sorting (single source) — [oflight guide 2026](https://www.oflight.co.jp/en/columns/threejs-r186-native-gaussian-splatting-guide-2026)
- Spark (World Labs, sparkjsdev): MIT licence, three.js splat renderer, runs in any browser "desktop, mobile, and WebXR" via WebGL2, README says it "renders fast even on low-powered mobile devices"; Spark 2.0 adds LoD streaming because "mobile device browsers have a cap on GPU memory utilization"; requires three.js r180+ — [Spark GitHub](https://github.com/sparkjsdev/spark); [sparkjs.dev overview](https://sparkjs.dev/docs/overview/); [World Labs: Spark 2.0](https://worldlabs.ai/blog/spark-2.0)
- PlayCanvas Engine MIT; SuperSplat editor, viewer and splat-transform MIT (hosted superspl.at services not open source); SuperSplat Editor 3.0 (Sep 2026) — [PlayCanvas engine README](https://cdn.jsdelivr.net/npm/playcanvas@2.24.2/README.md); [SuperSplat docs](https://developer.playcanvas.com/user-manual/supersplat/); [CG Channel, 11 Sep 2026](https://www.cgchannel.com/2026/09/playcanvas-releases-supersplat-editor-3-0/)
- three.js WebGPU post-processing is node-based (`pass(scene, camera)`), with official TRAA (`three/addons/tsl/display/TRAANode.js`) and SSGI (`SSGINode.js`, presets Medium sliceCount 3/stepCount 8, High 4/12) — [three.js manual: WebGPU post-processing](https://threejs.org/manual/en/webgpu-postprocessing.html); [three.js docs: SSGINode](https://threejs.org/docs/pages/SSGINode.html); [PR adding SSGI example](https://github.com/mrdoob/three.js/pull/31890)
- realism-effects (SSGI/TRAA for WebGL three.js) readme: "a new version of SSGI (version 2) and realism-effects in general is currently in the works" — i.e. not the WebGPU path — [npm realism-effects](https://www.npmjs.com/package/realism-effects)
- three-gpu-pathtracer: WebGL2 path tracer on three-mesh-bvh, supports MeshStandard/Physical materials; per-frame sample loop (live renderer, not a baker); browser bakers exist (pmndrs react-three-lightmap, which lacks proper denoising per its wishlist) — [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer); [react-three-lightmap](https://github.com/pmndrs/react-three-lightmap); [Lightmapping in ThreeJS blog](https://milk-website-c76.pages.dev/blog/lightmapping-threejs)
- Freedom of panorama varies by jurisdiction (e.g. Estonia non-commercial only; Andorra none); no legal analysis specific to Gaussian splats found; fit of the exception to 3D reproductions uncertain — [Wikipedia: Freedom of panorama](https://en.wikipedia.org/wiki/Freedom_of_panorama); [Kluwer Copyright Blog 2015](https://copyrightblog.kluweriplaw.com/2015/07/12/freedom-of-panorama-what-copyright-for-public-art-and-architectural-works/?output=pdf)
- Needle Engine free tier is non-commercial only with logo; commercial requires Pro (€49/user/month listed) — [Needle legal](https://needle.tools/eula); [Needle pricing](https://needle.tools/pricing)

### Inferences
- Baking in Blender Cycles and shipping lightmaps/AO in glTF is the cheapest per-frame route to "realistic light" on phones; runtime SSGI is too costly for mid phones (no benchmark found — inference).
- Splats are photoreal for static backdrops but: (a) can't be relit to "08:00–11:00" changing light without workarounds, (b) any capture containing people, posters or faces would violate the no-faces rule, (c) a real Saudi street capture raises copyright/privacy questions; capturing a self-built physical model or a CC0 scene avoids that. A Blender-rendered synthetic splat of the team's own CC0 street is legally clean.
- Needle Engine is not $0 for a public game if it ever counts as commercial; avoid.

### Gaps
- No independent phone FPS benchmarks found for Spark, r186 GaussianSplat, or TSL SSGI.
- N8AO / pmndrs postprocessing current status not checked this session.
- Saudi Arabia's freedom-of-panorama position not found.

## 3. Engine choice: can a phone browser reach "photoreal people in a street"?

### Takeaway
No engine reaches photoreal *people* in a phone browser in late 2026. Staying on three.js is the right call: it is MIT, already in use, now has WebGPU (default-on in iOS 26 Safari), native splats and TSL post FX. Unity Web works on high-end phones only and its digital-human tech is HDRP/engine-locked; Unreal has no web export; Godot web is limited to its weakest (Compatibility) renderer; PlayCanvas (MIT) is a peer of three.js, not a leap.

### Cited Findings
- Unity Web: supported mobile browsers iOS Safari 15+ and Android Chrome 58+; roadmap marks mobile browser support released 2 Apr 2025, aimed at high-end iOS/Android; WebGPU still "experimental and not supported by all browsers and devices" (6.6 docs); WebGL2 default in 6.7 alpha; forum reports of ASTC textures failing on mobile WebGPU — [Unity manual: browser compatibility](https://docs.unity3d.com/Manual/webgl-browsercompatibility.html); [Unity WebGPU limitations](https://docs.unity3d.com/Manual/WebGPU-limitations.html); [Unity roadmap: web mobile](https://activation.unity3d.com/roadmap/415-web-mobile-browser-support); [Unity forum: WebGPU black screen on mobile](https://discussions.unity.com/t/webgpu-blackscreen-on-mobile/1540823)
- Godot: "if you are developing for web, Compatibility is the only choice"; new rendering features reach Compatibility last — [Godot docs: renderers](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html); 2026 forum thread on 3.x vs 4.x for web/mobile — [Godot forum](https://forum.godotengine.org/t/godot-3-x-vs-4-x-for-web-and-mobile-exports-in-2026/138990)
- WebGPU enabled by default in iOS 26 / Safari 26 — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status); [web.dev](https://web.dev/blog/webgpu-supported-major-browsers); counter-evidence: a Safari 26.2 bug reported to make WebGPU "completely unusable" for one developer — [WebKit bug 301627](https://bugs.webkit.org/show_bug.cgi?id=301627)
- three.js WebGPURenderer falls back to WebGL2 automatically on older browsers (secondary source) — [VR.org, 6 May 2026](https://vr.org/articles/webgpu-baseline-2026-three-js-webxr-default)
- Spark docs note mobile GPU memory caps limit world size — [World Labs: Spark 2.0](https://worldlabs.ai/blog/spark-2.0)
- Enemies package is 3.2 GB HDRP (desktop-class), i.e. far beyond a phone-browser budget — [Asset Store: Enemies](https://assetstore.unity.com/packages/essentials/tutorial-projects/enemies-248975)

### Inferences
- Unity's skin/eye/hair shaders target faces; with faceless, robed characters most of that tech is irrelevant anyway. Realism for Arabic World's cast comes from cloth (thobe folds, sheen, wind), posture and animation, ground contact shadows and lighting, not skin shaders.
- Switching engines would cost the existing React-Three-Fiber codebase and lab, gain nothing shippable under $0 + public-repo constraints.
- Honest ceiling on a phone browser: "photoreal backdrop" is achievable (baked lighting or splats + CC0 photoscanned textures + HDRI); "photoreal people" is not — expect stylised-realistic, well-lit figures (good-quality game-NPC level).

### Gaps
- No measured file-size/FPS comparison of Unity Web vs three.js on phones found.
- Unreal web export absence and PlayCanvas mobile performance not re-verified with a source this session.

## 4. Which ONE blueprint (or combination) gives the most realism per hour for Arabic World, and adoption steps

### Takeaway
There is no single "person who gave everything away" whose package fits; the best free blueprint is a combination of MIT/CC0 pieces on the stack already in use: three.js (r186+, WebGPURenderer with WebGL2 fallback) + Blender-baked morning lighting in glTF + Poly Haven CC0 morning HDRI and photoscanned textures + MakeHuman CC0 bodies (faces removed, thobes) animated with Quaternius CC0 animations + optional splat backdrop via Spark (MIT) or native GaussianSplat, from a capture the team owns.

### Cited Findings
- Component licences: three.js native splats [r186 news](https://radiancefields.com/three.js-ships-its-native-gaussian-splat-renderer-and-splat-raycasting-in-r186); Spark MIT [GitHub](https://github.com/sparkjsdev/spark); Poly Haven CC0 [licence](https://polyhaven.com/license); MakeHuman CC0 exports [licence](https://static.makehumancommunity.org/about/license.html); Quaternius CC0 [UAL](https://quaternius.com/packs/universalanimationlibrary.html); three.js TSL TRAA/SSGI [manual](https://threejs.org/manual/en/webgpu-postprocessing.html)
- Spark needs three.js r180+; project is on r170 — [Spark GitHub](https://github.com/sparkjsdev/spark)

### Inferences (proposed steps — not verified in this project)
1. Upgrade three.js r170 → r186+ (and matching R3F/drei); keep WebGL2 as default, try WebGPURenderer behind a flag; test on iOS 26 and Android in the lab.
2. Lighting: pick one Poly Haven CC0 morning HDRI (sun 08:00–11:00 angle) for sky/IBL; in Blender, build street blocks with Poly Haven CC0 plaster/stone/wood textures; bake Cycles lightmaps + AO at that sun angle; export glTF (KTX2/Draco) with lightmaps on uv2.
3. Runtime: one directional sun with soft shadow only near the player; ACES/AgX tone mapping; cheap AO (baked); TRAA/SSGI only on WebGPU high-tier devices.
4. People: generate a few male bodies in official MakeHuman (export CC0), delete eye/brow/mouth meshes and smooth the head, add modest thobe/ghutra modelled in Blender (cloth sim baked to shape keys or simple bones); retarget Quaternius CC0 walk/idle/talk animations; instanced crowd with LoDs.
5. Optional: splat backdrop of distant façades created from the team's own Blender scene renders (legally clean, no faces), loaded with Spark LoD; never capture real people.
6. Licence log every asset in docs/SOURCES.md; reject any Asset Store / Fab / UE-Only item.
- Honest limit: phone-browser people will look like good stylised-realistic game NPCs, not film-quality digital humans; the face-free rule removes the hardest (and most uncanny) part, which helps.

### Gaps
- No measured realism-per-hour comparison exists; ranking is judgment.
- Did not find a single open-source three.js "photoreal street with people" showcase with full source and CC0 assets to clone wholesale.

# AI generation and capture pipelines for realistic free assets (as of 2 Dec 2026)

Scope: free image-to-3D and text-to-3D tools, AI and CC0 materials, Gaussian splats and photogrammetry, faceless AI humans, and the end-to-end pipeline for Arabic World (three.js r170 / R3F, phone browser, budget $0, public GitHub repo).

Research note: several primary hosts could not be reached from this session (huggingface.co, arxiv.org, sketchfab.com, openheritage3d.org, meshy.ai, tripo3d.ai, sparkjs.dev, docs.ambientcg.com all failed DNS). Where a primary page was blocked I fell back to GitHub copies or search snippets, and I flag those below. Licence quotes from GitHub LICENSE files were read directly.

## 1. Open or free image-to-3D and text-to-3D models: licences, quality and phone suitability

### Takeaway
The only top-tier generator with a clean, permissive licence on both weights and output is **Microsoft TRELLIS.2 (MIT)**, but it needs a 24 GB NVIDIA GPU. A $0 project would have to use a free hosted demo or Colab, which I could not verify. **Hunyuan3D 2.1** is strong, and Tencent claims no rights in outputs, but its licence **excludes the EU, UK and South Korea**. **Meta SAM 3D** uses a custom royalty-free "SAM License". **Stable Fast 3D / SPAR3D** are free under $1M revenue. Of the free tiers of hosted services, **Meshy free is CC BY 4.0 with attribution**. **Tripo free** has conflicting statements: its blog says CC BY 4.0, while a help page says Tripo keeps all rights. Raw output from any of these is not phone-ready: it is about 1M triangles with 4K textures and needs decimation, rebaking and compression.

### Cited Findings
**TRELLIS.2 (Microsoft)**
- Licence: "This model and code are released under the MIT License." Dependencies nvdiffrast and nvdiffrec are "governed by its own License" (NVIDIA's, linked separately). The README places no restriction on outputs — [GitHub microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2)
- Output is a GLB textured mesh with PBR "Base Color, Roughness, Metallic, and Opacity". The example export uses `texture_size=4096` and `decimation_target = 1000000`. Resolution runs 512³ to 1536³. It supports arbitrary topology and transparency. Remeshing, decimation and UV unwrapping are configurable (CuMesh) — [GitHub microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2)
- Hardware: "An NVIDIA GPU with at least 24GB of memory is necessary". Tested only on Linux with A100/H100. On an H100 it takes about 3 s at 512³, 17 s at 1024³ and 60 s at 1536³. The paper is arXiv 2512.14692, from about Dec 2025 judging by the ID — [GitHub microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2)

**Hunyuan3D 2.1 (Tencent)**
- "TENCENT HUNYUAN 3D 2.1 COMMUNITY LICENSE AGREEMENT", release date June 13, 2025 — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)
- Territory (§1(l)): "the worldwide territory, excluding the territory of the European Union, United Kingdom and South Korea." — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)
- Outputs (§6(d)): "Tencent claims no rights in Outputs You generate." and "You and Your users are solely responsible for Outputs and their subsequent uses." — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)
- Scale (§4): if "the monthly active users of all products or services made available by or for Licensee is greater than 1 million monthly active users in the preceding calendar month", "You must request a license from Tencent." — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)
- Acceptable Use Policy item 12 forbids putting content in public contexts "without expressly and conspicuously identifying that the information and/or content is machine generated" (a disclosure duty). Item 13 forbids impersonating individuals — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)
- On character-like subjects, a commercial blog says Hunyuan 2.x gives "steadier overall structure", while TRELLIS.2 resolves hard-surface detail more sharply. This is a vendor opinion, not a benchmark — [trellis2.app](https://trellis2.app/blog/trellis-2-vs-hunyuan-3d); [3daistudio](https://www.3daistudio.com/blog/trellis-2-vs-hunyuan-3d-differences-explained)
- In an informal 3D Arena community vote on topology, Hunyuan3D-2 ranked first, TRELLIS second and Hunyuan3D-2.1 third. This comes via search summary and is not rigorous — [Hugging Face post (dylanebert)](https://huggingface.co/posts/dylanebert/577211626996199) (not fetched)

**Meta SAM 3D (Objects and Body)**
- Licence name: "SAM License", last updated November 19, 2025. Grant: "a non-exclusive, worldwide, non-transferable and royalty-free limited license". On ownership: "you are and will be the owner of such derivative works and modifications." To redistribute: "you shall provide a copy of this Agreement with any such SAM Materials". Publications must acknowledge SAM. Trade-control and military uses are prohibited. "THE SAM MATERIALS AND ANY OUTPUT AND RESULTS THEREFROM ARE PROVIDED ON AN "AS IS" BASIS" — [GitHub sam-3d-objects LICENSE](https://github.com/facebookresearch/sam-3d-objects/blob/main/LICENSE)
- The licence text does not mention commercial use explicitly. Roboflow summarises it as royalty-free and allowing commercial use. The Hugging Face repos are gated — [Roboflow licence summary](https://roboflow.com/model-licenses/segment-anything-3); [Meta blog](https://ai.meta.com/blog/sam-3d/)

**Stability AI Stable Fast 3D / SPAR3D**
- Stable Fast 3D is under the "Stability AI Community License that allows non-commercial use and commercial use for individuals or organizations with up to $1M in annual revenue" — [Stability news](https://stability.ai/news/introducing-stable-fast-3d)
- SPAR3D (Jan 2025) is under the same Community License, with Enterprise licences above $1M revenue. The model card says that above $1M an enterprise licence is needed before commercially using "SPAR3D, any derivative work, or their outputs" (via search summary; Hugging Face blocked) — [Stability news](https://stability.ai/news/stable-point-aware-3d); [HF card](https://huggingface.co/stabilityai/stable-point-aware-3d)

**Hosted free tiers**
- Meshy free plan outputs are CC BY 4.0: commercial use is allowed with credit to Meshy (suggested line "Model created with Meshy – CC BY 4.0 License"). Private ownership without attribution needs a paid plan. A help article says downloads of Meshy 6/7 models are not included in the Free plan — [Meshy help](https://help.meshy.ai/en/articles/9992001-can-i-use-my-generated-assets-for-commercial-projects); [Meshy docs pricing](https://docs.meshy.ai/en/webapp/pricing); [Meshy help: free plan](https://intercom.help/meshy/en/articles/15696428-what-is-included-on-the-free-plan) (snippets only; meshy.ai blocked)
- Tripo, **conflicting**: Tripo blog posts say free-plan models are public under CC BY 4.0, with 200 credits a month (about 8 models). A Tripo help page says that under ToS §5.2.1 "Tripo retains all rights to Inputs and Outputs generated by Free Users" and tells users to upgrade for commercial rights — [Tripo blog](https://www.tripo3d.ai/blog/commercial-use-ai-3d-models); [Tripo help](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially) (snippets only; tripo3d.ai blocked)

**Game-readiness**
- A guide to game-asset generators says acceptance still needs a triangle budget, separate parts, UV review, scale, LODs and collision. TRELLIS.2 output is described as a base mesh to refine in DCC tools — [wavespeed.ai](https://wavespeed.ai/blog/3d-model-access/best-ai-tools-for-3d-game-assets/); [codesota](https://www.codesota.com/news/trellis-2-3d-generation)
- An April 2026 arXiv paper (2604.23629) argues that current benchmarks leave out topology, UV, rigging and engine-import metrics, and so "systematically overestimate deployment readiness" (via search summary; arXiv blocked) — [arXiv 2604.23629](https://arxiv.org/html/2604.23629v2)

### Inferences
- **The best licence fit is TRELLIS.2 (MIT, with no output clause).** Using it at $0 needs free GPU time, such as a public demo Space or a free Colab/Kaggle GPU, and a T4/P100 has under 24 GB. Pre-check: run the official demo, or check whether lower-resolution 512³ inference fits on 16 GB with xformers. This is unverified.
- **Hunyuan3D: do not use** unless Edward confirms he is outside the EU, UK and South Korea. If he is in the UK or EU, the licence grants him nothing. For a public repo, outputs may be fine under §6(d), but the territory clause and the machine-generated disclosure item make it riskier than MIT. Flag it to Edward as a licence-location question.
- **Meshy free (CC BY 4.0) is usable**, but every asset needs a credit line in `docs/SOURCES.md` and the game credits. The repo's "CC0 or similarly permissive" rule allows CC BY with attribution. Tripo free is **unclear**, so leave it out under the "No unclear-licence media committed" rule.
- Rough phone budget, from general three.js practice rather than any source above: about 1–5k triangles per prop, 512–1024 px KTX2/Basis textures, and meshopt/Draco geometry compression via `gltf-transform`. Raw TRELLIS.2 output (1M triangles, 4K) is roughly 200–1000× over budget. Decimation plus baking normal and colour maps onto a low-poly mesh is mandatory.
- AI generators are best at **props**: lanterns, pots, crates, doors, mashrabiya panels, benches, carts. They are weaker for modular architecture, which needs straight walls, tileable UVs and snapping. Coral-stone house walls are better built procedurally or by hand as boxes with CC0 or AI tileable materials.

### Gaps
- I found no rigorous 2026 head-to-head benchmark of TRELLIS.2, Hunyuan3D 2.1, SAM 3D and SPAR3D on game-ready topology or UVs. Only vendor blogs exist.
- I could not verify whether any free hosted TRELLIS.2 demo exists now, or what its output terms are. Hugging Face was blocked.
- I could not read the full Stability Community License for an output-ownership clause.
- InstantMesh and TripoSR licences were not checked this session. From training knowledge both were Apache-2.0/MIT-style, but this is unverified and older quality.
- Hunyuan3D 2.5/3.x versions, if any are released openly, were not checked.

## 2. AI texture and material generation (seamless PBR)

### Takeaway
Use CC0 libraries first: Poly Haven is verified as CC0, and ambientCG is CC0 by widespread knowledge, though its page was blocked here. They cover plaster, limestone, wood and sand well. TRELLIS.2 generates PBR maps per object, but I found no verified free, permissively licensed seamless AI texture generator this session.

### Cited Findings
- Poly Haven assets (HDRIs, textures, models) are all CC0, "effectively public domain". They can be used for any purpose, including commercial use. You cannot claim authorship or relicense them. Gun models were removed — [Poly Haven license](https://www.polyhaven.com/license); [Poly Haven FAQ](https://docs.polyhaven.com/en/faq)
- TRELLIS.2 outputs Base Color, Roughness, Metallic and Opacity maps per asset — [GitHub microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2)
- Hunyuan3D 2.1 is titled "Production-Ready PBR Material" (paper title via search) — [arXiv 2506.15442](https://arxiv.org/html/2506.15442v1)

### Inferences
- Plan: take a CC0 plaster or limestone set from Poly Haven or ambientCG, tint it towards limewash white and coral beige in the shader, and add a CC0 or procedural grime mask. This needs no AI at all and has zero licence risk.
- If AI textures are used later, run the face, text and logo checks in section 4 on them. Scripts in generated textures could accidentally form Arabic-like religious text.

### Gaps
- ambientCG licence page and specific free AI material tools were not verified (sites blocked or not searched). Check them before use.

## 3. Gaussian splatting and photogrammetry of real streets

### Takeaway
**Spark** (MIT, from World Labs/sparkjs) mixes splats with three.js meshes and claims fast rendering on low-powered phones. However, **Spark 2.x requires three.js ≥ r179/r180**, and Arabic World is on **r170**, so an upgrade would be needed. Real Al-Balad scans exist: Factum Foundation photogrammetry on Sketchfab at about 10M triangles, and an Open Heritage 3D dataset. Their licences could not be verified, so treat them as reference only until each licence field is checked.

### Cited Findings
- Spark: licensed MIT. It "Integrates with THREE.js rendering pipeline to fuse splat and mesh-based objects" and sorts multiple splats correctly. Formats: PLY (incl. compressed), SPZ, SPLAT, KSPLAT, SOG. It "Renders fast even on low-powered mobile devices". It supports splat editing and skeletal animation. The current CDN example is Spark 2.4.0 with three 0.180.0 — [Spark README](https://raw.githubusercontent.com/sparkjsdev/spark/main/README.md)
- Spark 2.0.0 package.json declares peer `three: "^0.180.0"`. The migration guide says three ≥ 0.179.0 — [Spark issue #345 (mirror)](https://tgfed.nhyvvfeijnh.workers.dev/sparkjsdev/spark/issues/345); [Spark 0.1→2.0 migration guide](https://sparkjs.dev/docs/0.1-2.0-migration-guide/)
- Getting-started guidance: create the WebGLRenderer with antialias off, because MSAA does not help splats — [Spark GitHub](https://github.com/sparkjsdev/spark)
- With other viewers such as GaussianSplats3D, three.js forum users report phones "struggle to render large numbers of splats every frame" — [three.js forum](https://discourse.threejs.org/t/3d-gaussian-splatting-in-three-js/57858)
- Al-Balad scans: Factum Foundation ground-based photogrammetry of Sites 7, 8 and 10 and the Beit Jokhdar facade, made for Art Jameel, about 10M triangles each on Sketchfab. The licence was not visible (search snippets only; Sketchfab blocked) — [Sketchfab Site 7 facade](https://sketchfab.com/3d-models/site-7-facade-76d45ec97387457a810caa6157b94a43); [Factum Foundation project](https://factumfoundation.org/our-projects/digitisation/traditional-buildings-al-balad/)
- Open Heritage 3D hosts an "Al Balad Sami Office" photogrammetry dataset with a DOI. The licence is unverified (blocked) — [Open Heritage 3D](https://openheritage3d.org/project/zd5x-jm42)
- Sketchfab lets cultural institutions dedicate models as CC0, and it has offered CC-BY downloads since 2014. Each model's own licence field decides reuse — [Sketchfab blog](https://sketchfab.com/blogs/community/sketchfab-launches-public-domain-dedication-for-3d-cultural-heritage)

### Inferences
- **Splats are a poor fit for the main street right now.** They need a three.js upgrade (r170 to ≥ r180, and R3F/drei compatibility to check). Splats bake in their lighting, which risks conflict with the "08:00–11:00 morning light only" rule unless they were captured in morning sun. They cannot be relit to match characters. Captures of real streets will include **real people's faces and passers-by**, which breaks hard rules 1 and 3 unless they are cleaned out, and that is laborious. They are heavy for phones (tens of MB). At most, use a small, cleaned splat as an optional distant backdrop later.
- Factum/Open Heritage scans at 10M triangles and with unknown licences are **reference material** (proportions, rawasheen patterns), not shipped assets. Open Heritage 3D datasets are often CC BY-NC (my recollection, unverified). NC would be disallowed by the brief.
- Privacy and law: scans of a real heritage site plus identifiable people raise portrait and privacy issues. The brief already prefers an imaginary city, which avoids both.

### Gaps
- No measured phone FPS or splat-count budget for Spark was found; the sparkjs.dev docs were blocked.
- The actual licence fields on the Al-Balad Sketchfab models and the Open Heritage dataset remain unchecked. Someone needs to open those pages and record the licences.

## 4. AI-generated humans with no faces: feasibility and guards

### Takeaway
No source documents a generator option for "smooth featureless head". The practical route is to generate or capture only the body and clothing (thobe, ghutra, sandals) and then replace the head procedurally with a smooth capsule or sphere in code. That makes "no face" a structural guarantee, not a hope. Generated textures still need automated face, text and skin checks plus a human look.

### Cited Findings
- SAM 3D Body reconstructs human body meshes from images under the SAM License (see section 1). Its outputs belong to the user as derivative works — [GitHub SAM License](https://github.com/facebookresearch/sam-3d-objects/blob/main/LICENSE); [Meta SAM 3D](https://ai.meta.com/sam3d/)
- Hunyuan AUP item 13 forbids impersonation, which is relevant when generating humans from photos of real people — [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE)

### Inferences
- Recommended approach:
  1. Generate a **headless** clothed-figure reference image. Use a text-to-image tool with a permissive output licence, or simply a mannequin or posed photo of a man in a thobe taken by the team, which avoids any third-party person.
  2. Run image-to-3D (TRELLIS.2) to get the clothing shell.
  3. In Blender or `gltf-transform`, delete everything above the neck.
  4. The game attaches a code-made smooth head plus a ghutra/taqiyah mesh. Rig with Mixamo-style auto-rigging or reuse the existing rig.
- Automated guards for the lab suite:
  - Face-detector scan (e.g. MediaPipe/BlazeFace, Apache-2.0) on all rendered turntables and texture atlases.
  - OCR or a script detector on textures, to catch accidental Arabic or Quranic text.
  - Skin-pixel ratio per figure (modesty: only hands, feet and neck visible).
  - Mesh check: no vertices above the neck plane except the approved head primitive.
- Risks: generators often hallucinate faces onto blank heads and leak face-like features into baked albedo. Clothing may come out tight or short. Non-male body shapes may appear from ambiguous prompts. All of these need the guards plus a human glance.

### Gaps
- No tested evidence was found on how often TRELLIS.2 or Hunyuan hallucinate facial features on a deliberately blank-head input. This needs an in-project experiment.

## 5. Most efficient pipeline for this project, and human review points

### Takeaway
A hybrid wins. Use CC0 materials and procedural or modular geometry for architecture. Use an MIT generator (TRELLIS.2) or Meshy-free (CC BY) for props and clothing shells, then an automated decimate, bake and compress step plus lab checks. Put splats and real scans aside as reference only. A human still checks licence records, looks at phone screenshots, and judges faces and modesty.

### Cited Findings
- TRELLIS.2 has built-in decimation, UV unwrapping and texture-size controls — [GitHub microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2)
- Industry guidance: generate a base mesh, then do the topology, LOD and collision work — [wavespeed.ai](https://wavespeed.ai/blog/3d-model-access/best-ai-tools-for-3d-game-assets/)
- Poly Haven CC0 covers textures and HDRIs — [Poly Haven license](https://www.polyhaven.com/license)

### Inferences
Step by step:
1. **Reference:** use own photos or CC0 photos of Hijazi details, plus Factum scans for viewing only.
2. **Architecture:** build walls, roofs and rawasheen procedurally or modularly in code or Blender, with CC0 plaster, stone and wood from Poly Haven or ambientCG. These are deterministic and tiny.
3. **Props and clothing shells:** feed a clean, neutral-background image to TRELLIS.2 (MIT). The fallbacks are SPAR3D or Stable Fast 3D (free under $1M revenue) and Meshy free (CC BY 4.0 plus credit). Avoid Hunyuan (territory) and Tripo free (unclear).
4. **Optimise automatically:** decimate to 1–5k triangles, bake to 512–1024 px, then `gltf-transform` with meshopt/Draco and KTX2.
5. **Humans:** use a body or clothing shell with the head deleted, a code-made smooth head and an existing rig.
6. **Lab gate:**
   - polycount and texture budget
   - face detector
   - OCR/script detector
   - skin ratio
   - licence manifest entry, with tool, version, licence text link, date and prompt/image source
7. **Human review:** the licence manifest, phone screenshots, any figure flagged by the face or modesty checks, and religious-text suspicion in textures.

### Gaps
- None of these steps has been measured for timing or quality in this repo. A pilot of 3 props and 1 thobe shell is the next step to put numbers on it.
- Free GPU access for TRELLIS.2 (24 GB) at $0 is unconfirmed.

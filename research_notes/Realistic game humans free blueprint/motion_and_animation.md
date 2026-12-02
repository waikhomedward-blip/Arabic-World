# Motion and animation: free sources and techniques for lifelike people (researched 2 Dec 2026)

Context: three.js r170 / R3F, phone browsers, faceless all-male thobe-wearing cast, $0 budget, public GitHub repo. Today the game has 10 CC0 Quaternius clips plus procedural layers (head turn, breathing, weight shift, cloth sway in `app/src/world/humanModel.ts`, one `app/public/models/man.glb`).

Research limits this session: the sandbox could not reach helpx.adobe.com, mocap.cs.cmu.edu, amass.is.tue.mpg.de, quaternius.com or cgchannel.com, so some licence wording comes from search snippets or mirrors and not from the primary page. Each case is flagged below. Anything marked "[training knowledge, unverified]" was not confirmed this session.

## 1. Free motion-capture libraries and their licences (2026)

### Takeaway
Only Quaternius (CC0) is clearly safe to commit raw to a public repo. CMU mocap allows commercial use but bans reselling the data "even in converted form", so baked game clips derived from it are probably fine with credit. Mixamo, ActorCore and Rokoko allow use inside games but restrict redistributing the raw files, which matters for a public repo. Bandai Namco, AMASS/BABEL, ZeroEGGS and the AI4Animation browser port are non-commercial (NC) or no-derivatives, and some contain non-male or "non-male" performers, so leave them out.

### Cited Findings
- **Quaternius Universal Animation Library (UAL1):** 120+ animations on one universal humanoid rig. It includes "locomotion in 8 directions, jog, sprint, push, crawling, swimming, sitting…". It is CC0 ("free for personal, educational and commercial projects"), in OBJ/FBX/glTF. The Standard download is free; Pro ($9.99) and Source ($14.99) add more — [Quaternius pack page via search](https://quaternius.com/packs/universalanimationlibrary.html); [itch.io](https://quaternius.itch.io/universal-animation-library); [OpenGameArt](https://opengameart.org/content/universal-animation-library)
- **Quaternius UAL2 (January 2026):** 130+ clips covering melee, parkour, farming, fishing, zombie locomotion "and more". The free Standard version has about 70% of the set — [digitalproduction.com, 10 Feb 2026](https://digitalproduction.com/2026/02/10/130-animations-one-rig-zero-drama/); [itch.io UAL2](https://quaternius.itch.io/universal-animation-library-2); [OpenGameArt UAL2](https://opengameart.org/content/universal-animation-library-2). I could not get the full clip list (quaternius.com was blocked).
- **CMU Graphics Lab mocap (via mirrors):** "This dataset of motions is free for all uses." Also: "This data is free for use in research projects. You may include this data in commercially-sold products, but you may not resell this data directly, even in converted form." It asks for a citation and acknowledgement — [search snippet of CMU text, Papers with Code mirror](https://paperswithcode.com/dataset/cmu-motion-capture)
- Derived copies of CMU carry their own licences. The 4TU FBX conversion is labelled CC BY-NC 4.0 — [4TU.ResearchData](https://data.4tu.nl/datasets/0448aab2-3332-449f-a8e2-d208cb58c7df). An itch.io "2,000+ animations from CMU" library uses a custom licence: use, modify and redistribute, but don't sell the animations themselves — [80.lv](https://80.lv/articles/extensive-library-of-free-mocap-character-animations); [itch.io](https://rancidmilk.itch.io/free-character-animations)
- **Mixamo (Adobe):** The FAQ says characters and animations are royalty free for personal, commercial and non-profit projects. A copy of the FAQ posted by an Adobe employee says you cannot make "asset packages… which redistribute character or animation raw files as the product". Training ML models on Mixamo content is not allowed. An August 2026 forum reply asked whether the 2022 text is still current and got no answer — [Adobe community FAQ copy](https://community.adobe.com/t5/mixamo-discussions/mixamo-faq-licensing-royalties-ownership-eula-and-tos/td-p/13234775); [Adobe help FAQ](https://helpx.adobe.com/au/creative-cloud/faq/mixamo-faq.html) (primary page not fetchable from sandbox); itch.io commenters read it as "no permission to distribute the downloaded FBX files" — [itch.io](https://itch.io/post/7765268)
- **Reallusion ActorCore:** Reallusion staff said motions under the Standard License can be modified and used in games, but "you can't resell the motion itself even if it is an edited version". The quoted clause reads: "You may NOT import, upload, reproduce, make available, publish, transmit, distribute, or sublicense the Content to any third party." This thread is about purchased motions; terms for the free packs were not confirmed — [Reallusion forum](https://forum.reallusion.com/541812/Forum20.aspx)
- **Rokoko free packs** (e.g. "10 free everyday idle animations", "16 free walk and run cycles", crowd reactions): Rokoko's pages say you can use them "in any animation, VFX, game, 3D art etc project you want, from passion project to commercial use". They don't address redistribution — [Rokoko idles](https://rokoko.com/resources/rokoko-mocap-10-free-everyday-idle-animations); [Rokoko walks](https://www.rokoko.com/resources/rokoko-mocap-16-free-walk-and-run-cycle-animations); [Rokoko fight page wording](https://www.rokoko.com/resources/rokoko-mocap-13-free-fight-animations)
- **Bandai Namco Research Motion Dataset 1 and 2:** Both are **CC BY-NC 4.0**, in BVH. Dataset 1 has 36,673 frames and Dataset 2 has 384,931. Dataset 1 contents: walk, run, dash, walk-back/left/right, bow, bye, guide, byebye, respond, call, kick, punch, slash, dance. Its styles include "non-male", "masculinity", "old", "tired", "proud", "not-confident" — [GitHub](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset); [Dataset-1 README](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset/blob/master/dataset/Bandai-Namco-Research-Motiondataset-1/README.md)
- **Ubisoft ZeroEGGS (conversational gesture mocap):** 19 styles, 67 sequences, about 135 minutes of BVH plus WAV. The README says the actor is **non-male**. The repo shows a **CC BY-NC-ND 4.0** badge — [GitHub](https://github.com/ubisoft/ubisoft-laforge-ZeroEGGS)
- **BEAT2:** One third-party paper appendix says it is released under Apache-2.0. I found no official confirmation, and BEAT includes many speakers of both sexes — [SmoothSync arXiv appendix](https://arxiv.org/pdf/2601.04236)
- **Truebones:** Gumroad lists free FBX/BVH/iClone mocap and a "free Unreal Engine complete mocap library". I found no licence text, and the free items are tied to promotions — [Truebones Gumroad](https://truebones.gumroad.com/p/new-free-unreal-engine-complete-mocap-library-in-fbx-format-only-from-truebones)

### Inferences
- **Best safe expansion:** Use UAL1 plus UAL2 Standard (all CC0, same rig as the current clips). This needs no retargeting and has no licence risk. Clips likely relevant: idle variants, sit, push, farming (hoe/plant can stand in for sweeping), carry/interact. The full list still needs checking (see Gaps).
- **CMU:** The best free source of real mocap for everyday actions (walking styles, sweeping, sitting, carrying, gesturing while talking). Commercial use is allowed. Committing retargeted glTF clips inside the game is "including in a product", not "reselling", but the "even in converted form" wording means don't publish them as a standalone clip pack. Credit CMU in `SOURCES.md`/credits. Keep the raw BVH out of the repo.
- **Mixamo:** Usable in-game, but committing the FBX/GLB clip files to a public GitHub repo looks like "redistributing raw files" under a strict reading. It is also an Adobe account service. Treat it as risky for this project. Avoid it or, at minimum, ask Edward.
- **Rokoko and ActorCore free packs:** Same raw-file redistribution doubt. ActorCore's standard clause explicitly forbids "make available… to any third party", which a public repo does.
- **Out entirely:** Bandai Namco (NC, and has "non-male" and "children" styles), ZeroEGGS (NC-ND and a performer outside the all-male cast, which breaks hard rule 3), AMASS/BABEL (see Gaps).

### Gaps
- **AMASS/BABEL licence:** The page could not be fetched. [Training knowledge, unverified:] AMASS is licensed for non-commercial scientific research only, and BABEL inherits that. Treat both as unusable.
- **Mixamo primary page:** The current Adobe help wording could not be fetched (host blocked), so "no raw redistribution" rests on Adobe forum copies.
- I found no exact licence pages for Kenney animated characters or Truebones free files.
- The full clip names of UAL1/UAL2 were not retrieved (quaternius.com was blocked). Check them in the downloaded pack.
- I found no CC0 dataset dedicated to **male conversational gestures**. This is the biggest content gap.

## 2. Free AI mocap from video and text-to-motion (2024–2026)

### Takeaway
The strong open research models (GVHMR, WHAM, SMPL-based pipelines, the AI4Animation browser port) are mostly **non-commercial** or tied to the non-commercial SMPL body model. FreeMoCap is AGPL. The most practical $0 options are commercial tools' free tiers (Rokoko Create text-to-motion, Rokoko Vision). Their output licences were not confirmed, and they cap exports. Tencent's HY-Motion 1.0 (Dec 2025) is open-weight text-to-motion, but it needs 24–26 GB of VRAM and its licence must be checked.

### Cited Findings
- **GVHMR:** The licence grants use for "educational, research and non-profit purposes only". "Any modification based on this work must be open-source and prohibited for commercial use." Commercial use needs email permission — [GVHMR LICENSE](https://raw.githubusercontent.com/zju3dv/GVHMR/main/LICENSE). The Hugging Face mirror says the weights follow the same terms, and SMPL/SMPL-X follow MPI's own licences — [HF gvhmr](https://huggingface.co/ryanrudes/gvhmr)
- **SMPL/SMPL-X (used by WHAM, GVHMR, 4D-Humans):** For academic research; commercial use is licensed through Meshcapade. The licence also bans using it "to train methods/algorithms/neural networks/etc. for commercial purposes" — [SMPL-X licence via search](https://smpl-x.is.tue.mpg.de/modellicense.html). A developer write-up says WHAM-type code may be MIT/Apache, but "they all output SMPL params", which depend on the gated model — [dev.to](https://dev.to/arkadiuss/a-3d-body-scan-for-nine-cents-without-smpl-4me1)
- **FreeMoCap:** AGPL-3.0, with paid relicensing offered — [PyPI](https://pypi.org/project/freemocap/1.0.34/); [libraries.io](https://libraries.io/pypi/freemocap)
- **HY-Motion 1.0 (Tencent Hunyuan, Dec 2025):** About 1B parameters, flow-matching DiT, compared against MoMask in its paper — [arXiv 2512.23464](https://arxiv.org/abs/2512.23464). It needs a minimum of 26 GB VRAM (Lite version: 24 GB), and the repo suggests motions under 5 s — [GitHub](https://github.com/Tencent-Hunyuan/HY-Motion-1.0). CGWorld reports a "TENCENT HY-MOTION 1.0 COMMUNITY LICENSE" that is free commercially below 100M MAU — [CGWorld](https://cgworld.jp/flashnews/01-202601-HY-Motion.html). SourceForge says MIT — [SourceForge](https://sourceforge.net/mirror/hy-motion-1-0) (conflict; the repo's License.txt could not be fetched)
- **Rokoko Create (April 2026):** Browser text-to-motion. Generation is free and unlimited, but export needs Rokoko Studio. The free Starter account can export up to 5 text-to-motion clips a month as FBX, per CG Channel and the English pricing page. The Japanese and Korean pricing pages say "Unlimited" (conflict) — [CG Channel via search](https://www.cgchannel.com/2026/04/rokoko-create-generates-full-body-animations-for-free/); [Rokoko pricing](https://rokoko.com/pricing/); [Rokoko Create](https://rokoko.com/products/studio/rokoko-create). Exports are FBX, BVH or CSV — [Rokoko Create page](https://rokoko.com/products/studio/rokoko-create)
- **Rokoko Vision 3.0:** AI video mocap — [Rokoko Vision](https://rokoko.com/products/video). I did not confirm free-tier limits.
- **AI4Animation browser port (sweriko/ai4anim-webgpu):** Neural motion matching in three.js on WebGPU, derived from facebookresearch/ai4animationpy. Its code is **CC BY-NC 4.0** — [GitHub](https://github.com/sweriko/ai4anim-webgpu)

### Inferences
- For a public, free game that should stay unrestricted, open video-to-mocap research models are a licence trap (NC code or weights plus NC SMPL). Don't ship their outputs.
- **Rokoko Create** is the most practical "type a description, get a clip" route at $0, e.g. "man sweeping street with broom", "man listening, nodding slowly", "man kneeling and standing up". Five exports a month over a few months covers the missing actions. Before committing outputs, confirm Rokoko's terms on ownership and redistribution of exported clips (Gaps). Hard rules still apply: prompts must describe men only, no dance.
- HY-Motion is technically attractive, but there is no local 24 GB GPU at $0 and its licence is unclear. Skip it for now.
- Move.ai: no information collected; treat it as unknown.

### Gaps
- I found no source on the licence of Rokoko Create/Vision **outputs** (ownership, redistribution of exported FBX in a public repo).
- The HY-Motion licence text (including any territory exclusions) was not verified.
- WHAM's and 4D-Humans' own licence files were not checked directly. MoMask/MotionGPT licences and their training-data licences (usually HumanML3D, built on AMASS, which is NC) were not verified.
- No quality comparison of these tools on phone-scale characters was found.

## 3. Cheap techniques that make game characters feel alive

### Takeaway
Full motion matching is overkill and NC-licensed in its browser form. The biggest cheap wins on the existing three.js AnimationMixer are: more clip variety per action, per-NPC phase, speed and choice offsets, additive layers (breathing, small gestures) over idles, look-at with lag, foot locking while standing, and gestures timed to speech start and stress. The game already has several procedural layers.

### Cited Findings
- **Browser motion matching:** The only open WebGL/WebGPU motion-matching demo found (ai4anim-webgpu) is WebGPU-only and CC BY-NC — [GitHub](https://github.com/sweriko/ai4anim-webgpu). Other motion-matching repos target Unity, e.g. JLPM22/MotionMatching — [README](https://raw.githubusercontent.com/JLPM22/MotionMatching/main/README.md). MotionVAEs has a WebGL demo (SIGGRAPH 2020) — [GitHub](https://github.com/belinghy/MotionVAEs-WebGL)
- The game's current cloth layer is "animated noise, not a cloth simulation". A per-vertex `aSway` weight drives it, strongest at the hem — repo file `app/src/world/humanModel.ts` (lines 226–229, 327)

### Inferences
These are engineering judgement plus [training knowledge, unverified this session] about the three.js API:
- **Additive animation:** three.js has `AnimationUtils.makeClipAdditive` and `AdditiveAnimationBlendMode` (example `webgl_animation_skinning_additive_blending`). Make small "nod", "hand open", "shrug" or "weight shift" clips additive and play them at weight 0.2–0.6 over any idle. This gives many combinations from few clips.
- **Crowd variety:** Give each NPC a random start time (`action.time = rand*duration`), timeScale 0.9–1.1, and a randomly chosen idle variant switched every 6–15 s with a `crossFadeTo` of 0.4–0.8 s. This removes the "synchronised robots" look for almost no cost.
- **Speech-synced gestures:** At each spoken line, trigger a beat gesture (additive hand or forearm lift) on the first stressed word and at clause boundaries. Listeners get slow nods at the speaker's pauses. The engine already knows line timing, so this is cheap.
- **Look-at with lag:** Use a critically damped spring on head and neck yaw, with saccade-like small shifts every 2–4 s. Spine bones take about 20%, neck 30%, head 50% of the turn. The head is faceless, so the body turning matters more.
- **Foot locking/IK while idle:** Use a two-bone IK (three.js `CCDIKSolver` exists in addons) only when feet slide visibly. On a phone with weight-shift layers, a cheaper option is to clamp the pelvis offset instead.
- **Cloth secondary motion:** The existing noise-based thobe sway can be driven by pelvis velocity and acceleration (spring) so the hem lags walking starts and stops. This is cheap and reads as real cloth.
- **Motion matching:** Not worth it at this scale. NPCs follow scripted spots, not player-steered locomotion, so a small state machine with crossfades plus variety suffices.

### Gaps
- No GDC talk text was fetched this session. Techniques above are standard practice, not cited here.
- three.js r170 API details (additive blending, CCDIKSolver) were not re-verified this session.

## 4. Retargeting to the Quaternius / UE-mannequin-style skeleton

### Takeaway
Retarget offline in Blender (free), not at runtime. three.js `SkeletonUtils.retargetClip` is known to give distorted results, especially from BVH. Free Blender tools exist; the Rokoko Blender plugin and Expy Kit were not confirmed this session.

### Cited Findings
- three.js `SkeletonUtils.retargetClip` "Retargets the animation clip of the source to the target 3D object" — [three.js docs](https://threejs.org/docs/pages/module-SkeletonUtils.html).
- Forum threads report:
  - BVH→glTF retargeting comes out distorted: "any time I tried to apply BVH to a GLTF model it was similarly messed up" (May 2024) — [three.js forum](https://discourse.threejs.org/t/fixing-skeletonutils-retarget-and-retargetclip-functions/65149)
  - Bones get squeezed after retargetClip — [forum](https://discourse.threejs.org/t/reposition-bvh-animation/64180)
  - "There is currently no up-to-date example" (2023) — [forum](https://discourse.threejs.org/t/skeletonutils-retargetclip-to-retarget-bvh-to-a-fbx-glb-model-in-threejs/47664)
- **Free Blender tools:**
  - "Retarget" (KBS-DEV) extension, with presets for Mixamo and Unreal, bone renaming and a rest-pose apply, Blender 5.0+ — [Blender Extensions](https://extensions.blender.org/add-ons/retarget/)
  - Bone Animation Copy Tool, constraint-based — [Blender Extensions](https://extensions.blender.org/add-ons/bone-animation-copy-tool/)
  - Mr Mannequins Tools (UE mannequin compatible) — [GitHub](https://www.github.com/Jim-Kroovy/Mr-Mannequins-Tools)
  - ReNim retargeting add-on — [GitHub](https://github.com/anasrar/ReNim)
- Quaternius UAL is built on one "universal humanoid rig", so all UAL1/UAL2 clips share bones — [Quaternius](https://quaternius.com/packs/universalanimationlibrary.html)

### Inferences
- **Pipeline:**
  1. Import the source (CMU BVH or Rokoko FBX) and Quaternius `man.glb` into Blender.
  2. Match rest poses (T vs A pose).
  3. Map bones using the Retarget extension or copy-rotation constraints: Hips→pelvis, Spine/Spine1/Spine2→spine_01..03, Neck→neck_01, Head, LeftArm→upperarm_l, and so on.
  4. Bake, then clean (Decimate F-curves to reduce keys).
  5. Export glTF with only the animation, resampled at 30 fps.
  6. Optionally run `gltf-transform resample` plus `draco/meshopt` compression to shrink it for phones.
- Do this once per clip with a saved bone-map preset, so later clips are a few minutes each. The step can be scripted with Blender headless (`blender -b -P retarget.py`) for repeatability, which suits the lab cycle.
- Strip finger and face bones, and keep the root in place (no root motion) because the game moves NPCs itself.

### Gaps
- The Rokoko Blender retarget plugin (free) and Expy Kit were not confirmed in 2026 searches.
- I did not test whether CMU's 31-joint skeleton maps cleanly to UAL. CMU has no finger data, so hand gestures stay coarse.

## 5. Single most efficient pipeline for this project

### Takeaway
1. Use every free CC0 Quaternius UAL1/UAL2 clip first (zero licence risk, same rig).
2. Fill missing everyday actions (sweep, kneel, carry, talk gestures) from CMU mocap, retargeted offline in Blender and credited.
3. Use Rokoko Create free exports only once its output terms are confirmed.
4. Spend engineering effort on variety, additive and speech-synced layers rather than on new datasets or ML.

### Cited Findings
- UAL1/UAL2 are CC0 on one rig, with sitting, pushing and farming clips — [Quaternius](https://quaternius.com/packs/universalanimationlibrary.html); [digitalproduction](https://digitalproduction.com/2026/02/10/130-animations-one-rig-zero-drama/)
- CMU allows inclusion in commercial products, but not resale "even in converted form" — [CMU text via mirror](https://paperswithcode.com/dataset/cmu-motion-capture)
- Rokoko Create gives free text-to-motion with limited monthly FBX exports — [Rokoko pricing](https://rokoko.com/pricing/)

### Inferences
Step by step:
1. **Inventory (1 cycle):** Download UAL1 and UAL2 Standard. List every clip, tag the useful ones (idle variants, sit, stand-up, push/carry, farming→sweep or kneel-work, talking or pointing if present), and reject any dance or combat clip. Export the selected ones as a single glb (animations only, meshopt-compressed).
2. **Variety layer (1–2 cycles):** Per NPC:
   - random phase, speed 0.9–1.1, and idle variant rotation with crossfades
   - additive "nod", "beat gesture", "weight shift" clips
   - gesture triggers on line start and stressed words, listener nods at pauses
   - cloth sway driven by pelvis velocity
   Measure with phone screenshots and short recorded clips in the lab.
3. **Gap fill from CMU (as needed):** For actions UAL lacks (sweeping, kneeling, carrying a crate, conversational hand gestures), pick CMU clips. Retarget in headless Blender with a saved bone map, then bake, decimate and export. Record each clip's CMU subject/trial number in `docs/SOURCES.md` with the CMU credit line.
4. **Optional Rokoko Create:** For one-off motions that neither source has, and only after confirming its terms allow committing exported clips publicly. Use at most 5 a month on the free tier.
5. **Avoid:**
   - Mixamo and ActorCore (raw-file redistribution clauses vs a public repo)
   - Bandai Namco, ZeroEGGS, AMASS/BABEL, GVHMR/WHAM/SMPL outputs and the AI4Animation port (NC/ND, and performers outside the all-male cast in some)
   - FreeMoCap (AGPL; its effect on output data is unclear)
   - runtime `retargetClip`
6. **Guard (lab):** Add a Suite R/licence check that every animation file in `app/public` has a `SOURCES.md` entry with an allowed licence (CC0 / CMU-credit / confirmed-Rokoko). Also add a clip-name blocklist (dance, fight, non-male/non-male).

### Gaps
- Real visual gain per step is unmeasured. It needs before/after phone recordings.
- Whether UAL2 Standard (free 70%) includes the farming or sweeping clips was not confirmed.
- Rokoko Create output licence is not confirmed. Ask Edward only if it requires accepting terms on his account.

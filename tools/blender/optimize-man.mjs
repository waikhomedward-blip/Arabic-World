// Ship the Blender-exported cast and stamp the hem/ankle measurement (strict rule, Suite R) with its checksum.
// node tools/blender/optimize-man.mjs <in.glb> <out.glb>
// Note (5 Dec): rewriting the file with gltf-transform (dedup, prune or resample alone) made the game see NaN
// positions in the dressed geometry, so the Blender export ships as is; size is reduced in Blender instead.
import fs from 'node:fs'; import { createHash } from 'node:crypto';
const [src, dst] = process.argv.slice(2);
fs.copyFileSync(src, dst);
const m = JSON.parse(fs.readFileSync(src.replace(/\.glb$/, '.measure.json'), 'utf8'));
m.sha256 = createHash('sha256').update(fs.readFileSync(dst)).digest('hex');
fs.writeFileSync(dst.replace(/\.glb$/, '.measure.json'), JSON.stringify(m, null, 1) + '\n');
console.log('shipped', dst, fs.statSync(dst).size, 'hem', m.hemM, 'ankle', m.ankleM);

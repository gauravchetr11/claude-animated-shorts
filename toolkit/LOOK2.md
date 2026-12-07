# Look 2: quality pass (2026-12-07)

The shared three.js toolkit used for the shorts (characters, sets, renderer). `toolkit/core` is a snapshot of `src/core`
from the latest project. `toolkit/md` holds the three medieval sets as examples of how to use the new helpers. Vendor
three.js (r170) is not committed. Copy `vendor-addons/Reflector.js` to `vendor/addons/objects/`.

Benchmark: the reference short "The Strangest Tree of World War I", studied frame by frame (technique only, no footage kept here).
On the same metric at 608x1080, the reference scored 817 for detail (Laplacian variance), our last short scored 261, and the
saturation was 0.37 vs our 0.63.

## What the reference does that we did not, and what changed

| Reference technique | Change in the toolkit |
|---|---|
| Characters take the scene's light (rim light, dark at night, shadows from props) | `toon.js` lit cut-outs: Lambert material, the drawing is "inflated" from a CPU-blurred silhouette so key and rim lights wrap round it. It receives shadows, and 62% stays self-lit so colours stay bright. `TOON_LIT` sets the values; `?toonlit=0` turns it off |
| Soft, warm form shading and printed texture on heads and clothes | `toon.js` SHADE2D: soft radial core shadow in warm skin tones, edge occlusion, bounce light, cloth gradient and fold, fine grain overlay |
| Surfaces are never one flat tone: blotchy macro variation, dirt at the foot of walls, fine grain | `look2.js` `weather()`. `beautify()` applies it to every lit surface |
| Wet or polished ground mirrors the set | `look2.js` `reflectFloor()`: blurred planar reflection, strongest on bright things such as windows and fire |
| Depth in the air | `look2.js` `atmosphere()`: exponential haze and drifting dust motes (call `.update(t)`) |
| Deep blacks, bright highlights, warm lights and cool shadows, crisp frame | `engine.js` grade v2: S-curve, split toning, lower black point, saturation x0.86, bloom x0.8, CAS sharpening (`look.sharp`, default 0.75), slightly more background blur |
| Deeper relief in materials | normal maps from painted textures at x1.9 instead of x1.1 |

`?legacy=1` turns all of it off (used for the before/after renders).

## Results (6 shots from the church short, frames rendered with no post-processing)
Detail score went from 195 to 258 median (+20 to +58% per shot). The black point dropped from 41 to 26. No blown-out faces.

## Still behind the reference
Its hero props (tree trunk, sandbags, helmets) are sculpted assets with deep grooves. Code-built props cannot match that.
The next step is sculpted or imported glTF hero props for each video, plus painted skies.

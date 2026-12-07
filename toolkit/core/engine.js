// Renderer + cartoon-film look: neutral tone curve (keeps colours saturated), soft shadows, environment light, bloom, depth of field, vignette + grain.
//   const E = makeEngine(canvas)   ·   E.render(scene, camera, { bloom, focus, aperture, maxblur, grade })
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import LOBBY from '../../vendor/hdri/lobby.js';   // CC0 HDRI (Poly Haven via @pmndrs/assets): real-world light for reflections and ambient
function hdri(pmrem, uri) {
  const b = atob(uri.split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  const d = new EXRLoader().setDataType(THREE.HalfFloatType).parse(u.buffer);
  const t = new THREE.DataTexture(d.data, d.width, d.height, d.format, d.type); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = false; t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true;
  return pmrem.fromEquirectangular(t).texture;
}
import { InkPass } from './ink.js';
import { Q2 } from './look2.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
export const AO = +(Q_AO() ?? 1);
function Q_AO() { const v = new URLSearchParams(location.search).get('ao'); return v == null ? null : v; }

export const W = 1080, H = 1920;
/** render quality from the URL: ?res=0.6 renders 3D at 60% size (upscaled), ?aa=0 turns MSAA off, ?shadow=1024 */
const Q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
export const RES = +(Q.get('res') || 1), AA = +(Q.get('aa') ?? 4), SHADOW = +(Q.get('shadow') || 4096);
const GRADE = {
  uniforms: { tDiffuse: { value: null }, uVig: { value: 0.2 }, uGrain: { value: 0 }, uTime: { value: 0 }, uWarm: { value: 0.02 }, uSat: { value: 1.1 }, uEdge: { value: 0.006 }, uAsp: { value: 0.5625 }, uV2: { value: 0 }, uSharp: { value: 0 }, uPx: { value: new THREE.Vector2(1 / 1080, 1 / 1920) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uVig, uGrain, uTime, uWarm, uSat, uEdge, uAsp, uV2, uSharp; uniform vec2 uPx; varying vec2 vUv;
    void main(){ vec2 d = vUv - 0.5; d.x *= uAsp; float r = length(d) * 1.4;
      float b = uEdge * smoothstep(0.32, 0.85, r); vec4 c = texture2D(tDiffuse, vUv);
      if (b > 0.0004) { vec2 dir = normalize(d + 1e-5); vec2 tg = vec2(-dir.y, dir.x); vec4 acc = c;
        for (int i = 1; i <= 4; i++) { float f = float(i) / 4.0; acc += texture2D(tDiffuse, vUv + dir * b * f) + texture2D(tDiffuse, vUv - dir * b * f) + texture2D(tDiffuse, vUv + tg * b * f * 0.6) + texture2D(tDiffuse, vUv - tg * b * f * 0.6); }
        c = acc / 17.0; }
      if (uSharp > 0.0) {   // contrast-adaptive sharpening (AMD CAS style): crisp edges and texture without halos
        vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, uPx.y)).rgb, s = texture2D(tDiffuse, vUv - vec2(0.0, uPx.y)).rgb, e = texture2D(tDiffuse, vUv + vec2(uPx.x, 0.0)).rgb, w = texture2D(tDiffuse, vUv - vec2(uPx.x, 0.0)).rgb;
        vec3 mn = min(c.rgb, min(min(n, s), min(e, w))), mx = max(c.rgb, max(max(n, s), max(e, w)));
        vec3 amp = sqrt(clamp(min(mn, 2.0 - mx) / max(mx, 1e-4), 0.0, 1.0)); vec3 wt = -amp * mix(0.125, 0.2, uSharp);
        c.rgb = clamp((c.rgb + (n + s + e + w) * wt) / (1.0 + 4.0 * wt), 0.0, 1.0); }
      c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.8, r);
      c.r += uWarm * 0.5; c.b -= uWarm * 0.5;
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(vec3(l), c.rgb, uSat);
      c.rgb = clamp(c.rgb, 0.0, 1.0); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.35);   // gentle S-curve: punchier contrast
      if (uV2 > 0.5) {      // look 2: deeper blacks, brighter highlights, cool shadows / warm lights (colour separation instead of raw saturation)
        float l2 = dot(c.rgb, vec3(0.299, 0.587, 0.114));
        c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.3);
        c.rgb += mix(vec3(-0.018, -0.004, 0.03), vec3(0.025, 0.008, -0.025), smoothstep(0.15, 0.75, l2)) * (1.0 - abs(l2 - 0.5));
        c.rgb = mix(vec3(0.025, 0.02, 0.035), vec3(1.0, 0.99, 0.975), clamp(c.rgb, 0.0, 1.0));
      } else c.rgb = mix(vec3(0.07, 0.05, 0.065), vec3(1.0, 0.985, 0.965), c.rgb);   // soft plum blacks, cream whites
      gl_FragColor = c; }`,
};

export function makeEngine(canvas, { w = W, h = H, samples = 4, shadowSize = 2048 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  renderer.setSize(w, h, false); renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer), envMap = Q.get('env') === 'room' ? pmrem.fromScene(new RoomEnvironment(), 0.04).texture : hdri(pmrem, LOBBY);
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples });
  renderer.userData = { shadowSize };
  const composer = new EffectComposer(renderer, rt); composer.setSize(w, h);
  const rp = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera()); composer.addPass(rp);
  const gtao = new GTAOPass(new THREE.Scene(), new THREE.PerspectiveCamera(), w, h); gtao.output = Q.has('aoout') ? +Q.get('aoout') : GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.85;
  gtao.updateGtaoMaterial({ radius: +(Q.get('aor') || 1.5), distanceExponent: +(Q.get('aoe') || 1.0), thickness: +(Q.get('aot') || 3.0), scale: +(Q.get('aos') || 2.0), samples: 16, screenSpaceRadius: false });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 16 });
  if (AO > 0) composer.addPass(gtao);
  const ink = new InkPass(w, h); composer.addPass(ink);
  const bokeh = new BokehPass(rp.scene, rp.camera, { focus: 3, aperture: 0.002, maxblur: 0.008 }); composer.addPass(bokeh);
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.35, 0.6, 0.85); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GRADE); composer.addPass(grade);
  return {
    renderer, envMap, composer, ink,
    /** look = { bloom, bloomThreshold, focus (m), aperture (0 = all sharp), maxblur, exposure, vignette, grain, warm, t } */
    render(scene, camera, look = {}) {
      rp.scene = scene; rp.camera = camera; gtao.scene = scene; gtao.camera = camera; gtao.blendIntensity = look.ao ?? (Q.has('aoi') ? +Q.get('aoi') : 1.0); ink.scene = scene; ink.camera = camera; ink._strength = look.ink ?? (Q.has('ink') ? +Q.get('ink') : 0.5); ink.set({ uWidth: (look.inkWidth ?? 1.3) * w / 1080, uDark: look.inkDark ?? 0.16, uFade: look.inkFade ?? 30, uCrease: look.inkCrease ?? 0.35 }); bokeh.scene = scene; bokeh.camera = camera;
      bokeh.enabled = (look.aperture ?? 0.0015) > 0;
      bokeh.uniforms.focus.value = look.focus ?? 3; bokeh.uniforms.aperture.value = look.aperture ?? 0.0015; bokeh.uniforms.maxblur.value = (look.maxblur ?? 0.006) * 0.3;   // softer background blur keeps the frame crisp (sharpness target)
      bloom.strength = (look.bloom ?? 0.3) * (Q2.on ? 0.8 : 1); bloom.threshold = Math.min(0.97, (look.bloomThreshold ?? 0.85) + (Q2.on ? 0.05 : 0)); bloom.radius = Q2.on ? 0.5 : 0.6;
      if (Q2.on) bokeh.uniforms.maxblur.value *= 1.25;   // a little more background separation (reference blurs backgrounds harder, keeps the subject razor sharp)
      renderer.toneMappingExposure = (look.exposure ?? 1.0) * +(Q.get('expk') || 1.12);
      grade.uniforms.uVig.value = look.vignette ?? 0.2; grade.uniforms.uEdge.value = look.edge ?? 0.006; grade.uniforms.uSat.value = (look.sat ?? 1.12) * (Q2.on ? 0.86 : 1); grade.uniforms.uV2.value = Q2.on ? 1 : 0; grade.uniforms.uSharp.value = Q2.on ? (look.sharp ?? 0.75) : 0; grade.uniforms.uPx.value.set(1 / w, 1 / h); grade.uniforms.uWarm.value = look.warm ?? 0.02; grade.uniforms.uTime.value = look.t ?? 0;
      composer.render();
    },
  };
}
/** the default light rig: warm key with soft shadow, cool fill, rim, sky/ground bounce. Returns { key, rim, group } */
export function lightRig(scene, { key = '#FFE2C2', keyI = 3.2, keyPos = [2.5, 4, 3], rimCol = '#BFD8FF', rimI = 2.2, sky = '#FFF4E6', ground = '#8C6E55', hemiI = 0.9, shadowBox = 3, target = [0, 1, 0] } = {}) {
  const g = new THREE.Group(); scene.add(g);
  const k = new THREE.DirectionalLight(key, keyI); k.position.set(...keyPos); k.target.position.set(...target); k.castShadow = true;
  k.shadow.mapSize.set(SHADOW, SHADOW); k.shadow.bias = -0.0004; k.shadow.normalBias = 0.02; k.shadow.radius = 6;
  Object.assign(k.shadow.camera, { left: -shadowBox, right: shadowBox, top: shadowBox, bottom: -shadowBox, near: 0.1, far: 20 }); k.shadow.camera.updateProjectionMatrix();
  g.add(k, k.target);
  const r = new THREE.DirectionalLight(rimCol, rimI); r.position.set(-3, 3, -3); g.add(r);
  g.add(new THREE.HemisphereLight(sky, ground, hemiI));
  return { key: k, rim: r, group: g };
}
export function camera(fov = 30) { return new THREE.PerspectiveCamera(fov, W / H, 0.05, 800); }

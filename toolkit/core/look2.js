// LOOK 2 (2026-12 quality pass, from the "Strangest Tree of WWI" reference study).
// What the reference does that we did not: surfaces carry macro colour variation and grime instead of one flat tone,
// floors and wet ground mirror the scene, the air has depth (haze + drifting dust), the grade has deep blacks and
// bright highlights with warm-key / cool-shadow split toning instead of cranked saturation, and every frame is crisp.
//
//   Q2.on                        false with ?legacy=1 (renders exactly the old look, for side-by-sides)
//   weather(material)            macro variation + grime at the foot of walls (beautify() applies it to every surface)
//   reflectFloor(scene, w, d, { y, x, z, strength, blur, tint })   polished / wet floor that mirrors the set
//   atmosphere(scene, { fog, density, dust, box, dustCol })        haze + floating dust motes → returns { update(t) }
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

const QS = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
export const Q2 = { on: QS.get('legacy') !== '1' };

// ---------- surface weathering ----------
const NOISE = `
  float l2h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float l2n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(l2h(i), l2h(i + vec3(1,0,0)), f.x), mix(l2h(i + vec3(0,1,0)), l2h(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(l2h(i + vec3(0,0,1)), l2h(i + vec3(1,0,1)), f.x), mix(l2h(i + vec3(0,1,1)), l2h(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float l2fbm(vec3 p) { return 0.55 * l2n(p) + 0.3 * l2n(p * 2.7 + 13.1) + 0.15 * l2n(p * 7.9 + 41.7); }`;
export const WEATHER = { macro: 0.26, grime: 0.3, grimeH: 0.7, scale: 0.45, detail: 0.11 };
export function weather(m, o = {}) {
  if (!Q2.on || m.userData.weathered || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return m;
  const W = { ...WEATHER, ...(m.userData.weather || {}), ...o }; m.userData.weathered = true;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uMacro = { value: W.macro }; sh.uniforms.uGrime = { value: W.grime }; sh.uniforms.uGrimeH = { value: W.grimeH }; sh.uniforms.uWS = { value: W.scale }; sh.uniforms.uDet = { value: W.detail };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL2P; varying vec3 vL2N;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvL2P = (modelMatrix * vec4(transformed, 1.0)).xyz; vL2N = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL2P; varying vec3 vL2N; uniform float uMacro, uGrime, uGrimeH, uWS, uDet;' + NOISE)
      .replace('#include <map_fragment>', `#include <map_fragment>
        { float n = l2fbm(vL2P * uWS); float mac = 1.0 + (n - 0.5) * 2.0 * uMacro;                      // large soft blotches of lighter/darker tone
          float side = 1.0 - smoothstep(0.55, 0.9, abs(vL2N.y));                                        // walls, pillars, crates (not floors/tops)
          float foot = 1.0 - smoothstep(0.0, uGrimeH, vL2P.y + (l2n(vL2P * 3.1) - 0.5) * 0.25);           // dirt that climbs the base of things
          float down = smoothstep(-0.2, -0.9, vL2N.y);                                                    // undersides stay darker
          float fine = (l2n(vL2P * 31.0) - 0.5) * 0.6 + (l2n(vL2P * 83.0 + 7.3) - 0.5) * 0.4;           // fine surface grain: pores, chips, fibres (reads as real texture at 1080p)
          diffuseColor.rgb *= mac * (1.0 + fine * 2.0 * uDet) * (1.0 - uGrime * max(foot * side, down * 0.6));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.03, 0.98, 0.93), side * foot * uGrime); }`);
  };
  const prev = m.customProgramCacheKey.bind(m); m.customProgramCacheKey = () => prev() + '|weather';
  m.needsUpdate = true; return m;
}

// ---------- mirror floors ----------
const REFL = {
  name: 'L2Reflect',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uStrength: { value: 0.3 }, uBlur: { value: 0.006 }, uTint: { value: new THREE.Color('#FFFFFF') } },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWP;
    void main() { vUv = textureMatrix * vec4(position, 1.0); vWP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uStrength, uBlur; uniform vec3 uTint; varying vec4 vUv; varying vec3 vWP;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 uv = vUv.xy / vUv.w; vec3 acc = vec3(0.0); float wsum = 0.0;
      for (int i = 0; i < 12; i++) { float a = float(i) * 2.39996 + h(vWP.xz * 3.1) * 6.28; float r = sqrt((float(i) + 0.5) / 12.0) * uBlur;
        acc += texture2D(tDiffuse, uv + vec2(cos(a), sin(a) * 1.8) * r).rgb; wsum += 1.0; }        // glossy (not mirror) blur, stretched vertically like real floors
      vec3 c = acc / wsum * uTint;
      float lum = dot(c, vec3(0.299, 0.587, 0.114));
      float a = uStrength * (0.55 + 0.45 * smoothstep(0.05, 0.6, lum));                             // bright things (windows, flames) reflect most
      gl_FragColor = vec4(c, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};
export function reflectFloor(scene, w, d, { x = 0, y = 0.004, z = 0, strength = 0.3, blur = 0.006, tint = '#FFFFFF', res = 0.5 } = {}) {
  if (!Q2.on) return null;
  const W = Math.round(1080 * res * (+(QS.get('res') || 1))), H = Math.round(1920 * res * (+(QS.get('res') || 1)));
  const r = new Reflector(new THREE.PlaneGeometry(w, d), { shader: REFL, textureWidth: W, textureHeight: H, clipBias: 0.003, multisample: 0 });
  r.material.transparent = true; r.material.depthWrite = false; r.material.uniforms.uStrength.value = strength; r.material.uniforms.uBlur.value = blur; r.material.uniforms.uTint.value = new THREE.Color(tint);
  r.rotation.x = -Math.PI / 2; r.position.set(x, y, z); r.userData.inkSil = true; r.userData.noInk = true; r.userData.keep = true; r.renderOrder = 1;
  scene.add(r); return r;
}

// ---------- air ----------
let DUST = null;
const dustTex = () => DUST || (DUST = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })());
export function atmosphere(scene, { fog = null, density = 0.012, dust = 500, box = [[-6, 0.2, -30], [6, 8, 6]], dustCol = '#FFE6B8', size = 0.035, opacity = 0.75 } = {}) {
  if (!Q2.on) return { update() {} };
  if (fog) scene.fog = new THREE.FogExp2(fog, density);
  const [a, b] = box, n = dust, pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { const r = (k) => { const x = Math.sin((i * 3 + k) * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    pos[i * 3] = a[0] + r(0) * (b[0] - a[0]); pos[i * 3 + 1] = a[1] + r(1) * (b[1] - a[1]); pos[i * 3 + 2] = a[2] + r(2) * (b[2] - a[2]); seed[i] = r(3); }
  const base = pos.slice(), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ map: dustTex(), color: dustCol, size, sizeAttenuation: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const pts = new THREE.Points(geo, mat); pts.userData.inkSil = true; pts.userData.noInk = true; pts.frustumCulled = false; scene.add(pts);
  return { points: pts, update(t) { for (let i = 0; i < n; i++) { const s = seed[i] * 6.28;
    pos[i * 3] = base[i * 3] + Math.sin(t * 0.21 + s) * 0.35; pos[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.13 + s * 2.0) * 0.25 + t * 0.02 * (seed[i] - 0.5); pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.17 + s) * 0.35; }
    geo.attributes.position.needsUpdate = true; } };
}

// InkPass: hand-drawn-style contour lines on the whole 3D world (not only on the cut-out characters).
// It renders the scene once more as normals + depth, finds creases (normal change) and silhouettes (depth jumps),
// and darkens the colour image there. Lines take the colour of what they sit on (dark brown under warm light,
// dark navy at night), get thinner and lighter with distance, and wobble slightly so they read as drawn.
//   const ink = new InkPass(w, h); composer.addPass(ink); ink.scene = scene; ink.camera = cam;
//   per object: userData.noInk = true (skip entirely) · Toon cut-outs are drawn as flat silhouettes automatically
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const NORMAL = new THREE.MeshNormalMaterial();
const SIL_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
const SIL_F = 'uniform sampler2D map; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(0.5, 0.5, 1.0, 1.0); }';

const EDGE = {
  uniforms: { tDiffuse: { value: null }, tNormal: { value: null }, tDepth: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
    uNear: { value: 0.05 }, uFar: { value: 800 }, uWidth: { value: 1.6 }, uStrength: { value: 0.85 }, uDark: { value: 0.16 }, uFade: { value: 30 }, uCrease: { value: 0.35 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse, tNormal, tDepth; uniform vec2 uRes; uniform float uNear, uFar, uWidth, uStrength, uDark, uFade, uCrease; varying vec2 vUv;
    float lin(vec2 uv){ float z = texture2D(tDepth, uv).x; float n = uNear, f = uFar; return (2.0*n*f) / (f + n - (z*2.0-1.0)*(f-n)); }
    vec3 nrm(vec2 uv){ return texture2D(tNormal, uv).xyz * 2.0 - 1.0; }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float d0 = lin(vUv); vec3 n0 = nrm(vUv);
      // line width shrinks with distance (far things get finer lines), plus a slow wobble so it reads as hand-drawn
      float w = uWidth * mix(1.0, 0.55, smoothstep(2.0, uFade, d0)) * (0.85 + 0.3 * hash(floor(vUv * uRes / 9.0)));
      vec2 px = w / uRes; float e = 0.0;
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398; vec2 o = vec2(cos(a), sin(a)) * px;
        float d1 = lin(vUv + o); vec3 n1 = nrm(vUv + o);
        float dd = (d1 - d0) / max(d0, 0.05);                    // relative depth jump: silhouettes
        float de = smoothstep(0.035, 0.09, dd);
        float ne = smoothstep(uCrease, uCrease + 0.25, 1.0 - dot(n0, n1));   // crease between faces
        e = max(e, max(de, ne));
      }
      float far = 1.0 - 0.6 * smoothstep(uFade * 0.5, uFade * 2.5, d0);   // distant lines lighter (aerial perspective)
      if (texture2D(tDepth, vUv).x > 0.99999) e = 0.0;               // sky / background colour: no lines
      vec3 ink = c.rgb * uDark + vec3(0.03, 0.02, 0.035);              // the line takes the colour of the surface it sits on
      c.rgb = mix(c.rgb, ink, clamp(e * uStrength * far, 0.0, 1.0));
      gl_FragColor = c; }`,
};

export class InkPass extends Pass {
  constructor(w, h) {
    super();
    this.scene = null; this.camera = null;
    const dt = new THREE.DepthTexture(w, h); dt.type = THREE.FloatType;
    this.rt = new THREE.WebGLRenderTarget(w, h, { depthTexture: dt, depthBuffer: true, type: THREE.HalfFloatType });
    this.mat = new THREE.ShaderMaterial({ ...EDGE, uniforms: THREE.UniformsUtils.clone(EDGE.uniforms) });
    this.mat.uniforms.uRes.value.set(w, h);
    this.quad = new FullScreenQuad(this.mat);
    this.enabledInk = true;
  }
  setSize(w, h) { this.rt.setSize(w, h); this.mat.uniforms.uRes.value.set(w, h); }
  set(o = {}) { const u = this.mat.uniforms; for (const k in o) if (u[k] && o[k] != null) u[k].value = o[k]; }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.mat.uniforms; u.tDiffuse.value = readBuffer.texture;
    if (this.enabledInk && this.scene && this.camera) {
      const swaps = [], hidden = [];
      this.scene.traverse((o) => {
        if (!o.visible) return;
        if (o.userData.noInk || o.isPoints || o.isLine || o.isSprite) { o.visible = false; hidden.push(o); return; }
        if (!o.isMesh) return;
        const m = o.material;
        if (o.userData.inkSil) {
          const s = o.userData._sil || (o.userData._sil = new THREE.ShaderMaterial({ uniforms: { map: { value: m.map } }, vertexShader: SIL_V, fragmentShader: SIL_F, side: THREE.DoubleSide }));
          swaps.push([o, m]); o.material = s;
        } else if (m && (m.transparent || m.depthWrite === false)) { o.visible = false; hidden.push(o); }
        else { swaps.push([o, m]); o.material = NORMAL; }
      });
      const bg = this.scene.background, fog = this.scene.fog; this.scene.background = null; this.scene.fog = null;
      const oc = renderer.getClearColor(new THREE.Color()), oa = renderer.getClearAlpha();
      renderer.setClearColor(0x8080ff, 1); renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(this.scene, this.camera);
      renderer.setClearColor(oc, oa);
      this.scene.background = bg; this.scene.fog = fog;
      swaps.forEach(([o, m]) => (o.material = m)); hidden.forEach((o) => (o.visible = true));
      u.tNormal.value = this.rt.texture; u.tDepth.value = this.rt.depthTexture; u.uNear.value = this.camera.near; u.uFar.value = this.camera.far;
      u.uStrength.value = this._strength ?? 0.85;
    } else u.uStrength.value = 0;
    if (!u.tNormal.value) { u.tNormal.value = this.rt.texture; u.tDepth.value = this.rt.depthTexture; }
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.quad.render(renderer);
  }
}

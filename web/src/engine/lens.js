// What a real lens adds to a photograph: a faint glow around windows and lamps, and corners a little darker than the middle. Works on the finished display picture, on two small copies of it.
import * as THREE from 'three';
const vertexShader = 'void main() { gl_Position = vec4(position.xy, 0., 1.); }', flat = { depthTest: false, depthWrite: false, toneMapped: false, vertexShader };
export const LENS_ON = [.1, .09, .07];
export const LENS = /* glsl */`
uniform sampler2D uGlowA, uGlowB; uniform vec3 uLens; // near glow, wide glow, darker corners
vec3 lens(vec3 c, vec2 uv, float ratio) {
  if (uLens.x + uLens.z <= 0.) return c; vec2 d = (uv - .5) * vec2(ratio, 1.) / length(vec2(ratio, 1.)) * 2.; float r2 = dot(d, d);
  vec3 g = texture2D(uGlowA, uv).rgb * uLens.x + texture2D(uGlowB, uv).rgb * uLens.y; return (1. - (1. - c) * (1. - min(g, vec3(1.)))) * (1. - uLens.z * r2 * r2);
}`;

export class Lens {
  constructor(renderer) {
    this.R = renderer; this.cam = new THREE.Camera(); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const t = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false }); this.a = [t(), t()]; this.b = [t(), t()];
    this.small = new THREE.ShaderMaterial({ ...flat, uniforms: { t: { value: null }, s: { value: new THREE.Vector2() }, low: { value: 0 } }, fragmentShader: `uniform sampler2D t; uniform vec2 s; uniform float low;
      void main() { vec2 uv = gl_FragCoord.xy * s; vec3 sum = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec3 c = clamp(texture2D(t, uv + (vec2(x, y) - 1.5) * .25 * s).rgb, 0., 1.); float m = max(c.r, max(c.g, c.b)); sum += c * smoothstep(low, 1., m); } gl_FragColor = vec4(sum / 16., 1.); }` });
    this.soft = new THREE.ShaderMaterial({ ...flat, uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, fragmentShader: `uniform sampler2D t; uniform vec2 d;
      void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(t, 0)); vec3 sum = vec3(0.); float ws = 0.; for (int i = -6; i <= 6; i++) { float x = float(i), w = exp(-x * x / 12.); sum += texture2D(t, uv + d * x).rgb * w; ws += w; } gl_FragColor = vec4(sum / ws, 1.); }` });
    this.uniforms = { uGlowA: { value: this.a[0].texture }, uGlowB: { value: this.b[0].texture }, uLens: { value: new THREE.Vector3(...LENS_ON) } };
  }
  #pass(material, target) { this.quad.material = material; this.R.setRenderTarget(target); this.R.render(this.scene, this.cam); }
  #shrink(from, to, low, w, h) { for (const t of to) if (t.width !== w || t.height !== h) t.setSize(w, h); const u = this.small.uniforms, d = this.soft.uniforms; u.t.value = from; u.s.value.set(1 / w, 1 / h); u.low.value = low; this.#pass(this.small, to[0]); d.t.value = to[0].texture; d.d.value.set(1 / w, 0); this.#pass(this.soft, to[1]); d.t.value = to[1].texture; d.d.value.set(0, 1 / h); this.#pass(this.soft, to[0]); }
  /** Makes the two soft copies of the picture t, w x h pixels. They are a fixed share of its height, so a large picture glows like a small one. */
  look(t, w, h) { const R = this.R, a = R.autoClear, H = 135, W = Math.round(H * w / h); R.autoClear = false; this.#shrink(t, this.a, .78, W, H); this.#shrink(this.a[0].texture, this.b, 0, W >> 2, H >> 2); R.setRenderTarget(null); R.autoClear = a; }
}

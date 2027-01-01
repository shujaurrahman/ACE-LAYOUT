// A calm picture while walking. Every picture is drawn a part of a pixel beside the one before and laid over the pictures before it, which are first moved to where their things stand now
// (temporal anti-aliasing). Leaves, slats, stripes and thin frames keep still instead of crawling. What does not fit the neighbourhood of the new picture is pulled in, so nothing leaves a trail.
import * as THREE from 'three';
import { U, VIEW } from './shared.js';
import { Lens, LENS } from './lens.js';
const vertexShader = 'void main() { gl_Position = vec4(position.xy, 0., 1.); }', flat = { depthTest: false, depthWrite: false, toneMapped: false, vertexShader };
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, STEPS = Array.from({ length: 8 }, (_, i) => [halton(i + 1, 2) - .5, halton(i + 1, 3) - .5]);

export class Steady {
  constructor(renderer) {
    this.R = renderer; this.i = 0; this.n = 0; this.valid = this.mixed = false; this.before = new THREE.Matrix4(); this.cam = new THREE.Camera(); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }, d = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.one = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 4, depthTexture: d }); this.two = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }));
    this.join = new THREE.ShaderMaterial({ ...flat, uniforms: { now: { value: this.one.texture }, deep: { value: d }, past: { value: null }, back: { value: new THREE.Matrix4() }, jit: { value: new THREE.Vector2() }, keep: { value: 0 } }, fragmentShader: `
      uniform sampler2D now, past; uniform highp sampler2D deep; uniform highp mat4 back; uniform vec2 jit; uniform float keep;
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
      vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
      vec3 old(vec2 uv) { // Catmull-Rom with five reads: moving the past does not blur it
        vec2 s = vec2(textureSize(past, 0)), p = uv * s, c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (c - 1.) / s, b = (c + w2 / w) / s, d = (c + 2.) / s;
        float k0 = w.x * w0.y, k1 = w0.x * w.y, k2 = w.x * w.y, k3 = w3.x * w.y, k4 = w.x * w3.y;
        return (texture2D(past, vec2(b.x, a.y)).rgb * k0 + texture2D(past, vec2(a.x, b.y)).rgb * k1 + texture2D(past, b).rgb * k2 + texture2D(past, vec2(d.x, b.y)).rgb * k3 + texture2D(past, vec2(b.x, d.y)).rgb * k4) / (k0 + k1 + k2 + k3 + k4);
      }
      void main() {
        ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(now, 0) - 1; vec2 size = vec2(top + 1), uv = gl_FragCoord.xy / size; vec3 m = vec3(0.), q = vec3(0.), lo = vec3(9.), hi = vec3(-9.), sum = vec3(0.); float sw = 0., fast = 0.; highp float z = 1.;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 g = clamp(at + ivec2(x, y), ivec2(0), top); vec3 c = yc(texelFetch(now, g, 0).rgb); vec2 e = vec2(x, y) + jit; float w = exp(-4. * dot(e, e)); sum += c * w; sw += w; m += c; q += c * c; lo = min(lo, c); hi = max(hi, c); z = min(z, texelFetch(deep, g, 0).r); }
        vec3 c = sum / sw; highp vec4 p = back * vec4(uv * 2. - 1., z * 2. - 1., 1.); vec2 was = p.xy / p.w * .5 + .5;
        if (keep > 0. && p.w > 0. && all(greaterThan(was, vec2(0.))) && all(lessThan(was, vec2(1.)))) {
          float v = length((was - uv) * size); m /= 9.; vec3 s = sqrt(max(q / 9. - m * m, 0.)) * mix(1.5, 1., min(v / 12., 1.)), a = max(lo, m - s), b = min(hi, m + s), h = yc(old(was)), l = clamp(h, min(a, b), max(a, b)), far = abs(h - l); float off = far.x + .5 * (far.y + far.z); fast = min(v / 3., 1.);
          c = mix(c, l, keep * mix(1., .7, fast) * mix(1., .2, smoothstep(.01, .08, off)));
        }
        gl_FragColor = vec4(rgb(c), fast);
      }` });
    this.blend = new THREE.ShaderMaterial({ ...flat, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } }, fragmentShader: 'uniform sampler2D a, b; uniform float k; void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(b, 0)); gl_FragColor = vec4(mix(texture2D(a, uv).rgb, texture2D(b, uv).rgb, k), 1.); }' });
    this.lens = new Lens(renderer); this.show = new THREE.ShaderMaterial({ ...flat, uniforms: { ...this.lens.uniforms, t: { value: null }, uLut: U.uLut, uExposure: U.uExposure, uView: U.uView, uDither: U.uDither }, fragmentShader: `uniform sampler2D t; ${VIEW} ${LENS} void main() {
      ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(t, 0) - 1; vec4 c = texelFetch(t, at, 0); // what moves has lost a little sharpness on the way: it gets it back here
      if (c.a > 0.) { vec3 n = texelFetch(t, max(at - ivec2(1, 0), ivec2(0)), 0).rgb, s = texelFetch(t, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(t, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(t, min(at + ivec2(0, 1), top), 0).rgb; c.rgb = clamp(c.rgb + (c.rgb - .25 * (n + s + w + e)) * .5 * c.a, min(c.rgb, min(min(n, s), min(w, e))), max(c.rgb, max(max(n, s), max(w, e)))); }
      vec2 size = vec2(top + 1); gl_FragColor = vec4(lens(c.rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }` });
  }
  #pass(material, target) { const R = this.R, a = R.autoClear; R.autoClear = false; this.quad.material = material; R.setRenderTarget(target); R.render(this.scene, this.cam); R.setRenderTarget(null); R.autoClear = a; }
  #out(t) { this.lens.look(t.texture, t.width, t.height); this.show.uniforms.t.value = t.texture; this.#pass(this.show, null); }
  #turn() { if (this.mixed) { this.i = 1 - this.i; this.mixed = false; } }                                   // what was on the screen last is the past of the next picture
  /** The past no longer counts: another place, another time of day at once, the view from above. */
  forget() { this.valid = false; }
  /** draw(jx, jy, target) draws the scene shifted by a part of a pixel; camera without shift */
  walk(draw, camera) {
    const { width: w, height: h } = this.R.domElement, [x, y] = STEPS[this.n++ % STEPS.length], u = this.join.uniforms, now = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); this.#turn();
    if (this.one.width !== w || this.one.height !== h) this.one.setSize(w, h); const to = this.two[1 - this.i]; if (to.width !== w || to.height !== h) to.setSize(w, h);
    const d = U.uDither.value; U.uDither.value = 0; draw(x, y, this.one); U.uDither.value = d;
    u.past.value = this.two[this.i].texture; u.back.value.copy(now).invert().premultiply(this.before); u.jit.value.set(x, y); u.keep.value = this.valid ? .9 : 0; this.#pass(this.join, to); this.i = 1 - this.i; this.before.copy(now); this.valid = true; this.#out(to);
  }
  /** At rest: the finer picture t comes in slowly, k = 0 … 1 */
  rest(t, k) { const to = this.two[1 - this.i], { width: w, height: h } = this.R.domElement; if (to.width !== w || to.height !== h) to.setSize(w, h); const u = this.blend.uniforms; u.a.value = this.two[this.i].texture; u.b.value = t; u.k.value = this.valid ? k : 1; this.#pass(this.blend, to); this.mixed = true; this.#out(to); }
}

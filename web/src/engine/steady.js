// A calm picture while walking. Every picture is drawn a part of a pixel beside the one before and laid over the pictures before it, which are first moved to where their things stand now
// (temporal anti-aliasing). Leaves, slats, stripes and thin frames keep still instead of crawling. The office itself never moves, so the past is right wherever its distance fits; only where the distance
// does not fit it is dropped, and only in glass, beside edges and while something really moves it is pulled towards the new picture. Standing still, the mean simply goes on growing and nothing trembles.
import * as THREE from 'three';
import { U, VIEW } from './shared.js';
import { Lens, LENS, LENS_ON } from './lens.js';
const vertexShader = 'void main() { gl_Position = vec4(position.xy, 0., 1.); }', flat = { depthTest: false, depthWrite: false, toneMapped: false, vertexShader };
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, STEPS = Array.from({ length: 16 }, (_, i) => [halton(i + 1, 2) - .5, halton(i + 1, 3) - .5]);

export class Steady {
  constructor(renderer) {
    this.R = renderer; this.i = 0; this.n = 0; this.valid = this.mixed = false; this.tune = { low: 0, seq: STEPS }; this.before = new THREE.Matrix4(); this.cam = new THREE.Camera(); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }, d = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.one = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 4, depthTexture: d }); this.two = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { ...o, count: 2, depthBuffer: false })); this.mix = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false });
    for (const t of this.two) t.textures[1].minFilter = t.textures[1].magFilter = THREE.NearestFilter;
    this.join = new THREE.ShaderMaterial({ ...flat, glslVersion: THREE.GLSL3, uniforms: { now: { value: this.one.texture }, deep: { value: d }, past: { value: null }, facts: { value: null }, back: { value: new THREE.Matrix4() }, jit: { value: new THREE.Vector2() }, row: { value: new THREE.Vector4() }, keep: { value: 0 }, alive: { value: 0 }, light: { value: 0 }, ease: { value: 0 }, walks: { value: 0 }, part: { value: new THREE.Vector2(4, 4) }, full: { value: new THREE.Vector2(4, 4) }, fine: { value: 0 } }, fragmentShader: `
      precision highp float; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;   // o1: nearest and farthest distance around this point, how many pictures are in the mean, share of glass
      uniform sampler2D now, past; uniform highp sampler2D deep, facts; uniform highp mat4 back; uniform vec4 row; uniform vec2 jit, part, full; uniform float fine, keep, alive, ease, light, walks;
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
      vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
      float way(vec2 uv, float z) { return 1. / dot(row, vec4(uv * 2. - 1., z * 2. - 1., 1.)); }   // distance, also where the near plane is the slanted cut through the walls
      vec3 five(sampler2D t, vec2 p, vec2 within) { // Catmull-Rom with five reads, p in points: moving the past does not blur it, and a coarser picture (part of the drawing surface) is read between its points
        vec2 s = vec2(textureSize(t, 0)), c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, most = within - .5, a = clamp(c - 1., vec2(.5), most) / s, b = clamp(c + w2 / w, vec2(.5), most) / s, d = clamp(c + 2., vec2(.5), most) / s;
        float k0 = w.x * w0.y, k1 = w0.x * w.y, k2 = w.x * w.y, k3 = w3.x * w.y, k4 = w.x * w3.y;
        return (texture(t, vec2(b.x, a.y)).rgb * k0 + texture(t, vec2(a.x, b.y)).rgb * k1 + texture(t, b).rgb * k2 + texture(t, vec2(d.x, b.y)).rgb * k3 + texture(t, vec2(b.x, d.y)).rgb * k4) / (k0 + k1 + k2 + k3 + k4);
      }
      vec3 old(vec2 uv) { vec2 s = vec2(textureSize(past, 0)); return five(past, uv * s, s); }
      void main() {
        vec2 size = full, uv = gl_FragCoord.xy / size, spot = uv * part; ivec2 at = ivec2(spot), top = ivec2(part) - 1; vec2 off = vec2(at) + .5 - spot + jit; vec3 m = vec3(0.), q = vec3(0.), lo = vec3(9.), hi = vec3(-9.), sum = vec3(0.), mid = vec3(0.); float sw = 0., fast = 0., z = 1., y1 = 0., glass = 0., n = 0.;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 g = clamp(at + ivec2(x, y), ivec2(0), top); vec4 t = texelFetch(now, g, 0); vec3 c = yc(t.rgb); if (x == 0 && y == 0) mid = c; vec2 e = vec2(x, y) + off; float w = exp(-4. * dot(e, e)), h = texelFetch(deep, g, 0).r; sum += c * w; sw += w; m += c; q += c * c; lo = min(lo, c); hi = max(hi, c); z = min(z, h); y1 = max(y1, h); glass = max(glass, 1. - t.a); }
        float near = way(uv, z), far = way(uv, y1); vec4 p = back * vec4(uv * 2. - 1., z * 2. - 1., 1.); vec2 was = p.xy / p.w * .5 + .5; vec3 c = sum / sw; if (fine > 0.) { vec3 k = clamp(yc(five(now, spot - jit, part)), lo, hi); c = mix(c, k, fine); mid = mix(mid, k, fine); }
        if (keep > 0. && p.w > 0. && all(greaterThan(was, vec2(0.))) && all(lessThan(was, vec2(1.)))) {
          vec4 f = texelFetch(facts, clamp(ivec2(was * vec2(textureSize(facts, 0))), ivec2(0), textureSize(facts, 0) - 1), 0); float v = length((was - uv) * size), k = p.w, go = smoothstep(.02, .6, v);
          float same = 1. - smoothstep(.02, .05, abs(near * k / f.x - 1.)), edge = max(smoothstep(1.02, 1.06, far / near), smoothstep(1.02, 1.06, f.y / f.x));   // same: the nearest thing here was the nearest thing there too (p.w = distance then / distance now)
          float free = walks * (1. - same), lay = max(go, walks), young = walks * (1. - smoothstep(6., 16., f.z)); go = max(go, free);   // walks: the visitor moves. Far things hardly move in the picture then, but a frame or a leaf may just have left this place, its soft edge may still stand here for some pictures, and images in glass go their own way
          n = min(f.z, mix(MOST, mix(FRESH, mix(FEW, .7 * FEW, min(v / 12., 1.)), same), go)); m /= 9.; n = mix(n, min(n, 24.), alive); n = max(n, 16. * ease * (1. - go)); n = mix(n, min(n, 10.), light);   // light: the time of day changes, all pictures of the last moment count alike and the change stays even
          float hard = max(smoothstep(.02, .1, glass) * GLASS, max(1. - same, max(young, edge * EDGE)));   // hard: close to the new picture; else only what is far outside of its neighbourhood is pulled in
          vec3 h = yc(old(was)), s = sqrt(max(q / 9. - m * m, 0.)), a = mix(m - s * WIDE - .004, max(lo, m - s * NARROW), hard), b = mix(m + s * WIDE + .004, min(hi, m + s * NARROW), hard); vec3 was0 = h; float room = mix(.06, .012, max(1. - same, smoothstep(.01, .04, abs(glass - f.w)))); h = mix(mix(h, clamp(h, lo - room, hi + room), alive), clamp(h, min(a, b), max(a, b)), lay); n = mix(n, min(n, 2.), alive * (1. - go) * smoothstep(.0, .03, length(h - was0)));   // alive: a door, a lift or the daylight moves. Only where the past no longer fits it is given up, all else keeps still
          fast = min(v / 3., 1.);
          c = mix(mix(c, mid, min(n / 4., 1.) * (1. - go)), h, n / (n + 1.));
        }
        o0 = vec4(rgb(c), fast); o1 = vec4(near, far, n + 1., glass);
      }`, defines: { MOST: '60.', FEW: '3.', EDGE: '1.', WIDE: '2.5', NARROW: '1.25', GLASS: '1.', FRESH: '2.' } });
    this.blend = new THREE.ShaderMaterial({ ...flat, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } }, fragmentShader: 'uniform sampler2D a, b; uniform float k; void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(b, 0)); vec4 o = texture2D(a, uv); gl_FragColor = vec4(mix(o.rgb, texture2D(b, uv).rgb, k), o.a * (1. - k)); }' });
    this.lens = new Lens(renderer); this.show = new THREE.ShaderMaterial({ ...flat, uniforms: { ...this.lens.uniforms, t: { value: null }, uLut: U.uLut, uExposure: U.uExposure, uView: U.uView, uDither: U.uDither }, fragmentShader: `uniform sampler2D t; ${VIEW} ${LENS} void main() {
      ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(t, 0) - 1; vec4 c = texelFetch(t, at, 0); // what moves has lost a little sharpness on the way: it gets it back here
      if (c.a > 0.) { vec3 n = texelFetch(t, max(at - ivec2(1, 0), ivec2(0)), 0).rgb, s = texelFetch(t, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(t, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(t, min(at + ivec2(0, 1), top), 0).rgb; c.rgb = clamp(c.rgb + (c.rgb - .25 * (n + s + w + e)) * SHARP * c.a, min(c.rgb, min(min(n, s), min(w, e))), max(c.rgb, max(max(n, s), max(w, e)))); }
      vec2 size = vec2(top + 1); gl_FragColor = vec4(lens(c.rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`, defines: { SHARP: '.25' } });
  }
  #pass(material, target) { const R = this.R, a = R.autoClear; R.autoClear = false; this.quad.material = material; R.setRenderTarget(target); R.render(this.scene, this.cam); R.setRenderTarget(null); R.autoClear = a; }
  #out(t) { if (!this.plain) this.lens.look(t.texture, t.width, t.height); this.lens.uniforms.uLens.value.set(...(this.plain ? [0, 0, 0] : LENS_ON)); this.show.uniforms.t.value = t.texture; this.#pass(this.show, null); }
  /** The past no longer counts: another place, another time of day at once, the view from above. */
  forget() { this.valid = false; }
  /** how far the picture moves at most, in pixels: the middle and four points half way to the corners, some metres away */
  #speed(now, c, far, w, h) { const P = c.projectionMatrix.elements, p = this.a ||= new THREE.Vector4(), q = this.b ||= new THREE.Vector4(); let most = 0; for (const [x, y] of [[0, 0], [.5, .5], [-.5, .5], [.5, -.5], [-.5, -.5]]) { p.set(x * far / P[0], y * far / P[5], -far, 1).applyMatrix4(c.matrixWorld); q.copy(p).applyMatrix4(this.before); p.applyMatrix4(now); most = Math.max(most, Math.hypot((p.x / p.w - q.x / q.w) * w, (p.y / p.w - q.y / q.w) * h) / 2); } return most; }
  /** draw(jx, jy, target) draws the scene shifted by a part of a pixel; camera without shift */
  walk(draw, camera, alive = 0, { P = camera.projectionMatrix, far = 4, plain = false, ease = 0, light = 0, scale = 1 } = {}) { // alive: 1 while a door, a lift or the daylight moves; P: the projection with the cut through the walls; plain: no glow, seen from above; ease: 1 when the shadows were just drawn anew, they come in slowly
    const { width: w, height: h } = this.R.domElement, u = this.join.uniforms, now = new THREE.Matrix4().multiplyMatrices(P, camera.matrixWorldInverse), T = this.tune, v = this.valid ? this.#speed(now, camera, far, w, h) : 0, go = Math.max(alive, Math.min(v / 1.5, 1)), L = go > .5 ? T.seq : STEPS, q = 1 + (T.low - 1) * go, [x, y] = L[this.n++ % L.length].map(a => a * q);     if (this.one.width !== w || this.one.height !== h) this.one.setSize(w, h); const to = this.two[1 - this.i]; if (to.width !== w || to.height !== h) to.setSize(w, h);
    const pw = Math.max(1, Math.round(w * scale)), ph = Math.max(1, Math.round(h * scale)); this.one.viewport.set(0, 0, pw, ph); u.part.value.set(pw, ph); u.full.value.set(w, h); u.fine.value = Math.min((1 - scale) / .1, 1);   // scale: how finely the office is drawn (pace.js); the surfaces keep their size, only a part of the first one is used
    const d = U.uDither.value; U.uDither.value = 0; draw(x, y, this.one); U.uDither.value = d;
    u.past.value = this.mixed ? this.mix.texture : this.two[this.i].textures[0]; this.mixed = false;   // what was on the screen last is the past of the next picture
     u.facts.value = this.two[this.i].textures[1]; u.alive.value = alive; u.ease.value = ease; u.light.value = light; u.back.value.copy(now).invert(); const E = u.back.value.elements; u.row.value.set(E[3], E[7], E[11], E[15]); u.back.value.premultiply(this.before); u.jit.value.set(x, y); const V = this.valid ? this.#speed(now, camera, 1, w, h) : 0, W = Math.max(0, Math.min((V - .05) / .45, 1)); u.walks.value = W * W * (3 - 2 * W); u.keep.value = this.valid ? 1 : 0; this.#pass(this.join, to); this.i = 1 - this.i; this.before.copy(now); this.valid = true; this.plain = plain; this.#out(to);
  }
  /** At rest: the finer picture t comes in slowly, k = 0 … 1 */
  rest(t, k) { const to = this.mix, { width: w, height: h } = this.R.domElement; if (to.width !== w || to.height !== h) to.setSize(w, h); const u = this.blend.uniforms; u.a.value = this.two[this.i].textures[0]; u.b.value = t; u.k.value = this.valid ? k : 1; this.#pass(this.blend, to); this.mixed = true; this.#out(to); }
}

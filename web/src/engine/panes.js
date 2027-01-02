// Real mirror images for glass fronts and toilet mirrors. A reflection picture taken in the middle of a room cannot show a chair in the right place on a pane half a metre beside it,
// so the most prominent panes get a picture of their own: the scene seen from behind the glass, only as large as the pane is on the screen.
// The same panes get it walking and standing. A pane brings its image along when it comes into view and keeps it until it leaves: a reflection that comes and goes is seen as flicker.
// A plane = all panes that stand in one line, { n: [x, z], d, a, b (range along the line), y0, y1, silver, outside }. Door leaves are planes of their own (mover = its number), used only while the door rests.
import * as THREE from 'three';
import { U, PANES } from './shared.js';

const P = [], E = new THREE.Matrix4(), v4 = (...a) => new THREE.Vector4(...a);
const LEAST = .0012, MORE = 2.5, YOUNG = 8, CAP = [238, 1.14e6], BACK = [8, 8e4], GUESS = [20, 9e4], SLIM = .045, ramp = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };   // below LEAST nobody sees the image; limits of a picture: 250 commands, 1.2 million triangles; SLIM: edges of glass (12 mm), jars and cups are no panes
const reflectance = c => .08 + .92 * (1 - c) ** 5;

export function panePlanes(meshes) {
  const lines = [], A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
  for (const m of meshes) {
    const { position, rm, slot } = m.geometry.attributes, index = m.geometry.index;
    for (let i = 0; i < index.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map(k => index.getX(i + k)); A.fromBufferAttribute(position, a).applyMatrix4(m.matrixWorld); B.fromBufferAttribute(position, b).applyMatrix4(m.matrixWorld); C.fromBufferAttribute(position, c).applyMatrix4(m.matrixWorld);
      N.crossVectors(B.clone().sub(A), C.clone().sub(A)); if (N.length() < .02 || N.length() < SLIM * Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A))) continue; N.normalize(); if (Math.abs(N.y) > .02) continue; if (N.x < -.7 || (N.x < .7 && N.z < 0)) N.negate();
      const d = N.x * A.x + N.z * A.z, mover = Math.floor(slot.getX(a) / 64 + 1e-3) - 1, code = Math.round(rm.getX(a) * (rm.normalized ? 255 : 1)); let g = lines.find(l => l.n[0] * N.x + l.n[1] * N.z > .9995 && Math.abs(l.d - d) < .03 && l.silver === (code === 3) && l.mover === mover); if (!g) lines.push(g = { n: [N.x, N.z], d, silver: code === 3, mover, parts: [] });
      const s = [A, B, C].map(p => p.z * g.n[0] - p.x * g.n[1]), y = [A.y, B.y, C.y]; g.parts.push([Math.min(...s), Math.max(...s), Math.min(...y), Math.max(...y), code]);
    }
  }
  return lines.flatMap(({ n, d, silver, mover, parts }) => { // pieces less than 1.2 m apart share a picture
    const out = []; parts.sort((a, b) => a[0] - b[0]);
    for (const [a, b, y0, y1, code] of parts) { const l = out.at(-1); if (l && a < l.b + 1.2) { l.b = Math.max(l.b, b); l.y0 = Math.min(l.y0, y0); l.y1 = Math.max(l.y1, y1); l.outside &&= code === 2; } else out.push({ n, d, silver, mover, a, b, y0, y1, outside: code === 2, rests: true }); }
    for (const p of out) if (mover >= 0) p.ends = [p.a, p.b].map(s => [n[0] * d - n[1] * s, n[1] * d + n[0] * s]);   // in the shut place
    return out;
  });
}

export class PaneMirrors {
  constructor(planes, layer, coarse = layer) { // coarse: layer with the simple copy of the office, enough for the faint image in clear glass
    this.planes = planes; this.layer = layer; this.coarse = coarse; this.camera = new THREE.PerspectiveCamera(); this.camera.matrixAutoUpdate = this.camera.matrixWorldAutoUpdate = false; this.camera.layers.set(layer); this.size = new THREE.Vector2();
    this.slots = Array.from({ length: PANES }, (_, i) => ({ i, plane: null, own: 0, hold: 0, out: false, cost: GUESS, drawn: false, weight: 0, side: 1, target: null })); this.dark = 0; this.turn = 0; this.limits = { cap: CAP, back: BACK, guess: GUESS, more: MORE };   // dark: 0 day .. 1 night, windows mirror only at night
  }
  #at(p, s, y) { return new THREE.Vector3(p.n[0] * p.d - p.n[1] * s, y, p.n[1] * p.d + p.n[0] * s); }
  /** Door leaf number i stands at this matrix, at rest or still moving */
  moved(i, matrix, rests) {
    const e = matrix.elements;
    for (const p of this.planes) if (p.mover === i) { const [[ax, az], [bx, bz]] = p.ends.map(([x, z]) => [e[0] * x + e[8] * z + e[12], e[2] * x + e[10] * z + e[14]]), l = Math.hypot(bx - ax, bz - az), n = [(bz - az) / l, (ax - bx) / l]; Object.assign(p, { n, d: n[0] * ax + n[1] * az, a: az * n[0] - ax * n[1], b: bz * n[0] - bx * n[1], rests }); }
  }
  /** The planes with the most mirrored light in this view, best first. vis must have looked along this camera. */
  choose(camera, vis) {
    const e = camera.matrixWorld.elements, x = e[12], y = e[13], z = e[14], found = []; E.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); const m = E.elements;
    for (const p of this.planes) {
      if (!p.rests) continue; const h = Math.abs(p.n[0] * x + p.n[1] * z - p.d); if (h < .03) continue; let sum = 0; const k = Math.min(24, Math.max(2, Math.ceil((p.b - p.a) / .5))), ds = (p.b - p.a) / k, dy = (p.y1 - p.y0) / 3;
      for (let i = 0; i < k; i++) {
        let part = 0; const s = p.a + ds * (i + .5); P[0] = p.n[0] * p.d - p.n[1] * s; P[2] = p.n[1] * p.d + p.n[0] * s;
        for (let j = 0; j < 3; j++) { P[1] = p.y0 + dy * (j + .5); const w = m[3] * P[0] + m[7] * P[1] + m[11] * P[2] + m[15]; if (w < .05 || Math.abs(m[0] * P[0] + m[4] * P[1] + m[8] * P[2] + m[12]) > w * 1.1 || Math.abs(m[1] * P[0] + m[5] * P[1] + m[9] * P[2] + m[13]) > w * 1.1) continue; const r2 = (P[0] - x) ** 2 + (P[1] - y) ** 2 + (P[2] - z) ** 2, c = h / Math.sqrt(r2); part += (p.silver ? .9 : reflectance(c)) * c * ds * dy / Math.max(r2, .05); }
        if (part) { const q = Math.abs(p.n[1]) * ds / 2 + .01, r = Math.abs(p.n[0]) * ds / 2 + .01; if (vis.sees([P[0] - q, P[2] - r, P[0] + q, P[2] + r])) sum += part; }
      }
      if (p.outside) sum *= .12 + .88 * this.dark; if (sum > LEAST) found.push([sum, p]);
    }
    return found.sort((a, b) => b[1].silver - a[1].silver || b[0] - a[0]);
  }
  /** Which panes get a picture of their own, and how strongly it shows: own x hold. `own` follows from the size of the pane in the view alone and is nothing where a pane enters or leaves the list. `hold` is 1 from the
   * first sight on; only a lack of room moves it, slowly. Room: one place for each image, and the limits of a picture (spent: commands and triangles of the view itself, without the images). What has the least light goes
   * first; who waits comes only when there is clear room (BACK) or in place of one that is much smaller (MORE), so that nothing goes to and fro. Gives true while a strength is on its way. */
  aim(camera, vis, dt, most = PANES, spent = null) {
    const list = this.choose(camera, vis), L = this.limits, T = ++this.turn, slots = this.slots.slice(0, most), light = new Map(list.map(([sum, p]) => [p, p.silver ? sum * 50 : sum])), own = p => p.silver ? 1 : ramp((light.get(p) / LEAST - 1) / 2);
    for (const p of light.keys()) { if (p.seen !== T - 1) p.since = T; p.seen = T; } for (const p of this.planes) if (!p.rests) p.seen = T;   // a moving door leaf is in view all the time: its image fades
    const free = s => { Object.assign(s, { plane: null, hold: 0, out: false, own: 0 }); return true; }, go = s => { s.out = true; return (dt > 1 || s.own * s.hold * (light.get(s.plane) || 0) <= LEAST * 2) && free(s); };   // at once where nobody can see it
    for (const s of slots) if (s.plane) { const p = s.plane; if (light.has(p)) s.own = own(p); else if (p.rests || !s.hold) { free(s); continue; } else s.out = true; if (s.out && !s.hold) free(s); }
    const room = (cost, gone, back) => !spent || [0, 1].every(k => slots.reduce((n, s) => n + (s.plane && !gone.includes(s) ? s.cost[k] : 0), spent[k] + cost[k]) <= L.cap[k] - back * L.back[k]), stay = () => slots.filter(s => s.plane && !s.out).sort((a, b) => light.get(a.plane) - light.get(b.plane));
    for (let l = stay(); l.length && !room([0, 0], slots.filter(s => s.out), 0); l = stay()) go(l[0]);
    for (const p of light.keys()) {
      if (own(p) < .02 || slots.some(s => s.plane === p)) continue; const cost = p.cost || L.guess, small = stay().filter(s => light.get(s.plane) * L.more < light.get(p)), gone = slots.filter(s => s.out), fits = () => slots.some(s => !s.plane || gone.includes(s)) && room(cost, gone, 1);
      const put = []; while (!fits() && small.length) { const s = small.shift(); gone.push(s); put.push(s); } if (!fits()) continue; put.forEach(go);
      const s = slots.find(s => !s.plane); if (s && room(cost, [], 1)) Object.assign(s, { plane: p, own: own(p), out: false, cost, hold: dt > 1 || T - p.since <= YOUNG || own(p) * light.get(p) <= LEAST * 2 ? 1 : 0 });
    }
    let moving = false; for (const s of this.slots) { const to = s.plane && !s.out ? 1 : 0; if (s.plane) s.hold = Math.min(1, Math.max(0, s.hold + (s.out ? -3 : .8) * dt)); if (s.plane && s.hold !== to) moving = true; s.weight = s.plane ? s.own * s.hold : 0; this.#tell(s); }
    return moving;
  }
  off() { for (const s of this.slots) { Object.assign(s, { plane: null, hold: 0, out: false, own: 0, weight: 0, drawn: false }); this.#tell(s); } }
  #tell(s) { const q = U.uPanePlane.value[s.i]; if (s.plane) q.set(s.plane.n[0], s.plane.n[1], s.plane.d, s.weight); else q.w = 0; }
  /** see(camera, side): the engine shows what stands on the visitor's side and can be seen from behind the glass */
  draw(s, renderer, scene, camera, scale, see) {
    s.drawn = false; const p = s.plane, W = camera.matrixWorld, e = W.elements, side = Math.sign(p.n[0] * e[12] + p.n[1] * e[14] - p.d) || 1, [nx, nz] = p.n, c = this.camera, M = c.projectionMatrix, f = M.elements;
    // the part of the picture that the pane covers
    E.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); let q = [[p.a, p.y0], [p.b, p.y0], [p.b, p.y1], [p.a, p.y1]].map(([a, y]) => v4(...this.#at(p, a, y), 1).applyMatrix4(E)), near = .02;
    q = q.flatMap((a, i) => { const b = q[(i + 1) % 4], o = a.w > near ? [a] : []; if ((a.w > near) !== (b.w > near)) o.push(a.clone().lerp(b, (near - a.w) / (b.w - a.w))); return o; }); if (!q.length) return false;
    const box = [Math.min(...q.map(t => t.x / t.w)), Math.min(...q.map(t => t.y / t.w)), Math.max(...q.map(t => t.x / t.w)), Math.max(...q.map(t => t.y / t.w))].map(t => Math.min(1, Math.max(-1, t))); if (box[2] - box[0] < .004 || box[3] - box[1] < .004) return false;
    renderer.getDrawingBufferSize(this.size); if (scale === 1) box.forEach((v, i) => { const z = i % 2 ? this.size.y : this.size.x; box[i] = (i < 2 ? Math.floor : Math.ceil)((v + 1) / 2 * z) / z * 2 - 1; });   // one point of the mirror image = one point of the screen
    const w = Math.max(16, Math.ceil((box[2] - box[0]) / 2 * this.size.x * scale - 1e-3)), h = Math.max(16, Math.ceil((box[3] - box[1]) / 2 * this.size.y * scale - 1e-3)), W1 = Math.ceil(w / 128) * 128, H1 = Math.ceil(h / 128) * 128;
    if (!s.target) s.target = new THREE.WebGLRenderTarget(W1, H1, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); else if (s.target.width < w || s.target.height < h) s.target.setSize(Math.max(W1, s.target.width), Math.max(H1, s.target.height));
    s.target.viewport.set(0, 0, w, h); s.target.scissor.set(0, 0, w, h); s.target.scissorTest = true;
    // camera reflected at the pane, then turned over in x: keeps the winding of the triangles
    c.matrixWorld.set(1 - 2 * nx * nx, 0, -2 * nx * nz, 2 * nx * p.d, 0, 1, 0, 0, -2 * nx * nz, 0, 1 - 2 * nz * nz, 2 * nz * p.d, 0, 0, 0, 1).multiply(W).multiply(E.makeScale(-1, 1, 1)); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.matrixWorld.decompose(c.position, c.quaternion, c.scale);
    M.copy(camera.projectionMatrix); f[8] *= -1; const x0 = -box[2], x1 = -box[0], sx = 2 / (x1 - x0), sy = 2 / (box[3] - box[1]); M.premultiply(E.set(sx, 0, 0, -sx * (x0 + x1) / 2, 0, sy, 0, -sy * (box[1] + box[3]) / 2, 0, 0, 1, 0, 0, 0, 0, 1));
    c.projectionMatrixInverse.copy(M).invert(); Object.assign(c, { fov: camera.fov, aspect: camera.aspect, near: camera.near, far: camera.far }); see(c, { n: p.n, d: p.d, side, silver: p.silver }); c.layers.set(p.silver ? this.layer : this.coarse);
    const kx = w / s.target.width / 2, ky = h / s.target.height / 2; U.uPaneMatrix.value[s.i].set(kx, 0, 0, kx, 0, ky, 0, ky, 0, 0, .5, .5, 0, 0, 0, 1).multiply(M).multiply(c.matrixWorldInverse); U.uPaneEnd.value[s.i].set(2 * kx, 2 * ky);
    // near plane = 4 mm in front of the pane (Lengyel, oblique near plane)
    const k = new THREE.Plane(new THREE.Vector3(nx * side, 0, nz * side), -(p.d * side + .004)).applyMatrix4(c.matrixWorldInverse), o = v4(k.normal.x, k.normal.y, k.normal.z, k.constant), r = v4((Math.sign(o.x) + f[8]) / f[0], (Math.sign(o.y) + f[9]) / f[5], -1, (1 + f[10]) / f[14]); o.multiplyScalar(2 / o.dot(r)); f[2] = o.x; f[6] = o.y; f[10] = o.z + 1; f[14] = o.w; c.projectionMatrixInverse.copy(M).invert();
    const old = renderer.getRenderTarget(), view = U.uView.value; U.uView.value = -1; renderer.setRenderTarget(s.target); renderer.render(scene, c); renderer.setRenderTarget(old); U.uView.value = view;
    U.uPane.value[s.i] = s.target.texture; s.side = side; s.drawn = true; return true;
  }
  dispose() { for (const s of this.slots) s.target?.dispose(); }
}

/** GLSL: vec3 paneLook(point, normal, other) gives the mirror image where there is one, else `other` */
export const PANE = /* glsl */`
uniform sampler2D uPane[${PANES}]; uniform mat4 uPaneMatrix[${PANES}]; uniform vec4 uPanePlane[${PANES}]; uniform vec2 uPaneEnd[${PANES}];
vec3 paneSoft(sampler2D m, vec2 t, vec2 end) { vec2 o = 1. / vec2(textureSize(m, 0)), a = o * .5, b = end - a, x = vec2(o.x * .5, 0.), y = vec2(0., o.y * .6); return .25 * (texture2D(m, clamp(t - x - y, a, b)).rgb + texture2D(m, clamp(t + x - y, a, b)).rgb + texture2D(m, clamp(t - x + y, a, b)).rgb + texture2D(m, clamp(t + x + y, a, b)).rgb); }   // thin lamps would break into dashes
vec3 paneLook(vec3 p, vec3 n, vec3 c) {
  vec4 q, s; vec2 t; vec3 e = p - cameraPosition;   // looked up where the line of sight meets the exact plane: corners are stored in steps of 1 to 2 mm, which bends the image at flat angles
  ${Array.from({ length: PANES }, (_, k) => `q = uPanePlane[${k}]; if (q.w > 0. && abs(p.x * q.x + p.z * q.y - q.z) < .03 && abs(n.x * q.x + n.z * q.y) > .99) { s = uPaneMatrix[${k}] * vec4(cameraPosition + e * ((q.z - dot(q.xy, cameraPosition.xz)) / dot(q.xy, e.xz)), 1.); t = s.xy / s.w; if (min(t.x, t.y) >= 0. && t.x <= uPaneEnd[${k}].x && t.y <= uPaneEnd[${k}].y) c = mix(c, paneSoft(uPane[${k}], t, uPaneEnd[${k}]), q.w); }`).join('\n  ')}
  return c;
}`;

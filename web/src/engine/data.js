// Reads the files written by tools/export_web.py (web/FORMAT.md): packed arrays, pictures, pieces.
import * as THREE from 'three';

const KIND = { pos: [Uint16Array, 4], nor: [Int16Array, 2], uv: [Uint16Array, 2], tint: [Uint8Array, 4], rm: [Uint8Array, 4], uv1: [Uint16Array, 2], day: [Uint32Array, 1], lamps: [Uint32Array, 1], day1: [Uint32Array, 1], lamps1: [Uint32Array, 1], pid: [Uint32Array, 1] };

export async function unpack(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const b = new Uint8Array(await r.arrayBuffer()); if (b[0] !== 31 || b[1] !== 139) return b;                                 // a server that unpacks by itself
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
// Every number is stored as the difference to the one before, all low bytes first: that packs best.
function read(b, at, n, [Type, comps]) {
  const size = Type.BYTES_PER_ELEMENT, out = new Type(n * comps);
  for (let c = 0; c < comps; c++) {
    const p = at + c * size * n; let s = 0;
    if (size === 1) for (let i = 0, k = c; i < n; i++, k += comps) out[k] = s = s + b[p + i] & 255;
    else if (size === 2) for (let i = 0, k = c; i < n; i++, k += comps) out[k] = s = s + (b[p + i] | b[p + n + i] << 8) & 65535;
    else for (let i = 0, k = c; i < n; i++, k += comps) out[k] = s = s + (b[p + i] | b[p + n + i] << 8 | b[p + 2 * n + i] << 16 | b[p + 3 * n + i] << 24) | 0;
  }
  return out;
}
const sphere = (box, at, step) => { const a = new THREE.Vector3(...box.slice(0, 3)), b = new THREE.Vector3(...box.slice(3)), s = new THREE.Sphere(a.clone().add(b).multiplyScalar(.5), a.distanceTo(b) / 2); s.center.sub(new THREE.Vector3(...at)).divideScalar(step); s.radius /= step; return s; };

/** c = one entry of `chunks` or a part of a model; b = unpacked file; at, step = grid of its positions. */
export function geometry(b, c, at, step) {
  const g = new THREE.BufferGeometry(), a = {}; for (const k in KIND) if (k in c.at) a[k] = read(b, c.at[k], c.v, KIND[k]);
  const ib = new THREE.InterleavedBuffer(a.pos, 4); g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('slot', new THREE.InterleavedBufferAttribute(ib, 1, 3));
  g.setAttribute('nor', new THREE.BufferAttribute(a.nor, 2, true));
  if (a.uv) { const u = new Float32Array(a.uv.length), r = c.uv || [1, 1]; for (let i = 0; i < u.length; i++) u[i] = a.uv[i] / 65535 * r[i & 1]; g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
  if (a.tint) g.setAttribute('tint', new THREE.BufferAttribute(a.tint, 4, true)); if (a.rm) g.setAttribute('rm', new THREE.BufferAttribute(a.rm, 4)); if (a.uv1) g.setAttribute('uvLight', new THREE.BufferAttribute(a.uv1, 2, true));
  for (const k of ['day', 'lamps', 'day1', 'lamps1', 'pid']) if (a[k]) { const t = new THREE.BufferAttribute(a[k], 1); t.gpuType = THREE.IntType; g.setAttribute(k, t); }
  g.setIndex(new THREE.BufferAttribute(read(b, c.at.index, c.i, [c.wide ? Uint32Array : Uint16Array, 1]), 1));
  if (c.box) g.boundingSphere = sphere(c.box, at, step); return g;
}

/** Pieces with the same surface as one drawing command. Gives the geometry and where the index of every piece begins. */
export function joined(parts) {
  const g = new THREE.BufferGeometry(), count = parts.map(p => p.attributes.position.count), V = count.reduce((a, b) => a + b, 0), I = parts.reduce((a, p) => a + p.index.count, 0);
  const all = (arrays, size) => { const out = new arrays[0].constructor(V * size); let o = 0; for (const a of arrays) { out.set(a, o); o += a.length; } return out; };
  const ib = new THREE.InterleavedBuffer(all(parts.map(p => p.attributes.position.data.array), 4), 4); g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('slot', new THREE.InterleavedBufferAttribute(ib, 1, 3));
  for (const k in parts[0].attributes) if (k !== 'position' && k !== 'slot') { const a = parts[0].attributes[k], b = new THREE.BufferAttribute(all(parts.map(p => p.attributes[k].array), a.itemSize), a.itemSize, a.normalized); b.gpuType = a.gpuType; g.setAttribute(k, b); }
  const index = new (V > 65535 ? Uint32Array : Uint16Array)(I), first = []; let i = 0, v = 0; parts.forEach((p, n) => { first.push(i); const a = p.index.array; for (let k = 0; k < a.length; k++) index[i++] = a[k] + v; v += count[n]; });
  g.setIndex(new THREE.BufferAttribute(index, 1)); return { geometry: g, first };
}

/** Sorts the triangles of a piece into fields of `cell` metres, so that only the fields in view are drawn. from, count = its part of the index. Gives [{ range, rect }]; rect = the room in the plan that the triangles of a field take up. */
export function fields(g, from, count, at, step, cell) {
  const P = g.attributes.position, I = g.index.array, by = new Map();
  for (let i = from; i < from + count; i += 3) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let k = 0; k < 3; k++) { const x = P.getX(I[i + k]) * step + at[0], z = P.getZ(I[i + k]) * step + at[2]; if (x < a) a = x; if (x > c) c = x; if (z < b) b = z; if (z > d) d = z; }
    const key = Math.floor((a + c) / 2 / cell) * 1e3 + Math.floor((b + d) / 2 / cell); let f = by.get(key); if (!f) by.set(key, f = { list: [], rect: [1e9, 1e9, -1e9, -1e9] }); f.list.push(I[i], I[i + 1], I[i + 2]); const r = f.rect; if (a < r[0]) r[0] = a; if (b < r[1]) r[1] = b; if (c > r[2]) r[2] = c; if (d > r[3]) r[3] = d;
  }
  let o = from; return [...by.values()].map(({ list, rect }) => { I.set(list, o); o += list.length; return { range: [o - list.length, list.length], rect }; });
}

const TYPES = { avif: 'image/avif', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' };
export async function picture(url, { srgb = false, half = false, repeat = true, anisotropy = 8 } = {}) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); const buf = await r.arrayBuffer(), o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }, blob = new Blob([buf], { type: TYPES[url.split('.').pop()] });
  let im = await createImageBitmap(blob, o); if (half && im.width > 512) { const s = await createImageBitmap(im, { ...o, resizeWidth: im.width / 2, resizeHeight: im.height / 2, resizeQuality: 'high' }); im.close(); im = s; }
  const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = anisotropy; t.needsUpdate = true;
  t.onUpdate = () => { im.close(); t.onUpdate = null; }; return t;
}

/** Light of all chairs. One byte each per light point: root of its share of the brightest point of that chair, red and blue as their share of the brightness in 64ths -> shared-exponent colours, layer 0 daylight, layer 1 lamps. */
export function seatLight(b, { n, w, h, first, day, lamps }) {
  const out = new Uint32Array(w * h * 2), f = new Float32Array(1), bits = new Uint32Array(f.buffer);
  [day, lamps].forEach(({ at, top }, l) => {
    const [Y, R, B] = at.map(p => read(b, p, n, [Uint8Array, 1])); let s = 0;
    for (let i = 0; i < n; i++) {
      while (i >= first[s + 1]) s++;
      const y = (Y[i] / 255) ** 2 * top[s], r = y * R[i] / 64, u = y * B[i] / 64, g = Math.max((y - .2126 * r - .0722 * u) / .7152, 0), m = Math.max(r, g, u); if (m < 1e-6) continue;
      f[0] = m; let e = Math.max((bits[0] >>> 23) - 127, -16) + 1, k = 2 ** (9 - e); if (Math.round(m * k) > 511) { e++; k /= 2; }
      out[l * w * h + i] = ((e + 15) << 27 | Math.round(u * k) << 18 | Math.round(g * k) << 9 | Math.round(r * k)) >>> 0;
    }
  });
  const t = new THREE.DataArrayTexture(out, w, h, 2); t.format = THREE.RGBFormat; t.type = THREE.UnsignedInt5999Type; t.internalFormat = 'RGB9_E5'; t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}

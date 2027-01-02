// How bright the eye takes a place: the value of every room, blurred over the floor. It hangs on the place alone and not on the time that has passed, so nothing grows brighter or darker while
// the visitor stands still, and after a jump into another room the light is right at once.
const T = 13, W = Array.from({ length: 2 * T + 1 }, (_, k) => (1 - ((k - T) / (T + 1)) ** 2) ** 2);   // soft kernel, 1.4 m to each side on cells of 100 mm

export class Eye {
  /** g: room of each cell (-1 none), nx by nz cells of 1 / per metres from x0, z0; rooms: [{ ev: { day, sunset, night } }] */
  constructor(g, nx, nz, x0, z0, per, rooms) { Object.assign(this, { g, nx, nz, x0, z0, per, rooms, maps: {} }); }
  #map(name) {
    const { g, nx, nz, rooms } = this, has = Float32Array.from(g, r => r < 0 ? 0 : 1), sum = Float32Array.from(g, r => r < 0 ? 0 : rooms[r].ev[name]);
    const blur = (a, n, m, go, on) => { const o = new Float32Array(a.length); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { let s = 0; for (let k = -T; k <= T; k++) if (i + k >= 0 && i + k < n) s += W[k + T] * a[j * on + (i + k) * go]; o[j * on + i * go] = s; } return o; };
    const both = a => blur(blur(a, nx, nz, 1, nx), nz, nx, nx, 1), s = both(sum), w = both(has), mean = sum.reduce((p, q) => p + q, 0) / has.reduce((p, q) => p + q, 0); return s.map((v, i) => w[i] > 1e-4 ? v / w[i] : mean);
  }
  at(name, x, z) {
    const m = this.maps[name] ??= this.#map(name), { nx, nz } = this, to = (v, n) => Math.min(Math.max(v * this.per - .5, 0), n - 1.001), u = to(x - this.x0, nx), v = to(z - this.z0, nz), i = Math.floor(u), j = Math.floor(v), f = u - i, h = v - j, k = j * nx + i;
    return (m[k] * (1 - f) + m[k + 1] * f) * (1 - h) + (m[k + nx] * (1 - f) + m[k + nx + 1] * f) * h;
  }
}

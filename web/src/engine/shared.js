// Values and shader parts that all materials share. Change a value once per picture, everything follows.
import * as THREE from 'three';

const V3 = (...v) => ({ value: new THREE.Vector3(...v) }), one = v => ({ value: v });
export const PANES = 7, slots = make => Array.from({ length: PANES }, make);   // how many panes can have a mirror image of their own (panes.js)
export const U = {
  uDay: V3(1, 1, 1), uLamps: V3(.75, .75, .75), uGlow: one(1),                       // strength of the two bakes, of glowing faces and screens
  uExposure: one(2), uView: one(1), uDither: one(1), uLut: one(null),                  // uView 1: picture for the screen, 0: linear light (reflections)
  uRooms: one(null), uRoomPos: one([]), uRoomMin: one([]), uRoomMax: one([]),          // reflection pictures, one layer per room
  uMovers: one(null), uSeatLight: one(null), uGrow: one(1),
  uSunMap: one(null), uSunMatrix: one(new THREE.Matrix4()), uSunDir: V3(0, 1, 0), uSunLight: V3(0, 0, 0),       // the direct sun (sun.js)
  uPane: one(slots(() => null)), uPaneMatrix: one(slots(() => new THREE.Matrix4())), uPanePlane: one(slots(() => new THREE.Vector4())), uPaneEnd: one(slots(() => new THREE.Vector2(1, 1))),   // mirror images of panes (panes.js)
  uSkyA: one(null), uSkyB: one(null), uSkyGain: { value: new THREE.Vector2(1, 1) }, uSkyMix: one(0), uWindow: one(1), uPaper: { value: new THREE.Vector4(0, 0, 0, 0) },
};
/** Draw something as linear light, without exposure, view table and dither. */
export function linear(draw) { const v = U.uView.value; U.uView.value = 0; try { return draw(); } finally { U.uView.value = v; } }

/** View table made by tools/view_table.py from Blender's own "AgX - Medium High Contrast". */
export function viewTable(buffer) {
  const src = new Uint32Array(buffer), n = Math.round(Math.cbrt(src.length)), half = Uint16Array.from({ length: 1024 }, (_, i) => THREE.DataUtils.toHalfFloat(i / 1023)), a = new Uint16Array(src.length * 4);
  if (n ** 3 !== src.length) throw new Error('view.bin has a wrong size');
  for (let i = 0, k = 0; i < src.length; i++) { const v = src[i]; a[k++] = half[v & 1023]; a[k++] = half[v >>> 10 & 1023]; a[k++] = half[v >>> 20 & 1023]; a[k++] = 15360; }
  const t = new THREE.Data3DTexture(a, n, n, n); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 8; t.needsUpdate = true; U.uLut.value = t; return t;
}

// vec3(.95, 1., 1.08) is the white balance of the camera, set a little cooler than the room, as for a photograph.
// The table runs over log2 of linear FilmLight E-Gamut, 2^-12 to 2^5, and holds display light ^ (1 / 2.4). Dither: triangular noise of one step, hides bands on walls.
export const VIEW = /* glsl */`
uniform highp sampler3D uLut; uniform float uExposure, uView, uDither;
vec3 toView(vec3 c) {
  const mat3 M = mat3(.5593711, .0762207, .0655267, .3047833, .7879718, .1645468, .1358456, .1358075, .7699265);
  vec3 x = clamp((log2(max(M * (c * vec3(.95, 1., 1.08)) * uExposure + .0048, vec3(1e-10))) + 12.) / 17., 0., 1.); float n = float(textureSize(uLut, 0).x);
  vec3 p = textureLod(uLut, (x * (n - 1.) + .5) / n, 0.).rgb; return mix(1.055 * p - .055, 12.92 * pow(p, vec3(2.4)), vec3(lessThan(p, vec3(.0904))));
}
vec3 noise() {
  vec3 h = fract(vec3(gl_FragCoord.xyx) * .1031); h += dot(h, h.yzx + 33.33); vec3 a = fract((h.xxy + h.yzz) * h.zyx);
  h = fract(vec3(gl_FragCoord.yxy + 71.7) * .0973); h += dot(h, h.yzx + 19.19); return (a + fract((h.xxy + h.yzz) * h.zyx) - 1.) * uDither / 255.;
}
vec3 finish(vec3 c) { return uView < .5 ? min(c, vec3(uView < -.5 ? 1.5 : 400.)) : toView(c) + noise(); }
`;

// Reflection pictures: octahedral maps with one texel border, one layer per room, mips = roughness.
export const ROOMS = /* glsl */`
uniform highp sampler2DArray uRooms; uniform vec3 uRoomPos[ROOM_COUNT], uRoomMin[ROOM_COUNT], uRoomMax[ROOM_COUNT];
const float MAX_LOD = float(ROOM_LEVELS - 1);
vec2 octa(vec3 d) { d /= abs(d.x) + abs(d.y) + abs(d.z); return d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1.); }
vec3 roomTexel(vec2 e, float l, int r) { float s = float(textureSize(uRooms, int(l)).x); return textureLod(uRooms, vec3(((e * .5 + .5) * (s - 2.) + 1.) / s, float(r)), l).rgb; }
vec3 roomLook(vec3 d, float lod, int r) { vec2 e = octa(d); lod = clamp(lod, 0., MAX_LOD); float l = floor(lod), f = lod - l; vec3 a = roomTexel(e, l, r); return f < .01 ? a : mix(a, roomTexel(e, l + 1., r), f); }
vec3 roomLight(vec3 n, int r) { return roomTexel(octa(n), MAX_LOD, r); }                       // light / pi that a surface with this normal gets in the middle of the room
// from the probe to the point where the ray leaves the room box; near walls are seen sharper
vec3 roomBox(vec3 p, vec3 d, int r, float rough, out float local) {
  vec3 a = uRoomMin[r], b = uRoomMax[r]; p = clamp(p, a + 1e-3, b - 1e-3);
  vec3 i = 1. / (d + vec3(equal(d, vec3(0.))) * 1e-6), t = max((a - p) * i, (b - p) * i); float way = min(min(t.x, t.y), t.z); vec3 v = p + d * way - uRoomPos[r];
  local = mix(clamp(rough * sqrt(way / max(length(v), 1e-3)), 0., rough), rough, rough); return v;
}
float roughLod(float r) { return MAX_LOD * r * (2. - r); }
float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float top(vec3 c) { return max(c.r, max(c.g, c.b)); }
`;

// The world outside the windows (tools/outside.py, tools/outside_mix.py): one picture per time of day, seen from the middle of the house, in two parts that stand at their true distance, so that
// near and far move against each other when one walks. Near: the ground 8 m below the floor and the front row of trees, a wall 17.7 m from the facade. Far: the town on a cylinder of 95 m, the sky above.
// Its level on the screen does not depend on the exposure of the room, like a photographer's blended picture.
export const OUTSIDE = { middle: [8.7, 1.6, 12], wall: [26.4, 29.7], ground: -9.6, far: 95, top: 150 };
const num = v => Number(v).toFixed(4), { middle: M, wall: B } = OUTSIDE;
export const SKY = /* glsl */`
uniform sampler2D uSkyA, uSkyB; uniform vec2 uSkyGain; uniform float uSkyMix; uniform vec4 uPaper;
// Rows of the picture, counted as if it were 8192 wide (1303.8 to the radian): 0-1112 far (above 34.1 degrees only every sixth row), 1112-2480 near from 14 degrees down, with what stands there in alpha.
vec2 farAt(vec3 h) { float r = (1.5707963 - atan(h.y, length(h.xz))) * 1303.797; return vec2(atan(h.z, h.x) * .15915494 + .5, clamp(r < 1272. ? r / 6. : r - 1060., 4., 1106.) / 2480.); }
vec2 nearAt(vec3 h) { float e = atan(h.y, length(h.xz)); return vec2(atan(h.z, h.x) * .15915494 + .5, clamp(1112. + (.2443461 - e) * 1303.797, 1124., 2472.) / 2480.); }
vec3 nearHit(vec3 o, vec3 d) { vec2 g = d.xz + (1. - abs(sign(d.xz))) * 1e-6, k = (sign(g) * vec2(${num(B[0])}, ${num(B[1])}) - o.xz) / g; float t = min(k.x, k.y); if (d.y < 0.) t = min(t, (${num(OUTSIDE.ground)} - o.y) / d.y); return o + max(t, 0.) * d; }
vec3 farHit(vec3 o, vec3 d) { float a = max(dot(d.xz, d.xz), 1e-6), b = dot(o.xz, d.xz), t = (sqrt(max(b * b - a * (dot(o.xz, o.xz) - ${num(OUTSIDE.far ** 2)}), 0.)) - b) / a; if (d.y > 0.) t = min(t, (${num(OUTSIDE.top)} - o.y) / d.y); return o + max(t, 0.) * d; }
vec3 lightOf(vec3 e, float gain) { e *= e; return e / max(1. - e, .004) * gain; }   // stored value -> light
vec3 both(vec3 a, vec3 b) { if (uSkyMix < .001) return a; a = mix(sqrt(a), sqrt(b), uSkyMix); return a * a; }
vec3 skyLook(vec3 p, vec3 d, float lod) {   // what one sees from p in direction d
  vec3 o = p - vec3(${M.map(num).join()}); d = normalize(d); vec2 u = nearAt(nearHit(o, d)), v = farAt(farHit(o, d)); vec4 n = textureLod(uSkyA, u, lod); vec3 a = lightOf(mix(textureLod(uSkyA, v, lod).rgb, n.rgb, n.a), uSkyGain.x), b = a;
  if (uSkyMix > .001) { n = textureLod(uSkyB, u, lod); b = lightOf(mix(textureLod(uSkyB, v, lod).rgb, n.rgb, n.a), uSkyGain.y); } return both(a, b) / uExposure;
}
`;
/** The two surfaces of the world outside. They are drawn last of all solid things. */
export const BEYOND_V = /* glsl */`
uniform vec4 uPaper; varying vec3 vP, vO;
void main() { vP = position; vO = -(viewMatrix[3].xyz * mat3(viewMatrix)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); 
  bool slanted = abs(projectionMatrix[0][2]) + abs(projectionMatrix[1][2]) > 1e-6;   // mirror images and the view from above: one fixed depth, the same at every corner, behind everything. A limit at the corners alone bends the surface, and sky or trees come to lie before ceiling and walls
  #ifdef NEAR
    const float BEHIND = .999998;
  #else
    const float BEHIND = .9999996;
  #endif
  gl_Position.z = slanted || uPaper.a > .999 ? gl_Position.w * BEHIND : min(gl_Position.z, gl_Position.w * .9999999); }`;
export const BEYOND_F = /* glsl */`
varying vec3 vP, vO;
void main() {
  vec3 o = vO - vec3(${M.map(num).join()}), d = normalize(vP - vO); vec2 u = nearAt(nearHit(o, d)), v = farAt(farHit(o, d)), ux = dFdx(u), uy = dFdy(u), vx = dFdx(v), vy = dFdy(v);
  ux.x -= floor(ux.x + .5); uy.x -= floor(uy.x + .5); vx.x -= floor(vx.x + .5); vy.x -= floor(vy.x + .5);   // the picture closes in the west
  vec4 n = textureGrad(uSkyA, u, ux, uy), m = n; vec3 a = lightOf(mix(textureGrad(uSkyA, v, vx, vy).rgb, n.rgb, n.a), uSkyGain.x), b = a;
  if (uSkyMix > .001) { m = textureGrad(uSkyB, u, ux, uy); b = lightOf(mix(textureGrad(uSkyB, v, vx, vy).rgb, m.rgb, m.a), uSkyGain.y); }
  #ifdef NEAR
    if (mix(n.a, m.a, uSkyMix) < .5 && uPaper.a < .999) discard;
  #endif
  gl_FragColor = vec4(mix(finish(both(a, b) / uExposure), uPaper.rgb, uPaper.a), 1.);
}`;
export const OCTA_IN = /* glsl */`
vec3 fromOcta(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.); return normalize(n); }
vec3 e9(uint v) { return vec3(float(v & 511u), float((v >> 9) & 511u), float((v >> 18) & 511u)) * exp2(float(int(v >> 27)) - 24.); }
`;

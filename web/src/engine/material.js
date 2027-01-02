// One shader for every baked surface. Light comes from the bake (light map, corner or chair table), reflections from the room's probe or from the mirror floor.
// No live lights. The result goes through Blender's view table in the same step, so blending and edges happen in display values.
import * as THREE from 'three';
import { U, VIEW, ROOMS, SKY, OCTA_IN } from './shared.js';
import { PANE } from './panes.js';

const VERT = /* glsl */`
attribute float slot; attribute vec2 nor; attribute vec4 tint; uniform float uGrow;
varying vec3 vP, vN; flat varying int vRoom; varying vec4 vTint;
#if defined(TEX) || defined(GLASS)
  varying vec2 vUv;
#endif
#ifndef TEX
  attribute vec4 rm; varying vec4 vRm;
#endif
#ifdef LM
  attribute vec2 uvLight; varying vec2 vUvLight;
#else
  varying vec3 vLight; uniform vec3 uDay, uLamps;
#endif
#if defined(VX) && !defined(SEAT)
  attribute uint day, lamps;
#endif
#ifdef MOVER
  uniform highp sampler2D uMovers;
  #ifdef VX
    attribute uint day1, lamps1;
  #endif
#endif
#ifdef SEAT
  attribute uint pid; attribute vec2 seat; uniform highp sampler2DArray uSeatLight;
#endif
${OCTA_IN}
#include <clipping_planes_pars_vertex>
void main() {
  vec3 n = fromOcta(max(nor, vec2(-1.))); float room = mod(slot, 64.); vec4 p = vec4(position, 1.);
  #ifdef SEAT
    p = instanceMatrix * p; n = normalize(mat3(instanceMatrix) * n); room = seat.y;
    int i = int(seat.x + .5) + int(pid); ivec2 c = ivec2(i & 2047, i >> 11); vLight = texelFetch(uSeatLight, ivec3(c, 0), 0).rgb * uDay + texelFetch(uSeatLight, ivec3(c, 1), 0).rgb * uLamps;
  #endif
  p = modelMatrix * p;
  #if !defined(LM) && !defined(VX)
    vLight = vec3(0.);
  #endif
  #ifdef MOVER
    int m = int(slot / 64. + 1e-3) - 1; float open = 0.; if (m >= 0) { vec4 a = texelFetch(uMovers, ivec2(0, m), 0), b = texelFetch(uMovers, ivec2(1, m), 0), c = texelFetch(uMovers, ivec2(2, m), 0); open = texelFetch(uMovers, ivec2(3, m), 0).x;   // glass: only the door leaves among the panes move
    p = vec4(dot(a, p), dot(b, p), dot(c, p), 1.); n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); }
    #ifdef VX
      vLight = mix(e9(day), e9(day1), open) * uDay + mix(e9(lamps), e9(lamps1), open) * uLamps;
    #endif
  #elif defined(VX) && !defined(SEAT)
    vLight = e9(day) * uDay + e9(lamps) * uLamps;
  #endif
  p.y *= uGrow; vP = p.xyz; vN = n; vRoom = int(min(room + .5, float(ROOM_COUNT - 1)));
  #ifdef GLASS
    vUv = uv; vRm = rm;
  #elif defined(TEX)
    vUv = uv; vTint = vec4(tint.rgb * tint.rgb * 6., tint.a * 2.);
  #else
    vTint = vec4(tint.rgb * tint.rgb, 1.); vRm = vec4(rm.r / 255., rm.g / 255., rm.b > .5 ? exp2(rm.b / 16. - 8.) : 0., rm.a / 255.);
  #endif
  #ifdef LM
    vUvLight = uvLight;
  #endif
  vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
  #ifdef BODY                                        // dark backs lie 4 mm deeper: in thin things (a blind is 1 mm) back and front are nearer to each other than the depth can tell
    if (dot(n, cameraPosition - p.xyz) < 0.) { vec4 q = projectionMatrix * vec4(mvPosition.xyz * (1. + .004 / max(-mvPosition.z, .05)), 1.); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  #include <clipping_planes_vertex>
}`;

// The mirror picture holds the height of every mirrored point in alpha: blur grows with the way from the floor to that point.
const MIRROR = /* glsl */`
uniform sampler2D uMirror; uniform mat4 uMirrorMatrix; uniform vec4 uMirrorInfo; // focal length in texels, mips, 1 = on, height of the floor
vec4 mirrorCubic(vec2 uv, float lod) { // four soft look-ups = cubic spline, hides the blocks of the small mips
  vec2 s = vec2(textureSize(uMirror, int(lod))), q = uv * s - .5, f = fract(q), i = q - f, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - 3. * f + 3. * f2 - f3) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3, a = (i - .5 + w1 / g0) / s, b = (i + 1.5 + w3 / g1) / s;
  return g0.y * (g0.x * textureLod(uMirror, vec2(a.x, a.y), lod) + g1.x * textureLod(uMirror, vec2(b.x, a.y), lod)) + g1.y * (g0.x * textureLod(uMirror, vec2(a.x, b.y), lod) + g1.x * textureLod(uMirror, vec2(b.x, b.y), lod));
}
vec3 mirrorLod(vec2 uv, float lod) { float l = floor(lod); return mix(mirrorCubic(uv, l), mirrorCubic(uv, l + 1.), lod - l).rgb; }
vec3 softMirror(vec3 V, vec3 N, float rough) {
  // read two texels above the floor: at the foot of a wall the picture ends, and what lies behind it must not shine through the joint
  float eye = length(cameraPosition - vP), c = max(dot(V, N), .05); vec4 q = uMirrorMatrix * vec4(vP.x, uMirrorInfo.w + 2. * eye / uMirrorInfo.x, vP.z, 1.); vec2 uv = q.xy / q.w;
  float near = textureLod(uMirror, uv, 0.).a, hit = mix(near, textureLod(uMirror, uv, 2.).a, smoothstep(.05, .5, near)) / c, lobe = 1.1 * rough * rough, ry = uMirrorInfo.x * 2. * lobe * hit / (eye + hit), rx = ry * c, stepY = 1. / float(textureSize(uMirror, 0).y);
  #if MIRROR_TAPS > 0
    float lod = clamp(log2(max(rx, ry / float(MIRROR_TAPS + 1)) * 1.2), 0., uMirrorInfo.y - 2.), ws = 0.; vec3 sum = vec3(0.);
    for (int i = -MIRROR_TAPS; i <= MIRROR_TAPS; i++) { float x = float(i) / float(MIRROR_TAPS + 1) * 2., w = exp(-x * x); sum += mirrorLod(clamp(uv + vec2(0., x * ry * stepY), .002, .998), lod) * w; ws += w; } return sum / ws;
  #else
    return mirrorLod(clamp(uv, .002, .998), clamp(log2(sqrt(rx * ry) * 1.4), 0., uMirrorInfo.y - 2.));
  #endif
}`;

// Share of the sun that reaches a point: a round, soft edge over ten by ten samples of the depth picture from the sun (about 5 cm), read two by two.
// The depth it is compared with follows the plane of the surface, so a flat top never shades itself and a small thing keeps its shadow right up to its foot.
const SUN = /* glsl */`
uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMatrix; uniform vec3 uSunDir, uSunLight;
float sunTap(vec3 q, vec2 slope, vec2 size, vec2 at) { vec2 uv = at / size; return textureLod(uSunMap, vec3(uv, q.z + dot(uv - q.xy, slope)), 0.); }
vec4 sunSide(vec2 f, float k) { vec2 a = (vec2(k) - f) / 5., b = a + .2; a = max(1. - a * a, 0.); b = max(1. - b * b, 0.); a *= a; b *= b; return vec4(k + b / (a + b), a + b); } // where to read two neighbours at once, and their weight
float sunShare(vec3 P, vec3 G, float gl) {
  vec3 q = (uSunMatrix * vec4(P + G * (.004 + .004 * (1. - gl)), 1.)).xyz; q.z -= .00005; if (any(greaterThan(abs(q - .5), vec3(.5)))) return 0.;
  vec3 m = mat3(uSunMatrix) * G, r = vec3(uSunMatrix[0].x, uSunMatrix[1].x, uSunMatrix[2].x), s = vec3(uSunMatrix[0].y, uSunMatrix[1].y, uSunMatrix[2].y), d = vec3(uSunMatrix[0].z, uSunMatrix[1].z, uSunMatrix[2].z); vec3 l = vec3(dot(r, r), dot(s, s), dot(d, d));
  m /= l; vec2 slope = -m.xy / min(m.z, -1e-6), cap = 4. * sqrt(l.z / l.xy); slope = clamp(slope, -cap, cap);
  vec2 size = vec2(textureSize(uSunMap, 0)), c = q.xy * size - .5, i = floor(c), f = c - i; i += .5; vec4 w[5]; for (int k = 0; k < 5; k++) w[k] = sunSide(f, float(k * 2 - 4));
  float n = 0., sum = 0., all = 0.; for (int y = 0; y < 5; y++) for (int x = y & 1; x < 5; x += 2) { float t = sunTap(q, slope, size, i + vec2(w[x].x, w[y].y)), v = w[x].z * w[y].w; n += t; sum += t * v; all += v; }
  if (n < .001 || n > 12.999) return n / 13.;                                                   // all in shade or all in the sun; only the edge needs the other twelve
  for (int y = 0; y < 5; y++) for (int x = 1 - (y & 1); x < 5; x += 2) { float v = w[x].z * w[y].w; sum += sunTap(q, slope, size, i + vec2(w[x].x, w[y].y)) * v; all += v; }
  return sum / all;
}
// The sun only goes down: nothing above the heads of the windows (2.5 m) can lie in it. Up there the roof block of the depth picture would let it through.
float sunHead(float y) { return smoothstep(2.53, 2.5, y); }`;

const FRAG = /* glsl */`
varying vec3 vP, vN; flat varying int vRoom; varying vec4 vTint; uniform vec3 uDay, uLamps; uniform float uGlow;
#ifdef TEX
  varying vec2 vUv; uniform sampler2D uColor, uNr, uCover; uniform float uNormal, uSpec, uMetal, uEmit;
#else
  varying vec4 vRm;
#endif
#ifdef LM
  varying vec2 vUvLight; uniform sampler2D uLmDay, uLmLamps;
#else
  varying vec3 vLight;
#endif
${VIEW}${ROOMS}${SUN}
#ifdef FLOOR
${MIRROR}
#endif
#include <clipping_planes_pars_fragment>
vec3 bend(vec3 N, vec2 xy) { // normal map without stored tangents
  vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 s0, s1;
  #ifdef TEX
    s0 = dFdx(vUv); s1 = dFdy(vUv);
  #endif
  vec3 a = cross(q1, N), b = cross(N, q0), T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y; float d = max(dot(T, T), dot(B, B)), s = d == 0. ? 0. : inversesqrt(d); if (!gl_FrontFacing) s = -s;
  return normalize(T * (xy.x * s) + B * (xy.y * s) + N * sqrt(max(1. - dot(xy, xy), .04)));
}
void main() {
  vec4 diffuseColor = vec4(1.);
  #include <clipping_planes_fragment>
  #ifdef BODY                                        // the inside of a body, seen through a joint: as dark as a joint, lamp shades glow through
  if (!gl_FrontFacing) {
    vec3 dark = roomLight(-normalize(vN), vRoom) * .012;
    #ifndef TEX
      if (vRm.b > 0.) dark += vTint.rgb * vRm.b * uGlow;
    #endif
    gl_FragColor = vec4(finish(dark), 1.); return;
  }
  #endif
  vec3 N = normalize(vN), base = vTint.rgb, glow = vec3(0.); float rough, metal, spec;
  #ifdef TWO_SIDED
    if (!gl_FrontFacing) N = -N;
  #endif
  vec3 G = N;
  #ifdef TEX
    rough = vTint.a; metal = uMetal; spec = uSpec;
    #ifdef COLOR
      vec4 pic = texture2D(uColor, vUv);
      #ifdef CUT
        diffuseColor.a = clamp((pic.a - .5) / max(fwidth(pic.a), 1e-3) + .5, 0., 1.); if (diffuseColor.a < .03) discard;
      #endif
      base *= pic.rgb;
    #endif
    #ifdef SCREEN
      glow = base * uEmit * uGlow; base = vec3(.012);
    #endif
    #ifdef COVER
      diffuseColor.a = texture2D(uCover, vUv).r; if (diffuseColor.a < .02) discard;
    #endif
    #ifdef NR
      vec3 nr = texture2D(uNr, vUv).rgb; rough *= nr.b; N = bend(N, (nr.xy * 2. - 1.) * vec2(uNormal, -uNormal));
    #endif
  #else
    rough = vRm.r; metal = vRm.g; spec = vRm.a; if (vRm.b > 0.) { glow = base * vRm.b * uGlow; base = vec3(0.); }
  #endif
  vec3 dn = max(abs(dFdx(G)), abs(dFdy(G))); rough = min(max(rough, .05) + top(dn), 1.);
  #ifdef LM
    vec3 light = texture2D(uLmDay, vUvLight).rgb * uDay + texture2D(uLmLamps, vUvLight).rgb * uLamps;
  #else
    vec3 light = vLight;
  #endif
  vec3 V = normalize(cameraPosition - vP), middle = roomLight(G, vRoom); float here = lum(middle);
  #ifdef LEAF                                        // a third of the light goes through the leaf
    vec3 other = light * clamp(lum(roomLight(-G, vRoom)) / max(here, 1e-4), .35, 1.7); if (!gl_FrontFacing) { vec3 t = light; light = other; other = t; }
    light = light * .68 + other * .32 * vec3(1.1, 1.12, .85);
  #endif
  float occ = mix(1., clamp(lum(light) / max(here, 1e-4), 0., 1.), smoothstep(0., .5, rough));    // the probe stands in the middle of the room: darker under desks
  #ifdef NR                                          // relief under the light of this room
    light *= clamp(lum(roomLight(N, vRoom)) / max(here, 1e-4), .45, 1.7);
  #endif
  float nv = clamp(dot(N, V), .02, 1.), local; vec3 f0 = mix(vec3(.08 * spec), base, metal), R = reflect(-V, N); R = normalize(mix(R, N, rough * rough * rough * rough)); R = roomBox(vP, R, vRoom, rough, local);
  vec3 seen = roomLook(R, roughLod(local), vRoom) * occ;
  #ifdef FLOOR
    if (uMirrorInfo.z > .5) seen = softMirror(V, N, rough);
  #endif
  vec4 k = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); vec2 ab = vec2(-1.04, 1.04) * (min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y) + k.zw; ab.y *= min(spec * 2., 1.);
  vec3 one = f0 * ab.x + ab.y, avg = f0 + (1. - f0) * .047619; float left = 1. - (ab.x + ab.y); vec3 more = one * avg / (1. - left * avg) * left;   // single and multiple scattering
  vec3 shine = vec3(0.); float gl = dot(G, uSunDir);
  #ifdef LEAF
    gl = abs(gl);
  #endif
  if (uSunLight.r > 0. && gl > 0.) {
    float share = sunHead(vP.y) * sunShare(vP, dot(G, uSunDir) < 0. ? -G : G, gl) * min(gl * 12., 1.), nl = dot(N, uSunDir);
    #ifdef LEAF
      light += uSunLight * share * (nl > 0. ? vec3(.68) : .32 * vec3(1.5, 1.7, .9)) * abs(nl);
    #else
      light += uSunLight * share * max(nl, 0.);
    #endif
    if (share > 0. && nl > 0.) {
      vec3 H = normalize(V + uSunDir); float a = max(rough, .16); a *= a; float a2 = a * a, nh = max(dot(N, H), 0.), vh = max(dot(V, H), 0.), q = nh * nh * (a2 - 1.) + 1., vis = .5 / max(mix(2. * nl * nv, nl + nv, a), 1e-3), fr = pow(1. - vh, 5.);
      shine = uSunLight * share * nl * (a2 / (q * q)) * vis * (f0 + (1. - f0) * fr); shine = min(shine, vec3(mix(12., .35, smoothstep(.16, .4, rough)) / uExposure));
    }
  }
  #ifdef UNLIT
    light = vec3(UNLIT / uExposure); seen = vec3(.3 / uExposure);
  #endif
  vec3 c = base * (1. - metal) * (1. - top(one + more)) * light + seen * one + more * light + shine + glow;
  gl_FragColor = vec4(finish(c), diffuseColor.a);
}`;

/** All glass has one material: panes, door leaves, windows, mirrors and jars; cover = the satin stripes, for the panes that are marked with them (glass.js) */
export function glass({ cover = null, depth = false }) {
  const d = { ...roomDefines, GLASS: '' }, u = pick(...SHARED, 'uSkyA', 'uSkyB', 'uSkyGain', 'uSkyMix', 'uWindow', 'uPaper', 'uPane', 'uPaneMatrix', 'uPanePlane', 'uPaneEnd'); d.VX = d.MOVER = ''; u.uMovers = U.uMovers; if (cover) { d.COVER = ''; u.uCover = { value: cover }; }
  const m = new THREE.ShaderMaterial({ defines: d, uniforms: u, vertexShader: VERT, fragmentShader: GLASS, clipping: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  m.forceSinglePass = true; if (depth) { d.DEPTH = ''; m.colorWrite = false; m.depthWrite = true; } m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; return m;
}
const pick = (...names) => Object.fromEntries(names.map(n => [n, U[n]]));
const SHARED = ['uDay', 'uLamps', 'uGlow', 'uExposure', 'uView', 'uDither', 'uLut', 'uRooms', 'uRoomPos', 'uRoomMin', 'uRoomMax', 'uGrow', 'uSunMap', 'uSunMatrix', 'uSunDir', 'uSunLight'];
export const roomDefines = { ROOM_COUNT: 1, ROOM_LEVELS: 6 };

// Thin glass without a second drawing of the scene. The canvas holds display values, so "what passes" and "what is added" are turned into one straight line
// around the brightness that the probe of the room behind shows in this direction. In linear targets the same line is exact.
const GLASS = /* glsl */`
varying vec3 vP, vN, vLight; varying vec2 vUv; varying vec4 vRm;
#ifdef COVER
  uniform sampler2D uCover;
#endif
uniform float uWindow;
${VIEW}${ROOMS}${SKY}${PANE}
vec3 look(float room, vec3 d, float lod) { if (room > 250.) return skyLook(vP, d, lod); int r = int(room + .5); float l; return roomLook(roomBox(vP, d, r, 0., l), lod, r); }
vec3 show(vec3 c) { return uView < .5 ? c : toView(c); }
void main() {
  #ifdef DEPTH
    if (texture2D(uCover, vUv).r < .5) discard; gl_FragColor = vec4(0.); return;
  #endif
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float here = vRm.g, there = vRm.b; if (dot(N, V) < 0.) { N = -N; here = vRm.b; there = vRm.g; }
  if (vRm.r > 2.5) { gl_FragColor = vec4(show(vec3(.9, .915, .91) * paneLook(vP, N, look(here, reflect(-V, N), 0.))), 1.); return; }   // silver
  float c = clamp(dot(V, N), .01, 1.), t = sqrt(1. - (1. - c * c) / 2.3104), rs = (c - 1.52 * t) / (c + 1.52 * t), rp = (t - 1.52 * c) / (t + 1.52 * c), F = .5 * (rs * rs + rp * rp);
  vec3 a = pow(vec3(.88, .935, .915), vec3(1. / t)), T = (1. - F) * (1. - F) * a / (1. - F * F * a * a), R = F + F * a * T, L = R * paneLook(vP, N, look(here, reflect(-V, N), there > 250. ? mix(4., 2.5, uWindow) : 2.5)), behind = max(look(there, -V, 1.5), vec3(.004));
  #ifdef COVER
    float film = min(texture2D(uCover, vUv).r * 1.7, .93) * step(.5, vRm.a); if (film > 0.) { L = mix(L, .3 * vLight + 1.15 * look(there, -V, 1.8), film); T *= 1. - film; }      // satin film: only soft colours of the room behind come through
  #endif
  L *= there > 250. ? uWindow : .65; // inner panes: seen as through the polarising filter that interior photographers use. Windows: the sky is shown darker than it is, like a photographer's blended picture, so the room's image in the window pane goes down with it
  vec3 b1 = behind * .5, b2 = behind * 2., d1 = show(b1), d2 = show(b2), e1 = show(b1 * T + L), e2 = show(b2 * T + L); float k = clamp(dot((e2 - e1) / max(d2 - d1, vec3(1e-3)), vec3(.3, .4, .3)), 0., 1.);
  gl_FragColor = vec4(max(e1 - k * d1, 0.), 1. - k);
}`;

/** form and set as in web/FORMAT.md; set = entry of `materials` or null (colours per corner); maps = { color, nr, cover } textures; lights = { day, lamps } light maps; mirror = FloorMirror */
export function surface({ form, set = null, unlit = false, maps = {}, lights = null, mover = false, mirror = null, taps = 1 }) {
  const d = { ...roomDefines }, u = pick(...SHARED), tex = form.includes('tex'), seat = form.startsWith('seat');
  if (tex) {
    d.TEX = ''; Object.assign(u, { uNormal: { value: set.normal }, uSpec: { value: set.spec }, uMetal: { value: set.metal }, uEmit: { value: set.emit || 0 } });
    if (maps.color) { d.COLOR = ''; u.uColor = { value: maps.color }; } if (maps.nr) { d.NR = ''; u.uNr = { value: maps.nr }; } if (maps.cover) { d.COVER = ''; u.uCover = { value: maps.cover }; }
    if (set.cut) d.CUT = ''; if (set.kind === 'leaf') d.LEAF = ''; if (set.kind === 'screen') d.SCREEN = '';
  }
  if (lights) { d.LM = ''; u.uLmDay = { value: lights.day }; u.uLmLamps = { value: lights.lamps }; } else if (unlit) d.UNLIT = unlit.toFixed(2); else d.VX = '';
  if (seat) { d.SEAT = ''; u.uSeatLight = U.uSeatLight; } if (mover) { d.MOVER = ''; u.uMovers = U.uMovers; }
  if (mirror) { d.FLOOR = ''; d.MIRROR_TAPS = taps; Object.assign(u, mirror.uniforms); }
  const two = set && (set.cut || set.cover || set.kind === 'leaf'); if (two) d.TWO_SIDED = '';
  const body = !two && !seat && !mirror && !unlit; if (body) d.BODY = '';
  const m = new THREE.ShaderMaterial({ defines: d, uniforms: u, vertexShader: VERT, fragmentShader: FRAG, clipping: true, side: two || body ? THREE.DoubleSide : THREE.FrontSide, toneMapped: false });
  if (set?.cut) m.alphaToCoverage = true;
  if (set?.cover) { m.transparent = true; m.forceSinglePass = true; }
  return m;
}

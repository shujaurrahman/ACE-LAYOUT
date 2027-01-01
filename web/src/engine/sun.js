// The sun itself. The bakes hold the sky and everything the sun throws back; the direct ray is added here, so its edges are sharp on every piece and it shines on wood, stone and metal.
// The building does not move: one depth picture from the sun, made once and again after a door has moved.
import * as THREE from 'three';
import { U } from './shared.js';

const SAMPLES = 2 ** 24, ROOF = [2.52, 3.42];                                               // every window ends at 2.5 m: from there up the rooms are filled with a solid block, so no sun reaches a ceiling, a slot or the top of a wall

export class Sun {
  constructor(renderer, scene, { dir, light, solid = [] }, box, rings, small = false) { // rings = outlines of the rooms, they carry the roof
    this.renderer = renderer; this.scene = scene; this.light = new THREE.Vector3(...light); const d = this.dir = new THREE.Vector3(...dir).normalize();
    const cam = this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), mid = box.getCenter(new THREE.Vector3()), b = new THREE.Box3(), p = new THREE.Vector3(); cam.position.copy(mid).addScaledVector(d, 40); cam.lookAt(mid); cam.updateMatrixWorld(true);
    for (let i = 0; i < 8; i++) b.expandByPoint(p.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(cam.matrixWorldInverse));
    Object.assign(cam, { left: b.min.x - .1, right: b.max.x + .1, bottom: b.min.y - .1, top: b.max.y + .1, near: -b.max.z - 1, far: -b.min.z + 1 }); cam.updateProjectionMatrix();
    const W = cam.right - cam.left, H = cam.top - cam.bottom, one = Math.max(Math.sqrt(W * H / SAMPLES) * (small ? 2 : 1), Math.max(W, H) / renderer.capabilities.maxTextureSize), w = Math.floor(W / one), h = Math.floor(H / one); // square samples, about 5 mm
    const depth = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); depth.compareFunction = THREE.LessEqualCompare; depth.minFilter = depth.magFilter = THREE.LinearFilter;
    this.target = new THREE.WebGLRenderTarget(w, h, { format: THREE.RedFormat, type: THREE.UnsignedByteType, generateMipmaps: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: depth, stencilBuffer: false });
    U.uSunMatrix.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); U.uSunDir.value.copy(d);
    const block = (rings, y0, y1) => new THREE.ExtrudeGeometry(rings.map(r => new THREE.Shape(r.map(q => new THREE.Vector2(q[0], q[1])))), { depth: y1 - y0, bevelEnabled: false }).rotateX(Math.PI / 2), g = block(rings, ...ROOF); this.roof = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false })); this.roof.position.y = ROOF[1]; if (solid.length) this.roof.add(new THREE.Mesh(block(solid.map(([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]]), -.05, ROOF[1]), this.roof.material)); this.roof.updateMatrixWorld(); this.roof.visible = false; scene.add(this.roof);
  }
  // Everything that can throw a shadow must be visible. Both sides of every face count: a wall seen from behind shades as well.
  draw() {
    const R = this.renderer, gl = R.getContext(), enable = gl.enable, old = R.getRenderTarget(); U.uSunMap.value = null; this.roof.visible = true;
    gl.disable(gl.CULL_FACE); gl.enable = c => { if (c !== gl.CULL_FACE) enable.call(gl, c); };
    try { R.setRenderTarget(this.target); R.clear(); R.render(this.scene, this.camera); } finally { delete gl.enable; gl.enable = enable; R.resetState(); R.setRenderTarget(old); this.roof.visible = false; U.uSunMap.value = this.target.depthTexture; }
  }
  strength(k) { U.uSunLight.value.copy(this.light).multiplyScalar(k); }
  dispose() { this.target.dispose(); this.target.depthTexture.dispose(); }
}

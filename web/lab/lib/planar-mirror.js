// Soft planar mirror for honed stone floors: the scene seen from below the floor at reduced size, with the height of every mirrored point in alpha and mip levels.
// The floor material (bake( material, { mirror } )) blurs it by roughness and distance and lets three apply Fresnel, so it simply replaces the probe reflection.
//   const mirror = new FloorMirror( { height: 0, layer: 1 } );  // layer 1 = everything that may be seen in the floor; leave floors, skirting shadows and tiny things out
//   each frame, before the main render: mirror.update( renderer, scene, camera )
import * as THREE from 'three';
import { LIGHT } from './baked-material.js';

export class FloorMirror {
	constructor( { height = 0, scale = 0.5, samples = 0, layer = null, overscan = 1.06, clipBias = 0.001, every = 1 } = {} ) {
		Object.assign( this, { height, scale, samples, overscan, clipBias, every, enabled: true, count: 0, floors: null } );
		this.camera = new THREE.PerspectiveCamera(); this.camera.matrixAutoUpdate = this.camera.matrixWorldAutoUpdate = false; if ( layer !== null ) this.camera.layers.set( layer );
		this.raw = new THREE.WebGLRenderTarget( 4, 4, { type: THREE.HalfFloatType, samples, generateMipmaps: false, minFilter: THREE.LinearFilter, depthTexture: new THREE.DepthTexture( 4, 4, THREE.UnsignedIntType ) } );
		this.soft = new THREE.WebGLRenderTarget( 4, 4, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter } );
		// info: focal length in texels, number of mip levels, 1 = on, height of the plane
		this.uniforms = { uMirror: { value: this.soft.texture }, uMirrorMatrix: { value: new THREE.Matrix4() }, uMirrorInfo: { value: new THREE.Vector4( 1, 1, 0, height ) } };
		this._inv = new THREE.Matrix4(); this._size = new THREE.Vector2(); this._plane = new THREE.Plane(); this._frustum = new THREE.Frustum(); this._m = new THREE.Matrix4(); this._v = new THREE.Vector4(); this._q = new THREE.Vector4();
		this._quad = new THREE.Mesh( new THREE.PlaneGeometry( 2, 2 ), new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { c: { value: this.raw.texture }, d: { value: this.raw.depthTexture }, inv: { value: this._inv }, h: { value: height } },
			vertexShader: 'in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }',
			fragmentShader: `precision highp float; uniform highp sampler2D c, d; uniform highp mat4 inv; uniform highp float h; out highp vec4 o;
				void main(){ ivec2 i = ivec2( gl_FragCoord.xy ); float z = texelFetch( d, i, 0 ).r; vec4 p = inv * vec4( gl_FragCoord.xy / vec2( textureSize( d, 0 ) ) * 2. - 1., z * 2. - 1., 1. );
					o = vec4( min( texelFetch( c, i, 0 ).rgb, vec3( 200. ) ), z < 1. ? clamp( p.y / p.w - h, 0., 20. ) : 20. ); }` } ) ); // nothing there = far away
		this._quad.frustumCulled = false; this._scene = new THREE.Scene(); this._scene.add( this._quad ); this._cam = new THREE.Camera();
	}
	// floors: array of Box3 in world space. Without one of them in view nothing is drawn and the material falls back to the probe.
	visible( camera ) { if ( ! this.floors ) return true; this._frustum.setFromProjectionMatrix( this._m.multiplyMatrices( camera.projectionMatrix, camera.matrixWorldInverse ) ); return this.floors.some( b => this._frustum.intersectsBox( b ) ); }
	update( renderer, scene, camera ) {
		const info = this.uniforms.uMirrorInfo.value; if ( camera.parent === null ) camera.updateMatrixWorld();
		if ( ! this.enabled || camera.matrixWorld.elements[ 13 ] <= this.height || ! this.visible( camera ) ) { info.z = 0; this.count = 0; return false; }
		renderer.getDrawingBufferSize( this._size ); const w = Math.max( 16, Math.round( this._size.x * this.scale / 16 ) * 16 ), h = Math.max( 16, Math.round( this._size.y * this.scale / 16 ) * 16 );
		if ( this.raw.width !== w || this.raw.height !== h ) { this.raw.setSize( w, h ); this.soft.setSize( w, h ); this.count = 0; }
		if ( this.count ++ % this.every && info.z ) return false; // half rate: picture and matrix of the last frame stay together
		const c = this.camera, P = c.projectionMatrix, y = this.height, e = P.elements;
		// camera reflected at the plane y = height, then turned over in x: keeps the winding of the triangles
		c.matrixWorld.set( 1, 0, 0, 0, 0, - 1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1 ).multiply( camera.matrixWorld ).multiply( this._m.makeScale( - 1, 1, 1 ) ); c.matrixWorldInverse.copy( c.matrixWorld ).invert(); c.matrixWorld.decompose( c.position, c.quaternion, c.scale );
		P.copy( camera.projectionMatrix ); e[ 8 ] *= - 1; for ( const i of [ 0, 8, 5, 9 ] ) e[ i ] /= this.overscan;
		this.uniforms.uMirrorMatrix.value.set( .5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1 ).multiply( P ).multiply( c.matrixWorldInverse );
		info.set( e[ 5 ] * h / 2, Math.floor( Math.log2( Math.max( w, h ) ) ), 1, y );
		// near plane = floor (Lengyel, "Oblique View Frustum Depth Projection and Clipping")
		this._plane.set( new THREE.Vector3( 0, 1, 0 ), - y ).applyMatrix4( c.matrixWorldInverse ); const k = this._v.set( this._plane.normal.x, this._plane.normal.y, this._plane.normal.z, this._plane.constant );
		const q = this._q.set( ( Math.sign( k.x ) + e[ 8 ] ) / e[ 0 ], ( Math.sign( k.y ) + e[ 9 ] ) / e[ 5 ], - 1, ( 1 + e[ 10 ] ) / e[ 14 ] ); k.multiplyScalar( 2 / k.dot( q ) ); e[ 2 ] = k.x; e[ 6 ] = k.y; e[ 10 ] = k.z + 1 - this.clipBias; e[ 14 ] = k.w;
		c.projectionMatrixInverse.copy( P ).invert(); this._inv.multiplyMatrices( c.matrixWorld, c.projectionMatrixInverse );
		const old = renderer.getRenderTarget(), dither = LIGHT.uDither.value, auto = renderer.shadowMap.autoUpdate; LIGHT.uDither.value = 0; renderer.shadowMap.autoUpdate = false;
		renderer.setRenderTarget( this.raw ); renderer.render( scene, c ); renderer.setRenderTarget( this.soft ); renderer.render( this._scene, this._cam );
		renderer.setRenderTarget( old ); LIGHT.uDither.value = dither; renderer.shadowMap.autoUpdate = auto; return true;
	}
	get megabytes() { return this.raw.width * this.raw.height * ( 8 + 4 + 8 * 1.333 + this.samples * 12 ) / 1048576; }
	dispose() { this.raw.depthTexture.dispose(); this.raw.dispose(); this.soft.dispose(); this._quad.material.dispose(); this._quad.geometry.dispose(); }
}

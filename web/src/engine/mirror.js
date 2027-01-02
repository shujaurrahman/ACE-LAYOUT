// Soft planar mirror for honed stone floors: the scene seen from below the floor at reduced size, with the height of every mirrored point in alpha and mip levels.
// The floor material (material.js) blurs it by roughness and distance and lets three apply Fresnel, so it simply replaces the probe reflection.
//   const mirror = new FloorMirror( { height: 0, layer: 1 } );  // layer 1 = everything that may be seen in the floor; leave floors, skirting shadows and tiny things out
//   each frame, before the main render: mirror.update( renderer, scene, camera, feet )   // feet = distance of the next wall in every direction (visibility.js)
import * as THREE from 'three';
import { U } from './shared.js';

export class FloorMirror {
	constructor( { height = 0, scale = 0.5, samples = 0, layer = null, overscan = 1.06, clipBias = 0.001, every = 1 } = {} ) {
		Object.assign( this, { height, scale, samples, overscan, clipBias, every, enabled: true, count: 0, floors: null } );
		this.camera = new THREE.PerspectiveCamera(); this.camera.matrixAutoUpdate = this.camera.matrixWorldAutoUpdate = false; if ( layer !== null ) this.camera.layers.set( layer );
		this.raw = new THREE.WebGLRenderTarget( 4, 4, { type: THREE.HalfFloatType, samples, generateMipmaps: false, minFilter: THREE.LinearFilter, depthTexture: new THREE.DepthTexture( 4, 4, THREE.UnsignedIntType ) } );
		this.soft = new THREE.WebGLRenderTarget( 4, 4, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter } );
		// info: focal length in texels, number of mip levels, 1 = on, height of the plane
		this.uniforms = { uMirror: { value: this.soft.texture }, uMirrorMatrix: { value: new THREE.Matrix4() }, uMirrorInfo: { value: new THREE.Vector4( 1, 1, 0, height ) } };
		this._inv = new THREE.Matrix4(); this._size = new THREE.Vector2(); this._plane = new THREE.Plane(); this._frustum = new THREE.Frustum(); this._m = new THREE.Matrix4(); this._v = new THREE.Vector4(); this._q = new THREE.Vector4();
		this.ring = new THREE.DataTexture( new Float32Array( 2048 ), 2048, 1, THREE.RedFormat, THREE.FloatType ); // 1 / distance of the next wall, by direction; 0 = none
		this._quad = new THREE.Mesh( new THREE.PlaneGeometry( 2, 2 ), new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { r: { value: this.ring }, to: this.uniforms.uMirrorMatrix, eye: { value: new THREE.Vector3() }, ahead: { value: new THREE.Vector3() }, f: { value: 1 }, c: { value: this.raw.texture }, d: { value: this.raw.depthTexture }, inv: { value: this._inv }, h: { value: height } },
			vertexShader: 'in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }',
			fragmentShader: `precision highp float; uniform highp sampler2D c, d; uniform highp mat4 inv; uniform highp float h, f; uniform highp sampler2D r; uniform highp mat4 to; uniform highp vec3 eye, ahead; out highp vec4 o;
				float wall( vec2 v ){ float n = float( textureSize( r, 0 ).x ), k = atan( v.y, v.x ) / 6.283185307 * n - .5, a = floor( k ); int N = int( n ), i = int( a ); return mix( texelFetch( r, ivec2( ( i + N ) % N, 0 ), 0 ).r, texelFetch( r, ivec2( ( i + 1 + N ) % N, 0 ), 0 ).r, k - a ); }
				void main(){ ivec2 i = ivec2( gl_FragCoord.xy ); vec2 size = vec2( textureSize( d, 0 ) ); vec4 g = inv * vec4( gl_FragCoord.xy / size * 2. - 1., - 1., 1. ); vec3 v = g.xyz / g.w - eye; float l = length( v.xz ), s = wall( v.xz );
					if ( l * s > 1. && dot( v, ahead ) > 0. ) { float w = 1. / s; w -= 1.5 * w * w / ( f * ( h - eye.y ) ); vec4 q = to * vec4( eye.x + v.x / l * w, h, eye.z + v.z / l * w, 1. ); i = clamp( ivec2( q.xy / q.w * size ), ivec2( 0 ), ivec2( size ) - 1 ); } // behind the foot of a wall: the blur must not fetch what lies there, so the picture at the foot goes on
					float z = texelFetch( d, i, 0 ).r; vec4 p = inv * vec4( ( vec2( i ) + .5 ) / size * 2. - 1., z * 2. - 1., 1. );
					o = vec4( min( texelFetch( c, i, 0 ).rgb, vec3( 200. ) ), z < .999998 ? clamp( p.y / p.w - h, 0., 20. ) : 20. ); }` } ) ); // nothing there, or the world outside (shared.js BEHIND) = far away
		this._quad.frustumCulled = false; this._scene = new THREE.Scene(); this._scene.add( this._quad ); this._cam = new THREE.Camera();
	}
	// floors: array of Box3 in world space. Without one of them in view nothing is drawn and the material falls back to the probe.
	visible( camera ) { if ( ! this.floors ) return true; this._frustum.setFromProjectionMatrix( this._m.multiplyMatrices( camera.projectionMatrix, camera.matrixWorldInverse ) ); return this.floors.some( b => this._frustum.intersectsBox( b ) ); }
	update( renderer, scene, camera, feet ) {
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
		const q1 = this._quad.material.uniforms, m = c.matrixWorld.elements, ring = this.ring.image.data; q1.eye.value.set( m[ 12 ], m[ 13 ], m[ 14 ] ); q1.ahead.value.set( - m[ 8 ], - m[ 9 ], - m[ 10 ] ); q1.f.value = info.x; for ( let i = 0; i < ring.length; i ++ ) ring[ i ] = feet && feet[ i ] > 0 && feet[ i ] < 1e8 ? 1 / feet[ i ] : 0; this.ring.needsUpdate = true;
		const old = renderer.getRenderTarget(), dither = U.uView.value, auto = renderer.shadowMap.autoUpdate; U.uView.value = 0; renderer.shadowMap.autoUpdate = false;
		renderer.setRenderTarget( this.raw ); renderer.render( scene, c ); renderer.setRenderTarget( this.soft ); renderer.render( this._scene, this._cam );
		renderer.setRenderTarget( old ); U.uView.value = dither; renderer.shadowMap.autoUpdate = auto; return true;
	}
	get megabytes() { return this.raw.width * this.raw.height * ( 8 + 4 + 8 * 1.333 + this.samples * 12 ) / 1048576; }
	dispose() { this.raw.depthTexture.dispose(); this.raw.dispose(); this.soft.dispose(); this._quad.material.dispose(); this._quad.geometry.dispose(); }
}

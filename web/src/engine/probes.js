// One HDR reflection probe per room, captured at runtime from the baked scene itself and prefiltered with three's PMREMGenerator (r188: a real cube map).
//   rooms: [ { name, min, max, position } ] (Vector3, metres). After capture each room has .texture for bake( material, { room } ).
//   The array holds the pictures on show, a second one the newest pictures: fade( dt ) leads the first one softly over to the second, so nothing jumps when the light changes.
//   array: true also copies every probe into one octahedral sampler2DArray, for meshes that are merged over several rooms (bake( material, { roomArray } )).
import * as THREE from 'three';
import { U } from './shared.js';

export class RoomProbes {
	constructor( renderer, scene, rooms, { size = 256, near = 0.05, far = 80, layer = null, array = false, octSize = 256 } = {} ) {
		this.renderer = renderer; this.scene = scene; this.rooms = rooms; this.pmrem = new THREE.PMREMGenerator( renderer );
		this.cube = new THREE.WebGLCubeRenderTarget( size, { type: THREE.HalfFloatType, generateMipmaps: false, minFilter: THREE.LinearFilter } );
		this.camera = new THREE.CubeCamera( near, far, this.cube ); if ( layer !== null ) this.camera.layers.set( layer );
		this.dirty = new Set( rooms.keys() ); const s = Math.max( 256, size );
		this.one = this.pmrem.fromCubemap( this.cube.texture ); this.before = () => {};                              // one prefiltered cube for all rooms, the finished pictures live in the array
		if ( array ) this._initArray( octSize );
	}
	// 6 faces + prefilter. The light state must be set before (uDay, uLamps, emitters).
	capture( i ) {
		const on = U.uRooms.value; if ( this.array && on ) U.uRooms.value = this.array.next.texture; this.before( i ); const r = this.rooms[ i ], dither = U.uView.value; U.uView.value = 0; this.camera.position.copy( r.position ); this.camera.update( this.renderer, this.scene ); U.uView.value = dither;
		this.pmrem.fromCubemap( this.cube.texture, this.one ); if ( this.array ) { this._copy( i ); U.uRooms.value = on; if ( ! this.way.has( i ) ) this.way.set( i, 0 ); } this.dirty.delete( i );
	}
	captureAll( bounces = 2 ) { for ( let b = 0; b < bounces; b ++ ) this.rooms.forEach( ( _, i ) => this.capture( i ) ); this.again = 0; this.fade( 99 ); } // second round: the probes see each other's reflections
	invalidate( bounces = 1 ) { this.rooms.forEach( ( _, i ) => this.dirty.add( i ) ); this.again = bounces - 1; }               // call when the light changes
	update( x, z ) { // one room per frame, the nearest first
		if ( ! this.dirty.size ) return false; const far = i => { const r = this.rooms[ i ]; return Math.hypot( Math.max( r.min.x - x, x - r.max.x, 0 ), Math.max( r.min.z - z, z - r.max.z, 0 ) ); };
		this.capture( [ ...this.dirty ].reduce( ( a, b ) => far( b ) < far( a ) ? b : a ) ); if ( ! this.dirty.size && this.again > 0 ) this.invalidate( this.again ); return true;
	}
	fade( dt, span = 1.1 ) { // true while pictures are still on their way; every step takes a share of what is left, so that the whole way is an even S curve
		if ( ! this.way.size ) return false; const a = this.array, r = this.renderer, old = r.getRenderTarget(), auto = r.autoClear, u = this._mix.material.uniforms, s = t => t * t * ( 3 - 2 * t ); r.autoClear = false; u.next.value = a.next.texture;
		for ( const [ i, t ] of this.way ) { const n = Math.min( 1, t + dt / span ); u.layer.value = i; u.share.value = n >= 1 ? 1 : ( s( n ) - s( t ) ) / ( 1 - s( t ) ); for ( let l = 0; l < a.levels; l ++ ) { u.level.value = l; r.setRenderTarget( a.target, i, l ); r.render( this._mixScene, this._octCam ); } if ( n >= 1 ) this.way.delete( i ); else this.way.set( i, n ); }
		r.setRenderTarget( old ); r.autoClear = auto; return true;
	}
	_initArray( size ) {
		const levels = Math.log2( Math.max( 256, this.cube.width ) ) - 2;
		const make = () => { const t = new THREE.WebGLArrayRenderTarget( size, size, this.rooms.length, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter } ); t.texture.generateMipmaps = false;
		for ( let l = 0; l < levels; l ++ ) t.texture.mipmaps.push( { width: size >> l, height: size >> l } ); return t; }, t = make(), next = make();
		this.way = new Map(); this.again = 0; this._mix = new THREE.Mesh( new THREE.PlaneGeometry( 2, 2 ), new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, transparent: true, uniforms: { next: { value: null }, layer: { value: 0 }, level: { value: 0 }, share: { value: 1 } },
			vertexShader: 'in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }',
			fragmentShader: 'precision highp float; uniform highp sampler2DArray next; uniform int layer, level; uniform float share; out vec4 o; void main(){ o = vec4( texelFetch( next, ivec3( ivec2( gl_FragCoord.xy ), layer ), level ).rgb, share ); }' } ) ); this._mix.frustumCulled = false; this._mixScene = new THREE.Scene(); this._mixScene.add( this._mix );
		this.array = { target: t, next, texture: t.texture, size, levels, rooms: this.rooms };
		this._oct = new THREE.Mesh( new THREE.PlaneGeometry( 2, 2 ), new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { env: { value: null }, lod: { value: 0 }, size: { value: 0 } },
			vertexShader: 'in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }',
			fragmentShader: `precision highp float; uniform samplerCube env; uniform float lod, size; out vec4 o;
				void main(){ vec2 e = ( gl_FragCoord.xy - 1. )/( size - 2. )*2. - 1.;                       // one texel border holds the wrapped neighbour
					if( abs( e.x ) > 1. ) e = vec2( sign( e.x )*2. - e.x, -e.y ); if( abs( e.y ) > 1. ) e = vec2( -e.x, sign( e.y )*2. - e.y );
					vec3 d = vec3( e.x, 1. - abs( e.x ) - abs( e.y ), e.y ); if( d.y < 0. ) d.xz = ( 1. - abs( d.zx ) )*vec2( d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1. );
					o = vec4( textureLod( env, normalize( d ), lod ).rgb, 1. ); }` } ) ); this._oct.frustumCulled = false; this._octScene = new THREE.Scene(); this._octScene.add( this._oct ); this._octCam = new THREE.Camera();
	}
	_copy( i ) { const u = this._oct.material.uniforms, a = this.array, r = this.renderer, old = r.getRenderTarget(); u.env.value = this.one.texture; for ( let l = 0; l < a.levels; l ++ ) { u.lod.value = l; u.size.value = a.size >> l; r.setRenderTarget( a.next, i, l ); r.render( this._octScene, this._octCam ); } r.setRenderTarget( old ); }
	dispose() { this.cube.dispose(); this.pmrem.dispose(); this.one.dispose(); this.array?.target.dispose(); this.array?.next.dispose(); }
}

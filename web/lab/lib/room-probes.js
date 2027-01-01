// One HDR reflection probe per room, captured at runtime from the baked scene itself and prefiltered with three's PMREMGenerator (r188: a real cube map).
//   rooms: [ { name, min, max, position } ] (Vector3, metres). After capture each room has .texture for bake( material, { room } ).
//   array: true also copies every probe into one octahedral sampler2DArray, for meshes that are merged over several rooms (bake( material, { roomArray } )).
import * as THREE from 'three';
import { LIGHT } from './baked-material.js';

export class RoomProbes {
	constructor( renderer, scene, rooms, { size = 256, near = 0.05, far = 80, layer = null, array = false, octSize = 256 } = {} ) {
		this.renderer = renderer; this.scene = scene; this.rooms = rooms; this.pmrem = new THREE.PMREMGenerator( renderer );
		this.cube = new THREE.WebGLCubeRenderTarget( size, { type: THREE.HalfFloatType, generateMipmaps: false, minFilter: THREE.LinearFilter } );
		this.camera = new THREE.CubeCamera( near, far, this.cube ); if ( layer !== null ) this.camera.layers.set( layer );
		this.dirty = new Set( rooms.keys() ); const s = Math.max( 256, size );
		for ( const r of rooms ) { r.target = this.pmrem.fromCubemap( this.cube.texture ); r.texture = r.target.texture; } // empty (black) probes, so materials can be compiled before the first capture
		if ( array ) this._initArray( octSize );
	}
	// 6 faces + prefilter. The light state must be set before (uDay, uLamps, emitters).
	capture( i ) {
		const r = this.rooms[ i ], dither = LIGHT.uDither.value; LIGHT.uDither.value = 0; this.camera.position.copy( r.position ); this.camera.update( this.renderer, this.scene ); LIGHT.uDither.value = dither;
		this.pmrem.fromCubemap( this.cube.texture, r.target ); if ( this.array ) this._copy( i ); this.dirty.delete( i );
	}
	captureAll( bounces = 2 ) { for ( let b = 0; b < bounces; b ++ ) this.rooms.forEach( ( _, i ) => this.capture( i ) ); } // second round: the probes see each other's reflections
	invalidate() { this.rooms.forEach( ( _, i ) => this.dirty.add( i ) ); }               // call when the light changes
	update( currentRoom = 0 ) { if ( ! this.dirty.size ) return false; this.capture( this.dirty.has( currentRoom ) ? currentRoom : this.dirty.values().next().value ); return true; } // one room per frame, the visitor's room first
	_initArray( size ) {
		const t = new THREE.WebGLArrayRenderTarget( size, size, this.rooms.length, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter } ); t.texture.generateMipmaps = false;
		const levels = Math.log2( Math.max( 256, this.cube.width ) ) - 2; for ( let l = 0; l < levels; l ++ ) t.texture.mipmaps.push( { width: size >> l, height: size >> l } );
		this.array = { target: t, texture: t.texture, size, levels, rooms: this.rooms };
		this._oct = new THREE.Mesh( new THREE.PlaneGeometry( 2, 2 ), new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { env: { value: null }, lod: { value: 0 }, size: { value: 0 } },
			vertexShader: 'in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }',
			fragmentShader: `precision highp float; uniform samplerCube env; uniform float lod, size; out vec4 o;
				void main(){ vec2 e = ( gl_FragCoord.xy - 1. )/( size - 2. )*2. - 1.;                       // one texel border holds the wrapped neighbour
					if( abs( e.x ) > 1. ) e = vec2( sign( e.x )*2. - e.x, -e.y ); if( abs( e.y ) > 1. ) e = vec2( -e.x, sign( e.y )*2. - e.y );
					vec3 d = vec3( e.x, 1. - abs( e.x ) - abs( e.y ), e.y ); if( d.y < 0. ) d.xz = ( 1. - abs( d.zx ) )*vec2( d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1. );
					o = vec4( textureLod( env, normalize( d ), lod ).rgb, 1. ); }` } ) ); this._oct.frustumCulled = false; this._octScene = new THREE.Scene(); this._octScene.add( this._oct ); this._octCam = new THREE.Camera();
	}
	_copy( i ) { const u = this._oct.material.uniforms, a = this.array, r = this.renderer, old = r.getRenderTarget(); u.env.value = this.rooms[ i ].texture; for ( let l = 0; l < a.levels; l ++ ) { u.lod.value = l; u.size.value = a.size >> l; r.setRenderTarget( a.target, i, l ); r.render( this._octScene, this._octCam ); } r.setRenderTarget( old ); }
	dispose() { this.cube.dispose(); this.pmrem.dispose(); this.rooms.forEach( r => r.target.dispose() ); this.array?.target.dispose(); }
}

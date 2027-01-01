// Blender's AgX view (look "None", sRGB display) in three r188 as a 3D table instead of three's own AgXToneMapping, which is up to 14 codes brighter in the mid tones.
//   await installAgX( renderer, 'agx_57.bin' );            // before the first material is compiled; table from make_view_lut.py
//   renderer.toneMappingExposure = 2 ** ev;                // ev = exposure of the Blender scene (view_settings.exposure)
// Works for every material that three tone maps. Khronos PBR Neutral needs no table: THREE.NeutralToneMapping equals Blender's view within 1 code.
import * as THREE from 'three';
import { LIGHT } from './baked-material.js';

const GLSL = /* glsl */`uniform highp sampler3D viewLut;
vec3 CustomToneMapping( vec3 color ) { // log2 of linear FilmLight E-Gamut, 2^-12 to 2^5, table holds display light ^ ( 1 / 2.4 )
	const mat3 M = mat3( 0.5593711, 0.0762207, 0.0655267, 0.3047833, 0.7879718, 0.1645468, 0.1358456, 0.1358075, 0.7699265 );
	vec3 x = clamp( ( log2( max( M * color * toneMappingExposure, vec3( 1e-10 ) ) ) + 12.0 ) / 17.0, 0.0, 1.0 ); float n = float( textureSize( viewLut, 0 ).x );
	return pow( textureLod( viewLut, ( x * ( n - 1.0 ) + 0.5 ) / n, 0.0 ).rgb, vec3( 2.4 ) );
}`;
const EMPTY = 'vec3 CustomToneMapping( vec3 color ) { return color; }';

export async function installAgX( renderer, url ) {
	const answer = await fetch( url ); if ( ! answer.ok ) throw new Error( `view table ${ url }: ${ answer.status }` );
	const src = new Uint32Array( await answer.arrayBuffer() ), n = Math.round( Math.cbrt( src.length ) ), a = new Uint16Array( src.length * 4 ), half = Uint16Array.from( { length: 1024 }, ( _, i ) => THREE.DataUtils.toHalfFloat( i / 1023 ) );
	if ( n ** 3 !== src.length ) throw new Error( 'view table has a wrong size' );
	for ( let i = 0, k = 0; i < src.length; i ++ ) { const v = src[ i ]; a[ k ++ ] = half[ v & 1023 ]; a[ k ++ ] = half[ v >>> 10 & 1023 ]; a[ k ++ ] = half[ v >>> 20 & 1023 ]; a[ k ++ ] = 15360; }
	const t = new THREE.Data3DTexture( a, n, n, n ); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 8; t.needsUpdate = true;
	const c = THREE.ShaderChunk.tonemapping_pars_fragment; if ( ! c.includes( EMPTY ) && ! c.includes( GLSL ) ) throw new Error( `view-transform: CustomToneMapping not found, three ${ THREE.REVISION } differs from r188` );
	THREE.ShaderChunk.tonemapping_pars_fragment = c.replace( EMPTY, () => GLSL );
	LIGHT.viewLut = { value: t };                                                                             // reaches all materials that went through bake()
	THREE.Material.prototype.onBeforeCompile = function ( shader ) { shader.uniforms.viewLut = LIGHT.viewLut; }; // and all others without an own onBeforeCompile
	renderer.toneMapping = THREE.CustomToneMapping; return t;
}

// Two baked light states (day, lamps) for many instances of one mesh: one texel per instance and vertex, two layers.
//   day, lamps  Float32Array, 3 values per texel, order [ slot ][ vertex ], unit irradiance / pi
import * as THREE from 'three';
// float triple -> RGB9E5 word (shared exponent)
export function rgb9e5( r, g, b ) {
	const m = Math.min( Math.max( r, g, b, 0 ), 65408 ); if ( m < 1e-9 ) return 0;
	let e = Math.max( - 16, Math.floor( Math.log2( m ) ) ) + 1, s = 2 ** ( e - 9 ); if ( Math.round( m / s ) === 512 ) { e ++; s *= 2; }
	const q = v => Math.min( 511, Math.round( Math.max( v, 0 ) / s ) ); return ( ( ( e + 15 ) << 27 ) | ( q( b ) << 18 ) | ( q( g ) << 9 ) | q( r ) ) >>> 0;
}
export function vertexLightTexture( day, lamps, slots, count, half = false ) {
	const texels = slots * count, w = 2048, h = Math.ceil( texels / w ), H = THREE.DataUtils.toHalfFloat, data = half ? new Uint16Array( w * h * 8 ) : new Uint32Array( w * h * 2 );
	[ day, lamps ].forEach( ( d, k ) => { for ( let i = 0, o = k * w * h; i < texels; i ++, o ++ ) if ( half ) { data[ o * 4 ] = H( d[ i * 3 ] ); data[ o * 4 + 1 ] = H( d[ i * 3 + 1 ] ); data[ o * 4 + 2 ] = H( d[ i * 3 + 2 ] ); data[ o * 4 + 3 ] = 15360; } else data[ o ] = rgb9e5( d[ i * 3 ], d[ i * 3 + 1 ], d[ i * 3 + 2 ] ); } );
	const t = new THREE.DataArrayTexture( data, w, h, 2 ); t.format = half ? THREE.RGBAFormat : THREE.RGBFormat; t.type = half ? THREE.HalfFloatType : THREE.UnsignedInt5999Type; t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.unpackAlignment = 4; t.needsUpdate = true;
	return { texture: t, count };
}

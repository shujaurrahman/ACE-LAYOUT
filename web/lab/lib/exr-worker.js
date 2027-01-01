// Module worker: EXR (ZIP, PIZ, DWAA, DWAB ... half or float) -> RGB9E5 (4 byte per pixel, filterable in WebGL2) or RGBA16F.
// Message in: { id, url } or { id, buffer }, optional half: true, rows: 'top' | 'bottom'.  Message out: { id, width, height, data, ms_parse, ms_pack, bytes }
// ROW ORDER: EXRLoader returns the picture bottom row first (row 0 = v 0 in Blender's UV convention). glTF stores uv = ( u, 1 - v ) and expects the
// top row first. rows 'top' (default) therefore turns the rows round, so the file baked in Blender fits the uv1 of the exported glb with flipY = false.
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
const loader = new EXRLoader(); // default output: RGBA half float

function flipRows( a, w, h, c ) {
	const n = w * c, tmp = a.slice( 0, n );
	for ( let y = 0; y < h >> 1; y ++ ) { const p = y * n, q = ( h - 1 - y ) * n; tmp.set( a.subarray( p, p + n ) ); a.copyWithin( p, q, q + n ); a.set( tmp, q ); }
	return a;
}

// Half float bits -> shared exponent, integers only. Half and RGB9E5 use the same exponent bias (15).
export function packRGB9E5( h ) {
	const n = h.length >> 2, out = new Uint32Array( n );
	for ( let i = 0, j = 0; i < n; i ++, j += 4 ) {
		let r = h[ j ], g = h[ j + 1 ], b = h[ j + 2 ];
		if ( r & 0x8000 ) r = 0; if ( g & 0x8000 ) g = 0; if ( b & 0x8000 ) b = 0;          // negative -> 0
		if ( r > 0x7bff ) r = 0x7bff; if ( g > 0x7bff ) g = 0x7bff; if ( b > 0x7bff ) b = 0x7bff; // Inf, NaN -> 65504
		let er = r >> 10, eg = g >> 10, eb = b >> 10;
		let mr = r & 1023, mg = g & 1023, mb = b & 1023;
		if ( er ) mr |= 1024; else er = 1; if ( eg ) mg |= 1024; else eg = 1; if ( eb ) mb |= 1024; else eb = 1;
		let e = er > eg ? er : eg; if ( eb > e ) e = eb;
		let sr = e - er + 2, sg = e - eg + 2, sb = e - eb + 2;
		let qr = ( mr + ( 1 << sr - 1 ) ) >> sr, qg = ( mg + ( 1 << sg - 1 ) ) >> sg, qb = ( mb + ( 1 << sb - 1 ) ) >> sb;
		if ( qr > 511 || qg > 511 || qb > 511 ) { // rounding overflow: one exponent up
			e ++; sr ++; sg ++; sb ++; qr = ( mr + ( 1 << sr - 1 ) ) >> sr; qg = ( mg + ( 1 << sg - 1 ) ) >> sg; qb = ( mb + ( 1 << sb - 1 ) ) >> sb;
			if ( e > 30 ) { e = 30; if ( qr > 511 ) qr = 511; if ( qg > 511 ) qg = 511; if ( qb > 511 ) qb = 511; }
		}
		out[ i ] = ( qr | qg << 9 | qb << 18 | ( e + 1 ) << 27 ) >>> 0;
	}
	return out;
}

if ( typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope ) self.onmessage = async ( { data: m } ) => {
	try {
		const buffer = m.buffer || await ( await fetch( m.url ) ).arrayBuffer(), t0 = performance.now();
		const img = loader.parse( buffer ), t1 = performance.now(), data = m.half ? img.data : packRGB9E5( img.data );
		if ( m.rows !== 'bottom' ) flipRows( data, img.width, img.height, m.half ? 4 : 1 );
		const t2 = performance.now();
		self.postMessage( { id: m.id, width: img.width, height: img.height, data, ms_parse: t1 - t0, ms_pack: t2 - t1, bytes: buffer.byteLength }, [ data.buffer ] );
	} catch ( e ) { self.postMessage( { id: m.id, error: String( e ) } ); }
};

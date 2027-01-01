// Small helpers shared by all lab pages. No dependency except three.
import * as THREE from 'three';

export const sleep = ms => new Promise( r => setTimeout( r, ms ) );
export const frame = () => new Promise( r => requestAnimationFrame( r ) );
export const pct = ( a, p ) => { const s = [ ...a ].sort( ( x, y ) => x - y ); return s.length ? s[ Math.min( s.length - 1, Math.floor( p * s.length ) ) ] : NaN; };
export const median = a => pct( a, 0.5 );
export const r = ( x, d = 3 ) => typeof x === 'number' ? + x.toFixed( d ) : Array.from( x, v => + v.toFixed( d ) );

export function makeRenderer( { w = innerWidth, h = innerHeight, dpr = 1, ...o } = {} ) {
	const renderer = new THREE.WebGLRenderer( { antialias: false, powerPreference: 'high-performance', ...o } );
	renderer.setPixelRatio( dpr ); renderer.setSize( w, h ); document.body.style.margin = 0; document.body.appendChild( renderer.domElement );
	return renderer;
}

// Linear scene-referred read-back: renders into a float target (no tone mapping, no colour conversion) and returns RGBA floats.
export function renderFloat( renderer, scene, camera, w, h ) {
	const rt = new THREE.WebGLRenderTarget( w, h, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter } );
	const old = renderer.getRenderTarget(); renderer.setRenderTarget( rt ); renderer.render( scene, camera );
	const px = new Float32Array( w * h * 4 ); renderer.readRenderTargetPixels( rt, 0, 0, w, h, px );
	renderer.setRenderTarget( old ); rt.dispose(); return px;
}

// GPU time per named pass with EXT_disjoint_timer_query_webgl2. One query may be open at a time. Results arrive some frames later: call poll() once per frame.
export class GpuTimer {
	constructor( renderer ) { this.gl = renderer.getContext(); this.ext = this.gl.getExtension( 'EXT_disjoint_timer_query_webgl2' ); this.free = []; this.wait = []; this.ms = {}; this.open = null; this.disjoint = 0; }
	begin( name ) { if ( ! this.ext || this.open ) return; const q = this.free.pop() || this.gl.createQuery(); this.gl.beginQuery( this.ext.TIME_ELAPSED_EXT, q ); this.open = { name, q }; }
	end() { if ( ! this.open ) return; this.gl.endQuery( this.ext.TIME_ELAPSED_EXT ); this.wait.push( this.open ); this.open = null; }
	poll() {
		if ( ! this.ext ) return; const gl = this.gl, bad = gl.getParameter( this.ext.GPU_DISJOINT_EXT ); if ( bad ) this.disjoint ++;
		while ( this.wait.length && gl.getQueryParameter( this.wait[ 0 ].q, gl.QUERY_RESULT_AVAILABLE ) ) {
			const { name, q } = this.wait.shift(), ns = gl.getQueryParameter( q, gl.QUERY_RESULT );
			if ( ! bad ) ( this.ms[ name ] ||= [] ).push( ns / 1e6 ); this.free.push( q );
		}
	}
	async drain() { for ( let i = 0; i < 200 && this.wait.length; i ++ ) { this.gl.flush(); await sleep( 5 ); this.poll(); } }
	report() { const o = {}; for ( const k in this.ms ) o[ k ] = { median: r( median( this.ms[ k ] ) ), p95: r( pct( this.ms[ k ], 0.95 ) ), min: r( Math.min( ...this.ms[ k ] ) ), n: this.ms[ k ].length }; return o; }
}

// Two independent numbers for one piece of GPU work. The GPU is shared and changes its clock, so: timer query (median and minimum) while the GPU is kept busy,
// and wall time of batches closed by a blocking 1-pixel read-back (best and median batch). For off-screen work give the target that is written last:
// a read-back from the canvas does not wait for passes that never touch the canvas.
export async function measure( renderer, fn, { n = 40, batches = 7, warm = 10, target = null } = {} ) {
	const gl = renderer.getContext(), t = new GpuTimer( renderer ), px = new Uint8Array( 4 ), half = new Uint16Array( 4 ), walls = []; let cpu = 0;
	const sync = () => { const old = renderer.getRenderTarget(); if ( target ) renderer.readRenderTargetPixels( target, 0, 0, 1, 1, half, target.isWebGLCubeRenderTarget || target.texture.isCubeTexture ? 5 : undefined ); else { renderer.setRenderTarget( null ); gl.readPixels( 0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px ); } renderer.setRenderTarget( old ); };
	for ( let i = 0; i < warm; i ++ ) fn( i ); sync();
	for ( let b = 0; b < batches; b ++ ) { const t0 = performance.now(); for ( let i = 0; i < n; i ++ ) { const c = performance.now(); fn( i ); cpu += performance.now() - c; } sync(); walls.push( ( performance.now() - t0 ) / n ); await sleep( 0 ); }
	for ( let b = 0; b < batches; b ++ ) { for ( let i = 0; i < 12; i ++ ) { t.begin( 'x' ); fn( i ); t.end(); } gl.flush(); await sleep( 0 ); t.poll(); }
	await t.drain(); const q = t.ms.x || [ NaN ];
	return { gpu_ms: r( median( q ) ), gpu_min_ms: r( Math.min( ...q ) ), wall_ms: r( Math.min( ...walls ) ), wall_median_ms: r( median( walls ) ), cpu_ms: r( cpu / n / batches ) };
}

export function finish( o ) {
	window.__result = o; const pre = document.createElement( 'pre' ); pre.textContent = JSON.stringify( o, null, 1 );
	pre.style.cssText = 'position:absolute;left:8px;top:8px;margin:0;font:11px/1.35 ui-monospace,monospace;color:#fff;background:#0008;padding:8px;max-height:95vh;overflow:auto'; if ( ! new URLSearchParams( location.search ).has( 'clean' ) ) document.body.appendChild( pre );
}

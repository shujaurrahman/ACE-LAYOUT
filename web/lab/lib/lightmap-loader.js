// Loads baked HDR light maps (EXR) in a small worker pool as RGB9E5 textures. Row order fits the uv1 of a glb (see exr-worker.js).
import * as THREE from 'three';
export class LightmapLoader {
	constructor( workers = Math.min( 4, ( navigator.hardwareConcurrency || 4 ) - 1 ) ) {
		this.next = 0; this.jobs = new Map(); this.id = 0;
		this.pool = Array.from( { length: Math.max( 1, workers ) }, () => { const w = new Worker( new URL( './exr-worker.js', import.meta.url ), { type: 'module' } ); w.onmessage = e => { const j = this.jobs.get( e.data.id ); this.jobs.delete( e.data.id ); e.data.error ? j.no( new Error( e.data.error ) ) : j.ok( e.data ); }; w.onerror = e => { for ( const j of this.jobs.values() ) j.no( new Error( e.message || 'worker failed' ) ); }; return w; } );
	}
	decode( msg, transfer = [] ) { const id = ++ this.id; return new Promise( ( ok, no ) => { this.jobs.set( id, { ok, no } ); this.pool[ this.next ++ % this.pool.length ].postMessage( { id, ...msg }, transfer ); } ); }
	async load( url, { half = false } = {} ) {
		const d = await this.decode( { url: new URL( url, location.href ).href, half } );
		const t = half ? new THREE.DataTexture( d.data, d.width, d.height, THREE.RGBAFormat, THREE.HalfFloatType ) : new THREE.DataTexture( d.data, d.width, d.height, THREE.RGBFormat, THREE.UnsignedInt5999Type );
		t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = false; t.unpackAlignment = 4;
		t.colorSpace = THREE.NoColorSpace; t.channel = 1; t.needsUpdate = true; t.userData = { ms_parse: d.ms_parse, ms_pack: d.ms_pack, bytes: d.bytes };
		t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; // free the 16 MB CPU copy after the upload
		return t;
	}
	dispose() { this.pool.forEach( w => w.terminate() ); }
}

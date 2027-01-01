// Occlusion culling in the plan. All walls stand upright and reach the ceiling, so "what hides what" is a question in two dimensions.
// Every frame a ring of distances, one per direction, is filled with the walls around the visitor and cut to the horizontal view angle.
// An object is drawn if any part of its footprint is nearer than the wall in that direction. No stored visibility sets, no GPU read-back, doors may move.
//
// walls: [ x0, z0, x1, z1 ] in metres, opaque from floor to ceiling. Leave out glass, open doors and everything that ends below the ceiling.
import * as THREE from 'three';

const TAU = Math.PI * 2, d = new THREE.Vector3(), inv = new THREE.Matrix4();

export class PlanVisibility {
	constructor( walls, { bins = 2048, eps = .05, grow = .001 } = {} ) {                                                           // grow closes gaps between two walls. .01 already hid narrow slits (up to 342 pixels of a desk leg), .001 none
		this.walls = walls.map( w => [ w[ 0 ] - grow, w[ 1 ] - grow, w[ 2 ] + grow, w[ 3 ] + grow ] ); this.n = bins; this.eps = eps; this.depth = new Float32Array( bins ); this.x = 0; this.z = 0;
		this.ux = new Float32Array( bins ); this.uz = new Float32Array( bins ); for ( let i = 0; i < bins; i ++ ) { const a = ( i + .5 ) / bins * TAU; this.ux[ i ] = Math.cos( a ); this.uz[ i ] = Math.sin( a ); }
	}
	// Call first, once per frame. The planar mirror sees in the same directions, so one call serves both passes. Without a camera: full circle around x, z (probe capture).
	look( camera, x = 0, z = 0 ) {
		const { depth, n } = this;
		if ( camera ) {
			camera.updateMatrixWorld(); const e = camera.matrixWorld.elements; this.x = e[ 12 ]; this.z = e[ 14 ]; inv.multiplyMatrices( camera.matrixWorld, camera.projectionMatrixInverse );
			const mid = Math.atan2( - e[ 10 ], - e[ 8 ] ); let lo = 0, hi = 0;
			for ( const [ a, b ] of [ [ - 1, - 1 ], [ 1, - 1 ], [ - 1, 1 ], [ 1, 1 ] ] ) { d.set( a, b, .5 ).applyMatrix4( inv ); let t = Math.atan2( d.z - this.z, d.x - this.x ) - mid; t -= Math.round( t / TAU ) * TAU; lo = Math.min( lo, t ); hi = Math.max( hi, t ); }
			d.set( 0, e[ 9 ] < 0 ? 1 : - 1, 0 ).transformDirection( camera.matrixWorldInverse );                                   // straight up or down in view space
			const up = Math.tan( camera.fov * Math.PI / 360 ) / camera.zoom, pole = d.z < - 1e-6 && Math.abs( d.y / d.z ) < up && Math.abs( d.x / d.z ) < up * camera.aspect;
			if ( pole || hi - lo > Math.PI ) depth.fill( 1e9 );                                                                        // straight up or down is in the picture: all directions are
			else { depth.fill( 0 ); const a = Math.floor( ( mid + lo ) / TAU * n ) - 1, b = Math.ceil( ( mid + hi ) / TAU * n ) + 1; for ( let i = a; i <= b; i ++ ) depth[ ( i % n + n ) % n ] = 1e9; }
		} else { this.x = x; this.z = z; depth.fill( 1e9 ); }
		for ( const w of this.walls ) this.#rect( w, true );
		return this;
	}
	// From behind a pane: walls behind it do not count, walls that cross its line count only in front of it. side = { n: [ x, z ], d, side: 1 | -1 }
	before( camera, side ) {
		const all = this.walls, { n: [ nx, nz ], d, side: s } = side, h = ( x, z ) => s * ( nx * x + nz * z - d );
		this.walls = all.map( w => { const k = [ h( w[ 0 ], w[ 1 ] ), h( w[ 2 ], w[ 1 ] ), h( w[ 2 ], w[ 3 ] ), h( w[ 0 ], w[ 3 ] ) ]; if ( Math.max( ...k ) < .005 ) return null; if ( Math.min( ...k ) >= 0 ) return w; const r = w.slice(); if ( Math.abs( nx ) > .999 ) r[ s * nx > 0 ? 0 : 2 ] = d * nx; else if ( Math.abs( nz ) > .999 ) r[ s * nz > 0 ? 1 : 3 ] = d * nz; else return null; return r; } ).filter( Boolean );
		this.look( camera ); this.walls = all; return this;
	}
	// is any part of the footprint in view? rect = [ x0, z0, x1, z1 ]
	sees( rect ) { return this.#rect( rect, false ); }
	#rect( [ x0, z0, x1, z1 ], wall ) {
		const { x, z } = this, e = wall ? 0 : .05; if ( x > x0 - e && x < x1 + e && z > z0 - e && z < z1 + e ) return ! wall;          // on the very edge of a box the angles are worthless
		return ( x <= x0 && this.#edge( x0, z0, x0, z1, wall ) ) || ( x >= x1 && this.#edge( x1, z0, x1, z1, wall ) ) || ( z <= z0 && this.#edge( x0, z0, x1, z0, wall ) ) || ( z >= z1 && this.#edge( x0, z1, x1, z1, wall ) );
	}
	#edge( ax, az, bx, bz, wall ) {
		const { depth, ux, uz, n, eps } = this; ax -= this.x; az -= this.z; bx -= this.x; bz -= this.z;
		let a = Math.atan2( az, ax ) / TAU * n, b = Math.atan2( bz, bx ) / TAU * n; b -= Math.round( ( b - a ) / n ) * n; if ( b < a ) { const t = a; a = b; b = t; }
		const nx = bz - az, nz = ax - bx, c = nx * ax + nz * az;                                                                     // distance along direction u to the line of the edge: c / dot( normal, u )
		const i0 = Math.ceil( a - .5 ), i1 = Math.floor( b - .5 );
		for ( let i = i0; i <= i1; i ++ ) { const k = ( i % n + n ) % n; if ( depth[ k ] === 0 ) continue; const t = c / ( nx * ux[ k ] + nz * uz[ k ] ); if ( wall ) { if ( t > 0 && t < depth[ k ] ) depth[ k ] = t; } else if ( t < depth[ k ] + eps ) return true; }
		if ( ! wall ) { const near = Math.min( Math.hypot( ax, az ), Math.hypot( bx, bz ) ); for ( const i of [ i0 - 1, i1 + 1 ] ) { const k = ( i % n + n ) % n; if ( depth[ k ] > 0 && near < depth[ k ] + eps ) return true; } } // things thinner than one step
		return false;
	}
	// items: [ { object, rects } ]; one mesh merged from several things has several rects. three's own frustum test still runs afterwards.
	apply( items ) { for ( const it of items ) it.object.visible = this.any( it ); }
	any( it ) { const R = it.rects; if ( R.length === 1 ) return this.sees( R[ 0 ] ); it.all ||= [ Math.min( ...R.map( q => q[ 0 ] ) ), Math.min( ...R.map( q => q[ 1 ] ) ), Math.max( ...R.map( q => q[ 2 ] ) ), Math.max( ...R.map( q => q[ 3 ] ) ) ]; if ( ! this.sees( it.all ) ) return false; for ( let i = 0; i < R.length; i ++ ) if ( this.sees( R[ i ] ) ) return true; return false; } // first the box around all
	// Moves the visible instances to the front and sets count. "bakeSlot" keeps the original number for the baked light (bake( material, { vertex: { slot: true } } )).
	instances( mesh, rects ) {
		const s = mesh.userData.all ||= { matrix: mesh.instanceMatrix.array.slice(), key: '' }, on = []; for ( let i = 0; i < rects.length; i ++ ) if ( this.sees( rects[ i ] ) ) on.push( i );
		const key = on.join(); mesh.visible = on.length > 0; if ( key === s.key ) return; s.key = key; mesh.count = on.length;
		const slot = mesh.geometry.attributes.bakeSlot; on.forEach( ( i, k ) => { mesh.instanceMatrix.array.set( s.matrix.subarray( i * 16, i * 16 + 16 ), k * 16 ); if ( slot ) slot.array[ k ] = i; } ); mesh.instanceMatrix.needsUpdate = true; if ( slot ) slot.needsUpdate = true;
	}
}
export const before = ( r, { n: [ nx, nz ], d, side } ) => side * ( nx * ( side * nx > 0 ? r[ 2 ] : r[ 0 ] ) + nz * ( side * nz > 0 ? r[ 3 ] : r[ 1 ] ) - d ) > .003;   // does the footprint reach in front of the pane?
export const footprint = object => { const b = new THREE.Box3().setFromObject( object ); return [ b.min.x, b.min.z, b.max.x, b.max.z ]; };

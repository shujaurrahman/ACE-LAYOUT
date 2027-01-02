// Frame times as the visitor gets them, and a pixel ratio that follows them.
const pct = ( a, p ) => { const s = [ ...a ].sort( ( x, y ) => x - y ); return s.length ? s[ Math.min( s.length - 1, Math.floor( p * s.length ) ) ] : 0; }, r = ( v, n = 2 ) => + v.toFixed( n );

// Intervals between animation frames. The browser rounds them to the refresh of the screen: they show missed frames, never the reserve.
export class FrameStats {
	constructor( n = 240 ) { this.n = n; this.ms = []; this.last = 0; }
	tick( now ) { const dt = now - this.last; this.last = now; if ( dt > 0 && dt < 250 ) { this.ms.push( dt ); if ( this.ms.length > this.n ) this.ms.shift(); } return dt; } // longer gaps are a hidden tab, not a slow frame
	report() { const a = this.ms; return { frames: a.length, p50: r( pct( a, .5 ), 2 ), p95: r( pct( a, .95 ), 2 ), p99: r( pct( a, .99 ), 2 ), share_20ms: r( a.filter( x => x <= 20 ).length / a.length, 3 ) }; }
}

// Interval of the animation frames while nothing is drawn. Call it on the loading screen. 16.7 or 8.3 ms normally, but 33.3 ms when Chrome saves energy (low battery).
export async function screenPeriod( n = 20 ) { const a = []; let last = 0; for ( let i = 0; i <= n; i ++ ) { const t = await new Promise( requestAnimationFrame ); if ( i ) a.push( t - last ); last = t; } return pct( a, .5 ); }

// How finely the office is drawn while the visitor moves. The picture on the screen and what it remembers always keep one size: a change of that size is seen as a jump. Only the drawing behind it gets
// coarser (scale, 1 = full), and it glides there so slowly that no two pictures differ visibly; steady.js makes full sharpness of it again. At rest everything is drawn in full size anyway.
// Only pictures that really came late count, and only when it lasts: a quarter of 24 pictures, twice in a row. One stutter (another program, a picture that is loaded) changes nothing. If a step did not help,
// the browser is the limit and not the picture: it is taken back. Up slowly, and a height that had to be given up is tried again only after a long good time.
// (The graphics clock of the browser, EXT_disjoint_timer_query, is no help: the chip slows down on purpose while it has time. On this Mac it says 22 ms where every picture is ready after 16.7.)
export class Pace {
	constructor( renderer, { min = .75, max = 1.5, slow = 20, period = 1000 / 60, down = .3, up = .1, onChange = () => {} } = {} ) {
		const ratio = Math.min( devicePixelRatio, max ); Object.assign( this, { ratio, slow, period, down, up, onChange, low: Math.min( 1, min / ratio ), scale: 1, goal: 1, cap: 1, a: [], wait: 60, bad: 0, good: 0, tried: null, raised: false } );
		renderer.setPixelRatio( ratio ); onChange( ratio );
	}
	/** once before every picture while the visitor moves; dt in ms */
	tick( dt ) {
		if ( dt > 250 ) { this.a.length = 0; return; } const d = this.goal - this.scale, s = Math.min( dt, 34 ) / 1000;
		if ( d ) { this.scale += Math.max( - this.down * s, Math.min( this.up * s, d ) ); this.onChange( this.ratio * this.scale ); this.wait = 12; return; }
		if ( this.wait -- > 0 ) return; this.a.push( dt ); if ( this.a.length < 24 ) return;
		const late = pct( this.a, .75 ), before = this.tried; this.a.length = 0;
		if ( late > Math.max( this.slow, this.period * 1.25 ) ) {
			this.good = 0; if ( ++ this.bad < 2 ) return; this.bad = 0; this.tried = null;
			if ( before && late > before.late * .9 ) { this.period = late; this.goal = before.scale; return; }                                   // no help: limited by the browser
			if ( this.raised ) this.cap = this.scale * .95; this.raised = false; if ( this.scale > this.low ) { this.tried = { late, scale: this.scale }; this.goal = Math.max( this.low, this.scale * Math.max( .7, Math.sqrt( 15 / late ) ) ); }
		} else { this.bad = 0; this.tried = null; if ( ++ this.good % 8 === 0 ) { if ( this.good >= 150 ) { this.cap = 1; this.good = 0; } if ( this.scale < this.cap ) { this.raised = true; this.goal = Math.min( this.cap, this.scale * 1.08 ); } } }
	}
}

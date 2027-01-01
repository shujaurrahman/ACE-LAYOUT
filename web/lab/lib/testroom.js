// Synthetic two-room office made of boxes, with its own GPU light baker (day and lamps apart) and a path-traced reference camera.
// Only for the lab pages: it gives real baked light and a ground truth for reflections without Blender.
import * as THREE from 'three';

// name, min, max, material, room, visible faces
const B = ( mat, room, min, max, faces = 'px nx py ny pz nz' ) => ( { mat, room, min, max, faces: faces.split( ' ' ) } );
const T = 0.15; // wall thickness
export const ROOMS = { A: { min: [ 0, 0, 0 ], max: [ 8, 2.8, 6 ] }, B: { min: [ 8.15, 0, 0 ], max: [ 13, 2.8, 6 ] } };
export const MATS = { // linear albedo, roughness, metalness
	plaster: { c: [ .78, .76, .72 ], r: .85 }, stone: { c: [ .56, .52, .46 ], r: .3 }, oak: { c: [ .27, .17, .1 ], r: .5 }, teal: { c: [ .02, .13, .13 ], r: .6 },
	metal: { c: [ .05, .042, .035 ], r: .35 }, fabric: { c: [ .3, .28, .25 ], r: .9 } };
const boxes = [
	B( 'stone', 'A', [ - .2, - .2, - .2 ], [ 8.075, 0, 6.2 ], 'py' ), B( 'stone', 'B', [ 8.075, - .2, - .2 ], [ 13.2, 0, 6.2 ], 'py' ),
	B( 'plaster', 'A', [ - .2, 2.8, - .2 ], [ 8.075, 3, 6.2 ], 'ny' ), B( 'plaster', 'B', [ 8.075, 2.8, - .2 ], [ 13.2, 3, 6.2 ], 'ny' ),
	B( 'plaster', 'A', [ - .2, 0, 0 ], [ 0, 2.8, 6 ], 'px' ), B( 'plaster', 'A', [ 0, 0, 6 ], [ 8.075, 2.8, 6.2 ], 'nz' ), B( 'plaster', 'B', [ 8.075, 0, 6 ], [ 13, 2.8, 6.2 ], 'nz' ),
	B( 'teal', 'B', [ 13, 0, 0 ], [ 13.2, 2.8, 6 ], 'nx' ), B( 'plaster', 'B', [ 8.15, 0, - .2 ], [ 13, 2.8, 0 ], 'pz' ),
	// window wall of room A: sill, head, sides, mullions (the sky panel is a light behind it)
	B( 'plaster', 'A', [ 0, 0, - .2 ], [ 8.15, .45, 0 ], 'pz py' ), B( 'plaster', 'A', [ 0, 2.55, - .2 ], [ 8.15, 2.8, 0 ], 'pz ny' ), B( 'plaster', 'A', [ 0, .45, - .2 ], [ .8, 2.55, 0 ], 'pz px' ), B( 'plaster', 'A', [ 7.2, .45, - .2 ], [ 8.15, 2.55, 0 ], 'pz nx' ),
	...[ 2.05, 3.65, 5.25 ].map( x => B( 'metal', 'A', [ x, .45, - .12 ], [ x + .06, 2.55, - .04 ], 'px nx pz' ) ),
	// partition between the rooms: solid, glass field 2.2-4.6 (left open here), door opening 4.6-5.6, head
	B( 'plaster', 'A', [ 8, 0, 0 ], [ 8.075, 2.8, 2.2 ], 'nx pz' ), B( 'plaster', 'B', [ 8.075, 0, 0 ], [ 8.15, 2.8, 2.2 ], 'px pz' ),
	B( 'plaster', 'A', [ 8, 2.4, 2.2 ], [ 8.075, 2.8, 6 ], 'nx ny' ), B( 'plaster', 'B', [ 8.075, 2.4, 2.2 ], [ 8.15, 2.8, 6 ], 'px ny' ),
	B( 'metal', 'A', [ 8.04, 0, 4.56 ], [ 8.11, 2.4, 4.62 ], 'px nx pz nz' ), B( 'plaster', 'A', [ 8, 0, 5.6 ], [ 8.075, 2.4, 6 ], 'nx nz' ), B( 'plaster', 'B', [ 8.075, 0, 5.6 ], [ 8.15, 2.4, 6 ], 'px nz' ),
	// furniture; the undersides (ny) are needed by the floor mirror: it looks at everything from below and would see through open bottoms
	B( 'oak', 'A', [ 0, 0, .6 ], [ .45, 2.2, 3.6 ], 'px py pz nz ny' ), B( 'oak', 'A', [ 2.6, .7, 2.2 ], [ 5.6, .74, 3.4 ] ), B( 'metal', 'A', [ 3, 0, 2.7 ], [ 3.08, .7, 2.9 ], 'px nx pz nz ny' ), B( 'metal', 'A', [ 5.12, 0, 2.7 ], [ 5.2, .7, 2.9 ], 'px nx pz nz ny' ),
	B( 'fabric', 'A', [ 3.4, .4, 3.7 ], [ 3.9, .48, 4.2 ] ), B( 'fabric', 'A', [ 3.4, .48, 4.14 ], [ 3.9, .9, 4.2 ] ), B( 'fabric', 'A', [ 4.4, .4, 3.7 ], [ 4.9, .48, 4.2 ] ), B( 'fabric', 'A', [ 4.4, .48, 4.14 ], [ 4.9, .9, 4.2 ] ),
	B( 'metal', 'A', [ 3.62, 0, 3.92 ], [ 3.68, .4, 3.98 ], 'px nx pz nz ny' ), B( 'metal', 'A', [ 4.62, 0, 3.92 ], [ 4.68, .4, 3.98 ], 'px nx pz nz ny' ),
	B( 'oak', 'B', [ 10, 0, 0 ], [ 12.4, .85, .5 ], 'px nx py pz ny' ), B( 'teal', 'A', [ 6.6, 0, .5 ], [ 7.1, .5, 1 ], 'px nx py pz nz ny' ),
];
const L = ( kind, o, u, v, e ) => ( { kind, o, u, v, e } );
const lights = [ // rectangles: corner, two edges, radiance; they shine to cross(u, v)
	L( 'day', [ .8, .45, - .19 ], [ 6.4, 0, 0 ], [ 0, 2.1, 0 ], [ 5.2, 6, 7 ] ),
	...[ 1.4, 4, 6.6 ].flatMap( x => [ 1.6, 4.4 ].map( z => L( 'lamps', [ x - .15, 2.795, z - .15 ], [ .3, 0, 0 ], [ 0, 0, .3 ], [ 52, 40, 27 ] ) ) ),
	...[ 9.5, 11.6 ].flatMap( x => [ 1.6, 4.4 ].map( z => L( 'lamps', [ x - .15, 2.795, z - .15 ], [ .3, 0, 0 ], [ 0, 0, .3 ], [ 52, 40, 27 ] ) ) ),
];

const V = ( a ) => new THREE.Vector3( ...a );
function face( b, f ) { const [ a, c, e ] = b.min, [ x, y, z ] = b.max, dx = x - a, dy = y - c, dz = z - e;
	return { px: [ [ x, c, z ], [ 0, 0, - dz ], [ 0, dy, 0 ], [ 1, 0, 0 ] ], nx: [ [ a, c, e ], [ 0, 0, dz ], [ 0, dy, 0 ], [ - 1, 0, 0 ] ], py: [ [ a, y, z ], [ dx, 0, 0 ], [ 0, 0, - dz ], [ 0, 1, 0 ] ],
		ny: [ [ a, c, e ], [ dx, 0, 0 ], [ 0, 0, dz ], [ 0, - 1, 0 ] ], pz: [ [ a, c, z ], [ dx, 0, 0 ], [ 0, dy, 0 ], [ 0, 0, 1 ] ], nz: [ [ x, c, e ], [ - dx, 0, 0 ], [ 0, dy, 0 ], [ 0, 0, - 1 ] ] }[ f ]; }

const TRACE = /* glsl */`
precision highp float; precision highp int;
uniform vec3 bMin[NB], bMax[NB], bCol[NB]; uniform vec2 bMat[NB]; uniform vec3 lO[NL], lU[NL], lV[NL], lE[NL]; uniform ivec2 lRange; uniform int uSeed;
uvec3 st; float rnd(){ st = st*1664525u + 1013904223u; st.x += st.y*st.z; st.y += st.z*st.x; st.z += st.x*st.y; st ^= st >> 16u; st.x += st.y*st.z; return float( st.x >> 8u ) / 16777216.0; }
void onb( vec3 n, out vec3 t, out vec3 b ){ t = normalize( abs( n.y ) < .9 ? cross( n, vec3( 0, 1, 0 ) ) : cross( n, vec3( 1, 0, 0 ) ) ); b = cross( n, t ); }
vec3 cosDir( vec3 n ){ float a = 6.2831853*rnd(), r = rnd(); vec3 t, b; onb( n, t, b ); return normalize( ( t*cos( a ) + b*sin( a ) )*sqrt( r ) + n*sqrt( 1.0 - r ) ); }
int hitBox( vec3 o, vec3 d, inout float tm, out vec3 n ){ int id = -1; vec3 inv = 1.0/( d + vec3( equal( d, vec3( 0 ) ) )*1e-9 ); for( int i = 0; i < NB; i ++ ){ vec3 a = ( bMin[i] - o )*inv, b = ( bMax[i] - o )*inv, lo = min( a, b ), hi = max( a, b ); float t0 = max( max( lo.x, lo.y ), lo.z ), t1 = min( min( hi.x, hi.y ), hi.z ); if( t0 < t1 && t0 > 1e-5 && t0 < tm ){ tm = t0; id = i; n = -sign( d )*vec3( equal( vec3( t0 ), lo ) ); } } if( id >= 0 ) n = normalize( n ); return id; }
int hitLight( vec3 o, vec3 d, inout float tm ){ int id = -1; for( int i = lRange.x; i < lRange.y; i ++ ){ vec3 n = cross( lU[i], lV[i] ); float dn = dot( d, n ); if( dn >= 0. ) continue; float t = dot( lO[i] - o, n )/dn; if( t <= 1e-4 || t >= tm ) continue; vec3 p = o + d*t - lO[i]; float a = dot( p, lU[i] )/dot( lU[i], lU[i] ), b = dot( p, lV[i] )/dot( lV[i], lV[i] ); if( a >= 0. && a <= 1. && b >= 0. && b <= 1. ){ tm = t; id = i; } } return id; }
// irradiance / pi from the light rectangles
vec3 direct( vec3 p, vec3 n ){ vec3 s = vec3( 0 ), nn; for( int i = lRange.x; i < lRange.y; i ++ ){ vec3 c = cross( lU[i], lV[i] ); float A = length( c ); vec3 q = lO[i] + lU[i]*rnd() + lV[i]*rnd() - p; float r2 = dot( q, q ), r = sqrt( r2 ); q /= r; float cs = dot( n, q ), cl = -dot( c/A, q ); if( cs <= 0. || cl <= 0. ) continue; float tm = r - 2e-3; if( hitBox( p, q, tm, nn ) < 0 ) s += lE[i]*cs*cl*A/( 3.14159265*r2 ); } return s; }
// incoming radiance / pi integral over the hemisphere (irradiance / pi), several bounces
vec3 gather( vec3 p, vec3 n ){ vec3 L = direct( p, n ), w = vec3( 1 ); for( int k = 0; k < BOUNCES; k ++ ){ vec3 d = cosDir( n ), m; float t = 1e9; int id = hitBox( p, d, t, m ); if( id < 0 ) break; w *= bCol[id]*( 1.0 - bMat[id].y ); p += d*t + m*1e-3; n = m; L += min( w*direct( p, n ), vec3( 6 ) ); } return L; } // clamp: no fireflies from sills right beside the light, the same in bake and reference
bool inside( vec3 p ){ for( int i = 0; i < NB; i ++ ) if( all( greaterThan( p, bMin[i] ) ) && all( lessThan( p, bMax[i] ) ) ) return true; return false; }`;
const FSQ = 'void main(){ gl_Position = vec4( position.xy, 0., 1. ); }';

export class TestRoom {
	constructor( renderer, { atlas = 1024, density = 46, bounces = 5 } = {} ) {
		this.renderer = renderer; this.size = atlas; this.group = new THREE.Group(); this.boxes = boxes; this.lights = lights;
		const faces = []; boxes.forEach( b => b.faces.forEach( f => { const [ o, u, v, n ] = face( b, f ).map( V ); faces.push( { b, o, u, v, n, w: Math.ceil( u.length() * density ) + 2, h: Math.ceil( v.length() * density ) + 2 } ); } ) );
		let x = 2, y = 2, row = 0; for ( const f of [ ...faces ].sort( ( a, b ) => b.h - a.h ) ) { if ( x + f.w + 2 > atlas ) { x = 2; y += row + 4; row = 0; } f.x = x; f.y = y; x += f.w + 4; row = Math.max( row, f.h ); if ( y + f.h > atlas ) throw new Error( 'atlas too small' ); }
		this.used = ( y + row ) / atlas;
		// meshes: one per room and material
		const parts = new Map(); faces.forEach( f => { const k = f.b.room + '_' + f.b.mat; ( parts.get( k ) || parts.set( k, [] ).get( k ) ).push( f ); } );
		this.meshes = {}; for ( const [ k, fs ] of parts ) { const P = [], N = [], U = [], U1 = [], R = [], I = []; for ( const f of fs ) { const i = P.length / 3; for ( const [ s, t ] of [ [ 0, 0 ], [ 1, 0 ], [ 1, 1 ], [ 0, 1 ] ] ) { P.push( ...f.o.clone().addScaledVector( f.u, s ).addScaledVector( f.v, t ) ); N.push( ...f.n ); U.push( s * f.u.length(), t * f.v.length() ); U1.push( ( f.x + .5 + s * ( f.w - 1 ) ) / atlas, ( f.y + .5 + t * ( f.h - 1 ) ) / atlas ); R.push( f.b.room === 'A' ? 0 : 1 ); } I.push( i, i + 1, i + 2, i, i + 2, i + 3 ); }
			const g = new THREE.BufferGeometry(); g.setAttribute( 'position', new THREE.Float32BufferAttribute( P, 3 ) ); g.setAttribute( 'normal', new THREE.Float32BufferAttribute( N, 3 ) ); g.setAttribute( 'uv', new THREE.Float32BufferAttribute( U, 2 ) ); g.setAttribute( 'uv1', new THREE.Float32BufferAttribute( U1, 2 ) ); g.setAttribute( 'room', new THREE.Float32BufferAttribute( R, 1 ) ); g.setIndex( I );
			const m = MATS[ k.slice( 2 ) ], mesh = new THREE.Mesh( g, new THREE.MeshStandardMaterial( { color: new THREE.Color().setRGB( ...m.c ), roughness: m.r } ) ); mesh.name = k; mesh.userData.room = k[ 0 ]; this.meshes[ k ] = mesh; this.group.add( mesh ); }
		this.emitters = lights.map( l => { const g = new THREE.BufferGeometry(), [ o, u, v ] = [ l.o, l.u, l.v ].map( V ); g.setAttribute( 'position', new THREE.Float32BufferAttribute( [ ...o, ...o.clone().add( u ), ...o.clone().add( u ).add( v ), ...o.clone().add( v ) ], 3 ) ); g.setIndex( [ 0, 1, 2, 0, 2, 3 ] ); const m = new THREE.Mesh( g, new THREE.MeshBasicMaterial() ); m.name = l.kind; m.userData.e = l.e; this.group.add( m ); return m; } );
		this.setLight( 1, 1 );
		const nd = lights.filter( l => l.kind === 'day' ).length; this.range = { day: [ 0, nd ], lamps: [ nd, lights.length ], all: [ 0, lights.length ] };
		this.uniforms = { bMin: { value: boxes.map( b => V( b.min ) ) }, bMax: { value: boxes.map( b => V( b.max ) ) }, bCol: { value: boxes.map( b => V( MATS[ b.mat ].c ) ) }, bMat: { value: boxes.map( b => new THREE.Vector2( MATS[ b.mat ].r, 0 ) ) }, lO: { value: lights.map( l => V( l.o ) ) }, lU: { value: lights.map( l => V( l.u ) ) }, lV: { value: lights.map( l => V( l.v ) ) }, lE: { value: lights.map( l => V( l.e ) ) }, lRange: { value: new THREE.Vector2() }, uSeed: { value: 0 } };
		this.defines = { NB: boxes.length, NL: lights.length, BOUNCES: bounces }; this.faces = faces; this.cam = new THREE.Camera(); this.fsq = new THREE.PlaneGeometry( 2, 2 );
	}
	setLight( day, lamps ) { this.emitters.forEach( m => m.material.color.setRGB( ...m.userData.e ).multiplyScalar( m.name === 'day' ? day : lamps ) ); }
	_pass( geo, mat, target, clear ) { const s = this._scene ||= new THREE.Scene(), m = this._mesh ||= new THREE.Mesh(); m.geometry = geo; m.material = mat; m.frustumCulled = false; s.add( m ); const r = this.renderer, ac = r.autoClear; r.autoClear = !! clear; r.setRenderTarget( target ); r.render( s, this.cam ); r.setRenderTarget( null ); r.autoClear = ac; }
	_rt( w, h, type = THREE.HalfFloatType ) { return new THREE.WebGLRenderTarget( w, h, { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } ); }
	_acc( geo, vs, fs, w, h, passes, uniforms = {} ) { const clear = new THREE.Color(); this.renderer.getClearColor( clear ); const ca = this.renderer.getClearAlpha(); this.renderer.setClearColor( 0, 0 ); this.renderer.getContext().getExtension( 'EXT_float_blend' );
		const acc = this._rt( w, h, THREE.FloatType ); acc.texture.minFilter = acc.texture.magFilter = THREE.NearestFilter; const mat = new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, defines: this.defines, uniforms: Object.assign( uniforms, this.uniforms ), vertexShader: vs, fragmentShader: fs, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor } );
		for ( let i = 0; i < passes; i ++ ) { this.uniforms.uSeed.value = i; this._pass( geo, mat, acc, i === 0 ); this.renderer.getContext().flush(); } mat.dispose(); this.renderer.setClearColor( clear, ca ); return acc; }
	// returns a half float light map (irradiance / pi, alpha 1), uv1, row 0 = v 0
	bake( kind, { passes = 48, spp = 6 } = {} ) {
		const A = this.size, P = [], W = [], N = [], I = []; this.faces.forEach( f => { const i = P.length / 2, e = 1 / ( f.w - 1 ) / 2, g = 1 / ( f.h - 1 ) / 2; for ( const [ s, t ] of [ [ 0, 0 ], [ 1, 0 ], [ 1, 1 ], [ 0, 1 ] ] ) { P.push( ( f.x + s * f.w ) / A * 2 - 1, ( f.y + t * f.h ) / A * 2 - 1 ); W.push( ...f.o.clone().addScaledVector( f.u, s ? 1 + e : - e ).addScaledVector( f.v, t ? 1 + g : - g ) ); N.push( ...f.n ); } I.push( i, i + 1, i + 2, i, i + 2, i + 3 ); } );
		const geo = new THREE.BufferGeometry(); geo.setAttribute( 'position', new THREE.Float32BufferAttribute( P, 2 ) ); geo.setAttribute( 'w', new THREE.Float32BufferAttribute( W, 3 ) ); geo.setAttribute( 'n', new THREE.Float32BufferAttribute( N, 3 ) ); geo.setIndex( I ); geo.boundingSphere = new THREE.Sphere();
		this.uniforms.lRange.value.set( ...this.range[ kind ] );
		const acc = this._acc( geo, 'in vec2 position; in vec3 w, n; out highp vec3 vW; flat out highp vec3 vN; void main(){ vW = w; vN = n; gl_Position = vec4( position, 0., 1. ); }',
			TRACE + `in vec3 vW; flat in vec3 vN; out vec4 o; void main(){ st = uvec3( gl_FragCoord.xy, uSeed + 7 ); vec3 p = vW + vN*2e-3; if( inside( p ) ){ o = vec4( 0 ); return; } vec3 s = vec3( 0 ); for( int i = 0; i < ${ spp }; i ++ ) s += gather( p, vN ); o = vec4( s, ${ spp }.0 ); }`, A, A, passes );
		// average, then fill three texels around every chart and inside covered areas
		let src = acc, tex; for ( let i = 0; i < 4; i ++ ) { const dst = this._rt( A, A ); this._pass( this.fsq, new THREE.RawShaderMaterial( { glslVersion: THREE.GLSL3, uniforms: { t: { value: src.texture } }, vertexShader: 'in vec3 position; ' + FSQ, fragmentShader: 'precision highp float; uniform sampler2D t; out vec4 o; void main(){ ivec2 c = ivec2( gl_FragCoord.xy ); vec4 a = texelFetch( t, c, 0 ); if( a.a <= 0. ) for( int y = -1; y < 2; y ++ ) for( int x = -1; x < 2; x ++ ) a += texelFetch( t, c + ivec2( x, y ), 0 ); o = a.a > 0. ? vec4( a.rgb/a.a, 1. ) : vec4( 0 ); }', depthTest: false } ), dst ); src.dispose(); src = dst; tex = dst.texture; }
		tex.channel = 1; tex.name = 'baked ' + kind; return tex;
	}
	// ground truth: path traced camera view with the same surface model (Lambert under a GGX coat, F0 0.04)
	reference( camera, w, h, { passes = 64, spp = 4, kind = 'all', floorRoughness = null, only } = {} ) {
		this.uniforms.lRange.value.set( ...this.range[ kind ] ); camera.updateMatrixWorld(); const old = this.uniforms.bMat.value.map( v => v.x ); if ( floorRoughness !== null ) boxes.forEach( ( b, i ) => { if ( b.mat === 'stone' ) this.uniforms.bMat.value[ i ].x = floorRoughness; } );
		const acc = this._acc( this.fsq, 'in vec3 position; ' + FSQ, TRACE + `uniform mat4 cW, cP; uniform vec2 res; out vec4 o;
			vec3 shade( vec3 ro, vec3 rd ){ float t = 1e9; vec3 n; int id = hitBox( ro, rd, t, n ), l = hitLight( ro, rd, t ); if( l >= 0 ) return lE[l]; if( id < 0 ) return vec3( 0 ); vec3 p = ro + rd*t + n*1e-3; vec3 tt, b; onb( n, tt, b ); float a = max( bMat[id].x*bMat[id].x, 1e-3 );
				vec3 v = vec3( dot( -rd, tt ), dot( -rd, b ), dot( -rd, n ) ), vh = normalize( vec3( a*v.xy, v.z ) ); float len = dot( vh.xy, vh.xy ); vec3 T1 = len > 0. ? vec3( -vh.y, vh.x, 0 )/sqrt( len ) : vec3( 1, 0, 0 ), T2 = cross( vh, T1 ); float r = sqrt( rnd() ), ph = 6.2831853*rnd(), t1 = r*cos( ph ), t2 = r*sin( ph ), s = .5*( 1. + vh.z ); t2 = ( 1. - s )*sqrt( 1. - t1*t1 ) + s*t2; vec3 nh = t1*T1 + t2*T2 + sqrt( max( 0., 1. - t1*t1 - t2*t2 ) )*vh, hh = normalize( vec3( a*nh.xy, max( 0., nh.z ) ) ), li = reflect( -v, hh );
				float F = .04 + .96*pow( 1. - max( 0., dot( v, hh ) ), 5. ), G = 0.; if( li.z > 0. ){ float lv = ( -1. + sqrt( 1. + a*a*( 1. - v.z*v.z )/( v.z*v.z ) ) )*.5, ll = ( -1. + sqrt( 1. + a*a*( 1. - li.z*li.z )/( li.z*li.z ) ) )*.5; G = ( 1. + lv )/( 1. + lv + ll ); }
				float w = F*G; vec3 L = bCol[id]*( 1. - w )*gather( p, n ); if( li.z > 0. ){ vec3 d = normalize( tt*li.x + b*li.y + n*li.z ), m; float t = 1e9; int k = hitBox( p, d, t, m ), q = hitLight( p, d, t ); L += w*( q >= 0 ? lE[q] : k >= 0 ? bCol[k]*gather( p + d*t + m*1e-3, m ) : vec3( 0 ) ); } return L; }
			void main(){ st = uvec3( gl_FragCoord.xy, uSeed + 11 ); vec3 s = vec3( 0 ); for( int i = 0; i < ${ spp }; i ++ ){ vec2 q = ( gl_FragCoord.xy - .5 + vec2( rnd(), rnd() ) )/res*2. - 1.; vec4 e = cP*vec4( q, .5, 1. ); s += shade( cW[3].xyz, normalize( mat3( cW )*( e.xyz/e.w ) ) ); } o = vec4( s, ${ spp }.0 ); }`, w, h, passes, { cW: { value: camera.matrixWorld }, cP: { value: camera.projectionMatrixInverse }, res: { value: new THREE.Vector2( w, h ) } } );
		this.uniforms.bMat.value.forEach( ( v, i ) => v.x = old[ i ] );
		const px = new Float32Array( w * h * 4 ); this.renderer.readRenderTargetPixels( acc, 0, 0, w, h, px ); acc.dispose(); for ( let i = 0; i < px.length; i += 4 ) { const s = 1 / px[ i + 3 ]; px[ i ] *= s; px[ i + 1 ] *= s; px[ i + 2 ] *= s; px[ i + 3 ] = 1; } return px;
	}
}

// Thin architectural glass without a transmission pass (three r188, WebGLRenderer). One pane = one flat quad, both surfaces of the slab are in the formula.
//   const pane = new THREE.Mesh( planeOrMergedPanes, glassMaterial( { front: roomA, back: roomB } ) );   // front = room on the side of the normal
//   const edge = glassEdgeMaterial();  bake( edge, { room } )                                              // thin strips around the pane, polished green edge
// Why not opacity: with tone mapping inside the materials the canvas holds display values, and light added there is wrong by 20 to 30 codes.
// This shader looks up what is behind the pane in the probe of the room behind, tone maps "with glass" and "without glass" at half and double that
// brightness and gives the blend unit the straight line through both. In linear render targets (probes, mirror) the same line is exact.
import * as THREE from 'three';

const side = ( r, k ) => ( { [ 'uMap' + k ]: { value: r?.texture ?? null }, [ 'uPos' + k ]: { value: r?.position ?? new THREE.Vector3() }, [ 'uMin' + k ]: { value: r?.min ?? new THREE.Vector3() }, [ 'uMax' + k ]: { value: r?.max ?? new THREE.Vector3() } } );

export function glassMaterial( { front, back = null, outside = null, thickness = 0.012, body = [ 0.88, 0.935, 0.915 ], reflectLod = 0 } = {} ) {
	// body = light that passes 12 mm of glass without the surface losses (clear float glass, slightly green). outside = { value: Color } when no room lies behind (window)
	const m = new THREE.ShaderMaterial( { transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, defines: { ...( back ? { BACK_ROOM: '' } : {} ) },
		blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
		uniforms: { ...side( front, 'A' ), ...side( back, 'B' ), uOutside: outside ?? { value: new THREE.Color( 1, 1, 1 ) }, uBody: { value: new THREE.Vector3( ...body.map( v => v ** ( thickness / 0.012 ) ) ) }, uLod: { value: reflectLod } },
		vertexShader: 'varying vec3 vP, vN; void main(){ vec4 p = modelMatrix * vec4( position, 1. ); vP = p.xyz; vN = mat3( modelMatrix ) * normal; gl_Position = projectionMatrix * viewMatrix * p; }',
		fragmentShader: /* glsl */`
varying vec3 vP, vN; uniform samplerCube uMapA; uniform vec3 uPosA, uMinA, uMaxA, uOutside, uBody; uniform float uLod;
#ifdef BACK_ROOM
	uniform samplerCube uMapB; uniform vec3 uPosB, uMinB, uMaxB;
#endif
vec3 toBox( vec3 p, vec3 d, vec3 mn, vec3 mx, vec3 c ) { p = clamp( p, mn + 1e-3, mx - 1e-3 ); vec3 i = 1. / ( d + vec3( equal( d, vec3( 0. ) ) ) * 1e-6 ), t = max( ( mn - p ) * i, ( mx - p ) * i ); return p + d * min( min( t.x, t.y ), t.z ) - c; }
vec3 lookA( vec3 d, float l ) { return textureLod( uMapA, toBox( vP, d, uMinA, uMaxA, uPosA ), l ).rgb; }
#ifdef BACK_ROOM
	vec3 lookB( vec3 d, float l ) { return textureLod( uMapB, toBox( vP, d, uMinB, uMaxB, uPosB ), l ).rgb; }
#else
	vec3 lookB( vec3 d, float l ) { return uOutside; }
#endif
vec3 show( vec3 c ) {
	#ifdef TONE_MAPPING
		c = toneMapping( c );
	#endif
	return linearToOutputTexel( vec4( c, 1. ) ).rgb; }
void main() {
	vec3 V = normalize( cameraPosition - vP ), N = normalize( vN ); bool front = dot( V, N ) > 0.; if ( ! front ) N = - N;
	float c = clamp( dot( V, N ), .01, 1. ), t = sqrt( 1. - ( 1. - c * c ) / 2.3104 ), rs = ( c - 1.52 * t ) / ( c + 1.52 * t ), rp = ( t - 1.52 * c ) / ( t + 1.52 * c ), F = .5 * ( rs * rs + rp * rp ); // Fresnel, n = 1.52
	vec3 a = pow( uBody, vec3( 1. / t ) ), T = ( 1. - F ) * ( 1. - F ) * a / ( 1. - F * F * a * a ), R = F + F * a * T;                // slab: all inner bounces
	vec3 r = reflect( - V, N ), L = R * ( front ? lookA( r, uLod ) : lookB( r, uLod ) ), behind = max( front ? lookB( - V, 1.5 ) : lookA( - V, 1.5 ), vec3( .004 ) );
	vec3 b1 = behind * .5, b2 = behind * 2., d1 = show( b1 ), d2 = show( b2 ), e1 = show( b1 * T + L ), e2 = show( b2 * T + L );
	float k = clamp( dot( ( e2 - e1 ) / max( d2 - d1, vec3( 1e-3 ) ), vec3( .3, .4, .3 ) ), 0., 1. );
	gl_FragColor = vec4( max( e1 - k * d1, 0. ), 1. - k );
}` } );
	return m;
}
// Polished edge: deep green, a little light comes out of it because the pane works as a light guide. Values are chosen by eye, not measured.
export function glassEdgeMaterial() { return new THREE.MeshStandardMaterial( { color: new THREE.Color().setRGB( .09, .3, .22 ), roughness: .12, metalness: 0 } ); }
// one pane with its four edge strips: { faces, edges } geometries, centred, normal +z
export function paneGeometry( w, h, thickness = 0.012 ) {
	const faces = new THREE.PlaneGeometry( w, h ), b = new THREE.BoxGeometry( w, h, thickness ), edges = b.clone(); edges.setIndex( Array.from( b.index.array ).slice( 0, 24 ) ); edges.clearGroups(); return { faces, edges }; // first four sides of the box: +x -x +y -y
}

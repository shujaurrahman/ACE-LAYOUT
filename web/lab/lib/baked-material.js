// ONE onBeforeCompile for every baked surface (three r188, WebGLRenderer). Works on MeshStandardMaterial and MeshPhysicalMaterial.
//   lightmaps  day + lamps, both "diffuse light without colour" from Cycles = irradiance / pi, on uv1
//   vertex     the same two lights per instance and per vertex from a data texture (chairs)
//   room       box projected reflection probe of the room
//   roomArray  the same for meshes merged over several rooms: attribute "room" picks the layer of one probe array
//   mirror     soft planar mirror instead of the probe (stone floors)
// The options become material.defines, so three keeps the right program per combination by itself. Every text replacement is checked:
// if a three update changes a chunk the page stops with a clear error instead of looking wrong.
import * as THREE from 'three';

// shared by all materials: change once per frame, everything follows
export const LIGHT = { uDay: { value: new THREE.Vector3( 1, 1, 1 ) }, uLamps: { value: new THREE.Vector3( 0, 0, 0 ) }, uProbeNormalise: { value: 1 }, uDither: { value: 1 } };
export function setLight( day, lamps, dayTint = [ 1, 1, 1 ], lampsTint = [ 1, 1, 1 ] ) { LIGHT.uDay.value.fromArray( dayTint ).multiplyScalar( day ); LIGHT.uLamps.value.fromArray( lampsTint ).multiplyScalar( lamps ); }

const swap = ( src, from, to, what ) => { if ( ! src.includes( from ) ) throw new Error( `baked-material: "${ what }" not found, three ${ THREE.REVISION } differs from r188` ); return src.replace( from, () => to ); };
// Own dither, last step of the shader: triangular noise of +-1 display code. three's material.dithering also adds its noise to linear render
// targets (probes, mirror), so it stays off. uDither: 1 for the canvas, 0 while drawing into render targets.
const DITHER = /* glsl */`
#if ! defined( DITHER_IN_POST )
	{ vec3 h = fract( vec3( gl_FragCoord.xyx ) * 0.1031 ); h += dot( h, h.yzx + 33.33 ); vec3 a = fract( ( h.xxy + h.yzz ) * h.zyx ); h = fract( vec3( gl_FragCoord.yxy + 71.7 ) * 0.0973 ); h += dot( h, h.yzx + 19.19 ); vec3 b = fract( ( h.xxy + h.yzz ) * h.zyx ); gl_FragColor.rgb += ( a + b - 1.0 ) * uDither / 255.0; }
#endif
`;
const chunk = ( name, ...pairs ) => pairs.reduce( ( s, [ a, b ] ) => swap( s, a, b, name ), THREE.ShaderChunk[ name ] );

const VERT_PARS = /* glsl */`
#ifdef BAKED_VERTEX
	uniform highp sampler2DArray vlMap;   // layer 0 day, layer 1 lamps; texel = slot * vertexCount + vertex
	uniform int vlCount;
	#ifdef BAKED_SLOT
		attribute float bakeSlot;           // per instance, needed when instances are re-ordered or drawn in part
	#endif
	#ifdef BAKED_ID
		attribute float bakeId;             // per vertex, survives every vertex re-ordering
	#endif
	uniform vec3 uDay, uLamps; varying vec3 vBaked;
#endif
#ifdef ROOM_ARRAY
	attribute float room; flat varying float vRoom;
#endif
`;
const VERT = /* glsl */`
#ifdef ROOM_ARRAY
	vRoom = room;
#endif
#ifdef BAKED_VERTEX
	{
		int slot = gl_InstanceID, vid = gl_VertexID;
		#ifdef BAKED_SLOT
			slot = int( bakeSlot + 0.5 );
		#endif
		#ifdef BAKED_ID
			vid = int( bakeId + 0.5 );
		#endif
		int i = slot * vlCount + vid, w = textureSize( vlMap, 0 ).x; ivec2 c = ivec2( i % w, i / w );
		vBaked = texelFetch( vlMap, ivec3( c, 0 ), 0 ).rgb * uDay + texelFetch( vlMap, ivec3( c, 1 ), 0 ).rgb * uLamps;
	}
#endif
`;
const FRAG_PARS = /* glsl */`
uniform vec3 uDay, uLamps; uniform float uProbeNormalise, uDither;
#ifdef BAKED_MAPS
	uniform sampler2D lightMapLamps;
#endif
#ifdef BAKED_VERTEX
	varying vec3 vBaked;
#endif
#ifdef ROOM_ARRAY
	flat varying float vRoom; uniform highp sampler2DArray uRoomMaps; uniform vec3 uRoomPos[ ROOM_ARRAY ], uRoomMin[ ROOM_ARRAY ], uRoomMax[ ROOM_ARRAY ];
	#define uProbePos uRoomPos[ int( vRoom + 0.5 ) ]
	#define uProbeMin uRoomMin[ int( vRoom + 0.5 ) ]
	#define uProbeMax uRoomMax[ int( vRoom + 0.5 ) ]
	vec4 roomTexel( const in vec2 e, const in float l ) { float s = float( textureSize( uRoomMaps, int( l ) ).x ); return textureLod( uRoomMaps, vec3( ( ( e * 0.5 + 0.5 ) * ( s - 2.0 ) + 1.0 ) / s, floor( vRoom + 0.5 ) ), l ); }
	vec4 roomLod( vec3 d, float lod ) { // octahedral map with one texel border per mip
		d /= abs( d.x ) + abs( d.y ) + abs( d.z ); vec2 e = d.y >= 0.0 ? d.xz : ( 1.0 - abs( d.zx ) ) * vec2( d.x < 0.0 ? - 1.0 : 1.0, d.z < 0.0 ? - 1.0 : 1.0 );
		lod = min( lod, ENVMAP_MAX_LOD ); float l = floor( lod ); return mix( roomTexel( e, l ), roomTexel( e, min( l + 1.0, ENVMAP_MAX_LOD ) ), lod - l );
	}
#elif defined( ROOM_PROBE )
	uniform vec3 uProbePos, uProbeMin, uProbeMax;
	#define roomLod( d, lod ) textureLod( envMap, envMapRotation * ( d ), lod )
#else
	#define roomLod( d, lod ) textureLod( envMap, envMapRotation * ( d ), lod )
#endif
#ifdef ROOM_PROBE
	// direction from the probe to the point where the ray leaves the room box; also returns the narrower lobe for near walls
	vec3 boxProject( const in vec3 dir, const in float roughness, out float localRoughness ) {
		vec3 p = ( ( vec4( - vViewPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		p = clamp( p, uProbeMin + 1e-3, uProbeMax - 1e-3 );               // points in reveals and doors lie outside the box
		vec3 inv = 1.0 / ( dir + vec3( equal( dir, vec3( 0.0 ) ) ) * 1e-6 );
		vec3 t = max( ( uProbeMin - p ) * inv, ( uProbeMax - p ) * inv );
		float dist = min( min( t.x, t.y ), t.z ); vec3 v = p + dir * dist - uProbePos;
		localRoughness = mix( clamp( roughness * sqrt( dist / length( v ) ), 0.0, roughness ), roughness, roughness );
		return v;
	}
#endif
#ifdef PLANAR_MIRROR
	uniform sampler2D uMirror; uniform mat4 uMirrorMatrix; uniform vec4 uMirrorInfo; // focal length in texels, number of mip levels, 1 = on, plane height
	// 4 bilinear taps = cubic B-spline: hides the blocks of the box filtered mip levels
	vec4 mirrorCubic( const in vec2 uv, const in float lod ) {
		vec2 s = vec2( textureSize( uMirror, int( lod ) ) ), q = uv * s - 0.5, f = fract( q ), i = q - f;
		vec2 f2 = f * f, f3 = f2 * f, w0 = ( 1.0 - 3.0 * f + 3.0 * f2 - f3 ) / 6.0, w1 = ( 4.0 - 6.0 * f2 + 3.0 * f3 ) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3;
		vec2 g0 = w0 + w1, g1 = w2 + w3, a = ( i - 0.5 + w1 / g0 ) / s, b = ( i + 1.5 + w3 / g1 ) / s;
		return g0.y * ( g0.x * textureLod( uMirror, vec2( a.x, a.y ), lod ) + g1.x * textureLod( uMirror, vec2( b.x, a.y ), lod ) ) + g1.y * ( g0.x * textureLod( uMirror, vec2( a.x, b.y ), lod ) + g1.x * textureLod( uMirror, vec2( b.x, b.y ), lod ) );
	}
	vec4 mirrorLod( const in vec2 uv, const in float lod ) { float l = floor( lod ); return mix( mirrorCubic( uv, l ), mirrorCubic( uv, l + 1.0 ), lod - l ); }
	vec4 softMirror( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		vec3 p = ( ( vec4( - vViewPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec4 q = uMirrorMatrix * vec4( p.x, uMirrorInfo.w, p.z, 1.0 ); vec2 uv = q.xy / q.w;
		float toEye = length( vViewPosition ), cosV = max( dot( viewDir, normal ), 0.05 );
		// alpha of the mirror picture = height of the mirrored point above the floor in metres
		float hit = textureLod( uMirror, uv, 2.0 ).a / cosV, lobe = MIRROR_LOBE * roughness * roughness;   // way from the floor to that point; width of the GGX lobe
		float ry = uMirrorInfo.x * 2.0 * lobe * hit / ( toEye + hit ), rx = ry * cosV, stepY = 1.0 / float( textureSize( uMirror, 0 ).y ); // blur radius in texels: long in y, short in x
		#if MIRROR_TAPS > 0
			float lod = clamp( log2( max( rx, ry / float( MIRROR_TAPS + 1 ) ) * 1.2 ), 0.0, uMirrorInfo.y - 2.0 ), ws = 0.0; vec4 sum = vec4( 0.0 );
			for ( int i = - MIRROR_TAPS; i <= MIRROR_TAPS; i ++ ) { float x = float( i ) / float( MIRROR_TAPS + 1 ) * 2.0, w = exp( - x * x ); sum += mirrorLod( clamp( uv + vec2( 0.0, x * ry * stepY ), 0.002, 0.998 ), lod ) * w; ws += w; }
			return vec4( sum.rgb / ws, uMirrorInfo.z );
		#else                                                                 // phone: one cubic look-up, round blur
			return vec4( mirrorLod( clamp( uv, 0.002, 0.998 ), clamp( log2( sqrt( rx * ry ) * 1.4 ), 0.0, uMirrorInfo.y - 2.0 ) ).rgb, uMirrorInfo.z );
		#endif
	}
#endif
`;
// Anchors are single lines on purpose: the build of three strips comments and blank lines from the chunks.
const ENV_PARS = () => chunk( 'envmap_physical_pars_fragment',
	[ 'reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );', `reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			float lobeRoughness = roughness;
			#ifdef ROOM_PROBE
				reflectVec = boxProject( reflectVec, roughness, lobeRoughness );
			#endif` ],
	[ 'textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) )', 'roomLod( reflectVec, roughnessToMip( lobeRoughness ) )' ],
	[ 'textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD )', 'roomLod( worldNormal, ENVMAP_MAX_LOD )' ] );
const MAPS = () => chunk( 'lights_fragment_maps',
	[ 'vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );', `vec3 bakedLight = texture2D( lightMap, vLightMapUv ).rgb * uDay;
		#ifdef BAKED_MAPS
			bakedLight += texture2D( lightMapLamps, vLightMapUv ).rgb * uLamps;
		#endif` ],
	[ 'vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;', 'vec3 lightMapIrradiance = PI * bakedLight;' ],
	[ '#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )', `#ifdef BAKED_VERTEX
		vec3 bakedLight = vBaked; irradiance += PI * bakedLight;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM ) && ! defined( USE_LIGHTMAP ) && ! defined( BAKED_VERTEX )` ], // the bake holds all diffuse light already
	[ 'radiance += iblRadiance;', `#if defined( ROOM_PROBE ) && ( defined( USE_LIGHTMAP ) || defined( BAKED_VERTEX ) )
		// one probe per room is too bright under desks and in corners: scale it by baked light / light the probe would give here
		float probeLight = luminance( getIBLIrradiance( geometryNormal ) ) * RECIPROCAL_PI;
		iblRadiance *= mix( 1.0, clamp( luminance( bakedLight ) / max( probeLight, 1e-4 ), 0.0, 1.0 ), uProbeNormalise * smoothstep( 0.0, 0.5, material.roughness ) );
	#endif
	#ifdef PLANAR_MIRROR
		vec4 mirrored = softMirror( geometryViewDir, geometryNormal, material.roughness );
		iblRadiance = mix( iblRadiance, mirrored.rgb, mirrored.a );
	#endif
	radiance += iblRadiance;` ] );

function patch( shader ) { // called as material.onBeforeCompile( shader, renderer )
	Object.assign( shader.uniforms, LIGHT, this.baked );
	shader.vertexShader = swap( swap( shader.vertexShader, '#include <common>', '#include <common>\n' + VERT_PARS, 'vertex common' ), '#include <begin_vertex>', '#include <begin_vertex>\n' + VERT, 'begin_vertex' );
	let f = swap( shader.fragmentShader, '#include <envmap_physical_pars_fragment>', ENV_PARS(), 'envmap_physical_pars_fragment' );
	f = swap( f, '#include <envmap_common_pars_fragment>', '#include <envmap_common_pars_fragment>\n' + FRAG_PARS, 'envmap_common_pars_fragment' );
	f = swap( f, '#include <dithering_fragment>', DITHER, 'dithering_fragment' );
	shader.fragmentShader = swap( f, '#include <lights_fragment_maps>', MAPS(), 'lights_fragment_maps' );
}

// room = { texture (PMREM), position, min, max } as made by lib/room-probes.js; mirror = FloorMirror from lib/planar-mirror.js
export function bake( material, { day = null, lamps = null, vertex = null, room = null, roomArray = null, mirror = null, mirrorTaps = 3, mirrorLobe = '1.1' } = {} ) {
	// three calls onBeforeCompile only for a program it has not cached for this material. Going back to an earlier variant would keep the uniforms of the last one.
	if ( material.baked ) material.dispose();
	const u = {}, d = { ...material.defines };
	for ( const k of [ 'BAKED_MAPS', 'BAKED_VERTEX', 'BAKED_SLOT', 'BAKED_ID', 'ROOM_PROBE', 'ROOM_ARRAY', 'PLANAR_MIRROR', 'MIRROR_TAPS', 'MIRROR_LOBE' ] ) delete d[ k ];
	if ( day ) { material.lightMap = day; material.lightMapIntensity = 1; } // lightMap switches on uv1, USE_LIGHTMAP and the upload; the factor pi is in the patch
	if ( lamps ) { d.BAKED_MAPS = ''; u.lightMapLamps = { value: lamps }; }
	if ( vertex ) { d.BAKED_VERTEX = ''; if ( vertex.slot ) d.BAKED_SLOT = ''; if ( vertex.id ) d.BAKED_ID = ''; u.vlMap = { value: vertex.texture }; u.vlCount = { value: vertex.count }; }
	if ( room ) { d.ROOM_PROBE = ''; material.envMap = room.texture; material.envMapIntensity = 1; u.uProbePos = { value: room.position }; u.uProbeMin = { value: room.min }; u.uProbeMax = { value: room.max }; }
	if ( roomArray ) { // probes.array of lib/room-probes.js; envMap only switches the code path and ENVMAP_MAX_LOD on
		const v = k => ( { value: roomArray.rooms.map( r => r[ k ] ) } ); d.ROOM_PROBE = ''; d.ROOM_ARRAY = roomArray.rooms.length; material.envMap = roomArray.rooms[ 0 ].texture; material.envMapIntensity = 1;
		u.uRoomMaps = { value: roomArray.texture }; u.uRoomPos = v( 'position' ); u.uRoomMin = v( 'min' ); u.uRoomMax = v( 'max' ); }
	if ( mirror ) { d.PLANAR_MIRROR = ''; d.MIRROR_TAPS = mirrorTaps; d.MIRROR_LOBE = mirrorLobe; Object.assign( u, mirror.uniforms ); }
	material.defines = d; material.baked = u; material.onBeforeCompile = patch; material.needsUpdate = true; return material;
}

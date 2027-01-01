// Static server for the lab. Usage: node serve.mjs [port] [three folder] [extra asset folder served at /assets/]
// Cross-origin isolated, so performance.now() has 5 us resolution and SharedArrayBuffer works.
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync, mkdirSync, appendFileSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname( fileURLToPath( import.meta.url ) );
export const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.exr': 'image/x-exr', '.ktx2': 'image/ktx2', '.glb': 'model/gltf-binary', '.jxl': 'image/jxl', '.avif': 'image/avif' };

export function findThree( arg ) {
	const list = [ arg, process.env.THREE_DIR, join( here, 'node_modules/three' ), join( here, '../node_modules/three' ) ].filter( Boolean );
	const hit = list.find( d => existsSync( join( d, 'build/three.module.js' ) ) );
	if ( ! hit ) throw new Error( 'three not found, give its folder or set THREE_DIR. Tried: ' + list.join( ', ' ) );
	return hit;
}

export function serve( { port = 0, three, assets, out } = {} ) {
	const roots = { '/three/': findThree( three ), '/assets/': assets || join( here, 'assets' ), '/': here };
	const server = createServer( ( req, res ) => {
		const url = decodeURIComponent( new URL( req.url, 'http://x' ).pathname );
		const head = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cache-Control': 'no-store' };
		// POST /save/<name>[?append=1] writes into the out folder (film and pixel dumps)
		if ( req.method === 'POST' && url.startsWith( '/save/' ) && out ) {
			const chunks = []; req.on( 'data', c => chunks.push( c ) ); req.on( 'end', () => {
				const name = url.slice( 6 ).replace( /[^\w.-]/g, '_' ); mkdirSync( out, { recursive: true } );
				( req.url.includes( 'append=1' ) ? appendFileSync : writeFileSync )( join( out, name ), Buffer.concat( chunks ) );
				res.writeHead( 204, head ); res.end();
			} ); return;
		}
		const key = Object.keys( roots ).find( k => url.startsWith( k ) );
		const rel = normalize( url.slice( key.length ) || 'index.html' );
		const file = join( roots[ key ], rel );
		if ( rel.startsWith( '..' ) || ! existsSync( file ) || ! statSync( file ).isFile() ) { res.writeHead( 404, head ); res.end( 'not found' ); return; }
		// import maps do not reach workers: rewrite bare three imports to absolute ones (same URLs as in the import maps of the pages)
		if ( /\.m?js$/.test( file ) && /from\s+'three(\/addons\/[^']+)?'/.test( readFileSync( file, 'utf8' ) ) ) {
			res.writeHead( 200, { ...head, 'Content-Type': 'text/javascript' } );
			res.end( readFileSync( file, 'utf8' ).replace( /from\s+'three'/g, "from '/three/build/three.module.js'" ).replace( /from\s+'three\/addons\//g, "from '/three/examples/jsm/" ) ); return;
		}
		res.writeHead( 200, { ...head, 'Content-Type': TYPES[ extname( file ) ] || 'application/octet-stream', 'Content-Length': statSync( file ).size } );
		createReadStream( file ).pipe( res );
	} );
	return new Promise( ok => server.listen( port, '127.0.0.1', () => ok( { server, port: server.address().port } ) ) );
}

if ( process.argv[ 1 ] === fileURLToPath( import.meta.url ) ) {
	const { port } = await serve( { port: + ( process.argv[ 2 ] || 5180 ), three: process.argv[ 3 ], assets: process.argv[ 4 ], out: join( here, 'out' ) } );
	console.log( 'http://127.0.0.1:' + port + '/' );
}

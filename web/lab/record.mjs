// Records a film picture by picture from a page with window.film = { draw( i ), run( mode, from, to, url ), W, H, FPS }.
// Usage: node record.mjs "11_record.html" --mode=raw --from=0 --to=60 --out=DIR [--three=DIR] [--assets=DIR] [--crf=14] [--preset=medium] [--codec=libx264|h264_videotoolbox|prores_ks]
// raw: pixels go straight into ffmpeg (film.mp4, nothing else on the disk). png, jpeg: one file per picture. webcodecs: Chrome encodes. shot: Playwright screenshots, for comparison.
import { createRequire } from 'node:module'; import { createHash } from 'node:crypto'; import { spawn } from 'node:child_process'; import { createServer } from 'node:http'; import { mkdirSync, writeFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { serve } from './serve.mjs';
const here = dirname( fileURLToPath( import.meta.url ) ), { chromium } = createRequire( join( process.env.PW_DIR || here, 'x.js' ) )( 'playwright' ), opt = Object.fromEntries( process.argv.slice( 3 ).map( a => { const [ k, v ] = a.replace( /^--/, '' ).split( /=(.*)/s ); return [ k, v ?? true ]; } ) );
const mode = opt.mode || 'raw', from = + ( opt.from || 0 ), to = + ( opt.to || 60 ), out = opt.out; if ( ! out ) throw new Error( '--out=DIR' ); mkdirSync( out, { recursive: true } );
const { server, port } = await serve( { three: opt.three, assets: opt.assets } ), browser = await chromium.launch( { channel: 'chrome', headless: true } ); let ff = null, sink = null, code = 0;
try {
	const page = await browser.newPage( { viewport: { width: 1920, height: 1080 } } ); page.on( 'pageerror', e => console.error( '[pageerror]', e.message ) );
	await page.goto( `http://127.0.0.1:${ port }/${ process.argv[ 2 ] }`, { waitUntil: 'commit' } ); await page.waitForFunction( () => window.film, null, { timeout: 60000, polling: 100 } );
	const { W, H, FPS } = await page.evaluate( () => ( { W: film.W, H: film.H, FPS: film.FPS } ) ), hash = createHash( 'sha256' ); let done = Promise.resolve();
	if ( mode === 'raw' ) { // readPixels gives the bottom row first. Full range sRGB becomes limited range bt709, tagged as such.
		const codec = opt.codec || 'libx264', quality = codec === 'libx264' ? [ '-crf', opt.crf || '14', '-preset', opt.preset || 'medium' ] : codec === 'prores_ks' ? [ '-profile:v', '3' ] : [ '-b:v', '80M' ], pix = codec === 'prores_ks' ? 'yuv422p10le' : 'yuv420p';
		ff = spawn( 'ffmpeg', [ '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${ W }x${ H }`, '-r', String( FPS ), '-i', '-', '-vf', `vflip,scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=${ pix }`, '-c:v', codec, ...quality, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', join( out, codec === 'prores_ks' ? 'film.mov' : 'film.mp4' ) ], { stdio: [ 'pipe', 'inherit', 'inherit' ] } );
		done = new Promise( ( ok, no ) => ff.on( 'close', c => c ? no( new Error( 'ffmpeg ' + c ) ) : ok() ) );
	}
	// one more small server for the pictures. Requests of one page arrive in order because at most two are open and each is answered after it was written.
	sink = createServer( ( req, res ) => { const list = []; req.on( 'data', c => list.push( c ) ); req.on( 'end', () => { const b = Buffer.concat( list ), end = () => { res.writeHead( 204, { 'Access-Control-Allow-Origin': '*', 'Cross-Origin-Resource-Policy': 'cross-origin' } ); res.end(); };
		if ( mode === 'raw' ) { hash.update( b ); ff.stdin.write( b ) ? end() : ff.stdin.once( 'drain', end ); } else { writeFileSync( join( out, mode === 'webcodecs' ? 'film.h264' : req.url.slice( 1 ).replace( /\W/g, '' ) + ( mode === 'png' ? '.png' : '.jpg' ) ), b ); end(); } } ); } ); await new Promise( r => sink.listen( 0, '127.0.0.1', r ) );
	const t0 = performance.now(), url = `http://127.0.0.1:${ sink.address().port }/`;
	if ( mode === 'shot' ) for ( let i = from; i < to; i ++ ) { await page.evaluate( i => film.draw( i ), i ); await page.screenshot( { path: join( out, String( i ).padStart( 5, '0' ) + '.png' ) } ); }
	else await page.evaluate( ( [ m, a, b, u ] ) => film.run( m, a, b, u ), [ mode, from, to, url ] );
	if ( ff ) ff.stdin.end(); await done; const s = ( performance.now() - t0 ) / 1000, n = to - from; console.log( JSON.stringify( { mode, pictures: n, seconds: + s.toFixed( 2 ), per_second: + ( n / s ).toFixed( 1 ), minutes_for_7710: + ( 7710 / n * s / 60 ).toFixed( 1 ), ...( mode === 'raw' && { sha256: hash.digest( 'hex' ).slice( 0, 16 ) } ) } ) );
} catch ( e ) { console.error( 'FAIL', e.message.split( '\n' )[ 0 ] ); code = 1; ff?.kill(); }
finally { await browser.close(); server.close(); server.closeAllConnections?.(); sink?.close(); sink?.closeAllConnections?.(); }
process.exit( code );

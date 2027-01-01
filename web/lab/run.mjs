// Opens one lab page in the installed Chrome, waits for window.__result, prints it as JSON, optional screenshot, closes everything.
// Usage: node run.mjs page.html[?query] [--headed] [--size=1600x900] [--dpr=1] [--shot=file.png] [--three=DIR] [--assets=DIR] [--out=DIR] [--timeout=60000] [--uncapped]
// Playwright is resolved from PW_DIR (a folder with node_modules/playwright) or normally.
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = dirname( fileURLToPath( import.meta.url ) );
const require = createRequire( join( process.env.PW_DIR || here, 'x.js' ) );
const { chromium } = require( 'playwright' );
const opt = Object.fromEntries( process.argv.slice( 3 ).map( a => { const [ k, v ] = a.replace( /^--/, '' ).split( /=(.*)/s ); return [ k, v ?? true ]; } ) );
const [ width, height ] = ( opt.size || '1600x900' ).split( 'x' ).map( Number );
const { server, port } = await serve( { three: opt.three, assets: opt.assets, out: opt.out } );
const args = [ '--enable-precise-memory-info' ];
if ( opt.uncapped ) args.push( '--disable-frame-rate-limit', '--disable-gpu-vsync' );
if ( opt.args ) args.push( ...opt.args.split( ' ' ) );
const browser = await chromium.launch( { channel: 'chrome', headless: ! opt.headed, args } );
let code = 0;
try {
	const page = await browser.newPage( { viewport: { width, height }, deviceScaleFactor: + ( opt.dpr || 1 ) } );
	page.on( 'console', m => { const t = m.text(); if ( ! t.includes( 'GPU stall due to ReadPixels' ) ) console.error( `[${ m.type() }]`, t.slice( 0, 3000 ) ); } );
	page.on( 'pageerror', e => { console.error( '[pageerror]', e.message ); code = 1; } );
	await page.goto( `http://127.0.0.1:${ port }/${ process.argv[ 2 ] }`, { waitUntil: 'commit', timeout: 60000 } );
	await page.waitForFunction( () => window.__result !== undefined, null, { timeout: + ( opt.timeout || 60000 ), polling: 100 } );
	console.log( JSON.stringify( await page.evaluate( () => window.__result ), null, 1 ) );
	if ( opt.shot ) await page.screenshot( { path: opt.shot } );
} catch ( e ) { console.error( 'FAIL', e.message.split( '\n' ).slice( 0, 3 ).join( ' ' ) ); code = 1; }
finally { await browser.close(); server.close(); server.closeAllConnections?.(); }
process.exit( code );

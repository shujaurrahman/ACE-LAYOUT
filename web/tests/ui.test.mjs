// Presses every button, key, room and door of the page and prints one line per check, PASS or FAIL. Exit code 1 if one fails.
//   export PATH=/opt/homebrew/bin:$PATH; node web/tests/ui.test.mjs [--window] [--engine=real] [--pilot=mock] [--size=390x844] [--only=buttons,keys,rooms,hands,picture,doors,special] [--shots=FOLDER]
// Needs the local server (node web/build.mjs --serve). Without --engine=real it takes the stand-in engine. In a window or with the real engine one size runs after the other, else all side by side.
// Everything is done by mouse, finger or key. Engine and pilot are only asked what has happened; the one exception is standing in front of a door.
import { mkdirSync } from 'node:fs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { chromium } from 'playwright';
import { buildWorld, Walker } from '../src/walk.js';

const opt = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v = true] = a.replace(/^--/, '').split('='); return [k, v]; }));
const HOME = opt.url || 'http://localhost:8090/', address = more => `${HOME}?${[opt.engine !== 'real' && 'engine=mock', opt.pilot && `pilot=${opt.pilot}`, more].filter(Boolean).join('&')}`;
const SIZES = (opt.size ? [opt.size] : ['1600x900', '1280x720', '390x844', '844x390']).map(name => { const [w, h] = name.split('x').map(Number); return { name, w, h, touch: Math.min(w, h) < 500 }; });
if (opt.shots) mkdirSync(opt.shots, { recursive: true });

const P = await fetch(HOME + 'data/plan.json').then(r => r.json()).catch(() => { console.log(`FAIL  no server at ${HOME}: start it with "node web/build.mjs --serve"`); process.exit(1); });
const browser = await chromium.launch({ headless: !opt.window, channel: opt.window ? undefined : 'chromium', args: opt.window ? [] : ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

// ---- One line per check ----------------------------------------------------------------------------------------------------------------------------------
let all = 0, failed = 0; const group = new AsyncLocalStorage();      // the size that a line belongs to
async function test(name, run) {
  const bad = []; let text; try { text = await run(t => bad.push(t)); } catch (e) { bad.push(e.message.split('\n')[0]); }
  all++; if (bad.length) { failed++; text = bad.slice(0, 5).join('; ') + (bad.length > 5 ? `; and ${bad.length - 5} more` : ''); }
  console.log(`${bad.length ? 'FAIL' : 'PASS'}  ${group.getStore().padEnd(9)} ${name}${text ? ': ' + text : ''}`);
}

// ---- Helpers inside the page -----------------------------------------------------------------------------------------------------------------------------
function inside() {
  const $ = id => document.getElementById(id), seen = e => !!e?.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  window.look = () => {
    const { office, pilot, ui } = app, t = pilot.tour, { x, z, yaw, pitch } = pilot.pose, flag = a => [...document.querySelectorAll(`.controls [${a}=true], .corner [${a}=true]`)].map(e => e.id);
    return { x, z, yaw, pitch, mode: pilot.mode, room: pilot.room?.id, name: $('room').textContent, said: $('say').textContent, open: document.querySelector('dialog[open]')?.id.replace('-panel', '') || '', on: flag('aria-pressed'), wide: flag('aria-expanded'),
      time: office.time, full: !!document.fullscreenElement, sound: ui.sound.ctx?.state === 'running', frame: t.frame, frames: t.frames, stop: t.stop, playing: t.playing, direction: t.direction, speed: t.speed, back: seen($('tour-return')), bar: seen($('tour-bar')), hint: seen($('hint')) ? $('hint').textContent : '', focus: document.activeElement.id, veil: +getComputedStyle($('veil')).opacity, controls: +getComputedStyle(document.querySelector('.controls')).opacity };
  };
  // Words count by their letters, buttons by their target. Nothing may leave the picture, lie on something else or be cut off.
  window.faults = touch => {
    const bad = [], sheet = document.querySelector('dialog[open]'), meet = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    const box = e => { if (e.matches('button, input')) return e.getBoundingClientRect(); const r = document.createRange(), f = parseFloat(getComputedStyle(e).fontSize) * .2; r.selectNodeContents(e); const { left, right, top, bottom } = r.getBoundingClientRect(); return { left, right, top: top + f, bottom: bottom - f }; };
    const things = [...document.querySelectorAll('.mark strong, .mark span, #room, #note, #hint, .frame button, #tour-line, .names span')].filter(seen).map(e => [e.id || e.textContent, box(e)]), covered = sheet?.matches(':modal');
    for (const [n, r] of things) if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) bad.push(`${n} leaves the picture`);
    things.forEach(([n, a], i) => things.slice(i + 1).forEach(([m, b]) => { if (meet(a, b)) bad.push(`${n} lies on ${m}`); }));
    if (sheet) { const s = sheet.getBoundingClientRect(); if (s.left < 0 || s.top < 0 || s.right > innerWidth || s.bottom > innerHeight) bad.push('the panel leaves the picture'); if (!covered) for (const [n, r] of things) if (meet(s, r)) bad.push(`the panel covers ${n}`); for (const e of sheet.querySelectorAll('button, h2, h3, dt, dd, li')) if (seen(e) && e.scrollWidth > e.clientWidth + 1) bad.push(`${e.textContent} is cut`); }
    else if (!seen($('note'))) bad.push('the note is missing');
    const least = touch ? 44 : 20; for (const e of (covered ? sheet : document).querySelectorAll('button, input')) if (seen(e)) { const r = e.getBoundingClientRect(); if (r.width < least - .5 || r.height < least - .5) bad.push(`${e.id} is ${Math.round(r.width)} x ${Math.round(r.height)} px`); }
    return bad;
  };
  // Where in the picture a door, drawer … can be pressed from here
  window.find = id => { const c = $('view'), W = c.clientWidth, H = c.clientHeight; for (let y = .44; y < .86; y += .035) for (const u of [.5, .46, .54, .42, .58, .38, .62, .34, .66, .26, .74, .18, .82]) if (app.office.pick(2 * u - 1, 1 - 2 * y)?.mover === id && document.elementFromPoint(u * W, y * H) === c) return [u * W, y * H]; };
}

// ---- Pages and hands -------------------------------------------------------------------------------------------------------------------------------------
const noise = [];
async function open(size, more = 'opening=off', { hints, calm, loud, before } = {}) {
  const c = await browser.newContext({ viewport: { width: size.w, height: size.h }, hasTouch: size.touch, isMobile: size.touch, deviceScaleFactor: size.touch ? 2 : 1, reducedMotion: calm ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.setDefaultTimeout(5000); p.touch = size.touch; p.size = size;
  await p.addInitScript(inside); if (!hints) await p.addInitScript(() => localStorage.setItem('ace-hints', '1'));
  if (!loud) { const say = t => noise.push(`${size.name} ${t}`); p.on('console', m => say(`${m.type()}: ${m.text()}`)); p.on('pageerror', e => say(`error: ${e.message}`)); p.on('requestfailed', r => say(`failed: ${r.url()}`)); p.on('response', r => { if (r.status() >= 400) say(`${r.status()}: ${r.url()}`); }); p.on('request', r => { if (!/^(data|blob):/.test(r.url()) && !r.url().startsWith(HOME)) say(`asks the internet: ${r.url()}`); }); }
  await before?.(p); await p.goto(address(more), { waitUntil: 'commit' }); return p;
}
const ready = p => p.waitForFunction(() => window.app?.ui && !document.getElementById('cover'), null, { timeout: 60000 });
const look = p => p.evaluate(() => look()), until = (p, want, ms, was) => p.waitForFunction(`((s, was) => ${want})(look(), ${JSON.stringify(was || null)})`, null, { timeout: ms || 3000 }).then(() => true, () => false);
const shot = (p, name) => opt.shots && p.screenshot({ path: `${opt.shots}/${p.size.name}-${name}.png` });
const press = (p, id) => p.touch ? p.tap('#' + id) : p.click('#' + id), point = (p, x, y) => p.touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
const hold = async (p, keys, ms) => { for (const k of keys) await p.keyboard.down(k); await p.waitForTimeout(ms); for (const k of keys) await p.keyboard.up(k); };
// Rows of [what is done, what must be true soon after it]: "#id" presses a button, everything else is a key. `s` is the state now, `was` the one before.
const rows = (p, name, list) => test(name, async bad => { for (const [act, want, ms] of list) { const was = await look(p); if (act[0] === '#' && act.length > 1) await press(p, act.slice(1)); else await p.keyboard.press(act); if (!await until(p, want, ms, was)) bad(`after ${act === ' ' ? 'Space' : act} not ${want}`); } return [...new Set(list.map(r => r[0] === ' ' ? 'Space' : r[0]))].join(' '); });
const place = id => [...P.rooms, ...P.areas].find(r => r.id === id), there = (p, r, ms = 4000) => until(p, `s.name === ${JSON.stringify(r.name)} && !s.open && Math.hypot(s.x - ${r.enter[0]}, s.z - ${r.enter[1]}) < 1.4`, ms);
const go = async (p, id) => { await press(p, 'plan'); await press(p, 'go-' + id); if (!await there(p, place(id)) || !await until(p, 's.veil < .01')) throw Error(`${id} is not reached`); await p.waitForTimeout(150); };
async function finger(p, from, to, ms = 0, during) {
  const s = p.cdp ||= await p.context().newCDPSession(p), send = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] }); await send('touchStart', ...from);
  for (let i = 1; i <= 8; i++) { await send('touchMove', ...from.map((v, k) => v + (to[k] - v) * i / 8)); await p.waitForTimeout(16); } await p.waitForTimeout(ms); const r = await during?.(); await send('touchEnd'); return r;
}

// ---- The plan, read once more and without the page's own code --------------------------------------------------------------------------------------------
const within = (ring, x, z) => ring.reduce((c, [ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length]; return az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax ? !c : c; }, false);
const placeAt = (x, z) => P.rooms.find(r => within(r.ring, x, z)) || P.areas.find(({ rect: [a, b, c, d] }) => x >= a && x <= c && z >= b && z <= d);
const entries = [...P.rooms, ...P.areas].filter((r, i, l) => l.findIndex(q => q.name === r.name) === i);      // places of the same name are one entry of the list
// The point of every room and area that lies deepest in it, for a click on the map
const middles = (() => { const G = [], [x0, z0, x1, z1] = P.bounds; for (let x = x0 + .1; x < x1; x += .25) for (let z = z0 + .1; z < z1; z += .25) G.push({ x, z, r: placeAt(x, z) });
  return [...P.rooms, ...P.areas].map(r => G.filter(g => g.r === r).map(g => ({ ...g, d: G.reduce((d, q) => q.r === r ? d : Math.min(d, Math.hypot(q.x - g.x, q.z - g.z)), 9) })).sort((a, b) => b.d - a.d)[0]).filter(Boolean); })();
const walker = new Walker(buildWorld(P)), round = v => Math.round(v * 100) / 100;

// ---- What is checked at every size -----------------------------------------------------------------------------------------------------------------------
async function start(size) {
  const p = await open(size, '');
  await test('first picture while loading', async bad => { await p.waitForSelector('#cover h1'); const t = await p.evaluate(() => [document.querySelector('#cover h1').textContent, document.getElementById('progress').getAttribute('aria-label'), document.getElementById('step').textContent]); if (t[0] !== 'ACE INSURANCE' || !t[1] || !t[2]) bad(t.join(', ')); await p.waitForFunction(() => window.app?.ui, null, { timeout: 60000 }); return t[2]; });
  await test('opening, Skip leads into the lift lobby', async bad => {
    await ready(p); await p.waitForTimeout(300); const s = await look(p); if (s.mode !== 'opening') return bad(`mode is ${s.mode}`); for (const f of await p.evaluate(t => faults(t), size.touch)) bad(f); await shot(p, 'opening');
    await press(p, 'skip'); if (!await until(p, "s.mode === 'walk' && s.veil < .02")) bad('does not end'); const e = await look(p); if (Math.hypot(e.x - P.start[0], e.z - P.start[1]) > .05) bad('not at the start'); if (await p.isVisible('#skip')) bad('Skip stays');
  });
  return p;
}

async function buttons(p) {
  await test('every button has its own id and a name', async bad => { const l = await p.evaluate(() => [...document.querySelectorAll('button, input')].map(e => [e.id, e.getAttribute('aria-label')])); for (const [id, name] of l) if (!id || !name) bad(`${id || '?'} / ${name || '?'}`); if (new Set(l.map(b => b[0])).size !== l.length) bad('an id stands twice'); return `${l.length} buttons`; });
  await rows(p, 'buttons', [['#plan', "s.open === 'plan' && s.wide.join() === 'plan'"], ['#plan-close', "!s.open && !s.wide.length"], ['#help', "s.open === 'help' && s.wide.join() === 'help'"], ['#help-close', '!s.open'],
    ['#sunset', "s.time === 'sunset' && s.on.join() === 'sunset'"], ['#night', "s.time === 'night' && s.on.join() === 'night'"], ['#day', "s.time === 'day' && s.on.join() === 'day'"],
    ['#full', "s.full && s.on.includes('full')"], ['#full', "!s.full && !s.on.includes('full')"], ['#view3d', "s.mode === 'plan' && s.name === '3D plan view' && s.on.includes('view3d')"], ['#view3d', "s.mode === 'walk' && !s.on.includes('view3d')", 8000]]);
  await test('sound: off at the start, on, heard, off again', async bad => {
    const level = () => p.evaluate(async () => { const { ctx, out } = app.ui.sound, a = new AnalyserNode(ctx, { fftSize: 32768 }); out.connect(a); await new Promise(r => setTimeout(r, 900)); const d = new Float32Array(a.fftSize); a.getFloatTimeDomainData(d); out.disconnect(a); return 10 * Math.log10(d.reduce((s, v) => s + v * v, 0) / d.length + 1e-12); });
    if ((await look(p)).sound) bad('on from the start'); await press(p, 'sound'); if (!await until(p, "s.sound && s.on.includes('sound')")) return bad('does not start'); await p.waitForTimeout(1200); const dB = await level(); if (dB < -70 || dB > -35) bad(`room tone at ${Math.round(dB)} dB`);
    await press(p, 'sound'); if (!await until(p, "!s.sound && !s.on.includes('sound')")) bad('does not stop'); return `room tone ${Math.round(dB)} dB`;
  });
  await rows(p, 'tour by its buttons', [['#tour', "s.mode === 'tour' && s.playing && s.direction === 1 && s.bar && s.on.includes('tour')"], ['#tour-play', '!s.playing'], ['#tour-play', 's.playing'], ['#tour-next', 's.stop === was.stop + 1', 20000], ['#tour-next', 's.stop === was.stop + 1', 20000], ['#tour-prev', 's.stop === was.stop - 1', 20000],
    ['#tour-back', 's.playing && s.direction === -1'], ['#tour-back', '!s.playing'], ...[1.5, 2, .5, .75, 1].map(v => ['#tour-speed', `s.speed === ${v}`]), ['#tour-play', 's.playing && s.direction === 1']]);
  await test('tour: timeline, leave, way back', async bad => {
    const b = await p.locator('.track').boundingBox(); await point(p, b.x + b.width * .6, b.y + b.height / 2); if (!await until(p, 's.veil < .02 && Math.abs(s.frame / s.frames - .6) < .03')) bad('the line does not lead there');
    await p.waitForTimeout(500); for (const f of await p.evaluate(t => faults(t), p.touch)) bad(f); await shot(p, 'tour'); const { frame } = await look(p);
    await press(p, 'tour-leave'); if (!await until(p, "s.mode === 'walk' && s.back && !s.bar")) bad('cannot be left'); for (const f of await p.evaluate(t => faults(t), p.touch)) bad(f);
    await press(p, 'tour-return'); if (!await until(p, `s.mode === 'tour' && !s.back && Math.abs(s.frame - ${frame}) < 90`)) bad('no way back'); await press(p, 'tour'); if (!await until(p, "s.mode === 'walk'")) bad('the tour button does not leave it');
  });
}

async function keys(p) {
  await rows(p, 'keys', [['m', "s.open === 'plan'"], ['m', '!s.open'], ['h', "s.open === 'help'"], ['h', '!s.open'], ['?', "s.open === 'help'"], ['Escape', '!s.open'], ['2', "s.time === 'sunset'"], ['3', "s.time === 'night'"], ['1', "s.time === 'day'"], ['v', 's.sound'], ['v', '!s.sound'], ['f', 's.full'], ['f', '!s.full'], ['o', "s.mode === 'plan'"], ['Escape', "s.mode === 'walk'", 8000]]);
  await p.keyboard.press('r'); await p.waitForTimeout(900);
  await rows(p, 'keys in the tour', [['t', "s.mode === 'tour' && s.playing"], [' ', '!s.playing'], [' ', 's.playing'], ['n', 's.stop === was.stop + 1', 20000], ['p', 's.stop === was.stop - 1', 20000], ['b', 's.playing && s.direction === -1'], ['b', '!s.playing'], ['+', 's.speed === 1.5'], ['+', 's.speed === 2'], ['-', 's.speed === 1.5'], ['-', 's.speed === 1'], ['Escape', "s.mode === 'walk' && s.back"], ['t', "s.mode === 'tour'"], ['w', "s.mode === 'walk'"]]);
  await test('walking keys', async bad => {
    await go(p, 'PASSAGE-MAIN');
    const way = async (k, ms = 600) => { const a = await look(p); await hold(p, k, ms); await p.waitForTimeout(450); const b = await look(p), dx = b.x - a.x, dz = b.z - a.z; return { ahead: dx * Math.cos(a.yaw) - dz * Math.sin(a.yaw), right: dx * Math.sin(a.yaw) + dz * Math.cos(a.yaw), turn: b.yaw - a.yaw }; };
    const need = (k, r, ok) => { if (!ok) bad(`${k}: ahead ${round(r.ahead)}, right ${round(r.right)}, turn ${round(r.turn)}`); }; let r;
    for (const k of ['w', 'ArrowUp']) { r = await way([k]); need(k, r, r.ahead > .4 && Math.abs(r.turn) < .05); } for (const k of ['s', 'ArrowDown']) { r = await way([k]); need(k, r, r.ahead < -.4 && Math.abs(r.turn) < .05); }
    r = await way(['a'], 300); need('a', r, r.right < -.15); r = await way(['d'], 300); need('d', r, r.right > .15); r = await way(['ArrowLeft'], 400); need('left', r, r.turn > .2); r = await way(['ArrowRight'], 400); need('right', r, r.turn < -.2);
    const slow = await way(['w'], 800); await way(['s'], 800); const fast = await way(['Shift', 'w'], 800); if (fast.ahead < slow.ahead * 1.3) bad(`Shift: ${round(fast.ahead)} m instead of ${round(slow.ahead)} m`);
    const a = await look(p); await p.keyboard.press('q'); await p.waitForTimeout(1300); const b = await look(p); if (Math.abs(Math.abs(b.yaw - a.yaw) - Math.PI) > .1) bad(`Q turns by ${round(b.yaw - a.yaw)}`); await p.keyboard.press('r'); if (!await until(p, `Math.hypot(s.x - ${P.start[0]}, s.z - ${P.start[1]}) < .05`)) bad('R does not lead home'); return `${round(slow.ahead)} m in .8 s, with Shift ${round(fast.ahead)} m`;
  });
  await test('after a room chosen by hand Space and W belong to the tour and the walk', async bad => { await go(p, 'RECEPTION'); await p.keyboard.press('t'); await until(p, "s.mode === 'tour' && s.playing"); await p.keyboard.press(' '); if (!await until(p, '!s.playing && !s.open')) bad('Space does not pause'); await p.keyboard.press('s'); if (!await until(p, "s.mode === 'walk'")) bad('S does not leave the tour'); });
  await test('Tab reaches every button, each with a ring and its name', async bad => {
    const want = await p.evaluate(() => [...document.querySelectorAll('.frame button')].filter(e => e.checkVisibility()).map(e => e.id)), got = new Set(); await p.evaluate(() => document.activeElement.blur());
    for (let i = 0; i < want.length + 3; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(40); const f = await p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e), t = document.getElementById('tip'); return [e.id, s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 1, t.hidden ? '' : t.textContent, e.dataset.tip || '']; }); if (!f[0]) continue; got.add(f[0]); if (!f[1]) bad(`${f[0]} without a ring`); if (!f[2].startsWith(f[3])) bad(`${f[0]} without its name`); }
    for (const id of want) if (!got.has(id)) bad(`${id} is not reached`); await p.evaluate(() => document.activeElement.blur()); return [...got].join(' ');
  });
}

async function rooms(p) {
  const arrive = async (bad, r) => { if (!await there(p, r)) { const s = await look(p); bad(`${r.name} leads to ${s.name} (${round(s.x)}, ${round(s.z)})`); } };
  await test('room list: every entry leads there, its name stands at the bottom', async bad => {
    await press(p, 'plan'); await p.waitForTimeout(150); const n = await p.locator('.rooms button').count(); if (n !== entries.length) bad(`${n} entries for ${entries.length} places`); for (const f of await p.evaluate(t => faults(t), p.touch)) bad(f); await shot(p, 'plan'); await press(p, 'plan-close');
    for (const r of entries) { await press(p, 'plan'); await press(p, 'go-' + r.id); await arrive(bad, r); } const last = entries.at(-1).name; if (!await until(p, `s.said === ${JSON.stringify(last)}`)) bad('the screen reader is not told'); return `${n} places`;
  });
  await test('map: a click on every room and area leads there', async bad => {
    const [x0, z0, x1, z1] = P.map.rect; for (const { x, z, r } of middles) { await press(p, 'plan'); const b = await p.locator('#map').boundingBox(); await point(p, b.x + (x - x0) / (x1 - x0) * b.width, b.y + (z - z0) / (z1 - z0) * b.height); await arrive(bad, r); } return `${middles.length} places`;
  });
  await test('room name follows the visitor', async bad => { await p.keyboard.press('r'); await until(p, "s.name === 'LIFT LOBBY' && s.veil < .02"); await hold(p, ['w'], 2000); if (!await until(p, "s.name === 'RECEPTION AREA' && s.said === 'RECEPTION AREA'")) bad(`shows ${(await look(p)).name}`); });
  await test('3D plan view: names, and a click on a room drops into it', async bad => {
    await press(p, 'view3d'); if (!await p.waitForSelector('.names.on', { timeout: 12000 }).then(() => 1, () => 0)) return bad('no names after 12 s'); await p.waitForTimeout(450); for (const f of await p.evaluate(t => faults(t), p.touch)) bad(f); await shot(p, 'view3d'); if (!(await look(p)).hint) bad('no hint');
    const names = await p.evaluate(() => [...document.querySelectorAll('.names .on')].map(e => { const r = e.getBoundingClientRect(); return [e.textContent, r.left + r.width / 2, r.top + r.height / 2]; })), to = names.find(n => n[0].startsWith('CAFETERIA')) || names[0]; if (names.length < 12) bad(`only ${names.length} names`);
    await point(p, to[1], to[2]); if (!await until(p, `s.mode === 'walk' && s.name === ${JSON.stringify(to[0])}`, 9000)) bad(`${to[0]} leads to ${(await look(p)).name}`); return `${names.length} names, ${to[0]}`;
  });
}

async function picture(p) {
  await test('going to a room covers the picture while it changes', async bad => {
    await p.evaluate(() => { const v = document.getElementById('veil'), { pilot } = app, go = pilot.goTo; window.log = []; pilot.goTo = id => { log.push(['change', performance.now(), +getComputedStyle(v).opacity]); delete pilot.goTo; return go.call(pilot, id); }; const t = setInterval(() => { log.push(['', performance.now(), +getComputedStyle(v).opacity]); if (log.length > 400) clearInterval(t); }, 8); });
    await press(p, 'plan'); await press(p, 'go-CABIN-04'); await p.waitForTimeout(1500); const l = await p.evaluate(() => log), i = l.findIndex(e => e[0]), at = l[i], out = at[1] - l[l.findIndex(e => e[2] > .01) - 1][1], back = l.slice(i).find(e => e[2] < .01), still = l.slice(i).findLast(e => e[2] > .99);
    if (at[2] < .99) bad(`covered only to ${round(at[2] * 100)} %`); if (out > 380) bad(`${Math.round(out)} ms out`); if (!back) bad('stays covered'); else if (back[1] - still[1] > 650 || back[1] - still[1] < 300) bad(`${Math.round(back[1] - still[1])} ms in`); return back && `${Math.round(out)} ms out, ${Math.round(back[1] - still[1])} ms in`;
  });
  await test('the pilot\'s own jump is covered too', async bad => { await p.evaluate(() => { window.most = 0; const t = setInterval(() => { most = Math.max(most, look().veil); }, 8); setTimeout(() => clearInterval(t), 1500); }); await p.keyboard.press('r'); await p.waitForTimeout(1600); const m = await p.evaluate(() => most), s = await look(p); if (m < .99) bad(`covered only to ${round(m * 100)} %`); if (s.veil > .01 || s.room !== 'LIFT-LOBBY') bad('does not come back'); });
  await test('controls fade while walking, name and note stay', async bad => {
    await go(p, 'PASSAGE-MAIN'); await p.keyboard.down('w'); await p.waitForTimeout(3100); const s = await look(p), kept = await p.evaluate(() => ['room', 'note'].map(i => +getComputedStyle(document.getElementById(i)).opacity)); await shot(p, 'walking'); await p.keyboard.up('w');
    if (Math.abs(s.controls - (p.touch ? .35 : 0)) > .03) bad(`controls at ${round(s.controls)}`); if (kept.some(o => o < 1)) bad('name or note fades'); if (p.touch) await finger(p, [300, 200], [310, 200]); else { await p.mouse.move(400, 300); await p.mouse.move(420, 310); } if (!await until(p, 's.controls > .98', 1500)) bad('they do not come back');
  });
  await test('words and icons are readable at every time of day', async bad => {
    let least = [99, ''], icons = 99;
    for (const room of ['LIFT-LOBBY', 'CONFERENCE', 'WS-NW']) { await go(p, room); for (const time of ['day', 'sunset', 'night']) {
      await press(p, time); if (!p.touch) await p.mouse.move(p.size.w / 2, p.size.h / 2); await p.waitForTimeout(2300); const png = (await p.screenshot()).toString('base64'); await shot(p, `${room}-${time}`);
      for (const [n, c] of await p.evaluate(async png => {      // in pieces of 24 px the ink against the middle grey value of its ground
        const i = new Image(); i.src = 'data:image/png;base64,' + png; await i.decode(); const k = i.width / innerWidth, g = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }).getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
        const f = v => v <= 10.3 ? v / 3295 : ((v / 255 + .055) / 1.055) ** 2.4, L = (r, g, b) => .2126 * f(r) + .7152 * f(g) + .0722 * f(b), all = [];
        for (const e of document.querySelectorAll('.mark strong, .mark span, #room, #note, .controls .icon, .corner .icon')) {
          if (!e.checkVisibility()) continue; const r = document.createRange(); r.selectNodeContents(e); const b = e.matches('.icon') ? e.getBoundingClientRect() : r.getBoundingClientRect(), ink = L(...getComputedStyle(e).color.match(/\d+/g).map(Number)); let worst = 99;
          const w = Math.min(24, b.width); for (let x = b.left, end = false; !end; x = Math.min(x + w, b.right - w)) { end = x >= b.right - w; const d = g.getImageData(x * k, b.top * k, w * k, b.height * k).data, l = []; for (let j = 0; j < d.length; j += 4) l.push(L(d[j], d[j + 1], d[j + 2])); l.sort((m, n) => m - n); const m = l[l.length >> 1]; worst = Math.min(worst, (Math.max(ink, m) + .05) / (Math.min(ink, m) + .05)); }
          all.push([e.matches('.icon') ? 'icon ' + e.parentNode.id : e.textContent, worst]);
        } return all; }, png)) { const icon = n.startsWith('icon '); if (icon) icons = Math.min(icons, c); else if (c < least[0]) least = [c, `${n} in ${room}, ${time}`]; if (c < (icon ? 3 : 4.5)) bad(`${n} in ${room}, ${time}: ${c.toFixed(1)}`); }
    } } await press(p, 'day'); return `words at least ${least[0].toFixed(1)} : 1 (${least[1]}), icons ${icons.toFixed(1)} : 1`;
  });
}

async function hands(p) {
  const { w, h } = p.size, floor = () => p.evaluate(() => { const c = document.getElementById('view'), W = c.clientWidth, H = c.clientHeight, { x, z } = app.pilot.pose; for (let y = .62; y < .8; y += .03) for (const u of [.6, .5, .7, .4, .55, .65, .8, .3]) { const q = app.office.pick(2 * u - 1, 1 - 2 * y), d = q?.floor && Math.hypot(q.point.x - x, q.point.z - z); if (d > 1.2 && d < 9 && document.elementFromPoint(u * W, y * H) === c) return [u * W, y * H, q.point.x, q.point.z]; } });
  await test(`${p.touch ? 'tap on' : 'click on'} the floor walks there, a ring marks the place`, async bad => {
    await go(p, 'PASSAGE-MAIN'); const f = await floor(); if (!f) return bad('no floor in the picture'); await p.evaluate(() => { window.goal = null; app.pilot.on('target', t => { goal ||= t; }); }); await point(p, f[0], f[1]); await p.waitForTimeout(300);
    const [ring, goal] = await p.evaluate(() => { const r = document.querySelector('.ring path'); return [!!r.getAttribute('d') && +r.style.opacity > .5, goal]; }); if (!goal) return bad('stands still'); if (!ring) bad('no ring');
    const off = Math.hypot(goal.x - f[2], goal.z - f[3]); if (off > .8) bad(`goes ${round(off)} m beside the click`); if (!await until(p, `Math.hypot(s.x - ${goal.x}, s.z - ${goal.z}) < .1`, 14000)) { const s = await look(p); bad(`stops ${round(Math.hypot(s.x - goal.x, s.z - goal.z))} m before it`); }
  });
  if (p.touch) {
    await test('left thumb walks, its stick is drawn', async bad => { await go(p, 'PASSAGE-MAIN'); const a = await look(p), at = [w * .22, h * .62], s = await finger(p, at, [at[0], at[1] - 44], 900, () => p.evaluate(() => { const g = document.querySelector('.stick'), r = g.children[0].getBoundingClientRect(); return [g.classList.contains('on'), r.left + r.width / 2, r.top + r.height / 2]; })), b = await look(p); if (!s[0] || Math.hypot(s[1] - at[0], s[2] - at[1]) > 12) bad(`ring ${s.map(v => typeof v === 'number' ? Math.round(v) : v).join()} for a thumb at ${at.map(Math.round).join()}`); if (Math.hypot(b.x - a.x, b.z - a.z) < .5) bad('does not walk'); await p.waitForTimeout(300); if (await p.evaluate(() => document.querySelector('.stick').classList.contains('on'))) bad('the ring stays'); });
    await test('right thumb looks round', async bad => { const a = await look(p); await finger(p, [w * .8, h * .5], [w * .6, h * .5]); await p.waitForTimeout(400); const b = await look(p); if (Math.abs(b.yaw - a.yaw) < .1) bad(`turns by ${round(b.yaw - a.yaw)}`); if (Math.hypot(b.x - a.x, b.z - a.z) > .3) bad('walks as well'); });
  } else {
    await test('drag looks round, the wheel steps', async bad => { await go(p, 'PASSAGE-MAIN'); const a = await look(p); await p.mouse.move(w / 2, h / 2); await p.mouse.down(); await p.mouse.move(w / 2 + 240, h / 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(500); const b = await look(p); if (Math.abs(b.yaw - a.yaw) < .1) bad(`turns by ${round(b.yaw - a.yaw)}`); await p.mouse.wheel(0, -200); await p.waitForTimeout(1200); const c = await look(p); if (Math.hypot(c.x - b.x, c.z - b.z) < .2) bad('no step'); });
    await test('every button shows its name and key under the mouse', async bad => { await p.keyboard.press('t'); await p.waitForTimeout(600); const ids = await p.evaluate(() => [...document.querySelectorAll('.frame [data-tip]')].filter(e => e.checkVisibility()).map(e => e.id)); for (const id of ids) { await p.hover('#' + id); if (!await p.waitForFunction(id => { const t = document.getElementById('tip'), b = document.getElementById(id), r = t.getBoundingClientRect(); return !t.hidden && t.textContent === b.dataset.tip + b.dataset.key && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }, id, { timeout: 1500 }).then(() => 1, () => 0)) bad(id); } await p.mouse.move(w / 2, h / 2); await p.keyboard.press('Escape'); await until(p, "s.mode === 'walk'"); return `${ids.length} buttons`; });
  }
  await test('help shows what fits the device', async bad => { await press(p, 'help'); await p.waitForTimeout(200); const t = await p.evaluate(() => [...document.querySelectorAll('#help-panel .body')].filter(e => e.checkVisibility()).map(e => e.className).join()); if (!t.includes(p.touch ? 'touch' : 'keys') || t.includes(',')) bad(t); for (const f of await p.evaluate(t => faults(t), p.touch)) bad(f); await shot(p, 'help'); await p.keyboard.press('Escape'); if (!await until(p, '!s.open')) bad('Esc does not shut it'); });
}

async function doors(p) {
  const { w, h } = p.size, drag = async (a, b) => { if (p.touch) return finger(p, a, b); await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(...b, { steps: 8 }); await p.mouse.up(); };
  await test(`${p.touch ? 'tap' : 'click'} on every door, lift, drawer and cabinet`, async bad => {
    await p.evaluate(() => app.office.plan.areas.push({ id: 'TEST', name: 'Test', rect: [0, 0, 0, 0], ceil: 2.8, label: [0, 0], enter: [0, 0, 0] })); const movers = await p.evaluate(() => app.office.movers.map(({ id, kind, at }) => ({ id, kind, at }))), kinds = {}; let shut = 0;
    for (const { id, kind, at: [x, , z] } of movers) { if (opt.pick && !new RegExp(opt.pick).test(id)) continue;
      const spots = []; for (const d of [1.7, 1.3, 1, 2.2, .8]) for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = [x + d * Math.cos(a), z + d * Math.sin(a)]; if (walker.clearance(...q) > .24 && placeAt(...q)) spots.push([...q, Math.atan2(q[1] - z, x - q[0])]); }
      const from = spots => p.evaluate(([id, spots]) => { const test = app.office.plan.areas.find(a => a.id === 'TEST'); for (const s of spots) { test.enter = s; app.pilot.goTo('TEST'); const at = find(id); if (at) return at; } }, [id, spots]);
      await p.waitForFunction(() => app.office.movers.every(m => Math.abs(m.open - m.target) < .002), null, { timeout: 4000 }).catch(() => 0);      // the drawer above still slides out and would take the tap
      let at = await from(spots); if (!at) for (const s of spots) { await from([s]); if (at = await p.evaluate(id => find(id), id)) break; for (let down = 0; down < 5 && !at; down++) { await drag([w * .7, h * .6], [w * .7, h * .48]); await p.waitForTimeout(700); at = await p.evaluate(id => find(id), id); } if (at) break; }      // low things: look down first
      if (!at) { bad(`${id} is not seen from any side`); continue; }
      await p.waitForTimeout(60); const now = () => p.evaluate(id => { const { open, target } = app.office.movers.find(m => m.id === id); return { open, target }; }, id), a = await now(); await point(p, ...at); await p.waitForFunction(([id, a]) => { const m = app.office.movers.find(m => m.id === id); return m.target !== a.target && m.open !== a.open; }, [id, a], { timeout: 1500 }).catch(() => 0); const b = await now(); if (b.target === a.target) bad(`${id} does not react`); else if (b.open === a.open) bad(`${id} does not move`); else kinds[kind] = (kinds[kind] || 0) + 1;
      if (kind === 'cabinet' && b.target) { // shut again with a second click, as a person does: an open drawer hides the one below it
        await p.waitForFunction(id => { const m = app.office.movers.find(m => m.id === id); return Math.abs(m.open - m.target) < .002; }, id, { timeout: 4000 }).catch(() => 0); const again = await p.evaluate(id => find(id), id); if (again) { await point(p, ...again); await p.waitForTimeout(80); }
        if (!(await now()).target) shut++; else { if (again) bad(`${id} does not shut`); await p.evaluate(id => app.office.move(id, 0), id); } }
    } await p.evaluate(() => { app.office.plan.areas.pop(); app.pilot.goTo('LIFT-LOBBY'); }); return Object.entries(kinds).map(([k, n]) => `${n} x ${k}`).join(', ') + `; shut again by a second click: ${shut}`;
  });
}

// ---- Run -------------------------------------------------------------------------------------------------------------------------------------------------
const began = Date.now();
{ const p = await browser.newPage(); console.log('Chrome', browser.version(), '|', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g?.getExtension('WEBGL_debug_renderer_info'); return g ? g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'no WebGL 2'; }), '|', address('')); await p.close(); }
const asked = part => !opt.only || opt.only.split(',').includes(part), run = size => group.run(size.name, async () => {
  const p = await start(size); await test('nothing overlaps, everything in the picture', async bad => { await p.waitForTimeout(600); for (const f of await p.evaluate(t => faults(t), size.touch)) bad(f); await shot(p, 'start'); });
  for (const part of [buttons, keys, rooms, hands, picture, doors]) if (asked(part.name)) await part(p); await p.context().close();
});
if (opt.window || opt.engine === 'real') for (const size of SIZES) await run(size); else await Promise.all(SIZES.map(run));

if (asked('special')) await group.run('special', async () => {
const desk = { name: '1280x720', w: 1280, h: 720, touch: false }, phone = { name: '390x844', w: 390, h: 844, touch: true };
await test('no WebGL 2: says so', async bad => { const p = await open(desk, '', { loud: true, before: p => p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return k === 'webgl2' ? null : g.call(this, k, ...a); }; }) }); await p.waitForSelector('.failed'); const t = await p.textContent('.failed [role=alert]'); if (!/cannot show/.test(t)) bad(t); await shot(p, 'no-webgl'); await p.context().close(); return t; });
await test('a file does not arrive: says so, Try again works', async bad => { const p = await open(desk, 'opening=off', { loud: true, before: p => p.route(/plan\.json/, r => r.abort()) }); await p.waitForSelector('.failed', { timeout: 15000 }); const t = await p.textContent('.failed [role=alert]'); await shot(p, 'not-loaded'); await p.unroute(/plan\.json/); await p.click('#retry'); await ready(p).catch(() => bad('does not load again')); await p.context().close(); return t; });
await test('the graphics card stops: says so', async bad => { const p = await open(desk, 'opening=off', { loud: true }); await ready(p); await p.evaluate(() => document.getElementById('view').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()); await p.waitForSelector('.failed').catch(() => bad('nothing is said')); const t = await p.textContent('.failed [role=alert]'); if (!await p.isVisible('#retry')) bad('no way out'); await p.context().close(); return t; });
await test('less motion: no opening, short fades', async bad => { const p = await open(desk, '', { calm: true }); await ready(p); if ((await look(p)).mode !== 'walk') bad('the opening runs'); await p.click('#plan'); const t = Date.now(); await p.click('#go-CONFERENCE'); await until(p, "s.room === 'CONFERENCE' && s.veil < .02"); const ms = Date.now() - t; if (ms > 600) bad(`${ms} ms`); const slow = await p.evaluate(() => { const ui = document.getElementById('ui'), all = [...ui.querySelectorAll('*')].flatMap(e => [null, '::before', '::after'].map(q => Math.max(...getComputedStyle(e, q).transitionDuration.split(',').map(parseFloat)))); ui.classList.add('rest'); all.push(parseFloat(getComputedStyle(document.querySelector('.controls')).transitionDuration)); ui.classList.remove('rest'); return Math.max(...all); }); if (slow > .2) bad(`something takes ${slow} s`); await p.keyboard.press('o'); if (!await until(p, "s.mode === 'plan' && s.veil < .02", 1500)) bad('3D view by flight'); await p.context().close(); return `to a room in ${ms} ms`; });
for (const size of [desk, phone]) await test(`short hints on the first visit only, ${size.touch ? 'phone' : 'desktop'}`, async bad => { const p = await open(size, 'opening=off', { hints: true }); await ready(p); if (!await until(p, 's.hint')) bad('no hint'); const { hint } = await look(p); for (const f of await p.evaluate(t => faults(t), size.touch)) bad(f); await p.reload(); await ready(p); if (await until(p, 's.hint', 2500)) bad('comes again'); await p.context().close(); return hint; });
});
await group.run('all', () => test('console and network are quiet, nothing from the internet', async bad => { for (const n of new Set(noise)) bad(n); return '0 messages'; }));

await browser.close(); console.log(`\n${failed ? `${failed} of ${all} checks FAILED` : `All ${all} checks passed`}, ${Math.round((Date.now() - began) / 1000)} s`); process.exit(failed ? 1 : 0);

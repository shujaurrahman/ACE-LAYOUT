// Joins engine, pilot and interface.
// Address: ?engine=mock and ?pilot=mock take the plain stand-ins, ?quality=phone|desktop|film, ?opening=off starts in the lift lobby at once.
import { Cover } from './ui/cover.js';
import { Interface } from './ui/interface.js';
import { calm } from './ui/dom.js';

const ask = new URLSearchParams(location.search), canvas = document.getElementById('view'), cover = new Cover();
const webgl2 = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };

async function start() {
  if (!webgl2()) return cover.fail('webgl');
  const [{ Office }, { Pilot }] = await Promise.all([ask.get('engine') === 'mock' ? import('./engine-mock.js') : import('./engine.js'), ask.get('pilot') === 'mock' ? import('./ui/pilot-mock.js') : import('./pilot.js')]);
  const office = new Office(canvas, { data: 'data/', quality: ask.get('quality') || 'auto' });
  await office.load(p => cover.progress(p, office.plan));
  const pilot = new Pilot(office, canvas), quick = calm.matches || ask.get('opening') === 'off';
  if (!quick) pilot.startOpening();
  const ui = new Interface(office, pilot); window.app = { office, pilot, ui };
  let last = performance.now();
  const loop = now => { requestAnimationFrame(loop); const dt = Math.min(Math.max(now - last, 0) / 1000, .1); last = now; pilot.update(dt); office.render(dt); ui.frame(now, dt); };
  requestAnimationFrame(loop);
  addEventListener('resize', () => office.resize());
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cover.fail('lost'); });
  cover.leave((x, y, z) => ui.overlay.project(x, y, z));
}
start().catch(e => { console.error(e); cover.fail('load'); });
// build 1798774850

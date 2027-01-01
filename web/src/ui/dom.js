// Small helpers and the icons. All icons: 24 x 24 grid, one stroke of 1.4, drawn for this project.
export const h = (tag, props, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) if (typeof v === 'function') e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  e.append(...kids.flat().filter(k => k != null && k !== false)); return e;
};
export const s = (tag, props, ...kids) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in props || {}) e.setAttribute(k, props[k]); e.append(...kids.flat()); return e; };
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const coarse = matchMedia('(pointer: coarse)');
export const small = matchMedia('(max-width: 720px), (max-height: 480px)');   // phones, upright and lying
export const upright = matchMedia('(max-width: 720px) and (orientation: portrait)');

const PATHS = {
  plan: 'M3.75 4.75h16.5v14.5H3.75zM3.75 12.5h5M13.25 19.25V8M13.25 12.5h7M13.25 8a4.5 4.5 0 0 0-4.5 4.5',
  view3d: 'M12 4.5l9 4.75-9 4.75-9-4.75zM3 9.25v4.5l9 4.75 9-4.75v-4.5M12 14v4.5M7.5 6.9l9 4.7',
  tour: 'M7.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7.5M7.5 18a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0zM20 6a1.75 1.75 0 1 1-3.5 0A1.75 1.75 0 0 1 20 6z',
  day: 'M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.64 5.64l1.7 1.7M16.66 16.66l1.7 1.7M5.64 18.36l1.7-1.7M16.66 7.34l1.7-1.7',
  sunset: 'M3 16.5h18M7.5 16.5a4.5 4.5 0 0 1 9 0M12 6.5v2.4M4.9 9.4l1.7 1.7M19.1 9.4l-1.7 1.7M7.5 19.75h9',
  night: 'M19.6 14.1A7.9 7.9 0 1 1 9.9 4.4a6.3 6.3 0 0 0 9.7 9.7z',
  sound: 'M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15 9.2a4 4 0 0 1 0 5.6M17.6 6.6a7.6 7.6 0 0 1 0 10.8',
  mute: 'M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15.5 9.5l5 5M20.5 9.5l-5 5',
  help: 'M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0zM9.4 9.7a2.65 2.65 0 1 1 4 2.3c-.9.55-1.4 1.05-1.4 2.2M12 16v1.5',
  full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  window: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
  play: 'M8 5.6l10 6.4-10 6.4z', back: 'M16 5.6L6 12l10 6.4z', pause: 'M9 5.5v13M15 5.5v13',
  next: 'M7 6.4l8 5.6-8 5.6zM17.5 6v12', prev: 'M17 6.4L9 12l8 5.6zM6.5 6v12',
  close: 'M6 6l12 12M18 6L6 18', go: 'M4.5 12h14.5M13.5 6.5L19 12l-5.5 5.5',
  up: 'M12 19V5.5M6.5 11L12 5.5l5.5 5.5', down: 'M12 5v13.5M6.5 13l5.5 5.5 5.5-5.5', left: 'M19 12H5.5M11 6.5L5.5 12l5.5 5.5', right: 'M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5',
};
export const icon = name => s('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' }, s('path', { d: PATHS[name] }));
export const redraw = (button, name) => { if (button.dataset.icon !== name) { button.dataset.icon = name; button.querySelector('.icon path').setAttribute('d', PATHS[name]); } };

// One button: id, name for screen readers, tooltip text and key. `data-tip` and `data-key` feed the shared tooltip.
export const button = (id, label, key, name, onclick, more = {}) => h('button', { id, type: 'button', class: 'btn', 'aria-label': label, 'data-tip': label, 'data-key': key, 'data-icon': name, onclick, ...more }, icon(name));

// The mean colour of the picture, once a second. Between two places the page goes through this colour for a moment, so that neither a dark nor a bright room flashes.
// Whoever reads pixels waits until the graphics card has finished. A worker waits, the picture does not.
const READER = `const g = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true });
onmessage = ({ data }) => { g.drawImage(data, 0, 0); data.close(); const p = g.getImageData(0, 0, 32, 18).data, s = [0, 0, 0]; for (let i = 0; i < p.length; i++) if (i % 4 < 3) s[i % 4] += p[i] / 576; postMessage(s.map(Math.round)); };`;

export class Mean {
  constructor(canvas) {
    this.canvas = canvas; this.next = 0; this.rgb = [200, 194, 184]; this.copy = new OffscreenCanvas(32, 18).getContext('2d');
    this.reader = new Worker(URL.createObjectURL(new Blob([READER], { type: 'text/javascript' }))); this.reader.onmessage = ({ data }) => { this.busy = false; if (data[0] + data[1] + data[2] > 9) this.rgb = data; };
  }
  /** Directly after office.render and in the same task, later the drawing buffer is empty. */
  look(now) { if (now < this.next || this.busy || !this.canvas.width) return; this.next = now + 1000; this.copy.drawImage(this.canvas, 0, 0, 32, 18); const b = this.copy.canvas.transferToImageBitmap(); this.busy = true; this.reader.postMessage(b, [b]); }
}

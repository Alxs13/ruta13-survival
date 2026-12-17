// Reference-derived transparent sprites, with a provisional cutout walk cycle.
const sheet = new Image();
sheet.src = new URL('./assets/special-idle.png', import.meta.url).href;
let available = false;
try { await sheet.decode(); available = sheet.naturalWidth === 200 && sheet.naturalHeight === 80; } catch {}
const cache = new Map();
const fields = ['skin','hair','cloth','accent','style','eyes'];
export function specialSprite(a, dir, frame, kind, presets) {
  if (!available || kind !== 'person') return null;
  const name = ['Fer','Sak'].find(n => fields.every(k => a[k] === presets[n][k]));
  if (!name) return null;
  dir = ((Math.trunc(dir)||0)%8+8)%8;
  frame = ((Math.trunc(frame)||0)%4+4)%4;
  const key = `${name}:${dir}:${frame}`;
  if (cache.has(key)) return cache.get(key);
  const cell = document.createElement('canvas'); cell.width = cell.height = 40;
  const c = cell.getContext('2d'); c.imageSmoothingEnabled = false;
  const src = dir > 4 ? 8-dir : dir, row = name === 'Fer' ? 0 : 1;
  if (dir > 4) { c.translate(40,0); c.scale(-1,1); }
  c.drawImage(sheet,src*40,row*40,40,40,0,0,40,40);
  c.setTransform(1,0,0,1,0,0);
  if (frame === 1 || frame === 3) {
    // Keep head and torso anchored, alternate the two foot segments.
    const feet = c.getImageData(0,33,40,5);
    const tmp = document.createElement('canvas'); tmp.width=40; tmp.height=5;
    tmp.getContext('2d').putImageData(feet,0,0);
    c.clearRect(0,33,40,7);
    const step = frame === 1 ? 1 : -1;
    c.drawImage(tmp,0,0,20,5,0,33+step,20,5);
    c.drawImage(tmp,20,0,20,5,20,33-step,20,5);
  }
  const out=document.createElement('canvas'); out.width=out.height=128;
  const g=out.getContext('2d'); g.imageSmoothingEnabled=false;
  g.drawImage(cell,0,0,128,128);
  cache.set(key,out); return out;
}

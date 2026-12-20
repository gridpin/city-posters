// The part that runs inside Figma: builds a frame from what ui.html has prepared. It reads nothing from the document but the place for a new frame.
figma.showUI(__html__, { width: 340, height: 720, themeColors: true });
const rgb = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const solid = h => [{ type: 'SOLID', color: rgb(h) }];
const INTER = { family: 'Inter', style: 'Regular' };
const FACES = { serif: [{ family: 'Playfair Display', style: 'Italic' }, INTER], thin: [{ family: 'Inter', style: 'Extra Light' }, { family: 'Inter', style: 'Light' }, INTER], bold: [{ family: 'Inter', style: 'Bold' }, INTER], mono: [{ family: 'Roboto Mono', style: 'Regular' }, INTER], text: [INTER, { family: 'Roboto', style: 'Regular' }] };

async function font(face) { for (const f of FACES[face]) { try { await figma.loadFontAsync(f); return f; } catch (e) { /* the next one */ } } throw new Error('Figma could not load a font. Check the connection and try again'); }

function text(f, p, words, name, y, size, face, color, ls) {
  const t = figma.createText(); f.appendChild(t); t.fontName = face; t.characters = words; t.name = name; t.fills = solid(color); t.textAutoResize = 'WIDTH_AND_HEIGHT';
  const set = q => { t.fontSize = size * p.u * q; t.letterSpacing = { unit: 'PIXELS', value: ls * p.u * q }; }; set(1);
  const max = p.w * .9; if (t.width > max) set(max / t.width);
  t.x = (p.w - t.width + t.letterSpacing.value) / 2; t.y = y - t.height * .78;   // the last letter carries its spacing too
}

async function build(f, p) {
  f.fills = solid(p.bg);
  for (const l of p.layers) {
    const v = figma.createVector(); f.appendChild(v); v.name = l.name; v.fills = []; v.strokes = solid(l.color); v.strokeWeight = l.width; v.strokeCap = 'ROUND'; v.strokeJoin = 'ROUND';
    v.vectorPaths = [{ windingRule: 'NONE', data: l.d }]; v.x = l.x; v.y = l.y;
    if (l.glow) { const b = v.clone(); f.insertChild(f.children.length - 1, b); b.name = l.name + ' glow'; b.strokeWeight = l.width * 3; b.opacity = .4; b.effects = [{ type: 'LAYER_BLUR', blurType: 'NORMAL', radius: 12 * p.u, visible: true }]; b.x = l.x; b.y = l.y; b.locked = true; }
    v.locked = true;   // otherwise thousands of lines light up whenever the pointer passes over the map
  }
  const top = p.foot - 330 * p.u, r = figma.createRectangle(), c = rgb(p.bg), o = a => ({ r: c.r, g: c.g, b: c.b, a: a }); f.appendChild(r); r.name = 'Fade'; r.resize(p.w, p.h - top); r.x = 0; r.y = top; r.locked = true;
  r.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: o(0) }, { position: 320 * p.u / (p.h - top), color: o(1) }, { position: 1, color: o(1) }] }];
  const body = await font('text'), serif = p.face === 'serif';
  text(f, p, serif ? p.name : p.name.toUpperCase(), 'City', p.h - 252 * p.u, serif ? 160 : p.name.length > 12 ? 110 : 165, await font(p.face), p.ink, serif ? 0 : p.face === 'thin' ? 56 : 16);
  text(f, p, p.sub, 'Doors', p.h - 168 * p.u, 34, p.mono ? await font('mono') : body, p.accent, 12);
  text(f, p, p.source, 'Source (please keep)', p.h - 26 * p.u, 18, body, p.mute, .5);
}

async function insert(p) {
  const f = figma.createFrame();
  try {
    f.name = 'City Posters — ' + p.name; f.resize(p.w, p.h); f.clipsContent = true;
    if (p.kind === 'picture') f.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: figma.createImage(p.bytes).hash }]; else await build(f, p);
    let x = 0, y = 0, first = true; for (const n of figma.currentPage.children) if (n !== f && 'width' in n) { if (first || n.x + n.width + 200 > x) x = n.x + n.width + 200; if (first || n.y < y) y = n.y; first = false; }
    f.x = x; f.y = y; figma.currentPage.selection = [f]; figma.viewport.scrollAndZoomIntoView([f]); figma.commitUndo();
  } catch (e) { f.remove(); throw e; }   // no half-made poster stays on the page
}

figma.ui.onmessage = async m => {
  if (!m || m.type !== 'insert') return;
  try { await insert(m.poster); figma.ui.postMessage({ type: 'done' }); } catch (e) { figma.ui.postMessage({ type: 'error', text: String(e && e.message || e) }); }
};

// Prints the map: hand-tinted countries, water lines along the coasts, hill marks and names, on canvas.
import data from './map-data.js';
import { clamp, pause, RAD, rng } from './util.js';

const SEA = 'oklch(82% 0.062 205)', INK = 'oklch(33% 0.07 235)';
const TINT = ['oklch(90% 0.088 98)', 'oklch(83.5% 0.088 32)', 'oklch(86.5% 0.082 142)', 'oklch(85.5% 0.062 318)', 'oklch(87.5% 0.082 66)'];
const EDGE = ['oklch(76% 0.13 88)', 'oklch(66% 0.14 28)', 'oklch(69% 0.115 148)', 'oklch(68% 0.1 320)', 'oklch(73% 0.13 55)'];
const FREE = 'oklch(94% 0.022 100)', FREE_EDGE = 'oklch(80% 0.02 220)';

// Small hill marks along the great ranges: [lon, lat] lines.
const HILLS = [
  [[73, 36], [78, 32], [84, 28.5], [92, 28], [97, 29]], [[70, 37], [76, 41], [84, 42.5]], [[44, 37.5], [47, 34], [51, 31], [55, 28.5]], [[50, 36.4], [54, 36.2], [58, 37.2]],
  [[-5, 31.5], [1, 34], [8, 35.5]], [[6, 45], [10, 46.6], [14, 47]], [[59, 52], [60, 58], [60, 65]], [[41, 43], [46, 41.8]], [[31, 37], [36, 38], [41, 39.5]], [[36, 12], [39, 9], [37, 6]],
  [[-121, 47], [-121.5, 42], [-119.5, 38], [-117.8, 35.5]], [[-114, 49], [-110, 44], [-106.5, 40], [-105.5, 35]], [[-106, 29], [-104, 24], [-100, 19]], [[-82, 36], [-78.5, 39.5], [-74.5, 43]],
  [[-76, 6], [-79, -2], [-76, -11], [-70, -16], [-69, -24], [-70, -33], [-72, -42]], [[-151, 62], [-140, 60], [-132, 57], [-125, 52]], [[147, -37], [151, -31], [148, -22]], [[104, 51], [112, 54], [124, 56], [134, 62]], [[57, 23.4], [59, 22.8]], [[43, 14], [43.5, 18], [41, 21]],
];
const SEAS = [['Pacific Ocean', -150, 8, 5.6], ['Pacific Ocean', -128, -32, 5.2], ['Atlantic Ocean', -31, 29, 4], ['Atlantic Ocean', -16, -24, 4.4], ['Indian Ocean', 78, -18, 5], ['Southern Ocean', 30, -58, 4.6], ['Southern Ocean', -120, -60, 4.6], ['Arctic Ocean', 165, 79.5, 2.6], ['Philippine Sea', 134, 17, 2.4], ['Bay of Bengal', 88.5, 13.5, 2], ['Caribbean Sea', -75, 14.8, 1.8], ['Black Sea', 34.6, 43.3, 1.15], ['Tasman Sea', 160, -38, 2.4]];
const LANDS = [['Canada', -106, 58, 4.2], ['United States', -99, 40, 3.5], ['Mexico', -103, 25, 1.9], ['Brazil', -53, -9, 4], ['Argentina', -66, -36, 2], ['Russia', 96, 62, 5], ['China', 103, 35.5, 4], ['India', 79, 22, 2.7], ['Australia', 134, -25, 4], ['Algeria', 3, 28, 2.2], ['Mongolia', 104, 46.5, 1.9], ['Indonesia', 114, -1, 1.4], ['Greenland', -41, 73, 2.6], ['Peru', -75.5, -9, 1.4], ['Angola', 17.5, -12, 1.6], ['South Africa', 24, -30, 1.6], ['Nigeria', 8, 10, 1.4], ['Kenya', 38, 0.5, 1.2], ['France', 2.5, 47, 1.2], ['Spain', -3.7, 40, 1.1], ['Norway', 9, 61, 1], ['Japan', 138, 36, 1]];
const EAST = [['Iran', 54.6, 32.4, 1.7], ['Iraq', 43.2, 33, 1.05], ['Saudi Arabia', 44.4, 23.6, 1.35], ['Turkey', 33.4, 39.2, 1.25], ['Egypt', 29, 26.6, 1.3], ['Ukraine', 31, 49, 1.15], ['Russia', 46, 52, 1.5], ['Syria', 38.5, 35.1, 0.7], ['Jordan', 36.9, 30.7, 0.55], ['Yemen', 47.5, 15.8, 0.95], ['Oman', 56.9, 20.8, 0.85], ['Sudan', 30, 16.4, 1.2], ['Turkmenistan', 58.6, 39.4, 0.95], ['Uzbekistan', 61.4, 42.2, 0.62], ['Georgia', 43.6, 42.1, 0.5], ['Romania', 24.8, 45.8, 0.85], ['Kazakhstan', 55, 48.3, 1.2], ['Azerbaijan', 47.8, 40.4, 0.42], ['Kuwait', 47.55, 29.28, 0.3], ['Qatar', 51.2, 25.5, 0.26], ['United Arab Emirates', 54.5, 23.6, 0.42], ['The Gulf', 51.3, 27.15, 0.62, 1, -38], ['Gulf of Oman', 59.2, 24.5, 0.55, 1], ['Caspian Sea', 50.7, 41.8, 0.72, 1, 78], ['Black Sea', 34.4, 43.2, 1.1, 1], ['Red Sea', 37.9, 21.3, 0.62, 1, -62], ['Mediterranean Sea', 26.3, 33.7, 0.95, 1], ['Arabian Sea', 59.8, 16.4, 1, 1]];
const WEST = [['United States', -98, 39.5, 2.6], ['Mexico', -103, 24.5, 1.6], ['Colombia', -73, 4.6, 1.1], ['Venezuela', -66, 7, 1.1], ['Guyana', -58.9, 5.2, 0.62], ['Cuba', -79, 21.9, 0.62], ['Guatemala', -90.4, 15.6, 0.5], ['Honduras', -86.8, 14.9, 0.5], ['Florida', -81.7, 28.3, 0.55], ['Caribbean Sea', -74.5, 14.9, 1.4, 1], ['Pacific Ocean', -119, 20, 2.4, 1]];

function paths(set, X, Y) {
  const by = {}, all = new Path2D(), five = new Path2D();
  for (const [c, key, ...rings] of set.p) {
    const p = by[c] || (by[c] = new Path2D());
    for (const r of rings) {
      let x = 0, y = 0; const pts = [];
      for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; pts.push(X(x / set.q), Y(y / set.q)); }
      for (const q of key ? [p, all, five] : [p, all]) { q.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) q.lineTo(pts[i], pts[i + 1]); q.closePath(); }
    }
  }
  return { by, all, five };
}

/** Prints one sheet. box = [west, south, east, north]; W is its width in pixels. */
export async function printMap(name, W, family) {
  const set = data[name], world = name === 'world', box = set.box || [-180, -90, 180, 90];
  const S = W / (box[2] - box[0]), H = Math.round(S * (box[3] - box[1]));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), X = (lon) => (lon - box[0]) * S, Y = (lat) => (box[3] - lat) * S, R = rng(7);
  g.lineJoin = g.lineCap = 'round';
  const px = (world ? 1 : S / 24); // ink gets a little finer where the sheet is printed larger
  g.fillStyle = SEA; g.fillRect(0, 0, W, H);
  // an uneven wash, as if laid on with a wide brush
  for (let i = 0; i < 260; i++) { const x = R() * W, y = R() * H, r = (3 + R() * 9) * S, q = g.createRadialGradient(x, y, 0, x, y, r); const d = R() > 0.5; q.addColorStop(0, d ? 'oklch(76% 0.075 212 / 0.16)' : 'oklch(89% 0.045 195 / 0.18)'); q.addColorStop(1, 'oklch(82% 0.06 205 / 0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  await pause();
  const { by, all, five } = paths(set, X, Y);
  await pause();
  // water lines: the old way to show a coast
  for (const [w, c] of [[2.9, 'oklch(77% 0.078 210 / 0.5)'], [2.15, 'oklch(85% 0.055 202)'], [1.95, 'oklch(72% 0.085 214 / 0.65)'], [1.35, 'oklch(84% 0.056 203)'], [1.2, 'oklch(69% 0.09 216 / 0.75)'], [0.72, 'oklch(82.5% 0.06 204)'], [0.58, 'oklch(64% 0.095 220 / 0.85)']]) { g.strokeStyle = c; g.lineWidth = w * S; g.stroke(all); await pause(); }
  // net of degrees
  const step = world ? 10 : 5;
  g.strokeStyle = 'oklch(45% 0.08 228 / 0.36)'; g.lineWidth = world ? 1.1 : 1.3 * px;
  g.beginPath();
  for (let l = Math.ceil(box[0] / step) * step; l <= box[2]; l += step) { g.moveTo(X(l), Y(world ? 80 : box[3])); g.lineTo(X(l), Y(world ? -80 : box[1])); }
  for (let l = Math.ceil(box[1] / step) * step; l <= box[3]; l += step) { g.moveTo(0, Y(l)); g.lineTo(W, Y(l)); }
  g.stroke();
  g.setLineDash([S * 0.9, S * 0.5]); g.strokeStyle = 'oklch(52% 0.16 32 / 0.6)'; g.lineWidth = world ? 1.6 : 1.5 * px; g.beginPath();
  for (const l of [23.44, -23.44, 66.56, -66.56]) { g.moveTo(0, Y(l)); g.lineTo(W, Y(l)); } g.stroke(); g.setLineDash([]);
  // land, tinted strongest at its edge
  for (const c in by) { const p = by[c], i = +c; g.fillStyle = TINT[i] || FREE; g.fill(p); g.save(); g.clip(p); g.strokeStyle = EDGE[i] || FREE_EDGE; for (const [w, a] of [[1.5, 0.3], [0.8, 0.4]]) { g.globalAlpha = a; g.lineWidth = w * S * (world ? 1 : 0.72); g.stroke(p); } g.restore(); await pause(); }
  // the net again over land, lighter
  g.save(); g.clip(all); g.strokeStyle = 'oklch(45% 0.06 228 / 0.2)'; g.lineWidth = world ? 1 : px; g.beginPath();
  for (let l = Math.ceil(box[0] / step) * step; l <= box[2]; l += step) { g.moveTo(X(l), 0); g.lineTo(X(l), H); }
  for (let l = Math.ceil(box[1] / step) * step; l <= box[3]; l += step) { g.moveTo(0, Y(l)); g.lineTo(W, Y(l)); } g.stroke(); g.restore();
  // borders and coasts in ink; Crimea's outline is dotted
  g.strokeStyle = INK; g.globalAlpha = 0.72; g.lineWidth = world ? 1.5 : 1.35 * px;
  for (const c in by) { g.setLineDash(c === '9' ? [S * 0.14, S * 0.2] : []); g.stroke(by[c]); } g.setLineDash([]); g.globalAlpha = 1;
  await pause();
  // hills
  g.strokeStyle = 'oklch(36% 0.06 60 / 0.55)'; g.lineWidth = world ? 1.5 : 1.2 * px;
  for (const line of HILLS) for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(len / (world ? 1.15 : 0.62));
    for (let k = 0; k < n; k++) for (let row = 0; row < 2; row++) {
      const t = (k + R() * 0.7) / n, h = (world ? 0.85 : 0.5) * (0.65 + R() * 0.6) * S, x = X(a[0] + (b[0] - a[0]) * t + (R() - 0.5) * 1.1), y = Y(a[1] + (b[1] - a[1]) * t + (R() - 0.5) * 1.3);
      if (x < 0 || x > W) continue;
      g.beginPath(); g.moveTo(x - h * 0.62, y); g.quadraticCurveTo(x - h * 0.2, y - h * 0.5, x, y - h); g.quadraticCurveTo(x + h * 0.25, y - h * 0.5, x + h * 0.7, y); g.stroke();
      g.beginPath(); for (let q = 0.2; q < 0.95; q += 0.25) { g.moveTo(x + h * 0.62 * q, y - h * (1 - q)); g.lineTo(x + h * (0.62 * q - 0.22), y - h * (1 - q) * 0.25); } g.stroke();
    }
  }
  // names
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = ([t, lon, lat, size, sea, turn]) => {
    if (size < 0.1) return;
    g.save(); g.translate(X(lon), Y(lat)); g.scale(1 / Math.cos(lat * RAD), 1); if (turn) g.rotate(turn * RAD);
    g.font = `${sea ? 'italic 500' : '600'} ${size * S}px ${family}`; if ('letterSpacing' in g) g.letterSpacing = (sea ? 0.06 : 0.09) * size * S + 'px';
    if (!sea) { g.strokeStyle = 'oklch(95% 0.03 95 / 0.55)'; g.lineWidth = size * S * 0.16; g.strokeText(t, 0, 0); }
    g.fillStyle = sea ? 'oklch(40% 0.085 232)' : 'oklch(30% 0.05 235)'; g.fillText(t, 0, 0); g.restore();
  };
  if (world) { SEAS.forEach((s) => put([...s.slice(0, 4), 1])); LANDS.forEach(put); } else (name === 'east' ? EAST : WEST).forEach(put);
  if (world) {
    // the equator as a ruler, and the seams where the strips meet
    const y = Y(0); g.fillStyle = FREE; g.fillRect(0, y - 4, W, 8); g.fillStyle = INK; for (let l = -180; l < 180; l += 10) g.fillRect(X(l), y - 4, 5 * S, 8); g.strokeStyle = INK; g.lineWidth = 1.2; g.strokeRect(-5, y - 4, W + 10, 8);
    for (let l = -180; l <= 180; l += 30) { g.fillStyle = 'oklch(35% 0.05 230 / 0.3)'; g.fillRect(X(l) - 1, 0, 2, H); g.fillStyle = 'oklch(98% 0.01 100 / 0.4)'; g.fillRect(X(l) + 1, 0, 1.5, H); }
  }
  await pause();
  // a second sheet: the five countries, ruled in ink
  let marks = null;
  if (name === 'east') {
    marks = document.createElement('canvas'); marks.width = W / 2; marks.height = H / 2; const m = marks.getContext('2d'); m.scale(0.5, 0.5); m.lineJoin = 'round';
    m.save(); m.clip(five); m.fillStyle = 'oklch(38% 0.09 236 / 0.34)'; m.fillRect(0, 0, W, H); m.strokeStyle = 'oklch(30% 0.09 238 / 0.8)'; m.lineWidth = S * 0.055; m.beginPath(); for (let d = -H; d < W; d += S * 0.42) { m.moveTo(d, H); m.lineTo(d + H, 0); } m.stroke(); m.restore();
    m.strokeStyle = 'oklch(25% 0.08 238)'; m.lineWidth = S * 0.13; m.stroke(five);
  }
  return { canvas: cv, marks, box };
}

/** The same Earth without borders, names or paper: what a camera far away would see. */
export async function paintEarth(W) {
  const set = data.world, H = W / 2, S = W / 360, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), X = (l) => (l + 180) * S, Y = (l) => (90 - l) * S;
  const { all } = paths(set, X, Y); g.lineJoin = 'round';
  g.fillStyle = 'oklch(29% 0.085 252)'; g.fillRect(0, 0, W, H);
  for (const [w, c] of [[5, 'oklch(34% 0.09 245 / 0.4)'], [3, 'oklch(40% 0.09 238 / 0.45)'], [1.4, 'oklch(50% 0.085 222 / 0.55)']]) { g.strokeStyle = c; g.lineWidth = w * S; g.stroke(all); }
  await pause();
  g.save(); g.clip(all); g.fillStyle = 'oklch(47% 0.062 118)'; g.fillRect(0, 0, W, H);
  const blob = (lon, lat, rx, ry, c, a = 1) => { g.save(); g.translate(X(lon), Y(lat)); g.scale(rx * S, ry * S); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `oklch(${c} / ${a})`); q.addColorStop(0.55, `oklch(${c} / ${a * 0.8})`); q.addColorStop(1, `oklch(${c} / 0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const SAND = '74% 0.08 72', RUST = '61% 0.095 48', WOOD = '38% 0.066 142', PINE = '37% 0.042 138', SNOW = '95% 0.008 230', DRY = '60% 0.07 88';
  [[22, 62, 60, 12], [100, 60, 70, 13], [-100, 56, 60, 11], [-72, 50, 20, 8]].forEach((b) => blob(...b, PINE, 0.95));
  [[-62, -5, 22, 17], [22, 0, 15, 11], [113, 0, 26, 12], [103, 20, 12, 14], [-85, 13, 10, 7], [-80, 36, 14, 12], [-54, -25, 9, 9], [80, 14, 7, 10], [142, -5, 14, 8]].forEach((b) => blob(...b, WOOD, 0.95));
  [[20, 11, 40, 7], [33, -3, 14, 16], [24, -18, 22, 12], [76, 22, 14, 12], [-45, -12, 14, 12], [-100, 40, 16, 14], [45, 48, 34, 8]].forEach((b) => blob(...b, DRY, 0.8));
  [[4, 23.5, 32, 11], [22, 24, 22, 11], [46, 24, 17, 12], [58, 31, 14, 8], [70, 28, 9, 7], [84, 39.5, 16, 6], [104, 42.5, 16, 6], [62, 41, 15, 6], [-110, 32, 12, 9], [-69.5, -24, 5, 10], [-68, -43, 6, 9], [17, -24, 7, 8]].forEach((b) => blob(...b, SAND, 0.98));
  [[132, -25, 24, 12], [44, 20, 9, 7], [20, 18, 24, 6], [-112, 36, 9, 6], [48, 5, 8, 8]].forEach((b) => blob(...b, RUST, 0.6));
  blob(88, 33, 18, 6, '66% 0.045 75', 0.9);
  [[84, 29.5, 15, 2.2], [73, 36.5, 9, 3], [-71, -34, 3, 12], [-151, 62, 14, 5], [10, 46.6, 5, 1.6], [-120, 51, 9, 7]].forEach((b) => blob(...b, SNOW, 0.75));
  g.restore();
  g.save(); g.clip(all); const top = g.createLinearGradient(0, Y(90), 0, Y(60)); top.addColorStop(0, 'oklch(95% 0.008 230)'); top.addColorStop(0.55, 'oklch(92% 0.01 230 / 0.85)'); top.addColorStop(1, 'oklch(90% 0.01 230 / 0)'); g.fillStyle = top; g.fillRect(0, 0, W, Y(60)); blob(-41, 73, 26, 16, SNOW, 1); blob(-41, 70, 20, 14, SNOW, 1); g.fillStyle = `oklch(${SNOW})`; g.fillRect(0, Y(-62), W, H); g.restore();
  const ice = g.createLinearGradient(0, Y(90), 0, Y(74)); ice.addColorStop(0, 'oklch(93% 0.01 230)'); ice.addColorStop(0.6, 'oklch(88% 0.02 230 / 0.7)'); ice.addColorStop(1, 'oklch(80% 0.03 230 / 0)'); g.fillStyle = ice; g.fillRect(0, 0, W, Y(74));
  await pause();
  const mk = document.createElement('canvas'); mk.width = W / 2; mk.height = H / 2; const m = mk.getContext('2d'); m.fillStyle = '#000'; m.fillRect(0, 0, W, H); m.scale(0.5, 0.5); m.fillStyle = '#fff'; m.fill(all);
  return { canvas: cv, mask: mk };
}

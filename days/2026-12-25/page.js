/* Friday 25 December 2026: the tape of bearings, the buttons, the photographic plate and the rolling track.
   The moving pictures live in film.bundle.js (readable source in src/) and load after the text. */
(() => {
  window.__dayReady = true;
  const doc = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const act = (shot, name, v) => window.FILM && window.FILM.act(shot, name, v);

  /* ---------- load the film once the page has been read out ---------- */
  const film = () => { const s = document.createElement('script'); s.src = 'film.bundle.js'; s.onerror = () => doc.classList.add('film-off'); document.body.append(s); };
  let gl = null; try { gl = document.createElement('canvas').getContext('webgl2'); } catch { /* no 3D here */ }
  if (!gl) doc.classList.add('film-off'); else { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); const go = () => requestAnimationFrame(() => setTimeout(film, 30)); if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true }); setTimeout(() => { if (!doc.classList.contains('film-on')) doc.classList.add('film-late'); }, 9000); }

  /* ---------- buttons: data-act="shot:action:value" ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return; const [shot, name, v] = b.dataset.act.split(':'); act(shot, name, name === 'night' ? +v : v);
    const g = b.closest('[role="group"]'); if (g) $$('button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
  const deg = $('#deg'), secs = $('#secs'); let shown = '';
  window.filmHears = (name, s) => {
    if (name === 'speed') { const t = s.turned.toFixed(s.speed === 'test' ? 2 : 1) + '°'; if (t + Math.floor(s.secs) === shown) return; shown = t + Math.floor(s.secs); deg.textContent = t; const n = Math.floor(s.secs); secs.textContent = n + (n === 1 ? ' second' : ' seconds'); }
    if (name === 'webb') $('#fold').textContent = s.open ? 'Fold it up again' : 'Unfold the mirror';
    if (name === 'vault') { const p = $('#plug'); p.textContent = s.shut ? 'Open it again' : 'Close the hole'; p.setAttribute('aria-pressed', String(!!s.shut)); }
    if (name === 'end') { const c = $('#close'); c.textContent = s.endTo ? 'Close the doors for the day' : 'Open them again'; c.setAttribute('aria-pressed', String(!s.endTo)); }
    if (name === 'storm') $$('[data-act^="storm:"]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.act.slice(-1) === s.night)));
  };
  // drag the dome, drag the telescope
  for (const [el, shot, k] of [[$('.hero'), 'hero', 0.0042], [$('.webb .split__win'), 'webb', 0.006]]) {
    let x = null; el.addEventListener('pointerdown', (e) => { if (e.target.closest('a, button')) return; x = e.clientX; }); addEventListener('pointermove', (e) => { if (x === null) return; const d = e.clientX - x; x = e.clientX; if (d) act(shot, 'drag', d * k); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x = null; });
    el.addEventListener('dragstart', (e) => e.preventDefault());
  }

  /* ---------- the tape: 180 degrees from the mountain to the morning ---------- */
  const NAMES = { top: 'The mountain', kyiv: 'Kyiv', finland: 'Finland', star: 'One star', dome: 'The dome', webb: 'Webb', storm: 'The storm', court: 'Father and son', coins: 'Coinbase', trending: 'Trending', numbers: 'Six numbers', straight: 'Told straight', conclusion: 'Conclusion' };
  const ring = $('#ring'), tape = $('#tape'), stops = $$('[data-deg]').map((el) => ({ el, d: +el.dataset.deg, quiet: el.hasAttribute('data-quiet') }));
  ring.hidden = false; for (const s of stops) { const a = document.createElement('a'); a.href = '#' + s.el.id; a.textContent = s.d + '° ' + NAMES[s.el.id]; a.style.left = `calc(${s.d} * var(--deg))`; tape.append(a); s.a = a; }
  let tops = [], end = 0, per = 26; const measure = () => { tops = stops.map((s) => s.el.getBoundingClientRect().top + scrollY); end = $('.foot').getBoundingClientRect().top + scrollY; per = parseFloat(getComputedStyle(tape).getPropertyValue('--deg')) || 26; turn(); };
  let cur = -1; function turn() {
    const y = scrollY + innerHeight * 0.45; let i = 0; while (i < tops.length - 1 && y >= tops[i + 1]) i++; const a = stops[i], b = stops[i + 1], f = b ? Math.min(1, Math.max(0, (y - tops[i]) / (tops[i + 1] - tops[i]))) : 0, d = b ? a.d + (b.d - a.d) * f * f * f : 180;
    tape.style.transform = `translate3d(${(-d * per).toFixed(1)}px,0,0)`; ring.classList.toggle('on', !a.quiet && scrollY + innerHeight < end + innerHeight * 0.35);
    if (i !== cur) { cur = i; stops.forEach((s, k) => (k === i ? s.a.setAttribute('aria-current', 'true') : s.a.removeAttribute('aria-current'))); }
  }
  addEventListener('scroll', turn, { passive: true });

  /* ---------- the plate: black stars on glass ---------- */
  const NSV = 'http://www.w3.org/2000/svg', FIG = {
    page: { p: [[40, 14, 5], [128, 10, 4], [168, 52, 6], [160, 128, 3.5], [166, 188, 5], [34, 184, 6], [30, 98, 3.5], [66, 62, 3], [120, 66, 3.6], [64, 100, 3.6], [98, 136, 0], [142, 104, 3], [62, 142, 3]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [7, 8], [9, 11]] },
    castle: { p: [[18, 184, 5], [22, 96, 4], [38, 62, 6], [56, 98, 3.6], [58, 130, 3], [84, 128, 3], [86, 52, 4], [104, 12, 7], [124, 54, 4.4], [126, 122, 3], [150, 120, 3], [152, 84, 4], [168, 46, 5.4], [184, 86, 4], [186, 182, 5]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 0]] },
    crown: { p: [[24, 156, 5], [14, 58, 6], [62, 104, 4], [100, 28, 8], [138, 102, 4], [186, 60, 6], [176, 158, 5], [100, 168, 3.4]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]] },
    ball: { p: [[14, 150, 5], [34, 88, 4], [90, 42, 5], [152, 34, 4], [186, 52, 6], [168, 110, 4], [114, 156, 5], [50, 166, 4], [72, 122, 3], [100, 100, 3.6], [128, 78, 3]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [8, 9], [9, 10]] },
    net: { p: [[30, 40, 5], [96, 18, 4], [166, 44, 6], [182, 118, 4], [138, 176, 5], [64, 180, 6], [16, 120, 4], [70, 84, 3.4], [128, 92, 4], [98, 134, 3.4]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [0, 7], [7, 1], [7, 9], [9, 5], [8, 2], [8, 3], [8, 9], [7, 8], [9, 4], [6, 7]] },
  };
  for (const svg of $$('.fig')) { const f = FIG[svg.dataset.fig]; f.l.forEach(([a, b], i) => { const l = document.createElementNS(NSV, 'line'), [x1, y1] = f.p[a], [x2, y2] = f.p[b]; for (const [k, v] of Object.entries({ x1, y1, x2, y2 })) l.setAttribute(k, v); l.setAttribute('pathLength', '100'); l.style.setProperty('--l', 100); l.style.setProperty('--d', i * 70 + 'ms'); svg.append(l); }); for (const [cx, cy, r] of f.p) { const c = document.createElementNS(NSV, 'circle'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r || 6); if (!r) c.setAttribute('class', 'gone'); svg.append(c); } }
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: 0.2 }); $$('.pt').forEach((p) => io.observe(p)); } else $$('.pt').forEach((p) => p.classList.add('seen'));

  const plate = $('#plate'), chart = $('#chart'), loupe = $('#loupe'), lens = $('canvas', loupe); let stars = [], pw = 0, ph = 0, boxes = [];
  const rnd = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const INK = getComputedStyle(doc).getPropertyValue('--g0').trim() || 'black';
  function sky(c, k, ox, oy, w, h, deep) { // paints the part of the plate that starts at ox, oy, enlarged k times
    c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.fillStyle = INK;
    for (const s of stars) { if (s.deep && !deep) continue; const x = (s.x - ox) * k, y = (s.y - oy) * k, r = s.r * k * (deep ? 0.8 : 1); if (x < -r * 9 || y < -r * 9 || x > w * k + r * 9 || y > h * k + r * 9) continue; c.globalAlpha = s.a; if (s.g) { c.save(); c.translate(x, y); c.rotate(s.t); c.scale(1, s.q); const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 7); g.addColorStop(0, INK); g.addColorStop(0.12, `color-mix(in oklab, ${INK} 45%, transparent)`); g.addColorStop(0.5, `color-mix(in oklab, ${INK} 12%, transparent)`); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.fillRect(-r * 7, -r * 7, r * 14, r * 14); c.restore(); c.fillStyle = INK; continue; } c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (s.r > 2.4) { c.globalAlpha = 0.16; c.beginPath(); c.arc(x, y, r * 2.1, 0, 7); c.fill(); } }
    c.globalAlpha = 1;
  }
  function expose() {
    const b = plate.getBoundingClientRect(); if (Math.abs(b.width - pw) < 1 && Math.abs(b.height - ph) < 1) return; pw = b.width; ph = b.height; const R = rnd(25), k = Math.min(2, devicePixelRatio || 1);
    boxes = $$('.pt__t, .plate__head, .plate__note', plate).map((e) => { const q = e.getBoundingClientRect(); return [q.left - b.left - 18, q.top - b.top - 12, q.right - b.left + 14, q.bottom - b.top + 12]; }); const free = (x, y, m = 0) => !boxes.some(([l, t, r, d]) => x > l - m && x < r + m && y > t - m && y < d + m);
    stars = []; const n = Math.round((pw * ph) / 620); for (let i = 0; i < n; i++) { const x = R() * pw, y = R() * ph, band = Math.exp(-Math.pow((x - pw * 0.15 - y * 0.42 * (pw / ph)) / (pw * 0.16), 2)); if (R() > 0.34 + band * 0.66 || !free(x, y)) continue; const m = Math.pow(R(), 9); stars.push({ x, y, r: 0.45 + R() * 0.5 + m * 3.6, a: 0.45 + R() * 0.5 }); }
    for (let i = 0; i < n * 2.4; i++) { const x = R() * pw, y = R() * ph; if (free(x, y)) stars.push({ x, y, r: 0.2 + R() * 0.32, a: 0.5 + R() * 0.4, deep: 1 }); } for (let i = 0; i < 40; i++) { const x = R() * pw, y = R() * ph; if (free(x, y, 26)) stars.push({ x, y, r: 0.9 + R() * 2.3, a: 0.75, g: 1, t: R() * 3, q: 0.25 + R() * 0.7, deep: i > 13 ? 1 : 0 }); }
    chart.width = pw * k; chart.height = ph * k; sky(chart.getContext('2d'), k, 0, 0, pw, ph, false);
  }
  if (matchMedia('(hover: hover)').matches) { const lc = lens.getContext('2d'); plate.addEventListener('pointermove', (e) => { const b = plate.getBoundingClientRect(), x = e.clientX - b.left - 12, y = e.clientY - b.top - 12, on = !boxes.some(([l, t, r, d]) => x > l - 40 && x < r + 40 && y > t - 40 && y < d + 40) && !e.target.closest('.pt__t'); loupe.classList.toggle('on', on); if (!on) return; loupe.style.transform = `translate(${x - 100}px,${y - 100}px)`; sky(lc, 400 / 72, x - 36, y - 36, 72, 72, true); }); plate.addEventListener('pointerleave', () => loupe.classList.remove('on')); }

  /* ---------- the track that rolls over upside-down wheels ---------- */
  const track = $('#track'), wheels = $('#wheels');
  const bogie = '<svg viewBox="0 0 260 150" aria-hidden="true" focusable="false"><path d="M34 62H226L208 118H52Z" fill="var(--r3)"/><path d="M34 62H226L223 71H37Z" fill="var(--r1)"/><path d="M52 118H208V130H52Z" fill="var(--g2)"/><path d="M20 130H240V150H20Z" fill="var(--g3)"/>' + [84, 176].map((x) => `<g class="w"><circle cx="${x}" cy="44" r="42" fill="var(--g2)"/><circle cx="${x}" cy="44" r="38" fill="var(--s4)"/><circle cx="${x}" cy="44" r="28" fill="var(--s6)"/>${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M${x - 5} 44L${x - 3} 17H${x + 3}L${x + 5} 44Z" fill="var(--s3)" transform="rotate(${a} ${x} 44)"/>`).join('')}<circle cx="${x}" cy="44" r="9" fill="var(--s1)"/><circle cx="${x}" cy="44" r="4" fill="var(--g2)"/></g>`).join('') + '<g fill="var(--s4)"><circle cx="62" cy="106" r="4"/><circle cx="130" cy="106" r="4"/><circle cx="198" cy="106" r="4"/></g></svg>';
  const lay = () => { const n = Math.ceil(innerWidth / (innerWidth < 640 ? 200 : 290)); if (wheels.childElementCount !== n) wheels.innerHTML = bogie.repeat(n); };
  const roll = () => wheels.style.setProperty('--roll', (still ? 0 : (-track.scrollLeft / 42) * 57.3).toFixed(1) + 'deg'); track.addEventListener('scroll', roll, { passive: true });
  let hands = false, grab = null; for (const n of ['pointerdown', 'wheel', 'keydown', 'touchstart']) track.addEventListener(n, () => { hands = true; }, { passive: true });
  track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { grab = [e.clientX, track.scrollLeft]; track.setPointerCapture(e.pointerId); } }); track.addEventListener('pointermove', (e) => { if (grab) track.scrollLeft = grab[1] - (e.clientX - grab[0]); }); for (const n of ['pointerup', 'pointercancel']) track.addEventListener(n, () => { grab = null; });
  addEventListener('scroll', () => { if (hands || still) return; const b = track.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; const f = 1 - (b.top + b.height * 0.5) / innerHeight; track.scrollLeft = Math.max(0, Math.min(1, (f - 0.22) / 0.62)) * (track.scrollWidth - track.clientWidth); }, { passive: true });

  const all = () => { lay(); expose(); measure(); }; all(); let w = 0; addEventListener('resize', () => { clearTimeout(w); w = setTimeout(all, 150); }); addEventListener('load', all); if (document.fonts) document.fonts.ready.then(all); new ResizeObserver(() => { clearTimeout(w); w = setTimeout(all, 200); }).observe(document.body);
})();

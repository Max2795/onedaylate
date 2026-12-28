(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, tallQ = matchMedia('(max-width: 900px)'), DPR = () => Math.min(2, devicePixelRatio || 1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // where a picture with object-fit: cover really lies inside its box
  const cover = (el, iw, ih, px, py) => { const w = el.clientWidth, h = el.clientHeight, s = Math.max(w / iw, h / ih); return { x: (w - iw * s) * px, y: (h - ih * s) * py, w: iw * s, h: ih * s }; };
  // runs fn(time) only while el is on screen and the tab is open
  const whileSeen = (el, fn) => { let on = false, seen = false, id = 0; const f = (t) => { if (!on) return; fn(t); id = requestAnimationFrame(f); }; const set = () => { const go = seen && !document.hidden; if (go && !on) { on = true; id = requestAnimationFrame(f); } else if (!go) { on = false; cancelAnimationFrame(id); } }; new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; set(); }).observe(el); document.addEventListener('visibilitychange', set); };
  const near = (el, fn, margin = '700px 0px') => { const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: margin }); o.observe(el); };
  const arrive = (el, fn, t = 0.45) => { const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: t }); o.observe(el); };

  /* ---------- sound, only when asked for ---------- */
  const Sound = (() => {
    let ac = null, noise = null, scratch = null, on = false;
    const start = () => { ac = new (window.AudioContext || window.webkitAudioContext)(); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3600; f.Q.value = 0.8; scratch = ac.createGain(); scratch.gain.value = 0; s.connect(f).connect(scratch).connect(ac.destination); s.start(); };
    const hit = (freq, len, vol, cut) => { if (!on) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(freq * 1.7, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.05); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); const n = ac.createBufferSource(), nf = ac.createBiquadFilter(), ng = ac.createGain(); n.buffer = noise; nf.type = 'lowpass'; nf.frequency.value = cut; ng.gain.setValueAtTime(vol * 0.7, t); ng.gain.exponentialRampToValueAtTime(0.001, t + len * 0.5); n.connect(nf).connect(ng).connect(ac.destination); n.start(t, Math.random() * 0.5, len); };
    return { toggle() { on = !on; if (on && !ac) start(); if (ac) on ? ac.resume() : ac.suspend(); return on; }, thud: () => hit(62, 0.32, 0.8, 900), click: () => hit(900, 0.04, 0.12, 5000), scratch(v) { if (on && scratch) scratch.gain.setTargetAtTime(clamp(v, 0, 1) * 0.05, ac.currentTime, 0.03); } };
  })();

  const strokes = { list: [], w: 1, h: 1 };                      // the reader's own ink, kept only on this page
  let onSigned = () => {};

  /* ---------- the desk ---------- */
  (() => {
    const pic = $('#desk-pic'), play = $('#desk-play'), say = $('#desk-say'), up = $('#pen-up'), no = $('#pen-no'), snd = $('#sound'); if (!pic) return;
    const V = tallQ.matches
      ? { film: 'films/desk-tall.mp4', nopen: 'stills/nopen-tall.webp', pen: 'stills/pen-tall.webp', iw: 1240, ih: 1300, px: 0.5, py: 0.44, area: [0.19, 0.42, 0.618, 0.65], pb: [0.1879, 0.3254, 0.675, 0.7685], tip: [0.3652, 0.5212], base: 1.5 }
      : { film: 'films/desk-wide.mp4', nopen: 'stills/nopen-wide.webp', pen: 'stills/pen-wide.webp', iw: 2000, ih: 1160, px: 0.35, py: 0, area: [0.40, 0.40, 0.729, 0.715], pb: [0.4095, 0.2569, 0.8245, 0.856], tip: [0.5311, 0.5429], base: 2.3 };
    const zoom = document.createElement('div'); zoom.className = 'desk__zoom'; zoom.append(...pic.childNodes); pic.append(zoom);
    if (!still) { const f = document.createElement('div'); f.className = 'first'; zoom.append(f); }
    let video = null, mode = 'idle', timer = 0, thudAt = 0, clicks = [];
    const cv = document.createElement('canvas'); cv.id = 'sign-canvas'; const pen = new Image(); pen.className = 'reader-pen'; pen.alt = ''; const blank = new Image(); blank.className = 'nopen'; blank.alt = ''; zoom.append(blank, cv, pen);
    const ink = new Ink(cv, { base: V.base, squash: 0.72, res: tallQ.matches ? 2.2 : DPR() > 1 ? 1.5 : 1.2 }); let R = null, box = null;
    const place = () => { const r = cover(pic, V.iw, V.ih, V.px, V.py); const b = [r.x + V.area[0] * r.w, r.y + V.area[1] * r.h, (V.area[2] - V.area[0]) * r.w, (V.area[3] - V.area[1]) * r.h]; if (box && Math.abs(b[2] - box[2]) < 1 && Math.abs(b[3] - box[3]) < 1) { R = r; box = b; cv.style.left = b[0] + 'px'; cv.style.top = b[1] + 'px'; return; } R = r; box = b; cv.style.left = b[0] + 'px'; cv.style.top = b[1] + 'px'; ink.base = V.base * r.w / (tallQ.matches ? 375 : 1280) ** 1; ink.size(b[2], b[3]); pen.style.width = (V.pb[2] - V.pb[0]) * r.w + 'px'; hold(0.5311 * 0 + (tallQ.matches ? 0.34 : 0.5) * r.w + r.x, (tallQ.matches ? 0.5 : 0.52) * r.h + r.y, 1); };
    const hold = (x, y, lift) => { const ox = (V.tip[0] - V.pb[0]) * R.w, oy = (V.tip[1] - V.pb[1]) * R.h; pen.style.transform = `translate(${x - ox + lift * 5}px, ${y - oy - lift * 9}px)`; };
    const make = () => { if (video) return video; video = document.createElement('video'); Object.assign(video, { muted: true, playsInline: true, preload: 'auto', src: V.film }); video.setAttribute('playsinline', ''); video.setAttribute('aria-hidden', 'true'); video.tabIndex = -1; zoom.insertBefore(video, blank); video.addEventListener('ended', () => { if (mode === 'film') finish(); }); return video; };
    const watch = () => { if (mode !== 'film') return; const t = video.currentTime; while (clicks.length && t > clicks[0]) { clicks.shift(); Sound.click(); } if (thudAt && t > 6.3) { thudAt = 0; Sound.thud(); pic.animate([{ transform: 'none' }, { transform: 'translateY(4px)' }, { transform: 'translateY(-2px)' }, { transform: 'none' }], { duration: 260 }); } requestAnimationFrame(watch); };
    let told = 'Sign here, if you like.';
    const run = async (from, text) => { told = text; make(); mode = 'film'; thudAt = 1; clicks = [4.6, 4.8, 5.0, 5.25, 5.5].filter((c) => c > from); video.currentTime = from; const shown = () => { pic.classList.add('playing'); pic.classList.remove('signing', 'done'); }; try { await video.play(); (video.requestVideoFrameCallback ? video.requestVideoFrameCallback(shown) : setTimeout(shown, 60)); watch(); } catch { fallback(); } };
    const finish = () => { mode = 'idle'; pic.classList.add('done'); setTimeout(() => { if (mode === 'idle') pic.classList.remove('playing'); }, 120); say.textContent = told; up.textContent = ink.strokes.length ? 'Sign it again' : 'Pick up the pen'; up.disabled = no.disabled = false; };
    const fallback = () => { mode = 'idle'; pic.classList.remove('playing', 'signing'); pic.classList.add('done'); say.textContent = told; up.disabled = no.disabled = false; };
    const done = () => { clearTimeout(timer); if (mode !== 'sign') return; cv.classList.remove('live'); ink.up(); Sound.scratch(0); strokes.list = ink.strokes.map((s) => s.map((p) => p.slice())); strokes.w = ink.cssW; strokes.h = ink.cssH; onSigned(); up.textContent = 'Pick up the pen'; const signed = ink.strokes.length > 0, text = signed ? 'Thank you. It makes no difference: law on 1 January.' : 'You did not sign. It makes no difference: law on 1 January.'; if (still) { pic.classList.remove('signing'); told = text; finish(); } else { up.disabled = no.disabled = true; say.textContent = 'Now watch the stamp.'; run(4.42, text); } };
    up.addEventListener('click', () => {
      if (mode === 'sign') return done(); if (mode === 'film') video.pause(); mode = 'sign'; blank.src ||= V.nopen; pen.src ||= V.pen; if (!blank.getAttribute('src')) blank.src = V.nopen; if (!pen.getAttribute('src')) pen.src = V.pen; place(); ink.clear(); const go = () => { pic.classList.add('signing'); }; blank.decode ? blank.decode().then(go, go) : go(); cv.classList.add('live'); say.textContent = 'Sign here, if you like. Drag the pen along the line.'; up.textContent = 'Put the pen down';
      if (pic.getBoundingClientRect().bottom > innerHeight + 40 && tallQ.matches) pic.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
    });
    no.addEventListener('click', () => { if (mode === 'film') return; clearTimeout(timer); mode = 'idle'; cv.classList.remove('live'); ink.clear(); strokes.list = []; onSigned(); const text = 'You did not sign. It makes no difference: law on 1 January.'; if (still) { pic.classList.remove('signing'); told = text; finish(); } else { up.disabled = no.disabled = true; say.textContent = 'Watch the pen.'; run(0, text); } });
    snd.addEventListener('click', () => { const on = Sound.toggle(); snd.textContent = on ? 'Sound off' : 'Sound on'; snd.setAttribute('aria-pressed', on); if (on) Sound.click(); });
    let lx = 0, ly = 0, lt = 0; const at = (e) => { const b = cv.getBoundingClientRect(), z = b.width / ink.cssW || 1; return [(e.clientX - b.left) / z, (e.clientY - b.top) / z]; };
    cv.addEventListener('pointerdown', (e) => { if (mode !== 'sign') return; e.preventDefault(); cv.setPointerCapture(e.pointerId); clearTimeout(timer); const [x, y] = at(e); hold(x + box[0], y + box[1], 0); ink.down(x, y); lx = x; ly = y; lt = performance.now(); });
    cv.addEventListener('pointermove', (e) => { if (mode !== 'sign') return; const list = e.getCoalescedEvents?.() || []; for (const q of list.length ? list : [e]) { const [x, y] = at(q); if (ink.cur) ink.move(x, y, q.timeStamp || performance.now()); } const [x, y] = at(e), now = performance.now(); hold(x + box[0], y + box[1], ink.cur ? 0 : 1); if (ink.cur) Sound.scratch(Math.hypot(x - lx, y - ly) / Math.max(1, now - lt) * 0.9); lx = x; ly = y; lt = now; });
    const lift = () => { if (!ink.cur) return; ink.up(); Sound.scratch(0); clearTimeout(timer); timer = setTimeout(done, 1700); }; cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
    addEventListener('resize', () => { if (mode !== 'sign') { place(); } }); place(); play.hidden = false; new ResizeObserver(place).observe(pic);
    if (still) { pic.classList.add('done'); return; }
    // the opening film: only if the page is at the top, and not in a hidden tab
    const begin = () => { if (mode !== 'idle' || document.hidden) return; say.textContent = 'Watch the pen.'; run(0, 'Nobody signed. It makes no difference: law on 1 January. Sign here, if you like.'); };
    const ready = () => { const v = make(); const go = () => { if (scrollY < innerHeight * 0.6) setTimeout(begin, 500); else fallback(); }; if (document.hidden) document.addEventListener('visibilitychange', go, { once: true }); else if (v.readyState >= 3) go(); else { v.addEventListener('canplay', go, { once: true }); v.addEventListener('error', fallback, { once: true }); } };
    if (document.readyState === 'complete') ready(); else addEventListener('load', ready);
    new IntersectionObserver((e) => { if (!e[0].isIntersecting && mode === 'film' && video) { video.pause(); fallback(); } }).observe(pic);
  })();

  /* ---------- films further down ---------- */
  for (const el of $$('.film')) {
    if (still) break; const name = el.dataset.film + ('tall' in el.dataset ? (tallQ.matches ? '-tall' : '-wide') : ''); let v = null, seen = false;
    near(el, () => { v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', src: `films/${name}.mp4` }); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; el.append(v); v.addEventListener('loadeddata', () => { if (!seen) el.classList.add('on'); }, { once: true }); v.addEventListener('ended', () => { el.classList.remove('on'); if (el.dataset.film === 'darts') Sound.thud(); }); });
    const go = () => { if (!v) return; seen = true; v.currentTime = 0; v.play().then(() => el.classList.add('on'), () => el.classList.remove('on')); };
    arrive(el, () => { const t = setInterval(() => { if (v && v.readyState >= 2) { clearInterval(t); go(); } }, 60); setTimeout(() => clearInterval(t), 8000); }, 0.5);
    if (el.dataset.again) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn--light film__again'; b.textContent = el.dataset.again; b.dataset.cardHide = ''; b.addEventListener('click', go); el.append(b); }
  }

  /* ---------- ten days on the wheels ---------- */
  (() => {
    const pic = $('#ten-pic'), say = $('#ten-say'), next = $('#ten-next'), runB = $('#ten-run'), li = $$('.ten__days li'); if (!pic) return; let k = 0, v = null, busy = false, auto = false;
    const T = ['Monday 21 December. The bill arrives.', 'Tuesday. Day one of ten.', 'Wednesday. Day two.', 'Thursday. Day three. He says he will sign.', 'Friday, Christmas Day. Day four.', 'Saturday. Day five.', 'Sunday does not count. He says he will not sign.', 'Monday. Day six.', 'Tuesday. Day seven.', 'Wednesday. Day eight.', 'Thursday. Day nine.', 'Friday 1 January. Day ten: it is law. Nobody signed.'];
    const mark = () => { li.forEach((l, i) => { l.classList.toggle('past', i < k - 1); l.classList.toggle('now', i === k - 1); }); say.textContent = T[k]; next.textContent = k === 11 ? 'Back to the start' : 'Turn to the next day'; };
    const load = () => { v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', src: tallQ.matches ? 'films/dater-tall.mp4' : 'films/dater-wide.mp4' }); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; pic.append(v); v.addEventListener('loadeddata', () => { if (k) v.currentTime = at(k); pic.classList.add('playing'); }, { once: true }); };
    const FR = 1 / 24, at = (i) => i * 8 * FR + FR / 2;
    const turn = () => new Promise((ok) => { if (k === 11) { k = 0; mark(); if (v) v.currentTime = at(0); return ok(); } k++; mark(); Sound.click(); if (!v || still) { if (v) v.currentTime = at(k); return ok(); } const end = at(k); let n = 0; v.play().catch(() => { v.currentTime = end; }); const f = () => { if (v.currentTime >= end - 0.02 || v.ended || n++ > 70) { v.pause(); if (Math.abs(v.currentTime - end) > 0.03) v.currentTime = end; return ok(); } requestAnimationFrame(f); }; f(); });
    next.addEventListener('click', async () => { if (busy) { auto = false; return; } busy = true; await turn(); busy = false; });
    runB.addEventListener('click', async () => { if (busy) { auto = false; return; } busy = auto = true; runB.textContent = 'Stop'; if (k === 11) await turn(); while (auto && k < 11) { await turn(); await wait(k === 6 ? 1500 : 520); } busy = auto = false; runB.textContent = 'Let it run'; });
    mark(); $('#ten-acts').hidden = false; near(pic, load);
  })();

  /* ---------- the ballot ---------- */
  (() => {
    const area = $('#vote-area'), say = $('#vote-say'), penB = $('#vote-pen'), newB = $('#vote-new'); if (!area) return; const cv = document.createElement('canvas'); area.append(cv); area.style.position = 'relative'; const ink = new Ink(cv, { base: 3, squash: 1, res: DPR() > 1 ? 1.5 : 1.2 }); let on = false; $('#vote-acts').hidden = false; newB.hidden = true;
    const size = () => ink.size(area.clientWidth, area.clientHeight);
    const set = (v) => { on = v; area.classList.toggle('live', v); penB.textContent = v ? 'Let go of the pen' : 'Take the pen on the string'; };
    penB.addEventListener('click', () => { size(); set(!on); if (on) say.textContent = 'Draw a circle around any number.'; newB.hidden = false; }); newB.addEventListener('click', () => { size(); ink.clear(); say.textContent = 'An example, not the real ballot.'; });
    const at = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener('pointerdown', (e) => { if (!on) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); ink.down(...at(e)); });
    cv.addEventListener('pointermove', (e) => { if (!ink.cur) return; const l = e.getCoalescedEvents?.() || []; for (const q of l.length ? l : [e]) ink.move(...at(q), q.timeStamp || performance.now()); Sound.scratch(0.5); });
    const judge = () => {
      if (!ink.cur) return; const p = ink.cur.pts; ink.up(); Sound.scratch(0); const A = area.getBoundingClientRect(); let hit = 0;
      $$('b', area).forEach((b, i) => { const r = b.getBoundingClientRect(), cx = r.left + r.width / 2 - A.left, cy = r.top + r.height / 2 - A.top; let s = 0; for (let j = 1; j < p.length; j++) { let d = Math.atan2(p[j][1] - cy, p[j][0] - cx) - Math.atan2(p[j - 1][1] - cy, p[j - 1][0] - cx); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; s += d; } if (Math.abs(s) > 4.7) hit = hit ? -1 : i + 1; });
      say.textContent = hit > 0 ? 'A circle around number ' + hit + '. That is how it is done.' : hit < 0 ? 'That circle has more than one number in it.' : 'Not a circle yet. Go all the way round a number.';
    }; cv.addEventListener('pointerup', judge); cv.addEventListener('pointercancel', judge); new ResizeObserver(() => { if (on || ink.W) size(); }).observe(area);
  })();

  /* ---------- four loose hoses ---------- */
  (() => {
    const pic = $('#pump-pic'), cv = $('#hoses'), holder = $('#hose-ends'), say = $('#pump-say'), all = $('#pump-all'); if (!pic) return; const c = cv.getContext('2d'); $('#pump-play').hidden = false; all.textContent = 'Plug in the next line';
    const G = () => tallQ.matches ? { iw: 1100, ih: 1240, out: [[0.2486, 0.2639], [0.3105, 0.2639], [0.3724, 0.2639], [0.4343, 0.2639]], port: [[0.4494, 0.7562], [0.5138, 0.7562], [0.5781, 0.7562], [0.6425, 0.7562]], free: [[0.12, 0.60], [0.22, 0.86], [0.33, 0.68], [0.80, 0.52]], th: 0.0265 } : { iw: 2100, ih: 1180, out: [[0.1724, 0.3695], [0.2118, 0.3695], [0.2511, 0.3695], [0.2904, 0.3695]], port: [[0.6727, 0.5617], [0.7137, 0.5617], [0.7547, 0.5617], [0.7957, 0.5617]], free: [[0.26, 0.76], [0.42, 0.66], [0.50, 0.80], [0.52, 0.34]], th: 0.0165 };
    let g, r, w, h, th, L = []; const N = 30; const P = (q) => [r.x + q[0] * r.w, r.y + q[1] * r.h];
    const size = () => { g = G(); w = pic.clientWidth; h = pic.clientHeight; r = cover(pic, g.iw, g.ih, 0.5, 0.5); cv.width = w * DPR(); cv.height = h * DPR(); th = g.th * r.w; L.forEach((l, i) => { const a = P(g.out[i]); l.a = a; l.port = P(g.port[i]); lay(l, a, P(g.free[i]), i); l.t = hang(i); if (l.in) seat(l); }); draw(); };
    // where a plugged-in hose hangs. Wide screens: over the top, then under the pump and up into its socket, so no two cross. Phones: down between the numbers.
    const hang = (i) => {
      const [ox, oy] = g.out[i], [px, py] = g.port[i], u = 3 - i, k = tallQ.matches
        ? [[ox, oy], [ox - 0.045 + i * 0.014, oy + 0.10], [ox - 0.012 + i * 0.016, oy + 0.235], [px - 0.088 + i * 0.006, py - 0.125], [px - 0.036, py - 0.046], [px, py]]
        : [[ox, oy], [ox + 0.012, oy - 0.055 - u * 0.036], [ox + 0.062 + u * 0.022, oy - 0.052 - u * 0.034], [0.395 + u * 0.026, oy + 0.10 - u * 0.022], [0.50 + u * 0.012, 0.775 - u * 0.046], [px - 0.055, 0.825 - u * 0.046], [px - 0.006, 0.775 - u * 0.046], [px, py]];
      const s = []; for (let j = 0; j < k.length - 1; j++) { const a = k[j - 1] || k[j], b = k[j], c = k[j + 1], d = k[j + 2] || c; for (let m = 0; m < 24; m++) { const x = m / 24, x2 = x * x, x3 = x2 * x; s.push(P([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * x + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * x2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * x3)))); } } s.push(P(k[k.length - 1]));
      const at = [0]; for (let j = 1; j < s.length; j++) at.push(at[j - 1] + Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1])); const all = at[at.length - 1], o = []; let j = 1;
      for (let m = 0; m < N; m++) { const want = all * m / (N - 1); while (j < at.length - 1 && at[j] < want) j++; const f = (want - at[j - 1]) / (at[j] - at[j - 1] || 1); o.push([s[j - 1][0] + (s[j][0] - s[j - 1][0]) * f, s[j - 1][1] + (s[j][1] - s[j - 1][1]) * f]); } o.len = all / (N - 1); return o;
    };
    const seat = (l) => l.p.forEach((q, j) => { q.x = q.px = l.t[j][0]; q.y = q.py = l.t[j][1]; });
    const lay = (l, a, e, i) => { const d = Math.hypot(l.port[0] - a[0], l.port[1] - a[1]); l.len = l.rest = d * 1.16 / (N - 1); l.home = e.slice(); l.p = Array.from({ length: N }, (_, j) => { const t = j / (N - 1), s = Math.sin(t * Math.PI * 2.4 + i * 1.7) * Math.sin(t * Math.PI) * d * 0.07; return { x: a[0] + (e[0] - a[0]) * t + s, y: a[1] + (e[1] - a[1]) * t + s * 0.6, px: 0, py: 0 }; }); l.p.forEach((q) => { q.px = q.x; q.py = q.y; }); };
    for (let i = 0; i < 4; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'hose-end'; b.dataset.cardHide = ''; b.setAttribute('aria-label', `Line ${i + 1}, loose. Press to plug it in.`); holder.append(b); const l = { in: false, b, p: [], drag: null }; L.push(l);
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.focus({ preventScroll: true }); b.setPointerCapture(e.pointerId); l.drag = l.in ? null : [0, 0]; if (l.in) free(i); drag(l, e); }); b.addEventListener('pointermove', (e) => { if (l.drag) drag(l, e); });
      const end = () => { if (!l.drag) return; const q = l.p[N - 1]; l.drag = null; const far = L.map((m) => Math.hypot(q.x - m.port[0], q.y - m.port[1])), best = Math.min(...far), k = best < Math.max(40, th * 2) ? far.indexOf(best) : -1; if (k === i) plug(i); else { if (k >= 0) say.textContent = `That is socket ${k + 1}. This is line ${i + 1}.`; if (still) draw(); } }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); l.in ? free(i) : plug(i); } }); }
    const drag = (l, e) => { const b = pic.getBoundingClientRect(); l.drag = [clamp(e.clientX - b.left, 10, w - 10), clamp(e.clientY - b.top, 10, h - 10)]; if (still) { lay(l, l.a, l.drag, L.indexOf(l)); draw(); } };
    const tell = () => { const n = L.filter((l) => l.in).length; say.textContent = n === 4 ? 'All four are in. The real ones wait for a third spacewalk, no earlier than Tuesday 29 December.' : n ? `${n} of 4 plugged in.` : 'Four lines are loose. Catch one and plug it in.'; all.textContent = n === 4 ? 'Let them float again' : 'Plug in the next line'; };
    const plug = (i) => { const l = L[i]; l.in = true; l.b.classList.add('in'); l.b.setAttribute('aria-label', `Line ${i + 1}, plugged in. Press to take it out.`); Sound.click(); tell(); if (still) { seat(l); draw(); } };
    const free = (i) => { const l = L[i]; if (l.in) l.len = l.t.len; l.in = false; if (still) lay(l, l.a, P(g.free[i]), i); l.b.classList.remove('in'); l.b.setAttribute('aria-label', `Line ${i + 1}, loose. Press to plug it in.`); tell(); if (still) draw(); };
    all.addEventListener('click', () => { const k = L.findIndex((l) => !l.in); if (k < 0) L.forEach((_, i) => free(i)); else plug(k); });
    const move = (t) => { L.forEach((l, i) => { const p = l.p; if (l.in) {      // eases into its own curve and breathes a little there
          for (let j = 0; j < N; j++) { const q = p[j], b = Math.sin(j / (N - 1) * Math.PI) * th * 0.22, vx = (q.x - q.px) * 0.84, vy = (q.y - q.py) * 0.84; q.px = q.x; q.py = q.y; q.x += vx + (l.t[j][0] + Math.sin(t * 0.0008 + j * 0.3 + i) * b - q.x) * 0.02; q.y += vy + (l.t[j][1] + Math.cos(t * 0.0007 + j * 0.25 + i * 1.6) * b - q.y) * 0.02; } p[0].x = l.a[0]; p[0].y = l.a[1]; const e = p[N - 1]; e.x += (l.port[0] - e.x) * 0.1; e.y += (l.port[1] - e.y) * 0.1; return; }
        l.len += (l.rest - l.len) * 0.03; for (let j = 1; j < N; j++) { const q = p[j], vx = (q.x - q.px) * 0.985, vy = (q.y - q.py) * 0.985; q.px = q.x; q.py = q.y; const s = t * 0.00035, amp = 0.0005 * th; const f0 = j / (N - 1), lx = l.a[0] + (p[N - 1].x - l.a[0]) * f0, ly = l.a[1] + (p[N - 1].y - l.a[1]) * f0; q.x += vx + (lx - q.x) * 0.0022 + Math.sin(s * 2.1 + j * 0.45 + i * 2.2) * amp; q.y += vy + (ly - q.y) * 0.0022 + Math.cos(s * 1.7 + j * 0.38 + i * 1.7) * amp; }
        const e = p[N - 1]; if (l.drag) { e.x += (l.drag[0] - e.x) * 0.5; e.y += (l.drag[1] - e.y) * 0.5; } else { e.x += (l.home[0] - e.x) * 0.006; e.y += (l.home[1] - e.y) * 0.006; }
        for (let it = 0; it < 14; it++) { p[0].x = l.a[0]; p[0].y = l.a[1]; for (let j = 1; j < N; j++) { const a = p[j - 1], b = p[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - l.len) / d * 0.5, end = j === N - 1 && l.drag; if (d < l.len * 0.8 || d > l.len) { if (j > 1) { a.x += dx * f; a.y += dy * f; } if (!end) { b.x -= dx * f; b.y -= dy * f; } } }
          for (let j = 1; j < N - 1; j++) { const a = p[j - 1], b = p[j], q = p[j + 1], mx = (a.x + q.x) / 2 - b.x, my = (a.y + q.y) / 2 - b.y; b.x += mx * 0.05; b.y += my * 0.05; } }
        for (let j = 1; j < N; j++) p[j].y = clamp(p[j].y, 14, h * 0.86); if (!l.drag) { e.x = clamp(e.x, 24, w - 24); e.y = clamp(e.y, 24, h * 0.9); } }); };
    const path = (p) => { c.beginPath(); c.moveTo(p[0].x, p[0].y); for (let j = 1; j < N - 1; j++) c.quadraticCurveTo(p[j].x, p[j].y, (p[j].x + p[j + 1].x) / 2, (p[j].y + p[j + 1].y) / 2); c.lineTo(p[N - 1].x, p[N - 1].y); };
    const draw = () => { const d = DPR(); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.lineCap = 'butt'; c.lineJoin = 'round';
      L.forEach((l, i) => { const p = l.p, e = p[N - 1], q = p[N - 2], ang = Math.atan2(e.y - q.y, e.x - q.x);
        c.save(); c.translate(th * 0.35, th * 0.55); path(p); c.lineWidth = th * 0.95; c.strokeStyle = 'rgba(4,8,34,.30)'; c.stroke(); c.restore();
        for (const [lw, col, o] of [[1, '#525d7c', 0], [0.86, '#9aa5c0', -0.03], [0.66, '#d3dae8', -0.10], [0.34, '#f6f8fc', -0.19], [0.12, '#ffffff', -0.23]]) { c.save(); c.translate(o * th * 0.6, o * th); path(p); c.lineWidth = th * lw; c.strokeStyle = col; c.stroke(); c.restore(); }
        path(p); c.setLineDash([Math.max(1.5, th * 0.10), th * 0.42]); c.lineWidth = th * 0.96; c.strokeStyle = 'rgba(58,70,112,.42)'; c.stroke(); c.setLineDash([]);
        const cap = (x, y, a, s) => { c.save(); c.translate(x, y); c.rotate(a); const G1 = c.createLinearGradient(0, -th * 0.75 * s, 0, th * 0.75 * s); G1.addColorStop(0, '#8b95ab'); G1.addColorStop(0.3, '#f2f5fb'); G1.addColorStop(0.62, '#a5aec2'); G1.addColorStop(1, '#3f4964'); c.fillStyle = G1; c.fillRect(-th * 1.0, -th * 0.68 * s, th * 0.55, th * 1.36 * s); const G2 = c.createLinearGradient(0, -th * 0.6 * s, 0, th * 0.6 * s); G2.addColorStop(0, '#3a5be8'); G2.addColorStop(0.32, '#7f9bff'); G2.addColorStop(0.6, '#2440d8'); G2.addColorStop(1, '#101c66'); c.fillStyle = G2; c.fillRect(-th * 0.45, -th * 0.6 * s, th * 0.95, th * 1.2 * s); c.fillStyle = '#0b1238'; c.beginPath(); c.ellipse(th * 0.5, 0, th * 0.18, th * 0.5 * s, 0, 0, 7); c.fill(); c.strokeStyle = '#a9bcff'; c.lineWidth = 1; c.stroke(); c.restore(); };
        if (l.in && Math.hypot(e.x - l.port[0], e.y - l.port[1]) < 5) { const R1 = th * (tallQ.matches ? 1.14 : 0.98), G3 = c.createRadialGradient(e.x - R1 * 0.4, e.y - R1 * 0.45, R1 * 0.1, e.x, e.y, R1); G3.addColorStop(0, '#ffffff'); G3.addColorStop(0.45, '#c4ccdc'); G3.addColorStop(1, '#4b5672'); c.fillStyle = G3; c.beginPath(); c.arc(e.x, e.y, R1, 0, 7); c.fill(); c.strokeStyle = '#2b3659'; c.lineWidth = 1; c.stroke(); c.fillStyle = '#101a4a'; c.font = `800 ${(R1 * 1.3).toFixed(1)}px "Libre Franklin", Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, e.x, e.y + R1 * 0.08); }
        else cap(e.x, e.y, ang, 1); l.b.style.transform = `translate(${e.x}px, ${e.y}px)`; }); };
    L.forEach((l, i) => { l.port = [0, 0]; }); size(); tell(); new ResizeObserver(() => { if (pic.clientWidth !== w || pic.clientHeight !== h) size(); }).observe(pic); if (!still) whileSeen(pic, (t) => { move(t); draw(); });
  })();

  /* ---------- the race ---------- */
  (() => {
    const race = $('#race'), cv = $('#wake'), water = $('.sea__water'); if (!race) return; const c = cv.getContext('2d'); let w, h, F = [], T = 0;
    const boats = () => $$('.yacht img', race).map((im) => { const a = race.getBoundingClientRect(), b = im.getBoundingClientRect(); return { x: b.left - a.left + b.width * 0.03, y: b.top - a.top + b.height * 0.83, s: b.width / 240 }; });
    const size = () => { w = race.clientWidth; h = race.clientHeight; cv.width = w * DPR(); cv.height = h * DPR(); F = []; if (!w) return; const B = boats(); if (!B[0].s) return; for (let i = 0; i < (still ? 520 : 420); i++) tick(B); draw(B); };
    const tick = (B) => { T++; for (const b of B) for (let k = 0; k < 4; k++) { const side = Math.random() < 0.5 ? -1 : 1, u = Math.random(); F.push({ x: b.x + 4 * b.s, y: b.y + side * (u < 0.55 ? 13 : 5) * b.s * Math.random() ** 0.4, vx: -(1.25 + Math.random() * 0.35) * b.s, vy: side * (u < 0.55 ? 0.17 : 0.03) * b.s * (0.7 + Math.random() * 0.5), r: (0.8 + Math.random() * 2.3) * b.s, l: 1 }); } for (const f of F) { f.x += f.vx; f.y += f.vy + Math.sin(f.x * 0.03 + T * 0.02) * 0.05; f.vy *= 0.996; f.l -= 0.0026; f.r *= 1.0014; } F = F.filter((f) => f.l > 0 && f.x > -20); };
    const draw = () => { const d = DPR(); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; for (const f of F) { c.globalAlpha = f.l * f.l * 0.62; c.beginPath(); c.ellipse(f.x, f.y, f.r * 1.7, f.r * 0.8, 0, 0, 7); c.fill(); } c.globalAlpha = 1; };
    let ready = false; const im = $$('.yacht img', race); const boot = () => { size(); ready = true; }; near(race, () => { im.forEach((i) => { i.loading = 'eager'; }); Promise.all(im.map((i) => i.decode().catch(() => {}))).then(boot); }); new ResizeObserver(() => { if (ready && race.clientWidth !== w) size(); }).observe(race);
    if (!still) whileSeen(race, (t) => { if (!ready) return; tick(boats()); draw(); water.style.transform = `translate3d(${-(t * 0.012) % 1200 * 0.1}px, ${Math.sin(t * 0.0004) * 8}px, 0)`; $$('.yacht', race).forEach((y, i) => { y.firstElementChild.style.transform = `translateY(${Math.sin(t * 0.0011 + i * 2) * 4}px) rotate(${Math.sin(t * 0.0009 + i) * 1.4}deg)`; }); });
  })();

  /* ---------- doodles on the blotter draw themselves ---------- */
  if (!still) for (const d of $$('.doodle')) { $$('path', d).forEach((p, i) => { p.setAttribute('pathLength', '1'); p.style.setProperty('--i', i); }); d.classList.add('draw'); arrive(d, () => d.classList.add('go'), 0.4); }

  /* ---------- a hand, or a machine ---------- */
  (() => {
    const fig = $('#hand'); if (!fig) return; const svg = $('svg', fig), path = $('#hand-path'), say = $('#hand-say'); let pts = [];
    const at = (e) => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
    svg.addEventListener('pointermove', (e) => { const p = at(e), l = pts[pts.length - 1]; if (l && Math.hypot(p[0] - l[0], p[1] - l[1]) < 3) return; pts.push(p); if (pts.length > 160) pts.shift(); if (pts.length > 6) { path.setAttribute('d', 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')); say.textContent = 'That is your own hand just now. No machine would make that mess.'; } });
    svg.addEventListener('pointerleave', () => { if (pts.length > 6) pts = pts.slice(-1); pts = []; });
  })();

  /* ---------- the stamp walks along the numbers ---------- */
  (() => {
    const sheet = $('#nums'), st = $('#nums-stamp'); if (!sheet || still) return; const li = $$('li', sheet); sheet.classList.add('wait'); setTimeout(() => {}, 0);
    arrive(sheet, async () => {
      try { await st.decode(); } catch {} const spot = (l) => { const a = sheet.getBoundingClientRect(), b = $('b', l).getBoundingClientRect(); return [b.left - a.left + b.width / 2 - st.offsetWidth / 2, b.top - a.top + b.height * 0.86 - st.offsetHeight]; };
      const tr = (p, up, rot = 0) => `translate(${p[0]}px, ${p[1] - up}px) rotate(${rot}deg)`; let last = spot(li[0]); st.style.opacity = 1; const an = (k, o) => st.animate(k, { fill: 'forwards', ...o }).finished; await an([{ transform: tr([last[0] + 200, last[1]], 520, 14), opacity: 0 }, { transform: tr(last, 90, 5), opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' });
      for (const l of li) { const p = spot(l); await an([{ transform: tr(last, 90, 5) }, { transform: tr([(last[0] + p[0]) / 2, (last[1] + p[1]) / 2], 150, -4) }, { transform: tr(p, 90, 5) }], { duration: last === p ? 10 : 300, easing: 'ease-in-out' }); await an([{ transform: tr(p, 90, 5) }, { transform: tr(p, 0, 0) }], { duration: 105, easing: 'ease-in' }); l.classList.add('hit'); Sound.thud(); $('ul', sheet).animate([{ transform: 'translateY(0)' }, { transform: 'translateY(5px)' }, { transform: 'translateY(-1px)' }, { transform: 'translateY(0)' }], { duration: 170 }); await wait(110); await an([{ transform: tr(p, 0, 0) }, { transform: tr(p, 90, 5) }], { duration: 170, easing: 'ease-out' }); last = p; }
      await an([{ transform: tr(last, 90, 5), opacity: 1 }, { transform: tr([last[0] + 160, last[1]], 560, 16), opacity: 0 }], { duration: 520, easing: 'ease-in' });
    }, innerWidth > 900 ? 0.55 : 0.2);
    setTimeout(() => addEventListener('beforeprint', () => sheet.classList.remove('wait')), 0);
  })();

  /* ---------- the reader's name comes back: on the blotter, mirrored, and on the delivery slip ---------- */
  onSigned = () => {
    const g = $('#ghost'), s = $('#slip'), pic = $('#morning-pic'); if (!g || !s) return; const L = strokes.list, d = DPR();
    let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const q of L) for (const p of q) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); e = Math.max(e, p[0]); f = Math.max(f, p[1]); } const bw = Math.max(20, e - a), bh = Math.max(12, f - b);
    g.width = g.clientWidth * d; g.height = g.clientHeight * d; const gc = g.getContext('2d'); gc.scale(d, d); s.width = pic.clientWidth * d; s.height = pic.clientHeight * d; const sc = s.getContext('2d'); sc.scale(d, d); if (!L.length) return;
    const k = Math.min(g.clientWidth * 0.86 / bw, g.clientHeight * 0.8 / bh); Ink.trace(gc, L, (x, y) => [g.clientWidth * 0.93 - (x - a) * k, (y - b) * k + g.clientHeight * 0.1], k * 0.9, '#2038c0');
    const T = tallQ.matches, r = T ? cover(pic, 1240, 1300, 0.5, 0.5) : cover(pic, 2000, 1160, 0.6, 1), Q = T ? [[0.2087, 0.6794], [0.6708, 0.7125], [0.2283, 0.6083]] : [[0.3926, 0.779], [0.777, 0.9318], [0.418, 0.6868]], P = Q.map((q) => [r.x + q[0] * r.w, r.y + q[1] * r.h]);
    const ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], ul = Math.hypot(ux, uy), vl = Math.hypot(vx, vy); const m = Math.min(0.72 * ul / bw, 1.12 * vl / bh);      // line length and height of the slip, in its own perspective
    Ink.trace(sc, L, (x, y) => { const u = 0.10 + (x - a) * m / ul, v = 0.06 + (f - y) * m / vl; return [P[0][0] + ux * u + vx * v, P[0][1] + uy * u + vy * v]; }, m, '#1c30b4');
  };
  addEventListener('resize', () => { if (strokes.list.length) onSigned(); });

  /* ---------- printed line numbers on the act ---------- */
  for (const a of $$('[data-lines]')) { const r = document.createElement('div'); r.className = 'act__rule'; r.setAttribute('aria-hidden', 'true'); const n = document.createElement('div'); n.className = 'act__nums'; n.setAttribute('aria-hidden', 'true'); n.textContent = Array.from({ length: 70 }, (_, i) => i + 1).join('\n'); a.prepend(r, n); }

  /* ---------- the one ink line, from the pen to the last word ---------- */
  (() => {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.id = 'ink'; svg.setAttribute('aria-hidden', 'true'); document.body.style.position = 'relative'; document.body.append(svg);
    let parts = [], shown = 0, H = 0; const box = (s) => { const e = typeof s === 'string' ? $(s) : s, r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top + scrollY, b: r.bottom + scrollY, w: r.width, h: r.height }; };
    const build = () => {
      const W = document.documentElement.clientWidth, T = tallQ.matches; H = document.documentElement.scrollHeight; const LX = T ? 9 : Math.max(26, (W - 1240) / 2 + 28), RX = T ? W - 9 : W - LX; const p = [], add = (x, y) => p.push([x, y]);
      const V = T ? { iw: 1240, ih: 1300, px: 0.5, py: 0.44, n: [0.2193, 0.6711] } : { iw: 2000, ih: 1160, px: 0.35, py: 0, n: [0.4235, 0.7481] }, pic = $('#desk-pic'), q = cover(pic, V.iw, V.ih, V.px, V.py), pb = box(pic), nx = pb.l + q.x + V.n[0] * q.w, ny = pb.t + q.y + V.n[1] * q.h;
      const S = (id) => box(id), open = S('#start'), a1 = S('.act:not(.act--two)'), ten = S('#ten'), a2 = S('.act--two'), ser = S('#serbia'), pump = S('#pump'), pp = S('#pump-pic'), cuba = S('#cuba'), str = S('.straight__in'), sto = S('#storm'), da = S('#darts'), sea = S('#sea'), cin = S('#cinema'), bl = S('.blot__pad'), nu = S('#nums'), nus = S('#numbers'), mo = S('#conclusion'), end = S('.morning__words');
      const down = (x, y0, y1, amp = T ? 2.5 : 9) => { const n = Math.max(1, Math.round((y1 - y0) / 240)); for (let i = 0; i <= n; i++) add(x + Math.sin(i * 1.9 + y0) * (i && i < n ? amp : 0), y0 + (y1 - y0) * i / n); };
      const loop = (x, y, r, dir = 1) => { for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + dir * i * Math.PI / 4; add(x + Math.cos(a) * r * 1.35 + i * r * 0.10 * dir, y + r + Math.sin(a) * r); } };
      add(nx, ny); add(nx - 5, ny + 16); if (T) { add(nx - 30, ny + 60); add(LX + 6, pb.b - 6); } else { add(nx - 26, ny + 70); add(nx - 60, pb.b - 40); add(W * 0.3, pb.b + 30); }
      const g1 = a1.t - 24; if (!T) { add(W * 0.14, open.t + 60); down(LX - 8, open.t + 150, open.b - 60); } else down(LX, open.t + 20, open.b - 30);
      if (!T) { add(W * 0.2, g1 - 26); loop(W * 0.36, g1 - 62, 24); add(W * 0.62, g1 - 14); add(a1.r + 34 > W - 8 ? RX : a1.r + 34, a1.t + 90); down(Math.min(RX + 10, a1.r + 34), a1.t + 200, a1.b - 40); add(W * 0.6, a1.b + 46); add(W * 0.24, a1.b + 58); down(LX - 10, ten.t + 160, ten.b - 40); add(W * 0.3, a2.t - 62); add(W * 0.7, a2.t - 40); add(Math.min(RX + 14, a2.r + 26), a2.t + 90); down(Math.min(RX + 14, a2.r + 26), a2.t + 200, a2.b - 30); add(RX - 40, a2.b + 50); }
      else { add(W * 0.4, g1 - 14); down(RX + 4, a1.t + 40, a1.b - 20); add(W * 0.5, a1.b + 36); down(LX - 3, ten.t + 60, ten.b); add(W * 0.5, a2.t - 30); down(RX + 4, a2.t + 40, a2.b - 20); }
      down(RX + (T ? 2 : 6), ser.t + 60, ser.b - 120); add(W * 0.66, ser.b - 44); add(W * 0.34, ser.b - 40); down(LX - 6, pump.t + 80, pp.b); down(LX - 10, pp.b + 80, pump.b - 60);
      const sx = T ? 5 : Math.max(16, str.l - 30); down(sx, cuba.t + 60, cuba.b - 60, 0); down(sx, str.t, str.b, 0);
      const C = window.STORM; if (C) { const cx = C.x, cy = sto.t + C.y, R0 = C.r * 1.02; if (!T) { add(sx + 20, str.b + 60); add(W * 0.3, sto.t + 30); add(cx - R0 * 1.0, sto.t + 60); } else { add(W * 0.14, sto.t + 24); } const turns = 2.6, n = 34; for (let i = 0; i <= n; i++) { const t = i / n, a = -2.45 - t * turns * 2 * Math.PI, r = R0 * (1 - t) ** 0.9 * 0.96 + 12; add(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.92); }
        if (!T) { add(cx + C.r * 0.5, cy + C.r * 0.2); add(cx + C.r * 1.25, cy + C.r * 0.75); add(RX - 10, sto.b - 90); } else { add(cx + C.r * 0.7, cy + C.r * 0.3); add(RX, cy + C.r * 1.4); down(RX + 2, cy + C.r * 1.9, sto.b - 60); } }
      down(RX + 4, da.t + 60, da.b - 60); add(RX, sea.t - 20); down(T ? RX + 2 : W * 0.965, sea.t + 90, sea.b - 60); add(W * 0.7, cin.t + 20); down(LX - 8, cin.t + 160, cin.b - 40);
      if (!T) { add(LX - 20, bl.t + 100); down(Math.max(bl.l + 38, 40), bl.t + 260, bl.b - 220); add(W * 0.26, bl.b + 40); loop(W * 0.5, bl.b + 24, 22); add(RX - 60, nus.t + 90); down(Math.min(RX + 16, nu.r + 24), nu.t + 60, nu.b); } else { down(LX - 2, bl.t + 100, bl.b - 60, 0); down(RX, nus.t + 20, nus.b - 20); }
      if (!T) { add(W * 0.72, nus.b - 34); add(W * 0.3, mo.t + 60); down(LX - 6, mo.t + 260, end.t + 120); const ex = end.l - 34; add(LX + 60, end.b - 130); add((LX + ex) / 2, end.b - 80); loop(ex - 120, end.b - 116, 24); add(ex - 26, end.b - 60); } else { down(LX - 2, mo.t + 30, end.b - 40, 0); }
      // smooth, then give it the thick and thin of a broad nib
      const s = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 9)); for (let j = 0; j < n; j++) { const t = j / n, f = (k) => { const m1 = (c[k] - a[k]) * 0.42, m2 = (d[k] - b[k]) * 0.42, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c[k] + (t3 - t2) * m2; }; s.push([f(0), f(1)]); } }
      const wm = T ? 2.8 : 5.4, colours = [[cuba, '#6f8cf5'], [pump, '#8ea6ff'], [da, '#8ea6ff'], [sea, '#ffffff'], [ser, '#2238b8'], [str, '#2c3f9c'], [sto, '#2238b8'], [bl, '#2238b8']]; const L = [], RR = [];
      s.forEach((q, i) => { const a = s[i - 1] || q, b = s[i + 1] || q, th = Math.atan2(b[1] - a[1], b[0] - a[0]), w = wm * (0.42 + 0.72 * Math.abs(Math.sin(th - 0.62))) * (0.93 + 0.07 * Math.sin(i * 0.7)), nx = -Math.sin(th) * w / 2, ny = Math.cos(th) * w / 2; L.push([q[0] + nx, q[1] + ny]); RR.push([q[0] - nx, q[1] - ny]); });
      svg.setAttribute('width', W); svg.setAttribute('height', H); svg.textContent = ''; parts = []; let my = 0; const fr = document.createDocumentFragment(), f1 = (q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1);
      for (let i = 0; i < s.length - 1; i += 7) { const e = Math.min(s.length - 1, i + 7), a = L.slice(i, e + 1), b = RR.slice(i, e + 1).reverse(); const y = s[i][1]; my = Math.max(my, y); const col = colours.find(([z]) => y >= z.t && y < z.b); const el = document.createElementNS(NS, 'path'); el.setAttribute('d', 'M' + a.map(f1).join('L') + 'L' + b.map(f1).join('L') + 'Z'); el.setAttribute('fill', col ? col[1] : '#17257e'); fr.append(el); parts.push({ el, y: my }); }
      svg.append(fr); shown = 0; if (still) parts.forEach((q) => q.el.classList.add('on')); else { const lim = scrollY + innerHeight * 0.74; while (shown < parts.length && parts[shown].y < lim - 60) parts[shown++].el.classList.add('on'); tick(); }
    };
    let run = false; const tick = () => { if (run || still) return; run = true; const f = () => { const lim = scrollY + innerHeight * 0.74; let n = 0; while (shown < parts.length && parts[shown].y < lim && n < 3) { parts[shown++].el.classList.add('on'); n++; } if (n) requestAnimationFrame(f); else run = false; }; requestAnimationFrame(f); };
    addEventListener('scroll', tick, { passive: true }); let t = 0; const later = () => { clearTimeout(t); t = setTimeout(() => { if (document.documentElement.scrollHeight !== H || svg.getAttribute('width') !== String(document.documentElement.clientWidth)) build(); }, 180); };
    document.fonts.ready.then(() => { build(); new ResizeObserver(later).observe(document.body); let pw = $('#desk-pic').clientHeight; new ResizeObserver(() => { const h = $('#desk-pic').clientHeight; if (h !== pw) { pw = h; build(); } }).observe($('#desk-pic')); });
  })();
})();

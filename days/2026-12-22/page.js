/* The long way home: lamps, tiles, price board, doorstep, sign painter, telegraph, storm, handbills, doors, kettle. */
(() => {
  window.__dayReady = true;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = (el, fn, at = 0.4) => { if (!el) return; const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: at }); o.observe(el); };

  /* ---- main street: the reader walks into it on arrival and while scrolling ---- */
  const hero = $('.hero'), layers = $$('.st[data-z]').map((el) => ({ el, z: +el.dataset.z }));
  const walk = (d) => layers.forEach(({ el, z }) => {
    const left = z - d, gone = left < 2.6;
    el.style.visibility = gone ? 'hidden' : '';
    if (!gone) el.style.transform = Math.abs(d) < 0.01 ? '' : 'scale(' + (z / left).toFixed(4) + ')';
  });
  let start = still.matches ? 0 : -7, queued = false;
  const step = () => { queued = false; if (still.matches) return; const y = scrollY / hero.offsetHeight; if (y < 1.05) walk(start + Math.min(1, y) * 6); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(step); } };
  if (!still.matches) {
    const t0 = performance.now(), dur = 3600;
    walk(start);
    const arrive = (t) => { const k = Math.min(1, (t - t0) / dur); start = -7 * Math.pow(1 - k, 3); step(); if (k < 1) requestAnimationFrame(arrive); else start = 0; };
    requestAnimationFrame(arrive);
    addEventListener('scroll', ask, { passive: true });
  }
  const lamps = $('#lamps');
  lamps.addEventListener('click', () => { const on = hero.classList.toggle('is-night'); lamps.setAttribute('aria-pressed', on); lamps.textContent = on ? 'Back to the afternoon' : 'Light the lamps'; });

  /* ---- two gaps in the tiles ---- */
  const wall = $('#tiles'), say = $('#tiles-say'); let found = 0;
  wall.addEventListener('pointermove', (e) => { const b = wall.getBoundingClientRect(); wall.style.setProperty('--mx', (e.clientX - b.left) + 'px'); wall.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  const fit = () => { const w = wall.clientWidth, s = $('svg', wall).getBoundingClientRect(), b = wall.getBoundingClientRect(); $$('.tiles__gap').forEach((g) => { const x = parseFloat(g.dataset.x ??= g.style.left) / 100 * s.width + s.left - b.left; g.style.left = x + 'px'; g.hidden = x < 10 || x > w - 10; }); };
  fit(); addEventListener('resize', fit);
  $$('.tiles__gap').forEach((g) => {
    g.addEventListener('focus', () => { const b = wall.getBoundingClientRect(), q = g.getBoundingClientRect(); wall.style.setProperty('--mx', (q.left + 24 - b.left) + 'px'); wall.style.setProperty('--my', (q.top + 24 - b.top) + 'px'); });
    g.addEventListener('click', () => { const r = $('#gap-' + g.dataset.gap); if (r.classList.contains('is-found')) return; r.classList.add('is-found'); found++; const all = $$('.tiles__gap').filter((x) => !x.hidden).length; say.textContent = found < all ? 'That is one. One more to go.' : 'That is both of them. Good eyes.'; });
  });

  /* ---- what is the house worth ---- */
  const plate = $('#plate');
  $$('[data-price]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-price]').forEach((x) => x.classList.toggle('is-on', x === b));
    const set = () => { $('#price').textContent = b.dataset.price; $('#who').textContent = b.dataset.who; };
    if (still.matches) return set();
    plate.classList.remove('is-flip'); void plate.offsetWidth; plate.classList.add('is-flip'); setTimeout(set, 220); setTimeout(() => plate.classList.remove('is-flip'), 480);
  }));

  /* ---- ten days on the doorstep ---- */
  let day = 0; const pad = $('#pad-n'), leaf = $('#pad-leaf'), wsay = $('#wait-say'), wbtn = $('#wait');
  const lines = { 1: 'Day one. The parcel is still there.', 3: 'Day three. The papers are starting to pile up.', 5: 'Halfway. Still no signature.', 8: 'Day eight. You can hardly see the mat.', 10: 'Day ten. With Congress away, a bill nobody signs may simply stop here.' };
  wbtn.addEventListener('click', () => {
    if (day === 10) { day = 0; $$('.paper').forEach((p) => p.classList.remove('is-in')); pad.textContent = '0'; wbtn.textContent = 'Wait a day'; wsay.textContent = 'Ten days, Sundays not counted. Nobody has come to the door yet.'; return; }
    day++; leaf.classList.remove('is-off'); void leaf.getBoundingClientRect(); leaf.classList.add('is-off');
    pad.textContent = day; $('.paper[data-i="' + (day - 1) + '"]').classList.add('is-in');
    if (lines[day]) wsay.textContent = lines[day]; if (day === 10) wbtn.textContent = 'Clear the step';
  });

  /* ---- the sign painter ---- */
  const bank = $('#bank'), paint = () => { bank.classList.remove('is-painting'); void bank.offsetWidth; bank.classList.add('is-painting'); };
  $('#minus-btn').addEventListener('click', paint); seen(bank, paint, 0.6);

  /* ---- a message to Voyager: one day out, one day back ---- */
  const line = $('#wire-lit'), sec = $('#voyager'), key = $('#key'), ksay = $('#key-say'), dot = $('#pulse'), halo = $('#pulse-g'); let busy = false;
  const len = line.getTotalLength(), place = (k) => { const p = line.getPointAtLength(len * k); for (const c of [dot, halo]) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); } };
  key.addEventListener('click', () => {
    if (busy) return; busy = true; key.classList.add('is-down'); setTimeout(() => key.classList.remove('is-down'), 180);
    if (still.matches) { ksay.textContent = 'Sent. One day later it arrives. Two days later the answer is back.'; busy = false; return; }
    sec.classList.add('is-sending'); ksay.textContent = 'Sent. Now it travels at the speed of light, for a day.';
    const t0 = performance.now(), leg = 4200; let turned = false;
    const run = (t) => { const k = Math.max(0, (t - t0) / leg); place(k < 1 ? k : Math.max(0, 2 - k)); if (k >= 1 && !turned) { turned = true; ksay.textContent = 'One day later: it has arrived. The answer sets off.'; }
      if (k < 2) requestAnimationFrame(run); else { sec.classList.remove('is-sending'); ksay.textContent = 'Two days later: the answer is back. Send another?'; busy = false; } };
    requestAnimationFrame(run);
  });
  const tape = $('#tape svg');
  if (!still.matches) { let on = false; new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on) requestAnimationFrame(tick); }).observe($('#tape')); const tick = (t) => { if (!on) return; tape.style.transform = 'translateX(' + (-(Math.floor(t / 420) * 12) % 700) + 'px)'; setTimeout(() => requestAnimationFrame(tick), 120); }; }

  /* ---- toggles ---- */
  const toggle = (btn, el, cls, off, on) => { const b = $(btn), t = $(el); b.addEventListener('click', () => { const v = t.classList.toggle(cls); b.setAttribute('aria-pressed', v); b.textContent = v ? on : off; }); };
  toggle('#storm', '#depot', 'is-storm', 'Let the big storm in', 'Shut the door');
  toggle('#noai', '#wall', 'no-ai', 'Take down the AI stories', 'Fine, put them back');
  toggle('#kettle-btn', '#house', 'is-brewing', 'Put the kettle on', 'Take the kettle off');
  $$('.dr').forEach((d) => d.addEventListener('click', () => d.setAttribute('aria-expanded', d.getAttribute('aria-expanded') !== 'true')));
})();

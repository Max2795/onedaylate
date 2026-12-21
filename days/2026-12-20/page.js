/* Guardrails: all motion for the 20 December 2026 page. Plain script, no build. */
(() => {
  'use strict';
  window.__dayReady = true;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const SVG = 'http://www.w3.org/2000/svg';

  /* ---------- headline: words drop in ---------- */
  const title = $('#hero-title');
  function splitTitle() {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.textContent = '';
    text.split(' ').forEach((word, i, all) => {
      const s = document.createElement('span');
      s.className = 'w';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = word;
      title.append(s);
      if (i < all.length - 1) title.append(' ');
    });
    title.classList.add('is-split');
  }

  /* ---------- the speedometer ---------- */
  const MAX = 120, SWEEP = 240, START = -120;
  const needle = $('#needle'), speedEl = $('#speed'), lane = $('#lane');
  const lamps = [$('#lamp-l'), $('#lamp-r')];
  function buildGauge() {
    const g = $('#gauge-ticks');
    for (let v = 0; v <= MAX; v += 10) {
      const major = v % 20 === 0;
      const a = (START + (v / MAX) * SWEEP) * Math.PI / 180;
      const p = (r) => [150 + r * Math.sin(a), 150 - r * Math.cos(a)];
      const [x1, y1] = p(major ? 100 : 106), [x2, y2] = p(113);
      const l = document.createElementNS(SVG, 'line');
      l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1));
      l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1));
      l.setAttribute('class', major ? 'tick' : 'tick tick--minor');
      g.append(l);
      if (major) {
        const [tx, ty] = p(82);
        const t = document.createElementNS(SVG, 'text');
        t.setAttribute('x', tx.toFixed(1)); t.setAttribute('y', ty.toFixed(1));
        t.textContent = v;
        g.append(t);
      }
    }
  }
  let laneX = 0;
  function show(v, braking) {
    needle.style.transform = 'rotate(' + (START + (v / MAX) * SWEEP).toFixed(2) + 'deg)';
    speedEl.textContent = Math.round(v);
    lamps.forEach((l) => l.classList.toggle('is-on', braking));
  }
  let raf = 0;
  function drive() {
    cancelAnimationFrame(raf);
    if (reduce) { show(0, true); return; }
    const t0 = performance.now();
    let prev = t0;
    const UP = 1000, CRUISE = 500, DOWN = 3000;
    const step = (now) => {
      const t = now - t0, dt = Math.min(40, now - prev); prev = now;
      let v, braking = false;
      if (t < UP) v = MAX * (1 - Math.pow(1 - t / UP, 3));
      else if (t < UP + CRUISE) v = MAX;
      else if (t < UP + CRUISE + DOWN) { v = MAX * Math.pow(1 - (t - UP - CRUISE) / DOWN, 1.7); braking = true; }
      else { show(0, true); return; }
      laneX = (laneX - v * dt * 0.016) % 128;
      lane.style.transform = 'translateX(' + laneX.toFixed(1) + 'px)';
      show(v, braking);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  /* ---------- the barrier at the start ---------- */
  function gate(done) {
    let seen = false;
    try { seen = sessionStorage.getItem('tdb-gate-2026-12-20') === '1'; } catch (e) { /* storage may be blocked */ }
    if (reduce || seen) { done(); return; }
    try { sessionStorage.setItem('tdb-gate-2026-12-20', '1'); } catch (e) { /* fine without it */ }

    const el = document.createElement('div');
    el.className = 'gate';
    el.innerHTML =
      '<div class="gate__rig" aria-hidden="true"><span class="gate__post"></span><span class="gate__lamps"><i></i><i></i></span>' +
      '<span class="gate__arm"></span><p class="gate__word">Sunday 20 December. Please wait for the barrier.</p></div>' +
      '<button class="btn btn--ghost gate__skip" type="button">Skip intro</button>';
    document.body.append(el);
    let finished = false;
    const timer = setTimeout(open, 1700);
    function open() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      el.classList.add('is-open');
      removeEventListener('keydown', open);
      setTimeout(done, 900);
      setTimeout(() => el.remove(), 1500);
    }
    el.addEventListener('click', open);
    addEventListener('keydown', open);
  }

  /* ---------- the overhead message board ---------- */
  function led() {
    const el = $('#led-text');
    const msgs = ['Guardrails', 'AI Chernobyl', '#DeClaude day 3', 'Dunesday', 'Slow down'];
    if (reduce) return;
    let i = 0, started = false;
    const type = (text, then) => {
      let n = 0;
      el.textContent = '';
      const tick = () => {
        n++;
        el.textContent = text.slice(0, n);
        if (n < text.length) setTimeout(tick, 70);
        else setTimeout(then, 1900);
      };
      tick();
    };
    const next = () => { i = (i + 1) % msgs.length; type(msgs[i], next); };
    new IntersectionObserver(([e], io) => {
      if (e.isIntersecting && !started) { started = true; io.disconnect(); type(msgs[0], next); }
    }, { threshold: 0.4 }).observe($('#led'));
  }

  /* ---------- reveal on scroll ---------- */
  function reveals() {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  /* ---------- top bar: mile counter and progress ---------- */
  function miles() {
    const secs = $$('[data-mile]');
    const no = $('#odo-no'), name = $('#odo-name'), bar = $('#progress');
    let ticking = false, current = -1;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      let idx = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) idx = i; });
      if (idx !== current) {
        current = idx;
        no.textContent = 'Mile ' + (idx + 1) + ' of ' + secs.length;
        name.textContent = secs[idx].dataset.mile;
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* ---------- the traffic light at the end ---------- */
  function lights() {
    const [red, amber, green] = $$('#lights .lights__lamp');
    const btn = $('#go-btn'), scene = $('#go-scene');
    let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return;
      if (!scene.hidden) {
        scene.hidden = true;
        green.classList.remove('is-on'); red.classList.add('is-on');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Give Monday the green light';
        return;
      }
      busy = true;
      const finish = () => {
        red.classList.remove('is-on'); amber.classList.remove('is-on'); green.classList.add('is-on');
        scene.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Back to red';
        busy = false;
      };
      if (reduce) { finish(); return; }
      amber.classList.add('is-on');
      setTimeout(finish, 900);
    });
  }

  /* ---------- go ---------- */
  splitTitle();
  buildGauge();
  show(0, false);
  reveals();
  miles();
  led();
  lights();
  $('#floor-it').addEventListener('click', drive);
  gate(() => { title.classList.add('is-go'); drive(); });
})();

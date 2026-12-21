/* Opening Night: all motion for the 19 December 2026 page. Plain script, no build. */
(() => {
  'use strict';
  window.__dayReady = true;

  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- marquee: split the headline into letters ---------- */
  const title = $('#marquee-title');
  function splitTitle() {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.textContent = '';
    let i = 0;
    const words = text.split(' ');
    words.forEach((word, w) => {
      const ws = document.createElement('span');
      ws.className = 'w';
      ws.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch, c) => {
        const s = document.createElement('span');
        s.className = 'ch';
        // one tired bulb: the O in "movies"
        if (w === words.length - 1 && c === 1) s.classList.add('ch--dud');
        s.style.setProperty('--i', i++);
        s.textContent = ch;
        ws.append(s);
      });
      title.append(ws);
      if (w < words.length - 1) title.append(' ');
    });
    title.classList.add('is-split');
  }
  const lightMarquee = () => title.classList.add('is-lit');

  /* ---------- film leader: 3, 2, 1, curtains ---------- */
  function leader(done) {
    let seen = false;
    try { seen = sessionStorage.getItem('tdb-leader-2026-12-19') === '1'; } catch (e) { /* storage may be blocked */ }
    if (reduce || seen) { done(); return; }
    try { sessionStorage.setItem('tdb-leader-2026-12-19', '1'); } catch (e) { /* fine without it */ }

    const el = document.createElement('div');
    el.className = 'leader';
    el.innerHTML =
      '<div class="leader__half leader__half--l"></div><div class="leader__half leader__half--r"></div>' +
      '<div class="leader__dial" aria-hidden="true"><span class="leader__hand"></span><b class="leader__n">3</b></div>' +
      '<button class="btn btn--ghost leader__skip" type="button">Skip intro</button>';
    document.body.append(el);
    const n = $('.leader__n', el);
    const timers = [];
    let finished = false;

    function open() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      el.classList.add('is-open');
      removeEventListener('keydown', open);
      setTimeout(done, 350);
      setTimeout(() => el.remove(), 1250);
    }
    timers.push(setTimeout(() => { n.textContent = '2'; }, 700));
    timers.push(setTimeout(() => { n.textContent = '1'; }, 1400));
    timers.push(setTimeout(open, 2100));
    el.addEventListener('click', open);
    addEventListener('keydown', open);
  }

  /* ---------- marquee tilts a little towards the pointer ---------- */
  function tilt() {
    const hero = $('.hero');
    const sign = $('.marquee');
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      sign.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
      sign.style.setProperty('--rx', (-y * 4).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', () => {
      sign.style.setProperty('--ry', '0deg');
      sign.style.setProperty('--rx', '0deg');
    });
  }

  /* ---------- dust in the projector beam ---------- */
  function dust() {
    const cv = $('#dust');
    const hero = $('.hero');
    if (!cv || reduce) return;
    const ctx = cv.getContext('2d');
    const color = getComputedStyle(root).getPropertyValue('--color-bulb').trim();
    let W = 0, H = 0, parts = [], running = false, raf = 0, t0 = 0;

    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(40, Math.min(130, Math.round((W * H) / 11000)));
      parts = Array.from({ length: count }, () => ({
        x: rand(0, W), y: rand(0, H), r: rand(0.5, 1.9),
        vx: rand(-0.12, 0.05), vy: rand(-0.08, 0.1), ph: rand(0, 6.28), sp: rand(0.4, 1.4)
      }));
    }
    // how deep inside the beam is this point? 0 outside, 1 in the middle. Matches the CSS clip-path.
    function inBeam(x, y) {
      const a = Math.atan2(y, W - x);
      const a1 = Math.atan2(0.38 * H, W), a2 = Math.atan2(H, 0.7 * W);
      if (a < a1 || a > a2) return 0;
      const k = (a - a1) / (a2 - a1);
      return Math.sin(k * Math.PI);
    }
    function frame(t) {
      if (!running) return;
      const dt = Math.min(40, t - t0) / 16; t0 = t;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      for (const p of parts) {
        p.x += p.vx * dt + Math.sin(t / 1900 + p.ph) * 0.06;
        p.y += p.vy * dt + Math.cos(t / 2300 + p.ph) * 0.05;
        if (p.x < -5) p.x = W + 5; if (p.x > W + 5) p.x = -5;
        if (p.y < -5) p.y = H + 5; if (p.y > H + 5) p.y = -5;
        const k = inBeam(p.x, p.y);
        const tw = 0.55 + 0.45 * Math.sin(t / 600 * p.sp + p.ph);
        ctx.globalAlpha = 0.05 + 0.7 * k * tw;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + k * 0.6), 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    const start = () => { if (!running) { running = true; t0 = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    size();
    new ResizeObserver(size).observe(hero);
    new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  /* ---------- split-flap board ---------- */
  const FLAP_CHARS = '0123456789$%+.,';
  function buildBoard() {
    $$('[data-flap]').forEach((td) => {
      const text = td.textContent.trim();
      td.dataset.text = text;
      td.setAttribute('aria-label', text);
      td.textContent = '';
      [...text].forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'fc';
        s.setAttribute('aria-hidden', 'true');
        s.textContent = ch;
        td.append(s);
      });
    });
  }
  function pulse(c) { c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip'); }
  let flapping = false;
  function flipBoard() {
    if (reduce || flapping) return;
    flapping = true;
    let longest = 0;
    $$('#board tbody tr').forEach((tr, row) => {
      $$('.fc', tr).forEach((c, i) => {
        const final = c.parentElement.dataset.text[[...c.parentElement.children].indexOf(c)];
        let steps = 7 + i + Math.floor(rand(0, 5));
        const delay = row * 160 + i * 45;
        longest = Math.max(longest, delay + steps * 60);
        c.textContent = FLAP_CHARS[Math.floor(rand(0, FLAP_CHARS.length))];
        const tick = () => {
          if (steps-- <= 0) { c.textContent = final; pulse(c); return; }
          c.textContent = FLAP_CHARS[Math.floor(rand(0, FLAP_CHARS.length))];
          pulse(c);
          setTimeout(tick, 60);
        };
        setTimeout(tick, delay);
      });
    });
    setTimeout(() => { flapping = false; }, longest + 200);
  }

  /* ---------- typewriter for the screenplay ---------- */
  function buildScript() {
    $$('#script [data-type]').forEach((p) => {
      const text = p.textContent;
      p.setAttribute('aria-label', text);
      p.textContent = '';
      const typed = document.createElement('span');
      const rest = document.createElement('span');
      typed.setAttribute('aria-hidden', 'true');
      rest.setAttribute('aria-hidden', 'true');
      rest.className = 'rest';
      rest.textContent = text;
      p.append(typed, rest);
      p._full = text;
    });
  }
  function typeScript() {
    if (reduce) return;
    const lines = $$('#script [data-type]');
    const caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    let li = 0;
    const next = () => {
      const p = lines[li++];
      if (!p) { caret.remove(); return; }
      const [typed, rest] = p.children;
      typed.after(caret);
      let i = 0;
      const step = () => {
        i++;
        typed.textContent = p._full.slice(0, i);
        rest.textContent = p._full.slice(i);
        if (i < p._full.length) setTimeout(step, rand(14, 38));
        else setTimeout(next, 260);
      };
      step();
    };
    setTimeout(next, 500);
  }

  /* ---------- reveal on scroll ---------- */
  function reveals() {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
        if (e.target.contains($('#board'))) setTimeout(flipBoard, 350);
        if (e.target.id === 'script') typeScript();
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  /* ---------- nav: reel counter and progress ---------- */
  function reels() {
    const secs = $$('[data-reel]');
    const no = $('#reel-no'), name = $('#reel-name'), bar = $('#progress');
    let ticking = false, current = -1;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      let idx = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) idx = i; });
      if (idx !== current) {
        current = idx;
        no.textContent = 'Reel ' + (idx + 1) + ' of ' + secs.length;
        name.textContent = secs[idx].dataset.reel;
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* ---------- the reel (film strip scroller) ---------- */
  function strip() {
    const el = $('#strip'), prev = $('#strip-prev'), next = $('#strip-next'), count = $('#strip-count');
    const frames = $$('.frame', el);
    const index = () => {
      const x = el.scrollLeft;
      let best = 0, d = Infinity;
      frames.forEach((f, i) => { const dd = Math.abs(f.offsetLeft - frames[0].offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    const go = (i) => {
      const k = Math.max(0, Math.min(frames.length - 1, i));
      el.scrollTo({ left: frames[k].offsetLeft - frames[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    };
    const sync = () => {
      const i = index();
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      count.textContent = 'Frame ' + (atEnd ? frames.length : i + 1) + ' of ' + frames.length;
      prev.disabled = el.scrollLeft < 4;
      next.disabled = atEnd;
    };
    prev.addEventListener('click', () => go(index() - 1));
    next.addEventListener('click', () => go(index() + 1));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
    });
    el.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    sync();
  }

  /* ---------- credits ---------- */
  function credits() {
    const box = $('#credits'), toggle = $('#credits-toggle');
    const btn = $('#post-credits-btn'), scene = $('#post-credits');
    if (reduce) toggle.hidden = true;
    toggle.addEventListener('click', () => {
      const paused = box.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.textContent = paused ? 'Roll the credits' : 'Pause the credits';
    });
    btn.addEventListener('click', () => {
      const open = scene.hidden;
      scene.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Hide the post-credits scene' : 'Stay for the post-credits scene';
      if (open) scene.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- go ---------- */
  splitTitle();
  buildBoard();
  buildScript();
  if (reduce) $$('#script [data-type]').forEach((p) => { p.children[0].textContent = p._full; p.children[1].textContent = ''; });
  reveals();
  reels();
  strip();
  credits();
  tilt();
  dust();
  leader(lightMarquee);
})();

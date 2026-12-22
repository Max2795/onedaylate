/* Monday 21 December 2026: a flight, out and back. The page reads in full without this file. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const say = (el, text) => { if (el) el.textContent = text; };

  /* ---------- the catch: a booster comes down, two arms close ---------- */
  (() => {
    const stage = $('#hero-stage'), btn = $('#catch-btn'), out = $('#catch-say');
    if (!stage || !btn) return;
    const booster = $('#booster'), far = $('#arm-far'), near = $('#arm-near');
    let raf = 0, state = 'caught', arms = 0, t0 = 0, seen = 0, mine = false, slip = 0;
    const setArms = (a) => { arms = a; far.setAttribute('transform', `rotate(${(a * 9).toFixed(2)} 428 330)`); near.setAttribute('transform', `rotate(${(-a * 11).toFixed(2)} 428 350)`); };
    const setBooster = (x, y, rot) => booster.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)} 290 560)`);
    const flags = (...on) => ['is-burning', 'is-smoking', 'is-clearing', 'is-caught'].forEach((c) => stage.classList.toggle(c, on.includes(c)));
    const DROP = 3400;
    const land = () => {
      state = 'closing'; const a0 = arms, s = performance.now();
      const shut = (t) => {
        const k = clamp((t - s) / 420, 0, 1); setArms(a0 * (1 - k * k));
        if (k < 1) { raf = requestAnimationFrame(shut); return; }
        flags('is-clearing', 'is-caught'); state = 'caught'; btn.textContent = 'Catch the next one';
        if (mine) say(out, 'Caught. Nicely done.');
        const s2 = performance.now(), y0 = slip;
        const settle = (u) => { const q = (u - s2) / 1000; if (q > 1.8) { setBooster(0, 0, 0); return; } setBooster(0, y0 * Math.exp(-q * 7) + 7 * Math.exp(-q * 3) * Math.sin(q * 13), 0.9 * Math.exp(-q * 2.4) * Math.sin(q * 6)); raf = requestAnimationFrame(settle); };
        raf = requestAnimationFrame(settle);
      };
      raf = requestAnimationFrame(shut);
    };
    const fall = (t) => {
      const k = clamp((t - t0) / DROP, 0, 1), e = 1 - Math.pow(1 - k, 2.6);
      seen = k;
      const wob = Math.sin(t / 260) * (k > 0.96 ? 5 : 2);
      slip = -920 * (1 - e) + (k > 0.96 ? Math.sin(t / 330) * 8 : 0);
      setBooster(-190 * Math.pow(1 - e, 0.8) + wob, slip, -9 * Math.pow(1 - k, 1.4) + Math.sin(t / 300) * 0.5);
      if (k > 0.55) flags('is-burning', 'is-smoking');
      if (state === 'early') { const q = clamp((t - early) / 300, 0, 1), b = clamp((t - early - 900) / 500, 0, 1); setArms(1 - q + b); if (b >= 1) state = 'falling'; }
      if (!mine && k >= 1) { land(); return; }
      raf = requestAnimationFrame(fall);
    };
    let early = 0;
    const start = (byHand) => {
      cancelAnimationFrame(raf); mine = byHand; state = 'falling'; flags('is-burning'); setArms(1); setBooster(-190, -920, -9); t0 = performance.now();
      btn.textContent = byHand ? 'Close the arms' : 'Catch the next one'; say(out, byHand ? 'Here it comes. Wait for it.' : '');
      raf = requestAnimationFrame(fall);
    };
    btn.addEventListener('click', () => {
      if (reduce) { const open = arms === 0; setArms(open ? 1 : 0); setBooster(0, open ? -300 : 0, 0); btn.textContent = open ? 'Close the arms' : 'Catch the next one'; say(out, open ? 'The arms are open.' : 'Caught.'); return; }
      if (state === 'falling' && mine) {
        if (seen > 0.8) { cancelAnimationFrame(raf); land(); }
        else { state = 'early'; early = performance.now(); say(out, 'Too early. The arms shut on thin air.'); }
      } else if (state === 'caught' || !mine) start(true);
    });
    if (!reduce && window.scrollY < 200) start(false);
  })();

  /* ---------- run something once, when it comes into view; rest what is out of view ---------- */
  const seenOnce = (el, fn, at = 0.45) => { if (!el || reduce || !('IntersectionObserver' in window)) return; const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: at }); io.observe(el); };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '120px' }); $$('.hero, main > section, .water').forEach((s) => io.observe(s)); }

  /* ---------- 331 birds: a clap, and back into line ---------- */
  $('#flock-btn').addEventListener('click', () => {
    const sk = $$('.skein');
    sk.forEach((g) => { g.style.transform = `translate(${(Math.random() * 180 - 60).toFixed(0)}px, ${(-30 - Math.random() * 130).toFixed(0)}px) rotate(${(Math.random() * 16 - 8).toFixed(1)}deg)`; });
    setTimeout(() => sk.forEach((g) => { g.style.transform = ''; }), reduce ? 400 : 1000);
  });

  /* ---------- the wedding: confetti made of messages ---------- */
  (() => {
    const btn = $('#confetti-btn'), scene = $('#wedding-scene'), layer = $('#confetti'), NS = 'http://www.w3.org/2000/svg';
    const tones = ['--cloud-1', '--plasma-2', '--plasma-3', '--straw-1', '--straw-2', '--moss-1'];
    let timer = 0;
    btn.addEventListener('click', () => {
      scene.classList.add('is-party'); clearTimeout(timer); timer = setTimeout(() => scene.classList.remove('is-party'), 2600);
      for (let i = 0; i < 110; i++) {
        const p = document.createElementNS(NS, 'path'), mail = i % 4 === 0;
        p.setAttribute('d', mail ? 'M-9 -6H9V6H-9ZM-9 -6L0 1L9 -6' : i % 2 ? 'M-4 -6H4V6H-4Z' : 'M0 -6Q7 0 0 6Q-7 0 0 -6Z');
        p.style.fill = `var(${mail ? '--cloud-1' : tones[i % 6]})`; if (mail) { p.style.stroke = 'var(--plum-2)'; p.style.strokeWidth = '1.4'; }
        const x0 = 720 + (Math.random() - 0.5) * 500, x1 = x0 + (Math.random() - 0.5) * 420, y1 = 440 + Math.random() * 170, top = 40 + Math.random() * 180, spin = Math.random() * 900 - 450;
        layer.append(p);
        if (reduce) { p.style.transform = `translate(${x1}px, ${y1}px) rotate(${spin}deg)`; setTimeout(() => p.remove(), 2600); continue; }
        p.animate([{ transform: `translate(${x0}px, 470px) rotate(0deg)`, easing: 'cubic-bezier(0.1, 0.7, 0.4, 1)' }, { transform: `translate(${(x0 + x1) / 2}px, ${top}px) rotate(${spin / 2}deg)`, offset: 0.28, easing: 'cubic-bezier(0.4, 0, 0.8, 0.9)' }, { transform: `translate(${x1}px, ${y1}px) rotate(${spin}deg)`, offset: 0.9, opacity: 1 }, { transform: `translate(${x1}px, ${y1}px) rotate(${spin}deg)`, opacity: 0 }], { duration: 2400 + Math.random() * 1400, delay: Math.random() * 260, fill: 'backwards' }).onfinish = () => p.remove();
      }
    });
  })();

  /* ---------- balloons ---------- */
  (() => {
    const sky = $('#balloons'), go = () => { sky.classList.add('is-held'); setTimeout(() => sky.classList.remove('is-held'), 480); };
    $('#balloon-btn').addEventListener('click', go); seenOnce(sky, go, 0.35);
  })();

  /* ---------- the third thumb ---------- */
  (() => {
    const hand = $('#hand'), press = $('#squeeze-btn'), swap = $('#ball-btn');
    press.addEventListener('click', () => { const on = hand.classList.toggle('is-pressing'); press.textContent = on ? 'Lift your toe' : 'Press with your toe'; });
    swap.addEventListener('click', () => { const hard = hand.classList.toggle('is-hard'); swap.textContent = hard ? 'Swap in the soft ball' : 'Swap in the hard ball'; });
    seenOnce(hand, () => { hand.classList.add('is-pressing'); setTimeout(() => { if (press.textContent === 'Press with your toe') hand.classList.remove('is-pressing'); }, 1100); }, 0.6);
  })();

  /* ---------- a small globe: rough coastlines, one tilt, one spin ---------- */
  const LAND = [
    '-6,36 10,37 11,33 20,32.5 25,31.5 32,31 34,27 37,21 39,15 43,11.5 51,12 48,5 42,-1.5 39,-6 40.5,-14.5 35,-20 35.5,-24 32.5,-28 27,-34 18.5,-34.5 15,-27 12,-17 13.5,-9 9,-1 9.5,4 4,6.3 -4,5 -8,4.5 -13,9 -17,14.7 -16.5,21 -13,27.5 -9.8,31',
    '-9,37 -9,43 -1.5,43.5 -1.5,47 -4.7,48.5 1.5,50 4,52 8.5,54 8.2,57 10.5,57.5 10,54.5 14,54 19,54.5 21,57 24,59.3 30,60 23,60 21.5,63 25,65.5 22,65.7 17.5,61.5 18.5,60 16,56.5 13,55.5 11,59 7,58 5,60.5 5.5,62.5 12,66 18,69.5 27,71 40,67.5 33,66.6 38,64 44,66 44,68.5 54,68.5 60,69 68,68.5 67,72 73,72 80,73 87,75 104,77.5 113,74 127,73 140,72.5 160,70 180,69 180,65 172,60.5 163,60 163,56 157,51 156,57 161,61 155,59.3 142,59 135,54.7 141,53 140,48 131,43 127.5,40 129,36 126.5,34.5 126,37.5 121.5,39 118,39 122.5,37 119.5,35 122,31 120,26.5 116,22.8 110,21 106,19 109,13 106.5,10 105,8.7 102.5,12 100.5,13.3 99.5,9.5 103.5,1.5 101,3 98.5,8 98.5,13 97,17 94,16 92,21.5 88,21.7 82,16.5 80,13.5 79.8,10 77.5,8 73,17 72.7,21 69,22.3 66.7,25 61.5,25.2 57,26.7 51,28 48,30 50,26.5 51.5,25 54,24.2 56.3,26 59.8,22.5 55,17 45,13 42.7,15 39,21.5 35,28 34.5,31 36,36.5 30.5,36.5 27,37.5 26.5,40 29,41 36,41.7 41.5,41.5 37,45 31,46.5 28,44 28,41.5 23,40.5 24,38 22.5,36.5 19.5,40.5 19,42.5 13.5,45.5 12.5,44 18.5,40 16,38 15.5,40 10.5,43.5 8.5,44.3 3,43 0,39.5 -2,36.8 -5.5,36',
    '-5.5,50 1.3,51.2 0.3,53 -2,55.8 -2,57.6 -5,58.6 -5.5,56 -3,54.5 -4.5,53 -5,51.7', '-10,52 -6.3,52.2 -6,54.5 -8,55.2 -10,54',
    '-168,66 -156,71 -141,69.6 -128,70 -115,68 -95,68 -94,72 -85,69.5 -82,67 -94,61 -93,58.5 -82,55 -79,51.5 -77,58 -77,62 -70,61 -65,59 -61,56 -56,52 -60,50 -66,50 -65,47.5 -61,46 -66,44 -70,43 -70,41.5 -74,40.5 -76,37 -76,35 -81,31.5 -80,26 -82,28 -84,30 -90,29.5 -97,28 -97.5,22 -94,18 -90.5,21 -87,21 -88.5,16 -83.5,15 -83.5,10.5 -79.5,9.5 -77.5,8 -81,7.5 -85.5,10 -88,13 -94,16 -103,18.5 -106,23 -112.5,29.5 -114.5,31 -110,23 -114.5,28 -117,33 -121,35 -124,40 -124,47 -128,51 -134,58 -145,60 -152,59 -160,55 -157,58.5 -165,61',
    '-77.5,8 -72,12 -62,10.5 -52,5 -50,0 -44,-2.5 -35,-6 -39,-13 -40,-21 -48,-26 -53,-33 -57,-37 -62,-39 -65,-43 -66,-48 -69,-52 -72,-53 -75,-48 -73,-38 -70.5,-28 -70,-18 -76,-14 -81,-5 -80,-1 -77.5,4',
    '-55,60 -43,60 -40,65 -22,70 -20,77 -30,83 -50,82 -68,78 -58,74 -54,69', '-24,65.5 -14,65 -15,64 -22,63.6', '114,-22 122,-17.5 130,-12 136,-12 136,-16 140.5,-17 142.5,-10.8 146,-19 153,-26 150,-37 144,-38.5 138,-34 131,-31.5 124,-33.5 115,-34.5',
    '130,31 135,33.5 140,35.5 141.5,40 145,43.5 141.5,45 140,41 136,36.5 131,34', '95,5.5 104,-3 106,-6 100,-1', '109,1 117,7 118,1 114,-4 110,-2', '131,-1 141,-3 150,-10 138,-8', '43.5,-12.5 50,-15.5 47,-25 44,-22', '-85,22 -80,23 -74.5,20 -78,20'
  ].map((s) => { const p = s.split(' ').map((q) => q.split(',').map(Number)); const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7)); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }); return o; });
  const CITIES = [[-0.1, 51.5], [2.3, 48.9], [-3.7, 40.4], [13.4, 52.5], [12.5, 41.9], [21, 52.2], [30.5, 50.4], [37.6, 55.7], [29, 41], [31.2, 30], [3.4, 6.5], [28, -26.2], [36.8, -1.3], [55.3, 25.2], [51.4, 35.7], [46.7, 24.7], [72.8, 19], [77.2, 28.6], [88.4, 22.6], [90.4, 23.8], [100.5, 13.7], [103.8, 1.3], [106.8, -6.2], [114.1, 22.3], [121.5, 31.2], [116.4, 39.9], [127, 37.5], [139.7, 35.7], [151.2, -33.9], [-74, 40.7], [-87.6, 41.9], [-95.4, 29.8], [-118.2, 34], [-122.3, 47.6], [-99.1, 19.4], [-46.6, -23.5], [-58.4, -34.6], [-70.7, -33.4], [-77, -12], [-43.2, -22.9], [-7.6, 33.6], [10.2, 36.8], [32.5, 15.6], [38.7, 9], [15.3, -4.3], [18.4, -33.9], [67, 24.9], [74.3, 31.5], [23.7, 38], [18, 59.3], [4.9, 52.4], [-6.3, 53.3], [44.4, 33.3], [39.2, 21.5], [-79.4, 43.7], [-80.2, 25.8], [-74.1, 4.7], [60.6, 56.8], [82.9, 55], [104.1, 30.6]];
  const D2R = Math.PI / 180;
  /* lon0: the longitude facing us; lean: the axis in the plane of the picture; nod: north pole towards us */
  function globePoint(lon, lat, lon0, lean, nod = 0) {
    const l = (lon - lon0) * D2R, f = lat * D2R; let x = Math.cos(f) * Math.sin(l), y = Math.sin(f), z = Math.cos(f) * Math.cos(l);
    const n = nod * D2R; [y, z] = [y * Math.cos(n) - z * Math.sin(n), y * Math.sin(n) + z * Math.cos(n)];
    const t = lean * D2R; return [x * Math.cos(t) + y * Math.sin(t), -(y * Math.cos(t) - x * Math.sin(t)), z];
  }
  function landPath(cx, cy, R, lon0, lean, nod) {
    let d = '';
    for (const poly of LAND) {
      const p = poly.map(([a, b]) => globePoint(a, b, lon0, lean, nod)); if (!p.some((q) => q[2] > 0.02)) continue;
      d += p.map(([x, y, z], i) => { if (z < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } return (i ? 'L' : 'M') + (cx + x * R).toFixed(1) + ' ' + (cy + y * R).toFixed(1); }).join('') + 'Z';
    }
    return d;
  }
  function ringPaths(cx, cy, R, lat, lean) { // front half of a parallel, split at the edge of night (x = 0)
    let day = '', night = '', was = null;
    for (let a = -90; a <= 90; a += 2) { const [x, y] = globePoint(a, lat, 0, lean); const lit = x < 0; const pt = (cx + x * R).toFixed(1) + ' ' + (cy + y * R).toFixed(1); if (lit) day += (was === true ? 'L' : 'M') + pt; else { if (was === true) day += 'L' + pt; night += (was === false ? 'L' : 'M') + pt; } was = lit; }
    return [day, night];
  }
  function cityDots(cx, cy, R, lon0, lean, nod, all) { let d = ''; for (const [a, b] of CITIES) { const [x, y, z] = globePoint(a, b, lon0, lean, nod); if (z > 0.08 && (all || x > 0.04)) d += `M${(cx + x * R).toFixed(1)} ${(cy + y * R).toFixed(1)}h.01`; } return d; }
  (() => {
    const range = $('#year'), art = $('.lean__art'); if (!range) return;
    const land = $('#g-land'), city = $('#g-city'), day = $('#g-day'), night = $('#g-night'), eqd = $('#g-eqd'), eqn = $('#g-eqn'), axis = $('#g-axis'), london = $('#g-london');
    let lon = 50, lean = 23.4, raf = 0, last = 0;
    const draw = () => {
      land.setAttribute('d', landPath(400, 400, 300, lon, lean, 0)); city.setAttribute('d', cityDots(400, 400, 300, lon, lean, 0));
      const [x, y, z] = globePoint(-0.1, 51.5, lon, lean); london.setAttribute('transform', `translate(${(400 + x * 300).toFixed(1)} ${(400 + y * 300).toFixed(1)})`); london.style.opacity = z > 0 ? 1 : 0;
    };
    const tilt = () => {
      const a = ringPaths(400, 400, 300, 51.5, lean), b = ringPaths(400, 400, 300, 0, lean);
      day.setAttribute('d', a[0]); night.setAttribute('d', a[1] || 'M0 0'); eqd.setAttribute('d', b[0]); eqn.setAttribute('d', b[1]); axis.setAttribute('transform', `rotate(${lean.toFixed(1)} 400 400)`);
    };
    range.addEventListener('input', () => { const v = +range.value; lean = -23.4 + 46.8 * v / 100; range.setAttribute('aria-valuetext', v > 66 ? 'December: the north leans away from the sun' : v < 34 ? 'June: the north leans towards the sun' : 'In between: day and night are close to even'); tilt(); draw(); });
    if (reduce || !('IntersectionObserver' in window)) return;
    const turn = (t) => { if (t - last > 40) { lon -= Math.min(100, t - last) * 0.006; if (lon < -180) lon += 360; last = t; draw(); } raf = requestAnimationFrame(turn); };
    new IntersectionObserver((e) => { cancelAnimationFrame(raf); if (e[0].isIntersecting) raf = requestAnimationFrame(turn); }).observe(art);
  })();

  /* ---------- the gas valve ---------- */
  (() => {
    const el = $('#gas'), btn = $('#gas-btn'); const set = (open) => { el.classList.toggle('is-shut', !open); btn.textContent = open ? 'Shut the valve' : 'Turn the valve'; };
    btn.textContent = 'Shut the valve'; btn.addEventListener('click', () => set(el.classList.contains('is-shut')));
    if (!reduce) { set(false); seenOnce(el, () => set(true), 0.6); }
  })();

  /* ---------- six numbers, pushed out of the slot ---------- */
  (() => {
    const list = $('#sats'), items = $$('li', list), ship = $('.pez');
    const go = () => {
      if (reduce) return;
      const s = ship.getBoundingClientRect(); list.classList.remove('is-out'); void list.offsetWidth;
      items.forEach((li, i) => { const b = li.getBoundingClientRect(); li.style.setProperty('--n', i); li.style.setProperty('--fx', (s.right - 60 - b.left - b.width / 2).toFixed(0) + 'px'); li.style.setProperty('--fy', (s.top - b.top - b.height / 2).toFixed(0) + 'px'); });
      list.classList.add('is-out');
    };
    $('#pez-btn').addEventListener('click', go); /* on arrival only the wings unfold, so nobody waits for the numbers */ seenOnce(list, () => { if (!reduce) list.classList.add('is-arriving'); }, 0.12);
  })();

  /* ---------- the cat ---------- */
  (() => { const el = $('#dishes'); let t = 0; $('#cat-btn').addEventListener('click', () => { el.classList.add('is-purring'); clearTimeout(t); t = setTimeout(() => el.classList.remove('is-purring'), 3200); }); })();

  /* ---------- nine yards ---------- */
  (() => {
    const scene = $('#pitch'), ball = $('#ball'), pass = $('#pass'), score = $('#score-ne'), rest = ball.getAttribute('transform'), len = pass.getTotalLength(); let raf = 0;
    const go = () => {
      cancelAnimationFrame(raf); scene.classList.remove('is-flashing');
      if (reduce) return;
      score.textContent = '16'; const t0 = performance.now();
      const fly = (t) => {
        const k = clamp((t - t0) / 1500, 0, 1), p = pass.getPointAtLength(len * k), q = pass.getPointAtLength(Math.min(len, len * k + 4)), a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
        if (k >= 1) { ball.setAttribute('transform', rest); score.textContent = '23'; scene.classList.add('is-flashing'); return; }
        ball.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${(0.24 + 0.76 * k * k).toFixed(3)})`); raf = requestAnimationFrame(fly);
      };
      raf = requestAnimationFrame(fly);
    };
    $('#throw-btn').addEventListener('click', go); seenOnce(scene, go, 0.6);
  })();

  /* ---------- the tower lights climb ---------- */
  (() => { const t = $('#home-tower'); const go = () => { if (reduce) { t.classList.toggle('is-dark'); return; } t.classList.remove('is-lighting'); t.classList.add('is-dark'); setTimeout(() => { t.classList.add('is-lighting'); t.classList.remove('is-dark'); }, 700); }; $('#lights-btn').addEventListener('click', go); seenOnce(t, go, 0.4); })();

  /* ---------- where we are on the question mark ---------- */
  (() => {
    const legs = $$('[data-leg]'), path = $('#mini-path'), dot = $('#mini-dot'), name = $('#mini-leg'), len = path.getTotalLength(); let wait = false;
    const mark = () => {
      wait = false; const mid = innerHeight * 0.5, k = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1);
      const p = path.getPointAtLength(len * k); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      let now = legs[0]; for (const l of legs) if (l.getBoundingClientRect().top <= mid) now = l; if (name.textContent !== now.dataset.leg) name.textContent = now.dataset.leg;
    };
    addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(mark); } }, { passive: true }); mark();
  })();

  window.__dayReady = true;
})();

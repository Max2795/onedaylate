/* Please wait: flaps, de-icing, the sorted board, a coin for the telescope, snow gauge, take-off, X-ray belt,
   the pen on a chain, January to July, coins, cabin blinds, the rover's record day, baggage reclaim, the last departure. */
(() => {
  window.__dayReady = true;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const seen = (el, fn, at = 0.4) => { if (!el) return; const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: at }); o.observe(el); };
  const again = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

  /* ---- scenes stand still when nobody is looking ---- */
  const lookout = new IntersectionObserver((es) => es.forEach((e) => { e.target.classList.toggle('off', !e.isIntersecting); e.target.dispatchEvent(new CustomEvent('look', { detail: e.isIntersecting })); }), { rootMargin: '80px' });
  $$('.play, .line, .foot__art').forEach((el) => lookout.observe(el));

  /* ---- split flaps: the box keeps its size, the letters run past and stop ---- */
  const ABC = 'abcdefghiklmnoprstuvy', NUM = '0123456789';
  const spin = (el, text, turns, delay = 0) => {
    if (still.matches) { el.textContent = text; return; }
    const box = el.closest('.cell') || el; clearInterval(el._t); clearTimeout(el._d); el.dataset.to = text;
    const w = box.getBoundingClientRect().width; if (box === el && !el._keep) { el.style.minWidth = w + 'px'; el.style.textAlign = 'center'; }
    el._d = setTimeout(() => { let i = 0; box.classList.add('flick'); el._t = setInterval(() => {
      if (++i >= turns) { clearInterval(el._t); el.textContent = text; box.classList.remove('flick'); if (box === el) el.style.minWidth = ''; return; }
      el.textContent = [...text].map((c) => /\d/.test(c) ? NUM[Math.random() * 10 | 0] : /[a-z]/i.test(c) ? ABC[Math.random() * ABC.length | 0] : c).join('');
    }, 70); }, delay);
  };
  const flip = (root, turns = 7, step = 60) => $$('.fl', root).forEach((f, i) => spin(f, f.dataset.to || f.textContent, turns + i % 3, i * step));
  if (!still.matches) $$('.hero .cell > span').forEach((c, i) => spin(c, c.textContent, 5 + i * 2, 150));
  $$('.sign').forEach((s) => seen(s, () => flip(s, 6, 110), 0.6));

  /* ---- de-ice the aircraft; it is still snowing ---- */
  const hero = $('.hero'), ice = $('#deice'), iceSay = $('#deice-say'); let icy = 0;
  ice.addEventListener('click', async () => {
    const run = ++icy; ice.disabled = true; hero.classList.add('is-washing', 'is-clear'); iceSay.textContent = 'Spraying.';
    await wait(still.matches ? 200 : 1700); if (run !== icy) return; hero.classList.remove('is-washing'); iceSay.textContent = 'All clear.'; ice.disabled = false; ice.textContent = 'De-ice it again';
    await wait(6000); if (run !== icy) return; hero.classList.remove('is-clear'); iceSay.textContent = 'Never mind. It is still snowing.';
    await wait(4000); if (run === icy) iceSay.textContent = '';
  });

  /* ---- the departures board: shortest or longest wait first ---- */
  const dep = $('#dep'), sort = $('#flip');
  seen(dep, () => flip(dep, 6, 45), 0.25);
  sort.addEventListener('click', () => {
    [...dep.children].reverse().forEach((li) => dep.append(li)); const long = sort.getAttribute('aria-pressed') !== 'true';
    sort.setAttribute('aria-pressed', long); sort.textContent = long ? 'Shortest wait first' : 'Longest wait first'; flip(dep, 6, 35);
  });

  /* ---- a coin for the telescope ---- */
  const moon = $('#moon'), coin = $('#coin'); let paid = 0;
  coin.addEventListener('click', () => {
    const on = !moon.classList.contains('is-paid'); clearTimeout(paid); moon.classList.toggle('is-paid', on); coin.setAttribute('aria-pressed', on); coin.textContent = on ? 'Step back' : 'Put in a coin';
    if (on) paid = setTimeout(() => { moon.classList.remove('is-paid'); coin.setAttribute('aria-pressed', 'false'); coin.textContent = 'Put in another coin'; }, 9000);
  });

  /* ---- 2.8 inches, then 8.6 ---- */
  const stake = $('#stake'), snow = () => { if (still.matches) return; stake.classList.add('is-low'); void stake.offsetWidth; setTimeout(() => stake.classList.remove('is-low'), 700); };
  $('#snow').addEventListener('click', snow); seen(stake, snow, 0.5);

  /* ---- Rene Mouawad to Cairo ---- */
  const jet = $('.takeoff'), leave = () => again(jet, 'is-off'); $('#takeoff').addEventListener('click', leave); seen($('#lebanon'), leave, 0.35);

  /* ---- twenty cases through the X-ray, seventeen come out ---- */
  const bags = $('.bags'), marks = $('.beltmarks'), scan = $('#scanner'), belt = $('#belt'), bsay = $('#belt-say'), all = $$('.bag', bags); const last = bsay.textContent; let running = false;
  const runBelt = () => {
    if (running) return; if (still.matches) { bsay.textContent = last; return; }
    running = true; belt.disabled = true; again(bags, 'is-run'); again(marks, 'is-run'); const xs = all.map((b) => 840 - b.dataset.i * 118), state = all.map(() => 0); all.forEach((b) => { b.style.opacity = ''; }); let ok = 0, no = 0;
    const tick = () => {
      const shift = parseFloat(getComputedStyle(bags).translate) || 0;
      all.forEach((b, i) => { if (state[i] || xs[i] + shift < 600) return; state[i] = 1; if (b.classList.contains('bag--stop')) { no++; b.style.opacity = 0; scan.classList.add('is-red'); setTimeout(() => scan.classList.remove('is-red'), 900); } else ok++; bsay.textContent = 'Through: ' + ok + '. Stopped: ' + no + '.'; });
      if (ok + no < all.length) return requestAnimationFrame(tick);
      setTimeout(() => { bsay.textContent = last; marks.classList.remove('is-run'); bags.classList.remove('is-run'); all.forEach((b) => { b.style.opacity = ''; }); running = false; belt.disabled = false; belt.textContent = 'Run the belt again'; }, 2600);
    };
    requestAnimationFrame(tick);
  };
  belt.addEventListener('click', runBelt); seen(scan, runBelt, 0.6);

  /* ---- the pen gets as far as the line ---- */
  const pen = $('.pen__in'), chain = $('#chain'), osay = $('#offer-say'), offer = $('#offer'); let tries = 0, off = [0, 0], busy = false;
  const lines = ['Not today.', 'He has not said if he will.', 'He has until 1 January.', 'The pen is getting tired.'];
  const hang = (x, y) => { off = [x, y]; const px = 715 + x, py = 288 + y; chain.setAttribute('d', `M902 432C${n(870 - x * 0.1)} ${n(600 + y * 0.2)} ${n(780 + x * 0.4)} ${n(420 + y * 0.5)} ${n(px)} ${n(py)}`); pen.style.transform = `translate(${n(x)}px, ${n(y)}px)`; };
  const n = (v) => Math.round(v * 10) / 10;
  const glide = (x, y, ms) => new Promise((done) => { if (still.matches) { hang(x, y); return done(); } const [a, b] = off, t0 = performance.now(); const go = (t) => { const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; hang(a + (x - a) * e, b + (y - b) * e); k < 1 ? requestAnimationFrame(go) : done(); }; requestAnimationFrame(go); });
  pen.style.transition = 'none';
  offer.addEventListener('click', async () => {
    if (busy) return; busy = true; osay.textContent = ''; await glide(-150, 70, 900); await wait(still.matches ? 300 : 500); await glide(-138, 84, 260); await wait(200); await glide(-120, 66, 300); await wait(still.matches ? 300 : 700);
    osay.textContent = lines[tries++ % lines.length]; await glide(0, 0, 1100); offer.textContent = 'Offer it again'; busy = false;
  });

  /* ---- January to July ---- */
  const month = $('#month'), apron = $('#apron'), out = $('#month-out'), msay = $('#month-say'); let touched = false;
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July'], spr = [0, 0, 0.5, 1, 1, 0.5, 0], sum = [0, 0, 0, 0, 0.35, 0.8, 1];
  const words = ['The day the truce was due to run out.', 'Still parked.', 'Still parked. The snow is going.', 'Still parked. The trees have noticed.', 'Still parked. Mind the daisies.', 'Still parked. Nearly there.', 'The new last day of the truce: 10 July 2027.'];
  const setMonth = (v, quick) => { month.value = v; month.setAttribute('aria-valuetext', '10 ' + names[v]); msay.textContent = words[v]; apron.style.setProperty('--spr', spr[v] * (1 - sum[v])); apron.style.setProperty('--sum', sum[v]); apron.style.setProperty('--m', v / 6); const f = $$('.fl', out)[1]; if (quick) { f.textContent = names[v]; } else spin(f, names[v], 4); };
  month.addEventListener('input', () => { touched = true; setMonth(+month.value); });
  seen(apron, async () => { if (still.matches) return setMonth(6, true); await wait(900); for (let i = 1; i <= 6; i++) { if (touched) return; setMonth(i); await wait(850); } }, 0.55);

  /* ---- the exchange board ---- */
  if (!still.matches) seen($('#rates'), () => $$('.fl', $('#rates')).forEach((f, i) => { setTimeout(() => f.classList.add('flick'), i * 120); setTimeout(() => f.classList.remove('flick'), i * 120 + 480); }), 0.5); /* the figures themselves never change */
  if (!still.matches) seen($('#clerk'), () => $$('.coins ellipse').forEach((c, i) => c.animate([{ transform: 'translateY(-260px)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 26, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'backwards' })), 0.5);

  /* ---- toggles ---- */
  const toggle = (btn, el, cls, no, yes) => { const b = $(btn), t = $(el); b.addEventListener('click', () => { const v = t.classList.toggle(cls); b.setAttribute('aria-pressed', v); b.textContent = v ? yes : no; }); };
  toggle('#blinds', '#cabin', 'is-dark', 'Pull down the blinds', 'Look out again');

  /* ---- day 5,112 ---- */
  const rover = $('.rover'), mars = $('#mars'), odo = $('#odo'), drive = $('#drive'); let roving = false;
  const digit = $$('.fl', odo).at(-1), record = async () => {
    if (roving) return; if (still.matches) { digit.textContent = '1'; await wait(700); digit.textContent = '2'; return; } roving = true; drive.disabled = true; digit.textContent = '1'; again(rover, 'is-drive'); again(mars, 'is-sol');
    await wait(4900); spin(digit, '2', 5); await wait(700); drive.disabled = false; drive.textContent = 'Drive it again'; roving = false;
  };
  drive.addEventListener('click', record); if (!still.matches) seen($('.odo'), record, 1);

  /* ---- baggage reclaim: cases go round, behind the hatch and in front ---- */
  const back = $('#crs-back'), front = $('#crs-front'), cases = $$('.crs').map((el) => ({ el, a: +el.dataset.a })), stop = $('#stop'); let rolling = !still.matches, look = false, t1 = 0;
  const lay = () => cases.forEach((c) => { const s = Math.sin(c.a), k = 0.86 + 0.156 * (s + 1); c.el.setAttribute('transform', `translate(${n(800 + Math.cos(c.a) * 588)} ${n(392 + s * 118)}) scale(${k.toFixed(3)})`); const home = s < 0 ? back : front; if (c.el.parentNode !== home) home.append(c.el); });
  const sortDepth = () => [back, front].forEach((g) => [...g.children].map((el) => cases.find((c) => c.el === el)).sort((p, q) => Math.sin(p.a) - Math.sin(q.a)).forEach((c, i) => { if (g.children[i] !== c.el) g.insertBefore(c.el, g.children[i]); }));
  const roll = (t) => { if (!rolling || !look) { t1 = 0; return; } if (t1) { const d = Math.min(60, t - t1) / 1000 * 0.17; cases.forEach((c) => { c.a -= d; }); lay(); sortDepth(); } t1 = t; requestAnimationFrame(roll); };
  $('#reclaim').addEventListener('look', (e) => { const was = look; look = e.detail; if (look && !was) requestAnimationFrame(roll); });
  if (still.matches) { stop.textContent = 'Move the belt'; }
  stop.addEventListener('click', () => {
    if (still.matches) { cases.forEach((c) => { c.a -= 0.35; }); lay(); sortDepth(); return; }
    rolling = !rolling; stop.setAttribute('aria-pressed', !rolling); stop.textContent = rolling ? 'Stop the belt' : 'Start the belt'; if (rolling) requestAnimationFrame(roll);
  });

  /* ---- and off it goes ---- */
  const end = $('#conclusion'), go = $('#go');
  go.addEventListener('click', () => { const on = !end.classList.contains('is-gone'); end.classList.toggle('is-gone', on); go.textContent = on ? 'Bring it back' : 'Let the plane go'; if (on && matchMedia('(max-width: 56rem), (max-aspect-ratio: 1/1)').matches) $('.end__art').scrollIntoView({ block: 'center' }); });
})();

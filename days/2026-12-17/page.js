/* Thursday 17 December 2026: a building cut open, with a lift. The page reads in full without this file. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the vote: seats light up, the bar passes two thirds ---------- */
  const seatsEl = $('#seats');
  const seats = $$('use', seatsEl);
  const dome = $('#dome');
  const board = { house: $('#b-house'), yes: $('#b-yes'), no: $('#b-no'), bar: $('#b-bar'), need: $('#b-need') };
  const original = seats.map((s) => s.getAttribute('class'));
  const votes = {
    house: { name: 'House of Representatives', yes: 415, no: 5, next: 'for the Senate’s vote', live: 'The House voted 415 to 5 to override the veto.' },
    senate: { name: 'The Senate', yes: 98, no: 1, next: 'for the House vote', live: 'The Senate voted 98 to 1 to override the veto.' }
  };
  let chamber = 'house', raf = 0;

  function seatPlan(name) {
    if (name === 'house') { seats.forEach((s, i) => s.setAttribute('class', original[i])); return; }
    // the Senate has 100 seats: keep an even scatter of the big ones
    const step = seats.length / 100;
    const chosen = new Set(Array.from({ length: 100 }, (_, i) => Math.floor(i * step)));
    let k = 0;
    seats.forEach((s, i) => {
      if (!chosen.has(i)) { s.setAttribute('class', 'off'); return; }
      s.setAttribute('class', k === 71 ? 'n' : k === 23 ? 'b' : 'y');
      k += 1;
    });
  }
  function show(yes, no, share) {
    board.yes.textContent = yes;
    board.no.textContent = no;
    board.bar.style.transform = 'scaleX(' + share.toFixed(4) + ')';
  }
  function finish(v) {
    seatsEl.classList.remove('is-voting');
    show(v.yes, v.no, v.yes / (v.yes + v.no));
    board.need.textContent = 'past two thirds';
    $('#vote-live').textContent = v.live;
  }
  function vote(name) {
    const v = votes[name];
    chamber = name;
    cancelAnimationFrame(raf);
    dome.classList.remove('is-passed');
    seatPlan(name);
    board.house.textContent = v.name;
    board.need.textContent = 'two thirds needed';
    $('#strike-next').textContent = v.next;
    if (reduce) { finish(v); return; }
    seatsEl.classList.add('is-voting');
    seats.forEach((s) => s.classList.remove('on'));
    const queue = seats.filter((s) => s.classList.contains('y') || s.classList.contains('n'));
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
    const total = queue.length, len = 3600;
    let done = 0, yes = 0, no = 0, passed = false, t0 = 0;
    show(0, 0, 0);
    const tick = (t) => {
      if (!t0) t0 = t;
      const x = Math.min(1, (t - t0) / len);
      const target = Math.round(total * (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2));
      while (done < target) {
        const s = queue[done];
        s.classList.add('on');
        if (s.classList.contains('y')) yes += 1; else no += 1;
        done += 1;
      }
      show(yes, no, yes / total);
      if (!passed && yes / total > 2 / 3) { passed = true; dome.classList.add('is-passed'); board.need.textContent = 'past two thirds'; }
      if (x < 1) raf = requestAnimationFrame(tick); else finish(v);
    };
    raf = requestAnimationFrame(tick);
  }
  const strike = $('#strike');
  strike.addEventListener('click', () => {
    strike.classList.remove('is-down');
    void strike.offsetWidth;
    strike.classList.add('is-down');
    setTimeout(() => vote(chamber === 'house' ? 'senate' : 'house'), reduce ? 0 : 330);
  });
  if (!reduce) { seatsEl.classList.add('is-voting'); show(0, 0, 0); setTimeout(() => vote('house'), 500); }

  /* ---------- rooms wake up when you reach them ---------- */
  const replay = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
  const wake = (el) => {
    el.classList.add('in');
    if (el.id === 'desk') el.classList.add('run');
    const later = (fn, ms) => (reduce ? 0 : setTimeout(fn, ms));
    const book = $('.book', el); if (book && !reduce) { book.setAttribute('aria-pressed', 'false'); later(() => book.setAttribute('aria-pressed', 'true'), 1300); }
    const doors = $('.cinema-btn', el); if (doors) { if (reduce) doors.setAttribute('aria-pressed', 'true'); else later(() => doors.setAttribute('aria-pressed', 'true'), 700); }
  };
  const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { wake(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -22% 0px', threshold: 0.12 });
  $$('[data-scene]').forEach((el) => io.observe(el));

  /* ---------- the lift ---------- */
  const lift = $('#lift'), cabNo = $('#cab-no'), pile = $('#pile'), wheel = $('.wheel');
  const floors = $$('.floor');
  const links = $$('.panel a[data-to]');
  let ticking = false;
  function ride() {
    ticking = false;
    const mid = innerHeight / 2;
    let now = 8, inside = false;
    for (const f of floors) {
      const r = f.getBoundingClientRect();
      if (r.top <= mid + 40) { now = +f.dataset.floor; inside = r.top < mid - 60 && r.bottom > mid + 60; }
    }
    if (cabNo.textContent !== String(now)) cabNo.textContent = now;
    lift.classList.toggle('is-moving', !inside);
    pile.style.setProperty('--pile', (0.12 + (8 - now) * 0.108).toFixed(3));
    links.forEach((a) => { if (+a.dataset.to === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (!reduce && scrollY < innerHeight * 1.2) wheel.style.setProperty('--wheel', (scrollY * 0.7).toFixed(0) + 'deg');
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(ride); } }, { passive: true });
  addEventListener('resize', ride);
  ride();
  lift.addEventListener('click', (e) => { if (e.target.closest('.panel a')) lift.open = false; });
  document.addEventListener('click', (e) => { if (lift.open && !lift.contains(e.target)) lift.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lift.open) { lift.open = false; $('summary', lift).focus(); } });

  /* ---------- things to press ---------- */
  const toggle = (btn, fn) => btn.addEventListener('click', () => { const on = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', on); fn(on); });

  $('#stamp').addEventListener('click', () => replay($('#desk'), 'run'));
  toggle($('#chip-switch'), (off) => { $('#exhibit').classList.toggle('is-dead', off); $('#chip-label').textContent = off ? 'Switch it back on' : 'Switch the chip off'; });
  toggle($('#dust'), (on) => { $('#dust-label').textContent = on ? 'Put the sheet back' : 'Lift the dust sheet'; });
  toggle($('#stop'), (on) => { $('#pater').classList.toggle('is-stopped', on); $('#pater-note').hidden = !on; $('#stop-label').textContent = on ? 'Start again' : 'Stop the scroll'; });
  toggle($('#swing'), (on) => {
    const m = $('.member.swing');
    m.classList.add('is-flipping');
    setTimeout(() => { m.classList.toggle('up', on); m.classList.toggle('hold', !on); m.classList.remove('is-flipping'); }, reduce ? 0 : 190);
    $('#bank-note').textContent = on ? 'One vote the other way, and the rate goes up. That did not happen.' : 'The Bank of England’s nine: five to hold, four to raise.';
    $('#swing').textContent = on ? 'Move it back' : 'Move one vote';
  });
  toggle($('#book'), () => {});
  toggle($('#cinema'), () => {});

  const rockets = $('#rockets'), launch = $('#launch'), launchNote = $('#launch-note');
  launch.addEventListener('click', () => {
    if (rockets.classList.contains('is-launched')) { rockets.classList.remove('is-launched'); launch.textContent = 'Launch both'; launchNote.textContent = 'California on the left, French Guiana on the right.'; return; }
    rockets.classList.add('is-launched');
    launch.textContent = 'Back to the pad';
    launchNote.textContent = 'One went. The other is still waiting.';
  });

  // Thursday's drawer: push it shut and it comes open again
  const drawer = $('.drawer'), cabinetLabel = $('#cabinet-label');
  let shut = 0;
  $('#cabinet').addEventListener('click', () => {
    clearTimeout(shut);
    drawer.classList.add('is-shut');
    cabinetLabel.textContent = 'Closed';
    shut = setTimeout(() => { drawer.classList.remove('is-shut'); cabinetLabel.textContent = 'Not quite. Try again'; }, 1100);
  });

  root.classList.add('js');
  window.__dayReady = true;
})();

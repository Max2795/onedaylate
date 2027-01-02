// The small things to try on the shelf and in the drawers. The globe lives in src/ (built into vendor/globe.js).
(() => {
  const $ = (s) => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const again = (el, c) => { if (!el) return; el.classList.remove(c); void el.getBoundingClientRect(); el.classList.add(c); };

  // Britain: nobody born on or after 1 January 2009, so the age goes up by one each year.
  const year = $('#year');
  const age = () => { const a = year.value - 2009; $('#year-say').textContent = year.value; $('#age-say').textContent = `The youngest legal buyer is ${a}.`; $('#age-tag').textContent = a; $('#mark').style.transform = `translateY(${-5 * (a - 18)}px)`; };
  year.addEventListener('input', age); age();

  // New York and California: one second is one day.
  const sand = $('#sand'), parts = [0, 1].map((i) => ['top', 'bot', 'run'].map((k) => sand.querySelector(`[data-${k}="${i}"]`))), DAYS = [3, 15], tall = [128, 262];
  const pour = (t) => parts.forEach(([top, bot, run], i) => { const f = Math.min(1, t / DAYS[i]), h = tall[i] * 0.33; top.style.transform = `translateY(${(h * f).toFixed(2)}px)`; bot.style.transform = `translateY(${(-h * 0.92 * f + (f < 0.02 ? 4 : 0)).toFixed(2)}px)`; run.style.opacity = f > 0 && f < 1 ? 1 : 0; });
  let t0 = 0, raf = 0; const say = $('#sand-say');
  const flow = (now) => { if (!t0) t0 = now; const t = (now - t0) / 1000; pour(t); const d = Math.min(15, Math.floor(t)), text = d < 1 ? 'One second here is one day.' : d < 3 ? `Day ${d}.` : d < 15 ? `Day ${d}. New York already has its report.` : 'Day 15. California gets its report too.'; if (say.textContent !== text) say.textContent = text; raf = t < 15.2 ? requestAnimationFrame(flow) : 0; };
  const turn = () => { cancelAnimationFrame(raf); t0 = 0; if (still) { pour(3); say.textContent = 'Day 3. New York already has its report.'; } else raf = requestAnimationFrame(flow); };
  pour(still ? 3 : 0); if (still) say.textContent = 'Day 3. New York already has its report.';
  $('#turn').addEventListener('click', turn);

  // America: dinner for the monster.
  $('#hat').addEventListener('click', (e) => { const on = $('#mon').classList.toggle('fed'); e.currentTarget.setAttribute('aria-pressed', on); $('#hat-say').textContent = on ? 'He says it needs salt.' : 'He has been waiting since 1931.'; });

  // Google: the shop that is shut.
  let tries = 0; const shut = ['Still New Year’s Day.', 'It was closed a moment ago too.', 'The card says Monday.'];
  $('#door').addEventListener('click', () => { again($('#shop'), 'rattle'); $('#door-say').textContent = shut[tries++ % 3]; });

  // The Last Shelf: lose shelves one by one, the red book stays somewhere.
  const red = [...document.querySelectorAll('.books[data-red]')], rest = [...document.querySelectorAll('.books:not([data-red])')]; const order = [red[0], rest[2], red[2], rest[5], red[1]]; let lost = 0;
  const words = ['no shelves', 'one shelf', 'two shelves', 'three shelves', 'four shelves'];
  $('#lose').addEventListener('click', (e) => { if (lost === order.length) { order.forEach((b) => b.classList.remove('gone')); lost = 0; } else order[lost++].classList.add('gone'); const left = red.filter((b) => !b.classList.contains('gone')).length; $('#lose-say').textContent = lost === order.length ? 'Five shelves lost. The red book is still here.' : `The red book is on ${words[left]}.`; e.currentTarget.textContent = lost === order.length ? 'Put them back' : 'Lose a shelf'; });

  // The dinosaur phone: day 20.
  const num = $('#d-num'), top = $('#d-top'), bot = $('#d-bot'), art = $('#dino-art'), wait = $('#wait'), ds = $('#dino-say'); let day = 9, timer = 0;
  const show = (a, b, c) => { top.textContent = a; num.textContent = b; bot.textContent = c; };
  wait.addEventListener('click', () => {
    if (timer) return; if (day === 20) { day = 9; show('On for', 9, 'days'); ds.textContent = 'Nine days and a bit on the clock.'; wait.textContent = 'Leave it on'; art.classList.remove('calling'); return; }
    const step = () => { day++; show('On for', day, 'days'); if (day < 20) { timer = setTimeout(step, still ? 0 : 170); return; } ds.textContent = 'Day 20. It tries to report.'; if (!still) again(art, 'calling'); timer = setTimeout(() => { show('No SIM', ':(', 'card'); ds.textContent = 'No SIM card, so nobody answers.'; wait.textContent = 'Switch it off'; timer = 0; }, still ? 0 : 1300); };
    step();
  });

  // The licence stamp.
  $('#check').addEventListener('click', () => again($('#stamp'), 'thump'));

  // Start things when they come into view.
  if ('IntersectionObserver' in window && !still) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); if (e.target.id === 'sand') turn(); else again(e.target, 'thump'); }), { threshold: 0.6 }); io.observe(sand); io.observe($('#stamp')); }
})();

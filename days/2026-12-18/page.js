/* Receipts: all motion for the 18 December 2026 page. Plain script, no build. */
(() => {
  'use strict';
  window.__dayReady = true;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- headline: struck letter by letter, like a print head ---------- */
  const title = $('#hero-title');
  function splitTitle() {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.textContent = '';
    let i = 0;
    text.split(' ').forEach((word, n, all) => {
      const w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach((letter) => {
        const c = document.createElement('span');
        c.className = 'ch';
        c.style.setProperty('--i', i++);
        c.textContent = letter;
        w.append(c);
      });
      title.append(w);
      if (n < all.length - 1) title.append(' ');
    });
    title.classList.add('is-split');
  }

  /* ---------- the till: the receipt feeds out while the display counts ---------- */
  const roll = $('#roll'), vfd1 = $('#vfd-1'), vfd2 = $('#vfd-2');
  const RUNG = [
    ['Item 1 of 6', '3 lawsuits'],
    ['Item 2 of 6', 'Wall St up again'],
    ['Item 3 of 6', 'Record expiry'],
    ['Item 4 of 6', 'Small print'],
    ['Item 5 of 6', 'Japan rates'],
    ['Item 6 of 6', 'Doomsday']
  ];
  const DONE = ['6 items', 'One long Friday'];
  const FEED_MS = 3200;
  let timers = [];
  function show(pair) { vfd1.textContent = pair[0]; vfd2.textContent = pair[1]; }
  function print() {
    timers.forEach(clearTimeout);
    timers = [];
    if (reduce) { roll.classList.add('is-done'); show(DONE); return; }
    roll.classList.remove('is-printing', 'is-done');
    void roll.offsetWidth; // restart the feed
    roll.style.setProperty('--feed-ms', FEED_MS + 'ms');
    roll.classList.add('is-printing');
    show(['Printing', 'Friday 18 Dec']);
    // the items sit in the middle of the paper, so they pass the slot between about 30% and 85% of the feed
    RUNG.forEach((pair, i) => {
      timers.push(setTimeout(() => show(pair), FEED_MS * (0.3 + (0.55 * i) / RUNG.length)));
    });
    timers.push(setTimeout(() => {
      roll.classList.remove('is-printing');
      roll.classList.add('is-done');
      show(DONE);
    }, FEED_MS + 80));
  }

  /* ---------- figures that print themselves, one character at a time ---------- */
  // The text stays in the page as written until its slip scrolls into view, so it is never lost
  // to a reader, a printer or a script that stops half way.
  function typeOut(el, delay) {
    const text = el.textContent;
    const on = document.createElement('span'), off = document.createElement('span');
    off.className = 'p-off';
    off.setAttribute('aria-hidden', 'true');
    off.textContent = text;
    el.textContent = '';
    el.append(on, off);
    const step = Number(el.dataset.printMs) || 45;
    let n = 0;
    const tick = () => {
      n++;
      on.textContent = text.slice(0, n);
      off.textContent = text.slice(n);
      if (n < text.length) setTimeout(tick, step);
      else el.textContent = text;
    };
    setTimeout(tick, delay);
  }
  function prints() {
    if (reduce) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        $$('[data-print]', e.target).forEach((el, i) => typeOut(el, 450 + i * 90));
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
    new Set($$('[data-print]').map((el) => el.closest('.paper'))).forEach((h) => h && io.observe(h));
  }

  /* ---------- barcodes, drawn from the characters of the figure beside them ---------- */
  function barcodes() {
    $$('.code').forEach((card) => {
      const el = $('.code__bars', card), text = $('b', card).textContent;
      const add = (w, ink) => {
        const b = document.createElement(ink ? 'i' : 'span');
        b.style.flex = w + ' 1 0';
        el.append(b);
      };
      add(2, true); add(2, false); add(2, true); add(3, false); // guard bars
      [...text].forEach((ch, i) => {
        const v = ch.charCodeAt(0);
        add(1 + (v % 4), true);
        add(1 + ((v >> 2) % 3), false);
        add(1 + ((v >> 4) % 4), true);
        add(2 + (i % 2), false);
        add(1 + ((v >> 1) % 3), true);
        add(1 + (v % 2), false);
      });
      add(2, true); add(2, false); add(2, true);
    });
  }

  /* ---------- reveal on scroll ---------- */
  function reveals() {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  /* ---------- top strip: slip counter and paper used ---------- */
  function feedCounter() {
    const secs = $$('[data-slip]');
    const no = $('#feed-no'), name = $('#feed-name'), bar = $('#progress');
    let ticking = false, current = -1;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      let idx = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) idx = i; });
      if (idx !== current) {
        current = idx;
        no.textContent = 'Slip ' + (idx + 1) + ' of ' + secs.length;
        name.textContent = secs[idx].dataset.slip;
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* ---------- the queue: now serving ---------- */
  function queue() {
    const slips = $$('.queue__grid [data-q]');
    const no = $('#serving-no'), what = $('#serving-what'), btn = $('#serving-next');
    let i = 0, auto = null;
    const call = (n) => {
      i = (n + slips.length) % slips.length;
      no.textContent = String(i + 1).padStart(2, '0');
      what.textContent = slips[i].dataset.q;
      slips.forEach((s, k) => s.classList.toggle('is-called', k === i));
    };
    btn.addEventListener('click', () => { clearInterval(auto); call(i + 1); });
    call(0);
    if (reduce) return;
    // walks the queue once on its own, then waits for the button
    new IntersectionObserver(([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let left = slips.length - 1;
      auto = setInterval(() => {
        call(i + 1);
        if (--left <= 0) clearInterval(auto);
      }, 2200);
    }, { threshold: 0.6 }).observe($('#serving'));
  }

  /* ---------- the tear-off at the end ---------- */
  function tear() {
    const btn = $('#tear-btn'), stub = $('#stub');
    btn.addEventListener('click', () => {
      const open = stub.hidden;
      stub.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Put it back on the roll' : 'Tear off the receipt';
    });
  }

  /* ---------- go ---------- */
  splitTitle();
  barcodes();
  reveals();
  prints();
  feedCounter();
  queue();
  tear();
  $('#print-again').addEventListener('click', print);
  requestAnimationFrame(() => { title.classList.add('is-go'); print(); });
})();

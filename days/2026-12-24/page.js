/* All is calm, almost: the crane, the kit of parts, the phone, 259 windows, the cracker, nine pairs of glasses,
   the time clock, seventeen punts, the parcels, a carol, six baubles, and the switch at the end. */
(() => {
  window.__dayReady = true;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, still.matches ? Math.min(ms, 60) : ms));
  const seen = (el, fn, at = 0.4) => { if (!el) return; const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: at }); o.observe(el); };
  const again = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

  /* ---- scenes stand still when nobody is looking ---- */
  const lookout = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '80px' });
  $$('.play').forEach((el) => lookout.observe(el));

  /* ---- the crane: fourth tier, then the top with its star, then from the start again ---- */
  const hero = $('.hero'), lower = $('#lower'); let up = 0;
  lower.addEventListener('click', async () => {
    lower.disabled = true;
    if (up === 0) { hero.classList.add('has-4'); await wait(2500); hero.classList.add('free-4'); await wait(900); up = 1; lower.textContent = 'Lower the top'; }
    else if (up === 1) { hero.classList.add('has-5'); await wait(2500); hero.classList.add('free-5'); await wait(500); up = 2; lower.textContent = 'Take it down again'; }
    else { hero.classList.remove('has-4', 'has-5', 'free-4', 'free-5'); await wait(2400); up = 0; lower.textContent = 'Lower the next tier'; }
    lower.disabled = false;
  });

  /* ---- the kit: apart, together ---- */
  const kit = $('#kit'), fit = $('#fit');
  fit.addEventListener('click', () => { const on = kit.classList.toggle('is-fit'); fit.setAttribute('aria-pressed', on); fit.textContent = on ? 'Take it apart' : 'Put it together'; });

  /* ---- a selfie with the tree ---- */
  const snap = $('#snap'), beirut = $('.beirut__art'), shootSay = $('#shoot-say'); let pose = 1;
  const says = { 1: 'The family again.', 2: 'Hands up. Good one.', 3: 'The crew that put it up.' };
  $('#shoot').addEventListener('click', () => {
    pose = pose % 3 + 1;
    if (!still.matches) [$('.shutter', snap), $('.flash', beirut)].forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 620, easing: 'ease-out' }));
    snap.classList.remove('pose-2', 'pose-3'); if (pose > 1) snap.classList.add('pose-' + pose); shootSay.textContent = says[pose];
  });

  /* ---- 259 windows ---- */
  const town = $('#town'), tn = $('#town-n'), tw = $('#town-w'), tb = $$('.switches .btn');
  const T = { before: ['0', 'windows dark'], out: ['259,011', 'without power'], back: ['186,513', 'without power'] };
  const power = (k) => { town.classList.remove('t-before', 't-out', 't-back'); town.classList.add('t-' + k); [tn.textContent, tw.textContent] = T[k]; tb.forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === k)); };
  let chose = false; tb.forEach((b) => b.addEventListener('click', () => { chose = true; power(b.dataset.t); }));
  if (!still.matches) { power('before'); seen(town, async () => { await wait(1300); if (!chose) power('out'); await wait(4200); if (!chose) power('back'); }, 0.5); }

  /* ---- the cracker ---- */
  const cracker = $('#cracker'), pull = $('#pull');
  pull.addEventListener('click', async () => {
    if (cracker.classList.contains('is-open')) { cracker.classList.remove('is-open'); pull.textContent = 'Pull the cracker'; return; }
    pull.disabled = true; cracker.classList.add('is-tense'); await wait(900); cracker.classList.remove('is-tense'); cracker.classList.add('is-open'); await wait(700); pull.disabled = false; pull.textContent = 'Try another one';
  });

  /* ---- which pair is filming? ---- */
  const LIVE = 6, say = $('#shelf-say'), looks = $$('.look'); let tries = 0;
  const no = ['Not that one.', 'No. That one is only a pair of glasses.', 'Also just glasses.', 'Still no. Look near the hinges.'];
  looks.forEach((b) => b.addEventListener('click', () => {
    if (looks[LIVE].classList.contains('is-yes')) { looks.forEach((l) => l.classList.remove('is-yes', 'is-no')); tries = 0; }
    if (+b.dataset.i === LIVE) { b.classList.add('is-yes'); say.textContent = 'That one. The small dot by the hinge is its recording light.' + (tries > 1 ? ' It took you ' + (tries + 1) + ' tries.' : ''); }
    else { b.classList.add('is-no'); say.textContent = no[Math.min(tries++, 3)]; }
  }));

  /* ---- Santa's card ---- */
  const clock = $('#clockin'), punch = $('#punch'); const stampIt = () => { if (!still.matches) again(clock, 'is-in'); };
  punch.addEventListener('click', stampIt); seen(clock, stampIt, 0.6);

  /* ---- seventeen punts, then one pass ---- */
  const pitch = $('#pitch'), chain = $('#chain'), kick = $('#kick'), ball = $('#ball'), punts = $('#punts'), hou = $('#hou'); const arcs = $$('.arcs .arc'), last = $('#lastpass'), links = $$('.lk', chain); let flying = false;
  const fly = (path, ms) => new Promise((done) => {
    path.classList.add('is-flown'); const len = path.getTotalLength(), t0 = performance.now();
    const go = (t) => { const k = Math.min(1, (t - t0) / ms), p = path.getPointAtLength(len * k); ball.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(k * 720).toFixed(0)})`); k < 1 ? requestAnimationFrame(go) : done(); };
    requestAnimationFrame(go);
  });
  const game = async () => {
    if (flying) return; if (still.matches) { ball.setAttribute('transform', 'translate(1190 668)'); return; }
    flying = true; kick.disabled = true; [...arcs, last].forEach((a) => a.classList.remove('is-flown')); links.forEach((l) => l.classList.remove('is-on')); pitch.classList.add('is-playing'); chain.classList.add('is-counting'); punts.textContent = '0'; hou.textContent = '?'; await wait(400);
    for (let i = 0; i < arcs.length; i++) { await fly(arcs[i], 300); punts.textContent = i + 1; links[i].classList.add('is-on'); await wait(40); }
    kick.textContent = '46 seconds left'; await wait(900); await fly(last, 1100); hou.textContent = '17'; kick.textContent = 'Play it again'; kick.disabled = false; flying = false;
  };
  kick.addEventListener('click', game);

  /* ---- the parcels open as you reach them ---- */
  const boxes = $$('.box'); if (!still.matches) boxes.forEach((b) => { b.classList.add('is-shut'); seen($('.box__top', b), () => setTimeout(() => b.classList.remove('is-shut'), 250), 0.7); });

  /* ---- a carol on a very small chip: Jingle Bells, first line ---- */
  const carol = $('#carol'), csay = $('#carol-say'), cbox = $('.box--carol'); let ctx, playing = 0;
  const tune = [[76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4], [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1], [76, 1], [76, 1.5], [76, 0.5], [79, 1], [79, 1], [77, 1], [74, 1], [72, 4]];
  const hush = () => { clearTimeout(playing); playing = 0; if (ctx) { ctx.close(); ctx = null; } cbox.classList.remove('is-singing'); carol.textContent = 'Play a carol'; };
  carol.addEventListener('click', () => {
    if (playing) { hush(); csay.textContent = 'With sound, on our own small chip.'; return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { csay.textContent = 'This browser cannot play sound.'; return; }
    ctx = new AC(); let t = ctx.currentTime + 0.08; const beat = 0.27;
    tune.forEach(([m, b]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 440 * 2 ** ((m - 69) / 12); g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.0008, t + b * beat * 0.95); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + b * beat); t += b * beat; });
    cbox.classList.add('is-singing'); carol.textContent = 'Stop'; csay.textContent = 'Jingle Bells, 1857. The chip is ours, not the one in the post.';
    playing = setTimeout(hush, (t - ctx.currentTime + 0.3) * 1000);
  });

  /* ---- the baubles swing when touched ---- */
  const push = (b) => { if (!still.matches && !b.classList.contains('swing')) b.classList.add('swing'); };
  $$('.ball').forEach((b) => { b.addEventListener('pointerenter', () => push(b)); b.addEventListener('click', () => push(b)); b.addEventListener('animationend', () => b.classList.remove('swing')); });
  seen($('#balls'), () => $$('.ball').forEach((b, i) => setTimeout(() => push(b), i * 130)), 0.4);

  /* ---- the switch ---- */
  const end = $('.end'), lights = $('#lights'); let ceremony = 0;
  const lit = (on) => { end.classList.toggle('is-off', !on); lights.textContent = on ? 'Do it again' : 'Switch on the lights'; };
  const turnOn = async () => { clearTimeout(ceremony); if (!end.classList.contains('is-off')) { lit(false); await wait(900); } lit(true); };
  lights.addEventListener('click', turnOn);
  if (!still.matches) { lit(false); seen(lights, () => { ceremony = setTimeout(() => { if (end.classList.contains('is-off')) lit(true); }, 3500); }, 1); }
})();

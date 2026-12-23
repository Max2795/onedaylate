/* On a day page: fills <nav id="day-nav" data-date="YYYY-MM-DD"> with links to the day before and after,
   and puts a "Share this page" button in <div data-follow> after the conclusion (or in the nav, if a page has none). */
(() => {
  const nav = document.getElementById('day-nav');
  if (!nav) return;

  const days = window.DAYS || [];
  const i = days.findIndex((d) => d.date === nav.dataset.date);
  const label = (d) => new Date(d.date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const link = (d, text) => {
    const a = document.createElement('a');
    a.className = 'btn btn--ghost';
    a.href = '../../' + d.path + 'index.html';
    a.textContent = text + ': ' + label(d);
    return a;
  };
  if (i >= 0) {
    const older = days[i + 1], newer = days[i - 1];
    if (older) nav.prepend(link(older, 'Earlier'));
    if (newer) nav.append(link(newer, 'Later'));
  }

  const slot = document.querySelector('[data-follow]');
  if (slot) slot.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;margin-top:24px';
  const share = document.createElement('button');
  share.type = 'button';
  share.className = 'btn btn--ghost';
  share.textContent = 'Share this page';
  share.setAttribute('aria-live', 'polite');
  let back = 0;
  const say = (text) => { share.textContent = text; clearTimeout(back); back = setTimeout(() => { share.textContent = 'Share this page'; }, 2600); };
  share.addEventListener('click', async () => {
    const own = document.querySelector('link[rel="canonical"]');
    const url = own ? own.href : location.href;
    // Phones open their own share sheet; computers get the link copied.
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: document.title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); say('Link copied'); } catch { window.prompt('Copy this link:', url); }
  });
  (slot || nav).append(share);
})();

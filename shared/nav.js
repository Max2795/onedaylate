/* Fills <nav id="day-nav" data-date="YYYY-MM-DD"> on a day page with links to the day before and after. */
(() => {
  const nav = document.getElementById('day-nav');
  const days = window.DAYS || [];
  if (!nav || !days.length) return;
  const i = days.findIndex((d) => d.date === nav.dataset.date);
  if (i < 0) return;
  const label = (d) => new Date(d.date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const link = (d, text) => {
    const a = document.createElement('a');
    a.className = 'btn btn--ghost';
    a.href = '../../' + d.path + 'index.html';
    a.textContent = text + ': ' + label(d);
    return a;
  };
  const older = days[i + 1], newer = days[i - 1];
  if (older) nav.prepend(link(older, 'Earlier'));
  if (newer) nav.append(link(newer, 'Later'));
})();

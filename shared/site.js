/* Site-wide switches, loaded on every page. Fill in a value to turn a feature on. */
window.SITE = {
  // GoatCounter site code: the "onedaylate" in https://onedaylate.goatcounter.com. Empty = no statistics.
  goatcounter: '',
  // Buttondown username: the "onedaylate" in https://buttondown.com/onedaylate. Empty = no sign-up form.
  buttondown: ''
};

(() => {
  const S = window.SITE;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';

  // Statistics: GoatCounter, no cookies, no personal data. Never counts local previews.
  if (S.goatcounter && !local) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = 'https://' + S.goatcounter + '.goatcounter.com/count';
    document.head.append(s);
  }

  // About page: privacy notes that are only true while a feature is on.
  document.querySelectorAll('[data-if]').forEach((el) => { el.hidden = !S[el.dataset.if]; });

  if (!S.buttondown) return;
  const action = 'https://buttondown.com/api/emails/embed-subscribe/' + encodeURIComponent(S.buttondown);

  // Start page: reveal the sign-up block.
  const block = document.getElementById('subscribe');
  if (block) {
    block.hidden = false;
    const form = block.querySelector('form');
    if (form) form.action = action;
  }

  // Day pages: a link to the sign-up block, after the conclusion or next to the earlier/later links.
  const place = document.querySelector('[data-follow]') || document.getElementById('day-nav');
  if (place) {
    const a = document.createElement('a');
    a.className = 'btn btn--ghost';
    a.href = '../../index.html#subscribe';
    a.textContent = 'New pages by email';
    place.append(a);
  }
})();

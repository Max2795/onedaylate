/* page.js: the shed doors at the end. Everything else lives with its own scene. */
(() => {
  'use strict';
  const end = document.getElementById('procession'); if (!end) return;
  if (!window.Stage || window.Stage.still || !('IntersectionObserver' in window)) { end.classList.add('is-open'); return; }
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.intersectionRatio > 0.4)) { end.classList.add('is-open'); io.disconnect(); } }, { threshold: [0.4, 0.6] }); io.observe(end);
})();

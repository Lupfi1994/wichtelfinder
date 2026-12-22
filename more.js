/* Lange Ideen-Listen: zeigt weitere Karten in Schritten von 48 (Karten stehen für Suchmaschinen bereits im HTML). */
(() => {
  const btn = document.querySelector('[data-more]');
  const grid = document.querySelector('[data-more-grid]');
  if (!btn || !grid) return;
  btn.addEventListener('click', () => {
    const rest = grid.querySelectorAll('.card[hidden]');
    [...rest].slice(0, 48).forEach((c, i) => { c.style.animationDelay = Math.min(i, 12) * 30 + 'ms'; c.hidden = false; });
    const left = rest.length - 48;
    if (left > 0) btn.querySelector('span').textContent = left; else btn.parentNode.remove();
  });
})();

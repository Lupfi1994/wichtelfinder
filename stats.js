/* Cookielose Besucherstatistik (GoatCounter): zählt Seitenaufrufe und Klicks auf Amazon-Links.
   Keine Cookies, keine IP-Speicherung beim Anbieter. Aktiv nur, wenn build.js <meta name="stats"> setzt (CONFIG.stats). */
(() => {
  const host = document.querySelector('meta[name="stats"]')?.content;
  if (!host || location.hostname !== 'wichtelfinder.de' || navigator.webdriver) return;
  // Nur den ersten Teil einer App-Route zählen: #/los/<geheimer Code> → /#/los (keine Lose oder Listen in der Statistik)
  const path = () => {
    const seg = location.hash.match(/^#\/([a-z-]+)/);
    return location.pathname + (seg ? '#/' + seg[1] : '');
  };
  const hit = (p, title, event) => {
    const q = new URLSearchParams({ p, t: title || document.title, s: `${screen.width},${screen.height},${window.devicePixelRatio || 1}`, rnd: Math.random().toString(36).slice(2) });
    if (event) q.set('e', 'true'); else if (document.referrer && !document.referrer.startsWith(location.origin)) q.set('r', document.referrer);
    new Image().src = `${host}/count?${q}`;
  };
  let last = '';
  const view = () => { const p = path(); if (p !== last) { last = p; hit(p); } };
  view();
  window.addEventListener('hashchange', view);
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="amazon."]');
    if (!a) return;
    const name = a.closest('.card, li, .td-body, .panel')?.querySelector('h3, h2')?.textContent.trim() || 'Amazon-Suche';
    hit('amazon-klick' + path(), name.slice(0, 120), true);
  }, true);
})();

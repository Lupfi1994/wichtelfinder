/* Saison-Hinweis: wählt automatisch nach Datum den passenden Anlass und zeigt ihn unter der Kopfzeile. */
(() => {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const y = now.getFullYear();
  const mothersDay = yr => { const d = new Date(yr, 4, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7); return d; };
  const fmt = d => d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const left = d => Math.round((d - now) / 864e5);
  const until = d => { const n = left(d); return n === 0 ? ' – heute!' : n === 1 ? ' – morgen!' : ` – noch ${n} Tage`; };

  // Reihenfolge: Wichteln → Valentinstag → Ostern → Mutter-/Vatertag → Schuljahresende (bis 19.7.) → Geburtstag.
  // Wichteln nur bis 17.12. bewerben (danach reicht die Lieferzeit oft nicht mehr), 18.–26.12. kein Hinweis
  let s;
  const vday = new Date(now.getMonth() === 11 ? y + 1 : y, 1, 14);
  const easterDay = yr => { const a = yr % 19, b = Math.floor(yr / 100), c = yr % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return new Date(yr, Math.floor(n / 31) - 1, (n % 31) + 1); };
  const fathersDay = yr => { const d = easterDay(yr); d.setDate(d.getDate() + 39); return d; };
  const easter = easterDay(y);
  const xmasEnd = new Date(y, 11, 17);
  const may = [
    { d: mothersDay(y), e: '💐', n: 'Muttertag', l: 'Geschenke für Mama', u: '/geschenkideen/muttertag/' },
    { d: fathersDay(y), e: '👨', n: 'Vatertag', l: 'Geschenke für Papa', u: '/geschenkideen/vatertag/' }
  ].sort((a, b) => a.d - b.d).find(x => now <= x.d);
  if (now.getMonth() >= 10 && now <= xmasEnd) {
    s = { e: '🎄', t: `Wichteln zu Weihnachten${until(new Date(y, 11, 24))}`, l: 'Lose online ziehen', u: '/#/gruppe' };
  } else if (now.getMonth() === 11 && now.getDate() <= 26) {
    return;
  } else if (now.getMonth() === 11 || now <= vday) {
    s = { e: '💘', t: `Valentinstag am ${fmt(vday)}${until(vday)}`, l: 'Geschenkideen', u: '/geschenkideen/valentinstag/' };
  } else if (now <= easter) {
    s = { e: '🐣', t: `Ostern am ${fmt(easter)}${until(easter)}`, l: 'Ideen fürs Osternest', u: '/geschenkideen/ostern/' };
  } else if (may) {
    s = { e: may.e, t: `${may.n} am ${fmt(may.d)}${until(may.d)}`, l: may.l, u: may.u };
  } else if (now < new Date(y, 6, 20)) {
    s = { e: '🍎', t: 'Schuljahresende naht', l: 'Dankeschön für Lehrer & Erzieher', u: '/geschenkideen/lehrer/' };
  } else {
    s = { e: '🎂', t: 'Geburtstag steht an?', l: 'Geschenkideen', u: '/geschenkideen/geburtstag/' };
  }

  const here = location.pathname + location.hash;
  const key = 'ww_season_' + s.u;
  try { if (sessionStorage.getItem(key)) return; } catch {}
  const bar = document.createElement('div');
  bar.className = 'season-bar';
  bar.innerHTML = `<div class="wrap"><a></a><button type="button" aria-label="Hinweis schließen">×</button></div>`;
  const a = bar.querySelector('a');
  a.href = s.u;
  a.textContent = `${s.e} ${s.t} · ${s.l} →`;
  bar.querySelector('button').onclick = () => { bar.remove(); try { sessionStorage.setItem(key, '1'); } catch {} };
  const hide = () => { bar.hidden = (location.pathname + location.hash).startsWith(s.u); };
  const header = document.querySelector('header.nav');
  if (!header || here.startsWith(s.u)) return;
  header.after(bar);
  window.addEventListener('hashchange', hide);
})();

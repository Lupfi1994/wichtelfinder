/* Saison-Hinweis: wählt automatisch nach Datum den passenden Anlass und zeigt ihn unter der Kopfzeile. */
(() => {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const y = now.getFullYear();
  const mothersDay = yr => { const d = new Date(yr, 4, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7); return d; };
  const fmt = d => d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const left = d => Math.round((d - now) / 864e5);
  const until = d => { const n = left(d); return n === 0 ? ' – heute!' : n === 1 ? ' – morgen!' : ` – noch ${n} Tage`; };

  let s;
  const vday = new Date(now.getMonth() === 11 ? y + 1 : y, 1, 14);
  const mday = mothersDay(y);
  const xmas = new Date(y, 11, 24);
  if (now.getMonth() >= 10 && now <= xmas) {
    s = { e: '🎄', t: `Wichteln zu Weihnachten${until(xmas)}`, l: 'Lose online ziehen', u: '/#/gruppe' };
  } else if (now.getMonth() === 11 || now <= vday) {
    s = { e: '💘', t: `Valentinstag am ${fmt(vday)}${until(vday)}`, l: 'Geschenkideen', u: '/geschenkideen/valentinstag/' };
  } else if (now <= mday) {
    s = { e: '💐', t: `Muttertag am ${fmt(mday)}${until(mday)}`, l: 'Geschenke für Mama', u: '/geschenkideen/muttertag/' };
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

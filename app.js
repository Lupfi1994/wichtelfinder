/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const interestName = Object.fromEntries(INTERESTS.map(([id, e, n]) => [id, n]));
const tint = p => TINTS[p.i[0]] || '#F4EBDD';

const amzSearch = q => `https://${CONFIG.domain}/s?k=${encodeURIComponent(q)}&tag=${encodeURIComponent(CONFIG.tag)}`;
// Suchbegriff passend zu Geschlecht/Alter: {Damen|Herren} → Damen, Herren, Mädchen, Jungen, Kinder oder leer
const qText = (p, g = '', age = 0) => p.q.replace(/\{([^|}]*)\|([^}]*)\}/, (_, w, m) =>
  age && age < 14 && w === 'Damen' ? (g === 'w' ? 'Mädchen' : g === 'm' ? 'Jungen' : 'Kinder') : g === 'w' ? w : g === 'm' ? m : '').replace(/\s+/g, ' ').trim();
const amzFor = (p, o = {}) => amzSearch(qText(p, o.g, o.age));
function amzFromUrl(raw) {
  let url;
  try { url = new URL(raw.trim()); } catch { return null; }
  if (!/(^|\.)(amazon\.[a-z.]+|amzn\.[a-z]+|a\.co)$/i.test(url.hostname)) return null;
  const m = url.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d|ASIN)\/([A-Z0-9]{10})/i);
  if (m) return `https://${CONFIG.domain}/dp/${m[1].toUpperCase()}?tag=${encodeURIComponent(CONFIG.tag)}`;
  if (/amazon\./i.test(url.hostname)) url.searchParams.set('tag', CONFIG.tag);
  return url.toString();
}

const ICON = {
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.1 4.4 2.5.8-1.4 2.3-2.5 4.4-2.5 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== Wunschliste (localStorage) ===== */
const WL = {
  key: 'wichtelwunder_wl',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || { name: '', items: [] }; } catch { return { name: '', items: [] }; } },
  set(v) { localStorage.setItem(this.key, JSON.stringify(v)); updateBadge(); },
  has(pid) { return this.get().items.some(i => i.pid === pid); },
  add(item) { const v = this.get(); v.items.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), note: '', ...item }); this.set(v); },
  remove(id) { const v = this.get(); v.items = v.items.filter(i => i.id !== id); this.set(v); },
  toggleProduct(pid) {
    const v = this.get();
    const idx = v.items.findIndex(i => i.pid === pid);
    if (idx >= 0) { v.items.splice(idx, 1); this.set(v); return false; }
    this.add({ pid }); return true;
  }
};
function itemView(it) {
  const p = it.pid && byId[it.pid];
  if (p) return { title: p.n, emoji: p.e, link: amzFor(p), tint: tint(p), note: it.note };
  return { title: it.title || 'Amazon-Artikel', emoji: it.emoji || '🎁', link: it.url || amzSearch(it.q || it.title), tint: '#F4EBDD', note: it.note };
}
function updateBadge() {
  const n = WL.get().items.length, b = $('#wl-count');
  b.textContent = n; b.hidden = !n;
}

/* Teilen: Liste kompakt in URL kodieren */
const b64enc = o => { let s = ''; new TextEncoder().encode(JSON.stringify(o)).forEach(x => s += String.fromCharCode(x)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const b64dec = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
function shareUrl() {
  const v = WL.get();
  const data = { n: v.name, i: v.items.map(i => i.pid ? [i.pid, i.note || ''] : [0, i.note || '', i.title || '', i.emoji || '', i.url || '', i.q || '']) };
  return location.href.split('#')[0] + '#/liste/' + b64enc(data);
}

/* ===== Product Card ===== */
const art = p => `<div class="art" aria-hidden="true"><span class="art-main">${p.e}</span>${p.x ? `<span class="art-acc">${p.x}</span>` : ''}</div>`;
function card(p, opts = {}) {
  const on = WL.has(p.id);
  return `<article class="card" style="--tint:${tint(p)};animation-delay:${(opts.i || 0) * 40}ms">
    <div class="card-art">${art(p)}
      ${opts.match ? `<div class="match">${opts.match}% Match</div>` : ''}
      <button class="fav ${on ? 'on' : ''}" data-fav="${p.id}" aria-label="${on ? 'Von Wunschliste entfernen' : 'Auf die Wunschliste'}" title="Auf die Wunschliste">${ICON.heart}</button>
    </div>
    <div class="card-body">
      <div class="card-meta"><span class="chip">ca. ${p.pr} €</span>${(opts.why || p.i.slice(0, 1).map(i => interestName[i])).slice(0, 2).map(w => `<span class="chip green">${esc(w)}</span>`).join('')}</div>
      <h3>${esc(p.n)}</h3>
      <p>${esc(p.d)}</p>
    </div>
    <div class="card-actions"><a class="btn btn-amz btn-sm" href="${amzFor(p, opts)}" target="_blank" rel="sponsored noopener">Bei Amazon ansehen ${ICON.ext}</a></div>
  </article>`;
}

document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (!f) return;
  const added = WL.toggleProduct(f.dataset.fav);
  $$(`[data-fav="${f.dataset.fav}"]`).forEach(b => { b.classList.toggle('on', added); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
  toast(added ? '♥ Zur Wunschliste hinzugefügt' : 'Von der Wunschliste entfernt');
});

/* ===== Views ===== */
function home() {
  const picks = ['aermeldecke', 'escape', 'weihnachtspulli', 'kraeuter', 'riesengummibaer', 'sternenprojektor', 'rubbelkarte', 'socken'].map(id => byId[id]);
  app.innerHTML = `
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <span class="eyebrow"><span class="dot"></span>Wichteln leicht gemacht</span>
      <h1>Das <em>perfekte</em> Wichtelgeschenk – in 60 Sekunden.</h1>
      <p class="lead">Wichtelgruppe erstellen, Lose ziehen und per WhatsApp oder E-Mail einladen. Dazu passende Geschenkideen nach sechs kurzen Fragen und Wunschlisten zum Teilen.</p>
      <div class="hero-cta">
        <a href="#/gruppe" class="btn btn-primary">Wichtelgruppe erstellen →</a>
        <a href="#/quiz" class="btn btn-ghost">Geschenk finden</a>
      </div>
      <div class="hero-trust"><span>Kostenlos</span><span>Ohne Anmeldung</span><span>Für jedes Budget</span></div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="hero-blob"></div>
      <div class="hero-gift">🎁</div>
      <div class="float f1"><div class="em" style="background:#FBE3D6">🧦</div><div><b>Kuschelsocken</b><small>ca. 10 € · passt immer</small></div></div>
      <div class="float f2"><div class="em" style="background:#FCEBC9">🔐</div><div><b>Escape-Spiel</b><small>98 % Match</small></div></div>
      <div class="float f3"><div class="em" style="background:#DDEFD9">🌿</div><div><b>Kräutergarten</b><small>♥ auf 3 Wunschlisten</small></div></div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><div><h2>So einfach geht's</h2><p>Egal ob Weihnachten, Büro oder Freundeskreis.</p></div></div>
    <div class="steps">
      <div class="step"><div class="num">🎲</div><h3>Lose ziehen</h3><p>Namen eintragen, Paare ausschließen, auslosen – und jeder bekommt seinen geheimen Link.</p></div>
      <div class="step"><div class="num">✨</div><h3>Passende Ideen</h3><p>Sechs Fragen zu Alter, Interessen und Budget – und du weißt, was du schenkst.</p></div>
      <div class="step"><div class="num">💌</div><h3>Wünschen & teilen</h3><p>Eigene Wunschliste anlegen und per Link an deinen Wichtel schicken.</p></div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><div><h2>Beliebt beim Wichteln</h2><p>Ideen, mit denen man fast nichts falsch machen kann.</p></div><a href="#/ideen" class="link">Alle Ideen ansehen</a></div>
    <div class="grid">${picks.map((p, i) => card(p, { i })).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="band">
      <div>
        <h2>Du wirst bewichtelt?</h2>
        <p>Erstelle deine Wunschliste aus dem Amazon-Katalog und teile sie mit einem Klick – so bekommst du garantiert etwas, das du dir wirklich wünschst.</p>
        <a href="#/wunschliste" class="btn btn-ghost">Meine Wunschliste starten</a>
      </div>
      <div class="band-art">📝</div>
    </div>
  </div></section>`;
}

/* ----- Quiz ----- */
const QUESTIONS = [
  { id: 'anlass', t: 'Wofür suchst du ein Geschenk?', opts: [['weihnachten', '🎄', 'Weihnachts-Wichteln'], ['buero', '💼', 'Büro-Wichteln'], ['freunde', '🥂', 'Freundeskreis'], ['familie', '🏡', 'Familie'], ['spass', '🤪', 'Spaß-Wichteln'], ['geburtstag', '🎂', 'Geburtstag'], ['muttertag', '💐', 'Muttertag'], ['vatertag', '👨', 'Vatertag'], ['valentinstag', '💘', 'Valentinstag'], ['ostern', '🐣', 'Ostern'], ['sonst', '✨', 'Anderer Anlass']] },
  { id: 'wer', type: 'who', t: 'Wen beschenkst du?', sub: 'Damit wir nach Alter und Geschlecht filtern können.' },
  { id: 'person', t: 'Wie gut kennst du die Person?', opts: [['gut', '💛', 'Sehr gut'], ['etwas', '🙂', 'Ganz gut'], ['kaum', '🤷', 'Kaum']] },
  { id: 'budget', t: 'Wie hoch ist dein Budget?', opts: [[5, '🪙', 'bis 5 €'], [10, '💶', 'bis 10 €'], [15, '💵', 'bis 15 €'], [20, '💰', 'bis 20 €'], [30, '💳', 'bis 30 €'], [50, '🎁', 'bis 50 €'], [999, '💎', 'Darf mehr sein']] },
  { id: 'interessen', multi: true, t: 'Wofür begeistert sich die Person?', sub: 'Wähle so viele, wie du magst – oder überspringe die Frage.', opts: INTERESTS },
  { id: 'stil', t: 'Welcher Geschenk-Vibe passt?', opts: [['lustig', '😂', 'Lustig'], ['praktisch', '🧰', 'Praktisch'], ['gemuetlich', '🧣', 'Gemütlich'], ['edel', '✨', 'Besonders']] }
];
const GENDERS = [['w', '👩', 'Frau'], ['m', '👨', 'Mann'], ['', '🧑', 'Egal / divers']];
const AGE_QUICK = [[6, 'Kind'], [15, 'Teen'], [25, '20er'], [35, '30er'], [45, '40er'], [55, '50er'], [70, '60+']];
const ageLabel = n => n < 13 ? 'Kind' : n < 18 ? 'Teenager' : n < 60 ? 'Erwachsen' : 'Ab 60';
const ageText = n => (n >= 90 ? '90+' : n) + ' Jahre';
const genderLabel = (g, age) => g === 'w' ? (age < 18 ? ['👧', 'Mädchen'] : ['👩', 'Frau']) : g === 'm' ? (age < 18 ? ['👦', 'Junge'] : ['👨', 'Mann']) : ['🧑', 'Egal / divers'];
const newQuiz = () => ({ step: 0, a: { interessen: [], g: null, age: 30 } });
let quiz = newQuiz();

function quizView() {
  const q = QUESTIONS[quiz.step], A = quiz.a;
  if (q.type === 'who' && A.anlass === 'muttertag' && A.g == null) { A.g = 'w'; A.age = 55; }
  if (q.type === 'who' && A.anlass === 'vatertag' && A.g == null) { A.g = 'm'; A.age = 55; }
  const val = A[q.id];
  const pct = Math.round((quiz.step / QUESTIONS.length) * 100);
  const body = q.type === 'who'
    ? `<div class="options seg">${GENDERS.map(([v]) => { const [e, l] = genderLabel(v, A.age); return `<button class="opt ${A.g === v ? 'on' : ''}" data-g="${v}"><span class="em">${e}</span><span class="gl">${l}</span></button>`; }).join('')}</div>
      <div class="age-box">
        <div class="age-head"><span class="age-q">Alter</span><span class="age-val"><b id="age-n"></b> <small id="age-l"></small></span></div>
        <input type="range" id="age" class="range" min="1" max="90" step="1" value="${A.age}" aria-label="Alter in Jahren">
        <div class="age-quick">${AGE_QUICK.map(([n, l]) => `<button class="pill" data-age="${n}">${l}</button>`).join('')}</div>
      </div>
      <div class="quiz-next"><button class="btn btn-primary" data-next>Weiter →</button></div>`
    : `<div class="options ${q.opts.length > 6 ? 'many' : ''}">${q.opts.map(([v, e, l]) => {
        const on = q.multi ? val.includes(v) : val === v;
        return `<button class="opt ${on ? 'on' : ''}" data-v="${v}"><span class="em">${e}</span>${l}</button>`;
      }).join('')}</div>
      ${q.multi ? `<div class="quiz-next"><button class="btn btn-primary" data-next>${val.length ? 'Weiter →' : 'Überspringen →'}</button></div>` : ''}`;
  app.innerHTML = `<div class="quiz">
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="quiz-top"><button class="back" ${quiz.step ? '' : 'hidden'} data-back>← Zurück</button><span>Frage ${quiz.step + 1} von ${QUESTIONS.length}</span></div>
    <div class="q"><h1>${q.t}</h1>${q.sub ? `<p class="sub">${q.sub}</p>` : ''}${body}</div>
  </div>`;
  requestAnimationFrame(() => { const bar = $('.progress div'); if (bar) bar.style.width = Math.round(((quiz.step + (val != null && !q.multi ? 1 : 0)) / QUESTIONS.length) * 100) + '%'; });

  if (q.type === 'who') {
    const r = $('#age');
    const upd = () => {
      const n = +r.value; A.age = n;
      $('#age-n').textContent = ageText(n); $('#age-l').textContent = ageLabel(n);
      r.style.setProperty('--p', ((n - 1) / 89 * 100) + '%');
      $$('[data-age]').forEach(b => b.classList.toggle('on', +b.dataset.age === n));
      $$('[data-g]').forEach(b => { const [e, l] = genderLabel(b.dataset.g, n); b.querySelector('.em').textContent = e; b.querySelector('.gl').textContent = l; });
    };
    r.oninput = upd; upd();
    $$('[data-age]').forEach(b => b.onclick = () => { r.value = b.dataset.age; upd(); });
    $$('[data-g]').forEach(b => b.onclick = () => { A.g = b.dataset.g; $$('[data-g]').forEach(o => o.classList.toggle('on', o === b)); });
  }
  $$('[data-v]').forEach(b => b.onclick = () => {
    const v = q.id === 'budget' ? +b.dataset.v : b.dataset.v;
    if (q.multi) {
      const arr = quiz.a[q.id];
      arr.includes(v) ? arr.splice(arr.indexOf(v), 1) : arr.push(v);
      b.classList.toggle('on');
      $('[data-next]').textContent = arr.length ? 'Weiter →' : 'Überspringen →';
    } else {
      if (quiz.busy) return;
      quiz.a[q.id] = v; quiz.busy = true;
      $$('[data-v]').forEach(o => o.classList.toggle('on', o === b));
      setTimeout(() => { quiz.busy = false; nextStep(); }, 220);
    }
  });
  $('[data-next]')?.addEventListener('click', nextStep);
  $('[data-back]')?.addEventListener('click', () => { quiz.step--; quizView(); });
}
function nextStep() {
  if (quiz.step < QUESTIONS.length - 1) { quiz.step++; quizView(); }
  else { if (quiz.a.seed == null) quiz.a.seed = Math.floor(Math.random() * 1e6); sessionStorage.setItem('ww_quiz', JSON.stringify(quiz.a)); history.replaceState(null, '', '#/quiz/zurueck'); location.hash = '#/ergebnis'; }
}

// Kleiner, pro Quiz fester Zufall: Abwechslung bei Gleichstand, geteilte Ergebnisse bleiben identisch
const jitter = (id, seed = 0) => { let h = seed | 0; for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 2654435761); return ((h >>> 0) % 1000) / 2000; };
function scoreProduct(p, a) {
  const g = a.g || '';
  if (p.pr > a.budget || a.age < p.lo || a.age > p.hi) return null;
  if ((p.g === 'W' && g !== 'w') || (p.g === 'M' && g !== 'm')) return null;
  const love = typeof LOVE !== 'undefined' && LOVE.has(p.id);
  if (love && a.anlass !== 'valentinstag') return null;
  const easter = typeof EASTER !== 'undefined' && EASTER.has(p.id);
  if (easter && a.anlass !== 'ostern') return null;
  if (typeof OCCASION !== 'undefined' && OCCASION.has(p.id)) return null;
  if (['geburtstag', 'muttertag', 'vatertag', 'valentinstag', 'ostern'].includes(a.anlass) && /weihnacht|advent|schnee|eiskratzer/i.test(p.n + p.d)) return null;
  let s = 0; const why = [];
  const hits = p.i.filter(i => a.interessen.includes(i));
  s += hits.length * 5; hits.forEach(h => why.push(interestName[h]));
  if (p.v.includes(a.stil)) { s += 3; why.push(VIBES[a.stil]); }
  if (g && p.g.toLowerCase() === g) s += 2; else if (g && p.g) s -= 2.5;
  if (p.u && (a.person === 'kaum' || a.anlass === 'buero')) { s += 3; why.push('Passt immer'); }
  if (a.anlass === 'spass' && p.v.includes('lustig')) s += 3;
  if (a.anlass === 'valentinstag') { if (love) { s += 6; why.push('Romantisch'); } else if (p.v.includes('edel')) s += 1.5; if (p.i.includes('humor')) s -= 3; if (g && p.g && p.g.toLowerCase() !== g) s -= 6; }
  if (a.anlass === 'vatertag' && p.i.some(i => ['drinks', 'heimwerken', 'outdoor', 'kochen', 'technik'].includes(i))) s += 2;
  if (a.anlass === 'muttertag' && p.i.some(i => ['wellness', 'beauty', 'garten', 'kaffee', 'kochen', 'wohnen'].includes(i))) s += 2;
  if (a.anlass === 'ostern' && easter) { s += 5; why.push('Passt zu Ostern'); }
  if ((a.anlass === 'weihnachten' || a.anlass === 'familie') && p.v.includes('gemuetlich')) s += 1;
  if (a.person === 'gut' && !p.u) s += 1;
  const r = a.budget >= 999 ? p.pr / 60 : p.pr / a.budget;
  s += r >= .6 ? 1.5 : r >= .35 ? .75 : 0;
  return { p, s: s + jitter(p.id, a.seed), why };
}
// Geteiltes Quiz-Ergebnis (#/ergebnis/<code>): Antworten prüfen, bevor sie verwendet werden
const optOk = (id, v) => QUESTIONS.find(q => q.id === id).opts.some(o => o[0] === v);
const cleanQuiz = o => o && typeof o === 'object' && optOk('anlass', o.anlass) && optOk('budget', o.budget) && optOk('stil', o.stil)
  && [null, '', 'w', 'm'].includes(o.g) && Number.isInteger(o.age) && o.age >= 1 && o.age <= 99
  ? { anlass: o.anlass, g: o.g, age: o.age, person: optOk('person', o.person) ? o.person : 'etwas', budget: o.budget, stil: o.stil, interessen: (Array.isArray(o.interessen) ? o.interessen : []).filter(i => interestName[i]).slice(0, 21), seed: Number.isInteger(o.seed) && o.seed >= 0 && o.seed < 1e6 ? o.seed : 0 } : null;
function results(code) {
  let a, shared = false;
  if (code) {
    try { a = cleanQuiz(b64dec(code)); } catch { a = null; }
    if (a) { shared = true; sessionStorage.setItem('ww_quiz', JSON.stringify(a)); }
    history.replaceState(null, '', '#/ergebnis');
  }
  if (!a) try { a = JSON.parse(sessionStorage.getItem('ww_quiz')); } catch {}
  if (!a || a.age == null) { location.hash = '#/quiz'; return; }
  const scored = PRODUCTS.map(p => scoreProduct(p, a)).filter(Boolean).sort((x, y) => y.s - x.s);
  const extra = scored.length < 8 && a.budget < 999 ? PRODUCTS.map(p => p.pr > a.budget && scoreProduct(p, { ...a, budget: 999 })).filter(Boolean).sort((x, y) => x.p.pr - y.p.pr).slice(0, 8) : [];
  const max = Math.max(...scored.slice(0, 12).map(x => x.s), 1);
  const q = id => QUESTIONS.find(x => x.id === id).opts.find(o => o[0] === a[id]);
  const gen = a.g != null && [a.g, ...genderLabel(a.g, a.age)];
  const chips = [q('anlass'), gen, [0, '🎂', ageText(a.age)], q('budget'), q('stil')].filter(Boolean).map(o => `${o[1]} ${o[2]}`)
    .concat(a.interessen.map(i => interestName[i]));
  const kidWord = a.g === 'w' ? 'Mädchen' : a.g === 'm' ? 'Jungen' : '';
  const who = a.age < 13 ? kidWord || 'Kinder' : a.age < 18 ? 'Teenager ' + kidWord : a.g === 'w' ? 'Frauen' : a.g === 'm' ? 'Männer' : '';
  const more = ['Wichtelgeschenk', who.trim(), ...a.interessen.slice(0, 2).map(i => interestName[i])].filter(Boolean).join(' ');

  app.innerHTML = `<div class="wrap results">
    <div class="results-head">
      <span class="eyebrow"><span class="dot"></span>${scored.length} passende Ideen</span>
      <h1>Diese Geschenke passen am besten</h1>
      <div class="summary">${chips.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>
      <div class="hero-cta center"><a href="#/quiz" class="btn btn-ghost btn-sm">↺ ${shared ? 'Eigenes Quiz starten' : 'Quiz neu starten'}</a><a href="#/ideen" class="btn btn-ghost btn-sm">Alle Ideen durchstöbern</a></div>
      ${shared ? '<p class="hint share-note">💌 Diese Ideen hat dir jemand geschickt.</p>' : ''}
    </div>
    ${scored.length ? `<div class="grid" id="res"></div><div class="more-wrap"><button class="btn btn-ghost" id="more">Weitere Ideen anzeigen</button></div>`
      : extra.length ? '' : `<div class="empty"><div class="big">🔍</div>Für diese Kombination haben wir leider nichts gefunden. Versuch es mit einem höheren Budget.</div>`}
    ${extra.length ? `<div class="section-head" style="margin-top:40px"><div><h2>Etwas über dem Budget</h2><p>Falls du ein paar Euro drauflegen magst – diese Ideen passen auch.</p></div></div><div class="grid">${extra.map((x, i) => card(x.p, { g: a.g || '', age: a.age, i })).join('')}</div>` : ''}
    ${scored.length || extra.length ? `<div class="panel share-panel">
      <div><h2>Ideen weiterschicken</h2><p class="hint">Du suchst gemeinsam mit anderen? Schick ihnen diese Ergebnisliste – sie sehen genau die gleichen Ideen.</p></div>
      <div class="share-btns"><a class="btn btn-wa btn-sm" id="share-wa" target="_blank" rel="noopener">💬 Per WhatsApp</a><button type="button" class="btn btn-ghost btn-sm" id="share-copy">🔗 Link kopieren</button></div>
    </div>` : ''}
    <div class="panel" style="margin-top:40px;text-align:center">
      <h2>Nicht das Richtige dabei?</h2>
      <p class="hint" style="margin-bottom:16px">Durchsuche direkt den Amazon-Katalog mit passenden Stichworten.</p>
      <a class="btn btn-primary btn-sm" target="_blank" rel="sponsored noopener" href="${amzSearch(more)}">Auf Amazon weitersuchen ${ICON.ext}</a>
    </div>
  </div>`;
  const shareLink = location.href.split('#')[0] + '#/ergebnis/' + b64enc(a);
  const shareText = `🎁 Schau mal, diese Geschenkideen (${q('anlass')[2]}, ${q('budget')[2]}) hat der Wichtelfinder gefunden: ${shareLink}`;
  if ($('#share-wa')) {
    $('#share-wa').href = 'https://wa.me/?text=' + encodeURIComponent(shareText);
    $('#share-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(shareLink); toast('Link kopiert'); }
      catch { window.prompt('Link zum Kopieren:', shareLink); }
    };
  }
  if (!scored.length) return;
  let shown = 0;
  const add = () => {
    $('#res').insertAdjacentHTML('beforeend', scored.slice(shown, shown + 12).map((x, i) => card(x.p, { g: a.g || '', age: a.age, i, why: x.why.length ? x.why : undefined, match: Math.round(68 + 31 * Math.min(1, Math.max(0, x.s) / max)) })).join(''));
    shown += 12; $('#more').hidden = shown >= scored.length;
  };
  $('#more').onclick = add; add();
}

/* ----- Ideen ----- */
const WHO = [['', 'Für alle'], ['w', 'Für sie'], ['m', 'Für ihn'], ['k', 'Für Kinder'], ['t', 'Für Teenager'], ['s', 'Ab 60']];
const whoOk = (p, w) => w === 'w' ? !/m/i.test(p.g) : w === 'm' ? !/w/i.test(p.g) : w === 'k' ? p.lo <= 8 && p.hi >= 6 : w === 't' ? p.lo <= 15 && p.hi >= 15 : w === 's' ? p.lo <= 60 && p.hi >= 70 : true;
const whoOpts = w => w === 'w' || w === 'm' ? { g: w } : w === 'k' ? { age: 8 } : {};
const ideasState = { q: '', interest: '', budget: 0, vibe: '', who: '', sort: '' };
function ideen() {
  const S = ideasState;
  const sel = (id, list, cur) => `<select class="select" id="${id}">${list.map(([k, v]) => `<option value="${k}" ${String(k) === String(cur) ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
  app.innerHTML = `<div class="wrap">
    <div class="page-head"><h1>Geschenkideen</h1><p>${PRODUCTS.length} handverlesene Ideen fürs Wichteln. Tippe auf das Herz, um etwas auf deine Wunschliste zu setzen.</p></div>
    <div class="filters">
      <div class="filter-row">
        <label class="search">${ICON.search}<input id="f-q" type="search" placeholder="Suchen, z. B. Socken, Kaffee, Spiel …" value="${esc(S.q)}"></label>
        <div class="selects">
          ${sel('f-w', WHO, S.who)}
          ${sel('f-b', [[0, 'Jedes Budget'], ...PRICE_STEPS.map(x => [x, `bis ${x} €`]), [51, 'über 50 €']], S.budget)}
          ${sel('f-v', [['', 'Jeder Stil'], ...Object.entries(VIBES)], S.vibe)}
          ${sel('f-s', [['', 'Empfohlen'], ['pa', 'Preis aufsteigend'], ['pd', 'Preis absteigend']], S.sort)}
        </div>
      </div>
      <div class="pills"><button class="pill ${!S.interest ? 'on' : ''}" data-i="">Alle</button>${INTERESTS.map(([id, e, n]) => `<button class="pill ${S.interest === id ? 'on' : ''}" data-i="${id}">${e} ${n}</button>`).join('')}</div>
    </div>
    <div class="count" id="count"></div>
    <div class="grid" id="ideas"></div>
    <div class="more-wrap"><button class="btn btn-ghost" id="more">Mehr Ideen anzeigen</button></div>
    <div class="section" style="padding-bottom:0"><div class="panel" style="text-align:center">
      <h2>Noch nichts gefunden?</h2><p class="hint" style="margin-bottom:16px">Lass dir Ideen vorschlagen, die zur Person passen.</p>
      <a href="#/quiz" class="btn btn-primary btn-sm">Zum Geschenk-Finder →</a>
    </div></div>
  </div>`;
  let list = [], shown = 0;
  const add = () => {
    const o = whoOpts(S.who);
    $('#ideas').insertAdjacentHTML('beforeend', list.slice(shown, shown + 24).map((p, i) => card(p, { ...o, i: Math.min(i, 12) })).join(''));
    shown += 24; $('#more').hidden = shown >= list.length;
  };
  const draw = () => {
    const q = S.q.toLowerCase().trim();
    list = PRODUCTS.filter(p =>
      (!S.interest || p.i.includes(S.interest)) && whoOk(p, S.who) &&
      (!S.budget || (S.budget > 50 ? p.pr > 50 : p.pr <= S.budget)) &&
      (!S.vibe || p.v.includes(S.vibe)) &&
      (!q || (p.n + ' ' + p.d + ' ' + p.q + ' ' + p.i.map(i => interestName[i]).join(' ')).toLowerCase().includes(q)));
    list = S.sort === 'pa' ? [...list].sort((a, b) => a.pr - b.pr) : S.sort === 'pd' ? [...list].sort((a, b) => b.pr - a.pr) : [...list].sort((a, b) => b.u - a.u);
    $('#count').textContent = `${list.length} ${list.length === 1 ? 'Idee' : 'Ideen'}`;
    $('#ideas').innerHTML = list.length ? '' : `<div class="empty" style="grid-column:1/-1"><div class="big">🔍</div>Keine Treffer. <a class="link" target="_blank" rel="sponsored noopener" href="${amzSearch(S.q || 'Wichtelgeschenk')}">Auf Amazon suchen</a></div>`;
    shown = 0; $('#more').hidden = true;
    if (list.length) add();
  };
  $('#f-q').oninput = e => { S.q = e.target.value; draw(); };
  $('#f-w').onchange = e => { S.who = e.target.value; draw(); };
  $('#f-b').onchange = e => { S.budget = +e.target.value; draw(); };
  $('#f-v').onchange = e => { S.vibe = e.target.value; draw(); };
  $('#f-s').onchange = e => { S.sort = e.target.value; draw(); };
  $('#more').onclick = add;
  $$('.pill[data-i]').forEach(b => b.onclick = () => { S.interest = b.dataset.i; $$('.pill[data-i]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  draw();
}

/* ----- Wunschliste ----- */
let wlTab = 'search';
function wunschliste() {
  const v = WL.get();
  let grp = ''; try { grp = sessionStorage.getItem('ww_group') || ''; } catch {}
  app.innerHTML = `<div class="wrap"><div class="wl-layout">
    <div>
      <span class="eyebrow"><span class="dot"></span>Meine Wunschliste</span>
      <div style="margin-top:18px"><input class="name-input" id="wl-name" maxlength="40" placeholder="Dein Name" value="${esc(v.name)}"></div>
      <p class="muted" style="margin:6px 0 0">${grp ? `Für eure Wichtelgruppe „${esc(grp)}“: Wünsche sammeln und den Link in die Gruppe schicken.` : 'Wünsche sammeln, Notizen ergänzen (z. B. Größe oder Farbe) und den Link an deinen Wichtel schicken.'}</p>
      <div id="wl-list"></div>
    </div>
    <aside class="sticky">
      <div class="panel">
        <h2>Wunsch hinzufügen</h2>
        <p class="hint">Aus dem ganzen Amazon-Katalog oder unseren Ideen.</p>
        <div class="tabs">
          <button class="tab ${wlTab === 'search' ? 'on' : ''}" data-tab="search">Amazon-Suche</button>
          <button class="tab ${wlTab === 'link' ? 'on' : ''}" data-tab="link">Link einfügen</button>
        </div>
        <div id="tab-body"></div>
        <p class="or" style="margin:16px 0 0">oder <a class="link" href="#/ideen">♥ Ideen durchstöbern</a></p>
      </div>
      <div class="panel">
        <h2>Liste teilen</h2>
        <p class="hint">Jeder mit dem Link sieht deine Wünsche – ganz ohne Anmeldung.</p>
        <div class="stack">
          <button class="btn btn-accent" id="copy" ${v.items.length ? '' : 'disabled'}>🔗 Link kopieren</button>
          <div class="share-row">
            <a class="btn btn-ghost btn-sm" id="wa" target="_blank" rel="noopener" ${v.items.length ? '' : 'disabled'}>WhatsApp</a>
            <a class="btn btn-ghost btn-sm" id="preview" ${v.items.length ? '' : 'disabled'}>Vorschau</a>
          </div>
        </div>
      </div>
    </aside>
  </div></div>`;

  const drawList = () => {
    const items = WL.get().items;
    $('#wl-list').innerHTML = items.length ? `<div class="wl-items">${items.map(it => {
      const x = itemView(it);
      return `<div class="wl-item" style="--tint:${x.tint}">
        <div class="em">${esc(x.emoji)}</div>
        <div style="min-width:0"><h3>${esc(x.title)}</h3><input class="note" data-note="${it.id}" placeholder="+ Notiz (Größe, Farbe …)" value="${esc(x.note)}" maxlength="80"></div>
        <div class="wl-actions">
          <a class="btn btn-amz btn-sm" href="${esc(x.link)}" target="_blank" rel="sponsored noopener">Amazon ${ICON.ext}</a>
          <button class="icon-btn" data-del="${it.id}" aria-label="Entfernen" title="Entfernen">${ICON.trash}</button>
        </div>
      </div>`;
    }).join('')}</div>`
      : `<div class="wl-empty"><div class="big">🎄</div><b>Deine Wunschliste ist noch leer.</b><br>Suche rechts im Amazon-Katalog oder setze in den Ideen ein ♥.</div>`;
    $$('[data-del]').forEach(b => b.onclick = () => { WL.remove(b.dataset.del); wunschliste(); toast('Wunsch entfernt'); });
    $$('[data-note]').forEach(inp => inp.onchange = () => {
      const val = WL.get(); const it = val.items.find(i => i.id === inp.dataset.note);
      if (it) { it.note = inp.value.trim(); WL.set(val); toast('Notiz gespeichert'); }
    });
  };

  const drawTab = () => {
    const body = $('#tab-body');
    if (wlTab === 'search') {
      body.innerHTML = `<div class="stack">
        <input class="field" id="s-q" placeholder="Was wünschst du dir?">
        <button class="btn btn-primary" id="s-go">Auf Amazon suchen ${ICON.ext}</button>
        <button class="btn btn-ghost" id="s-add">+ Als Wunsch merken</button>
        <p class="hint" style="margin:4px 0 0;font-size:13px">Tipp: Auf Amazon das Produkt öffnen, Link kopieren und unter „Link einfügen“ speichern.</p>
      </div>`;
      const inp = $('#s-q');
      $('#s-go').onclick = () => { const q = inp.value.trim(); window.open(amzSearch(q || 'Geschenkideen'), '_blank', 'noopener'); };
      $('#s-add').onclick = () => {
        const q = inp.value.trim(); if (!q) { inp.focus(); return toast('Bitte erst einen Wunsch eingeben'); }
        WL.add({ title: q, q, emoji: '🎁' }); inp.value = ''; refresh(); toast('♥ Wunsch gespeichert');
      };
      inp.onkeydown = e => { if (e.key === 'Enter') $('#s-add').click(); };
    } else {
      body.innerHTML = `<div class="stack">
        <input class="field" id="l-url" placeholder="Amazon-Link einfügen" inputmode="url">
        <input class="field" id="l-title" placeholder="Bezeichnung, z. B. Kopfhörer in Schwarz" maxlength="70">
        <button class="btn btn-primary" id="l-add">+ Zur Wunschliste</button>
      </div>`;
      $('#l-add').onclick = () => {
        const url = amzFromUrl($('#l-url').value);
        if (!url) return toast('Bitte einen gültigen Amazon-Link einfügen');
        const title = $('#l-title').value.trim() || 'Amazon-Artikel';
        WL.add({ title, url, emoji: '🛍️' }); refresh(); toast('♥ Wunsch gespeichert');
      };
    }
  };

  const refresh = () => { wunschliste(); };
  drawList(); drawTab();
  $$('.tab').forEach(t => t.onclick = () => { wlTab = t.dataset.tab; $$('.tab').forEach(x => x.classList.toggle('on', x === t)); drawTab(); });
  $('#wl-name').onchange = e => { const val = WL.get(); val.name = e.target.value.trim(); WL.set(val); toast('Name gespeichert'); };

  if (v.items.length) {
    $('#copy').onclick = async () => {
      const url = shareUrl();
      try { await navigator.clipboard.writeText(url); toast('Link kopiert – jetzt an deinen Wichtel senden!'); }
      catch { prompt('Link kopieren:', url); }
    };
    const links = () => { const url = shareUrl(); $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(`🎁 Meine Wunschliste fürs Wichteln${grp ? ` „${grp}“` : ''}: ${url}`); $('#preview').href = url.slice(url.indexOf('#')); };
    links(); $('#wl-list').addEventListener('change', links); $('#wl-name').addEventListener('change', links);
  }
}

function sharedList(code) {
  let d;
  try { d = b64dec(code); } catch { d = null; }
  if (!d || !Array.isArray(d.i)) {
    app.innerHTML = `<div class="wrap"><div class="empty"><div class="big">🤔</div>Diese Wunschliste konnte nicht geladen werden.<br><br><a href="#/wunschliste" class="btn btn-primary btn-sm">Eigene Liste erstellen</a></div></div>`;
    return;
  }
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  const items = d.i.filter(Array.isArray).slice(0, 100).map(r => r[0] ? { pid: str(r[0], 40), note: str(r[1], 200) } : { note: str(r[1], 200), title: str(r[2], 120), emoji: [...str(r[3], 16)].slice(0, 2).join(''), url: amzFromUrl(str(r[4], 500)) || '', q: str(r[5], 120) })
    .filter(it => !it.pid || byId[it.pid]);
  const name = str(d.n, 60).trim();
  app.innerHTML = `<div class="wrap">
    <div class="shared-hero">
      <div class="giftbox">🎁</div>
      <h1>${name ? `Die Wunschliste von ${esc(name)}` : 'Eine Wunschliste für dich'}</h1>
      <p>${items.length} ${items.length === 1 ? 'Wunsch' : 'Wünsche'} – such dir etwas aus und mach jemandem eine Freude.</p>
    </div>
    <div class="shared-list wl-items">${items.map(it => {
      const x = itemView(it);
      return `<div class="wl-item" style="--tint:${x.tint}">
        <div class="em">${esc(x.emoji)}</div>
        <div style="min-width:0"><h3>${esc(x.title)}</h3>${x.note ? `<div class="muted" style="font-size:14px">${esc(x.note)}</div>` : ''}</div>
        <div class="wl-actions"><a class="btn btn-amz btn-sm" href="${esc(x.link)}" target="_blank" rel="sponsored noopener">Bei Amazon ansehen ${ICON.ext}</a></div>
      </div>`;
    }).join('')}</div>
    <div class="section"><div class="band">
      <div><h2>Du wichtelst auch?</h2><p>Erstelle in einer Minute deine eigene Wunschliste – oder finde das passende Geschenk für deinen Wichtel.</p>
      <div class="hero-cta"><a href="#/wunschliste" class="btn btn-ghost">Eigene Wunschliste</a><a href="#/quiz" class="btn btn-accent">Geschenk-Finder</a></div></div>
      <div class="band-art">🎄</div>
    </div></div>
  </div>`;
}

/* ===== Wichtelgruppe (ohne Server) ===== */
const XK = 'wichtelwunder';
const obf = o => { let s = ''; new TextEncoder().encode(JSON.stringify(o)).forEach((c, i) => s += String.fromCharCode(c ^ XK.charCodeAt(i % XK.length))); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deobf = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c, i) => c.charCodeAt(0) ^ XK.charCodeAt(i % XK.length))));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtDate = d => d ? new Date(d + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
const budgetPage = b => !b || b > 50 ? '/wichtelgeschenke/' : `/wichtelgeschenke/unter-${[...PRICE_STEPS].reverse().find(x => x <= b) || PRICE_STEPS[0]}-euro/`;

const GR = {
  key: 'wichtelwunder_groups',
  all() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch { return []; } },
  save(list) { localStorage.setItem(this.key, JSON.stringify(list)); },
  get(id) { return this.all().find(g => g.id === id); },
  put(g) { const l = this.all().filter(x => x.id !== g.id); l.unshift(g); this.save(l); },
  del(id) { this.save(this.all().filter(g => g.id !== id)); }
};

// Zufällige Zuordnung: niemand zieht sich selbst, ausgeschlossene Paare werden beachtet
function drawNames(n, pairs) {
  const ban = new Set(pairs.flatMap(([a, b]) => [a + '>' + b, b + '>' + a]));
  const ok = (g, r) => g !== r && !ban.has(g + '>' + r);
  for (let x = 0; x < n; x++) if (![...Array(n).keys()].some(r => ok(x, r)) || ![...Array(n).keys()].some(g => ok(g, x))) return null;
  const res = Array(n), used = Array(n).fill(false), order = shuffle([...Array(n).keys()]);
  let steps = 0;
  const bt = k => {
    if (k === n) return true;
    if (++steps > 200000) return false;
    const g = order[k];
    for (const r of shuffle([...Array(n).keys()])) {
      if (used[r] || !ok(g, r)) continue;
      used[r] = true; res[g] = r;
      if (bt(k + 1)) return true;
      used[r] = false;
    }
    return false;
  };
  return bt(0) ? res : null;
}

let draft = null;
const saveDraft = () => { try { draft ? sessionStorage.setItem('ww_draft', JSON.stringify(draft)) : sessionStorage.removeItem('ww_draft'); } catch {} };
function gruppe(id) {
  if (id) return gruppeDetail(id);
  if (!draft) try { draft = JSON.parse(sessionStorage.getItem('ww_draft')); } catch {}
  if (!draft || !Array.isArray(draft.people)) draft = { name: '', date: '', budget: '', msg: '', people: [{ name: '', email: '' }, { name: '', email: '' }, { name: '', email: '' }], pairs: [] };
  const groups = GR.all();
  app.innerHTML = `<div class="wrap">
    <div class="page-head"><span class="eyebrow"><span class="dot"></span>Wichtel-Generator</span>
      <h1 style="margin-top:16px">Wichtelgruppe erstellen</h1>
      <p>Namen eintragen, auslosen und jedem seinen geheimen Link per WhatsApp oder E-Mail schicken. Kostenlos und ohne Anmeldung.</p></div>
    ${groups.length ? `<div class="my-groups">${groups.map(g => `<a class="group-chip" href="#/gruppe/${g.id}"><b>${esc(g.name)}</b><span>${g.people.length} Personen${g.date ? ' · ' + new Date(g.date + 'T12:00').toLocaleDateString('de-DE') : ''}</span></a>`).join('')}</div>` : ''}
    <div class="g-layout">
      <div>
        <div class="panel">
          <div class="g-step"><span>1</span><h2>Gruppendetails</h2></div>
          <div class="g-grid">
            <label class="lbl full">Name der Gruppe<input class="field" id="g-name" maxlength="50" placeholder="z. B. Büro-Wichteln ${new Date().getFullYear()}" value="${esc(draft.name)}"></label>
            <label class="lbl">Datum der Bescherung<input class="field" id="g-date" type="date" value="${esc(draft.date)}"></label>
            <label class="lbl">Budget pro Geschenk (€)<input class="field" id="g-budget" type="number" min="1" max="999" placeholder="z. B. 15" value="${esc(draft.budget)}"></label>
            <label class="lbl full">Nachricht an alle <span class="muted">(optional)</span><input class="field" id="g-msg" maxlength="160" placeholder="z. B. Bescherung nach dem Mittagessen im Pausenraum" value="${esc(draft.msg)}"></label>
          </div>
        </div>
        <div class="panel">
          <div class="g-step"><span>2</span><h2>Wer macht mit?</h2></div>
          <p class="hint">Mindestens 3 Personen. Die E-Mail ist optional – nur für den Versand per Mail.</p>
          <div id="people"></div>
          <button class="btn btn-ghost btn-sm" id="add-person">+ Person hinzufügen</button>
        </div>
        <div class="panel">
          <div class="g-step"><span>3</span><h2>Ausschlüsse <small class="opt-note">(optional)</small></h2></div>
          <p class="hint">Z. B. Paare oder Geschwister, die sich nicht gegenseitig ziehen sollen.</p>
          <div class="pair-add"><select class="select" id="pa"></select><span>⇄</span><select class="select" id="pb"></select><button class="btn btn-ghost btn-sm" id="add-pair">Hinzufügen</button></div>
          <div id="pairs" class="pair-list"></div>
        </div>
      </div>
      <aside class="sticky">
        <div class="panel draw-panel">
          <div class="dice">🎲</div>
          <h2>Bereit zum Auslosen?</h2>
          <p class="hint" id="draw-hint"></p>
          <button class="btn btn-accent" id="draw" style="width:100%">Lose ziehen</button>
          <ul class="checks"><li>Niemand zieht sich selbst</li><li>Auch du siehst nicht, wer wen hat</li><li>Keine Anmeldung nötig</li></ul>
        </div>
      </aside>
    </div>
  </div>`;

  const names = () => draft.people.map(p => p.name.trim());
  const valid = () => names().filter(Boolean);
  const drawPeople = () => {
    $('#people').innerHTML = draft.people.map((p, i) => `<div class="person-row">
      <span class="avatar">${esc(([...p.name.trim()][0] || (i + 1)).toString().toUpperCase())}</span>
      <input class="field" data-pn="${i}" placeholder="Name" maxlength="30" value="${esc(p.name)}">
      <input class="field" data-pe="${i}" type="email" placeholder="E-Mail (optional)" value="${esc(p.email)}">
      <button class="icon-btn" data-pd="${i}" aria-label="Entfernen" ${draft.people.length <= 3 ? 'disabled' : ''}>${ICON.trash}</button>
    </div>`).join('');
    $$('[data-pn]').forEach(inp => inp.oninput = () => {
      draft.people[inp.dataset.pn].name = inp.value;
      inp.previousElementSibling.textContent = ([...inp.value.trim()][0] || (+inp.dataset.pn + 1)).toString().toUpperCase();
      drawSelects(); drawHint();
    });
    $$('[data-pn]').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { const n = $(`[data-pn="${+inp.dataset.pn + 1}"]`); n ? n.focus() : $('#add-person').click(); } });
    $$('[data-pe]').forEach(inp => inp.oninput = () => { draft.people[inp.dataset.pe].email = inp.value.trim(); saveDraft(); });
    $$('[data-pd]').forEach(b => b.onclick = () => {
      const i = +b.dataset.pd; draft.people.splice(i, 1);
      draft.pairs = draft.pairs.filter(pr => !pr.includes(i)).map(pr => pr.map(x => x > i ? x - 1 : x));
      drawPeople(); drawSelects(); drawPairs(); drawHint();
    });
  };
  const drawSelects = () => {
    const named = draft.people.map((p, i) => [String(i), p.name.trim()]).filter(x => x[1]);
    const opts = named.length ? named.map(([i, n]) => `<option value="${i}">${esc(n)}</option>`).join('') : '<option value="">Person</option>';
    const a = $('#pa').value, b = $('#pb').value, has = v => named.some(x => x[0] === v);
    $('#pa').innerHTML = opts; $('#pb').innerHTML = opts;
    $('#pa').disabled = $('#pb').disabled = named.length < 2;
    if (has(a)) $('#pa').value = a;
    $('#pb').value = has(b) ? b : (named[1]?.[0] ?? '');
    $('#add-pair').disabled = named.length < 2;
    drawPairs();
  };
  const drawPairs = () => {
    $('#pairs').innerHTML = draft.pairs.map(([a, b], k) => `<span class="pair">${esc(draft.people[a]?.name)} ⇄ ${esc(draft.people[b]?.name)}<button data-pr="${k}" aria-label="Entfernen">×</button></span>`).join('');
    $$('[data-pr]').forEach(b => b.onclick = () => { draft.pairs.splice(+b.dataset.pr, 1); drawPairs(); saveDraft(); });
  };
  const drawHint = () => {
    saveDraft();
    const n = valid().length;
    $('#draw-hint').textContent = n < 3 ? `Noch ${3 - n} ${3 - n === 1 ? 'Name' : 'Namen'} eintragen.` : `${n} Personen – jede bekommt ein geheimes Los.`;
    $('#draw').disabled = n < 3;
  };
  const bind = (sel, key) => $(sel).oninput = e => { draft[key] = e.target.value; saveDraft(); };
  bind('#g-name', 'name'); bind('#g-date', 'date'); bind('#g-budget', 'budget'); bind('#g-msg', 'msg');
  $('#add-person').onclick = () => { draft.people.push({ name: '', email: '' }); drawPeople(); $(`[data-pn="${draft.people.length - 1}"]`).focus(); };
  $('#add-pair').onclick = () => {
    const a = +$('#pa').value, b = +$('#pb').value;
    if (isNaN(a) || isNaN(b) || a === b) return toast('Bitte zwei verschiedene Personen wählen');
    if (draft.pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return toast('Dieses Paar gibt es schon');
    draft.pairs.push([a, b]); drawPairs(); saveDraft();
  };
  $('#draw').onclick = () => {
    const list = valid();
    if (new Set(list.map(n => n.toLowerCase())).size !== list.length) return toast('Jeder Name darf nur einmal vorkommen');
    // nur ausgefüllte Personen übernehmen, Indizes der Paare umrechnen
    const map = {}; const people = [];
    draft.people.forEach((p, i) => { if (p.name.trim()) { map[i] = people.length; people.push({ name: p.name.trim(), email: p.email.trim() }); } });
    const pairs = draft.pairs.filter(([a, b]) => a in map && b in map).map(([a, b]) => [map[a], map[b]]);
    const res = drawNames(people.length, pairs);
    if (!res) return toast('Mit diesen Ausschlüssen ist keine Auslosung möglich');
    const g = { id: Date.now().toString(36), name: draft.name.trim() || 'Wichteln ' + new Date().getFullYear(), date: draft.date, budget: (b => b >= 1 && b <= 9999 ? Math.round(b) : '')(parseFloat(String(draft.budget).replace(',', '.'))), msg: draft.msg.trim(), people, pairs, draw: res, sent: {}, created: Date.now() };
    GR.put(g); draft = null; saveDraft();
    location.hash = '#/gruppe/' + g.id;
    setTimeout(() => toast('🎉 Lose gezogen!'), 200);
  };
  drawPeople(); drawSelects(); drawHint();
}

function losLink(g, i) {
  const code = obf({ g: g.name, d: g.date, b: g.budget, m: g.msg, n: g.people[i].name, t: g.people[g.draw[i]].name, v: g.id });
  return location.href.split('#')[0] + '#/los/' + code;
}
function inviteText(g, i) {
  return `Hallo ${g.people[i].name}! 🎁\n\nDu bist beim Wichteln „${g.name}“ dabei${g.date ? ` (Bescherung: ${fmtDate(g.date)})` : ''}${g.budget ? `, Budget: ${g.budget} €` : ''}.\n\nHier siehst du, wen du beschenkst – der Link ist nur für dich:\n${losLink(g, i)}\n\nDanach kannst du dort deine eigene Wunschliste erstellen und in unsere Gruppe schicken – dann weiß dein Wichtel, worüber du dich freust. 🎄`;
}

const groupCallText = g => `🎁 Wichteln „${g.name}“: Bitte erstellt eure Wunschliste und teilt den Link hier im Chat – dann weiß jeder Wichtel, was gewünscht ist!\n${location.href.split('#')[0]}#/wunschliste`;
function gruppeDetail(id) {
  const g = GR.get(id);
  if (!g) { location.hash = '#/gruppe'; return; }
  const sentCount = Object.keys(g.sent).length;
  app.innerHTML = `<div class="wrap" style="padding-bottom:64px">
    <nav class="crumbs"><a href="#/gruppe">Wichtelgruppen</a><span>›</span><span>${esc(g.name)}</span></nav>
    <div class="page-head" style="padding-top:20px">
      <span class="eyebrow"><span class="dot"></span>Lose sind gezogen</span>
      <h1 style="margin-top:16px">${esc(g.name)}</h1>
      <div class="summary" style="justify-content:flex-start;margin:18px 0 0">
        <span class="chip">👥 ${g.people.length} Personen</span>
        ${g.date ? `<span class="chip">📅 ${fmtDate(g.date)}</span>` : ''}
        ${g.budget ? `<span class="chip">💶 ${g.budget} €</span>` : ''}
        ${g.pairs.length ? `<span class="chip">⇄ ${g.pairs.length} Ausschluss${g.pairs.length > 1 ? 'e' : ''}</span>` : ''}
      </div>
    </div>
    <div class="g-layout" style="padding-top:24px">
      <div class="panel">
        <h2>Einladungen verschicken</h2>
        <p class="hint">Jede Person bekommt ihren eigenen geheimen Link. Öffne die Links nicht selbst – sonst ist die Überraschung weg.</p>
        <div class="progress" style="margin:4px 0 18px"><div style="width:${sentCount / g.people.length * 100}%"></div></div>
        <div class="invite-list">${g.people.map((p, i) => `<div class="invite ${g.sent[i] ? 'sent' : ''}">
          <span class="avatar">${esc([...p.name][0].toUpperCase())}</span>
          <div class="invite-name"><b>${esc(p.name)}</b><small>${g.sent[i] ? '✓ verschickt' : esc(p.email || 'noch nicht verschickt')}</small></div>
          <div class="invite-actions">
            <a class="btn btn-wa btn-sm" data-send="${i}" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(inviteText(g, i))}">WhatsApp</a>
            <a class="btn btn-ghost btn-sm" data-send="${i}" href="mailto:${encodeURIComponent(p.email).replace('%40', '@')}?subject=${encodeURIComponent('Wichteln: ' + g.name + ' 🎁')}&body=${encodeURIComponent(inviteText(g, i))}">E-Mail</a>
            <button class="btn btn-ghost btn-sm" data-copy="${i}">Link kopieren</button>
          </div>
        </div>`).join('')}</div>
      </div>
      <aside class="sticky">
        <div class="panel">
          <h2>${sentCount === g.people.length ? '🎉 Alle eingeladen!' : `${sentCount} von ${g.people.length} verschickt`}</h2>
          <p class="hint">Tipp: Schick einen Aufruf in euren Gruppenchat, damit alle ihre <a class="link" href="#/wunschliste">Wunschliste</a> teilen – so weiß jeder Wichtel, was gewünscht ist.</p>
          <div class="stack">
            <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(groupCallText(g))}">💬 Wunschlisten-Aufruf per WhatsApp</a>
            <a class="btn btn-primary" href="${budgetPage(g.budget)}">Ideen ${g.budget ? 'bis ' + g.budget + ' €' : 'ansehen'}</a>
            <button class="btn btn-ghost" id="redraw">↺ Neu auslosen</button>
            <button class="btn btn-ghost" id="delete" style="color:var(--red)">Gruppe löschen</button>
          </div>
        </div>
      </aside>
    </div>
  </div>`;
  const mark = i => { g.sent[i] = true; GR.put(g); setTimeout(() => gruppeDetail(id), 400); };
  $$('[data-send]').forEach(a => a.addEventListener('click', () => mark(a.dataset.send)));
  $$('[data-copy]').forEach(b => b.onclick = async () => {
    const i = +b.dataset.copy;
    try { await navigator.clipboard.writeText(inviteText(g, i)); toast(`Einladung für ${g.people[i].name} kopiert`); }
    catch { prompt('Einladung kopieren:', inviteText(g, i)); }
    mark(i);
  });
  $('#redraw').onclick = () => {
    if (!confirm('Neu auslosen? Alle bisher verschickten Links werden ungültig und müssen neu verschickt werden.')) return;
    const res = drawNames(g.people.length, g.pairs);
    if (!res) return toast('Auslosung nicht möglich');
    g.draw = res; g.sent = {}; g.id = g.id.split('-')[0] + '-' + Date.now().toString(36);
    GR.del(id); GR.put(g); location.hash = '#/gruppe/' + g.id; toast('Neu ausgelost – bitte alle Links neu verschicken');
  };
  $('#delete').onclick = () => { if (confirm('Gruppe wirklich löschen?')) { GR.del(id); location.hash = '#/gruppe'; toast('Gruppe gelöscht'); } };
}

function los(code) {
  let d;
  try { d = deobf(code); } catch { d = null; }
  if (d && typeof d === 'object') {
    const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
    d = { g: str(d.g, 80), n: str(d.n, 60), t: str(d.t, 60), m: str(d.m, 300), d: /^\d{4}-\d{2}-\d{2}$/.test(d.d) ? d.d : '', b: Math.min(9999, Math.max(0, Math.round(+d.b) || 0)) };
  }
  if (!d || !d.n || !d.t) {
    app.innerHTML = `<div class="wrap"><div class="empty"><div class="big">🤔</div>Dieser Los-Link ist ungültig oder unvollständig.<br>Bitte frag die Person, die das Wichteln organisiert, nach einem neuen Link.</div></div>`;
    return;
  }
  const days = d.d ? Math.ceil((new Date(d.d + 'T00:00') - new Date(new Date().toDateString())) / 864e5) : null;
  app.innerHTML = `<div class="wrap los">
    <div class="los-card" id="los-card">
      <p class="eyebrow"><span class="dot"></span>${esc(d.g)}</p>
      <h1>Hallo ${esc(d.n)}! 👋</h1>
      <p class="muted">Dein Wichtel-Los wartet auf dich.</p>
      <button class="giftbtn" id="reveal" aria-label="Los aufdecken"><span class="gift">🎁</span></button>
      <p class="tap">Tippe auf das Geschenk, um dein Los aufzudecken</p>
      <div class="los-meta">
        ${d.d ? `<span class="chip">📅 ${fmtDate(d.d)}${days > 0 ? ` · noch ${days} ${days === 1 ? 'Tag' : 'Tage'}` : days === 0 ? ' · heute!' : ''}</span>` : ''}
        ${d.b ? `<span class="chip">💶 Budget ${d.b} €</span>` : ''}
      </div>
      ${d.m ? `<p class="los-msg">„${esc(d.m)}“</p>` : ''}
    </div>
  </div>`;
  $('#reveal').onclick = () => {
    $('#los-card').classList.add('opening');
    setTimeout(() => {
      $('#los-card').innerHTML = `
        <p class="eyebrow"><span class="dot"></span>${esc(d.g)}</p>
        <p class="muted" style="margin:22px 0 4px">Du beschenkst</p>
        <h1 class="drawn">${esc(d.t)}</h1>
        <div class="confetti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * .6).toFixed(2)}s;--c:${['#C9503A', '#E3B35E', '#2C6A4F', '#F2A7B5'][i % 4]}"></i>`).join('')}</div>
        <div class="los-meta">${d.d ? `<span class="chip">📅 ${fmtDate(d.d)}</span>` : ''}${d.b ? `<span class="chip">💶 Budget ${d.b} €</span>` : ''}</div>
        <p class="muted" style="margin-top:14px">Psst – verrate es niemandem! 🤫</p>`;
      $('#los-card').classList.remove('opening');
      $('#next').hidden = false;
    }, 650);
  };
  try { sessionStorage.setItem('ww_group', d.g); } catch {}
  const wl = WL.get();
  const wish = wl.items.length
    ? `<div class="panel los-wish"><h2>📝 Deine Wunschliste für „${esc(d.g)}“</h2><p class="hint">Du hast schon ${wl.items.length} ${wl.items.length === 1 ? 'Wunsch' : 'Wünsche'} gespeichert. Schick deine Liste in die Gruppe – dein Wichtel sieht sie, ohne dass du weißt, wer es ist.</p>
      <div class="hero-cta center"><a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`🎁 Meine Wunschliste fürs Wichteln „${d.g}“: ${shareUrl()}`)}">💬 In die Gruppe schicken</a><a class="btn btn-ghost" href="#/wunschliste">Liste bearbeiten</a></div></div>`
    : `<div class="panel los-wish"><h2>📝 Und was wünschst du dir?</h2><p class="hint">Erstelle in einer Minute deine Wunschliste und schick den Link in eure Gruppe. So bekommst du garantiert etwas, das dir gefällt – und dein Wichtel muss nicht raten.</p>
      <div class="hero-cta center"><a class="btn btn-accent" href="#/wunschliste">Wunschliste erstellen →</a></div></div>`;
  app.insertAdjacentHTML('beforeend', `<div class="wrap" id="next" hidden>${wish}<div class="steps los-next">
    <a class="step" href="#/quiz"><div class="num">✨</div><h3>Geschenk für ${esc(d.t)} finden</h3><p>Sechs kurze Fragen – und du bekommst passende Ideen.</p></a>
    <a class="step" href="${budgetPage(d.b)}"><div class="num">💶</div><h3>Ideen ${d.b ? 'bis ' + d.b + ' €' : 'stöbern'}</h3><p>Handverlesene Wichtelgeschenke in eurem Budget.</p></a>
  </div></div>`);
}

function legal(kind) {
  const imp = kind === 'impressum';
  app.innerHTML = `<div class="wrap legal">
    <h1>${imp ? 'Impressum' : 'Datenschutz'}</h1>
    ${imp ? `<h2>Angaben gemäß § 5 DDG</h2><p>Lukas Pfister<br>c/o Autorenglück #53107<br>Albert-Einstein-Straße 47<br>02977 Hoyerswerda</p><h2>Kontakt</h2><p>E-Mail: <a class="link" href="mailto:lukaswichtel@mail.de">lukaswichtel@mail.de</a></p>
      <h2>Affiliate-Hinweis</h2><p>Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Amazon und das Amazon-Logo sind Warenzeichen von Amazon.com, Inc. oder eines seiner verbundenen Unternehmen.</p>`
    : `<h2>Keine Registrierung, keine Cookies</h2><p>Diese Seite setzt keine Tracking-Cookies. Deine Wunschliste und Quiz-Antworten werden ausschließlich lokal in deinem Browser (localStorage / sessionStorage) gespeichert und nicht an einen Server übertragen.</p>
      <h2>Wichtelgruppen</h2><p>Namen, E-Mail-Adressen und die Auslosung einer Wichtelgruppe werden nur im Browser der organisierenden Person gespeichert. Jede eingeladene Person erhält einen Link, in dem nur ihr eigener Name, der gezogene Name und die Gruppendetails kodiert sind. Es werden keine Daten an einen Server übertragen; E-Mails werden über das eigene Mailprogramm verschickt.</p>
      <h2>Geteilte Wunschlisten</h2><p>Beim Teilen wird der Inhalt der Liste direkt im Link kodiert. Nur Personen, denen du den Link schickst, können die Liste sehen.</p>
      ${document.querySelector('meta[name="stats"]') ? `<h2>Besucherstatistik (GoatCounter)</h2><p>Um zu verstehen, welche Seiten und Geschenkideen hilfreich sind, zählen wir Seitenaufrufe und Klicks auf Amazon-Links mit GoatCounter (Martin Tournoij, Niederlande). Es werden keine Cookies gesetzt und keine Daten im Browser gespeichert. Übertragen werden die aufgerufene Seite, der Titel eines angeklickten Produkts, die verweisende Seite, Bildschirmgröße sowie technisch bedingt IP-Adresse und Browserkennung. GoatCounter speichert die IP-Adresse nicht, sondern bildet daraus nur kurzzeitig eine anonyme Prüfsumme, um doppelte Aufrufe zu erkennen. Persönliche Codes in Los- und Wunschlisten-Links werden nicht übertragen. Rechtsgrundlage ist unser berechtigtes Interesse an einer bedarfsgerechten Gestaltung der Website (Art. 6 Abs. 1 lit. f DSGVO). Details: <a class="link" href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener">Datenschutz bei GoatCounter</a>.</p>` : ''}
      <h2>Amazon-Partnerprogramm</h2><p>Diese Seite nimmt am Amazon EU-Partnerprogramm teil. Wenn du auf einen Amazon-Link klickst, kann Amazon Cookies setzen, um die Herkunft der Bestellung nachzuvollziehen. Details findest du in der Datenschutzerklärung von Amazon.</p>
      <h2>Hosting</h2><p>Diese Website wird über GitHub Pages bereitgestellt (GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf der Seite verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse, um die Seite auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). GitHub ist unter dem EU-US Data Privacy Framework zertifiziert. Details: <a class="link" href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a>.</p>
      <h2>Verantwortlicher</h2><p>Siehe <a class="link" href="#/impressum">Impressum</a>.</p>`}
  </div>`;
}

/* ===== Router ===== */
const routes = { '': home, quiz: arg => {
    let a; try { a = arg === 'zurueck' && JSON.parse(sessionStorage.getItem('ww_quiz')); } catch {}
    quiz = a ? { step: QUESTIONS.length - 1, a } : newQuiz(); quizView();
  }, ergebnis: results, ideen, wunschliste, liste: sharedList, gruppe, los, impressum: () => legal('impressum'), datenschutz: () => legal('datenschutz') };
function router() {
  const [r, arg] = location.hash.replace(/^#\/?/, '').split('/');
  (routes[r] || home)(arg);
  const seo = $('#seo-home');
  if (seo) seo.hidden = !!routes[r] && r !== '';
  const navKey = r === 'ergebnis' ? 'quiz' : r;
  $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', router);
window.addEventListener('scroll', () => $('.nav').classList.toggle('scrolled', scrollY > 8), { passive: true });
updateBadge();
router();

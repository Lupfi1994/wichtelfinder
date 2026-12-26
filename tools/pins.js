// Pinterest-Pins erzeugen: Bilder (1000×1500) nach /pins/ und CSV für den Massen-Upload nach _pins/
// Aufruf: PINS_OUT=<tmp>/pins.json node build.js && CH=<chrome> FONTS=<fontdir> node tools/pins.js <tmp>/pins.json
const fs = require('fs'), path = require('path');
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://wichtelfinder.de';
const data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const FONTS = process.env.FONTS;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Zusätzlicher Pin für den Generator
data.push({ url: '/wichtel-generator/', h1: 'Wichteln online auslosen', custom: 'Kostenlos & ohne Anmeldung', gift: false,
  top: [['🎲', 'Namen eintragen'], ['🚫', 'Ausschlüsse festlegen'], ['🔗', 'Links per WhatsApp teilen'], ['🤫', 'Jeder sieht nur seinen Partner'], ['📝', 'Wunschliste teilen']].map(([e, n]) => ({ e, n, t: '#E5EFE8' })),
  desc: 'Wichteln online auslosen: kostenlos und ohne Anmeldung. Namen eintragen, Ausschlüsse festlegen, geheime Links per WhatsApp verschicken – plus Wunschliste und Geschenkideen.' });

// ONLY=<Regex> erzeugt nur passende Pins (Nachschub, 1 pro Tag um 12 Uhr) in eine eigene CSV
const ONLY = process.env.ONLY && new RegExp(process.env.ONLY);
if (ONLY) data.splice(0, data.length, ...data.filter(p => ONLY.test(p.url)));

const board = u =>
  /valentinstag|jahrestag|freundin|freund\//.test(u) ? 'Geschenke für Partner & Valentinstag'
  : /muttertag|vatertag|oma|opa/.test(u) ? 'Geschenke für Mama, Papa, Oma & Opa'
  : /ostern/.test(u) ? 'Ostergeschenke & Osternest'
  : /geburtstag/.test(u) ? 'Geburtstagsgeschenke Ideen'
  : /^\/geschenkideen\//.test(u) ? 'Geschenkideen für jeden Anlass'
  : 'Wichtelgeschenke & Wichteln';

// Reihenfolge: anstehende Anlässe zuerst (Pinterest braucht ~4–6 Wochen Vorlauf), Wichteln zuletzt
const prio = u => [/valentinstag/, /jahrestag|freundin|freund\//, /ostern/, /geburtstag/, /muttertag|oma/, /vatertag|opa/, /lehrer|abschied|einzug/, /^\/geschenkideen\/$/, /generator/, /buero|unter-|frauen|maenner|kinder|teenager/].findIndex(r => r.test(u)) + 1 || 99;
data.sort((a, b) => prio(a.url) - prio(b.url));

const html = pg => {
  const head = pg.h1.split(':')[0];
  const part = (pg.h1.split(':')[1] || '').trim().replace(/^alle Ideen/, 'Ideen');
  const sub = pg.custom || (part ? `${pg.count} ${part}` : `${pg.count} Ideen, die wirklich ankommen`);
  const size = head.length > 34 ? 70 : head.length > 24 ? 82 : 96;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Lora;src:url(file://${FONTS}/Lora-Bold.ttf);font-weight:700}
@font-face{font-family:Sans;src:url(file://${FONTS}/InstrumentSans-Regular.ttf)}
@font-face{font-family:Sans;src:url(file://${FONTS}/InstrumentSans-Bold.ttf);font-weight:700}
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;background:#FAF7F2;font-family:Sans,'Noto Color Emoji';color:#1C2420;display:flex;flex-direction:column}
.top{flex:none;background:#1E4A38;color:#FAF7F2;padding:70px 70px 60px;position:relative;overflow:hidden}
.top:after{content:'';position:absolute;right:-80px;top:-80px;width:320px;height:320px;border-radius:50%;background:#2C6A4F}
.kick{font-size:28px;letter-spacing:.18em;font-weight:700;color:#E3B35E;position:relative;z-index:1}
h1{max-width:860px;font-family:Lora,'Noto Color Emoji';font-size:${size}px;line-height:1.05;margin-top:22px;position:relative;z-index:1;letter-spacing:-.01em}
.sub{font-size:34px;margin-top:22px;opacity:.9;position:relative;z-index:1}
.list{flex:1;padding:40px 60px 0;display:flex;flex-direction:column;justify-content:center;gap:24px}
.item{display:flex;align-items:center;gap:28px;background:#fff;border-radius:26px;padding:24px 30px 24px 22px;box-shadow:0 10px 30px -14px rgba(28,36,32,.22)}
.em{width:104px;height:104px;border-radius:22px;display:grid;place-items:center;font-size:58px;flex:none}
.n{font-size:35px;font-weight:700;line-height:1.15;flex:1}.pr{font-size:30px;color:#6A726C;white-space:nowrap}
.no{font-family:Lora;font-size:34px;color:#C9503A;width:30px;text-align:center}
.foot{margin:34px 60px 56px;background:#C9503A;color:#fff;border-radius:999px;padding:26px 40px;display:flex;justify-content:space-between;align-items:center;font-size:34px;font-weight:700}
.foot span:last-child{font-weight:400;font-size:30px}
</style></head><body>
<div class="top"><div class="kick">${pg.custom ? 'WICHTEL-GENERATOR' : pg.gift ? 'GESCHENKIDEEN' : 'WICHTELGESCHENKE'}</div><h1>${esc(head)}</h1><div class="sub">${esc(sub)}</div></div>
<div class="list">${pg.top.slice(0, 5).map((p, i) => `<div class="item"><div class="no">${i + 1}</div><div class="em" style="background:${p.t}">${p.e}</div><div class="n">${esc(p.n)}</div>${p.pr ? `<div class="pr">ca. ${p.pr} €</div>` : ''}</div>`).join('')}</div>
<div class="foot"><span>wichtelfinder.de</span><span>${pg.custom ? 'Jetzt kostenlos losen →' : 'Alle Ideen ansehen →'}</span></div>
</body></html>`;
};

const slug = u => u.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'start';
const CSV = process.env.CSV || 'pinterest-upload.csv';
const csvCell = s => `"${String(s).replace(/"/g, '""')}"`;

(async () => {
  fs.mkdirSync(path.join(ROOT, 'pins'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, '_pins'), { recursive: true });
  const br = await puppeteer.launch({ executablePath: process.env.CH, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] });
  const page = await br.newPage();
  await page.setViewport({ width: 1000, height: 1500 });
  const rows = [['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']];
  const start = new Date(); start.setDate(start.getDate() + 1); start.setHours(18, 0, 0, 0);
  for (const [i, pg] of data.entries()) {
    const file = `pins/${slug(pg.url)}.jpg`;
    const tmp = path.join(ROOT, '_pins', 'tmp.html');
    fs.writeFileSync(tmp, html(pg));
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    // Überschrift einpassen (lange Einzelwörter), Liste bei Bedarf kürzen
    await page.evaluate(() => { const h = document.querySelector('h1'); let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > h.clientWidth && f > 40) { f -= 2; h.style.fontSize = f + 'px'; } });
    await page.evaluate(() => { const f = document.querySelector('.foot'), l = document.querySelector('.list'); for (let p = 24; p > 8 && f.getBoundingClientRect().bottom > 1446; p -= 2) { l.style.gap = p - 6 + 'px'; l.querySelectorAll('.item').forEach(i => { i.style.paddingTop = i.style.paddingBottom = p - 6 + 'px'; }); } });
    await page.evaluate(() => { const l = document.querySelector('.list'); while (document.body.scrollHeight > 1500 && l.children.length > 3) l.lastElementChild.remove(); });
    await page.screenshot({ path: path.join(ROOT, file), type: 'jpeg', quality: 86 });
    const d = new Date(start); d.setDate(start.getDate() + (ONLY ? i : Math.floor(i / 2))); d.setHours(ONLY ? 12 : i % 2 ? 20 : 18);
    const title = (pg.custom ? pg.h1 + ' – kostenlos & ohne Anmeldung' : pg.h1.split(':')[0] + ` – ${pg.count} Ideen`).slice(0, 100);
    const kw = pg.h1.split(':')[0].replace(/&/g, ',').split(/,| und /).map(s => s.trim()).filter(Boolean).concat(pg.gift ? ['Geschenkideen', 'Geschenk'] : ['Wichteln', 'Wichtelgeschenke']).join(', ');
    rows.push([title, `${SITE}/${file}`, board(pg.url), '', pg.desc.slice(0, 500), SITE + pg.url, d.toISOString().slice(0, 19), kw]);
  }
  fs.unlinkSync(path.join(ROOT, '_pins', 'tmp.html'));
  fs.writeFileSync(path.join(ROOT, '_pins', CSV), rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n');
  await br.close();
  console.log(`✓ ${data.length} Pins → pins/, CSV → _pins/${CSV}`);
})();

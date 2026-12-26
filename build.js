// Erzeugt statische SEO-Seiten, sitemap.xml, robots.txt und llms.txt.
// Ausführen nach jeder Änderung an data.js:  node build.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const D = vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';({CONFIG,INTERESTS,VIBES,PRICE_STEPS,TINTS,PRODUCTS,LOVE,EASTER,OCCASION})');
const { CONFIG, INTERESTS, PRICE_STEPS, TINTS, LOVE, EASTER, OCCASION } = D;
const ALL = D.PRODUCTS;
const PRODUCTS = ALL.filter(p => !LOVE.has(p.id) && !EASTER.has(p.id) && !OCCASION.has(p.id)); // romantische/Oster-Ideen nur auf ihren Anlass-Seiten
const SITE = CONFIG.siteUrl.replace(/\/$/, '');
// Cookielose Statistik (GoatCounter): nur aktiv, wenn CONFIG.stats gesetzt ist
const STATS_HOST = CONFIG.stats ? `https://${CONFIG.stats}.goatcounter.com` : '';
const STATS_IMG = STATS_HOST ? ' ' + STATS_HOST : '';
const STATS_META = STATS_HOST ? `<meta name="stats" content="${STATS_HOST}">\n` : '';
const TODAY = new Date().toISOString().slice(0, 10);
const YEAR = new Date().getFullYear();

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const amz = q => `https://${CONFIG.domain}/s?k=${encodeURIComponent(q)}&tag=${encodeURIComponent(CONFIG.tag)}`;
const qText = (p, g = '', age = 0) => p.q.replace(/\{([^|}]*)\|([^}]*)\}/, (_, w, m) =>
  age && age < 14 && w === 'Damen' ? (g === 'w' ? 'Mädchen' : g === 'm' ? 'Jungen' : 'Kinder') : g === 'w' ? w : g === 'm' ? m : '').replace(/\s+/g, ' ').trim();
const amzFor = (p, o = {}) => amz(qText(p, o.g, o.age));
const iName = Object.fromEntries(INTERESTS.map(([id, , n]) => [id, n]));
const TIPS = require('./tips.js');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const range = items => `${Math.min(...items.map(p => p.pr))} bis ${Math.max(...items.map(p => p.pr))} €`;

// Plausibilitätsprüfung der Daten
const seen = new Set();
ALL.forEach(p => { if (seen.has(p.id)) console.warn('⚠ Doppelte ID: ' + p.id); seen.add(p.id); p.i.forEach(i => iName[i] || console.warn(`⚠ Unbekanntes Interesse "${i}" bei ${p.id}`)); });

/* ---------- Seitendefinitionen ---------- */
const SLUG = {
  kaffee: 'kaffee-tee', kochen: 'kochen-genuss', naschen: 'suesses-snacks', drinks: 'wein-bier-drinks', musik: 'musik', technik: 'technik',
  gaming: 'gaming', spiele: 'spiele', lesen: 'buecher-lesen', film: 'filme-serien', reisen: 'reisen', sport: 'sport-fitness', outdoor: 'outdoor',
  garten: 'pflanzen-garten', tiere: 'haustiere', kreativ: 'kreativ-diy', heimwerken: 'heimwerken-auto', wellness: 'wellness', beauty: 'beauty-pflege',
  wohnen: 'wohnen-deko', humor: 'lustig'
};
const WHO = {
  kaffee: 'morgens nicht ohne Kaffee oder Tee funktioniert', kochen: 'gerne kocht, backt oder genießt', naschen: 'eine echte Naschkatze ist',
  drinks: 'gerne ein gutes Glas Wein, Bier oder einen Cocktail genießt', musik: 'ständig Musik hört', technik: 'Technik und Gadgets liebt',
  gaming: 'gerne zockt', spiele: 'Spieleabende und Rätsel liebt', lesen: 'eine Leseratte ist', film: 'Filme und Serien liebt',
  reisen: 'am liebsten unterwegs ist', sport: 'sportlich aktiv ist', outdoor: 'gerne draußen in der Natur ist', garten: 'einen grünen Daumen hat',
  tiere: 'ein Herz für Hund, Katze & Co. hat', kreativ: 'gerne bastelt, malt oder handarbeitet', heimwerken: 'gerne schraubt, repariert oder am Auto bastelt',
  wellness: 'gerne entspannt und es sich gut gehen lässt', beauty: 'Wert auf Pflege und Beauty legt', wohnen: 'es zu Hause gemütlich mag',
  humor: 'Humor hat und über einen guten Gag lacht'
};
const H1 = {
  kaffee: 'Wichtelgeschenke für Kaffee- & Teeliebhaber', kochen: 'Wichtelgeschenke für Hobbyköche & Genießer', naschen: 'Wichtelgeschenke für Naschkatzen',
  drinks: 'Wichtelgeschenke rund um Wein, Bier & Cocktails', musik: 'Wichtelgeschenke für Musikfans', technik: 'Wichtelgeschenke für Technikfans',
  gaming: 'Wichtelgeschenke für Gamer', spiele: 'Wichtelgeschenke für Spiele- & Rätselfans', lesen: 'Wichtelgeschenke für Leseratten',
  film: 'Wichtelgeschenke für Film- & Serienfans', reisen: 'Wichtelgeschenke für Reisefans', sport: 'Wichtelgeschenke für Sportler',
  outdoor: 'Wichtelgeschenke für Outdoor-Fans', garten: 'Wichtelgeschenke für Pflanzenfreunde', tiere: 'Wichtelgeschenke für Hunde- & Katzenfans',
  kreativ: 'Wichtelgeschenke für Kreative', heimwerken: 'Wichtelgeschenke für Heimwerker & Autofans', wellness: 'Wellness-Wichtelgeschenke zum Entspannen',
  beauty: 'Wichtelgeschenke rund um Beauty & Pflege', wohnen: 'Wichtelgeschenke für ein gemütliches Zuhause', humor: 'Wichtelgeschenke mit Humor: Gags & Scherzartikel'
};

const pages = [];
const add = pg => pages.push(pg);
add({
  url: '/wichtelgeschenke/', group: 'budget', name: 'Alle Ideen', h1: 'Wichtelgeschenke: alle Ideen auf einen Blick',
  title: `Wichtelgeschenke ${YEAR}: ${PRODUCTS.length} Ideen fürs Wichteln | Wichtelfinder`,
  desc: `${PRODUCTS.length} handverlesene Wichtelgeschenke nach Budget, Alter und Interessen – von lustig bis gemütlich. Für Weihnachten, Büro und Freundeskreis.`,
  intro: 'Hier findest du alle unsere Wichtelgeschenk-Ideen – sortiert nach Preis. Jede Idee ist so ausgewählt, dass sie gut in ein typisches Wichtel-Budget passt und auch dann gut ankommt, wenn du die Person nicht so gut kennst.',
  items: PRODUCTS
});
PRICE_STEPS.forEach(eur => {
  const items = PRODUCTS.filter(p => p.pr <= eur);
  add({
    url: `/wichtelgeschenke/unter-${eur}-euro/`, group: 'budget', name: `Unter ${eur} €`, h1: `Wichtelgeschenke unter ${eur} Euro`,
    title: `Wichtelgeschenke unter ${eur} € – ${items.length} Ideen ${YEAR} | Wichtelfinder`,
    desc: `${items.length} Wichtelgeschenke bis ${eur} Euro: kreative, lustige und praktische Ideen, die nach mehr aussehen, als sie kosten.`,
    intro: `Das Budget beim Wichteln liegt bei ${eur} Euro? Kein Problem – diese ${items.length} Ideen bleiben im Rahmen und machen trotzdem richtig Freude. Die Preise sind ungefähre Richtwerte, bei Amazon findest du meist mehrere Varianten in unterschiedlichen Preislagen.`,
    items
  });
});
add({
  url: '/wichtelgeschenke/frauen/', group: 'who', name: 'Für Frauen', h1: 'Wichtelgeschenke für Frauen', o: { g: 'w' },
  title: `Wichtelgeschenke für Frauen ${YEAR}: Ideen für Kollegin, Freundin & Co. | Wichtelfinder`,
  desc: 'Wichtelgeschenke für Frauen: von Wellness und Genuss bis lustig – passende Ideen für Kollegin, Freundin, Schwester oder Mama.',
  intro: 'Du hast eine Frau gezogen und weißt nicht, was du schenken sollst? Diese Ideen kommen bei Kolleginnen, Freundinnen und in der Familie gut an – von Wellness über Genuss bis zum Lacher. Bei Kleidung und Socken führen die Links direkt zu Damenmodellen.',
  items: PRODUCTS.filter(p => /w/i.test(p.g) || (!p.g && p.lo <= 18 && p.hi >= 40 && (p.u || p.q.includes('{'))))
});
add({
  url: '/wichtelgeschenke/maenner/', group: 'who', name: 'Für Männer', h1: 'Wichtelgeschenke für Männer', o: { g: 'm' },
  title: `Wichtelgeschenke für Männer ${YEAR}: Ideen für Kollegen, Freund & Co. | Wichtelfinder`,
  desc: 'Wichtelgeschenke für Männer: Gadgets, Genuss, Werkzeug und Gags – passende Ideen für Kollegen, Freund, Bruder oder Papa.',
  intro: 'Männer sind schwer zu beschenken? Nicht mit diesen Ideen: Von Gadgets und Grillzubehör über Genuss bis zum Scherzartikel ist für jeden Typ etwas dabei. Bei Kleidung und Socken führen die Links direkt zu Herrenmodellen.',
  items: PRODUCTS.filter(p => /m/i.test(p.g) || (!p.g && p.lo <= 18 && p.hi >= 40 && (p.u || p.q.includes('{'))))
});
add({
  url: '/wichtelgeschenke/kinder/', group: 'who', name: 'Für Kinder', h1: 'Wichtelgeschenke für Kinder', o: { age: 8 },
  title: `Wichtelgeschenke für Kinder – Ideen ${YEAR} | Wichtelfinder`,
  desc: 'Wichtelgeschenke für Kinder: spannende, kreative und kuschelige Ideen für Wichteln in Schule, Kita, Verein und Familie.',
  intro: 'Wichteln in der Schulklasse, im Verein oder in der Familie? Diese Geschenke eignen sich für Kinder von etwa 6 bis 12 Jahren und passen in ein kleines Budget.',
  items: PRODUCTS.filter(p => p.lo <= 8 && p.hi >= 6 && !/[WM]/.test(p.g))
});
add({
  url: '/wichtelgeschenke/teenager/', group: 'who', name: 'Für Teenager', h1: 'Wichtelgeschenke für Teenager', o: { age: 15 },
  title: `Wichtelgeschenke für Teenager & Jugendliche ${YEAR} | Wichtelfinder`,
  desc: 'Wichtelgeschenke für Teenager: Gadgets, Deko fürs Zimmer, Spiele und lustige Ideen für Jugendliche zwischen 13 und 17.',
  intro: 'Teenager zu beschenken ist eine Kunst. Diese Ideen treffen den Geschmack von Jugendlichen – von LED-Deko fürs Zimmer über Gadgets bis zu Spielen für den nächsten Abend mit Freunden.',
  items: PRODUCTS.filter(p => p.lo <= 15 && p.hi >= 15 && !/[WM]/.test(p.g))
});
add({
  url: '/wichtelgeschenke/buero-kollegen/', group: 'anlass', name: 'Für Kollegen', subj: 'für Kollegen', h1: 'Wichtelgeschenke für Kollegen & Büro-Wichteln',
  title: `Büro-Wichteln: Wichtelgeschenke für Kollegen ${YEAR} | Wichtelfinder`,
  desc: 'Wichtelgeschenke fürs Büro: neutrale, sympathische Ideen für Kollegen, die man kaum kennt – von lustig bis praktisch.',
  intro: 'Beim Büro-Wichteln kennt man die beschenkte Person oft nur flüchtig. Diese Geschenke funktionieren für fast alle: neutral, sympathisch und ohne Risiko, danebenzuliegen.',
  items: PRODUCTS.filter(p => p.u && p.lo <= 25 && p.hi >= 50 && !/[WM]/.test(p.g))
});
add({
  url: '/wichtelgeschenke/schrottwichteln/', group: 'anlass', name: 'Schrottwichteln', subj: 'zum Schrottwichteln', h1: 'Schrottwichteln & lustige Wichtelgeschenke',
  title: `Schrottwichteln: lustige Wichtelgeschenke ${YEAR} | Wichtelfinder`,
  desc: 'Lustige Wichtelgeschenke für Schrottwichteln und Spaßwichteln – skurril, witzig und garantiert für Lacher gut.',
  intro: 'Beim Schrottwichteln oder Spaßwichteln zählt der Lacher, nicht der Nutzen. Diese Ideen sorgen garantiert für Gesprächsstoff – und manche davon benutzt man am Ende sogar wirklich.',
  items: PRODUCTS.filter(p => p.v.includes('lustig') && p.lo <= 18)
});
add({
  url: '/wichtelgeschenke/last-minute/', group: 'anlass', name: 'Last Minute', h1: 'Last-Minute-Wichtelgeschenke', subj: 'in letzter Minute',
  title: `Last-Minute-Wichtelgeschenke ${YEAR}: schnelle Ideen, die immer passen | Wichtelfinder`,
  desc: 'Wichteln ist morgen und du hast noch nichts? Last-Minute-Wichtelgeschenke, die fast jedem gefallen – schnell bestellt, ohne langes Überlegen.',
  intro: 'Das Wichteln steht vor der Tür und du hast noch kein Geschenk? Keine Panik: Diese Ideen passen zu fast jedem, man muss die Person kaum kennen und sie sind bei Amazon in vielen Varianten schnell lieferbar. Achte beim Bestellen auf das angezeigte Lieferdatum.',
  items: PRODUCTS.filter(p => p.u && p.lo <= 18 && p.hi >= 50 && !/[WM]/.test(p.g))
});
INTERESTS.forEach(([id, e, n]) => {
  const items = PRODUCTS.filter(p => p.i.includes(id));
  if (items.length < 4) return;
  add({
    url: `/wichtelgeschenke/${SLUG[id]}/`, group: 'interest', name: n, emoji: e, h1: H1[id], subj: H1[id].startsWith('Wichtelgeschenke ') ? '' : `für jemanden, der ${WHO[id]}`,
    title: `${H1[id]}: ${items.length} Ideen | Wichtelfinder`,
    desc: `Wichtelgeschenke für alle, die ${WHO[id]}: ${items.length} Ideen von ca. ${range(items)}.`,
    intro: `Du hast jemanden gezogen, der ${WHO[id]}? Dann bist du hier richtig: Diese ${items.length} Wichtelgeschenke rund um ${n} sind nach Preis sortiert und passen zu typischen Wichtel-Budgets.`,
    items
  });
});

/* ---------- Ganzjährige Geschenkideen (Geburtstag, Muttertag) ---------- */
const XMAS = new Set(['ausstecher', 'gluehwein', 'poporutscher', 'eiskratzer', 'schneekugel', 'weihnachtstasse', 'weihnachtspulli', 'weihnachtsmuetze']);
const YEARLY = PRODUCTS.filter(p => !XMAS.has(p.id) && !/weihnacht|advent/i.test(p.n + p.d));
const adultMix = g => p => new RegExp(g, 'i').test(p.g) || (!p.g && p.lo <= 25 && p.hi >= 45 && (p.u || p.q.includes('{')));
const MOM_I = ['kaffee', 'kochen', 'naschen', 'wellness', 'beauty', 'garten', 'wohnen', 'lesen', 'kreativ', 'reisen', 'drinks'];
const momRank = p => p.i.filter(i => ['wellness', 'beauty', 'garten', 'kaffee', 'wohnen'].includes(i)).length * 2 + (/w/i.test(p.g) ? 1 : 0) + (p.v.includes('gemuetlich') || p.v.includes('edel') ? 1 : 0);
const MOM = YEARLY.filter(p => p.lo <= 35 && p.hi >= 60 && !/m/i.test(p.g) && (/w/i.test(p.g) || p.i.some(i => MOM_I.includes(i))) && !p.v.includes('lustig'));
const mday = (() => { const n = new Date(TODAY); for (const y of [n.getFullYear(), n.getFullYear() + 1]) { const d = new Date(y, 4, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7); if (d >= n) return d; } })();
const MDAY = mday.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
const GIFT = { kind: 'gift', group: 'gift' };
add({ ...GIFT, url: '/geschenkideen/', name: 'Alle Anlässe', h1: 'Geschenkideen für jeden Anlass', subj: 'für jeden Anlass', noun: ['Geschenk', 'Geschenke'],
  title: `Geschenkideen ${YEAR}: ${YEARLY.length} Ideen für Geburtstag, Muttertag & Co. | Wichtelfinder`,
  desc: `${YEARLY.length} Geschenkideen nach Budget, Alter und Interessen – für Geburtstag, Muttertag, Kollegen und Freunde. Kleine Geschenke von ca. ${range(YEARLY)}.`,
  intro: 'Nicht nur zum Wichteln: Hier findest du kleine und mittlere Geschenke, die das ganze Jahr passen – zum Geburtstag, zum Muttertag, als Dankeschön oder einfach so. Alle Ideen sind nach Preis sortiert.',
  items: YEARLY });
add({ ...GIFT, url: '/geschenkideen/geburtstag/', name: '🎂 Geburtstag', h1: 'Geburtstagsgeschenke: kleine Ideen, die Freude machen', subj: 'für Freunde, Kollegen und Familie', noun: ['Geburtstagsgeschenk', 'Geburtstagsgeschenke'],
  title: `Geburtstagsgeschenke ${YEAR}: ${YEARLY.length} kleine Ideen | Wichtelfinder`,
  desc: `Geburtstagsgeschenk gesucht? ${YEARLY.length} Ideen für Freunde, Kollegen und Familie – nach Budget und Interessen, von ca. ${range(YEARLY)}.`,
  intro: 'Ein Geburtstag steht an und dir fehlt die zündende Idee? Hier sind kleine Geburtstagsgeschenke für Freunde, Kollegen und Familie – von lustig über gemütlich bis praktisch. Tipp: Mit dem Geschenk-Finder bekommst du in sechs Fragen Ideen, die zu Alter und Interessen passen.',
  items: YEARLY });
add({ ...GIFT, url: '/geschenkideen/geburtstag-frau/', name: 'Geburtstag Frau', h1: 'Geburtstagsgeschenke für Frauen', subj: 'für Frauen', rank: p => (/w/i.test(p.g) ? 2 : 0) + momRank(p) / 2, noun: ['Geburtstagsgeschenk', 'Geburtstagsgeschenke'], o: { g: 'w' },
  title: `Geburtstagsgeschenke für Frauen ${YEAR}: Ideen für Freundin, Kollegin & Mama | Wichtelfinder`,
  desc: 'Geburtstagsgeschenke für Frauen: Wellness, Genuss, Deko und kleine Gadgets – passende Ideen für Freundin, Kollegin, Schwester oder Mama.',
  intro: 'Du suchst ein Geburtstagsgeschenk für eine Frau? Diese Ideen kommen bei Freundinnen, Kolleginnen und in der Familie gut an – von Wellness und Genuss bis zu kleinen Gadgets. Bei Kleidung führen die Links direkt zu Damenmodellen.',
  items: YEARLY.filter(adultMix('w')) });
add({ ...GIFT, url: '/geschenkideen/geburtstag-mann/', name: 'Geburtstag Mann', h1: 'Geburtstagsgeschenke für Männer', subj: 'für Männer', rank: p => (/m/i.test(p.g) ? 3 : 0) + p.i.filter(i => ['technik', 'heimwerken', 'drinks', 'outdoor', 'gaming', 'sport'].includes(i)).length, noun: ['Geburtstagsgeschenk', 'Geburtstagsgeschenke'], o: { g: 'm' },
  title: `Geburtstagsgeschenke für Männer ${YEAR}: Ideen für Freund, Kollegen & Papa | Wichtelfinder`,
  desc: 'Geburtstagsgeschenke für Männer: Gadgets, Grillzubehör, Genuss und Werkzeug – passende Ideen für Freund, Kollegen, Bruder oder Papa.',
  intro: 'Männer zum Geburtstag beschenken muss nicht schwer sein: Von Gadgets und Grillzubehör über Genuss bis zum Werkzeug ist hier für jeden Typ etwas dabei. Bei Kleidung führen die Links direkt zu Herrenmodellen.',
  items: YEARLY.filter(adultMix('m')) });
add({ ...GIFT, url: '/geschenkideen/geburtstag-kinder/', name: 'Kindergeburtstag', h1: 'Geschenke zum Kindergeburtstag', subj: 'zum Kindergeburtstag', rank: p => (p.hi <= 16 ? 3 : 0) + p.i.filter(i => ['spiele', 'kreativ', 'technik', 'outdoor'].includes(i)).length, noun: ['Geschenk', 'Geschenke'], o: { age: 8 },
  title: `Geschenke zum Kindergeburtstag ${YEAR}: Ideen für 6- bis 12-Jährige | Wichtelfinder`,
  desc: 'Mitbringsel und Geschenke zum Kindergeburtstag: spannende, kreative und lustige Ideen für Kinder von etwa 6 bis 12 Jahren – mit kleinem Budget.',
  intro: 'Dein Kind ist zum Kindergeburtstag eingeladen? Diese Geschenke eignen sich für Kinder von etwa 6 bis 12 Jahren, passen in ein kleines Budget und machen garantiert Spaß – vom Experimentierset bis zum Spiel.',
  items: YEARLY.filter(p => p.lo <= 8 && p.hi >= 6 && !/[WM]/.test(p.g)) });
add({ ...GIFT, url: '/geschenkideen/geburtstag-unter-20-euro/', name: 'Geburtstag unter 20 €', h1: 'Geburtstagsgeschenke unter 20 Euro', subj: 'unter 20 Euro', noun: ['Geburtstagsgeschenk', 'Geburtstagsgeschenke'],
  title: `Geburtstagsgeschenke unter 20 € – kleine Ideen ${YEAR} | Wichtelfinder`,
  desc: 'Kleine Geburtstagsgeschenke bis 20 Euro: originell, lustig oder praktisch – ideal für Kollegen, Bekannte und Freunde.',
  intro: 'Ein kleines Geschenk reicht? Diese Geburtstagsgeschenke kosten höchstens rund 20 Euro und sehen trotzdem nach mehr aus – perfekt für Kollegen, Bekannte und Freunde.',
  items: YEARLY.filter(p => p.pr <= 20) });
add({ ...GIFT, url: '/geschenkideen/muttertag/', name: '💐 Muttertag', h1: 'Geschenke zum Muttertag', subj: 'für Mama', rank: momRank, noun: ['Muttertagsgeschenk', 'Muttertagsgeschenke'], o: { g: 'w', age: 50 },
  title: `Muttertagsgeschenke ${mday.getFullYear()}: ${MOM.length} liebevolle Ideen für Mama | Wichtelfinder`,
  desc: `Muttertag ist am ${MDAY}. ${MOM.length} Geschenkideen für Mama: Wellness, Genuss, Garten und Gemütliches – von ca. ${range(MOM)}.`,
  intro: `Muttertag ist am ${MDAY} – Zeit, Danke zu sagen. Diese Ideen bringen Mama zum Lächeln: von Wellness und Genuss über Garten bis zu Gemütlichem für zu Hause. Tipp: Rechtzeitig bestellen, denn kurz vor Muttertag sind beliebte Artikel oft knapp.`,
  items: MOM });
add({ ...GIFT, url: '/geschenkideen/muttertag-unter-20-euro/', name: 'Muttertag unter 20 €', h1: 'Kleine Muttertagsgeschenke unter 20 Euro', subj: 'unter 20 Euro', rank: momRank, noun: ['Muttertagsgeschenk', 'Muttertagsgeschenke'], o: { g: 'w', age: 50 },
  title: `Kleine Muttertagsgeschenke unter 20 € (${mday.getFullYear()}) | Wichtelfinder`,
  desc: `Kleine Geschenke zum Muttertag am ${MDAY}: liebevolle Ideen für Mama bis 20 Euro.`,
  intro: 'Es muss nicht teuer sein: Diese kleinen Muttertagsgeschenke kosten höchstens rund 20 Euro und zeigen trotzdem, dass du an sie gedacht hast – ideal auch als Geschenk von Kindern.',
  items: MOM.filter(p => p.pr <= 20) });

const SEN_I = ['kaffee', 'kochen', 'naschen', 'wellness', 'garten', 'wohnen', 'lesen', 'kreativ', 'reisen', 'spiele', 'tiere', 'film', 'musik', 'drinks', 'heimwerken', 'outdoor'];
const senior = no => p => p.lo <= 65 && p.hi >= 75 && !new RegExp(no, 'i').test(p.g) && !p.i.includes('gaming') && p.i.some(i => SEN_I.includes(i));
const SEN_TOP = { oma: ['erzaehlmal', 'fototasse', 'bilderrahmen', 'kirschkernkissen', 'heizdecke', 'leselupe', 'fussbad', 'teeset'], opa: ['erzaehlmal', 'bilderrahmen', 'multitool', 'reiseschach', 'leselupe', 'thermoskanne', 'kreuzwort', 'heizdecke'] };
const senRank = (key, ints) => p => (SEN_TOP[key].includes(p.id) ? 20 - SEN_TOP[key].indexOf(p.id) : 0) + p.i.filter(i => ints.includes(i)).length * 2 + (p.v.includes('gemuetlich') ? 1 : 0) + (p.u ? 1 : 0);
const omaRank = senRank('oma', ['wellness', 'garten', 'kaffee', 'wohnen', 'lesen', 'kreativ', 'naschen', 'kochen']);
const opaRank = senRank('opa', ['garten', 'heimwerken', 'drinks', 'kaffee', 'lesen', 'outdoor', 'spiele']);
const fits = rank => p => rank(p) >= 3 && !(p.v.length === 1 && p.v[0] === 'lustig') && !p.i.includes('humor');
const OMA = YEARLY.filter(p => senior('m')(p) && fits(omaRank)(p)), OPA = YEARLY.filter(p => senior('w')(p) && fits(opaRank)(p));
add({ ...GIFT, url: '/geschenkideen/oma/', name: '👵 Oma', h1: 'Geschenke für Oma: liebevolle Ideen', subj: 'für Oma', rank: omaRank, noun: ['Geschenk', 'Geschenke'], o: { g: 'w', age: 70 },
  title: `Geschenke für Oma ${YEAR}: ${OMA.length} liebevolle Ideen | Wichtelfinder`,
  desc: `Geschenk für Oma gesucht? ${OMA.length} Ideen zum Geburtstag, zu Weihnachten oder einfach so – Wellness, Garten, Genuss und Gemütliches, von ca. ${range(OMA)}.`,
  intro: 'Oma hat schon alles? Diese Ideen zeigen ihr, dass du an sie denkst – zum Geburtstag, zu Weihnachten, zum Muttertag oder einfach so. Von Wellness und Genuss über Garten bis zu Gemütlichem für zu Hause. Tipp: Eine persönliche Karte oder ein Foto dazu macht jedes Geschenk für Oma noch schöner.',
  items: OMA });
add({ ...GIFT, url: '/geschenkideen/opa/', name: '👴 Opa', h1: 'Geschenke für Opa: Ideen, die Freude machen', subj: 'für Opa', rank: opaRank, noun: ['Geschenk', 'Geschenke'], o: { g: 'm', age: 70 },
  title: `Geschenke für Opa ${YEAR}: ${OPA.length} Ideen für Geburtstag & Weihnachten | Wichtelfinder`,
  desc: `Geschenk für Opa gesucht? ${OPA.length} Ideen zum Geburtstag, zu Weihnachten oder einfach so – Garten, Werkzeug, Genuss und Spiele, von ca. ${range(OPA)}.`,
  intro: 'Opa wünscht sich angeblich nichts? Diese Ideen kommen trotzdem gut an – zum Geburtstag, zu Weihnachten, zum Vatertag oder einfach so. Von Garten und Werkzeug über Genuss bis zu Spielen für gemeinsame Nachmittage. Tipp: Gemeinsame Zeit ist für viele Großeltern das schönste Geschenk – ein Spiel oder ein Ausflug verbindet beides.',
  items: OPA });

/* ---------- Valentinstag ---------- */
const vday = (() => { const n = new Date(TODAY); for (const y of [n.getFullYear(), n.getFullYear() + 1]) { const d = new Date(y, 1, 14); if (d >= n) return d; } })();
const VDAY = vday.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const VAL_I = ['wellness', 'beauty', 'naschen', 'drinks', 'kochen', 'wohnen', 'film', 'reisen', 'kaffee', 'musik', 'kreativ', 'spiele'];
const VAL = ALL.filter(p => LOVE.has(p.id) || (!XMAS.has(p.id) && !EASTER.has(p.id) && !OCCASION.has(p.id) && !/weihnacht|advent/i.test(p.n + p.d) && p.lo <= 25 && p.hi >= 40 && !p.i.includes('humor')
  && (p.v.includes('edel') || p.v.includes('gemuetlich')) && p.i.some(i => VAL_I.includes(i))));
const VAL_TOP = { all: ['ewigerose', 'liebesbuch', 'sternenkarte', 'dateideen', 'massagekerze'], sie: ['herzkette', 'ewigerose', 'liebesbuch', 'rosenbaer', 'massagekerze'], ihn: ['dateideen', 'liebesbuch', 'whiskysteine', 'paarfragen', 'sternenkarte'] };
const valRank = (key, extra) => p => (VAL_TOP[key].includes(p.id) ? 40 - VAL_TOP[key].indexOf(p.id) : 0) + (LOVE.has(p.id) ? 10 : 0) + (p.v.includes('edel') ? 2 : 0) + extra(p);
const VAL_TIP = 'Valentinstag ist am ' + VDAY + '. Tipp: Rechtzeitig bestellen – in der Woche davor sind beliebte Geschenke oft knapp und der Versand dauert länger.';
add({ ...GIFT, url: '/geschenkideen/valentinstag/', name: '💘 Valentinstag', h1: 'Valentinstagsgeschenke: romantische Ideen', subj: 'zum Valentinstag', rank: valRank('all', p => p.i.filter(i => ['wellness', 'naschen', 'wohnen'].includes(i)).length), noun: ['Valentinstagsgeschenk', 'Valentinstagsgeschenke'], o: { age: 30 },
  title: `Valentinstagsgeschenke ${vday.getFullYear()}: ${VAL.length} romantische Ideen | Wichtelfinder`,
  desc: `Valentinstag am ${VDAY}: ${VAL.length} romantische Geschenkideen für Partnerin und Partner – von der ewigen Rose bis zum Date-Rubbellos, ca. ${range(VAL)}.`,
  intro: 'Du suchst ein Geschenk zum Valentinstag? Hier findest du romantische, persönliche und genussvolle Ideen für deine Partnerin oder deinen Partner – von kleinen Aufmerksamkeiten bis zum besonderen Geschenk. ' + VAL_TIP,
  items: VAL });
const VAL_W = VAL.filter(p => !/m/i.test(p.g)), VAL_M = VAL.filter(p => !/w/i.test(p.g));
add({ ...GIFT, url: '/geschenkideen/valentinstag-fuer-sie/', name: 'Valentinstag für sie', h1: 'Valentinstagsgeschenke für sie', subj: 'für sie', rank: valRank('sie', p => (/w/i.test(p.g) ? 2 : 0) + p.i.filter(i => ['wellness', 'beauty', 'naschen', 'wohnen'].includes(i)).length), noun: ['Valentinstagsgeschenk', 'Valentinstagsgeschenke'], o: { g: 'w', age: 30 },
  title: `Valentinstagsgeschenke für sie ${vday.getFullYear()}: ${VAL_W.length} Ideen für Freundin & Frau | Wichtelfinder`,
  desc: `Valentinstagsgeschenk für deine Freundin oder Frau: ${VAL_W.length} romantische Ideen – Schmuck, Wellness, Genuss und Persönliches, ca. ${range(VAL_W)}.`,
  intro: 'Ein Valentinstagsgeschenk für deine Freundin oder Frau, das von Herzen kommt: von Schmuck und Wellness über Süßes bis zu persönlichen Ideen zum Ausfüllen. ' + VAL_TIP,
  items: VAL_W });
add({ ...GIFT, url: '/geschenkideen/valentinstag-fuer-ihn/', name: 'Valentinstag für ihn', h1: 'Valentinstagsgeschenke für ihn', subj: 'für ihn', rank: valRank('ihn', p => (/m/i.test(p.g) ? 2 : 0) + p.i.filter(i => ['drinks', 'kochen', 'spiele', 'film', 'musik'].includes(i)).length - (/w/i.test(p.g) ? 3 : 0) - (p.i.includes('beauty') ? 2 : 0)), noun: ['Valentinstagsgeschenk', 'Valentinstagsgeschenke'], o: { g: 'm', age: 30 },
  title: `Valentinstagsgeschenke für ihn ${vday.getFullYear()}: ${VAL_M.length} Ideen für Freund & Mann | Wichtelfinder`,
  desc: `Valentinstagsgeschenk für deinen Freund oder Mann: ${VAL_M.length} Ideen – Genuss, gemeinsame Erlebnisse und Persönliches, ca. ${range(VAL_M)}.`,
  intro: 'Männer zum Valentinstag beschenken? Diese Ideen kommen an: Genuss, gemeinsame Erlebnisse wie Spieleabend oder Date-Ideen und persönliche Geschenke, die zeigen, dass du ihn kennst. ' + VAL_TIP,
  items: VAL_M });

/* ---------- Vatertag (Christi Himmelfahrt = Ostersonntag + 39 Tage) ---------- */
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
  h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(y, mo - 1, ((h + l - 7 * m + 114) % 31) + 1); };
const fday = (() => { const n = new Date(TODAY); for (const y of [n.getFullYear(), n.getFullYear() + 1]) { const d = easter(y); d.setDate(d.getDate() + 39); if (d >= n) return d; } })();
const FDAY = fday.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const DAD_I = ['drinks', 'heimwerken', 'outdoor', 'kochen', 'technik', 'sport', 'kaffee', 'spiele', 'lesen', 'musik', 'garten', 'film'];
const DAD_TOP = ['grillbesteck', 'craftbeer', 'erzaehlmal', 'multitool', 'whiskysteine'];
const dadRank = p => (DAD_TOP.includes(p.id) ? 40 - DAD_TOP.indexOf(p.id) : 0) + (/m/i.test(p.g) ? 2 : 0) + p.i.filter(i => ['drinks', 'heimwerken', 'outdoor', 'kochen'].includes(i)).length * 2 + (p.u ? 1 : 0);
const DAD = YEARLY.filter(p => p.lo <= 55 && p.hi >= 60 && !/w/i.test(p.g) && !p.i.includes('beauty') && (/m/i.test(p.g) || p.i.some(i => DAD_I.includes(i))) && dadRank(p) >= 2);
add({ ...GIFT, url: '/geschenkideen/vatertag/', name: '👨 Vatertag', h1: 'Geschenke zum Vatertag', subj: 'für Papa', rank: dadRank, noun: ['Vatertagsgeschenk', 'Vatertagsgeschenke'], o: { g: 'm', age: 50 },
  title: `Vatertagsgeschenke ${fday.getFullYear()}: ${DAD.length} Ideen für Papa | Wichtelfinder`,
  desc: `Vatertag ist am ${FDAY}. ${DAD.length} Geschenkideen für Papa: Grillen, Bier & Whisky, Werkzeug und Outdoor – von ca. ${range(DAD)}.`,
  intro: `Vatertag ist am ${FDAY} (Christi Himmelfahrt). Diese Ideen kommen bei Papa an: vom Grillzubehör über Craft-Beer und Whisky bis zu Werkzeug, Outdoor-Ausrüstung und Erinnerungen zum Ausfüllen. Tipp: Rechtzeitig bestellen – über das lange Wochenende dauert der Versand oft länger.`,
  items: DAD });

/* ---------- Weitere Anlässe ---------- */
const topRank = (top, extra) => p => (top.includes(p.id) ? 100 - top.indexOf(p.id) * 10 : 0) + extra(p);
const notJoke = p => !(p.v.length === 1 && p.v[0] === 'lustig') && !p.i.includes('humor');
const adult = p => p.lo <= 25 && p.hi >= 50 && !/[WM]/.test(p.g);
const has = (p, list) => p.i.some(i => list.includes(i));
const DEADLINE = 'Tipp: Rechtzeitig bestellen – kurz vor dem Termin dauert der Versand oft länger.';

const oday = (() => { const n = new Date(TODAY); for (const y of [n.getFullYear(), n.getFullYear() + 1]) { const d = easter(y); if (d >= n) return d; } })();
const ODAY = oday.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
const OST_TOP = ['schokohase', 'eierfarben', 'osternest', 'ostereiersuche', 'osterbacken'];
const OST = ALL.filter(p => EASTER.has(p.id) || (YEARLY.includes(p) && p.pr <= 20 && p.lo <= 10 && notJoke(p) && !/[WM]/.test(p.g) && has(p, ['naschen', 'garten', 'kreativ', 'spiele']) && (p.v.includes('gemuetlich') || p.u)));
add({ ...GIFT, url: '/geschenkideen/ostern/', name: '🐣 Ostern', h1: 'Geschenke zu Ostern: Ideen fürs Osternest', subj: 'zu Ostern', rank: topRank(OST_TOP, p => (EASTER.has(p.id) ? 10 : 0) + (p.i.includes('naschen') ? 2 : 0) + (p.hi <= 16 ? 1 : 0)), noun: ['Ostergeschenk', 'Ostergeschenke'], o: { age: 8 },
  title: `Ostergeschenke ${oday.getFullYear()}: ${OST.length} Ideen fürs Osternest | Wichtelfinder`,
  desc: `Ostern ist am ${ODAY}. ${OST.length} Ideen fürs Osternest – für Kinder, Familie und Freunde, von Schoko-Hase bis Eiersuche, ca. ${range(OST)}.`,
  intro: `Ostersonntag ist am ${ODAY}. Hier findest du kleine Geschenke fürs Osternest: Süßes, Ideen zum Basteln und Spielen für Kinder und kleine Aufmerksamkeiten für Familie und Freunde. ${DEADLINE}`,
  items: OST });

const TEACH_TOP = ['lehrertasse', 'lehrerstift', 'kraeuter', 'pralinen', 'teeset'];
const byId = id => ALL.find(p => p.id === id);
const TEACH = ['lehrertasse', 'lehrerstift'].map(byId).concat(YEARLY.filter(p => adult(p) && p.pr <= 25 && notJoke(p) && has(p, ['kaffee', 'naschen', 'garten', 'wohnen', 'lesen', 'kreativ', 'wellness']) && !p.i.includes('beauty')));
add({ ...GIFT, url: '/geschenkideen/lehrer/', name: '🍎 Lehrer & Erzieher', h1: 'Geschenke für Lehrer und Erzieher', subj: 'für Lehrer und Erzieher', rank: topRank(TEACH_TOP, p => (p.v.includes('gemuetlich') ? 1 : 0) + (p.u ? 1 : 0)), noun: ['Dankeschön', 'Dankeschön-Geschenke'], o: { age: 40 },
  title: `Geschenke für Lehrer & Erzieher ${YEAR}: ${TEACH.length} Ideen zum Dankeschön | Wichtelfinder`,
  desc: `Dankeschön zum Schuljahresende oder Kita-Abschied: ${TEACH.length} Geschenkideen für Lehrerinnen, Lehrer und Erzieher – auch als Klassengeschenk, ca. ${range(TEACH)}.`,
  intro: 'Schuljahresende, Abschied aus der Kita oder einfach ein Danke: Diese Geschenke für Lehrerinnen, Lehrer, Erzieherinnen und Erzieher sind persönlich, aber nicht zu groß. Tipp: Sammelt als Klasse und legt eine Karte bei, auf der jedes Kind unterschreibt – das freut Lehrkräfte oft am meisten.',
  items: TEACH });

const BYE_TOP = ['abschiedsbuch', 'kraeuter', 'kaffeeset', 'thermobecher', 'pralinen'];
const BYE = [byId('abschiedsbuch')].concat(YEARLY.filter(p => adult(p) && p.pr <= 40 && notJoke(p) && has(p, ['kaffee', 'naschen', 'drinks', 'garten', 'reisen', 'wohnen', 'lesen', 'wellness', 'kochen'])));
add({ ...GIFT, url: '/geschenkideen/abschied-kollegen/', name: '👋 Abschied Kollegen', h1: 'Abschiedsgeschenke für Kollegen', subj: 'zum Abschied von Kollegen', rank: topRank(BYE_TOP, p => (p.i.includes('reisen') ? 1 : 0) + (p.u ? 1 : 0)), noun: ['Abschiedsgeschenk', 'Abschiedsgeschenke'], o: { age: 40 },
  title: `Abschiedsgeschenke für Kollegen ${YEAR}: ${BYE.length} Ideen für Jobwechsel & Rente | Wichtelfinder`,
  desc: `Kollege oder Kollegin geht? ${BYE.length} Abschiedsgeschenke für Jobwechsel, Umzug oder Ruhestand – persönlich, nützlich und auch als Sammelgeschenk, ca. ${range(BYE)}.`,
  intro: 'Ein Kollege wechselt den Job, zieht weg oder geht in Rente? Diese Abschiedsgeschenke zeigen, dass die gemeinsame Zeit etwas bedeutet hat. Tipp: Ein Abschiedsbuch, in das jeder eine Seite schreibt, ist oft das Geschenk, das am längsten aufgehoben wird – zusammen mit einer Kleinigkeit fürs neue Kapitel.',
  items: BYE });

const HOME_TOP = ['brotsalz', 'fussmatteeinzug', 'kraeuter', 'duftstaebchen', 'schluesselbrett'];
const HOME = ['brotsalz', 'fussmatteeinzug'].map(byId).concat(YEARLY.filter(p => adult(p) && p.pr <= 40 && has(p, ['wohnen', 'kochen', 'garten']) && !has(p, ['gaming', 'film', 'musik']) && (notJoke(p) || p.id === 'fussmatte')));
add({ ...GIFT, url: '/geschenkideen/einzug/', name: '🏡 Einzug', h1: 'Geschenke zum Einzug und zur Einweihung', subj: 'zum Einzug', rank: topRank(HOME_TOP, p => (p.v.includes('praktisch') ? 1 : 0) + (p.i.includes('wohnen') ? 1 : 0)), noun: ['Einzugsgeschenk', 'Einzugsgeschenke'], o: { age: 30 },
  title: `Geschenke zum Einzug ${YEAR}: ${HOME.length} Ideen zur Wohnungseinweihung | Wichtelfinder`,
  desc: `Einweihungsparty steht an? ${HOME.length} Geschenke zum Einzug – von Brot und Salz über Pflanzen bis Deko für die neue Wohnung, ca. ${range(HOME)}.`,
  intro: 'Neue Wohnung, neues Haus: Zum Einzug bringt man traditionell Brot und Salz mit – für Wohlstand und dass es nie an etwas fehlt. Hier findest du dazu passende Geschenke zur Einweihung: Praktisches für die Küche, Pflanzen und Deko, die das neue Zuhause gemütlich machen.',
  items: HOME });

const ANNI_TOP = ['sternenkarte', 'liebesbuch', 'fotoalbum', 'dateideen', 'ewigerose'];
const ANNI = VAL.filter(p => !p.i.includes('beauty') || LOVE.has(p.id)).concat(YEARLY.filter(p => ['fotoalbum', 'collagerahmen', 'fotolichterkette', 'fotodrucker'].includes(p.id) && !VAL.includes(p)));
add({ ...GIFT, url: '/geschenkideen/jahrestag/', name: '💑 Jahrestag', h1: 'Geschenke zum Jahrestag', subj: 'zum Jahrestag', rank: topRank(ANNI_TOP, p => (LOVE.has(p.id) ? 10 : 0) + (p.v.includes('edel') ? 2 : 0) + (p.i.includes('kreativ') ? 1 : 0)), noun: ['Jahrestagsgeschenk', 'Jahrestagsgeschenke'], o: { age: 30 },
  title: `Geschenke zum Jahrestag ${YEAR}: ${ANNI.length} romantische Ideen | Wichtelfinder`,
  desc: `Jahrestag, Hochzeitstag oder Kennenlerntag: ${ANNI.length} romantische und persönliche Geschenkideen für deine Partnerin oder deinen Partner, ca. ${range(ANNI)}.`,
  intro: 'Ein Jahr, fünf Jahre oder zwanzig – zum Jahrestag zählt, dass das Geschenk zeigt, wie gut du dein Gegenüber kennst. Hier findest du romantische und persönliche Ideen: Erinnerungen an euren Tag, gemeinsame Erlebnisse und kleine Zeichen der Liebe. Tipp: Ein Foto oder eine handgeschriebene Karte macht jedes Geschenk persönlicher.',
  items: ANNI });

const GF_TOP = ['herzkette', 'ewigerose', 'kirschkernkissen', 'liebesbuch', 'duftkerzen'];
const GF = ALL.filter(p => !EASTER.has(p.id) && !XMAS.has(p.id) && !/m/i.test(p.g) && p.lo <= 25 && p.hi >= 35 && (LOVE.has(p.id) || (YEARLY.includes(p) && notJoke(p) && (/w/i.test(p.g) || has(p, ['wellness', 'beauty', 'wohnen', 'naschen', 'kaffee'])) && (p.v.includes('edel') || p.v.includes('gemuetlich')))));
add({ ...GIFT, url: '/geschenkideen/freundin/', name: '💝 Für die Freundin', h1: 'Geschenke für die Freundin', subj: 'für deine Freundin', rank: topRank(GF_TOP, p => (LOVE.has(p.id) ? 4 : 0) + (/w/i.test(p.g) ? 2 : 0) + (p.v.includes('edel') ? 1 : 0)), noun: ['Geschenk', 'Geschenke'], o: { g: 'w', age: 28 },
  title: `Geschenke für die Freundin ${YEAR}: ${GF.length} Ideen, die von Herzen kommen | Wichtelfinder`,
  desc: `Geschenk für deine Freundin gesucht? ${GF.length} Ideen zum Geburtstag, Jahrestag oder einfach so – Schmuck, Wellness, Gemütliches und Persönliches, ca. ${range(GF)}.`,
  intro: 'Ob Geburtstag, Jahrestag oder einfach so: Diese Geschenke für deine Freundin verbinden Romantik, Wellness und kleine Dinge, die den Alltag schöner machen. Bei Kleidung und Schmuck führen die Links direkt zu Damenmodellen.',
  items: GF });

const BF_TOP = ['whiskysteine', 'dateideen', 'craftbeer', 'multitool', 'paarfragen'];
const BF = ALL.filter(p => !EASTER.has(p.id) && !XMAS.has(p.id) && !/w/i.test(p.g) && p.lo <= 25 && p.hi >= 35 && !p.i.includes('beauty') && (['liebesbuch', 'dateideen', 'paarfragen', 'sternenkarte', 'liebesgutscheine', 'paartassen'].includes(p.id) || (YEARLY.includes(p) && (/m/i.test(p.g) || has(p, ['drinks', 'technik', 'gaming', 'heimwerken', 'outdoor', 'sport'])) && (p.v.includes('edel') || p.v.includes('praktisch') || p.u))));
add({ ...GIFT, url: '/geschenkideen/freund/', name: '💙 Für den Freund', h1: 'Geschenke für den Freund', subj: 'für deinen Freund', rank: topRank(BF_TOP, p => (/m/i.test(p.g) ? 2 : 0) + (p.i.includes('drinks') ? 1 : 0) + (p.u ? 1 : 0)), noun: ['Geschenk', 'Geschenke'], o: { g: 'm', age: 28 },
  title: `Geschenke für den Freund ${YEAR}: ${BF.length} Ideen, die wirklich ankommen | Wichtelfinder`,
  desc: `Geschenk für deinen Freund gesucht? ${BF.length} Ideen zum Geburtstag, Jahrestag oder einfach so – Genuss, Gadgets, Erlebnisse zu zweit, ca. ${range(BF)}.`,
  intro: 'Dein Freund sagt, er wünscht sich nichts? Diese Ideen kommen trotzdem an: Genuss wie Whisky und Craft-Beer, praktische Gadgets und Geschenke für gemeinsame Zeit zu zweit. Bei Kleidung führen die Links direkt zu Herrenmodellen.',
  items: BF });

/* ---------- Berufe & Bau (Inhalte in berufe.js) ---------- */
for (const b of require('./berufe.js')) {
  const items = b.ids.map(id => byId(id) || (() => { throw new Error(`berufe.js: unbekannte Idee ${id} (${b.slug})`); })());
  add({ ...GIFT, group: 'job', url: `/geschenkideen/${b.slug}/`, name: b.name, h1: b.h1, subj: b.subj, noun: ['Geschenk', 'Geschenke'], o: { age: 40 },
    title: b.title(items.length), desc: b.desc(items.length, range(items)), intro: b.intro, rank: topRank(b.ids.slice(0, 5), () => 0), items, guide: b.guide, faqs: b.faqs });
}

/* ---------- Bausteine ---------- */
const GROUPS = [['budget', 'Budget'], ['who', 'Für wen'], ['anlass', 'Anlass'], ['interest', 'Interessen']];
const GIFT_GROUPS = [['gift', 'Ganzjährig'], ['job', 'Berufe & Bau']];
const pillNav = (cur, groups = cur && cur.kind === 'gift' ? GIFT_GROUPS : GROUPS) => `<div class="pill-groups">${groups.map(([g, label]) => `<div class="pill-group"><span class="pg-label">${label}</span><div class="pills static-pills">${pages.filter(x => x.group === g).map(x => `<a class="pill ${x === cur ? 'on' : ''}" href="${x.url}">${x.emoji ? x.emoji + ' ' : ''}${esc(x.name)}</a>`).join('')}</div></div>`).join('')}</div>`;
const FOOTER_LINKS = pages.filter(p => p.group !== 'interest').concat(pages.filter(p => p.group === 'interest').slice(0, 8));

const NAV = `<nav class="nav-links">
    <a href="/#/gruppe"><svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/></svg><span>Lose ziehen</span></a>
    <a href="/#/quiz"><svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5l1.6 4.9 4.9 1.6-4.9 1.6L10 16.5l-1.6-4.9L3.5 10l4.9-1.6z"/><path d="M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z"/></svg><span>Geschenk-Finder</span></a>
    <a href="/wichtelgeschenke/" class="active"><svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5.5 12.5v7a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7M12 8v12.5M12 8c-1-3-4.5-4.5-5.5-2.5S8.5 8 12 8zm0 0c1-3 4.5-4.5 5.5-2.5S15.5 8 12 8z"/></svg><span>Ideen</span></a>
    <a href="/#/wunschliste"><svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2.1 0 3.9 1.2 5 3 1.1-1.8 2.9-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg><span>Wunschliste</span></a>
  </nav>`;
const header = active => `<header class="nav"><div class="wrap nav-inner">
  <a href="/" class="logo"><span class="logo-mark">🎁</span>Wichtelfinder</a>
  ${active ? NAV : NAV.replace(' class="active"', '')}
</div></header>`;
const footer = `<footer class="footer">
  <div class="wrap footer-inner">
    <div><a href="/" class="logo small"><span class="logo-mark">🎁</span>Wichtelfinder</a>
    <p class="muted">Geschenkideen und Wunschlisten fürs Wichteln – zu Weihnachten, im Büro und zu jedem Anlass.</p></div>
    <div class="footer-links"><a href="/wichtel-generator/">Wichtel-Generator</a><a href="/wichteln/">Wichteln-Ratgeber</a><a href="/wichtelgeschenke/">Alle Wichtelgeschenke</a><a href="/geschenkideen/">Geschenkideen</a><a href="/ueber-uns/">Über Wichtelfinder</a><a href="/#/impressum">Impressum</a><a href="/#/datenschutz">Datenschutz</a></div>
  </div>
  <div class="wrap seo-links">${FOOTER_LINKS.map(p => `<a href="${p.url}">${esc(p.h1)}</a>`).join('')}</div>
  <div class="wrap disclosure">Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Links zu Amazon sind Affiliate-Links – für dich entstehen keine Mehrkosten. Preise sind ungefähre Richtwerte. Stand: ${new Date(TODAY).toLocaleDateString('de-DE')}</div>
</footer>`;

const ogTags = (title, desc, url) => `<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:site_name" content="${CONFIG.siteName}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;

function layout({ url, title, desc, body, schema = [], ideas = false }) {
  const canon = SITE + url;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:${STATS_IMG}; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests"><meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${canon}">
${ogTags(title, desc, canon)}
<meta name="theme-color" content="#FAF7F2">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${STATS_META}<link rel="stylesheet" href="/styles.css">
${schema.map(ld).join('\n')}
</head>
<body>
${header(ideas)}
<main>${body}</main>
${footer}
<script src="/season.js" defer></script>
<script src="/more.js" defer></script>
<script src="/stats.js" defer></script>
</body>
</html>`;
}

const crumbs = list => `<nav class="crumbs" aria-label="Brotkrumen">${list.map(([n, u], i) => i < list.length - 1 ? `<a href="${u}">${esc(n)}</a><span>›</span>` : `<span aria-current="page">${esc(n)}</span>`).join('')}</nav>`;
const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });

const card = (p, i, o = {}) => `<article class="card" style="--tint:${TINTS[p.i[0]] || '#F4EBDD'};animation-delay:${Math.min(i, 12) * 30}ms">
  <div class="card-art"><div class="art" aria-hidden="true"><span class="art-main">${p.e}</span>${p.x ? `<span class="art-acc">${p.x}</span>` : ''}</div></div>
  <div class="card-body"><div class="card-meta"><span class="chip">ca. ${p.pr} €</span>${p.i.slice(0, 2).map(x => `<a class="chip green" href="/wichtelgeschenke/${SLUG[x]}/">${esc(iName[x])}</a>`).join('')}</div>
  <h3>${esc(p.n)}</h3><p>${esc(p.d)}</p></div>
  <div class="card-actions"><a class="btn btn-amz btn-sm" href="${amzFor(p, o)}" target="_blank" rel="sponsored nofollow noopener">Bei Amazon ansehen ↗</a></div>
</article>`;

const ctaBand = `<section class="section"><div class="band"><div>
  <h2>Noch unsicher? Frag den Geschenk-Finder.</h2>
  <p>Sechs kurze Fragen zu Alter, Geschlecht, Interessen und Budget – und du bekommst Wichtelgeschenke, die wirklich passen.</p>
  <a href="/#/quiz" class="btn btn-ghost">Geschenk-Finder starten →</a></div><div class="band-art">✨</div></div></section>`;

// Handverlesene Top 5 für Seiten ohne eigene Rangfolge
const PICKS = {
  '/wichtelgeschenke/': ['aermeldecke', 'escape', 'kraeuter', 'socken', 'popcornset'],
  '/wichtelgeschenke/unter-5-euro/': ['duftteelichter', 'mitbringspiel', 'spruchtee', 'kakaostiel', 'handystaender'],
  '/wichtelgeschenke/unter-10-euro/': ['socken', 'handwaermer', 'kartenspielklassiker', 'lesezeichen', 'teeei'],
  '/wichtelgeschenke/unter-15-euro/': ['escape', 'puzzle1000', 'ruehrtasse', 'handwaermer', 'socken'],
  '/wichtelgeschenke/unter-20-euro/': ['kraeuter', 'kaffeeset', 'escape', 'kirschkernkissen', 'popcornset'],
  '/wichtelgeschenke/unter-30-euro/': ['aermeldecke', 'thermoskanne', 'kraeuter', 'mondlampe', 'kaffeeset'],
  '/wichtelgeschenke/unter-50-euro/': ['aermeldecke', 'mondlampe', 'thermoskanne', 'btbox', 'kaffeeset'],
  '/wichtelgeschenke/frauen/': ['handcreme', 'kirschkernkissen', 'teeset', 'badebomben', 'aermeldecke'],
  '/wichtelgeschenke/maenner/': ['multitool', 'whiskysteine', 'craftbeer', 'flaschenoeffner', 'laserentfernung'],
  '/wichtelgeschenke/kinder/': ['detektivset', 'experimentierkasten', 'legokinder', 'walkietalkie', 'mondlampe'],
  '/wichtelgeschenke/teenager/': ['fotolichterkette', 'powerbank', 'mondlampe', 'btbox', 'duschlautsprecher'],
  '/wichtelgeschenke/buero-kollegen/': ['tassenwaermer', 'glueckskekse', 'spruchtasse', 'newtonpendel', 'zengarten'],
  '/wichtelgeschenke/schrottwichteln/': ['ruehrtasse', 'klopapier', 'riesengummibaer', 'glueckskekse', 'ofenhandschuh'],
  '/wichtelgeschenke/last-minute/': ['socken', 'teeset', 'kaffeeset', 'puzzle1000', 'handwaermer'],
  '/wichtelgeschenke/technik/': ['powerbank', 'btbox', 'tassenwaermer', 'mondlampe', 'smartplug'],
  '/wichtelgeschenke/heimwerken-auto/': ['multitool', 'laserentfernung', 'werkzeugset', 'schraubendreher', 'reifendruck'],
  '/wichtelgeschenke/sport-fitness/': ['faszienrolle', 'trinkflasche', 'sporthandtuch', 'springseil', 'schlauchschal'],
  '/wichtelgeschenke/outdoor/': ['thermoskanne', 'stirnlampe', 'multitool', 'handwaermer', 'schlauchschal'],
  '/wichtelgeschenke/wein-bier-drinks/': ['craftbeer', 'whiskysteine', 'gintasting', 'cocktailset', 'weinbelueft'],
  '/geschenkideen/': ['kirschkernkissen', 'escape', 'kraeuter', 'kaffeeset', 'fotolichterkette'],
  '/geschenkideen/geburtstag/': ['escape', 'kraeuter', 'popcornset', 'kirschkernkissen', 'fotolichterkette'],
  '/geschenkideen/geburtstag-unter-20-euro/': ['kraeuter', 'escape', 'popcornset', 'handcreme', 'kaffeeset'],
  '/geschenkideen/geburtstag-frau/': ['handcreme', 'kirschkernkissen', 'duftkerzen', 'teeset', 'schmuckkaestchen'],
  '/geschenkideen/geburtstag-mann/': ['multitool', 'whiskysteine', 'craftbeer', 'grillbesteck', 'laserentfernung'],
  '/geschenkideen/muttertag/': ['fototasse', 'kirschkernkissen', 'teeset', 'handcreme', 'duftkerzen'],
  '/geschenkideen/muttertag-unter-20-euro/': ['fototasse', 'handcreme', 'teeset', 'kirschkernkissen', 'badebomben']
};
const pickWarn = [];
const SHOW = 48; // Karten, die sofort sichtbar sind – der Rest erscheint per „Weitere Ideen anzeigen“ (more.js)

// Top 5 im Detail: für wen und worauf achten (Texte aus tips.js)
const topDetail = (top, o) => {
  const rows = top.filter(p => TIPS[p.id]);
  if (rows.length < 3) return '';
  return `<section class="top-detail"><h2>Unsere Top ${rows.length} im Detail</h2><ol>${rows.map(p => `<li style="--tint:${TINTS[p.i[0]] || '#F4EBDD'}">
    <div class="td-em" aria-hidden="true">${p.e}</div>
    <div class="td-body"><h3>${esc(p.n)} <span class="chip">ca. ${p.pr} €</span></h3><p>${esc(p.d)}</p>
    <p><strong>Für wen:</strong> ${esc(TIPS[p.id][0])}</p><p><strong>Darauf achten:</strong> ${esc(TIPS[p.id][1])}</p>
    <a class="btn btn-amz btn-sm" href="${amzFor(p, o)}" target="_blank" rel="sponsored nofollow noopener">Bei Amazon ansehen ↗</a></div></li>`).join('')}</ol></section>`;
};
const missingTips = new Set();

/* ---------- Kategorie-Seiten schreiben ---------- */
function writePage(url, html) {
  const dir = path.join(ROOT, ...url.split('/').filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

pages.forEach(pg => {
  const items = [...pg.items].sort((a, b) => a.pr - b.pr || a.n.localeCompare(b.n, 'de'));
  const subj = pg.subj || pg.h1.replace(/^Wichtelgeschenke\s*/, '').replace(/:.*$/, '') || 'für jeden';
  const pick = PICKS[pg.url];
  if (pick) { pg.rank = p => pick.includes(p.id) ? 100 - pick.indexOf(p.id) : 0; pick.filter(id => !pg.items.some(p => p.id === id)).forEach(id => pickWarn.push(pg.url + ':' + id)); }
  const top = [...pg.items].sort((a, b) => (pg.rank ? pg.rank(b) - pg.rank(a) : 0) || (b.u - a.u) || Math.abs(a.pr - 15) - Math.abs(b.pr - 15) || a.n.localeCompare(b.n, 'de')).slice(0, 5);
  top.forEach(p => TIPS[p.id] || missingTips.add(p.id));
  const cheap = items.slice(0, 3);
  const list = arr => arr.map(p => `${p.n} (ca. ${p.pr} €)`).join(', ').replace(/, ([^,]*)$/, ' und $1');
  const under = x => items.filter(p => p.pr <= x).length;
  const [noun, nounPl] = pg.noun || ['Wichtelgeschenk', 'Wichtelgeschenke'];
  const gift = pg.kind === 'gift';
  const faq = [
    [`Was ist ein gutes ${noun} ${subj}?`, `Besonders gut kommen ${list(top.slice(0, 3))} an. Insgesamt findest du hier ${items.length} Ideen ${subj}, sortiert nach Preis.`],
    [`Wie viel kostet ein ${noun} ${subj}?`, `Die Ideen auf dieser Seite kosten ungefähr ${range(items)}. ${under(10)} davon liegen bei bis zu 10 €, ${under(20)} bei bis zu 20 €. Die Preise sind ungefähre Richtwerte und schwanken bei Amazon je nach Variante.`],
    [`Was sind günstige ${nounPl} ${subj}?`, `Die günstigsten Ideen sind ${list(cheap)}.`]
  ];
  if (pg.faqs) faq.unshift(...pg.faqs);
  pg.faq = faq; pg.top = list(top); pg.topItems = top; pg.count = items.length; pg.minPr = items[0].pr;
  const [hubName, hubUrl] = gift ? ['Geschenkideen', '/geschenkideen/'] : ['Wichtelgeschenke', '/wichtelgeschenke/'];
  const trail = pg.url === hubUrl ? [['Start', '/'], [hubName, hubUrl]] : [['Start', '/'], [hubName, hubUrl], [pg.name.replace(/^\W+\s/u, ''), pg.url]];
  const tips = pg.guide ? pg.guide : gift ? `<h2>Tipps für das passende Geschenk</h2>
    <ul>
      <li><strong>Interessen zuerst:</strong> Ein kleines Geschenk zum Hobby wirkt persönlicher als ein teures ohne Bezug.</li>
      <li><strong>Wunschliste fragen:</strong> Mit der <a href="/#/wunschliste">Wunschliste</a> kann sich jede Person etwas aussuchen und den Link teilen.</li>
      <li><strong>Persönliche Note:</strong> Eine handgeschriebene Karte macht auch aus einem kleinen Geschenk etwas Besonderes.</li>
      <li><strong>Rechtzeitig bestellen:</strong> Achte bei Amazon auf das angezeigte Lieferdatum, damit das Geschenk pünktlich ankommt.</li>
    </ul>
    <p>Auf der Suche nach Wichtelgeschenken? Hier geht's zu allen <a href="/wichtelgeschenke/">Wichtelgeschenken</a>.</p>` : `<h2>Tipps für das passende Wichtelgeschenk</h2>
    <ul>
      <li><strong>Budget einhalten:</strong> Bleib nah an der vereinbarten Grenze – deutlich teurere Geschenke setzen andere unter Druck.</li>
      <li><strong>Wunschliste nutzen:</strong> Wenn es eine <a href="/#/wunschliste">Wunschliste</a> gibt, schau zuerst dort nach.</li>
      <li><strong>Lieber verbrauchbar:</strong> Wenn du die Person kaum kennst, sind Genuss-, Wellness- oder Spiel-Geschenke sicherer als Deko.</li>
      <li><strong>Rechtzeitig bestellen:</strong> In der Adventszeit dauert der Versand oft länger – plane ein paar Tage Puffer ein.</li>
    </ul>
    <p>Mehr zu Regeln, Varianten und Ablauf liest du im <a href="/wichteln/">Wichteln-Ratgeber</a>. Ganzjährige Ideen findest du unter <a href="/geschenkideen/">Geschenkideen für Geburtstag & Muttertag</a>.</p>`;
  const body = `<div class="wrap">
  ${crumbs(trail)}
  <div class="page-head"><h1>${esc(pg.h1)}</h1><p>${esc(pg.intro)}</p>
  <p class="answer"><strong>Unsere Top 5:</strong> ${esc(list(top))}.</p></div>
  ${pillNav(pg)}
  ${topDetail(top, pg.o)}
  <p class="count">${items.length} Ideen · zuletzt aktualisiert am ${new Date(TODAY).toLocaleDateString('de-DE')}</p>
  <div class="grid" data-more-grid>${items.map((p, i) => i < SHOW ? card(p, i, pg.o) : card(p, i, pg.o).replace('<article class="card"', '<article hidden class="card"')).join('')}</div>
  ${items.length > SHOW ? `<div class="more-wrap"><button type="button" class="btn btn-ghost" data-more>Weitere Ideen anzeigen (<span>${items.length - SHOW}</span>)</button></div><noscript><style>.grid>.card[hidden]{display:flex}[data-more]{display:none}</style></noscript>` : ''}
  ${gift ? ctaBand.replace('Wichtelgeschenke, die wirklich passen', 'Geschenkideen, die wirklich passen') : ctaBand}
  <section class="prose" style="padding-bottom:24px">
    ${tips}
    <h2>Häufige Fragen</h2>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </section>
</div>`;
  writePage(pg.url, layout({
    url: pg.url, title: pg.title, desc: pg.desc, body, ideas: true,
    schema: [crumbLd(trail), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, {
      '@context': 'https://schema.org', '@type': 'ItemList', name: pg.h1, numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.n, description: `${p.d} (ca. ${p.pr} €)` }))
    }]
  }));
});

/* ---------- Ratgeber „Wichteln“ ---------- */
const FAQ = [
  ['Was ist Wichteln?', 'Beim Wichteln beschenken sich die Mitglieder einer Gruppe gegenseitig, wobei jede Person per Los genau eine andere Person zugeteilt bekommt. Wer wen beschenkt, bleibt meist geheim. So bekommt jede Person ein Geschenk, aber niemand muss alle beschenken.'],
  ['Wie viel Geld gibt man beim Wichteln aus?', 'Üblich ist ein vorher vereinbartes Budget, häufig zwischen 10 und 30 Euro. Im Büro und in großen Gruppen sind 10 bis 15 Euro verbreitet, im Freundeskreis oder in der Familie auch 20 bis 50 Euro. Wichtig ist nur, dass sich alle an dieselbe Grenze halten.'],
  ['Was schenkt man beim Wichteln, wenn man die Person kaum kennt?', 'Am sichersten sind neutrale Geschenke, die fast jedem gefallen: etwas zum Genießen (Tee, Kaffee, Süßes), etwas Gemütliches (Kuschelsocken, Kerze) oder ein kleines Spiel. Persönliche Dinge wie Kleidung in Größen oder Parfum sind riskanter.'],
  ['Was ist Schrottwichteln?', 'Beim Schrottwichteln (auch Spaß- oder Chaoswichteln) werden absichtlich skurrile, kitschige oder nutzlose Dinge verschenkt – oft Fundstücke von zu Hause. Häufig werden die Geschenke zusätzlich mit Würfeln getauscht oder „geklaut“, sodass niemand weiß, was er am Ende mitnimmt.'],
  ['Wie funktioniert Wichteln online oder auf Distanz?', 'Die Auslosung passiert über einen Online-Losgenerator oder per Nachricht, die Geschenke werden per Post verschickt oder direkt beim Händler an die Adresse der beschenkten Person bestellt. Eine geteilte Wunschliste hilft, damit das Geschenk sicher passt.'],
  ['Was ist der Unterschied zwischen Wichteln und Julklapp?', 'Julklapp ist ein alter, vor allem in Norddeutschland und Skandinavien verbreiteter Brauch, bei dem Geschenke anonym überreicht werden – traditionell wurde das Päckchen durch die Tür geworfen. Wichteln greift die Idee des anonymen Schenkens auf und ergänzt sie um die Auslosung.']
];
const ratgeberBody = `<div class="wrap">
  ${crumbs([['Start', '/'], ['Wichteln-Ratgeber', '/wichteln/']])}
  <article class="prose">
    <h1>Wichteln: Regeln, Ablauf, Varianten & Geschenkideen</h1>
    <p class="lead-p"><strong>Wichteln</strong> ist ein Geschenkbrauch, bei dem jede Person einer Gruppe per Los genau einen anderen Menschen beschenkt – meist anonym und mit festem Budget. Besonders beliebt ist Wichteln in der Adventszeit in Büros, Schulklassen, Vereinen, Familien und Freundeskreisen.</p>
    <p class="muted">Zuletzt aktualisiert am ${new Date(TODAY).toLocaleDateString('de-DE')}</p>

    <h2>Wichteln in 5 Schritten</h2>
    <ol>
      <li><strong>Gruppe festlegen:</strong> Wer macht mit? Ab etwa 4 Personen macht Wichteln richtig Spaß.</li>
      <li><strong>Budget vereinbaren:</strong> Zum Beispiel 10, 15 oder 25 Euro – für alle gleich.</li>
      <li><strong>Auslosen:</strong> Mit dem <a href="/wichtel-generator/">Wichtel-Generator</a> oder klassisch mit Zetteln. Wer sich selbst zieht, zieht neu.</li>
      <li><strong>Wünsche teilen:</strong> Optional erstellt jede Person eine <a href="/#/wunschliste">Wunschliste</a>, die anonym weitergegeben wird.</li>
      <li><strong>Bescheren:</strong> Am vereinbarten Tag werden die Geschenke verteilt – mit oder ohne Auflösung, wer wen gezogen hat.</li>
    </ol>

    <h2>Beliebte Varianten</h2>
    <ul>
      <li><strong>Klassisches Wichteln:</strong> Auslosen, Geschenk kaufen, anonym überreichen.</li>
      <li><strong>Büro-Wichteln:</strong> Meist mit kleinem Budget und neutralen Geschenken. Ideen: <a href="/wichtelgeschenke/buero-kollegen/">Wichtelgeschenke für Kollegen</a>.</li>
      <li><strong>Schrottwichteln:</strong> Je skurriler, desto besser – oft mit Würfelspiel zum Tauschen. Ideen: <a href="/wichtelgeschenke/schrottwichteln/">lustige Wichtelgeschenke</a>.</li>
      <li><strong>Würfelwichteln:</strong> Alle Geschenke liegen in der Mitte, gewürfelt wird reihum: Bei bestimmten Zahlen darf man ein Geschenk nehmen oder tauschen.</li>
      <li><strong>Online-Wichteln:</strong> Für Teams oder Familien an verschiedenen Orten – Geschenke kommen per Post.</li>
    </ul>

    <h2>Welches Budget ist beim Wichteln üblich?</h2>
    <p>Die meisten Gruppen einigen sich auf 10 bis 30 Euro. Passende Ideen findest du hier:</p>
    <ul>${PRICE_STEPS.map(x => `<li><a href="/wichtelgeschenke/unter-${x}-euro/">Wichtelgeschenke unter ${x} Euro</a></li>`).join('')}</ul>

    <h2>Wichtelgeschenke für jede Person</h2>
    <p>${pages.filter(p => p.group === 'who' || p.group === 'anlass').map(p => `<a class="pill" href="${p.url}">${esc(p.name)}</a>`).join(' ')}</p>

    <h2>Wichtelgeschenke nach Interessen</h2>
    <p>${pages.filter(p => p.group === 'interest').map(p => `<a class="pill" href="${p.url}">${p.emoji} ${esc(p.name)}</a>`).join(' ')}</p>

    <h2>Häufige Fragen zum Wichteln</h2>
    <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </article>
  ${ctaBand}
</div>`;
writePage('/wichteln/', layout({
  url: '/wichteln/',
  title: 'Wichteln: Regeln, Ablauf, Varianten & Ideen – der Ratgeber | Wichtelfinder',
  desc: 'Was ist Wichteln und wie funktioniert es? Regeln, Ablauf in 5 Schritten, Varianten wie Schrottwichteln und Büro-Wichteln, übliches Budget und Geschenkideen.',
  body: ratgeberBody,
  schema: [crumbLd([['Start', '/'], ['Wichteln-Ratgeber', '/wichteln/']]),
    { '@context': 'https://schema.org', '@type': 'Article', headline: 'Wichteln: Regeln, Ablauf, Varianten & Geschenkideen', inLanguage: 'de', dateModified: TODAY, author: { '@type': 'Organization', name: CONFIG.siteName, url: SITE + '/' }, mainEntityOfPage: SITE + '/wichteln/' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]
}));

/* ---------- Wichtel-Generator ---------- */
const GEN_FAQ = [
  ['Wie funktioniert der Wichtel-Generator?', 'Du trägst die Namen aller Teilnehmenden ein, legst optional Budget, Datum und Ausschlüsse fest und klickst auf „Lose ziehen“. Der Generator lost zufällig aus, sodass niemand sich selbst zieht. Danach bekommt jede Person einen eigenen geheimen Link, den du per WhatsApp, E-Mail oder Messenger verschickst.'],
  ['Brauche ich ein Konto oder eine Anmeldung?', 'Nein. Der Wichtel-Generator von Wichtelfinder ist kostenlos und funktioniert komplett ohne Registrierung.'],
  ['Sieht die organisierende Person, wer wen gezogen hat?', 'Nein. Die Zuordnung steckt nur in den persönlichen Links. Solange die organisierende Person die Links der anderen nicht selbst öffnet, bleibt die Auslosung auch für sie geheim – sie kann also selbst mitwichteln.'],
  ['Kann ich Paare ausschließen?', 'Ja. Unter „Ausschlüsse“ legst du fest, welche Personen sich nicht gegenseitig ziehen sollen – zum Beispiel Paare, Geschwister oder Mitbewohner.'],
  ['Wie lade ich die Teilnehmenden ein?', 'Nach der Auslosung gibt es für jede Person einen Button für WhatsApp, E-Mail und „Link kopieren“. Die Nachricht enthält den Gruppennamen, Datum, Budget und den persönlichen Los-Link.']
];
writePage('/wichtel-generator/', layout({
  url: '/wichtel-generator/',
  title: 'Wichtel-Generator: Lose online ziehen – kostenlos & ohne Anmeldung | Wichtelfinder',
  desc: 'Online wichteln mit dem kostenlosen Wichtel-Generator: Namen eintragen, Paare ausschließen, auslosen und jeden per WhatsApp oder E-Mail einladen. Ohne Anmeldung.',
  body: `<div class="wrap">
  ${crumbs([['Start', '/'], ['Wichtel-Generator', '/wichtel-generator/']])}
  <article class="prose">
    <h1>Wichtel-Generator: Lose online ziehen</h1>
    <p class="lead-p">Mit dem <strong>Wichtel-Generator</strong> von Wichtelfinder lost du in einer Minute aus, wer wen beschenkt – kostenlos, ohne Anmeldung und mit Einladung per WhatsApp oder E-Mail.</p>
    <p><a href="/#/gruppe" class="btn btn-accent" style="color:#fff;text-decoration:none">Wichtelgruppe erstellen →</a></p>
    <h2>So funktioniert's</h2>
    <ol>
      <li><strong>Gruppe anlegen:</strong> Name, Datum der Bescherung und Budget eintragen.</li>
      <li><strong>Teilnehmende eintragen:</strong> Namen und optional E-Mail-Adressen.</li>
      <li><strong>Ausschlüsse festlegen:</strong> Paare oder Geschwister ziehen sich nicht gegenseitig.</li>
      <li><strong>Lose ziehen:</strong> Der Zufall entscheidet – niemand zieht sich selbst.</li>
      <li><strong>Einladen:</strong> Jede Person bekommt ihren geheimen Link per WhatsApp, E-Mail oder Messenger.</li>
    </ol>
    <h2>Das bekommen die Teilnehmenden</h2>
    <p>Wer den Link öffnet, deckt sein Los mit einem Klick auf und sieht Datum und Budget. Direkt danach gibt es passende <a href="/wichtelgeschenke/">Wichtelgeschenke</a>, den <a href="/#/quiz">Geschenk-Finder</a> und die Möglichkeit, eine eigene <a href="/#/wunschliste">Wunschliste</a> zu erstellen.</p>
    <h2>Häufige Fragen</h2>
    <div class="faq">${GEN_FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
    <p style="margin-top:32px">Mehr über Regeln und Varianten: <a href="/wichteln/">Wichteln-Ratgeber</a>.</p>
  </article>
  ${ctaBand}
</div>`,
  schema: [crumbLd([['Start', '/'], ['Wichtel-Generator', '/wichtel-generator/']]),
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wichtelfinder Wichtel-Generator', url: SITE + '/wichtel-generator/', applicationCategory: 'LifestyleApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, description: 'Kostenloser Online-Wichtel-Generator: Lose ziehen, Paare ausschließen, per WhatsApp oder E-Mail einladen. Ohne Anmeldung.' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: GEN_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]
}));

/* ---------- Über Wichtelfinder ---------- */
writePage('/ueber-uns/', layout({
  url: '/ueber-uns/',
  title: 'Über Wichtelfinder: wer dahintersteckt und wie die Ideen ausgewählt werden',
  desc: 'Wichtelfinder ist ein kostenloses Projekt von Lukas: Lose ziehen, Wunschlisten teilen und Geschenkideen finden – ohne Anmeldung, ohne Tracking. So entstehen die Ideen.',
  body: `<div class="wrap">
  ${crumbs([['Start', '/'], ['Über Wichtelfinder', '/ueber-uns/']])}
  <article class="prose">
    <h1>Über Wichtelfinder</h1>
    <p class="lead-p">Hallo, ich bin Lukas – hauptberuflich Bauingenieur. Wichtelfinder ist mein privates Projekt, und es ist aus einem ganz alltäglichen Problem entstanden.</p>
    <h2>Wie die Idee entstanden ist</h2>
    <p>Als ich vor Weihnachten Geschenke gesucht habe, wollte ich meiner Familie einfach ein paar Wünsche schicken – und umgekehrt wissen, was sich die anderen wünschen. Ohne Konto, ohne App, ohne langes Hin und Her. Eine Seite, auf der das direkt ging, habe ich nicht gefunden. Also habe ich sie selbst gebaut.</p>
    <p>Daraus ist Wichtelfinder geworden: ein Ort, an dem man sich nicht mehr den Kopf zerbrechen muss, um das passende Geschenk zu finden.</p>
    <h2>Was du hier machen kannst</h2>
    <ul>
      <li><strong><a href="/wichtel-generator/">Lose ziehen</a>:</strong> Wichtelgruppe anlegen, auslosen und jeden per WhatsApp oder E-Mail einladen.</li>
      <li><strong><a href="/#/wunschliste">Wunschliste teilen</a>:</strong> Wünsche sammeln und als Link verschicken.</li>
      <li><strong><a href="/#/quiz">Geschenk-Finder</a>:</strong> Sechs Fragen beantworten und passende Ideen bekommen.</li>
      <li><strong><a href="/wichtelgeschenke/">Ideen stöbern</a>:</strong> ${ALL.length} Geschenkideen nach Budget, Person, Anlass und Interessen.</li>
    </ul>
    <h2>So wähle ich die Geschenkideen aus</h2>
    <p>Jede Idee ist von Hand ausgewählt, nicht automatisch erzeugt. Dabei achte ich auf vier Dinge:</p>
    <ul>
      <li><strong>Passt ins Budget:</strong> Die meisten Ideen liegen zwischen 5 und 30 Euro – typische Beträge fürs Wichteln und für kleine Geschenke.</li>
      <li><strong>Kommt gut an:</strong> Bevorzugt Dinge, über die sich auch Menschen freuen, die man nicht so gut kennt.</li>
      <li><strong>Gibt es in vielen Varianten:</strong> Die Links führen bewusst zur Amazon-Suche statt zu einem einzelnen Produkt. So kannst du selbst Preise, Bewertungen und Lieferzeiten vergleichen.</li>
      <li><strong>Keine bezahlten Platzierungen:</strong> Kein Hersteller kann sich hier einkaufen.</li>
    </ul>
    <p>Die genannten Preise sind ungefähre Richtwerte – bei Amazon schwanken sie je nach Variante und Zeitpunkt.</p>
    <h2>Wie sich Wichtelfinder finanziert</h2>
    <p>Wichtelfinder ist kostenlos, ohne Werbebanner, ohne Anmeldung und ohne Tracking-Cookies. Die Links zu Amazon sind Affiliate-Links: Wenn du darüber etwas kaufst, bekomme ich eine kleine Provision. Für dich ändert sich am Preis nichts. Damit bezahle ich Domain und Weiterentwicklung.</p>
    <h2>Deine Daten</h2>
    <p>Wunschlisten, Quiz-Antworten und Wichtelgruppen werden nur in deinem Browser gespeichert und nicht an einen Server übertragen. Details stehen in der <a href="/#/datenschutz">Datenschutzerklärung</a>.</p>
    <h2>Kontakt</h2>
    <p>Du hast eine Idee, einen Fehler gefunden oder einen Geschenktipp? Schreib mir gern an <a href="mailto:lukaswichtel@mail.de">lukaswichtel@mail.de</a>. Alle Angaben findest du im <a href="/#/impressum">Impressum</a>.</p>
  </article>
  ${ctaBand}
</div>`,
  schema: [crumbLd([['Start', '/'], ['Über Wichtelfinder', '/ueber-uns/']]),
    { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Über Wichtelfinder', url: SITE + '/ueber-uns/', inLanguage: 'de', dateModified: TODAY,
      mainEntity: { '@type': 'Organization', name: CONFIG.siteName, url: SITE + '/', logo: SITE + '/favicon-192.png', email: 'lukaswichtel@mail.de', founder: { '@type': 'Person', name: 'Lukas Pfister', jobTitle: 'Bauingenieur' } } }]
}));

/* ---------- Startseite: SEO-Kopf + statischer Inhalt ---------- */
const idx = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idx, 'utf8');
html = html.replace(/img-src 'self' data:[^;]*;/, `img-src 'self' data:${STATS_IMG};`).replace(/\n?\s*<meta name="stats"[^>]*>/, '');
if (STATS_META) html = html.replace('<link rel="stylesheet"', STATS_META.trim() + '\n  <link rel="stylesheet"');
const homeTitle = 'Wichteln: Geschenkideen & Wunschliste – Wichtelgeschenk-Finder | Wichtelfinder';
const homeDesc = `Wichteln leicht gemacht: Lose online ziehen, mit dem Geschenk-Finder in 60 Sekunden das passende Wichtelgeschenk finden, ${PRODUCTS.length} Ideen nach Budget, Alter und Interessen entdecken oder eine Wunschliste teilen.`;
const seoHead = `<!--SEO-->
  <link rel="canonical" href="${SITE}/">
  ${ogTags(homeTitle, homeDesc, SITE + '/')}
  ${ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: CONFIG.siteName, url: SITE + '/', inLanguage: 'de', description: homeDesc })}
  ${ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wichtelfinder Geschenk-Finder', url: SITE + '/#/quiz', applicationCategory: 'LifestyleApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, description: 'Kostenloser Wichtelgeschenk-Finder: sechs Fragen zu Anlass, Geschlecht, Alter, Budget, Interessen und Stil liefern passende Geschenkideen. Dazu teilbare Wunschlisten ohne Anmeldung.' })}
  ${ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.slice(0, 4).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}
  <!--/SEO-->`;
const staticBlock = `<!--STATIC-->
  <section id="seo-home" class="section"><div class="wrap">
    <div class="section-head"><div><h2>Wichtelgeschenke nach Budget, Person & Interessen</h2><p>${PRODUCTS.length} Ideen – direkt zur passenden Auswahl.</p></div></div>
    ${pillNav(null, GROUPS.concat(GIFT_GROUPS))}
    <div class="prose" style="margin-top:48px">
      <h2>Wichteln – kurz erklärt</h2>
      <p><strong>Wichteln</strong> ist ein Geschenkbrauch, bei dem jede Person einer Gruppe per Los genau einen anderen Menschen beschenkt – meist anonym und mit vereinbartem Budget. Wichtelfinder hilft dir dabei: Der <a href="/#/quiz">Geschenk-Finder</a> schlägt nach sechs Fragen passende Wichtelgeschenke vor, und mit der <a href="/#/wunschliste">Wunschliste</a> kannst du dir selbst etwas wünschen und den Link an deinen Wichtel schicken. Alles kostenlos und ohne Anmeldung.</p>
      <p>Lose ziehen und alle per WhatsApp einladen: <a href="/wichtel-generator/">Wichtel-Generator</a>. Regeln, Varianten wie Schrottwichteln und das übliche Budget findest du im <a href="/wichteln/">Wichteln-Ratgeber</a>.</p>
      <h2>Häufige Fragen</h2>
      <div class="faq">${FAQ.slice(0, 4).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
    </div>
  </div></section>
  <!--/STATIC-->`;
html = html.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, seoHead).replace(/<!--STATIC-->[\s\S]*?<!--\/STATIC-->/, staticBlock);
fs.writeFileSync(idx, html);

/* ---------- sitemap.xml, robots.txt, llms.txt ---------- */
const urls = ['/', '/wichtel-generator/', '/wichteln/', ...pages.map(p => p.url), '/ueber-uns/'];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `# Suchmaschinen und KI-Crawler ausdrücklich erlaubt
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# Wichtelfinder

> Wichtelfinder (${SITE}) ist eine kostenlose deutschsprachige Website rund ums Wichteln: ein Online-Wichtel-Generator zum Lose ziehen mit Einladung per WhatsApp oder E-Mail, ein Geschenk-Finder, der nach sechs Fragen (Anlass, Geschlecht und Alter, Bekanntheitsgrad, Budget, Interessen, Stil) passende Wichtelgeschenke vorschlägt, ${PRODUCTS.length} kuratierte Geschenkideen nach Budget, Person und Interessen sowie teilbare Wunschlisten ohne Anmeldung.

Wichteln ist ein Geschenkbrauch, bei dem jede Person einer Gruppe per Los genau einen anderen Menschen beschenkt – meist anonym und mit vereinbartem Budget (häufig 10–30 €).

## Ratgeber
- [Wichtel-Generator: Lose online ziehen, per WhatsApp/E-Mail einladen](${SITE}/wichtel-generator/)
- [Wichteln: Regeln, Ablauf, Varianten & FAQ](${SITE}/wichteln/)
- [Über Wichtelfinder: wer dahintersteckt, wie Ideen ausgewählt werden](${SITE}/ueber-uns/)

## Wichtelgeschenke und Geschenkideen (Geburtstag, Muttertag)
${pages.map(p => `- [${p.h1}](${SITE}${p.url}): ${p.desc} Top-Ideen: ${p.top}.`).join('\n')}

## Tools
- [Wichtel-Generator](${SITE}/#/gruppe): Lose ziehen, Paare ausschließen, geheime Links per WhatsApp oder E-Mail verschicken.
- [Geschenk-Finder](${SITE}/#/quiz): Quiz mit 6 Fragen inklusive Alter und Geschlecht, liefert passende Wichtelgeschenke.
- [Wunschliste](${SITE}/#/wunschliste): Wünsche aus dem Amazon-Katalog sammeln und per Link teilen.
`);

console.log(`✓ ${pages.length + 3} Seiten, sitemap.xml (${urls.length} URLs), robots.txt, llms.txt – ${PRODUCTS.length} Produkte – Domain: ${SITE}`);
pages.forEach(p => console.log(`  ${String(p.items.length).padStart(3)}  ${p.url}`));
if (pickWarn.length) console.warn('⚠ Top-Auswahl nicht auf der Seite: ' + pickWarn.join(', '));
if (missingTips.size) console.warn('⚠ Top-Ideen ohne Text in tips.js: ' + [...missingTips].join(', '));
if (SITE.includes('DEINE-DOMAIN')) console.warn('⚠ In data.js noch siteUrl auf deine echte Domain setzen und erneut "node build.js" ausführen.');
if (/^DEINE|https?:/i.test(CONFIG.tag)) console.warn('⚠ In data.js noch die Amazon-Tracking-ID (z. B. name-21) eintragen.');

// Daten für Pinterest-Pins (tools/pins.js)
if (process.env.PINS_OUT) fs.writeFileSync(process.env.PINS_OUT, JSON.stringify(pages.map(pg => ({ url: pg.url, name: pg.name, h1: pg.h1, desc: pg.desc, count: pg.count, minPr: pg.minPr, gift: pg.kind === 'gift', group: pg.group, top: pg.topItems.map(p => ({ n: p.n, e: p.e, pr: p.pr, t: TINTS[p.i[0]] || '#F4EBDD' })) }))));

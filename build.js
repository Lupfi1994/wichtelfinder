// Erzeugt statische SEO-Seiten, sitemap.xml, robots.txt und llms.txt.
// Ausführen nach jeder Änderung an data.js:  node build.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const D = vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';({CONFIG,INTERESTS,VIBES,BUDGETS,TINTS,PRODUCTS})');
const { CONFIG, INTERESTS, BUDGETS, TINTS, PRODUCTS } = D;
const SITE = CONFIG.siteUrl.replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const YEAR = new Date().getFullYear();

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const amz = q => `https://${CONFIG.domain}/s?k=${encodeURIComponent(q)}&tag=${encodeURIComponent(CONFIG.tag)}`;
const iName = Object.fromEntries(INTERESTS.map(([id, , n]) => [id, n]));
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

/* ---------- Seitendefinitionen ---------- */
const SLUG = { kaffee: 'kaffee-tee', kochen: 'kochen-genuss', musik: 'musik', technik: 'technik', reisen: 'reisen', gaming: 'gaming', spiele: 'spiele', lesen: 'buecher-lesen', wellness: 'wellness', sport: 'sport-fitness', outdoor: 'outdoor', garten: 'pflanzen-garten', kreativ: 'kreativ-diy', film: 'filme-serien', wohnen: 'wohnen-deko', humor: 'lustig' };
const WHO = {
  kaffee: 'morgens nicht ohne Kaffee oder Tee funktioniert', kochen: 'gerne kocht, backt oder genießt', musik: 'ständig Musik hört', technik: 'Technik und Gadgets liebt',
  reisen: 'am liebsten unterwegs ist', gaming: 'gerne zockt', spiele: 'Spieleabende und Rätsel liebt', lesen: 'eine Leseratte ist', wellness: 'gerne entspannt und es sich gut gehen lässt',
  sport: 'sportlich aktiv ist', outdoor: 'gerne draußen in der Natur ist', garten: 'einen grünen Daumen hat', kreativ: 'gerne bastelt, malt oder handarbeitet',
  film: 'Filme und Serien liebt', wohnen: 'es zu Hause gemütlich mag', humor: 'Humor hat und über einen guten Gag lacht'
};

const pages = [];
pages.push({
  url: '/wichtelgeschenke/', h1: 'Wichtelgeschenke: alle Ideen auf einen Blick',
  title: `Wichtelgeschenke ${YEAR}: ${PRODUCTS.length} Ideen fürs Wichteln | Wichtelfinder`,
  desc: `${PRODUCTS.length} handverlesene Wichtelgeschenke nach Budget und Interessen – von lustig bis gemütlich. Perfekt für Weihnachten, Büro und Freundeskreis.`,
  intro: 'Hier findest du alle unsere Wichtelgeschenk-Ideen – sortiert nach Preis. Jede Idee ist so ausgewählt, dass sie gut in ein typisches Wichtel-Budget passt und auch dann gut ankommt, wenn du die Person nicht so gut kennst.',
  items: PRODUCTS, name: 'Alle Ideen'
});
[[1, 15], [2, 30], [3, 50]].forEach(([b, eur]) => pages.push({
  url: `/wichtelgeschenke/unter-${eur}-euro/`, name: `Unter ${eur} €`,
  h1: `Wichtelgeschenke unter ${eur} Euro`,
  title: `Wichtelgeschenke unter ${eur} € – die besten Ideen ${YEAR} | Wichtelfinder`,
  desc: `Wichtelgeschenke bis ${eur} Euro: kreative, lustige und praktische Ideen, die nach mehr aussehen, als sie kosten.`,
  intro: `Das Budget beim Wichteln liegt bei ${eur} Euro? Kein Problem – diese Ideen bleiben im Rahmen und machen trotzdem richtig Freude. Ideal, wenn ihr in der Gruppe eine Preisgrenze vereinbart habt.`,
  items: PRODUCTS.filter(p => p.b <= b)
}));
pages.push({
  url: '/wichtelgeschenke/buero-kollegen/', name: 'Für Kollegen', h1: 'Wichtelgeschenke für Kollegen & Büro-Wichteln',
  title: `Büro-Wichteln: Wichtelgeschenke für Kollegen ${YEAR} | Wichtelfinder`,
  desc: 'Wichtelgeschenke fürs Büro: neutrale, sympathische Ideen für Kollegen, die man kaum kennt – von lustig bis praktisch.',
  intro: 'Beim Büro-Wichteln kennt man die beschenkte Person oft nur flüchtig. Diese Geschenke funktionieren für fast alle: neutral, sympathisch und ohne Risiko, danebenzuliegen.',
  items: PRODUCTS.filter(p => p.u && p.a.includes('a'))
});
pages.push({
  url: '/wichtelgeschenke/schrottwichteln/', name: 'Schrottwichteln', h1: 'Schrottwichteln & lustige Wichtelgeschenke',
  title: `Schrottwichteln: lustige Wichtelgeschenke ${YEAR} | Wichtelfinder`,
  desc: 'Lustige Wichtelgeschenke für Schrottwichteln und Spaßwichteln – skurril, witzig und garantiert für Lacher gut.',
  intro: 'Beim Schrottwichteln oder Spaßwichteln zählt der Lacher, nicht der Nutzen. Diese Ideen sorgen garantiert für Gesprächsstoff – und manche davon benutzt man am Ende sogar wirklich.',
  items: PRODUCTS.filter(p => p.v.includes('lustig'))
});
pages.push({
  url: '/wichtelgeschenke/kinder/', name: 'Für Kinder', h1: 'Wichtelgeschenke für Kinder',
  title: `Wichtelgeschenke für Kinder – Ideen ${YEAR} | Wichtelfinder`,
  desc: 'Wichtelgeschenke für Kinder: spannende, kreative und kuschelige Ideen für Wichteln in Schule, Kita, Verein und Familie.',
  intro: 'Wichteln in der Schulklasse, im Verein oder in der Familie? Diese Geschenke eignen sich für Kinder bis etwa 12 Jahre und passen in ein kleines Budget.',
  items: PRODUCTS.filter(p => p.a.includes('k'))
});
INTERESTS.forEach(([id, e, n]) => {
  const items = PRODUCTS.filter(p => p.i.includes(id));
  if (items.length < 2) return;
  pages.push({
    url: `/wichtelgeschenke/${SLUG[id]}/`, name: n, emoji: e,
    h1: `Wichtelgeschenke für ${n}-Fans`,
    title: `Wichtelgeschenke ${n}: ${items.length} Ideen | Wichtelfinder`,
    desc: `Wichtelgeschenke für alle, die ${WHO[id]}: ${items.length} Ideen von ${BUDGETS[Math.min(...items.map(p => p.b))]} bis ${BUDGETS[Math.max(...items.map(p => p.b))]}.`,
    intro: `Du hast jemanden gezogen, der ${WHO[id]}? Dann bist du hier richtig: Diese ${items.length} Wichtelgeschenke rund um ${n} sind nach Preis sortiert und passen zu typischen Wichtel-Budgets.`,
    items
  });
});

/* ---------- Bausteine ---------- */
const FOOTER_LINKS = pages.filter(p => p.url.split('/').length === 4 && !SLUG_VALUES().includes(p.url)).concat(pages.filter(p => SLUG_VALUES().includes(p.url)).slice(0, 8));
function SLUG_VALUES() { return Object.values(SLUG).map(s => `/wichtelgeschenke/${s}/`); }

const header = `<header class="nav"><div class="wrap nav-inner">
  <a href="/" class="logo"><span class="logo-mark">🎁</span>Wichtelfinder</a>
  <nav class="nav-links"><a href="/#/gruppe">Lose ziehen</a><a href="/#/quiz">Geschenk-Finder</a><a href="/wichtelgeschenke/">Ideen</a><a href="/#/wunschliste">Wunschliste</a></nav>
</div></header>`;
const footer = `<footer class="footer">
  <div class="wrap footer-inner">
    <div><a href="/" class="logo small"><span class="logo-mark">🎁</span>Wichtelfinder</a>
    <p class="muted">Geschenkideen und Wunschlisten fürs Wichteln – zu Weihnachten, im Büro und zu jedem Anlass.</p></div>
    <div class="footer-links"><a href="/wichtel-generator/">Wichtel-Generator</a><a href="/wichteln/">Wichteln-Ratgeber</a><a href="/wichtelgeschenke/">Alle Wichtelgeschenke</a><a href="/#/impressum">Impressum</a><a href="/#/datenschutz">Datenschutz</a></div>
  </div>
  <div class="wrap seo-links">${FOOTER_LINKS.map(p => `<a href="${p.url}">${esc(p.h1)}</a>`).join('')}</div>
  <div class="wrap disclosure">Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Links zu Amazon sind Affiliate-Links – für dich entstehen keine Mehrkosten. Stand: ${TODAY}</div>
</footer>`;

function layout({ url, title, desc, body, schema = [] }) {
  const canon = SITE + url;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:site_name" content="${CONFIG.siteName}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}">
<meta name="theme-color" content="#FAF7F2">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎁</text></svg>">
<link rel="stylesheet" href="/styles.css">
${schema.map(ld).join('\n')}
</head>
<body>
${header}
<main>${body}</main>
${footer}
</body>
</html>`;
}

const crumbs = list => `<nav class="crumbs" aria-label="Brotkrumen">${list.map(([n, u], i) => i < list.length - 1 ? `<a href="${u}">${esc(n)}</a><span>›</span>` : `<span aria-current="page">${esc(n)}</span>`).join('')}</nav>`;
const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });

const card = (p, i) => `<article class="card" style="--tint:${TINTS[p.i[0]] || '#F4EBDD'};animation-delay:${Math.min(i, 12) * 30}ms">
  <div class="card-art"><span aria-hidden="true">${p.e}</span></div>
  <div class="card-body"><div class="card-meta"><span class="chip">${BUDGETS[p.b]}</span>${p.i.slice(0, 2).map(x => `<a class="chip green" href="/wichtelgeschenke/${SLUG[x]}/">${esc(iName[x])}</a>`).join('')}</div>
  <h3>${esc(p.n)}</h3><p>${esc(p.d)}</p></div>
  <div class="card-actions"><a class="btn btn-amz btn-sm" href="${amz(p.q)}" target="_blank" rel="sponsored nofollow noopener">Bei Amazon ansehen ↗</a></div>
</article>`;

const ctaBand = `<section class="section"><div class="band"><div>
  <h2>Noch unsicher? Frag den Geschenk-Finder.</h2>
  <p>Sechs kurze Fragen zu Alter, Interessen und Budget – und du bekommst Wichtelgeschenke, die wirklich passen.</p>
  <a href="/#/quiz" class="btn btn-ghost">Geschenk-Finder starten →</a></div><div class="band-art">✨</div></div></section>`;

/* ---------- Kategorie-Seiten schreiben ---------- */
function writePage(url, html) {
  const dir = path.join(ROOT, ...url.split('/').filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

pages.forEach(pg => {
  const items = [...pg.items].sort((a, b) => a.b - b.b || a.n.localeCompare(b.n, 'de'));
  const trail = pg.url === '/wichtelgeschenke/' ? [['Start', '/'], ['Wichtelgeschenke', pg.url]] : [['Start', '/'], ['Wichtelgeschenke', '/wichtelgeschenke/'], [pg.name, pg.url]];
  const body = `<div class="wrap">
  ${crumbs(trail)}
  <div class="page-head"><h1>${esc(pg.h1)}</h1><p>${esc(pg.intro)}</p></div>
  <div class="pills static-pills">${pages.map(x => `<a class="pill ${x === pg ? 'on' : ''}" href="${x.url}">${x.emoji ? x.emoji + ' ' : ''}${esc(x.name)}</a>`).join('')}</div>
  <p class="count">${items.length} Ideen · zuletzt aktualisiert am ${new Date(TODAY).toLocaleDateString('de-DE')}</p>
  <div class="grid">${items.map(card).join('')}</div>
  ${ctaBand}
  <section class="prose" style="padding-bottom:24px">
    <h2>Tipps für das passende Wichtelgeschenk</h2>
    <ul>
      <li><strong>Budget einhalten:</strong> Bleib nah an der vereinbarten Grenze – deutlich teurere Geschenke setzen andere unter Druck.</li>
      <li><strong>Wunschliste nutzen:</strong> Wenn es eine <a href="/#/wunschliste">Wunschliste</a> gibt, schau zuerst dort nach.</li>
      <li><strong>Lieber verbrauchbar:</strong> Wenn du die Person kaum kennst, sind Genuss-, Wellness- oder Spiel-Geschenke sicherer als Deko.</li>
    </ul>
    <p>Mehr zu Regeln, Varianten und Ablauf liest du im <a href="/wichteln/">Wichteln-Ratgeber</a>.</p>
  </section>
</div>`;
  writePage(pg.url, layout({
    url: pg.url, title: pg.title, desc: pg.desc, body,
    schema: [crumbLd(trail), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: pg.h1, numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.n, description: `${p.d} (${BUDGETS[p.b]})` }))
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
      <li><strong>Auslosen:</strong> Namen auf Zettel schreiben und ziehen lassen. Wer sich selbst zieht, zieht neu.</li>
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
    <ul>
      <li><a href="/wichtelgeschenke/unter-15-euro/">Wichtelgeschenke unter 15 Euro</a></li>
      <li><a href="/wichtelgeschenke/unter-30-euro/">Wichtelgeschenke unter 30 Euro</a></li>
      <li><a href="/wichtelgeschenke/unter-50-euro/">Wichtelgeschenke unter 50 Euro</a></li>
    </ul>

    <h2>Wichtelgeschenke nach Interessen</h2>
    <p>${INTERESTS.filter(([id]) => pages.some(p => p.url === `/wichtelgeschenke/${SLUG[id]}/`)).map(([id, e, n]) => `<a class="pill" href="/wichtelgeschenke/${SLUG[id]}/">${e} ${esc(n)}</a>`).join(' ')}</p>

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
    <p>Wer den Link öffnet, deckt sein Los mit einem Klick auf und sieht Datum und Budget. Direkt danach gibt es passende <a href="${'/wichtelgeschenke/'}">Wichtelgeschenke</a>, den <a href="/#/quiz">Geschenk-Finder</a> und die Möglichkeit, eine eigene <a href="/#/wunschliste">Wunschliste</a> zu erstellen.</p>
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

/* ---------- Startseite: SEO-Kopf + statischer Inhalt ---------- */
const idx = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idx, 'utf8');
const homeTitle = 'Wichteln: Geschenkideen & Wunschliste – Wichtelgeschenk-Finder | Wichtelfinder';
const homeDesc = 'Wichteln leicht gemacht: Finde mit dem Geschenk-Finder in 60 Sekunden das passende Wichtelgeschenk, stöbere in Ideen nach Budget und Interessen oder erstelle deine Wunschliste.';
const seoHead = `<!--SEO-->
  <link rel="canonical" href="${SITE}/">
  <meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:site_name" content="${CONFIG.siteName}">
  <meta property="og:title" content="${esc(homeTitle)}"><meta property="og:description" content="${esc(homeDesc)}"><meta property="og:url" content="${SITE}/">
  ${ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: CONFIG.siteName, url: SITE + '/', inLanguage: 'de', description: homeDesc })}
  ${ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wichtelfinder Geschenk-Finder', url: SITE + '/#/quiz', applicationCategory: 'LifestyleApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, description: 'Kostenloser Wichtelgeschenk-Finder: sechs Fragen zu Anlass, Alter, Budget, Interessen und Stil liefern passende Geschenkideen. Dazu teilbare Wunschlisten ohne Anmeldung.' })}
  ${ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.slice(0, 4).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}
  <!--/SEO-->`;
const staticBlock = `<!--STATIC-->
  <section id="seo-home" class="section"><div class="wrap">
    <div class="section-head"><div><h2>Wichtelgeschenke nach Budget & Anlass</h2><p>Direkt zu den passenden Ideen.</p></div></div>
    <div class="pills static-pills">${pages.map(x => `<a class="pill" href="${x.url}">${x.emoji ? x.emoji + ' ' : ''}${esc(x.name)}</a>`).join('')}</div>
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
const urls = ['/', '/wichtel-generator/', '/wichteln/', ...pages.map(p => p.url)];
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

> Wichtelfinder (${SITE}) ist eine kostenlose deutschsprachige Website rund ums Wichteln: ein Geschenk-Finder, der nach sechs Fragen (Anlass, Bekanntheitsgrad, Alter, Budget, Interessen, Stil) passende Wichtelgeschenke vorschlägt, ${PRODUCTS.length} kuratierte Geschenkideen nach Budget und Interessen sowie teilbare Wunschlisten ohne Anmeldung.

Wichteln ist ein Geschenkbrauch, bei dem jede Person einer Gruppe per Los genau einen anderen Menschen beschenkt – meist anonym und mit vereinbartem Budget (häufig 10–30 €).

## Ratgeber
- [Wichtel-Generator: Lose online ziehen, per WhatsApp/E-Mail einladen](${SITE}/wichtel-generator/)
- [Wichteln: Regeln, Ablauf, Varianten & FAQ](${SITE}/wichteln/)

## Wichtelgeschenke
${pages.map(p => `- [${p.h1}](${SITE}${p.url}): ${p.desc}`).join('\n')}

## Tools
- [Geschenk-Finder](${SITE}/#/quiz): Quiz mit 6 Fragen, liefert passende Wichtelgeschenke.
- [Wunschliste](${SITE}/#/wunschliste): Wünsche aus dem Amazon-Katalog sammeln und per Link teilen.
`);

console.log(`✓ ${pages.length + 1} Seiten, sitemap.xml (${urls.length} URLs), robots.txt, llms.txt – Domain: ${SITE}`);
if (SITE.includes('DEINE-DOMAIN')) console.warn('⚠ In data.js noch siteUrl auf deine echte Domain setzen und erneut "node build.js" ausführen.');
if (/^DEINE|https?:/i.test(CONFIG.tag)) console.warn('⚠ In data.js noch die Amazon-Tracking-ID (z. B. name-21) eintragen.');

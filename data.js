// ===== Konfiguration =====
// tag: deine Tracking-ID aus Amazon PartnerNet (Format "name-21", KEIN Link!)
// siteUrl: deine echte Domain (ohne / am Ende) – danach "node build.js" ausführen
const CONFIG = {
  tag: 'httwwwyou017b-21',
  domain: 'www.amazon.de',
  siteName: 'Wichtelfinder',
  siteUrl: 'https://wichtelfinder.de'
};

const INTERESTS = [
  ['kaffee', '☕', 'Kaffee & Tee'],
  ['kochen', '🍳', 'Kochen & Genuss'],
  ['musik', '🎧', 'Musik'],
  ['technik', '🔌', 'Technik'],
  ['reisen', '✈️', 'Reisen'],
  ['gaming', '🎮', 'Gaming'],
  ['spiele', '🎲', 'Brett- & Rätselspiele'],
  ['lesen', '📚', 'Lesen'],
  ['wellness', '🛁', 'Wellness'],
  ['sport', '🏃', 'Sport & Fitness'],
  ['outdoor', '🏕️', 'Outdoor'],
  ['garten', '🌱', 'Pflanzen & Garten'],
  ['kreativ', '🎨', 'Kreativ & DIY'],
  ['film', '🎬', 'Filme & Serien'],
  ['wohnen', '🏡', 'Wohnen & Deko'],
  ['humor', '😂', 'Humor & Gags']
];

const VIBES = { lustig: 'Lustig', praktisch: 'Praktisch', gemuetlich: 'Gemütlich', edel: 'Besonders' };

// Budget-Stufen: 1 = bis 15 €, 2 = 15–30 €, 3 = 30–50 €, 4 = über 50 €
const BUDGETS = { 1: 'bis 15 €', 2: '15–30 €', 3: '30–50 €', 4: 'ab 50 €' };

const TINTS = {
  kaffee: '#F3E6D8', kochen: '#FBE3D6', musik: '#E4E4F7', technik: '#DFEBF5', reisen: '#DDF0EC',
  gaming: '#E9E0F5', spiele: '#FCEBC9', lesen: '#EFE6DA', wellness: '#F7E1E6', sport: '#DFF1E1',
  outdoor: '#E2EDDC', garten: '#DDEFD9', kreativ: '#FBE0EC', film: '#E6E2EE', wohnen: '#F4EBDD', humor: '#FFF0C7'
};

// p(id, Name, Emoji, Beschreibung, Budget, Interessen, Vibes, Alter, Amazon-Suchbegriff, universell?)
// Alter: k = Kind, t = Teen, a = Erwachsen, s = 55+
const A = ['t', 'a', 's'];
const p = (id, n, e, d, b, i, v, a, q, u = false) => ({ id, n, e, d, b, i, v, a, q, u });

const PRODUCTS = [
  p('milchschaeumer', 'Elektrischer Milchaufschäumer', '☕', 'Cremiger Milchschaum wie im Café – für Cappuccino-Fans zu Hause.', 2, ['kaffee'], ['praktisch'], ['a', 's'], 'Milchaufschäumer elektrisch'),
  p('kaffeeset', 'Kaffee-Probierset', '🫘', 'Verschiedene Spezialitätenkaffees zum Durchprobieren.', 2, ['kaffee', 'kochen'], ['edel', 'gemuetlich'], ['a', 's'], 'Kaffee Probierset Geschenk', true),
  p('teeset', 'Tee-Geschenkset', '🍵', 'Feine Teesorten in hübscher Box – perfekt für kalte Abende.', 2, ['kaffee', 'wellness'], ['gemuetlich'], A, 'Tee Geschenkset', true),
  p('thermobecher', 'Thermobecher to go', '🥤', 'Hält Getränke stundenlang heiß – auslaufsicher für unterwegs.', 2, ['kaffee', 'reisen'], ['praktisch'], A, 'Thermobecher auslaufsicher', true),
  p('ruehrtasse', 'Selbstrührende Tasse', '🌀', 'Knopf drücken, Tasse rührt. Herrlich unnötig, sehr lustig.', 1, ['kaffee', 'humor'], ['lustig'], A, 'selbstrührende Tasse', true),
  p('gewuerze', 'Gewürze aus aller Welt', '🌶️', 'Eine kulinarische Weltreise im Gewürzregal.', 2, ['kochen'], ['edel'], ['a', 's'], 'Gewürze Geschenkset Welt'),
  p('pizzastein', 'Pizzastein für den Ofen', '🍕', 'Knuspriger Boden wie beim Italiener.', 3, ['kochen'], ['praktisch'], ['a', 's'], 'Pizzastein Backofen'),
  p('gintasting', 'Gin-Tasting-Set', '🍸', 'Mehrere Mini-Gins zum Verkosten – ein Abend voller Genuss.', 3, ['kochen'], ['edel'], ['a', 's'], 'Gin Tasting Set'),
  p('onepot', 'One-Pot-Kochbuch', '📖', 'Schnelle, leckere Rezepte mit nur einem Topf.', 2, ['kochen', 'lesen'], ['praktisch'], A, 'One Pot Kochbuch'),
  p('ofenhandschuh', 'Lustige Ofenhandschuhe', '🧤', 'Hai, Dino oder Krokodil – Küchenhelfer mit Biss.', 1, ['kochen', 'humor'], ['lustig'], A, 'Ofenhandschuhe lustig Tier', true),
  p('waffeleisen', 'Mini-Waffeleisen', '🧇', 'Kleine Waffeln in Minuten – Frühstück wird zum Event.', 2, ['kochen'], ['lustig', 'gemuetlich'], ['t', 'a', 's'], 'Mini Waffeleisen'),
  p('kraeuter', 'Kräutergarten-Set', '🌿', 'Basilikum, Minze & Co. selbst ziehen – fürs Fensterbrett.', 2, ['garten', 'kochen'], ['gemuetlich'], A, 'Kräutergarten Anzuchtset', true),
  p('duschlautsprecher', 'Wasserfester Duschlautsprecher', '🚿', 'Bluetooth-Box für die Duschkonzerte am Morgen.', 2, ['musik', 'technik', 'humor'], ['lustig'], ['t', 'a'], 'Bluetooth Duschlautsprecher wasserdicht', true),
  p('ohrhoerer', 'Kabellose Ohrhörer', '🎧', 'Bluetooth-In-Ears mit Ladecase – für Musik überall.', 3, ['musik', 'technik', 'sport'], ['praktisch'], ['t', 'a'], 'Bluetooth Kopfhörer In Ear'),
  p('vinyl', 'Schallplatten-Reinigungsset', '💿', 'Pflege für die Plattensammlung – für echte Vinyl-Liebhaber.', 2, ['musik'], ['edel'], ['a', 's'], 'Schallplatten Reinigungsset'),
  p('lichterkette', 'Smarte LED-Lichterkette', '💡', 'Per App steuerbar, zaubert sofort Gemütlichkeit.', 2, ['technik', 'wohnen'], ['gemuetlich'], ['t', 'a'], 'LED Lichterkette App'),
  p('powerbank', 'Kompakte Powerbank', '🔋', 'Nie wieder leerer Akku – klein genug für jede Tasche.', 2, ['technik', 'reisen'], ['praktisch'], A, 'Powerbank klein', true),
  p('kabeltasche', 'Kabel-Organizer-Tasche', '🧳', 'Ordnung für Ladekabel, Adapter & Kopfhörer.', 1, ['technik', 'reisen'], ['praktisch'], A, 'Kabel Organizer Tasche', true),
  p('sternenprojektor', 'Sternenhimmel-Projektor', '🌌', 'Verwandelt jedes Zimmer in eine Galaxie.', 2, ['wohnen', 'technik'], ['gemuetlich'], ['k', 't', 'a'], 'Sternenhimmel Projektor'),
  p('rubbelkarte', 'Rubbel-Weltkarte', '🗺️', 'Bereiste Länder freirubbeln – und neue Ziele planen.', 2, ['reisen', 'wohnen'], ['gemuetlich', 'edel'], A, 'Rubbel Weltkarte'),
  p('reisekissen', 'Memory-Foam-Reisekissen', '😴', 'Endlich entspannt schlafen in Zug und Flugzeug.', 2, ['reisen'], ['praktisch'], A, 'Reisekissen Memory Foam'),
  p('packwuerfel', 'Packwürfel-Set', '🎒', 'Koffer packen wie ein Profi – alles hat seinen Platz.', 2, ['reisen'], ['praktisch'], A, 'Packwürfel Set'),
  p('retrokonsole', 'Retro-Mini-Konsole', '🕹️', 'Hunderte Klassiker-Spiele in einem kleinen Gerät.', 4, ['gaming', 'technik'], ['lustig'], ['t', 'a'], 'Retro Konsole Mini'),
  p('mauspad', 'XXL-Gaming-Mauspad', '🖱️', 'Riesige Unterlage mit LED-Rand für das Setup.', 2, ['gaming'], ['praktisch'], ['t', 'a'], 'Gaming Mauspad XXL RGB'),
  p('controllerstand', 'Controller-Ständer', '🎮', 'Ordnung und Stil für die Gaming-Ecke.', 1, ['gaming'], ['praktisch'], ['t', 'a'], 'Controller Halterung Ständer'),
  p('brettspiel', 'Kooperatives Brettspiel', '🎲', 'Gemeinsam statt gegeneinander – ideal für Spieleabende.', 3, ['spiele'], ['lustig'], ['t', 'a', 's'], 'kooperatives Brettspiel Erwachsene', true),
  p('partyspiel', 'Party-Kartenspiel', '🃏', 'Schnell erklärt, sofort Lacher – passt in jede Tasche.', 1, ['spiele', 'humor'], ['lustig'], ['t', 'a'], 'Partyspiel Kartenspiel', true),
  p('escape', 'Escape-Room-Spiel', '🔐', 'Rätseln, kombinieren, entkommen – am Küchentisch.', 1, ['spiele'], ['lustig'], ['t', 'a', 's'], 'Exit Spiel Escape Room', true),
  p('puzzle3d', '3D-Holzpuzzle', '🧩', 'Mechanische Modelle zum Selberbauen – fürs Regal.', 2, ['spiele', 'kreativ'], ['gemuetlich', 'edel'], ['k', 't', 'a'], '3D Holzpuzzle mechanisch'),
  p('puzzle1000', '1000-Teile-Puzzle', '🖼️', 'Entspannung pur für lange Winterabende.', 1, ['spiele'], ['gemuetlich'], ['a', 's'], 'Puzzle 1000 Teile', true),
  p('leselampe', 'Klemm-Leselampe', '🔦', 'Warmes Licht für Bücherwürmer – akkubetrieben.', 1, ['lesen'], ['praktisch'], A, 'Leselampe Buch Klemme'),
  p('lesetagebuch', 'Lesetagebuch', '📔', 'Für alle gelesenen Bücher, Lieblingszitate und Wunschlisten.', 1, ['lesen'], ['gemuetlich'], A, 'Lesetagebuch'),
  p('krimiraetsel', 'Krimi-Rätselbuch', '🕵️', 'Fälle lösen wie Sherlock – Spannung zum Mitdenken.', 1, ['lesen', 'spiele'], ['gemuetlich'], A, 'Krimi Rätselbuch'),
  p('socken', 'Kuschelsocken', '🧦', 'Flauschig warm – das Wichtelgeschenk, das immer passt.', 1, ['wellness'], ['gemuetlich'], ['k', 't', 'a', 's'], 'Kuschelsocken Damen Herren', true),
  p('aermeldecke', 'Kuscheldecke mit Ärmeln', '🛋️', 'Warm eingepackt und trotzdem Hände frei für die Fernbedienung.', 2, ['wellness', 'wohnen', 'film'], ['gemuetlich', 'lustig'], ['t', 'a', 's'], 'Kuscheldecke mit Ärmeln', true),
  p('waermflasche', 'Wärmflasche mit Strickbezug', '♨️', 'Der Klassiker gegen kalte Füße.', 1, ['wellness'], ['gemuetlich'], ['k', 't', 'a', 's'], 'Wärmflasche Strickbezug', true),
  p('duftkerzen', 'Duftkerzen-Set', '🕯️', 'Wohlige Düfte für entspannte Abende.', 2, ['wellness', 'wohnen'], ['gemuetlich'], A, 'Duftkerzen Geschenkset', true),
  p('massagekissen', 'Shiatsu-Massagekissen', '💆', 'Wärmende Nackenmassage auf Knopfdruck.', 4, ['wellness'], ['edel'], ['a', 's'], 'Shiatsu Massagekissen'),
  p('badebomben', 'Badebomben-Set', '🛁', 'Sprudelnde Farben und Düfte für die Badewanne.', 1, ['wellness'], ['gemuetlich'], ['k', 't', 'a'], 'Badebomben Set Geschenk'),
  p('yogamatte', 'Yogamatte', '🧘', 'Rutschfest und gelenkschonend – für Yoga und Workouts.', 3, ['sport', 'wellness'], ['praktisch'], ['t', 'a'], 'Yogamatte rutschfest'),
  p('faszienrolle', 'Faszienrolle', '🏋️', 'Lockert verspannte Muskeln nach dem Training.', 2, ['sport'], ['praktisch'], ['t', 'a'], 'Faszienrolle Set'),
  p('trinkflasche', 'Trinkflasche mit Zeitmarkierung', '💧', 'Motiviert zum Trinken – mit Uhrzeiten auf der Flasche.', 2, ['sport'], ['praktisch'], A, 'Trinkflasche Zeitmarkierung', true),
  p('springseil', 'Springseil mit Zähler', '🤸', 'Zählt Sprünge und Kalorien – Fitness für überall.', 1, ['sport'], ['lustig', 'praktisch'], ['k', 't', 'a'], 'Springseil mit Zähler'),
  p('bueroBasketball', 'Mini-Basketball fürs Büro', '🏀', 'Korb an die Tür, Papierkugeln bereit – Pausenspaß!', 1, ['sport', 'humor'], ['lustig'], ['k', 't', 'a'], 'Mini Basketballkorb Büro', true),
  p('stirnlampe', 'LED-Stirnlampe', '🔦', 'Hell, leicht und wiederaufladbar – für Abenteuer im Dunkeln.', 2, ['outdoor', 'sport'], ['praktisch'], A, 'Stirnlampe LED wiederaufladbar'),
  p('multitool', 'Multitool', '🛠️', 'Zange, Messer, Schraubendreher – alles in einem.', 3, ['outdoor', 'technik'], ['praktisch'], ['a', 's'], 'Multitool Taschenwerkzeug'),
  p('picknickdecke', 'Wasserdichte Picknickdecke', '🧺', 'Für Park, Festival und Strand – kompakt faltbar.', 2, ['outdoor'], ['gemuetlich'], A, 'Picknickdecke wasserdicht'),
  p('samenbomben', 'Samenbomben', '🌼', 'Werfen, warten, Blumenwiese genießen.', 1, ['garten', 'humor'], ['lustig'], ['k', 't', 'a', 's'], 'Samenbomben'),
  p('pflanzensprueher', 'Messing-Pflanzensprüher', '🪴', 'Schick und praktisch für alle Pflanzeneltern.', 1, ['garten', 'wohnen'], ['edel'], A, 'Pflanzensprüher Messing'),
  p('malennachzahlen', 'Malen nach Zahlen für Erwachsene', '🎨', 'Wunderschöne Bilder – ganz ohne Talent.', 2, ['kreativ'], ['gemuetlich'], ['t', 'a', 's'], 'Malen nach Zahlen Erwachsene'),
  p('kalligrafie', 'Handlettering-Starterset', '🖋️', 'Schöne Schrift lernen – mit Stiften und Übungsheft.', 2, ['kreativ'], ['edel'], ['t', 'a', 's'], 'Handlettering Set Anfänger'),
  p('haekelset', 'Häkelset Amigurumi', '🧶', 'Süße Häkeltiere selbst machen – mit Anleitung.', 2, ['kreativ'], ['gemuetlich'], ['t', 'a', 's'], 'Häkelset Anfänger Amigurumi'),
  p('sofortbild', 'Sofortbildkamera', '📸', 'Erinnerungen zum Anfassen – sofort ausgedruckt.', 4, ['kreativ', 'technik'], ['lustig', 'edel'], ['t', 'a'], 'Sofortbildkamera'),
  p('fotoalbum', 'Fotoalbum zum Gestalten', '📷', 'Leinenalbum für die schönsten gemeinsamen Momente.', 2, ['kreativ'], ['gemuetlich', 'edel'], A, 'Fotoalbum zum Selbstgestalten', true),
  p('experimentierkasten', 'Experimentierkasten', '🔬', 'Spannende Experimente für kleine Forscher.', 2, ['kreativ', 'technik'], ['lustig'], ['k'], 'Experimentierkasten Kinder'),
  p('popcorn', 'Popcornmaschine', '🍿', 'Kinoabend zu Hause – frisch und ohne Öl.', 3, ['film', 'kochen'], ['lustig', 'gemuetlich'], ['k', 't', 'a'], 'Popcornmaschine Heißluft'),
  p('filmposter', 'Rubbelposter „100 Filme“', '🎬', 'Die Kultfilme-Bucket-List zum Freirubbeln.', 2, ['film', 'wohnen'], ['lustig'], ['t', 'a'], 'Rubbelposter 100 Filme'),
  p('zengarten', 'Mini-Zen-Garten', '🪨', 'Entschleunigung für den Schreibtisch.', 1, ['wohnen', 'humor', 'wellness'], ['lustig', 'gemuetlich'], A, 'Zen Garten Mini Schreibtisch', true)
];

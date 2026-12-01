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
  ['naschen', '🍫', 'Süßes & Snacks'],
  ['drinks', '🍷', 'Wein, Bier & Drinks'],
  ['musik', '🎧', 'Musik'],
  ['technik', '🔌', 'Technik'],
  ['gaming', '🎮', 'Gaming'],
  ['spiele', '🎲', 'Brett- & Rätselspiele'],
  ['lesen', '📚', 'Lesen'],
  ['film', '🎬', 'Filme & Serien'],
  ['reisen', '✈️', 'Reisen'],
  ['sport', '🏃', 'Sport & Fitness'],
  ['outdoor', '🏕️', 'Outdoor'],
  ['garten', '🌱', 'Pflanzen & Garten'],
  ['tiere', '🐾', 'Haustiere'],
  ['kreativ', '🎨', 'Kreativ & DIY'],
  ['heimwerken', '🔧', 'Heimwerken & Auto'],
  ['wellness', '🛁', 'Wellness'],
  ['beauty', '💄', 'Beauty & Pflege'],
  ['wohnen', '🏡', 'Wohnen & Deko'],
  ['humor', '😂', 'Humor & Gags']
];

const VIBES = { lustig: 'Lustig', praktisch: 'Praktisch', gemuetlich: 'Gemütlich', edel: 'Besonders' };

// Preisgrenzen für Filter, Quiz und SEO-Seiten
const PRICE_STEPS = [10, 15, 20, 30, 50];

const TINTS = {
  kaffee: '#F3E6D8', kochen: '#FBE3D6', naschen: '#F8E2D5', drinks: '#F4DEE4', musik: '#E4E4F7', technik: '#DFEBF5',
  gaming: '#E9E0F5', spiele: '#FCEBC9', lesen: '#EFE6DA', film: '#E6E2EE', reisen: '#DDF0EC', sport: '#DFF1E1',
  outdoor: '#E2EDDC', garten: '#DDEFD9', tiere: '#F1E7D6', kreativ: '#FBE0EC', heimwerken: '#E2E8EE', wellness: '#F7E1E6',
  beauty: '#F9E1EC', wohnen: '#F4EBDD', humor: '#FFF0C7'
};

// p(id, Name, 'Emoji Akzent', Beschreibung, Preis ca. €, 'Interessen', 'Stil', 'Alter von-bis', Geschlecht, Amazon-Suche, passt immer?)
// Geschlecht: '' = für alle · 'w'/'m' = eher Frauen/Männer · 'W'/'M' = nur Frauen/Männer
// Suche: {Damen|Herren} wird je nach Geschlecht ersetzt (bei Kindern: Mädchen/Jungen/Kinder)
const p = (id, n, e, d, pr, i, v, age, g, q, u = false) => {
  const [lo, hi] = age.split('-').map(Number);
  const [em, x = ''] = e.split(' ');
  return { id, n, e: em, x, d, pr, i: i.split(' '), v: v.split(' '), lo, hi, g, q, u };
};

const PRODUCTS = [
  // Kaffee & Tee
  p('milchschaeumer', 'Elektrischer Milchaufschäumer', '🥛 ☕', 'Cremiger Milchschaum wie im Café – für Cappuccino-Fans zu Hause.', 25, 'kaffee', 'praktisch', '18-99', '', 'Milchaufschäumer elektrisch'),
  p('kaffeeset', 'Kaffee-Probierset', '☕ 🎁', 'Verschiedene Spezialitätenkaffees zum Durchprobieren.', 20, 'kaffee kochen', 'edel gemuetlich', '18-99', '', 'Kaffee Probierset Geschenk', true),
  p('teeset', 'Tee-Geschenkset', '🍵 🎁', 'Feine Teesorten in hübscher Box – perfekt für kalte Abende.', 18, 'kaffee wellness', 'gemuetlich', '12-99', '', 'Tee Geschenkset', true),
  p('thermobecher', 'Thermobecher to go', '☕ ♨️', 'Hält Getränke stundenlang heiß – auslaufsicher für unterwegs.', 20, 'kaffee reisen', 'praktisch', '14-99', '', 'Thermobecher auslaufsicher', true),
  p('ruehrtasse', 'Selbstrührende Tasse', '☕ 🌀', 'Knopf drücken, Tasse rührt. Herrlich unnötig, sehr lustig.', 12, 'kaffee humor', 'lustig', '12-99', '', 'selbstrührende Tasse', true),
  p('frenchpress', 'French Press', '☕ 🥐', 'Kaffee wie im Bistro – ganz ohne Maschine und Kapseln.', 20, 'kaffee', 'edel praktisch', '18-99', '', 'French Press Glas'),
  p('kaffeemuehle', 'Manuelle Kaffeemühle', '☕ ⚙️', 'Frisch gemahlen schmeckt besser – mit einstellbarem Mahlgrad.', 25, 'kaffee', 'edel', '18-99', '', 'Kaffeemühle manuell Keramikmahlwerk'),
  p('teeei', 'Lustiges Tee-Ei', '🍵 🦕', 'Dino, Taucher oder Faultier hängen im Teeglas ab.', 8, 'kaffee humor', 'lustig', '10-99', '', 'Tee Ei lustig', true),
  p('matcha', 'Matcha-Set mit Bambusbesen', '🍵 🎋', 'Schale, Besen und Löffel für das grüne Tee-Ritual.', 30, 'kaffee wellness', 'edel', '16-99', 'w', 'Matcha Set Bambusbesen'),
  p('tassenwaermer', 'USB-Tassenwärmer', '☕ 🔌', 'Der Kaffee am Schreibtisch bleibt endlich warm.', 15, 'kaffee technik', 'praktisch', '16-99', '', 'Tassenwärmer USB', true),
  p('spruchtasse', 'Tasse mit lustigem Spruch', '☕ 😂', 'Für den Morgenmuffel im Büro – garantiert ein Lacher.', 12, 'kaffee humor', 'lustig', '16-99', '', 'Tasse lustiger Spruch Büro', true),
  p('trinkschokolade', 'Trinkschokolade-Set', '🍫 ☕', 'Heiße Schokolade in verschiedenen Sorten für gemütliche Abende.', 15, 'kaffee naschen', 'gemuetlich', '6-99', '', 'Trinkschokolade Geschenkset', true),

  // Kochen & Genuss
  p('gewuerze', 'Gewürze aus aller Welt', '🌶️ 🌍', 'Eine kulinarische Weltreise im Gewürzregal.', 25, 'kochen', 'edel', '18-99', '', 'Gewürze Geschenkset Welt'),
  p('pizzastein', 'Pizzastein für den Ofen', '🍕 🔥', 'Knuspriger Boden wie beim Italiener.', 35, 'kochen', 'praktisch', '18-99', '', 'Pizzastein Backofen'),
  p('onepot', 'One-Pot-Kochbuch', '📖 🍲', 'Schnelle, leckere Rezepte mit nur einem Topf.', 18, 'kochen lesen', 'praktisch', '16-99', '', 'One Pot Kochbuch'),
  p('ofenhandschuh', 'Lustige Ofenhandschuhe', '🧤 🦈', 'Hai, Dino oder Krokodil – Küchenhelfer mit Biss.', 12, 'kochen humor', 'lustig', '14-99', '', 'Ofenhandschuhe lustig Tier', true),
  p('waffeleisen', 'Mini-Waffeleisen', '🧇 ✨', 'Kleine Waffeln in Minuten – Frühstück wird zum Event.', 25, 'kochen naschen', 'lustig gemuetlich', '12-99', '', 'Mini Waffeleisen'),
  p('kraeuter', 'Kräutergarten-Set', '🌿 🌱', 'Basilikum, Minze & Co. selbst ziehen – fürs Fensterbrett.', 20, 'garten kochen', 'gemuetlich', '10-99', '', 'Kräutergarten Anzuchtset', true),
  p('hotsauce', 'Hot-Sauce-Probierset', '🌶️ 🔥', 'Von mild bis höllisch scharf – für alle, die es feurig mögen.', 25, 'kochen', 'lustig edel', '18-99', 'm', 'Hot Sauce Set Geschenk'),
  p('ausstecher', 'Plätzchen-Ausstecher-Set', '🍪 ⭐', 'Sterne, Herzen und Elche für die Weihnachtsbäckerei.', 12, 'kochen naschen', 'gemuetlich', '6-99', '', 'Ausstechformen Set Weihnachten', true),
  p('pastaset', 'Italienisches Pasta-Set', '🍝 🍅', 'Feine Pasta, Pesto und Gewürze – ein Abend in Italien.', 25, 'kochen', 'edel', '18-99', '', 'Pasta Geschenkset Italien'),
  p('grillgewuerz', 'Grillgewürz-Set', '🍖 🔥', 'Rubs und Gewürze für den nächsten Grillabend.', 20, 'kochen outdoor', 'praktisch', '18-99', 'm', 'Grillgewürz Set Geschenk'),
  p('grillbesteck', 'Grillbesteck im Koffer', '🍖 🧰', 'Zange, Wender und Pinsel – alles griffbereit am Grill.', 35, 'kochen outdoor', 'praktisch', '18-99', 'm', 'Grillbesteck Set Koffer'),
  p('kochschuerze', 'Schürze mit Spruch', '🍳 😂', 'Für Grillmeister und Küchenchefinnen mit Humor.', 15, 'kochen humor', 'lustig', '18-99', '', 'Kochschürze lustig {Damen|Herren}'),
  p('sushiset', 'Sushi-Maker-Set', '🍣 🥢', 'Perfekte Sushi-Rollen auch ohne Übung.', 20, 'kochen', 'lustig', '14-99', '', 'Sushi Maker Set'),
  p('damastmesser', 'Damast-Kochmesser', '🔪 ✨', 'Scharf, schön und ein echter Hingucker in der Küche.', 45, 'kochen', 'edel', '18-99', '', 'Damastmesser Kochmesser'),
  p('olivenoel', 'Olivenöl-Geschenkset', '🍞 🌿', 'Feine Öle zum Probieren – mit frischem Brot ein Genuss.', 25, 'kochen', 'edel', '18-99', '', 'Olivenöl Geschenkset'),
  p('fondue', 'Fondue-Set', '🧀 🔥', 'Käse, Schokolade oder Brühe – gesellige Abende garantiert.', 35, 'kochen', 'gemuetlich', '12-99', '', 'Fondue Set'),

  // Süßes & Snacks
  p('schokoset', 'Schokoladen-Probierset', '🍫 🎁', 'Edle Tafeln aus aller Welt zum Verkosten.', 15, 'naschen', 'gemuetlich edel', '6-99', '', 'Schokolade Probierset Geschenk', true),
  p('usasnacks', 'Amerikanische Süßigkeiten-Box', '🍬 🗽', 'Snacks, die es im Supermarkt um die Ecke nicht gibt.', 20, 'naschen', 'lustig', '8-99', '', 'amerikanische Süßigkeiten Box', true),
  p('riesengummibaer', 'Riesen-Gummibär', '🐻 🍬', 'So groß wie 1.400 normale Gummibärchen. Viel Spaß beim Teilen!', 15, 'naschen humor', 'lustig', '8-99', '', 'Riesen Gummibär', true),
  p('popcornset', 'Gourmet-Popcorn-Set', '🍿 ✨', 'Süß, salzig, karamellisiert – für den nächsten Filmabend.', 15, 'naschen film', 'gemuetlich', '8-99', '', 'Popcorn Geschenkset', true),
  p('snackbox', 'Snackbox mit Leckereien', '🥨 🎁', 'Bunt gemischt von süß bis salzig – Nervennahrung für alle Fälle.', 20, 'naschen', 'lustig', '10-99', '', 'Snackbox Geschenk', true),
  p('pralinen', 'Pralinen-Box', '🍫 💝', 'Kleine Köstlichkeiten in schöner Verpackung.', 15, 'naschen', 'edel', '14-99', '', 'Pralinen Geschenk'),
  p('lakritz', 'Lakritz-Probierset', '🍬 🖤', 'Salzig, süß, skandinavisch – für echte Lakritz-Fans.', 15, 'naschen', 'lustig', '12-99', '', 'Lakritz Probierset'),
  p('zuckerwatte', 'Zuckerwattemaschine', '🍭 ☁️', 'Jahrmarkt-Feeling für zu Hause.', 30, 'naschen kochen', 'lustig', '6-99', '', 'Zuckerwattemaschine'),
  p('schokofondue', 'Schokofondue-Set', '🍫 🍓', 'Obst in warme Schokolade tunken – einfach himmlisch.', 20, 'naschen', 'gemuetlich', '8-99', '', 'Schokoladenfondue Set'),
  p('glueckskekse', 'Glückskekse mit lustigen Sprüchen', '🥠 😂', 'Knacken, lesen, lachen – perfekt für die Büro-Pause.', 12, 'naschen humor', 'lustig', '12-99', '', 'Glückskekse lustige Sprüche', true),

  // Wein, Bier & Drinks (nur ab 18)
  p('gintasting', 'Gin-Tasting-Set', '🍸 🌿', 'Mehrere Mini-Gins zum Verkosten – ein Abend voller Genuss.', 35, 'drinks', 'edel', '18-99', '', 'Gin Tasting Set'),
  p('craftbeer', 'Craft-Beer-Probierpaket', '🍺 🍻', 'Spannende Biere kleiner Brauereien zum Durchprobieren.', 30, 'drinks', 'lustig edel', '18-99', 'm', 'Craft Beer Probierpaket'),
  p('weinzubehoer', 'Weinzubehör-Set', '🍷 🍾', 'Korkenzieher, Ausgießer und Verschluss in edler Box.', 25, 'drinks', 'edel', '18-99', '', 'Weinzubehör Set Geschenk'),
  p('whiskysteine', 'Whisky-Steine mit Gläsern', '🥃 🧊', 'Kühlt, ohne zu verwässern – für Genießer.', 25, 'drinks', 'edel', '18-99', 'm', 'Whisky Steine Set Gläser'),
  p('cocktailset', 'Cocktail-Shaker-Set', '🍹 🍸', 'Alles für die Hausbar – vom Shaker bis zum Messbecher.', 25, 'drinks kochen', 'lustig edel', '18-99', '', 'Cocktail Set Shaker'),
  p('bierbrauset', 'Bier-Brauset zum Selbermachen', '🍺 🧪', 'In wenigen Wochen das eigene Bier aus der Küche.', 35, 'drinks kreativ', 'lustig', '18-99', 'm', 'Bier selber brauen Set'),
  p('spritzglaeser', 'Spritz-Gläser-Set', '🥂 🍊', 'Große Ballongläser für Aperitif und Sommerfeeling.', 20, 'drinks wohnen', 'edel', '18-99', 'w', 'Spritz Gläser Set'),
  p('gluehwein', 'Glühwein-Gewürz-Set', '🍷 ⭐', 'Der Duft vom Weihnachtsmarkt für die eigene Küche.', 12, 'drinks kochen', 'gemuetlich', '18-99', '', 'Glühwein Gewürz Geschenk', true),
  p('weinglasspruch', 'Weinglas mit Spruch', '🍷 😂', '„Feierabend“ oder „Mamas Saft“ – für das Glas am Abend.', 15, 'drinks humor', 'lustig', '18-99', 'w', 'Weinglas mit Spruch lustig'),
  p('flaschenoeffner', 'Magnetischer Flaschenöffner', '🍺 🧲', 'Öffnen – und die Kronkorken fängt der Magnet.', 12, 'drinks humor', 'praktisch lustig', '18-99', 'm', 'Flaschenöffner magnetisch Wand'),
  p('rumtasting', 'Rum-Tasting-Set', '🥃 🏝️', 'Karibik im Glas – mehrere Sorten zum Vergleichen.', 35, 'drinks', 'edel', '18-99', '', 'Rum Tasting Set'),
  p('likoerset', 'Likör-Probierset', '🍸 🍓', 'Fruchtig, cremig, süß – kleine Flaschen zum Probieren.', 25, 'drinks', 'gemuetlich', '18-99', 'w', 'Likör Probierset Geschenk'),
  p('trinkspiel', 'Trinkspiel für Partys', '🍻 🎲', 'Garantiert ein lustiger Abend – für Volljährige.', 15, 'spiele drinks humor', 'lustig', '18-45', '', 'Trinkspiel Party'),

  // Musik
  p('duschlautsprecher', 'Wasserfester Duschlautsprecher', '🚿 🎵', 'Bluetooth-Box für die Duschkonzerte am Morgen.', 20, 'musik technik humor', 'lustig', '10-99', '', 'Bluetooth Duschlautsprecher wasserdicht', true),
  p('ohrhoerer', 'Kabellose Ohrhörer', '🎧 🎵', 'Bluetooth-In-Ears mit Ladecase – für Musik überall.', 40, 'musik technik sport', 'praktisch', '12-70', '', 'Bluetooth Kopfhörer In Ear'),
  p('vinyl', 'Schallplatten-Reinigungsset', '💿 🧽', 'Pflege für die Plattensammlung – für echte Vinyl-Liebhaber.', 25, 'musik', 'edel', '18-99', '', 'Schallplatten Reinigungsset'),
  p('btbox', 'Mini-Bluetooth-Lautsprecher', '🔊 🎶', 'Klein, laut und mit langer Akkulaufzeit.', 25, 'musik technik', 'praktisch', '10-99', '', 'Bluetooth Lautsprecher klein', true),
  p('karaoke', 'Karaoke-Mikrofon', '🎤 ✨', 'Mit Lautsprecher und Effekten – Bühne frei im Wohnzimmer.', 25, 'musik', 'lustig', '6-60', '', 'Karaoke Mikrofon Bluetooth'),
  p('kalimba', 'Kalimba (Daumenklavier)', '🎶 ✨', 'Zauberhafte Klänge – in wenigen Minuten erste Lieder spielen.', 20, 'musik kreativ', 'gemuetlich', '8-99', '', 'Kalimba'),
  p('ukulele', 'Ukulele-Set für Anfänger', '🎸 🌺', 'Mit Tasche, Stimmgerät und Akkordtabelle zum Loslegen.', 40, 'musik kreativ', 'lustig', '8-99', '', 'Ukulele Anfänger Set'),
  p('mundharmonika', 'Mundharmonika', '🎵 🤠', 'Klein, handlich und für spontane Lagerfeuer-Momente.', 15, 'musik', 'lustig', '8-99', '', 'Mundharmonika Anfänger'),
  p('plattenhalter', 'Schallplatten-Wandhalterung', '💿 🖼️', 'Die Lieblingsplatte wird zum Wandbild.', 15, 'musik wohnen', 'praktisch', '16-99', '', 'Schallplatten Wandhalterung'),
  p('plektrumstanze', 'Plektrum-Stanze', '🎸 ✂️', 'Eigene Plektren aus alten Karten stanzen.', 15, 'musik kreativ', 'lustig', '14-99', '', 'Plektrum Stanze'),
  p('kopfhoererstaender', 'Kopfhörer-Ständer', '🎧 🗄️', 'Ordnung auf dem Schreibtisch – die Kopfhörer immer griffbereit.', 20, 'musik gaming', 'praktisch', '14-99', '', 'Kopfhörer Ständer'),

  // Technik
  p('lichterkette', 'Smarte LED-Lichterkette', '💡 📱', 'Per App steuerbar, zaubert sofort Gemütlichkeit.', 20, 'technik wohnen', 'gemuetlich', '12-99', '', 'LED Lichterkette App'),
  p('powerbank', 'Kompakte Powerbank', '🔋 ⚡', 'Nie wieder leerer Akku – klein genug für jede Tasche.', 20, 'technik reisen', 'praktisch', '12-99', '', 'Powerbank klein', true),
  p('kabeltasche', 'Kabel-Organizer-Tasche', '🔌 👝', 'Ordnung für Ladekabel, Adapter & Kopfhörer.', 12, 'technik reisen', 'praktisch', '16-99', '', 'Kabel Organizer Tasche', true),
  p('sternenprojektor', 'Sternenhimmel-Projektor', '🌌 ✨', 'Verwandelt jedes Zimmer in eine Galaxie.', 25, 'wohnen technik', 'gemuetlich', '4-40', '', 'Sternenhimmel Projektor'),
  p('schluesselfinder', 'Schlüsselfinder', '🔑 📍', 'Nie wieder suchen – das Handy zeigt, wo der Schlüssel liegt.', 25, 'technik', 'praktisch', '16-99', '', 'Schlüsselfinder Bluetooth Tracker', true),
  p('handystativ', 'Handy-Stativ mit Fernbedienung', '📱 🤳', 'Für Gruppenfotos, Videocalls und Reels.', 20, 'technik reisen', 'praktisch', '12-70', '', 'Handy Stativ Selfie Stick Fernbedienung'),
  p('ladestation', '3-in-1-Ladestation', '🔋 📱', 'Handy, Uhr und Kopfhörer laden an einem Ort.', 30, 'technik', 'praktisch', '16-99', '', 'Ladestation 3 in 1 kabellos'),
  p('mondlampe', '3D-Mondlampe', '🌕 💡', 'Der Mond als Nachtlicht – mit Farbwechsel und Fernbedienung.', 20, 'technik wohnen', 'gemuetlich', '6-99', '', 'Mondlampe 3D', true),
  p('smartplug', 'Smarte WLAN-Steckdose', '🔌 📱', 'Lampen und Geräte per App oder Sprache steuern.', 15, 'technik', 'praktisch', '18-99', '', 'WLAN Steckdose smart'),
  p('touchhandschuhe', 'Touchscreen-Handschuhe', '🧤 📱', 'Warme Finger und trotzdem das Handy bedienen.', 12, 'technik outdoor', 'praktisch', '12-99', '', 'Touchscreen Handschuhe {Damen|Herren}', true),
  p('ebookreader', 'E-Book-Reader', '📱 📚', 'Eine ganze Bibliothek in der Handtasche.', 110, 'lesen technik', 'praktisch edel', '12-99', '', 'eBook Reader'),
  p('fitnesstracker', 'Fitness-Tracker', '⌚ 💓', 'Schritte, Puls und Schlaf immer im Blick.', 40, 'sport technik', 'praktisch', '14-99', '', 'Fitness Tracker'),
  p('laptopstaender', 'Laptop-Ständer', '💻 📐', 'Bessere Haltung im Homeoffice – faltbar für unterwegs.', 25, 'technik', 'praktisch', '16-99', '', 'Laptop Ständer höhenverstellbar', true),
  p('fotodrucker', 'Mini-Fotodrucker fürs Handy', '🖨️ 📸', 'Handyfotos sofort ausdrucken – auch als Sticker.', 80, 'technik kreativ', 'edel lustig', '12-99', '', 'Fotodrucker Smartphone'),
  p('lichtwecker', 'Lichtwecker', '⏰ 🌅', 'Weckt sanft mit simuliertem Sonnenaufgang.', 35, 'technik wellness', 'praktisch', '14-99', '', 'Lichtwecker Sonnenaufgang'),
  p('bilderrahmen', 'Digitaler Bilderrahmen', '🖼️ 📶', 'Die Familie schickt Fotos per App – der Rahmen zeigt sie sofort.', 60, 'technik wohnen', 'edel', '30-99', '', 'digitaler Bilderrahmen WLAN'),
  p('magnetlampe', 'LED-Taschenlampe mit Magnet', '🔦 🧲', 'Haftet an Auto, Kühlschrank oder Werkbank – super hell.', 15, 'heimwerken outdoor', 'praktisch', '16-99', '', 'Taschenlampe LED magnetisch'),
  p('ringlicht', 'Ringlicht fürs Handy', '💡 🤳', 'Perfekt ausgeleuchtet für Selfies, Videos und Calls.', 25, 'technik beauty', 'praktisch', '12-35', '', 'Ringlicht Handy Stativ'),

  // Gaming
  p('retrokonsole', 'Retro-Mini-Konsole', '🕹️ 👾', 'Hunderte Klassiker-Spiele in einem kleinen Gerät.', 60, 'gaming technik', 'lustig', '10-60', '', 'Retro Konsole Mini'),
  p('mauspad', 'XXL-Gaming-Mauspad', '🖱️ 🌈', 'Riesige Unterlage mit LED-Rand für das Setup.', 18, 'gaming', 'praktisch', '10-50', '', 'Gaming Mauspad XXL RGB'),
  p('controllerstand', 'Controller-Ständer', '🎮 🗄️', 'Ordnung und Stil für die Gaming-Ecke.', 15, 'gaming', 'praktisch', '10-50', '', 'Controller Halterung Ständer'),
  p('gamertasse', 'Gamer-Tasse', '☕ 🎮', 'Mit Controller-Henkel oder Spruch – Koffein fürs nächste Level.', 12, 'gaming humor', 'lustig', '12-50', '', 'Gamer Tasse lustig'),
  p('ledleiste', 'RGB-LED-Leiste', '🌈 💡', 'Taucht Schreibtisch oder Fernseher in Gaming-Licht.', 25, 'gaming technik wohnen', 'lustig', '10-40', '', 'RGB LED Leiste Gaming'),
  p('pixellampe', 'Pixel-Icon-Lampe', '👾 💡', 'Retro-Deko fürs Zimmer – leuchtet wie im Spiel.', 20, 'gaming wohnen', 'lustig', '8-45', '', 'Pixel Lampe Gaming'),
  p('gamersocken', 'Gamer-Socken „Nicht stören“', '🧦 🎮', '„Pause geht nicht, ich spiele online“ – jetzt auch an den Füßen.', 12, 'gaming humor', 'lustig', '10-50', '', 'Gamer Socken lustig'),
  p('headset', 'Gaming-Headset', '🎧 🎮', 'Klarer Sound und Mikrofon für Teamplay.', 40, 'gaming technik', 'praktisch', '10-50', '', 'Gaming Headset'),
  p('controllerlader', 'Controller-Ladestation', '🎮 🔋', 'Nie wieder mit leerem Controller ins Match.', 20, 'gaming', 'praktisch', '10-50', '', 'Controller Ladestation'),

  // Brett- & Rätselspiele
  p('brettspiel', 'Kooperatives Brettspiel', '🎲 🤝', 'Gemeinsam statt gegeneinander – ideal für Spieleabende.', 30, 'spiele', 'lustig', '10-99', '', 'kooperatives Brettspiel Erwachsene', true),
  p('partyspiel', 'Party-Kartenspiel', '🃏 🎉', 'Schnell erklärt, sofort Lacher – passt in jede Tasche.', 12, 'spiele humor', 'lustig', '14-99', '', 'Partyspiel Kartenspiel', true),
  p('escape', 'Escape-Room-Spiel', '🔐 🗝️', 'Rätseln, kombinieren, entkommen – am Küchentisch.', 12, 'spiele', 'lustig', '10-99', '', 'Exit Spiel Escape Room', true),
  p('puzzle3d', '3D-Holzpuzzle', '🧩 ⚙️', 'Mechanische Modelle zum Selberbauen – fürs Regal.', 25, 'spiele kreativ', 'gemuetlich edel', '10-99', '', '3D Holzpuzzle mechanisch'),
  p('puzzle1000', '1000-Teile-Puzzle', '🧩 🖼️', 'Entspannung pur für lange Winterabende.', 12, 'spiele', 'gemuetlich', '14-99', '', 'Puzzle 1000 Teile', true),
  p('krimidinner', 'Krimidinner-Spiel', '🕵️ 🍽️', 'Wer war’s? Ein Abend voller Rollen, Rätsel und gutem Essen.', 25, 'spiele', 'lustig', '16-99', '', 'Krimidinner Spiel'),
  p('knobelbox', 'Knobelbox mit Geheimfach', '📦 🧠', 'Erst rätseln, dann öffnen – perfekt, um Geld zu verschenken.', 15, 'spiele', 'edel', '10-99', '', 'Knobelbox Geheimfach', true),
  p('reiseschach', 'Magnetisches Reiseschach', '♟️ 🧲', 'Klappbrett für Zug, Café und Urlaub.', 15, 'spiele reisen', 'praktisch', '8-99', '', 'Reiseschach magnetisch'),
  p('shutthebox', 'Würfelspiel „Shut the Box“', '🎲 🔢', 'Klassiker aus Holz – schnell gelernt, lange gespielt.', 15, 'spiele', 'gemuetlich', '6-99', '', 'Shut the Box Würfelspiel', true),
  p('quizspiel', 'Quizspiel für Erwachsene', '❓ 🧠', 'Wer weiß mehr? Hunderte Fragen für Spieleabende.', 20, 'spiele', 'lustig', '12-99', '', 'Quizspiel Erwachsene', true),
  p('zauberwuerfel', 'Speedcube (Zauberwürfel)', '🧊 🌈', 'Leichtgängig und schnell – der Klassiker für Tüftler.', 12, 'spiele', 'lustig', '8-60', '', 'Speedcube Zauberwürfel'),
  p('spieldesjahres', 'Spiel des Jahres', '🏆 🎲', 'Ausgezeichnete Familienspiele – eine sichere Wahl.', 25, 'spiele', 'lustig', '8-99', '', 'Spiel des Jahres', true),
  p('tischkicker', 'Mini-Tischkicker', '⚽ 🥅', 'Kicker-Duelle auf dem Schreibtisch.', 25, 'spiele sport', 'lustig', '6-99', '', 'Mini Tischkicker'),
  p('magnetdart', 'Magnet-Dartscheibe', '🎯 🧲', 'Darts ohne Spitzen – sicher fürs Büro und Kinderzimmer.', 25, 'spiele sport', 'lustig', '6-99', '', 'Magnet Dartscheibe'),
  p('kubb', 'Wikingerschach (Kubb)', '👑 🌳', 'Das Wurfspiel für Garten, Park und Strand.', 25, 'spiele outdoor', 'lustig', '6-99', '', 'Wikingerschach Kubb'),
  p('kreuzwort', 'Kreuzworträtsel im Großdruck', '✏️ 🧩', 'Gut lesbar und viele Stunden Rätselspaß.', 8, 'spiele lesen', 'gemuetlich', '50-99', '', 'Kreuzworträtsel Buch Großdruck', true),

  // Lesen
  p('leselampe', 'Klemm-Leselampe', '📖 💡', 'Warmes Licht für Bücherwürmer – akkubetrieben.', 12, 'lesen', 'praktisch', '8-99', '', 'Leselampe Buch Klemme', true),
  p('lesetagebuch', 'Lesetagebuch', '📔 ✍️', 'Für alle gelesenen Bücher, Lieblingszitate und Wunschlisten.', 12, 'lesen', 'gemuetlich', '12-99', '', 'Lesetagebuch'),
  p('krimiraetsel', 'Krimi-Rätselbuch', '🕵️ 🔎', 'Fälle lösen wie Sherlock – Spannung zum Mitdenken.', 12, 'lesen spiele', 'gemuetlich', '12-99', '', 'Krimi Rätselbuch'),
  p('lesekissen', 'Lesekissen mit Armlehnen', '📚 🛋️', 'Bequem lesen im Bett – mit Getränkehalter und Tasche.', 35, 'lesen wohnen', 'gemuetlich', '12-99', '', 'Lesekissen mit Armlehnen'),
  p('buchstuetze', 'Lustige Buchstützen', '📚 🦸', 'Halten das Bücherregal zusammen – mit Augenzwinkern.', 20, 'lesen wohnen', 'lustig', '12-99', '', 'Buchstützen lustig'),
  p('lesezeichen', 'Magnetische Lesezeichen', '🔖 🧲', 'Rutschen nicht heraus – im Set mit schönen Motiven.', 8, 'lesen', 'praktisch', '8-99', '', 'Magnetische Lesezeichen', true),
  p('buchhuelle', 'Gepolsterte Buchhülle', '📖 🧵', 'Schützt das Buch in der Tasche – mit Platz für einen Stift.', 15, 'lesen', 'gemuetlich', '14-99', 'w', 'Buchhülle Stoff gepolstert'),
  p('bestseller', 'Aktueller Bestseller-Roman', '📕 ⭐', 'Die Romane, über die gerade alle sprechen.', 15, 'lesen', 'gemuetlich', '16-99', '', 'Spiegel Bestseller Roman'),
  p('rubbelbuecher', 'Rubbelposter „100 Bücher“', '📚 ✅', 'Die Klassiker-Bucket-List zum Freirubbeln.', 18, 'lesen wohnen', 'lustig', '14-99', '', 'Rubbelposter 100 Bücher'),
  p('leselupe', 'Leselupe mit Licht', '🔍 💡', 'Kleine Schrift wieder mühelos lesen.', 15, 'lesen', 'praktisch', '55-99', '', 'Leselupe mit Licht'),
  p('erzaehlmal', 'Erinnerungsbuch „Erzähl mal“', '📖 💛', 'Fragen zum Ausfüllen – ein Schatz für die ganze Familie.', 15, 'lesen kreativ', 'gemuetlich', '55-99', '', 'Erzähl mal Buch {Oma|Opa}'),
  p('unnuetzeswissen', 'Buch „Unnützes Wissen“', '📕 🤓', 'Kuriose Fakten für die nächste Kaffeepause.', 12, 'lesen humor', 'lustig', '12-99', '', 'Unnützes Wissen Buch', true),

  // Filme & Serien
  p('popcorn', 'Popcornmaschine', '🍿 🎬', 'Kinoabend zu Hause – frisch und ohne Öl.', 35, 'film kochen', 'lustig gemuetlich', '6-99', '', 'Popcornmaschine Heißluft'),
  p('filmposter', 'Rubbelposter „100 Filme“', '🎬 🏆', 'Die Kultfilme-Bucket-List zum Freirubbeln.', 18, 'film wohnen', 'lustig', '14-99', '', 'Rubbelposter 100 Filme'),
  p('minibeamer', 'Mini-Beamer', '📽️ 🍿', 'Großes Kino an der Schlafzimmerdecke.', 80, 'film technik', 'edel', '12-99', '', 'Mini Beamer'),
  p('kinobox', 'Kino-Leuchtkasten mit Buchstaben', '🎞️ 💡', 'Eigene Sprüche wie über dem Kinoeingang.', 20, 'film wohnen', 'lustig', '12-99', '', 'Lightbox Buchstaben Kino'),
  p('filmquiz', 'Film-Quizspiel', '🎬 ❓', 'Zitate, Szenen, Schauspieler – wer erkennt den Film?', 15, 'film spiele', 'lustig', '12-99', '', 'Film Quiz Spiel'),
  p('popcornschalen', 'Popcorn-Schalen im Retro-Look', '🍿 🥣', 'Rot-weiß gestreift wie im Kino.', 12, 'film', 'gemuetlich', '6-99', '', 'Popcornschalen Retro', true),
  p('hoodiedecke', 'Hoodie-Decke', '🧥 🛋️', 'Riesiger Kuschelpulli für den Serienmarathon.', 35, 'film wellness', 'gemuetlich', '10-99', '', 'Hoodie Decke oversized'),

  // Reisen
  p('rubbelkarte', 'Rubbel-Weltkarte', '🗺️ 📍', 'Bereiste Länder freirubbeln – und neue Ziele planen.', 20, 'reisen wohnen', 'gemuetlich edel', '12-99', '', 'Rubbel Weltkarte'),
  p('reisekissen', 'Memory-Foam-Reisekissen', '✈️ 😴', 'Endlich entspannt schlafen in Zug und Flugzeug.', 20, 'reisen', 'praktisch', '12-99', '', 'Reisekissen Memory Foam'),
  p('packwuerfel', 'Packwürfel-Set', '🧳 📦', 'Koffer packen wie ein Profi – alles hat seinen Platz.', 20, 'reisen', 'praktisch', '14-99', '', 'Packwürfel Set'),
  p('kofferwaage', 'Digitale Kofferwaage', '🧳 ⚖️', 'Schluss mit Übergepäck-Überraschungen am Schalter.', 10, 'reisen', 'praktisch', '18-99', '', 'Kofferwaage digital', true),
  p('reiseadapter', 'Universal-Reiseadapter', '🔌 🌍', 'Ein Stecker für über 150 Länder – mit USB-Anschlüssen.', 20, 'reisen technik', 'praktisch', '16-99', '', 'Reiseadapter weltweit USB', true),
  p('kulturbeutel', 'Kulturbeutel zum Aufhängen', '🧴 🧳', 'Alles im Blick im Hotelbad – mit Haken zum Aufhängen.', 18, 'reisen', 'praktisch', '14-99', '', 'Kulturbeutel zum Aufhängen {Damen|Herren}'),
  p('reisetagebuch', 'Reisetagebuch', '📔 ✈️', 'Erlebnisse, Tickets und Fotos an einem Ort sammeln.', 15, 'reisen kreativ', 'gemuetlich', '12-99', '', 'Reisetagebuch zum Ausfüllen'),
  p('schlafmaske', 'Seidige Schlafmaske', '😴 🌙', 'Dunkelheit auf Knopfdruck – für Flugzeug und Mittagsschlaf.', 10, 'reisen wellness', 'gemuetlich', '14-99', '', 'Schlafmaske Seide', true),
  p('bucketlist', 'Bucket-List-Reisebuch', '🌍 ✅', 'Traumziele zum Abhaken und Inspiration für die nächste Reise.', 20, 'reisen lesen', 'edel', '16-99', '', 'Bucket List Reisen Buch'),
  p('kofferanhaenger', 'Lustige Kofferanhänger', '🏷️ 🧳', 'Der eigene Koffer fällt am Gepäckband sofort auf.', 8, 'reisen humor', 'lustig', '14-99', '', 'Kofferanhänger lustig', true),
  p('bauchtasche', 'Bauchtasche', '👝 ✨', 'Handy, Schlüssel, Geldbörse – Hände frei.', 20, 'reisen', 'praktisch', '12-45', '', 'Bauchtasche {Damen|Herren}'),

  // Sport & Fitness
  p('yogamatte', 'Yogamatte', '🧘 🌿', 'Rutschfest und gelenkschonend – für Yoga und Workouts.', 30, 'sport wellness', 'praktisch', '14-99', '', 'Yogamatte rutschfest'),
  p('faszienrolle', 'Faszienrolle', '💪 🌀', 'Lockert verspannte Muskeln nach dem Training.', 20, 'sport', 'praktisch', '14-99', '', 'Faszienrolle Set'),
  p('trinkflasche', 'Trinkflasche mit Zeitmarkierung', '💧 ⏱️', 'Motiviert zum Trinken – mit Uhrzeiten auf der Flasche.', 18, 'sport', 'praktisch', '10-99', '', 'Trinkflasche Zeitmarkierung', true),
  p('springseil', 'Springseil mit Zähler', '🤸 🔢', 'Zählt Sprünge und Kalorien – Fitness für überall.', 12, 'sport', 'lustig praktisch', '8-60', '', 'Springseil mit Zähler'),
  p('bueroBasketball', 'Mini-Basketball fürs Büro', '🏀 🗑️', 'Korb an die Tür, Papierkugeln bereit – Pausenspaß!', 12, 'sport humor', 'lustig', '6-99', '', 'Mini Basketballkorb Büro', true),
  p('fitnessbaender', 'Fitnessbänder-Set', '💪 🎀', 'Training für zu Hause und unterwegs – in fünf Stärken.', 15, 'sport', 'praktisch', '14-99', '', 'Fitnessbänder Set'),
  p('massagepistole', 'Massagepistole', '💆 ⚡', 'Tiefenmassage für Sportler und verspannte Schultern.', 50, 'sport wellness', 'edel', '18-99', '', 'Massagepistole'),
  p('laufguertel', 'Laufgürtel fürs Handy', '🏃 📱', 'Handy und Schlüssel sicher verstaut beim Joggen.', 12, 'sport', 'praktisch', '14-99', '', 'Laufgürtel Handy'),
  p('igelball', 'Massage-Igelball-Set', '🦔 💆', 'Kleine Massage für Füße, Rücken und Hände.', 10, 'sport wellness', 'praktisch', '10-99', '', 'Igelball Massage Set', true),
  p('kicktrainer', 'Fußball-Kick-Trainer', '⚽ 🎯', 'Ball am Band – Technik üben ohne ständiges Hinterherlaufen.', 15, 'sport', 'lustig', '5-16', '', 'Fußball Kick Trainer'),
  p('sporthandtuch', 'Mikrofaser-Sporthandtuch', '🏋️ 🧺', 'Leicht, saugstark und schnell trocken.', 15, 'sport reisen', 'praktisch', '12-99', '', 'Mikrofaser Handtuch Sport', true),
  p('klimmzug', 'Klimmzugstange für die Tür', '💪 🚪', 'Krafttraining ohne Fitnessstudio – ganz ohne Bohren.', 30, 'sport', 'praktisch', '16-60', 'm', 'Klimmzugstange Tür ohne Bohren'),
  p('jonglierbaelle', 'Jonglierbälle', '🤹 🔴', 'Neues Hobby für die Mittagspause – mit Anleitung.', 12, 'sport humor', 'lustig', '8-99', '', 'Jonglierbälle Set', true),

  // Outdoor
  p('stirnlampe', 'LED-Stirnlampe', '🔦 🏔️', 'Hell, leicht und wiederaufladbar – für Abenteuer im Dunkeln.', 20, 'outdoor sport', 'praktisch', '10-99', '', 'Stirnlampe LED wiederaufladbar'),
  p('multitool', 'Multitool', '🛠️ ⛺', 'Zange, Messer, Schraubendreher – alles in einem.', 35, 'outdoor heimwerken', 'praktisch', '18-99', 'm', 'Multitool Taschenwerkzeug'),
  p('picknickdecke', 'Wasserdichte Picknickdecke', '🧺 🌳', 'Für Park, Festival und Strand – kompakt faltbar.', 25, 'outdoor', 'gemuetlich', '12-99', '', 'Picknickdecke wasserdicht'),
  p('haengematte', 'Reise-Hängematte', '🌴 ⛺', 'Leicht, schnell aufgehängt und herrlich entspannend.', 25, 'outdoor reisen', 'gemuetlich', '12-70', '', 'Hängematte Outdoor leicht'),
  p('handwaermer', 'Wiederverwendbare Handwärmer', '🧤 🔥', 'Knicken, warm halten, wieder aufladen – für kalte Tage.', 10, 'outdoor wellness', 'praktisch', '10-99', '', 'Handwärmer wiederverwendbar', true),
  p('feuerstahl', 'Feuerstahl-Set', '🔥 ⛺', 'Feuer machen wie ein Abenteurer – auch bei Nässe.', 12, 'outdoor', 'praktisch', '16-99', 'm', 'Feuerstahl Set'),
  p('survivalarmband', 'Survival-Armband', '🧭 ⛺', 'Paracord, Kompass und Pfeife – Notfallhelfer am Handgelenk.', 10, 'outdoor', 'praktisch', '12-99', 'm', 'Survival Armband Paracord'),
  p('campinglaterne', 'LED-Campinglaterne', '🏮 ⛺', 'Gemütliches Licht im Zelt, auf dem Balkon oder beim Stromausfall.', 20, 'outdoor', 'praktisch', '10-99', '', 'Campinglaterne LED'),
  p('fernglas', 'Kompaktes Fernglas', '🔭 🐦', 'Für Wanderungen, Vogelbeobachtung und Konzerte.', 35, 'outdoor tiere', 'praktisch', '10-99', '', 'Fernglas kompakt'),
  p('schlauchschal', 'Fleece-Schlauchschal', '🧣 ❄️', 'Warm am Hals beim Wandern, Radeln und Skifahren.', 12, 'outdoor sport', 'praktisch', '10-99', '', 'Schlauchschal Fleece', true),
  p('thermoskanne', 'Edelstahl-Thermoskanne', '☕ 🏔️', 'Heißer Tee auf dem Gipfel – hält stundenlang warm.', 25, 'outdoor kaffee', 'praktisch', '14-99', '', 'Thermoskanne Edelstahl'),
  p('poporutscher', 'Poporutscher', '🛷 ❄️', 'Schnell den Schneehügel hinunter – passt in jeden Rucksack.', 12, 'outdoor sport', 'lustig', '3-14', '', 'Poporutscher Schnee'),

  // Pflanzen & Garten
  p('samenbomben', 'Samenbomben', '🌼 💣', 'Werfen, warten, Blumenwiese genießen.', 10, 'garten humor', 'lustig', '4-99', '', 'Samenbomben'),
  p('pflanzensprueher', 'Messing-Pflanzensprüher', '🌿 💦', 'Schick und praktisch für alle Pflanzeneltern.', 12, 'garten wohnen', 'edel', '14-99', '', 'Pflanzensprüher Messing'),
  p('bonsai', 'Bonsai-Anzuchtset', '🌳 🌱', 'Den eigenen Mini-Baum aus Samen ziehen.', 20, 'garten', 'gemuetlich', '12-99', '', 'Bonsai Anzuchtset'),
  p('pilzzucht', 'Pilzzucht-Set', '🍄 🌱', 'In zwei Wochen Austernpilze aus der eigenen Küche.', 20, 'garten kochen', 'lustig', '12-99', '', 'Pilzzucht Set'),
  p('chilizucht', 'Chili-Anzuchtset', '🌶️ 🌱', 'Scharfe Sorten selbst ziehen – von mild bis extrem.', 18, 'garten kochen', 'lustig', '12-99', 'm', 'Chili Anzuchtset'),
  p('vogelhaus', 'Vogelfutterhaus', '🐦 🏠', 'Wintergäste am Fenster beobachten – zum Hinstellen oder Aufhängen.', 25, 'garten tiere', 'gemuetlich', '6-99', '', 'Vogelfutterhaus', true),
  p('insektenhotel', 'Insektenhotel', '🐝 🏠', 'Ein Zuhause für Wildbienen und Marienkäfer.', 20, 'garten tiere', 'gemuetlich', '6-99', '', 'Insektenhotel'),
  p('gartenhandschuhe', 'Gartenhandschuhe mit Krallen', '🧤 🌿', 'Graben ohne Schaufel – halb Werkzeug, halb Gag.', 10, 'garten humor', 'lustig praktisch', '18-99', '', 'Gartenhandschuhe Krallen', true),
  p('pflanzenlampe', 'Pflanzenlampe', '💡 🌿', 'Damit Kräuter und Zimmerpflanzen auch im Winter wachsen.', 25, 'garten technik', 'praktisch', '16-99', '', 'Pflanzenlampe LED'),
  p('kakteen', 'Mini-Kakteen-Set', '🌵 ☀️', 'Pflegeleichtes Grün für Schreibtisch und Fensterbank.', 15, 'garten wohnen', 'gemuetlich', '10-99', '', 'Kakteen Set Mini', true),
  p('flaschengarten', 'Flaschengarten-Set', '🌿 🌍', 'Ein kleines Ökosystem im Glas – fast ohne Pflege.', 30, 'garten kreativ', 'edel', '12-99', '', 'Flaschengarten Set'),
  p('blumentopfgesicht', 'Blumentopf mit Gesicht', '🌱 😊', 'Die Pflanze wird zur Frisur – ein Lächeln für jedes Fenster.', 15, 'garten wohnen humor', 'lustig', '12-99', '', 'Blumentopf Gesicht lustig', true),

  // Haustiere
  p('katzenspielzeug', 'Interaktives Katzenspielzeug', '🐱 🧶', 'Beschäftigung für Stubentiger, wenn niemand Zeit hat.', 15, 'tiere', 'lustig', '10-99', '', 'Katzenspielzeug interaktiv'),
  p('hundespielzeug', 'Intelligenzspielzeug für Hunde', '🐶 🧠', 'Leckerli suchen hält schlau und beschäftigt.', 15, 'tiere', 'praktisch', '10-99', '', 'Intelligenzspielzeug Hund'),
  p('hundekekse', 'Hundekeks-Backset', '🐶 🍪', 'Leckerlis selbst backen – mit Knochen-Ausstechern.', 15, 'tiere kochen', 'gemuetlich', '12-99', '', 'Hundekekse backen Set'),
  p('katzentasse', 'Katzen-Tasse', '☕ 🐱', 'Für alle, deren Katze eigentlich das Sagen hat.', 12, 'tiere kaffee', 'lustig', '10-99', 'w', 'Katzen Tasse lustig'),
  p('tiersocken', 'Socken mit Hunde- oder Katzenmotiv', '🧦 🐾', 'Für Tierfreunde mit Sinn für Humor.', 12, 'tiere humor', 'lustig', '10-99', '', 'Socken Hund Katze Motiv {Damen|Herren}', true),
  p('katzenliege', 'Fensterliege für Katzen', '🐱 ☀️', 'Der Logenplatz mit Aussicht – hält mit Saugnäpfen.', 25, 'tiere', 'gemuetlich', '12-99', '', 'Katzen Fensterliege'),
  p('pfotenreiniger', 'Pfotenreiniger', '🐾 🧼', 'Nach dem Matsch-Spaziergang saubere Pfoten in Sekunden.', 15, 'tiere', 'praktisch', '14-99', '', 'Pfotenreiniger Hund'),
  p('leckerlibeutel', 'Leckerli-Beutel für Gassi', '🐶 👝', 'Leckerlis, Kotbeutel und Schlüssel immer dabei.', 12, 'tiere outdoor', 'praktisch', '12-99', '', 'Leckerlibeutel Hund'),

  // Kreativ & DIY
  p('malennachzahlen', 'Malen nach Zahlen für Erwachsene', '🎨 🖌️', 'Wunderschöne Bilder – ganz ohne Talent.', 20, 'kreativ', 'gemuetlich', '12-99', '', 'Malen nach Zahlen Erwachsene'),
  p('kalligrafie', 'Handlettering-Starterset', '🖋️ ✨', 'Schöne Schrift lernen – mit Stiften und Übungsheft.', 20, 'kreativ', 'edel', '12-99', '', 'Handlettering Set Anfänger'),
  p('haekelset', 'Häkelset Amigurumi', '🧶 🐰', 'Süße Häkeltiere selbst machen – mit Anleitung.', 20, 'kreativ', 'gemuetlich', '12-99', '', 'Häkelset Anfänger Amigurumi'),
  p('sofortbild', 'Sofortbildkamera', '📸 ✨', 'Erinnerungen zum Anfassen – sofort ausgedruckt.', 70, 'kreativ technik', 'lustig edel', '10-70', '', 'Sofortbildkamera'),
  p('fotoalbum', 'Fotoalbum zum Gestalten', '📷 📒', 'Leinenalbum für die schönsten gemeinsamen Momente.', 20, 'kreativ', 'gemuetlich edel', '14-99', '', 'Fotoalbum zum Selbstgestalten', true),
  p('diamondpainting', 'Diamond-Painting-Set', '💎 🎨', 'Glitzernde Bilder – Steinchen für Steinchen.', 15, 'kreativ', 'gemuetlich', '10-99', 'w', 'Diamond Painting Set'),
  p('stickset', 'Stickset für Anfänger', '🧵 🌸', 'Moderne Motive mit Rahmen, Garn und Anleitung.', 15, 'kreativ', 'gemuetlich', '12-99', 'w', 'Stickset Anfänger modern'),
  p('kerzengiessen', 'Kerzen-Gießset', '🕯️ 🎨', 'Eigene Duftkerzen gießen – mit Wachs, Dochten und Düften.', 25, 'kreativ wohnen', 'gemuetlich', '12-99', '', 'Kerzen selber machen Set'),
  p('seifenset', 'Seifen-Selbermach-Set', '🧼 🌸', 'Bunte Seifen mit eigenen Düften herstellen.', 20, 'kreativ wellness', 'gemuetlich', '8-99', '', 'Seife selber machen Set'),
  p('aquarell', 'Aquarell-Set', '🎨 💧', 'Farbkasten, Pinsel und Papier für erste Kunstwerke.', 20, 'kreativ', 'edel', '10-99', '', 'Aquarellfarben Set Anfänger'),
  p('zeichenset', 'Zeichenset mit Skizzenbuch', '✏️ 📓', 'Bleistifte, Kohle und Skizzenbuch zum Losmalen.', 15, 'kreativ', 'praktisch', '8-99', '', 'Zeichenset Skizzenbuch'),
  p('brandmalkolben', 'Brandmalkolben-Set', '🔥 ✏️', 'Muster und Schriftzüge in Holz brennen.', 25, 'kreativ heimwerken', 'edel', '14-99', '', 'Brandmalkolben Set'),
  p('legoblumen', 'Klemmbaustein-Blumenstrauß', '💐 🧱', 'Blumen, die nie verwelken – zum Bauen und Hinstellen.', 45, 'kreativ wohnen', 'edel', '12-99', '', 'LEGO Botanicals Blumen'),
  p('legomodell', 'Klemmbaustein-Modell für Erwachsene', '🧱 🏎️', 'Detailreiche Modelle für entspannte Bauabende.', 35, 'kreativ technik', 'edel', '14-99', 'm', 'Klemmbausteine Erwachsene Modell'),
  p('origami', 'Origami-Set', '🦢 📄', 'Kraniche, Sterne und Tiere falten – mit Anleitung.', 10, 'kreativ', 'gemuetlich', '8-99', '', 'Origami Set Papier Anleitung', true),
  p('malbuch', 'Malbuch für Erwachsene', '🖍️ 🌸', 'Ausmalen gegen Stress – mit wunderschönen Motiven.', 10, 'kreativ wellness', 'gemuetlich', '14-99', '', 'Malbuch Erwachsene', true),

  // Für Kinder
  p('experimentierkasten', 'Experimentierkasten', '🔬 🧪', 'Spannende Experimente für kleine Forscher.', 25, 'kreativ technik', 'lustig', '6-12', '', 'Experimentierkasten Kinder'),
  p('legokinder', 'Bausteine-Set für Kinder', '🧱 🧒', 'Bauen, spielen, umbauen – stundenlanger Spaß.', 20, 'kreativ spiele', 'lustig', '5-12', '', 'LEGO Set Kinder'),
  p('schmuckbasteln', 'Schmuck-Bastelset', '📿 ✨', 'Armbänder und Ketten selbst gestalten.', 15, 'kreativ', 'gemuetlich', '6-16', 'w', 'Schmuck basteln Set Mädchen'),
  p('slimeset', 'Slime-Set', '🟢 🧪', 'Glitzer, Farben, Schleim – Experimentierspaß für Kinder.', 15, 'kreativ', 'lustig', '5-12', '', 'Slime Set Kinder'),
  p('dinoset', 'Dino-Ausgrabungsset', '🦖 ⛏️', 'Wie echte Forscher Skelette freilegen.', 15, 'kreativ', 'lustig', '5-12', '', 'Dino Ausgrabungsset'),
  p('freundebuch', 'Freundebuch', '📒 🧒', 'Für Klassenkameraden, Freunde und Erinnerungen.', 10, 'kreativ', 'gemuetlich', '5-12', '', 'Freundebuch Schule'),
  p('detektivset', 'Detektiv-Set', '🕵️ 🔍', 'Lupe, Geheimstift und Fingerabdruck-Pulver.', 12, 'kreativ spiele', 'lustig', '6-12', '', 'Detektiv Set Kinder'),
  p('magnetbausteine', 'Magnetische Bausteine', '🧲 🏰', 'Bunte Türme und Burgen, die zusammenhalten.', 30, 'spiele kreativ', 'lustig', '3-10', '', 'Magnetische Bausteine'),
  p('kinderkamera', 'Kinderkamera', '📷 🧒', 'Robust, einfach und mit lustigen Fotofiltern.', 35, 'technik kreativ', 'lustig', '5-12', '', 'Kinderkamera'),
  p('walkietalkie', 'Walkie-Talkies für Kinder', '📻 🧒', 'Geheime Missionen im Garten und Treppenhaus.', 25, 'technik outdoor', 'lustig', '5-12', '', 'Walkie Talkie Kinder'),
  p('projektorlampe', 'Projektor-Taschenlampe', '🔦 🦕', 'Projiziert Tiere und Geschichten an die Wand.', 12, 'technik', 'lustig', '3-8', '', 'Taschenlampe Projektor Kinder'),
  p('hoerfigur', 'Hörfigur für die Toniebox', '🎧 🧸', 'Neue Hörspiele und Lieder zum Aufstellen.', 15, 'musik', 'gemuetlich', '3-8', '', 'Tonie Figuren'),
  p('kinderspiel', 'Kinderspiel des Jahres', '🏆 🧒', 'Ausgezeichnete Spiele für kleine Mitspieler.', 25, 'spiele', 'lustig', '4-10', '', 'Kinderspiel des Jahres'),
  p('kuscheltier', 'Kuscheltier', '🧸 💛', 'Weich, knuddelig und immer zum Trösten da.', 15, 'wohnen', 'gemuetlich', '1-8', '', 'Kuscheltier'),
  p('nachtlicht', 'Nachtlicht für Kinder', '🌙 🦄', 'Sanftes Licht gegen Monster unter dem Bett.', 15, 'wohnen', 'gemuetlich', '2-10', '', 'Nachtlicht Kinder'),

  // Heimwerken & Auto
  p('werkzeugset', 'Kompaktes Werkzeugset', '🧰 🔧', 'Die Grundausstattung für die erste eigene Wohnung.', 30, 'heimwerken', 'praktisch', '18-99', '', 'Werkzeugset Haushalt klein'),
  p('akkuschrauber', 'Mini-Akkuschrauber', '🔧 ⚡', 'Möbel aufbauen ohne Muskelkater.', 30, 'heimwerken technik', 'praktisch', '18-99', '', 'Akkuschrauber klein'),
  p('eiskratzer', 'Eiskratzer mit Handschuh', '🚗 ❄️', 'Warme Finger beim Scheibenkratzen – der Winter-Klassiker.', 10, 'heimwerken', 'praktisch', '18-99', '', 'Eiskratzer mit Handschuh', true),
  p('autoorganizer', 'Auto-Rücksitz-Organizer', '🚗 🎒', 'Ordnung im Auto – mit Tablet-Halter für die Rückbank.', 15, 'heimwerken reisen', 'praktisch', '18-99', '', 'Auto Organizer Rücksitz'),
  p('magnetarmband', 'Magnetarmband für Schrauben', '🧲 🔩', 'Schrauben und Bits immer griffbereit am Handgelenk.', 12, 'heimwerken', 'praktisch lustig', '18-99', 'm', 'Magnetarmband Werkzeug'),
  p('laserentfernung', 'Laser-Entfernungsmesser', '📏 🔴', 'Räume vermessen per Knopfdruck – präzise und schnell.', 30, 'heimwerken technik', 'praktisch', '18-99', 'm', 'Laser Entfernungsmesser'),
  p('bitset', 'Bit-Set im Koffer', '🔧 🧰', 'Für jede Schraube der passende Aufsatz.', 20, 'heimwerken', 'praktisch', '18-99', 'm', 'Bit Set Koffer'),
  p('handyhalterung', 'Auto-Handyhalterung', '🚗 📱', 'Navi immer im Blick – sicher an Lüftung oder Scheibe.', 15, 'heimwerken technik', 'praktisch', '18-99', '', 'Handyhalterung Auto', true),
  p('starthilfe', 'Starthilfe-Powerbank', '🚗 🔋', 'Leere Autobatterie? In Sekunden wieder startklar.', 50, 'heimwerken technik', 'praktisch', '18-99', 'm', 'Starthilfe Powerbank'),
  p('autopflege', 'Autopflege-Set', '🚗 ✨', 'Alles, damit der Wagen wieder glänzt.', 25, 'heimwerken', 'praktisch', '18-99', 'm', 'Autopflege Set Geschenk'),
  p('wackeldackel', 'Wackeldackel', '🐕 🚗', 'Kult auf der Hutablage – nickt zu jeder Kurve.', 12, 'heimwerken humor', 'lustig', '18-99', '', 'Wackeldackel'),

  // Wellness
  p('socken', 'Kuschelsocken', '🧦 ❄️', 'Flauschig warm – das Wichtelgeschenk, das immer passt.', 10, 'wellness', 'gemuetlich', '3-99', '', 'Kuschelsocken {Damen|Herren}', true),
  p('aermeldecke', 'Kuscheldecke mit Ärmeln', '🛋️ 📺', 'Warm eingepackt und trotzdem Hände frei für die Fernbedienung.', 25, 'wellness wohnen film', 'gemuetlich lustig', '10-99', '', 'Kuscheldecke mit Ärmeln', true),
  p('waermflasche', 'Wärmflasche mit Strickbezug', '🧶 ♨️', 'Der Klassiker gegen kalte Füße.', 12, 'wellness', 'gemuetlich', '4-99', '', 'Wärmflasche Strickbezug', true),
  p('duftkerzen', 'Duftkerzen-Set', '🕯️ 🌸', 'Wohlige Düfte für entspannte Abende.', 20, 'wellness wohnen', 'gemuetlich', '14-99', '', 'Duftkerzen Geschenkset', true),
  p('massagekissen', 'Shiatsu-Massagekissen', '💆 🔥', 'Wärmende Nackenmassage auf Knopfdruck.', 50, 'wellness', 'edel', '25-99', '', 'Shiatsu Massagekissen'),
  p('badebomben', 'Badebomben-Set', '🛁 ✨', 'Sprudelnde Farben und Düfte für die Badewanne.', 12, 'wellness beauty', 'gemuetlich', '6-99', 'w', 'Badebomben Set Geschenk'),
  p('kirschkernkissen', 'Kirschkernkissen', '🍒 ♨️', 'Kurz in die Mikrowelle – wohlige Wärme für Nacken und Bauch.', 15, 'wellness', 'gemuetlich', '6-99', '', 'Kirschkernkissen', true),
  p('diffuser', 'Aroma-Diffuser', '🌫️ 🌿', 'Feiner Duftnebel mit sanftem Licht.', 25, 'wellness wohnen', 'gemuetlich', '16-99', '', 'Aroma Diffuser'),
  p('akupressur', 'Akupressurmatte', '🧘 🌸', 'Tiefe Entspannung für Rücken und Nacken.', 30, 'wellness sport', 'praktisch', '18-99', '', 'Akupressurmatte Set'),
  p('bademantel', 'Flauschiger Bademantel', '🧖 ☁️', 'Wie im Spa – kuschelig nach Dusche und Sauna.', 40, 'wellness', 'gemuetlich', '14-99', '', 'Bademantel flauschig {Damen|Herren}'),
  p('hausschuhe', 'Warme Hausschuhe', '🥿 ☁️', 'Gefüttert und rutschfest – für kalte Fliesen.', 20, 'wellness', 'gemuetlich', '6-99', '', 'Hausschuhe warm {Damen|Herren}', true),
  p('fussbad', 'Fußbad mit Massage', '🦶 💦', 'Sprudel, Wärme und Massagerollen für müde Füße.', 40, 'wellness', 'edel', '30-99', '', 'Fußbad Massage'),
  p('kissenspray', 'Kissenspray mit Lavendel', '💤 💜', 'Ein paar Sprühstöße für erholsamen Schlaf.', 12, 'wellness', 'gemuetlich', '16-99', 'w', 'Kissenspray Lavendel'),
  p('heizdecke', 'Heizdecke', '🛏️ 🔥', 'Kuschelig warm auf dem Sofa – mit Abschaltautomatik.', 45, 'wellness', 'gemuetlich', '18-99', '', 'Heizdecke'),
  p('tageslichtlampe', 'Tageslichtlampe', '☀️ 💡', 'Gute Laune im grauen Winter – helles Licht wie draußen.', 35, 'wellness technik', 'praktisch', '16-99', '', 'Tageslichtlampe'),
  p('fusswaermer', 'Elektrischer Fußwärmer', '🦶 🔥', 'Nie wieder kalte Füße am Schreibtisch oder Sofa.', 30, 'wellness', 'gemuetlich', '30-99', '', 'Fußwärmer elektrisch', true),
  p('kopfmassage', 'Kopfmassage-Spinne', '🕷️ 💆', 'Sieht seltsam aus, fühlt sich fantastisch an.', 8, 'wellness humor', 'lustig', '10-99', '', 'Kopfmassage Spinne', true),

  // Beauty & Pflege
  p('tuchmasken', 'Tuchmasken-Set', '🧖 ✨', 'Kleine Auszeit für die Haut – mit verschiedenen Pflegewirkungen.', 12, 'beauty wellness', 'gemuetlich', '14-99', 'w', 'Tuchmasken Set'),
  p('handcreme', 'Handcreme-Geschenkset', '🧴 🌸', 'Pflege für trockene Winterhände in schönen Tuben.', 12, 'beauty wellness', 'gemuetlich', '14-99', 'w', 'Handcreme Geschenkset', true),
  p('nagellack', 'Nagellack-Set', '💅 🌈', 'Trendfarben für jede Stimmung.', 15, 'beauty', 'lustig', '12-60', 'W', 'Nagellack Set'),
  p('lippenpflege', 'Lippenpflege-Set', '💋 🍯', 'Pflegestifte und Peelings gegen spröde Lippen.', 10, 'beauty', 'gemuetlich', '12-99', 'w', 'Lippenpflege Set Geschenk'),
  p('jaderoller', 'Jade-Roller & Gua Sha', '💎 💆', 'Kühlende Gesichtsmassage für morgendliche Frische.', 15, 'beauty wellness', 'edel', '16-99', 'w', 'Jade Roller Gua Sha'),
  p('bartpflege', 'Bartpflege-Set', '🧔 ✂️', 'Öl, Balsam, Kamm und Schere für den gepflegten Bart.', 25, 'beauty', 'praktisch', '18-99', 'M', 'Bartpflege Set'),
  p('rasierhobel', 'Rasierhobel-Set', '🪒 ✨', 'Nachhaltig und gründlich rasieren wie beim Barbier.', 30, 'beauty', 'edel', '18-99', 'M', 'Rasierhobel Set'),
  p('scrunchies', 'Seiden-Scrunchies', '🎀 ✨', 'Schonend fürs Haar und schick am Handgelenk.', 10, 'beauty', 'gemuetlich', '10-99', 'w', 'Scrunchies Seide'),
  p('kosmetiktasche', 'Kosmetiktasche', '👝 💄', 'Ordnung für Schminke und Pflege – zu Hause und auf Reisen.', 15, 'beauty reisen', 'praktisch', '12-99', 'w', 'Kosmetiktasche'),
  p('pflegesetmann', 'Pflegeset für Männer', '🧴 🧔', 'Duschgel, Shampoo und Pflege in einer Geschenkbox.', 15, 'beauty wellness', 'praktisch', '16-99', 'M', 'Pflegeset Männer Geschenk'),
  p('schmuckkaestchen', 'Schmuckkästchen', '💍 📦', 'Ketten, Ringe und Ohrringe übersichtlich verstaut.', 20, 'beauty wohnen', 'edel', '10-99', 'w', 'Schmuckkästchen'),

  // Wohnen & Deko
  p('zengarten', 'Mini-Zen-Garten', '🧘 🍃', 'Entschleunigung für den Schreibtisch.', 12, 'wohnen humor wellness', 'lustig gemuetlich', '14-99', '', 'Zen Garten Mini Schreibtisch', true),
  p('lavalampe', 'Lavalampe', '🌋 💡', 'Retro-Kult mit hypnotischen Blasen.', 25, 'wohnen', 'lustig', '10-99', '', 'Lavalampe'),
  p('ledkerzen', 'LED-Kerzen mit Fernbedienung', '🕯️ ✨', 'Flackern wie echt – ganz ohne Brandgefahr.', 20, 'wohnen', 'gemuetlich', '18-99', '', 'LED Kerzen Echtwachs Fernbedienung', true),
  p('collagerahmen', 'Bilderrahmen-Collage', '🖼️ 📸', 'Mehrere Lieblingsfotos in einem Rahmen.', 20, 'wohnen kreativ', 'gemuetlich', '14-99', '', 'Bilderrahmen Collage'),
  p('riesenpluesch', 'Riesen-Plüschtier', '🧸 💤', 'Zum Kuscheln, Anlehnen und Liebhaben.', 25, 'wohnen humor', 'gemuetlich lustig', '4-30', '', 'Riesen Plüschtier'),
  p('neonschild', 'LED-Neon-Schild', '✨ 🌈', 'Leuchtende Deko für Zimmer, Bar oder Gaming-Ecke.', 25, 'wohnen', 'lustig', '12-40', '', 'LED Neon Schild'),
  p('schneekugel', 'Schneekugel', '❄️ 🎄', 'Schütteln und staunen – Weihnachtszauber im Glas.', 15, 'wohnen', 'gemuetlich', '4-99', '', 'Schneekugel Weihnachten', true),
  p('sanduhr', 'Deko-Sanduhr', '⏳ ✨', 'Zeit sichtbar machen – schön auf Schreibtisch und Regal.', 15, 'wohnen', 'edel', '14-99', '', 'Sanduhr Deko'),
  p('schluesselbrett', 'Schlüsselbrett', '🔑 🏠', 'Nie wieder Schlüssel suchen – stilvoll im Flur.', 15, 'wohnen', 'praktisch', '18-99', '', 'Schlüsselbrett', true),
  p('fototasse', 'Personalisierte Fototasse', '☕ 📸', 'Mit eigenem Foto und Namen – ganz persönlich.', 15, 'wohnen kaffee', 'gemuetlich', '10-99', '', 'personalisierte Tasse mit Foto', true),
  p('fotodecke', 'Fotodecke mit eigenem Bild', '🛋️ 📸', 'Kuscheldecke mit Lieblingsfoto – ein echtes Unikat.', 35, 'wohnen', 'gemuetlich', '10-99', '', 'Fotodecke personalisiert'),
  p('weihnachtstasse', 'Weihnachtstasse', '☕ 🎄', 'Für Glühwein, Kakao und Adventsstimmung.', 10, 'wohnen kaffee', 'gemuetlich', '6-99', '', 'Weihnachtstasse', true),
  p('fotolichterkette', 'Fotolichterkette mit Klammern', '📸 💡', 'Lieblingsfotos aufhängen und beleuchten.', 12, 'wohnen kreativ', 'gemuetlich', '12-40', '', 'Fotolichterkette Klammern', true),
  p('newtonpendel', 'Kugelstoßpendel', '🎱 ⚖️', 'Klick, klack – der Schreibtisch-Klassiker zum Entspannen.', 15, 'wohnen humor', 'lustig edel', '12-99', '', 'Newton Pendel', true),

  // Humor & Gags
  p('weihnachtspulli', 'Lustiger Weihnachtspullover', '🧶 🦌', 'Rentier, Blinklicht, Glitzer – je schräger, desto besser.', 30, 'humor', 'lustig', '10-99', '', 'Weihnachtspullover lustig {Damen|Herren}', true),
  p('weihnachtsmuetze', 'Weihnachtsmütze mit Licht', '🎅 💡', 'Leuchtet und blinkt – für die Weihnachtsfeier.', 10, 'humor', 'lustig', '6-99', '', 'Weihnachtsmütze LED', true),
  p('klopapier', 'Klopapier mit Witzen', '🧻 😂', 'Lesestoff für die stillen Minuten.', 10, 'humor', 'lustig', '14-99', '', 'Toilettenpapier lustig bedruckt', true),
  p('pupskissen', 'Pupskissen', '💨 😂', 'Der Klassiker unter den Scherzartikeln.', 6, 'humor', 'lustig', '6-99', '', 'Pupskissen'),
  p('stressball', 'Lustiger Stressball', '😤 🔴', 'Quetschen statt ärgern – fürs Büro.', 8, 'humor', 'lustig', '8-99', '', 'Stressball lustig', true),
  p('ueberlebenspaket', 'Überlebenspaket fürs Büro', '🆘 😂', 'Kleine Notfallhelfer für stressige Arbeitstage.', 12, 'humor', 'lustig', '18-99', '', 'Überlebenspaket lustig Geschenk', true),
  p('spruchsocken', 'Socken mit Spruch', '🧦 😂', '„Wenn du das lesen kannst, bring mir Kaffee.“', 10, 'humor', 'lustig', '12-99', '', 'Socken mit Spruch lustig {Damen|Herren}', true),
  p('entscheidungswuerfel', 'Entscheidungswürfel', '🎲 🤷', '„Ja, nein, vielleicht“ – für schwere Entscheidungen.', 8, 'humor spiele', 'lustig', '12-99', '', 'Entscheidungswürfel', true),
  p('muhdose', 'Muhdose', '🐄 😂', 'Umdrehen und muhen lassen – Nostalgie garantiert.', 6, 'humor', 'lustig', '4-99', '', 'Muhdose')
];

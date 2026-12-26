// Berufs- und Bauseiten unter /geschenkideen/… (wird von build.js eingelesen)
// ids = handverlesene Liste, die ersten 5 sind die Top 5 · guide = eigener Ratgebertext (HTML) · faqs = zusätzliche Fragen
module.exports = [
  {
    slug: 'bauingenieure', name: '🏗️ Bauingenieure', h1: 'Geschenke für Bauingenieure und Bauleiter', subj: 'für Bauingenieure und Bauleiter',
    title: n => `Geschenke für Bauingenieure & Bauleiter: ${n} Ideen | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Bauingenieure und Bauleiter: vom Brücken-Bausatz über Baustellen-Notizbuch und Laser-Entfernungsmesser bis zur Bauleiter-Tasse, ca. ${r}.`,
    intro: 'Zwischen Büro und Baustelle: Diese Geschenke passen zu Menschen, die Tragwerke rechnen, Pläne prüfen oder den Bauablauf im Griff haben. Wichtelfinder wird von einem Bauingenieur betrieben – deshalb findest du hier Praktisches für die Baustelle und Technik zum Tüfteln statt nur Sprüche-Artikel.',
    ids: ['brueckenbausatz', 'baunotiz', 'laserentfernung', 'bauwerkebuch', 'bautasse', 'massstab', 'tieflochmarker', 'zollstockname', 'thermoskanne', 'thermobecher', 'magnetlampe', 'multitool', 'legomodell', 'betonuhr', 'kerzenhalter', 'newtonpendel', 'handwaermer', 'powerbank', 'zollstock', 'knobelbox'],
    guide: `<h2>Büro oder Baustelle? Das macht den Unterschied</h2>
      <p>Hinter „Bauingenieur“ stecken sehr verschiedene Arbeitstage. Wer in der Tragwerksplanung sitzt, freut sich eher über etwas für den Schreibtisch oder einen Bausatz. Wer Bauleitung macht, ist viel draußen und im Auto unterwegs – da zählen heiße Getränke, warme Hände und ein voller Handyakku.</p>
      <ul>
        <li><strong>Planung und Statik:</strong> Brücken-Bausatz, Bildband, Dreikant-Maßstab, Kugelstoßpendel.</li>
        <li><strong>Bauleitung:</strong> wetterfestes Notizbuch, Tieflochmarker, Thermoskanne, Taschenlampe mit Magnet.</li>
        <li><strong>Studienabschluss:</strong> Bildband oder Modell zum Bauen – etwas, das im ersten eigenen Büro stehen bleibt.</li>
      </ul>
      <h2>Besser nicht verschenken</h2>
      <p>Helm, Sicherheitsschuhe und Warnweste stellt normalerweise der Arbeitgeber, und sie müssen passen und zugelassen sein. Auch Fachnormen und Statik-Tabellen sind heikel: Welche Ausgabe gebraucht wird, weiß nur die beschenkte Person.</p>
      <p>Geht es um den Bau selbst? Dann schau bei <a href="/geschenkideen/richtfest/">Geschenken zum Richtfest</a> vorbei.</p>`,
    faqs: [['Was schenkt man einem Bauleiter zum Projektabschluss?', 'Gut passen ein Bildband über Bauwerke, ein Zollstock mit Namen und Datum oder eine Tasse fürs Baubüro. Bei Geschenken von Firmen gilt: Viele Unternehmen und vor allem öffentliche Auftraggeber haben strenge Regeln für die Annahme – im Zweifel vorher fragen und klein bleiben.'],
      ['Was schenkt man zum Abschluss im Bauingenieurwesen?', 'Ein Brücken-Bausatz oder ein Bildband über berühmte Bauwerke ist persönlicher als ein Gutschein. Praktisch für den Berufsstart sind ein wetterfestes Notizbuch und ein Laser-Entfernungsmesser.']]
  },
  {
    slug: 'architekten', name: '📐 Architekten', h1: 'Geschenke für Architekten und Architektinnen', subj: 'für Architekten',
    title: n => `Geschenke für Architekten: ${n} Ideen mit Stil | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Architektinnen, Architekten und Studierende: Skizzenrolle, Fineliner, Architektur-Modelle, Bildbände und schlichtes Design, ca. ${r}.`,
    intro: 'Architekten beschenken gilt als schwierig, weil viele einen sehr klaren Geschmack haben. Mit diesen Ideen liegst du trotzdem gut: Werkzeug zum Zeichnen, Modelle zum Bauen und schlichte Dinge für den Schreibtisch.',
    ids: ['architekturmodell', 'skizzenrolle', 'fineliner', 'architekturbuch', 'massstab', 'stadtplanposter', 'betonuhr', 'kerzenhalter', 'schreibtischorg', 'schreibtischlampe', 'zeichenset', 'kaffeebecherkeramik', 'espressotassen', 'puzzle3d', 'kalligrafie', 'laserentfernung', 'wanduhr', 'notizklar'],
    guide: `<h2>So triffst du den Geschmack</h2>
      <ul>
        <li><strong>Schlicht schlägt bunt:</strong> Beton, Holz, Metall, Schwarz und Weiß passen fast immer. Sprüche und Deko mit Motiv eher weglassen.</li>
        <li><strong>Verbrauchsmaterial ist ein sicherer Tipp:</strong> Skizzenrolle und Fineliner werden wirklich benutzt und gehen irgendwann leer.</li>
        <li><strong>Epoche oder Stadt aufgreifen:</strong> Ein Stadtplan-Poster vom Studienort oder ein Bildband zu einer Lieblingsrichtung wirkt durchdacht.</li>
      </ul>
      <h2>Für Studierende</h2>
      <p>Im Architekturstudium gehen Papier, Stifte und Klebstoff ständig aus, dazu kommen lange Nächte vor der Abgabe. Skizzenrolle, Fineliner und eine gute Schreibtischlampe helfen deshalb mehr als das nächste Deko-Objekt.</p>
      <p>Für die Kolleginnen und Kollegen auf der Baustelle gibt es eigene Ideen: <a href="/geschenkideen/bauingenieure/">Geschenke für Bauingenieure und Bauleiter</a>.</p>`,
    faqs: [['Was schenkt man Architekten, die schon alles haben?', 'Verbrauchsmaterial wie Skizzenrolle und Fineliner oder etwas mit persönlichem Bezug, zum Beispiel ein Poster vom Stadtplan des Studienorts.'],
      ['Was kann man Architekten als Dankeschön nach dem Hausbau schenken?', 'Schön ist ein Foto des fertigen Hauses mit einer handgeschriebenen Karte. Dazu passt eine Kleinigkeit wie ein Set Espressotassen oder ein Bildband.']]
  },
  {
    slug: 'handwerker', name: '🔨 Handwerker', h1: 'Geschenke für Handwerker und Handwerkerinnen', subj: 'für Handwerker',
    title: n => `Geschenke für Handwerker: ${n} Ideen für Profis & Azubis | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Handwerker: Zollstock mit Namen, Magnetarmband, Handbalsam, Bluetooth-Gehörschutz und mehr – für Profis, Azubis und zur Gesellenprüfung, ca. ${r}.`,
    intro: 'Profis haben ihr Werkzeug meist schon – und eine klare Meinung zur Marke. Deshalb findest du hier vor allem kleine Helfer, Personalisiertes und Dinge, die nach einem langen Arbeitstag guttun.',
    ids: ['zollstockname', 'magnetarmband', 'gehoerschutz', 'handbalsam', 'akkulampe', 'zimmermannsstift', 'thermoskanne', 'lunchbox', 'multitool', 'magnetlampe', 'tieflochmarker', 'taschenmesser', 'nackenwaerm', 'massagepistole', 'flaschenoeffner', 'craftbeer', 'handwaermer', 'zollstock', 'stirnlampe'],
    guide: `<h2>Profi oder Heimwerker?</h2>
      <p>Das ist die wichtigste Frage vor dem Kauf. Ein Profi arbeitet täglich mit Maschinen eines bestimmten Akku-Systems; ein Gerät einer anderen Marke bleibt oft liegen. Für Hobby-Bastler sind dagegen auch Bit-Set oder Akkuschrauber schöne Geschenke – Ideen dazu stehen bei <a href="/wichtelgeschenke/heimwerken-auto/">Heimwerken & Auto</a>.</p>
      <h2>Geschenke nach Situation</h2>
      <ul>
        <li><strong>Gesellen- oder Meisterprüfung:</strong> Zollstock mit Namen und Datum, Taschenmesser mit Gravur.</li>
        <li><strong>Ausbildungsstart:</strong> Lunchbox, Thermoskanne, Zimmermannsbleistifte und Tieflochmarker.</li>
        <li><strong>Dankeschön nach Arbeiten im Haus:</strong> Getränke, etwas zu essen und eine kurze, nette Bewertung im Internet.</li>
        <li><strong>Nach Feierabend:</strong> Handbalsam, Wärmekissen oder Massagepistole.</li>
      </ul>`,
    faqs: [['Was schenkt man zur bestandenen Gesellenprüfung?', 'Beliebt sind personalisierte Geschenke wie ein Zollstock mit Namen und Prüfungsdatum. Teurer, aber lange nützlich sind ein Bluetooth-Gehörschutz oder ein Multitool.'],
      ['Soll man Handwerkern Werkzeug schenken?', 'Kleinteile und Zubehör ja, Maschinen nur nach Rücksprache. Profis sind meist auf ein Akku-System festgelegt.']]
  },
  {
    slug: 'richtfest', name: '🏠 Richtfest', h1: 'Geschenke zum Richtfest für Bauherren', subj: 'zum Richtfest',
    title: n => `Geschenke zum Richtfest: ${n} Ideen für Bauherren | Wichtelfinder`,
    desc: (n, r) => `Was schenkt man zum Richtfest? ${n} Ideen für Bauherren – Bautagebuch, Brot und Salz, Hausnummer, Obstbaum und Zollstock mit Namen, ca. ${r}.`,
    intro: 'Der Dachstuhl steht, der Richtkranz hängt: Zum Richtfest bringen Gäste meist eine Kleinigkeit mit. Gut sind Geschenke, die zur Bauphase passen – denn eingezogen wird erst Monate später, und Platz für Deko gibt es noch nicht.',
    ids: ['bautagebuch', 'brotsalz', 'zollstockname', 'obstbaum', 'hausnummer', 'bauspardose', 'schluesselhaus', 'fussmatteeinzug', 'craftbeer', 'proseccoverschluss', 'schluesselbrett', 'gartenwerkzeug', 'vogelhaus', 'thermoskanne', 'werkzeugset', 'fotoalbum', 'windlicht'],
    guide: `<h2>Was beim Richtfest üblich ist</h2>
      <p>Gefeiert wird, wenn der Rohbau samt Dachstuhl steht. Die Zimmerleute sprechen den Richtspruch, die Bauherren bedanken sich mit Essen und Getränken bei allen, die mitgebaut haben. Geschenke sind kein Muss, eine Kleinigkeit ist aber eine nette Geste.</p>
      <h2>Richtfest, Einzug oder Einweihung?</h2>
      <ul>
        <li><strong>Zum Richtfest</strong> passt alles, was die Bauzeit begleitet: Bautagebuch, Spardose, Getränke, Gutschein für den Baumarkt.</li>
        <li><strong>Zum Einzug</strong> passen Deko, Pflanzen und Küchenhelfer. Ideen dafür findest du bei <a href="/geschenkideen/einzug/">Geschenken zum Einzug</a>.</li>
        <li><strong>Brot und Salz</strong> gehört eigentlich zum Einzug, wird aber oft schon zum Richtfest überreicht.</li>
      </ul>
      <p>Ein Obstbaum ist ein schönes Geschenk mit Symbolkraft. Sprich ihn aber vorher ab: Der Garten ist oft noch Baustelle, und die Pflanzzeit sollte passen.</p>`,
    faqs: [['Wie viel gibt man für ein Geschenk zum Richtfest aus?', 'Eine feste Regel gibt es nicht. Für Nachbarn und Bekannte reicht eine Kleinigkeit, Familie und enge Freunde legen oft für etwas Größeres zusammen, zum Beispiel für einen Obstbaum oder einen Baumarkt-Gutschein.'],
      ['Bekommen die Handwerker beim Richtfest auch ein Geschenk?', 'Üblich ist, dass die Bauherren Essen und Getränke ausgeben. Manche schenken den Zimmerleuten zusätzlich eine Kleinigkeit, etwa einen Zollstock mit Datum oder ein Trinkgeld.']]
  },
  {
    slug: 'pflegekraefte', name: '🩺 Pflegekräfte', h1: 'Geschenke für Pflegekräfte', subj: 'für Pflegekräfte',
    title: n => `Geschenke für Pflegekräfte: ${n} Ideen als Dankeschön | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Krankenschwestern, Pfleger und Altenpflege: Ansteckuhr, Handcreme, Kitteltaschen-Organizer und Entspannung nach der Schicht, ca. ${r}.`,
    intro: 'Schichtdienst, viel Laufen, ständig Hände desinfizieren: Diese Geschenke für Pflegekräfte helfen im Alltag oder tun nach dem Dienst gut. Geeignet für Partner, Freundinnen und Kollegen – und als kleines Dankeschön ans Team.',
    ids: ['ansteckuhr', 'handcreme', 'taschenorganizer', 'fussroller', 'pflegetasse', 'handbalsam', 'lunchbox', 'thermobecher', 'trinkflasche', 'kirschkernkissen', 'fussmaske', 'badezusatz', 'nackenwaerm', 'teeset', 'schlafmaskepflege', 'fussbad', 'pralinen', 'dankeskarten', 'massagekissen'],
    guide: `<h2>Was im Dienst wirklich nützt</h2>
      <ul>
        <li><strong>Ansteckuhr statt Armbanduhr:</strong> Am Handgelenk sind Uhren und Schmuck bei der Pflege aus Hygienegründen nicht erlaubt.</li>
        <li><strong>Handpflege ohne starken Duft:</strong> Häufiges Desinfizieren trocknet die Haut aus. Reichhaltige, unparfümierte Cremes sind die sichere Wahl.</li>
        <li><strong>Ordnung in der Kasacktasche:</strong> Schere, Stifte und Lampe haben im Organizer ihren festen Platz.</li>
      </ul>
      <h2>Dankeschön von Patienten und Angehörigen</h2>
      <p>Pflegekräfte dürfen Geschenke oft gar nicht oder nur in kleinem Umfang annehmen; das regeln Arbeitgeber und Tarifvertrag. Frag am besten kurz auf der Station nach. Meist unproblematisch ist etwas, das das ganze Team teilen kann, zum Beispiel Kaffee oder Pralinen. Eine Karte mit ein paar persönlichen Zeilen freut fast immer.</p>
      <p>Ein guter Anlass ist der Internationale Tag der Pflege am 12. Mai.</p>`,
    faqs: [['Was schenkt man einer Pflegekraft zum Geburtstag?', 'Für den Dienst eignen sich eine Ansteckuhr oder ein Kitteltaschen-Organizer, für danach ein Fußmassage-Roller, Badesalz oder ein Kirschkernkissen.'],
      ['Darf man Pflegekräften im Krankenhaus etwas schenken?', 'Das hängt vom Arbeitgeber ab. Kleine Aufmerksamkeiten für das ganze Team sind meist möglich, Geldgeschenke und Wertvolles meist nicht. Eine kurze Nachfrage auf der Station schafft Klarheit.']]
  },
  {
    slug: 'feuerwehr', name: '🚒 Feuerwehr', h1: 'Geschenke für Feuerwehrleute', subj: 'für Feuerwehrleute',
    title: n => `Geschenke für Feuerwehrleute: ${n} Ideen | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Feuerwehrmann und Feuerwehrfrau: Modell-Löschfahrzeug, Handtuch, Flaschenöffner, Tasse und Praktisches für die Wache, ca. ${r}.`,
    intro: 'Ob Berufsfeuerwehr oder Ehrenamt: Wer nachts aufspringt, wenn der Melder geht, hat ein Geschenk verdient. Hier findest du Ideen mit Feuerwehr-Motiv und praktische Dinge für Wache und Freizeit.',
    ids: ['loeschfahrzeug', 'feuerwehrhandtuch', 'feuerwehroeffner', 'feuerwehrtasse', 'multitool', 'grillbesteck', 'powerbank', 'thermobecher', 'kulturbeutel', 'craftbeer', 'taschenmesser', 'hotsauce', 'magnetlampe', 'handbalsam', 'schluesselfinder', 'kartenspielklassiker', 'grillgewuerz'],
    guide: `<h2>Motiv oder praktisch?</h2>
      <p>Feuerwehr-Motive kommen an, wenn die Person stolz auf ihr Ehrenamt ist – und das sind viele. Wer schon drei Feuerwehr-Tassen im Schrank hat, freut sich eher über etwas für die Wache oder den Grillabend der Kameradschaft.</p>
      <ul>
        <li><strong>Für die Wache:</strong> Handtuch, Kulturbeutel, Thermobecher, Kartenspiel für ruhige Schichten.</li>
        <li><strong>Für die Kameradschaft:</strong> Flaschenöffner, Grillbesteck, scharfe Saucen.</li>
        <li><strong>Zum Dienstjubiläum:</strong> Modell-Löschfahrzeug, am besten passend zum Fahrzeugtyp der eigenen Wehr.</li>
      </ul>
      <h2>Keine Einsatzausrüstung verschenken</h2>
      <p>Helm, Handschuhe, Lampen und Kleidung für den Einsatz stellt die Feuerwehr, und sie müssen den Vorschriften entsprechen. Private Ausrüstung darf oft gar nicht getragen werden.</p>
      <p>Ein passender Termin ist der Florianstag am 4. Mai, der Gedenktag des Schutzpatrons der Feuerwehr.</p>`,
    faqs: [['Was schenkt man zum Feuerwehr-Jubiläum?', 'Ein Modell-Löschfahrzeug oder ein graviertes Multitool ist eine bleibende Erinnerung. Schön ist dazu ein Foto mit der Mannschaft und Unterschriften aller Kameradinnen und Kameraden.'],
      ['Was schenkt man Kindern, die Feuerwehr lieben?', 'Für Kinder eignen sich Spielzeug-Löschfahrzeuge, Verkleidungen oder Bilderbücher zur Feuerwehr. Sammlermodelle sind dagegen kein Spielzeug.']]
  },
  {
    slug: 'landwirte', name: '🚜 Landwirte', h1: 'Geschenke für Landwirte und Landwirtinnen', subj: 'für Landwirte',
    title: n => `Geschenke für Landwirte: ${n} Ideen für Hof & Feierabend | Wichtelfinder`,
    desc: (n, r) => `${n} Geschenke für Landwirte und Bäuerinnen: Traktor-Modell, Bluetooth-Gehörschutz, Wetterstation, Mütze mit Licht und mehr, ca. ${r}.`,
    intro: 'Auf dem Hof zählt, was funktioniert. Diese Geschenke für Landwirte sind robust, praktisch oder machen einfach Freude – vom Traktor-Modell für die Vitrine bis zum Gehörschutz mit Musik für lange Tage.',
    ids: ['traktormodell', 'gehoerschutz', 'lichtmuetze', 'wetterstation', 'traktorbrett', 'landwirttasse', 'regenmesser', 'taschenmesser', 'handbalsam', 'thermoskanne', 'multitool', 'stirnlampe', 'handwaermer', 'fernglas', 'lunchbox', 'nackenwaerm', 'magnetlampe', 'fussbad'],
    guide: `<h2>Drei Fragen vor dem Kauf</h2>
      <ul>
        <li><strong>Welche Traktormarke fährt der Hof?</strong> Bei Modellen, Tassen und Mützen ist das keine Kleinigkeit. Im Zweifel auf dem Hof nachsehen oder die Familie fragen.</li>
        <li><strong>Ackerbau oder Tiere?</strong> Wetterstation und Regenmesser passen besonders zum Ackerbau. Im Stall helfen Mütze mit Licht und Stirnlampe.</li>
        <li><strong>Wann ist Zeit?</strong> Während der Ernte bleibt kaum Luft für Ausflüge. Erlebnis-Gutscheine deshalb lieber für den Winter planen.</li>
      </ul>
      <h2>Kleinigkeit mit großer Wirkung</h2>
      <p>Wer als Nachbar Danke sagen möchte, liegt mit etwas zu essen für die lange Schicht auf dem Feld richtig. In eine Lunchbox gepackt ist das ein richtiges Geschenk.</p>
      <p>Für den Garten hinterm Hof gibt es weitere Ideen unter <a href="/wichtelgeschenke/pflanzen-garten/">Pflanzen & Garten</a>.</p>`,
    faqs: [['Was schenkt man einem Landwirt, der alles hat?', 'Ein Modell des eigenen Traktors ist persönlich und steht selten doppelt im Regal. Praktisch ist eine Wetterstation mit Außensensor für den Hof.'],
      ['Was schenkt man einer Landwirtin?', 'Dasselbe wie einem Landwirt: Gehörschutz mit Bluetooth, Mütze mit Licht oder Wetterstation. Achte bei Mützen und Kleidung auf die passende Größe.']]
  }
];

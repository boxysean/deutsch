// The four ZDÖ B1 exam houses.
//
// Format facts — tasks, items, minutes, points per item, pass marks — come from
// the ZDÖ B1 Modellsatz as downloaded from osd.at in 2026 (with its Lösungen
// und Bewertung pages), the Gesamtbogen Vers. 2.0 (June 2026) and the
// Durchführungsbestimmungen (Oct. 2023). The training texts are written for
// this app, not copied from the Modellsatz: they reuse its task TYPES and its
// kind of situation, so the real Modellsatz stays fresh for a timed mock.

const LESEN_SB = {
  intro:
    "Der größte Block der Prüfung: <b>90 Minuten, 5 Aufgaben, 40 Items, 105 Punkte</b> — fast die Hälfte der schriftlichen Prüfung. Lesen und Sprachbausteine sind ein einziger Subtest mit einer Uhr; du teilst die Zeit selbst ein. Und es gibt <b>keine Mindestpunktzahl</b> für diesen Teil: zählt nur, dass die ganze schriftliche Prüfung mindestens 135 von 225 Punkten erreicht.",
  format: {
    rules: [
      {
        title: "Was dich erwartet",
        body: `
          <p><b style="color:var(--accent)">Lesen 1</b> — 5 kurze Zeitungsmeldungen, 10 Überschriften. Jede Meldung bekommt ihre Überschrift. <em>ca. 20 Min · 5 Items · 25 Punkte</em></p>
          <p><b style="color:var(--accent)">Lesen 2</b> — ein längerer Zeitungsartikel, 5 Fragen mit A/B/C. <em>ca. 35 Min · 5 Items · 25 Punkte</em></p>
          <p><b style="color:var(--accent)">Lesen 3</b> — 10 Situationen, 12 Anzeigen. Zu jeder Situation die passende Anzeige — oder <b>0</b>, wenn keine passt. <em>ca. 15 Min · 10 Items · 25 Punkte</em></p>
          <p><b style="color:var(--accent)">Sprachbausteine 1</b> — ein persönlicher Brief mit 10 Lücken, je drei Formen zur Wahl (z. B. <em>nächste / nächsten / nächster</em>). <em>ca. 10 Min · 10 Items · 15 Punkte</em></p>
          <p><b style="color:var(--accent)">Sprachbausteine 2</b> — ein formeller Brief mit 10 Lücken und einer Wortliste von 14 Wörtern. Jedes Wort nur einmal, vier bleiben übrig. <em>ca. 10 Min · 10 Items · 15 Punkte</em></p>
        `,
        note: "Wörterbücher sind nicht erlaubt. Schreib die Lösungen direkt auf die Aufgabenblätter — mit nicht radierbarem Stift.",
      },
      {
        title: "Was ein Item wert ist",
        body: `
          <p>Die Items sind <strong>nicht gleich viel wert</strong>:</p>
          <p>Lesen 1 und 2: <b>5 Punkte</b> pro Item · Lesen 3: <b>2,5 Punkte</b> · Sprachbausteine: <b>1,5 Punkte</b>.</p>
          <p>Eine richtige Überschrift in Lesen 1 bringt also so viel wie drei Lücken in den Sprachbausteinen. Plane die Zeit danach: Lesen 1 und 2 nicht hetzen.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Lesen & Sprachbausteine im Überblick",
        head: ["Teil", "Textsorte", "Aufgabe", "Items", "Punkte", "Zeit"],
        rows: [
          ["Lesen 1", "5 Kurzmeldungen", "Überschriften zuordnen (10 zur Wahl)", "5", "25", "ca. 20 Min"],
          ["Lesen 2", "Zeitungsartikel", "Mehrfachauswahl A/B/C", "5", "25", "ca. 35 Min"],
          ["Lesen 3", "12 Anzeigen", "Situationen zuordnen, auch 0", "10", "25", "ca. 15 Min"],
          ["Sprachbausteine 1", "persönlicher Brief", "A/B/C pro Lücke", "10", "15", "ca. 10 Min"],
          ["Sprachbausteine 2", "formeller Brief", "Wortliste (14 Wörter)", "10", "15", "ca. 10 Min"],
          ["<b>Gesamt</b>", "", "", "<b>40</b>", "<b>105</b>", "<b>90 Min</b>"],
        ],
      },
    ],
  },
  strategy: {
    rules: [
      {
        title: "Strategie 1 — Lesen 1: Das Thema, nicht das Wort",
        body: `
          <p>Die falschen Überschriften sind absichtlich nah dran: dasselbe Wort, anderes Thema. Eine Meldung über Kinder im Internet hat das Wort <em>Internet</em> — aber auch „Umfragen im Internet immer beliebter“ hat es.</p>
          <p>Frag bei jeder Meldung: <b>Was ist die eine Neuigkeit?</b> Fasse sie in drei Wörtern zusammen, <em>dann</em> such die Überschrift.</p>
        `,
        note: "Fünf Meldungen, zehn Überschriften: fünf bleiben übrig. Eine Überschrift, die zu zwei Texten zu passen scheint, passt meistens zu keinem.",
      },
      {
        title: "Strategie 2 — Lesen 2: Fragen zuerst",
        body: `
          <p>Lies zuerst die fünf Fragen und unterstreiche das Schlüsselwort. Die Fragen folgen der <b>Reihenfolge des Textes</b>.</p>
          <p>Die falschen Optionen sind oft <b>halb wahr</b>: Das Wort steht im Text, aber die Aussage ist umgedreht, übertrieben oder gehört zu einer anderen Person.</p>
        `,
      },
      {
        title: "Strategie 3 — Lesen 3: Die 0 ist echt",
        body: `
          <p>Mindestens eine Situation hat <b>keine</b> passende Anzeige. Prüf jede Situation an <b>zwei</b> Bedingungen: Wer? und Was genau? Eine Tankstelle, die Aushilfen für den Abend sucht, passt zu „Nebenjob am Abend“ — aber nicht zu „Arbeit mit Kunden am Telefon“.</p>
          <p>Eine Anzeige darf mehrmals verwendet werden. Und: ein leeres Kästchen zählt null — schreib im Zweifel immer etwas hin.</p>
        `,
      },
      {
        title: "Strategie 4 — Sprachbausteine: erst Grammatik, dann Bedeutung",
        body: `
          <p>In Sprachbausteine 1 sind oft alle drei Optionen dasselbe Wort in verschiedener Form. Dann entscheidet nur die Grammatik: Kasus nach der Präposition, Verbstellung nach dem Konnektor, Hilfsverb im Perfekt.</p>
          <p>In Sprachbausteine 2 hilft die Wortart: Fehlt ein Konnektor, ein Verb, ein Artikel? Streich jedes Wort, das du verwendet hast. Am Ende bleiben vier übrig.</p>
        `,
        note: "Die Briefformeln sind geschenkte Punkte: <em>Sehr <b>geehrte</b> Frau …</em>, <em>Mit freundlichen Grüßen</em>, <em>Ich interessiere <b>mich</b> dafür</em>.",
      },
    ],
    tables: [
      {
        caption: "Zeitplan für 90 Minuten",
        head: ["Minute", "Teil", "Tipp"],
        rows: [
          ["0–20", "Sprachbausteine 1 + 2", "schnelle Punkte zuerst — nicht hängen bleiben, Lücke offen lassen und weiter"],
          ["20–40", "Lesen 1", "5 Punkte pro Item"],
          ["40–70", "Lesen 2", "der schwierigste Text"],
          ["70–85", "Lesen 3", "0 nicht vergessen"],
          ["85–90", "Kontrolle", "kein Kästchen leer lassen"],
        ],
      },
    ],
  },
  training: [
    {
      id: "b1l1",
      kind: "gap",
      title: "Training A — Lesen 1: Überschriften zuordnen",
      lede: "Ordne jeder Meldung (1–3) eine Überschrift (A–F) zu. Drei Überschriften bleiben übrig.",
      source: `
        <p><b>Überschriften</b><br>
          <b>A</b> Weniger Menschen fahren mit der Bahn<br>
          <b>B</b> Mehr Fahrgäste trotz höherer Preise<br>
          <b>C</b> Neue Radwege in der Innenstadt<br>
          <b>D</b> Tauschen statt wegwerfen<br>
          <b>E</b> Immer mehr Kinder lernen schwimmen<br>
          <b>F</b> Schwimmbäder schließen früher</p>
        <p><b>1</b> <span style="color:var(--ink-soft)">Obwohl die Jahreskarte seit Jänner 30 Euro mehr kostet, haben die Wiener Linien im ersten Halbjahr einen Rekord gemeldet: 4 Prozent mehr Menschen nutzten U-Bahn, Bus und Straßenbahn als im Vorjahr.</span></p>
        <p><b>2</b> <span style="color:var(--ink-soft)">Kaputter Toaster, zu kleine Kinderjacke? Im neuen „Reparatur- und Tauschcafé“ in Graz-Lend kann man jeden Samstag Dinge reparieren lassen oder gegen andere tauschen. Die Idee: weniger Müll, weniger Kosten.</span></p>
        <p><b>3</b> <span style="color:var(--ink-soft)">Wegen der hohen Energiekosten sind die städtischen Hallenbäder in Linz ab Oktober nur noch bis 19 Uhr geöffnet. Bisher konnte man bis 21 Uhr schwimmen.</span></p>`,
      items: [
        { n: 1, prompt: "Meldung 1 → ________", answers: ["B"], display: "B", why: "teurer (30 Euro mehr) und trotzdem mehr Fahrgäste. A hat das Thema, aber die falsche Richtung." },
        { n: 2, prompt: "Meldung 2 → ________", answers: ["D"], display: "D" },
        { n: 3, prompt: "Meldung 3 → ________", answers: ["F"], display: "F", why: "E hat auch das Wort Schwimmen — aber nicht die Neuigkeit." },
      ],
    },
    {
      id: "b1l3",
      kind: "gap",
      title: "Training B — Lesen 3: Situationen und Anzeigen",
      lede: "Welche Anzeige passt? Wenn keine passt: 0.",
      source: `
        <p><b>A</b> <span style="color:var(--ink-soft)">Tagesmutter in Wien-Favoriten hat ab September zwei Plätze frei. Kinder von 1 bis 3 Jahren, Mo–Fr 7–15 Uhr.</span><br>
           <b>B</b> <span style="color:var(--ink-soft)">Volkshochschule Floridsdorf: Abendkurse Deutsch B1, zweimal pro Woche, Einstufung jeden Dienstag.</span><br>
           <b>C</b> <span style="color:var(--ink-soft)">Callcenter sucht freundliche Mitarbeiter:innen für Kundenberatung am Telefon, Vollzeit, gute Deutschkenntnisse.</span><br>
           <b>D</b> <span style="color:var(--ink-soft)">Verkaufe Kinderbett aus Holz mit Matratze, kaum benutzt, 80 Euro. Nur Abholung.</span><br>
           <b>E</b> <span style="color:var(--ink-soft)">Fahrschule Mayer: Intensivkurs Führerschein B in den Sommerferien.</span></p>`,
      items: [
        { n: 1, prompt: "Ihr Sohn ist zwei Jahre alt. Sie suchen eine Betreuung am Vormittag. → ________", answers: ["A"], display: "A" },
        { n: 2, prompt: "Sie möchten neben der Arbeit am Abend Ihr Deutsch verbessern. → ________", answers: ["B"], display: "B" },
        { n: 3, prompt: "Ihre Freundin sucht ein gebrauchtes Bett für ihr Baby. → ________", answers: ["D"], display: "D" },
        { n: 4, prompt: "Sie suchen einen Nebenjob, bei dem Sie Kunden persönlich im Geschäft beraten. → ________", answers: ["0"], display: "0", why: "C ist Telefon und Vollzeit — zwei Bedingungen falsch. Keine Anzeige passt." },
        { n: 5, prompt: "Ihr Mann möchte im Juli Autofahren lernen. → ________", answers: ["E"], display: "E" },
      ],
    },
    {
      id: "b1sb1",
      kind: "gap",
      title: "Training C — Sprachbausteine 1",
      lede: "Ein persönlicher Brief. Wähle die passende Form und schreib sie in die Lücke.",
      source: `<p style="color:var(--ink-soft)">Lieber Daniel,<br>
        danke für deine Nachricht! Entschuldige, dass ich so spät antworte, aber ich (1) letzte Woche viel Arbeit. Am (2) Wochenende habe ich endlich Zeit. Hast du Lust, (3) mir zu kommen? Ich würde (4) sehr freuen. (5) du kommst, kochen wir zusammen.<br>
        Liebe Grüße, Ana</p>`,
      items: [
        { n: 1, prompt: "(1) <em>hatte / habe / war</em>", answers: ["hatte"], why: "letzte Woche → Vergangenheit, und haben + Arbeit" },
        { n: 2, prompt: "(2) <em>nächste / nächsten / nächstes</em>", answers: ["nächsten"], why: "am = an dem → Dativ → -en" },
        { n: 3, prompt: "(3) <em>zu / bei / nach</em>", answers: ["zu"], why: "Richtung zu einer Person: zu mir" },
        { n: 4, prompt: "(4) <em>mir / mich / sich</em>", answers: ["mich"], why: "sich freuen ist reflexiv mit Akkusativ: ich freue mich" },
        { n: 5, prompt: "(5) <em>Wenn / Als / Ob</em>", answers: ["Wenn"], alt: ["wenn"], why: "Bedingung in der Zukunft → wenn" },
      ],
    },
    {
      id: "b1sb2",
      kind: "gap",
      title: "Training D — Sprachbausteine 2",
      lede: "Ein formeller Brief. Wortliste: ABER · DASS · GEEHRTE · MICH · OB · SEIT · WÄRE · WEIL. Jedes Wort einmal, zwei bleiben übrig.",
      source: `<p style="color:var(--ink-soft)">Sehr (1) Damen und Herren,<br>
        ich habe Ihre Anzeige gelesen und interessiere (2) für den Deutschkurs B1. Ich lebe (3) zwei Jahren in Linz. Ich möchte fragen, (4) es auch Kurse am Wochenende gibt, (5) ich unter der Woche arbeite. (6) es möglich, vorher eine Einstufung zu machen?<br>
        Mit freundlichen Grüßen</p>`,
      items: [
        { n: 1, prompt: "(1)", answers: ["geehrte"] },
        { n: 2, prompt: "(2)", answers: ["mich"] },
        { n: 3, prompt: "(3)", answers: ["seit"] },
        { n: 4, prompt: "(4)", answers: ["ob"], why: "indirekte Ja/Nein-Frage → ob" },
        { n: 5, prompt: "(5)", answers: ["weil"] },
        { n: 6, prompt: "(6)", answers: ["wäre"], why: "Verb auf Position 1 = Frage; Konjunktiv II für Höflichkeit" },
      ],
    },
  ],
};

const HOEREN_B1 = {
  intro:
    "<b>3 Aufgaben, 20 Items, ca. 30 Minuten, 75 Punkte</b> — und jedes Item ist <b>Richtig oder Falsch</b>. Der Unterschied zwischen den Aufgaben ist, wie oft du hörst: Aufgabe 1 nur <b>einmal</b>, Aufgabe 2 und 3 zweimal. Es gibt keine Mindestpunktzahl für Hören; es zählt die Summe der schriftlichen Prüfung.",
  format: {
    rules: [
      {
        title: "Was dich erwartet",
        body: `
          <p><b style="color:var(--accent)">Aufgabe 1</b> — <b>5 Personen</b> sagen ihre Meinung zu einem Thema (im Modellsatz: zum Zahnarzt gehen). Pro Person ein Satz: R oder F. Du hörst <b>einmal</b>. 30 Sekunden Lesezeit. <em>5 Items · 25 Punkte</em></p>
          <p><b style="color:var(--accent)">Aufgabe 2</b> — ein <b>Radiogespräch</b>, meist ein Interview über einen Lebensweg (im Modellsatz: ein Migrant, der Betriebsrat wurde). 10 Sätze, R oder F. Du hörst <b>zweimal</b>. 1 Minute Lesezeit. <em>10 Items · 25 Punkte</em></p>
          <p><b style="color:var(--accent)">Aufgabe 3</b> — <b>5 kurze Alltagstexte</b>: Wetterbericht, Mobilbox, Durchsage im Kaufhaus, Kinoansage, Telefon mit der Volkshochschule. Je ein Satz, R oder F. Du hörst jeden Text <b>zweimal</b>. <em>5 Items · 25 Punkte</em></p>
        `,
        note: "Achtung bei den Punkten: Ein Item in Aufgabe 1 oder 3 ist <b>5 Punkte</b> wert, in Aufgabe 2 nur 2,5. Die einmal gehörte Aufgabe 1 ist also die teuerste.",
      },
      {
        title: "Österreichisch hören",
        body: `
          <p>Die Sprecher reden österreichisches Standarddeutsch, oft mit regionaler Färbung. Erwarte <em>Jänner, Mobilbox, Mehlspeise, Öffis, Matura</em> und die österreichische Aussprache (<em>Kaffee</em> mit Betonung hinten, <em>Chemie</em> mit K).</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Hören im Überblick",
        head: ["Aufgabe", "Textsorte", "Hören", "Items", "Punkte pro Item"],
        rows: [
          ["1", "5 Meinungen zu einem Thema", "1×", "5", "5"],
          ["2", "Radiointerview", "2×", "10", "2,5"],
          ["3", "5 Durchsagen / Ansagen / Nachrichten", "2×", "5", "5"],
        ],
      },
    ],
  },
  strategy: {
    rules: [
      {
        title: "Strategie 1 — Falsch ist oft „fast richtig“",
        body: `
          <p>R/F-Sätze werden falsch durch <b>ein</b> kleines Detail: ein Wochentag, <em>nur</em> statt <em>auch</em>, <em>immer</em> statt <em>manchmal</em>, die richtige Aussage aber die falsche Person.</p>
          <p>Unterstreiche in jedem Satz die <b>kritischen Wörter</b>: Zahlen, Zeiten, <em>nur / nie / immer / schon / noch nicht</em>.</p>
        `,
      },
      {
        title: "Strategie 2 — Aufgabe 1: Haltung, nicht Inhalt",
        body: `
          <p>In Aufgabe 1 prüft der Satz fast immer eine <b>Haltung</b>: Hat die Person Angst? Geht sie regelmäßig? Achtet sie darauf? Achte auf Wörter wie <em>leider, zum Glück, eigentlich, früher … aber jetzt</em> — sie drehen die Aussage.</p>
          <p>Du hörst nur einmal. Entscheide sofort und schau zum nächsten Satz.</p>
        `,
      },
      {
        title: "Strategie 3 — Aufgabe 2: Zeitachse mitschreiben",
        body: `
          <p>Ein Lebensweg-Interview springt in der Zeit: Heimat, Ankunft, erste Stadt, Ausbildung, jetzt. Die Sätze prüfen genau diese Reihenfolge („Er ist <b>direkt</b> nach Österreich gekommen“, „<b>zuerst</b> in Wien gelebt“).</p>
          <p>Beim ersten Hören: entscheide, was du sicher weißt. Beim zweiten: nur die offenen Sätze.</p>
        `,
      },
      {
        title: "Strategie 4 — Aufgabe 3: die Situation verrät die Frage",
        body: `
          <p>Vor jedem Text steht die Situation (<em>Sie hören eine Nachricht auf Ihrer Mobilbox</em>). Überleg dir: Was ist bei so einem Text die wichtige Information? Beim Wetter: wo und wann. Bei der Mobilbox: wer, was tun, bis wann. Bei der Durchsage: was, wo, wie lange.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Wörter, die eine Aussage kippen",
        head: ["Im Satz steht", "Im Text hörst du", "Lösung"],
        rows: [
          ["Sie geht nur bei Schmerzen zum Arzt.", "„… und einmal im Jahr zur Kontrolle“", "F"],
          ["Er hat schon immer in Graz gewohnt.", "„… am Anfang war ich in Salzburg“", "F"],
          ["Die Aktion gilt bis Sonntag.", "„… nur noch heute und morgen“ (an einem Freitag)", "F"],
          ["Sie sollen zurückrufen.", "„… ich melde mich dann noch einmal“", "F"],
        ],
      },
    ],
  },
  training: [
    {
      id: "b1h1",
      kind: "gap",
      title: "Training A — Fünf Meinungen (Aufgabe 1)",
      lede: "Thema: „Wie oft gehen Sie zum Zahnarzt?“ Lies die Aussagen einmal, deck sie ab, entscheide dann R oder F.",
      source: `<p style="color:var(--ink-soft)">
        <b>1</b> „Ich gehe zweimal im Jahr zur Kontrolle. Seit ich als Kind eine schlimme Erfahrung hatte, bin ich da sehr genau.“<br>
        <b>2</b> „Ehrlich gesagt gehe ich nur, wenn es wehtut. Ich weiß, das ist nicht gut.“<br>
        <b>3</b> „Früher hatte ich große Angst. Heute ist das kein Problem mehr, meine Zahnärztin ist sehr geduldig.“<br>
        <b>4</b> „Ich habe schon lange keine eigenen Zähne mehr, aber zur Kontrolle gehe ich trotzdem.“<br>
        <b>5</b> „Meine Kinder gehen regelmäßig, ich selbst habe leider nie Zeit.“</p>`,
      items: [
        { n: 1, prompt: "Person 1 geht nur zum Zahnarzt, wenn sie Schmerzen hat. (R/F)", answers: ["F"], display: "F" },
        { n: 2, prompt: "Person 2 findet ihr eigenes Verhalten nicht ideal. (R/F)", answers: ["R"], display: "R", why: "„Ich weiß, das ist nicht gut.“" },
        { n: 3, prompt: "Person 3 hat heute noch Angst vor dem Zahnarzt. (R/F)", answers: ["F"], display: "F", why: "früher … heute nicht mehr" },
        { n: 4, prompt: "Person 4 hat noch ihre eigenen Zähne. (R/F)", answers: ["F"], display: "F" },
        { n: 5, prompt: "Person 5 geht selbst regelmäßig zur Kontrolle. (R/F)", answers: ["F"], display: "F", why: "die Kinder, nicht sie selbst — die falsche Person" },
      ],
    },
    {
      id: "b1h3",
      kind: "gap",
      title: "Training B — Alltagstexte (Aufgabe 3)",
      lede: "Fünf kurze Texte. Lies, deck ab, entscheide R oder F.",
      source: `<p style="color:var(--ink-soft)">
        <b>1 Wetter:</b> „In Kärnten und der Steiermark bleibt es heute sonnig. Erst am Abend ziehen von Westen Wolken auf, in der Nacht kann es in höheren Lagen schneien.“<br>
        <b>2 Mobilbox:</b> „Hallo, hier ist Petra Hofer von der Hausverwaltung. Der Techniker kann morgen leider nicht kommen. Ich rufe Sie am Donnerstag noch einmal an, um einen neuen Termin zu vereinbaren.“<br>
        <b>3 Supermarkt:</b> „Liebe Kundinnen und Kunden, nur heute: Beim Kauf von zwei Packungen Kaffee bekommen Sie die dritte gratis. Sie finden das Angebot im Gang 4.“<br>
        <b>4 Bahnhof:</b> „Achtung am Bahnsteig 3: Der Railjet nach Salzburg, planmäßige Abfahrt 14 Uhr 10, fährt heute von Bahnsteig 5.“<br>
        <b>5 Volkshochschule:</b> „Für die Einstufung brauchen Sie keinen Termin. Kommen Sie einfach montags oder mittwochs zwischen 16 und 19 Uhr vorbei.“</p>`,
      items: [
        { n: 1, prompt: "In Kärnten schneit es heute den ganzen Tag. (R/F)", answers: ["F"], display: "F" },
        { n: 2, prompt: "Sie sollen die Hausverwaltung am Donnerstag anrufen. (R/F)", answers: ["F"], display: "F", why: "Frau Hofer ruft Sie an, nicht umgekehrt." },
        { n: 3, prompt: "Wer drei Packungen Kaffee nimmt, zahlt nur zwei. (R/F)", answers: ["R"], display: "R" },
        { n: 4, prompt: "Der Zug nach Salzburg fährt heute von Bahnsteig 3. (R/F)", answers: ["F"], display: "F", why: "Die Korrektur zählt: Bahnsteig 5." },
        { n: 5, prompt: "Für die Einstufung muss man sich vorher anmelden. (R/F)", answers: ["F"], display: "F" },
      ],
    },
    {
      id: "b1h2",
      kind: "gap",
      title: "Training C — Ein Interview (Aufgabe 2)",
      lede: "Ein Radiogespräch, gekürzt. Lies zweimal, wie in der Prüfung, dann R oder F.",
      source: `<p style="color:var(--ink-soft)">
        <b>Moderatorin:</b> Frau Osei, Sie leiten heute eine Pflegestation in Innsbruck. Wie hat alles angefangen?<br>
        <b>Frau Osei:</b> Ich komme aus Ghana, dort habe ich als Krankenschwester gearbeitet. Bevor ich nach Österreich kam, war ich zwei Jahre in Italien. In Österreich habe ich zuerst in Salzburg gewohnt, bei meiner Cousine.<br>
        <b>Moderatorin:</b> Und Ihre Ausbildung? Wurde die anerkannt?<br>
        <b>Frau Osei:</b> Nicht sofort. Ich musste noch einige Prüfungen machen, und vorher natürlich Deutsch lernen. Das hat fast drei Jahre gedauert.<br>
        <b>Moderatorin:</b> Was gefällt Ihnen an Ihrer Arbeit heute?<br>
        <b>Frau Osei:</b> Dass ich jungen Kolleginnen helfen kann — vor allem denen, die neu im Land sind. Ich weiß, wie schwer der Anfang ist.</p>`,
      items: [
        { n: 1, prompt: "Frau Osei hat in Ghana in der Pflege gearbeitet. (R/F)", answers: ["R"], display: "R" },
        { n: 2, prompt: "Sie ist direkt aus Ghana nach Österreich gekommen. (R/F)", answers: ["F"], display: "F", why: "zwei Jahre Italien dazwischen" },
        { n: 3, prompt: "In Österreich hat sie zuerst in Innsbruck gelebt. (R/F)", answers: ["F"], display: "F", why: "zuerst Salzburg" },
        { n: 4, prompt: "Ihre Ausbildung wurde sofort anerkannt. (R/F)", answers: ["F"], display: "F" },
        { n: 5, prompt: "Sie unterstützt gern neue Kolleginnen. (R/F)", answers: ["R"], display: "R" },
      ],
    },
  ],
};

const SCHREIBEN_B1 = {
  intro:
    "<b>40 Minuten, eine E-Mail, 45 Punkte.</b> Du bekommst zwei Varianten und wählst <b>eine</b>: Variante A ist privat (im Modellsatz: ein Kollege, den du ins Gartenhaus eingeladen hast), Variante B formell (eine Förderstelle, die noch Unterlagen braucht). In beiden Fällen antwortest du auf eine Nachricht und musst <b>vier Punkte</b> behandeln — plus Anrede, Einleitung und Schluss.",
  format: {
    rules: [
      {
        title: "Was dich erwartet",
        body: `
          <p>Jede Variante hat dieselbe Form: eine <b>Situation</b>, eine <b>Nachricht</b>, die du bekommen hast, und <b>vier Leitpunkte</b> für deine Antwort.</p>
          <p>Dazu immer der Satz: <em>„Schreiben Sie eine Anrede, eine passende Einleitung und einen passenden Schluss.“</em> Diese drei Teile werden mitbewertet.</p>
          <p>Bewertet wird die <b>Reinschrift</b> auf dem Aufgabenblatt. Konzeptpapier bekommst du, aber was dort steht, zählt nicht.</p>
        `,
        note: "Der Modellsatz gibt keine Wortzahl vor. Rechne mit etwa 100–150 Wörtern: vier Leitpunkte mit je zwei, drei Sätzen plus Rahmen.",
      },
      {
        title: "Welche Variante?",
        body: `
          <p><b>Variante A (privat)</b> — du duzt, der Ton ist locker. Leichter, wenn du gern erzählst und planst.</p>
          <p><b>Variante B (formell)</b> — Sie-Form, feste Formeln, ein Amt oder eine Firma. Leichter, wenn du die Formeln sicher kannst: Sie sind auswendig lernbar und deshalb sichere Punkte.</p>
          <p>Lies beide <b>ganz</b>, bevor du wählst. Nimm die, bei der du zu <b>allen vier</b> Punkten sofort etwas weißt.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Privat oder formell",
        head: ["", "Variante A — privat", "Variante B — formell"],
        rows: [
          ["Anrede", "Lieber Thomas, / Liebe Anna,", "Sehr geehrte Frau Lauter, / Sehr geehrte Damen und Herren,"],
          ["Einleitung", "danke für deine Nachricht! Ich freue mich, dass …", "vielen Dank für Ihr Schreiben vom … / Ich beziehe mich auf …"],
          ["Pronomen", "du, dich, dir, dein", "Sie, Ihnen, Ihr (groß!)"],
          ["Bitte", "Kannst du …? Bring doch …", "Könnten Sie bitte …? Ich wäre Ihnen dankbar, wenn …"],
          ["Schluss", "Ich freue mich auf dich! Schreib mir bald.", "Für Rückfragen stehe ich gern zur Verfügung."],
          ["Gruß", "Liebe Grüße / Bis bald", "Mit freundlichen Grüßen"],
        ],
      },
    ],
  },
  strategy: {
    rules: [
      {
        title: "Strategie 1 — Ein Absatz pro Leitpunkt",
        body: `
          <p>Vier Leitpunkte = vier Absätze. So sieht die Prüferin sofort, dass alles da ist, und du vergisst nichts. Fehlt ein Punkt, verlierst du mehr als für jeden Grammatikfehler.</p>
        `,
      },
      {
        title: "Strategie 2 — Begründen und verbinden",
        body: `
          <p>B1 heißt: nicht nur <em>was</em>, sondern auch <em>warum</em>. Verbinde jeden Leitpunkt mit einem Grund oder Detail: <em>weil, deshalb, denn, damit, außerdem</em>. Eine Liste kurzer Hauptsätze wirkt A2.</p>
        `,
      },
      {
        title: "Strategie 3 — Zeit einteilen",
        body: `
          <p><b>5 Min</b> lesen und wählen · <b>5 Min</b> Stichpunkte zu den vier Punkten · <b>25 Min</b> schreiben · <b>5 Min</b> kontrollieren: Verbstellung, Groß-/Kleinschreibung, Sie/du einheitlich.</p>
        `,
      },
    ],
    tables: [],
  },
  training: [
    {
      id: "b1s-a",
      kind: "writing",
      title: "Training A — Variante A: eine Einladung organisieren",
      minWords: 100,
      task: `
        <p><b>Situation.</b> Du hast eine Kollegin aus dem Deutschkurs zum Grillen auf deine Terrasse eingeladen. Sie antwortet:</p>
        <p style="color:var(--ink-soft)">„Danke für die Einladung, ich komme sehr gern! Darf ich meinen Freund mitbringen? Und was soll ich mitnehmen? Wie komme ich am besten zu dir — ich habe kein Auto. Liebe Grüße, Mira“</p>
        <p>Schreib Mira eine E-Mail. Behandle <b>alle vier Punkte</b>:</p>
        <p>• Darf ihr Freund mitkommen?<br>
           • Was soll Mira mitbringen?<br>
           • Wie kommt sie ohne Auto zu dir?<br>
           • Was macht ihr außer Grillen?</p>
        <p>Schreib eine Anrede, eine passende Einleitung und einen passenden Schluss.</p>
      `,
      points: [
        { label: "Anrede und Einleitung", triggers: ["liebe mira", "hallo mira", "danke"] },
        { label: "1. Freund darf mitkommen", triggers: ["freund", "mitbringen", "mitkommen"] },
        { label: "2. Was Mira mitbringt", triggers: ["salat", "getränke", "nachspeise", "kuchen", "bring", "mitnehmen"] },
        { label: "3. Anreise ohne Auto", triggers: ["straßenbahn", "bus", "u-bahn", "station", "haltestelle", "zug", "fahr"] },
        { label: "4. Programm", triggers: ["spielen", "musik", "garten", "tanzen", "spazieren"] },
        { label: "Schluss und Gruß", triggers: ["freue mich", "bis samstag", "liebe grüße", "bis bald"] },
      ],
      tips: "Die Häkchen prüfen nur Stichwörter. In der Prüfung zählt, dass jeder Punkt in ganzen, verbundenen Sätzen beantwortet ist.",
      model: `<b>Musterlösung (ca. 120 Wörter):</b>
        <p style="margin-top:0.5rem">Liebe Mira,<br>
        danke für deine schnelle Antwort! Ich freue mich sehr, dass du kommst.<br><br>
        Natürlich kannst du deinen Freund mitbringen. Je mehr Leute, desto lustiger!<br><br>
        Fleisch und Getränke kaufe ich selbst. Könntest du vielleicht einen Salat machen? Das wäre toll, denn ich habe am Samstag wenig Zeit.<br><br>
        Zu mir kommst du am besten mit der Straßenbahn Linie 6. Steig an der Haltestelle „Kirchengasse“ aus, von dort sind es nur fünf Minuten zu Fuß. Wenn du willst, hole ich euch ab.<br><br>
        Nach dem Essen können wir Karten spielen oder im Park spazieren gehen, wenn das Wetter schön ist.<br><br>
        Ich freue mich auf euch!<br>
        Liebe Grüße<br>
        Amir</p>`,
    },
    {
      id: "b1s-b",
      kind: "writing",
      title: "Training B — Variante B: Antwort an ein Amt",
      minWords: 100,
      task: `
        <p><b>Situation.</b> Du hast beim AMS einen Deutschkurs beantragt. Du bekommst diese Antwort:</p>
        <p style="color:var(--ink-soft)">„Sehr geehrte Damen und Herren, Ihr Antrag wurde genehmigt. Der Kurs beginnt am 3. März. Bitte bringen Sie zum ersten Termin Ihren Ausweis und eine Bestätigung Ihres Arbeitgebers mit. Teilen Sie uns bitte mit, ob Sie den Vormittags- oder den Abendkurs besuchen möchten. Mit freundlichen Grüßen, K. Wallner“</p>
        <p>Schreib Frau Wallner eine E-Mail. Behandle <b>alle vier Punkte</b>:</p>
        <p>• Bedanke dich für die Nachricht.<br>
           • Welchen Kurs wählst du, und warum?<br>
           • Die Bestätigung des Arbeitgebers hast du noch nicht.<br>
           • Frag, ob du sie später nachreichen kannst.</p>
        <p>Schreib eine Anrede, eine passende Einleitung und einen passenden Schluss.</p>
      `,
      points: [
        { label: "Formelle Anrede", triggers: ["sehr geehrte"] },
        { label: "1. Dank", triggers: ["vielen dank", "danke", "bedanke"] },
        { label: "2. Kurswahl mit Grund", triggers: ["abendkurs", "vormittagskurs", "weil", "denn"] },
        { label: "3. Bestätigung fehlt", triggers: ["bestätigung", "noch nicht", "leider"] },
        { label: "4. Nachreichen", triggers: ["nachreichen", "später", "nachbringen", "ob ich"] },
        { label: "Formeller Gruß", triggers: ["mit freundlichen grüßen"] },
      ],
      tips: "Sie, Ihnen, Ihr immer groß. Und kein „Hallo“ — die Anrede ist ein Bewertungspunkt.",
      model: `<b>Musterlösung (ca. 110 Wörter):</b>
        <p style="margin-top:0.5rem">Sehr geehrte Frau Wallner,<br>
        vielen Dank für Ihre Nachricht und die gute Neuigkeit.<br><br>
        Ich möchte gern den Abendkurs besuchen, weil ich tagsüber bis 16 Uhr arbeite.<br><br>
        Leider habe ich die Bestätigung meines Arbeitgebers noch nicht bekommen. Mein Chef ist bis Ende Februar im Urlaub.<br><br>
        Deshalb möchte ich fragen, ob ich die Bestätigung auch später nachreichen kann. Ich könnte sie Ihnen in der ersten Kurswoche per E-Mail schicken. Den Ausweis bringe ich natürlich zum ersten Termin mit.<br><br>
        Für Rückfragen stehe ich Ihnen gern zur Verfügung.<br>
        Mit freundlichen Grüßen<br>
        Amir Haddad</p>`,
    },
  ],
};

const SPRECHEN_B1 = {
  intro:
    "<b>Ca. 15 Minuten, 3 Aufgaben, 75 Punkte</b> — und hier gibt es eine eigene Grenze: Du brauchst <b>mindestens 45 Punkte</b> (60 %), sonst ist die mündliche Prüfung nicht bestanden. Vorher hast du <b>10 Minuten Vorbereitung</b> mit Notizpapier. Meist sprichst du zu zweit mit einer anderen Person, manchmal allein mit einer Prüferin.",
  format: {
    rules: [
      {
        title: "Was dich erwartet",
        body: `
          <p>Zu Beginn ein kurzes Aufwärmgespräch — das wird <b>nicht</b> bewertet.</p>
          <p><b style="color:var(--accent)">Aufgabe 1 — Kontaktaufnahme.</b> Ihr lernt euch kennen und stellt einander Fragen: Name, Wohnort, Sprachen, gelernter Beruf, Hobbys … Die Prüferin kann nachfragen.</p>
          <p><b style="color:var(--accent)">Aufgabe 2 — Gespräch über ein Thema.</b> Jede Seite bekommt ein Blatt mit <b>drei kurzen Meinungen</b> aus einer Zeitung zum selben Thema (im Modellsatz: „Mit oder ohne Auto in der Stadt?“). Erst berichtet jede Person über ihre Informationen, dann diskutiert ihr und sagt eure eigene Meinung.</p>
          <p><b style="color:var(--accent)">Aufgabe 3 — Gemeinsam eine Aufgabe lösen.</b> Ein Alltagsproblem, das ihr zusammen löst (im Modellsatz: Wer passt in der letzten Ferienwoche auf die Kinder auf?). Ihr habt Stichpunkte; ihr müsst Vorschläge machen, reagieren und euch einigen.</p>
        `,
      },
      {
        title: "Was bewertet wird",
        body: `
          <p>Zwei Prüfende bewerten unabhängig voneinander und einigen sich dann. Es zählt: Hast du die Aufgabe erfüllt, reagierst du auf dein Gegenüber, wie flüssig und wie korrekt sprichst du, wie groß ist dein Wortschatz.</p>
          <p>In Aufgabe 2 und 3 heißt „Aufgabe erfüllt“ vor allem: <b>Gespräch</b>, nicht Monolog. Frag zurück, reagiere auf Argumente.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Sprechen im Überblick",
        head: ["Aufgabe", "Was ihr tut", "Wichtige Redemittel"],
        rows: [
          ["1 Kontaktaufnahme", "einander kennenlernen, Fragen stellen", "Woher kommst du? Was hast du gelernt? Und du?"],
          ["2 Gespräch über ein Thema", "Informationen berichten, Meinung sagen, diskutieren", "Auf meinem Blatt steht … · Ich finde, … · Da hast du recht, aber …"],
          ["3 Gemeinsam lösen", "planen, vorschlagen, einigen", "Wie wäre es, wenn …? · Ich könnte … · Einverstanden, dann machen wir es so."],
        ],
      },
    ],
  },
  strategy: {
    rules: [
      {
        title: "Strategie 1 — Die 10 Minuten Vorbereitung",
        body: `
          <p>Für Aufgabe 2: Fasse jede der drei Meinungen in <b>einem Satz in eigenen Worten</b> zusammen, und notiere deine eigene Meinung mit einem Beispiel aus deinem Leben.</p>
          <p>Für Aufgabe 3: Schreib zu jedem Stichpunkt <b>einen Vorschlag</b>. Dann hast du immer etwas zu sagen, wenn das Gespräch stockt.</p>
          <p>Nur Stichwörter, keine ganzen Sätze — ablesen wirkt schlecht.</p>
        `,
      },
      {
        title: "Strategie 2 — Berichten mit indirekter Rede",
        body: `
          <p>In Aufgabe 2 sollst du über die Informationen <b>berichten</b>, nicht vorlesen:</p>
          <p><span class="mono">John meint, dass Autos schlecht für die Umwelt sind.<br>
             Für Erika ist die Jahreskarte die beste Lösung, weil sie billig ist.<br>
             Maja dagegen braucht das Auto, denn …</span></p>
        `,
      },
      {
        title: "Strategie 3 — Den Partner einbeziehen",
        body: `
          <p>Jede Äußerung endet idealerweise mit einer Frage oder einer Reaktion: <em>Was meinst du? · Wie ist das bei dir? · Passt dir das?</em></p>
          <p>Ist dein Partner schwächer, hilf ihm — das zählt als gute Interaktion, nicht als Schwäche.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Redemittel für Aufgabe 2 und 3",
        head: ["Funktion", "Redemittel"],
        rows: [
          ["berichten", "Auf meinem Blatt steht, dass … · Laut … · Eine Person meint, …"],
          ["Meinung", "Ich bin der Meinung, dass … · Meiner Meinung nach … · Ich finde es wichtig, dass …"],
          ["zustimmen", "Da hast du recht. · Das sehe ich genauso. · Genau!"],
          ["widersprechen", "Das sehe ich anders. · Ja, schon, aber … · Ich bin nicht sicher, ob …"],
          ["vorschlagen", "Wie wäre es, wenn …? · Wir könnten … · Ich schlage vor, dass …"],
          ["ablehnen", "Das geht leider nicht, weil … · Am Dienstag kann ich nicht, aber …"],
          ["einigen", "Gut, dann machen wir es so. · Einverstanden. · Also: …"],
        ],
      },
    ],
  },
  training: [
    {
      id: "b1sp1",
      kind: "reveal",
      title: "Training A — Kontaktaufnahme",
      lede: "Beantworte jede Frage laut in zwei, drei Sätzen. Dann stell die Frage zurück. Aufdecken zum Vergleichen.",
      items: [
        { n: 1, frag: "„Wo wohnst du, und wie gefällt es dir dort?“", label: "Beispiel", answer: "Ich wohne in Wien im 7. Bezirk, seit drei Jahren. Mir gefällt es sehr, weil alles in der Nähe ist — Geschäfte, Parks, die U-Bahn. Und du, wo wohnst du?" },
        { n: 2, frag: "„Welche Sprachen sprichst du?“", label: "Beispiel", answer: "Meine Muttersprache ist Englisch. Deutsch lerne ich seit zwei Jahren, und ein bisschen Französisch kann ich noch aus der Schule." },
        { n: 3, frag: "„Was hast du gelernt? Was machst du beruflich?“", label: "Beispiel", answer: "Ich habe Informatik studiert und arbeite als Softwareentwickler. Im Moment arbeite ich meistens von zu Hause aus." },
        { n: 4, frag: "„Was machst du in deiner Freizeit?“", label: "Beispiel", answer: "Ich laufe gern, am liebsten am Donaukanal. Im Winter fahre ich manchmal Ski — das habe ich erst hier in Österreich gelernt." },
      ],
    },
    {
      id: "b1sp2",
      kind: "reveal",
      title: "Training B — Gespräch über ein Thema",
      lede: "Thema: „Sollen Kinder ein eigenes Handy haben?“ Deine drei Meinungen: Lena (35): „Mit Handy weiß ich immer, wo meine Tochter ist.“ · Paul (16): „Ohne Handy bist du in der Klasse ein Außenseiter.“ · Frau Gruber (62): „Kinder sollten draußen spielen, nicht auf einen Bildschirm schauen.“",
      items: [
        { n: 1, frag: "Berichte über Lena.", label: "Beispiel", answer: "Lena findet ein Handy wichtig, weil sie dann immer weiß, wo ihre Tochter ist. Für sie geht es also um Sicherheit." },
        { n: 2, frag: "Berichte über Paul und Frau Gruber.", label: "Beispiel", answer: "Paul meint, dass man ohne Handy in der Klasse ein Außenseiter ist. Frau Gruber sieht das ganz anders: Sie findet, Kinder sollten lieber draußen spielen." },
        { n: 3, frag: "Sag deine eigene Meinung, mit Beispiel.", label: "Beispiel", answer: "Ich bin der Meinung, dass ein Handy ab etwa zwölf Jahren sinnvoll ist. Mein Neffe hat mit zehn eins bekommen, und er war dann jeden Tag stundenlang online. Was denkst du?" },
        { n: 4, frag: "Dein Partner sagt: „Ich finde, Kinder brauchen erst mit 16 ein Handy.“ Reagiere.", label: "Beispiel", answer: "Da hast du teilweise recht. Aber mit 16 ist es vielleicht zu spät — die anderen haben dann schon jahrelang eins. Vielleicht wäre ein einfaches Handy ohne Internet ein Kompromiss?" },
      ],
    },
    {
      id: "b1sp3",
      kind: "reveal",
      title: "Training C — Gemeinsam eine Aufgabe lösen",
      lede: "Situation: Eine Kollegin hat ihren letzten Arbeitstag. Ihr organisiert zu zweit eine kleine Abschiedsfeier. Stichpunkte: Wann? · Wo? · Essen? · Geschenk? · Wer macht was?",
      items: [
        { n: 1, frag: "Mach einen Vorschlag zum Zeitpunkt.", label: "Beispiel", answer: "Wie wäre es mit Freitag nach der Arbeit, so um halb fünf? Da haben die meisten Zeit. Was meinst du?" },
        { n: 2, frag: "Dein Partner will die Feier in einem Restaurant. Reagiere mit einer Alternative.", label: "Beispiel", answer: "Ein Restaurant ist schön, aber ziemlich teuer für alle. Wir könnten doch im Besprechungsraum feiern und selbst etwas mitbringen." },
        { n: 3, frag: "Schlag ein Geschenk vor.", label: "Beispiel", answer: "Sie wandert doch so gern. Wir könnten zusammenlegen und ihr einen Gutschein für ein Sportgeschäft kaufen." },
        { n: 4, frag: "Verteilt die Aufgaben.", label: "Beispiel", answer: "Ich kümmere mich um den Gutschein und sammle das Geld ein. Könntest du die Kollegen einladen und fragen, wer was zum Essen mitbringt?" },
        { n: 5, frag: "Fasst das Ergebnis zusammen.", label: "Beispiel", answer: "Gut, dann machen wir es so: Freitag um halb fünf im Besprechungsraum, jeder bringt etwas mit, und ich besorge den Gutschein. Super!" },
      ],
    },
  ],
};

export const SKILLS_B1 = {
  "b1-lesen-sprachbausteine": LESEN_SB,
  "b1-hoeren": HOEREN_B1,
  "b1-schreiben": SCHREIBEN_B1,
  "b1-sprechen": SPRECHEN_B1,
};

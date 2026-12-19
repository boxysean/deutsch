// B1 grammar, part 4 — the last four topics on the route.
//
// Same sourcing as parts 1–3: the selection is from the CEFR B1 descriptors,
// the examples lean on the situations of the 2026 ZDÖ B1 Modellsatz (asking an
// office for information, a radio interview, announcements).

export const TOPICS_B1D = {
  "b1-indirekte-fragen": {
    intro:
      "Eine direkte Frage kann am Amt oder in einem formellen Brief zu direkt klingen. Die indirekte Frage ist die höfliche Verpackung: <em>Können Sie mir sagen, <b>wann</b> das Büro geöffnet <b>ist</b>?</em> In Schreiben B und Sprechen 3 ist sie das wichtigste Werkzeug für Rückfragen — und sie ist nichts anderes als ein Nebensatz.",
    rules: [
      {
        title: "Regel 1 — W-Fragen: das Fragewort wird zum Konnektor",
        body: `
          <p>Das Fragewort bleibt, das Verb geht <strong>ans Ende</strong>:</p>
          <p><span class="mono">Wann beginnt der Kurs? → Wissen Sie, <b>wann</b> der Kurs <b>beginnt</b>?<br>
             Wie viel kostet das? → Ich möchte wissen, <b>wie viel</b> das <b>kostet</b>.<br>
             Wo kann ich mich anmelden? → Können Sie mir sagen, <b>wo</b> ich mich anmelden <b>kann</b>?</span></p>
        `,
      },
      {
        title: "Regel 2 — Ja/Nein-Fragen: ob",
        body: `
          <p>Hat die Frage kein Fragewort, nimmt man <b>ob</b>:</p>
          <p><span class="mono">Gibt es noch freie Plätze? → Ich möchte fragen, <b>ob</b> es noch freie Plätze <b>gibt</b>.<br>
             Haben Sie morgen Zeit? → Schreib mir bitte, <b>ob</b> du morgen Zeit <b>hast</b>.</span></p>
        `,
        note: "<b>ob</b> ≠ <b>wenn</b>. <em>Ich weiß nicht, ob er kommt</em> (= kommt er oder nicht?). <em>Wenn er kommt, …</em> ist eine Bedingung.",
      },
      {
        title: "Regel 3 — Typische Einleitungen",
        body: `
          <p>Höflich fragen: <span class="mono">Können Sie mir sagen, … · Wissen Sie, … · Ich würde gern wissen, … · Ich möchte fragen, …</span></p>
          <p>Etwas nicht wissen: <span class="mono">Ich weiß nicht, … · Ich bin nicht sicher, … · Es ist noch unklar, …</span></p>
          <p>Am Ende steht ein Fragezeichen nur, wenn der Hauptsatz selbst eine Frage ist (<em>Können Sie mir sagen, …?</em>).</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Direkt → indirekt",
        head: ["Direkte Frage", "Indirekte Frage"],
        rows: [
          ["Wann ist das Amt geöffnet?", "Können Sie mir sagen, wann das Amt geöffnet ist?"],
          ["Muss ich einen Termin machen?", "Ich möchte wissen, ob ich einen Termin machen muss."],
          ["Welche Unterlagen brauche ich?", "Bitte teilen Sie mir mit, welche Unterlagen ich brauche."],
          ["Kommt Thomas mit dem Auto?", "Ich weiß nicht, ob Thomas mit dem Auto kommt."],
        ],
      },
    ],
    exercises: [
      {
        id: "b1ind1",
        kind: "gap",
        title: "Übung A — ob oder Fragewort?",
        items: [
          { n: 1, prompt: "Können Sie mir sagen, ________ der Zug nach Linz abfährt? <em>(Zeit)</em>", answers: ["wann"] },
          { n: 2, prompt: "Ich möchte wissen, ________ ich einen Rabatt bekomme.", answers: ["ob"] },
          { n: 3, prompt: "Weißt du, ________ die Werkstatt ist? <em>(Ort)</em>", answers: ["wo"] },
          { n: 4, prompt: "Bitte schreib mir, ________ du am Samstag Zeit hast.", answers: ["ob"] },
          { n: 5, prompt: "Ich weiß nicht, ________ der Kurs kostet.", answers: ["wie viel"], alt: [["wie", "viel"]] },
          { n: 6, prompt: "Können Sie mir erklären, ________ ich das Formular ausfüllen muss? <em>(Art und Weise)</em>", answers: ["wie"] },
        ],
      },
      {
        id: "b1ind2",
        kind: "reveal",
        title: "Übung B — Höflich nachfragen",
        lede: "Mach aus der direkten Frage eine indirekte. Laut sagen, dann aufdecken.",
        items: [
          { n: 1, frag: "Wo bekomme ich den Meldezettel?", answer: "Können Sie mir sagen, wo ich den Meldezettel <b>bekomme</b>?" },
          { n: 2, frag: "Brauche ich eine Übersetzung?", answer: "Ich möchte fragen, <b>ob</b> ich eine Übersetzung <b>brauche</b>." },
          { n: 3, frag: "Bis wann muss ich die Unterlagen schicken?", answer: "Könnten Sie mir bitte mitteilen, bis wann ich die Unterlagen schicken <b>muss</b>?", hint: "Modalverb im Nebensatz: ganz ans Ende." },
          { n: 4, frag: "Kann man das Zimmer auch tageweise mieten?", answer: "Ich würde gern wissen, <b>ob</b> man das Zimmer auch tageweise mieten <b>kann</b>." },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Wo steht das Verb in einer indirekten Frage?",
        reveal: "<b>Am Ende</b> — die indirekte Frage ist ein Nebensatz.",
      },
      {
        q: "Was nimmt man bei einer Ja/Nein-Frage?",
        reveal: "<b>ob</b>: Ich weiß nicht, ob er kommt.",
      },
    ],
  },

  "b1-partizipien": {
    intro:
      "In Zeitungstexten und Anzeigen werden Informationen dicht gepackt: <em>gebrauchte Kindermöbel</em>, <em>der lachende Mann</em>, <em>ein abgeschlossenes Studium</em>. Das sind Partizipien, die wie Adjektive vor dem Nomen stehen. Du musst sie vor allem <b>lesen</b> können — in Lesen 3 (Anzeigen) stecken sie in fast jeder Zeile.",
    rules: [
      {
        title: "Regel 1 — Partizip I: was gerade passiert (aktiv)",
        body: `
          <p>Infinitiv + <b>-d</b>, dann die normale Adjektivendung:</p>
          <p><span class="mono">lachen → lachen<b>d</b> → das lachen<b>de</b> Kind <span style="color:var(--ink-soft)">(das Kind, das lacht)</span><br>
             steigen → die steigen<b>den</b> Preise <span style="color:var(--ink-soft)">(die Preise, die steigen)</span></span></p>
          <p>Das Nomen <b>tut</b> etwas, gleichzeitig.</p>
        `,
      },
      {
        title: "Regel 2 — Partizip II: was schon passiert ist (oft passiv)",
        body: `
          <p>Das Partizip II aus dem Perfekt, plus Adjektivendung:</p>
          <p><span class="mono">das <b>geöffnete</b> Fenster <span style="color:var(--ink-soft)">(das Fenster, das geöffnet wurde)</span><br>
             <b>gebrauchte</b> Möbel <span style="color:var(--ink-soft)">(Möbel, die schon benutzt wurden)</span><br>
             eine <b>abgeschlossene</b> Ausbildung</span></p>
          <p>Mit dem Nomen <b>wurde</b> etwas gemacht, vorher.</p>
        `,
        note: "Viele davon sind längst normale Adjektive: <em>bekannt, verheiratet, geschieden, geöffnet, reduziert, gesucht</em>.",
      },
      {
        title: "Regel 3 — Lange Partizipialgruppen auflösen",
        body: `
          <p>In Zeitungen steht zwischen Artikel und Nomen manchmal eine ganze Gruppe:</p>
          <p><span class="mono">die <b>am Donnerstag präsentierte</b> Umfrage</span></p>
          <p>Strategie: Artikel und Nomen zuerst zusammensuchen (<em>die Umfrage</em>), dann alles dazwischen als Relativsatz lesen: <em>die Umfrage, <b>die am Donnerstag präsentiert wurde</b></em>.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Partizip I und II im Vergleich",
        head: ["", "Partizip I", "Partizip II"],
        rows: [
          ["Bildung", "Infinitiv + d", "Partizip II (Perfekt)"],
          ["Bedeutung", "aktiv, gleichzeitig", "passiv / abgeschlossen"],
          ["Beispiel", "die wartenden Kunden", "die reparierte Waschmaschine"],
          ["als Relativsatz", "die Kunden, die warten", "die Waschmaschine, die repariert wurde"],
        ],
      },
    ],
    exercises: [
      {
        id: "b1part1",
        kind: "gap",
        title: "Übung A — Partizip I oder II?",
        lede: "Schreib das Partizip mit der richtigen Endung.",
        items: [
          { n: 1, prompt: "Wir verkaufen ________ Möbel. <em>(gebrauchen)</em>", answers: ["gebrauchte"] },
          { n: 2, prompt: "Die Mutter tröstet das ________ Baby. <em>(weinen)</em>", answers: ["weinende"], why: "das Baby, das (gerade) weint → Partizip I" },
          { n: 3, prompt: "Bitte schließen Sie das ________ Fenster. <em>(öffnen)</em>", answers: ["geöffnete"] },
          { n: 4, prompt: "Die ________ Preise sind ein Problem. <em>(steigen)</em>", answers: ["steigenden"] },
          { n: 5, prompt: "Wir suchen eine Mitarbeiterin mit ________ Ausbildung. <em>(abschließen)</em>", answers: ["abgeschlossener"], why: "mit + Dativ feminin, ohne Artikel → -er" },
          { n: 6, prompt: "Die ________ Kunden werden gebeten, sich anzustellen. <em>(warten)</em>", answers: ["wartenden"] },
        ],
      },
      {
        id: "b1part2",
        kind: "reveal",
        title: "Übung B — als Relativsatz lesen",
        lede: "Löse die Partizipgruppe in einen Relativsatz auf.",
        items: [
          { n: 1, frag: "die reparierte Waschmaschine", answer: "die Waschmaschine, <b>die repariert wurde</b>" },
          { n: 2, frag: "die am Donnerstag präsentierte Studie", answer: "die Studie, <b>die am Donnerstag präsentiert wurde</b>" },
          { n: 3, frag: "ein schnell wachsender Markt", answer: "ein Markt, <b>der schnell wächst</b>" },
          { n: 4, frag: "die stark reduzierten Möbel", answer: "die Möbel, <b>die stark reduziert wurden</b>" },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Was ist der Unterschied zwischen <em>die verändernde</em> und <em>die veränderte</em> Situation?",
        reveal: "<b>verändernd</b> (Partizip I) = die Situation verändert etwas (aktiv). <b>verändert</b> (Partizip II) = die Situation wurde verändert (passiv, schon passiert).",
      },
    ],
  },

  "b1-vermutung": {
    intro:
      "Auf B1 sollst du nicht nur sagen, was ist, sondern auch, was <em>wahrscheinlich</em> ist und was <em>kommen wird</em>. In Sprechen 2 diskutierst du Zukunftsfragen (<em>Wird es in zehn Jahren weniger Autos geben?</em>), und in Hören musst du erkennen, ob jemand etwas sicher weiß oder nur vermutet. Dafür gibt es zwei Werkzeuge: Futur I und Modalverben mit Vermutungsbedeutung.",
    rules: [
      {
        title: "Regel 1 — Futur I: werden + Infinitiv",
        body: `
          <p><span class="mono">Ich <b>werde</b> nächstes Jahr die Prüfung <b>machen</b>.</span></p>
          <p>Im Alltag sagt man Zukunft meist mit <b>Präsens + Zeitangabe</b>: <em>Morgen fahre ich nach Graz.</em> Das Futur nimmt man für <b>Vorsätze</b>, <b>Prognosen</b> und <b>Versprechen</b>:</p>
          <p><span class="mono">Ich <b>werde</b> nie wieder rauchen. · Es <b>wird</b> morgen schneien. · Das <b>wird</b> nicht wieder passieren.</span></p>
        `,
      },
      {
        title: "Regel 2 — Futur I als Vermutung über die Gegenwart",
        body: `
          <p>Mit <em>wohl</em>, <em>sicher</em>, <em>wahrscheinlich</em> drückt das Futur eine <b>Vermutung</b> aus — über jetzt, nicht über morgen:</p>
          <p><span class="mono">Er ist nicht da. Er <b>wird wohl</b> krank <b>sein</b>.</span> <span style="color:var(--ink-soft)">(= Er ist wahrscheinlich krank.)</span></p>
        `,
      },
      {
        title: "Regel 3 — Modalverben: wie sicher bin ich?",
        body: `
          <p>Dieselben Modalverben, neue Bedeutung — eine Skala der Sicherheit:</p>
          <p><b>muss</b> (fast sicher, 90 %) · <span class="mono">Das Licht ist an. Er <b>muss</b> zu Hause sein.</span><br>
             <b>dürfte</b> (wahrscheinlich, 75 %) · <span class="mono">Das <b>dürfte</b> etwa 50 Euro kosten.</span><br>
             <b>kann / könnte</b> (möglich, 50 %) · <span class="mono">Sie <b>könnte</b> im Stau stehen.</span></p>
        `,
        note: "<em>dürfte</em> ist hier Konjunktiv II und heißt <strong>nicht</strong> „darf“. Diese Bedeutung erkennst du am Kontext: eine Schätzung, keine Erlaubnis.",
      },
    ],
    tables: [
      {
        caption: "Sicherheit ausdrücken",
        head: ["Wie sicher?", "Modalverb", "Adverb", "Beispiel"],
        rows: [
          ["ganz sicher", "—", "sicher, bestimmt", "Er kommt bestimmt."],
          ["fast sicher", "müssen", "sicher, wohl", "Er muss im Büro sein."],
          ["wahrscheinlich", "dürfte", "wahrscheinlich", "Das dürfte reichen."],
          ["möglich", "können / könnte", "vielleicht, möglicherweise", "Es könnte regnen."],
          ["unwahrscheinlich", "—", "kaum", "Das schaffen wir kaum."],
        ],
      },
      {
        caption: "werden: Präsens",
        head: ["Person", "werden", "Beispiel"],
        rows: [
          ["ich", "werde", "Ich werde mich bewerben."],
          ["du", "wirst", "Du wirst sehen."],
          ["er/sie/es", "wird", "Es wird regnen."],
          ["wir", "werden", "Wir werden umziehen."],
          ["ihr", "werdet", "Ihr werdet es schaffen."],
          ["sie/Sie", "werden", "Sie werden von uns hören."],
        ],
      },
    ],
    exercises: [
      {
        id: "b1verm1",
        kind: "gap",
        title: "Übung A — werden",
        items: [
          { n: 1, prompt: "Morgen ________ es in ganz Niederösterreich schneien.", answers: ["wird"] },
          { n: 2, prompt: "Ich ________ mich nächste Woche bei Ihnen melden.", answers: ["werde"] },
          { n: 3, prompt: "Ihr ________ die Prüfung bestimmt bestehen.", answers: ["werdet"] },
          { n: 4, prompt: "Er ist nicht ans Telefon gegangen. Er ________ wohl noch schlafen.", answers: ["wird"] },
        ],
      },
      {
        id: "b1verm2",
        kind: "gap",
        title: "Übung B — wie sicher?",
        lede: "Setze ein: muss, dürfte oder könnte.",
        items: [
          { n: 1, prompt: "Alle Fenster sind dunkel. Sie ________ verreist sein. <em>(fast sicher)</em>", answers: ["muss"], alt: ["müssen"] },
          { n: 2, prompt: "Die Reparatur ________ ungefähr 200 Euro kosten. <em>(Schätzung)</em>", answers: ["dürfte"] },
          { n: 3, prompt: "Nimm einen Schirm mit, es ________ regnen. <em>(möglich)</em>", answers: ["könnte"] },
          { n: 4, prompt: "Das ________ ein Fehler der Bank sein. <em>(wahrscheinlich)</em>", answers: ["dürfte"] },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Was bedeutet „Er wird wohl krank sein“ — Zukunft oder Gegenwart?",
        reveal: "<b>Gegenwart</b>: eine Vermutung über jetzt. <em>wohl</em> ist das Signal.",
      },
      {
        q: "Was ist sicherer: <em>Er dürfte zu Hause sein</em> oder <em>Er könnte zu Hause sein</em>?",
        reveal: "<b>dürfte</b> (wahrscheinlich) ist sicherer als <b>könnte</b> (nur möglich).",
      },
    ],
  },

  "b1-wortbildung": {
    intro:
      "Auf B1 begegnen dir in jedem Lesetext Wörter, die du nie gelernt hast — aber die Teile kennst du. <em>Sparquote</em>, <em>Kinderbetreuung</em>, <em>unpünktlich</em>, <em>Selbstständigkeit</em>. Wer Wortbildung versteht, kann solche Wörter <b>erschließen</b> statt zu raten. Das ist keine Grammatik zum Produzieren, sondern eine Lesestrategie.",
    rules: [
      {
        title: "Regel 1 — Komposita: das letzte Wort bestimmt",
        body: `
          <p>Das <b>letzte</b> Wort ist das Grundwort: Es bestimmt die Bedeutung und den <b>Artikel</b>. Alles davor beschreibt es genauer.</p>
          <p><span class="mono">die Kinder + <b>die</b> Betreuung = <b>die</b> Kinderbetreuung<br>
             das Spar(en) + <b>die</b> Quote = <b>die</b> Sparquote<br>
             der Arbeit + s + <b>der</b> Platz = <b>der</b> Arbeitsplatz</span></p>
        `,
        note: "Das <b>-s-</b> in der Mitte (Fugen-s) kommt oft nach -ung, -heit, -keit, -ion, -tät und nach Arbeit: <em>Wohnungsmarkt, Gesundheitszentrum, Arbeitsamt</em>.",
      },
      {
        title: "Regel 2 — Nachsilben machen Nomen und Adjektive",
        body: `
          <p><b>Nomen</b> (immer mit festem Artikel!):<br>
             <span class="mono">-ung → die</span> (wohnen → die Wohnung) · <span class="mono">-heit / -keit → die</span> (sicher → die Sicherheit) · <span class="mono">-er → der</span> (fahren → der Fahrer) · <span class="mono">-in → die</span> (die Fahrerin)</p>
          <p><b>Adjektive:</b><br>
             <span class="mono">-bar</span> = kann man (essbar) · <span class="mono">-los</span> = ohne (arbeitslos) · <span class="mono">-lich / -ig</span> (freundlich, günstig) · <span class="mono">-voll</span> = mit viel (wertvoll)</p>
        `,
        note: "Für den Artikel ist das Gold wert: Alles auf <b>-ung, -heit, -keit, -schaft, -ion, -tät</b> ist <b>die</b>.",
      },
      {
        title: "Regel 3 — Vorsilben ändern die Bedeutung",
        body: `
          <p><span class="mono">un-</span> = Gegenteil: unpünktlich, unfreundlich, die Unsicherheit<br>
             <span class="mono">miss-</span> = falsch: das Missverständnis, missverstehen<br>
             <span class="mono">ver-</span> oft = falsch/weg: sich verfahren, verschlafen, verlieren</p>
          <p>Bei Verben verändern trennbare Vorsilben die Bedeutung stark: <em>kommen → ankommen, bekommen, mitkommen, vorkommen</em>. Diese lernt man einzeln.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Nachsilben und ihr Artikel",
        head: ["Nachsilbe", "Artikel", "Beispiel"],
        rows: [
          ["-ung", "die", "die Bewerbung, die Wohnung"],
          ["-heit / -keit", "die", "die Gesundheit, die Möglichkeit"],
          ["-schaft", "die", "die Nachbarschaft, die Wirtschaft"],
          ["-ion / -tät", "die", "die Information, die Universität"],
          ["-er (Person)", "der", "der Arbeitnehmer, der Lehrer"],
          ["-chen / -lein", "das", "das Mädchen, das Brötchen"],
          ["-ment / -um", "das", "das Dokument, das Zentrum"],
        ],
      },
    ],
    exercises: [
      {
        id: "b1wb1",
        kind: "gap",
        title: "Übung A — Welcher Artikel?",
        lede: "Das letzte Wort oder die Nachsilbe verrät es.",
        items: [
          { n: 1, prompt: "________ Kinderbetreuung", answers: ["die"] },
          { n: 2, prompt: "________ Arbeitsplatz", answers: ["der"] },
          { n: 3, prompt: "________ Selbstständigkeit", answers: ["die"] },
          { n: 4, prompt: "________ Handyvertrag", answers: ["der"] },
          { n: 5, prompt: "________ Schulabschlusszeugnis", answers: ["das"] },
          { n: 6, prompt: "________ Mitgliedschaft", answers: ["die"] },
        ],
      },
      {
        id: "b1wb2",
        kind: "gap",
        title: "Übung B — Wort bilden",
        items: [
          { n: 1, prompt: "Er kommt immer zu spät, er ist sehr ________. <em>(pünktlich, Gegenteil)</em>", answers: ["unpünktlich"] },
          { n: 2, prompt: "Sie hat keine Arbeit, sie ist ________.", answers: ["arbeitslos"] },
          { n: 3, prompt: "Das Wasser kann man trinken, es ist ________.", answers: ["trinkbar"] },
          { n: 4, prompt: "bewerben → die ________", answers: ["Bewerbung"] },
          { n: 5, prompt: "möglich → die ________", answers: ["Möglichkeit"] },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Welcher Teil eines Kompositums bestimmt den Artikel?",
        reveal: "Der <b>letzte</b>: die Kinder + <b>der</b> Garten = <b>der</b> Kindergarten.",
      },
      {
        q: "Welche Nachsilben sind immer feminin?",
        reveal: "<b>-ung, -heit, -keit, -schaft, -ion, -tät</b>.",
      },
    ],
  },
};

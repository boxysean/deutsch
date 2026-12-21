// B1 grammar, part 3 — the declension and sentence-building topics.
//
// As with parts 1 and 2, the selection is from the CEFR B1 descriptors: the
// ZDÖ B1 documents name no grammar syllabus. The emphasis follows the 2026
// Modellsatz. Its Sprachbausteine 1 offers three forms of one word per gap —
// nächste / nächsten / nächster, Meine / Meiner / Meines, mich / mir / sich —
// so endings and cases are what that task actually tests.

export const TOPICS_B1C = {
  "b1-adjektivdeklination": {
    intro:
      "Auf A2 hast du Adjektivendungen im Nominativ und Akkusativ gelernt. Auf B1 kommen Dativ und Genitiv dazu — und vor allem sollst du die Endung <b>schnell</b> treffen. Sprachbausteine 1 im Modellsatz bietet bei einer Lücke genau drei Formen an: <em>nächste · nächsten · nächster</em>. Wer das System kennt, löst so eine Lücke in fünf Sekunden. Das System ist kleiner, als es aussieht: es gibt nur <b>zwei</b> Fragen.",
    rules: [
      {
        title: "Regel 1 — Zeigt der Artikel den Kasus schon?",
        body: `
          <p>Die Endung des Adjektivs hat nur eine Aufgabe: Sie zeigt Genus und Kasus, <strong>wenn der Artikel es nicht schon tut</strong>.</p>
          <p><b>Bestimmter Artikel</b> (der, die, das, dieser, jeder …) zeigt immer alles → das Adjektiv nimmt die schwache Endung <b>-e</b> oder <b>-en</b>.<br>
             <span class="mono">der neu<b>e</b> Job · mit dem neu<b>en</b> Job</span></p>
          <p><b>Kein Artikel</b> → das Adjektiv übernimmt die Endung, die der Artikel gehabt hätte.<br>
             <span class="mono">mit frisch<b>em</b> Brot</span> <span style="color:var(--ink-soft)">(wie dem)</span> · <span class="mono">kalt<b>es</b> Wasser</span> <span style="color:var(--ink-soft)">(wie das)</span></p>
        `,
        note: "Daher der Merksatz: <strong>Einer muss es zeigen.</strong> Entweder der Artikel oder das Adjektiv — aber mindestens einer.",
      },
      {
        title: "Regel 2 — Nach dem bestimmten Artikel: fast immer -en",
        body: `
          <p>Nach <em>der / die / das</em> gibt es nur zwei Endungen. <b>-e</b> steht an genau fünf Stellen: Nominativ Singular (alle drei Genera) und Akkusativ Singular feminin und neutral.</p>
          <p>Überall sonst — Akkusativ maskulin, ganzer Dativ, ganzer Genitiv, ganzer Plural — steht <b>-en</b>.</p>
          <p><span class="mono">Ich sehe den nett<b>en</b> Mann. · Ich helfe der nett<b>en</b> Frau. · die nett<b>en</b> Leute</span></p>
        `,
        note: "Im Dativ ist es immer <b>-en</b>, egal mit welchem Artikel. Das allein löst die Hälfte aller Lücken in einem Brief: <em>mit meinem neu<b>en</b> Auto, in der nächst<b>en</b> Woche</em>.",
      },
      {
        title: "Regel 3 — Nach ein / kein / mein: drei Lücken",
        body: `
          <p>Der unbestimmte Artikel verrät an drei Stellen <strong>nichts</strong>, weil er keine Endung hat: <em>ein</em> (Nom. mask.), <em>ein</em> (Nom. neutr.), <em>ein</em> (Akk. neutr.).</p>
          <p>Genau dort springt das Adjektiv ein: <span class="mono">ein neu<b>er</b> Kollege · ein klein<b>es</b> Kind · ich habe ein klein<b>es</b> Kind</span>.</p>
          <p>Überall sonst verhält es sich wie nach <em>der</em>: <span class="mono">eine neu<b>e</b> Wohnung · mit einem neu<b>en</b> Kollegen</span>.</p>
        `,
      },
      {
        title: "Regel 4 — Komparativ und Superlativ vor dem Nomen",
        body: `
          <p>Steigerung und Endung stapeln sich: erst die Steigerung, dann die normale Endung.</p>
          <p><span class="mono">ein billig<b>er</b> Tarif → ein billig<b>er</b><b>er</b> Tarif → der billig<b>st</b><b>e</b> Tarif</span></p>
          <p>Nach dem Verb gibt es dagegen <strong>keine</strong> Endung: <span class="mono">Der Tarif ist billiger. · Dieser Tarif ist <b>am</b> billigsten.</span></p>
        `,
        note: "Unregelmäßig und häufig: gut – besser – am besten · viel – mehr – am meisten · gern – lieber – am liebsten · hoch – höher – am höchsten.",
      },
    ],
    tables: [
      {
        caption: "Nach dem bestimmten Artikel (der, dieser, jeder)",
        lede: "Nur fünf Felder haben -e. Lerne die fünf, der Rest ist -en.",
        head: ["", "maskulin", "feminin", "neutral", "Plural"],
        rows: [
          ["Nom.", "der neu<b>e</b> Job", "die neu<b>e</b> Stelle", "das neu<b>e</b> Büro", "die neu<b>en</b> Jobs"],
          ["Akk.", "den neu<b>en</b> Job", "die neu<b>e</b> Stelle", "das neu<b>e</b> Büro", "die neu<b>en</b> Jobs"],
          ["Dat.", "dem neu<b>en</b> Job", "der neu<b>en</b> Stelle", "dem neu<b>en</b> Büro", "den neu<b>en</b> Jobs"],
          ["Gen.", "des neu<b>en</b> Jobs", "der neu<b>en</b> Stelle", "des neu<b>en</b> Büros", "der neu<b>en</b> Jobs"],
        ],
      },
      {
        caption: "Nach ein / kein / mein",
        lede: "Die drei markierten Felder sind die einzigen, die anders sind als oben.",
        head: ["", "maskulin", "feminin", "neutral", "Plural (meine)"],
        rows: [
          ["Nom.", "ein neu<b>er</b> Job", "eine neu<b>e</b> Stelle", "ein neu<b>es</b> Büro", "meine neu<b>en</b> Jobs"],
          ["Akk.", "einen neu<b>en</b> Job", "eine neu<b>e</b> Stelle", "ein neu<b>es</b> Büro", "meine neu<b>en</b> Jobs"],
          ["Dat.", "einem neu<b>en</b> Job", "einer neu<b>en</b> Stelle", "einem neu<b>en</b> Büro", "meinen neu<b>en</b> Jobs"],
          ["Gen.", "eines neu<b>en</b> Jobs", "einer neu<b>en</b> Stelle", "eines neu<b>en</b> Büros", "meiner neu<b>en</b> Jobs"],
        ],
      },
      {
        caption: "Ohne Artikel",
        lede: "Das Adjektiv trägt die Endung des bestimmten Artikels. Einzige Ausnahme: Genitiv mask./neutr. hat -en, weil das Nomen schon -s zeigt.",
        head: ["", "maskulin", "feminin", "neutral", "Plural"],
        rows: [
          ["Nom.", "frisch<b>er</b> Kaffee", "frisch<b>e</b> Milch", "frisch<b>es</b> Brot", "frisch<b>e</b> Eier"],
          ["Akk.", "frisch<b>en</b> Kaffee", "frisch<b>e</b> Milch", "frisch<b>es</b> Brot", "frisch<b>e</b> Eier"],
          ["Dat.", "frisch<b>em</b> Kaffee", "frisch<b>er</b> Milch", "frisch<b>em</b> Brot", "frisch<b>en</b> Eiern"],
          ["Gen.", "frisch<b>en</b> Kaffees", "frisch<b>er</b> Milch", "frisch<b>en</b> Brotes", "frisch<b>er</b> Eier"],
        ],
      },
    ],
    exercises: [
      {
        id: "b1adj1",
        kind: "gap",
        title: "Übung A — die Endung",
        lede: "Schreib nur die Endung (oder – für keine). Frag zuerst: Zeigt der Artikel den Kasus schon?",
        items: [
          { n: 1, prompt: "Wir haben eine groß___ Wohnung gefunden.", answers: ["e"], why: "eine + Akk. feminin → -e" },
          { n: 2, prompt: "Ich fahre mit dem neu___ Auto in die Arbeit.", answers: ["en"], why: "Dativ → immer -en" },
          { n: 3, prompt: "Das ist ein günstig___ Angebot.", answers: ["es"], why: "ein + neutral, der Artikel zeigt nichts → -es" },
          { n: 4, prompt: "Mein neu___ Kollege kommt aus Graz.", answers: ["er"], why: "mein + Nom. maskulin → -er" },
          { n: 5, prompt: "Wir suchen einen freundlich___ Mitarbeiter.", answers: ["en"], why: "einen zeigt Akk. maskulin → -en" },
          { n: 6, prompt: "Ich trinke gern kalt___ Wasser.", answers: ["es"], why: "kein Artikel, das Wasser → -es" },
          { n: 7, prompt: "Bei schlecht___ Wetter bleiben wir zu Hause.", answers: ["em"], why: "kein Artikel, bei + Dativ neutral (dem) → -em" },
          { n: 8, prompt: "Die nächst___ Woche habe ich frei.", answers: ["e"], why: "die + Nom./Akk. feminin → -e" },
          { n: 9, prompt: "Am Wochenende besuche ich meine alt___ Freunde.", answers: ["en"], why: "Plural nach meine → -en" },
          { n: 10, prompt: "Das ist der billig___ Tarif von allen. <em>(Superlativ)</em>", answers: ["ste"], why: "Superlativ -st- + Nom. nach der → -ste" },
        ],
      },
      {
        id: "b1adj2",
        kind: "gap",
        title: "Übung B — Sprachbausteine-Format",
        lede: "Wie in der Prüfung: drei Formen, eine passt. Schreib die richtige.",
        items: [
          { n: 1, prompt: "Hast du am ________ Samstag Zeit? <em>(nächste / nächsten / nächster)</em>", answers: ["nächsten"], why: "am = an dem → Dativ → -en" },
          { n: 2, prompt: "Ich wünsche mir eine ________ Wohnung. <em>(ruhige / ruhigen / ruhiger)</em>", answers: ["ruhige"] },
          { n: 3, prompt: "Er arbeitet in einem ________ Hotel. <em>(große / großem / großen)</em>", answers: ["großen"], why: "einem zeigt den Dativ schon → -en" },
          { n: 4, prompt: "Dieser Kurs ist ________ als der andere. <em>(besser / bester / besseren)</em>", answers: ["besser"], why: "nach dem Verb sein: keine Endung" },
          { n: 5, prompt: "Mit ________ Grüßen <em>(freundliche / freundlichen / freundlicher)</em>", answers: ["freundlichen"], why: "ohne Artikel, Dativ Plural → -en. Die Formel aus jedem formellen Brief." },
          { n: 6, prompt: "Wir verkaufen ________ Kindermöbel. <em>(gebrauchte / gebrauchten / gebrauchtes)</em>", answers: ["gebrauchte"], why: "ohne Artikel, Akk. Plural (wie die) → -e" },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Was ist die erste Frage, bevor du eine Adjektivendung schreibst?",
        reveal: "<b>Zeigt der Artikel Genus und Kasus schon?</b> Wenn ja (der, dem, den, einem …) → schwach: -e oder -en. Wenn nein (ein, kein Artikel) → das Adjektiv zeigt es: -er, -es, -em …",
      },
      {
        q: "Welche Endung hat ein Adjektiv im Dativ nach einem Artikel?",
        reveal: "Immer <b>-en</b>: dem neuen, der neuen, einem neuen, meinen neuen.",
      },
      {
        q: "Warum heißt es <em>ein neues Büro</em>, aber <em>das neue Büro</em>?",
        reveal: "<em>ein</em> hat keine Endung und verrät nichts über das Neutrum — also zeigt es das Adjektiv mit <b>-es</b>. <em>das</em> zeigt es schon, also reicht <b>-e</b>.",
      },
    ],
  },

  "b1-genitiv": {
    intro:
      "Im Gespräch ersetzt man den Genitiv fast immer durch <em>von</em> + Dativ. In geschriebenen Texten — Zeitungsartikel in Lesen 2, Briefe von Ämtern in Schreiben B — steht er aber überall: <em>die Meinung der Experten</em>, <em>wegen des Wetters</em>, <em>innerhalb einer Woche</em>. Du musst ihn vor allem <b>erkennen</b> und in festen Wendungen selbst benutzen können.",
    rules: [
      {
        title: "Regel 1 — Die Formen: des / der, und ein -s am Nomen",
        body: `
          <p>Maskulin und neutral: <b>des</b> / <b>eines</b>, und das Nomen bekommt <b>-s</b> oder <b>-es</b>.<br>
             <span class="mono">das Auto <b>des</b> Vater<b>s</b> · die Farbe <b>des</b> Haus<b>es</b></span></p>
          <p>Feminin und Plural: <b>der</b> / <b>einer</b>, das Nomen bleibt unverändert.<br>
             <span class="mono">die Wohnung <b>der</b> Familie · die Meinung <b>der</b> Experten</span></p>
          <p><b>-es</b> nimmt man meist bei einsilbigen Nomen und nach s, ß, x, z: <em>des Tages, des Hauses, des Platzes</em>.</p>
        `,
        note: "Schwache Nomen (der Kollege, der Mensch, der Student …) haben -n statt -s: <em>die Meinung <b>des Kollegen</b></em>.",
      },
      {
        title: "Regel 2 — Besitz: Genitiv steht hinter dem Nomen",
        body: `
          <p>Der Genitiv-Teil folgt dem Wort, zu dem er gehört: <span class="mono">die Adresse <b>der Firma</b> · das Ende <b>des Kurses</b></span>.</p>
          <p>Nur Namen stehen davor, ohne Apostroph: <span class="mono"><b>Marias</b> Wohnung · <b>Österreichs</b> Hauptstadt</span>.</p>
          <p>Gesprochen sagt man oft: <span class="mono">die Wohnung <b>von</b> Maria · das Ende <b>vom</b> Kurs</span>. Das ist korrekt und in Sprechen völlig in Ordnung.</p>
        `,
      },
      {
        title: "Regel 3 — Präpositionen mit Genitiv",
        body: `
          <p>Vier sind auf B1 wirklich wichtig:</p>
          <p><b>wegen</b> (Grund) · <b>trotz</b> (Gegensatz) · <b>während</b> (Zeit) · <b>innerhalb / außerhalb</b> (Zeit oder Ort)</p>
          <p><span class="mono"><b>Wegen des</b> Schnees ist die Straße gesperrt.<br>
             <b>Trotz des</b> Regens sind wir gewandert.<br>
             <b>Während der</b> Ferien ist das Amt geschlossen.<br>
             Bitte antworten Sie <b>innerhalb einer</b> Woche.</span></p>
        `,
        note: "<em>wegen</em> = Präposition (+ Nomen), <em>weil</em> = Konnektor (+ Satz). <em>trotz</em> = Präposition, <em>obwohl</em> = Konnektor. Das gleiche Paar, zwei Bauarten.",
      },
    ],
    tables: [
      {
        caption: "Genitiv-Artikel",
        head: ["", "maskulin", "feminin", "neutral", "Plural"],
        rows: [
          ["bestimmt", "des Mann<b>es</b>", "der Frau", "des Kind<b>es</b>", "der Kinder"],
          ["unbestimmt", "eines Mann<b>es</b>", "einer Frau", "eines Kind<b>es</b>", "— (von Kindern)"],
          ["Possessiv", "meines Vater<b>s</b>", "meiner Mutter", "meines Auto<b>s</b>", "meiner Eltern"],
        ],
      },
      {
        caption: "Präposition oder Konnektor?",
        lede: "Gleiche Bedeutung, andere Bauart.",
        head: ["Bedeutung", "Präposition + Genitiv", "Konnektor + Nebensatz"],
        rows: [
          ["Grund", "wegen des Regens", "weil es regnet"],
          ["Gegensatz", "trotz des Regens", "obwohl es regnet"],
          ["Zeit", "während des Kurses", "während der Kurs läuft"],
        ],
      },
    ],
    exercises: [
      {
        id: "b1gen1",
        kind: "gap",
        title: "Übung A — Artikel im Genitiv",
        lede: "Setze den Artikel ein (des, der, eines, einer).",
        items: [
          { n: 1, prompt: "Das ist das Büro ________ Direktorin.", answers: ["der"] },
          { n: 2, prompt: "Wegen ________ Streiks fahren heute keine Züge. <em>(der Streik)</em>", answers: ["des"] },
          { n: 3, prompt: "Trotz ________ Kälte gehen die Kinder raus. <em>(die Kälte)</em>", answers: ["der"] },
          { n: 4, prompt: "Während ________ Unterrichts sind Handys verboten. <em>(der Unterricht)</em>", answers: ["des"] },
          { n: 5, prompt: "Bitte zahlen Sie innerhalb ________ Monats. <em>(ein Monat)</em>", answers: ["eines"] },
          { n: 6, prompt: "Die Meinung ________ Eltern ist mir wichtig.", answers: ["der"], why: "Plural → der" },
          { n: 7, prompt: "Das ist die Wohnung ________ Kollegen. <em>(mein Kollege)</em>", answers: ["meines"], why: "Kollege ist ein schwaches Nomen: meines Kollegen" },
        ],
      },
      {
        id: "b1gen2",
        kind: "gap",
        title: "Übung B — wegen oder weil, trotz oder obwohl?",
        lede: "Schau, was folgt: ein Nomen oder ein ganzer Satz mit Verb?",
        items: [
          { n: 1, prompt: "________ der Baustelle ist die Straße gesperrt.", answers: ["Wegen"], alt: ["wegen"] },
          { n: 2, prompt: "Ich komme später, ________ der Bus Verspätung hat.", answers: ["weil"] },
          { n: 3, prompt: "________ es geregnet hat, war das Fest schön.", answers: ["Obwohl"], alt: ["obwohl"] },
          { n: 4, prompt: "________ des Regens war das Fest schön.", answers: ["Trotz"], alt: ["trotz"] },
          { n: 5, prompt: "________ der Sommerferien ist die Schule geschlossen.", answers: ["Während"], alt: ["während"] },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Wie erkennst du in einem Text, dass ein Genitiv vorliegt?",
        reveal: "<b>des</b>/<b>eines</b> + Nomen mit <b>-(e)s</b>, oder <b>der</b> direkt hinter einem anderen Nomen (die Meinung <b>der</b> Experten), oder nach wegen, trotz, während, innerhalb.",
      },
      {
        q: "Wie sagt man <em>wegen des Wetters</em> im Gespräch?",
        reveal: "Oft mit Dativ: <em>wegen dem Wetter</em> — in Österreich sehr verbreitet. Oder mit Nebensatz: <em>weil das Wetter schlecht ist</em>. Schreib in der Prüfung trotzdem den Genitiv.",
      },
    ],
  },

  "b1-infinitivsaetze": {
    intro:
      "Infinitivsätze machen Sätze kürzer und eleganter, wenn beide Teile dasselbe Subjekt haben. In Schreiben brauchst du sie ständig: <em>Ich habe vor, …zu…</em>, <em>Es ist schwierig, …zu…</em>, <em>Ich bitte Sie, mir … zu schicken</em>. Und <em>um … zu</em> ist der kürzeste Weg, einen Zweck auszudrücken.",
    rules: [
      {
        title: "Regel 1 — zu + Infinitiv ans Ende",
        body: `
          <p>Der Infinitivsatz hat kein eigenes Subjekt. <b>zu</b> steht direkt vor dem Infinitiv, beides ganz am Ende:</p>
          <p><span class="mono">Ich habe keine Zeit, <b>einzukaufen</b>.<br>
             Es ist wichtig, pünktlich <b>zu kommen</b>.<br>
             Ich versuche, jeden Tag Deutsch <b>zu sprechen</b>.</span></p>
          <p>Bei trennbaren Verben steht <b>zu</b> in der Mitte: <span class="mono">an<b>zu</b>rufen, ein<b>zu</b>kaufen, vorbei<b>zu</b>kommen</span>.</p>
        `,
        note: "Modalverben nehmen <strong>kein</strong> zu: <em>Ich muss arbeiten</em>, nicht <em>Ich muss zu arbeiten</em> ✗.",
      },
      {
        title: "Regel 2 — Welche Wörter brauchen zu?",
        body: `
          <p>Typische Auslöser:</p>
          <p><b>Verben:</b> versuchen, vorhaben, anfangen, aufhören, vergessen, beschließen, bitten, empfehlen, erlauben, hoffen</p>
          <p><b>Nomen + haben:</b> Lust haben, Zeit haben, Angst haben, die Möglichkeit haben</p>
          <p><b>Es ist + Adjektiv:</b> es ist wichtig / schwierig / leicht / verboten / möglich</p>
        `,
      },
      {
        title: "Regel 3 — um … zu, ohne … zu, statt … zu",
        body: `
          <p><b>um … zu</b> = Zweck (warum?) · <span class="mono">Ich spare, <b>um</b> ein Auto <b>zu kaufen</b>.</span></p>
          <p><b>ohne … zu</b> = etwas passiert nicht · <span class="mono">Er ist gegangen, <b>ohne</b> sich <b>zu verabschieden</b>.</span></p>
          <p><b>(an)statt … zu</b> = Alternative · <span class="mono"><b>Statt</b> den Bus <b>zu nehmen</b>, gehe ich zu Fuß.</span></p>
          <p>Alle drei nur bei <b>gleichem Subjekt</b>. Bei verschiedenen: <em>damit</em>, <em>ohne dass</em>, <em>statt dass</em>.</p>
        `,
      },
    ],
    tables: [
      {
        caption: "Drei Konstruktionen",
        head: ["Konstruktion", "Bedeutung", "Beispiel", "Bei anderem Subjekt"],
        rows: [
          ["um … zu", "Zweck", "Ich lerne, um die Prüfung zu bestehen.", "damit"],
          ["ohne … zu", "fehlende Handlung", "Er fährt, ohne zu tanken.", "ohne dass"],
          ["statt … zu", "Alternative", "Statt zu kochen, bestellen wir.", "statt dass"],
        ],
      },
    ],
    exercises: [
      {
        id: "b1inf1",
        kind: "gap",
        title: "Übung A — Infinitiv mit zu",
        lede: "Schreib die Verbform mit zu. Achtung bei trennbaren Verben.",
        items: [
          { n: 1, prompt: "Vergiss nicht, die Oma ________! <em>(anrufen)</em>", answers: ["anzurufen"] },
          { n: 2, prompt: "Ich habe vor, im Sommer nach Kärnten ________. <em>(fahren)</em>", answers: ["zu fahren"] },
          { n: 3, prompt: "Es ist verboten, hier ________. <em>(parken)</em>", answers: ["zu parken"] },
          { n: 4, prompt: "Hast du Lust, heute Abend ________? <em>(vorbeikommen)</em>", answers: ["vorbeizukommen"] },
          { n: 5, prompt: "Ich muss morgen früh ________. <em>(aufstehen)</em>", answers: ["aufstehen"], why: "Modalverb → kein zu!" },
          { n: 6, prompt: "Bitte vergessen Sie nicht, das Formular ________. <em>(unterschreiben)</em>", answers: ["zu unterschreiben"], why: "unterschreiben ist nicht trennbar → zu davor" },
        ],
      },
      {
        id: "b1inf2",
        kind: "gap",
        title: "Übung B — um, ohne, statt — oder damit?",
        items: [
          { n: 1, prompt: "Ich mache einen Kurs, ________ mehr Chancen am Arbeitsmarkt zu haben.", answers: ["um"] },
          { n: 2, prompt: "Ich erkläre es dir, ________ du es verstehst.", answers: ["damit"], why: "zwei Subjekte: ich / du" },
          { n: 3, prompt: "Er hat unterschrieben, ________ den Vertrag zu lesen.", answers: ["ohne"] },
          { n: 4, prompt: "________ mit dem Auto zu fahren, nehme ich das Rad.", answers: ["Statt"], alt: ["statt", "Anstatt", "anstatt"] },
          { n: 5, prompt: "Wir fahren früh los, ________ die Kinder rechtzeitig in der Schule sind.", answers: ["damit"] },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Wo steht <em>zu</em> bei <em>einkaufen</em>, wo bei <em>verkaufen</em>?",
        reveal: "einkaufen ist trennbar → ein<b>zu</b>kaufen. verkaufen ist nicht trennbar → <b>zu</b> verkaufen.",
      },
      {
        q: "Wann geht <em>um … zu</em> nicht?",
        reveal: "Wenn die beiden Teile <b>verschiedene Subjekte</b> haben. Dann nimmt man <em>damit</em>.",
      },
    ],
  },

  "b1-verben-praeposition": {
    intro:
      "Auf A2 hast du die häufigsten Verben mit fester Präposition gelernt (warten auf, sich freuen auf). B1 erweitert die Liste und verlangt, dass du sie mit <b>da(r)-</b> und <b>wo(r)-</b> verbindest: <em>Ich freue mich <b>darauf</b>, dich zu sehen.</em> — <em><b>Wofür</b> interessierst du dich?</em> Im Modellsatz steht gleich in Sprachbausteine 2: „Ich interessiere <b>mich dafür</b>.“",
    rules: [
      {
        title: "Regel 1 — Verb, Präposition und Kasus als Paket",
        body: `
          <p>Die Präposition gehört zum Verb und bestimmt den Kasus. Man lernt sie immer mit einem Beispielsatz:</p>
          <p><span class="mono">sich bewerben <b>um</b> + Akk. · Ich bewerbe mich um die Stelle.<br>
             teilnehmen <b>an</b> + Dat. · Ich nehme an dem Kurs teil.<br>
             sich beschweren <b>über</b> + Akk. · Ich beschwere mich über den Lärm.</span></p>
        `,
        note: "Bei <em>an, auf, über, in</em> ist der Kasus nicht vorhersagbar — <em>denken an + Akk.</em>, aber <em>teilnehmen an + Dat.</em>. Mitlernen.",
      },
      {
        title: "Regel 2 — da(r)- verweist auf eine Sache oder einen ganzen Satz",
        body: `
          <p>Statt die Sache zu wiederholen: <span class="mono">Interessierst du dich für Politik? — Ja, ich interessiere mich <b>dafür</b>.</span></p>
          <p>Auf B1 besonders wichtig: <b>da(r)-</b> kündigt einen <b>dass-Satz</b> oder <b>Infinitivsatz</b> an:</p>
          <p><span class="mono">Ich freue mich <b>darauf</b>, <b>dass</b> du kommst.<br>
             Ich warte <b>darauf</b>, eine Antwort <b>zu bekommen</b>.<br>
             Es kommt <b>darauf</b> an, <b>ob</b> ich Zeit habe.</span></p>
        `,
        note: "Bei Personen nie da(r)-: <em>Ich denke an ihn</em>, nicht <em>daran</em>.",
      },
      {
        title: "Regel 3 — wo(r)- in Fragen",
        body: `
          <p>Sache → <b>wo(r)-</b>: <span class="mono"><b>Worauf</b> wartest du? · <b>Wofür</b> interessierst du dich? · <b>Worüber</b> habt ihr gesprochen?</span></p>
          <p>Person → Präposition + <b>wen/wem</b>: <span class="mono"><b>Auf wen</b> wartest du? · <b>Mit wem</b> hast du gesprochen?</span></p>
          <p>Auch in indirekten Fragen: <span class="mono">Ich weiß nicht, <b>worüber</b> er sich ärgert.</span></p>
        `,
      },
    ],
    tables: [
      {
        caption: "B1-Verben mit Präposition",
        lede: "Die mit A2 schon bekannten (warten auf, denken an …) stehen im A2-Haus. Hier die Erweiterung.",
        head: ["Verb + Präposition", "Kasus", "Beispiel"],
        rows: [
          ["sich bewerben um", "Akk.", "Ich bewerbe mich um die Stelle als Verkäuferin."],
          ["sich bewerben bei", "Dat.", "Ich bewerbe mich bei der Firma Haller."],
          ["teilnehmen an", "Dat.", "Ich nehme an einem Deutschkurs teil."],
          ["sich beschweren über", "Akk.", "Er beschwert sich über die Nachbarn."],
          ["sich beschweren bei", "Dat.", "Ich beschwere mich bei der Hausverwaltung."],
          ["sich erkundigen nach", "Dat.", "Ich erkundige mich nach dem Preis."],
          ["sich kümmern um", "Akk.", "Wer kümmert sich um die Kinder?"],
          ["sich entscheiden für", "Akk.", "Ich habe mich für den billigeren Tarif entschieden."],
          ["sich verlassen auf", "Akk.", "Auf ihn kann man sich verlassen."],
          ["abhängen von", "Dat.", "Das hängt vom Wetter ab."],
          ["ankommen auf", "Akk.", "Es kommt darauf an."],
          ["sich beschäftigen mit", "Dat.", "Ich beschäftige mich mit Fotografie."],
          ["sich unterhalten über", "Akk.", "Wir haben uns über den Urlaub unterhalten."],
          ["sich sorgen um", "Akk.", "Sie sorgt sich um ihren Sohn."],
          ["gehören zu", "Dat.", "Das gehört zu meinen Aufgaben."],
          ["sich handeln um", "Akk.", "Es handelt sich um ein Missverständnis."],
          ["sich wenden an", "Akk.", "Bitte wenden Sie sich an das Sekretariat."],
          ["achten auf", "Akk.", "Achten Sie auf Ihre Zähne."],
          ["sich anmelden für / zu", "Akk. / Dat.", "Ich melde mich für den Kurs an."],
          ["zufrieden sein mit", "Dat.", "Die Kollegen sind mit ihm zufrieden."],
        ],
      },
    ],
    exercises: [
      {
        id: "b1vp1",
        kind: "gap",
        title: "Übung A — die Präposition",
        items: [
          { n: 1, prompt: "Ich möchte mich ________ die Stelle als Rezeptionistin bewerben.", answers: ["um"] },
          { n: 2, prompt: "Nimmst du auch ________ dem Ausflug teil?", answers: ["an"] },
          { n: 3, prompt: "Die Nachbarn beschweren sich ________ den Lärm.", answers: ["über"] },
          { n: 4, prompt: "Ob wir fahren, hängt ________ Wetter ab.", answers: ["vom"] },
          { n: 5, prompt: "Bitte wenden Sie sich ________ unsere Hotline.", answers: ["an"] },
          { n: 6, prompt: "Ich habe mich ________ den günstigeren Handytarif entschieden.", answers: ["für"] },
          { n: 7, prompt: "Ich möchte mich ________ den Kurszeiten erkundigen.", answers: ["nach"] },
        ],
      },
      {
        id: "b1vp2",
        kind: "gap",
        title: "Übung B — da(r)- und wo(r)-",
        lede: "Sache oder Person? Ein Wort (darauf) oder zwei (auf ihn)?",
        items: [
          { n: 1, prompt: "________ interessierst du dich? — Für Sport.", answers: ["Wofür"], alt: ["wofür"] },
          { n: 2, prompt: "Ich freue mich ________, dass ihr uns besucht.", answers: ["darauf"], alt: ["darüber"], why: "Zukunft → darauf; schon passiert → darüber" },
          { n: 3, prompt: "________ wartest du? — Auf meine Schwester.", answers: ["Auf wen"], alt: [["auf", "wen"]] },
          { n: 4, prompt: "Hast du an den Termin gedacht? — Ja, ich habe ________ gedacht.", answers: ["daran"] },
          { n: 5, prompt: "________ habt ihr gesprochen? — Über die Arbeit.", answers: ["Worüber"], alt: ["worüber"] },
          { n: 6, prompt: "Ich kümmere mich ________, dass alles pünktlich fertig ist.", answers: ["darum"] },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Wann <em>darauf</em>, wann <em>auf ihn</em>?",
        reveal: "<b>darauf</b> für Sachen und ganze Sätze. <b>auf ihn / auf sie</b> für Personen.",
      },
      {
        q: "Wozu dient <em>darauf</em> in „Ich freue mich darauf, dass du kommst“?",
        reveal: "Es ist ein Platzhalter: Es hält die Präposition fest und kündigt den <b>dass-Satz</b> an, der den Inhalt liefert.",
      },
    ],
  },

  "b1-plusquamperfekt": {
    intro:
      "Das Plusquamperfekt ist die Vergangenheit <em>vor</em> der Vergangenheit. Du brauchst es vor allem mit <b>nachdem</b> — und beim Erzählen: In Hören 2 erzählt jemand seine Lebensgeschichte, in Lesen 2 berichtet ein Artikel, was vorher passiert war. Die Form ist leicht: Perfekt, nur mit <em>hatte</em> / <em>war</em> statt <em>habe</em> / <em>bin</em>.",
    rules: [
      {
        title: "Regel 1 — Die Form: hatte / war + Partizip II",
        body: `
          <p>Genau wie das Perfekt, nur das Hilfsverb im Präteritum:</p>
          <p><span class="mono">Ich <b>habe</b> gegessen. → Ich <b>hatte</b> gegessen.<br>
             Er <b>ist</b> gekommen. → Er <b>war</b> gekommen.</span></p>
          <p>Ob <em>haben</em> oder <em>sein</em>: dieselbe Regel wie beim Perfekt (Bewegung und Zustandsänderung → sein).</p>
        `,
      },
      {
        title: "Regel 2 — Wozu? Zwei Ereignisse in der Vergangenheit ordnen",
        body: `
          <p>Wenn du in der Vergangenheit erzählst und auf etwas <b>noch Früheres</b> zurückgehst:</p>
          <p><span class="mono">Als ich am Bahnhof ankam, <b>war</b> der Zug schon <b>abgefahren</b>.</span></p>
          <p>Zuerst fuhr der Zug ab (Plusquamperfekt), dann kam ich an (Präteritum / Perfekt).</p>
        `,
      },
      {
        title: "Regel 3 — nachdem: die Zeitenfolge",
        body: `
          <p>Nach <b>nachdem</b> steht die Handlung, die <strong>zuerst</strong> passiert ist — eine Zeitstufe früher als im Hauptsatz:</p>
          <p>Hauptsatz <b>Präteritum / Perfekt</b> → nachdem-Satz <b>Plusquamperfekt</b>:<br>
             <span class="mono">Nachdem ich die Lehre <b>abgeschlossen hatte</b>, fand ich eine Stelle.</span></p>
          <p>Hauptsatz <b>Präsens</b> → nachdem-Satz <b>Perfekt</b>:<br>
             <span class="mono">Nachdem ich <b>gegessen habe</b>, gehe ich spazieren.</span></p>
        `,
        note: "Das Gegenstück ist <b>bevor</b>: Dort sind beide Sätze in derselben Zeit. <em>Bevor ich nach Österreich kam, lebte ich in Frankreich.</em>",
      },
    ],
    tables: [
      {
        caption: "Plusquamperfekt",
        head: ["", "mit haben (arbeiten)", "mit sein (fahren)"],
        rows: [
          ["ich", "hatte gearbeitet", "war gefahren"],
          ["du", "hattest gearbeitet", "warst gefahren"],
          ["er/sie/es", "hatte gearbeitet", "war gefahren"],
          ["wir", "hatten gearbeitet", "waren gefahren"],
          ["ihr", "hattet gearbeitet", "wart gefahren"],
          ["sie/Sie", "hatten gearbeitet", "waren gefahren"],
        ],
      },
      {
        caption: "Zeitenfolge mit nachdem",
        head: ["Hauptsatz", "nachdem-Satz", "Beispiel"],
        rows: [
          ["Präsens / Futur", "Perfekt", "Nachdem ich gefrühstückt habe, fahre ich los."],
          ["Präteritum / Perfekt", "Plusquamperfekt", "Nachdem ich gefrühstückt hatte, fuhr ich los."],
        ],
      },
    ],
    exercises: [
      {
        id: "b1plq1",
        kind: "gap",
        title: "Übung A — hatte oder war?",
        items: [
          { n: 1, prompt: "Nachdem er die Prüfung bestanden ________, feierte er mit Freunden.", answers: ["hatte"] },
          { n: 2, prompt: "Als wir ankamen, ________ der Film schon angefangen.", answers: ["hatte"] },
          { n: 3, prompt: "Nachdem sie nach Graz umgezogen ________, suchte sie eine Arbeit.", answers: ["war"] },
          { n: 4, prompt: "Ich ________ den Schlüssel vergessen, deshalb konnte ich nicht hinein.", answers: ["hatte"] },
          { n: 5, prompt: "Nachdem die Kinder eingeschlafen ________, sahen wir fern.", answers: ["waren"] },
        ],
      },
      {
        id: "b1plq2",
        kind: "reveal",
        title: "Übung B — Zwei Sätze mit nachdem verbinden",
        lede: "Was passierte zuerst? Das kommt in den nachdem-Satz. Sag den Satz laut, dann aufdecken.",
        items: [
          { n: 1, frag: "Ich habe Deutsch gelernt. Dann habe ich eine Stelle gefunden. <em>(Präteritum im Hauptsatz)</em>", answer: "Nachdem ich Deutsch <b>gelernt hatte</b>, <b>fand</b> ich eine Stelle." },
          { n: 2, frag: "Herr Bengana kam nach Österreich. Er machte eine Lehre als Tischler.", answer: "Nachdem Herr Bengana nach Österreich <b>gekommen war</b>, machte er eine Lehre als Tischler." },
          { n: 3, frag: "Ich esse. Dann putze ich die Zähne. <em>(Präsens im Hauptsatz)</em>", answer: "Nachdem ich <b>gegessen habe</b>, putze ich die Zähne." },
          { n: 4, frag: "Der Bankomat gab falsche Scheine aus. Die Bank informierte alle Kunden.", answer: "Nachdem der Bankomat falsche Scheine <b>ausgegeben hatte</b>, informierte die Bank alle Kunden." },
        ],
      },
    ],
    selfcheck: [
      {
        q: "Was steht im nachdem-Satz — das frühere oder das spätere Ereignis?",
        reveal: "Das <b>frühere</b>. Und es steht eine Zeitstufe zurück: Plusquamperfekt, wenn der Hauptsatz in der Vergangenheit steht.",
      },
      {
        q: "Wie bildest du das Plusquamperfekt?",
        reveal: "<b>hatte</b> oder <b>war</b> + Partizip II. Die Wahl zwischen haben und sein folgt der Perfekt-Regel.",
      },
    ],
  },
};

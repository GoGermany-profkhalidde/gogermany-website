import type { TippsExercise } from '../types/exam';

function makeTipps(items: Omit<TippsExercise, 'category'>[]): TippsExercise[] {
  return items.map((item) => ({ ...item, category: 'tipps' }));
}

export const TIPPS_EXERCISES: TippsExercise[] = makeTipps([
  // ==========================================
  // NIVEAU A1 (2 Guides)
  // ==========================================
  {
    id: 'a1-tipps-ablauf',
    level: 'A1',
    title: 'TELC Start Deutsch 1 (A1) — Ablauf, Zeiten & Punkte',
    summary:
      'Auf Niveau A1 (Start Deutsch 1) geht es um einfache Alltagskommunikation. Insgesamt gibt es 60 Punkte — bereits ab 36 Punkten (60 %) ist die Prüfung bestanden.',
    examStructure: [
      {
        part: 'Hörverstehen (Teil 1–3)',
        duration: 'ca. 20 Min.',
        points: '15 Punkte',
        focus: 'Kurze Alltagsgespräche, Ansagen im Kaufhaus/Bahnhof und Telefonnachrichten',
      },
      {
        part: 'Leseverstehen (Teil 1–3)',
        duration: '25 Min.',
        points: '15 Punkte',
        focus: 'Kurze Notizen, einfache Anzeigen/Webseiten und Schilder',
      },
      {
        part: 'Schriftlicher Ausdruck',
        duration: '20 Min.',
        points: '15 Punkte',
        focus: 'Formular ausfüllen (5 Angaben) + kurze E-Mail/Notiz (ca. 30 Wörter)',
      },
      {
        part: 'Mündliche Prüfung (Paar/Gruppe)',
        duration: 'ca. 15 Min.',
        points: '15 Punkte',
        focus: 'Sich vorstellen, buchstabieren, um Informationen bitten (Karten)',
      },
    ],
    strategies: [
      {
        heading: 'Lesen & Hören: Schlüsselwörter markieren',
        tips: [
          'Lesen Sie bei Hören Teil 1–3 zuerst die Frage und unterstreichen Sie Zahlen, Uhrzeiten und Orte, bevor die Aufnahme startet.',
          'Bei Lesen Teil 3 (Schilder/Anzeigen): Achten Sie genau auf Öffnungszeiten („montags geschlossen“, „nur bis 14 Uhr“) — dort steckt oft die Lösung.',
        ],
      },
      {
        heading: 'Schreiben & Sprechen: Kurz, klar und vollständig',
        tips: [
          'Schreiben Sie bei der kurzen A1-E-Mail unbedingt zu JEDEM der drei Leitpunkte ein bis zwei einfache Sätze und vergessen Sie Anrede („Liebe/r...“) und Gruß nicht.',
          'Üben Sie im Voraus Ihr Geburtsdatum, Ihre Telefonnummer und das deutsche Alphabet fürs Buchstabieren.',
        ],
      },
    ],
    checklist: [
      'Ich kann meinen Namen, mein Alter, mein Land und meine Telefonnummer flüssig buchstabieren und nennen.',
      'Ich verstehe Uhrzeiten, Preise und Wochentage sicher beim Hören.',
      'Ich kenne den Unterschied zwischen formeller Anrede („Sehr geehrte... / Sie“) und informeller Anrede („Liebe... / du“).',
      'Ich habe mindestens einen kompletten A1-Modelltest mit Zeitlimit geübt.',
    ],
  },
  {
    id: 'a1-tipps-extra-fallen',
    level: 'A1',
    title: 'Extra-Tipps A1: Typische Prüfungsfallen vermeiden',
    isExtra: true,
    summary:
      'Viele Punkte auf A1 gehen nicht wegen fehlender Vokabeln verloren, sondern wegen kleiner Flüchtigkeitsfehler bei Zahlen, Verneinungen und dem Antwortbogen.',
    examStructure: [
      {
        part: 'Schriftliche Gesamtprüfung',
        duration: '65 Min.',
        points: '45 Punkte',
        focus: 'Hören, Lesen und Schreiben direkt nacheinander ohne Pause',
      },
      {
        part: 'Antwortbogen übertragen',
        duration: 'Inklusive',
        points: 'Pflicht',
        focus: 'Alle Kreuzchen sauber mit Bleistift auf den offiziellen Antwortbogen setzen',
      },
    ],
    strategies: [
      {
        heading: 'Vorsicht vor „Zahlendrehern“ beim Hören',
        tips: [
          'Achten Sie genau auf Zahlen wie 14 vs. 40 oder 15 vs. 50 — im Deutschen steht der Einer vor dem Zehner (einundzwanzig = 21).',
          'In Durchsagen wird oft zuerst eine falsche Information korrigiert („Der Zug fährt nicht von Gleis 4, sondern von Gleis 9“). Hören Sie bis zum letzten Satz!',
        ],
      },
      {
        heading: 'Keine Lücke leer lassen',
        tips: [
          'Für falsche Antworten gibt es keinen Punktabzug — raten Sie im Zweifel logisch statt ein Feld leer zu lassen.',
          'Kontrollieren Sie am Ende kurz, ob Sie alle Lösungen richtig vom Aufgabenheft auf den Bogen übertragen haben.',
        ],
      },
    ],
    checklist: [
      'Ich achte bei Durchsagen immer auf nachträgliche Korrekturen („doch / leider erst / nicht mehr“).',
      'Ich überprüfe bei „Schreiben“, ob Anrede, alle 3 Inhaltspunkte und Grußformel stehen.',
      'Ich fülle Lücken immer aus — es gibt keine Minuspunkte.',
    ],
  },

  // ==========================================
  // NIVEAU A2 (2 Guides)
  // ==========================================
  {
    id: 'a2-tipps-ablauf',
    level: 'A2',
    title: 'TELC Deutsch A2 — Prüfungsaufbau & Zeitplan',
    summary:
      'Bei TELC Deutsch A2 weisen Sie solide Grundkenntnisse für Alltag, Reisen und einfache berufliche Situationen nach. Sie benötigen mindestens 60 % sowohl im schriftlichen als auch im mündlichen Teil.',
    examStructure: [
      {
        part: 'Hörverstehen (Teil 1–3)',
        duration: 'ca. 20 Min.',
        points: '20 Punkte',
        focus: 'Alltagsansagen, Radiobeiträge und kurze Gespräche',
      },
      {
        part: 'Leseverstehen & Sprachbausteine',
        duration: '30 Min.',
        points: '20 Punkte',
        focus: 'Alltagstexte, Anzeigen (Teil 1–3) sowie einfache Grammatik im Kontext',
      },
      {
        part: 'Schriftlicher Ausdruck',
        duration: '20 Min.',
        points: '15 Punkte',
        focus: 'Persönliche oder halbformelle Nachricht (ca. 50–70 Wörter)',
      },
      {
        part: 'Mündliche Prüfung',
        duration: 'ca. 15 Min.',
        points: '15 Punkte',
        focus: 'Kennenlernen, Alltagsgespräch & gemeinsames Planen (Termin/Ausflug)',
      },
    ],
    strategies: [
      {
        heading: 'Zeitmanagement bei Lesen & Sprachbausteinen',
        tips: [
          'Teilen Sie die 30 Minuten konsequent ein: max. 20 Minuten für Leseverstehen, 10 Minuten für Sprachbausteine und Kontrolle.',
          'Lesen Sie bei den Sprachbausteinen immer den ganzen Satz bis zum Punkt, weil Präposition oder Verbendstellung am Satzende stehen.',
        ],
      },
      {
        heading: 'Verbindungswörter zeigen A2-Niveau',
        tips: [
          'Verbinden Sie im Brief und beim Sprechen kurze Sätze mit „weil“, „deshalb“, „aber“, „und“ oder „wenn“ — das gibt Pluspunkte bei der Sprache.',
          'Im Sprechen (Gemeinsam etwas planen): Machen Sie aktive Vorschläge („Wollen wir am Samstag...?“, „Wann hast du Zeit?“).',
        ],
      },
    ],
    checklist: [
      'Ich beherrsche das Perfekt (mit haben/sein) und die Wortstellung nach weil, dass, wenn.',
      'Ich kann im Schreiben mindestens 60 Wörter flüssig zu allen Leitpunkten formulieren.',
      'Ich kenne Redemittel zum Vorschlagen, Zustimmen und Ablehnen für die Paarprüfung.',
      'Ich habe die A2-Modelltests geübt.',
    ],
  },
  {
    id: 'a2-tipps-extra-strategie',
    level: 'A2',
    title: 'Extra-Tipps A2: Hören & Schreiben sicher meistern',
    isExtra: true,
    summary:
      'Im Übergang von A1 zu A2 testen Prüfer gezielt Ablenker (Synonyme und Verneinungen) im Hören sowie sichere Satzverbindungen im Schreiben.',
    examStructure: [
      {
        part: 'Bestehensgrenze Schriftlich',
        duration: '70 Min.',
        points: 'mind. 60 %',
        focus: 'Kombiniert Hören, Lesen/Sprachbausteine und Schreiben',
      },
      {
        part: 'Bestehensgrenze Mündlich',
        duration: 'ca. 15 Min.',
        points: 'mind. 60 %',
        focus: 'Kommunikationsfähigkeit zählt stärker als einzelne Grammatikfehler',
      },
    ],
    strategies: [
      {
        heading: 'Synonyme statt identischer Wörter erwarten',
        tips: [
          'Im Hörtext hören Sie oft nicht das exakte Wort der Frage („günstig“ im Text = „nicht teuer / preiswert“ auf dem Blatt).',
          'Bleiben Sie bei einer verpassten Hörfrage ruhig — konzentrieren Sie sich sofort auf die nächste Aufgabe.',
        ],
      },
      {
        heading: 'Schreib-Check in 2 Minuten',
        tips: [
          'Prüfen Sie nach dem Schreiben drei Dinge: 1. Verb an Position 2 (bzw. Ende im Nebensatz), 2. Großschreibung aller Nomen, 3. Alle Leitpunkte beantwortet?',
        ],
      },
    ],
    checklist: [
      'Ich achte auf Synonyme beim Hören und Lesen statt nur auf gleiche Wörter zu warten.',
      'Ich plane vor dem Schreiben 2 Minuten lang stichpunktartig die Reihenfolge.',
      'Ich prüfe beim Korrekturlesen die Großschreibung der Nomen.',
    ],
  },

  // ==========================================
  // NIVEAU B1 (2 Guides)
  // ==========================================
  {
    id: 'b1-tipps-ablauf',
    level: 'B1',
    title: 'TELC Zertifikat Deutsch (B1) — Struktur & Bestehensgrenzen',
    summary:
      'Für die Einbürgerung, Ausbildung oder den Beruf ist TELC B1 der wichtigste Meilenstein. Gesamtpunktzahl: 300 Punkte — mindestens 60 % (180 Punkte, mind. 135 schriftlich + 45 mündlich).',
    examStructure: [
      {
        part: 'Leseverstehen (Teil 1–3)',
        duration: '90 Min. (inkl. SB)',
        points: '75 Punkte',
        focus: 'Teil 1 Global (25 P.), Teil 2 Detail (25 P.), Teil 3 Selektiv (25 P.)',
      },
      {
        part: 'Sprachbausteine (Teil 1–2)',
        duration: 'im 90-Min.-Block',
        points: '30 Punkte',
        focus: 'Teil 1 Grammatik im Brief (15 P.), Teil 2 Wortschatzbank (15 P.)',
      },
      {
        part: 'Hörverstehen (Teil 1–3)',
        duration: 'ca. 30 Min.',
        points: '75 Punkte',
        focus: 'Teil 1 Global (25 P.), Teil 2 Detail/Interview (25 P.), Teil 3 Durchsagen (25 P.)',
      },
      {
        part: 'Schriftlicher Ausdruck',
        duration: '30 Min.',
        points: '45 Punkte',
        focus: 'Persönliche oder halbformelle E-Mail/Antwort (4 Leitpunkte abdecken)',
      },
      {
        part: 'Mündliche Prüfung',
        duration: 'ca. 15 Min.',
        points: '75 Punkte',
        focus: 'Kontaktaufnahme, Gespräch über ein Thema & gemeinsam etwas planen',
      },
    ],
    strategies: [
      {
        heading: 'Warum Leseverstehen Teil 1–3 der größte Punktebringer ist',
        tips: [
          'Lesen Teil 1 (5 Texte = je 5 Punkte!) und Lesen Teil 2 (5 Fragen = je 5 Punkte!): Jeder einzelne Treffer bringt gleich 5 Punkte! Nehmen Sie sich hier besonders viel Sorgfalt.',
          'Bei Lesen Teil 3 gilt die Regel „X“: Meist passen 1 bis 3 Situationen zu KEINER Anzeige („X“) — prüfen Sie jedes Detail (Preis, Ort, Uhrzeit, Alter).',
        ],
      },
      {
        heading: 'Sprachbausteine in 15–20 Minuten lösen',
        tips: [
          'Lassen Sie für die Sprachbausteine rund 15–20 Minuten im 90-Minuten-Block übrig. Achten Sie auf Endungen, Präpositionen und Konnektoren.',
        ],
      },
    ],
    checklist: [
      'Ich weiß, dass bei Lesen Teil 1 & 2 jede Aufgabe 5 Punkte zählt und prüfe doppelt sorgfältig.',
      'Ich beachte bei Lesen Teil 3, dass auch „X“ (keine passende Anzeige) vorkommen kann.',
      'Ich decke im Schreiben B1 alle 4 Leitpunkte in zusammenhängenden Absätzen ab.',
      'Ich trainiere für Sprechen Teil 1–3 regelmäßig mit einem Lernpartner oder den GOGERMANY-Redemitteln.',
    ],
  },
  {
    id: 'b1-tipps-extra-praxis',
    level: 'B1',
    title: 'Extra-Tipps B1: Schreiben & Sprechen auf Top-Niveau',
    isExtra: true,
    summary:
      'In der B1-Praxis unterscheiden kleine Details zwischen „Ausreichend“ und „Sehr gut“: flüssige Übergänge, korrekter Satzbau und aktive Gesprächsführung.',
    examStructure: [
      {
        part: 'Schreiben: Inhalt & Aufbau',
        duration: '30 Min.',
        points: '45 Punkte',
        focus: 'Alle 4 Leitpunkte + logische Verknüpfung + passende Anrede/Gruß',
      },
      {
        part: 'Sprechen Teil 1–3',
        duration: '15 Min.',
        points: '75 Punkte',
        focus: 'Ohne Vorbereitungszeit direkt ins Gespräch starten',
      },
    ],
    strategies: [
      {
        heading: 'Schreiben: Niemals einen Leitpunkt vergessen',
        tips: [
          'Haken Sie in Ihrer Skizze jeden der 4 Leitpunkte ab. Ein vergessener Punkt kostet sofort Punkte in der Kriterienliste.',
          'Nutzen Sie abwechslungsreiche Satzanfänge statt fünfmal mit „Ich...“ zu beginnen („Außerdem möchte ich...“, „Deshalb schlage ich vor...“).',
        ],
      },
      {
        heading: 'Sprechen Teil 2 (Thema): Meinung + eigene Erfahrung',
        tips: [
          'Berichten Sie erst kurz über den vorgegebenen Text („In meinem Text geht es um...“), nennen Sie dann eigene Erfahrungen aus Ihrem Heimatland/Alltag und fragen Sie direkt Ihren Partner.',
        ],
      },
    ],
    checklist: [
      'Ich vermeide Wiederholungen am Satzanfang und baue Nebensätze (weil, obwohl, damit) ein.',
      'Ich kann spontan auf Fragen meines Partners im Gespräch reagieren.',
      'Ich habe die B1-Modelltests unter realen Zeitbedingungen durchgespielt.',
    ],
  },

  // ==========================================
  // NIVEAU B2 (2 Guides)
  // ==========================================
  {
    id: 'b2-tipps-ablauf',
    level: 'B2',
    title: 'TELC Deutsch B2 — Prüfungsstrategie, Zeiten & Punkte',
    summary:
      'TELC B2 prüft sicheres, differenziertes Deutsch für Studium und anspruchsvolle Berufe. Insgesamt 300 Punkte; schriftlich und mündlich müssen unabhängig voneinander zu je 60 % bestanden werden.',
    examStructure: [
      {
        part: 'Leseverstehen (Teil 1–3)',
        duration: '90 Min. (inkl. SB)',
        points: '75 Punkte',
        focus: '5 Texte/10 Überschriften (25 P.), längerer Sachtext (25 P.), 10 Situationen (25 P.)',
      },
      {
        part: 'Sprachbausteine (Teil 1–2)',
        duration: 'im 90-Min.-Block',
        points: '30 Punkte',
        focus: 'Brief-Lückentext Grammatik (15 P.) & Fachtext-Wortbank (15 P.)',
      },
      {
        part: 'Hörverstehen (Teil 1–3)',
        duration: 'ca. 20 Min.',
        points: '75 Punkte',
        focus: 'Nachrichten (einmal!), Radio-Interview (einmal!), Durchsagen (einmal!) — je 2,5–5 P.',
      },
      {
        part: 'Schriftlicher Ausdruck',
        duration: '30 Min.',
        points: '45 Punkte',
        focus: 'Beschwerdebrief oder Informationsbitte (mindestens 150 Wörter, formell)',
      },
      {
        part: 'Mündliche Prüfung',
        duration: 'ca. 15 Min. (+20 Min. Vorb.)',
        points: '75 Punkte',
        focus: 'Präsentation (1,5 Min.), Diskussion über Text (Teil 2), Gemeinsam planen (Teil 3)',
      },
    ],
    strategies: [
      {
        heading: 'Achtung im Hören B2: Alles läuft NUR EINMAL!',
        tips: [
          'Anders als in manchen Kursübungen werden auf TELC B2 alle drei Hörteile nur EINMAL abgespielt.',
          'Nutzen Sie die Einlesepausen vor Teil 2 (ca. 60 Sekunden) konsequent, um alle 10 Aussagen zu überfliegen und Schlüsselwörter (Nomen/Verneinungen) zu markieren.',
        ],
      },
      {
        heading: 'Beschwerdebrief B2 in 30 Minuten meistern',
        tips: [
          'Planen Sie 4 Min. Gliederung + 22 Min. Schreiben + 4 Min. Korrektur. Schreiben Sie formell („Sehr geehrte Damen und Herren“), behandeln Sie mind. 3 Aspekte (bzw. 2 + 1 eigenen), fordern Sie höflich-bestimmt eine Lösung/Erstattung und setzen Sie Datum + Betreffzeile.',
        ],
      },
    ],
    checklist: [
      'Ich beachte, dass im B2-Hörverstehen alle 3 Teile nur EINMAL abgespielt werden.',
      'Ich schreibe im Beschwerdebrief mindestens 160–190 Wörter mit komplettem Briefkopf (Absender, Anschrift, Datum, Betreff).',
      'Ich nutze bei Sprachbausteine Teil 2 das Ausschlussverfahren über Wortarten (Verb/Nomen/Präposition/Adjektiv).',
      'Ich trainiere für Sprechen die 20-minütige Vorbereitungszeit mit Stichpunkten (nicht ablesen!).',
    ],
  },
  {
    id: 'b2-tipps-extra-sprache',
    level: 'B2',
    title: 'Extra-Tipps B2: Höhere Punktzahl durch Nomen-Verb & Redemittel',
    isExtra: true,
    summary:
      'Für ein „Gut“ oder „Sehr gut“ in TELC B2 achten Prüfer auf gehobenen Wortschatz, sichere Konnektoren und professionellen Tonfall — besonders bei Beschwerden und Diskussionen.',
    examStructure: [
      {
        part: 'Lesen & Sprachbausteine Zielzeit',
        duration: '70 Min. Lesen / 20 Min. SB',
        points: '105 Punkte',
        focus: 'Keine Zeit in einem einzigen schwierigen Absatz verlieren',
      },
      {
        part: 'Bewertungskriterium „Spektrum & Richtigkeit“',
        duration: 'Schreiben & Sprechen',
        points: 'Über 50 % der Teilnote',
        focus: 'Abwechslungsreicher Satzbau (Passiv, Relativsätze, Konjunktiv II)',
      },
    ],
    strategies: [
      {
        heading: 'Höfliche Konsequenz im Beschwerdebrief',
        tips: [
          'Vermeiden Sie aggressive Ausdrücke. Nutzen Sie professionelle B2-Formulierungen wie: „Entgegen Ihrer Anzeige musste ich leider feststellen, dass...“, „Ich bitte um eine angemessene Rückerstattung innerhalb von 14 Tagen.“',
        ],
      },
      {
        heading: 'Sprechen Teil 2 & 3: Diskussionskultur',
        tips: [
          'Widersprechen Sie differenziert: „Einerseits verstehe ich Ihren Standpunkt, andererseits muss man bedenken, dass...“.',
        ],
      },
    ],
    checklist: [
      'Ich verwende im Beschwerdebrief sachliche, höfliche Reklamationsformeln.',
      'Ich baue mindestens 2–3 komplexe Strukturen ein (z. B. Passiv, Relativsatz oder Konjunktiv II).',
      'Ich halte die 1,5 Minuten Präsentation in Sprechen Teil 1 frei anhand von Stichworten.',
    ],
  },

  // ==========================================
  // NIVEAU C1 (2 Guides)
  // ==========================================
  {
    id: 'c1-tipps-ablauf',
    level: 'C1',
    title: 'TELC Deutsch C1 / C1 Hochschule — Format, Punkte & Strategie',
    summary:
      'Auf Niveau C1 (insbesondere C1 Hochschule) wird flüssige Wissenschafts- und Bildungssprache auf hohem Abstraktionsniveau gefordert. Gesamtzeit schriftlich: 220 Minuten.',
    examStructure: [
      {
        part: 'Leseverstehen (Teil 1–3)',
        duration: '90 Min. (inkl. SB)',
        points: '48 Punkte',
        focus: 'Textrekonstruktion, wissenschaftliche Fachartikel & Selektivlesung',
      },
      {
        part: 'Sprachbausteine',
        duration: 'im 90-Min.-Block',
        points: '22 Punkte',
        focus: 'Kohärenz, Funktionsverbgefüge, Nominalstil & wissenschaftliche Konnektoren',
      },
      {
        part: 'Hörverstehen (Teil 1–3)',
        duration: 'ca. 40 Min.',
        points: '48 Punkte',
        focus: 'Kurze Stellungnahmen, wissenschaftliches Interview & akademische Vorlesung (Notizen)',
      },
      {
        part: 'Schriftlicher Ausdruck',
        duration: '70 Min.',
        points: '48 Punkte',
        focus: 'Erörterung oder Stellungnahme zu einem gesellschaftlichen/akademischen Thema (ca. 350 Wörter)',
      },
      {
        part: 'Mündliche Prüfung',
        duration: 'ca. 16 Min. (+20 Min. Vorb.)',
        points: '48 Punkte',
        focus: 'Kurzvortrag zu Zitat/Grafik & vertiefte wissenschaftliche Diskussion',
      },
    ],
    strategies: [
      {
        heading: 'Erörterung C1: Struktur vor Länge',
        tips: [
          'Gliedern Sie konsequent: 1. Einleitung mit Hinführung zur Fragestellung, 2. Pro-Argumente mit Begründung & Beispiel, 3. Kontra-Argumente/Einwände mit Abwägung, 4. Differenzierter eigener Schluss.',
          'Nutzen Sie unpersönliche/wissenschaftliche Formulierungen („Es lässt sich feststellen“, „Dem steht jedoch entgegen“) statt bloßer Ich-Sätze.',
        ],
      },
      {
        heading: 'Hörverstehen Teil 3: Stichpunkte mitschreiben',
        tips: [
          'Beim Vortrag auf C1 hören Sie zusammenhängende Informationen schneller als auf B2. Schreiben Sie in Stichwörtern (Pfeile, Abkürzungen), statt ganze Sätze formulieren zu wollen.',
        ],
      },
    ],
    checklist: [
      'Ich plane für die C1-Erörterung 10 Min. Stoffsammlung/Gliederung, 50 Min. Schreiben und 10 Min. Stilkorrektur ein.',
      'Ich beherrsche Nominalisierung, Partizipialattribute und Genitivpräpositionen sicher.',
      'Ich kann ein wissenschaftliches Thema 3 Minuten strukturiert präsentieren und auf kritische Rückfragen reagieren.',
    ],
  },
  {
    id: 'c1-tipps-extra-akademisch',
    level: 'C1',
    title: 'Extra-Tipps C1: Wissenschaftlicher Stil & Argumentation',
    isExtra: true,
    summary:
      'Entscheidend für ein sehr gutes C1-Zeugnis sind präzise Registerwahl, abwechslungsreiche Redemittel und die Fähigkeit, Gegenargumente souverän zu entkräften.',
    examStructure: [
      {
        part: 'Schriftlicher Ausdruck Zielumfang',
        duration: '70 Min.',
        points: '350+ Wörter',
        focus: 'Mindestumfang unbedingt einhalten; Qualität der Argumentationskette zählt doppelt',
      },
      {
        part: 'Mündliche Prüfung Teil 2',
        duration: 'ca. 8 Min.',
        points: 'Interaktion',
        focus: 'Spontanes Kommentieren, Zusammenfassen und Nachfragen',
      },
    ],
    strategies: [
      {
        heading: 'Argumente veredeln statt nur aufzählen',
        tips: [
          'Ersetzen Sie „Erstens / Zweitens“ durch organische Verknüpfungen: „Ein wesentlicher Aspekt liegt darin...“, „Darüber hinaus ist zu berücksichtigen...“, „Zwar mag dieses Argument auf den ersten Blick überzeugen, doch bei näherer Betrachtung...“.',
        ],
      },
      {
        heading: 'Zitat-Interpretation in Sprechen Teil 1',
        tips: [
          'Erklären Sie das Zitat zunächst in eigenen Worten, beleuchten Sie beide Seiten anhand konkreter Beispiele und beziehen Sie abschließend klar Stellung.',
        ],
      },
    ],
    checklist: [
      'Ich vermeide Umgangssprache in der C1-Erörterung und nutze Funktionsverbgefüge gezielt.',
      'Ich wäge mindestens 2 Pro- und 2 Kontra-Argumente mit konkreten Beispielen gegeneinander ab.',
      'Ich habe alle C1-Modelltests unter prüfungsnahen Bedingungen absolviert.',
    ],
  },
]);

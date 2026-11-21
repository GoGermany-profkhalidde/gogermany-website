import type { HoerenExercise } from '../types/exam';

export const C1_HOEREN_FULL: HoerenExercise[] = [
  // ==========================================
  // C1 HÖREN TEIL 1 (Globalverstehen · 5 Meldungen & 5 Fragen)
  // ==========================================
  {
    id: 'c1-hoeren-hochschule',
    level: 'C1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Wissenschaft & Hochschule',
    partLabel: 'Hören C1 · Teil 1 · Meldungen & Kurzberichte',
    instructions:
      'Sie hören fünf kurze wissenschaftliche und hochschulpolitische Meldungen. Entscheiden Sie, ob die jeweilige Aussage richtig oder falsch ist.',
    transcript: [
      {
        speaker: 'Meldung 1 (Forschungsförderung)',
        line: 'Die Deutsche Forschungsgemeinschaft stellt im kommenden Jahr zusätzliche Mittel für interdisziplinäre Klimaprojekte bereit. Antragsberechtigt sind ausdrücklich Verbünde, in denen mindestens zwei verschiedene Fachrichtungen zusammenarbeiten.',
      },
      {
        speaker: 'Meldung 2 (Open Access)',
        line: 'Immer mehr Universitätsbibliotheken verzichten auf teure Einzelabonnements klassischer Fachverlage und finanzieren stattdessen Open-Access-Publikationen, sodass Forschungsergebnisse weltweit kostenfrei abrufbar bleiben.',
      },
      {
        speaker: 'Meldung 3 (Auslandsstudium)',
        line: 'Laut einer aktuellen Erhebung des Akademischen Austauschdienstes bevorzugen Studierende heute häufiger kürzere Sommerakademien im Ausland anstelle ganzer Auslandsjahre, da diese sich leichter in straffe Bachelor-Studienpläne einfügen lassen.',
      },
      {
        speaker: 'Meldung 4 (Laborbetrieb)',
        line: 'Im neuen Chemiezentrum der Technischen Universität wurde ein Wärmerückgewinnungssystem installiert, das die Abwärme großer Kühlaggregate direkt zur Beheizung der angrenzenden Hörsäle nutzt.',
      },
      {
        speaker: 'Meldung 5 (Promotionskolleg)',
        line: 'Das Graduiertenkolleg „Digitale Ethik“ verlängert die Bewerbungsfrist für zwölf Vollzeitstipendien aufgrund des Feiertagswochenendes ausnahmsweise bis zum 10. Juni.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Für die neuen Klimamittel können sich auch einzelne Lehrstühle ohne Partner bewerben.',
        correct: 'falsch',
        explanation: 'Falsch: Voraussetzung ist die Zusammenarbeit mindestens zweier Fachrichtungen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Open-Access-Modelle ermöglichen der Öffentlichkeit einen kostenlosen Zugang zu Studien.',
        correct: 'richtig',
        explanation: 'Richtig: Ergebnisse bleiben weltweit frei abrufbar.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Kurze Sommerprogramme gewinnen an Beliebtheit, weil sie besser in den Studienplan passen.',
        correct: 'richtig',
        explanation: 'Richtig: Sie lassen sich leichter in straffe Bachelorpläne integrieren.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Die Abwärme der Laborkühlung wird im neuen Chemiezentrum ungenutzt abgeleitet.',
        correct: 'falsch',
        explanation: 'Falsch: Sie wird direkt zur Beheizung benachbarter Hörsäle genutzt.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Die Bewerbungsfrist für das Graduiertenkolleg wurde kurzfristig verlängert.',
        correct: 'richtig',
        explanation: 'Richtig: Sie wurde bis zum 10. Juni verlängert.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil1-wirtschaft',
    level: 'C1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Wirtschaft & Digitalisierung',
    partLabel: 'Hören C1 · Teil 1 · Meldungen & Kurzberichte',
    instructions:
      'Sie hören fünf Kurznachrichten aus Wirtschaft, Technik und Arbeitsrecht. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Meldung 1 (Lieferketten)',
        line: 'Zahlreiche Maschinenbauunternehmen verlagern die Fertigung sicherheitskritischer Elektronikbauteile wieder stärker nach Europa, um bei globalen Transportengpässen weniger verwundbar zu sein.',
      },
      {
        speaker: 'Meldung 2 (Rechenzentren)',
        line: 'In Frankfurt verpflichten neue kommunale Vorgaben Betreiber großer Rechenzentren dazu, mindestens einen Teil der entstehenden Abwärme in städtische Fernwärmenetze einzuspeisen.',
      },
      {
        speaker: 'Meldung 3 (Fachkräftesicherung)',
        line: 'Eine Studie des Wirtschaftsinstituts zeigt, dass Betriebe mit betrieblichen Sprachkursen während der Arbeitszeit ausländische Fachkräfte signifikant länger an das Unternehmen binden.',
      },
      {
        speaker: 'Meldung 4 (Urheberrecht & KI)',
        line: 'Mehrere europäische Verlagsverbände fordern verpflichtende Herkunftsnachweise, wenn Sprachmodelle mit urheberrechtlich geschützten Fachartikeln trainiert werden.',
      },
      {
        speaker: 'Meldung 5 (Schienenausbau)',
        line: 'Für den elektronischen Güterverkehr zwischen Rotterdam und dem Alpenraum investieren Deutschland und die Schweiz gemeinsam in schnellere digitale Stellwerke.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Einige Maschinenbauer holen die Produktion wichtiger Elektronik zurück nach Europa, um Lieferketten abzusichern.',
        correct: 'richtig',
        explanation: 'Richtig: Ziel ist geringere Verwundbarkeit bei globalen Transportengpässen.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Frankfurter Rechenzentren dürfen ihre Abwärme künftig nicht mehr an Fernwärmenetze abgeben.',
        correct: 'falsch',
        explanation: 'Falsch: Neue Vorgaben verpflichten sie vielmehr zur teilweisen Einspeisung.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Sprachkurse während der Arbeitszeit erhöhen die langfristige Bindung internationaler Fachkräfte.',
        correct: 'richtig',
        explanation: 'Richtig: Dies belegt die Studie des Wirtschaftsinstituts.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Verlagsverbände lehnen jede Kennzeichnung von Trainingsdaten für KI-Modelle ab.',
        correct: 'falsch',
        explanation: 'Falsch: Sie fordern ausdrücklich verpflichtende Herkunftsnachweise.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Deutschland und die Schweiz modernisieren gemeinsam digitale Stellwerke für den Güterverkehr.',
        correct: 'richtig',
        explanation: 'Richtig: Beide Länder investieren in digitale Stellwerke entlang des Korridors.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil1-kultur',
    level: 'C1',
    category: 'hoeren',
    part: 1,
    title: 'Teil 1 · Kultur, Recht & Umwelt',
    partLabel: 'Hören C1 · Teil 1 · Meldungen & Kurzberichte',
    instructions:
      'Sie hören fünf Meldungen aus Kulturpolitik, Umweltrecht und Medien. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Meldung 1 (Archivdigitalisierung)',
        line: 'Das Bundesarchiv hat über zwei Millionen historische Fotografien und Parlamentsprotokolle hochauflösend digitalisiert und stellt sie ab sofort unter einer offenen Lizenz für Forschung und Lehre bereit.',
      },
      {
        speaker: 'Meldung 2 (Stadtklima)',
        line: 'Immer mehr Städte ersetzen versiegelte Schulhöfe durch wasserdurchlässige Pflastersteine und Schatten spendende Bauminseln, um Hitzewellen im Sommer abzumildern.',
      },
      {
        speaker: 'Meldung 3 (Journalismus)',
        line: 'Ein Verbund regionaler Zeitungen testet gemeinsame Datenredaktionen, sodass auch kleinere Blätter komplexe Recherchen zu Kommunalfinanzen veröffentlichen können.',
      },
      {
        speaker: 'Meldung 4 (Verbraucherrecht)',
        line: 'Nach einer neuen EU-Richtlinie müssen Online-Händler bei Stornierungen künftig eine deutlich sichtbare Widerrufs-Schaltfläche auf derselben Seite wie den Bestellbutton anbieten.',
      },
      {
        speaker: 'Meldung 5 (Kulturförderung)',
        line: 'Statt ausschließlich einzelne Großprojekte zu subventionieren, richtet das Kulturministerium einen dauerhaften Fonds für freie Theaterensembles im ländlichen Raum ein.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die digitalisierten historischen Bestände des Bundesarchivs bleiben ausschließlich zahlenden Museen vorbehalten.',
        correct: 'falsch',
        explanation: 'Falsch: Sie stehen unter offener Lizenz für Forschung und Lehre bereit.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Entsiegelte Schulhöfe mit Bäumen sollen extreme Sommerhitze in Städten verringern.',
        correct: 'richtig',
        explanation: 'Richtig: Genau dies ist Ziel der beschriebenen Umgestaltung.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Kleinere Regionalzeitungen bündeln Datenjournalismus, um aufwendige Recherchen zu ermöglichen.',
        correct: 'richtig',
        explanation: 'Richtig: Gemeinsame Datenredaktionen stärken kleinere Blätter.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Online-Shops dürfen Widerrufsfunktionen künftig tiefer in versteckten Untermenüs verbergen.',
        correct: 'falsch',
        explanation: 'Falsch: Eine gut sichtbare Widerrufs-Schaltfläche wird verpflichtend.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Freie Theatergruppen auf dem Land erhalten künftig einen eigenen dauerhaften Förderfonds.',
        correct: 'richtig',
        explanation: 'Richtig: Das Ministerium richtet genau diesen Fonds ein.',
        segmentIndex: 4,
      },
    ],
  },

  // ==========================================
  // C1 HÖREN TEIL 2 (Detailverstehen · Experteninterviews · je 10 Fragen)
  // ==========================================
  {
    id: 'c1-hoeren-arbeitszeit',
    level: 'C1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Interview: Vier-Tage-Woche',
    partLabel: 'Hören C1 · Teil 2 · Experteninterview (10 Aussagen)',
    instructions:
      'Sie hören ein ausführliches Interview mit dem Arbeitsmarktforscher Prof. Dr. Krüger über Pilotprojekte zur Vier-Tage-Woche. Prüfen Sie jede Aussage.',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Herr Prof. Krüger, über vierzig Unternehmen haben in Deutschland sechs Monate lang die Vier-Tage-Woche bei vollem Lohnausgleich getestet. Wie fällt Ihre wissenschaftliche Bilanz aus?',
      },
      {
        speaker: 'Prof. Krüger',
        line: 'Überraschend differenziert. In wissensbasierten Büros und Agenturen konnten durch straffere Besprechungen und weniger Leerlauf nahezu dieselben Umsätze erzielt werden wie bei fünf Arbeitstagen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Gilt das denn auch für Pflegeheime, Handwerksbetriebe oder die Gastronomie?',
      },
      {
        speaker: 'Prof. Krüger',
        line: 'Dort stößt das klassische Modell an natürliche Grenzen, weil Anwesenheitszeit sich nicht beliebig verdichten lässt. Einige Betriebe haben die Wochenarbeitszeit daher nicht pauschal auf 32 Stunden gekürzt, sondern bieten flexible Schichtmodelle oder zusätzliche Urlaubstage an.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Gab es bei der intensiveren Arbeit an vier Tagen nicht auch eine Zunahme von Zeitdruck und Stress?',
      },
      {
        speaker: 'Prof. Krüger',
        line: 'In den ersten vier Wochen berichteten tatsächlich rund ein Drittel der Teams über Eingewöhnungsstress, bis Abläufe neu sortiert waren. Danach sank das Stressniveau jedoch dank des zusätzlichen Erholungstages spürbar unter den Ausgangswert.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Welcher Nebeneffekt fiel bei der gesundheitlichen Auswertung besonders auf?',
      },
      {
        speaker: 'Prof. Krüger',
        line: 'Deutlich weniger kurzfristige Krankmeldungen und ein besserer Schlafrhythmus. Gleichzeitig verzeichneten teilnehmende Firmen eine spürbar höhere Zahl qualifizierter Bewerbungen – in Zeiten des Fachkräftemangels oft der entscheidende betriebswirtschaftliche Gewinn.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Wie viele der Pilotunternehmen haben das Modell nach Ablauf der sechs Monate beibehalten?',
      },
      {
        speaker: 'Prof. Krüger',
        line: 'Über siebzig Prozent der teilnehmenden Betriebe führten die reduzierte Woche dauerhaft oder leicht abgewandelt fort; nur eine kleine Minderheit kehrte aus Kundengründen zum Fünf-Tage-Rhythmus zurück.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Im Pilotprojekt erhielten die Beschäftigten zwanzig Prozent weniger Gehalt.',
        correct: 'falsch',
        explanation: 'Falsch: Das Modell wurde bei vollem Lohnausgleich getestet.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Die Testphase dauerte in den über vierzig Betrieben ein halbes Jahr.',
        correct: 'richtig',
        explanation: 'Richtig: Der Test lief sechs Monate lang.',
        segmentIndex: 0,
      },
      {
        number: 3,
        text: 'Büros und Agenturen konnten Arbeitsabläufe durch kürzere Meetings effizienter gestalten.',
        correct: 'richtig',
        explanation: 'Richtig: Straffere Besprechungen reduzierten Leerlauf.',
        segmentIndex: 1,
      },
      {
        number: 4,
        text: 'In Pflegeberufen lässt sich das Modell genauso einfach umsetzen wie in Agenturen.',
        correct: 'falsch',
        explanation: 'Falsch: Dort stößt es wegen notwendiger Präsenzzeiten an Grenzen.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Manche Handwerksbetriebe wählten statt einer 32-Stunden-Woche mehr Urlaubstage.',
        correct: 'richtig',
        explanation: 'Richtig: Sie nutzten flexible Schichtmodelle oder zusätzliche Urlaubstage.',
        segmentIndex: 3,
      },
      {
        number: 6,
        text: 'Während des gesamten Halbjahres klagte die Mehrheit über dauerhaft steigenden Zeitdruck.',
        correct: 'falsch',
        explanation: 'Falsch: Nur ein Drittel spürte anfangs Eingewöhnungsstress; später sank das Stressniveau deutlich.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Der zusätzliche freie Tag wirkte sich langfristig positiv auf Erholung und Schlaf aus.',
        correct: 'richtig',
        explanation: 'Richtig: Das Stressniveau sank und der Schlafrhythmus verbesserte sich.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'In teilnehmenden Firmen stiegen die kurzfristigen krankheitsbedingten Ausfälle stark an.',
        correct: 'falsch',
        explanation: 'Falsch: Es gab im Gegenteil deutlich weniger kurzfristige Krankmeldungen.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Ein wichtiger Vorteil für Arbeitgeber lag in der gestiegenen Attraktivität für Bewerber.',
        correct: 'richtig',
        explanation: 'Richtig: Es gingen spürbar mehr qualifizierte Bewerbungen ein.',
        segmentIndex: 7,
      },
      {
        number: 10,
        text: 'Mehr als siebzig Prozent der Firmen behielten das Modell nach der Testphase bei.',
        correct: 'richtig',
        explanation: 'Richtig: Über 70 % führten es dauerhaft oder leicht angepasst fort.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil2-ki-ethik',
    level: 'C1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Podiumsgespräch: KI & Ethik',
    partLabel: 'Hören C1 · Teil 2 · Experteninterview (10 Aussagen)',
    instructions:
      'Sie hören ein Fachgespräch mit der Rechtswissenschaftlerin Prof. Dr. Hartmann über Regulierung und Transparenz bei Künstlicher Intelligenz. Prüfen Sie jede Aussage.',
    transcript: [
      {
        speaker: 'Moderator',
        line: 'Frau Prof. Hartmann, das europäische KI-Gesetz unterscheidet Systeme nach Risikoklassen. Warum hält die Rechtswissenschaft diesen Ansatz für sinnvoll?',
      },
      {
        speaker: 'Prof. Hartmann',
        line: 'Weil nicht jede Anwendung denselben Schutzbedarf hat. Ein Spamfilter für E-Mails erfordert kaum staatliche Aufsicht, während eine Software zur Vorauswahl von Bewerbern oder zur Kreditvergabe tief in Grundrechte eingreifen kann.',
      },
      {
        speaker: 'Moderator',
        line: 'Wie lassen sich diskriminierende Muster in solchen Auswahlprogrammen rechtzeitig aufdecken?',
      },
      {
        speaker: 'Prof. Hartmann',
        line: 'Nur durch verpflichtende Prüfungen der Trainingsdaten vor der Markteinführung. Spiegelt ein historischer Datensatz vergangene Vorurteile wider, übernimmt der Algorithmus diese Verzerrungen unbemerkt, sofern nicht aktiv korrigiert wird.',
      },
      {
        speaker: 'Moderator',
        line: 'Befürchten Start-ups durch strenge Dokumentationspflichten nicht Wettbewerbsnachteile gegenüber Anbietern außerhalb Europas?',
      },
      {
        speaker: 'Prof. Hartmann',
        line: 'Diese Sorge nehmen wir ernst. Deshalb sieht die Verordnung vereinfachte Testumgebungen, sogenannte Reallabore, für junge Unternehmen vor. Gleichzeitig kann nachweisbare Verlässlichkeit langfristig zu einem Qualitätssiegel „Made in Europe“ werden.',
      },
      {
        speaker: 'Moderator',
        line: 'Wie sieht es mit automatisch erzeugten Bildern und Texten aus – woran erkennen Bürger, was echt ist?',
      },
      {
        speaker: 'Prof. Hartmann',
        line: 'Hier greift eine klare Kennzeichnungspflicht: Synthetische Audio- oder Videomanipulationen, sogenannte Deepfakes, müssen maschinenlesbar und für Laien verständlich markiert werden.',
      },
      {
        speaker: 'Moderator',
        line: 'Wer trägt am Ende die Haftung, wenn ein Assistenzsystem in einer Klinik oder Verwaltung einen folgenschweren Fehler macht?',
      },
      {
        speaker: 'Prof. Hartmann',
        line: 'Nach geltendem Recht haftet grundsätzlich der Betreiber beziehungsweise der Hersteller bei nachgewiesenem Systemmangel. Eine eigene Rechtspersönlichkeit für Software lehnt die europäische Rechtsprechung klar ab.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Das europäische KI-Gesetz unterwirft Spamfilter und medizinische Diagnosesysteme exakt denselben strengen Auflagen.',
        correct: 'falsch',
        explanation: 'Falsch: Die Regeln richten sich abgestuft nach Risikoklassen.',
        segmentIndex: 1,
      },
      {
        number: 2,
        text: 'Software zur Vorauswahl von Bewerbungen zählt aufgrund möglicher Grundrechtseingriffe zu den sensibleren Anwendungen.',
        correct: 'richtig',
        explanation: 'Richtig: Prof. Hartmann nennt Bewerbungs- und Kreditsoftware explizit.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Algorithmen können historische Vorurteile aus alten Trainingsdaten ungewollt reproduzieren.',
        correct: 'richtig',
        explanation: 'Richtig: Verzerrungen werden übernommen, wenn sie nicht geprüft und korrigiert werden.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Trainingsdaten müssen laut Prof. Hartmann grundsätzlich erst nach dem Verkauf an Kunden überprüft werden.',
        correct: 'falsch',
        explanation: 'Falsch: Prüfungen müssen vor der Markteinführung stattfinden.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Für junge Start-ups existieren spezielle Reallabore zum Erproben neuer Systeme.',
        correct: 'richtig',
        explanation: 'Richtig: Reallabore entlasten kleine Anbieter beim Testen.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Nachweisbare Transparenz könnte laut Expertin ein europäischer Wettbewerbsvorteil werden.',
        correct: 'richtig',
        explanation: 'Richtig: Sie spricht von einem möglichen Qualitätssiegel „Made in Europe“.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Täuschend echte künstliche Videos müssen für Nutzerinnen und Nutzer nicht gekennzeichnet werden.',
        correct: 'falsch',
        explanation: 'Falsch: Für Deepfakes gilt eine klare Kennzeichnungspflicht.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Die Markierung künstlicher Medien soll sowohl technisch auslesbar als auch für Laien verständlich sein.',
        correct: 'richtig',
        explanation: 'Richtig: Genau beide Kriterien hebt Prof. Hartmann hervor.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Künstliche Intelligenz besitzt in Europa künftig eine eigene juristische Rechtspersönlichkeit vor Gericht.',
        correct: 'falsch',
        explanation: 'Falsch: Eine eigene Rechtspersönlichkeit für Software wird klar abgelehnt.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'Bei Schäden durch ein fehlerhaftes System tragen Betreiber oder Hersteller die rechtliche Verantwortung.',
        correct: 'richtig',
        explanation: 'Richtig: Die Haftung bleibt bei menschlichen Betreibern bzw. Herstellern.',
        segmentIndex: 9,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil2-baukultur',
    level: 'C1',
    category: 'hoeren',
    part: 2,
    title: 'Teil 2 · Fachgespräch: Umbaukultur',
    partLabel: 'Hören C1 · Teil 2 · Experteninterview (10 Aussagen)',
    instructions:
      'Sie hören ein Gespräch mit dem Architekten Dr. Martin Berger über nachhaltige Altbausanierung und Holzbau in Städten. Prüfen Sie jede Aussage.',
    transcript: [
      {
        speaker: 'Moderatorin',
        line: 'Herr Dr. Berger, in Deutschland macht der Bausektor rund vierzig Prozent der CO2-Emissionen aus. Warum fordern immer mehr Architekten ein Moratorium für schnelle Abrisse?',
      },
      {
        speaker: 'Dr. Berger',
        line: 'Weil in jedem bestehenden Gebäude enorme Mengen grauer Energie stecken – also Energie, die bei Zementproduktion und Errichtung bereits verbraucht wurde. Ein Abriss vernichtet diesen gespeicherten Wert auf einen Schlag.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Lassen sich alte Bürohäuser aus den siebziger Jahren überhaupt sinnvoll zu modernen Wohnungen umbauen?',
      },
      {
        speaker: 'Dr. Berger',
        line: 'Durchaus, sofern man die tiefen Grundrisse geschickt nutzt: Innenliegende dunkle Zonen eignen sich für Bäder, Treppenhäuser oder Gemeinschaftsräume, während Wohn- und Schlafräume an den hellen Fassaden liegen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Welche Rolle spielt Holz beim Aufstocken bestehender Häuser?',
      },
      {
        speaker: 'Dr. Berger',
        line: 'Eine zentrale! Holz ist deutlich leichter als Stahlbeton. Auf ein stabiles Bestandsgebäude lassen sich oft ein bis zwei vorgefertigte Holzgeschosse aufsetzen, ohne das Fundament komplett neu gießen zu müssen.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Warum entstehen dennoch weiterhin so viele Ersatzneubauten?',
      },
      {
        speaker: 'Dr. Berger',
        line: 'Häufig scheitert der Umbau nicht an der Technik, sondern an starren Bauvorschriften und steuerlichen Anreizen, die Abriss und Neubau finanziell begünstigen. Zudem fehlt auf manchen Baustellen die Erfahrung mit Bestandsdokumentation.',
      },
      {
        speaker: 'Moderatorin',
        line: 'Was braucht es für eine echte Wende in der Baukultur?',
      },
      {
        speaker: 'Dr. Berger',
        line: 'Wir benötigen einen verpflichtenden digitalen Gebäudepass für verbaute Materialien sowie eine stärkere Ausrichtung der Architekturausbildung auf Sanierung und Kreislaufwirtschaft statt auf reine Neubauentwürfe.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Der Bausektor verursacht laut Sendung etwa vierzig Prozent der CO2-Emissionen.',
        correct: 'richtig',
        explanation: 'Richtig: Diese Zahl nennt die Moderatorin zu Beginn.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Beim Abriss eines Hauses bleibt die darin enthaltene graue Energie vollständig erhalten.',
        correct: 'falsch',
        explanation: 'Falsch: Ein Abriss vernichtet diesen gespeicherten Energiewert.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Alte Bürogebäude der siebziger Jahre eignen sich nach Ansicht des Architekten prinzipiell nie für Wohnungen.',
        correct: 'falsch',
        explanation: 'Falsch: Mit kluger Raumaufteilung lassen sie sich sehr wohl umbauen.',
        segmentIndex: 3,
      },
      {
        number: 4,
        text: 'Dunklere Innenbereiche alter Büros werden beim Umbau häufig für Bäder oder Nebenräume genutzt.',
        correct: 'richtig',
        explanation: 'Richtig: Wohnräume liegen am Fenster, Bäder und Treppenhäuser innen.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Holzaufstockungen erfordern grundsätzlich den kompletten Abriss des alten Fundaments.',
        correct: 'falsch',
        explanation: 'Falsch: Weil Holz leichter ist, trägt das vorhandene Fundament oft weitere Geschosse.',
        segmentIndex: 5,
      },
      {
        number: 6,
        text: 'Vorgefertigte Holzelemente erleichtern das Aufsetzen zusätzlicher Etagen.',
        correct: 'richtig',
        explanation: 'Richtig: Sie sind leicht und ermöglichen ein bis zwei Zusatzgeschosse.',
        segmentIndex: 5,
      },
      {
        number: 7,
        text: 'Neubauten entstehen heute oft nicht wegen besserer Technik, sondern wegen steuerlicher und rechtlicher Vorgaben.',
        correct: 'richtig',
        explanation: 'Richtig: Starre Vorschriften und Steueranreize begünstigen oft den Abriss.',
        segmentIndex: 7,
      },
      {
        number: 8,
        text: 'Auf den meisten Baustellen liegen stets lückenlose, exakte Pläne alter Materialien vor.',
        correct: 'falsch',
        explanation: 'Falsch: Oft fehlt gerade die Erfahrung mit sauberer Bestandsdokumentation.',
        segmentIndex: 7,
      },
      {
        number: 9,
        text: 'Dr. Berger plädiert für einen verpflichtenden digitalen Material- und Gebäudepass.',
        correct: 'richtig',
        explanation: 'Richtig: Ein digitaler Gebäudepass soll verbaute Rohstoffe dokumentieren.',
        segmentIndex: 9,
      },
      {
        number: 10,
        text: 'In der Architekturausbildung sollte Kreislaufwirtschaft künftig eine deutlich geringere Rolle spielen.',
        correct: 'falsch',
        explanation: 'Falsch: Die Ausbildung muss sich im Gegenteil stärker auf Sanierung und Kreislaufwirtschaft konzentrieren.',
        segmentIndex: 9,
      },
    ],
  },

  // ==========================================
  // C1 HÖREN TEIL 3 (Fachvorträge & Vorlesungen · je 5 Abschnitte & 5 Fragen)
  // ==========================================
  {
    id: 'c1-hoeren-teil3',
    level: 'C1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Vortrag: Stadtplanung & Mobilität',
    partLabel: 'Hören C1 · Teil 3 · Fachvortrag & Informationsübertragung',
    instructions:
      'Sie hören fünf Ausschnitte aus einem Fachvortrag von Prof. Dr. Kerstin Lange zur Verkehrswende in europäischen Metropolen. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Abschnitt 1 · Prof. Dr. Kerstin Lange',
        line: 'Viele Städte versuchen den Autoverkehr lediglich durch einzelne Verbotsschilder zurückzudrängen. Erfolgreiche Metropolen wie Kopenhagen oder Wien zeigen jedoch, dass verlässliche Taktzeiten im Nahverkehr und sichere Radwege deutlich wirksamer sind als reine Verbote.',
      },
      {
        speaker: 'Abschnitt 2 · Prof. Dr. Kerstin Lange',
        line: 'Zudem wird die sogenannte Stadt der kurzen Wege immer wichtiger: Wenn Kitas, Arztpraxen, Arbeitsplätze und Parks im eigenen Quartier zu Fuß erreichbar bleiben, sinkt die Zahl unnötiger Pkw-Fahrten ganz von selbst.',
      },
      {
        speaker: 'Abschnitt 3 · Prof. Dr. Kerstin Lange',
        line: 'Gleichwohl dürfen Pendler aus ländlichen Regionen nicht vergessen werden. Hier braucht es attraktive Umsteigepunkte an den Regionalbahnhöfen mit überdachten Fahrradboxen und abgestimmten Busanschlüssen.',
      },
      {
        speaker: 'Abschnitt 4 · Prof. Dr. Kerstin Lange',
        line: 'Finanziert werden solche Umbauten vielerorts über langfristige Mobilitätsbudgets, die nicht mehr starr nach Straßenkilometern, sondern nach CO2-Einsparung pro investiertem Euro vergeben werden.',
      },
      {
        speaker: 'Abschnitt 5 · Prof. Dr. Kerstin Lange',
        line: 'Entscheidend bleibt schließlich die Beteiligung der Anwohnerinnen vor Ort: Quartiere, die vor der endgültigen Umgestaltung mehrmonatige Testphasen mit versetzbaren Sitzmöbeln durchführen, genießen deutlich höhere Akzeptanz.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Laut Prof. Lange wirken pauschale Fahrverbote langfristig besser als ein dicht getakteter Nahverkehr.',
        correct: 'falsch',
        explanation: 'Falsch: Verlässlicher Nahverkehr und sichere Radwege sind wirksamer als reine Verbote.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Eine wohnortnahe Versorgung mit Kitas und Arztpraxen reduziert laut Vortrag unnötige Autofahrten.',
        correct: 'richtig',
        explanation: 'Richtig: Die Stadt der kurzen Wege senkt den Pkw-Bedarf automatisch.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Für Menschen aus dem Umland empfiehlt die Referentin gut ausgebaute Umsteigepunkte an Regionalbahnhöfen.',
        correct: 'richtig',
        explanation: 'Richtig: Sie nennt Fahrradboxen und abgestimmte Busanschlüsse an Bahnhöfen.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Moderne Förderbudgets orientieren sich laut Vortrag ausschließlich an der Länge neu gebauter Autostraßen.',
        correct: 'falsch',
        explanation: 'Falsch: Vergeben wird zunehmend nach CO2-Einsparung pro investiertem Euro.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Vorübergehende Testphasen mit Beteiligung der Nachbarschaft erhöhen die Zustimmung zu Stadtumbauten.',
        correct: 'richtig',
        explanation: 'Richtig: Temporäre Erprobungen schaffen deutlich höhere Akzeptanz.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil3-lernpsychologie',
    level: 'C1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Vorlesung: Lernpsychologie',
    partLabel: 'Hören C1 · Teil 3 · Hochschulvorlesung',
    instructions:
      'Sie hören fünf Auszüge aus einer Einführungsvorlesung zur kognitiven Gedächtnisforschung. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Abschnitt 1 · Prof. Dr. Baumann',
        line: 'Die klassische Vorstellung, unser Gehirn speichere Wissen wie ein digitales Videoarchiv exakt ab, gilt heute als überholt. Erinnern ist vielmehr ein aktiver Rekonstruktionsprozess, bei dem neue Eindrücke alte Spuren ständig mitverändern.',
      },
      {
        speaker: 'Abschnitt 2 · Prof. Dr. Baumann',
        line: 'Aus diesem Grund erweist sich das sogenannte verteilte Lernen über mehrere Wochen als wesentlich nachhaltiger als das konzentrierte Auswendiglernen in einer einzigen Nacht vor der Prüfung.',
      },
      {
        speaker: 'Abschnitt 3 · Prof. Dr. Baumann',
        line: 'Besonders wirkungsvoll ist der Abrufeffekt: Wer nach dem Lesen das Buch schließt und die Kernaussagen frei aus dem Gedächtnis notiert, festigt neuronale Verknüpfungen weitaus stärker als beim mehrfachen Unterstreichen.',
      },
      {
        speaker: 'Abschnitt 4 · Prof. Dr. Baumann',
        line: 'Auch Schlaf spielt keine bloße Erholungsrolle. Während der Tiefschlafphasen überträgt der Hippocampus frische Lerninhalte in dauerhafte Speicherareale des Kortex.',
      },
      {
        speaker: 'Abschnitt 5 · Prof. Dr. Baumann',
        line: 'Schließlich zeigen aktuelle Studien, dass leichte Hintergrundgeräusche mit menschlicher Sprache das Leseverständnis stärker beeinträchtigen als ruhige Instrumentalmusik ohne Text.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Das menschliche Gedächtnis arbeitet laut Vorlesung wie eine unveränderliche Videoaufzeichnung.',
        correct: 'falsch',
        explanation: 'Falsch: Erinnern ist ein aktiver, veränderlicher Rekonstruktionsprozess.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Regelmäßige kürzere Lerneinheiten über Wochen hinweg sichern Wissen dauerhafter als nächtliches Pauken.',
        correct: 'richtig',
        explanation: 'Richtig: Genau das beschreibt das Prinzip des verteilten Lernens.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Mehrfaches Markieren mit Textmarkern ist wirksamer als freies Nacherzählen ohne Buch.',
        correct: 'falsch',
        explanation: 'Falsch: Aktives Abrufen ohne Vorlage festigt Verknüpfungen wesentlich stärker.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Im Tiefschlaf werden neu gelernte Inhalte in langfristige Hirnareale übertragen.',
        correct: 'richtig',
        explanation: 'Richtig: Der Hippocampus konsolidiert Wissen während des Tiefschlafs.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Gesprochene Hintergrundtexte stören beim Lesen stärker als instrumentale Musik.',
        correct: 'richtig',
        explanation: 'Richtig: Menschliche Sprache konkurriert beim Verarbeiten stärker mit dem Lesetext.',
        segmentIndex: 4,
      },
    ],
  },
  {
    id: 'c1-hoeren-teil3-energiewende',
    level: 'C1',
    category: 'hoeren',
    part: 3,
    title: 'Teil 3 · Vortrag: Energiewende & Speicher',
    partLabel: 'Hören C1 · Teil 3 · Fachvortrag Technik',
    instructions:
      'Sie hören fünf Abschnitte aus einem Ingenieursvortrag über Stromnetze, Speichertechnologien und Wasserstoff. Entscheiden Sie: Richtig oder Falsch?',
    transcript: [
      {
        speaker: 'Abschnitt 1 · Dr.-Ing. Lena Vogt',
        line: 'Mit dem wachsenden Anteil von Wind- und Solarenergie verschiebt sich die zentrale Herausforderung der Stromversorgung von der reinen Erzeugung hin zur zeitlichen und räumlichen Flexibilität der Netze.',
      },
      {
        speaker: 'Abschnitt 2 · Dr.-Ing. Lena Vogt',
        line: 'Große Batteriespeicher gleichen Schwankungen im Minuten- und Stundenbereich heute bereits hocheffizient aus. Für mehrwöchige winterliche Flauten reichen chemische Batterien allein wirtschaftlich jedoch nicht aus.',
      },
      {
        speaker: 'Abschnitt 3 · Dr.-Ing. Lena Vogt',
        line: 'Hier kommt mittels Elektrolyse erzeugter grüner Wasserstoff ins Spiel, der sich in unterirdischen Salzkavernen über Monate hinweg in gewaltigen Energiemengen speichern lässt.',
      },
      {
        speaker: 'Abschnitt 4 · Dr.-Ing. Lena Vogt',
        line: 'Da bei jeder Umwandlung von Strom in Wasserstoff und zurück ein Teil der Energie verloren geht, sollte dieser kostbare Energieträger vorrangig in der Stahl- und Chemieindustrie statt in privaten Pkw eingesetzt werden.',
      },
      {
        speaker: 'Abschnitt 5 · Dr.-Ing. Lena Vogt',
        line: 'Gleichzeitig helfen intelligente Stromzähler in Haushalten dabei, Wärmepumpen und Ladestationen automatisch genau dann zu aktivieren, wenn im Netz ein Überschuss an erneuerbarer Energie besteht.',
      },
    ],
    statements: [
      {
        number: 1,
        text: 'Die wichtigste Aufgabe moderner Stromsysteme liegt heute ausschließlich im Bau einzelner neuer Kraftwerke.',
        correct: 'falsch',
        explanation: 'Falsch: Entscheidend wird vor allem die zeitliche und räumliche Flexibilität der Netze.',
        segmentIndex: 0,
      },
      {
        number: 2,
        text: 'Batteriespeicher eignen sich besonders gut zum kurzfristigen Ausgleich über Stunden.',
        correct: 'richtig',
        explanation: 'Richtig: Im Minuten- und Stundenbereich arbeiten sie hocheffizient.',
        segmentIndex: 1,
      },
      {
        number: 3,
        text: 'Unterirdische Salzkavernen können Wasserstoff als Langzeitspeicher über Monate aufnehmen.',
        correct: 'richtig',
        explanation: 'Richtig: Sie dienen als großskaliger Langzeitspeicher für grünen Wasserstoff.',
        segmentIndex: 2,
      },
      {
        number: 4,
        text: 'Dr. Vogt empfiehlt, grünen Wasserstoff vor allem für sämtliche privaten Kleinfahrzeuge zu verwenden.',
        correct: 'falsch',
        explanation: 'Falsch: Wegen Umwandlungsverlusten soll er vorrangig in Stahl- und Chemieindustrie genutzt werden.',
        segmentIndex: 3,
      },
      {
        number: 5,
        text: 'Intelligente Stromzähler können Ladevorgänge gezielt in Zeiten hoher Ökostrom-Erzeugung legen.',
        correct: 'richtig',
        explanation: 'Richtig: Wärmepumpen und Ladestationen reagieren automatisch auf Netzüberschüsse.',
        segmentIndex: 4,
      },
    ],
  },
];

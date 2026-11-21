import type { Exercise } from '../types/exam';

export const C1_EXERCISES: Exercise[] = [
  // ==========================================
  // C1 LESEN TEIL 1 (Globalverstehen)
  // ==========================================
  {
    id: 'c1-lesen1-medienwandel',
    level: 'C1',
    category: 'lesen-1',
    title: 'Medienwandel & Öffentlicher Diskurs',
    instructions:
      'Lesen Sie zuerst die zehn Überschriften (A–J). Ordnen Sie dann den fünf Texten (1–5) die jeweils treffendste Überschrift zu.',
    headlines: [
      { key: 'A', text: 'Algorithmische Kuratierung verstärkt gesellschaftliche Echokammern' },
      { key: 'B', text: 'Gedruckte Tageszeitungen verzeichnen Rekordauflagen bei Studierenden' },
      { key: 'C', text: 'Konstruktiver Journalismus ergänzt Krisenberichte um Lösungsansätze' },
      { key: 'D', text: 'Lokale Redaktionen finanzieren Recherchen über genossenschaftliche Modelle' },
      { key: 'E', text: 'Staatliche Zensurbehörden regulieren private Podcasts ab sofort' },
      { key: 'F', text: 'Faktencheck-Initiativen setzen auf transparente Quellenoffenlegung' },
      { key: 'G', text: 'Lesekompetenz sinkt durch Verzicht auf gedruckte Schulbücher vollständig' },
      { key: 'H', text: 'Langformat-Podcasts gewinnen im Vergleich zu Kurzvideos an Tiefe' },
      { key: 'I', text: 'Werbefinanzierte Nachrichtenportale verzichten auf Paywalls im Netz' },
      { key: 'J', text: 'Satireformate ersetzen politische Nachrichtensendungen im Fernsehen' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Soziale Netzwerke und Videoplattformen präsentieren ihren Nutzerinnen und Nutzern vorrangig jene Beiträge, die ihren bisherigen Klicks, Verweildauern und Reaktionen entsprechen. Auf den ersten Blick wirkt diese automatisierte Vorauswahl bequem, da irrelevante Meldungen herausgefiltert werden und der persönliche Feed scheinbar genau den eigenen Interessen folgt.\n\nKommunikationswissenschaftlerinnen beobachten jedoch seit Jahren eine bedenkliche Nebenwirkung dieser Personalisierung: Abweichende Perspektiven, nuancierte Gegenargumente oder trockene Hintergrundberichte werden zunehmend aus dem Sichtfeld verdrängt. Langzeitstudien zeigen, dass sich dadurch bestehende Überzeugungen verfestigen und emotionale Polarisierung wächst, während die Bereitschaft zum konstruktiven Austausch zwischen unterschiedlichen gesellschaftlichen Gruppen spürbar abnimmt.',
        correctHeadline: 'A',
        explanation:
          'Text 1 beschreibt, wie Empfehlungsalgorithmen einseitige Informationsräume (Echokammern) fördern.',
      },
      {
        number: 2,
        content:
          'Lange Zeit galt in vielen Nachrichtenredaktionen der ungeschriebene Grundsatz, dass vor allem akute Konflikte, Skandale und Katastrophen verlässliche Aufmerksamkeit erzeugen. Diese Zuspitzung führte jedoch bei einem wachsenden Teil des Publikums zu Nachrichtenmüdigkeit bis hin zur bewussten Vermeidung politischer Berichterstattung.\n\nEine internationale Redaktionsbewegung plädiert daher für einen Perspektivwechsel: Missstände sollen weiterhin präzise recherchiert und benannt werden, doch die Berichterstattung endet nicht bei der Problembeschreibung. Stattdessen untersuchen Reporterinnen systematisch, welche Lösungsansätze, Modellprojekte oder Reformen in anderen Städten und Ländern bereits messbare Wirkung zeigen und unter welchen Bedingungen sie scheitern. Befragungen belegen, dass solche Berichte das Gefühl der Ohnmacht spürbar verringern.',
        correctHeadline: 'C',
        explanation:
          'Text 2 stellt den Ansatz des konstruktiven, lösungsorientierten Journalismus vor.',
      },
      {
        number: 3,
        content:
          'Angesichts schrumpfender Anzeigenmärkte und steigender Druckkosten mussten in zahlreichen Mittelstädten und ländlichen Kreisen traditionelle Lokalzeitungen schließen oder ihre Redaktionen drastisch verkleinern. Wo über Gemeinderatssitzungen, Schulschließungen oder Bauprojekte niemand mehr unabhängig berichtet, entstehen sogenannte Informationswüsten, in denen Gerüchte leichtes Spiel haben.\n\nIn mehreren Bundesländern reagieren engagierte Bürgerinnen, freie Journalistinnen und Stiftungen darauf mit der Gründung unabhängiger Mediengenossenschaften. Gegen einen überschaubaren Jahresbeitrag übernehmen hunderte Mitglieder gemeinsam Verantwortung für ihre lokale Öffentlichkeit. Die Genossenschaften finanzieren professionelle Redaktionen ohne Renditedruck von Großkonzernen und sichern investigative Recherchen über Kommunalpolitik, Verwaltung und regionale Wirtschaft.',
        correctHeadline: 'D',
        explanation:
          'Text 3 erläutert die Rettung von Lokaljournalismus durch genossenschaftliche Finanzierung.',
      },
      {
        number: 4,
        content:
          'Während algorithmisch optimierte Kurzvideos auf maximale Geschwindigkeit, laute Effekte und Zuspitzung innerhalb von dreißig Sekunden ausgelegt sind, erleben zweistündige Gesprächsformate im Audio-Bereich seit einiger Zeit einen bemerkenswerten Zulauf. Verlage und öffentlich-rechtliche Sender investieren verstärkt in aufwendig recherchierte Dossiers und ausführliche Interviews.\n\nMedienpsychologen erklären dieses scheinbare Paradox damit, dass Hörerinnen bewusst einen Gegenpol zur hektischen Informationsflut suchen. Während langer Zugfahrten, bei der Hausarbeit oder auf Abendspaziergängen sind viele Menschen bereit, komplexen Gedankengängen, historischen Einordnungen und kontroversen Fachdebatten ohne ständige Schnitte zu folgen, sofern die Moderation tief in die Materie einsteigt.',
        correctHeadline: 'H',
        explanation:
          'Text 4 vergleicht kurze Clips mit tiefgehenden Langformat-Podcasts.',
      },
      {
        number: 5,
        content:
          'In einer Zeit, in der manipulierte Bilder und irreführende Statistiken binnen Minuten tausendfach geteilt werden, genügt ein schlichtes „Wahr“ oder „Falsch“ häufig nicht mehr, um skeptische Leserinnen zu überzeugen. Unabhängige Prüfstellen in Europa und Nordamerika haben ihre Arbeitsweise daher grundlegend geöffnet.\n\nAnstatt lediglich ein knappes Urteil über eine kursierende Behauptung zu fällen, dokumentieren Redaktionen heute jeden einzelnen Schritt ihrer Überprüfung öffentlich und nachvollziehbar. Die Berichte verlinken direkt auf Originalstatistiken, amtliche Register, Satellitenaufnahmen und wissenschaftliche Primärquellen und erklären offen, wo Datenlücken bestehen. So kann jede Leserin die Herleitung selbst nachvollziehen, was die Glaubwürdigkeit nachhaltig stärkt.',
        correctHeadline: 'F',
        explanation:
          'Text 5 zeigt, wie Faktenchecker durch Offenlegung ihrer Primärquellen Vertrauen schaffen.',
      },
    ],
  },
  {
    id: 'c1-lesen1-mobilitaet',
    level: 'C1',
    category: 'lesen-1',
    title: 'Nachhaltige Mobilität & Stadtentwicklung',
    instructions:
      'Ordnen Sie den fünf Kurztexten (1–5) jeweils die passende Überschrift (A–J) zu.',
    headlines: [
      { key: 'A', text: 'Flächendeckender Ausbau des Nachtzugnetzes stößt an Kapazitätsgrenzen' },
      { key: 'B', text: 'Autonomes Fahren macht Führerscheinprüfungen ab 2028 überflüssig' },
      { key: 'C', text: 'Städtische Logistik-Hubs verlagern Paketzustellung auf Lastenräder' },
      { key: 'D', text: 'Kostenlose Kurzstreckenflüge fördern Tourismus in Mittelgebirgen' },
      { key: 'E', text: 'Integrierte Mobilitätsplattformen bündeln Nahverkehr, Leihrad und Carsharing' },
      { key: 'F', text: 'Parkgebühren werden in Großstädten bundesweit abgeschafft' },
      { key: 'G', text: 'Superblocks beruhigen Wohnquartiere durch gezielte Verkehrsleitung' },
      { key: 'H', text: 'Güterverkehr auf Flüssen verliert wegen niedriger Wasserstände an Verlässlichkeit' },
      { key: 'I', text: 'Pendler verzichten komplett auf digitale Fahrplanauskünfte' },
      { key: 'J', text: 'Unterirdische Autobahnen lösen Staus in Ballungsräumen dauerhaft' },
    ],
    texts: [
      {
        number: 1,
        content:
          'Lieferfahrzeuge in zweiter Reihe blockieren in europäischen Großstädten täglich Radwege, Busspuren und Gehwege – oft nur für wenige Minuten, in der Summe jedoch mit massiven Folgen für Sicherheit und Verkehrsfluss. Statt weiterhin mit großen Transportern jede einzelne Seitenstraße anzufahren, beliefern Paketdienste in München, Wien und Amsterdam inzwischen zentrale Mikro-Depots am Rand dichter Wohnquartiere.\n\nVon diesen kompakten Umschlagplätzen aus übernehmen elektrisch unterstützte Lastenräder die sogenannte letzte Meile durch schmale Straßen und Fußgängerzonen. Begleitstudien zeigen, dass die Räder auf kurzen Distanzen dank flexibler Routenwahl nicht langsamer sind als konventionelle Lieferwagen, während Abgase, Lärm und gefährliche Ausweichmanöver für Radfahrende drastisch zurückgehen.',
        correctHeadline: 'C',
        explanation: 'Mikro-Depots und Lastenräder übernehmen die städtische Feinverteilung.',
      },
      {
        number: 2,
        content:
          'Viele Stadtbewohnerinnen nutzen heute mehrere Verkehrsmittel flexibel nebeneinander, je nach Wetter, Gepäck und Uhrzeit. In der Praxis scheitert der spontane Umstieg vom eigenen Pkw allerdings häufig an praktischen Hürden: Für U-Bahn, Leihrad, E-Scooter und Carsharing waren bislang fünf separate Apps, Kundenkonten und Abrechnungssysteme erforderlich.\n\nNeue kommunale Mobilitätsplattformen schaffen hier Abhilfe, indem sie den gesamten öffentlichen Nahverkehr mit geteilten Fahrzeugangeboten unter einer einzigen Oberfläche bündeln. Nutzerinnen planen ihre Route von Tür zu Tür, schalten das Leihrad direkt in derselben App frei und erhalten am Monatsende eine transparente Gesamtrechnung. Wer zusätzlich ein festes Basispaket bucht, profitiert von vergünstigten Umsteigetarifen.',
        correctHeadline: 'E',
        explanation: 'Einheitliche Plattformen verbinden ÖPNV, Leihrad und Carsharing.',
      },
      {
        number: 3,
        content:
          'In dicht bebauten Gründerzeitvierteln beansprucht der ruhende und fließende Autoverkehr traditionell den weitaus größten Teil des öffentlichen Straßenraums. Nach dem international viel beachteten Vorbild Barcelonas schließen erste deutsche und österreichische Kommunen nun jeweils mehrere Häuserblocks zu sogenannten Superblocks für den reinen Durchgangsverkehr zusammen.\n\nZulieferbetriebe, Einsatzkräfte, Handwerker und Anwohnerinnen dürfen die Quartiere zwar weiterhin mit reduzierter Geschwindigkeit anfahren, müssen den Bereich jedoch über dieselbe Ausfahrt wieder verlassen, sodass Abkürzungsfahrten unattraktiv werden. Die frei werdenden Kreuzungen und Fahrspuren verwandeln sich in schattige Treffpunkte mit Bäumen, Trinkbrunnen, sicheren Schulwegen und Sitzbänken für die Nachbarschaft.',
        correctHeadline: 'G',
        explanation: 'Text 3 beschreibt das Konzept verkehrsberuhigter Superblocks.',
      },
      {
        number: 4,
        content:
          'Die Nachfrage nach klimafreundlichen Schlafwagenverbindungen zwischen europäischen Metropolen übersteigt das aktuelle Angebot vieler Bahngesellschaften bei Weitem. Besonders Geschäftsreisende und Familien schätzen es, am Abend in Berlin oder Wien einzusteigen und am nächsten Morgen ausgeruht im Zentrum von Zürich, Paris oder Brüssel anzukommen.\n\nDennoch stößt der flächendeckende Ausbau des Nachtzugnetzes an strukturelle Grenzen. Über Jahrzehnte wurden alte Schlaf- und Liegewagen abgebaut, während Neubestellungen mehrjährige Lieferfristen erfordern. Zudem konkurrieren Nachtzüge auf hochbelasteten Schnellfahrstrecken mit dem nächtlichen Güterverkehr und dringenden Gleisbauarbeiten, sodass sich neue Direktlinien oft nur Schritt für Schritt realisieren lassen.',
        correctHeadline: 'A',
        explanation: 'Wagenmangel und Streckenbau bremsen den Ausbau der Nachtzüge.',
      },
      {
        number: 5,
        content:
          'Jahrhundertelang galten große europäische Flüsse wie Rhein, Elbe und Donau als besonders verlässliche und kostengünstige Transportadern für Massengüter wie Stahl, Baustoffe, Getreide und chemische Vorprodukte. Ein einziger großer Binnenfrachter ersetzt Dutzende schwere Lastwagen auf der Autobahn und entlastet damit Straßen sowie Brücken.\n\nIn zunehmend trockenen und heißen Sommermonaten sinken die Wasserstände an zentralen Pegelmessstellen jedoch immer häufiger auf kritische Tiefststände. Voll beladene Schiffe können flache Flussabschnitte nicht mehr passieren und nehmen mitunter nur noch ein Drittel ihrer regulären Fracht auf. Industrieunternehmen müssen Rohstoffe dann kurzfristig auf überlastete Güterzüge oder Lkw verlagern, was Lieferketten erheblich verteuert und verzögert.',
        correctHeadline: 'H',
        explanation: 'Niedrigwasser beeinträchtigt die Planbarkeit der Binnenschifffahrt.',
      },
    ],
  },

  // ==========================================
  // C1 LESEN TEIL 2 (Detailverstehen)
  // ==========================================
  {
    id: 'c1-lesen2-ki-wissenschaft',
    level: 'C1',
    category: 'lesen-2',
    title: 'Wissenschaftskommunikation im digitalen Zeitalter',
    subtitle: 'Warum komplexe Forschung verständlich bleiben muss, ohne an Präzision zu verlieren',
    paragraphs: [
      'Kaum ein gesellschaftlicher Bereich ist heute so sehr auf belastbares öffentliches Vertrauen angewiesen wie die wissenschaftliche Forschung. Ob es um neue medizinische Therapien, den Umbau globaler Energiesysteme oder den verantwortlichen Einsatz automatisierter Software geht: Politische Entscheidungen und individuelles Alltagshandeln stützen sich auf empirische Befunde. Während Forschungsergebnisse über Jahrzehnte hinweg vorwiegend über begutachtete Fachzeitschriften und spezialisierte Wissenschaftsredaktionen ihren Weg an die Öffentlichkeit fanden, kommunizieren Universitäten, Laborverbünde und außeruniversitäre Institute heute vielfach unmittelbar über eigene digitale Kanäle, Podcasts und Videoportale.',
      'Diese direkte Reichweite eröffnet zunächst enorme Chancen für eine breite gesellschaftliche Aufklärung jenseits akademischer Elfenbeintürme. Forschende können interaktive Grafiken teilen, Rückfragen interessierter Bürgerinnen im Livestream beantworten und komplexe Zusammenhänge ohne zeitliche Verzögerung einordnen. Zugleich birgt die Aufmerksamkeitslogik kommerzieller Plattformen jedoch ein erhebliches strukturelles Risiko: Um im rasenden Sekundenstrom kurzer Meldungen überhaupt wahrgenommen zu werden, geraten differenzierte Abwägungen, Kontrollbedingungen und vorsichtige Konfidenzintervalle leicht unter die Räder verkürzter Schlagzeilen und zugespitzter Thesen.',
      'Sprach- und Kommunikationswissenschaftler weisen zudem darauf hin, dass wissenschaftliche Vorläufigkeit im öffentlichen Diskurs häufig grundlegend fehlinterpretiert wird. Wenn eine empirische Studie ausdrücklich betont, dass ein beobachteter Zusammenhang nur innerhalb bestimmter statistischer Grenzen gilt oder weiteren Überprüfungen standhalten muss, deuten Laien diese Zurückhaltung mitunter als Zeichen von Schwäche, Unentschlossenheit oder gar Beliebigkeit. Gerade diese systematische Offenheit für kritische Replikation, Widerspruch und spätere Präzisierung bildet jedoch das entscheidende Qualitätsmerkmal seriöser Erkenntnisgewinnung – im scharfen Gegensatz zu scheinbar gewissheitsstarken Behauptungen ohne verlässliche Datenbasis.',
      'Besonders deutlich tritt dieses kommunikative Spannungsfeld hervor, sobald sich praktische Handlungsempfehlungen aufgrund neuer Messreihen oder längerer Beobachtungszeiträume verändern. Was innerhalb der jeweiligen Fachdisziplin als selbstverständlicher, produktiver Lernprozess gilt, wirkt auf ein breites Publikum rasch widersprüchlich oder gar willkürlich, sofern die methodischen Gründe für die Neubewertung nicht frühzeitig mitgedacht und verständlich erläutert wurden. Wer in einer frühen Phase behauptet hat, ein einzelnes Teilergebnis stehe endgültig fest, verliert bei notwendigen fachlichen Korrekturen unvermeidlich an Glaubwürdigkeit.',
      'Erfolgreiche Formate moderner Wissenschaftskommunikation lösen diesen Konflikt daher konsequent durch methodische Transparenz statt durch unzulässige Vereinfachung. Anstatt lediglich eine spektakuläre Prozentzahl oder eine fertige Patentantwort zu verkünden, erläutern erfahrene Wissenschaftsjournalisten und Pressestellen nachvollziehbar, anhand welcher Stichprobengröße eine Schlussfolgerung gezogen wurde, welche naheliegenden Alternativerklärungen im Experiment ausgeschlossen werden konnten und an welchen Stellen weiterhin offene Forschungsfragen auf Klärung warten.',
      'Ergänzend setzen zahlreiche Hochschulen inzwischen auf gemeinsame praxisnahe Fortbildungen und Hospitationen, in denen Promovierende präzises, allgemeinverständliches Schreiben trainieren, während Redakteurinnen vertiefte Einblicke in statistische Auswertungsmethoden, Studiendesigns und Fehlerquellen gewinnen. Auf diese Weise wächst beim Publikum Schritt für Schritt ein realistisches Verständnis wissenschaftlicher Arbeitsweisen – und damit jenes belastbare Vertrauen, das auch kontroverse gesellschaftliche Debatten souverän trägt.',
    ],
    questions: [
      {
        number: 1,
        prompt: 'Was verändert sich durch die direkte digitale Kommunikation von Forschungsinstituten?',
        options: [
          { key: 'a', text: 'Fachzeitschriften dürfen keine Studien mehr veröffentlichen.' },
          { key: 'b', text: 'Forschung erreicht mehr Menschen direkt, droht aber vereinfacht zu werden.' },
          { key: 'c', text: 'Wissenschaftler arbeiten seltener mit Redaktionen zusammen.' },
        ],
        correct: 'b',
        explanation: 'Direkte Reichweite schafft Aufklärungschancen, birgt aber das Risiko verkürzter Schlagzeilen.',
      },
      {
        number: 2,
        prompt: 'Wie werden Hinweise auf vorläufige Ergebnisse in der Öffentlichkeit oft missverstanden?',
        options: [
          { key: 'a', text: 'Als Zeichen mangelnder Verlässlichkeit statt wissenschaftlicher Sorgfalt.' },
          { key: 'b', text: 'Als Beweis dafür, dass die Studie bereits abgeschlossen ist.' },
          { key: 'c', text: 'Als absichtliche Täuschung durch die Universitäten.' },
        ],
        correct: 'a',
        explanation: 'Laien deuten Offenheit für Korrekturen fälschlich als Schwäche oder Beliebigkeit.',
      },
      {
        number: 3,
        prompt: 'Wodurch zeichnet sich gelungene Wissenschaftskommunikation laut Text aus?',
        options: [
          { key: 'a', text: 'Durch den vollständigen Verzicht auf statistische Daten.' },
          { key: 'b', text: 'Durch verständliche Einblicke in Methoden und offene Fragen.' },
          { key: 'c', text: 'Durch besonders kurze Statements ohne Hintergrundinformationen.' },
        ],
        correct: 'b',
        explanation: 'Transparenz über Datengrundlagen und bestehende Lücken schafft echtes Verständnis.',
      },
    ],
  },
  {
    id: 'c1-lesen2-ki-medizin',
    level: 'C1',
    category: 'lesen-2',
    title: 'Künstliche Intelligenz in der medizinischen Diagnostik',
    subtitle: 'Zwischen algorithmischer Mustererkennung und ärztlicher Verantwortung',
    paragraphs: [
      'In der Radiologie, Pathologie und Dermatologie unterstützen selbstlernende Softwaresysteme Ärztinnen und Ärzte bereits heute routinemäßig bei der täglichen Auswertung tausender komplexer Bildaufnahmen. Moderne Bildanalyseprogramme markieren verdächtige Mikrostrukturen auf Lungenröntgenbildern, vermessen unregelmäßige Hautveränderungen im Submillimeterbereich oder gleichen feine Gewebeschichten auf hochauflösenden MRT-Aufnahmen binnen Sekunden mit Millionen dokumentierter Vergleichsfälle aus internationalen Datenbanken ab. Gerade gegen Ende anstrengender Klinikschichten, wenn menschliche Konzentration naturgemäß nachlässt, entdecken solche Werkzeuge kleinste Auffälligkeiten mitunter früher als ein ermüdetes Auge. Befürworter sehen darin einen historischen Gewinn für die rechtzeitige Früherkennung schwerer Erkrankungen und eine willkommene Entlastung chronisch überlasteter Fachabteilungen.',
      'Dennoch warnen Medizinethiker und erfahrene Chefärzte eindringlich vor einer unkritischen Technikgläubigkeit im Praxisalltag. Jedes statistische Vorhersagemodell ist nämlich stets nur so zuverlässig, ausgewogen und fair wie jene historischen Trainingsdaten, auf deren Grundlage seine Parameter optimiert wurden. Stammt der überwiegende Teil der gespeicherten Vergleichsaufnahmen etwa aus bestimmten Altersgruppen, städtischen Regionen oder hochspezialisierten Universitätskliniken mit modernster Scantechnik, kann die Erkennungsgenauigkeit bei abweichenden Patientengruppen oder älteren Aufnahmegeräten in ländlichen Krankenhäusern spürbar abfallen. Unbemerkte strukturelle Verzerrungen in Datensätzen können so im ungünstigsten Fall Fehldiagnosen systematisch begünstigen.',
      'Hinzu kommt ein grundlegendes methodisches Transparenzproblem: Hochkomplexe tiefe neuronale Netze arbeiten im Inneren häufig wie eine schwer durchschaubare „Black Box“. Zwar liefert das klinische Programm am Ende des Rechenvorgangs eine beeindruckend präzise Wahrscheinlichkeitszahl – etwa ein erhöhtes Risiko von vierundachtzig Prozent –, doch nach welchen konkreten anatomischen Merkmalen oder minimalen Pixelmustern diese Einschätzung genau zustande kam, lässt sich selbst für spezialisierte Entwicklerinnen oft nicht unmittelbar rekonstruieren. Für behandelnde Ärztinnen entsteht daraus ein echtes Dilemma, sobald eine zertifizierte Software Alarm schlägt, der eigene klinische Gesamteindruck nach Untersuchung und Gespräch aber ein völlig anderes Bild nahelegt.',
      'Im alltäglichen Klinikbetrieb zeigt sich zudem das gut erforschte psychologische Phänomen der schleichenden Überanpassung, in der Fachliteratur als „Automation Bias“ beschrieben. Wenn ein digitales Assistenzsystem über Wochen hinweg verlässliche und hilfreiche Hinweise liefert, neigen selbst sehr routinierte Fachkräfte unter akutem Zeitdruck dazu, Warnmeldungen oder Normalbefunde ungeprüft zu übernehmen und eigene leise Zweifel vorschnell beiseitezuschieben. Umgekehrt stumpfen übertrieben empfindliche Systeme mit häufigen Fehlalarmen das Personal rasch ab, sodass im hektischen Stationsalltag ausgerechnet entscheidende Warnsignale überhört oder schlicht weggeklickt werden.',
      'Rechtlich wie ethisch bleibt in Deutschland und der gesamten Europäischen Union daher unumstritten, dass die finale Diagnosehoheit, die Abwägung individueller Lebensumstände sowie die volle Therapieverantwortung zwingend beim behandelnden Arzt oder der Ärztin verbleiben müssen. Neue europäische Zulassungsregeln verpflichten Hersteller medizinischer KI-Anwendungen mittlerweile streng dazu, bekannte Einsatzgrenzen offen zu dokumentieren, nachvollziehbare visuelle Erklärungskarten direkt auf dem Befundungsmonitor anzuzeigen und die reale Leistungsfähigkeit im laufenden Klinikbetrieb regelmäßig unabhängig überprüfen zu lassen.',
      'Künstliche Intelligenz sollte im Gesundheitswesen deshalb konsequent als präzises Assistenzwerkzeug verstanden werden, das auffällige Regionen markiert, zeitraubende Routinemessungen beschleunigt und strukturierte Zweitmeinungen beisteuert – niemals jedoch als autonome Entscheidungsinstanz über menschliche Schicksale. Erfolgreiche Kliniken verknüpfen die Einführung neuer Diagnosesoftware daher eng mit praxisnahen Fortbildungen: Ärztinnen lernen dort nicht allein die technische Bedienung, sondern vor allem, algorithmische Wahrscheinlichkeiten kritisch einzuordnen und im vertrauensvollen Gespräch mit Patientinnen verständlich sowie einfühlsam zu vermitteln.',
    ],
    questions: [
      {
        number: 1,
        prompt: 'Worin liegt laut Text ein wesentlicher Vorteil von KI-Systemen in der Bilddiagnostik?',
        options: [
          { key: 'a', text: 'Sie ersetzen ärztliche Nachtschichten in Krankenhäusern vollständig.' },
          { key: 'b', text: 'Sie können kleinste Auffälligkeiten auch bei Ermüdung des Personals entdecken.' },
          { key: 'c', text: 'Sie machen Röntgen- und MRT-Geräte deutlich günstiger.' },
        ],
        correct: 'b',
        explanation: 'Systeme erkennen feine Veränderungen frühzeitig, besonders nach langen Diensten.',
      },
      {
        number: 2,
        prompt: 'Welche Gefahr entsteht durch einseitige Trainingsdaten?',
        options: [
          { key: 'a', text: 'Die Software liefert bei unterrepräsentierten Patientengruppen ungenauere Ergebnisse.' },
          { key: 'b', text: 'Die Rechenzentren verbrauchen zu viel Energie für Universitätskliniken.' },
          { key: 'c', text: 'Patienten weigern sich, Röntgenbilder erstellen zu lassen.' },
        ],
        correct: 'a',
        explanation: 'Einseitige Daten senken die Trefferquote bei anderen Patientengruppen.',
      },
      {
        number: 3,
        prompt: 'Was bedeutet der Begriff „Black Box“ im Zusammenhang mit neuronalen Netzen?',
        options: [
          { key: 'a', text: 'Die Geräte müssen in abgedunkelten Räumen aufgestellt werden.' },
          { key: 'b', text: 'Die genaue Herleitung einer Systementscheidung bleibt oft intransparent.' },
          { key: 'c', text: 'Die Software speichert Patientendaten dauerhaft ohne Löschmöglichkeit.' },
        ],
        correct: 'b',
        explanation: 'Die konkreten Entscheidungskriterien lassen sich nicht direkt nachvollziehen.',
      },
      {
        number: 4,
        prompt: 'Welche Rolle soll Künstliche Intelligenz laut Medizinethikern künftig einnehmen?',
        options: [
          { key: 'a', text: 'Sie soll eigenständig Therapiepläne ohne Rücksprache verordnen.' },
          { key: 'b', text: 'Sie soll als unterstützendes Werkzeug unter ärztlicher Kontrolle dienen.' },
          { key: 'c', text: 'Sie soll ausschließlich in der Verwaltung eingesetzt werden.' },
        ],
        correct: 'b',
        explanation: 'Die Diagnosehoheit bleibt beim Arzt; KI dient als Assistenzwerkzeug.',
      },
    ],
  },
  {
    id: 'c1-lesen2-sprachwandel',
    level: 'C1',
    category: 'lesen-2',
    title: 'Sprachwandel und Mehrsprachigkeit im 21. Jahrhundert',
    subtitle: 'Warum lebendige Sprachen sich verändern und von Vielfalt profitieren',
    paragraphs: [
      'Kaum ein kulturelles Phänomen wird in Leserbriefen, abendlichen Gesprächsrunden und Feuilletons so emotional und hartnäckig diskutiert wie der fortlaufende Wandel der eigenen Muttersprache. Kritiker beklagen regelmäßig den zunehmenden Einfluss englischer Lehnwörter in Werbung, Wirtschaft und Alltag, stark verkürzte Satzstrukturen in digitalen Kurznachrichten oder den schleichenden Rückgang traditioneller Genitivformen nach bestimmten Präpositionen im gesprochenen Deutsch. Nicht selten wird dabei die besorgte These geäußert, das sprachliche Differenzierungsvermögen einer ganzen Generation könne dauerhaft verflachen. Sprachhistoriker betrachten solche Warnrufe dagegen meist mit bemerkenswerter fachlicher Gelassenheit: Keine lebendige Sprache bleibt über Generationen hinweg starr, und fast wortgleiche Klagen über einen angeblichen Verfall lassen sich bereits in Gelehrtenschriften des achtzehnten Jahrhunderts nachweisen.',
      'Ein nüchterner Rückblick in die europäische Sprachgeschichte belegt eindrucksvoll, wie stark grenzüberschreitende Austauschprozesse das Deutsche von jeher bereichert und geschärft haben. Bereits in vergangenen Jahrhunderten prägten Latein in Rechtsprechung, Medizin und Wissenschaft, Französisch in Architektur, Diplomatie und gehobener Alltagskultur sowie vielfältige regionale Dialekte sowohl den Wortschatz als auch feine stilistische Nuancen tiefgreifend, ohne dass dadurch die literarische Tiefe oder fachliche Präzision gelitten hätte. Im Gegenteil ermöglichen treffende Entlehnungen und produktive Neubildungen häufig erst eine knappe, präzise Benennung moderner technischer, digitaler oder gesellschaftlicher Sachverhalte, für die zuvor umständliche Umschreibungen nötig gewesen wären.',
      'Auch die weitverbreitete Annahme, flüchtige digitale Textnachrichten mit unvollständigen Sätzen zerstörten unweigerlich das grammatische Empfinden junger Menschen, hält groß angelegten empirischen Sprachuntersuchungen kaum stand. Linguistinnen, die tausende private Chatprotokolle systematisch mit schulischen Erörterungen, Laborberichten und universitären Hausarbeiten derselben jungen Schreiberinnen vergleichen, beobachten fast durchgehend eine ausgeprägte Registerkompetenz: Jugendliche und junge Erwachsene trennen meist erstaunlich sicher zwischen lockerer, tempo-orientierter Alltagskommunikation im Freundeskreis – in der Bildzeichen und bewusste Verkürzungen Nähe stiften – und streng geregelter Schriftsprache im Studium oder offiziellen Bewerbungsschreiben.',
      'Parallel dazu gewinnt in einer wirtschaftlich wie kulturell eng vernetzten Gesellschaft ein zweiter prägender Faktor massiv an Bedeutung: die ganz selbstverständlich gelebte individuelle Mehrsprachigkeit im Alltag. In europäischen Metropolen, international zusammengesetzten Projektteams und binationalen Familien wachsen heute Millionen Kinder parallel mit zwei oder mehr vollwertigen Sprachsystemen auf. Über viele Jahrzehnte hinweg hielt sich in Teilen des Schul- und Beratungswesens dennoch hartnäckig das Vorurteil, eine weitere Familiensprache verwirre junge Kinder kognitiv und bremse den zügigen Erwerb der jeweiligen Unterrichtssprache.',
      'Neuere psycholinguistische Langzeitstudien und bildgebende neurowissenschaftliche Untersuchungen zeichnen inzwischen jedoch ein gänzlich anderes, viel differenzierteres Bild. Sie zeigen übereinstimmend, dass Menschen, die im Alltag regelmäßig und flüssig zwischen unterschiedlichen Sprachsystemen wechseln, ihre exekutive Aufmerksamkeit besonders flexibel steuern und Störreize wirksamer ausblenden müssen. Dieser beständige geistige Abgleich fördert häufig die Fähigkeit zum raschen Perspektivwechsel, erleichtert das bewusste Erkennen grammatischer Strukturen beim späteren Erlernen weiterer Fremdsprachen und stärkt die kommunikative Anpassungsfähigkeit in anspruchsvollen beruflichen Verhandlungen.',
      'Eine zeitgemäße Bildungspolitik begreift vielfältige Herkunftssprachen und internationale Sprachbiografien daher zunehmend als wertvolle gesellschaftliche Ressource statt als vermutetes Lernhindernis. Wo Schulen und Hochschulen neben gezielter, konsequenter Förderung in der gemeinsamen Bildungssprache auch mitgebrachte Familiensprachen ausdrücklich wertschätzen, literarisch pflegen und fachsprachlich ausbauen, profitieren langfristig nicht allein einzelne Lernende, sondern ebenso Kultur, Wissenschaft und eine global vernetzte Arbeitswelt.',
    ],
    questions: [
      {
        number: 1,
        prompt: 'Wie bewerten Sprachhistoriker den aktuellen Einfluss von Anglizismen und Kurznachrichten?',
        options: [
          { key: 'a', text: 'Als natürlichen Entwicklungsprozess jeder lebendigen Sprache.' },
          { key: 'b', text: 'Als unmittelbare Bedrohung für das deutsche Bildungssystem.' },
          { key: 'c', text: 'Als völlig neues Phänomen ohne historische Vorbilder.' },
        ],
        correct: 'a',
        explanation: 'Sprachhistoriker betonen, dass sich jede lebendige Sprache stetig wandelt.',
      },
      {
        number: 2,
        prompt: 'Was stellen Linguisten bei der Sprachverwendung junger Menschen fest?',
        options: [
          { key: 'a', text: 'Sie können im Studium keine vollständigen Sätze mehr formulieren.' },
          { key: 'b', text: 'Sie trennen meist zuverlässig zwischen lockerem Chat-Stil und formeller Sprache.' },
          { key: 'c', text: 'Sie verwenden im Alltag ausschließlich französische Lehnwörter.' },
        ],
        correct: 'b',
        explanation: 'Junge Sprecher wechseln sicher zwischen Register und Situation.',
      },
      {
        number: 3,
        prompt: 'Welchen kognitiven Vorteil nennt der Text für mehrsprachige Personen?',
        options: [
          { key: 'a', text: 'Sie erlernen mathematische Formeln doppelt so schnell.' },
          { key: 'b', text: 'Sie wechseln leichter zwischen verschiedenen Blickwinkeln und Denkmustern.' },
          { key: 'c', text: 'Sie benötigen weniger Schlaf nach langen Arbeitstagen.' },
        ],
        correct: 'b',
        explanation: 'Regelmäßiger Sprachwechsel fördert kognitive Flexibilität und Perspektivwechsel.',
      },
    ],
  },

  // ==========================================
  // C1 LESEN TEIL 3 (Selektives Verstehen)
  // ==========================================
  {
    id: 'c1-lesen3-hochschule',
    level: 'C1',
    category: 'lesen-3',
    title: 'Hochschulprogramme, Stipendien & Weiterbildung',
    instructions:
      'Lesen Sie die zehn Situationen (1–10) und finden Sie jeweils das passende Angebot (A–L). Wenn kein Angebot passt, wählen Sie X.',
    situations: [
      {
        number: 1,
        text: 'Sie promovieren im Fach Umwelttechnik und suchen ein kurzfristiges Reisestipendium für einen dreiwöchigen Forschungsaufenthalt in der Schweiz.',
        correctAd: 'C',
        explanation: 'Angebot C fördert genau kurze Auslandsrecherchen von Promovierenden bis zu vier Wochen.',
      },
      {
        number: 2,
        text: 'Als berufstätige Ingenieurin möchten Sie am Wochenende ein kompaktes Seminar zur wissenschaftlichen Präsentationstechnik auf Englisch besuchen.',
        correctAd: 'F',
        explanation: 'Angebot F bietet Wochenend-Intensivtrainings für akademische Vorträge auf Englisch.',
      },
      {
        number: 3,
        text: 'Sie planen ein Auslandssemester in Spanien und benötigen vorab ein beglaubigtes C1-Sprachzertifikat innerhalb von zwei Wochen.',
        correctAd: 'X',
        explanation: 'Keines der Angebote stellt beglaubigte Spanisch-Zertifikate innerhalb von zwei Wochen aus.',
      },
      {
        number: 4,
        text: 'Ein Masterstudent sucht kostenlose Beratung zur Strukturierung und Korrektur seiner empirischen Abschlussarbeit.',
        correctAd: 'A',
        explanation: 'Angebot A (Schreibzentrum Campus) bietet kostenlose Einzelcoachings für Abschlussarbeiten.',
      },
      {
        number: 5,
        text: 'Sie möchten sich ehrenamtlich als Mentorin für Studienanfänger aus dem Ausland engagieren.',
        correctAd: 'H',
        explanation: 'Angebot H (Buddy-Programm International) sucht engagierte Studierende als Paten.',
      },
      {
        number: 6,
        text: 'Sie suchen ein berufsbegleitendes Fernstudium im Bereich Wirtschaftsinformatik ohne Präsenzpflicht.',
        correctAd: 'E',
        explanation: 'Angebot E ermöglicht ein voll digitales Teilzeit-Masterprogramm ohne Anwesenheitspflicht.',
      },
      {
        number: 7,
        text: 'Sie möchten historische Fachbücher aus dem 19. Jahrhundert für ein Seminarprojekt digitalisieren lassen.',
        correctAd: 'B',
        explanation: 'Angebot B (Universitätsarchiv) bietet einen kostenfreien Scan-Service für Altbestände.',
      },
      {
        number: 8,
        text: 'Eine Doktorandin sucht eine Kinderbetreuung am späten Abend (bis 22 Uhr) während der Prüfungsphase.',
        correctAd: 'X',
        explanation: 'Angebot I deckt nur reguläre Betreuungszeiten bis 17:30 Uhr ab.',
      },
      {
        number: 9,
        text: 'Sie möchten lernen, wie man Forschungsdaten mit Python statistisch auswertet und grafisch aufbereitet.',
        correctAd: 'D',
        explanation: 'Angebot D bietet einen praxisnahen Datenanalyse-Kurs mit Python für Forschende.',
      },
      {
        number: 10,
        text: 'Sie interessieren sich für einen öffentlichen Diskussionsabend zum Thema Forschungsethik bei freiem Eintritt.',
        correctAd: 'G',
        explanation: 'Angebot G lädt zum offenen Podiumsgespräch über Ethik in der Wissenschaft ein.',
      },
    ],
    ads: [
      {
        key: 'A',
        headline: 'Schreibzentrum der Universität – Sprechstunde',
        body: 'Sie arbeiten an Ihrer Bachelor-, Master- oder Seminararbeit und wünschen sich professionelles Feedback zu Struktur, rotem Faden und wissenschaftlichem Stil? Wir bieten kostenfreie 45-minütige Einzelberatungen auf Deutsch und Englisch vor Ort im Campus-Gebäude C oder per Video. Anmeldung über das Portal; bitte Entwurf vorab hochladen.',
      },
      {
        key: 'B',
        headline: 'Digitalisierungsservice der Zentralbibliothek',
        body: 'Für Seminararbeiten, Dissertationen und historische Forschungsprojekte digitalisiert das Team der Zentralbibliothek seltene Printausgaben, Zeitschriftenbände und Monographien aus der Zeit vor 1920 kostenfrei als volltextdurchsuchbares PDF. Maximale Bearbeitungszeit: 5 Werktage. Bestellung direkt über den Katalog mit gültigem Bibliotheksausweis.',
      },
      {
        key: 'C',
        headline: 'Mobilitätsfonds für Promovierende',
        body: 'Das Graduiertenzentrum vergibt unbürokratische Reise- und Aufenthaltsstipendien bis zu 1.400 Euro für ein- bis vierwöchige Archiv-, Bibliotheks- oder Laboraufenthalte im europäischen Ausland, insbesondere in der Schweiz, Österreich und den Benelux-Ländern. Bewerbungen von Doktorandinnen aller Fachrichtungen laufend jeweils vier Wochen vor Abreise.',
      },
      {
        key: 'D',
        headline: 'Data Literacy Lab: Statistik & Visualisierung',
        body: 'Viertägiger Intensivworkshop für Forschende und Masterstudierende mit Python, Pandas und Matplotlib: systematische Datenbereinigung, statistische Hypothesentests sowie publikationsreife Grafiken für Natur-, Wirtschafts- und Sozialwissenschaften. Eigener Laptop erforderlich; Teilnahmegebühr für Hochschulangehörige 40 Euro inklusive Skript.',
      },
      {
        key: 'E',
        headline: 'Online-Master Wirtschaftsinformatik (berufsbegleitend)',
        body: 'Akkreditiertes Teilzeit-Masterstudium (4 Semester, 90 ECTS) speziell für Berufstätige in IT und Management: strukturierte Video-Vorlesungen auf Abruf, interaktive Live-Tutorien am Abend und rein digitale Modulprüfungen. Vollständig ortsunabhängig ohne verpflichtende Präsenzphasen am Campus; Studienbeginn zum Winter- und Sommersemester.',
      },
      {
        key: 'F',
        headline: 'Academic English: Conference & Pitch Training',
        body: 'Kompaktes Wochenendseminar (Samstag & Sonntag, jeweils 09:30–16:30 Uhr) für Fach- und Führungskräfte aus Forschung und Ingenieurwesen: wissenschaftliche Projekte auf internationalen Fachtagungen überzeugend auf Englisch präsentieren, komplexe Rückfragen souverän beantworten und Fachdiskussionen moderieren. Kleine Gruppe bis max. 10 Personen; Teilnahmebestätigung inklusive.',
      },
      {
        key: 'G',
        headline: 'Ringvorlesung & Podium: Verantwortung der Forschung',
        body: 'Jeden Donnerstag, 18:30–20:15 Uhr im Audimax: Öffentliche Diskussionsreihe zu Forschungsethik, Datenschutz und gesellschaftlichen Folgen neuer Technologien mit Gästen aus Medizin, Rechtswissenschaft und Informatik. Moderierte Publikumsrunde im Anschluss. Eintritt frei für alle Interessierten, keine vorherige Anmeldung erforderlich.',
      },
      {
        key: 'H',
        headline: 'International Office: Mentorinnen & Mentoren gesucht',
        body: 'Unterstützen Sie neu ankommende internationale Erstsemester und Austauschstudierende während der ersten acht Wochen im Semester! Sie helfen ehrenamtlich bei Anmeldungen, Behördengängen, Stundenplänen und Freizeitaktivitäten. Teilnahme mit Zertifikat über interkulturelles Engagement; Einführungstreffen am 2. Oktober.',
      },
      {
        key: 'I',
        headline: 'Campus-Kita „Kleine Forscher“',
        body: 'Zuverlässige Kindertagesbetreuung für Kinder zwischen ein und sechs Jahren von Studierenden und Hochschulbeschäftigten direkt am Nordcampus. Öffnungszeiten montags bis freitags durchgehend von 07:30 bis 17:30 Uhr inklusive frisch gekochtem Mittagessen; kurzfristige Notfallbetreuung in Randzeiten bis spätestens 18:00 Uhr nach Voranmeldung.',
      },
      {
        key: 'J',
        headline: 'Gründerzentrum CampusStart',
        body: 'Sechsmonatiges Coaching- und Inkubatorprogramm für Ausgründungen aus Hochschule und Forschung: wöchentliche Workshops zu Geschäftsmodell, Patentanmeldung, Teamaufbau und erster Investorenrunde sowie kostenfreie Arbeitsplätze im Co-Working-Space. Bewerbungsschluss für die Herbstkohorte ist der 30. September.',
      },
      {
        key: 'K',
        headline: 'Hochschulsport: Rudern & Ausdauer',
        body: 'Training für Einsteigerinnen und Fortgeschrittene auf dem Stadtsee unter Anleitung erfahrener Rudertrainerinnen: dienstags und donnerstags 17:00–19:00 Uhr am Bootshaus West. Voraussetzung ist der sichere Freischwimmer-Nachweis; Semesterbeitrag 25 Euro inklusive Boots- und Schwimmwestennutzung.',
      },
      {
        key: 'L',
        headline: 'Tandem-Sprachbörse Deutsch / Französisch',
        body: 'Monatliches Kennenlerntreffen jeden ersten Mittwoch um 18:00 Uhr im Café Mensa zur Vermittlung privater Sprachpartnerschaften für Studierende und Berufstätige ab Niveau B1. Keine Prüfungen, keine Zertifikate – im Mittelpunkt stehen ungezwungene Gespräche über Kultur, Alltag und Studium.',
      },
    ],
  },

  // ==========================================
  // C1 SPRACHBAUSTEINE TEIL 1 (Grammatik & Stilistik)
  // ==========================================
  {
    id: 'c1-sb1-forschungssemester',
    level: 'C1',
    category: 'sprachbausteine-1',
    title: 'Antrag auf ein Forschungssemester — Fakultätsleitung',
    salutation: 'Sehr geehrte Frau Dekanin Prof. Dr. Hartmann,',
    paragraphs: [
      'hiermit reiche ich fristgerecht meinen Antrag auf Gewährung eines Forschungsfreisemesters für das kommende Wintersemester ein, {{1}} ich meine laufende Langzeitstudie zur regionalen Wasserwirtschaft abschließen kann.',
      'In den vergangenen drei Jahren ist es unserer Arbeitsgruppe gelungen, umfangreiche Messreihen aus zwölf Flussgebieten zusammenzutragen. Nun bedarf es einer konzentrierten Phase der Auswertung, {{2}} im regulären Lehrbetrieb mit zwölf Semesterwochenstunden kaum ausreichend Zeit bleibt.',
      'Die vollständige Vertretung meiner Pflichtvorlesungen ist bereits geregelt: Dr. Weber hat sich dankenswerterweise bereit {{3}}, das Seminar „Hydrologische Modellierung“ zu übernehmen, {{4}} den Studierenden keinerlei Nachteile bei der Einhaltung ihrer Regelstudienzeit entstehen.',
      'Darüber hinaus liegt eine schriftliche Einladung des Instituts für Klimafolgenforschung in Potsdam vor, wo mir für zwei Monate Zugang zu leistungsfähigen Simulationsrechnern {{5}} wird. Die Finanzierung des Aufenthalts ist durch eingeworbene Drittmittel vollständig {{6}}.',
      'Sollten seitens des Fakultätsrats noch Rückfragen zum geplanten Zeit- und Arbeitsplan {{7}}, stehe ich Ihnen selbstverständlich jederzeit für ein persönliches Gespräch {{8}} Verfügung.',
    ],
    closing: 'Mit vorzüglicher Hochachtung\nProf. Dr. Martin Lindner',
    gaps: [
      {
        number: 1,
        options: [
          { key: 'a', text: 'damit' },
          { key: 'b', text: 'sodass' },
          { key: 'c', text: 'um' },
        ],
        correct: 'a',
        explanation: 'Finalsatz mit eigenem Subjekt („ich“): „damit ich abschließen kann“.',
      },
      {
        number: 2,
        options: [
          { key: 'a', text: 'wozu' },
          { key: 'b', text: 'wofür' },
          { key: 'c', text: 'worüber' },
        ],
        correct: 'b',
        explanation: '„Zeit für etwas bleiben“ -> Relativadverb „wofür“.',
      },
      {
        number: 3,
        options: [
          { key: 'a', text: 'erklärt' },
          { key: 'b', text: 'gesagt' },
          { key: 'c', text: 'gemacht' },
        ],
        correct: 'a',
        explanation: 'Feste gehobene Wendung: „sich bereit erklären, etwas zu übernehmen“.',
      },
      {
        number: 4,
        options: [
          { key: 'a', text: 'sodass' },
          { key: 'b', text: 'obgleich' },
          { key: 'c', text: 'indem' },
        ],
        correct: 'a',
        explanation: 'Konsekutivsatz (Folge der Vertretung): „sodass keinerlei Nachteile entstehen“.',
      },
      {
        number: 5,
        options: [
          { key: 'a', text: 'gewährt' },
          { key: 'b', text: 'erlaubt' },
          { key: 'c', text: 'geduldet' },
        ],
        correct: 'a',
        explanation: 'Gehobene Kollokation: „Zugang zu etwas gewähren“ (Passiv: gewährt wird).',
      },
      {
        number: 6,
        options: [
          { key: 'a', text: 'gesichert' },
          { key: 'b', text: 'gerettet' },
          { key: 'c', text: 'verwahrt' },
        ],
        correct: 'a',
        explanation: 'Feste Verbindung: „Die Finanzierung ist vollständig gesichert“.',
      },
      {
        number: 7,
        options: [
          { key: 'a', text: 'bestehen' },
          { key: 'b', text: 'stehen' },
          { key: 'c', text: 'enthalten' },
        ],
        correct: 'a',
        explanation: '„Rückfragen bestehen“ (Voranstellung von „Sollten“ + Infinitiv „bestehen“).',
      },
      {
        number: 8,
        options: [
          { key: 'a', text: 'zur' },
          { key: 'b', text: 'bei' },
          { key: 'c', text: 'in' },
        ],
        correct: 'a',
        explanation: 'Feste Wendung: „zur Verfügung stehen“.',
      },
    ],
  },
  {
    id: 'c1-sb1-symposium',
    level: 'C1',
    category: 'sprachbausteine-1',
    title: 'Einladung zum interdisziplinären Symposium',
    salutation: 'Sehr geehrte Kolleginnen und Kollegen,',
    paragraphs: [
      'nach dem großen Zuspruch im vergangenen Jahr möchten wir Sie auch in diesem Herbst herzlich zu unserem interdisziplinären Symposium „Stadtgesellschaft im Wandel“ nach Freiburg {{1}}.',
      'Angesichts demografischer Verschiebungen und steigender Wohnkosten rückt die Frage nach sozial gerechter Stadtplanung stärker {{2}} den Mittelpunkt wissenschaftlicher Debatten. Im Rahmen dreier Themenforen wollen wir erörtern, {{3}} sich ökologische Sanierungsziele und bezahlbarer Wohnraum miteinander vereinbaren lassen.',
      'Es ist uns gelungen, renommierte Fachleute aus Architektur, Soziologie und Kommunalverwaltung als Vortragende zu {{4}}. Besonderen Wert legen wir darauf, {{5}} ausreichend Raum für kontroverse Diskussionen mit dem Publikum bleibt.',
      'Wir bitten um verbindliche Anmeldung bis zum 15. September, {{6}} wir die Tagungsräume sowie die Verpflegung bedarfsgerecht planen können. Für Nachwuchswissenschaftlerinnen besteht zudem die Möglichkeit, sich {{7}} einen Reisekostenzuschuss zu bewerben.',
    ],
    closing: 'Mit kollegialen Grüßen\nDas Organisationsteam',
    gaps: [
      {
        number: 1,
        options: [
          { key: 'a', text: 'einladen' },
          { key: 'b', text: 'berufen' },
          { key: 'c', text: 'auffordern' },
        ],
        correct: 'a',
        explanation: '„zu einem Symposium einladen“.',
      },
      {
        number: 2,
        options: [
          { key: 'a', text: 'in' },
          { key: 'b', text: 'an' },
          { key: 'c', text: 'auf' },
        ],
        correct: 'a',
        explanation: 'Richtung (Akkusativ): „in den Mittelpunkt rücken“.',
      },
      {
        number: 3,
        options: [
          { key: 'a', text: 'inwiefern' },
          { key: 'b', text: 'weshalb' },
          { key: 'c', text: 'obgleich' },
        ],
        correct: 'a',
        explanation: 'Indirekte Frage nach Art und Umfang: „inwiefern sich ... vereinbaren lassen“.',
      },
      {
        number: 4,
        options: [
          { key: 'a', text: 'gewinnen' },
          { key: 'b', text: 'erobern' },
          { key: 'c', text: 'erreichen' },
        ],
        correct: 'a',
        explanation: 'Kollokation: „jemanden als Vortragenden gewinnen“.',
      },
      {
        number: 5,
        options: [
          { key: 'a', text: 'dass' },
          { key: 'b', text: 'weil' },
          { key: 'c', text: 'falls' },
        ],
        correct: 'a',
        explanation: 'Korrelat „darauf“ verlangt den dass-Satz: „legen Wert darauf, dass ...“.',
      },
      {
        number: 6,
        options: [
          { key: 'a', text: 'damit' },
          { key: 'b', text: 'sodass' },
          { key: 'c', text: 'obwohl' },
        ],
        correct: 'a',
        explanation: 'Beabsichtigter Zweck: „damit wir planen können“.',
      },
      {
        number: 7,
        options: [
          { key: 'a', text: 'um' },
          { key: 'b', text: 'auf' },
          { key: 'c', text: 'nach' },
        ],
        correct: 'a',
        explanation: 'Verb mit fester Präposition: „sich um einen Zuschuss bewerben“.',
      },
    ],
  },

  // ==========================================
  // C1 SPRACHBAUSTEINE TEIL 2 (Wortschatz & Kohärenz)
  // ==========================================
  {
    id: 'c1-sb2-arbeitswelt',
    level: 'C1',
    category: 'sprachbausteine-2',
    title: 'Lebenslanges Lernen als Wettbewerbsvorteil',
    paragraphs: [
      'Angesichts des rasanten technologischen Wandels reicht eine einmal abgeschlossene Berufsausbildung heute kaum noch für ein gesamtes Erwerbsleben {{1}}. Unternehmen stehen daher vor der Aufgabe, Weiterbildung nicht lediglich als gelegentliche Pflichtübung zu betrachten, {{2}} fest in die tägliche Arbeitskultur zu integrieren.',
      'Entscheidend für den Lernerfolg ist jedoch, {{3}} Beschäftigte ausreichend Zeitfenster erhalten, um neue Kompetenzen unmittelbar in der Praxis anzuwenden. Werden Seminare ausschließlich nach Feierabend angesetzt, sinkt die Motivation spürbar, {{4}} die berufliche Belastung ohnehin hoch ist.',
      'Erfolgreiche Betriebe setzen deshalb auf flexible Lernplattformen in Kombination mit internem Mentoring. Erfahrene Fachkräfte geben ihr Wissen weiter, {{5}} jüngere Kolleginnen neue digitale Methoden einbringen. Auf diese Weise profitieren beide Seiten, {{6}} sich das Unternehmen langfristig gegen Fachkräftemangel wappnet.',
    ],
    wordBank: [
      'aus',
      'sondern',
      'dass',
      'zumal',
      'während',
      'indem',
      'obwohl',
      'darum',
      'falls',
      'damit',
    ],
    solutions: {
      1: 'aus',
      2: 'sondern',
      3: 'dass',
      4: 'zumal',
      5: 'während',
      6: 'indem',
    },
    explanations: {
      1: 'Trennbares Verb „ausreichen“ -> „reicht ... aus“.',
      2: '„nicht lediglich ..., sondern“.',
      3: 'Objekt-/Subjektsatz: „Entscheidend ist, dass ...“.',
      4: 'Verstärkende Begründung: „zumal die Belastung ohnehin hoch ist“.',
      5: 'Gegenüberstellung / Gleichzeitigkeit: „während jüngere Kolleginnen ...“.',
      6: 'Art und Weise / Mittel: „indem sich das Unternehmen wappnet“.',
    },
  },
  {
    id: 'c1-sb2-urbanisierung',
    level: 'C1',
    category: 'sprachbausteine-2',
    title: 'Urbanisierung und sozialer Zusammenhalt',
    paragraphs: [
      'Immer mehr Menschen zieht es weltweit in dynamische Metropolregionen, {{1}} dort das Angebot an Arbeitsplätzen, Hochschulen und kulturellen Einrichtungen besonders vielfältig ist. Gleichzeitig stellt dieses ungebremste Wachstum die Kommunen vor erhebliche Infrastrukturprobleme, {{2}} bezahlbarer Wohnraum in zentralen Lagen zunehmend knapp wird.',
      'Soziologen weisen eindringlich {{3}} hin, dass steigende Mieten nicht bloß ein individuelles Budgetproblem darstellen. Verdrängt der Wohnungsmarkt Familien mit mittleren Einkommen an den Stadtrand, droht eine räumliche Entmischung der Bevölkerung, {{4}} Folgen den gesellschaftlichen Zusammenhalt nachhaltig schwächen.',
      'Um einer solchen Spaltung frühzeitig entgegenzuwirken, setzen fortschrittliche Städte auf eine Mischung aus kommunalem Wohnungsbau und kooperativen Baugruppen. {{5}} wird ein fester Anteil neuer Quartiere dauerhaft der Spekulation entzogen, {{6}} gleichzeitig lebendige Erdgeschosszonen mit Läden und Begegnungsräumen entstehen. Entscheidend bleibt jedoch, {{7}} diese Maßnahmen langfristig politisch abgesichert sind, {{8}} sie nicht bei jedem Regierungswechsel zur Disposition stehen. Nur {{9}} gelingt es, Großstädte als lebenswerte Orte für alle Generationen zu bewahren, {{10}} Vielfalt als Stärke wirkt.',
    ],
    wordBank: [
      'weil',
      'zumal',
      'darauf',
      'deren',
      'Dadurch',
      'während',
      'dass',
      'damit',
      'so',
      'sodass',
      'obgleich',
      'dessen',
      'worauf',
      'indem',
      'denn',
    ],
    solutions: {
      1: 'weil',
      2: 'zumal',
      3: 'darauf',
      4: 'deren',
      5: 'Dadurch',
      6: 'während',
      7: 'dass',
      8: 'damit',
      9: 'so',
      10: 'sodass',
    },
    explanations: {
      1: 'Begründung im Nebensatz: „weil ... besonders vielfältig ist“.',
      2: 'Zusätzliche Verschärfung der Begründung: „zumal bezahlbarer Wohnraum knapp wird“.',
      3: 'Korrelat zu „hinweisen auf“: „weisen darauf hin, dass ...“.',
      4: 'Relativpronomen Genitiv Femininum („die Entmischung“): „deren Folgen“.',
      5: 'Mittel/Bezug auf den vorigen Satz: „Dadurch wird ...“.',
      6: 'Parallele Entwicklung: „während gleichzeitig ... entstehen“.',
      7: 'Subjektsatz nach „Entscheidend bleibt“: „dass“.',
      8: 'Zweck/Absicht: „damit sie nicht zur Disposition stehen“.',
      9: 'Modaler Rückverweis: „Nur so gelingt es“.',
      10: 'Folge/Ergebnis: „sodass Vielfalt als Stärke wirkt“.',
    },
  },
  {
    id: 'c1-sb2-energiewende',
    level: 'C1',
    category: 'sprachbausteine-2',
    title: 'Energiewende und industrielle Transformation',
    paragraphs: [
      'Der Übergang zu einer klimaneutralen Wirtschaft erfordert weit mehr als den bloßen Austausch einzelner Kraftwerke. Energieintensive Branchen wie die Stahl- oder Chemieindustrie stehen vor der Herausforderung, jahrzehntelang bewährte Produktionsprozesse grundlegend umzubauen, {{1}} ihre internationale Wettbewerbsfähigkeit zu gefährden.',
      'Ein zentraler Engpass liegt derzeit im Ausbau überregionaler Stromnetze sowie großer Speicheranlagen. Da Wind- und Sonnenenergie naturgemäß schwanken, müssen überschüssige Strommengen zwischengespeichert werden, {{2}} auch an windstillen Wintertagen eine stabile Versorgung gewährleistet bleibt. {{3}} investieren Forschungsteams intensiv in grünen Wasserstoff und leistungsfähige Batterien.',
      'Gleichwohl hängt das Gelingen der Transformation nicht allein von technischen Durchbrüchen {{4}}. Ebenso entscheidend sind verlässliche rechtliche Rahmenbedingungen, {{5}} Unternehmen Planungssicherheit für milliardenschwere Investitionen erhalten. Werden Genehmigungsverfahren deutlich beschleunigt, lassen sich neue Anlagen binnen weniger Jahre errichten, {{6}} Bürokratie Projekte über ein Jahrzehnt blockiert. Langfristig erweist sich nachhaltige Industrieproduktion somit nicht als Kostenfaktor, {{7}} als moderner Standortvorteil, {{8}} Fachkräfte aus aller Welt anzieht.',
    ],
    wordBank: [
      'ohne',
      'damit',
      'Deshalb',
      'ab',
      'durch die',
      'statt dass',
      'sondern',
      'der',
      'obwohl',
      'auf',
      'wobei',
      'denn',
    ],
    solutions: {
      1: 'ohne',
      2: 'damit',
      3: 'Deshalb',
      4: 'ab',
      5: 'durch die',
      6: 'statt dass',
      7: 'sondern',
      8: 'der',
    },
    explanations: {
      1: '„ohne ... zu gefährden“.',
      2: 'Finalsatz: „damit eine stabile Versorgung gewährleistet bleibt“.',
      3: 'Konsekutive Satzverbindung: „Deshalb investieren ...“.',
      4: 'Trennbares Verb „abhängen von“ -> „hängt nicht allein ... ab“.',
      5: 'Relativsatz (Plural „Rahmenbedingungen“): „durch die Unternehmen Planungssicherheit erhalten“.',
      6: 'Ersatz/Gegensatz: „statt dass Bürokratie Projekte blockiert“.',
      7: '„nicht als ..., sondern als ...“.',
      8: 'Relativpronomen Maskulinum („der Standortvorteil“): „der Fachkräfte anzieht“.',
    },
  },

  // ==========================================
  // C1 SCHREIBEN (Erörterung & Stellungnahme)
  // ==========================================
  {
    id: 'c1-schreiben-eroerterung',
    level: 'C1',
    category: 'schreiben',
    title: 'Stellungnahme: Homeoffice-Pflicht oder Präsenzkultur?',
    taskType: 'Schreiben C1: Wissenschaftliche / Sachliche Erörterung',
    durationMinutes: 45,
    minWords: 250,
    flyerTitle: 'Ausgangsthese zur Erörterung',
    flyerParagraphs: [
      '„Hybride Arbeitsmodelle steigern zwar die individuelle Zufriedenheit, gefährden jedoch langfristig Innovationskraft und Unternehmenskultur.“',
      'Nehmen Sie zu dieser Aussage differenziert Stellung. Wägen Sie Argumente für und gegen mobile Arbeit ab und formulieren Sie ein eigenes Fazit.',
    ],
    flyerContact: 'TELC Deutsch C1 · Textsorte: Strukturierte Stellungnahme / Erörterung',
    promptIntro:
      'Verfassen Sie eine kohärente, sprachlich differenzierte Stellungnahme auf C1-Niveau mit Einleitung, Pro- und Kontra-Argumentation sowie begründetem Fazit.',
    bulletInstruction: 'Berücksichtigen Sie folgende Aspekte:',
    bullets: [
      'Einleitung mit Hinführung zur aktuellen Debatte',
      'Argumente für flexible / hybride Arbeitsmodelle (Vereinbarkeit, Fokuszeit)',
      'Risiken dauerhafter räumlicher Distanz (Teamgeist, informeller Austausch)',
      'Abgewogenes Fazit mit konkretem Lösungsvorschlag',
    ],
    closingReminder:
      'Achten Sie auf gehobenen C1-Wortschatz, Konnektoren und klare Absatzstruktur (Ziel: mind. 250 Wörter).',
    expectedKeywords: ['Homeoffice', 'Innovation', 'Team', 'Austausch', 'Fazit', 'einerseits', 'andererseits'],
    sampleLetter: `Betreff: Stellungnahme zur Bedeutung hybrider Arbeitsmodelle

Seit dem tiefgreifenden Wandel der Arbeitswelt in den vergangenen Jahren wird intensiv darüber diskutiert, ob mobile Arbeit die Leistungsfähigkeit von Unternehmen eher fördert oder beeinträchtigt. Während Beschäftigte gewonnene Flexibilität schätzen, äußern einige Führungskräfte die Sorge, dass langfristig das kreative Miteinander leide.

Einerseits bieten hybride Arbeitsmodelle unbestreitbare Vorteile. Durch den Wegfall täglicher Pendelzeiten gewinnen Mitarbeiter wertvolle Lebenszeit und reduzieren ihre Belastung erheblich. Zudem lassen sich anspruchsvolle Konzepte im ruhigen häuslichen Umfeld oft konzentrierter ausarbeiten als in belebten Großraumbüros. Für Unternehmen erweitert sich gleichzeitig der Bewerberkreis über die eigene Region hinaus.

Andererseits darf nicht übersehen werden, dass spontane Begegnungen an der Kaffeeküche oder im Flur häufig den Anstoß für innovative Ideen geben. Gerade neue Teammitglieder tun sich schwerer, informelle Abläufe zu erfassen, wenn der persönliche Kontakt auf kurze Videokonferenzen beschränkt bleibt. Ein bloßes Nebeneinander isolierter Einzelkämpfer kann den Zusammenhalt tatsächlich schwächen.

Zusammenfassend lässt sich festhalten, dass weder reine Präsenzpflicht noch völlige Abwesenheit eine optimale Lösung darstellt. Vielmehr liegt die Stärke in verbindlichen Ankertagen vor Ort für Workshops und kreative Abstimmungen, kombiniert mit eigenverantwortlichem Arbeiten von zu Hause.`,
  },
  {
    id: 'c1-schreiben-studiengebuehren',
    level: 'C1',
    category: 'schreiben',
    title: 'Erörterung: Gebührenfreie Hochschulbildung vs. Studienbeiträge',
    taskType: 'Schreiben C1: Argumentative Erörterung',
    durationMinutes: 45,
    minWords: 250,
    flyerTitle: 'Thema: Finanzierung von Hochschulen',
    flyerParagraphs: [
      '„Bildung ist ein öffentliches Gut und sollte unabhängig vom Einkommen der Eltern allen offenstehen.“',
      '„Moderate Studiengebühren stärken die Eigenverantwortung und verbessern die Ausstattung von Laboren und Bibliotheken spürbar.“',
    ],
    flyerContact: 'TELC Deutsch C1 · Textsorte: Pro-und-Contra-Erörterung',
    promptIntro:
      'Setzen Sie sich mit beiden Positionen kritisch auseinander und entwickeln Sie eine eigene begründete Haltung zur Hochschulfinanzierung.',
    bulletInstruction: 'Strukturieren Sie Ihren Text anhand folgender Punkte:',
    bullets: [
      'Aktuelle Relevanz der Diskussion um Chancengleichheit und Hochschulbudgets',
      'Argumente für eine gebührenfreie Hochschulbildung',
      'Mögliche Vorteile zweckgebundener Studienbeiträge und Stipendiensysteme',
      'Persönliches Fazit und Ausblick',
    ],
    closingReminder:
      'Verwenden Sie abwechslungsreiche Konnektoren, Nominalstil und präzise Argumente (mind. 250 Wörter).',
    expectedKeywords: ['Hochschule', 'Chancengleichheit', 'Gebühren', 'Bildung', 'Ausstattung', 'Fazit'],
    sampleLetter: `Betreff: Erörterung zur Einführung von Studiengebühren an öffentlichen Hochschulen

Die Frage, wie staatliche Universitäten angesichts steigender Studierendenzahlen und wachsender Forschungsaufgaben angemessen finanziert werden können, beschäftigt Bildungspolitik und Gesellschaft seit Jahrzehnten. Während Befürworter von Studienbeiträgen auf Qualitätsgewinne verweisen, betonen Kritiker das Prinzip sozialer Durchlässigkeit.

Für ein gebührenfreies Studium spricht vor allem die Chancengleichheit. Hohe Kosten schrecken insbesondere junge Menschen aus einkommensschwächeren Haushalten davon ab, ein langjähriges Studium aufzunehmen, obwohl sie fachlich hervorragend geeignet wären. Darüber hinaus profitiert die gesamte Volkswirtschaft von gut ausgebildeten Fachkräften, die später über Einkommensteuern zur Finanzierung des Gemeinwesens beitragen.

Auf der anderen Seite argumentieren Hochschulleitungen, dass zusätzliche Mittel gezielt in kleinere Seminargruppen, moderne Laborgeräte und längere Bibliotheksöffnungszeiten fließen könnten. Zudem verweisen Befürworter darauf, dass nachgelagerte Modelle – etwa Rückzahlungen erst ab einem bestimmten Einstiegsgehalt – finanzielle Hürden zu Studienbeginn abfedern würden.

Dennoch überwiegen meiner Überzeugung nach die Argumente gegen allgemeine Studiengebühren. Eine qualitativ hochwertige Lehre sollte nicht vom privaten Geldbeutel abhängen, sondern durch verlässliche staatliche Grundfinanzierung gesichert werden, ergänzt durch gezielte Stipendien für besondere Bedarfe.`,
  },
  {
    id: 'c1-schreiben-sozialjahr',
    level: 'C1',
    category: 'schreiben',
    title: 'Stellungnahme: Verpflichtendes Sozialjahr nach der Schule?',
    taskType: 'Schreiben C1: Gesellschaftliche Stellungnahme',
    durationMinutes: 45,
    minWords: 250,
    flyerTitle: 'Diskussionsimpuls: Gesellschaftlicher Zusammenhalt',
    flyerParagraphs: [
      'In regelmäßigen Abständen wird vorgeschlagen, nach dem Schulabschluss ein verpflichtendes soziales oder ökologisches Jahr für alle jungen Erwachsenen einzuführen.',
      'Befürworter erhoffen sich davon mehr gesellschaftlichen Zusammenhalt und Entlastung im Pflegebereich; Kritiker verweisen auf Eingriffe in die persönliche Lebensplanung.',
    ],
    flyerContact: 'TELC Deutsch C1 · Textsorte: Stellungnahme',
    promptIntro:
      'Verfassen Sie eine sachliche, gut gegliederte Stellungnahme zu einem verpflichtenden Gesellschaftsjahr.',
    bulletInstruction: 'Gehen Sie dabei auf folgende Aspekte ein:',
    bullets: [
      'Bedeutung des ehrenamtlichen und sozialen Engagements in einer alternden Gesellschaft',
      'Chancen für die persönliche Orientierung junger Menschen',
      'Einwände hinsichtlich Berufseinstieg, Freiheit und fehlender Fachqualifikation',
      'Alternativen (z. B. bessere Förderung freiwilliger Dienste)',
    ],
    closingReminder:
      'Achten Sie auf einen überzeugenden Spannungsbogen und mindestens 250 Wörter.',
    expectedKeywords: ['Gesellschaft', 'Engagement', 'Pflicht', 'freiwillig', 'Orientierung', 'Fazit'],
    sampleLetter: `Betreff: Stellungnahme zur Einführung eines verpflichtenden Gesellschaftsjahres

Angesichts des demografischen Wandels und zunehmender Polarisierung wird immer häufiger darüber debattiert, ob ein allgemeiner Pflichtdienst im sozialen, kulturellen oder ökologischen Bereich den gesellschaftlichen Zusammenhalt stärken könnte.

Zweifellos böte ein solches Jahr jungen Schulabgängerinnen die Gelegenheit, über den eigenen Lebenshorizont hinauszublicken und praktische Erfahrungen in Pflegeeinrichtungen, Naturschutzverbänden oder Schulen zu sammeln. Viele Freiwillige berichten schon heute, dass der direkte Kontakt mit anderen Lebensrealitäten ihre Sozialkompetenz und berufliche Orientierung nachhaltig gefördert habe.

Dennoch stehen einer gesetzlichen Verpflichtung gewichtige Einwände entgegen. Zum einen verzögert ein Pflichtjahr den Einstieg in Ausbildung oder Studium um volle zwölf Monate – in Zeiten eines akuten Fachkräftemangels ein spürbarer Nachteil. Zum anderen ersetzen ungelernte Hilfskräfte keine ausgebildeten Pflegekräfte, sodass strukturelle Probleme in Kliniken und Heimen dadurch nicht gelöst würden.

Vor diesem Hintergrund erscheint es sinnvoller, bestehende freiwillige Formate wie das Freiwillige Soziale Jahr finanziell deutlich attraktiver zu gestalten und gesellschaftlich höher anzuerkennen, anstatt Zwang auszuüben.`,
  },

  // ==========================================
  // C1 SPRECHEN
  // ==========================================
  {
    id: 'c1-sprechen-praesentation',
    level: 'C1',
    category: 'sprechen',
    title: 'Sprechen C1 — Akademische Präsentation & Diskussion',
    partLabel: 'Mündliche Prüfung C1 · ca. 16 Min.',
    durationMinutes: 16,
    overview:
      'Auf C1-Niveau präsentieren Sie ein anspruchsvolles gesellschaftliches oder wissenschaftliches Thema frei und führen anschließend eine differenzierte Kontroversendiskussion.',
    tasks: [
      {
        heading: 'Teil 1: Kurzvortrag (ca. 4 Minuten)',
        description: 'Strukturieren Sie Ihren Vortrag in These, Beispiele, Gegenargumente und Fazit.',
        prompts: [
          'Künstliche Intelligenz in der Hochschullehre — Entlastung oder Risiko?',
          'Wachsende Megastädte vs. Stärkung ländlicher Regionen',
          'Mehrsprachigkeit als Schlüsselkompetenz in europäischen Unternehmen',
        ],
      },
      {
        heading: 'Teil 2: Diskussion & Zusammenfassung',
        description: 'Verteidigen Sie Ihren Standpunkt präzise und fassen Sie die Diskussion am Ende zusammen.',
        prompts: [
          'Auf kritische Rückfragen des Prüfungsgegenübers spontan eingehen',
          'Gemeinsam einen Kompromiss oder eine Empfehlung formulieren',
        ],
      },
    ],
    redemittel: [
      {
        category: 'Differenziert argumentieren (C1)',
        phrases: [
          'In diesem Zusammenhang gilt es zu berücksichtigen, dass ...',
          'Dem lässt sich entgegenhalten, dass empirische Daten ein anderes Bild zeichnen.',
          'Vor diesem Hintergrund plädiere ich für eine ausgewogene Balance zwischen ...',
        ],
      },
      {
        category: 'Überleiten & Zusammenfassen',
        phrases: [
          'Lassen Sie mich diesen Gedanken anhand eines konkreten Beispiels verdeutlichen.',
          'Fassen wir die bisherigen Kernargumente kurz zusammen: ...',
        ],
      },
    ],
  },
  {
    id: 'c1-sprechen-themenkatalog',
    level: 'C1',
    category: 'sprechen',
    title: 'Sprechen C1 — Themenkatalog: Ethik, Umwelt & Digitalisierung',
    partLabel: 'Mündliche Prüfung C1 · Themenpool',
    durationMinutes: 16,
    overview:
      'Trainieren Sie spontanes, nuanciertes Sprechen anhand typischer C1-Diskussionsthemen aus Wissenschaft, Gesellschaft und Arbeitswelt.',
    tasks: [
      {
        heading: 'Themenbereich Technologie & Ethik',
        description: 'Wägen Sie Innovationspotenziale gegen Datenschutz und soziale Verantwortung ab.',
        prompts: [
          'Sollten algorithmische Entscheidungen bei Bewerbungen gesetzlich verboten werden?',
          'Recht auf Nichterreichbarkeit nach Feierabend — sinnvoll oder realitätsfremd?',
        ],
      },
      {
        heading: 'Themenbereich Umwelt & Konsum',
        description: 'Diskutieren Sie politische Steuerungsinstrumente im Vergleich zu Eigenverantwortung.',
        prompts: [
          'Verantwortung der Politik vs. Verantwortung einzelner Konsumenten beim Klimaschutz',
          'Verpackungssteuer auf Einwegprodukte als wirksames Lenkungsinstrument?',
        ],
      },
    ],
    redemittel: [
      {
        category: 'Hypothesen & Einschränkungen (C1)',
        phrases: [
          'Unter der Voraussetzung, dass klare Regeln gelten, ließe sich ... umsetzen.',
          'So nachvollziehbar dieser Einwand auch sein mag, bleibt doch zu bedenken, dass ...',
          'Aus langfristiger Perspektive überwiegt meines Erachtens der gesellschaftliche Nutzen.',
        ],
      },
    ],
  },
];

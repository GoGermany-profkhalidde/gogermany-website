import type { Lesen2Exercise } from '../types/exam';
import { makeB1Lesen2 } from './b1LesenHelpers';

export const B1_LESEN2_PART_B: Lesen2Exercise[] = [
  makeB1Lesen2(
    'b1-l2-thomas',
    'THOMAS',
    'Freiwilliges Soziales Jahr: Orientierung nach der Schule',
    [
      'Nach zwölf oder dreizehn Jahren auf der Schulbank freuen sich die meisten Jugendlichen zunächst auf die letzten Prüfungen und die Freiheit danach. Doch sobald das Abschlusszeugnis in der Tasche liegt, stehen viele junge Erwachsene plötzlich vor einer schwierigen Frage: Welcher Ausbildungsberuf oder welches Studienfach passt wirklich zu den eigenen Stärken und Interessen? Nicht selten brechen junge Menschen ein Studium schon nach zwei Semestern ab, weil ihnen vorab jeder praktische Einblick gefehlt hat.',
      'Eine bewährte Alternative zu einer vorschnellen Entscheidung bietet das Freiwillige Soziale Jahr – kurz FSJ. Zwölf Monate lang packen Jugendliche und junge Erwachsene zwischen sechzehn und sechsundzwanzig Jahren tatkräftig im Alltag einer sozialen oder kulturellen Einrichtung mit an. Die Einsatzmöglichkeiten sind vielfältig und reichen von Kindergärten, Krankenhäusern und Seniorenheimen bis hin zu Sportvereinen, Jugendzentren oder Naturschutzstationen.',
      'Anders als bei unbezahlten Kurzpraktika stehen die Freiwilligen rechtlich und finanziell auf solidem Boden: Sie erhalten ein monatliches Taschengeld für die wichtigsten Ausgaben, sind vollständig sozialversichert, und oft bleibt sogar der Anspruch auf Kindergeld für die Familie bestehen. In einigen Einrichtungen wie großen Kliniken oder Schullandheimen stehen zudem günstige Zimmer oder kostenlose Mahlzeiten zur Verfügung.',
      'Ein wesentlicher Bestandteil des Jahres sind die fünfundzwanzig gesetzlich festgelegten Seminartage, die meist in kompakten einwöchigen Gruppenfahrten stattfinden. Gemeinsam mit Gleichaltrigen aus anderen Einsatzstellen sprechen die Teilnehmenden offen über schöne Erlebnisse, aber auch über schwierige Situationen im Umgang mit Patientinnen oder Kindern. Dabei entdecken viele ganz neue Seiten an sich – etwa unerwartete Geduld bei der Pflege, Ruhe in Stressmomenten oder Organisationstalent bei Jugendfreizeiten.',
      'Auch für den weiteren Lebensweg zahlt sich dieses Jahr fast immer aus. Ausbildungsbetriebe und Personalabteilungen bewerten ein abgeschlossenes FSJ sehr positiv, weil Bewerberinnen soziale Reife, Zuverlässigkeit und Teamfähigkeit praktisch unter Beweis gestellt haben. Zudem erkennen viele Hochschulen die Zeit bei medizinischen, sozialen oder pädagogischen Studiengängen oft sogar direkt als Vorpraktikum an.',
    ],
    [
      {
        prompt: 'Wie lange dauert ein Freiwilliges Soziales Jahr in der Regel?',
        options: [
          'Nur zwei Wochen in den Sommerferien.',
          'Etwa zwölf Monate.',
          'Mindestens fünf Jahre.',
        ],
        correctIndex: 1,
        explanation: 'Ein klassisches FSJ umfasst ein Jahr praktischer Mitarbeit.',
      },
      {
        prompt: 'Was bietet das FSJ neben der Arbeit in einer Einrichtung?',
        options: [
          'Ein Taschengeld, Versicherungsschutz und begleitende Seminare.',
          'Ein kostenloses Auto und eine eigene Villa.',
          'Die automatische Befreiung von allen Universitätsprüfungen.',
        ],
        correctIndex: 0,
        explanation: 'Taschengeld, Sozialversicherung und Austauschseminare gehören fest dazu.',
      },
      {
        prompt: 'Wie sehen Betriebe und Hochschulen ein absolviertes FSJ?',
        options: [
          'Als verlorene Zeit ohne Nutzen.',
          'Als positives Zeichen für Praxis- und Teamerfahrung.',
          'Als Hindernis für eine Bewerbung.',
        ],
        correctIndex: 1,
        explanation: 'Praxiserfahrung und soziale Reife werden sehr geschätzt.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-jan',
    'JAN',
    'Warum immer mehr Menschen barfuß oder in Minimalschuhen laufen',
    [
      'In modernen Städten bewegen wir uns vom Morgen bis zum späten Abend fast ausschließlich auf ebenem Asphalt, glatten Bürofliesen und harten Gehwegen. Dabei stecken unsere Füße fast ununterbrochen in eng geschnittenen Schuhen mit dicken, steifen Sohlen und weichen Polstern. Was auf den ersten Blick besonders bequem und schützend wirkt, betrachten Orthopäden und Sportmediziner inzwischen zunehmend kritisch.',
      'Messungen in Bewegungs-Laboren belegen nämlich einen unerwünschten Nebeneffekt: Weil dicke Sohlen jeden kleinen Stoß abfangen und das Fußgewölbe starr stützen, muss unsere tiefe Fußmuskulatur im Alltag kaum noch eigene Haltearbeit leisten. Wie jeder selten benutzte Muskel im Körper baut sie über Jahre hinweg ab, was langfristig häufig zu Fehlstellungen, knickenden Knöcheln oder Verspannungen bis in Knie und Rücken führen kann.',
      'Eine unterhaltsame Gegenbewegung stellen die sogenannten Barfußparks dar, die in den letzten Jahren in vielen Erholungsgebieten und Kurorten entstanden sind. Auf einem ein bis zwei Kilometer langen, sorgfältig gesäuberten Rundweg ziehen Besucher Schuhe und Socken einfach aus und laufen über die unterschiedlichsten Naturmaterialien: weiches grünes Waldmoos, kühle runde Kieselsteine, warmen Sand, Rindenmulch und sogar flache, erfrischende Bachläufe.',
      'Schon nach wenigen Minuten spüren die Gäste, wie wach die tausenden Nervenenden an den Fußsohlen plötzlich werden. Jeder Schritt erfordert kleine Ausgleichsbewegungen der Zehen und des Sprunggelenks – das trainiert nicht nur Kraft und Gleichgewicht, sondern wirkt auf Kinder wie Erwachsene wie eine anregende natürliche Massage, nach der sich die Beine angenehm leicht anfühlen.',
      'Wer dieses freie Laufgefühl auch im Berufsalltag erleben möchte, greift vermehrt zu leichten Minimalschuhen mit hauchdünner, biegsamer Sohle und viel Platz für die Zehen. Sportmediziner geben dabei jedoch einen wichtigen Rat mit auf den Weg: Man sollte niemals unvorbereitet sofort zehn Kilometer damit joggen, sondern langsam mit kurzen Spaziergängen von fünfzehn Minuten beginnen, damit sich Bänder, Sehnen und Wadenmuskeln behutsam an die neue Belastung gewöhnen.',
    ],
    [
      {
        prompt: 'Was bemängeln Sportmediziner an sehr dicken Schuhsohlen im Alltag?',
        options: [
          'Die Fußmuskulatur wird zu wenig gefordert.',
          'Man läuft damit automatisch schneller als nötig.',
          'Sie sind im Winter immer zu kalt.',
        ],
        correctIndex: 0,
        explanation: 'Feste Sohlen nehmen dem Fuß viel natürliche Haltearbeit ab.',
      },
      {
        prompt: 'Was erleben Besucher in einem Barfußpark?',
        options: [
          'Sie testen verschiedene Naturböden wie Moos, Steine und Wasser.',
          'Sie müssen neue Wanderschuhe kaufen.',
          'Sie dürfen nur auf Asphalt rennen.',
        ],
        correctIndex: 0,
        explanation: 'Abwechslungsreiche Untergründe regen Muskeln und Sinne an.',
      },
      {
        prompt: 'Welchen Rat geben Experten für den Umstieg auf Minimalschuhe?',
        options: [
          'Sofort einen Marathon darin zu laufen.',
          'Mit kurzen Strecken zu starten, um den Körper langsam zu gewöhnen.',
          'Sie nur zum Schlafen anzuziehen.',
        ],
        correctIndex: 1,
        explanation: 'Eine langsame Eingewöhnung schützt Sehnen und Gelenke.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-viktor',
    'VIKTOR',
    'Arbeiten im Homeoffice — Vor- und Nachteile im Alltag',
    [
      'Noch vor wenigen Jahren galt das Arbeiten von zu Hause in vielen Unternehmen als seltene Ausnahme, die nur nach langen Genehmigungen gewährt wurde. Inzwischen gehört das Homeoffice in Verwaltungen, Redaktionen, Agenturen und großen Konzernen für Millionen Angestellte selbstverständlich zum beruflichen Alltag. Wer einmal erlebt hat, wie sich die gewonnene Zeit anfühlt, möchte diese Flexibilität selten wieder vollständig aufgeben.',
      'Der offensichtlichste Pluspunkt ist der Wegfall des oft nervenaufreibenden täglichen Arbeitswegs. Pendlerinnen sparen morgens und abends nicht selten jeweils vierzig Minuten in überfüllten Zügen oder auf verstopften Stadtautobahnen. Diese freie Stunde kommt unmittelbar dem Familienleben zugute: Eltern können gemeinsam mit den Kindern frühstücken, die Kleinen ohne Eile in die Kita bringen oder vor dem Öffnen des Laptops kurz frische Luft im Park schnappen.',
      'Darüber hinaus berichten viele Berufstätige, dass sie zu Hause komplexe Texte, Tabellen oder Konzepte deutlich schneller bearbeiten können als im lauten Großraumbüro, wo ständig Telefone klingeln oder Kolleginnen mit kurzen Zwischenfragen am Schreibtisch stehen. Gleichzeitig lassen sich Handwerkertermine oder Paketzustellungen viel unkomplizierter zwischendurch koordinieren.',
      'Repräsentative Mitarbeiterbefragungen zeigen allerdings auch deutliche Schattenseiten der mobilen Arbeit. Besonders in kleineren Stadtwohnungen, in denen kein separates Arbeitszimmer existiert und der Laptop auf dem Esstisch steht, verschwimmt die Grenze zwischen Arbeit und Privatleben spürbar. Vielen fällt es abends schwer, wirklich abzuschalten, wenn das Arbeitsgerät noch im selben Raum liegt. Zudem fehlen auf Dauer oft die spontanen kurzen Gespräche an der Kaffeemaschine, bei denen neue Ideen entstehen und Einsamkeitsgefühle gar nicht erst aufkommen.',
      'Deshalb setzen heute immer mehr Betriebe auf ein ausgewogenes hybrides Modell statt extremer Lösungen. Zwei bis drei konzentrierte Arbeitstage zu Hause werden fest mit zwei gemeinsamen Präsenztagen im Büro kombiniert, an denen persönliche Teammeetings, gemeinsame Mittagspausen und Kreativrunden stattfinden – so verbinden Unternehmen ruhige Produktivität mit starkem Zusammenhalt.',
    ],
    [
      {
        prompt: 'Welchen klaren Vorteil bietet das Arbeiten von zu Hause?',
        options: [
          'Man spart tägliche Fahrzeit und gewinnt mehr Flexibilität am Morgen.',
          'Man braucht keinen Computer mehr.',
          'Man bekommt automatisch doppelt so viel Urlaub.',
        ],
        correctIndex: 0,
        explanation: 'Der Wegfall des Arbeitswegs entlastet den Tagesablauf.',
      },
      {
        prompt: 'Welche Schwierigkeit nennen Befragte beim Homeoffice?',
        options: [
          'Das Büro ist zu laut.',
          'Die Grenze zwischen Arbeit und Freizeit verschwimmt leichter.',
          'Es gibt zu viele Kaffeepausen mit Kollegen.',
        ],
        correctIndex: 1,
        explanation: 'Ohne räumliche Trennung fällt das Abschalten nach Feierabend schwerer.',
      },
      {
        prompt: 'Welches Arbeitsmodell wünschen sich die meisten Angestellten?',
        options: [
          'Eine Mischung aus Homeoffice- und Bürotagen.',
          'Ausschließlich Nachtschichten im Büro.',
          'Komplettes Verbot von Teamgesprächen.',
        ],
        correctIndex: 0,
        explanation: 'Hybride Modelle verbinden Ruhe zu Hause mit persönlichem Austausch.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-sonja',
    'SONJA',
    'Tauschregale im Hausflur — klein, praktisch, nachhaltig',
    [
      'In vielen großen Mietshäusern in der Großstadt wohnen zwanzig oder dreißig Parteien unter demselben Dach, kennen aber oft kaum mehr als den Namen ihrer direkten Nachbarin auf dem Klingelschild. Im Alltag kauft jede Wohnung eigene Backformen, Kinderbücher und Blumenübertöpfe – und wirft gut erhaltene Fehlkäufe beim nächsten Frühjahrsputz mangels Platz irgendwann einfach weg.',
      'In einem großen Wohnhaus mit achtundzwanzig Wohnungen im Leipziger Westen hatten zwei aufmerksame Nachbarinnen vor zwei Jahren deshalb eine ebenso einfache wie geniale Idee. Direkt im hellen Eingangsbereich neben den Briefkästen stellten sie ein stabiles, gebrauchtes Kiefernholzregal auf und befestigten daran ein freundliches Pappschild mit der Aufschrift: „Zum Mitnehmen & Tauschen – für unsere Hausgemeinschaft“.',
      'Das Konzept erklärte sich von selbst und kam ohne komplizierte App oder Anmeldung aus. Wer eine schöne Glasvase, einen gelesenen Kriminalroman, ein kaum genutztes Backblech oder sechs passende Kaffeetassen übrig hat, stellt die Dinge sauber in ein Regalfach. Kommt am Nachmittag jemand von der Arbeit nach Hause und entdeckt genau das Gesuchte, nimmt er es kostenfrei mit in die Wohnung.',
      'Besonders kurz vor größeren Umzügen oder wenn Kinder aus ihren Spielsachen herauswachsen, füllt sich das Holzregal erfahrungsgemäß in wenigen Stunden. Kaum stehen gut erhaltene Holzpuzzles, Winterstiefel in Kindergröße oder ein funktionsfähiger Wasserkocher im Flur, finden fast alle Gegenstände innerhalb von zwei oder drei Tagen eine dankbare neue Besitzerin unter demselben Dach.',
      'Sogar die anfangs etwas zurückhaltende Hausverwaltung zeigt sich heute begeistert und unterstützt das Projekt ausdrücklich – allerdings unter einer klaren Hausregel, an die ein kleiner Zettel erinnert: Kaputte Elektrogeräte, beschädigte Gläser oder schmutzige Kleidung gehören keinesfalls ins Regal, sondern weiterhin in den regulären Abfall, damit der Flur sicher, ordentlich und für alle angenehm bleibt.',
    ],
    [
      {
        prompt: 'Wo befindet sich das Tauschregal in dem Leipziger Wohnhaus?',
        options: [
          'Auf dem Dachboden hinter einer verschlossenen Tür.',
          'Im Eingangsbereich neben den Briefkästen.',
          'In der Wohnung der Hausmeisterin.',
        ],
        correctIndex: 1,
        explanation: 'Alle Bewohner kommen dort täglich vorbei.',
      },
      {
        prompt: 'Wann füllt sich das Regal erfahrungsgemäß besonders schnell?',
        options: [
          'Wenn Mieterinnen und Mieter umziehen.',
          'Nur an Feiertagen im Dezember.',
          'Während der Sommerferien, wenn niemand da ist.',
        ],
        correctIndex: 0,
        explanation: 'Vor Umzügen sortieren viele Bewohner brauchbare Gegenstände aus.',
      },
      {
        prompt: 'Welche Regel gilt laut Hausverwaltung für das Regal?',
        options: [
          'Jedes Buch kostet zwei Euro.',
          'Nur saubere und funktionierende Sachen dürfen hineingelegt werden.',
          'Es darf nur montags genutzt werden.',
        ],
        correctIndex: 1,
        explanation: 'Defekte oder schmutzige Dinge müssen normal entsorgt werden.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-alex-cora',
    'ALEX & CORA',
    'Freiluftkinos im Sommer: Filmgenuss unter Sternen',
    [
      'Wenn die Tage im Juli und August nach langem Warten endlich angenehm laue Sommerabende bringen, verlieren dunkle, klimatisierte Kinosäle für viele Filmfans plötzlich ihren Reiz. Niemand möchte bei fünfundzwanzig Grad Außentemperatur freiwillig zwei Stunden in einem fensterlosen Gebäude sitzen, wenn man den Abend ebenso gut unter freiem Himmel genießen kann.',
      'In zahlreichen Städten verlegen unabhängige Kinos und Kulturvereine ihr Programm während der Sommerferien deshalb an ungewöhnliche Orte im Freien. Auf ruhigen Liegewiesen in Freibädern nach Badeschluss, in historischen Schlossparks oder zwischen Backsteinmauern alter Fabrikhöfe errichten Techniker große aufblasbare Leinwände und stellen bunte Liegestühle sowie lange Holzbänke auf.',
      'Wer zum ersten Mal ein Open-Air-Kino besucht, wundert sich manchmal über die späten Anfangszeiten auf der Eintrittskarte. Da die Sonne im Hochsommer erst nach einundzwanzig Uhr untergeht und das helle Bild sonst auf der weißen Fläche verblasst, können die Vorstellungen meist erst gegen 21:30 Uhr bei ausreichender Dunkelheit starten. Vorher sorgt oft leise Musik oder ein kleiner Biergarten für Urlaubsstimmung.',
      'Erfahrene Stammgäste packen für den Kinoabend unter Sternen daher stets eine kleine Grundausstattung in den Rucksack: Selbst nach einem heißen Sommertag kühlt die Luft auf Wiesen nach Mitternacht spürbar ab, weshalb eine dünne Strickjacke, warme Socken oder eine leichte Wolldecke Gold wert sind. An vielen Orten dürfen Besucher zudem eigene Picknickkörbe mit Käse und Weintrauben mitbringen oder regionale Limonaden vor Ort kaufen.',
      'Eine typische Frage betrifft natürlich das mitteleuropäische Sommerwetter. Bei einem kurzen, leichten Nieselregen läuft der Projektor meist weiter – viele Gäste ziehen einfach ihren Regenponcho über und bleiben sitzen. Nur wenn heftige Sturmböen oder ein starkes Gewitter heranziehen, wird die Vorstellung aus Sicherheitsgründen abgebrochen und auf einen Ersatztermin am nächsten freien Abend verlegt.',
    ],
    [
      {
        prompt: 'Warum starten Freiluftkinos im Sommer erst relativ spät am Abend?',
        options: [
          'Weil die Leinwand erst bei Dunkelheit gut sichtbar ist.',
          'Weil die Kasse erst ab 21 Uhr Strom hat.',
          'Weil tagsüber alle Schauspieler selbst im Publikum sitzen.',
        ],
        correctIndex: 0,
        explanation: 'Man wartet den Sonnenuntergang im Hochsommer ab.',
      },
      {
        prompt: 'Was empfiehlt der Text Besuchern mitzubringen?',
        options: [
          'Einen eigenen Fernseher.',
          'Eine Jacke oder Decke für kühlere Stunden nach Mitternacht.',
          'Schlittschuhe.',
        ],
        correctIndex: 1,
        explanation: 'Spät abends kühlt es im Freien oft merklich ab.',
      },
      {
        prompt: 'Was passiert bei schlechtem Wetter?',
        options: [
          'Jeder Film wird sofort für immer gestrichen.',
          'Bei leichtem Regen wird gespielt, nur Gewitter führt zur Verschiebung.',
          'Die Besucher müssen unter der Leinwand schlafen.',
        ],
        correctIndex: 1,
        explanation: 'Nur bei Unwettergefahr wird ein Ausweichtermin genutzt.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-rita',
    'RITA',
    'Musik im Alter: Warum Singen im Chor so gut tut',
    [
      'Wer nach dem Eintritt in den Ruhestand ein neues, erfüllendes Hobby sucht, denkt häufig zuerst an Gartenarbeit, Wandern oder einen Sprachkurs. Dabei liegt ein ganz besonderes Instrument direkt in uns selbst und steht kostenlos bereit: die eigene Stimme. Für das Singen braucht man weder eine teure Ausrüstung noch spezielle Sportkleidung, und selbst frühere Notenkenntnisse spielen in vielen Freizeitgruppen kaum eine Rolle.',
      'Besonders ab dem sechzigsten Lebensjahr entdecken tausende Frauen und Männer die Freude an offenen Stadtteilchören neu. Gerade wenn der tägliche Kontakt zu Arbeitskollegen wegfällt oder Kinder weit entfernt wohnen, bietet der wöchentliche Probetermin im Gemeindehaus oder Musiksaal einen festen, verlässlichen Ankerpunkt in der Woche, auf den man sich schon Tage vorher freut.',
      'Was viele Sängerinnen und Sänger intuitiv nach jeder Probe spüren, bestätigen inzwischen auch zahlreiche medizinische und psychologische Studien eindrucksvoll. Beim bewussten gemeinsamen Singen atmen Menschen tiefer in den Bauch hinein als im sitzenden Alltag, der Herzschlag beruhigt sich, und nachweislich werden Stresshormone im Körper abgebaut, während gleichzeitig Glücksbotenstoffe steigen.',
      'Hinzu kommt ein wertvolles, spielerisches Training für den Geist: Wer neue mehrstimmige Lieder, rhythmische Einsätze und deutsche wie englische Liedtexte einstudiert, fordert Konzentration und Langzeitgedächtnis auf sanfte Weise. Viele Chorleiterinnen beginnen jede Probe mit lockeren Dehn- und Summübungen, sodass sich auch heisere oder ungeübte Stimmen schon nach wenigen Wochen deutlich kräftiger und sicherer anhören.',
      'Das Geheimnis der großen Beliebtheit vieler Nachbarschaftschöre liegt jedoch vor allem in der entspannten Haltung: Anders als bei strengen Konzertchören steht gar nicht die fehlerfreie Bühnenleistung für Wettbewerbe im Vordergrund, sondern der Spaß am gemeinsamen Klang. Wenn nach neunzig Minuten Probe noch alle eine halbe Stunde gemütlich bei Tee und Mineralwasser plaudern, wächst oft echte Freundschaft.',
    ],
    [
      {
        prompt: 'Welchen Vorteil hat das Singen laut Text als Hobby?',
        options: [
          'Man benötigt keine teure Ausrüstung dafür.',
          'Man muss dafür mindestens fünf Stunden täglich joggen.',
          'Man darf dabei niemals sprechen.',
        ],
        correctIndex: 0,
        explanation: 'Die eigene Stimme genügt ohne kostspielige Anschaffungen.',
      },
      {
        prompt: 'Welche positiven Effekte hat Chorsingen auf die Gesundheit?',
        options: [
          'Es verbessert die Atmung, senkt Stress und trainiert das Gedächtnis.',
          'Es ersetzt alle Zahnarztbesuche.',
          'Es macht sofort zehn Zentimeter größer.',
        ],
        correctIndex: 0,
        explanation: 'Tiefe Atmung, Stressabbau und Gedächtnistraining wirken zusammen.',
      },
      {
        prompt: 'Was ist vielen Stadtteilchören wichtiger als Perfektion?',
        options: [
          'Der Spaß am gemeinsamen Singen und die Gemeinschaft.',
          'Möglichst viele internationale Preise zu gewinnen.',
          'Nur auf Latein zu singen.',
        ],
        correctIndex: 0,
        explanation: 'Gemeinschaft und Freude an der Musik stehen im Mittelpunkt.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-miroslav-karla',
    'MIROSLAV & KARLA',
    'Das Repair-Café: Wegwerfen war gestern',
    [
      'Wenn morgens plötzlich der Haartrockner keinen warmen Luftstrom mehr abgibt, die geliebte Leselampe flackert oder ein Holzstuhl bedenklich wackelt, zögern viele Menschen heute keine fünf Minuten: Ein paar Klicks im Internet genügen, und schon am nächsten Tag liefert ein Paketdienst Ersatz nach Hause. Aus Bequemlichkeit oder weil eine professionelle Werkstatt teurer scheint als ein Neukauf, landen funktionsfähige Alltagsgegenstände auf dem Müll.',
      'Dabei bestätigen Technikerinnen aus der Praxis, dass hinter solchen Ausfällen in sehr vielen Fällen gar kein schwerer Totalschaden steckt. Oft hat sich im Inneren bloß ein dünnes Kabel gelockert, Staub blockiert einen kleinen Ventilator, oder im Stuhlbein fehlt eine einzige stabile Holzschraube samt etwas Leim. Mit dem passenden Schraubenzieher und zwanzig Minuten Ruhe wäre das Problem rasch gelöst.',
      'Aus dieser Erkenntnis heraus haben engagierte Bürgerinnen in inzwischen hunderten Städten sogenannte Repair-Cafés ins Leben gerufen. Einmal im Monat – meistens an einem Samstagnachmittag – öffnen Stadtteilzentren oder Kirchengemeinden ihre großen Tische. Wer ein kaputtes Radio, ein stumpfes Messer oder eine aufgetrennte Hose mitbringt, setzt sich dort direkt zu einer erfahrenen Elektrikerin, einem Tischler oder einer Schneiderin.',
      'Der entscheidende Unterschied zu einer herkömmlichen Reparaturwerkstatt liegt im gemeinsamen Tun: Man gibt seinen defekten Toaster nicht einfach anonym an einer Theke ab und holt ihn eine Woche später ab, sondern bleibt neugierig dabei sitzen. Die Ehrenamtlichen erklären jeden Schritt verständlich, lassen Gäste selbst messen oder schrauben und vermitteln ganz nebenbei praktisches Wissen, sodass man sich beim nächsten Defekt viel mehr selbst zutraut.',
      'Finanziert wird das gesamte Angebot denkbar unkompliziert und sozial gerecht: Die ehrenamtliche Unterstützung durch die Fachleute kostet grundsätzlich keinen Cent. Wer mit dem reparierten Gerät glücklich den Tisch verlässt, wirft am Ausgang meist freiwillig ein paar Euro in die Spardose – davon kauft der Verein frischen Filterkaffee, Kuchen sowie neue Lötkolben und Ersatzkabel für das nächste Treffen.',
    ],
    [
      {
        prompt: 'Was unterscheidet ein Repair-Café von einer normalen Werkstatt?',
        options: [
          'Man repariert gemeinsam mit Freiwilligen statt das Gerät nur abzugeben.',
          'Man darf dort nur neue Kühlschränke kaufen.',
          'Die Reparatur dauert immer mindestens drei Wochen.',
        ],
        correctIndex: 0,
        explanation: 'Besucher helfen mit und lernen die Grundlagen der Reparatur.',
      },
      {
        prompt: 'Wie wird ein Repair-Café finanziert?',
        options: [
          'Durch hohe Pflichtgebühren von hundert Euro pro Schraube.',
          'Die Arbeit ist kostenlos; freiwillige Spenden helfen beim Material.',
          'Jeder Gast muss dort Möbel putzen.',
        ],
        correctIndex: 1,
        explanation: 'Die ehrenamtliche Unterstützung lebt von freiwilligen Spenden.',
      },
      {
        prompt: 'Warum kaufen viele Menschen laut Text sonst oft zu schnell neue Geräte?',
        options: [
          'Aus Bequemlichkeit, obwohl oft nur ein kleiner Defekt vorliegt.',
          'Weil alte Geräte gesetzlich nach sechs Monaten verboten sind.',
          'Weil es keine Kabel mehr zu kaufen gibt.',
        ],
        correctIndex: 0,
        explanation: 'Oft reicht bereits eine kleine Reparatur an Kabel oder Schraube.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-moritz',
    'MORITZ',
    'Ferien auf dem Bauernhof — Alltag zwischen Stall und Wiese',
    [
      'Für Kinder, die inmitten großer Straßen, hoher Wohnhäuser und enger Spielplätze in der Großstadt aufwachsen, wirkt eine Woche Urlaub auf einem echten Bauernhof häufig wie das Betreten einer völlig anderen Welt. Schon beim Aussteigen aus dem Auto riecht die Luft nach frischem Heu, im Obstgarten summen die Bienen, und statt Straßenbahnen hört man morgens einen Hahn krähen.',
      'Während klassische Hotelurlaube oft ein festgelegtes Animationsprogramm bieten, lockt auf dem Hof vor allem das echte Mitmachen im täglichen Ablauf. Schon vor dem Frühstück stapfen viele kleine Gäste begeistert in Gummistiefeln in den Stall, helfen beim Füttern der neugierigen Kälber mit frischem Gras und suchen im warmen Stroh des Hühnerstalls nach noch ganz warmen Eiern für das Frühstücksei.',
      'Viele Erwachsene verbinden mit Ferien auf dem Land manchmal noch das Bild einfacher Kammern ohne Komfort aus alten Filmen. Moderne Ferienhöfe verbinden heute jedoch geschickt gelebte Landwirtschaft mit zeitgemäßem Wohnkomfort: Familien wohnen in hellen, gut ausgestatteten Ferienwohnungen mit eigenen Balkonen, moderner Küche und schnellem Internet für regnerische Tage.',
      'Gleichzeitig nehmen sich die Gastgeberfamilien trotz eigener Arbeit viel Zeit, Fragen geduldig zu beantworten. Bei einer kleinen Hofführung erklären Bäuerin und Bauer anschaulich, wie aus frischer Rohmilch in der Käserei würziger Bergkäse entsteht oder warum das Getreide erst bei trockenem Sommerwetter gedroschen werden darf. Am Abend sitzen schließlich alle Generationen rund um das knisternde Lagerfeuer, backen Stockbrot und lauschen dem Grillenzirpen.',
      'Gerade für gestresste berufstätige Eltern entsteht so innerhalb weniger Tage ein überraschend tiefes Gefühl der Erholung ohne teure Fernreisen. Da viele Stammfamilien Jahr für Jahr wiederkommen, gilt jedoch eine eiserne Regel für die Reiseplanung: Beliebte Höfe in Bayern, Österreich oder an der Nordsee sind für die beliebten Frühjahrs- und Herbstferien oft bereits im Januar vollständig ausgebucht.',
    ],
    [
      {
        prompt: 'Was begeistert Stadtkinder beim Urlaub auf dem Bauernhof besonders?',
        options: [
          'Sie dürfen aktiv bei Tieren und auf dem Hof mithelfen.',
          'Sie fahren den ganzen Tag Aufzug im Hochhaus.',
          'Sie lernen dort nur Mathematik am Computer.',
        ],
        correctIndex: 0,
        explanation: 'Tiere füttern und Eier einsammeln sorgen für unmittelbare Erlebnisse.',
      },
      {
        prompt: 'Wie sind viele Ferienhöfe heute ausgestattet?',
        options: [
          'Man schläft grundsätzlich ohne Dach im Heu.',
          'Sie bieten komfortable Ferienwohnungen mit modernem Standard.',
          'Es gibt dort weder Strom noch fließendes Wasser.',
        ],
        correctIndex: 1,
        explanation: 'Komfortable Ferienwohnungen verbinden Bauernhofalltag und Erholung.',
      },
      {
        prompt: 'Wann sollte man beliebte Bauernhöfe für die Schulferien reservieren?',
        options: [
          'Möglichst frühzeitig schon zu Jahresbeginn.',
          'Erst am Abend vor der Anreise.',
          'Eine Buchung ist gar nicht nötig.',
        ],
        correctIndex: 0,
        explanation: 'Frühjahrs- und Herbstferien sind sehr schnell vergeben.',
      },
    ]
  ),
  makeB1Lesen2(
    'b1-l2-mara',
    'MARA',
    'Ein eigenes kleines Kräuterbeet im Büroalltag',
    [
      'Acht Stunden konzentrierte Bildschirmarbeit zwischen grauen Aktenordnern, grellen Deckenlampen und trockener Heizungsluft machen Augen und Kopf am Nachmittag oft spürbar müde. In vielen Büros eilen Mitarbeitende mittags nur schnell für zehn Minuten in die Küche, brühen einen Becher Kaffee auf und kehren schweigend an ihre Tastatur zurück, ohne ein echtes Gespräch geführt zu haben.',
      'In einem mittelständischen Architekturbüro in Freiburg hatten drei junge Angestellte im vergangenen Frühjahr deshalb eine einfache, kostengünstige Idee für mehr Grün am Arbeitsplatz. Mit Erlaubnis der Geschäftsleitung kauften sie vier lange Tontöpfe, biologische Kräutererde und stellten alles zusammen auf die besonders breite, sonnige Fensterbank in der gemeinsamen Teeküche.',
      'Gemeinsam pflanzten die Kolleginnen dort aromatische Pfefferminze, kräftigen Rosmarin, frisches Basilikum, Petersilie und feinen Schnittlauch ein. Schon nach drei Wochen wuchs auf dem kleinen Fensterbrett ein dichtes, sattgrünes Miniaturbeet, das beim Betreten der Küche sofort angenehm duftete und sogar in hektischen Projektphasen einen freundlichen Blickfang bot.',
      'Noch überraschender als der kulinarische Gewinn war die soziale Veränderung innerhalb des Teams: Statt den Kaffee hastig allein herunterzuschlucken, bleiben Mitarbeitende aus verschiedenen Abteilungen plötzlich gern fünf Minuten länger am Fenster stehen. Man überprüft gemeinsam neue Blätter, schneidet sich frischen Schnittlauch aufs Käsebrot oder kocht Minzblätter mit heißem Wasser auf und plaudert dabei entspannt abseits von Arbeitsthemen. Selbst wer früher behauptete, überhaupt keinen grünen Daumen zu besitzen, übernimmt inzwischen stolz einmal im Monat den festen Gießdienst.',
      'Was das Freiburger Team im Kleinen erlebte, belegen inzwischen zahlreiche Studien aus der Arbeitspsychologie eindrucksvoll: Lebende Pflanzen in Innenräumen verbessern nicht nur gefühlt die Raumluft und lassen überanstrengte Augen für kurze Momente entspannen, sondern fördern auch nachweislich das allgemeine Wohlbefinden und den Zusammenhalt am Arbeitsplatz.',
    ],
    [
      {
        prompt: 'Wo hat das Team in Freiburg die Kräuter eingepflanzt?',
        options: [
          'Auf dem Parkplatz vor dem Bahnhof.',
          'Auf der Fensterbank in der gemeinsamen Teeküche.',
          'Im Keller neben der Heizung.',
        ],
        correctIndex: 1,
        explanation: 'Die Fensterbank der Teeküche bot Platz und Licht.',
      },
      {
        prompt: 'Wie hat das kleine Projekt die Pausen im Büro verändert?',
        options: [
          'Kollegen kommen beim Gießen und Ernten öfter kurz ins Gespräch.',
          'Die Teeküche darf mittags nicht mehr betreten werden.',
          'Alle trinken gar keinen Kaffee mehr.',
        ],
        correctIndex: 0,
        explanation: 'Das gemeinsame Gießen stärkt den lockeren Austausch in der Pause.',
      },
      {
        prompt: 'Was belegen Studien über Pflanzen am Arbeitsplatz?',
        options: [
          'Sie wirken beruhigend und erhöhen das Wohlbefinden im Team.',
          'Sie senken die Internetgeschwindigkeit im Büro.',
          'Sie sind in Architekturbüros verboten.',
        ],
        correctIndex: 0,
        explanation: 'Grüne Pflanzen fördern Entspannung und Zufriedenheit.',
      },
    ]
  ),
];

import type { Sprachbausteine2Exercise } from '../types/exam';

function makeSb2(
  id: string,
  title: string,
  paragraphs: string[],
  solutions: Record<number, string>,
  distractors: string[],
  explanations: Record<number, string>
): Sprachbausteine2Exercise {
  const solWords = Object.values(solutions);
  const rawBank = Array.from(new Set([...solWords, ...distractors]));
  // Deterministic ordering so solution words are mixed with distractors
  const wordBank = [...rawBank].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), 'de'));
  return {
    id,
    level: 'B1',
    category: 'sprachbausteine-2',
    title,
    paragraphs,
    wordBank,
    solutions,
    explanations,
  };
}

export const B1_SB2_FULL: Sprachbausteine2Exercise[] = [
  makeSb2(
    'b1-sb2-petra-alicia',
    'PETRA/ALICIA',
    [
      'Früher hat Petra ihre Wochenenden am liebsten auf dem Sofa verbracht. {{1}} einem halben Jahr hat sich das jedoch komplett geändert, {{2}} eine Kollegin sie zu einer kleinen Wanderung eingeladen hat.',
      'Am Anfang hatte Petra Angst, dass ihr die Kondition fehlen {{3}}. Doch die Gruppe machte unterwegs viele Pausen, {{4}} die schöne Aussicht zu genießen. Sie nimmt immer eine Regenjacke mit, {{5}} das Wetter in den Bergen schnell umschlagen kann.',
    ],
    {
      1: 'Vor',
      2: 'seitdem',
      3: 'würde',
      4: 'um',
      5: 'weil',
    },
    ['obwohl', 'damit', 'Seit', 'aber'],
    {
      1: 'Abgeschlossener Zeitpunkt in der Vergangenheit: „Vor einem halben Jahr“.',
      2: 'Beginn bis heute: „seitdem“.',
      3: 'Vermutung: „fehlen würde“.',
      4: 'Infinitivsatz: „um ... zu genießen“.',
      5: 'Begründung: „weil das Wetter schnell umschlagen kann“.',
    }
  ),
  makeSb2(
    'b1-sb2-eva',
    'EVA',
    [
      'Eva fährt jeden Morgen zwanzig Minuten mit dem Fahrrad zur Arbeit, {{1}} sie nicht mehr im Berufsverkehr im Stau stehen möchte. Am Anfang war der Weg über den Hügel ziemlich anstrengend, {{2}} nach zwei Wochen fühlte sie sich deutlich fitter.',
      'Wenn es stark regnet, zieht sie einfach eine wasserfeste Hose {{3}} und nimmt ein trockenes Hemd im Rucksack mit. Abends kommt sie entspannt nach Hause, {{4}} sie unterwegs den Kopf frei bekommt und {{5}} Zeit für Sport spart.',
    ],
    {
      1: 'weil',
      2: 'aber',
      3: 'an',
      4: 'da',
      5: 'dadurch',
    },
    ['obwohl', 'damit', 'auf', 'sondern'],
    {
      1: 'Begründung: „weil sie nicht im Stau stehen möchte“.',
      2: 'Gegensatz: „aber nach zwei Wochen ...“.',
      3: 'Trennbares Verb „anziehen“: „zieht eine Hose an“.',
      4: 'Kausaler Nebensatz: „da sie den Kopf frei bekommt“.',
      5: 'Mittel/Folge: „dadurch Zeit für Sport spart“.',
    }
  ),
  makeSb2(
    'b1-sb2-iris',
    'IRIS',
    [
      'Iris träumt schon lange davon, einmal selbst Brot zu backen. Vor einem Monat hat sie einen Backkurs in einer kleinen Bäckerei {{1}}. Dort hat der Meister erklärt, {{2}} man guten Sauerteig ohne künstliche Zusätze ansetzt.',
      'Man braucht nur Mehl, Wasser, Salz und etwas Geduld, {{3}} der Teig über Nacht langsam reifen kann. Inzwischen backt Iris jeden Sonntag zwei Brote, {{4}} sie auch gern ein Stück an ihre ältere Nachbarin {{5}}.',
    ],
    {
      1: 'besucht',
      2: 'wie',
      3: 'damit',
      4: 'wobei',
      5: 'verschenkt',
    },
    ['obwohl', 'weil', 'wann', 'kauft'],
    {
      1: 'Perfekt von besuchen: „hat ... besucht“.',
      2: 'Art und Weise: „erklärt, wie man Sauerteig ansetzt“.',
      3: 'Zweck: „damit der Teig reifen kann“.',
      4: 'Begleitender Umstand: „wobei sie ein Stück verschenkt“.',
      5: '„ein Stück an die Nachbarin verschenkt“.',
    }
  ),
  makeSb2(
    'b1-sb2-sophie',
    'SOPHIE',
    [
      'Im letzten Sommer verlor Sophie während einer Zugfahrt ihren Koffer. Zum Glück hatte sie außen ein kleines Schild {{1}} ihrer Telefonnummer befestigt. Schon am nächsten Morgen rief ein Mitarbeiter des Fundbüros {{2}}, um ihr mitzuteilen, {{3}} das Gepäckstück sicher gefunden wurde.',
      'Zwei Tage später holte sie den Koffer ab und bedankte sich herzlich, {{4}} die ehrlichen Finder ihr sogar einen kleinen Brief {{5}} hatten.',
    ],
    {
      1: 'mit',
      2: 'an',
      3: 'dass',
      4: 'nachdem',
      5: 'hinterlassen',
    },
    ['ohne', 'auf', 'ob', 'bevor'],
    {
      1: '„ein Schild mit ihrer Telefonnummer“.',
      2: 'Trennbares Verb „anrufen“: „rief ... an“.',
      3: 'Inhaltssatz: „mitzuteilen, dass das Gepäckstück gefunden wurde“.',
      4: 'Vorzeitigkeit: „nachdem die Finder ... hinterlassen hatten“.',
      5: '„einen Brief hinterlassen“.',
    }
  ),
  makeSb2(
    'b1-sb2-nicole',
    'NICOLE',
    [
      'Nicole wollte schon immer einen Hund haben, {{1}} ihre Wohnung in der Stadt dafür leider zu klein ist. {{2}} einem halben Jahr hilft sie deshalb jeden Samstag im Tierheim aus.',
      'Dort geht sie mit den Hunden im Wald spazieren, {{3}} die Tiere genug Bewegung bekommen. Die Arbeit macht ihr große Freude, {{4}} das Wetter im Herbst manchmal kühl ist, und sie freut sich jedes Mal, {{5}} ein Hund ein schönes Zuhause findet.',
    ],
    {
      1: 'aber',
      2: 'Seit',
      3: 'damit',
      4: 'obwohl',
      5: 'wenn',
    },
    ['Vor', 'weil', 'dass', 'als'],
    {
      1: 'Gegensatz: „aber ihre Wohnung ist zu klein“.',
      2: 'Dauer bis heute: „Seit einem halben Jahr“.',
      3: 'Absicht: „damit die Tiere Bewegung bekommen“.',
      4: 'Gegengrund: „obwohl das Wetter kühl ist“.',
      5: 'Wiederholtes Ereignis: „immer, wenn ein Hund ... findet“.',
    }
  ),
  makeSb2(
    'b1-sb2-nadja-claudia',
    'NADJA/CLAUDIA',
    [
      'Nadja und Claudia teilen sich seit Kurzem ein kleines Gemüsebeet am Stadtrand. {{1}} keine von beiden allein genug Zeit für tägliches Gießen hat, wechseln sie sich nach einem festen Plan {{2}}.',
      'Am Dienstag gießt Claudia die Tomaten, {{3}} Nadja am Freitag das Unkraut entfernt. Wenn am Ende der Woche alles reif ist, kochen sie gemeinsam eine große Suppe {{4}} feiern ihre eigene Ernte, {{5}} auf teure Supermarktware angewiesen zu sein.',
    ],
    {
      1: 'Da',
      2: 'ab',
      3: 'während',
      4: 'und',
      5: 'ohne',
    },
    ['Obwohl', 'an', 'weil', 'mit'],
    {
      1: 'Begründung am Satzanfang: „Da keine von beiden genug Zeit hat“.',
      2: 'Trennbares Verb „sich abwechseln“ -> „wechseln sich ab“.',
      3: 'Gegenüberstellung: „während Nadja das Unkraut entfernt“.',
      4: 'Verbindung gleichartiger Handlungen: „kochen ... und feiern“.',
      5: '„ohne auf Supermarktware angewiesen zu sein“.',
    }
  ),
  makeSb2(
    'b1-sb2-andreas',
    'ANDREAS',
    [
      'Jeden zweiten Freitag trifft sich Andreas mit vier Freunden abwechselnd in einer anderen Küche. Statt teuer auswärts zu essen, kochen alle ein Rezept, {{1}} sie vorher gemeinsam ausgesucht haben.',
      'Zwei schneiden Gemüse, {{2}} die anderen schon den Tisch decken. Am Anfang ging manchmal etwas schief, {{3}} mittlerweile klappt die Zusammenarbeit perfekt. Besonders wichtig ist für Andreas, {{4}} alle viel Zeit zum Reden haben, {{5}} draußen schon längst die Laternen leuchten.',
    ],
    {
      1: 'das',
      2: 'während',
      3: 'aber',
      4: 'dass',
      5: 'obwohl',
    },
    ['weil', 'damit', 'denn', 'der'],
    {
      1: 'Relativpronomen Neutrum („ein Rezept“): „das“.',
      2: 'Gleichzeitigkeit: „während die anderen decken“.',
      3: 'Gegensatz: „aber mittlerweile klappt es“.',
      4: 'Subjektsatz: „wichtig ist, dass ...“.',
      5: 'Konzessiv: „obwohl es schon spät ist“.',
    }
  ),
  makeSb2(
    'b1-sb2-andreas2-jan',
    'ANDREAS2/JAN',
    [
      'Jan möchte im Herbst zum ersten Mal einen Halbmarathon laufen. {{1}} einem Monat trainiert er deshalb dreimal wöchentlich im Stadtpark – nicht zu schnell, {{2}} in einem gleichmäßigen Tempo.',
      'Sein Freund Andreas begleitet ihn oft auf dem Fahrrad, {{3}} ihm Wasser zu reichen und auf die Uhr zu schauen. {{4}} das Training anfangs schwerfiel, merkt Jan nun deutlich, {{5}} seine Ausdauer von Woche zu Woche wächst.',
    ],
    {
      1: 'Seit',
      2: 'sondern',
      3: 'um',
      4: 'Obwohl',
      5: 'dass',
    },
    ['Vor', 'aber', 'damit', 'weil'],
    {
      1: 'Zeitdauer bis heute: „Seit einem Monat“.',
      2: '„nicht zu schnell, sondern in einem gleichmäßigen Tempo“.',
      3: 'Infinitivsatz mit „um ... zu“.',
      4: 'Gegengrund: „Obwohl das Training schwerfiel“.',
      5: 'Inhaltssatz nach „merkt“: „dass seine Ausdauer wächst“.',
    }
  ),
  makeSb2(
    'b1-sb2-annika1-2',
    'ANNIKA1&2',
    [
      'Annika sammelt seit ihrer Schulzeit alte Postkarten von Flohmärkten. Was als kleines Hobby begann, füllt inzwischen drei dicke Alben, {{1}} sie nach Städten und Jahreszahlen geordnet hat.',
      'Am spannendsten findet sie nicht die bunten Bilder vorne, {{2}} die kurzen persönlichen Grüße auf der Rückseite. Manchmal fragt sie sich, {{3}} wohl aus den Menschen von damals geworden ist, {{4}} sie die verblasste Handschrift liest. Jedes Album steht griffbereit im Regal, {{5}} Gäste darin blättern können.',
    ],
    {
      1: 'die',
      2: 'sondern',
      3: 'was',
      4: 'während',
      5: 'damit',
    },
    ['der', 'aber', 'ob', 'weil'],
    {
      1: 'Relativpronomen Plural („drei dicke Alben“): „die“.',
      2: '„nicht ..., sondern ...“.',
      3: 'Indirekte Frage: „was aus den Menschen geworden ist“.',
      4: 'Gleichzeitigkeit: „während sie die Handschrift liest“.',
      5: 'Zweck: „damit Gäste darin blättern können“.',
    }
  ),
  makeSb2(
    'b1-sb2-carolina-corina',
    'CAROLINA/CORINA',
    [
      'Carolina arbeitet in einem großen Krankenhaus oft im Schichtdienst. Um nach langen Nächten besser abzuschalten, hat sie mit dem Töpfern {{1}}. In der ruhigen Werkstatt zählt für sie nur der feuchte Ton zwischen den Händen.',
      '{{2}} die ersten Schalen noch etwas schief gerieten, verschenkt sie inzwischen selbst gemachte Tassen an Freunde. Ihre Kollegin Corina kommt jetzt ebenfalls jeden Mittwoch mit, {{3}} beide nach dem Kurs noch gemeinsam Tee trinken, {{4}} sie über den Alltag plaudern.',
    ],
    {
      1: 'begonnen',
      2: 'Obwohl',
      3: 'sodass',
      4: 'und',
    },
    ['aufgehört', 'Weil', 'damit', 'aber'],
    {
      1: '„mit etwas beginnen“ -> „hat mit dem Töpfern begonnen“.',
      2: 'Konzessiv: „Obwohl die ersten Schalen schief gerieten“.',
      3: 'Folge: „sodass beide gemeinsam Tee trinken“.',
      4: 'Aufzählung zweier Handlungen: „und über den Alltag plaudern“.',
    }
  ),
  makeSb2(
    'b1-sb2-vera',
    'VERA',
    [
      'Vera arbeitet in einer kleinen Buchhandlung am Marktplatz und berät jeden Tag viele Kundinnen. Am meisten freut sie sich, {{1}} Kinder begeistert von einem Abenteuerroman erzählen.',
      'Immer freitags lädt sie eine Schulklasse ein, {{2}} den Kindern zu zeigen, wie eine Druckerei arbeitet oder wie Bücher im Regal geordnet werden. Viele Kinder kommen anschließend mit ihren Eltern wieder, {{3}} die Liebe zum Lesen oft mit einem einzigen guten Buch {{4}}.',
    ],
    {
      1: 'wenn',
      2: 'um',
      3: 'weil',
      4: 'beginnt',
    },
    ['als', 'damit', 'obwohl', 'endet'],
    {
      1: 'Wiederholte Situation: „freut sich, wenn Kinder erzählen“.',
      2: 'Finalsatz mit „um ... zu zeigen“.',
      3: 'Begründung: „weil die Liebe oft beginnt“.',
      4: 'Verb im Nebensatz: „beginnt“.',
    }
  ),
  makeSb2(
    'b1-sb2-thomas-anna-jennifer',
    'THOMAS/ANNA\nJENNIFER',
    [
      'Letztes Jahr planten Thomas, Anna und Jennifer eine gemeinsame Kanutour auf der Mecklenburgischen Seenplatte. {{1}} niemand von ihnen viel Erfahrung auf dem Wasser hatte, buchten sie für den ersten Tag einen kurzen Einführungskurs.',
      'Schon nach zwei Stunden klappte das Steuern erstaunlich gut, {{2}} alle drei kräftig mit den Paddeln arbeiteten. Abends bauten sie ihr Zelt direkt am Ufer {{3}} und kochten Nudeln auf einem kleinen Campingkocher, {{4}} die Sonne langsam hinter den Bäumen versank.',
    ],
    {
      1: 'Da',
      2: 'indem',
      3: 'auf',
      4: 'während',
    },
    ['Obwohl', 'damit', 'ab', 'bevor'],
    {
      1: 'Grund: „Da niemand viel Erfahrung hatte“.',
      2: 'Art und Weise: „indem alle kräftig arbeiteten“.',
      3: 'Trennbares Verb „aufbauen“: „bauten ihr Zelt auf“.',
      4: 'Gleichzeitigkeit: „während die Sonne versank“.',
    }
  ),
  makeSb2(
    'b1-sb2-tamara-jakob-sonja',
    'TAMARA/JAKOB\nSONJA',
    [
      'Tamara, Jakob und Sonja lernen zusammen für ihre B1-Prüfung. Statt stundenlang allein Vokabeln zu wiederholen, treffen sie sich zweimal pro Woche im Gemeinschaftsraum, {{1}} kleine Alltagsdialoge frei zu üben.',
      'Einer spielt den Kunden in einer Bäckerei, {{2}} ein anderer den Verkäufer übernimmt. Wenn jemand nach einem Wort sucht, helfen die anderen geduldig {{3}}. Durch das gemeinsame Üben gewinnen alle drei spürbar mehr Sicherheit, {{4}} sie der Prüfung gelassen entgegensehen.',
    ],
    {
      1: 'um',
      2: 'während',
      3: 'weiter',
      4: 'sodass',
    },
    ['damit', 'weil', 'zurück', 'obwohl'],
    {
      1: 'Infinitivsatz: „um Dialoge zu üben“.',
      2: 'Gleichzeitigkeit: „während ein anderer übernimmt“.',
      3: 'Trennbares Verb „weiterhelfen“ -> „helfen ... weiter“.',
      4: 'Folge: „sodass sie der Prüfung gelassen entgegensehen“.',
    }
  ),
  makeSb2(
    'b1-sb2-viktor',
    'VIKTOR',
    [
      'Viktor hat sich vor drei Monaten eine alte Schreibmaschine auf dem Flohmarkt gekauft. Er nutzt sie natürlich nicht für berufliche E-Mails, {{1}} für persönliche Briefe an enge Freunde.',
      '{{2}} man auf der Maschine keinen Text einfach löschen kann, überlegt er jeden Satz vorher ganz genau. Seine Freunde freuen sich besonders über die echten Briefmarken und die kleinen Tippfehler, {{3}} jeder Brief unverwechselbar wirkt.',
    ],
    {
      1: 'sondern',
      2: 'Weil',
      3: 'durch die',
    },
    ['aber', 'Obwohl', 'ohne die', 'damit'],
    {
      1: '„nicht für E-Mails, sondern für Briefe“.',
      2: 'Begründung am Satzanfang: „Weil man keinen Text löschen kann“.',
      3: 'Relativsatz auf Plural „Tippfehler“: „durch die jeder Brief ...“.',
    }
  ),
  makeSb2(
    'b1-sb2-alex-cora',
    'ALEX & CORA',
    [
      'Alex und Cora betreiben ein kleines Nachbarschafts-Repair-Café in einer ehemaligen Garage. Jeden ersten Samstag stehen Werkzeugkästen, Lötkolben und heißer Kaffee bereit, {{1}} kaputte Lampen oder Toaster eine zweite Chance bekommen.',
      'Besonders stolz sind beide, {{2}} Kinder gemeinsam mit ihren Eltern vorbeikommen und neugierig zusehen, {{3}} ein Kabel wieder befestigt wird. {{4}} bleibt nicht nur weniger Elektroschrott übrig, sondern man lernt auch nette Menschen aus der Straße kennen.',
    ],
    {
      1: 'damit',
      2: 'wenn',
      3: 'wie',
      4: 'Dadurch',
    },
    ['weil', 'ob', 'was', 'Trotzdem'],
    {
      1: 'Zweck: „damit kaputte Lampen eine zweite Chance bekommen“.',
      2: 'Zeit/Bedingung: „stolz, wenn Kinder vorbeikommen“.',
      3: 'Art und Weise: „zusehen, wie ein Kabel befestigt wird“.',
      4: 'Folge/Mittel: „Dadurch bleibt weniger Elektroschrott übrig“.',
    }
  ),
  makeSb2(
    'b1-sb2-paul',
    'PAUL',
    [
      'Paul interessiert sich seit seiner Kindheit für das Wetter. Auf seinem Balkon hat er einen kleinen Windmesser und ein genaues Thermometer aufgestellt, {{1}} Werte er jeden Morgen in ein Notizbuch einträgt.',
      'Manchmal fragen ihn sogar seine Nachbarn, {{2}} sie am Wochenende eine Jacke oder einen Regenschirm einpacken sollen. Paul lacht dann freundlich, {{3}} er natürlich weiß, dass selbst die besten Vorhersagen im April manchmal irren.',
    ],
    {
      1: 'deren',
      2: 'ob',
      3: 'obwohl',
    },
    ['dessen', 'dass', 'weil', 'damit'],
    {
      1: 'Genitiv-Relativpronomen Plural („Werte des Windmessers und Thermometers“): „deren Werte“.',
      2: 'Indirekte Ja/Nein-Frage: „fragen, ob sie eine Jacke einpacken sollen“.',
      3: 'Einräumung: „obwohl er weiß, dass ...“.',
    }
  ),
  makeSb2(
    'b1-sb2-rita',
    'RITA',
    [
      'Rita singt seit fünf Jahren jeden Dienstagabend in einem großen Stadtteilchor. Auch {{1}} sie nach der Arbeit manchmal müde ist, lässt sie fast keine Probe aus.',
      'Spätestens beim gemeinsamen Aufwärmen der Stimmen spürt sie neue Energie, {{2}} Musik die Stimmung sofort hebt. Einmal im Jahr gibt der Chor ein Sommerkonzert im Rathausgarten, {{3}} viele Familien und Freunde gespannt zuhören.',
    ],
    {
      1: 'wenn',
      2: 'da',
      3: 'bei dem',
    },
    ['als', 'damit', 'auf dem', 'obwohl'],
    {
      1: '„Auch wenn sie manchmal müde ist“.',
      2: 'Begründung mit Verb am Ende: „da Musik die Stimmung hebt“.',
      3: '„bei dem Konzert zuhören“ -> „bei dem“.',
    }
  ),
  makeSb2(
    'b1-sb2-miroslav',
    'MIROSLAV',
    [
      'Miroslav arbeitet als Elektriker und verbringt viel Zeit auf verschiedenen Baustellen. {{1}} er am Feierabend nicht immer im Auto nach Hause fahren muss, liegt seine neue Wohnung genau fünf Minuten vom Bahnhof entfernt.',
      'Am Wochenende wandert er gern durch die Wälder der Umgebung, {{2}} das Handy bleibt bewusst im Rucksack. {{3}} schaltet er vom Lärm der Großstadt ab und tankt frische Kraft für die nächste Woche.',
    ],
    {
      1: 'Damit',
      2: 'und',
      3: 'So',
    },
    ['Obwohl', 'aber', 'Trotzdem', 'Weil'],
    {
      1: 'Absicht/Zweck: „Damit er nicht immer fahren muss“.',
      2: 'Weiterführung: „und das Handy bleibt im Rucksack“.',
      3: 'Art und Weise / Ergebnis: „So schaltet er ab“.',
    }
  ),
  makeSb2(
    'b1-sb2-karla-moritz',
    'KARLA/MORITZ',
    [
      'Karla und Moritz haben beschlossen, in diesem Sommer statt einer teuren Flugreise eine Woche lang mit dem Hausboot über die Havel zu fahren. {{1}} einen speziellen Bootsführerschein braucht man für die langsamen Boote nicht, {{2}} zu Beginn eine gründliche Einweisung stattfindet.',
      'Tagsüber legen sie an ruhigen Buchten {{3}} und springen direkt vom Deck ins klare Wasser. Abends kochen sie in der winzigen Bordküche und genießen die Ruhe, {{4}} am Ufer leise das Schilf rauscht.',
    ],
    {
      1: 'Selbst',
      2: 'weil',
      3: 'an',
      4: 'während',
    },
    ['Ohne', 'obwohl', 'ab', 'bevor'],
    {
      1: 'Hervorhebung vor Verneinung: „Selbst einen speziellen Bootsführerschein braucht man nicht“.',
      2: 'Begründung: „weil eine gründliche Einweisung stattfindet“.',
      3: 'Trennbares Verb „anlegen“: „legen an ruhigen Buchten an“.',
      4: 'Gleichzeitigkeit: „während das Schilf rauscht“.',
    }
  ),
  makeSb2(
    'b1-sb2-jakob2',
    'JAKOB2',
    [
      'Jakob arbeitet seit einem Jahr als Freiwilliger in der Stadtbibliothek. Jeden Donnerstagnachmittag hilft er älteren Besuchern dabei, E-Books auf ihren Tablet-Computern {{1}}.',
      'Anfangs fürchten manche Senioren, etwas am Gerät kaputtzumachen, {{2}} Jakob zeigt ihnen geduldig Schritt für Schritt, {{3}} die Ausleihe funktioniert. Nach zwei Terminen leihen die meisten schon ganz selbstständig Bücher {{4}}, ohne noch einmal nachfragen zu müssen.',
    ],
    {
      1: 'einzurichten',
      2: 'aber',
      3: 'wie',
      4: 'aus',
    },
    ['einzuladen', 'denn', 'ob', 'ein'],
    {
      1: 'Infinitiv mit „zu“ bei trennbarem Verb „einrichten“: „einzurichten“.',
      2: 'Gegensatz: „aber Jakob zeigt ihnen geduldig ...“.',
      3: 'Art und Weise: „zeigt ihnen, wie die Ausleihe funktioniert“.',
      4: 'Trennbares Verb „ausleihen“: „leihen Bücher aus“.',
    }
  ),
];

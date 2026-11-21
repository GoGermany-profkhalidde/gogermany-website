import type { Sprachbausteine1Exercise } from '../types/exam';

function makeSb1(
  id: string,
  title: string,
  salutation: string,
  paragraphs: string[],
  closing: string,
  gaps: {
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[]
): Sprachbausteine1Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id,
    level: 'B1',
    category: 'sprachbausteine-1',
    title,
    salutation,
    paragraphs,
    closing,
    gaps: gaps.map((g, idx) => ({
      number: idx + 1,
      options: g.options.map((text, oIdx) => ({ key: keys[oIdx], text })),
      correct: keys[g.correctIndex],
      explanation: g.explanation,
    })),
  };
}

export const B1_SB1_FULL: Sprachbausteine1Exercise[] = [
  makeSb1(
    'b1-sb1-petra-nadja2-claudia',
    'PETRA/NADJA2\nCLAUDIA',
    'Liebe Petra,',
    [
      'vielen Dank für deine Einladung zu deinem Geburtstag am nächsten Samstag! Ich komme sehr gern, {{1}} ich dir noch eine kurze Nachricht zu meiner Ankunft schreiben wollte.',
      'Leider muss ich am Vormittag noch arbeiten, {{2}} ich erst gegen 16 Uhr bei dir sein kann. Soll ich vielleicht einen Salat oder einen Kuchen {{3}}?',
      'Ich freue mich schon sehr darauf, dich und {{4}} anderen Gäste wiederzusehen. Sag mir doch bitte Bescheid, {{5}} ich sonst noch etwas besorgen kann.',
    ],
    'Herzliche Grüße\nDeine Claudia',
    [
      {
        options: ['obwohl', 'weshalb', 'bevor'],
        correctIndex: 0,
        explanation: 'Gegensatz / Einräumung: „obwohl ich dir noch schreiben wollte“.',
      },
      {
        options: ['sodass', 'denn', 'weil'],
        correctIndex: 0,
        explanation: 'Folgesatz: „sodass ich erst gegen 16 Uhr bei dir sein kann“.',
      },
      {
        options: ['mitbringen', 'mitnehmen', 'abholen'],
        correctIndex: 0,
        explanation: 'Zu einer Feier bringt man Essen „mitbringen“.',
      },
      {
        options: ['die', 'den', 'der'],
        correctIndex: 0,
        explanation: 'Akkusativ Plural („die anderen Gäste“).',
      },
      {
        options: ['ob', 'dass', 'weil'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob ich sonst noch etwas besorgen kann“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-eva',
    'EVA',
    'Liebe Eva,',
    [
      'ich wollte dir kurz schreiben, {{1}} ich letzte Woche eine tolle Nachricht bekommen habe: Ich darf ab September ein Praktikum in Köln machen!',
      'Am Anfang war ich ziemlich nervös, {{2}} das Vorstellungsgespräch auf Deutsch stattfand. Aber die Chefin hat mir gleich {{3}} ganze Team vorgestellt.',
      'Weißt du vielleicht, {{4}} in deiner WG gerade ein Zimmer frei ist? Am Samstag komme ich {{5}} Köln, um zwei Wohnungen anzusehen. Hast du Zeit, mit mir einen Kaffee {{6}} trinken?',
    ],
    'Viele Grüße\nDeine Sophia',
    [
      {
        options: ['weil', 'denn', 'aber'],
        correctIndex: 0,
        explanation: 'Nebensatz mit Verb am Ende: „weil“.',
      },
      {
        options: ['da', 'deshalb', 'obwohl'],
        correctIndex: 0,
        explanation: 'Kausaler Nebensatz: „da das Gespräch stattfand“.',
      },
      {
        options: ['das', 'dem', 'den'],
        correctIndex: 0,
        explanation: 'Akkusativ Neutrum: „das ganze Team“.',
      },
      {
        options: ['ob', 'dass', 'wenn'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob ein Zimmer frei ist“.',
      },
      {
        options: ['nach', 'in', 'zu'],
        correctIndex: 0,
        explanation: 'Ortsrichtung ohne Artikel: „nach Köln“.',
      },
      {
        options: ['zu', 'um', 'für'],
        correctIndex: 0,
        explanation: 'Infinitiv mit „zu“ nach „Zeit haben“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-iris',
    'IRIS',
    'Liebe Iris,',
    [
      'danke für deine nette Nachricht! Du hast gefragt, {{1}} ich in den Sommerferien schon etwas vorhabe. Eigentlich wollte ich verreisen, {{2}} ich habe ein tolles Jobangebot bekommen.',
      'Eine Bekannte besitzt ein Eiscafé am See und sucht jemanden, {{3}} beim Bedienen hilft. Ich habe zugesagt, {{4}} ich Geld für meinen Führerschein sparen möchte.',
      'Die Arbeit dauert täglich von zehn {{5}} siebzehn Uhr. Hast du Lust, mich einmal {{6}} Wochenende zu besuchen?',
    ],
    'Liebe Grüße\nDeine Nina',
    [
      {
        options: ['ob', 'dass', 'weil'],
        correctIndex: 0,
        explanation: 'Indirekte Ja/Nein-Frage: „ob“.',
      },
      {
        options: ['aber', 'denn', 'deshalb'],
        correctIndex: 0,
        explanation: 'Gegensatz: „aber ich habe ein Jobangebot bekommen“.',
      },
      {
        options: ['der', 'dem', 'den'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Maskulinum.',
      },
      {
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Nebensatz mit Verb am Ende: „weil“.',
      },
      {
        options: ['bis', 'seit', 'ab'],
        correctIndex: 0,
        explanation: 'Zeitspanne: „von zehn bis siebzehn Uhr“.',
      },
      {
        options: ['am', 'im', 'um'],
        correctIndex: 0,
        explanation: 'Zeitangabe: „am Wochenende“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-sophie',
    'SOPHIE',
    'Sehr geehrte Damen und Herren,',
    [
      'am vergangenen Dienstag habe ich bei Ihnen eine Winterjacke gekauft, {{1}} mir im Laden sehr gut gepasst hat.',
      'Zu Hause habe ich bemerkt, {{2}} der Reißverschluss klemmt. Deshalb wollte ich fragen, {{3}} ein Umtausch möglich ist.',
      'Falls die Jacke in meiner Größe nicht mehr vorrätig {{4}}, hätte ich gern mein Geld zurück. Vielen Dank im Voraus {{5}} Ihre Hilfe.',
    ],
    'Mit freundlichen Grüßen\nSophie Hartmann',
    [
      {
        options: ['die', 'der', 'den'],
        correctIndex: 0,
        explanation: 'Relativpronomen Femininum Nominativ („eine Winterjacke“).',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussagesatz nach „bemerkt“: „dass“.',
      },
      {
        options: ['ob', 'dass', 'wann'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob ein Umtausch möglich ist“.',
      },
      {
        options: ['ist', 'hat', 'wird'],
        correctIndex: 0,
        explanation: 'Zustand: „nicht mehr vorrätig ist“.',
      },
      {
        options: ['für', 'über', 'auf'],
        correctIndex: 0,
        explanation: '„Dank für Ihre Hilfe“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-nicole',
    'NICOLE',
    'Liebe Nicole,',
    [
      'schön, dass du bald nach München ziehst! Ich wohne schon {{1}} drei Jahren hier und helfe dir gern bei der Wohnungssuche.',
      'Am besten schaust du nicht nur im Zentrum, {{2}} auch in den ruhigeren Stadtteilen am Stadtrand. Mit der S-Bahn ist man in zwanzig Minuten {{3}} Hauptbahnhof.',
      'Wenn du möchtest, gehen wir am Samstag gemeinsam {{4}} Wohnungsbesichtigung und essen danach {{5}} einer kleinen Pizzeria.',
    ],
    'Bis Samstag!\nDeine Laura',
    [
      {
        options: ['seit', 'vor', 'ab'],
        correctIndex: 0,
        explanation: 'Dauer bis in die Gegenwart: „seit drei Jahren“.',
      },
      {
        options: ['sondern', 'aber', 'oder'],
        correctIndex: 0,
        explanation: '„nicht nur ..., sondern auch“.',
      },
      {
        options: ['am', 'im', 'zu'],
        correctIndex: 0,
        explanation: '„am Hauptbahnhof“.',
      },
      {
        options: ['zur', 'ins', 'nach'],
        correctIndex: 0,
        explanation: '„zu der“ -> „zur Wohnungsbesichtigung“.',
      },
      {
        options: ['in', 'an', 'auf'],
        correctIndex: 0,
        explanation: '„in einer kleinen Pizzeria“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-andreas',
    'ANDREAS',
    'Lieber Andreas,',
    [
      'entschuldige bitte, {{1}} ich mich erst heute bei dir melde. In den letzten Tagen hatte ich im Büro sehr viel {{2}} tun.',
      'Dein Vorschlag für unsere Fahrradtour am Sonntag gefällt mir sehr gut! Ich habe mein Rad schon kontrolliert, {{3}} ich eine neue Lampe kaufen musste.',
      'Treffen wir uns um neun Uhr {{4}} Bahnhof, oder soll ich dich direkt abholen? Schreib mir einfach kurz, {{5}} dir lieber ist.',
    ],
    'Viele Grüße\nDein Lukas',
    [
      {
        options: ['dass', 'weil', 'ob'],
        correctIndex: 0,
        explanation: '„entschuldige, dass ich mich erst heute melde“.',
      },
      {
        options: ['zu', 'für', 'um'],
        correctIndex: 0,
        explanation: '„viel zu tun haben“.',
      },
      {
        options: ['obwohl', 'damit', 'weil'],
        correctIndex: 0,
        explanation: 'Konzessiver Nebensatz: „obwohl ich eine neue Lampe kaufen musste“.',
      },
      {
        options: ['am', 'im', 'auf'],
        correctIndex: 0,
        explanation: 'Treffpunkt: „am Bahnhof“.',
      },
      {
        options: ['was', 'wer', 'wo'],
        correctIndex: 0,
        explanation: 'Indirektes Fragepronomen für eine Sache: „was dir lieber ist“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-andreas2-viktor-sonja',
    'ANDREAS2/VIKTOR\nSONJA',
    'Sehr geehrte Frau Becker,',
    [
      'ich interessiere mich sehr {{1}} den Abendkurs „Deutsch im Beruf B1“, den Ihre Sprachschule ab Oktober anbietet.',
      'Da ich bis 17:30 Uhr arbeite, wäre ein Beginn um 18:15 Uhr ideal {{2}} mich. Könnten Sie mir bitte mitteilen, {{3}} noch freie Plätze vorhanden sind?',
      'Außerdem wüsste ich gern, {{4}} die Lehrbücher im Kurspreis enthalten sind. Über eine baldige Antwort würde ich mich sehr {{5}}.',
    ],
    'Mit freundlichen Grüßen\nViktor Novak',
    [
      {
        options: ['für', 'über', 'auf'],
        correctIndex: 0,
        explanation: '„sich für etwas interessieren“.',
      },
      {
        options: ['für', 'mit', 'zu'],
        correctIndex: 0,
        explanation: '„ideal für mich“.',
      },
      {
        options: ['ob', 'dass', 'weil'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob noch Plätze frei sind“.',
      },
      {
        options: ['ob', 'wenn', 'als'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob die Lehrbücher enthalten sind“.',
      },
      {
        options: ['freuen', 'danken', 'hoffen'],
        correctIndex: 0,
        explanation: '„sich über eine Antwort freuen“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-annika1',
    'ANNIKA1',
    'Liebe Annika,',
    [
      'wie war dein Urlaub an der Nordsee? Ich hoffe, das Wetter hat {{1}} bisschen mitgespielt und ihr konntet oft am Strand spazieren gehen.',
      'Bei uns zu Hause gibt es Neuigkeiten: Wir haben gestern einen kleinen Hund aus {{2}} Tierheim geholt! Er heißt Bello und versteht sich schon prima {{3}} unseren Nachbarn.',
      'Wenn du am Wochenende Zeit hast, komm doch {{4}} uns vorbei und lerne ihn kennen! Ich backe auch deinen Lieblingskuchen, {{5}} du gern isst.',
    ],
    'Alles Liebe\nDeine Katrin',
    [
      {
        options: ['ein', 'eine', 'einen'],
        correctIndex: 0,
        explanation: 'Fester Ausdruck: „ein bisschen“.',
      },
      {
        options: ['dem', 'der', 'den'],
        correctIndex: 0,
        explanation: 'Dativ Neutrum nach „aus“: „aus dem Tierheim“.',
      },
      {
        options: ['mit', 'zu', 'bei'],
        correctIndex: 0,
        explanation: '„sich mit jemandem verstehen“.',
      },
      {
        options: ['bei', 'an', 'auf'],
        correctIndex: 0,
        explanation: '„bei uns vorbeikommen“.',
      },
      {
        options: ['den', 'der', 'das'],
        correctIndex: 0,
        explanation: 'Relativpronomen Akkusativ Maskulinum („Kuchen“).',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-annika2-jan-corina',
    'ANNIKA2/JAN\nCORINA',
    'Liebe Corina,',
    [
      'nächsten Monat ziehen Jan und ich endlich in unsere größere Wohnung ein! Ohne {{1}} Hilfe beim Kistenpacken hätten wir das nie so schnell geschafft.',
      'Am Samstagabend möchten wir eine kleine Einweihungsfeier machen, {{2}} alle Freunde unser neues Zuhause sehen können.',
      'Wir beginnen um 19 Uhr {{3}} einem kleinen Buffet. Bitte sag uns bis Mittwoch Bescheid, {{4}} du auch deine Gitarre mitbringen möchtest. Wir freuen uns {{5}} dich!',
    ],
    'Herzliche Grüße\nAnnika & Jan',
    [
      {
        options: ['deine', 'deiner', 'deinen'],
        correctIndex: 0,
        explanation: 'Nach „ohne“ folgt der Akkusativ Femininum: „ohne deine Hilfe“.',
      },
      {
        options: ['damit', 'weil', 'obwohl'],
        correctIndex: 0,
        explanation: 'Zweck/Absicht: „damit alle Freunde das Zuhause sehen“.',
      },
      {
        options: ['mit', 'bei', 'von'],
        correctIndex: 0,
        explanation: '„mit einem Buffet beginnen“.',
      },
      {
        options: ['ob', 'dass', 'wenn'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob du deine Gitarre mitbringen möchtest“.',
      },
      {
        options: ['auf', 'über', 'für'],
        correctIndex: 0,
        explanation: 'Zukünftige Vorfreude: „sich auf jemanden freuen“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-carolina-rita',
    'CAROLINA/RITA',
    'Sehr geehrte Frau Hofbauer,',
    [
      'leider muss ich meinen Termin zur Zahnkontrolle am Donnerstag um 10 Uhr absagen, {{1}} ich beruflich kurzfristig nach Frankfurt fahren muss.',
      'Ich bitte Sie vielmals um Entschuldigung {{2}} die späte Absage. Hätten Sie eventuell am Montag {{3}} nächsten Woche noch einen freien Termin?',
      'Nachmittags ab 15 Uhr würde {{4}} mir zeitlich besonders gut passen. Vielen Dank im Voraus {{5}} Ihr Verständnis.',
    ],
    'Mit freundlichen Grüßen\nCarolina Mendes',
    [
      {
        options: ['da', 'denn', 'deshalb'],
        correctIndex: 0,
        explanation: 'Nebensatz mit Verb am Ende: „da ich fahren muss“.',
      },
      {
        options: ['für', 'wegen', 'über'],
        correctIndex: 0,
        explanation: '„um Entschuldigung für etwas bitten“.',
      },
      {
        options: ['der', 'die', 'den'],
        correctIndex: 0,
        explanation: 'Genitiv Femininum: „am Montag der nächsten Woche“.',
      },
      {
        options: ['es', 'das', 'sie'],
        correctIndex: 0,
        explanation: 'Unpersönliches Subjekt: „würde es mir gut passen“.',
      },
      {
        options: ['für', 'auf', 'mit'],
        correctIndex: 0,
        explanation: '„Dank für Ihr Verständnis“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-vera-paul',
    'VERA/PAUL',
    'Lieber Paul,',
    [
      'hast du schon gehört, {{1}} unser alter Sportverein am See ein neues Sommerfest plant? Ich habe gestern das Plakat {{2}} Rathaus gesehen.',
      'Es gibt ein kleines Volleyballturnier, {{3}} dem jeder mitmachen kann, auch wenn man schon länger nicht mehr trainiert hat.',
      'Wollen wir am Samstag gemeinsam {{4}} fahren? Ich könnte dich um halb elf abholen, {{5}} wir pünktlich zum Start da sind.',
    ],
    'Bis bald!\nDeine Vera',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussagesatz nach „gehört“: „dass unser Verein plant“.',
      },
      {
        options: ['am', 'im', 'zu'],
        correctIndex: 0,
        explanation: 'Ortsangabe: „am Rathaus“.',
      },
      {
        options: ['bei', 'auf', 'von'],
        correctIndex: 0,
        explanation: '„bei einem Turnier mitmachen“ -> „bei dem“.',
      },
      {
        options: ['dorthin', 'darauf', 'dabei'],
        correctIndex: 0,
        explanation: 'Richtungsadverb: „dorthin fahren“.',
      },
      {
        options: ['damit', 'obwohl', 'falls'],
        correctIndex: 0,
        explanation: 'Zweck: „damit wir pünktlich da sind“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-thomas-anna',
    'THOMAS/ANNA',
    'Liebe Anna,',
    [
      'danke für die schönen Fotos von unserer Bergwanderung! Besonders das Bild vom Gipfel gefällt mir {{1}} besten.',
      'Leider habe ich bemerkt, {{2}} meine rote Trinkflasche wahrscheinlich in deinem Rucksack geblieben ist. Könntest du bitte einmal nachsehen, {{3}} sie dort liegt?',
      'Wenn ja, hole ich sie gern am Mittwoch {{4}} der Arbeit bei dir ab. Bringst du dann vielleicht auch deine Wanderkarte {{5}}?',
    ],
    'Liebe Grüße\nDein Thomas',
    [
      {
        options: ['am', 'im', 'zu'],
        correctIndex: 0,
        explanation: 'Superlativ: „am besten“.',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Inhaltssatz: „dass meine Flasche geblieben ist“.',
      },
      {
        options: ['ob', 'dass', 'wenn'],
        correctIndex: 0,
        explanation: 'Indirekte Frage: „ob sie dort liegt“.',
      },
      {
        options: ['nach', 'seit', 'bis'],
        correctIndex: 0,
        explanation: 'Zeitlich: „nach der Arbeit“.',
      },
      {
        options: ['mit', 'an', 'auf'],
        correctIndex: 0,
        explanation: 'Trennbares Verb „mitbringen“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-jennifer',
    'JENNIFER',
    'Liebe Jennifer,',
    [
      'ich freue mich riesig, {{1}} du im August endlich für eine Woche zu Besuch kommst! Ich habe schon ein paar Ideen für unser Programm gesammelt.',
      'Am Dienstag könnten wir mit dem Schiff über den See fahren, {{2}} das Wetter schön warm bleibt. Für abends habe ich zwei Karten {{3}} ein Freiluftkonzert reserviert.',
      'Vergiss bitte nicht, eine leichte Regenjacke einzupacken, {{4}} es in den Bergen abends manchmal schnell abkühlt. Ich hole dich direkt {{5}} Gleis 3 ab.',
    ],
    'Bis ganz bald\nDeine Lena',
    [
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: '„sich freuen, dass du kommst“.',
      },
      {
        options: ['wenn', 'als', 'ob'],
        correctIndex: 0,
        explanation: 'Bedingung in der Gegenwart/Zukunft: „wenn das Wetter warm bleibt“.',
      },
      {
        options: ['für', 'auf', 'über'],
        correctIndex: 0,
        explanation: '„Karten für ein Konzert reservieren“.',
      },
      {
        options: ['da', 'obwohl', 'damit'],
        correctIndex: 0,
        explanation: 'Begründung mit Verb am Ende: „da es schnell abkühlt“.',
      },
      {
        options: ['am', 'im', 'in'],
        correctIndex: 0,
        explanation: 'Treffpunkt: „am Gleis 3“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-tamara-jakob',
    'TAMARA/JAKOB',
    'Lieber Jakob,',
    [
      'herzlichen Glückwunsch zur bestandenen Führerscheinprüfung! Das war sicher eine große Erleichterung, {{1}} du so fleißig geübt hast.',
      'Am Samstagabend wollen Tamara und ich im Restaurant „Zur Post“ darauf anstoßen. Hast du ab 19 Uhr Zeit, {{2}} uns zu feiern?',
      'Sag mir einfach kurz Bescheid, {{3}} ich für dich mitreservieren soll. Wir können dich auch abholen, {{4}} dein Auto noch in der Werkstatt steht.',
    ],
    'Bis Samstag\nDein Daniel',
    [
      {
        options: ['nachdem', 'bevor', 'während'],
        correctIndex: 0,
        explanation: 'Vorzeitigkeit: „nachdem du so fleißig geübt hast“.',
      },
      {
        options: ['mit', 'bei', 'zu'],
        correctIndex: 0,
        explanation: '„mit jemandem feiern“.',
      },
      {
        options: ['damit', 'ob', 'weil'],
        correctIndex: 1,
        explanation: 'Indirekte Frage: „Sag Bescheid, ob ich für dich mitreservieren soll“.',
      },
      {
        options: ['falls', 'damit', 'obwohl'],
        correctIndex: 0,
        explanation: 'Mögliche Bedingung: „falls dein Auto noch in der Werkstatt steht“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-alex-cora',
    'ALEX & CORA',
    'Liebe Cora, lieber Alex,',
    [
      'vielen Dank für die tolle Postkarte aus Südtirol! Es klingt, {{1}} hättet ihr fantastisches Wanderwetter gehabt.',
      'Hier in Berlin ist es im Moment ziemlich ruhig, {{2}} viele Nachbarn im Urlaub sind. Ich gieße jeden zweiten Tag eure Balkonblumen, {{3}} sie bei der Hitze nicht vertrocknen.',
      'Wann genau landet euer Zug am Sonntag? Schickt mir bitte eine SMS, {{4}} ich rechtzeitig Kaffee kochen kann.',
    ],
    'Gute Heimreise!\nEuer Ben',
    [
      {
        options: ['als', 'wie', 'ob'],
        correctIndex: 0,
        explanation: 'Irrealer Vergleich: „als hättet ihr ... gehabt“.',
      },
      {
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Begründung mit Verb am Ende: „weil viele Nachbarn im Urlaub sind“.',
      },
      {
        options: ['damit', 'weil', 'seit'],
        correctIndex: 0,
        explanation: 'Absicht: „damit sie nicht vertrocknen“.',
      },
      {
        options: ['damit', 'ob', 'als'],
        correctIndex: 0,
        explanation: 'Zweck: „damit ich rechtzeitig Kaffee kochen kann“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-miroslav',
    'MIROSLAV',
    'Sehr geehrte Damen und Herren,',
    [
      'am 12. Mai habe ich in Ihrem Online-Shop einen Schreibtischstuhl bestellt, {{1}} heute endlich geliefert wurde.',
      'Beim Auspacken musste ich leider feststellen, {{2}} eine der fünf Rollen fehlt und der Bezug an der Seite leicht beschädigt {{3}}.',
      'Ich möchte Sie deshalb bitten, mir innerhalb einer Woche eine neue Rolle {{4}} schicken oder mir ein Ersatzmodell zu liefern. Über eine schnelle Lösung wäre ich sehr {{5}}.',
    ],
    'Mit freundlichen Grüßen\nMiroslav Kovac',
    [
      {
        options: ['der', 'den', 'dem'],
        correctIndex: 0,
        explanation: 'Relativpronomen Nominativ Maskulinum („einen Schreibtischstuhl“).',
      },
      {
        options: ['dass', 'ob', 'weil'],
        correctIndex: 0,
        explanation: 'Aussagesatz nach „feststellen“: „dass eine Rolle fehlt“.',
      },
      {
        options: ['ist', 'hat', 'wird'],
        correctIndex: 0,
        explanation: 'Zustandspassiv mit Partizip II: „leicht beschädigt ist“.',
      },
      {
        options: ['zu', 'um', 'für'],
        correctIndex: 0,
        explanation: 'Infinitiv mit „zu“: „eine Rolle zu schicken“.',
      },
      {
        options: ['dankbar', 'freundlich', 'zufrieden'],
        correctIndex: 0,
        explanation: 'Feste Formulierung: „Über eine schnelle Lösung wäre ich sehr dankbar“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-karla',
    'KARLA',
    'Liebe Karla,',
    [
      'wie läuft dein neuer Job in der Buchhaltung? Du hast erzählt, {{1}} du dich erst an die neue Software gewöhnen musstest.',
      'Am Freitag feiert unsere gemeinsame Freundin Mara ihren 30. Geburtstag. Wir möchten ihr zusammen einen Gutschein {{2}} einen Kochkurs schenken.',
      'Hättest du Lust, dich {{3}} dem Geschenk zu beteiligen? Jeder gibt zwanzig Euro, {{4}} es ein wirklich schönes Wochenende für sie wird.',
    ],
    'Liebe Grüße\nDeine Nina',
    [
      {
        options: ['dass', 'ob', 'wenn'],
        correctIndex: 0,
        explanation: 'Inhaltssatz: „Du hast erzählt, dass du dich gewöhnen musstest“.',
      },
      {
        options: ['für', 'auf', 'über'],
        correctIndex: 0,
        explanation: '„ein Gutschein für einen Kochkurs“.',
      },
      {
        options: ['an', 'mit', 'auf'],
        correctIndex: 0,
        explanation: '„sich an einem Geschenk beteiligen“.',
      },
      {
        options: ['damit', 'weil', 'obwohl'],
        correctIndex: 0,
        explanation: 'Zweck: „damit es ein schönes Wochenende wird“.',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-moritz',
    'MORITZ',
    'Lieber Moritz,',
    [
      'vielen Dank für die schnelle Antwort! Es freut mich sehr, {{1}} du mir beim Aufbau meines neuen Kleiderschranks helfen kannst.',
      'Alle Pakete liegen schon im Schlafzimmer bereit, {{2}} wir direkt nach dem Frühstück anfangen können. Werkzeug bringe ich selbst mit, du brauchst also {{3}} mitzunehmen.',
      'Zum Dank lade ich dich abends {{4}} ein großes Abendessen beim Italiener um die Ecke ein. Bis Samstag um zehn Uhr!',
    ],
    'Viele Grüße\nDein Tim',
    [
      {
        options: ['dass', 'ob', 'wann'],
        correctIndex: 0,
        explanation: '„Es freut mich, dass du helfen kannst“.',
      },
      {
        options: ['sodass', 'denn', 'obwohl'],
        correctIndex: 0,
        explanation: 'Folge: „sodass wir direkt anfangen können“.',
      },
      {
        options: ['nichts', 'keine', 'nie'],
        correctIndex: 0,
        explanation: '„du brauchst nichts mitzunehmen“.',
      },
      {
        options: ['zu', 'für', 'auf'],
        correctIndex: 0,
        explanation: '„jemanden zu einem Abendessen einladen“ -> „zu“ (oder „auf“ umgangssprachlich; „zu“ ist standardgrammatisch!).',
      },
    ]
  ),
  makeSb1(
    'b1-sb1-alicia',
    'ALICIA',
    'Liebe Alicia,',
    [
      'ich sitze gerade im Zug nach Hamburg und schreibe dir schnell, {{1}} die Fahrt über drei Stunden dauert.',
      'Nächste Woche beginnt endlich unser gemeinsamer Sprachkurs! Weißt du schon, {{2}} Gebäude der Unterricht stattfindet?',
      'Ich bringe am ersten Tag für uns beide das Arbeitsbuch mit, {{3}} ich gestern noch in der Buchhandlung gekauft habe. Lass uns davor um 17:30 Uhr {{4}} Eingang treffen!',
    ],
    'Alles Gute\nDeine Paula',
    [
      {
        options: ['weil', 'denn', 'aber'],
        correctIndex: 0,
        explanation: 'Nebensatzstellung mit Verb am Ende: „weil“.',
      },
      {
        options: ['in welchem', 'auf welchem', 'bei welchem'],
        correctIndex: 0,
        explanation: '„in welchem Gebäude“.',
      },
      {
        options: ['das', 'der', 'die'],
        correctIndex: 0,
        explanation: 'Relativpronomen Akkusativ Neutrum („das Arbeitsbuch“).',
      },
      {
        options: ['am', 'im', 'zum'],
        correctIndex: 0,
        explanation: 'Treffpunkt: „am Eingang“.',
      },
    ]
  ),
];

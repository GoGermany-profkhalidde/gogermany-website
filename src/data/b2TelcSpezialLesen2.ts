import type { B2TelcSpezialLesen2Set } from '../types/b2TelcSpezial';

const COLLECTION = 'B2 telc Spezial – Teil 1';
const INSTR_DE =
  'Lesen Sie zuerst den Text aufmerksam durch. Lösen Sie danach die Aufgaben 6–10 und entscheiden Sie jeweils, welche Lösung (a, b oder c) am besten passt.';
const INSTR_AR =
  'اقرأ النص التالي بتمعن أولاً، ثم أجب عن الأسئلة 6–10 واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.';

export const B2_TELC_SPEZIAL_LESEN2_SETS: B2TelcSpezialLesen2Set[] = [
  {
    id: 'b2-spezial-t1-l2-set-1',
    part: 'lesen-2',
    setNumber: 1,
    collectionLabel: COLLECTION,
    titleDe: 'Set 1 · Parkraum & Innenstadtverkehr',
    titleAr: 'المجموعة 1 · مواقف السيارات وحركة المرور في وسط المدينة',
    themeTag: 'Stadt & Mobilität',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Vom Münzschlitz zur App: Wie Parkuhren unsere Städte verändert haben',
    articleSubtitle: 'Ein unscheinbarer Pfosten am Straßenrand schreibt seit Jahrzehnten Verkehrsgeschichte.',
    paragraphs: [
      'Als Mitte der 1930er-Jahre in Oklahoma City die ersten mechanischen Parkuhren aufgestellt wurden, reagierten viele Autofahrer empört. Plötzlich sollte ein Platz am öffentlichen Straßenrand Geld kosten. Die Erfindung des Journalisten Carl Magee verfolgte jedoch ein klares Ziel: Dauerparker aus den Geschäftsstraßen zu verdrängen, damit Kunden vor den Läden wieder freie Stellplätze fanden.',
      'Nach dem Zweiten Weltkrieg schwappte das Konzept rasch nach Europa über. In Deutschland begann der Siegeszug der sogenannten Groschengräber Anfang 1954 in Duisburg, kurz nachdem bereits in der Schweiz erste Geräte im Einsatz waren. Innerhalb weniger Jahre gehörte das charakteristische Ticken der Zeiger fest zum Klangbild fast jeder größeren Innenstadt.',
      'Lange Zeit sorgte das kleine Metallgehäuse nicht nur für Ordnung, sondern auch für reichlich Kreativität im Alltag. Wer knapp bei Kasse war, suchte nach Parkuhren mit noch laufender Restzeit des Vorgängers – ein Trick, den viele Stadtverwaltungen allerdings als unzulässig einstuften. Ab den 1980er-Jahren ersetzten zentrale Parkscheinautomaten allmählich die einzelnen Säulen, weil sie leichter zu warten und weniger anfällig für Vandalismus waren.',
      'Heute vollzieht sich der nächste grundlegende Wandel. In zahlreichen europäischen Kommunen zahlen Autofahrer ihre Parkgebühr per Smartphone-App auf die Minute genau und verlängern bei Verspätungen bequem aus der Ferne. Für die Städte sinken dadurch die Kosten für Bargeldleerung und Reparaturen, während Ordnungsämter digitale Kennzeichenprüfungen nutzen.',
      'Verkehrsplaner sehen im digitalen Parkraummanagement allerdings weit mehr als bloße Bequemlichkeit. Flexible Tarife, die sich an der aktuellen Auslastung orientieren, sollen künftig den Suchverkehr in engen Altstädten drastisch reduzieren. Schließlich verursacht laut Studien bis zu ein Drittel des innerstädtischen Autoverkehrs allein die langwierige Suche nach einer freien Lücke.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum wurden die allerersten Parkuhren in den USA eingeführt?',
        options: {
          a: 'Um langfristig Geld für den Bau neuer Autobahnen einzunehmen.',
          b: 'Damit Dauerparker keine Stellplätze vor Geschäften mehr blockierten.',
          c: 'Um Autofahrer vollständig aus den Innenstädten zu verbannen.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Im Abschnitt [1] steht, dass Carl Magee Dauerparker verdrängen wollte, damit Kunden vor Läden wieder freie Plätze finden.',
        explanationAr:
          'في الفقرة [1] يتضح أن الهدف كان منع الوقوف الطويل أمام المتاجر ليجد الزبائن أماكن فارغة.',
      },
      {
        number: 7,
        question: 'Was erfährt man über die Einführung der Parkuhren in Europa?',
        options: {
          a: 'Die ersten deutschen Geräte standen 1954 in Duisburg.',
          b: 'Sie wurden in Deutschland früher eingesetzt als in der Schweiz.',
          c: 'Bis in die 1980er-Jahre gab es kaum Interesse an Parkuhren.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'Abschnitt [2] nennt Duisburg (Anfang 1954) als Startpunkt in Deutschland – kurz nach der Schweiz.',
        explanationAr:
          'تذكر الفقرة [2] أن أول عدادات وقوف في ألمانيا بدأت في دويسبورغ عام 1954 بعد سويسرا.',
      },
      {
        number: 8,
        question: 'Weshalb lösten Parkscheinautomaten später viele einzelne Parkuhren ab?',
        options: {
          a: 'Weil Autofahrer sich über das laute Ticken beschwerten.',
          b: 'Weil sie wartungsärmer und besser vor Beschädigungen geschützt waren.',
          c: 'Weil Einzeluhren keine Münzen mehr annehmen konnten.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Laut Abschnitt [3] ließen sich zentrale Parkscheinautomaten einfacher warten und waren weniger anfällig für Vandalismus.',
        explanationAr:
          'وفقاً للفقرة [3] فإن أجهزة التذاكر المركزية أسهل في الصيانة وأقل عرضة للتخريب.',
      },
      {
        number: 9,
        question: 'Welchen Vorteil haben moderne Park-Apps für Stadtverwaltungen?',
        options: {
          a: 'Sie sparen Ausgaben für Bargeldentleerung und Wartung.',
          b: 'Sie machen jegliche Kontrollen durch Ordnungsämter überflüssig.',
          c: 'Sie garantieren jedem Fahrer einen reservierten Stellplatz.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Abschnitt [4] nennt sinkende Kosten für Bargeldleerung und Reparaturen als Vorteil für die Städte.',
        explanationAr:
          'توضح الفقرة [4] أن التطبيقات تقلل تكاليف جمع النقود وإصلاح الأجهزة لدى البلديات.',
      },
      {
        number: 10,
        question: 'Was erhoffen sich Verkehrsplaner von flexiblen digitalen Parkgebühren?',
        options: {
          a: 'Dass Einzelhändler ihre Öffnungszeiten besser planen können.',
          b: 'Dass deutlich weniger Autos auf der Parkplatzsuche herumkreisen.',
          c: 'Dass historische Altstädte mehr Parkhäuser bauen müssen.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'In Abschnitt [5] wird erklärt, dass dynamische Tarife den hohen Anteil an Parkplatz-Suchverkehr verringern sollen.',
        explanationAr:
          'في الفقرة [5] يأمل مخططو المرور أن تقلل الرسوم المرنة حركة السيارات الباحثة عن موقف.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l2-set-2',
    part: 'lesen-2',
    setNumber: 2,
    collectionLabel: COLLECTION,
    titleDe: 'Set 2 · Informationsflut im Digitalzeitalter',
    titleAr: 'المجموعة 2 · طوفان المعلومات في العصر الرقمي',
    themeTag: 'Medien & Psychologie',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Immer erreichbar, selten konzentriert: Wege aus der digitalen Reizüberflutung',
    articleSubtitle: 'Warum ständige Nachrichten unser Gehirn ermüden – und welche einfachen Regeln wirklich helfen.',
    paragraphs: [
      'Noch vor dreißig Jahren warteten Menschen auf die gedruckte Morgenzeitung oder die abendlichen Fernsehnachrichten, um sich über das Weltgeschehen zu informieren. Heute strömen Eilmeldungen, Kurznachrichten und Arbeits-E-Mails im Minutentakt auf das Smartphone. Medienpsychologen schätzen, dass ein durchschnittlicher Erwachsener täglich mehrere tausend Informationshäppchen aufnimmt.',
      'Das menschliche Gehirn ist für diese pausenlose Dauerbeschallung jedoch nicht konstruiert. Jedes Aufleuchten des Bildschirms unterbricht laufende Denkprozesse, selbst wenn wir die Nachricht gar nicht sofort öffnen. Untersuchungen aus der Arbeitsforschung belegen, dass es nach einer kurzen Ablenkung oft fünfzehn bis zwanzig Minuten dauert, bis man wieder dieselbe gedankliche Tiefe erreicht.',
      'Paradoxerweise führt das Überangebot an Wissen nicht automatisch zu besseren Entscheidungen. Viele Befragte klagen über das Gefühl, trotz ständigen Lesens immer etwas Wichtiges zu verpassen. Dieser innere Druck erzeugt anhaltende Unruhe und erschwert es, am Abend gedanklich abzuschalten – mit direkten Folgen für die Schlafqualität.',
      'Dennoch warnen Fachleute vor radikalem Technikverzicht, der im Berufsleben ohnehin kaum realistisch sei. Entscheidend ist vielmehr ein bewusster Umgang mit digitalen Werkzeugen. Wer Benachrichtigungen für soziale Netzwerke dauerhaft deaktiviert und E-Mails nur noch zu drei festen Zeiten am Tag prüft, gewinnt sofort mehrere Stunden ungestörter Konzentration zurück.',
      'Auch Unternehmen erkennen inzwischen den wirtschaftlichen Wert digitaler Ruhephasen. Einzelne Betriebe führen feste Fokuszeiten ohne interne Chats ein oder verzichten nach Feierabend komplett auf dienstliche Nachrichten. Die Bilanz fällt durchweg positiv aus: Fehlerquoten sinken, die Zufriedenheit steigt und kreative Lösungen entstehen deutlich schneller.',
    ],
    questions: [
      {
        number: 6,
        question: 'Was passiert laut Arbeitsforschung bei einer kurzen Smartphone-Unterbrechung?',
        options: {
          a: 'Man vergisst den Inhalt der vorherigen Aufgabe vollständig.',
          b: 'Es dauert oft bis zu zwanzig Minuten, um wieder tief konzentriert zu arbeiten.',
          c: 'Nur wenn man die Nachricht beantwortet, leidet die Aufmerksamkeit.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Abschnitt [2] betont, dass schon das Aufleuchten stört und man 15–20 Minuten braucht, um wieder volle Tiefe zu erreichen.',
        explanationAr:
          'تؤكد الفقرة [2] أن مجرد إضاءة الشاشة يقطع التركيز ويحتاج العقل 15 إلى 20 دقيقة لاستعادة العمق.',
      },
      {
        number: 7,
        question: 'Welche unerwartete Folge hat das riesige Informationsangebot für viele Menschen?',
        options: {
          a: 'Sie treffen im Alltag deutlich souveränere Entscheidungen.',
          b: 'Sie verlieren das Interesse an gedruckten Büchern.',
          c: 'Sie fühlen sich unruhig, weil sie fürchten, etwas zu verpassen.',
        },
        solution: 'c',
        evidenceParagraph: 3,
        explanationDe:
          'In Abschnitt [3] wird beschrieben, dass das Gefühl, etwas zu verpassen, Unruhe und Schlafprobleme verursacht.',
        explanationAr:
          'تذكر الفقرة [3] أن الشعور بالخوف من فوات الأخبار يسبب قلقاً مستمراً وصعوبة في النوم.',
      },
      {
        number: 8,
        question: 'Welche Strategie empfehlen Experten gegen digitale Reizüberflutung?',
        options: {
          a: 'Ein vollständiger Verzicht auf Smartphones im Alltag.',
          b: 'Feste Zeiten für E-Mails und das Abschalten unwichtiger Hinweise.',
          c: 'Nachrichten ausschließlich abends im Fernsehen anzuschauen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Abschnitt [4] rät gegen radikalen Verzicht und empfiehlt stattdessen feste E-Mail-Zeiten und stummgeschaltete Mitteilungen.',
        explanationAr:
          'تنصح الفقرة [4] بإيقاف الإشعارات وتحديد أوقات ثابتة للبريد بدل المقاطعة الكاملة للتقنية.',
      },
      {
        number: 9,
        question: 'Wie reagieren fortschrittliche Unternehmen auf das Problem?',
        options: {
          a: 'Sie schaffen feste Ruhephasen ohne interne Chatnachrichten.',
          b: 'Sie verbieten private Handys auf dem gesamten Firmengelände.',
          c: 'Sie verlagern Besprechungen in die späten Abendstunden.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Laut Abschnitt [5] richten manche Betriebe Fokuszeiten ohne Chats und klare Grenzen nach Feierabend ein.',
        explanationAr:
          'وفقاً للفقرة [5] تعتمد بعض الشركات أوقات تركيز خالية من الرسائل الداخلية.',
      },
      {
        number: 10,
        question: 'Welches Ergebnis zeigt sich in Betrieben mit digitalen Ruhephasen?',
        options: {
          a: 'Kunden beschweren sich häufiger über langsamere Antworten.',
          b: 'Mitarbeitende machen weniger Fehler und arbeiten kreativer.',
          c: 'Die tägliche Arbeitszeit muss verlängert werden.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Abschnitt [5] fasst zusammen: Fehlerquoten sinken, Zufriedenheit steigt und kreative Ideen entstehen rascher.',
        explanationAr:
          'تلخص الفقرة [5] أن الأخطاء تقل وترتفع الإنتاجية الإبداعية والرضا الوظيفي.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l2-set-3',
    part: 'lesen-2',
    setNumber: 3,
    collectionLabel: COLLECTION,
    titleDe: 'Set 3 · Verpackungen im Supermarkt',
    titleAr: 'المجموعة 3 · التغليف في السوبرماركت والبيئة',
    themeTag: 'Umwelt & Handel',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Weniger Plastik, mehr Haltbarkeit? Der schwierige Kampf gegen Verpackungsmüll',
    articleSubtitle: 'Warum nicht jede Folie überflüssig ist – und weshalb Mehrwegsysteme noch Hürden überwinden müssen.',
    paragraphs: [
      'Jedes Jahr fallen in Deutschland pro Kopf über zweihundert Kilogramm Verpackungsabfälle an – ein Spitzenwert innerhalb Europas. Besonders beim wöchentlichen Lebensmitteleinkauf ärgern sich viele Kunden über doppelt eingeschweißtes Obst, dünne Kunststoffschalen und kaum noch lesbare Recyclinghinweise.',
      'Umweltverbände fordern seit Jahren striktere gesetzliche Vorgaben, doch Lebensmitteltechnologen weisen auf einen oft übersehenen Zielkonflikt hin. Eine hauchdünne Schutzfolie um eine Salatgurke verlängert deren Frische im Laden um mehr als eine Woche. Würde das Gemüse ohne Schutz schneller verderben, wäre der ökologische Schaden durch weggeworfene Lebensmittel größer als der Aufwand für die Folie.',
      'Einen vielversprechenden Ausweg bieten standardisierte Mehrwegbehälter für Frischetheken und Lieferdienste. Statt Einwegschalen erhalten Kunden gegen ein kleines Pfand stabile Boxen, die nach Gebrauch professionell gereinigt und hundertfach wiederverwendet werden. Allerdings lohnt sich das System ökologisch erst dann, wenn die Behälter tatsächlich regelmäßig zurückgebracht und nicht über weite Strecken leer transportiert werden.',
      'Auch neue Materialien aus Papierfasern, Stärke oder Gras sorgen für Aufsehen im Handel. Verbraucherschützer prüfen diese Alternativen jedoch kritisch: Werden Papierverpackungen innen mit einer dünnen Kunststoffschicht verklebt, damit kein Fett durchdringt, lassen sie sich in Sortieranlagen oft schlechter recyceln als sortenreiner Kunststoff.',
      'Am wirksamsten bleibt daher ein Zusammenspiel aus Politik, Industrie und Konsumenten. Klare Kennzeichnungen, finanzielle Anreize für recyclingfähiges Design und eigene Stoffbeutel oder Vorratsdosen beim Einkauf können die Müllberge Schritt für Schritt spürbar verkleinern.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welchen Zielkonflikt nennen Lebensmitteltechnologen bei Kunststofffolien?',
        options: {
          a: 'Ohne Verpackung lassen sich Preise im Supermarkt kaum noch auszeichnen.',
          b: 'Verderbende Lebensmittel belasten die Umwelt oft stärker als eine dünne Schutzfolie.',
          c: 'Kunden kaufen unverpacktes Gemüse grundsätzlich nur zu niedrigeren Preisen.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Abschnitt [2] erklärt, dass der Umweltschaden verdorbener Lebensmittel größer sein kann als der einer dünnen Schutzfolie.',
        explanationAr:
          'تشرح الفقرة [2] أن تلف الطعام قد يضر بالبيئة أكثر من غلاف بلاستيكي رقيق يطيل صلاحيته.',
      },
      {
        number: 7,
        question: 'Wovon hängt der ökologische Erfolg von Mehrwegboxen besonders ab?',
        options: {
          a: 'Von regelmäßiger Rückgabe und kurzen Transportwegen.',
          b: 'Von einem möglichst hohen Pfandbetrag pro Behälter.',
          c: 'Von der ausschließlichen Nutzung in großen Großstädten.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Abschnitt [3] betont, dass die Boxen konsequent zurückgegeben und nicht weit leer transportiert werden dürfen.',
        explanationAr:
          'تؤكد الفقرة [3] أن نجاح العلب القابلة لإعادة الاستخدام يعتمد على إرجاعها بانتظام وقصر مسافات النقل.',
      },
      {
        number: 8,
        question: 'Was kritisieren Verbraucherschützer an manchen Papier-Alternativen?',
        options: {
          a: 'Sie sind deutlich schwerer als herkömmliche Glasbehälter.',
          b: 'Sie reißen beim Transport im Einkaufswagen zu schnell.',
          c: 'Durch innere Kunststoffschichten sind sie oft schwer zu recyceln.',
        },
        solution: 'c',
        evidenceParagraph: 4,
        explanationDe:
          'Laut Abschnitt [4] erschweren Verbundmaterialien aus Papier und Kunststofffolie die Wiederverwertung in Sortieranlagen.',
        explanationAr:
          'وفقاً للفقرة [4] فإن الورق المغطى بطبقة بلاستيك داخلية يصعب إعادة تدويره في محطات الفرز.',
      },
      {
        number: 9,
        question: 'Wie steht Deutschland beim Verpackungsabfall im europäischen Vergleich da?',
        options: {
          a: 'Es liegt mit über 200 Kilogramm pro Person ganz weit vorne.',
          b: 'Es hat seinen Abfall bereits stärker gesenkt als alle Nachbarländer.',
          c: 'Es verwendet pro Kopf weniger Verpackungen als der EU-Durchschnitt.',
        },
        solution: 'a',
        evidenceParagraph: 1,
        explanationDe:
          'Abschnitt [1] bezeichnet die über 200 Kilogramm pro Kopf als einen Spitzenwert in Europa.',
        explanationAr:
          'تذكر الفقرة [1] أن أكثر من 200 كيلوغرام للفرد سنوياً يمثل أحد أعلى المعدلات في أوروبا.',
      },
      {
        number: 10,
        question: 'Was hält der Text am Ende für die beste Lösung?',
        options: {
          a: 'Ein sofortiges Verbot sämtlicher Kunststoffe im Lebensmittelhandel.',
          b: 'Gemeinsame Schritte von Gesetzgeber, Herstellern und Käufern.',
          c: 'Eine vollständige Umstellung auf Online-Lieferdienste.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Abschnitt [5] fordert das Zusammenwirken von Politik, Industrie und Konsumenten.',
        explanationAr:
          'تختم الفقرة [5] بأن الحل الأنجع هو تعاون السياسة والصناعة والمستهلكين معاً.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l2-set-4',
    part: 'lesen-2',
    setNumber: 4,
    collectionLabel: COLLECTION,
    titleDe: 'Set 4 · Arbeitslärm im Großraumbüro',
    titleAr: 'المجموعة 4 · ضوضاء العمل في المكاتب المفتوحة',
    themeTag: 'Arbeitswelt & Gesundheit',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Zwischen Teamgeist und Dauerlärm: Was das Großraumbüro wirklich leistet',
    articleSubtitle: 'Offene Arbeitsflächen sollen den Austausch fördern – doch viele Beschäftigte sehnen sich nach Stille.',
    paragraphs: [
      'Als Architekten vor Jahrzehnten begannen, Trennwände aus Verwaltungsgebäuden zu entfernen, verband sich damit ein großes Versprechen: Ohne geschlossene Türen sollten Hierarchien verschwinden, Informationen rascher fließen und Abteilungen enger zusammenwachsen. Hinzu kam ein handfester finanzieller Vorteil, denn offene Flächen lassen sich deutlich dichter bestuhlen.',
      'Eine groß angelegte Schweizer Arbeitsstudie zeichnet heute jedoch ein ernüchterndes Bild. Mehr als zwei Drittel der Befragten in offenen Bürolandschaften gaben an, durch Telefonate, Tastaturklappern und kurze Rückfragen der Kollegen regelmäßig aus der Konzentration gerissen zu werden. Interessanterweise sank durch die ständige akustische Nähe sogar der persönliche Austausch, weil viele Beschäftigte aus Selbstschutz zu Kopfhörern griffen.',
      'Dabei geht es nicht nur um gefühlte Genervtheit. Arbeitsmediziner messen bei dauerhafter Hintergrundunruhe erhöhte Stresswerte und raschere geistige Erschöpfung – besonders bei Aufgaben, die genaues Lesen, Rechnen oder Schreiben verlangen. Schon verständliche Gesprächsfetzen aus drei Metern Entfernung beanspruchen denselben Sprachbereich im Gehirn, den man für die eigene Textarbeit benötigt.',
      'Moderne Bürokonzepte verzichten deshalb zunehmend auf das starre Entweder-oder zwischen Einzelzelle und Riesensaal. Erfolgreiche Unternehmen gliedern ihre Etagen in klar getrennte Zonen: schallgedämmte Rückzugskabinen für Telefonate, ruhige Bibliotheksbereiche für konzentrierte Einzelarbeit sowie offene Besprechungsinseln für spontane Teamrunden.',
      'Gleichzeitig spielen transparente Teamregeln eine mindestens ebenso große Rolle wie teure Akustikdecken. Wenn alle genau wissen, dass geschlossene Kopfhörer oder eine kleine Tischkarte „Bitte nicht stören“ respektiert werden, kehrt spürbare Entspannung in den Arbeitsalltag zurück – ganz ohne teuren Umbau.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welches überraschende Ergebnis zeigte die Schweizer Studie zu Großraumbüros?',
        options: {
          a: 'Der direkte Austausch nahm oft ab, weil Mitarbeitende Kopfhörer aufsetzten.',
          b: 'Die Mehrheit der Angestellten fühlte sich durch Hintergrundgeräusche kaum gestört.',
          c: 'Teams erledigten komplexe Schreibaufgaben in offenen Räumen schneller.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'In Abschnitt [2] steht, dass der persönliche Austausch sogar sank, da sich viele mit Kopfhörern abschirmten.',
        explanationAr:
          'تذكر الفقرة [2] أن التواصل المباشر قلّ لأن الموظفين لجأوا لسماعات الرأس لحماية تركيزهم.',
      },
      {
        number: 7,
        question: 'Warum stören Gespräche von Kollegen besonders stark beim Schreiben?',
        options: {
          a: 'Weil sie meist deutlich lauter sind als Straßenlärm.',
          b: 'Weil verständliche Sprache dasselbe Gehirnareal beansprucht wie Textarbeit.',
          c: 'Weil man dadurch das Tastaturklappern nicht mehr hört.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Abschnitt [3] erklärt, dass verständliche Gesprächsfetzen den Sprachbereich im Gehirn blockieren, den man zum Lesen/Schreiben braucht.',
        explanationAr:
          'تشرح الفقرة [3] أن الكلام المفهوم يشغل نفس منطقة اللغة في الدماغ اللازمة للكتابة والقراءة.',
      },
      {
        number: 8,
        question: 'Welchen wirtschaftlichen Grund hatten Unternehmen ursprünglich für Großraumbüros?',
        options: {
          a: 'Die Heizkosten waren in großen Hallen niedriger.',
          b: 'Auf derselben Fläche ließen sich mehr Arbeitsplätze unterbringen.',
          c: 'Akustikdecken waren günstiger als gewöhnliche Türen.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Abschnitt [1] nennt als finanziellen Vorteil, dass offene Flächen dichter bestuhlt werden können.',
        explanationAr:
          'تذكر الفقرة [1] الميزة المالية المتمثلة في استيعاب عدد أكبر من الموظفين في نفس المساحة.',
      },
      {
        number: 9,
        question: 'Wie lösen moderne Bürokonzepte das Lärmproblem baulich?',
        options: {
          a: 'Durch die vollständige Rückkehr zu klassischen Einzelbüros.',
          b: 'Durch unterschiedliche Zonen für Ruhe, Telefonate und Teamarbeit.',
          c: 'Durch feste Homeoffice-Pflicht für alle Abteilungen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Abschnitt [4] beschreibt die Aufteilung in Schallkabinen, Ruhebereiche und offene Besprechungsinseln.',
        explanationAr:
          'توضح الفقرة [4] تقسيم المكتب إلى مناطق هادئة وكبائن معزولة للاتصالات ومناطق للاجتماعات.',
      },
      {
        number: 10,
        question: 'Was hilft laut dem letzten Abschnitt auch ohne bauliche Veränderungen?',
        options: {
          a: 'Klare Vereinbarungen im Team, wann man nicht gestört werden möchte.',
          b: 'Ein Verbot privater Gespräche während der gesamten Arbeitszeit.',
          c: 'Das tägliche Wechseln der Sitzplätze zwischen den Abteilungen.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Abschnitt [5] betont den Nutzen klarer Teamregeln wie respektierter „Bitte nicht stören“-Signale.',
        explanationAr:
          'تؤكد الفقرة [5] فعالية القواعد الواضحة داخل الفريق مثل احترام إشارات عدم الإزعاج.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l2-set-5',
    part: 'lesen-2',
    setNumber: 5,
    collectionLabel: COLLECTION,
    titleDe: 'Set 5 · Kaufentscheidungen im Handel',
    titleAr: 'المجموعة 5 · قرارات الشراء في المتاجر',
    themeTag: 'Wirtschaft & Alltag',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Die unsichtbare Regie im Supermarkt: Wie Raumgestaltung unseren Einkauf lenkt',
    articleSubtitle: 'Von der Regalhöhe bis zur Hintergrundmusik – nichts im modernen Handel ist dem Zufall überlassen.',
    paragraphs: [
      'Kaum betritt man einen großen Supermarkt, empfangen einen frische Backdüfte und leuchtend bunte Obstkisten. Diese Anordnung ist kein freundlicher Zufall, sondern das Ergebnis jahrzehntelanger Konsumforschung. Frische Produkte am Eingang vermitteln ein Gefühl von Qualität und Großzügigkeit, was die Kaufbereitschaft für den gesamten Rundgang steigert.',
      'Auch der Weg durch die Gänge folgt einer ausgeklügelten Dramaturgie. Grundnahrungsmittel wie Milch, Brot oder Mehl stehen fast immer ganz hinten im Markt, damit Kunden möglichst viele andere Regale passieren müssen. Auf Augenhöhe platzieren Händler bevorzugt margenstarke Markenartikel, während günstigere Eigenmarken meist ganz unten in der sogenannten Bückzone liegen.',
      'Selbst Tempo und Klang der Hintergrundmusik beeinflussen das Verhalten messbar. In Experimenten verweilten Käufer bei ruhigen, langsamen Melodien spürbar länger zwischen den Regalen und legten deutlich mehr Artikel in den Wagen als bei schnellen Rhythmen. Größere Einkaufswagen verstärken diesen Effekt zusätzlich, weil sie halb leer wirken, selbst wenn bereits zehn Produkte darin liegen.',
      'Im Online-Handel wirken zwar keine Düfte oder Regalhöhen, doch die psychologischen Prinzipien bleiben erstaunlich ähnlich. Hinweise wie „Nur noch zwei Stück auf Lager“ oder ablaufende Rabatt-Uhren erzeugen künstlichen Zeitdruck, der spontane Entscheidungen begünstigt, bevor man das Angebot nüchtern mit anderen Shops vergleichen kann.',
      'Verbraucherschützer betonen, dass niemand diesen Tricks hilflos ausgeliefert ist. Wer vor dem Einkauf eine konkrete Liste schreibt, satt in den Laden geht und bei Online-Bestellungen eine Nacht über größere Anschaffungen schläft, trifft nachweislich bewusstere und sparsamere Entscheidungen.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum stehen Obst und Backwaren meist direkt am Eingang eines Supermarkts?',
        options: {
          a: 'Weil sie dort leichter angeliefert und gekühlt werden können.',
          b: 'Weil Frische und Duft sofort eine positive Stimmung zum Einkaufen schaffen.',
          c: 'Weil Kunden sonst vergessen, gesunde Produkte mitzunehmen.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Abschnitt [1] erklärt, dass Frische am Eingang ein Gefühl von Qualität vermittelt und die allgemeine Kaufbereitschaft erhöht.',
        explanationAr:
          'توضح الفقرة [1] أن الروائح الطازجة والفواكه عند المدخل تخلق انطباعاً إيجابياً يرفع الرغبة في الشراء.',
      },
      {
        number: 7,
        question: 'Wo finden Kunden im Supermarkt typischerweise die günstigsten Produkte?',
        options: {
          a: 'Direkt auf Augenhöhe in der Mitte des Regals.',
          b: 'In unmittelbarer Nähe der Kassen.',
          c: 'In den untersten Regalfächern.',
        },
        solution: 'c',
        evidenceParagraph: 2,
        explanationDe:
          'Abschnitt [2] nennt die „Bückzone“ ganz unten als typischen Platz für günstigere Eigenmarken.',
        explanationAr:
          'تذكر الفقرة [2] أن المنتجات الأرخص توضع غالباً في الرفوف السفلية.',
      },
      {
        number: 8,
        question: 'Welchen Einfluss hat langsame Hintergrundmusik im Geschäft?',
        options: {
          a: 'Kunden bleiben länger im Markt und kaufen insgesamt mehr ein.',
          b: 'Kunden fühlen sich schneller müde und verlassen den Laden früher.',
          c: 'Sie lenkt vor allem von den Preisschildern an den Regalen ab.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Laut Abschnitt [3] verweilen Käufer bei ruhigen Melodien länger und legen mehr Waren in den Wagen.',
        explanationAr:
          'وفقاً للفقرة [3] فإن الموسيقى الهادئة تجعل المتسوقين يبقون وقتاً أطول ويشترون أكثر.',
      },
      {
        number: 9,
        question: 'Womit fördern Online-Shops spontane Käufe?',
        options: {
          a: 'Mit besonders langen Produktbeschreibungen.',
          b: 'Mit Hinweisen auf knappe Bestände und ablaufende Rabatte.',
          c: 'Mit kostenlosen Musik-Streams während der Bestellung.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Abschnitt [4] nennt künstlichen Zeitdruck durch knappe Bestandsanzeigen und Countdown-Rabatte.',
        explanationAr:
          'تذكر الفقرة [4] أن المتاجر الإلكترونية تستخدم ضغط الوقت مثل "لم يبقَ سوى قطعتين" والخصومات المؤقتة.',
      },
      {
        number: 10,
        question: 'Welchen Rat geben Verbraucherschützer für größere Online-Käufe?',
        options: {
          a: 'Ausschließlich bei bekannten Markenherstellern zu bestellen.',
          b: 'Die Entscheidung mindestens bis zum nächsten Tag zu überschlafen.',
          c: 'Immer nur mit einer Einkaufsliste im Geschäft vor Ort zu kaufen.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Abschnitt [5] rät dazu, bei größeren Online-Anschaffungen eine Nacht darüber zu schlafen.',
        explanationAr:
          'تنصح الفقرة [5] بالانتظار ليلة واحدة قبل إتمام المشتريات الكبيرة عبر الإنترنت.',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l2-set-6',
    part: 'lesen-2',
    setNumber: 6,
    collectionLabel: COLLECTION,
    titleDe: 'Set 6 · Junge Erwachsene & Finanzen',
    titleAr: 'المجموعة 6 · الشباب وإدارة الشؤون المالية',
    themeTag: 'Finanzen & Jugend',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    articleTitle: 'Bezahlen mit einem Klick: Warum Finanzbildung für Jugendliche immer wichtiger wird',
    articleSubtitle: 'Wenn Geld unsichtbar wird, verlieren selbst gut informierte junge Menschen leicht den Überblick.',
    paragraphs: [
      'Ein kurzer Tipp mit der Smartwatch an der Kasse, ein Abo für Musik, dazu noch ein spontaner Ratenkauf im Online-Shop: Für junge Erwachsene fühlt sich Bezahlen heute so mühelos an wie nie zuvor. Genau diese Leichtigkeit birgt jedoch eine ernsthafte Gefahr, wie Schuldnerberatungsstellen bundesweit warnen.',
      'Solange Kinder ihr Taschengeld in Münzen und Scheinen erhielten, spürten sie unmittelbar, wann der Geldbeutel leer war. Bei kontaktlosen Karten und „Jetzt kaufen, später zahlen“-Angeboten fehlt dieses haptische Warnsignal. Mehrere kleine Beträge summieren sich unbemerkt bis zum Monatsende zu einer belastenden Gesamtrechnung.',
      'Besonders kritisch bewerten Verbraucherschützer kurzfristige Kleinkredite für Mode oder Elektronik, die direkt im digitalen Warenkorb angeboten werden. Oft reicht ein einziger Klick ohne ausführliche Beratung. Werden anschließend Zahlungstermine übersehen, schnellen Mahngebühren und Verzugszinsen rasch in die Höhe.',
      'Um Jugendliche besser zu wappnen, fordern Pädagogen und Elternverbände ein praxisnahes Schulfach Wirtschaft und Alltagskompetenz. Statt abstrakter Theorien sollten Jugendliche dort lernen, wie ein Haushaltsplan funktioniert, welche Kosten bei der ersten eigenen Wohnung entstehen und wie man seriöse Verträge von versteckten Abo-Fallen unterscheidet.',
      'Einige Schulen sammeln damit bereits ermutigende Erfahrungen. In Projektwochen simulieren Neuntklässler ein eigenes Monatsbudget inklusive Miete, Strom und Freizeitausgaben. Viele Schülerinnen und Schüler zeigen sich überrascht, wie schnell feste Kosten den Spielraum schrumpfen lassen – und gehen danach deutlich überlegter mit ihrem eigenen Geld um.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welches Problem entsteht laut Text durch das bargeldlose Bezahlen?',
        options: {
          a: 'Banken verlangen für jede einzelne Kartenzahlung hohe Gebühren.',
          b: 'Es fehlt das direkte Gefühl dafür, wie viel Geld bereits ausgegeben wurde.',
          c: 'Jugendliche dürfen erst ab 21 Jahren ein eigenes Konto eröffnen.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Abschnitt [2] beschreibt, dass ohne Bargeld das direkte spürbare Warnsignal fehlt und sich kleine Beträge unbemerkt addieren.',
        explanationAr:
          'توضح الفقرة [2] أن الدفع غير النقدي يُفقد الشخص الإحساس المباشر بتناقص المال فتتراكم المبالغ دون انتباه.',
      },
      {
        number: 7,
        question: 'Was kritisieren Verbraucherschützer an „Jetzt kaufen, später zahlen“-Angeboten?',
        options: {
          a: 'Man muss dafür sehr lange Formulare in einer Bankfiliale ausfüllen.',
          b: 'Bei versäumten Fristen entstehen schnell hohe Mahn- und Zinskosten.',
          c: 'Sie gelten nur für besonders teure Reisen oder Fahrzeuge.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'In Abschnitt [3] wird gewarnt, dass verpasste Zahlungstermine rasch teure Mahngebühren und Verzugszinsen nach sich ziehen.',
        explanationAr:
          'تحذر الفقرة [3] من أن تفويت مواعيد السداد يؤدي بسرعة إلى رسوم تذكير وفوائد مرتفعة.',
      },
      {
        number: 8,
        question: 'Welche Inhalte wünschen sich Pädagogen im Unterricht zur Finanzbildung?',
        options: {
          a: 'Vor allem Geschichte des Bankwesens und Börsenmathematik.',
          b: 'Konkrete Alltagsthemen wie Haushaltsplan, Wohnkosten und Vertragsprüfung.',
          c: 'Die Entwicklung eigener Bezahl-Apps im Informatikunterricht.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Abschnitt [4] nennt Haushaltsplan, Kosten der ersten Wohnung und das Erkennen von Abo-Fallen als gewünschte Praxis-Inhalte.',
        explanationAr:
          'تذكر الفقرة [4] مواضيع عملية مثل ميزانية الأسرة، تكاليف السكن الأول، والتمييز بين العقود الموثوقة وفخاخ الاشتراك.',
      },
      {
        number: 9,
        question: 'Was erleben Jugendliche während der beschriebenen Schul-Projektwochen?',
        options: {
          a: 'Sie erkennen, wie stark feste Fixkosten ein Monatsbudget einschränken.',
          b: 'Sie verdienen in lokalen Unternehmen ihr erstes eigenes Gehalt.',
          c: 'Sie dürfen eine Woche lang ausschließlich mit Münzen bezahlen.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Abschnitt [5] schildert, dass Neuntklässler ein Monatsbudget simulieren und überrascht sind, wie viel Miete und Nebenkosten verschlingen.',
        explanationAr:
          'تشير الفقرة [5] إلى أن الطلاب يتفاجؤون بمدى تأثير التكاليف الثابتة كالإيجار والكهرباء على الميزانية الشهرية.',
      },
      {
        number: 10,
        question: 'Welcher langfristige Effekt zeigt sich nach den Budget-Simulationen?',
        options: {
          a: 'Jugendliche verzichten künftig komplett auf Online-Bestellungen.',
          b: 'Sie verwalten ihr eigenes Geld spürbar bewusster.',
          c: 'Sie beantragen deutlich häufiger ein höheres Taschengeld.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Am Ende von Abschnitt [5] heißt es, dass die Schüler danach deutlich überlegter mit ihrem eigenen Geld umgehen.',
        explanationAr:
          'في نهاية الفقرة [5] يتصرف الطلاب بعد التجربة بوعي وتدبير أكبر مع أموالهم.',
      },
    ],
  },
];

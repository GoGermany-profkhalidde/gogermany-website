import type { GesamtausgabeExamModule } from './lehrbuchGesamtausgabeTypes';

/**
 * 6 vollständige Prüfungstraining-Module (A1–C2) für telc, Goethe-Zertifikat & ÖSD
 * mit Lesen, Sprachbausteine, Schreiben & Sprech-Impulsen inkl. exakter Zeitvorgabe.
 */
export const GESAMTAUSGABE_EXAM_MODULES: GesamtausgabeExamModule[] = [
  {
    level: 'A1',
    bandNumber: 1,
    title: 'A1 Prüfungstraining · Start Deutsch 1 / telc Deutsch A1 / ÖSD ZA1',
    subtitleDe: 'Komplettes Modul mit Zeitvorgaben für Lesen, Sprachbausteine, Schreiben (Formular & Kurznachricht) und Sprechen.',
    subtitleAr: 'وحدة تدريب كاملة لمستوى A1 مع التوقيت الرسمي للقراءة والقواعد والكتابة والتحدث.',
    providers: ['telc', 'goethe', 'oesd'],
    examFormatsLabel: 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1',
    totalDurationMinutes: 65,
    maxPoints: 60,
    lesen: {
      durationMinutes: 20,
      title: 'Lesen · Kurznachrichten & Aushänge (20 Min.)',
      instructionDe: 'Lesen Sie die Mitteilung der Sprachschule und entscheiden Sie: Richtig oder Falsch?',
      instructionAr: 'اقرأ إعلان مدرسة اللغة وحدد: صحيح أم خطأ؟',
      readingPassage:
        'Liebe Kursteilnehmerinnen und Kursteilnehmer, unser A1-Abendkurs findet am Montag und Mittwoch von 19:00 bis 20:30 Uhr online statt. Am Freitag gibt es keinen Unterricht, weil Feiertag ist. Neue Bücher bekommen Sie ab Dienstag im Sekretariat (Raum 12, 9–14 Uhr). Ihr Prof. Khalid.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Der A1-Kurs findet zweimal pro Woche am Abend statt.',
          options: ['Richtig', 'Falsch'],
          shortAnswer: 'Richtig',
          grammarRuleOneSentence: 'Montag und Mittwoch von 19:00 bis 20:30 Uhr sind zwei Abendtermine pro Woche.',
          commonMistake: 'Den Feiertag am Freitag als regulären dritten Termin zählen.',
        },
        {
          num: 'L2',
          prompt: 'Am Freitag hat die Gruppe normalen Online-Unterricht.',
          options: ['Richtig', 'Falsch'],
          shortAnswer: 'Falsch',
          grammarRuleOneSentence: 'Im Text steht ausdrücklich „Am Freitag gibt es keinen Unterricht, weil Feiertag ist“.',
          commonMistake: 'Die Verneinung „keinen“ beim schnellen Lesen übersehen.',
        },
        {
          num: 'L3',
          prompt: 'Man kann die neuen Lehrbücher am Dienstagvormittag im Sekretariat abholen.',
          options: ['Richtig', 'Falsch'],
          shortAnswer: 'Richtig',
          grammarRuleOneSentence: 'Die Öffnungszeit „ab Dienstag, 9–14 Uhr“ umfasst den Dienstagvormittag.',
          commonMistake: 'Uhrzeiten 9–14 Uhr mit Nachmittag verwechseln.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 15,
      title: 'Sprachbausteine · Grammatik & Wortschatz (15 Min.)',
      instructionDe: 'Wählen Sie das grammatisch richtige Wort für jede Lücke.',
      instructionAr: 'اختر الكلمة الصحيحة نحوياً لكل فراغ.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Guten Tag! ______ kommen Sie? – Ich komme aus Fès.',
          options: ['A) Wo', 'B) Woher', 'C) Wohin'],
          shortAnswer: 'B) Woher',
          grammarRuleOneSentence: 'Nach dem Herkunftsland oder der Heimatstadt fragt man immer mit „Woher“.',
          commonMistake: '„Wo kommen Sie?“ statt „Woher kommen Sie?“.',
        },
        {
          num: 'S2',
          prompt: 'Meine Wohnung ist modern, aber sie hat ______ Balkon.',
          options: ['A) nicht', 'B) kein', 'C) keinen'],
          shortAnswer: 'C) keinen',
          grammarRuleOneSentence: '„haben“ verlangt Akkusativ; bei maskulinem „der Balkon“ lautet die Negation „keinen“.',
          commonMistake: '„kein Balkon“ ohne Akkusativ-Endung „-en“.',
        },
        {
          num: 'S3',
          prompt: '______ Montag beginnt unser Kurs ______ 19 Uhr.',
          options: ['A) Am / um', 'B) Um / am', 'C) In / um'],
          shortAnswer: 'A) Am / um',
          grammarRuleOneSentence: 'Vor Wochentagen steht „am“, vor Uhrzeiten immer „um“.',
          commonMistake: '„in Montag“ durch Übersetzung aus dem Arabischen/Französischen.',
        },
      ],
    },
    schreiben: {
      durationMinutes: 15,
      title: 'Schreiben · Formular & Kurze E-Mail (15 Min.)',
      taskDe:
        'Schreiben Sie eine kurze E-Mail (ca. 30 Wörter) an die Sprachschule GoGermany: 1. Sie möchten den A1-Kurs besuchen. 2. Fragen Sie nach den Terminen. 3. Fragen Sie nach dem Preis.',
      taskAr:
        'اكتب بريداً قصيراً (حوالي 30 كلمة) لمدرسة GoGermany: 1. تريد التسجيل في دورة A1. 2. اسأل عن المواعيد. 3. اسأل عن الثمن.',
      checklist: ['Anrede („Sehr geehrte Damen und Herren,“)', 'Alle 3 Inhaltspunkte klar beantworten', 'Grußformel + Vor- und Nachname'],
      modelOutlineDe: 'Anrede → Interesse am A1-Kurs → Frage nach Wochentagen/Uhrzeiten → Frage nach Kursgebühr → Gruß.',
    },
    sprechen: {
      durationMinutes: 15,
      title: 'Sprechen · Vorstellung & Wortkarten (15 Min.)',
      impulses: [
        {
          part: 'Teil 1 · Sich vorstellen',
          promptDe: 'Name, Alter, Land/Stadt, Wohnort, Sprachen, Beruf/Hobby + Nachname buchstabieren.',
          promptAr: 'الاسم، العمر، البلد/المدينة، السكن، اللغات، المهنة/الهواية + تهجئة الاسم العائلي.',
          redemittel: ['Ich heiße …', 'Ich komme aus … und wohne in …', 'Ich buchstabiere meinen Nachnamen: …'],
        },
        {
          part: 'Teil 2 · Fragen & Antworten (Alltag im Kurs)',
          promptDe: 'Karten-Stichwörter: „Wochentag“, „Wohnung“, „Uhrzeit“. Stellen Sie Ihrem Partner je eine Frage.',
          promptAr: 'كلمات مفتاحية: «يوم الأسبوع»، «الشقة»، «الوقت». اطرح على شريكك سؤالاً لكل كلمة.',
          redemittel: ['Wann hast du …?', 'Wo wohnst du?', 'Wie viele Zimmer hat deine Wohnung?'],
        },
      ],
    },
  },

  {
    level: 'A2',
    bandNumber: 2,
    title: 'A2 Prüfungstraining · Goethe-Zertifikat A2 / telc Deutsch A2 / ÖSD ZA2',
    subtitleDe: 'Alltag, Gesundheit, Einkaufen & Ausbildung: Lesen, Sprachbausteine, Mitteilung/E-Mail & Rollenspiel.',
    subtitleAr: 'وحدة تدريب A2: القراءة والقواعد وكتابة الرسائل ولعب الأدوار مع التوقيت الرسمي.',
    providers: ['telc', 'goethe', 'oesd'],
    examFormatsLabel: 'telc Deutsch A2 · Goethe-Zertifikat A2 · ÖSD ZA2',
    totalDurationMinutes: 75,
    maxPoints: 60,
    lesen: {
      durationMinutes: 20,
      title: 'Lesen · Praktikumsanzeige & Arztpraxis-Info (20 Min.)',
      instructionDe: 'Lesen Sie die Anzeige und beantworten Sie die Fragen.',
      instructionAr: 'اقرأ الإعلان وأجب عن الأسئلة.',
      readingPassage:
        'Praxis Dr. Lindner (Kölner Str. 44): Sprechstunde Mo–Fr 8:00–12:30 Uhr, Mo & Do zusätzlich 15:00–18:00 Uhr. Bei akutem Fieber kommen Sie bitte ohne Termin bis 9:30 Uhr. Bringen Sie unbedingt Ihre Versichertenkarte mit. Rezepte können telefonisch vorbestellt werden.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Wann ist die Praxis am Nachmittag geöffnet?',
          options: ['A) Jeden Werktag', 'B) Montags und donnerstags', 'C) Nur freitags'],
          shortAnswer: 'B) Montags und donnerstags',
          grammarRuleOneSentence: 'Laut Hinweis gilt die Nachmittagssprechstunde (15–18 Uhr) ausdrücklich nur „Mo & Do“.',
          commonMistake: 'Die allgemeine Angabe „Mo–Fr“ auf den Nachmittag übertragen.',
        },
        {
          num: 'L2',
          prompt: 'Patienten mit akutem Fieber brauchen vor 9:30 Uhr keinen Termin.',
          options: ['Richtig', 'Falsch'],
          shortAnswer: 'Richtig',
          grammarRuleOneSentence: '„ohne Termin bis 9:30 Uhr“ entspricht genau „brauchen keinen Termin“.',
          commonMistake: '„ohne Termin“ übersehen.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 15,
      title: 'Sprachbausteine · Wechselpräpositionen, Perfekt & weil/dass (15 Min.)',
      instructionDe: 'Wählen Sie die richtige Form.',
      instructionAr: 'اختر الصيغة الصحيحة.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Ich habe das Praktikum gemacht, ______ ich später eine Ausbildung beginnen möchte.',
          options: ['A) deshalb', 'B) weil', 'C) aber'],
          shortAnswer: 'B) weil',
          grammarRuleOneSentence: 'Nur „weil“ leitet einen begründenden Nebensatz mit dem Verb („möchte“) am Ende ein.',
          commonMistake: '„deshalb“ wählen, obwohl das Verb am Ende steht.',
        },
        {
          num: 'S2',
          prompt: 'Gestern ______ ich wegen starker Kopfschmerzen zu Hause bleiben.',
          options: ['A) musste', 'B) müsste', 'C) muss'],
          shortAnswer: 'A) musste',
          grammarRuleOneSentence: 'Das Signalwort „Gestern“ verlangt Präteritum Indikativ ohne Umlaut („musste“).',
          commonMistake: '„müsste“ (Konjunktiv II) für die Vergangenheit nutzen.',
        },
      ],
    },
    schreiben: {
      durationMinutes: 25,
      title: 'Schreiben · Mitteilung & Praktikums-E-Mail (25 Min.)',
      taskDe:
        'Schreiben Sie eine E-Mail (50–60 Wörter) an eine Firma für ein Praktikum: 1. Warum schreiben Sie? (weil) 2. Was haben Sie bisher gelernt? (Perfekt) 3. Fragen Sie nach einem Termin für ein Gespräch.',
      taskAr:
        'اكتب بريداً إلكترونياً (50–60 كلمة) لشركة من أجل تدريب: 1. سبب المراسلة (weil). 2. ماذا تعلمت سابقاً (Perfekt). 3. اطلب موعداً للمقابلة.',
      checklist: ['Passender Betreff & formelle Anrede', 'Perfekt mit haben/sein korrekt', '„weil“-Nebensatz mit Verb am Ende'],
      modelOutlineDe: 'Betreff: Anfrage Praktikum → Anrede → Grund mit „weil“ → bisherige Erfahrungen im Perfekt → Terminbitte → Gruß.',
    },
    sprechen: {
      durationMinutes: 15,
      title: 'Sprechen · Arzt-Rollenspiel & Gemeinsam planen (15 Min.)',
      impulses: [
        {
          part: 'Teil 1 · Rollenspiel Arzt / Apotheke',
          promptDe: 'Sie haben Fieber und Halsschmerzen. Beschreiben Sie Ihre Symptome und fragen Sie nach Einnahme und Krankschreibung.',
          promptAr: 'لديك حمى وألم حلق. صف أعراضك واسأل عن الدواء والشهادة المرضية.',
          redemittel: ['Seit gestern habe ich …', 'Ich konnte nicht …', 'Wie oft soll ich die Tabletten nehmen?'],
        },
        {
          part: 'Teil 2 · Preisvergleich & Einkauf',
          promptDe: 'Vergleichen Sie zwei Kursbücher oder Laptops mit dem Komparativ und einigen Sie sich auf eine Option.',
          promptAr: 'قارن بين خيارين بصيغة المقارنة واتفق مع شريكك على خيار واحد.',
          redemittel: ['Dieses Modell ist günstiger als …', 'Welches findest du besser?'],
        },
      ],
    },
  },

  {
    level: 'B1',
    bandNumber: 3,
    title: 'B1 Prüfungstraining · telc Deutsch B1 (Spezial) / Goethe B1 / ÖSD ZB1',
    subtitleDe: 'Beruf, Medien & Umwelt: Leseverstehen, Sprachbausteine (Genitiv, Passiv, Konj. II), E-Mail & Planung.',
    subtitleAr: 'وحدة تدريب B1 الكاملة: القراءة، القواعد، البريد الرسمي، والعرض والنقاش مع التوقيت الرسمي.',
    providers: ['telc', 'goethe', 'oesd'],
    examFormatsLabel: 'telc Deutsch B1 · Goethe-Zertifikat B1 · ÖSD ZB1',
    totalDurationMinutes: 115,
    maxPoints: 100,
    lesen: {
      durationMinutes: 35,
      title: 'Lesen · Sachtext Mobilität & Arbeitskultur (35 Min.)',
      instructionDe: 'Lesen Sie den Auszug und lösen Sie die Detailfragen.',
      instructionAr: 'اقرأ المقتطف وأجب عن الأسئلة التفصيلية.',
      readingPassage:
        'Immer mehr mittelständische Betriebe in Deutschland bieten ihren Beschäftigten ein vergünstigtes ÖPNV-Ticket an. Obwohl die Kosten zunächst hoch erscheinen, sinkt dadurch die Parkplatznot deutlich; außerdem steigt die Zufriedenheit im Team. Bewerber achten während des Vorstellungsgesprächs zunehmend darauf, ob nachhaltige Mobilität gefördert wird.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Welchen Vorteil haben Unternehmen laut Text durch das ÖPNV-Ticket?',
          options: ['A) Höhere Gehälter', 'B) Weniger Parkplatzprobleme und zufriedenere Teams', 'C) Kürzere Arbeitszeiten'],
          shortAnswer: 'B) Weniger Parkplatzprobleme und zufriedenere Teams',
          grammarRuleOneSentence: 'Im Text werden exakt „sinkt die Parkplatznot“ und „steigt die Zufriedenheit“ als Vorteile genannt.',
          commonMistake: 'Eigene Vermutungen statt direkter Textbelege ankreuzen.',
        },
        {
          num: 'L2',
          prompt: 'Für Bewerber spielt nachhaltige Mobilität bei der Jobwahl keine Rolle.',
          options: ['Richtig', 'Falsch'],
          shortAnswer: 'Falsch',
          grammarRuleOneSentence: 'Der letzte Satz betont ausdrücklich, dass Bewerber „zunehmend darauf achten“.',
          commonMistake: 'Das Adverb „zunehmend“ (immer mehr) falsch deuten.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 20,
      title: 'Sprachbausteine · Genitiv, Passiv, Relativsatz & Satzadverbien (20 Min.)',
      instructionDe: 'Wählen Sie die grammatisch einzige richtige Option.',
      instructionAr: 'اختر الخيار النحوي الوحيد الصحيح.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Die Züge waren voll; ______ erreichten alle Teilnehmer den Kurs pünktlich.',
          options: ['A) obwohl', 'B) trotzdem', 'C) deshalb'],
          shortAnswer: 'B) trotzdem',
          grammarRuleOneSentence: 'Es liegt ein Gegensatz mit sofortiger Verb-Inversion („erreichten alle“) vor → „trotzdem“.',
          commonMistake: '„obwohl“ wählen, obwohl das Verb auf Position 2 steht.',
        },
        {
          num: 'S2',
          prompt: 'Alle eingereichten Unterlagen ______ innerhalb einer Woche sorgfältig ______.',
          options: ['A) werden / geprüft', 'B) wird / geprüft', 'C) werden / prüfen'],
          shortAnswer: 'A) werden / geprüft',
          grammarRuleOneSentence: 'Das Plural-Subjekt verlangt im Vorgangspassiv Präsens „werden“ + Partizip II („geprüft“).',
          commonMistake: 'Infinitiv „prüfen“ (Futur) statt Partizip II „geprüft“ (Passiv).',
        },
      ],
    },
    schreiben: {
      durationMinutes: 30,
      title: 'Schreiben · Formelle Bewerbungs- oder Meinungs-E-Mail (30 Min.)',
      taskDe:
        'telc B1 Schreiben (ca. 120 Wörter): Reagieren Sie auf eine Einladung zu einem digitalen Info-Abend über Ausbildung & Beruf. Schreiben Sie zu 4 Punkten: Interesse zeigen, Fragen zum Ablauf (indirekte Frage), eigene Erfahrung, Bitte um Bestätigung.',
      taskAr:
        'كتابة telc B1 (حوالي 120 كلمة): ردّ على دعوة أمسية تعريفية حول التكوين المهني والعمل مع تغطية 4 نقاط وتوظيف سؤال غير مباشر.',
      checklist: ['Alle 4 Leitpunkte in logischer Reihenfolge', 'Mindestens 1 indirekte Frage („ob / wann“)', '1 Satzadverb (deshalb/trotzdem) korrekt mit Inversion'],
      modelOutlineDe: 'Betreff → Formelle Anrede → Dank & Interesse → Indirekte Frage zum Programm → Kurze Berufserfahrung → Schlussformel.',
    },
    sprechen: {
      durationMinutes: 30,
      title: 'Sprechen · Meinung, Kurzvortrag & Gemeinsame Planung (30 Min.)',
      impulses: [
        {
          part: 'Teil 2 · Über ein Thema sprechen',
          promptDe: 'Thema: „Lernen mit digitalen Medien — Erfahrungen, Vor- und Nachteile, eigene Meinung“.',
          promptAr: 'موضوع: التعلم بالوسائط الرقمية — التجارب، الإيجابيات والسلبيات، والرأي الشخصي.',
          redemittel: ['Meiner Erfahrung nach …', 'Ein großer Vorteil besteht darin, dass …', 'Trotzdem sollte man beachten, dass …'],
        },
        {
          part: 'Teil 3 · Gemeinsam etwas planen',
          promptDe: 'Planen Sie einen internationalen Bewerbungstag an Ihrer Sprachschule (Termin, Workshops, Gäste, Verpflegung).',
          promptAr: 'خططا معاً ليوم تعريفي حول الترشح للعمل في مدرسة اللغة (الموعد، الورشات، الضيوف، الضيافة).',
          redemittel: ['Wir könnten am Samstag …', 'Wäre es nicht sinnvoll, wenn …?', 'Einverstanden, dann übernehmen wir …'],
        },
      ],
    },
  },

  {
    level: 'B2',
    bandNumber: 4,
    title: 'B2 Prüfungstraining · telc B2 MASTERCLASS / Goethe B2 / ÖSD ZB2',
    subtitleDe: 'Wissenschaft, Wirtschaft & Debatte: Leseverstehen, Sprachbausteine (FVG, Passiv+Modalverb, Konj. II Verg.), Beschwerde & Vortrag.',
    subtitleAr: 'وحدة تدريب B2 MASTERCLASS: القراءة، القواعد المتقدمة، الشكوى الرسمية، والعرض والمناظرة.',
    providers: ['telc', 'goethe', 'oesd'],
    examFormatsLabel: 'B2 telc MASTERCLASS · Goethe-Zertifikat B2 · ÖSD ZB2',
    totalDurationMinutes: 140,
    maxPoints: 100,
    lesen: {
      durationMinutes: 45,
      title: 'Lesen · Wissenschaft & Wirtschaftstext (45 Min.)',
      instructionDe: 'Erschließen Sie die Kernaussagen des folgenden B2-Fachtextes.',
      instructionAr: 'استخرج الأفكار الأساسية من هذا النص التخصصي بمستوى B2.',
      readingPassage:
        'Eine von mehreren europäischen Instituten durchgeführte Langzeituntersuchung stellt den Zusammenhang zwischen flexiblen Arbeitszeitmodellen und sinkenden Krankheitsausfällen eindrucksvoll unter Beweis. Obgleich die Einführung hybrider Abläufe anfangs zusätzlichen Koordinationsaufwand erfordert, profitieren Betriebe langfristig von einer deutlich höheren Mitarbeiterbindung.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Welche Aussage gibt den Textinhalt präzise wieder?',
          options: [
            'A) Hybride Modelle verursachen dauerhaft nur Kosten.',
            'B) Trotz anfänglichen Aufwands stärken flexible Arbeitszeiten langfristig Gesundheit und Bindung.',
            'C) Europäische Institute lehnen flexible Arbeitszeiten ab.',
          ],
          shortAnswer: 'B) Trotz anfänglichen Aufwands stärken flexible Arbeitszeiten langfristig Gesundheit und Bindung.',
          grammarRuleOneSentence: '„Obgleich … erfordert, profitieren Betriebe langfristig“ drückt genau diesen konzessiven Vorteil aus.',
          commonMistake: 'Den anfänglichen Aufwand als Gesamtfazit des Textes missverstehen.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 25,
      title: 'Sprachbausteine · FVG, Nominalisierung & Passiv mit Modalverb (25 Min.)',
      instructionDe: 'Wählen Sie die stilistisch und grammatisch korrekte Lösung.',
      instructionAr: 'اختر الحل الصحيح نحوياً وأسلوبياً.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Die vertraglichen Mängel ______ bis spätestens Ende des Monats ______ ______.',
          options: ['A) müssen / behoben werden', 'B) müssen / werden behoben', 'C) sollen / beheben werden'],
          shortAnswer: 'A) müssen / behoben werden',
          grammarRuleOneSentence: 'Im Passiv mit Modalverb steht „Partizip II + werden“ am Satzende.',
          commonMistake: '„werden behoben“ — falsche Endstellung.',
        },
        {
          num: 'S2',
          prompt: 'Die Leitung erklärt die neue Regelung genau, ______ alle Abteilungen sie einheitlich anwenden.',
          options: ['A) um', 'B) damit', 'C) obgleich'],
          shortAnswer: 'B) damit',
          grammarRuleOneSentence: 'Wegen des Subjektwechsels (Die Leitung → alle Abteilungen) ist „damit“ zwingend.',
          commonMistake: '„um … zu“ trotz Subjektwechsel verwenden.',
        },
      ],
    },
    schreiben: {
      durationMinutes: 30,
      title: 'Schreiben · Formelle Beschwerde oder Informationsanfrage (30 Min.)',
      taskDe:
        'telc B2 Schreiben (160–180 Wörter): Sie haben ein Online-Prüfungsseminar gebucht, doch wichtige Übungsmaterialien fehlten und zwei Live-Termine fielen ersatzlos aus. Schreiben Sie eine sachliche Beschwerde mit konkreter Forderung und Frist.',
      taskAr:
        'كتابة telc B2 (160–180 كلمة): سجّلت في دورة تحضيرية لكن مواد أساسية كانت ناقصة وأُلغيت حصتان. اكتب شكوى موضوعية بمطلب محدد ومهلة.',
      checklist: ['Formeller Briefkopf / Betreff', 'Alle 4 Leitpunkte', 'Funktionsverbgefüge & Passiv mit Modalverb', 'Sachliche Fristsetzung'],
      modelOutlineDe: 'Betreff → Anlass der Beschwerde → Konkrete Mängel → Erwartung (Ersatz / Erstattung) mit Frist → Formeller Gruß.',
    },
    sprechen: {
      durationMinutes: 40,
      title: 'Sprechen · B2 telc MASTERCLASS (Vortrag, Diskussion & Problemlösung) (40 Min.)',
      impulses: [
        {
          part: 'Teil 1 · Kurzvortrag (90 Sek.) & Rückfragen',
          promptDe: 'Präsentieren Sie ein Projekt, eine Ausbildungserfahrung oder ein aktuelles Thema (z. B. Gesundheit am Arbeitsplatz) und beantworten Sie 2 Rückfragen.',
          promptAr: 'قدّم عرضاً (90 ثانية) حول مشروع أو تجربة مهنية وأجب عن سؤالين.',
          redemittel: ['In meinem Kurzvortrag möchte ich … beleuchten.', 'Obgleich …, überwiegt meines Erachtens …'],
        },
        {
          part: 'Teil 2 & 3 · Kontroverse Diskussion & Problemlösung',
          promptDe: 'Diskutieren Sie „Pflichtpraktikum vor jedem Studium?“ und planen Sie anschließend einen kostenlosen Infotag für Auszubildende.',
          promptAr: 'ناقش «هل ينبغي فرض تدريب ميداني قبل الجامعة؟» ثم خطط ليوم إعلامي للمتدربين.',
          redemittel: ['Einerseits stimme ich dir zu, andererseits …', 'Damit alle profitieren, schlage ich vor, …'],
        },
      ],
    },
  },

  {
    level: 'C1',
    bandNumber: 5,
    title: 'C1 Prüfungstraining · telc Deutsch C1 Hochschule / Goethe C1 / ÖSD ZC1',
    subtitleDe: 'Forschung, Recht & Gesellschaft: Akademisches Lesen, Sprachbausteine (Konj. I, Stilregister), Stellungnahme & Referat.',
    subtitleAr: 'وحدة تدريب C1 Hochschule: القراءة الأكاديمية، القواعد المتقدمة، المقال العلمي، والعرض الجامعي.',
    providers: ['telc', 'goethe', 'oesd'],
    examFormatsLabel: 'telc Deutsch C1 Hochschule · Goethe-Zertifikat C1 · ÖSD ZC1',
    totalDurationMinutes: 165,
    maxPoints: 100,
    lesen: {
      durationMinutes: 50,
      title: 'Lesen · Akademischer Fachtext & Textrekonstruktion (50 Min.)',
      instructionDe: 'Analysieren Sie die Position des Autors im folgenden Forschungsauszug.',
      instructionAr: 'حلّل موقف الكاتب في هذا المقتطف البحثي.',
      readingPassage:
        'Entgegen einer verbreiteten Befürchtung belegen neuere bildungsökonomische Studien, dass digitale Lehrmaterialien die Lesekompetenz nicht pauschal mindern. Entscheidend sei vielmehr, inwieweit Lernende zur kritischen Quellenprüfung angeleitet würden. Wer lediglich Textbausteine konsumiere, dem fehle langfristig die Fähigkeit zur eigenständigen Synthese.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Wovon hängt der Lernerfolg digitaler Materialien laut Studien ab?',
          options: [
            'A) Vom vollständigen Verzicht auf gedruckte Bücher',
            'B) Von der gezielten Anleitung zur kritischen Quellenprüfung',
            'C) Von der Länge der Textbausteine',
          ],
          shortAnswer: 'B) Von der gezielten Anleitung zur kritischen Quellenprüfung',
          grammarRuleOneSentence: 'Der Satz „Entscheidend sei vielmehr, inwieweit Lernende zur kritischen Quellenprüfung angeleitet würden“ nennt dies explizit.',
          commonMistake: 'Den einleitenden Kontrast („Entgegen einer verbreiteten Befürchtung“) als Aussage des Autors lesen.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 25,
      title: 'Sprachbausteine · Konjunktiv I, Verallgemeinernde Relativsätze & FVG (25 Min.)',
      instructionDe: 'Wählen Sie die normgerechte C1-Form.',
      instructionAr: 'اختر الصيغة الأكاديمية الصحيحة لمستوى C1.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Die Gutachter führen aus, die bisherigen Maßnahmen ______ (haben) der demografischen Entwicklung nicht ausreichend Rechnung getragen.',
          options: ['A) haben', 'B) hätten', 'C) seien'],
          shortAnswer: 'B) hätten',
          grammarRuleOneSentence: 'In der indirekten Rede im Plural ersetzt Konjunktiv II („hätten“) die mit dem Indikativ identische Form „haben“.',
          commonMistake: 'Indikativ „haben“ in akademischer Wiedergabe stehen lassen.',
        },
        {
          num: 'S2',
          prompt: '______ ein öffentliches Amt übernimmt, ______ obliegt besondere Transparenz.',
          options: ['A) Wer / dem', 'B) Wer / der', 'C) Was / dem'],
          shortAnswer: 'A) Wer / dem',
          grammarRuleOneSentence: '„obliegen“ regiert den Dativ, sodass nach dem Subjektsatz mit „Wer“ das Korrelat „dem“ Pflicht ist.',
          commonMistake: '„der“ (Nominativ) statt „dem“ (Dativ).',
        },
      ],
    },
    schreiben: {
      durationMinutes: 70,
      title: 'Schreiben · Wissenschaftliche Stellungnahme (70 Min.)',
      taskDe:
        'telc C1 Hochschule (ca. 300 Wörter): „Sollten Hochschulen KI-Werkzeuge in Hausarbeiten offiziell zulassen, sofern die Nutzung transparent dokumentiert wird?“ Beziehen Sie Stellung unter Einbezug fremder Positionen im Konjunktiv I.',
      taskAr:
        'مقال جامعي C1 (حوالي 300 كلمة): هل ينبغي للجامعات السماح رسمياً بأدوات الذكاء الاصطناعي بشرط التوثيق الشفاف؟ دافع عن موقفك مع عرض الآراء الأخرى بصيغة Konjunktiv I.',
      checklist: ['Einleitung mit Problemaufriss', 'Wiedergabe von Pro/Contra im Konjunktiv I', 'Akademische Funktionsverbgefüge', 'Synthese & begründetes Fazit'],
      modelOutlineDe: 'Problemaufriss → Referat der Kontroverse (Konj. I) → Abwägung mit FVG → Differenzierte eigene Position → Ausblick.',
    },
    sprechen: {
      durationMinutes: 20,
      title: 'Sprechen · Akademisches Kurzreferat & Diskussion (20 Min.)',
      impulses: [
        {
          part: 'Teil 1 · Kurzreferat (3 Min.)',
          promptDe: 'Präsentieren Sie das Thema „Mehrsprachigkeit an Hochschulen: Bereicherung oder Hürde?“ strukturiert und sachlich.',
          promptAr: 'قدّم عرضاً أكاديمياً (3 دقائق) حول التعدد اللغوي في الجامعات.',
          redemittel: ['Aus wissenschaftlicher Sicht lässt sich festhalten, dass …', 'Kritiker wenden indes ein, … sei …'],
        },
        {
          part: 'Teil 2 · Diskussion & Zusammenfassung',
          promptDe: 'Diskutieren Sie mit Ihrem Partner die politische Machbarkeit von Pflicht-Sprachkursen im Studium.',
          promptAr: 'ناقش مع شريكك إمكانية تطبيق دورات لغوية إلزامية في الجامعة.',
          redemittel: ['Dem möchte ich entgegenhalten, dass …', 'Wer Chancengleichheit anstrebt, dem muss daran gelegen sein, …'],
        },
      ],
    },
  },

  {
    level: 'C2',
    bandNumber: 6,
    title: 'C2 Prüfungstraining · Goethe-Zertifikat C2: GDS / ÖSD ZC2',
    subtitleDe: 'Rhetorik, Literatur & Fachkultur: Nuanciertes Lesen, Stilistische Präzision, Essay/Kommentar & Kontroverse Debatte.',
    subtitleAr: 'وحدة تدريب C2 الكاملة: القراءة التحليلية، الدقة الأسلوبية، المقال الأدبي/النقدي، والمناظرة الحرة.',
    providers: ['goethe', 'oesd', 'telc'],
    examFormatsLabel: 'Goethe-Zertifikat C2: GDS · ÖSD ZC2 · telc C2 Spezial',
    totalDurationMinutes: 195,
    maxPoints: 100,
    lesen: {
      durationMinutes: 60,
      title: 'Lesen · Feuilleton, Ironie & Interkulturelle Analyse (60 Min.)',
      instructionDe: 'Analysieren Sie Tonfall, Ironie und rhetorische Strategie des Textauszugs.',
      instructionAr: 'حلّل النبرة والسخرية والاستراتيجية البلاغية في هذا المقتطف.',
      readingPassage:
        'Gewiss lässt sich jeder Konflikt mit einer fünfzigseitigen Richtlinie erschlagen — ob damit jedoch auch nur ein einziges Missverständnis aus der Welt geschafft wäre, steht auf einem ganz anderen Blatt. Erst wo Menschen die unausgesprochenen Register ihres Gegenübers wahrnehmen, verwandelt sich bloße Korrektheit in Verständigung.',
      tasks: [
        {
          num: 'L1',
          prompt: 'Welche Haltung drückt der erste Satz rhetorisch aus?',
          options: [
            'A) Uneingeschränktes Lob für ausführliche Richtlinien',
            'B) Ironisch-skeptische Distanz gegenüber bloßer Bürokratisierung',
            'C) Ablehnung jeglicher Kommunikation',
          ],
          shortAnswer: 'B) Ironisch-skeptische Distanz gegenüber bloßer Bürokratisierung',
          grammarRuleOneSentence: 'Das zugespitzte Verb „erschlagen“ und die Wendung „steht auf einem ganz anderen Blatt“ signalisieren klare ironische Skepsis.',
          commonMistake: 'Das einleitende „Gewiss“ wörtlich als Zustimmung interpretieren.',
        },
      ],
    },
    sprachbausteine: {
      durationMinutes: 30,
      title: 'Sprachbausteine · Modalpartikeln, Inversion & Sprachmittlung (30 Min.)',
      instructionDe: 'Wählen Sie die idiomatisch und stilistisch präziseste C2-Lösung.',
      instructionAr: 'اختر الصياغة الأكثر دقة وبلاغة في مستوى C2.',
      tasks: [
        {
          num: 'S1',
          prompt: 'Stilistische Inversion: „Keineswegs ______ sich kulturelle Nuancen in ein starres Regelwerk pressen.“',
          options: ['A) lassen', 'B) lassen nicht', 'C) sind'],
          shortAnswer: 'A) lassen',
          grammarRuleOneSentence: '„Keineswegs“ negiert bereits vollständig und verlangt das Verb „lassen“ auf Position 2 („lassen sich pressen“).',
          commonMistake: 'Doppelte Negation („lassen sich nicht“).',
        },
        {
          num: 'S2',
          prompt: 'Pragmatische Präposition: „Sie erhob überzeugende Einwände ______ die wörtliche Übertragung der Redewendung.“',
          options: ['A) gegen', 'B) über', 'C) auf'],
          shortAnswer: 'A) gegen',
          grammarRuleOneSentence: 'Die feste fachsprachliche Wendung lautet „Einwände gegen (+ Akk.) erheben“.',
          commonMistake: '„Einwände über“ durch romanische Präpositions-Interferenz.',
        },
      ],
    },
    schreiben: {
      durationMinutes: 80,
      title: 'Schreiben · Essay oder Pointierter Kommentar (80 Min.)',
      taskDe:
        'Goethe C2 Schreiben (ca. 350 Wörter): Verfassen Sie einen Essay zum Thema „Zwischen den Sprachen denken: Wie Mehrsprachigkeit unsere Wahrnehmung von Welt und Identität prägt“. Integrieren Sie stilistische Inversion, präzise Modalpartikeln und ein konkretes Übersetzungsbeispiel.',
      taskAr:
        'مقال C2 (حوالي 350 كلمة): اكتب مقالاً فكرياً حول «التفكير بين اللغات: كيف يصوغ التعدد اللغوي وعينا بالعالم والهوية».',
      checklist: ['Essayistischer Einstieg & roter Faden', 'Stilistische Inversion & feine Konnotationen', 'Registerbewusstsein ohne Faux amis', 'Pointiertes Schlussbild'],
      modelOutlineDe: 'Bildhafter Einstieg → These → Konkretes Übersetzungs-/Registerbeispiel (DE/AR/FR) → Gegenperspektive → Synthese.',
    },
    sprechen: {
      durationMinutes: 25,
      title: 'Sprechen · Freier Vortrag & Kontroverse Debatte (25 Min.)',
      impulses: [
        {
          part: 'Teil 1 · Freier Vortrag (5 Min.)',
          promptDe: 'Halten Sie einen freien, pointierten Vortrag über „Verliert die Sprache durch maschinelle Übersetzung ihre kulturelle Tiefe?“.',
          promptAr: 'ألقِ عرضاً حراً (5 دقائق) حول «هل تفقد اللغة عمقها الثقافي بسبب الترجمة الآلية؟».',
          redemittel: ['Selten hat eine technologische Umwälzung …', 'Dabei geht es keineswegs bloß um Wortäquivalente, sondern …'],
        },
        {
          part: 'Teil 2 · Kontroverse Debatte (5 Min.)',
          promptDe: 'Verteidigen Sie Ihre Position gegenüber pointierten Einwänden und schließen Sie mit einem differenzierten Kompromiss.',
          promptAr: 'دافع عن موقفك أمام الاعتراضات الحادة واختم بخلاصة متوازنة.',
          redemittel: ['Wohl wahr — doch greift diese Perspektive zu kurz, sobald …', 'Gerade im Registerwechsel offenbart sich …'],
        },
      ],
    },
  },
];

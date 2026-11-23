import type { ExamProviderLevelGuide, LearningCenterLevel } from '../../types/learningCenter';

/**
 * Sachlich korrekte, eigenständige Prüfungsleitfäden & Original-GoGermany-Modellaufgaben
 * für telc, Goethe-Zertifikat und ÖSD auf allen Niveaus A1–C2.
 * Keine urheberrechtlich geschützten Originalprüfungen — alle Übungsaufgaben sind Originalinhalte von GoGermany.
 */
export const EXAM_PROVIDER_META = {
  telc: {
    id: 'telc' as const,
    nameDe: 'telc Deutsch (A1–C2)',
    nameAr: 'امتحانات telc الألمانية (A1–C2)',
    taglineDe: 'Praxisorientierte Prüfungen inkl. Sprachbausteine (ab A2) & telc C1 Hochschule',
    taglineAr: 'امتحانات عملية تضم قسم Sprachbausteine (من A2 فما فوق) و telc C1 Hochschule',
    highlightDe:
      'Bekannt für klare Punkteverteilung, alltagsnahe Lese-/Hörtexte, Sprachbausteine ab A2 und Paarprüfung im Sprechen.',
    highlightAr:
      'معروفة بوضوح توزيع النقاط ونصوصها العملية وقسم القواعد والمفردات Sprachbausteine والمحادثة الثنائية.',
  },
  goethe: {
    id: 'goethe' as const,
    nameDe: 'Goethe-Zertifikat (A1–C2: GDS)',
    nameAr: 'شهادات معهد غوته (A1–C2: GDS)',
    taglineDe: 'Weltweit anerkannt · Ab B1 bis C2 (GDS) vollständig modular ablegbar',
    taglineAr: 'معترف بها عالمياً · قابلة للاجتياز بشكل مجزأ (وحدات مستقلة) من B1 إلى C2',
    highlightDe:
      'Kein separater Sprachbausteine-Teil; prüft kommunikative Handlungsfähigkeit in Lesen, Hören, Schreiben und Sprechen. C2 heißt offiziell Großes Deutsches Sprachdiplom (GDS).',
    highlightAr:
      'لا تتضمن قسماً منفصلاً لـ Sprachbausteine، وتركز على المهارات الأربع التواصلية، ومستوى C2 يحمل رسمياً اسم Großes Deutsches Sprachdiplom.',
  },
  oesd: {
    id: 'oesd' as const,
    nameDe: 'ÖSD Zertifikat (ZA1–ZC2)',
    nameAr: 'شهادات ÖSD النمساوية المعتمدة (ZA1–ZC2)',
    taglineDe: 'Pluricentrisches Deutsch (AT · DE · CH) · International anerkannt für Visum, Beruf & Uni',
    taglineAr: 'تراعي تنوع الألمانية في النمسا وألمانيا وسويسرا ومعترف بها للتأشيرة والعمل والجامعة',
    highlightDe:
      'Prüft authentische deutschsprachige Alltagskommunikation aus Österreich, Deutschland und der Schweiz; ab ZB1 bzw. ZB2/ZC1/ZC2 mit modularen Teilprüfungen.',
    highlightAr:
      'تركز على التواصل الواقعي في البلدان الناطقة بالألمانية (النمسا، ألمانيا، سويسرا) مع نظام وحدات مرن.',
  },
};

export const EXAM_PROVIDER_GUIDES: ExamProviderLevelGuide[] = [
  // ===================== TELC A1 – C2 =====================
  {
    id: 'guide-telc-A1',
    provider: 'telc',
    level: 'A1',
    officialNameDe: 'telc Deutsch A1 (Start Deutsch 1)',
    officialNameAr: 'امتحان telc A1 (Start Deutsch 1)',
    isModular: false,
    totalDurationDe: 'ca. 80 Min. (Schriftlich 65 Min. + Mündlich ca. 15 Min.)',
    overviewDe:
      'Die Prüfung telc Deutsch A1 prüft elementare Sprachkenntnisse für Alltagssituationen: Formulare ausfüllen, kurze Mitteilungen lesen, einfache Ansagen verstehen und sich vorstellen.',
    overviewAr:
      'يختبر امتحان telc A1 الأساسيات اليومية: تعبئة استمارة بسيطة، فهم إعلانات قصيرة ومسموعات أولية، والتعريف بالنفس.',
    parts: [
      {
        partDe: 'Hören (Teil 1–3)',
        durationDe: 'ca. 20 Min.',
        taskTypesDe: 'Kurze Alltagsgespräche (MC), Durchsagen (R/F), Telefonansagen (MC)',
        strategyDe: 'Zahlen, Uhrzeiten, Preise und Wochentage sofort beim Hören mitschreiben.',
        strategyAr: 'دوّن الأرقام والساعات والأسعار وأيام الأسبوع فوراً أثناء الاستماع.',
      },
      {
        partDe: 'Lesen (Teil 1–3)',
        durationDe: '25 Min.',
        taskTypesDe: 'Kurze Briefe/E-Mails (R/F), Webseiten vergleichen, Schilder & Aushänge (R/F)',
        strategyDe: 'Auf Negationen („nicht“, „geschlossen“, „nur samstags“) besonders achten.',
        strategyAr: 'انتبه جيداً لكلمات النفي والاستثناء مثل nicht و nur و geschlossen.',
      },
      {
        partDe: 'Schreiben (Teil 1 & 2)',
        durationDe: '20 Min.',
        taskTypesDe: 'Formular ausfüllen (5 Lücken) + kurze E-Mail/Mitteilung (~30 Wörter)',
        strategyDe: 'Alle 3 Leitpunkte kurz beantworten + Anrede und Grußformel nicht vergessen.',
        strategyAr: 'أجب عن النقاط الثلاث بإيجاز ولا تنسَ التحية والخاتمة.',
      },
      {
        partDe: 'Sprechen (Teil 1–3)',
        durationDe: 'ca. 15 Min. (Gruppe)',
        taskTypesDe: 'Sich vorstellen + buchstabieren, Fragen stellen (Wortkarten), Bitten formulieren',
        strategyDe: 'Name, Wohnort, Beruf, Hobbys flüssig üben und das Buchstabieralphabet sicher beherrschen.',
        strategyAr: 'تدرّب جيداً على التعريف بنفسك وتهجئة اسمك وطرح أسئلة قصيرة بـ W-Fragen.',
      },
    ],
    timeManagementDe: [
      'Lesen: maximal 8 Minuten pro Teil, am Ende 2 Minuten Antworten kontrollieren.',
      'Schreiben: 5 Minuten fürs Formular, 15 Minuten für die kurze Nachricht.',
    ],
    redemittel: [
      { de: 'Mein Name ist … Ich buchstabiere: …', ar: 'اسمي ... وأتهجاه هكذا: ...' },
      { de: 'Können Sie mir bitte helfen? / Haben Sie …?', ar: 'هل يمكنك مساعدتي من فضلك؟ / هل لديك ...؟' },
      { de: 'Liebe Grüße / Mit freundlichen Grüßen', ar: 'أطيب التحيات / مع فائق الاحترام' },
    ],
    criteriaOverviewDe: [
      'Alle 3 Inhaltspunkte im Schreiben vollständig erfüllt',
      'Verständliche, einfache Sätze trotz kleiner A1-Fehler',
      'Passende Anrede, Grußformel und klare Reaktion im Sprechen',
    ],
    modelTask: {
      id: 'mt-telc-a1',
      partLabelDe: 'Schreiben Teil 2 · Original-GoGermany-Übung',
      titleDe: 'Kurze E-Mail an die Sprachschule',
      titleAr: 'رسالة قصيرة إلى معهد اللغة',
      instructionsDe:
        'Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Lehrerin Frau Lindner (ca. 30 Wörter): 1) Warum können Sie nicht kommen? 2) Wann kommen Sie wieder? 3) Fragen Sie nach den Hausaufgaben.',
      instructionsAr:
        'لا يمكنك حضور درس الألمانية غداً. اكتب لمعلمتك السيدة ليندنر (حوالي 30 كلمة): لماذا لن تحضر؟ متى ستعود؟ واسأل عن الواجبات.',
      promptTextDe: 'An: frau.lindner@sprachschule-beispiel.de · Betreff: Deutschkurs morgen',
      modelSolutionDe:
        'Sehr geehrte Frau Lindner,\n\nich kann morgen leider nicht zum Deutschkurs kommen, weil ich einen Arzttermin habe. Am Donnerstag komme ich wieder in den Kurs. Welche Hausaufgaben haben wir für Donnerstag?\n\nMit freundlichen Grüßen\nYoussef',
      modelSolutionAr:
        'السيدة ليندنر المحترمة، لا أستطيع للأسف الحضور غداً لدرس الألمانية لأن لدي موعداً عند الطبيب. سأعود يوم الخميس. ما هي الواجبات المنزلية ليوم الخميس؟ مع أطيب التحيات، يوسف.',
      evaluationChecklistDe: [
        'Grund klar genannt (Arzttermin)',
        'Rückkehrtag genannt (Donnerstag)',
        'Frage nach Hausaufgaben gestellt',
        'Formelle Anrede und Grußformel vorhanden',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-a1-1',
        promptDe: 'Wie viele Leitpunkte müssen in der kurzen E-Mail bei telc A1 Schreiben Teil 2 bearbeitet werden?',
        promptAr: 'كم نقطة يجب تغطيتها في رسالة telc A1 القسم الثاني؟',
        options: ['3 Leitpunkte', '1 Leitpunkt', '8 Leitpunkte', 'Gar keine'],
        correctAnswer: '3 Leitpunkte',
        explanationDe: 'In A1 Schreiben Teil 2 gibt es 3 kurze Leitpunkte plus Anrede und Gruß.',
        explanationAr: 'تتضمن مهمة الكتابة في A1 ثلاث نقاط أساسية بالإضافة إلى التحية والخاتمة.',
      },
    ],
  },
  {
    id: 'guide-telc-A2',
    provider: 'telc',
    level: 'A2',
    officialNameDe: 'telc Deutsch A2',
    officialNameAr: 'امتحان telc A2',
    isModular: false,
    totalDurationDe: 'ca. 85 Min. (Schriftlich 70 Min. + Mündlich ca. 15 Min.)',
    overviewDe:
      'telc Deutsch A2 überprüft routinemäßige Alltagskommunikation: kurze Zeitungsnotizen, E-Mails, Durchsagen, einfache Sprachbausteine sowie ein gemeinsames Planungsgespräch.',
    overviewAr:
      'يقيس telc A2 التواصل اليومي المعتاد: رسائل وإعلانات ومسموعات وتمارين قواعد ومفردات ومحادثة تخطيط مشترك.',
    parts: [
      {
        partDe: 'Hören (Teil 1–3)',
        durationDe: 'ca. 20 Min.',
        taskTypesDe: 'Telefonnachrichten, Radioansagen, Alltagsdialoge',
        strategyDe: 'Vor dem Abspielen alle Antwortoptionen unterstreichen.',
        strategyAr: 'اقرأ الخيارات وحدد الكلمات المفتاحية قبل تشغيل الصوت.',
      },
      {
        partDe: 'Lesen & Sprachbausteine',
        durationDe: '30 Min.',
        taskTypesDe: 'Anzeigen, Kurztexte, Lückentexte (Grammatik & Wortschatz)',
        strategyDe: 'Bei Sprachbausteinen zuerst den ganzen Satz bis zum Punkt lesen.',
        strategyAr: 'في Sprachbausteine اقرأ الجملة كاملة حتى النقطة قبل اختيار الكلمة.',
      },
      {
        partDe: 'Schreiben',
        durationDe: '20 Min.',
        taskTypesDe: 'Persönliche oder halbformelle E-Mail mit 4 Leitpunkten (~50–60 Wörter)',
        strategyDe: 'Nebensätze mit „weil“, „dass“ oder „wenn“ einbauen für volle Punktzahl.',
        strategyAr: 'استخدم جملاً فرعية بـ weil أو dass لتحقيق علامة ممتازة.',
      },
      {
        partDe: 'Sprechen (Teil 1–3)',
        durationDe: 'ca. 15 Min. (Paar)',
        taskTypesDe: 'Sich vorstellen, Alltagsgespräch (Fragekarten), Gemeinsam etwas planen',
        strategyDe: 'Aktiv Vorschläge machen und auf den Partner reagieren („Gute Idee, aber …“).',
        strategyAr: 'قدّم اقتراحات وتفاعل مع شريكك بعبارات واضحة.',
      },
    ],
    timeManagementDe: [
      '10 Minuten für Lesen Teil 1–2, 10 Minuten für Teil 3, 10 Minuten für Sprachbausteine.',
      'Im Schreiben 3 Minuten planen, 14 Minuten schreiben, 3 Minuten prüfen.',
    ],
    redemittel: [
      { de: 'Hast du am Samstag Zeit? Wollen wir …?', ar: 'هل لديك وقت يوم السبت؟ هل نريد أن ...؟' },
      { de: 'Das ist eine gute Idee! Wann treffen wir uns?', ar: 'فكرة رائعة! متى نلتقي؟' },
    ],
    criteriaOverviewDe: [
      'Alle 4 Inhaltspunkte verständlich abgedeckt',
      'Passendes Register (du/Sie)',
      'Sichere Verbstellung in Haupt- und einfachen Nebensätzen',
    ],
    modelTask: {
      id: 'mt-telc-a2',
      partLabelDe: 'Sprechen Teil 3 · Original-GoGermany-Übung',
      titleDe: 'Gemeinsam einen Ausflug am Wochenende planen',
      titleAr: 'التخطيط المشترك لرحلة في نهاية الأسبوع',
      instructionsDe:
        'Planen Sie mit Ihrer Partnerin / Ihrem Partner einen Tagesausflug: Wohin fahren? Wann treffen? Was mitnehmen? Wie fahren (Zug/Auto)?',
      instructionsAr: 'خطط مع شريكك لرحلة يوم واحد: الوجهة، وقت اللقاء، ماذا تأخذون، ووسيلة النقل.',
      promptTextDe: 'Samstag · Wetter: sonnig · Budget: günstig',
      modelSolutionDe:
        'A: Hallo! Sollen wir am Samstag an den See fahren? Das Wetter wird schön.\nB: Super Idee! Wann treffen wir uns? Um 9 Uhr am Bahnhof?\nA: Ja, um 9 Uhr passt gut. Wir können mit dem Zug fahren, das ist günstig.\nB: Einverstanden! Ich bringe Getränke und Obst mit, und du?\nA: Ich mache Brötchen und nehme eine Decke mit.',
      modelSolutionAr:
        'أ: مرحباً! هل نذهب يوم السبت إلى البحيرة؟ الطقس سيكون جميلاً. ب: فكرة رائعة! هل نلتقي الساعة 9 في المحطة؟ أ: نعم، ونستقل القطار لأنه اقتصادي...',
      evaluationChecklistDe: [
        'Alle 4 Planungspunkte besprochen',
        'Vorschlag + Reaktion + Einigung klar formuliert',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-a2-1',
        promptDe: 'Welche Reaktion passt in telc A2 Sprechen Teil 3 (Gemeinsam planen)?',
        promptAr: 'أي رد يناسب قسم التخطيط المشترك في telc A2؟',
        options: [
          'Einverstanden! Wann und wo sollen wir uns treffen?',
          'Ich weiß nicht, egal.',
          'Keine Ahnung, mach allein.',
          'Auf Wiedersehen.',
        ],
        correctAnswer: 'Einverstanden! Wann und wo sollen wir uns treffen?',
        explanationDe: 'Aktive Kooperation und Weiterführen des Dialogs bringen volle Punkte.',
        explanationAr: 'التفاعل الإيجابي ومواصلة الحوار يضمنان أفضل تقييم.',
      },
    ],
  },
  {
    id: 'guide-telc-B1',
    provider: 'telc',
    level: 'B1',
    officialNameDe: 'telc Deutsch B1 (Zertifikat Deutsch)',
    officialNameAr: 'امتحان telc B1 (شهادة اللغة الألمانية)',
    isModular: false,
    totalDurationDe: 'ca. 165 Min. (Schriftlich 150 Min. + Mündlich ca. 15 Min.)',
    overviewDe:
      'Klassiker für Einbürgerung, Ausbildung und Beruf: Lesen & Sprachbausteine (90 Min.), Hören (30 Min.), Schreiben (30 Min.) und Sprechen zu zweit (15 Min.).',
    overviewAr:
      'الامتحان الأشهر للتأهيل المهني والجنسية والعمل: قراءة وقواعد (90 د)، استماع (30 د)، كتابة (30 د)، ومحادثة ثنائية (15 د).',
    parts: [
      {
        partDe: 'Leseverstehen (Teil 1–3)',
        durationDe: 'ca. 60 Min.',
        taskTypesDe: 'Globalverstehen (Überschriften), Detailverstehen (MC), Selektives Verstehen (Anzeigen)',
        strategyDe: 'In Teil 3 immer prüfen, ob „X“ (keine passende Anzeige) zutrifft.',
        strategyAr: 'في القسم الثالث تحقق دائماً إن كانت هناك حالة لا يناسبها أي إعلان (X).',
      },
      {
        partDe: 'Sprachbausteine (Teil 1 & 2)',
        durationDe: 'ca. 30 Min.',
        taskTypesDe: 'Grammatik-Lückentext (MC) + Wortschatz-Lückentext (Wortbank)',
        strategyDe: 'In Teil 2 bereits eingesetzte Wörter sofort aus der Wortbank streichen.',
        strategyAr: 'اشطب كل كلمة تستخدمها من بنك الكلمات فوراً في القسم الثاني.',
      },
      {
        partDe: 'Hörverstehen (Teil 1–3)',
        durationDe: 'ca. 30 Min.',
        taskTypesDe: 'Globalverstehen (1x), Detailverstehen (2x), Selektives Verstehen (2x)',
        strategyDe: 'Bei Teil 1 (nur einmal hören!) voll auf die Hauptaussage konzentrieren.',
        strategyAr: 'في القسم الأول يُشغل الصوت مرة واحدة فقط، فركّز على الفكرة العامة.',
      },
      {
        partDe: 'Schreiben & Sprechen',
        durationDe: '30 Min. + 15 Min.',
        taskTypesDe: 'E-Mail/Brief mit 4 Leitpunkten; Sprechen: Kontaktaufnahme, Gespräch über ein Thema, Gemeinsam planen',
        strategyDe: 'Im Brief jeden Leitpunkt in einem eigenen kurzen Absatz mit Konnektoren ausformulieren.',
        strategyAr: 'في الكتابة خصص فقرة واضحة لكل نقطة مع استخدام الروابط المنطقية.',
      },
    ],
    timeManagementDe: [
      '90-Minuten-Block strikt teilen: 60 Min. Lesen + 25 Min. Sprachbausteine + 5 Min. Antwortbogen übertragen.',
      'Schreiben: 4 Min. Struktur, 22 Min. Text, 4 Min. Verbstellung & Endungen prüfen.',
    ],
    redemittel: [
      { de: 'Meiner Meinung nach … / Ich bin der Ansicht, dass …', ar: 'في رأيي ... / أرى أن ...' },
      { de: 'Wie wäre es, wenn wir …? / Könnten wir nicht …?', ar: 'ما رأيك لو ...؟ / ألا يمكننا أن ...؟' },
    ],
    criteriaOverviewDe: [
      'Inhaltliche Vollständigkeit aller 4 Leitpunkte',
      'Kommunikative Gestaltung (Verknüpfung, Gliederung, Register)',
      'Korrekte Grundgrammatik (Perfekt, Nebensätze, Kasus)',
    ],
    modelTask: {
      id: 'mt-telc-b1',
      partLabelDe: 'Schreiben · Original-GoGermany-Übung',
      titleDe: 'Antwort auf die Einladung eines Freundes zum Umzug',
      titleAr: 'الرد على دعوة صديق للمساعدة في الانتقال إلى شقة جديدة',
      instructionsDe:
        'Ihr Freund Lukas zieht um und fragt, ob Sie helfen können. Schreiben Sie zu allen 4 Punkten: 1) Glückwunsch zur neuen Wohnung 2) Wann Sie helfen können 3) Was Sie mitbringen (Werkzeug/Auto/Essen) 4) Frage nach der neuen Adresse.',
      instructionsAr:
        'ينتقل صديقك لوكاس إلى شقة جديدة ويسأل إن كنت تستطيع المساعدة. اكتب حول النقاط الأربع: التهنئة، متى يمكنك المساعدة، ماذا ستجلب معك، والسؤال عن العنوان الجديد.',
      promptTextDe: 'Informelle E-Mail · ca. 100–120 Wörter',
      modelSolutionDe:
        'Lieber Lukas,\n\nvielen Dank für deine Nachricht und herzlichen Glückwunsch zur neuen Wohnung! Ich freue mich sehr für dich.\n\nNatürlich helfe ich dir gern beim Umzug. Am Samstag ab 9 Uhr habe ich den ganzen Tag Zeit, weil ich dieses Wochenende nicht arbeiten muss. Wenn du möchtest, kann ich mein Auto und einen Werkzeugkasten mitbringen, damit wir die Möbel schnell aufbauen können.\n\nKannst du mir bitte noch deine neue Adresse und die Etage schicken? Dann weiß ich genau, wohin ich fahren muss.\n\nBis Samstag und viele Grüße\nKarim',
      modelSolutionAr:
        'عزيزي لوكاس، شكراً لرسالتك وألف مبروك على الشقة الجديدة! يسعدني جداً مساعدتك يوم السبت منذ التاسعة صباحاً، وسأحضر سيارتي وصندوق الأدوات. هل يمكنك إرسال العنوان الجديد والطابق؟ تحياتي، كريم.',
      evaluationChecklistDe: [
        'Alle 4 Punkte klar und persönlich beantwortet',
        'Konnektoren (weil, wenn, damit) korrekt eingesetzt',
        'Passender informeller Ton (du-Form)',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-b1-1',
        promptDe: 'Wie oft wird der Hörtext in telc B1 Hörverstehen Teil 1 abgespielt?',
        promptAr: 'كم مرة يُشغّل التسجيل في القسم الأول من استماع telc B1؟',
        options: ['Einmal', 'Zweimal', 'Dreimal', 'So oft man will'],
        correctAnswer: 'Einmal',
        explanationDe: 'In telc B1 wird Teil 1 (Globalverstehen) genau einmal abgespielt; Teil 2 und 3 jeweils zweimal.',
        explanationAr: 'يُشغل القسم الأول مرة واحدة فقط، بينما يُشغل القسمان الثاني والثالث مرتين.',
      },
    ],
  },
  {
    id: 'guide-telc-B2',
    provider: 'telc',
    level: 'B2',
    officialNameDe: 'telc Deutsch B2',
    officialNameAr: 'امتحان telc B2',
    isModular: false,
    totalDurationDe: 'ca. 160 Min. (Schriftlich 140 Min. + Mündlich ca. 15–20 Min.)',
    overviewDe:
      'Für Beruf, Anerkennung und Studium in Deutschland: anspruchsvolle Sachtexte, Sprachbausteine 1 & 2, detailliertes Hörverstehen, formelle Beschwerde oder Bitte um Information sowie Präsentation, Diskussion und Problemlösung im Sprechen.',
    overviewAr:
      'معتمد للعمل والاعتراف بالشهادات والدراسة بألمانيا: نصوص موضوعية، Sprachbausteine، استماع تفصيلي، رسالة رسمية (شكوى أو طلب معلومات)، وعرض ومناقشة وحل مشكلة شفهياً.',
    parts: [
      {
        partDe: 'Lesen & Sprachbausteine',
        durationDe: '90 Min.',
        taskTypesDe: 'Lesen Teil 1–3 + Sprachbausteine Teil 1 (MC) & Teil 2 (Wortbank)',
        strategyDe: 'In Lesen Teil 2 zuerst die Frage lesen, dann gezielt im Absatz verifizieren.',
        strategyAr: 'في القراءة القسم الثاني اقرأ السؤال أولاً ثم تحقق بدقة داخل الفقرة.',
      },
      {
        partDe: 'Hören (Teil 1–3)',
        durationDe: 'ca. 20 Min.',
        taskTypesDe: 'Globalverstehen (1x), Detailverstehen Interview (2x), Selektives Verstehen (1x)',
        strategyDe: 'Teil 1 und Teil 3 werden nur einmal gehört — Schlüsselbegriffe vorab markieren!',
        strategyAr: 'القسمان الأول والثالث يُسمعان مرة واحدة فقط؛ فحدّد الكلمات المفتاحية مسبقاً.',
      },
      {
        partDe: 'Schreiben (Wahlaufgabe)',
        durationDe: '30 Min.',
        taskTypesDe: 'Entweder Bitte um Information ODER Beschwerde (ca. 150–180 Wörter)',
        strategyDe: 'Sofort eine Aufgabe wählen, alle 4 Leitpunkte + formellen Rahmen (Betreff, Anrede, Schluss) sauber setzen.',
        strategyAr: 'اختر إحدى المهمتين فوراً والتزم بالنقاط الأربع وبنية الرسالة الرسمية الكاملة.',
      },
      {
        partDe: 'Sprechen (Teil 1–3)',
        durationDe: 'ca. 15–20 Min. (20 Min. Vorb.)',
        taskTypesDe: 'Kurze Präsentation (1,5 Min.), Diskussion über Artikel, Gemeinsam etwas organisieren',
        strategyDe: 'In der 20-minütigen Vorbereitungszeit nur Stichwörter notieren, nie ganze Sätze ablesen.',
        strategyAr: 'خلال 20 دقيقة تحضير دوّن رؤوس أقلام فقط ولا تقرأ جملاً مكتوبة حرفياً.',
      },
    ],
    timeManagementDe: [
      'Schreiben ist mit 30 Minuten knapp: maximal 3 Min. wählen & planen, 23 Min. schreiben, 4 Min. korrigieren.',
      'Mündliche Vorbereitung: 5 Min. Teil 1, 8 Min. Teil 2 (Artikel), 7 Min. Teil 3.',
    ],
    redemittel: [
      { de: 'Hiermit möchte ich mich ausdrücklich darüber beschweren, dass …', ar: 'أودّ بموجب هذه الرسالة أن أتقدم بشكوى صريحة حول ...' },
      { de: 'Sollte ich innerhalb von zehn Tagen keine Rückmeldung erhalten, behalte ich mir weitere Schritte vor.', ar: 'في حال عدم تلقي رد خلال عشرة أيام، أحتفظ بحق اتخاذ خطوات إضافية.' },
    ],
    criteriaOverviewDe: [
      'Formale Vollständigkeit (Betreff, höflich-bestimmter Ton, Forderung/Frist)',
      'Abwechslungsreicher Satzbau (Passiv, Konnektoren, Relativsätze)',
      'Klare Interaktion und Argumentation im mündlichen Teil',
    ],
    modelTask: {
      id: 'mt-telc-b2',
      partLabelDe: 'Schreiben · Beschwerde (Original-GoGermany-Übung)',
      titleDe: 'Beschwerde über einen nicht eingehaltenen Sprachkurs-Vertrag',
      titleAr: 'شكوى رسمية حول عدم الالتزام بشروط دورة لغة',
      instructionsDe:
        'Sie haben einen B2-Intensivkurs gebucht (max. 10 Teilnehmer, täglicher Unterricht, modernes Lehrmaterial). Vor Ort waren 22 Personen im Raum und der Unterricht fiel zweimal aus. Schreiben Sie eine formelle Beschwerde (ca. 160 Wörter) inkl. Erwartung und Frist.',
      instructionsAr:
        'حجزت دورة B2 مكثفة (بحد أقصى 10 طلاب وتدريس يومي)، لكن عدد الطلاب كان 22 وألغي الدرس مرتين. اكتب شكوى رسمية مع المطالبة بتعويض وتحديد مهلة.',
      promptTextDe: 'Formeller Brief / E-Mail · Betreff: Beschwerde über den B2-Intensivkurs',
      modelSolutionDe:
        'Betreff: Beschwerde über erhebliche Mängel im B2-Intensivkurs (Kurs-Nr. 408)\n\nSehr geehrte Damen und Herren,\n\nim vergangenen Monat habe ich bei Ihrem Institut einen B2-Intensivkurs gebucht, da in Ihrer Anzeige kleine Gruppen von maximal zehn Teilnehmenden sowie täglicher Unterricht zugesichert wurden.\n\nLeider musste ich jedoch feststellen, dass die Realität erheblich von Ihren Versprechen abwich. Statt einer Kleingruppe saßen 22 Personen in einem zu engen Raum, sodass individuelles Sprechtraining kaum möglich war. Darüber hinaus fiel der Unterricht zweimal ohne rechtzeitige Ankündigung aus, und aktuelle Prüfungsunterlagen standen nicht zur Verfügung.\n\nAus diesem Grund erwarte ich eine angemessene Rückerstattung von mindestens 30 Prozent der Kursgebühr oder einen kostenfreien Ersatzkurs. Bitte teilen Sie mir bis zum 25. dieses Monats mit, wie Sie diese Angelegenheit klären möchten.\n\nMit freundlichen Grüßen\nNadia Mansouri',
      modelSolutionAr:
        'الموضوع: شكوى حول نواقص جوهرية في دورة B2 المكثفة. السادة المحترمون، حجزت دورة بمجموعة لا تتجاوز 10 أشخاص لكن الواقع كان 22 شخصاً مع إلغاء درسين. لذلك أطالب باسترداد 30% من الرسوم أو دورة بديلة مجانية وأرجو الرد قبل 25 من هذا الشهر.',
      evaluationChecklistDe: [
        'Sachlicher, bestimmter Beschwerdeton ohne Beleidigungen',
        'Alle Mängel konkret belegt',
        'Klare Forderung + konkrete Frist gesetzt',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-b2-1',
        promptDe: 'Wie viel Zeit steht bei telc Deutsch B2 für den schriftlichen Ausdruck (Schreiben) zur Verfügung?',
        promptAr: 'كم المدة المخصصة لقسم الكتابة في امتحان telc B2؟',
        options: ['30 Minuten', '60 Minuten', '90 Minuten', '15 Minuten'],
        correctAnswer: '30 Minuten',
        explanationDe: 'Für die Wahlaufgabe (Beschwerde oder Bitte um Information) hat man bei telc B2 genau 30 Minuten.',
        explanationAr: 'المدة المخصصة لقسم الكتابة في telc B2 هي 30 دقيقة بالضبط.',
      },
    ],
  },
  {
    id: 'guide-telc-C1',
    provider: 'telc',
    level: 'C1',
    officialNameDe: 'telc Deutsch C1 / telc Deutsch C1 Hochschule',
    officialNameAr: 'امتحان telc C1 و telc C1 Hochschule (للجامعة)',
    isModular: false,
    totalDurationDe: 'ca. 220 Min. (Schriftlich ca. 200 Min. + Mündlich ca. 16–24 Min.)',
    overviewDe:
      'telc Deutsch C1 Hochschule ist deutschlandweit als Sprachnachweis für die Hochschulzulassung anerkannt. Es prüft wissenschaftsnahes Lesen, Sprachbausteine, Vorlesungs-Hören, eine wissenschaftliche Stellungnahme (70 Min.) und akademisches Präsentieren & Diskutieren.',
    overviewAr:
      'شهادة telc C1 Hochschule معترف بها في جامعات ألمانيا للقبول الجامعي؛ وتختبر القراءة الأكاديمية، Sprachbausteine، الاستماع لمحاضرة جامعية، كتابة مقال علمي (70 د)، وعرضاً ونقاشاً أكاديمياً.',
    parts: [
      {
        partDe: 'Leseverstehen & Sprachbausteine',
        durationDe: '90 Min.',
        taskTypesDe: 'Textrekonstruktion, selektives & detailliertes Lesen wissenschaftlicher Texte, C1-Sprachbausteine',
        strategyDe: 'In der Textrekonstruktion (Teil 1) auf Pronomen, Konnektoren und Artikel („diese Studie“) achten.',
        strategyAr: 'في إعادة بناء النص ركز على الضمائر والروابط وأسماء الإشارة التي تربط الفقرات.',
      },
      {
        partDe: 'Hörverstehen (inkl. Vorlesung)',
        durationDe: 'ca. 40 Min.',
        taskTypesDe: 'Alltags-/Uni-Aussagen, Experteninterview, Mitschreiben einer kurzen Vorlesung',
        strategyDe: 'In Teil 3 stichwortartig mitschreiben und erst in der Übertragungszeit sauber formulieren.',
        strategyAr: 'في قسم المحاضرة دوّن الكلمات الجوهرية بإيجاز ثم صغ الإجابات بدقة في وقت النقل.',
      },
      {
        partDe: 'Schriftlicher Ausdruck',
        durationDe: '70 Min.',
        taskTypesDe: 'Erörterung / Stellungnahme mit Zitaten (ca. 350 Wörter, 2 Themen zur Wahl)',
        strategyDe: 'Einleitung mit Problemaufriss, 2–3 Pro- & Kontra-Argumente, eigene begründete Position, prägnantes Fazit.',
        strategyAr: 'مقدمة تحدد الإشكالية، حجج مؤيدة ومعارضة متوازنة، موقف شخصي معلل، وخاتمة مركزة.',
      },
      {
        partDe: 'Mündliche Prüfung',
        durationDe: 'ca. 16 Min. (20 Min. Vorb.)',
        taskTypesDe: 'Präsentation (ca. 3 Min.) + Zusammenfassung des Partnervortrags + Diskussion',
        strategyDe: 'Beim Vortrag des Partners aktiv Notizen machen für die direkte Zusammenfassung.',
        strategyAr: 'دوّن ملاحظات دقيقة أثناء عرض شريكك لأنك ستلخصه مباشرة بعد انتهائه.',
      },
    ],
    timeManagementDe: [
      'Schriftlicher Ausdruck (70 Min.): 10 Min. Gliederung, 50 Min. Schreiben, 10 Min. Stil- & Grammatikcheck.',
    ],
    redemittel: [
      { de: 'Einerseits lässt sich anführen, dass …, andererseits darf nicht außer Acht gelassen werden, dass …', ar: 'من جهة يمكن الإشارة إلى أن ... ومن جهة أخرى لا يجوز إغفال أن ...' },
      { de: 'Zusammenfassend komme ich zu dem Schluss, dass …', ar: 'وختاماً أخلص إلى النتيجة القائلة بأن ...' },
    ],
    criteriaOverviewDe: [
      'Differenzierte Argumentation mit Bezug auf die vorgegebenen Zitate',
      'Akademisches Register (Nominalstil, Funktionsverbgefüge, Konnektoren)',
      'Hohe grammatische und orthografische Sicherheit',
    ],
    modelTask: {
      id: 'mt-telc-c1',
      partLabelDe: 'Schriftlicher Ausdruck · Original-GoGermany-Übung',
      titleDe: 'Stellungnahme: Digitale Vorlesungen vs. Präsenzstudium',
      titleAr: 'مقال رأي أكاديمي: المحاضرات الرقمية مقابل الدراسة الحضورية',
      instructionsDe:
        'Erörtern Sie die Vor- und Nachteile hybrider bzw. digitaler Lehrformate an Hochschulen und beziehen Sie begründet Stellung (ca. 350 Wörter).',
      instructionsAr: 'ناقش إيجابيات وسلبيات التعليم الجامعي الرقمي والهجين واتخذ موقفاً معللاً (نحو 350 كلمة).',
      promptTextDe: 'Wissenschaftliche Erörterung · C1 Hochschule',
      modelSolutionDe:
        'Die Frage, inwieweit digitale Lehrformate das klassische Präsenzstudium ergänzen oder gar ersetzen können, beschäftigt Hochschulen weltweit. Während Befürworter vor allem die zeitliche und räumliche Flexibilität hervorheben, betonen Kritiker die unersetzliche Bedeutung des persönlichen wissenschaftlichen Austauschs.\n\nZugunsten digitaler Vorlesungen spricht zweifellos die erhöhte Chancengleichheit: Berufstätige Studierende, Eltern oder internationale Lernende können Aufzeichnungen in eigenem Tempo nachbereiten. Dem steht jedoch das Risiko sozialer Isolation sowie einer geringeren Diskussionskultur in Seminaren gegenüber.\n\nAus diesen Gründen erscheint ein durchdachtes Hybridmodell am tragfähigsten: Grundlagen-Vorlesungen sollten digital abrufbar sein, während diskursive Seminare und Laborübungen zwingend in Präsenz stattfinden müssen.',
      modelSolutionAr:
        'يعرض النموذج إشكالية التعليم الجامعي الرقمي، يوازن بين مرونة الوصول وتكافؤ الفرص من جهة وخطر العزلة وضعف النقاش العلمي من جهة أخرى، ثم يخلص إلى تفضيل النموذج الهجين المتوازن.',
      evaluationChecklistDe: [
        'Klare 4-teilige Struktur (Einleitung, Pro, Kontra, Fazit)',
        'Wissenschaftssprachliche Verknüpfungen',
        'Differenzierte eigene Position',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-c1-1',
        promptDe: 'Was gehört bei telc Deutsch C1 Hochschule direkt nach dem Vortrag des Partners zur Aufgabe?',
        promptAr: 'ما المطلوب مباشرة بعد عرض الشريك في امتحان telc C1 Hochschule الشفهي؟',
        options: [
          'Eine kurze Zusammenfassung und anschließende Rückfragen/Diskussion',
          'Ein Diktat über 200 Wörter',
          'Das Ausfüllen eines Formulars',
          'Das Vorlesen eines Gedichts',
        ],
        correctAnswer: 'Eine kurze Zusammenfassung und anschließende Rückfragen/Diskussion',
        explanationDe: 'Aktiv zuhören und den Partnervortrag präzise zusammenfassen ist fester Teil der mündlichen C1-Hochschule-Prüfung.',
        explanationAr: 'الاستماع النشط وتلخيص عرض الشريك وطرح أسئلة عليه جزء أساسي من الامتحان.',
      },
    ],
  },
  {
    id: 'guide-telc-C2',
    provider: 'telc',
    level: 'C2',
    officialNameDe: 'telc Deutsch C2',
    officialNameAr: 'امتحان telc C2 (الإتقان اللغوي)',
    isModular: false,
    totalDurationDe: 'ca. 230 Min. (Schriftlich ca. 210 Min. + Mündlich ca. 20 Min.)',
    overviewDe:
      'telc Deutsch C2 bescheinigt nahezu muttersprachliche Kompetenz in Leseverstehen, Sprachbausteinen, Hörverstehen, anspruchsvollem Schriftlichem Ausdruck und einer strukturierten mündlichen Prüfung mit Vortrag und kritischer Diskussion.',
    overviewAr:
      'تُثبت شهادة telc C2 إتقاناً يقارب مستوى الناطقين الأصليين في القراءة وSprachbausteine والاستماع والكتابة المتقدمة والخطابة والمناقشة النقدية.',
    parts: [
      {
        partDe: 'Leseverstehen & Sprachbausteine',
        durationDe: '90 Min.',
        taskTypesDe: 'Komplexe Feuilleton-/Fachtexte, implizite Aussagen, gehobene Sprachbausteine',
        strategyDe: 'Auf feine Bedeutungsnuancen, Konnotationen und feste Kollokationen achten.',
        strategyAr: 'ركز على الفروق الدلالية الدقيقة والتلازمات اللفظية الثابتة.',
      },
      {
        partDe: 'Hörverstehen',
        durationDe: 'ca. 40 Min.',
        taskTypesDe: 'Diskussionen, Vorträge und Radiobeiträge in natürlichem Tempo',
        strategyDe: 'Ironie, Einschränkungen und implizite Bewertungen der Sprecher erkennen.',
        strategyAr: 'انتبه للسخرية اللغوية والاستدراكات والتقييمات الضمنية.',
      },
      {
        partDe: 'Schriftlicher Ausdruck',
        durationDe: '80 Min.',
        taskTypesDe: 'Anspruchsvoller Essay / Kommentar / Stellungnahme auf C2-Stilniveau',
        strategyDe: 'Stilistische Eleganz, präzise Lexik, logische Übergänge und klare Pointierung.',
        strategyAr: 'الأناقة الأسلوبية ودقة المصطلح والربط المنطقي المحكم.',
      },
      {
        partDe: 'Mündliche Prüfung',
        durationDe: 'ca. 20 Min.',
        taskTypesDe: 'Freier Vortrag + vertiefendes Prüfungsgespräch / Debatte',
        strategyDe: 'Spontan und nuanciert auf kritische Nachfragen reagieren.',
        strategyAr: 'تفاعل بتلقائية وتوازن مع الأسئلة النقدية العميقة.',
      },
    ],
    timeManagementDe: [
      'Schriftlicher Ausdruck (80 Min.): 12 Min. Konzeption, 56 Min. Ausformulierung, 12 Min. stilistische Endredaktion.',
    ],
    redemittel: [
      { de: 'Es greift zu kurz, dieses Phänomen ausschließlich auf … zurückzuführen.', ar: 'من القصور إرجاع هذه الظاهرة حصرياً إلى ...' },
      { de: 'Gleichwohl muss eingeräumt werden, dass …', ar: 'ومع ذلك لا بد من الإقرار بأن ...' },
    ],
    criteriaOverviewDe: [
      'Nahezu fehlerfreie Grammatik und Orthografie',
      'Hohe stilistische Varianz und Registertreue',
      'Souveräne, tiefgründige Argumentation',
    ],
    modelTask: {
      id: 'mt-telc-c2',
      partLabelDe: 'Schriftlicher Ausdruck · Original-GoGermany-Übung C2',
      titleDe: 'Essay: Beschleunigung und kulturelle Aufmerksamkeit',
      titleAr: 'مقال C2: التسارع الرقمي والانتباه الثقافي',
      instructionsDe:
        'Verfassen Sie einen differenzierten Kommentar zur Frage, ob kurze digitale Formate unsere Fähigkeit zur vertieften Lektüre dauerhaft verändern.',
      instructionsAr: 'اكتب تعليقاً تحليلياً متوازناً حول أثر المحتوى الرقمي القصير في قدرتنا على القراءة العميقة.',
      promptTextDe: 'C2-Essay · ca. 400 Wörter',
      modelSolutionDe:
        'Die Klage über schwindende Konzentrationsfähigkeit ist kulturhistorisch keineswegs neu; schon die Verbreitung von Zeitungen im 19. Jahrhundert rief ähnliche Befürchtungen hervor. Gleichwohl weist die heutige Ökonomie fragmentierter Kurzformate eine neue Qualität auf: Algorithmen belohnen unmittelbare Reize statt langsamer Reflexion. Dennoch wäre ein pauschaler Kulturpessimismus verfehlt — entscheidend ist vielmehr eine bewusste Medienbildung, die neben schnellem Informationsabruf Räume für ungestörte Tiefenlektüre verteidigt.',
      modelSolutionAr:
        'يضع النموذج الظاهرة في سياقها التاريخي، ثم يبرز خصوصية الخوارزميات الحديثة دون الوقوع في التشاؤم المطلق، ويخلص إلى أهمية التربية الإعلامية الواعية.',
      evaluationChecklistDe: [
        'Eigenständige rhetorische Eröffnung',
        'Differenzierte Abwägung ohne Schwarz-Weiß-Denken',
        'Gehobene Lexik und präzise Kohäsion',
      ],
    },
    practiceItems: [
      {
        id: 'ex-telc-c2-1',
        promptDe: 'Wodurch zeichnet sich ein herausragender C2-Essay aus?',
        promptAr: 'بمَ يتميز مقال C2 المتفوق؟',
        options: [
          'Stilistische Präzision, differenzierte Abwägung und natürliche gehobene Kollokationen',
          'Kurze Hauptsätze ohne Verknüpfung',
          'Rein umgangssprachliche Wendungen',
          'Wiederholung desselben Arguments in jedem Absatz',
        ],
        correctAnswer: 'Stilistische Präzision, differenzierte Abwägung und natürliche gehobene Kollokationen',
        explanationDe: 'Auf C2 zählen Nuancierung, gedankliche Tiefe und registersichere Sprache.',
        explanationAr: 'المعيار في C2 هو الدقة والعمق الفكري والانضباط الأسلوبي.',
      },
    ],
  },

  // ===================== GOETHE A1 – C2 (GDS) =====================
  {
    id: 'guide-goethe-A1',
    provider: 'goethe',
    level: 'A1',
    officialNameDe: 'Goethe-Zertifikat A1: Start Deutsch 1',
    officialNameAr: 'شهادة غوته A1: Start Deutsch 1',
    isModular: false,
    totalDurationDe: 'ca. 80 Min. (Hören 20, Lesen 25, Schreiben 20, Sprechen 15 Min.)',
    overviewDe:
      'Gemeinsam mit telc entwickeltes, weltweit anerkanntes Basis-Zertifikat (häufig für Ehegattennachzug / Visum). Prüft Hören, Lesen, Schreiben (Formular + kurze Nachricht) und Sprechen.',
    overviewAr:
      'شهادة أساسية معترف بها عالمياً (وتُطلب غالباً للمّ الشمل والتأشيرة)، تختبر الاستماع والقراءة والكتابة والمحادثة.',
    parts: [
      { partDe: 'Hören (Teil 1–3)', durationDe: '20 Min.', taskTypesDe: 'Kurze Gespräche (2x), Durchsagen (1x), Telefonansagen (2x)', strategyDe: 'Zahlen, Namen und Zeiten genau mitnotieren.', strategyAr: 'دوّن الأرقام والأسماء والأوقات بدقة.' },
      { partDe: 'Lesen (Teil 1–3)', durationDe: '25 Min.', taskTypesDe: 'Kurze Briefe, Web-Anzeigen, Schilder', strategyDe: 'Schlüsselwörter in Frage und Text abgleichen.', strategyAr: 'طابق الكلمات المفتاحية بين السؤال والنص.' },
      { partDe: 'Schreiben (Teil 1–2)', durationDe: '20 Min.', taskTypesDe: 'Formular ausfüllen + kurze E-Mail (ca. 30 Wörter)', strategyDe: 'Alle 3 Punkte klar abdecken + Anrede & Gruß.', strategyAr: 'تغطية النقاط الثلاث مع التحية والخاتمة.' },
      { partDe: 'Sprechen (Teil 1–3)', durationDe: '15 Min.', taskTypesDe: 'Vorstellen, Fragen stellen, Bitten äußern', strategyDe: 'Höflich mit „bitte“ und „danke“ reagieren.', strategyAr: 'استخدم عبارات اللطف bitte و danke بوضوح.' },
    ],
    timeManagementDe: ['Pro Aufgabe im Lesen max. 8 Minuten einplanen und 2 Minuten zum Übertragen lassen.'],
    redemittel: [
      { de: 'Ich komme aus … und wohne in …', ar: 'أنا من ... وأسكن في ...' },
      { de: 'Können Sie das bitte wiederholen?', ar: 'هل يمكنك إعادة ذلك من فضلك؟' },
    ],
    criteriaOverviewDe: ['Verständliche Erfüllung der Aufgaben', 'Kein Sprachbausteine-Teil — Fokus auf direkte Kommunikation'],
    modelTask: {
      id: 'mt-goethe-a1',
      partLabelDe: 'Schreiben Teil 2 · Original-GoGermany-Übung',
      titleDe: 'Anfrage an die Touristeninformation in München',
      titleAr: 'رسالة استفسار إلى مكتب السياحة في ميونخ',
      instructionsDe:
        'Sie möchten im August nach München fahren. Schreiben Sie an die Touristeninformation: 1) Wann kommen Sie? 2) Bitten Sie um Infos zu Hotels. 3) Fragen Sie nach Stadtführungen.',
      instructionsAr: 'تريد السفر إلى ميونخ في أغسطس. اكتب لمكتب السياحة: متى تصل؟ اطلب معلومات عن الفنادق واسأل عن الجولات السياحية.',
      promptTextDe: 'An: info@muenchen-beispiel.de',
      modelSolutionDe:
        'Sehr geehrte Damen und Herren,\n\nich möchte vom 10. bis 15. August nach München kommen. Können Sie mir bitte Informationen über günstige Hotels schicken? Gibt es im August auch Stadtführungen?\n\nVielen Dank und freundliche Grüße\nSalma Benali',
      modelSolutionAr:
        'السادة المحترمون، أود زيارة ميونخ من 10 إلى 15 أغسطس. هل يمكنكم إرسال معلومات عن فنادق مناسبة؟ وهل توجد جولات سياحية في أغسطس؟ مع أطيب التحيات، سلمى.',
      evaluationChecklistDe: ['Reisedatum genannt', 'Bitte um Hotelinfos', 'Frage nach Stadtführungen', 'Formelle Anrede/Gruß'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-a1-1',
        promptDe: 'Gibt es im Goethe-Zertifikat A1 einen separaten Prüfungsteil „Sprachbausteine“?',
        promptAr: 'هل يوجد قسم منفصل لـ Sprachbausteine في شهادة غوته A1؟',
        options: ['Nein, geprüft werden Lesen, Hören, Schreiben und Sprechen.', 'Ja, 45 Minuten Grammatiktest.', 'Nur im mündlichen Teil.', 'Nur für Studierende.'],
        correctAnswer: 'Nein, geprüft werden Lesen, Hören, Schreiben und Sprechen.',
        explanationDe: 'Goethe-Prüfungen prüfen auf allen Stufen die vier Fertigkeiten ohne separaten Sprachbausteine-Teil.',
        explanationAr: 'تركز امتحانات غوته في جميع المستويات على المهارات الأربع الأساسية دون قسم Sprachbausteine.',
      },
    ],
  },
  {
    id: 'guide-goethe-A2',
    provider: 'goethe',
    level: 'A2',
    officialNameDe: 'Goethe-Zertifikat A2',
    officialNameAr: 'شهادة غوته A2',
    isModular: false,
    totalDurationDe: 'ca. 105 Min. (Lesen 30, Hören 30, Schreiben 30, Sprechen 15 Min.)',
    overviewDe:
      'Prüft vier eigenständige Fertigkeiten ohne Sprachbausteine: alltagsnahe Artikel, Anzeigen, SMS & E-Mail schreiben (2 Aufgaben!) sowie ein strukturiertes Partnergespräch.',
    overviewAr:
      'يختبر المهارات الأربع الأساسية مع مهمتي كتابة (رسالة قصيرة + بريد إلكتروني رسمي/شبه رسمي) ومحادثة ثنائية.',
    parts: [
      { partDe: 'Lesen (Teil 1–4)', durationDe: '30 Min.', taskTypesDe: 'Zeitungsartikel, Informationstafel, E-Mail, Web-Anzeigen', strategyDe: 'Teil 4 (Anzeigen) zuerst nach Ausschlusskriterien filtern.', strategyAr: 'استبعد الإعلانات غير المناسبة بسرعة في القسم الرابع.' },
      { partDe: 'Hören (Teil 1–4)', durationDe: '30 Min.', taskTypesDe: 'Alltagsnachrichten, Gespräch, Kurzdialoge, Radio-Interview', strategyDe: 'In Teil 4 (Interview) genau auf „Ja/Nein“-Signale achten.', strategyAr: 'في المقابلة الإذاعية انتبه جيداً لمؤشرات الموافقة والرفض.' },
      { partDe: 'Schreiben (Teil 1 & 2)', durationDe: '30 Min.', taskTypesDe: 'SMS an Freund (20–30 Wörter) + formelle E-Mail (30–40 Wörter)', strategyDe: 'Register sauber trennen: Teil 1 informell („du“), Teil 2 formell („Sie“).', strategyAr: 'افصل الأسلوب بوضوح: القسم الأول غير رسمي والثاني رسمي.' },
      { partDe: 'Sprechen (Teil 1–3)', durationDe: '15 Min.', taskTypesDe: 'Fragen stellen, Über sich erzählen (Themenkarte), Termin vereinbaren', strategyDe: 'In Teil 3 den eigenen Kalender kurz vergleichen und 2 Gegenvorschläge nennen.', strategyAr: 'في تحديد الموعد قدّم بديلين واضحين عند تعارض الوقت.' },
    ],
    timeManagementDe: ['Schreiben: 10 Min. für die SMS, 18 Min. für die formelle E-Mail, 2 Min. Kontrolle.'],
    redemittel: [
      { de: 'Am Dienstag geht es leider nicht, aber wie wäre es am Mittwoch um 17 Uhr?', ar: 'الثلاثاء غير مناسب للأسف، ما رأيك في الأربعاء الساعة الخامسة؟' },
    ],
    criteriaOverviewDe: ['Zwei getrennte Schreibaufgaben vollständig bearbeitet', 'Passender Ton (informell vs. formell)'],
    modelTask: {
      id: 'mt-goethe-a2',
      partLabelDe: 'Schreiben Teil 1 · SMS (Original-GoGermany-Übung)',
      titleDe: 'Verspätung per SMS mitteilen',
      titleAr: 'إبلاغ صديق بالتأخر عبر رسالة نصية',
      instructionsDe:
        'Sie sind mit Ihrer Freundin Sara verabredet, kommen aber 20 Minuten zu spät. Schreiben Sie eine SMS: 1) Entschuldigen Sie sich 2) Nennen Sie den Grund 3) Schlagen Sie einen Treffpunkt vor.',
      instructionsAr: 'لديك موعد مع صديقتك سارة لكنك ستتأخر 20 دقيقة. اعتذر واذكر السبب واقترح مكاناً للقاء.',
      promptTextDe: 'SMS · ca. 25–30 Wörter',
      modelSolutionDe:
        'Liebe Sara, es tut mir sehr leid, aber ich komme 20 Minuten später, weil mein Bus im Stau steht. Warte bitte schon im Café neben dem Bahnhof auf mich! Bis gleich, Amina',
      modelSolutionAr:
        'عزيزتي سارة، أعتذر جداً، سأتأخر 20 دقيقة لأن الحافلة عالقة في الازدحام. انتظريني من فضلك في المقهى بجانب المحطة! أراكِ قريباً، أمينة.',
      evaluationChecklistDe: ['Entschuldigung + Grund + Treffpunkt vorhanden', 'Natürlicher SMS-Ton'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-a2-1',
        promptDe: 'Wie viele Schreibaufgaben umfasst das Goethe-Zertifikat A2?',
        promptAr: 'كم مهمة كتابة يتضمنها امتحان غوته A2؟',
        options: ['2 Aufgaben (SMS + E-Mail)', '1 Aufgabe', '4 Aufgaben', 'Keine Schreibaufgabe'],
        correctAnswer: '2 Aufgaben (SMS + E-Mail)',
        explanationDe: 'Goethe A2 prüft eine kurze informelle SMS und eine kurze formelle E-Mail.',
        explanationAr: 'يتكون قسم الكتابة في غوته A2 من رسالة قصيرة غير رسمية وبريد إلكتروني رسمي.',
      },
    ],
  },
  {
    id: 'guide-goethe-B1',
    provider: 'goethe',
    level: 'B1',
    officialNameDe: 'Goethe-Zertifikat B1 (Modular)',
    officialNameAr: 'شهادة غوته B1 (نظام الوحدات المستقلة)',
    isModular: true,
    totalDurationDe: 'ca. 180 Min. (4 Module: Lesen 65, Hören 40, Schreiben 60, Sprechen 15 Min.)',
    overviewDe:
      'Vollständig modular aufgebaut — jedes der 4 Module kann einzeln abgelegt oder wiederholt werden. Im Schreiben gibt es 3 Aufgaben: persönliche E-Mail, Forumsbeitrag (Meinung) und kurze formelle Entschuldigung.',
    overviewAr:
      'امتحان مجزأ بالكامل إلى 4 وحدات مستقلة. يتضمن قسم الكتابة 3 مهام: بريد إلكتروني شخصي، تعليق برأي في منتدى، ورسالة اعتذار رسمية قصيرة.',
    parts: [
      { partDe: 'Modul Lesen (Teil 1–5)', durationDe: '65 Min.', taskTypesDe: 'Blog/Tagebuch, Presseartikel, Anzeigen, Lesermeinungen, Hausordnung', strategyDe: 'Teil 4 (Lesermeinungen: Ja/Nein) konzentriert auf klare Bewertungsverben prüfen.', strategyAr: 'في القسم الرابع ركّز على عبارات التأييد والرفض الواضحة.' },
      { partDe: 'Modul Hören (Teil 1–4)', durationDe: '40 Min.', taskTypesDe: 'Kurze Ansagen (2x), Führung (1x), Gespräch (1x), Radiodiskussion (2x)', strategyDe: 'In Teil 4 drei Stimmen (Moderator + 2 Gäste) sauber unterscheiden.', strategyAr: 'في النقاش الإذاعي ميّز جيداً بين أصوات المتحدثين الثلاثة.' },
      { partDe: 'Modul Schreiben (3 Aufgaben)', durationDe: '60 Min.', taskTypesDe: '1) Persönliche E-Mail (~80 W.), 2) Meinung im Forum (~80 W.), 3) Formelle E-Mail (~40 W.)', strategyDe: 'Zeit fest aufteilen: 20 Min. Teil 1, 25 Min. Teil 2, 15 Min. Teil 3.', strategyAr: 'قسّم الساعة بدقة: 20 دقيقة للأولى، 25 للثانية، 15 للثالثة.' },
      { partDe: 'Modul Sprechen (Teil 1–3)', durationDe: '15 Min. (15 Min. Vorb.)', taskTypesDe: 'Gemeinsam planen, Präsentation (5 Folien-Punkte), Rückmeldung & Fragen', strategyDe: 'Alle 5 Folienpunkte (Einleitung, Erfahrung, Heimatland, Vor-/Nachteile, Schluss) abdecken.', strategyAr: 'غطّ جميع نقاط الشرائح الخمس بوضوح وتسلسل.' },
    ],
    timeManagementDe: ['Schreiben: Nie mehr als 25 Min. auf den Forumsbeitrag verwenden, damit Teil 3 nicht zu kurz kommt.'],
    redemittel: [
      { de: 'Zu diesem Thema möchte ich sagen, dass …', ar: 'بخصوص هذا الموضوع أود أن أقول إن ...' },
      { de: 'In meinem Heimatland ist die Situation etwas anders, denn …', ar: 'في بلدي الوضع مختلف قليلاً لأن ...' },
    ],
    criteriaOverviewDe: ['Modularer Bestehensnachweis: je Modul mind. 60 %', 'Klare Struktur bei Präsentation und Forumsbeitrag'],
    modelTask: {
      id: 'mt-goethe-b1',
      partLabelDe: 'Schreiben Aufgabe 2 · Forumsbeitrag (Original-GoGermany-Übung)',
      titleDe: 'Meinung zum Thema „Lernen mit Lern-Apps“',
      titleAr: 'كتابة رأي في منتدى حول التعلم عبر التطبيقات',
      instructionsDe:
        'Schreiben Sie einen Forumsbeitrag (ca. 80 Wörter): Wie finden Sie das Lernen mit Smartphone-Apps? Nennen Sie Vorteile, Nachteile und Ihre persönliche Erfahrung.',
      instructionsAr: 'اكتب تعليقاً في منتدى (80 كلمة) حول رأيك في التعلم عبر التطبيقات مع الإيجابيات والسلبيات وتجربتك الشخصية.',
      promptTextDe: 'Online-Forum · ca. 80 Wörter',
      modelSolutionDe:
        'Ich finde das Lernen mit Sprach-Apps sehr praktisch, weil man jederzeit und überall üben kann — zum Beispiel im Bus oder in der Pause. Ein großer Vorteil ist, dass man täglich neue Wörter wiederholen kann. Allerdings ersetzen Apps keinen echten Unterricht, denn beim freien Sprechen braucht man direkte Rückmeldung von einer Lehrkraft. Ich nutze selbst jeden Abend 15 Minuten eine App für Wortschatz und besuche zusätzlich einen Kurs. Diese Kombination funktioniert für mich am besten.',
      modelSolutionAr:
        'أرى أن التعلم عبر التطبيقات عملي جداً لمرونته وإمكانية المراجعة اليومية، لكنه لا يغني عن التواصل المباشر مع المعلم، لذا أجمع بين التطبيق والدورة.',
      evaluationChecklistDe: ['Eigene Meinung + Vorteil + Nachteil + Erfahrung', 'Ca. 80 Wörter sauber strukturiert'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-b1-1',
        promptDe: 'Wie viele Schreibaufgaben hat das Modul Schreiben im Goethe-Zertifikat B1?',
        promptAr: 'كم مهمة كتابة في وحدة الكتابة لامتحان غوته B1؟',
        options: ['3 Aufgaben', '1 Aufgabe', '5 Aufgaben', '2 Aufgaben'],
        correctAnswer: '3 Aufgaben',
        explanationDe: 'Goethe B1 Schreiben besteht aus persönlicher E-Mail, Forumsbeitrag und kurzer formeller Nachricht.',
        explanationAr: 'يتكون من 3 مهام: بريد شخصي، تعليق في منتدى، ورسالة رسمية قصيرة.',
      },
    ],
  },
  {
    id: 'guide-goethe-B2',
    provider: 'goethe',
    level: 'B2',
    officialNameDe: 'Goethe-Zertifikat B2 (Modular)',
    officialNameAr: 'شهادة غوته B2 (نظام الوحدات)',
    isModular: true,
    totalDurationDe: 'ca. 190 Min. (Lesen 65, Hören 40, Schreiben 75, Sprechen 15 Min.)',
    overviewDe:
      'Vollständig modular (4 Module). Im Schreiben verfassen Sie einen argumentativen Forumsbeitrag (~150 Wörter) und eine formelle Nachricht/Entschuldigung/Bitte (~100 Wörter). Im Sprechen halten Sie einen Kurzvortrag und führen eine Kontrovers-Diskussion.',
    overviewAr:
      'نظام وحدات كامل (4 وحدات). في الكتابة: مقال رأي في منتدى (150 كلمة) ورسالة رسمية مهنية (100 كلمة). في المحادثة: عرض قصير ومناظرة.',
    parts: [
      { partDe: 'Modul Lesen (Teil 1–5)', durationDe: '65 Min.', taskTypesDe: '4 Meinungen zuordnen, Textlücken, Sachtext MC, Kommentare, Regeln/Ordnung', strategyDe: 'Teil 2 (Absätze einfügen) über Referenzwörter („dieses Verfahren“, „dort“) lösen.', strategyAr: 'في القسم الثاني اعتمد على كلمات الإحالة لربط الفقرات المفقودة.' },
      { partDe: 'Modul Hören (Teil 1–4)', durationDe: '40 Min.', taskTypesDe: '5 kurze Beiträge (1x), Interview (2x), Gespräch (1x), Vortrag (2x)', strategyDe: 'Bei Teil 1 und 3 (einmal hören) absolut fokussiert bleiben.', strategyAr: 'القسمان الأول والثالث يُسمعان مرة واحدة فقط.' },
      { partDe: 'Modul Schreiben (Teil 1 & 2)', durationDe: '75 Min.', taskTypesDe: 'Forumsbeitrag (ca. 150 W.) + formelle Nachricht im Berufs-/Kurskontext (ca. 100 W.)', strategyDe: '45 Min. für Teil 1 (4 Inhaltspunkte), 25 Min. für Teil 2, 5 Min. Kontrolle.', strategyAr: '45 دقيقة للجزء الأول و25 للثاني و5 للمراجعة.' },
      { partDe: 'Modul Sprechen (Teil 1 & 2)', durationDe: '15 Min. (15 Min. Vorb.)', taskTypesDe: 'Vortrag (ca. 4 Min. + Nachfragen) + Diskussion zu einem kontroversen Thema', strategyDe: 'Im Vortrag mehrere Alternativen nennen, Vor- und Nachteile abwägen und klar abschließen.', strategyAr: 'اذكر بدائل متعددة ووازن بين الإيجابيات والسلبيات بوضوح.' },
    ],
    timeManagementDe: ['Teil 1 und 2 im Schreiben sauber gewichten (60 % / 40 % der Punkte).'],
    redemittel: [
      { de: 'Ein wesentlicher Vorteil dieser Maßnahme besteht darin, dass …', ar: 'تكمن ميزة أساسية لهذا الإجراء في أن ...' },
      { de: 'Aufgrund der genannten Gründe plädiere ich dafür, …', ar: 'بناءً على الأسباب المذكورة أؤيد ...' },
    ],
    criteriaOverviewDe: ['Präzise Argumentationskette im Forumsbeitrag', 'Höfliches, lösungsorientiertes Register in Teil 2'],
    modelTask: {
      id: 'mt-goethe-b2',
      partLabelDe: 'Schreiben Teil 1 · Forumsbeitrag (Original-GoGermany-Übung)',
      titleDe: 'Autofreie Innenstädte — sinnvoll oder unrealistisch?',
      titleAr: 'مراكز المدن الخالية من السيارات — فكرة ناجحة أم غير واقعية؟',
      instructionsDe:
        'Äußern Sie Ihre Meinung zu autofreien Innenstädten (~150 Wörter): 1) Ihre Position 2) Gründe für die hohe Verkehrsbelastung 3) Alternativen zum Auto 4) Vorteile dieser Alternativen.',
      instructionsAr: 'عبّر عن رأيك حول مراكز المدن الخالية من السيارات: موقفك، أسباب الازدحام، البدائل، وفوائدها.',
      promptTextDe: 'Goethe B2 Stil · ca. 150 Wörter',
      modelSolutionDe:
        'Die Diskussion über autofreie Innenstädte halte ich für äußerst wichtig, da Lebensqualität und Klimaschutz in Großstädten immer stärker unter dem Verkehr leiden. Meiner Ansicht nach sollten zumindest historische Zentren schrittweise vom privaten Autoverkehr entlastet werden.\n\nEin Hauptgrund für die hohe Verkehrsbelastung liegt darin, dass viele Pendler auf das eigene Auto angewiesen sind, weil Verbindungen aus dem Umland noch nicht zuverlässig genug getaktet sind.\n\nAls wirksame Alternativen bieten sich ein dichter ausgebauter öffentlicher Nahverkehr, sichere Fahrradwege sowie Park-and-Ride-Anlagen am Stadtrand an. Diese Lösungen bieten den großen Vorteil, dass Lärm und Abgase spürbar sinken und Fußgänger sowie Einzelhandel von attraktiveren Plätzen profitieren.\n\nZusammenfassend lässt sich sagen, dass autofreie Zentren realistisch sind, sofern zuvor gute Mobilitätsalternativen geschaffen werden.',
      modelSolutionAr:
        'يعرض النموذج موقفاً مؤيداً للتقليص التدريجي للسيارات في مراكز المدن مع توضيح أسباب الازدحام وتقديم بدائل عملية كالنقل العام والدراجات ومواقف الأطراف.',
      evaluationChecklistDe: ['Alle 4 Leitpunkte strukturiert bearbeitet', 'B2-Konnektoren (da, weil, sofern, zusammenfassend)'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-b2-1',
        promptDe: 'Kann man beim Goethe-Zertifikat B2 einzelne Module getrennt ablegen?',
        promptAr: 'هل يمكن اجتياز وحدات غوته B2 بشكل منفصل؟',
        options: ['Ja, alle 4 Module (Lesen, Hören, Schreiben, Sprechen) sind einzeln ablegbar.', 'Nein, nur als Komplettpaket.', 'Nur Lesen und Schreiben.', 'Nur im Ausland.'],
        correctAnswer: 'Ja, alle 4 Module (Lesen, Hören, Schreiben, Sprechen) sind einzeln ablegbar.',
        explanationDe: 'Goethe B1, B2, C1 und C2 (GDS) sind modular aufgebaut.',
        explanationAr: 'شهادات غوته من B1 إلى C2 تعتمد نظام الوحدات المستقلة.',
      },
    ],
  },
  {
    id: 'guide-goethe-C1',
    provider: 'goethe',
    level: 'C1',
    officialNameDe: 'Goethe-Zertifikat C1 (Modular)',
    officialNameAr: 'شهادة غوته C1 (نظام الوحدات)',
    isModular: true,
    totalDurationDe: 'ca. 205 Min. (Lesen 65, Hören 40, Schreiben 75, Sprechen 25 Min.)',
    overviewDe:
      'Modular aufgebautes Hochschul- und Berufszertifikat auf hohem Niveau: komplexe Sach- und Kommentartexte, Podcasts/Vorträge, zwei anspruchsvolle Schreibaufgaben (Diskussionsbeitrag + formelle E-Mail) sowie Vortrag & Diskussion.',
    overviewAr:
      'شهادة جامعية ومهنية متقدمة بنظام الوحدات: نصوص تحليلية معقدة، محاضرات، مهمتا كتابة متقدمتان، وعرض ونقاش.',
    parts: [
      { partDe: 'Modul Lesen (Teil 1–4)', durationDe: '65 Min.', taskTypesDe: 'Wortschatz/Lückentext im Sachtext, Kommentar-Analyse, Textrekonstruktion, Expertenmeinungen', strategyDe: 'Kollokationen und Textverweise präzise prüfen.', strategyAr: 'دقّق في التلازمات اللفظية والروابط السياقية.' },
      { partDe: 'Modul Hören (Teil 1–4)', durationDe: '40 Min.', taskTypesDe: 'Podcasts, Interviews, Gesprächsrunde, wissenschaftlicher Vortrag', strategyDe: 'Zwischen Beispielen und Hauptthesen unterscheiden.', strategyAr: 'ميّز بين الأمثلة الفرعية والأطروحة الرئيسية.' },
      { partDe: 'Modul Schreiben (Teil 1 & 2)', durationDe: '75 Min.', taskTypesDe: 'Diskussionsbeitrag (~230 W.) + formelle Anfrage/Stellungnahme (~120 W.)', strategyDe: '45 Min. Teil 1, 22 Min. Teil 2, 8 Min. Korrektur.', strategyAr: '45 دقيقة للأولى و22 للثانية و8 للمراجعة.' },
      { partDe: 'Modul Sprechen (Teil 1 & 2)', durationDe: 'ca. 20–25 Min.', taskTypesDe: 'Kurzvortrag zu einem Thema + vertiefende Diskussion', strategyDe: 'Klar gliedern, differenzieren und flexibel auf Nachfragen eingehen.', strategyAr: 'نظّم عرضك بوضوح وتعامل بمرونة مع الأسئلة.' },
    ],
    timeManagementDe: ['Im Lesen nicht zu lange an einer einzelnen Lücke hängen bleiben; am Ende gezielt zurückkehren.'],
    redemittel: [
      { de: 'Diese Entwicklung wirft die grundlegende Frage auf, inwiefern …', ar: 'يطرح هذا التطور السؤال الجوهري حول مدى ...' },
    ],
    criteriaOverviewDe: ['Hohe lexikalische Präzision', 'Strukturierte Kohärenz und komplexe Satzgefüge'],
    modelTask: {
      id: 'mt-goethe-c1',
      partLabelDe: 'Schreiben Teil 1 · Diskussionsbeitrag (Original-GoGermany-Übung)',
      titleDe: 'Ehrenamtliches Engagement als Pflichtjahr?',
      titleAr: 'العمل التطوعي كسنة إلزامية: مع أم ضد؟',
      instructionsDe:
        'Verfassen Sie einen strukturierten Diskussionsbeitrag (~230 Wörter) zu Chancen, Bedenken und Alternativen eines sozialen Pflichtjahres.',
      instructionsAr: 'اكتب مساهمة نقاشية منظمة حول الفرص والتحفظات والبدائل لمقترح السنة الاجتماعية الإلزامية.',
      promptTextDe: 'Goethe C1 Stil · ca. 230 Wörter',
      modelSolutionDe:
        'Die Idee eines verpflichtenden sozialen Jahres stößt regelmäßig auf kontroverse Reaktionen. Befürworter versprechen sich davon mehr gesellschaftlichen Zusammenhalt sowie dringend benötigte Entlastung in Pflege- und Bildungseinrichtungen.\n\nGleichwohl sprechen gewichtige Gründe gegen einen Zwang: Freiwilliges Engagement lebt gerade von intrinsischer Motivation, während eine Verpflichtung den Berufseinstieg verzögern und strukturellen Fachkräftemangel kaum dauerhaft beheben würde.\n\nSinnvoller erscheint daher ein finanziell attraktiv ausgestattetes Freiwilligenjahr mit klarer Anerkennung für Studium und Ausbildung.',
      modelSolutionAr:
        'يناقش النموذج مزايا تعزيز التماسك الاجتماعي مقابل إشكالية الإكراه وتأخير دخول سوق العمل، ويقترح بديلاً تحفيزياً طوعياً.',
      evaluationChecklistDe: ['Differenzierte Pro/Kontra-Abwägung', 'C1-Wortschatz und präzise Konnektoren'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-c1-1',
        promptDe: 'Welche Fertigkeiten umfasst das aktuelle Goethe-Zertifikat C1?',
        promptAr: 'ما الوحدات التي يشملها امتحان غوته C1 الحالي؟',
        options: [
          '4 einzelne Module: Lesen, Hören, Schreiben, Sprechen',
          'Nur Lesen und Grammatik',
          'Nur eine mündliche Prüfung',
          'Nur Übersetzungstests',
        ],
        correctAnswer: '4 einzelne Module: Lesen, Hören, Schreiben, Sprechen',
        explanationDe: 'Das Goethe-Zertifikat C1 ist vollständig modular in 4 Modulen aufgebaut.',
        explanationAr: 'يتألف غوته C1 من 4 وحدات مستقلة تماماً.',
      },
    ],
  },
  {
    id: 'guide-goethe-C2',
    provider: 'goethe',
    level: 'C2',
    officialNameDe: 'Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom (GDS)',
    officialNameAr: 'شهادة غوته C2: الدبلوم اللغوي الألماني الكبير (GDS)',
    isModular: true,
    totalDurationDe: 'ca. 210 Min. (Lesen 80, Hören 35, Schreiben 80, Sprechen 15 Min.)',
    overviewDe:
      'Das höchste Zertifikat des Goethe-Instituts, vollständig modular (4 Module). Anerkannt für Hochschulstudium und Lehrtätigkeit. Im Schreiben kombiniert Teil 1 präzise Textumformung (10 Sätze) mit Teil 2 (freier Essay zu einem allgemeinen oder literarischen Thema).',
    overviewAr:
      'أعلى شهادة من معهد غوته بنظام الوحدات الأربع. يجمع قسم الكتابة بين إعادة الصياغة الأسلوبية الدقيقة (10 جمل) وكتابة مقال موسع حول موضوع عام أو أدبي.',
    parts: [
      { partDe: 'Modul Lesen (Teil 1–4)', durationDe: '80 Min.', taskTypesDe: 'Feuilleton/Sachartikel, Textrekonstruktion, wissenschaftliche Rezensionen, Zuordnung', strategyDe: 'Feine ironische Zwischentöne und Argumentationsstrukturen genau erfassen.', strategyAr: 'التقط الفروق الأسلوبية الدقيقة والنبرة النقدية للكاتب.' },
      { partDe: 'Modul Hören (Teil 1–3)', durationDe: '35 Min.', taskTypesDe: 'Radiobeiträge (1x), Diskussionsrunde (1x), Experteninterview (2x)', strategyDe: 'Auch bei schnellem, natürlichem Sprechtempo die Kernaussage isolieren.', strategyAr: 'ركز على الجوهر الدلالي حتى مع سرعة الحديث الطبيعية.' },
      { partDe: 'Modul Schreiben (Teil 1 & 2)', durationDe: '80 Min.', taskTypesDe: 'Teil 1: 10 kontextgebundene Satzumformungen · Teil 2: Freier Essay (~350 W., Allgemein- oder Literaturthema)', strategyDe: 'Maximal 20 Min. für die 10 Umformungen, 60 Min. für den Essay!', strategyAr: 'خصّص 20 دقيقة كحد أقصى لإعادة الصياغة و60 دقيقة للمقال.' },
      { partDe: 'Modul Sprechen (Teil 1 & 2)', durationDe: '15 Min. (15 Min. Vorb.)', taskTypesDe: 'Strukturierter Kurzvortrag (5 Min.) + kontroverse Debatte mit fest zugewiesener Rolle', strategyDe: 'Auch eine zugewiesene Position, die nicht der eigenen Meinung entspricht, rhetorisch stark vertreten.', strategyAr: 'دافع عن الموقف الموكل إليك بحجج قوية حتى لو خالف رأيك الشخصي.' },
    ],
    timeManagementDe: ['Schreiben Teil 1 (Umformung) zügig abarbeiten, damit genug Raum für den stilistischen Feinschliff des Essays bleibt.'],
    redemittel: [
      { de: 'Es liegt auf der Hand, dass diese Entwicklung nicht ohne Folgen bleiben kann.', ar: 'من الجليّ أن هذا التطور لا يمكن أن يمر دون عواقب.' },
      { de: 'Dieser Perspektive möchte ich eine entscheidende Überlegung entgegenhalten …', ar: 'أمام هذا المنظور أود أن أطرح اعتباراً حاسماً مقابلاً ...' },
    ],
    criteriaOverviewDe: [
      'Präzise stilistische Äquivalenz bei der Textumformung (Teil 1)',
      'Eigenständiger, stilistisch geschliffener Essay (Teil 2)',
      'Souveräne Spontaneität und rhetorische Schärfe in der Debatte',
    ],
    modelTask: {
      id: 'mt-goethe-c2',
      partLabelDe: 'Schreiben Teil 1 · Satzumformung (Original-GoGermany-Übung)',
      titleDe: 'Stilistische Textumformung im GDS-Format',
      titleAr: 'تدريب إعادة الصياغة الأسلوبية على نمط GDS',
      instructionsDe:
        'Formen Sie den unterstrichenen Ausdruck sinngemäß mit dem vorgegebenen Schlüsselwort um:\n1) „Obwohl viele Bedenken geäußert wurden, hielt das Gremium am Plan fest.“ → (ungeachtet)\n2) „Das Problem lässt sich nicht kurzfristig lösen.“ → (Lösung / in Sicht)',
      instructionsAr: 'أعد صياغة الجملتين باستخدام الكلمات المفتاحية المعطاة مع الحفاظ التام على المعنى.',
      promptTextDe: 'Kontextgebundene Umformung · C2 GDS',
      modelSolutionDe:
        '1) Ungeachtet zahlreicher Bedenken hielt das Gremium am Plan fest.\n2) Eine kurzfristige Lösung des Problems ist nicht in Sicht.',
      modelSolutionAr:
        '1) بغض النظر عن التحفظات العديدة، تمسكت اللجنة بالخطة.\n2) لا يلوح في الأفق حل قريب للمشكلة.',
      evaluationChecklistDe: ['Bedeutung exakt erhalten', 'Kasus und Stil (Genitiv/Kollokation) fehlerfrei'],
    },
    practiceItems: [
      {
        id: 'ex-goethe-c2-1',
        promptDe: 'Woraus besteht das Modul Schreiben im Goethe-Zertifikat C2 (GDS)?',
        promptAr: 'مم يتكون قسم الكتابة في شهادة غوته C2 (GDS)؟',
        options: [
          'Teil 1: Textumformung (10 Sätze) und Teil 2: freier Essay (allgemeines oder literarisches Thema)',
          'Nur ein Formular ausfüllen',
          'Ein Diktat und eine SMS',
          'Ausschließlich Multiple-Choice-Fragen',
        ],
        correctAnswer: 'Teil 1: Textumformung (10 Sätze) und Teil 2: freier Essay (allgemeines oder literarisches Thema)',
        explanationDe: 'Diese Kombination aus präziser Umformung und freiem Essay ist das Markenzeichen des GDS.',
        explanationAr: 'الجمع بين إعادة الصياغة الدقيقة والمقال الحر هو السمة المميزة لشهادة GDS.',
      },
    ],
  },

  // ===================== ÖSD ZA1 – ZC2 =====================
  {
    id: 'guide-oesd-A1',
    provider: 'oesd',
    level: 'A1',
    officialNameDe: 'ÖSD Zertifikat A1 (ZA1)',
    officialNameAr: 'شهادة ÖSD A1 (ZA1)',
    isModular: false,
    totalDurationDe: 'ca. 75 Min. (Lesen 25, Hören 15, Schreiben 20, Sprechen 10–15 Min.)',
    overviewDe:
      'ÖSD ZA1 prüft grundlegende Alltagskommunikation im deutschsprachigen Raum (Österreich, Deutschland, Schweiz) mit alltagsnahen Situationen, Formular und kurzem Gespräch.',
    overviewAr:
      'يختبر ÖSD A1 التواصل اليومي الأساسي في النمسا وألمانيا وسويسرا مع قراءة إعلانات واستماع وملء استمارة ومحادثة بسيطة.',
    parts: [
      { partDe: 'Lesen (Aufgabe 1–3)', durationDe: '25 Min.', taskTypesDe: 'E-Mail, Anzeigen/Schilder, Alltagsinformationen', strategyDe: 'Auf regionale Alltagswörter (z. B. Jänner = Januar, Sessel = Stuhl) vorbereitet sein.', strategyAr: 'تعرّف على بعض المفردات النمساوية الشائعة مثل Jänner (يناير).' },
      { partDe: 'Hören (Aufgabe 1–3)', durationDe: 'ca. 15 Min.', taskTypesDe: 'Kurze Durchsagen, Gespräche, Telefoninfos', strategyDe: 'Zahlen und Uhrzeiten sofort mitschreiben.', strategyAr: 'دوّن الأرقام والأوقات فوراً.' },
      { partDe: 'Schreiben', durationDe: '20 Min.', taskTypesDe: 'Formular ausfüllen + kurze E-Mail/Postkarte', strategyDe: 'Alle Leitfragen vollständig beantworten.', strategyAr: 'أجب عن جميع الأسئلة الإرشادية بوضوح.' },
      { partDe: 'Sprechen (Aufgabe 1–3)', durationDe: '10–15 Min.', taskTypesDe: 'Sich vorstellen, Bildbeschreibung, Kurzer Alltagsdialog', strategyDe: 'Beim Bild klar beschreiben: Personen, Ort, Aktivität, Wetter.', strategyAr: 'في وصف الصورة اذكر الأشخاص والمكان والنشاط ببساطة.' },
    ],
    timeManagementDe: ['Bei der Bildbeschreibung ruhig 4–5 einfache, korrekte Hauptsätze sprechen.'],
    redemittel: [
      { de: 'Auf dem Bild sehe ich … / Die Person arbeitet / kauft ein.', ar: 'أرى في الصورة ... / الشخص يعمل / يتسوق.' },
    ],
    criteriaOverviewDe: ['Aufgabenbewältigung im Alltag', 'Verständliche Grundstrukturen'],
    modelTask: {
      id: 'mt-oesd-a1',
      partLabelDe: 'Sprechen · Bildbeschreibung (Original-GoGermany-Übung)',
      titleDe: 'Ein Alltagsbild im Café beschreiben',
      titleAr: 'وصف صورة يومية في مقهى',
      instructionsDe: 'Beschreiben Sie ein Bild mit zwei Personen in einem Café (4–5 einfache Sätze).',
      instructionsAr: 'صف صورة لشخصين في مقهى في 4 إلى 5 جمل بسيطة.',
      promptTextDe: 'ÖSD ZA1 Sprechen · Bildimpuls',
      modelSolutionDe:
        'Auf dem Bild sehe ich zwei Personen in einem Café. Sie sitzen an einem Tisch und trinken Kaffee. Die Frau lächelt und spricht mit dem Mann. Auf dem Tisch stehen zwei Tassen und ein Stück Kuchen. Es sieht gemütlich aus.',
      modelSolutionAr:
        'أرى في الصورة شخصين في مقهى يجلسان على طاولة ويشربان القهوة. المرأة تبتسم وتتحدث مع الرجل، وعلى الطاولة فنجانان وقطعة كعك.',
      evaluationChecklistDe: ['Ort, Personen, Handlung klar benannt', 'Korrekte A1-Verbposition'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-a1-1',
        promptDe: 'Welche Besonderheit kennzeichnet ÖSD-Prüfungen?',
        promptAr: 'ما السمة المميزة لامتحانات ÖSD؟',
        options: [
          'Sie berücksichtigen das plurizentrische Deutsch (Österreich, Deutschland, Schweiz).',
          'Sie prüfen nur Englisch.',
          'Sie gelten nur in Wien.',
          'Es gibt keinen Hörteil.',
        ],
        correctAnswer: 'Sie berücksichtigen das plurizentrische Deutsch (Österreich, Deutschland, Schweiz).',
        explanationDe: 'ÖSD-Texte und Hörbeiträge bilden realistisch den gesamten deutschsprachigen Raum ab.',
        explanationAr: 'تعكس امتحانات ÖSD التنوع اللغوي في النمسا وألمانيا وسويسرا وهي معترف بها دولياً.',
      },
    ],
  },
  {
    id: 'guide-oesd-A2',
    provider: 'oesd',
    level: 'A2',
    officialNameDe: 'ÖSD Zertifikat A2 (ZA2)',
    officialNameAr: 'شهادة ÖSD A2 (ZA2)',
    isModular: false,
    totalDurationDe: 'ca. 90 Min. (Lesen 30, Hören 15–20, Schreiben 30, Sprechen 10 Min.)',
    overviewDe:
      'ÖSD ZA2 deckt Alltags- und einfache Berufssituationen ab: Verstehen von Informationsbroschüren, Hörtexten aus D-A-CH, eine persönliche E-Mail und ein strukturiertes Gespräch inkl. Bildbeschreibung.',
    overviewAr:
      'يغطي ÖSD A2 المواقف اليومية والمهنية البسيطة مع فهم النصوص والمسموعات وكتابة رسالة ومحادثة ووصف صورة.',
    parts: [
      { partDe: 'Lesen (Aufgabe 1–3)', durationDe: '30 Min.', taskTypesDe: 'Kurztexte, Anzeigen, Infoblätter', strategyDe: 'Überschriften zuerst überfliegen, dann Details prüfen.', strategyAr: 'تصفح العناوين أولاً ثم تحقق من التفاصيل.' },
      { partDe: 'Hören (Aufgabe 1–3)', durationDe: 'ca. 20 Min.', taskTypesDe: 'Radio, Durchsagen, Alltagsgespräche', strategyDe: 'Unterschiedliche Akzente aus AT/DE/CH ruhig als normalen Klang trainieren.', strategyAr: 'تدرّب على سماع اللهجات القياسية في ألمانيا والنمسا وسويسرا بهدوء.' },
      { partDe: 'Schreiben', durationDe: '30 Min.', taskTypesDe: 'E-Mail mit 4 Leitpunkten (~60 Wörter)', strategyDe: 'Jeden Punkt mit 1–2 sauberen Sätzen beantworten.', strategyAr: 'أجب عن كل نقطة بجملة أو جملتين واضحتين.' },
      { partDe: 'Sprechen', durationDe: 'ca. 10 Min.', taskTypesDe: 'Vorstellung, Gemeinsam planen, Bild/Thema beschreiben', strategyDe: 'Vorschläge und Fragen aktiv einbringen.', strategyAr: 'قدّم اقتراحات واطرح أسئلة بتفاعل.' },
    ],
    timeManagementDe: ['Schreiben hat volle 30 Minuten — ideal zum sorgfältigen Korrekturlesen!'],
    redemittel: [{ de: 'Wollen wir uns am Nachmittag treffen?', ar: 'هل نلتقي بعد الظهر؟' }],
    criteriaOverviewDe: ['Verständlichkeit, Vollständigkeit der Leitpunkte, flüssiger A2-Dialog'],
    modelTask: {
      id: 'mt-oesd-a2',
      partLabelDe: 'Schreiben · Original-GoGermany-Übung',
      titleDe: 'E-Mail über einen neuen Sprachkurs in Wien',
      titleAr: 'رسالة بريد إلكتروني عن دورة لغة جديدة في فيينا',
      instructionsDe: 'Schreiben Sie einem Freund über Ihren neuen Deutschkurs: Wo ist der Kurs? Wie sind die Lehrer? Was machen Sie nach dem Unterricht? Laden Sie ihn ein.',
      instructionsAr: 'اكتب لصديق عن دورتك الجديدة: مكانها، المعلمون، ماذا تفعل بعد الدرس، وادعه للقاء.',
      promptTextDe: 'ÖSD ZA2 Schreiben · ca. 60 Wörter',
      modelSolutionDe:
        'Lieber Tariq,\n\nseit Montag besuche ich einen neuen Deutschkurs im Zentrum von Wien. Unsere Lehrerin ist sehr freundlich und erklärt die Grammatik super. Nach dem Unterricht lerne ich oft mit Kollegen in der Bibliothek oder wir trinken zusammen Kaffee. Hast du am Sonntag Zeit? Dann zeige ich dir gern die Stadt!\n\nViele Grüße\nOmar',
      modelSolutionAr:
        'عزيزي طارق، منذ الإثنين أحضر دورة ألمانية جديدة في وسط فيينا. المعلمة لطيفة جداً وبعد الدرس أدرس مع زملائي. هل لديك وقت يوم الأحد لأريك المدينة؟ تحياتي، عمر.',
      evaluationChecklistDe: ['Alle 4 Fragen beantwortet', 'Klares A2-Deutsch'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-a2-1',
        promptDe: 'Wie lange dauert der Schreibteil im ÖSD Zertifikat A2?',
        promptAr: 'كم مدة قسم الكتابة في شهادة ÖSD A2؟',
        options: ['30 Minuten', '10 Minuten', '90 Minuten', '5 Minuten'],
        correctAnswer: '30 Minuten',
        explanationDe: 'Für die Schreibaufgabe stehen 30 Minuten zur Verfügung.',
        explanationAr: 'تبلغ مدة قسم الكتابة 30 دقيقة.',
      },
    ],
  },
  {
    id: 'guide-oesd-B1',
    provider: 'oesd',
    level: 'B1',
    officialNameDe: 'ÖSD Zertifikat B1 (ZB1 · Modular)',
    officialNameAr: 'شهادة ÖSD B1 (نظام الوحدات)',
    isModular: true,
    totalDurationDe: 'ca. 180 Min. (4 Module: Lesen 65, Hören 40, Schreiben 60, Sprechen 15 Min.)',
    overviewDe:
      'Gemeinsam mit dem Goethe-Institut und der Universität Freiburg entwickelt — daher im Aufbau der 4 Module (Lesen, Hören, Schreiben mit 3 Aufgaben, Sprechen) eng verwandt mit Goethe B1, jedoch mit plurizentrischen Texten aus AT, DE und CH.',
    overviewAr:
      'طُوّر بالتعاون مع معهد غوته وجامعة فريبورغ السويسرية، لذا يشبه غوته B1 في نظام الوحدات الأربع، مع نصوص ومسموعات تمثل النمسا وألمانيا وسويسرا.',
    parts: [
      { partDe: 'Modul Lesen (Teil 1–5)', durationDe: '65 Min.', taskTypesDe: 'Blog, Sachtexte, Anzeigen, Meinungen, Regeln', strategyDe: 'Erst Fragen lesen, dann gezielt scannen.', strategyAr: 'اقرأ الأسئلة أولاً ثم ابحث بدقة في النص.' },
      { partDe: 'Modul Hören (Teil 1–4)', durationDe: '40 Min.', taskTypesDe: 'Ansagen, Vortrag, Gespräch, Diskussion', strategyDe: 'Österreichische/Schweizer Standardaussprache vorab im Training hören.', strategyAr: 'استمع مسبقاً لنماذج النطق النمساوي والسويسري القياسي.' },
      { partDe: 'Modul Schreiben (3 Aufgaben)', durationDe: '60 Min.', taskTypesDe: 'Persönliche E-Mail + Forumsmeinung + formelle Kurz-E-Mail', strategyDe: 'Klare Zeitaufteilung: 20 / 25 / 15 Minuten.', strategyAr: 'التقسيم الزمني: 20 / 25 / 15 دقيقة.' },
      { partDe: 'Modul Sprechen (Teil 1–3)', durationDe: '15 Min.', taskTypesDe: 'Gemeinsam planen, Präsentation, Fragen beantworten', strategyDe: 'Strukturierte Übergänge beim Präsentieren nutzen.', strategyAr: 'استخدم عبارات ربط واضحة أثناء العرض.' },
    ],
    timeManagementDe: ['Alle 4 Module sind unabhängig voneinander ablegbar.'],
    redemittel: [{ de: 'Ich möchte heute über das Thema … sprechen.', ar: 'أود اليوم التحدث عن موضوع ...' }],
    criteriaOverviewDe: ['Modularer Aufbau', 'Mindestens 60 % pro Modul zum Bestehen'],
    modelTask: {
      id: 'mt-oesd-b1',
      partLabelDe: 'Schreiben Aufgabe 3 · Formelle Entschuldigung (Original-GoGermany-Übung)',
      titleDe: 'Termin bei der Beratung verschieben',
      titleAr: 'تأجيل موعد في مكتب الاستشارات',
      instructionsDe: 'Sie haben morgen einen Beratungstermin bei Herrn Berger, können aber nicht kommen. Entschuldigen Sie sich, nennen Sie den Grund und bitten Sie um einen neuen Termin (~40 Wörter).',
      instructionsAr: 'لديك موعد غداً لدى السيد بيرغر ولا يمكنك الحضور. اعتذر، اذكر السبب، واطلب موعداً جديداً.',
      promptTextDe: 'Formelle E-Mail · ca. 40 Wörter',
      modelSolutionDe:
        'Sehr geehrter Herr Berger,\n\nleider muss ich unseren Termin morgen um 10 Uhr absagen, da ich plötzlich krank geworden bin. Es tut mir sehr leid. Könnten wir bitte einen neuen Termin für nächste Woche vereinbaren?\n\nMit freundlichen Grüßen\nHassan Idrissi',
      modelSolutionAr:
        'السيد بيرغر المحترم، يؤسفني إلغاء موعدنا غداً الساعة 10 بسبب مرض مفاجئ. هل يمكننا تحديد موعد جديد الأسبوع القادم؟ مع فائق الاحترام، حسن.',
      evaluationChecklistDe: ['Höfliche Absage + Grund + Bitte um neuen Termin'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-b1-1',
        promptDe: 'Mit welchen Partnern wurde das ÖSD Zertifikat B1 gemeinsam entwickelt?',
        promptAr: 'مع من طُوّر امتحان ÖSD B1 بشكل مشترك؟',
        options: ['Goethe-Institut und Universität Freiburg (CH)', 'Nur von einer Schule', 'Ohne Standardisierung', 'Nur für Kinder'],
        correctAnswer: 'Goethe-Institut und Universität Freiburg (CH)',
        explanationDe: 'ÖSD ZB1 ist Teil des gemeinsamen trinationalen B1-Zertifikats.',
        explanationAr: 'امتحان ÖSD B1 جزء من الشهادة المشتركة المعتمدة بين النمسا وألمانيا وسويسرا.',
      },
    ],
  },
  {
    id: 'guide-oesd-B2',
    provider: 'oesd',
    level: 'B2',
    officialNameDe: 'ÖSD Zertifikat B2 (ZB2)',
    officialNameAr: 'شهادة ÖSD B2 (ZB2)',
    isModular: true,
    totalDurationDe: 'ca. 200 Min. (2 Module: Schriftlich 180 Min. + Mündlich 15–20 Min.)',
    overviewDe:
      'ÖSD ZB2 besteht aus dem Modul Schriftliche Prüfung (Lesen inkl. Lückentext-Sprachbausteine, Hören, Schreiben mit 2 Aufgaben: formelle E-Mail & Stellungnahme) und dem Modul Mündliche Prüfung (Gespräch, Bildbeschreibung & Meinungsaustausch).',
    overviewAr:
      'يتكون ÖSD B2 من وحدتين: الامتحان الكتابي (قراءة تتضمن فراغات لغوية، استماع، وكتابة بمهمتين) والامتحان الشفهي (حوار، وصف صورة، وتبادل آراء).',
    parts: [
      { partDe: 'Lesen (inkl. Lückentext / Korrektur)', durationDe: '90 Min.', taskTypesDe: 'Globales & selektives Lesen, Überschriften, Lückentext (Sprachbausteine-Charakter)', strategyDe: 'In Aufgabe 4 (Wortlücken) genau auf Grammatikendungen und Kollokationen achten.', strategyAr: 'في المهمة الرابعة انتبه لنهايات الإعراب والتلازمات اللفظية.' },
      { partDe: 'Hören (Aufgabe 1 & 2)', durationDe: 'ca. 30 Min.', taskTypesDe: 'Radio-Interview (R/F) + Gespräch/Meinungen (MC)', strategyDe: 'Kernaussagen nicht mit Nebensätzen verwechseln.', strategyAr: 'ميّز بين الفكرة الأساسية والتفاصيل العابرة.' },
      { partDe: 'Schreiben (2 Aufgaben)', durationDe: '60 Min.', taskTypesDe: 'Formelle Beschwerde/Anfrage + Stellungnahme zu einem Thema (Wahl)', strategyDe: '30 Min. je Aufgabe; formale Struktur sauber einhalten.', strategyAr: '30 دقيقة لكل مهمة مع التزام دقيق بالبنية.' },
      { partDe: 'Mündliche Prüfung (3 Aufgaben)', durationDe: '15–20 Min.', taskTypesDe: 'Ratschläge geben (Gespräch), Bildbeschreibung & Interpretation, Meinungsaustausch', strategyDe: 'Bei der Bildbeschreibung erst beschreiben, dann interpretieren und auf eigene Erfahrung beziehen.', strategyAr: 'صف الصورة أولاً ثم فسّرها واربطها بتجربتك.' },
    ],
    timeManagementDe: ['Schriftliches und mündliches Modul können einzeln wiederholt werden.'],
    redemittel: [{ de: 'Das Bild symbolisiert meiner Meinung nach …', ar: 'ترمز الصورة في رأيي إلى ...' }],
    criteriaOverviewDe: ['Präzise Bildinterpretation im Sprechen', '2 komplette Schreibaufgaben in 60 Minuten'],
    modelTask: {
      id: 'mt-oesd-b2',
      partLabelDe: 'Mündlich Aufgabe 2 · Bildinterpretation (Original-GoGermany-Übung)',
      titleDe: 'Homeoffice und Work-Life-Balance anhand eines Bildes deuten',
      titleAr: 'تفسير صورة حول العمل عن بُعد والتوازن بين العمل والحياة',
      instructionsDe: 'Beschreiben und interpretieren Sie ein Bild: Eine Person arbeitet am Laptop am Küchentisch, während Kinder im Hintergrund spielen.',
      instructionsAr: 'صف وفسّر صورة لشخص يعمل على الحاسوب في المطبخ بينما يلعب الأطفال في الخلفية.',
      promptTextDe: 'ÖSD ZB2 Mündlich · Aufgabe 2',
      modelSolutionDe:
        'Auf dem Bild ist eine Person zu sehen, die am Küchentisch konzentriert am Laptop arbeitet, während im Hintergrund zwei Kinder spielen. Diese Szene verdeutlicht die Chancen und Herausforderungen des Homeoffice: Einerseits ermöglicht mobiles Arbeiten mehr Nähe zur Familie, andererseits verschwimmen die Grenzen zwischen Beruf und Freizeit. Meiner Erfahrung nach helfen feste Arbeitszeiten und klare Absprachen, beides gut zu vereinbaren.',
      modelSolutionAr:
        'توضح الصورة ميزة القرب من العائلة في العمل عن بعد مقابل تحدي تداخل حدود العمل والحياة الخاصة، مع أهمية تنظيم ساعات العمل بوضوح.',
      evaluationChecklistDe: ['Beschreibung → Interpretation → eigene Erfahrung'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-b2-1',
        promptDe: 'In wie viele Module ist das ÖSD Zertifikat B2 gegliedert?',
        promptAr: 'إلى كم وحدة ينقسم امتحان ÖSD B2؟',
        options: ['2 Module (Schriftliche Prüfung & Mündliche Prüfung)', '6 Module', 'Nur 1 Modul ohne Sprechen', '10 Module'],
        correctAnswer: '2 Module (Schriftliche Prüfung & Mündliche Prüfung)',
        explanationDe: 'ÖSD ZB2 wird in die Module Schriftliche Prüfung und Mündliche Prüfung gegliedert.',
        explanationAr: 'ينقسم إلى وحدتين: الكتابية والشفهية.',
      },
    ],
  },
  {
    id: 'guide-oesd-C1',
    provider: 'oesd',
    level: 'C1',
    officialNameDe: 'ÖSD Zertifikat C1 (ZC1)',
    officialNameAr: 'شهادة ÖSD C1 (ZC1)',
    isModular: true,
    totalDurationDe: 'ca. 220 Min. (Schriftlich ca. 205 Min. + Mündlich 15–20 Min.)',
    overviewDe:
      'ÖSD ZC1 weist fortgeschrittene akademische und berufliche Sprachkompetenz nach. Enthält Lesen inkl. Lückentext-Aufgabe, Hören, zwei anspruchsvolle Schreibaufgaben (Stellungnahme + Textzusammenfassung/Beschreibung) und eine mündliche Prüfung mit Kurzvortrag & Diskussion.',
    overviewAr:
      'تثبت ÖSD C1 كفاءة أكاديمية ومهنية متقدمة؛ وتشمل القراءة مع تمرين الفراغات، الاستماع، مهمتي كتابة متقدمتين، وعرضاً ومناقشة شفهية.',
    parts: [
      { partDe: 'Lesen (Aufgabe 1–4)', durationDe: '90 Min.', taskTypesDe: 'Wissenschafts-/Pressetexte, Zuordnung, Detailfragen, C1-Lückentext', strategyDe: 'Kontextuelle Grammatik- und Wortschatzlücken systematisch prüfen.', strategyAr: 'افحص فراغات القواعد والمفردات في سياق النص الكامل.' },
      { partDe: 'Hören', durationDe: 'ca. 40 Min.', taskTypesDe: 'Fachvortrag & Diskussionssendung', strategyDe: 'Strukturierte Stichpunkte zu Thesen und Beispielen machen.', strategyAr: 'دوّن رؤوس أقلام للأطروحات والأمثلة.' },
      { partDe: 'Schreiben (2 Aufgaben)', durationDe: '75 Min.', taskTypesDe: 'E-Mail/Beschwerde/Vorschlag + Stellungnahme/Erörterung mit Grafik oder Impuls', strategyDe: 'Grafik- oder Textimpulse sachlich einbinden.', strategyAr: 'وظّف المعطيات والنصوص المرفقة بموضوعية.' },
      { partDe: 'Sprechen', durationDe: '15–20 Min.', taskTypesDe: 'Problem besprechen + Kurzvortrag mit Grafiken/Thesen + Diskussion', strategyDe: 'Präzise Übergänge zwischen Datenbeschreibung und eigener Bewertung.', strategyAr: 'انتقل بسلاسة بين وصف البيانات والتقييم الشخصي.' },
    ],
    timeManagementDe: ['Im Schreiben 25 Min. für Aufgabe 1 und 45 Min. für Aufgabe 2 + 5 Min. Kontrolle.'],
    redemittel: [{ de: 'Die vorliegenden Zahlen verdeutlichen einen klaren Trend hin zu …', ar: 'توضح الأرقام المعروضة اتجاهاً واضحاً نحو ...' }],
    criteriaOverviewDe: ['Akademische Textkohärenz', 'Sichere Grafik- und Textauswertung'],
    modelTask: {
      id: 'mt-oesd-c1',
      partLabelDe: 'Schreiben · Grafik-Einleitung (Original-GoGermany-Übung)',
      titleDe: 'Entwicklung der Studienzahlen im MINT-Bereich einordnen',
      titleAr: 'تحليل تطور أعداد الطلاب في التخصصات العلمية والتقنية',
      instructionsDe: 'Formulieren Sie eine präzise C1-Einleitung und Bewertung zum Thema „Mehr Studierende in Informatik, weniger in klassischen Ingenieurfächern“.',
      instructionsAr: 'صغ مقدمة وتقييماً دقيقاً بمستوى C1 حول تزايد الإقبال على المعلوماتية وتراجعه في بعض التخصصات الهندسية التقليدية.',
      promptTextDe: 'ÖSD ZC1 Stil · Grafik-Auswertung',
      modelSolutionDe:
        'Die aktuelle Entwicklung der Einschreibungszahlen spiegelt den tiefgreifenden Strukturwandel auf dem europäischen Arbeitsmarkt wider: Während Informatikstudiengänge kontinuierlich Zuwächse verzeichnen, stagnieren traditionelle Ingenieurdisziplinen. Um zukünftigen Engpässen entgegenzuwirken, sollten Hochschulen interdisziplinäre Studiengänge stärken, die klassische Technik mit digitaler Kompetenz verbinden.',
      modelSolutionAr:
        'تعكس أرقام التسجيل التحول الهيكلي في سوق العمل، مما يدعو الجامعات إلى تعزيز التخصصات البينية التي تجمع الهندسة بالمهارات الرقمية.',
      evaluationChecklistDe: ['Sachliche Trendbeschreibung', 'Konstruktive Schlussfolgerung auf C1'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-c1-1',
        promptDe: 'Was ist typisch für das ÖSD Zertifikat C1 im Leseteil?',
        promptAr: 'ما الذي يميز قسم القراءة في ÖSD C1؟',
        options: [
          'Neben anspruchsvollen Sachtexten gibt es auch eine Lückentext-Aufgabe zu Grammatik & Wortschatz.',
          'Es gibt nur Bilderkarten.',
          'Man darf ein Wörterbuch für die mündliche Diskussion nutzen.',
          'Es werden nur A1-Sätze geprüft.',
        ],
        correctAnswer: 'Neben anspruchsvollen Sachtexten gibt es auch eine Lückentext-Aufgabe zu Grammatik & Wortschatz.',
        explanationDe: 'ÖSD B2 und C1 integrieren anspruchsvolle Lückentext-Formate direkt in den Leseteil.',
        explanationAr: 'يتضمن قسما القراءة في ÖSD B2 و C1 تمارين فراغات متقدمة للقواعد والمفردات.',
      },
    ],
  },
  {
    id: 'guide-oesd-C2',
    provider: 'oesd',
    level: 'C2',
    officialNameDe: 'ÖSD Zertifikat C2 (ZC2 / Wirtschaftssprache Deutsch)',
    officialNameAr: 'شهادة ÖSD C2 (الإتقان المتقدم)',
    isModular: true,
    totalDurationDe: 'ca. 220 Min. (Modular: Lesen, Hören, Schreiben, Sprechen)',
    overviewDe:
      'ÖSD ZC2 belegt höchste sprachliche Kompetenz in akademischen, öffentlichen und beruflichen Kontexten (inkl. spezieller Variante ZC2 Wirtschaftssprache Deutsch). Alle 4 Teilbereiche können modular abgelegt werden.',
    overviewAr:
      'تثبت شهادة ÖSD C2 أعلى مستوى لغوي في السياقات الأكاديمية والمهنية والعامة (مع مسار متخصص للغة الاقتصاد)، وتُجتاز مهاراتها الأربع بنظام الوحدات.',
    parts: [
      { partDe: 'Lesen', durationDe: '90 Min.', taskTypesDe: 'Komplexe Fach-, Kultur- und Medientexte, Textrekonstruktion & Detailanalyse', strategyDe: 'Stilistische Nuancen und Autorenabsichten präzise erfassen.', strategyAr: 'استوعب مقاصد الكاتب والدلالات الضمنية بدقة.' },
      { partDe: 'Hören', durationDe: 'ca. 40 Min.', taskTypesDe: 'Anspruchsvolle Vorträge, Diskussionen und Interviews aus dem D-A-CH-Raum', strategyDe: 'Argumentationslinien mehrerer Sprecher parallel strukturieren.', strategyAr: 'تتبع خطوط الحجج لعدة متحدثين بالتوازي.' },
      { partDe: 'Schreiben', durationDe: '75 Min.', taskTypesDe: 'Komplexe Textproduktion (Zusammenfassung/Analyse + differenzierter Essay/Kommentar)', strategyDe: 'Hohe Eigenständigkeit im Ausdruck; Vorlagen paraphrasieren statt abschreiben.', strategyAr: 'إعادة صياغة الأفكار بأسلوبك الرفيع دون نسخ حرفي.' },
      { partDe: 'Sprechen', durationDe: 'ca. 15–20 Min.', taskTypesDe: 'Anspruchsvoller Vortrag + vertiefendes Expertengespräch', strategyDe: 'Rhetorisch prägnant argumentieren und souverän auf Gegenpositionen reagieren.', strategyAr: 'حاجج ببلاغة وتفاعل بهدوء وثقة مع الآراء المقابلة.' },
    ],
    timeManagementDe: ['Paraphrasieren und eigene Strukturierung vor dem Schreiben kurz skizzieren.'],
    redemittel: [{ de: 'Vor dem Hintergrund aktueller Debatten lohnt ein differenzierter Blick auf …', ar: 'في ضوء النقاشات الراهنة، تستحق المسألة نظرة دقيقة ومتوازنة إلى ...' }],
    criteriaOverviewDe: ['Souveräne Paraphrasefähigkeit', 'Stilistische Angemessenheit auf nahezu muttersprachlichem Niveau'],
    modelTask: {
      id: 'mt-oesd-c2',
      partLabelDe: 'Schreiben · Paraphrase & Kommentar (Original-GoGermany-Übung)',
      titleDe: 'Wissenschaftskommunikation in Krisenzeiten',
      titleAr: 'التواصل العلمي مع الجمهور في أوقات الأزمات',
      instructionsDe: 'Erörtern Sie, wie Forschungsergebnisse verständlich vermittelt werden können, ohne wissenschaftliche Unsicherheiten zu verschweigen.',
      instructionsAr: 'ناقش كيف يمكن إيصال النتائج العلمية بوضوح دون إخفاء هوامش عدم اليقين العلمي.',
      promptTextDe: 'ÖSD ZC2 Stil · Essay',
      modelSolutionDe:
        'Eine glaubwürdige Wissenschaftskommunikation steht vor einem anspruchsvollen Spagat: Einerseits verlangt die Öffentlichkeit klare Orientierung, andererseits gehört Vorläufigkeit zum Wesen jeder Forschung. Transparenz über offene Fragen schwächt daher nicht das Vertrauen in die Wissenschaft, sondern stärkt es nachhaltig.',
      modelSolutionAr:
        'تواجه الرسالة العلمية تحدي الموازنة بين الوضوح المطلوب جماهيرياً وطبيعة البحث العلمي المتجددة؛ والشفافية حول الأسئلة المفتوحة تعزز الثقة ولا تضعفها.',
      evaluationChecklistDe: ['Prägnante These', 'Gehobene Kollokationen (Spagat, Vorläufigkeit, nachhaltig)'],
    },
    practiceItems: [
      {
        id: 'ex-oesd-c2-1',
        promptDe: 'Was ist beim Paraphrasieren von Textimpulsen auf C2-Niveau entscheidend?',
        promptAr: 'ما الأمر الحاسم عند إعادة صياغة النصوص المرجعية في مستوى C2؟',
        options: [
          'Kernaussagen präzise mit eigenen, stilistisch angemessenen Formulierungen wiedergeben',
          'Ganze Sätze wortwörtlich abschreiben',
          'Die Hauptaussage komplett weglassen',
          'Nur Stichwörter auflisten',
        ],
        correctAnswer: 'Kernaussagen präzise mit eigenen, stilistisch angemessenen Formulierungen wiedergeben',
        explanationDe: 'Eigenständige Paraphrasierung zeigt echte C2-Sprachbeherrschung.',
        explanationAr: 'إعادة الصياغة المستقلة تثبت التمكن الحقيقي من مستوى C2.',
      },
    ],
  },
];

export function getExamProviderGuide(
  provider: 'telc' | 'goethe' | 'oesd',
  level: LearningCenterLevel
): ExamProviderLevelGuide {
  return (
    EXAM_PROVIDER_GUIDES.find((g) => g.provider === provider && g.level === level) ??
    EXAM_PROVIDER_GUIDES[0]
  );
}

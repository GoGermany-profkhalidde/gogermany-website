import type {
  DialogueRoleplayItem,
  ErrorCorrectionExercise,
  SpecializedModuleEntry,
} from '../../types/learningCenter';
import {
  RICH_DIALOGUE_ROLEPLAYS,
  RICH_ERROR_CORRECTIONS,
  RICH_SPECIALIZED_MODULES,
} from './richTopicsExpansionData';

/**
 * Umfangreiche, didaktisch strukturierte Lernmodule für Alltag in Deutschland,
 * Ausbildung & Beruf, Studium & Universität, Bewerbung & Vorstellungsgespräch,
 * E-Mails & Briefe, Diskussionen & Debatten, Lernstrategien, Landeskunde,
 * Aussprachetraining und Umgangssprache (A1–C2).
 */
export const SPECIALIZED_MODULE_ENTRIES: SpecializedModuleEntry[] = [
  // ===================== 10. ALLTAG IN DEUTSCHLAND =====================
  {
    id: 'spec-alltag-anmeldung',
    category: 'alltag-deutschland',
    level: 'A1',
    titleDe: 'Anmeldung beim Bürgeramt, Bankkonto & Krankenversicherung',
    titleAr: 'التسجيل في مكتب السكان (Anmeldung)، الحساب البنكي والتأمين الصحي',
    badgeDe: 'Erste Schritte in Deutschland',
    explanationDe:
      'Wer neu nach Deutschland zieht, muss innerhalb von 14 Tagen seinen Wohnsitz beim Einwohnermeldeamt (Bürgeramt) anmelden. Mit der Meldebescheinigung erhalten Sie Ihre Steuer-ID und können ein Girokonto eröffnen sowie die Krankenversicherung abschließen.',
    explanationAr:
      'عند الانتقال إلى ألمانيا يجب تسجيل السكن خلال 14 يوماً في مكتب السكان (Bürgeramt) باستخدام شهادة المالك (Wohnungsgeberbestätigung). وبموجب شهادة التسجيل تحصل على الرقم الضريبي ويمكنك فتح حساب بنكي وتفعيل التأمين الصحي.',
    explanationDarija:
      'أول حاجة خاصك تديرها ملي توصل لألمانيا هي Anmeldung فـ Bürgeramt فظرف 14 يوم بورقة الكراء (Wohnungsgeberbestätigung)، حيت بلا بيها ما تقدرش تفتح كونط بنكي ولا تاخد الرقم الضريبي.',
    keyPoints: [
      { de: 'Wohnungsgeberbestätigung vom Vermieter unbedingt mitbringen.', ar: 'ضرورة إحضار شهادة السكن الموقّعة من المالك.' },
      { de: 'Krankenversicherung ist in Deutschland gesetzliche Pflicht (z. B. TK, AOK, Barmer).', ar: 'التأمين الصحي إلزامي قانونياً في ألمانيا.' },
      { de: 'Rundfunkbeitrag (ARD/ZDF) und Mülltrennung (Restmüll, Papier, Gelber Sack, Bio).', ar: 'رسوم البث وفرز النفايات اليومي (ورق، بلاستيك، عضوي، بقايا).' },
    ],
    redemittel: [
      { de: 'Guten Tag, ich möchte meinen Wohnsitz anmelden. Hier ist mein Pass und die Wohnungsgeberbestätigung.', ar: 'مرحباً، أود تسجيل عنوان سكني. هذا جواز سفري وشهادة المالك.' },
      { de: 'Wann bekomme ich meine Meldebescheinigung?', ar: 'متى سأحصل على شهادة التسجيل؟' },
    ],
    modelTitleDe: 'Checkliste: Die ersten 14 Tage in Deutschland',
    modelTitleAr: 'قائمة التحقق لأول 14 يوماً في ألمانيا',
    modelTextDe:
      '1. Mietvertrag + Wohnungsgeberbestätigung unterschreiben\n2. Termin beim Bürgeramt buchen & anmelden\n3. Briefkasten mit eigenem Nachnamen beschriften (extrem wichtig für Post von Behörden!)\n4. Deutsches Girokonto (IBAN) eröffnen\n5. Krankenkassenkarte beantragen & Deutschlandticket / ÖPNV prüfen',
    modelTextAr:
      '1. توقيع عقد الإيجار وشهادة المالك 2. حجز موعد التسجيل 3. كتابة اسم العائلة على صندوق البريد (ضروري جداً لوصول الرسائل الرسمية) 4. فتح حساب بنكي 5. استخراج بطاقة التأمين الصحي.',
    practiceItems: [
      {
        id: 'sp-alltag-1',
        promptDe: 'Welches Dokument vom Vermieter brauchen Sie unbedingt für die Anmeldung beim Bürgeramt?',
        promptAr: 'ما الوثيقة الضرورية من المالك لتسجيل السكن في مكتب السكان؟',
        options: ['Die Wohnungsgeberbestätigung', 'Eine Fahrkarte', 'Ein Rezept vom Arzt', 'Einen Einkaufszettel'],
        correctAnswer: 'Die Wohnungsgeberbestätigung',
        explanationDe: 'Ohne die ausgefüllte Wohnungsgeberbestätigung des Vermieters ist keine Anmeldung möglich.',
        explanationAr: 'لا يمكن تسجيل السكن رسمياً دون شهادة المالك Wohnungsgeberbestätigung.',
      },
    ],
  },
  {
    id: 'spec-alltag-miete-behoerden',
    category: 'alltag-deutschland',
    level: 'B1',
    titleDe: 'Mietvertrag, Nebenkosten, Ausländerbehörde & Arzttermine',
    titleAr: 'عقد الإيجار، المصاريف الإضافية، دائرة الأجانب ومواعيد الأطباء',
    badgeDe: 'Wohnen & Behörden',
    explanationDe:
      'In Deutschland unterscheidet man zwischen Kaltmiete (reine Miete) und Warmmiete (inkl. Heizung und Betriebskosten). Die Kaution beträgt maximal drei Kaltmieten. Bei Behörden (Ausländerbehörde, Jobcenter, Finanzamt) gilt: immer schriftlich nachweisen, Fristen einhalten und Kopien aufbewahren.',
    explanationAr:
      'يُفرَّق في ألمانيا بين الإيجار البارد (Kaltmiete) والإيجار الدافئ الشامل للتدفئة والخدمات (Warmmiete)، ولا يتجاوز التأمين ثلاث أشهر من الإيجار البارد. وفي الدوائر الرسمية احرص دائماً على توثيق المراسلات والالتزام بالمواعيد.',
    explanationDarija:
      'فألمانيا Kaltmiete هو الكراء بوحدو، و Warmmiete هو الكراء زائد الشوفاج والماء والخدمات. وما تنساش ديما تحتافظ بنسخة من أي ورقة دفعتيها للإدارة.',
    keyPoints: [
      { de: 'Übergabeprotokoll beim Einzug schützt vor Streit über alte Schäden.', ar: 'محضر استلام الشقة يحميك عند المغادرة من تحميلك أضراراً قديمة.' },
      { de: 'Bei Krankheit: Hausarzt anrufen → elektronische Arbeitsunfähigkeitsbescheinigung (eAU).', ar: 'عند المرض تتصل بطبيب الأسرة لإصدار شهادة مرضية إلكترونية للعمل.' },
    ],
    redemittel: [
      { de: 'Könnten Sie mir bitte schriftlich bestätigen, dass meine Unterlagen vollständig eingegangen sind?', ar: 'هل يمكنكم تأكيد استلام أوراقي كاملة كتابياً من فضلكم؟' },
      { de: 'Ich habe eine Frage zur Nebenkostenabrechnung für das vergangene Jahr.', ar: 'لدي استفسار حول فاتورة المصاريف الإضافية للعام الماضي.' },
    ],
    practiceItems: [
      {
        id: 'sp-alltag-2',
        promptDe: 'Was versteht man in Deutschland unter der „Warmmiete“?',
        promptAr: 'ماذا يُقصد بمصطلح Warmmiete في ألمانيا؟',
        options: [
          'Kaltmiete plus Vorauszahlungen für Heizung und Betriebskosten',
          'Nur die Kosten für den Sommer',
          'Die Kaution für den Makler',
          'Die Stromrechnung allein',
        ],
        correctAnswer: 'Kaltmiete plus Vorauszahlungen für Heizung und Betriebskosten',
        explanationDe: 'Warmmiete = Kaltmiete + Nebenkosten/Heizkosten (Strom und Internet sind meist extra!).',
        explanationAr: 'Warmmiete تشمل الإيجار الأساسي والتدفئة والمصاريف التشغيلية، بينما الكهرباء والإنترنت عادةً بشكل منفصل.',
      },
    ],
  },

  // ===================== 15. AUSBILDUNG UND BERUF =====================
  {
    id: 'spec-ausbildung-duales-system',
    category: 'ausbildung-beruf',
    level: 'B1',
    titleDe: 'Duales Ausbildungssystem, Ausbildungsvergütung & Arbeitsalltag',
    titleAr: 'نظام التكوين المهني المزدوج (Ausbildung)، الراتب الشهري وحياة العمل',
    badgeDe: 'Ausbildung in Deutschland',
    explanationDe:
      'Die duale Ausbildung in Deutschland dauert meist 2 bis 3,5 Jahre und kombiniert praktische Arbeit im Ausbildungsbetrieb (3–4 Tage/Woche) mit theoretischem Unterricht an der Berufsschule (1–2 Tage/Woche). Auszubildende erhalten von Beginn an eine monatliche Vergütung. Besonders gefragt sind Pflege, Mechatronik, IT-Fachinformatik, Hotellerie/Gastronomie, Handwerk und Logistik.',
    explanationAr:
      'يستمر التكوين المهني المزدوج في ألمانيا غالباً من سنتين إلى 3 سنوات ونصف، ويجمع بين التدريب العملي داخل الشركة والدراسة النظرية في المدرسة المهنية مع راتب شهري منذ اليوم الأول. ومن أبرز المجالات المطلوبة: التمريض، الميكاترونيك، المعلوماتية، الفندقة، والحرف التقنية.',
    explanationDarija:
      'الـ Ausbildung فألمانيا نظام رائع حيت كتقرا فـ Berufsschule وكتخدم فالشركة ف نفس الوقت وكتتخلص كل شهر من الشهر اللول.',
    keyPoints: [
      { de: 'Voraussetzungen: Schulabschluss (oft anerkannt), Deutsch B1/B2, Ausbildungsvertrag.', ar: 'المتطلبات الأساسية: شهادة مدرسية، مستوى B1/B2 في الألمانية، وعقد تدريب مهني.' },
      { de: 'Arbeitsvertrag prüfen: Arbeitszeit, Probezeit (1–4 Monate), Urlaubsanspruch, Vergütung.', ar: 'فحص عقد العمل: ساعات العمل، فترة التجربة، أيام الإجازة، والراتب.' },
    ],
    redemittel: [
      { de: 'Könnten Sie mir diesen Arbeitsschritt bitte noch einmal langsam zeigen?', ar: 'هل يمكنك أن تريني هذه الخطوة العملية مرة أخرى ببطء من فضلك؟' },
      { de: 'Ich habe die Aufgabe erledigt. Womit soll ich als Nächstes weitermachen?', ar: 'لقد أنهيت المهمة. بمَ أبدأ بعد ذلك؟' },
    ],
    practiceItems: [
      {
        id: 'sp-ausb-1',
        promptDe: 'Was kennzeichnet die duale Ausbildung in Deutschland?',
        promptAr: 'ما الذي يميز نظام التكوين المهني المزدوج في ألمانيا؟',
        options: [
          'Kombination aus Praxis im Betrieb und Theorie in der Berufsschule mit monatlicher Vergütung',
          'Reines Selbststudium ohne Betrieb',
          'Nur unbezahlte Praktika über 5 Jahre',
          'Ausschließlich Online-Vorlesungen',
        ],
        correctAnswer: 'Kombination aus Praxis im Betrieb und Theorie in der Berufsschule mit monatlicher Vergütung',
        explanationDe: 'Dual bedeutet zwei Lernorte: Betrieb (Praxis) und Berufsschule (Theorie).',
        explanationAr: 'كلمة «مزدوج» تعني مكانين للتعلم: الشركة للتطبيق العملي والمدرسة المهنية للنظرية.',
      },
    ],
  },
  {
    id: 'spec-beruf-fachsprache',
    category: 'ausbildung-beruf',
    level: 'B2',
    titleDe: 'Berufskommunikation: Meetings, Kundenservice, Pflege & IT',
    titleAr: 'التواصل المهني: الاجتماعات، خدمة العملاء، التمريض وتقنية المعلومات',
    badgeDe: 'Berufssprache B2–C1',
    explanationDe:
      'Im deutschen Arbeitsalltag zählen Pünktlichkeit, klare Absprachen, konstruktives Feedback und höfliches Nachfragen. Bei Problemen erwartet man keine Ausreden, sondern transparente Kommunikation und Lösungsvorschläge.',
    explanationAr:
      'في بيئة العمل الألمانية تحظى الدقة في المواعيد والوضوح في الاتفاقات والتواصل الصريح عند المشكلات مع اقتراح حلول بأهمية كبرى.',
    keyPoints: [
      { de: 'Bei Verspätung oder Krankheit sofort vor Arbeitsbeginn informieren.', ar: 'في حال التأخر أو المرض يجب إبلاغ جهة العمل فوراً قبل بدء الدوام.' },
      { de: 'Sachliche E-Mails im Team: klarer Betreff, kurze Punkte, verbindliche Frist.', ar: 'الرسائل المهنية داخل الفريق: عنوان واضح، نقاط موجزة، وموعد محدد.' },
    ],
    redemittel: [
      { de: 'Darf ich dazu kurz einen konstruktiven Vorschlag einbringen?', ar: 'هل يسمح لي بطرح اقتراح بنّاء حول هذه النقطة؟' },
      { de: 'Um Missverständnisse zu vermeiden, fasse ich unsere nächsten Schritte kurz zusammen.', ar: 'لتجنب أي سوء فهم، سألخص خطواتنا القادمة باختصار.' },
    ],
    practiceItems: [
      {
        id: 'sp-ausb-2',
        promptDe: 'Wie reagieren Sie professionell, wenn sich eine Aufgabe im Projekt verzögert?',
        promptAr: 'كيف تتصرف باحترافية إذا تأخرت مهمة ضمن مشروع؟',
        options: [
          'Frühzeitig transparent informieren, Grund sachlich nennen und neuen realistischen Zeitplan vorschlagen',
          'Nichts sagen und hoffen, dass niemand fragt',
          'Die Schuld sofort einem Kollegen geben',
          'Den Termin einfach ignorieren',
        ],
        correctAnswer: 'Frühzeitig transparent informieren, Grund sachlich nennen und neuen realistischen Zeitplan vorschlagen',
        explanationDe: 'Proaktive, lösungsorientierte Kommunikation gilt im deutschen Berufsleben als besonders professionell.',
        explanationAr: 'التواصل الاستباقي والشفاف مع طرح حل عملي يُعد قمة الاحترافية في العمل بألمانيا.',
      },
    ],
  },

  // ===================== 16. STUDIUM UND UNIVERSITÄT =====================
  {
    id: 'spec-studium-bewerbung',
    category: 'studium-uni',
    level: 'C1',
    titleDe: 'Hochschulbewerbung, uni-assist, Studienkolleg & Sprachnachweise (C1)',
    titleAr: 'التقديم للجامعات الألمانية، uni-assist، السنة التحضيرية وشهادات اللغة C1',
    badgeDe: 'Studieren in Deutschland',
    explanationDe:
      'Für ein deutschsprachiges Studium in Deutschland benötigen internationale Bewerber eine anerkannte Hochschulzugangsberechtigung (HZB — direkt oder über Studienkolleg/Feststellungsprüfung) sowie einen C1-Sprachnachweis (z. B. telc Deutsch C1 Hochschule, TestDaF, DSH-2 oder Goethe-Zertifikat C2). Viele Bewerbungen laufen über uni-assist.',
    explanationAr:
      'للدراسة باللغة الألمانية في ألمانيا تحتاج إلى مؤهل قبول جامعي معترف به (مباشرة أو عبر السنة التحضيرية Studienkolleg) وشهادة لغة C1 مثل telc C1 Hochschule أو TestDaF أو DSH-2 أو Goethe C2، وغالباً ما يتم التقديم عبر منصة uni-assist.',
    explanationDarija:
      'باش تقرا فالجامعة فألمانيا باللغة الألمانية خاصك شهادة البكالوريا (أو Studienkolleg حسب البلد) وشهادة لغة معترف بها بحال telc C1 Hochschule أو TestDaF أو DSH-2.',
    keyPoints: [
      { de: 'Bewerbungsfristen beachten: Wintersemester meist bis 15. Juli, Sommersemester bis 15. Januar.', ar: 'مواعيد التقديم: الفصل الشتوي غالباً حتى 15 يوليو، والصيفي حتى 15 يناير.' },
      { de: 'Lehrformen: Vorlesung (VL), Seminar (S), Übung (Ü), Tutorium, Hausarbeit & Klausur.', ar: 'أنماط التدريس: المحاضرة، الندوة، التمرين، البحث الفصلي والامتحان.' },
    ],
    redemittel: [
      { de: 'In der vorliegenden Hausarbeit wird untersucht, inwiefern …', ar: 'يبحث هذا العمل الأكاديمي في مدى ...' },
      { de: 'Könnte ich einen Termin in Ihrer Sprechstunde vereinbaren, um meine Gliederung zu besprechen?', ar: 'هل يمكنني حجز موعد في ساعاتكم المكتبية لمناقشة خطة البحث؟' },
    ],
    practiceItems: [
      {
        id: 'sp-uni-1',
        promptDe: 'Welche Funktion hat die „Sprechstunde“ eines Professors an einer deutschen Universität?',
        promptAr: 'ما وظيفة «Sprechstunde» للأستاذ الجامعي في ألمانيا؟',
        options: [
          'Persönliche Beratungszeit für Fragen zu Seminar, Hausarbeit oder Prüfung',
          'Die große Abschlussfeier',
          'Das Mittagessen in der Mensa',
          'Eine mündliche Sprachprüfung am Flughafen',
        ],
        correctAnswer: 'Persönliche Beratungszeit für Fragen zu Seminar, Hausarbeit oder Prüfung',
        explanationDe: 'In der Sprechstunde beraten Dozierende Studierende individuell zu Hausarbeiten und Fragen.',
        explanationAr: 'الساعات المكتبية مخصصة للاستشارة الفردية حول البحوث والامتحانات.',
      },
    ],
  },

  // ===================== 17. BEWERBUNG UND VORSTELLUNGSGESPRÄCH =====================
  {
    id: 'spec-bewerbung-paket',
    category: 'bewerbung-gespraech',
    level: 'B2',
    titleDe: 'Lebenslauf, Motivationsschreiben, Vorstellungs- & Visumsgespräch',
    titleAr: 'السيرة الذاتية، رسالة الدافع، مقابلة العمل ومقابلة التأشيرة',
    badgeDe: 'Karriere & Visum',
    explanationDe:
      'Eine professionelle deutsche Bewerbung besteht aus drei klaren Dokumenten: 1) Anschreiben / Motivationsschreiben (max. 1 Seite: Warum diese Stelle? Warum dieser Betrieb? Was bringe ich mit?), 2) tabellarischer Lebenslauf (antichronologisch, lückenlos, sachlich), 3) Zeugnisse & Sprachzertifikate als eine geordnete PDF-Datei.',
    explanationAr:
      'يتكون ملف التقديم الاحترافي في ألمانيا من: رسالة دافع من صفحة واحدة، سيرة ذاتية جدولية مرتبة من الأحدث إلى الأقدم دون فجوات، والشهادات مجمعة في ملف PDF منظم.',
    explanationDarija:
      'فألمانيا السيرة الذاتية (Lebenslauf) خاصها تكون مرتبة من الجديد للقديم، ورسالة الدافع (Anschreiben) ما تفوتش صفحة واحدة وكتجاوب على 3 أسئلة: علاش هاد المهنة؟ علاش هاد الشركة؟ وشنو المهارات ديالك؟',
    keyPoints: [
      { de: 'Klassische Interviewfrage „Erzählen Sie etwas über sich“ → 90-Sekunden-Struktur (Ausbildung → Erfahrung → Motivation).', ar: 'سؤال «حدثنا عن نفسك» ← هيكل 90 ثانية: التعليم ← الخبرة ← الدافع.' },
      { de: 'Visumsgespräch: Klar, ruhig und konkret über Studien-/Ausbildungsplan, Finanzierung und Zukunftsperspektive sprechen.', ar: 'مقابلة التأشيرة: إجابات واضحة وهادئة حول خطة الدراسة أو التكوين والتمويل.' },
    ],
    redemittel: [
      { de: 'Zu meinen größten Stärken zählen Zuverlässigkeit, Teamfähigkeit und eine schnelle Auffassungsgabe.', ar: 'من أبرز نقاط قوتي الاعتمادية والعمل الجماعي وسرعة الاستيعاب.' },
      { de: 'Ihre Einrichtung überzeugt mich besonders durch die strukturierte Einarbeitung und die Weiterbildungsmöglichkeiten.', ar: 'أقنعتني مؤسستكم بشكل خاص ببرنامج التدريب المنظم وفرص التطور المهني.' },
    ],
    modelTitleDe: 'Musterantwort: Stärken & Motivation im Vorstellungsgespräch',
    modelTitleAr: 'إجابة نموذجية في مقابلة العمل',
    modelTextDe:
      '„Vielen Dank für die Einladung! Ich habe bereits erste praktische Erfahrungen im Umgang mit Menschen gesammelt und dabei gemerkt, wie viel Freude mir strukturiertes Arbeiten im Team bereitet. Meine Stärken sind Zuverlässigkeit, Geduld und Lernbereitschaft. Ich möchte meine Ausbildung gezielt bei Ihnen absolvieren, weil Ihr Betrieb für hohe Qualität und persönliche Betreuung bekannt ist.“',
    modelTextAr:
      '«شكراً على الدعوة! اكتسبت خبرة عملية أولى في التعامل مع الناس ولاحظت مدى شغفي بالعمل المنظم ضمن فريق. ومن نقاط قوتي الالتزام والصبر وحب التعلم...»',
    practiceItems: [
      {
        id: 'sp-bew-1',
        promptDe: 'Wie ist ein tabellarischer Lebenslauf in Deutschland heute üblicherweise aufgebaut?',
        promptAr: 'كيف تُرتَّب السيرة الذاتية الجدولية في ألمانيا عادةً؟',
        options: [
          'Antichronologisch (aktuellste Station zuerst), übersichtlich und ohne Lücken',
          'Als 5-seitiger handgeschriebener Aufsatz',
          'Ohne Kontaktdaten',
          'Mit zufälliger Reihenfolge der Jahreszahlen',
        ],
        correctAnswer: 'Antichronologisch (aktuellste Station zuerst), übersichtlich und ohne Lücken',
        explanationDe: 'Personalabteilungen erwarten die aktuellste Tätigkeit/Ausbildung ganz oben.',
        explanationAr: 'يُعرض الأحدث في الأعلى لتسهيل قراءة المسار المهني والتعليمي فوراً.',
      },
    ],
  },

  // ===================== 18. E-MAILS UND BRIEFE =====================
  {
    id: 'spec-emails-komplett',
    category: 'emails-briefe',
    level: 'B1',
    titleDe: 'Formelle & informelle E-Mails: Anfrage, Entschuldigung, Beschwerde & Kündigung',
    titleAr: 'الرسائل الرسمية وغير الرسمية: الاستفسار، الاعتذار، الشكوى وإلغاء العقود',
    badgeDe: 'Schreibwerkstatt A1–C2',
    explanationDe:
      'Jede gute deutsche E-Mail folgt einem klaren Bauplan: 1) Präziser Betreff, 2) Passende Anrede (formell: „Sehr geehrte Frau …,“ / informell: „Liebe/r …,“), 3) Anlass der Nachricht, 4) Hauptteil mit allen Leitpunkten, 5) Klare Bitte/Frist, 6) Grußformel + Name.',
    explanationAr:
      'تتبع كل رسالة ألمانية متقنة بنية واضحة: عنوان محدد، تحية مناسبة لمستوى الرسمية، سبب الرسالة، تغطية جميع النقاط، طلب واضح أو مهلة، ثم الخاتمة والاسم.',
    keyPoints: [
      { de: 'Nach dem Komma der Anrede schreibt man im Deutschen klein weiter (außer Nomen & „Sie“): „Sehr geehrter Herr Weber, vielen Dank …“.', ar: 'بعد الفاصلة في التحية يبدأ السطر التالي بحرف صغير (إلا للأسماء وضمير الاحترام Sie).' },
      { de: 'Kein Komma nach der Grußformel („Mit freundlichen Grüßen“ OHNE Komma!).', ar: 'لا نضع فاصلة بعد عبارة الختام Mit freundlichen Grüßen في الألمانية!' },
    ],
    redemittel: [
      { de: 'Ich wende mich heute mit einer kurzen Anfrage / Bitte an Sie.', ar: 'أتواصل معكم اليوم باستفسار / طلب موجز.' },
      { de: 'Hiermit kündige ich meinen Vertrag fristgerecht zum nächstmöglichen Termin und bitte um schriftliche Bestätigung.', ar: 'بموجب هذه الرسالة ألغي عقدي ضمن المهلة القانونية وأرجو تأكيداً كتابياً.' },
    ],
    modelTitleDe: 'Muster-Kündigung (Fitnessstudio / Vertrag) · B1–B2',
    modelTitleAr: 'نموذج رسالة إلغاء عقد رسمية',
    modelTextDe:
      'Betreff: Ordentliche Kündigung meiner Mitgliedschaft (Kundennummer: 78412)\n\nSehr geehrte Damen und Herren,\n\nhiermit kündige ich meinen Mitgliedsvertrag fristgerecht zum nächstmöglichen Zeitpunkt.\n\nBitte senden Sie mir eine schriftliche Kündigungsbestätigung unter Angabe des genauen Beendigungsdatums zu.\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAmine El Amrani',
    modelTextAr:
      'الموضوع: إلغاء العضوية ضمن المهلة القانونية. السادة المحترمون، ألغي بموجب هذا عقد عضويتي لأقرب تاريخ ممكن، وأرجو إرسال تأكيد كتابي بتاريخ انتهاء العقد. مع فائق الاحترام، أمين.',
    rubricDe: [
      'Klarer Betreff inkl. Vertrags-/Kundennummer',
      'Korrekte Anrede + Kleinschreibung nach Komma',
      'Eindeutige Aussage + Bitte um schriftliche Bestätigung',
      'Grußformel „Mit freundlichen Grüßen“ ohne Komma',
    ],
    commonMistakes: [
      {
        wrong: 'Mit freundlichen Grüßen, Ali',
        correct: 'Mit freundlichen Grüßen\nAli',
        explanationDe: 'Im Deutschen steht nach der Grußformel kein Komma.',
        explanationAr: 'في اللغة الألمانية لا نضع فاصلة بعد عبارة الختام.',
      },
    ],
    practiceItems: [
      {
        id: 'sp-email-1',
        promptDe: 'Welche Zeichensetzung ist in einem deutschen formellen Brief korrekt?',
        promptAr: 'أي علامات ترقيم هي الصحيحة في الرسالة الألمانية الرسمية؟',
        options: [
          'Sehr geehrte Frau Klein, / vielen Dank … / Mit freundlichen Grüßen (ohne Komma)',
          'Sehr geehrte Frau Klein! / Vielen Dank … / Mit freundlichen Grüßen,',
          'Hallo Frau Klein. / Vielen Dank … / Tschüss,',
          'Sehr geehrte Frau Klein / vielen Dank … / Mit freundlichen Grüßen.',
        ],
        correctAnswer: 'Sehr geehrte Frau Klein, / vielen Dank … / Mit freundlichen Grüßen (ohne Komma)',
        explanationDe: 'Komma nach der Anrede → klein weiter; kein Satzzeichen nach der Grußformel.',
        explanationAr: 'فاصلة بعد التحية ثم حرف صغير، ولا توضع فاصلة أو نقطة بعد عبارة الختام.',
      },
    ],
  },

  // ===================== 20. DISKUSSIONEN UND DEBATTEN =====================
  {
    id: 'spec-diskussion-procontra',
    category: 'diskussionen-debatten',
    level: 'B2',
    titleDe: 'Überzeugend argumentieren: Pro-/Contra-Debatten & Meinungskultur',
    titleAr: 'الإقناع والمناظرة: بناء الحجج المؤيدة والمعارضة وثقافة الحوار',
    badgeDe: 'Rhetorik B2–C2',
    explanationDe:
      'Eine starke deutsche Argumentation folgt der 4-Schritt-Formel (B-B-B-S): 1) Behauptung (These), 2) Begründung („denn / weil / da …“), 3) Beispiel („zum Beispiel / in der Praxis zeigt sich …“), 4) Schlussfolgerung („Daher plädiere ich dafür, …“).',
    explanationAr:
      'تقوم الحجة القوية على 4 خطوات واضحة: طرح الفكرة (الأطروحة)، التعليل المنطقي، دعمها بمثال واقعي، ثم الاستنتاج.',
    keyPoints: [
      { de: 'Nie nur „Ich bin dafür“ sagen — immer einen konkreten Grund + Beispiel liefern!', ar: 'لا تكتفِ بقول «أنا مؤيد»، بل قدّم دائماً سبباً ومثالاً ملموساً.' },
      { de: 'Gegenmeinung respektvoll aufgreifen („Da hast du teilweise recht, allerdings …“).', ar: 'تقبّل رأي الآخر باحترام ثم قدم وجهة نظرك بهدوء.' },
    ],
    redemittel: [
      { de: 'Ein zentrales Argument für diese Maßnahme ist, dass …', ar: 'من الحجج المحورية المؤيدة لهذا الإجراء أن ...' },
      { de: 'Ich sehe deinen Punkt, möchte aber zu bedenken geben, dass …', ar: 'أفهم وجهة نظرك، لكن أود أن أنبّه إلى أن ...' },
      { de: 'Könnten wir uns auf einen Kompromiss einigen, der beide Seiten berücksichtigt?', ar: 'هل يمكننا الاتفاق على حل وسط يراعي الطرفين؟' },
    ],
    modelTitleDe: 'Beispiel-Debatte: 4-Tage-Woche bei vollem Lohnausgleich?',
    modelTitleAr: 'نموذج مناظرة: أسبوع عمل من 4 أيام بنفس الراتب؟',
    modelTextDe:
      'Pro: „Studien aus mehreren Ländern deuten darauf hin, dass kürzere Arbeitszeiten die Konzentration steigern und krankheitsbedingte Ausfälle senken. Entscheidend ist die Produktivität, nicht die bloße Anwesenheit.“\n\nContra: „In der Industrie mag das funktionieren, aber in der Pflege, in Schulen oder im Handwerk fehlt schlicht das Personal, um fehlende Schichten auszugleichen.“\n\nSynthese: „Ein flexibles Branchenmodell statt einer starren Einheitslösung erscheint am sinnvollsten.“',
    modelTextAr:
      'يعرض النموذج الحجة المؤيدة (رفع الإنتاجية وتقليل الإرهاق)، والحجة المعارضة (نقص الكوادر في التمريض والتعليم)، ثم الحل الوسط المرن.',
    practiceItems: [
      {
        id: 'sp-deb-1',
        promptDe: 'Welche Struktur macht ein Diskussionsargument auf B2–C2 besonders überzeugend?',
        promptAr: 'ما البنية التي تجعل الحجة في المناظرة مقنعة على مستوى B2–C2؟',
        options: [
          'These → Begründung → Konkretes Beispiel → Fazit',
          'Nur ein einziges Wort („Falsch!“)',
          'Themenwechsel ohne Erklärung',
          'Wiederholung derselben Behauptung dreimal',
        ],
        correctAnswer: 'These → Begründung → Konkretes Beispiel → Fazit',
        explanationDe: 'Die 4-Schritt-Argumentation überzeugt Prüfer und Gesprächspartner gleichermaßen.',
        explanationAr: 'تسلسل الأطروحة والتعليل والمثال والخلاصة هو أقوى بنية حجاجية.',
      },
    ],
  },

  // ===================== 23. LERNSTRATEGIEN =====================
  {
    id: 'spec-strategien-plan',
    category: 'lernstrategien',
    level: 'A2',
    titleDe: 'Effektive Lernstrategien: Wortschatz, Shadowing & A1–C2 Wochenplan',
    titleAr: 'استراتيجيات التعلم الفعّال: حفظ المفردات، التظليل الصوتي وخطة الأسبوع A1–C2',
    badgeDe: 'Lernmethodik',
    explanationDe:
      'Sprachen lernt man nicht durch passives Lesen allein, sondern durch aktives Abrufen (Active Recall), zeitversetzte Wiederholung (Spaced Repetition: Tag 1, 3, 7, 21), Artikel-Farbcodes (der = blau, die = rot, das = grün) und tägliches 10-Minuten-Shadowing (lautes Mitsprechen von Audio).',
    explanationAr:
      'لا تُكتسب اللغة بالقراءة الصامتة وحدها، بل عبر الاسترجاع النشط، والتكرار المتباعد (اليوم 1 ثم 3 ثم 7 ثم 21)، وربط أدوات التعريف بالألوان، وتقنية التظليل الصوتي (Shadowing) بالترديد بصوت مسموع يومياً.',
    explanationDarija:
      'باش تتعلم الألمانية بالزربة وبلا ما تنسى: حفظ الكلمة ديما مع الأداة ديالها فجملة كاملة، وعاود تراجعها بعد 3 أيام وأسبوع، وخصص 10 دقايق كل نهار كتعاود تهضر فيها بصوت عالي مع الأوديو.',
    keyPoints: [
      { de: 'Wörter immer im Satzkontext + mit Artikel & Plural lernen, nie isoliert.', ar: 'احفظ الكلمات دائماً داخل جملة ومع الأداة والجمع وليس بشكل معزول.' },
      { de: '45-Minuten-Routine: 10 Min. Wiederholung + 15 Min. Grammatik/Lesen + 10 Min. Hören/Shadowing + 10 Min. selbst schreiben/sprechen.', ar: 'روتين 45 دقيقة يومياً: 10 مراجعة + 15 قواعد وقراءة + 10 استماع وترديد + 10 كتابة أو تحدث.' },
    ],
    modelTitleDe: 'Wochenplan für schnellen Fortschritt (A1 bis C2)',
    modelTitleAr: 'خطة أسبوعية عملية للتقدم السريع',
    modelTextDe:
      '• Montag & Donnerstag: 1 neues Grammatikthema + 10 neue Wörter + Übungsquiz\n• Dienstag & Freitag: Hören + Aussprache-Shadowing + 1 Dialog laut nachsprechen\n• Mittwoch: Schreiben (E-Mail / Forumsbeitrag / Essay) + Fehlerkorrektur-Trainer\n• Samstag: 1 Modellprüfung / Prüfungstraining (telc, Goethe oder ÖSD)\n• Sonntag: 15 Min. lockere Wiederholung der Favoriten & Notizen',
    modelTextAr:
      'الإثنين والخميس: قواعد ومفردات واختبار · الثلاثاء والجمعة: استماع ونطق وحوار · الأربعاء: كتابة وتصحيح أخطاء · السبت: نموذج امتحان · الأحد: مراجعة خفيفة للمفضلة.',
    practiceItems: [
      {
        id: 'sp-strat-1',
        promptDe: 'Wie merkt man sich deutsche Nomen am nachhaltigsten?',
        promptAr: 'ما أنجح طريقة لترسيخ الأسماء الألمانية في الذاكرة؟',
        options: [
          'Immer zusammen mit Artikel, Plural und einem eigenen Beispielsatz + regelmäßige Wiederholung',
          'Nur als lange Wortliste ohne Artikel einmal durchlesen',
          'Artikel weglassen und später raten',
          'Nur einmal vor der Prüfung anschauen',
        ],
        correctAnswer: 'Immer zusammen mit Artikel, Plural und einem eigenen Beispielsatz + regelmäßige Wiederholung',
        explanationDe: 'Kontext, Artikel und zeitversetzte Wiederholung verankern Wörter im Langzeitgedächtnis.',
        explanationAr: 'السياق والأداة والتكرار المتباعد ترسّخ الكلمة في الذاكرة طويلة المدى.',
      },
    ],
  },

  // ===================== 28. LANDESKUNDE DEUTSCHLAND =====================
  {
    id: 'spec-landeskunde-ueberblick',
    category: 'landeskunde',
    level: 'B1',
    titleDe: '16 Bundesländer, Grundgesetz, Feiertage, Bildung & Alltagskultur',
    titleAr: 'الولايات الألمانية الـ16، الدستور، الأعياد، نظام التعليم وثقافة المجتمع',
    badgeDe: 'Deutschland verstehen',
    explanationDe:
      'Die Bundesrepublik Deutschland ist ein föderaler, demokratischer und sozialer Rechtsstaat mit 16 Bundesländern (Hauptstadt: Berlin). Das Grundgesetz von 1949 schützt die Menschenwürde („Die Würde des Menschen ist unantastbar“, Art. 1), Meinungs-, Religions- und Pressefreiheit sowie die Gleichberechtigung.',
    explanationAr:
      'جمهورية ألمانيا الاتحادية دولة فيدرالية ديمقراطية تتكون من 16 ولاية وعاصمتها برلين. ويحمي القانون الأساسي (Grundgesetz) منذ عام 1949 كرامة الإنسان وحرية الرأي والدين والمساواة أمام القانون.',
    keyPoints: [
      { de: '16 Bundesländer (inkl. 3 Stadtstaaten: Berlin, Hamburg, Bremen).', ar: '16 ولاية منها 3 مدن-ولايات: برلين، هامبورغ، وبريمن.' },
      { de: 'Wichtige Feiertage: Tag der Deutschen Einheit (3. Oktober), Neujahr (1. Jan.), Tag der Arbeit (1. Mai), Weihnachten (25./26. Dez.).', ar: 'أبرز الأعياد: يوم الوحدة الألمانية (3 أكتوبر)، رأس السنة، عيد العمال، وعيد الميلاد.' },
      { de: 'Alltagskultur: Pünktlichkeit, direkte aber sachliche Kommunikation, Ruhezeiten (Sonntag & ab 22 Uhr), Pfandsystem für Flaschen.', ar: 'ثقافة اليوميات: الالتزام بالوقت، الصراحة الموضوعية، أوقات الهدوء (الأحد وبعد العاشرة مساءً)، ونظام استرجاع العبوات (Pfand).' },
    ],
    practiceItems: [
      {
        id: 'sp-land-1',
        promptDe: 'Welcher nationale Feiertag wird in Deutschland am 3. Oktober gefeiert?',
        promptAr: 'ما العيد الوطني الذي يُحتفل به في ألمانيا يوم 3 أكتوبر؟',
        options: ['Tag der Deutschen Einheit', 'Tag der Arbeit', 'Silvester', 'Ostern'],
        correctAnswer: 'Tag der Deutschen Einheit',
        explanationDe: 'Am 3. Oktober 1990 erfolgte die deutsche Wiedervereinigung.',
        explanationAr: 'في 3 أكتوبر 1990 تم توحيد ألمانيا.',
      },
    ],
  },

  // ===================== 29. AUSSPRACHETRAINING =====================
  {
    id: 'spec-aussprache-laute',
    category: 'aussprachetraining',
    level: 'A1',
    titleDe: 'Umlaute (ä, ö, ü), ich-/ach-Laut, R-Laut, sp/st & Zungenbrecher',
    titleAr: 'تدريب النطق العملي: الحروف الممالة ä/ö/ü، صوت ch، الراء، و sp/st',
    badgeDe: 'Phonetik-Studio',
    explanationDe:
      'Klare deutsche Aussprache gelingt mit 5 Schlüsselregeln: 1) „ü“: Lippen rund wie bei „u“, Zunge vorn wie bei „i“. 2) „ö“: Lippen rund wie bei „o“, Zunge wie bei „e“. 3) „ch“ nach a/o/u/au = rau im Rachen („Buch“, „machen“); nach i/e/ä/ö/ü/ei/eu = weich vorne („ich“, „Mädchen“). 4) „sp/st“ am Wortanfang = „schp / scht“ („sprechen“, „Stadt“). 5) „ie“ = immer langes „i“, „ei“ = „ai“!',
    explanationAr:
      'إتقان النطق الألماني يقوم على 5 قواعد ذهبية: نطق ü و ö بتدوير الشفتين، التمييز بين ch الخشنة بعد a/o/u و ch اللينة بعد i/e، ونطق sp/st في بداية الكلمة مثل شْب و شْت، والتمييز بين ie (ياء طويلة) و ei (آي).',
    explanationDarija:
      'باش تنطق الألمانية زوينة: فـ ü جمع فمك بحال u وقول i. و ch إلا جا قبلها a/o/u كتنطق بحال "خ" (Buch)، وإلا جا قبلها i/e كتنطق رطبة بحال "ش" خفيفة (ich).',
    keyPoints: [
      { de: 'Minimalpaare üben: bieten / bitten · schon / schön · Bruder / Brüder · fahren / Fähren.', ar: 'تدريب الأزواج الصوتية المتقاربة لضبط طول الحركة والإمالة.' },
      { de: 'Wortakzent liegt im Deutschen fast immer auf der ersten Stammsilbe.', ar: 'النبر في الألمانية يقع غالباً على المقطع الجذري الأول.' },
    ],
    modelTitleDe: 'Sprich laut nach (0,75x langsam → 1,0x normal)',
    modelTitleAr: 'ردد بصوت مسموع (بطيء ثم طبيعي)',
    modelTextDe:
      '• ich / ach: Ich möchte acht Bücher in der Küche lesen.\n• ä / ö / ü: Fünf schöne, kühle Frühlingsmorgen über München.\n• sp / st: Am späten Nachmittag spazieren Studenten durch die Stadt.\n• Zungenbrecher: Fischers Fritz fischt frische Fische.',
    modelTextAr:
      'جمل تدريبية مصممة لتثبيت مخارج الحروف الألمانية الصعبة عبر الاستماع والترديد المباشر.',
    audioScript:
      'Ich möchte acht Bücher in der Küche lesen. Fünf schöne, kühle Frühlingsmorgen über München. Am späten Nachmittag spazieren Studenten durch die Stadt. Fischers Fritz fischt frische Fische.',
    practiceItems: [
      {
        id: 'sp-aus-1',
        promptDe: 'Wie wird „ch“ in dem Wort „Mädchen“ bzw. „Bücher“ ausgesprochen?',
        promptAr: 'كيف يُنطق الحرفان ch في كلمتي Mädchen و Bücher؟',
        options: [
          'Als weicher ich-Laut vorne am Gaumen',
          'Als hartes „k“ wie in „Kaffee“',
          'Gar nicht (stumm)',
          'Als raues „ach“ wie in „Bach“',
        ],
        correctAnswer: 'Als weicher ich-Laut vorne am Gaumen',
        explanationDe: 'Nach ä, ö, ü, e, i und nach Konsonanten (l, n, r) spricht man den weichen ich-Laut.',
        explanationAr: 'بعد ä و ö و ü و e و i يُنطق بصوت ich اللين.',
      },
    ],
  },

  // ===================== 27. UMGANGSSPRACHE UND ALLTAGSSPRACHE =====================
  {
    id: 'spec-umgangssprache-alltag',
    category: 'umgangssprache',
    level: 'B1',
    titleDe: 'Echte deutsche Alltagssprache: Was Deutsche wirklich sagen (vs. Hochdeutsch)',
    titleAr: 'لغة الشارع والحياة اليومية الألمانية: ما يقوله الألمان فعلياً مقابل الفصحى',
    badgeDe: 'Alltagssprache vs. Standardsprache',
    explanationDe:
      'Im Alltag sprechen Deutsche oft lockerer und kürzer als im Lehrbuch: „Hast du Bock?“ statt „Hast du Lust?“, „Kein Ding!“ statt „Kein Problem!“, „Na klar!“ statt „Selbstverständlich!“, „Mal schauen“ statt „Wir werden sehen“. Wichtig: Umgangssprache passt zu Freunden, nicht in formelle Prüfungsbriefe!',
    explanationAr:
      'يتحدث الألمان في الحياة اليومية بعفوية واختصار مقارنة بالكتب الدراسية، لكن يجب دائماً التمييز بين اللغة اليومية مع الأصدقاء واللغة الفصحى المطلوبة في الرسائل الرسمية والامتحانات.',
    explanationDarija:
      'فالشوارع ومع الصحاب الألمان كيهضرو بعبارات خفيفة بحال Kein Ding (ما كاين باس)، Geht klar (مزيان / واخا)، و Ich hab keinen Bock (ما عنديش الخاطر). غير ما تستعملهاش فالبريوات الرسمية!',
    keyPoints: [
      { de: '„Geht klar!“ = Einverstanden / In Ordnung.', ar: 'Geht klar! = حسناً، اتفقنا.' },
      { de: '„Kein Stress / Kein Ding!“ = Kein Problem, mach dir keine Sorgen.', ar: 'Kein Ding! = لا مشكلة إطلاقاً.' },
      { de: '„Ich bin fix und fertig.“ = Ich bin völlig erschöpft.', ar: 'Ich bin fix und fertig = أنا منهك تماماً.' },
      { de: '„Das ist mir egal / Das ist mir Wurst.“ = Das spielt für mich keine Rolle.', ar: 'لا يهمني الأمر.' },
    ],
    redemittel: [
      { de: 'Na, alles fit bei dir? (Informell für: Wie geht es dir?)', ar: 'كيف الحال؟ كل شيء على ما يرام؟ (غير رسمي)' },
      { de: 'Lass uns mal schauen, wie es zeitlich passt.', ar: 'دعنا نرى كيف يناسبنا الوقت.' },
    ],
    audioScript:
      'Hey, hast du am Samstag Bock auf Kino? Klar, geht klar! Wann treffen wir uns? Kein Stress, lass uns einfach um sieben vor dem Eingang treffen.',
    practiceItems: [
      {
        id: 'sp-umg-1',
        promptDe: 'Was bedeutet der umgangssprachliche Ausdruck „Ich bin heute fix und fertig“?',
        promptAr: 'ماذا تعني العبارة اليومية «Ich bin heute fix und fertig»؟',
        options: [
          'Ich bin total müde und erschöpft.',
          'Ich bin bereit zum Marathonlaufen.',
          'Ich habe gerade angefangen.',
          'Ich bin sehr wütend.',
        ],
        correctAnswer: 'Ich bin total müde und erschöpft.',
        explanationDe: '„fix und fertig sein“ ist eine extrem häufige Alltagswendung für große Erschöpfung.',
        explanationAr: 'عبارة يومية شائعة جداً تعني الإرهاق الشديد.',
      },
    ],
  },
  ...RICH_SPECIALIZED_MODULES,
];

// ===================== 19. DIALOGE UND ROLLENSPIELE (A1–C2) =====================
export const DIALOGUE_ROLEPLAY_ITEMS: DialogueRoleplayItem[] = [
  {
    id: 'dlg-a1-arzt',
    level: 'A1',
    titleDe: 'Beim Arzt einen Termin vereinbaren & Beschwerden schildern',
    titleAr: 'حجز موعد عند الطبيب وشرح الأعراض البسيطة',
    situationDe: 'Sie haben seit gestern Fieber und Halsschmerzen und rufen in der Arztpraxis an.',
    situationAr: 'لديك حمى وألم في الحلق منذ أمس وتتصل بعيادة الطبيب لحجز موعد.',
    roleADe: 'Patient / Patientin',
    roleBDe: 'Arzthelferin / Arzthelfer',
    tasksDe: ['Name nennen', 'Symptome beschreiben', 'Nach einem Termin heute fragen', 'Krankenkassenkarte bestätigen'],
    redemittel: [
      { de: 'Guten Tag, ich brauche bitte dringend einen Termin.', ar: 'مرحباً، أحتاج موعداً عاجلاً من فضلك.' },
      { de: 'Ich habe seit gestern Fieber und Halsschmerzen.', ar: 'لدي حمى وألم في الحلق منذ أمس.' },
    ],
    turns: [
      { speaker: 'B', name: 'Praxis Dr. Weber', de: 'Arztpraxis Doktor Weber, guten Tag! Wie kann ich Ihnen helfen?', ar: 'عيادة الدكتور فيبر، مرحباً! كيف يمكنني مساعدتك؟' },
      { speaker: 'A', name: 'Patient', de: 'Guten Tag, mein Name ist Rami Haddad. Ich habe seit gestern Fieber und starke Halsschmerzen. Kann ich heute vorbeikommen?', ar: 'مرحباً، اسمي رامي حداد. لدي حمى وألم شديد في الحلق منذ أمس. هل يمكنني الحضور اليوم؟' },
      { speaker: 'B', name: 'Praxis Dr. Weber', de: 'Ja, kommen Sie bitte um 11:30 Uhr in die Akutsprechstunde. Bringen Sie bitte Ihre Versichertenkarte mit.', ar: 'نعم، تفضل الساعة 11:30 في عيادة الحالات العاجلة وأحضر بطاقة التأمين الصحي.' },
      { speaker: 'A', name: 'Patient', de: 'Vielen Dank! Ich bin um 11:30 Uhr da. Auf Wiederhören!', ar: 'شكراً جزيلاً! سأكون هناك الساعة 11:30. إلى اللقاء!' },
    ],
    practiceItems: [
      {
        id: 'dlg-a1-p1',
        promptDe: 'Was müssen Sie in Deutschland zu jedem Arzttermin unbedingt mitbringen?',
        promptAr: 'ما الذي يجب إحضاره دائماً في كل موعد طبي بألمانيا؟',
        options: ['Die elektronische Gesundheitskarte (Versichertenkarte)', 'Einen Mietvertrag', 'Ein Diplom', 'Einen Führerschein'],
        correctAnswer: 'Die elektronische Gesundheitskarte (Versichertenkarte)',
        explanationDe: 'Die Gesundheitskarte der Krankenkasse wird am Empfang eingelesen.',
        explanationAr: 'بطاقة التأمين الصحي الإلكترونية مطلوبة عند الاستقبال في كل زيارة.',
      },
    ],
  },
  {
    id: 'dlg-a2-wohnung',
    level: 'A2',
    titleDe: 'Wohnungsbesichtigung: Fragen an die Vermieterin stellen',
    titleAr: 'معاينة شقة للإيجار وطرح الأسئلة على المالكة',
    situationDe: 'Sie besichtigen eine 2-Zimmer-Wohnung und fragen nach Warmmiete, Kaution und Einzugstermin.',
    situationAr: 'تعاين شقة من غرفتين وتسأل عن الإيجار الدافئ والتأمين وتاريخ الانتقال.',
    roleADe: 'Wohnungssuchende/r',
    roleBDe: 'Vermieterin',
    tasksDe: ['Sich kurz vorstellen', 'Nach Nebenkosten fragen', 'Einzugsdatum klären', 'Interesse höflich bekunden'],
    redemittel: [
      { de: 'Wie hoch sind die Nebenkosten pro Monat?', ar: 'كم تبلغ المصاريف الإضافية شهرياً؟' },
      { de: 'Ab wann könnte man in die Wohnung einziehen?', ar: 'ابتداءً من متى يمكن الانتقال إلى الشقة؟' },
    ],
    turns: [
      { speaker: 'A', name: 'Bewerber', de: 'Vielen Dank für die Besichtigung! Die Wohnung ist sehr hell. Wie hoch ist die Warmmiete genau?', ar: 'شكراً على المعاينة! الشقة مشرقة جداً. كم يبلغ الإيجار الدافئ بالضبط؟' },
      { speaker: 'B', name: 'Vermieterin', de: 'Die Kaltmiete beträgt 620 Euro und die Nebenkosten liegen bei 140 Euro, also 760 Euro warm.', ar: 'الإيجار البارد 620 يورو والمصاريف 140 يورو، أي 760 يورو دافئ.' },
      { speaker: 'A', name: 'Bewerber', de: 'Das passt gut in mein Budget. Ab wann ist die Wohnung frei?', ar: 'هذا يناسب ميزانيتي جيداً. ابتداءً من متى الشقة متاحة؟' },
      { speaker: 'B', name: 'Vermieterin', de: 'Ab dem 1. Mai. Wenn Sie Interesse haben, schicken Sie mir gern heute Abend Ihre Unterlagen.', ar: 'من الأول من مايو. إذا كنت مهتماً أرسل لي أوراقك مساء اليوم.' },
    ],
    practiceItems: [
      {
        id: 'dlg-a2-p1',
        promptDe: 'Wie hoch ist die Warmmiete in dem Dialog?',
        promptAr: 'كم يبلغ الإيجار الدافئ في الحوار؟',
        options: ['760 Euro', '620 Euro', '140 Euro', '900 Euro'],
        correctAnswer: '760 Euro',
        explanationDe: '620 Euro Kaltmiete + 140 Euro Nebenkosten = 760 Euro Warmmiete.',
        explanationAr: '620 + 140 = 760 يورو.',
      },
    ],
  },
  {
    id: 'dlg-b1-reklamation',
    level: 'B1',
    titleDe: 'Reklamation im Elektronikgeschäft: Defektes Gerät umtauschen',
    titleAr: 'شكوى واستبدال جهاز معطّل في متجر إلكترونيات',
    situationDe: 'Ihr neuer Laptop lädt nach einer Woche nicht mehr. Sie sprechen höflich, aber bestimmt mit dem Kundenservice.',
    situationAr: 'الحاسوب الجديد لا يشحن بعد أسبوع واحد، وتتحدث بأدب وحزم مع خدمة العملاء.',
    roleADe: 'Kunde / Kundin',
    roleBDe: 'Verkäufer / Verkäuferin',
    tasksDe: ['Problem schildern', 'Kassenbon vorzeigen', 'Umtausch oder Reparatur fordern', 'Lösung vereinbaren'],
    redemittel: [
      { de: 'Ich habe dieses Gerät letzte Woche hier gekauft, aber es funktioniert leider nicht richtig.', ar: 'اشتريت هذا الجهاز من هنا الأسبوع الماضي، لكنه لا يعمل بشكل صحيح.' },
      { de: 'Da ich es für mein Studium dringend brauche, hätte ich gern ein Austauschgerät.', ar: 'بما أنني أحتاجه بشدة لدراستي، أود الحصول على جهاز بديل.' },
    ],
    turns: [
      { speaker: 'A', name: 'Kundin', de: 'Guten Tag! Ich habe vor sechs Tagen diesen Laptop bei Ihnen gekauft, aber seit gestern lädt der Akku gar nicht mehr.', ar: 'مرحباً! اشتريت هذا الحاسوب منكم قبل ستة أيام، لكن منذ أمس لا تشحن البطارية إطلاقاً.' },
      { speaker: 'B', name: 'Verkäufer', de: 'Das tut mir leid. Haben Sie den Kassenbon dabei? Dann prüfen wir das sofort.', ar: 'يؤسفني ذلك. هل معك إيصال الشراء؟ سنفحصه فوراً.' },
      { speaker: 'A', name: 'Kundin', de: 'Ja, hier bitte. Da ich morgen eine Präsentation habe, wäre mir ein direkter Umtausch sehr wichtig.', ar: 'نعم، تفضل. وبما أن لدي عرضاً غداً، يهمني جداً استبداله مباشرة.' },
      { speaker: 'B', name: 'Verkäufer', de: 'Der Fehler liegt tatsächlich am Netzteil und am Anschluss. Wir tauschen das Gerät selbstverständlich sofort aus.', ar: 'العطل فعلاً في الشاحن والمنفذ. سنستبدل الجهاز فوراً بكل سرور.' },
    ],
    practiceItems: [
      {
        id: 'dlg-b1-p1',
        promptDe: 'Welcher Ton führt bei Reklamationen in Deutschland am schnellsten zum Erfolg?',
        promptAr: 'ما الأسلوب الأكثر نجاحاً عند تقديم شكوى في متجر بألمانيا؟',
        options: [
          'Höflich, sachlich und klar mit Beleg (Kassenbon) und konkretem Lösungswunsch',
          'Laut schreien ohne Kassenbon',
          'Das Geschäft kommentarlos verlassen',
          'Unklare Andeutungen machen',
        ],
        correctAnswer: 'Höflich, sachlich und klar mit Beleg (Kassenbon) und konkretem Lösungswunsch',
        explanationDe: 'Sachlichkeit plus Beleg überzeugt im Kundenservice am besten.',
        explanationAr: 'الوضوح والموضوعية مع إبراز الإيصال يحققان أسرع حل.',
      },
    ],
  },
  {
    id: 'dlg-b2-vorstellungsgespraech',
    level: 'B2',
    titleDe: 'Vorstellungsgespräch für eine Ausbildung / Stelle in Deutschland',
    titleAr: 'مقابلة عمل أو تكوين مهني في ألمانيا',
    situationDe: 'Die Personalleiterin fragt nach Ihrer Motivation, Ihren Stärken und Ihrem Umgang mit Stress.',
    situationAr: 'تسأل مديرة الموارد البشرية عن دافعك ونقاط قوتك وكيفية تعاملك مع ضغط العمل.',
    roleADe: 'Bewerber / Bewerberin',
    roleBDe: 'Personalleiterin',
    tasksDe: ['Motivation begründen', 'Konkretes Beispiel nennen', 'Rückfrage zum Team stellen'],
    redemittel: [
      { de: 'In stressigen Situationen behalte ich den Überblick, indem ich Aufgaben klar priorisiere.', ar: 'في المواقف الضاغطة أحافظ على تركيزي عبر ترتيب أولويات المهام بوضوح.' },
      { de: 'Wie sieht die Einarbeitung in den ersten Wochen konkret aus?', ar: 'كيف يكون برنامج التهيئة والتدريب خلال الأسابيع الأولى تحديداً؟' },
    ],
    turns: [
      { speaker: 'B', name: 'Personalleiterin', de: 'Warum möchten Sie gerade bei uns Ihre Ausbildung beginnen, Herr Benali?', ar: 'لماذا ترغب تحديداً في بدء تكوينك المهني لدينا يا سيد بنعلي؟' },
      { speaker: 'A', name: 'Bewerber', de: 'Ich habe mich intensiv über Ihr Unternehmen informiert und schätze besonders, dass Auszubildende früh Verantwortung übernehmen und alle Abteilungen kennenlernen.', ar: 'اطلعت بعمق على شركتكم وأقدّر بشكل خاص منح المتدربين مسؤولية مبكرة والتعرف على مختلف الأقسام.' },
      { speaker: 'B', name: 'Personalleiterin', de: 'Wie gehen Sie damit um, wenn einmal mehrere Aufgaben gleichzeitig anfallen?', ar: 'كيف تتصرف عندما تتراكم عدة مهام في وقت واحد؟' },
      { speaker: 'A', name: 'Bewerber', de: 'Ich mache mir sofort eine kurze Prioritätenliste, kläre dringende Fristen mit dem Team ab und arbeite konzentriert Schritt für Schritt.', ar: 'أعد فوراً قائمة أولويات قصيرة، أتحقق من المواعيد العاجلة مع الفريق، وأعمل بتركيز خطوة بخطوة.' },
    ],
    practiceItems: [
      {
        id: 'dlg-b2-p1',
        promptDe: 'Was hinterlässt am Ende eines Vorstellungsgesprächs einen besonders professionellen Eindruck?',
        promptAr: 'ما الذي يترك انطباعاً احترافياً قوياً في نهاية مقابلة العمل؟',
        options: [
          'Ein bis zwei durchdachte eigene Rückfragen zur Einarbeitung oder zum Team',
          'Die Antwort „Ich habe gar keine Fragen“',
          'Sofort nach dem ersten Urlaub fragen',
          'Auf das Smartphone schauen',
        ],
        correctAnswer: 'Ein bis zwei durchdachte eigene Rückfragen zur Einarbeitung oder zum Team',
        explanationDe: 'Durchdachte Rückfragen zeigen echtes Interesse und gute Vorbereitung.',
        explanationAr: 'طرح سؤالين مدروسين عن بيئة العمل والتدريب يُظهر اهتماماً حقيقياً واستعداداً جيداً.',
      },
    ],
  },
  {
    id: 'dlg-c1-c2-verhandlung',
    level: 'C2',
    titleDe: 'Akademisches Kolloquium & kontroverse Podiumsdebatte (C1–C2)',
    titleAr: 'مناظرة أكاديمية ونقاش رفيع المستوى (C1–C2)',
    situationDe: 'Sie debattieren über den Einsatz von KI-Systemen bei Prüfungsbewertungen an Universitäten.',
    situationAr: 'تناقش استخدام أنظمة الذكاء الاصطناعي في تقييم الامتحانات الجامعية.',
    roleADe: 'Befürworter/in kontrollierter KI-Unterstützung',
    roleBDe: 'Kritiker/in (Fokus Fairness & Datenschutz)',
    tasksDe: ['Position präzise eröffnen', 'Einwand aufgreifen und relativieren', 'Kompromissvorschlag formulieren'],
    redemittel: [
      { de: 'Bei aller berechtigten Skepsis lässt sich nicht bestreiten, dass …', ar: 'مع كل الشكوك المشروعة، لا يمكن إنكار أن ...' },
      { de: 'Voraussetzung wäre jedoch eine lückenlose menschliche Endkontrolle.', ar: 'لكن الشرط الأساسي يبقى المراجعة البشرية النهائية الكاملة.' },
    ],
    turns: [
      { speaker: 'B', name: 'Kritikerin', de: 'Wenn Algorithmen Essays bewerten, droht ein Verlust akademischer Originalität — kreative Gedankengänge passen selten in statistische Muster.', ar: 'عندما تقيّم الخوارزميات المقالات، نهدد الأصالة الأكاديمية؛ فالأفكار الإبداعية نادراً ما تنحصر في أنماط إحصائية.' },
      { speaker: 'A', name: 'Befürworter', de: 'Da sprechen Sie einen zentralen Punkt an, den ich vollständig teile. Deshalb plädiere ich keineswegs für automatisierte Noten, sondern lediglich für KI als erstes Feedback-Werkzeug, während die finale Bewertung zwingend bei den Lehrenden bleibt.', ar: 'أشرتِ إلى نقطة جوهرية أوافقك عليها تماماً؛ لذا لا أدعو إلى علامات آلية بل لاستخدام الذكاء الاصطناعي كأداة تغذية راجعة أولية مع بقاء التقييم النهائي بيد الأساتذة.' },
    ],
    practiceItems: [
      {
        id: 'dlg-c2-p1',
        promptDe: 'Welche rhetorische Technik nutzt der Befürworter im zweiten Redebeitrag?',
        promptAr: 'ما التقنية البلاغية التي استخدمها المؤيد في رده؟',
        options: [
          'Konzession (Einwand anerkennen) + präzise Eingrenzung der eigenen These',
          'Persönlicher Angriff',
          'Themenverfehlung',
          'Wortwörtliche Wiederholung',
        ],
        correctAnswer: 'Konzession (Einwand anerkennen) + präzise Eingrenzung der eigenen These',
        explanationDe: 'Konzession plus Differenzierung ist das Kennzeichen exzellenter C1/C2-Debatten.',
        explanationAr: 'الاعتراف بوجاهة جزء من كلام الخصم ثم تحديد الموقف بدقة هو قمة الرقي الحواري في C1/C2.',
      },
    ],
  },
  ...RICH_DIALOGUE_ROLEPLAYS,
];

// ===================== 24. FEHLERKORREKTUR-TRAINER (A1–C2) =====================
export const ERROR_CORRECTION_EXERCISES: ErrorCorrectionExercise[] = [
  {
    id: 'err-a1-1',
    level: 'A1',
    topicDe: 'Verbposition im Hauptsatz (Inversion)',
    topicAr: 'موقع الفعل في الجملة الرئيسية',
    faultySentence: 'Morgen ich gehe in die Sprachschule.',
    correctedSentence: 'Morgen gehe ich in die Sprachschule.',
    acceptedCorrections: [
      'Morgen gehe ich in die Sprachschule.',
      'Morgen gehe ich in die Sprachschule',
    ],
    errorHintDe: 'Das konjugierte Verb muss immer an Position 2 stehen!',
    errorHintAr: 'يجب أن يأتي الفعل المصرف دائماً في المركز الثاني في الجملة الخبرية!',
    explanationDe: 'Wenn eine Zeitangabe („Morgen“) auf Position 1 steht, rückt das Subjekt („ich“) hinter das Verb („gehe“).',
    explanationAr: 'عندما تبدأ الجملة بظرف زمان (Morgen) في المركز الأول، يأتي الفعل (gehe) ثانياً ثم الفاعل (ich).',
    explanationDarija: 'إلا بديتي الجملة بـ Morgen، الفعل خاصو يبقى ديما فالمكان 2، يعني: Morgen gehe ich ماشي Morgen ich gehe.',
  },
  {
    id: 'err-a1-2',
    level: 'A1',
    topicDe: 'Akkusativ bei maskulinen Nomen',
    topicAr: 'حالة النصب Akkusativ مع المذكر',
    faultySentence: 'Ich kaufe ein neuer Tisch.',
    correctedSentence: 'Ich kaufe einen neuen Tisch.',
    acceptedCorrections: [
      'Ich kaufe einen neuen Tisch.',
      'Ich kaufe einen neuen Tisch',
    ],
    errorHintDe: '„kaufen“ verlangt Akkusativ, und „Tisch“ ist maskulin (der Tisch).',
    errorHintAr: 'الفعل kaufen يتطلب Akkusativ وكلمة Tisch مذكرة (der Tisch).',
    explanationDe: 'Im Akkusativ maskulin wird „ein neuer“ zu „einen neuen“.',
    explanationAr: 'في حالة النصب للمذكر تتحول ein neuer إلى einen neuen.',
    explanationDarija: 'مع المذكر فـ Akkusativ كنبدلو ein بـ einen والصفة كتسالي بـ en: einen neuen Tisch.',
  },
  {
    id: 'err-a2-1',
    level: 'A2',
    topicDe: 'Perfekt mit „sein“ bei Bewegungsverben',
    topicAr: 'الماضي Perfekt مع الفعل المساعد sein',
    faultySentence: 'Gestern ich habe nach Berlin gefahren.',
    correctedSentence: 'Gestern bin ich nach Berlin gefahren.',
    acceptedCorrections: [
      'Gestern bin ich nach Berlin gefahren.',
      'Gestern bin ich nach Berlin gefahren',
    ],
    errorHintDe: 'Zwei Fehler: Verb auf Position 2 + welches Hilfsverb braucht „fahren“?',
    errorHintAr: 'خطآن: موقع الفعل في المركز الثاني + الفعل المساعد المناسب للفعل fahren.',
    explanationDe: '„fahren“ drückt eine Ortsveränderung aus und bildet das Perfekt mit „sein“; zudem steht „bin“ auf Position 2.',
    explanationAr: 'الفعل fahren يدل على انتقال مكاني لذا يأخذ sein في الماضي التام، ويأتي bin في المركز الثاني.',
    explanationDarija: 'الفعل fahren ديال الحركة والتنقل كياخد sein ماشي haben، والفعل كيبقى فالمكان 2: Gestern bin ich...',
  },
  {
    id: 'err-a2-2',
    level: 'A2',
    topicDe: 'Nebensatz mit „weil“',
    topicAr: 'الجملة الفرعية مع أداة الربط weil',
    faultySentence: 'Ich lerne Deutsch, weil ich will in Deutschland arbeiten.',
    correctedSentence: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten will.',
    acceptedCorrections: [
      'Ich lerne Deutsch, weil ich in Deutschland arbeiten will.',
      'Ich lerne Deutsch, weil ich in Deutschland arbeiten will',
    ],
    errorHintDe: 'Wo steht das konjugierte Verb („will“) in einem weil-Nebensatz?',
    errorHintAr: 'أين يقع الفعل المصرف (will) في الجملة التي تبدأ بـ weil؟',
    explanationDe: 'Nach „weil“ wandert das konjugierte Modalverb („will“) ganz ans Satzende hinter den Infinitiv („arbeiten“).',
    explanationAr: 'بعد weil ينتقل الفعل المصرف (will) إلى آخر الجملة بعد المصدر (arbeiten).',
    explanationDarija: 'من بعد weil، الفعل المصرف (will) كيمشي حتى لآخر الجملة: ...arbeiten will.',
  },
  {
    id: 'err-b1-1',
    level: 'B1',
    topicDe: 'Verben mit Präposition („warten auf“ + Akkusativ)',
    topicAr: 'الأفعال مع حروف الجر (warten auf + Akkusativ)',
    faultySentence: 'Ich warte für den Bus seit zwanzig Minuten.',
    correctedSentence: 'Ich warte seit zwanzig Minuten auf den Bus.',
    acceptedCorrections: [
      'Ich warte seit zwanzig Minuten auf den Bus.',
      'Ich warte auf den Bus seit zwanzig Minuten.',
      'Ich warte seit zwanzig Minuten auf den Bus',
      'Ich warte auf den Bus seit zwanzig Minuten',
    ],
    errorHintDe: 'Nicht aus dem Englischen („wait for“) übersetzen! Welche Präposition verlangt „warten“?',
    errorHintAr: 'لا تترجم حرفياً من الإنجليزية! ما حرف الجر الثابت مع الفعل warten؟',
    explanationDe: 'Im Deutschen heißt es fest „warten auf + Akkusativ“ (nicht „für“).',
    explanationAr: 'في الألمانية التركيب الثابت هو warten auf + Akkusativ وليس für.',
    explanationDarija: 'فالألمانية كنقولو warten auf ماشي für: Ich warte auf den Bus.',
  },
  {
    id: 'err-b2-1',
    level: 'B2',
    topicDe: 'Genitivpräposition „trotz“ vs. „obwohl“',
    topicAr: 'حرف الجر trotz مقابل أداة الربط obwohl',
    faultySentence: 'Trotz es stark regnete, gingen wir spazieren.',
    correctedSentence: 'Obwohl es stark regnete, gingen wir spazieren.',
    acceptedCorrections: [
      'Obwohl es stark regnete, gingen wir spazieren.',
      'Obwohl es stark regnete, gingen wir spazieren',
      'Trotz des starken Regens gingen wir spazieren.',
      'Trotz des starken Regens gingen wir spazieren',
    ],
    errorHintDe: '„trotz“ ist eine Präposition (+ Nomen im Genitiv), keine Konjunktion für einen Nebensatz!',
    errorHintAr: 'trotz حرف جر يأتي بعده اسم في Genitiv، أما قبل الجملة الفعلية فنستخدم obwohl!',
    explanationDe: 'Vor einem Nebensatz mit Verb steht „obwohl“ („Obwohl es stark regnete, …“); „trotz“ verlangt ein Nomen („Trotz des starken Regens …“).',
    explanationAr: 'قبل الجملة التي تحتوي على فعل نستخدم obwohl، أما trotz فيتبعها اسم في حالة Genitiv.',
    explanationDarija: 'إلا عندك جملة فيها فعل استعمل obwohl، و إلا عندك غير اسم استعمل trotz: Trotz des starken Regens.',
  },
  {
    id: 'err-c1-1',
    level: 'C1',
    topicDe: 'Konjunktiv I vs. Ersatzform im Konjunktiv II',
    topicAr: 'صيغة Konjunktiv I والبديل Konjunktiv II',
    faultySentence: 'Die Forschenden erklärten, sie haben neue Daten ausgewertet.',
    correctedSentence: 'Die Forschenden erklärten, sie hätten neue Daten ausgewertet.',
    acceptedCorrections: [
      'Die Forschenden erklärten, sie hätten neue Daten ausgewertet.',
      'Die Forschenden erklärten, sie hätten neue Daten ausgewertet',
    ],
    errorHintDe: '„sie haben“ ist mit dem Indikativ identisch — welche Ersatzform ist auf C1 nötig?',
    errorHintAr: 'صيغة sie haben مطابقة لصيغة الإخبار؛ ما الصيغة البديلة المطلوبة في C1؟',
    explanationDe: 'Bei Formengleichheit zwischen Indikativ und Konjunktiv I weicht man auf den Konjunktiv II aus: „sie hätten“.',
    explanationAr: 'عند تطابق الصيغة مع الإخبار ننتقل إلى Konjunktiv II أي sie hätten.',
    explanationDarija: 'حيت sie haben هي نفسها فالحاضر العادي، فالكلام غير المباشر خاصها ترجع sie hätten.',
  },
  {
    id: 'err-c2-1',
    level: 'C2',
    topicDe: 'Funktionsverbgefüge & Genitivrektion auf C2',
    topicAr: 'مركبات الأفعال الوظيفية وإعراب Genitiv في C2',
    faultySentence: 'Ungeachtet die heftige Kritik nahm der Ausschuss eine Reform in Betracht.',
    correctedSentence: 'Ungeachtet der heftigen Kritik zog der Ausschuss eine Reform in Betracht.',
    acceptedCorrections: [
      'Ungeachtet der heftigen Kritik zog der Ausschuss eine Reform in Betracht.',
      'Ungeachtet der heftigen Kritik zog der Ausschuss eine Reform in Betracht',
    ],
    errorHintDe: 'Zwei C2-Feinheiten: Welchen Kasus verlangt „ungeachtet“? Und welches Verb gehört zu „in Betracht“?',
    errorHintAr: 'نقطتان دقيقتان في C2: حالة الإعراب بعد ungeachtet، والفعل الصحيح مع in Betracht.',
    explanationDe: '„ungeachtet“ regiert den Genitiv („der heftigen Kritik“), und das feste Funktionsverbgefüge lautet „in Betracht ziehen“ (Präteritum: „zog“).',
    explanationAr: 'يتطلب ungeachtet حالة Genitiv (der heftigen Kritik)، والفعل الثابت هو in Betracht ziehen (ماضيه zog).',
    explanationDarija: 'بعد ungeachtet خاص Genitiv (der heftigen Kritik)، والتعبير الثابت هو in Betracht ziehen ماشي nehmen.',
  },
  ...RICH_ERROR_CORRECTIONS,
];

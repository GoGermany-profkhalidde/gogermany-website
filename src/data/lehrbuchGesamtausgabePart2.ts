import type { GesamtausgabeChapter } from './lehrbuchGesamtausgabeTypes';

/**
 * GoGermany Lehrbuch Gesamtausgabe — Teil 2:
 * Band 4 (B2 · Kapitel 10–12)
 * Band 5 (C1 · Kapitel 13–14)
 * Band 6 (C2 · Kapitel 15–16)
 */
export const GESAMTAUSGABE_CHAPTERS_PART_2: GesamtausgabeChapter[] = [
  // =========================================================================
  // BAND 4 (B2) — KAPITEL 10
  // =========================================================================
  {
    id: 'gg-kap-10',
    chapterNumber: 10,
    bandNumber: 4,
    level: 'B2',
    title: 'Wissenschaft, Klima & Gesundheit',
    subtitle: 'Funktionsverbgefüge, Nominalisierung, Partizipialattribute & telc B2 Leseverstehen',
    isFreeSample: false,
    grammarFocus: [
      'Funktionsverbgefüge (in Betracht ziehen, eine Rolle spielen, zur Verfügung stellen)',
      'Nominalisierung (Verbalsatz → Präpositionalphrase mit Genitiv)',
      'Erweiterte Partizipialattribute (Partizip I aktiv vs. Partizip II passiv)',
    ],
    exerciseTypes: ['Funktionsverbgefüge', 'Nominalisierung & Partizipialattribute', 'telc B2 Leseverstehen'],
    examReference: 'telc Deutsch B2 · Goethe-Zertifikat B2 · ÖSD ZB2 (Leseverstehen & Sprachbausteine)',
    introDe:
      'Sie erschließen anspruchsvolle Wissenschafts- und Gesundheitstexte auf B2-Niveau, setzen gehobene Funktionsverbgefüge präzise ein, verdichten Nebensätze durch Nominalisierung und lösen erweiterte Partizipialattribute mühelos auf.',
    introAr:
      'تستوعب النصوص العلمية والصحية المتقدمة بمستوى B2، وتوظف التراكيب الفعلية الاصطلاحية (Funktionsverbgefüge)، وتحوّل الجمل إلى تراكيب اسمية (Nominalisierung)، وتفهم الصفات المشتقة الموسعة.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Partizip I vs. Partizip II vor dem Nomen)',
    darijaBridgeDe:
      'Merke: Partizip I („die steigenden Temperaturen“) bedeutet AKTIV & gleichzeitig. Partizip II („die veröffentlichte Studie“) bedeutet PASSIV & abgeschlossen.',
    darijaBridgeAr:
      'بالدارجة المغربية: \u2066Partizip I\u2069 (كيسالي بـ -d بحال \u2066steigend\u2069) يعني الفعل كيوقع دابا ومعلوم (درجات الحرارة المرتفعة حالياً)، أما \u2066Partizip II\u2069 (\u2066veröffentlicht\u2069) فكيعني مفعول وتمّ بالفعل (الدراسة المنشورة).',
    learningGoals: [
      'Prüfungsrelevante Funktionsverbgefüge im B2-Kontext sicher kombinieren',
      'Nebensätze in kompakte Nominalgruppen umwandeln und umgekehrt',
      'Erweiterte Partizipialattribute in Sachtexten präzise entschlüsseln',
    ],
    dialogueTitle: 'Fachgespräch: Neue Klimastudie & Präventionsmedizin',
    dialogue: [
      {
        speaker: 'Dr. Weber',
        de: 'Die im vergangenen Monat veröffentlichte Studie stellt eine klare Verbindung zwischen Luftqualität und Atemwegserkrankungen her.',
        ar: 'الدراسة المنشورة الشهر الماضي تضع صلة واضحة بين جودة الهواء وأمراض الجهاز التنفسي.',
      },
      {
        speaker: 'Amina',
        de: 'Aufgrund der steigenden Sommerhitze müssen Städte dringend kühlende Grünflächen zur Verfügung stellen.',
        ar: 'بسبب ارتفاع حرارة الصيف يجب على المدن توفير مساحات خضراء مبرّدة بشكل عاجل.',
      },
      {
        speaker: 'Dr. Weber',
        de: 'Richtig — Prävention spielt dabei eine entscheidende Rolle und sollte frühzeitig in Betracht gezogen werden.',
        ar: 'صحيح — الوقاية تلعب هنا دوراً حاسماً وينبغي أخذها بعين الاعتبار مبكراً.',
      },
    ],
    vocabulary: [
      {
        term: 'in Betracht ziehen',
        forms: 'zog … in Betracht',
        ar: 'يأخذ بعين الاعتبار',
        darija: 'ياخد بعين الاعتبار',
        exampleDe: 'Forschende ziehen neue Impfstrategien in Betracht.',
      },
      {
        term: 'zur Verfügung stellen',
        forms: 'stellte … zur Verfügung',
        ar: 'يضع رهن الإشارة / يوفّر',
        darija: 'يوفّر / يحط رهن الإشارة',
        exampleDe: 'Die Universität stellt offene Klimadaten zur Verfügung.',
      },
      {
        term: 'die Prävention',
        forms: 'Sg.',
        ar: 'الوقاية',
        darija: 'الوقاية',
        exampleDe: 'Durch gezielte Prävention lassen sich viele Krankheiten vermeiden.',
      },
      {
        term: 'die Erkenntnis',
        forms: 'die Erkenntnisse',
        ar: 'النتيجة العلمية / الإدراك',
        darija: 'الخلاصة العلمية',
        exampleDe: 'Diese Erkenntnis hat weitreichende Folgen für die Medizin.',
      },
    ],
    grammarTitle: 'Funktionsverbgefüge, Nominalisierung & Partizipialattribute',
    grammarExplanationDe:
      'In Funktionsverbgefügen trägt das Nomen die Hauptbedeutung („eine Entscheidung treffen“ = entscheiden). Bei der Nominalisierung wird ein Nebensatz mit einer Präposition + Nomen ersetzt („weil die Temperatur steigt“ → „wegen des Temperaturanstiegs“).',
    grammarExplanationAr:
      'في التراكيب الفعلية الاصطلاحية يحمل الاسم المعنى الأساسي. وفي التحويل الاسمي نختصر جملة فرعية إلى حرف جر + اسم مضاف إليه، مما يمنح النص أسلوباً أكاديمياً ومهنياً بمستوى B2.',
    grammarFormula: 'Präposition + Nomen (Gen.) | Artikel + [Erweiterung + Partizip I/II + Endung] + Nomen',
    grammarTable: {
      title: 'B2-Kernstrukturen: Verbalstil vs. Nominalstil',
      headers: ['Struktur', 'Verbalstil', 'Nominalstil / B2-Form'],
      rows: [
        ['Funktionsverbgefüge', 'etwas berücksichtigen', 'etwas in Betracht ziehen'],
        ['Nominalisierung (kausal)', 'weil die Kosten steigen', 'aufgrund des Kostenanstiegs'],
        ['Partizip I (aktiv)', 'Temperaturen, die steigen', 'die weltweit steigenden Temperaturen'],
        ['Partizip II (passiv)', 'Daten, die geprüft wurden', 'die sorgfältig geprüften Daten'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'eine Entscheidung machen',
        right: 'eine Entscheidung treffen',
        note: 'Funktionsverbgefüge sind feste Verbindungen — „machen“ ist hier falsch!',
      },
      {
        wrong: 'die geöffnende Studie',
        right: 'die veröffentlichte Studie',
        note: 'Abgeschlossene passive Handlungen verlangen Partizip II, nicht Partizip I.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap10-ex-a',
        title: 'Übung 1 · Funktionsverbgefüge, Nominalisierung & Partizipialattribute',
        instruction: 'Ergänzen Sie das korrekte Funktionsverb oder formen Sie um.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Im Gesundheitssystem ______ die Früherkennung eine große Rolle.',
            shortAnswer: 'spielt',
            grammarRuleOneSentence: 'Das feste Funktionsverbgefüge lautet „eine Rolle spielen“.',
            commonMistake: '„macht eine große Rolle“ durch wörtliche Übersetzung.',
          },
          {
            num: '1.2',
            prompt: 'Nominalisierung: „Weil die Luft verschmutzt ist, …“ → Aufgrund der ______ …',
            shortAnswer: 'Luftverschmutzung',
            grammarRuleOneSentence: '„aufgrund“ verlangt ein Nomen im Genitiv („der Luftverschmutzung“).',
            commonMistake: '„Aufgrund die Luft verschmutzt ist“ — Nebensatz statt Nomen nach „aufgrund“.',
          },
          {
            num: '1.3',
            prompt: 'Partizipialattribut (passiv): eine Studie, die in Berlin durchgeführt wurde → eine in Berlin ______ Studie.',
            shortAnswer: 'durchgeführte',
            grammarRuleOneSentence: 'Die abgeschlossene Passivhandlung wird mit dem deklinierten Partizip II („durchgeführte“) ausgedrückt.',
            commonMistake: '„durchführende Studie“ — Partizip I statt Partizip II.',
          },
          {
            num: '1.4',
            prompt: 'Die Klinik ______ den Patienten neue Informationsmaterialien zur Verfügung.',
            shortAnswer: 'stellt',
            grammarRuleOneSentence: 'Die feste Verbindung lautet „jemandem etwas zur Verfügung stellen“.',
            commonMistake: '„gibt zur Verfügung“ statt „stellt zur Verfügung“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc B2 · Leseverstehen (Global- & Detailverstehen) & Sprachbausteine',
      speakingTaskDe:
        'Fassen Sie eine wissenschaftliche Erkenntnis zum Thema Klimawandel & Gesundheit in 2 Minuten strukturiert zusammen.',
      speakingTaskAr:
        'لخّص نتيجة علمية حول تغيّر المناخ والصحة بشكل منظم خلال دقيقتين.',
      speakingChecklist: ['Mindestens 2 Funktionsverbgefüge', '1 erweitertes Partizipialattribut', 'Klare Schlussfolgerung'],
      writingTaskDe:
        'Sachtext-Zusammenfassung (140 Wörter): Erläutern Sie Ursachen und Maßnahmen gegen städtische Hitzewellen im Nominalstil.',
      writingTaskAr:
        'ملخص نص علمي (140 كلمة): اشرح أسباب موجات الحر في المدن وإجراءات مواجهتها بالأسلوب الاسمي.',
      writingChecklist: ['Sachlicher Stil', 'Nominalisierung mit „aufgrund / infolge“', 'Korrekte Fachbegriffe'],
      examTips: ['Lösen Sie im telc-B2-Leseverstehen lange Partizipialattribute beim Lesen im Kopf kurz in Relativsätze auf — dann wird der Satz sofort glasklar!'],
    },
  },

  // =========================================================================
  // BAND 4 (B2) — KAPITEL 11
  // =========================================================================
  {
    id: 'gg-kap-11',
    chapterNumber: 11,
    bandNumber: 4,
    level: 'B2',
    title: 'Wirtschaft, Verträge & Konfliktlösung',
    subtitle: 'Konjunktiv II Vergangenheit, Passiv mit Modalverben, Zustandspassiv & formelle Beschwerde/Anfrage',
    isFreeSample: false,
    grammarFocus: [
      'Konjunktiv II der Vergangenheit (hätte/wäre + Partizip II)',
      'Passiv mit Modalverben (muss geprüft werden / konnte geklärt werden)',
      'Vorgangspassiv (werden) vs. Zustandspassiv (sein + Partizip II)',
    ],
    exerciseTypes: ['Konjunktiv II Vergangenheit', 'Passiv mit Modalverben & Zustandspassiv', 'Formelle Beschwerde/Anfrage (telc B2 Schreiben)'],
    examReference: 'telc Deutsch B2 · Goethe-Zertifikat B2 · ÖSD ZB2 (Beschwerdebrief & Informationsanfrage)',
    introDe:
      'Sie verhandeln souverän über Verträge, Lieferbedingungen und Reklamationen, bewerten vergangene Fehler mit Konjunktiv II Vergangenheit, unterscheiden Vorgangs- und Zustandspassiv und schreiben punktgenaue B2-Beschwerde- und Anfragebriefe.',
    introAr:
      'تتفاوض بثقة حول العقود وشروط التسليم والشكاوى، وتقيّم أخطاء الماضي بـ Konjunktiv II للماضي، وتميّز بين المبني للمجهول للحدث والحالة، وتكتب رسائل شكوى واستفسار رسمية بمستوى B2.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Vorgangspassiv vs. Zustandspassiv)',
    darijaBridgeDe:
      '„Der Vertrag wird unterschrieben“ (Vorgang: genau jetzt in Arbeit). „Der Vertrag ist unterschrieben“ (Zustand: fertig, Ergebnis liegt vor!).',
    darijaBridgeAr:
      'بالدارجة المغربية: \u2066wird unterschrieben\u2069 = العقد كيتسينا دابا (العملية خدامة)، أما \u2066ist unterschrieben\u2069 = العقد مسيني وواجد (النتيجة النهائية)!',
    learningGoals: [
      'Irreale Bedingungen in der Vergangenheit („Hätten wir früher reagiert, …“) bilden',
      'Verpflichtungen im Passiv mit Modalverben („muss erstattet werden“) formulieren',
      'Eine formelle telc-B2-Beschwerde oder Informationsanfrage mit klarer Fristsetzung schreiben',
    ],
    dialogueTitle: 'Geschäftstelefonat: Reklamation einer fehlerhaften Lieferung',
    dialogue: [
      {
        speaker: 'Einkaufsleiterin',
        de: 'Guten Tag! Unsere Bestellung vom 4. Mai ist zwar geliefert, aber drei Geräte sind beschädigt.',
        ar: 'نهارك سعيد! طلبيتنا بتاريخ 4 ماي قد وصلت بالفعل، لكن ثلاثة أجهزة متضررة.',
      },
      {
        speaker: 'Kundenservice',
        de: 'Das tut uns sehr leid. Hätten wir die Verpackung doppelt geprüft, wäre dieser Schaden nicht entstanden.',
        ar: 'نأسف جداً لذلك. لو كنا فحصنا التغليف مرتين لما وقع هذا الضرر.',
      },
      {
        speaker: 'Einkaufsleiterin',
        de: 'Die defekte Ware muss bis Freitag kostenlos ersetzt oder der Betrag vollständig erstattet werden.',
        ar: 'يجب استبدال البضاعة المعطوبة مجاناً قبل يوم الجمعة أو استرجاع المبلغ بالكامل.',
      },
    ],
    vocabulary: [
      {
        term: 'die Reklamation',
        forms: 'die Reklamationen',
        ar: 'الشكوى التجارية / الاعتراض',
        darija: 'الشكاية / الريكلاماسيون',
        exampleDe: 'Bitte bearbeiten Sie unsere Reklamation innerhalb von fünf Werktagen.',
      },
      {
        term: 'die Frist',
        forms: 'die Fristen',
        ar: 'المهلة / الأجل',
        darija: 'الأجل المحدد',
        exampleDe: 'Wir setzen Ihnen eine angemessene Frist bis zum 15. Juni.',
      },
      {
        term: 'die Erstattung',
        forms: 'die Erstattungen',
        ar: 'استرداد المبلغ',
        darija: 'ترجاع الفلوس',
        exampleDe: 'Ich erwarte eine anteilige Erstattung der Kursgebühren.',
      },
      {
        term: 'die Vertragsklausel',
        forms: 'die Vertragsklauseln',
        ar: 'بند العقد',
        darija: 'شرط فالعقد',
        exampleDe: 'Vor der Unterschrift muss jede Vertragsklausel geprüft werden.',
      },
    ],
    grammarTitle: 'Konjunktiv II Vergangenheit, Passiv mit Modalverben & Zustandspassiv',
    grammarExplanationDe:
      'Konjunktiv II Vergangenheit besteht aus „hätte/wäre + Partizip II“. Im Passiv mit Modalverb steht das konjugierte Modalverb auf Position 2 und „Partizip II + werden“ am Satzende. Das Zustandspassiv („sein + Partizip II“) beschreibt das Resultat.',
    grammarExplanationAr:
      'يتكون Konjunktiv II للماضي من hätte/wäre + Partizip II. وفي المبني للمجهول مع فعل الكيفية يأتي فعل الكيفية في الموقع 2 وتأتي «Partizip II + werden» في النهاية. أما مبني الحالة فيستعمل «sein + Partizip II».',
    grammarFormula: 'hätte/wäre + Partizip II | Modalverb + … + Partizip II + werden | sein + Partizip II',
    grammarTable: {
      title: 'B2-Vertragsgrammatik im Vergleich',
      headers: ['Struktur', 'Formel', 'Beispiel'],
      rows: [
        ['Konjunktiv II Verg.', 'hätte/wäre + Partizip II', 'Hätte ich das gewusst, wäre ich nicht hingefahren.'],
        ['Passiv + Modalverb', 'muss/kann/soll + … + P.II + werden', 'Der Mangel muss umgehend behoben werden.'],
        ['Zustandspassiv', 'ist / sind + Partizip II', 'Die Rechnung ist bereits bezahlt.'],
        ['Vorgangspassiv', 'wird / werden + Partizip II', 'Die Rechnung wird heute überwiesen.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Der Schaden muss werden ersetzt.',
        right: 'Der Schaden muss ersetzt werden.',
        note: 'Am Satzende steht immer zuerst das Partizip II und ganz zuletzt „werden“!',
      },
      {
        wrong: 'Wenn ich früher gekommen hätte, …',
        right: 'Wenn ich früher gekommen wäre, …',
        note: 'Verben der Bewegung (kommen, fahren, gehen) bilden auch den Konjunktiv II Vergangenheit mit „wäre“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap11-ex-a',
        title: 'Übung 1 · Konjunktiv II Vergangenheit, Modalverb-Passiv & Zustandspassiv',
        instruction: 'Ergänzen Sie die korrekte Verbkonstruktion.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Wenn der Kundenservice schneller reagiert ______ (haben), ______ wir den Vertrag nicht gekündigt. (haben)',
            shortAnswer: 'hätte / hätten',
            grammarRuleOneSentence: 'Beide Verben bilden den Konjunktiv II Vergangenheit mit „hätte(n)“ + Partizip II.',
            commonMistake: '„würde reagiert haben“ — unnötig umständliche Ersatzform statt „hätte reagiert“.',
          },
          {
            num: '1.2',
            prompt: 'Passiv + Modalverb: Der Fehler ______ sofort ______ ______. (müssen / korrigieren)',
            shortAnswer: 'muss / korrigiert werden',
            grammarRuleOneSentence: 'Im Modalverb-Passiv steht „muss“ auf Position 2 und „korrigiert werden“ am Satzende.',
            commonMistake: '„muss werden korrigiert“ — falsche Reihenfolge am Satzende.',
          },
          {
            num: '1.3',
            prompt: 'Zustandspassiv (Ergebnis): Alle Unterlagen ______ seit gestern vollständig ______. (prüfen)',
            shortAnswer: 'sind / geprüft',
            grammarRuleOneSentence: 'Das Zustandspassiv beschreibt das vorliegende Ergebnis mit konjugiertem „sein“ + Partizip II.',
            commonMistake: '„werden geprüft“ statt „sind geprüft“, wenn das Ergebnis bereits vorliegt.',
          },
          {
            num: '1.4',
            prompt: 'Ohne das Missverständnis ______ die Lieferung pünktlich ______. (sein / ankommen)',
            shortAnswer: 'wäre / angekommen',
            grammarRuleOneSentence: '„ankommen“ verlangt „sein“ als Perfekt-Hilfsverb → Konjunktiv II Vergangenheit „wäre angekommen“.',
            commonMistake: '„hätte angekommen“ — falsches Hilfsverb.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc B2 · Formelle Beschwerde oder Bitte um Information (Schreiben)',
      speakingTaskDe:
        'Konfliktgespräch im Büro: Eine wichtige Lieferung fehlt vor einem Kundentermin. Suchen Sie gemeinsam eine sachliche Lösung.',
      speakingTaskAr:
        'محادثة حل نزاع في المكتب: شحنة مهمة لم تصل قبل موعد العميل. ابحثا معاً عن حل عملي ومهني.',
      speakingChecklist: ['Sachlicher Ton trotz Verärgerung', 'Passiv mit Modalverb („muss geliefert werden“)', 'Klare Vereinbarung treffen'],
      writingTaskDe:
        'telc B2 Beschwerdebrief (150–180 Wörter): Ihr Sprachkurs entsprach nicht der Anzeige (Gruppengröße, fehlende Materialien, Ausfall von Terminen). Schildern Sie die Mängel und fordern Sie eine Lösung mit Frist.',
      writingTaskAr:
        'رسالة شكوى رسمية telc B2 (150–180 كلمة): الدورة لم تطابق الإعلان. صف الاختلالات واطلب حلاً مع تحديد مهلة زمنية.',
      writingChecklist: ['Betreff & Datum', 'Alle 4 Leitpunkte ausführlich', 'Mindestens 1 Passiv mit Modalverb & 1 Konjunktiv II Verg.', 'Höfliche, aber bestimmte Fristsetzung'],
      examTips: ['In der telc-B2-Beschwerde überzeugt ein sachlicher, höflich-bestimmter Stil („Ich erwarte eine Rückmeldung bis zum …“) weit mehr als emotionale Vorwürfe.'],
    },
  },

  // =========================================================================
  // BAND 4 (B2) — KAPITEL 12
  // =========================================================================
  {
    id: 'gg-kap-12',
    chapterNumber: 12,
    bandNumber: 4,
    level: 'B2',
    title: 'Präsentation, Argumentation & Debatte',
    subtitle: 'Konzessive & finale Strukturen, B2 telc MASTERCLASS Vortrag & Rückfragen',
    isFreeSample: false,
    grammarFocus: [
      'Konzessive Strukturen (obwohl, obgleich, wenngleich, ungeachtet + Gen.)',
      'Finale Strukturen (damit vs. um … zu, zwecks + Gen.)',
      'B2 telc MASTERCLASS: Strukturierter Kurzvortrag, Diskussionsleitung & Rückfragen',
    ],
    exerciseTypes: ['Konzessive & finale Umformungen', 'Argumentations-Redemittel', 'B2 telc MASTERCLASS Vortrag & Rückfragen'],
    examReference: 'B2 telc MASTERCLASS · Goethe-Zertifikat B2 · ÖSD ZB2 (Sprechen Teil 1–3)',
    introDe:
      'Sie trainieren das Herzstück der mündlichen B2-Prüfung: Mit konzessiven und finalen Satzstrukturen bauen Sie überzeugende Pro-und-Contra-Argumente auf, halten Ihren 90-Sekunden-Vortrag souverän und beantworten kritische Rückfragen der Prüfer.',
    introAr:
      'تتدرّب على قلب الامتحان الشفوي B2: تبني حججاً متوازنة بالروابط الاستدراكية والغائية، وتلقي عرضك الشفوي بثقة، وتجيب بمهارة على أسئلة الممتحنين.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („um … zu“ vs. „damit“)',
    darijaBridgeDe:
      'Gleiches Subjekt im Haupt- und Nebensatz → „um … zu“ (Ich übe laut, um sicher zu sprechen). Verschiedene Subjekte → immer „damit“ (Prof. Khalid gibt Tipps, damit wir bestehen)!',
    darijaBridgeAr:
      'بالدارجة المغربية: إذا نفس الشخص فالجملتين بجوج كنستعملو «\u2066um … zu\u2069» (كنتمرن باش نهضر مزيان). وإذا الفاعل مختلف كنستعملو «\u2066damit\u2069» (الأستاذ كيعطي نصائح باش حنا ننجحو)!',
    learningGoals: [
      'Gegenargumente elegant mit „obwohl / obgleich / ungeachtet“ einbinden',
      'Ziele eindeutig mit „um … zu“ (identisches Subjekt) oder „damit“ (Subjektwechsel) formulieren',
      'Einen kompletten B2-telc-MASTERCLASS-Vortrag inkl. Rückfragen und Diskussion meistern',
    ],
    dialogueTitle: 'B2 telc MASTERCLASS: Kurzvortrag & Prüfer-Rückfragen',
    dialogue: [
      {
        speaker: 'Kandidatin',
        de: 'Obgleich Homeoffice die Teamkommunikation manchmal erschwert, nutzen viele Firmen hybride Modelle, um Fachkräfte langfristig zu binden.',
        ar: 'رغم أن العمل عن بُعد يصعّب التواصل أحياناً، تعتمد شركات كثيرة نماذج هجينة للحفاظ على الكفاءات على المدى الطويل.',
      },
      {
        speaker: 'Partner',
        de: 'Spannender Vortrag! Was sollte ein Betrieb tun, damit neue Mitarbeitende im Homeoffice gut eingearbeitet werden?',
        ar: 'عرض رائع! ماذا ينبغي للشركة أن تفعل حتى يتم إدماج الموظفين الجدد بشكل جيد أثناء العمل عن بُعد؟',
      },
      {
        speaker: 'Kandidatin',
        de: 'Ungeachtet der räumlichen Distanz helfen feste Mentoren-Gespräche zwecks schneller Rückmeldung in den ersten Wochen.',
        ar: 'بغض النظر عن البُعد الجغرافي، تساعد لقاءات الإرشاد الثابتة بغرض التغذية الراجعة السريعة في الأسابيع الأولى.',
      },
    ],
    vocabulary: [
      {
        term: 'der Standpunkt',
        forms: 'die Standpunkte',
        ar: 'وجهة النظر / الموقف',
        darija: 'الموقف / الرأي',
        exampleDe: 'Ich möchte meinen Standpunkt anhand eines konkreten Beispiels erläutern.',
      },
      {
        term: 'das Gegenargument',
        forms: 'die Gegenargumente',
        ar: 'الحجة المضادة',
        darija: 'الحجة المعاكسة',
        exampleDe: 'Ein überzeugender Vortrag greift auch ein Gegenargument auf.',
      },
      {
        term: 'einerseits … andererseits',
        forms: 'Konnektor',
        ar: 'من جهة … ومن جهة أخرى',
        darija: 'من جيهة … ومن جيهة أخرى',
        exampleDe: 'Einerseits spart man Pendelzeit, andererseits fehlt der persönliche Austausch.',
      },
      {
        term: 'zusammenfassend',
        forms: 'Adv.',
        ar: 'باختصار / وخلاصة القول',
        darija: 'والخلاصة',
        exampleDe: 'Zusammenfassend lässt sich sagen, dass Balance entscheidend ist.',
      },
    ],
    grammarTitle: 'Konzessive & Finale Strukturen (Verbal vs. Nominal)',
    grammarExplanationDe:
      'Konzessive Strukturen drücken einen wirkungslosen Gegengrund aus (obwohl/obgleich + Nebensatz; trotz/ungeachtet + Genitiv). Finale Strukturen drücken Zweck und Absicht aus (um … zu bei gleichem Subjekt; damit bei Subjektwechsel; zwecks/zur + Nomen).',
    grammarExplanationAr:
      'التراكيب الاستدراكية تعبّر عن التناقض رغم وجود سبب مضاد، أما التراكيب الغائية فتعبّر عن الهدف: «um … zu» عند وحدة الفاعل و «damit» عند اختلاف الفاعل.',
    grammarFormula: 'Gleiches Subjekt: um … zu + Inf. | Verschiedene Subjekte: damit + Subjekt + … + Verb',
    grammarTable: {
      title: 'Konzessiv & Final für die B2-Argumentation',
      headers: ['Bedeutung', 'Nebensatz', 'Infinitiv / Nominal'],
      rows: [
        ['Konzessiv', 'obwohl / obgleich / wenngleich', 'trotz / ungeachtet + Genitiv'],
        ['Final (gleiches Subjekt)', 'damit ich bestehe', 'um zu bestehen (eleganter!)'],
        ['Final (Subjektwechsel)', 'damit der Partner versteht', 'zwecks besseren Verständnisses'],
        ['B2-Vortragsstruktur', 'Einleitung → Hauptteil → Beispiel', '→ Pro/Contra → Fazit & Rückfrage'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Ich spreche langsam, um der Partner mich zu verstehen.',
        right: 'Ich spreche langsam, damit der Partner mich versteht.',
        note: 'Bei zwei verschiedenen Subjekten (ich ≠ der Partner) ist „um … zu“ grammatisch verboten — immer „damit“!',
      },
      {
        wrong: 'Obwohl es regnet, aber wir gehen raus.',
        right: 'Obwohl es regnet, gehen wir raus.',
        note: 'Niemals „obwohl“ UND „aber“ im selben Satz kombinieren (doppelter Gegensatz)!',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap12-ex-a',
        title: 'Übung 1 · Konzessive & Finale Strukturen',
        instruction: 'Ergänzen Sie „um … zu“, „damit“, „obgleich“ oder „ungeachtet“.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Sie gliedert ihren Vortrag klar, ______ die Prüfer jeder These leicht folgen können.',
            shortAnswer: 'damit',
            grammarRuleOneSentence: 'Da das Subjekt wechselt (sie → die Prüfer), muss der finale Nebensatz mit „damit“ eingeleitet werden.',
            commonMistake: '„um die Prüfer folgen zu können“ — „um … zu“ erlaubt keinen Subjektwechsel.',
          },
          {
            num: '1.2',
            prompt: 'Ich trainiere mit einer Stoppuhr, ______ die 90-Sekunden-Grenze exakt ______.',
            shortAnswer: 'um / einzuhalten',
            grammarRuleOneSentence: 'Bei identischem Subjekt („ich“) steht „um … zu“, wobei „zu“ bei trennbaren Verben zwischen Vorsilbe und Stamm tritt („einzuhalten“).',
            commonMistake: '„zu einhalten“ statt „einzuhalten“.',
          },
          {
            num: '1.3',
            prompt: '______ (trotz / obwohl) der strengen Zeitvorgabe beantwortete er alle Rückfragen ruhig.',
            shortAnswer: 'Trotz',
            grammarRuleOneSentence: 'Vor einer Nominalgruppe im Genitiv („der strengen Zeitvorgabe“) steht die Präposition „trotz“ (oder „ungeachtet“).',
            commonMistake: '„Obwohl der strengen Zeitvorgabe“ — Konjunktion statt Präposition.',
          },
          {
            num: '1.4',
            prompt: '______ die Debatte hitzig war, fanden beide Seiten einen fairen Kompromiss.',
            shortAnswer: 'Obgleich / Obwohl',
            grammarRuleOneSentence: 'Vor einem Nebensatz mit finitem Verb am Ende steht die konzessive Konjunktion „obgleich“ oder „obwohl“.',
            commonMistake: '„Trotzdem die Debatte hitzig war“ — Satzadverb fälschlich als Konjunktion verwendet.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'B2 telc MASTERCLASS · Vortrag, Diskussion & Problemlösung',
      speakingTaskDe:
        'B2 telc MASTERCLASS Sprechen Teil 1 (90 Sek.): Stellen Sie ein Buch, einen Film oder ein persönliches Projekt vor und beantworten Sie 2 spontane Rückfragen.',
      speakingTaskAr:
        'عرض شفوي B2 telc MASTERCLASS (90 ثانية): قدّم كتاباً أو فيلماً أو مشروعاً شخصياً وأجب عن سؤالين مفاجئين.',
      speakingChecklist: ['Klare Gliederung („Zunächst …, anschließend …, abschließend …“)', '1 finaler & 1 konzessiver Satz', 'Blickkontakt & flüssige Übergänge'],
      writingTaskDe:
        'Erörterung (180 Wörter): „Sollten Hochschulstudiengänge stärker praxisorientiert sein?“ Wägen Sie Pro und Contra ab.',
      writingTaskAr:
        'مقال جدلي (180 كلمة): هل ينبغي أن تكون التخصصات الجامعية أكثر ارتباطاً بالتطبيق العملي؟ وازن بين المؤيد والمعارض.',
      writingChecklist: ['Einleitung mit Relevanz', 'Ausgewogene Argumente', 'Begründetes Fazit'],
      examTips: ['Überbrücken Sie überraschende Rückfragen souverän mit „Das ist eine sehr wichtige Frage — dazu lässt sich sagen, dass …“.'],
    },
  },

  // =========================================================================
  // BAND 5 (C1) — KAPITEL 13
  // =========================================================================
  {
    id: 'gg-kap-13',
    chapterNumber: 13,
    bandNumber: 5,
    level: 'C1',
    title: 'Akademisches Schreiben & Forschung',
    subtitle: 'Konjunktiv I (indirekte Rede), komplexe Funktionsverbgefüge, Textanalyse & Zusammenfassung',
    isFreeSample: false,
    grammarFocus: [
      'Konjunktiv I (indirekte Rede & Ersatzregel mit Konjunktiv II)',
      'Komplexe akademische Funktionsverbgefüge (unter Beweis stellen, in Frage stellen, Rechnung tragen)',
      'Wissenschaftliche Textanalyse & neutrale Zusammenfassung',
    ],
    exerciseTypes: ['Indirekte Rede (Konjunktiv I)', 'Akademische Funktionsverbgefüge', 'Textanalyse & Zusammenfassung (telc C1 Hochschule)'],
    examReference: 'telc Deutsch C1 Hochschule · Goethe-Zertifikat C1 · ÖSD ZC1',
    introDe:
      'Sie bewegen sich sicher im deutschsprachigen Hochschulkontext: Mit dem Konjunktiv I geben Sie Forschungspositionen neutral und quellengetreu wieder, verfeinern Ihren Ausdruck durch komplexe Funktionsverbgefüge und verfassen präzise Textanalysen.',
    introAr:
      'تتحرك بثقة داخل الوسط الجامعي الألماني: تنقل آراء الباحثين بموضوعية عبر صيغة Konjunktiv I، وتتقن التراكيب الفعلية الأكاديمية المركبة، وتنجز تحليلات وملخصات نصية دقيقة.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Konjunktiv I = Distanz & Neutralität)',
    darijaBridgeDe:
      'In der Wissenschaft zeigt Konjunktiv I: „Das sagt die Autorin — ich übernehme es neutral!“ Wichtigste 3. Person Sg.: sei, habe, könne, werde, gehe. Wenn Konjunktiv I = Indikativ (z. B. Plural „sie haben“), weicht man auf Konjunktiv II („sie hätten“) aus.',
    darijaBridgeAr:
      'بالدارجة المغربية: \u2066Konjunktiv I\u2069 كيعني «على حساب ما قالت الكاتبة/الدراسة» (نقل محايد بلا ما تحكم). أهم صيغ المفرد هي: \u2066sei, habe, könne, werde\u2069. وملي كيتشابه مع المضارع العادي (بحال الجمع \u2066sie haben\u2069) كنهربو لـ \u2066Konjunktiv II (sie hätten)\u2069.',
    learningGoals: [
      'Indirekte Rede im Konjunktiv I samt Ersatzregel mit Konjunktiv II beherrschen',
      'Wissenschaftliche Funktionsverbgefüge präzise in Analysen einsetzen',
      'Einen Forschungstext objektiv und ohne eigene Wertung zusammenfassen',
    ],
    dialogueTitle: 'Seminar-Kolloquium: Forschungsstand zur Mehrsprachigkeit',
    dialogue: [
      {
        speaker: 'Referent',
        de: 'Die Autorin der Langzeitstudie betont, Mehrsprachigkeit fördere die kognitive Flexibilität und stelle kein Hindernis für den Schulerfolg dar.',
        ar: 'تؤكد مؤلفة الدراسة الطولية أن التعدد اللغوي يعزز المرونة المعرفية ولا يشكّل عائقاً أمام النجاح الدراسي.',
      },
      {
        speaker: 'Professorin',
        de: 'Kritiker wenden jedoch ein, manche Schulen trügen diesem Potenzial bislang zu wenig Rechnung. Wie lautet das Fazit der Studie?',
        ar: 'لكن النقاد يعترضون بأن بعض المدارس لا تراعي هذه الإمكانات بما يكفي حتى الآن. ما هي خلاصة الدراسة؟',
      },
      {
        speaker: 'Referent',
        de: 'Sie kommt zu dem Schluss, gezielte Sprachförderung könne die Bildungschancen nachhaltig verbessern und habe dies bereits unter Beweis gestellt.',
        ar: 'تخلص إلى أن الدعم اللغوي الموجّه يمكنه تحسين الفرص التعليمية بشكل مستدام وقد أثبت ذلك بالفعل.',
      },
    ],
    vocabulary: [
      {
        term: 'unter Beweis stellen',
        forms: 'stellte … unter Beweis',
        ar: 'يُثبت / يبرهن عملياً',
        darija: 'كيبرهن على',
        exampleDe: 'Die Stichprobe stellt die Wirksamkeit der Methode unter Beweis.',
      },
      {
        term: 'Rechnung tragen (+ Dat.)',
        forms: 'trug … Rechnung',
        ar: 'يراعي / يأخذ بالحسبان',
        darija: 'كيراعي',
        exampleDe: 'Moderne Curricula tragen der Mehrsprachigkeit stärker Rechnung.',
      },
      {
        term: 'in Frage stellen',
        forms: 'stellte … in Frage',
        ar: 'يشكّك في / يضع موضع تساؤل',
        darija: 'كيشكّك فـ',
        exampleDe: 'Neuere Daten stellen diese ältere Hypothese in Frage.',
      },
      {
        term: 'die Evidenz',
        forms: 'Sg.',
        ar: 'الدليل العلمي / البيّنة',
        darija: 'الدليل العلمي',
        exampleDe: 'Für diese These liegt bislang keine empirische Evidenz vor.',
      },
    ],
    grammarTitle: 'Konjunktiv I (Indirekte Rede) & Akademische Funktionsverbgefüge',
    grammarExplanationDe:
      'Konjunktiv I wird vom Infinitivstamm + -e gebildet (er sage, sie habe, es sei). Stimmt die Form mit dem Indikativ überein (oft bei „wir/sie“), ersetzt man sie durch Konjunktiv II (sie sagten / sie hätten).',
    grammarExplanationAr:
      'يُصاغ Konjunktiv I من جذر المصدر + e (er sage, sie habe, es sei). وإذا تطابقت الصيغة مع المضارع العادي نستبدلها بـ Konjunktiv II للوضوح.',
    grammarFormula: '3. Sg.: Stamm + -e (sei, habe, könne) | Ersatz bei Gleichheit: Konjunktiv II',
    grammarTable: {
      title: 'Konjunktiv I & Ersatzformen',
      headers: ['Verb', 'Konjunktiv I (3. Sg.)', 'Indikativ Pl. (= K.I)', 'Ersatzform (Konj. II Pl.)'],
      rows: [
        ['sein', 'er/sie sei', 'sie seien (eindeutig!)', 'nicht nötig (seien bleibt!)'],
        ['haben', 'er/sie habe', 'sie haben (= Ind.)', 'sie hätten'],
        ['können', 'er/sie könne', 'sie können (= Ind.)', 'sie könnten'],
        ['kommen', 'er/sie komme', 'sie kommen (= Ind.)', 'sie kämen / würden kommen'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Die Forscher berichten, sie haben neue Daten gefunden.',
        right: 'Die Forscher berichten, sie hätten neue Daten gefunden.',
        note: 'Weil „sie haben“ identisch mit dem Indikativ ist, verlangt die C1-Norm die Ersatzform „sie hätten“.',
      },
      {
        wrong: 'Die Reform trägt die Vielfalt Rechnung.',
        right: 'Die Reform trägt der Vielfalt Rechnung.',
        note: '„Rechnung tragen“ regiert immer den Dativ („der Vielfalt“, nicht Akkusativ)!',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap13-ex-a',
        title: 'Übung 1 · Konjunktiv I & Komplexe Funktionsverbgefüge',
        instruction: 'Setzen Sie die indirekte Rede (Konjunktiv I / Ersatzregel) oder das Funktionsverb ein.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Der Forscher erklärt, das Ergebnis ______ (sein) eindeutig und ______ (können) repliziert werden.',
            shortAnswer: 'sei / könne',
            grammarRuleOneSentence: 'In der 3. Person Singular sind die Konjunktiv-I-Formen „sei“ und „könne“ eindeutig und verpflichtend.',
            commonMistake: '„wäre / könnte“ verwenden, obwohl eindeutiger Konjunktiv I vorliegt.',
          },
          {
            num: '1.2',
            prompt: 'Die Autoren betonen, frühere Studien ______ (haben) diesen Faktor übersehen.',
            shortAnswer: 'hätten',
            grammarRuleOneSentence: 'Da „haben“ im Plural mit dem Indikativ identisch ist, greift die Ersatzregel zu Konjunktiv II („hätten“).',
            commonMistake: '„haben übersehen“ im Indikativ stehen lassen.',
          },
          {
            num: '1.3',
            prompt: 'Die neuen Messwerte ______ die bisherige Theorie ernsthaft in Frage.',
            shortAnswer: 'stellen',
            grammarRuleOneSentence: 'Das feste akademische Funktionsverbgefüge lautet „etwas in Frage stellen“.',
            commonMistake: '„setzen in Frage“ statt „stellen in Frage“.',
          },
          {
            num: '1.4',
            prompt: 'Das Konzept ______ den Bedürfnissen internationaler Studierender Rechnung.',
            shortAnswer: 'trägt',
            grammarRuleOneSentence: 'Die feste Wendung heißt „einer Sache (Dativ) Rechnung tragen“.',
            commonMistake: '„nimmt Rechnung“ statt „trägt Rechnung“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc C1 Hochschule · Textanalyse & Wissenschaftliche Stellungnahme',
      speakingTaskDe:
        'Kurzreferat (3 Min.): Stellen Sie die Kernthesen eines Forschungsartikels im Konjunktiv I vor und ordnen Sie sie kritisch ein.',
      speakingTaskAr:
        'عرض أكاديمي قصير (3 دقائق): اعرض الأطروحات الأساسية لمقال بحثي باستخدام Konjunktiv I ثم قيّمها نقدياً.',
      speakingChecklist: ['Durchgängiger Konjunktiv I bei Fremdaussagen', 'Klare Trennung von Wiedergabe und eigener Bewertung'],
      writingTaskDe:
        'Wissenschaftliche Zusammenfassung & Erörterung (250 Wörter): „Künstliche Intelligenz in der universitären Forschung — Chance oder Risiko für akademische Integrität?“',
      writingTaskAr:
        'ملخص ونقاش أكاديمي (250 كلمة): الذكاء الاصطناعي في البحث الجامعي — فرصة أم تهديد للنزاهة الأكاديمية؟',
      writingChecklist: ['Konjunktiv I in der Quellenwiedergabe', 'Mindestens 3 akademische Funktionsverbgefüge', 'Differenziertes Fazit'],
      examTips: ['Wechseln Sie in der C1-Zusammenfassung konsequent in den Konjunktiv I, sobald Sie fremde Thesen wiedergeben — das signalisiert Prüfern sofort akademische Reife.'],
    },
  },

  // =========================================================================
  // BAND 5 (C1) — KAPITEL 14
  // =========================================================================
  {
    id: 'gg-kap-14',
    chapterNumber: 14,
    bandNumber: 5,
    level: 'C1',
    title: 'Politik, Recht & Gesellschaftliche Debatten',
    subtitle: 'Verallgemeinernde Relativsätze, Stilregister, Sprachbausteine & Hören',
    isFreeSample: false,
    grammarFocus: [
      'Verallgemeinernde Relativsätze (wer …, der … / was …, das … / wo immer …)',
      'Stilregister sicher unterscheiden (umgangssprachlich · sachlich · gehoben/juristisch)',
      'C1 Sprachbausteine & Vortrags-Hörverstehen',
    ],
    exerciseTypes: ['Verallgemeinernde Relativsätze', 'Stilregister-Transformation', 'C1 Sprachbausteine & Hörstrategien'],
    examReference: 'telc Deutsch C1 Hochschule · Goethe-Zertifikat C1 · ÖSD ZC1',
    introDe:
      'Sie verfolgen politische, rechtliche und ethische Debatten auf C1-Niveau, nutzen verallgemeinernde Relativsätze mit „wer/was/wo immer“, wechseln bewusst zwischen Stilregistern und trainieren präzise C1-Sprachbausteine und Hörnotizen.',
    introAr:
      'تتابع النقاشات السياسية والقانونية والمجتمعية بمستوى C1، وتستخدم جمل الوصل التعميمية (wer/was/wo immer)، وتتحكم في مستويات الأسلوب، وتتدرّب على القواعد والاستماع الأكاديمي.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („Wer …, der …“ = «اللي … هو …»)',
    darijaBridgeDe:
      'Verallgemeinernde Relativsätze mit „wer“ (Personen) und „was“ (Sachen) brauchen kein Bezugswort davor! Oft folgt im Hauptsatz ein korrelierendes „der/den/dem“ bzw. „das“: „Wer Demokratie stärken will, (der) muss Bildung fördern.“',
    darijaBridgeAr:
      'بالدارجة المغربية: بحال المثل فالعربية «من جدّ وجد»: فالألمانية كنبدّاو مباشرة بـ «\u2066Wer\u2069» للأشخاص ولا «\u2066Was\u2069» للأشياء بلا كلمة قبلهم: \u2066Wer regelmäßig übt, (der) besteht die Prüfung.\u2069',
    learningGoals: [
      'Freie / verallgemeinernde Relativsätze (wer, was, wem, wessen, wo auch immer) korrekt bilden',
      'Aussagen gezielt vom umgangssprachlichen ins sachlich-gehobene C1-Register übertragen',
      'Komplexe Hörvorträge über Rechts- und Gesellschaftsfragen strukturiert mitschreiben',
    ],
    dialogueTitle: 'Podiumsdiskussion: Datenschutzgesetzgebung & Meinungsfreiheit',
    dialogue: [
      {
        speaker: 'Moderatorin',
        de: 'Wer digitale Grundrechte wirksam schützen möchte, dem reicht eine bloße Selbstverpflichtung großer Plattformen nicht aus.',
        ar: 'من يرغب في حماية الحقوق الرقمية الأساسية بفعالية، لا يكفيه مجرد التزام طوعي من المنصات الكبرى.',
      },
      {
        speaker: 'Jurist',
        de: 'Dem stimme ich zu. Was juristisch eindeutig geregelt ist, lässt sich vor Gericht auch verlässlich durchsetzen.',
        ar: 'أوافقكِ الرأي. ما هو منظم قانونياً بوضوح يمكن إنفاذه أمام القضاء بموثوقية أيضاً.',
      },
      {
        speaker: 'Moderatorin',
        de: 'Wo immer neue Gesetze erlassen werden, gilt es jedoch, Verhältnismäßigkeit und Transparenz zu wahren.',
        ar: 'وأينما تُسنّ قوانين جديدة، ينبغي مع ذلك الحفاظ على التناسب والشفافية.',
      },
    ],
    vocabulary: [
      {
        term: 'die Verhältnismäßigkeit',
        forms: 'Sg.',
        ar: 'التناسب (مبدأ قانوني)',
        darija: 'التوازن / التناسب',
        exampleDe: 'Im Rechtsstaat muss jede Maßnahme das Prinzip der Verhältnismäßigkeit wahren.',
      },
      {
        term: 'die Rechtsstaatlichkeit',
        forms: 'Sg.',
        ar: 'دولة القانون / سيادة القانون',
        darija: 'دولة الحق والقانون',
        exampleDe: 'Unabhängige Gerichte sichern die Rechtsstaatlichkeit.',
      },
      {
        term: 'das Stilregister',
        forms: 'die Stilregister',
        ar: 'المستوى الأسلوبي',
        darija: 'مستوى الأسلوب اللغوي',
        exampleDe: 'In juristischen Stellungnahmen ist ein sachlich-gehobenes Stilregister erforderlich.',
      },
      {
        term: 'erlassen',
        forms: 'erließ, hat erlassen',
        ar: 'يُصدر (قانوناً / مرسوماً)',
        darija: 'كيصدر قانون',
        exampleDe: 'Das Parlament hat eine neue Verordnung zum Verbraucherschutz erlassen.',
      },
    ],
    grammarTitle: 'Verallgemeinernde Relativsätze & Stilregister-Kompetenz',
    grammarExplanationDe:
      'Verallgemeinernde Relativsätze mit wer/was/wo immer gelten für alle Personen, Dinge oder Orte. Im Hauptsatz darf das Korrelat (der/das) nur entfallen, wenn beide Satzteile denselben Kasus haben; bei Kasuswechsel (z. B. Nom. → Dat.) ist das Korrelat („dem“) obligatorisch!',
    grammarExplanationAr:
      'جمل الوصل التعميمية (wer/was/wo immer) تشمل العموم. وإذا اختلف الإعراب بين الجملتين (مثلاً فاعل ثم مجرور Dativ) وجب ذكر الضمير المقابل مثل «dem» في الجملة الرئيسية.',
    grammarFormula: 'Wer (Nom.) …, dem (Dat.) … [Korrelat Pflicht bei Kasuswechsel!] | Wo auch immer …',
    grammarTable: {
      title: 'Stilregister-Vergleich & Verallgemeinernde Relativsätze',
      headers: ['Kategorie', 'Umgangssprachlich', 'Sachlich-Gehoben (C1)'],
      rows: [
        ['Verb/Ausdruck', 'Das Gesetz klappt nicht.', 'Die Regelung erweist sich als unzureichend.'],
        ['Nomen/Wendung', 'Viele Leute meckern darüber.', 'Die Maßnahme stößt in der Öffentlichkeit auf Kritik.'],
        ['Relativsatz (gleicher Kasus)', 'Jeder, der wählt, entscheidet mit.', 'Wer wählt, (der) gestaltet die Gesellschaft mit.'],
        ['Relativsatz (Kasuswechsel)', 'Wer Hilfe braucht, dem hilft der Staat.', 'Wer einen Antrag stellt, dem steht Beratung zu.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Wer einen Vertrag unterschreibt, muss man ihn prüfen.',
        right: 'Wer einen Vertrag unterschreibt, (der) muss ihn zuvor prüfen.',
        note: 'Kein doppeltes Subjekt („man“) nach einem „Wer“-Subjektsatz!',
      },
      {
        wrong: 'Was du gesagt hast, ich finde es wichtig.',
        right: 'Was du gesagt hast, (das) finde ich wichtig.',
        note: 'Nach dem vorangestellten „Was“-Nebensatz folgt sofort das Verb (oder „das“ + Verb).',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap14-ex-a',
        title: 'Übung 1 · Verallgemeinernde Relativsätze & Stilregister',
        instruction: 'Ergänzen Sie das passende Relativ-/Korrelatpronomen oder wählen Sie die C1-Formulierung.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: '______ ein Gesetz kritisiert, ______ (Dat.) steht im Rechtsstaat das Recht auf Protest zu.',
            shortAnswer: 'Wer / dem',
            grammarRuleOneSentence: 'Weil „Wer“ Nominativ ist und „zustehen“ Dativ verlangt, ist das Korrelat „dem“ zwingend erforderlich.',
            commonMistake: '„dem“ weglassen oder „der“ im Nominativ schreiben.',
          },
          {
            num: '1.2',
            prompt: '______ auch immer im Ausschuss beschlossen wird, muss transparent begründet werden.',
            shortAnswer: 'Was',
            grammarRuleOneSentence: 'Für unbestimmte Sachverhalte oder Beschlüsse steht das verallgemeinernde Pronomen „Was“.',
            commonMistake: '„Welches auch immer“ statt „Was auch immer“.',
          },
          {
            num: '1.3',
            prompt: 'Stilregister C1: Ersetzen Sie „Viele Bürger finden das Gesetz schlecht“ gehoben: Das Gesetz stößt auf breite ______.',
            shortAnswer: 'Kritik / Ablehnung',
            grammarRuleOneSentence: 'Die gehobene Kollokation „auf breite Kritik / Ablehnung stoßen“ entspricht dem C1-Sachstil.',
            commonMistake: 'Umgangssprachliche Verben wie „finden schlecht“ in formellen C1-Texten verwenden.',
          },
          {
            num: '1.4',
            prompt: '______ immer wirtschaftliche Interessen und Umweltschutz kollidieren, braucht es klare Regeln.',
            shortAnswer: 'Wo',
            grammarRuleOneSentence: 'Für verallgemeinerte Situationen oder Orte verwendet man die Verbindung „Wo (auch) immer“.',
            commonMistake: '„Wann immer“ mit räumlich-situativem „Wo immer“ verwechseln.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc C1 Hochschule · Sprachbausteine & Hörverstehen (Vortrag)',
      speakingTaskDe:
        'Debatte (4 Min.): „Sollte das Wahlalter auf 16 Jahre gesenkt werden?“ Vertreten Sie eine Position im gehobenen Stilregister.',
      speakingTaskAr:
        'مناظرة (4 دقائق): هل ينبغي خفض سن التصويت إلى 16 عاماً؟ دافع عن موقفك بأسلوب رسمي راقٍ.',
      speakingChecklist: ['Verallgemeinernder Relativsatz („Wer …, dem …“)', 'Konsistentes sachliches Register', 'Differenzierte Replik auf Gegenargumente'],
      writingTaskDe:
        'Kommentar (250 Wörter): Analysieren Sie das Spannungsfeld zwischen Sicherheit und Datenschutz in digitalen Verwaltungen.',
      writingTaskAr:
        'تعليق نقدي (250 كلمة): حلّل التوازن بين الأمن وحماية البيانات في الإدارة الرقمية.',
      writingChecklist: ['Gehobenes Stilregister ohne Umgangssprache', 'Klare Argumentationskette', 'Präzise Konnektoren'],
      examTips: ['Achten Sie beim C1-Hören besonders auf Registerwechsel und Einschränkungen („zwar …, allerdings …“, „entgegen der Annahme …“).'],
    },
  },

  // =========================================================================
  // BAND 6 (C2) — KAPITEL 15
  // =========================================================================
  {
    id: 'gg-kap-15',
    chapterNumber: 15,
    bandNumber: 6,
    level: 'C2',
    title: 'Rhetorik, Ironie & Literarische Texte',
    subtitle: 'Modalpartikeln, stilistische Inversion, Essay & Kommentar',
    isFreeSample: false,
    grammarFocus: [
      'Modalpartikeln in feinen Nuancen (doch, ja, eben, halt, wohl, etwa, bloß)',
      'Stilistische Inversion & Vorfeldbesetzung zur Fokussierung',
      'Literarischer Essay, Ironie-Erkennung & pointierter Kommentar',
    ],
    exerciseTypes: ['Modalpartikeln-Nuancen', 'Stilistische Inversion', 'C2-Essay & Feuilleton-Kommentar'],
    examReference: 'Goethe-Zertifikat C2: GDS · ÖSD ZC2 (Lesen, Schreiben & Literatur)',
    introDe:
      'Auf C2-Niveau erfassen Sie feinste Untertöne: Sie decodieren Ironie und Modalpartikeln in literarischen und feuilletonistischen Texten, setzen stilistische Inversion wirkungsvoll als rhetorisches Mittel ein und schreiben brillante Essays und Kommentare.',
    introAr:
      'في مستوى C2 تلتقط أدق الظلال الدلالية: تفكّ شفرة السخرية وأدوات التظليل (Modalpartikeln) في النصوص الأدبية، وتوظف التقديم الأسلوبي (Inversion) ببلاغة، وتكتب مقالات وتعليقات رفيعة.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Modalpartikeln = Tonfall & Gefühl!)',
    darijaBridgeDe:
      'Modalpartikeln (doch, ja, wohl, etwa) lassen sich selten 1:1 übersetzen — sie färben die Haltung des Sprechers: „Das ist ja brillant!“ (Überraschung), „Kommst du etwa nicht?“ (ungläubige Frage), „Das weißt du doch!“ (Erinnerung an Bekanntes).',
    darijaBridgeAr:
      'بالدارجة المغربية: \u2066Modalpartikeln\u2069 بحال «ياك / راه / واش بصح» فالدارجة — ماعندهاش ترجمة حرفية ولكن كتبدّل الإحساس كامل: \u2066Das weißt du doch!\u2069 (راه عارفها ياك!)، \u2066Kommst du etwa nicht?\u2069 (واش بصح ما جايش؟).',
    learningGoals: [
      'Bedeutungsnuancen der deutschen Modalpartikeln präzise erkennen und einsetzen',
      'Durch stilistische Inversion Schwerpunkte und Kontraste im Satzbau modellieren',
      'Ironie, Metaphorik und rhetorische Strategien in einem C2-Essay analysieren',
    ],
    dialogueTitle: 'Literatur-Salon: Zwischen feiner Ironie und Pathos',
    dialogue: [
      {
        speaker: 'Kritikerin',
        de: 'Selten hat ein Debütroman die Sprache der Bürokratie derart bissig karikiert — man schmunzelt ja fast auf jeder zweiten Seite!',
        ar: 'نادراً ما سخرت رواية أولى من لغة البيروقراطية بهذه الحدة اللاذعة — يكاد المرء يبتسم في كل صفحة ثانية!',
      },
      {
        speaker: 'Autor',
        de: 'Wohl wahr, doch ging es mir nicht etwa um bloße Belustigung, sondern um die Entlarvung hohler Phrasen.',
        ar: 'صحيح تماماً، لكن لم يكن هدفي مجرد التسلية، بل كشف العبارات الجوفاء.',
      },
      {
        speaker: 'Kritikerin',
        de: 'Gerade in dieser Lakonik liegt eben die literarische Kraft Ihres Textes.',
        ar: 'في هذا الإيجاز بالذات تكمن القوة الأدبية لنصك.',
      },
    ],
    vocabulary: [
      {
        term: 'die Doppelbödigkeit',
        forms: 'Sg.',
        ar: 'تعدد المعاني / المعنى المبطّن',
        darija: 'المعنى المخبّي / الهضرة على جوج وجوه',
        exampleDe: 'Die Doppelbödigkeit des Schlusssatzes eröffnet zwei gegensätzliche Lesarten.',
      },
      {
        term: 'die Zuspitzung',
        forms: 'die Zuspitzungen',
        ar: 'التكثيف / التصعيد البلاغي',
        darija: 'التصعيد فالكلام',
        exampleDe: 'Im Kommentar dient die rhetorische Zuspitzung der Schärfung der These.',
      },
      {
        term: 'lakonisch',
        forms: 'Adj.',
        ar: 'موجز ببلاغة حادة',
        darija: 'مختصر ومعبّر بزاف',
        exampleDe: 'Mit einem lakonischen Nebensatz demontiert die Erzählerin die gesamte Feierlichkeit.',
      },
      {
        term: 'die Inversion',
        forms: 'die Inversionen',
        ar: 'التقديم والتأخير الأسلوبي',
        darija: 'تغيير الترتيب للتأكيد',
        exampleDe: 'Durch die stilistische Inversion rückt der Kernbegriff ins Satzvorfeld.',
      },
    ],
    grammarTitle: 'Modalpartikeln & Stilistische Inversion',
    grammarExplanationDe:
      'Modalpartikeln sind unbetont, unveränderlich und stehen im Mittelfeld nach dem konjugierten Verb. Die stilistische Inversion stellt ein markiertes Satzglied (Adverb, Objekt, Prädikativ) ins Vorfeld, um Spannung, Kontrast oder rhetorische Wucht zu erzeugen.',
    grammarExplanationAr:
      'أدوات التظليل (Modalpartikeln) غير متغيرة وتأتي في وسط الجملة لتحديد نبرة المتحدث. أما التقديم الأسلوبي (Inversion) فيضع العنصر المراد إبرازه في بداية الجملة لتحقيق أثر بلاغي قوي.',
    grammarFormula: 'Vorfeld-Fokus („Selten / Keineswegs / Gerade darin“) + Verb (Pos. 2) + Subjekt',
    grammarTable: {
      title: 'Feine Nuancen der Modalpartikeln & Stilistische Inversion',
      headers: ['Mittel', 'Funktion / Nuance', 'Beispiel'],
      rows: [
        ['ja (unbetont)', 'Staunen / gemeinsames Wissen', 'Der Stil ist ja erstaunlich pointiert!'],
        ['doch (unbetont)', 'Widerspruch / sanfte Erinnerung', 'Das widerspricht doch der eigenen Prämisse.'],
        ['etwa (in Frage)', 'Ungläubige / ironische Rückfrage', 'Soll das etwa ein tragfähiges Argument sein?'],
        ['Stilistische Inversion', 'Emphase im Vorfeld', 'Keineswegs lässt sich Ironie auf bloßen Spott reduzieren.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Selten ein Roman hat mich so beeindruckt.',
        right: 'Selten hat mich ein Roman so beeindruckt.',
        note: 'Auch bei der gehobenen stilistischen Inversion bleibt das finite Verb eisern auf Position 2!',
      },
      {
        wrong: 'Modalpartikeln an den Satzanfang setzen („Doch das stimmt“ als Partikel).',
        right: 'Das stimmt doch! (Mittelfeld)',
        note: 'Am Satzanfang wirkt „doch“ als Konjunktion („aber“), nur im Mittelfeld fungiert es als Modalpartikel.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap15-ex-a',
        title: 'Übung 1 · Modalpartikeln & Stilistische Inversion',
        instruction: 'Wählen Sie die nuancierte Modalpartikel oder formen Sie mit stilistischer Inversion um.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Ungläubige Rückfrage: „Willst du ______ behaupten, Ironie sei in Sachtexten fehl am Platz?“',
            shortAnswer: 'etwa',
            grammarRuleOneSentence: 'In Entscheidungsfragen signalisiert „etwa“ ungläubiges Erstaunen und erwartet ein „Nein“.',
            commonMistake: '„vielleicht“ mit derselben Schärfe verwechseln oder Partikel an Position 1 setzen.',
          },
          {
            num: '1.2',
            prompt: 'Stilistische Inversion (Vorfeld „Kaum“): „Ein anderer Essay trifft den Ton so genau.“ → Kaum ______ ein anderer Essay den Ton so genau.',
            shortAnswer: 'trifft',
            grammarRuleOneSentence: 'Steht „Kaum“ zur rhetorischen Zuspitzung im Vorfeld, folgt sofort das konjugierte Verb „trifft“.',
            commonMistake: '„Kaum ein anderer Essay trifft…“ verliert die Inversion (hier ist „Kaum ein anderer Essay“ Subjekt).',
          },
          {
            num: '1.3',
            prompt: 'Unveränderlichkeit/Resignation: „Gute Übersetzungen kosten ______ Zeit.“ (eben / etwa)',
            shortAnswer: 'eben',
            grammarRuleOneSentence: 'Die Modalpartikel „eben“ (bzw. „halt“) kennzeichnet eine nüchterne, unveränderliche Tatsache.',
            commonMistake: '„etwa“ im Aussagesatz verwenden (dort bedeutet es „ungefähr“, keine Modalpartikel).',
          },
          {
            num: '1.4',
            prompt: 'Vorfeld-Fokussierung („Keineswegs“): „Man darf Satire nicht wörtlich lesen.“ → Keineswegs ______ man Satire wörtlich lesen.',
            shortAnswer: 'darf',
            grammarRuleOneSentence: '„Keineswegs“ enthält bereits die Negation („nicht“ entfällt!) und erzwingt Verb-Inversion auf Position 2.',
            commonMistake: 'Doppelte Verneinung („Keineswegs darf man nicht…“).',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'Goethe-Zertifikat C2: GDS · Essay, Kommentar & Literarische Analyse',
      speakingTaskDe:
        'C2-Kurzvortrag (5 Min.): „Braucht unsere beschleunigte Debattenkultur mehr Ironie oder mehr Eindeutigkeit?“',
      speakingTaskAr:
        'عرض شفوي C2 (5 دقائق): هل تحتاج ثقافة النقاش المتسارعة اليوم إلى مزيد من السخرية البلاغية أم إلى مزيد من الوضوح المباشر؟',
      speakingChecklist: ['Stilistische Inversion gezielt setzen', 'Modalpartikeln natürlich dosieren', 'Literarisches/kulturelles Beispiel einweben'],
      writingTaskDe:
        'Feuilleton-Kommentar (300 Wörter): Schreiben Sie eine pointierte Stellungnahme zur Rolle der Literatur im Zeitalter kurzer Social-Media-Clips.',
      writingTaskAr:
        'تعليق ثقافي (300 كلمة): اكتب موقفاً بليغاً حول دور الأدب في عصر المقاطع القصيرة على شبكات التواصل.',
      writingChecklist: ['Prägnante Überschrift', 'Stilistische Variation & Inversion', 'Elegante Schluss-Pointe'],
      examTips: ['Auf C2 zählt nicht bloße Korrektheit, sondern stilistische Souveränität: Variieren Sie Satzlängen und setzen Sie eine bewusste Inversion an Schlüsselstellen.'],
    },
  },

  // =========================================================================
  // BAND 6 (C2) — KAPITEL 16
  // =========================================================================
  {
    id: 'gg-kap-16',
    chapterNumber: 16,
    bandNumber: 6,
    level: 'C2',
    title: 'Fachkultur, Übersetzung & Interkulturalität',
    subtitle: 'Registerwechsel (Deutsch – Arabisch/Darija – Französisch) & C2 Mündliche Prüfung',
    isFreeSample: false,
    grammarFocus: [
      'Registerwechsel & Sprachmittlung (Deutsch ↔ Hocharabisch/Darija ↔ Französisch)',
      'Interkulturelle Pragmatik: Direktheit, Höflichkeitsstrategien & Fachkultur',
      'Komplette C2-Mündliche-Prüfung (Vortrag + kontroverse Diskussion)',
    ],
    exerciseTypes: ['Registerwechsel & Sprachmittlung (DE/AR/FR)', 'Interkulturelle Pragmatik', 'C2 Mündliche Prüfung Simulation'],
    examReference: 'Goethe-Zertifikat C2: GDS · ÖSD ZC2 (Mündliche Prüfung & Sprachmittlung)',
    introDe:
      'Im krönenden Abschlusskapitel verbinden Sie alle Ebenen sprachlicher Meisterschaft: Sie beherrschen den bewussten Registerwechsel zwischen Deutsch, Arabisch/Darija und Französisch, vermitteln Fachkulturen präzise und bestehen die C2-Mündliche-Prüfung mit Bravour.',
    introAr:
      'في الفصل الختامي تتوّج إتقانك للغة: تتحكم في الانتقال الأسلوبي الواعي بين الألمانية والعربية/الدارجة والفرنسية، وتتقن الوساطة الثقافية والمهنية، وتجتاز الامتحان الشفوي C2 بامتياز.',
    darijaBridgeTitle: 'DE / AR / FR · Trilaterale Sprachbrücke (Pragmatik & Register)',
    darijaBridgeDe:
      'Was im Französischen oder Arabischen als besonders höfliche Umschreibung gilt („Je me permets de solliciter votre haute bienveillance…“), wirkt im deutschen Geschäftsalltag oft überladen — dort überzeugen knappe, wertschätzende Klarheit und klare Struktur.',
    darijaBridgeAr:
      'بالدارجة المغربية: القوة الحقيقية فـ C2 ماشي هي الترجمة الحرفية من الفرنسية ولا العربية للألمانية، ولكن هي تبدّل «الريجيستر» (المستوى الأسلوبي) على حساب الثقافة: فالألمانية المهنية، الوضوح والدقة والاختصار المحترم كيقنعو أكثر من المجاملات الطويلة!',
    learningGoals: [
      'Kulturspezifische Wendungen zwischen Deutsch, Arabisch/Darija und Französisch adäquat mitteln (statt wörtlich zu übersetzen)',
      'Fachkulturelle Erwartungen in Konferenzen, Verhandlungen und Gremien souverän steuern',
      'Eine vollständige C2-Mündliche-Prüfung (freier Vortrag + spontane Streitdiskussion) meistern',
    ],
    dialogueTitle: 'Fachsymposium: Sprachmittlung zwischen zwei Geschäftskulturen',
    dialogue: [
      {
        speaker: 'Moderator',
        de: 'Wie gelingt es Ihnen, eine sehr direkte deutsche Rückmeldung so ins Arabische oder Französische zu übertragen, dass niemand das Gesicht verliert?',
        ar: 'كيف تنجحون في نقل ملاحظة ألمانية مباشرة جداً إلى العربية أو الفرنسية دون إحراج أي طرف؟',
      },
      {
        speaker: 'Dolmetscherin',
        de: 'Ich übersetze nicht Wort für Wort, sondern die kommunikative Absicht: Im Deutschen zählt Sachklarheit, im maghrebinischen Kontext rahme ich Kritik wertschätzend ein.',
        ar: 'لا أترجم كلمة بكلمة، بل أنقل القصد التواصلي: في الألمانية الأولوية للوضوح الموضوعي، وفي السياق المغاربي أؤطّر النقد بتقدير واحترام.',
      },
      {
        speaker: 'Moderator',
        de: 'Genau diese pragmatische Sensibilität unterscheidet bloße Sprachbeherrschung von echter interkultureller Meisterschaft.',
        ar: 'هذه الحساسية التداولية بالضبط هي ما يميّز مجرد إتقان اللغة عن التمكن الثقافي الحقيقي.',
      },
    ],
    vocabulary: [
      {
        term: 'die Sprachmittlung',
        forms: 'Sg.',
        ar: 'الوساطة اللغوية (نقل المعنى والسياق)',
        darija: 'الوساطة اللغوية',
        exampleDe: 'Bei der Sprachmittlung steht die situative Angemessenheit über der Wörtlichkeit.',
      },
      {
        term: 'die Pragmatik',
        forms: 'Sg.',
        ar: 'التداولية (استعمال اللغة في السياق)',
        darija: 'فهم السياق اللغوي',
        exampleDe: 'Interkulturelle Pragmatik verhindert Missverständnisse bei Kritik und Lob.',
      },
      {
        term: 'der Registerwechsel',
        forms: 'die Registerwechsel',
        ar: 'تبديل المستوى الأسلوبي',
        darija: 'تغيير الأسلوب حسب الموقف',
        exampleDe: 'Ein gekonnter Registerwechsel passt Tonfall und Lexik an das Publikum an.',
      },
      {
        term: 'die Konnotation',
        forms: 'die Konnotationen',
        ar: 'الدلالة الإيحائية',
        darija: 'الإيحاء ديال الكلمة',
        exampleDe: 'Scheinbare Synonyme unterscheiden sich oft erheblich in ihrer Konnotation.',
      },
    ],
    grammarTitle: 'Registerwechsel (DE – AR/Darija – FR) & Interkulturelle Pragmatik',
    grammarExplanationDe:
      'Sprachliche Meisterschaft auf C2 bedeutet, ein und denselben Sachverhalt je nach Adressat alltagssprachlich, diplomatisch-geschäftlich oder wissenschaftlich zu modellieren und Interferenzen aus dem Französischen („faux amis“) sowie Arabischen gezielt zu vermeiden.',
    grammarExplanationAr:
      'التمكن اللغوي في مستوى C2 يعني صياغة الفكرة نفسها بأسلوب يومي أو دبلوماسي مهني أو أكاديمي حسب المخاطَب، مع تجنّب الأخطاء التداخلية (Faux amis) القادمة من الفرنسية والعربية.',
    grammarFormula: 'Situationsanalyse (Adressat + Kultur + Ziel) → Registerwahl → Präzise Zielformulierung',
    grammarTable: {
      title: 'Registerwechsel & Typische DE / FR / AR-Fallen',
      headers: ['Ausgangslage (FR / AR)', 'Wörtliche Falle (falsch)', 'Pragmatisch perfektes C2-Deutsch'],
      rows: [
        ['FR: actuellement / AR: حالياً', 'aktuell (≠ eigentlich/tatsächlich)', 'derzeit / gegenwärtig'],
        ['FR: demander (bitten/fragen)', 'Ich frage Sie um Hilfe.', 'Ich bitte Sie um Ihre Unterstützung.'],
        ['AR: بارك الله فيك (Dank geschäftl.)', 'Gott segne Sie für Ihre Mail.', 'Herzlichen Dank für Ihre rasche Rückmeldung.'],
        ['Direkte Kritik (DE → Diplomatisch)', 'Ihr Entwurf ist schlecht.', 'Der Entwurf bietet in Punkt 3 noch Optimierungspotenzial.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Ich möchte eine Frage stellen über das Thema (= FR poser une question sur).',
        right: 'Ich möchte eine Frage zu diesem Thema stellen.',
        note: 'Im Deutschen heißt es immer „eine Frage ZU (+ Dat.)“, nicht „über“!',
      },
      {
        wrong: 'Er ist sehr sensibel (= FR sensible = vernünftig? Nein, DE = empfindlich).',
        right: 'Er geht sehr bedacht / feinfühlig vor.',
        note: 'Falsche Freunde zwischen Französisch, Englisch und Deutsch („sensibel / aktuell / eventuell“) genau prüfen!',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap16-ex-a',
        title: 'Übung 1 · Registerwechsel, Sprachmittlung & Falsche Freunde (DE/AR/FR)',
        instruction: 'Wählen oder formulieren Sie die pragmatisch und stilistisch treffende C2-Lösung.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Diplomatischer Registerwechsel statt „Das geht so gar nicht!“: „In dieser Form lässt sich der Vorschlag leider kaum ______ .“',
            shortAnswer: 'umsetzen / realisieren',
            grammarRuleOneSentence: 'Die unpersönliche Passiversatzform „lässt sich kaum umsetzen“ mildert direkte Kritik sachlich ab.',
            commonMistake: 'Zu brüske Alltagswendungen („geht gar nicht“) im Fachgremium verwenden.',
          },
          {
            num: '1.2',
            prompt: 'Faux ami (FR „actuellement“): „Die Kommission prüft ______ (aktuell / derzeit / eventuell) drei Reformmodelle.“',
            shortAnswer: 'derzeit / aktuell',
            grammarRuleOneSentence: '„derzeit“ oder „aktuell“ entspricht FR „actuellement“ („gegenwärtig“), während „eventuell“ nur „möglicherweise“ bedeutet.',
            commonMistake: '„eventuell“ (vielleicht) mit engl./frz. „eventually / éventuellement“ verwechseln.',
          },
          {
            num: '1.3',
            prompt: 'Korrekte Präposition: „Er äußerte fundierte Bedenken ______ (über / gegen) den Vertragsentwurf.“',
            shortAnswer: 'gegen',
            grammarRuleOneSentence: 'Das Nomen „Bedenken“ verbindet sich idiomatisch mit der Präposition „gegen“ (+ Akkusativ).',
            commonMistake: '„Bedenken über“ durch Interferenz aus dem Französischen („sur“).',
          },
          {
            num: '1.4',
            prompt: 'Passiversatzform im Fachregister: „Dieser Ansatz kann gut übertragen werden“ → Dieser Ansatz ist gut ______ .',
            shortAnswer: 'übertragbar',
            grammarRuleOneSentence: 'Adjektive auf „-bar“ ersetzen im gehobenen Fachdeutsch elegant „kann + Partizip II + werden“.',
            commonMistake: 'Schwerfällige Dopplung „kann gut übertragbar sein“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'Goethe-Zertifikat C2: GDS · Mündliche Prüfung (Vortrag + Streitgespräch)',
      speakingTaskDe:
        'C2 Mündliche Prüfung: Halten Sie einen 5-minütigen freien Vortrag über „Mehrsprachigkeit als Wettbewerbsvorteil in der globalen Fachkultur“ und führen Sie anschließend ein 5-minütiges kontroverses Streitgespräch.',
      speakingTaskAr:
        'الامتحان الشفوي C2: قدّم عرضاً حراً لمدة 5 دقائق حول «التعدد اللغوي كميزة تنافسية في الثقافة المهنية العالمية»، تليه مناقشة جدلية لمدة 5 دقائق.',
      speakingChecklist: ['Bewusster Registerwechsel & präzise Fachterminologie', 'Souveräner Umgang mit Einwänden', 'Kulturelle Sprachmittlung an konkreten Beispielen'],
      writingTaskDe:
        'Fachartikel (320 Wörter): Verfassen Sie einen Beitrag für eine deutsch-maghrebinische Kulturzeitschrift über Chancen moderner Sprachmittlung.',
      writingTaskAr:
        'مقال متخصص (320 كلمة): اكتب مساهمة لمجلة ثقافية ألمانية-مغاربية حول آفاق الوساطة اللغوية الحديثة.',
      writingChecklist: ['Passiversatzformen („-bar“, „lässt sich“)', 'Keine Faux-amis-Interferenzen', 'Stilistische Eleganz & roter Faden'],
      examTips: ['Weisen Sie in der C2-Diskussion souverän auf begriffliche Nuancen hin („Hier lohnt es sich, terminologisch genau zu trennen zwischen …“).'],
    },
  },
];

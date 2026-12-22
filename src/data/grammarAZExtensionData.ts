import type { GrammarAZEntry } from '../types/grammarAZExtension';

/**
 * Complete GoGermany A–Z Extended Grammar Compendium (A1–C2).
 * Integrates all 10 entries from `gogermany-grammatik-az-erweiterung_6050ed18.json`
 * (A, D, F, G, K, M, N, P, T, V) verbatim and completes the remaining 16 letters
 * (B, C, E, H, I, J, L, O, Q, R, S, U, W, X, Y, Z) in the exact same schema.
 */
export const GRAMMAR_AZ_COMPENDIUM_ENTRIES: readonly GrammarAZEntry[] = [
  {
    id: 'az-a',
    key: 'A',
    title: 'Adjektivdeklination (bestimmt, unbestimmt, Nullartikel)',
    levels: 'A2–B2',
    cefrTags: ['A2', 'B1', 'B2'],
    examFocus: 'telc B1/B2 Sprachbausteine · Goethe B1/B2 · ÖSD',
    rule_de:
      'Nach bestimmtem Artikel meist -e/-en; nach unbestimmtem Artikel/Possessiv übernimmt das Adjektiv die Genus-Signale im Nominativ/Akkusativ; ohne Artikel (Nullartikel) trägt das Adjektiv die Kasusendung. Im Plural nach Artikelwort (die, meine, keine, alle) endet das Adjektiv immer auf -en.',
    explanation_ar_darija:
      'نهايات الصفة تتبع الأداة: مع der/die/das غالبًا -e أو -en، ومع ein/kein تظهر علامة الجنس في الرفع والنصب، وبدون أداة تأخذ الصفة علامة الإعراب مباشرة. بالدارجة: إلا كانت الأداة مبينة الجنس، الصفة كتكون خفيفة (-e/-en)؛ وإلا ما كانتش، الصفة هي اللي كتحمل العلامة.',
    examples: [
      {
        de: 'der erfahrene Dozent erklärt die Regel ruhig.',
        ar: 'الأستاذ ذو الخبرة يشرح القاعدة بهدوء.',
        context: 'Alltag',
      },
      {
        de: 'Ein zuverlässiger Azubi findet schnell eine Stelle.',
        ar: 'متدرب موثوق يجد وظيفة بسرعة.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Mit guten Deutschkenntnissen bestehen Sie die telc-Prüfung sicher.',
        ar: 'بمعرفة جيدة بالألمانية تجتاز امتحان telc بثقة.',
        context: 'Prüfung',
      },
    ],
    pitfall: "Verwechslung im Plural nach 'meine / keine' (-en statt -e).",
    contrast: {
      wrong: 'Meine neue Kollegen sind sehr hilfsbereit.',
      right: 'Meine neuen Kollegen sind sehr hilfsbereit.',
      noteDe: 'Nach Possessivartikel/Negationsartikel im Plural (meine, keine, alle) steht immer -en.',
    },
    merksatz:
      'Signalprinzip: Jedes Nomen braucht genau einmal das starke Genus-/Kasussignal — trägt es der Artikel nicht, übernimmt es das Adjektiv.',
    miniTest: [
      {
        id: 'az-a-1',
        prompt: 'Ich bewerbe mich mit einem aktuell___ Lebenslauf (m., Dativ).',
        answer: 'aktuellen',
        explanationDe: 'Nach unbestimmtem Artikel im Dativ (einem) endet das Adjektiv immer auf -en.',
      },
      {
        id: 'az-a-2',
        prompt: 'Ohne Artikel: Frisch___ Kaffee (m., Akkusativ) trinke ich jeden Morgen.',
        answer: 'Frischen',
        explanationDe: 'Nullartikel maskulin Akkusativ trägt die starke Endung -en (wie „den“).',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-b',
    key: 'B',
    title: 'Befehlsform (Imperativ) & Bedeutungsnuancen (Modalpartikeln)',
    levels: 'A1–C1',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1'],
    examFocus: 'telc A1–B2 Sprechen/Schreiben · Goethe B1–C1 · ÖSD',
    rule_de:
      'Der Imperativ richtet sich an du (Stamm ohne -st, Umlaut a→ä entfällt: Fahr!), ihr (Präsensform ohne ihr: Fahrt!) und Sie (Verb + Sie: Fahren Sie!). Modalpartikeln (doch, mal, eben, halt, ja, denn) stehen unbetont im Mittelfeld und steuern Höflichkeit, Staunen oder Dringlichkeit.',
    explanation_ar_darija:
      'صيغة الأمر (Imperativ) تأتي للفعل في البداية: مع du نحذف st، ومع Sie نضع الفعل ثم Sie. أما Modalpartikeln مثل doch و mal فتلطف الطلب (بالدارجة: عافاك / غير شوف).',
    examples: [
      {
        de: 'Komm doch mal kurz her und schau dir das an!',
        ar: 'تعال قليلاً إلى هنا وألقِ نظرة على هذا!',
        context: 'Alltag',
      },
      {
        de: 'Prüfen Sie bitte zuerst die Sicherheitsvorschriften im Betrieb.',
        ar: 'يُرجى فحص تعليمات السلامة في المؤسسة أولاً.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Lesen Sie die Aufgabenstellung in der Prüfung zweimal genau durch!',
        ar: 'اقرأ صيغة السؤال في الامتحان مرتين بدقة!',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Umlaut fälschlich im du-Imperativ behalten (z. B. *Fähr! statt Fahr!) oder „Sie“ weglassen.',
    contrast: {
      wrong: 'Nehme bitte deine Unterlagen mit! / Geben bitte das Formular ab!',
      right: 'Nimm bitte deine Unterlagen mit! / Geben Sie bitte das Formular ab!',
      noteDe: 'Vokalwechsel e→i bleibt im du-Imperativ erhalten (Nimm!); bei Sie-Imperativ ist „Sie“ obligatorisch.',
    },
    merksatz:
      'e→i bleibt (Gib! Nimm! Lies!), a→ä fällt weg (Fahr! Schlaf!) — und „mal / doch“ machen jeden Imperativ freundlich.',
    miniTest: [
      {
        id: 'az-b-1',
        prompt: 'du-Imperativ von „lesen“: ________ den Text bitte laut vor!',
        answer: 'Lies',
        explanationDe: 'Starke Verben mit e→ie behalten den Vokalwechsel im du-Imperativ ohne Endung.',
      },
      {
        id: 'az-b-2',
        prompt: 'Höflicher Sie-Imperativ von „sein“: ________ Sie bitte pünktlich!',
        answer: 'Seien',
        explanationDe: 'Der Imperativ von „sein“ lautet unregelmäßig: Sei! / Seid! / Seien Sie!',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-c',
    key: 'C',
    title: 'Casus-System (Die 4 Fälle: Nominativ, Akkusativ, Dativ, Genitiv)',
    levels: 'A1–C1',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1'],
    examFocus: 'telc A1–C1 Sprachbausteine · Goethe A2–C1 · ÖSD',
    rule_de:
      'Das deutsche Kasussystem markiert die Satzfunktion von Nomen und Pronomen: Nominativ = Subjekt (Wer/Was?), Akkusativ = direktes Objekt (Wen/Was?), Dativ = Empfänger/indirektes Objekt (Wem?), Genitiv = Besitz/Zugehörigkeit (Wessen?). Kasus wird vom Verb oder von der Präposition regiert.',
    explanation_ar_darija:
      'الحالات الإعرابية الأربع تحدد دور الاسم في الجملة: Nominativ للفاعل، Akkusativ للمفعول به المباشر، Dativ للمتلقي/غير المباشر، و Genitiv للملكية والإضافة. بالدارجة: الفعل ولا حرف الجر هو اللي كيفرض الحالة.',
    examples: [
      {
        de: 'Der Lehrer (Nom.) erklärt dem Schüler (Dat.) den Satz (Akk.).',
        ar: 'المعلم يشرح للتلميذ الجملة.',
        context: 'Alltag',
      },
      {
        de: 'Die Firma sendet dem Bewerber den Vertrag des Ausbildungsjahres.',
        ar: 'الشركة ترسل للمترشح عقد سنة التكوين المهني.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Während der Prüfung (Gen.) helfen die Beispiele dem Prüfling (Dat.).',
        ar: 'أثناء الامتحان تساعد الأمثلة الممتحَن.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Dativ-Verben (helfen, danken, gehören, gefallen, folgen) irrtümlich mit Akkusativ verwenden.',
    contrast: {
      wrong: 'Ich danke dich für deine schnelle Hilfe.',
      right: 'Ich danke dir für deine schnelle Hilfe.',
      noteDe: 'Das Verb „danken“ regiert zwingend den Dativ (Wem? → dir / Ihnen).',
    },
    merksatz:
      'Erst Verb-Rektion prüfen, dann Präposition prüfen — im Dativ Plural bekommen Artikel „den“ und Nomen ein „-n“.',
    miniTest: [
      {
        id: 'az-c-1',
        prompt: 'Ich helfe ________ (mein Bruder, Dativ) bei der Bewerbung.',
        answer: 'meinem Bruder',
        explanationDe: '„helfen“ verlangt den Dativ; maskulin Dativ = meinem.',
      },
      {
        id: 'az-c-2',
        prompt: 'Sie spricht mit ________ (die Kollegen, Dativ Plural).',
        answer: 'den Kollegen',
        explanationDe: 'Nach „mit“ steht immer Dativ; Plural Dativ = den + -n.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-d',
    key: 'D',
    title: 'dass-Sätze & indirekte Fragen (ob / W-Wort)',
    levels: 'A2–B2',
    cefrTags: ['A2', 'B1', 'B2'],
    examFocus: 'telc A2/B1/B2 Schreiben & Sprachbausteine · Goethe B1/B2 · ÖSD',
    rule_de:
      'Nach Verben des Sagens, Denkens und Wissens steht der Nebensatz mit Komma und konjugiertem Verb am Ende. Entscheidungsfragen (Ja/Nein-Fragen) werden indirekt mit „ob“ eingeleitet; offene Fragen behalten ihr W-Wort (wann, wo, warum, wie viel) als Nebensatzeinleiter.',
    explanation_ar_darija:
      'جملة dass و indirecte Fragen فيها فاصلة والفعل في آخر الجملة؛ والسؤال بـ «هل» يصبح ob. بالدارجة: ملي كتنقل سؤال فيه «واش» كتستعمل ob والفعل كيرجع للّخر ديال الجملة.',
    examples: [
      {
        de: 'Ich weiß, dass die Prüfung morgen pünktlich beginnt.',
        ar: 'أعلم أن الامتحان يبدأ غدًا في الوقت المحدد.',
        context: 'Prüfung',
      },
      {
        de: 'Können Sie mir sagen, ob der Antrag bereits eingegangen ist?',
        ar: 'هل يمكن إخباري إن كان الطلب قد وصل بالفعل؟',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Weißt du, wann der nächste Zug nach Köln abfährt?',
        ar: 'هل تعرف متى ينطلق القطار القادم إلى كولونيا؟',
        context: 'Alltag',
      },
    ],
    pitfall: "Kein 'dass' nach 'fragen' bei Ja/Nein-Fragen – dort immer 'ob'.",
    contrast: {
      wrong: 'Er fragt mich, dass ich morgen Zeit habe.',
      right: 'Er fragt mich, ob ich morgen Zeit habe.',
      noteDe: 'Fakten/Aussagen → „dass“; offene Unsicherheit/Ja-Nein-Fragen → „ob“.',
    },
    merksatz:
      'Fakt = dass · Ja/Nein-Frage = ob · W-Frage = W-Wort — und immer: Komma setzen, konjugiertes Verb ans Ende!',
    miniTest: [
      {
        id: 'az-d-1',
        prompt: 'Ich bin nicht sicher, ________ die Unterlagen vollständig sind.',
        answer: 'ob',
        explanationDe: 'Bei Unsicherheit über Ja/Nein steht die Konjunktion „ob“.',
      },
      {
        id: 'az-d-2',
        prompt: 'Verbinde: Er erklärt mir. + Wann fängt das Praktikum an?',
        answer: 'Er erklärt mir, wann das Praktikum anfängt.',
        explanationDe: 'In der indirekten W-Frage rückt das trennbare Verb zusammengeschrieben ans Ende.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-e',
    key: 'E',
    title: 'Erweiterte Partizipialattribute & Ersatzinfinitiv',
    levels: 'B2–C2',
    cefrTags: ['B2', 'C1', 'C2'],
    examFocus: 'telc B2/C1 Hochschule · Goethe C1/C2 · TestDaF/DSH',
    rule_de:
      'Partizip I (Aktiv, gleichzeitig: die laufende Prüfung) und Partizip II (Passiv/abgeschlossen: der eingereichte Antrag) lassen sich links vor das Nomen erweitern und ersetzen ganze Relativsätze. Der Ersatzinfinitiv steht im Perfekt/Plusquamperfekt bei Modalverben mit Vollverb (Er hat das Formular ausfüllen müssen).',
    explanation_ar_darija:
      'اسم الفاعل (Partizip I) واسم المفعول (Partizip II) يمكن توسيعهما قبل الاسم لاختصار جملة الوصل في النصوص الأكاديمية. أما Ersatzinfinitiv فمعناه بقاء الفعل الناقص في المصدر عند وجود فعل ثانٍ في الماضي المركب.',
    examples: [
      {
        de: 'Der seit zehn Minuten wartende Gast bestellt endlich einen Kaffee.',
        ar: 'الضيف المنتظر منذ عشر دقائق يطلب أخيرًا قهوة.',
        context: 'Alltag',
      },
      {
        de: 'Die fristgerecht eingereichten Bewerbungsunterlagen werden heute geprüft.',
        ar: 'ملفات الترشح المقدّمة في الموعد المحدد تُفحص اليوم.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Sie hat den wissenschaftlichen Text zweimal überarbeiten müssen.',
        ar: 'اضطرت إلى مراجعة النص العلمي مرتين.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Beim Ersatzinfinitiv fälschlich Partizip II (*gemusst) statt Infinitiv verwenden oder Partizip I und II verwechseln.',
    contrast: {
      wrong: 'Er hat den Bericht gestern fertigstellen gemusst.',
      right: 'Er hat den Bericht gestern fertigstellen müssen.',
      noteDe: 'Modalverb + Vollverb im Perfekt → doppelter Infinitiv (Ersatzinfinitiv) am Satzende.',
    },
    merksatz:
      'Partizip I = aktiv & jetzt (-end) · Partizip II = passiv & fertig · Modalverb + Vollverb im Perfekt = Doppelinfinitiv!',
    miniTest: [
      {
        id: 'az-e-1',
        prompt: 'Forme um zum Partizipialattribut: der Vertrag, der gestern unterschrieben wurde → der ________ Vertrag',
        answer: 'gestern unterschriebene',
        explanationDe: 'Passiv/abgeschlossen → Partizip II (unterschrieben) + Adjektivendung -e.',
      },
      {
        id: 'az-e-2',
        prompt: 'Perfekt: Wir ________ den Termin leider ________ ________ (verschieben, müssen).',
        answer: 'haben ... verschieben müssen',
        explanationDe: 'Im Perfekt mit Vollverb steht der Ersatzinfinitiv „verschieben müssen“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-f',
    key: 'F',
    title: 'Futur I & Futur II (Zukunft, Vermutung, Rückblick)',
    levels: 'B2–C1',
    cefrTags: ['B1', 'B2', 'C1'],
    examFocus: 'telc B2/C1 · Goethe B2/C1 · ÖSD B2/C1',
    rule_de:
      'Futur I (werden + Infinitiv) drückt Pläne, Versprechen oder Vermutungen in der Gegenwart aus; Futur II (werden + Partizip II + haben/sein) drückt bis zu einem Zeitpunkt abgeschlossene Handlungen oder Vermutungen über die Vergangenheit aus (oft mit wohl, bestimmt, vermutlich).',
    explanation_ar_darija:
      'Futur I للتخطيط أو التخمين الآن؛ Futur II للتخمين بأن شيئًا قد انتهى في الماضي أو سينتهي قبل موعد محدد. بالدارجة: «غادي يكون صيفط الوراق دابا» = Er wird die Unterlagen geschickt haben.',
    examples: [
      {
        de: 'Nächstes Jahr werde ich meine Familie in Marokko besuchen.',
        ar: 'في السنة القادمة سأزور عائلتي في المغرب.',
        context: 'Alltag',
      },
      {
        de: 'Er wird die Unterlagen bestimmt schon abgeschickt haben.',
        ar: 'من المرجح أنه أرسل الملفات بالفعل.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Bis Freitag werden wir das Prüfungsmodul vollständig fertiggestellt haben.',
        ar: 'بحلول الجمعة سنكون قد أنهينا وحدة الامتحان بالكامل.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Partizip II und Hilfsverb (haben/sein) am Ende nicht vertauschen.',
    contrast: {
      wrong: 'Er wird das Paket schon haben abgeholt.',
      right: 'Er wird das Paket schon abgeholt haben.',
      noteDe: 'Im Hauptsatz steht bei Futur II immer: Partizip II + haben/sein ganz am Ende.',
    },
    merksatz:
      'Futur I = werden + Infinitiv (Plan/Vermutung jetzt) · Futur II = werden + Partizip II + haben/sein (Vermutung/Abschluss vorher).',
    miniTest: [
      {
        id: 'az-f-1',
        prompt: 'Vermutung Vergangenheit (Futur II): Sie ________ den Zug wohl ________ ________ (verpassen).',
        answer: 'wird ... verpasst haben',
        explanationDe: 'Futur II mit „verpassen“ (Perfekt mit haben): wird + verpasst + haben.',
      },
      {
        id: 'az-f-2',
        prompt: 'Futur II mit „sein“: Bis 18 Uhr ________ alle Teilnehmer ________ ________ (ankommen).',
        answer: 'werden ... angekommen sein',
        explanationDe: '„ankommen“ bildet das Perfekt mit „sein“ → werden + angekommen + sein.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-g',
    key: 'G',
    title: 'Genitiv (2. Fall) & N-Deklination',
    levels: 'B1–C2',
    cefrTags: ['B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc B1–C1 Sprachbausteine · Goethe B2–C2 · ÖSD',
    rule_de:
      'Frage: Wessen? Artikel: des / eines (Mask./Neutr. + -s/-es), der / einer (Fem./Plural). Wichtige Genitivpräpositionen: wegen, trotz, während, aufgrund, innerhalb, außerhalb, statt. Maskuline Nomen der N-Deklination (z. B. Student, Kollege, Kunde, Mensch, Herr, Praktikant) erhalten im Akkusativ, Dativ und Genitiv die Endung -(e)n.',
    explanation_ar_darija:
      'المضاف إليه (ديال / الإضافة) يجاوب على Wessen؟ ومع حروف الجر wegen/trotz/während نستعمل Genitiv. وفي كلمات N-Deklination مثل Student/Kollege/Kunde نضيف -en بدل -s.',
    examples: [
      {
        de: 'Trotz des schlechten Wetters gehen wir heute spazieren.',
        ar: 'رغم الطقس السيئ نخرج اليوم للنزهة.',
        context: 'Alltag',
      },
      {
        de: 'Die Unterlagen des Studenten und des Kunden liegen im Büro.',
        ar: 'وثائق الطالب والزبون موجودة في المكتب.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Aufgrund der klaren Struktur erreichte der Text volle Punktzahl.',
        ar: 'بسبب البنية الواضحة حصل النص على العلامة الكاملة.',
        context: 'Prüfung',
      },
    ],
    pitfall: "Im Alltag oft 'von + Dativ', in Prüfungen/Texten aber Genitiv bevorzugen; bei N-Deklination kein -s anhängen.",
    contrast: {
      wrong: 'Wegen dem schlechten Wetter / die Akte des Students',
      right: 'Wegen des schlechten Wetters / die Akte des Studenten',
      noteDe: 'In B2/C1-Prüfungen Genitiv statt „von + Dativ“ verwenden; N-Deklination bekommt -en (des Studenten).',
    },
    merksatz:
      'Mask./Neutr. = des … -(e)s · Fem./Pl. = der … · N-Deklination (Student, Kollege, Kunde) = immer -(e)n ab Akkusativ!',
    miniTest: [
      {
        id: 'az-g-1',
        prompt: 'Während ________ ________ (der Kurs, Genitiv) machen wir Notizen.',
        answer: 'des Kurses',
        explanationDe: 'Nach „während“ steht Genitiv; einsilbige maskuline Nomen auf -s erhalten -es.',
      },
      {
        id: 'az-g-2',
        prompt: 'N-Deklination: Wir danken dem ________ (der Kollege) für die Hilfe.',
        answer: 'Kollegen',
        explanationDe: '„der Kollege“ gehört zur N-Deklination → Dativ Singular: dem Kollegen.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-h',
    key: 'H',
    title: 'Hauptsatz, Hilfsverben (haben / sein / werden) & Höflichkeitsformen',
    levels: 'A1–B2',
    cefrTags: ['A1', 'A2', 'B1', 'B2'],
    examFocus: 'telc A1–B2 Schreiben & Mündlich · Goethe A1–B2 · ÖSD',
    rule_de:
      'Im deutschen Aussagesatz steht das konjugierte Verb stets auf Position 2 (Verb-Zweit-Regel). Die drei Hilfsverben bilden Zeitformen und Passiv: haben/sein → Perfekt & Plusquamperfekt; werden → Futur & Vorgangspassiv. Für höfliche Bitten im Beruf und in Prüfungen nutzt man Konjunktiv II (Könnten Sie …? / Wäre es möglich, …?).',
    explanation_ar_darija:
      'في الجملة الخبرية الألمانية الفعل المصرف يكون دائمًا في الموقع الثاني (Position 2). الأفعال المساعدة الثلاثة هي haben و sein و werden. وفي الطلبات الرسمية نستعمل Könnten Sie / Hätten Sie.',
    examples: [
      {
        de: 'Heute Abend haben wir lange gemeinsam gelernt.',
        ar: 'مساء اليوم درسنا معًا لفترة طويلة.',
        context: 'Alltag',
      },
      {
        de: 'Könnten Sie mir bitte eine Bescheinigung für das Praktikum ausstellen?',
        ar: 'هل يمكنكم من فضلكم إصدار شهادة للتدريب المهني؟',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Wäre es möglich, den mündlichen Prüfungstermin um eine Stunde zu verschieben?',
        ar: 'هل سيكون من الممكن تأجيل موعد الامتحان الشفهي بساعة واحدة؟',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Inversion nach Zeitangabe auf Position 1 vergessen (z. B. *Heute ich habe… statt Heute habe ich…).',
    contrast: {
      wrong: 'Morgen ich fahre nach Berlin und ich brauche eine Bescheinigung.',
      right: 'Morgen fahre ich nach Berlin und bräuchte eine Bescheinigung.',
      noteDe: 'Steht ein Adverb/eine Zeitangabe auf Position 1, rückt das Subjekt direkt hinter das Verb auf Position 3.',
    },
    merksatz:
      'Position 2 gehört im Hauptsatz eisern dem konjugierten Verb — bei Ortswechsel oder Zustandsänderung im Perfekt immer „sein“!',
    miniTest: [
      {
        id: 'az-h-1',
        prompt: 'Beginne mit „Am Montag“: Ich gehe am Montag zum Vorstellungsgespräch.',
        answer: 'Am Montag gehe ich zum Vorstellungsgespräch.',
        explanationDe: 'Subjekt-Verb-Inversion: Zeitangabe (Pos. 1) + Verb (Pos. 2) + Subjekt (Pos. 3).',
      },
      {
        id: 'az-h-2',
        prompt: 'Perfekt-Hilfsverb: Der Kurs ________ pünktlich um 9 Uhr begonnen.',
        answer: 'hat',
        explanationDe: '„beginnen“ bildet das Perfekt mit „haben“ (hat begonnen).',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-i',
    key: 'I',
    title: 'Infinitivsätze (zu + Infinitiv, um … zu, ohne … zu, statt … zu)',
    levels: 'B1–C1',
    cefrTags: ['B1', 'B2', 'C1'],
    examFocus: 'telc B1/B2/C1 Sprachbausteine & Schreiben · Goethe B1–C1 · ÖSD',
    rule_de:
      'Infinitivsätze mit „zu + Infinitiv“ stehen bei gleichem Subjekt (oder klarem Bezug) nach Verben wie versuchen, hoffen, planen, vergessen oder Ausdrücken wie „es ist wichtig“. Bei trennbaren Verben steht „zu“ zwischen Präfix und Stamm (anzufangen). „um … zu“ (Zweck), „ohne … zu“ (Fehlen) und „statt … zu“ (Alternative) erfordern Subjektgleichheit; sonst nutzt man „damit / ohne dass / statt dass“.',
    explanation_ar_darija:
      'جملة المصدر مع zu تُستعمل عندما يكون الفاعل نفسه في الجملتين؛ ومع الأفعال المنفصلة تدخل zu في الوسط (anzufangen). نستعمل um…zu للهدف و ohne…zu لـ «بدون أن»، وإذا تغير الفاعل نستعمل damit.',
    examples: [
      {
        de: 'Ich vergesse oft, die Tür abzuschließen.',
        ar: 'أنسى غالبًا أن أقفل الباب.',
        context: 'Alltag',
      },
      {
        de: 'Er macht einen Deutschkurs, um eine Ausbildung in der Pflege zu beginnen.',
        ar: 'يتابع دورة ألمانية لكي يبدأ تكوينًا مهنيًا في التمريض.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Statt lange zu warten, sollten Sie die E-Mail sofort beantworten.',
        ar: 'بدلاً من الانتظار طويلاً، ينبغي أن تجيب على البريد الإلكتروني فورًا.',
        context: 'Prüfung',
      },
    ],
    pitfall: '„um … zu“ bei zwei verschiedenen Subjekten benutzen (dort muss „damit“ stehen!) oder „zu“ bei Modalverben setzen.',
    contrast: {
      wrong: 'Ich spreche langsam, um du alles verstehst. / Ich muss zu lernen.',
      right: 'Ich spreche langsam, damit du alles verstehst. / Ich muss lernen.',
      noteDe: 'Verschiedene Subjekte (ich ≠ du) → „damit“; nach Modalverben steht niemals „zu“.',
    },
    merksatz:
      'Gleiches Subjekt = um/ohne/statt … zu · Verschiedene Subjekte = damit/ohne dass/statt dass · Trennbar = Präfix + zu + Stamm!',
    miniTest: [
      {
        id: 'az-i-1',
        prompt: 'Ergänze mit trennbarem Verb (anrufen): Ich habe vor, heute die Firma ________.',
        answer: 'anzurufen',
        explanationDe: 'Bei trennbaren Verben rückt „zu“ zwischen Präfix „an“ und Verb „rufen“ → anzurufen.',
      },
      {
        id: 'az-i-2',
        prompt: 'Wähle „um … zu“ oder „damit“: Der Dozent gibt Beispiele, ________ die Lernenden die Regel verstehen.',
        answer: 'damit',
        explanationDe: 'Zwei verschiedene Subjekte (der Dozent ≠ die Lernenden) erfordern „damit“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-j',
    key: 'J',
    title: 'Je … desto / umso (Proportionale Sätze & Komparativ-Logik)',
    levels: 'B2–C2',
    cefrTags: ['B2', 'C1', 'C2'],
    examFocus: 'telc B2/C1 Sprachbausteine & Schreiben · Goethe B2–C2 · ÖSD',
    rule_de:
      '„Je … desto / umso …“ verknüpft zwei parallele Steigerungen im Komparativ. Der „je“-Satz ist ein Nebensatz (je + Komparativ … Verb am Ende), der „desto/umso“-Satz ist der Hauptsatz mit direktem Verb nach der Komparativgruppe (desto + Komparativ + Verb + Subjekt).',
    explanation_ar_darija:
      'تركيب «كلما … كلما …»: بعد je تأتي صيغة المقارنة والفعل في آخر الجملة الأولى؛ وبعد desto/umso تأتي صيغة المقارنة ثم الفعل المصرف مباشرةً.',
    examples: [
      {
        de: 'Je früher wir losfahren, desto weniger Verkehr haben wir.',
        ar: 'كلما انطلقنا أبكر، كان الازدحام أقل.',
        context: 'Alltag',
      },
      {
        de: 'Je sorgfältiger man ein Anschreiben formuliert, desto höher sind die Chancen.',
        ar: 'كلما صغنا رسالة التحفيز بعناية أكبر، زادت الفرص.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Je regelmäßiger Sie Hörtexte trainieren, umso sicherer bestehen Sie telc B2.',
        ar: 'كلما تدرّبت بانتظام على نصوص الاستماع، اجتزت امتحان telc B2 بثقة أكبر.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Verbposition im „desto“-Teil vertauschen oder Grundform statt Komparativ verwenden.',
    contrast: {
      wrong: 'Je mehr ich lerne, desto ich verstehe besser.',
      right: 'Je mehr ich lerne, desto besser verstehe ich.',
      noteDe: 'Im desto-Teil stehen „desto + Komparativ“ gemeinsam auf Position 1, direkt gefolgt vom konjugierten Verb.',
    },
    merksatz:
      'je + Komparativ … Verb (Ende), desto/umso + Komparativ + Verb (sofort!) + Subjekt.',
    miniTest: [
      {
        id: 'az-j-1',
        prompt: 'Ergänze: Je ________ (viel) man übt, desto ________ (leicht) wird die Grammatik.',
        answer: 'mehr ... leichter',
        explanationDe: 'Beide Satzteile benötigen den Komparativ: viel → mehr, leicht → leichter.',
      },
      {
        id: 'az-j-2',
        prompt: 'Ordne den desto-Satz: (desto / man / schneller / spricht / sicherer)',
        answer: 'desto schneller spricht man sicherer',
        explanationDe: 'Direkt nach „desto + Komparativ“ folgt das konjugierte Verb „spricht“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-k',
    key: 'K',
    title: 'Konnektoren-System (Position 0, ADUSO/Position 1, Nebensatz) & Konjunktiv I/II',
    levels: 'A2–C2',
    cefrTags: ['A2', 'B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc B1–C1 Sprachbausteine · Goethe B1–C2 · ÖSD',
    rule_de:
      'Position 0 (und, aber, denn, sondern, oder) verändert die Satzstellung nicht. Position 1 (deshalb, trotzdem, dennoch, allerdings) verlangt Inversion (Verb sofort auf Position 2). Nebensätze (weil, obwohl, sodass) stellen das Verb ans Ende. Im Konjunktiv gilt: Konjunktiv I dient der neutralen indirekten Rede (Er sagt, er habe Zeit), Konjunktiv II drückt Irrealität, Wünsche und Höflichkeit aus (Wenn ich Zeit hätte, käme ich).',
    explanation_ar_darija:
      'الفرق الأساسي في الروابط هو مكان الفعل: بعد und/aber/denn يبقى في مكانه، بعد deshalb/trotzdem يأتي مباشرةً، وفي weil/obwohl يذهب للآخر. أما Konjunktiv I فلنقل الكلام الحيادي و Konjunktiv II للتمني والافتراض واللباقة.',
    examples: [
      {
        de: 'Es regnet stark; dennoch findet der Unterricht pünktlich statt.',
        ar: 'تمطر بغزارة؛ ومع ذلك يُعقد الدرس في وقته.',
        context: 'Alltag',
      },
      {
        de: 'Obwohl er müde ist, korrigiert er alle Aufgaben sehr gründlich.',
        ar: 'رغم أنه متعب، يصحح جميع التمارين بدقة كبيرة.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Die Prüferin betont, der Text sei klar strukturiert, weshalb er volle Punkte erhalte.',
        ar: 'تؤكد الممتحِنة أن النص منظم بوضوح، ولذلك يحصل على العلامة الكاملة.',
        context: 'Prüfung',
      },
    ],
    pitfall: "Nach 'trotzdem' kein Nebensatz-Verbende erzwingen; Konjunktiv I (indirekte Rede) und Konjunktiv II (irreal) sauber trennen.",
    contrast: {
      wrong: 'Es regnet, trotzdem wir gehen spazieren. / Er sagt, er wäre gestern krank.',
      right: 'Es regnet; trotzdem gehen wir spazieren. / Er sagt, er sei gestern krank gewesen.',
      noteDe: 'Nach „trotzdem“ (Pos. 1) folgt sofort das Verb; in der neutralen indirekten Rede steht Konjunktiv I (sei).',
    },
    merksatz:
      'Pos. 0 = ADUSO (normal) · Pos. 1 = deshalb/trotzdem (Verb direkt) · Nebensatz = weil/obwohl (Verb Ende) · K-I = Bericht, K-II = Wunsch/Irreal.',
    miniTest: [
      {
        id: 'az-k-1',
        prompt: 'Verbinde mit „trotzdem“: Die Aufgabe ist schwer. + Alle lösen sie.',
        answer: 'Die Aufgabe ist schwer; trotzdem lösen alle sie.',
        explanationDe: '„trotzdem“ besetzt Position 1 und zieht das Verb „lösen“ auf Position 2.',
      },
      {
        id: 'az-k-2',
        prompt: 'Konjunktiv I (indirekte Rede): Sie sagt: „Ich bin bereit.“ → Sie sagt, sie ________ bereit.',
        answer: 'sei',
        explanationDe: 'Konjunktiv I von „sein“ (3. Pers. Sg.) lautet „sei“.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-l',
    key: 'L',
    title: 'Lokale Präpositionen & Wechselpräpositionen (Wo? vs. Wohin?)',
    levels: 'A1–B2',
    cefrTags: ['A1', 'A2', 'B1', 'B2'],
    examFocus: 'telc A1–B1 Sprachbausteine · Goethe A1–B1 · ÖSD',
    rule_de:
      'Die 9 Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) stehen bei einer Position/Ruhe (Wo?) im Dativ und bei einer Richtungsbewegung (Wohin?) im Akkusativ. Typische Verbpaare: liegen/legen, stehen/stellen, sitzen/setzen, hängen/hängen. Zusätzlich: nach (Städte/Länder ohne Artikel), in (+ Akk. bei Ländern mit Artikel: in die Schweiz), zu (Personen/Institutionen), bei (Ruhe bei Personen/Firmen).',
    explanation_ar_darija:
      'حروف المكان التسعة المتغيرة تأخذ Dativ مع السؤال «أين؟» (سكون) و Akkusativ مع «إلى أين؟» (حركة). بالدارجة: إلا كانت الحاجة واقفة فبلاصتها = Dativ، وإلا كنتي كتحطها ولا كتمشي ليها = Akkusativ.',
    examples: [
      {
        de: 'Ich lege das Buch auf den Tisch (Wohin? Akk.) — jetzt liegt es auf dem Tisch (Wo? Dat.).',
        ar: 'أضع الكتاب على الطاولة — والآن هو موضوع على الطاولة.',
        context: 'Alltag',
      },
      {
        de: 'Er arbeitet bei einer großen Firma in München und fährt morgen zur Berufsschule.',
        ar: 'يعمل في شركة كبيرة في ميونخ ويذهب غدًا إلى المدرسة المهنية.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Bitte legen Sie Ihren Ausweis vor die Prüfungsaufsicht auf den Tisch.',
        ar: 'يُرجى وضع بطاقة هويتكم على الطاولة أمام مراقب الامتحان.',
        context: 'Prüfung',
      },
    ],
    pitfall: '„nach“ statt „zu“ bei Personen/Orten verwenden (*Ich gehe nach Arzt) oder Dativ/Akkusativ bei liegen vs. legen verwechseln.',
    contrast: {
      wrong: 'Ich gehe heute nach dem Arzt und stelle die Tasche auf dem Stuhl.',
      right: 'Ich gehe heute zum Arzt und stelle die Tasche auf den Stuhl.',
      noteDe: 'Personen/Institutionen → „zu + Dativ“; „stellen“ (Wohin?) verlangt Akkusativ (auf den Stuhl).',
    },
    merksatz:
      'Wo? = Dativ (liegen, stehen, sitzen) · Wohin? = Akkusativ (legen, stellen, setzen) · Personen = zu (hin) / bei (dort).',
    miniTest: [
      {
        id: 'az-l-1',
        prompt: 'Das Wörterbuch liegt auf ________ ________ (der Schreibtisch).',
        answer: 'dem Schreibtisch',
        explanationDe: '„liegen“ beschreibt eine Position (Wo?) → Dativ: auf dem Schreibtisch.',
      },
      {
        id: 'az-l-2',
        prompt: 'Sie hängt den Stundenplan an ________ ________ (die Wand).',
        answer: 'die Wand',
        explanationDe: '„hängen“ mit direktem Objekt beschreibt eine Richtung (Wohin?) → Akkusativ: an die Wand.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-m',
    key: 'M',
    title: 'Modalverben (objektiv vs. subjektiv)',
    levels: 'A1–C2',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc A1–C1 Sprachbausteine · Goethe B2–C2 · ÖSD',
    rule_de:
      'Objektiv drücken Modalverben Pflicht (müssen), Erlaubnis (dürfen), Fähigkeit (können), Wunsch (wollen/möchten) oder Empfehlung (sollen) aus. Subjektiv (B2–C2) bewertet der Sprecher den Grad der Wahrscheinlichkeit (muss = fast sicher, dürfte = wahrscheinlich, könnte/mag = möglich) oder gibt eine fremde Behauptung wieder (soll = man sagt, will = behauptet von sich selbst).',
    explanation_ar_darija:
      'الاستعمال الموضوعي للأفعال الناقصة يعبر عن الإلزام أو القدرة أو الإذن؛ أما الاستعمال الذاتي (B2–C2) فيعبر عن درجة الاحتمال أو نقل كلام/ادعاء وليس عن الإلزام.',
    examples: [
      {
        de: 'Ich muss heute pünktlich zum Kurs kommen, weil wir schreiben.',
        ar: 'يجب أن آتي اليوم في الوقت المحدد إلى الدورة لأننا سنكتب.',
        context: 'Alltag',
      },
      {
        de: 'Sie soll den Projektbericht völlig allein verfasst haben.',
        ar: 'يُقال إنها كتبت تقرير المشروع وحدها بالكامل.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Das dürfte in der C1-Prüfung die treffendste Lösung sein.',
        ar: 'يبدو أن هذا هو الحل الأنسب في امتحان C1.',
        context: 'Prüfung',
      },
    ],
    pitfall: "Subjektives 'wollen' nur bei belebtem Subjekt (nicht bei Sachen); 'nicht müssen' ≠ 'nicht dürfen'.",
    contrast: {
      wrong: 'Du musst hier nicht rauchen! (= Verbot gemeint)',
      right: 'Du darfst hier nicht rauchen! (Verbot) vs. Du musst nicht kommen. (keine Pflicht)',
      noteDe: 'Verbot = „nicht dürfen“; fehlende Notwendigkeit = „nicht müssen / nicht brauchen zu“.',
    },
    merksatz:
      'muss (95%) > dürfte (75%) > könnte (50%) · soll = andere sagen es · will = das Subjekt behauptet es selbst!',
    miniTest: [
      {
        id: 'az-m-1',
        prompt: 'Forme um (Fremde Behauptung): Man sagt, er hat in Berlin studiert. → Er ________ in Berlin ________ ________.',
        answer: 'soll ... studiert haben',
        explanationDe: 'Subjektives „sollen“ + Infinitiv Perfekt drückt aus, was andere berichten.',
      },
      {
        id: 'az-m-2',
        prompt: 'Verbot im Prüfungsraum: Man ________ während der Prüfung kein Handy benutzen.',
        answer: 'darf',
        explanationDe: 'Ein Verbot wird im Deutschen stets mit „nicht dürfen“ (oder „kein … dürfen“) ausgedrückt.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-n',
    key: 'N',
    title: 'Nominalisierung & Funktionsverbgefüge (FVG)',
    levels: 'B2–C2',
    cefrTags: ['B2', 'C1', 'C2'],
    examFocus: 'telc B2/C1 Hochschule · Goethe C1/C2 · DSH/TestDaF',
    rule_de:
      'Nominalstil verdichtet Nebensätze in kompakte Präpositionalphrasen mit Nomen (z. B. weil die Kosten steigen → wegen steigender Kosten). Funktionsverbgefüge (FVG) verbinden ein Nomen mit einem bedeutungsarmen Funktionsverb (eine Entscheidung treffen, einen Antrag stellen, in Anspruch nehmen, Rechnung tragen) und prägen formelle Berufs- und Prüfungssprache.',
    explanation_ar_darija:
      'الأسلوب الاسمي (Nominalisierung) وتراكيب الفعل والاسم الرسمية (FVG) تختصر الجمل الطويلة وتمنح النص طابعًا أكاديميًا ومهنيًا رفيعًا في امتحانات B2–C2.',
    examples: [
      {
        de: 'Nach dem Abschluss des Kurses feiern wir gemeinsam.',
        ar: 'بعد إنهاء الدورة نحتفل معًا.',
        context: 'Alltag',
      },
      {
        de: 'Sie müssen rechtzeitig einen Antrag auf Anerkennung stellen.',
        ar: 'يجب عليكم تقديم طلب للاعتراف بالشهادة في الوقت المناسب.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Wegen steigender Kosten (statt: weil die Kosten steigen) wurden Maßnahmen ergriffen.',
        ar: 'بسبب ارتفاع التكاليف اتُّخذت إجراءات.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Passende Präposition und Kasus des FVG auswendig lernen; kein beliebiges Verb wie *machen einsetzen.',
    contrast: {
      wrong: 'Ich mache heute einen Antrag und mache eine Entscheidung.',
      right: 'Ich stelle heute einen Antrag und treffe eine Entscheidung.',
      noteDe: 'FVG besitzen feste Verben: Antrag → stellen, Entscheidung → treffen, Frage → stellen, Kritik → üben.',
    },
    merksatz:
      'Nebensatz (weil/obwohl/wenn) → Präposition + Nomen (wegen/trotz/bei) · FVG immer als Paket (Verb + Präposition + Nomen) lernen!',
    miniTest: [
      {
        id: 'az-n-1',
        prompt: 'Ergänze das passende Funktionsverb: Wir müssen eine wichtige Entscheidung ________.',
        answer: 'treffen',
        explanationDe: 'Das feste Funktionsverbgefüge lautet „eine Entscheidung treffen“.',
      },
      {
        id: 'az-n-2',
        prompt: 'Nominalisiere: „Bevor die Prüfung beginnt“ → Vor ________ der Prüfung.',
        answer: 'Beginn',
        explanationDe: 'Temporaler Nebensatz mit „bevor“ wird nominal mit „vor + Dativ“ (vor Beginn) wiedergegeben.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-o',
    key: 'O',
    title: 'Objektkasus (Dativ & Akkusativ) & Reihenfolge zweier Objekte',
    levels: 'A1–B2',
    cefrTags: ['A1', 'A2', 'B1', 'B2'],
    examFocus: 'telc A2–B2 Sprachbausteine · Goethe A2–B2 · ÖSD',
    rule_de:
      'Bei Verben mit zwei Objekten (geben, schenken, schicken, erklären, zeigen, empfehlen) gilt im Mittelfeld: 1) Zwei Nomen → Dativ vor Akkusativ (Ich schicke dem Chef den Bericht). 2) Ein Pronomen + ein Nomen → Pronomen zuerst (Ich schicke ihn dem Chef / Ich schicke ihm den Bericht). 3) Zwei Pronomen → Akkusativ vor Dativ (Ich schicke ihn ihm).',
    explanation_ar_darija:
      'عند وجود مفعولين (Dativ و Akkusativ): مع اسمين نبدأ بـ Dativ ثم Akkusativ؛ ومع ضمير واسم نبدأ بالضمير؛ ومع ضميرين نبدأ بـ Akkusativ ثم Dativ.',
    examples: [
      {
        de: 'Ich gebe meiner Freundin (Dat.) das Buch (Akk.) morgen zurück.',
        ar: 'سأعيد الكتاب لصديقتي غدًا.',
        context: 'Alltag',
      },
      {
        de: 'Die Personalabteilung schickt dem Bewerber den Arbeitsvertrag — sie schickt ihn ihm heute.',
        ar: 'قسم الموارد البشرية يرسل عقد العمل للمترشح — يرسله له اليوم.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Der Prüfer erklärt den Teilnehmenden die Aufgabe und zeigt sie ihnen kurz.',
        ar: 'الممتحِن يشرح المهمة للمشاركين ويعرضها عليهم باختصار.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Bei zwei Personalpronomen fälschlich Dativ vor Akkusativ setzen (*Ich gebe ihm es).',
    contrast: {
      wrong: 'Ich gebe ihm es sofort nach der Stunde.',
      right: 'Ich gebe es ihm sofort nach der Stunde.',
      noteDe: 'Zwei Pronomen → immer Akkusativ vor Dativ (es ihm / ihn mir / sie ihnen).',
    },
    merksatz:
      '2 Nomen = Dat vor Akk · 1 Pronomen = Pronomen zuerst · 2 Pronomen = Akk vor Dat („es ihm“) !',
    miniTest: [
      {
        id: 'az-o-1',
        prompt: 'Ersetze beide Nomen durch Pronomen: Ich zeige dem Kollegen den Weg. → Ich zeige ________ ________.',
        answer: 'ihn ihm',
        explanationDe: 'Zwei Pronomen stehen in der Reihenfolge Akkusativ (ihn) vor Dativ (ihm).',
      },
      {
        id: 'az-o-2',
        prompt: 'Ordne (2 Nomen): (eine E-Mail / der Dozent / der Kursteilnehmerin / schreibt)',
        answer: 'Der Dozent schreibt der Kursteilnehmerin eine E-Mail.',
        explanationDe: 'Bei zwei Nomen steht Dativ (Person) vor Akkusativ (Sache).',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-p',
    key: 'P',
    title: 'Passiv (Vorgang, Zustand, Passiversatzformen)',
    levels: 'A2–C2',
    cefrTags: ['A2', 'B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc B1–C1 Sprachbausteine · Goethe B1–C2 · ÖSD',
    rule_de:
      'Vorgangspassiv (werden + Partizip II) betont die laufende Handlung; Zustandspassiv (sein + Partizip II) betont das Ergebnis. Mit Modalverb gilt: Modalverb + Partizip II + werden (Der Antrag muss geprüft werden). Wichtige Passiversatzformen (B2–C2): sich lassen + Infinitiv, Adjektive auf -bar/-lich, sein + zu + Infinitiv.',
    explanation_ar_darija:
      'المبني للمجهول للحدث يستعمل werden وللنتيجة/الحالة يستعمل sein، ومع صيغ بديلة متقدمة مثل sich lassen و -bar و sein + zu + Infinitiv في المستويات العليا.',
    examples: [
      {
        de: 'Um 20 Uhr wird das Geschäft geschlossen; danach ist es geschlossen.',
        ar: 'في الساعة الثامنة مساءً يُغلق المتجر؛ وبعدها يكون مغلقًا.',
        context: 'Alltag',
      },
      {
        de: 'Die Akte wird sorgfältig geprüft und muss bis Freitag unterschrieben werden.',
        ar: 'يجري فحص الملف بعناية ويجب توقيعه بحلول الجمعة.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Das Problem lässt sich leicht lösen (= kann leicht gelöst werden).',
        ar: 'يمكن حل المشكلة بسهولة.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Zustandspassiv nicht mit Perfekt Aktiv verwechseln; im Passiv-Perfekt immer „worden“ (nie *geworden).',
    contrast: {
      wrong: 'Der Brief ist gestern geschrieben geworden.',
      right: 'Der Brief ist gestern geschrieben worden.',
      noteDe: 'Im Perfekt Vorgangspassiv lautet das Partizip von „werden“ immer „worden“ ohne „ge-“.',
    },
    merksatz:
      'Vorgang = werden + P-II · Zustand = sein + P-II · Perfekt Passiv = sein + P-II + worden · Ersatz = sich lassen / -bar / sein + zu!',
    miniTest: [
      {
        id: 'az-p-1',
        prompt: 'Perfekt Vorgangspassiv: Die Prüfung ________ bereits ________ ________ (korrigieren).',
        answer: 'ist ... korrigiert worden',
        explanationDe: 'Vorgangspassiv Perfekt = ist/sind + Partizip II + worden.',
      },
      {
        id: 'az-p-2',
        prompt: 'Passiversatz mit „sein + zu“: Der Fehler muss korrigiert werden. → Der Fehler ________ ________ ________.',
        answer: 'ist zu korrigieren',
        explanationDe: '„sein + zu + Infinitiv“ ersetzt Passiv mit müssen/können.',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-q',
    key: 'Q',
    title: 'Quellenangaben, Zitierweise & Indirekte Rede (Konjunktiv I vs. II)',
    levels: 'B2–C2',
    cefrTags: ['B2', 'C1', 'C2'],
    examFocus: 'telc C1 Hochschule · Goethe C1/C2 · TestDaF/DSH',
    rule_de:
      'In Berichten, Erörterungen und wissenschaftlichen Texten markieren Quellenverweise (laut + Dat./Gen., zufolge nachgestellt + Dat., gemäß + Dat.) sowie der Konjunktiv I neutral fremde Aussagen. Ist der Konjunktiv I identisch mit dem Indikativ (z. B. 1. Pers. Sg. oder Plural: sie haben), weicht man auf den Konjunktiv II aus (sie hätten).',
    explanation_ar_darija:
      'لذكر المصادر ونقل الآراء بموضوعية نستعمل laut و zufolge مع صيغة Konjunktiv I؛ وإذا تطابقت صيغة Konjunktiv I مع المضارع العادي ننتقل إلى Konjunktiv II للتفريق.',
    examples: [
      {
        de: 'Laut dem Wetterbericht bleibe es am Wochenende trocken.',
        ar: 'بحسب نشرة الطقس سيبقى الجو جافًا في نهاية الأسبوع.',
        context: 'Alltag',
      },
      {
        de: 'Einer aktuellen Studie zufolge fehlten in Deutschland zahlreiche Fachkräfte.',
        ar: 'وفقًا لدراسة حديثة ينقص في ألمانيا عدد كبير من الكفاءات المهنية.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Die Autorin argumentiert, digitale Lernplattformen böten mehr Flexibilität.',
        ar: 'تجادل الكاتبة بأن منصات التعلم الرقمية توفر مرونة أكبر.',
        context: 'Prüfung',
      },
    ],
    pitfall: '„zufolge“ vor das Nomen statt dahinter stellen oder Indikativ statt Konjunktiv I/II in C1-Zusammenfassungen verwenden.',
    contrast: {
      wrong: 'Zufolge der Studie, alle Schüler haben genug Zeit.',
      right: 'Der Studie zufolge hätten alle Schüler genügend Zeit.',
      noteDe: '„zufolge“ steht hinter dem Dativ-Nomen; weil „haben“ = Indikativ, tritt Ersatz-Konjunktiv II („hätten“) ein.',
    },
    merksatz:
      'Konjunktiv I zuerst — nur wenn K-I = Indikativ ist, rettet Konjunktiv II die Klarheit („sie haben“ → „sie hätten“)!',
    miniTest: [
      {
        id: 'az-q-1',
        prompt: 'Indirekte Rede (3. Pers. Sg.): Der Experte sagt: „Er hat recht.“ → Der Experte sagt, er ________ recht.',
        answer: 'habe',
        explanationDe: 'Konjunktiv I von „haben“ in der 3. Pers. Singular ist eindeutig: „habe“.',
      },
      {
        id: 'az-q-2',
        prompt: 'Indirekte Rede (Plural, K-I = Indikativ): Sie berichten: „Wir kommen bald.“ → Sie berichten, sie ________ bald.',
        answer: 'kämen',
        explanationDe: 'Da „kommen“ (K-I) gleich dem Indikativ ist, wird auf Konjunktiv II („kämen“) ausgewichen.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-r',
    key: 'R',
    title: 'Relativsätze (Nom., Akk., Dat., Gen., Präpositionen & was/wo)',
    levels: 'B1–C1',
    cefrTags: ['B1', 'B2', 'C1'],
    examFocus: 'telc B1/B2/C1 Sprachbausteine · Goethe B1–C1 · ÖSD',
    rule_de:
      'Ein Relativsatz erläutert ein Bezugswort näher und steht zwischen Kommas mit dem Verb am Ende. Genus und Numerus des Relativpronomens richten sich nach dem Bezugswort, der Kasus nach Verb oder Präposition im Relativsatz. Im Dativ Plural steht „denen“, im Genitiv „dessen / deren“. Nach alles, etwas, nichts, Superlativen und ganzen Sätzen steht „was“.',
    explanation_ar_darija:
      'جملة الوصل (Relativsatz) تشرح الاسم الذي قبلها والفعل فيها في الأخير: الجنس والعدد يتبعان الاسم السابق، أما الحالة الإعرابية فتتبع الفعل أو حرف الجر داخل جملة الوصل. وبعد alles/nichts/etwas نستعمل was.',
    examples: [
      {
        de: 'Das ist der Nachbar, dem ich gestern geholfen habe.',
        ar: 'هذا هو الجار الذي ساعدته أمس.',
        context: 'Alltag',
      },
      {
        de: 'Die Kollegen, mit denen ich arbeite, unterstützen mich bei der Einarbeitung.',
        ar: 'الزملاء الذين أعمل معهم يدعمونني أثناء الاندماج في العمل.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Alles, was wir heute geübt haben, ist für die Prüfung relevant.',
        ar: 'كل ما تدربنا عليه اليوم مهم للامتحان.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Im Dativ Plural „den“ statt „denen“ oder nach „alles / etwas“ fälschlich „das“ statt „was“ verwenden.',
    contrast: {
      wrong: 'Die Freunde, mit den ich lerne, erklären mir alles, das ich nicht verstehe.',
      right: 'Die Freunde, mit denen ich lerne, erklären mir alles, was ich nicht verstehe.',
      noteDe: 'Dativ Plural Relativpronomen = „denen“; nach Indefinitpronomen „alles“ steht immer „was“.',
    },
    merksatz:
      'Bezugswort bestimmt Genus & Numerus · Verb/Präposition im Relativsatz bestimmt den Kasus · Dativ Pl. = denen, Genitiv = dessen/deren!',
    miniTest: [
      {
        id: 'az-r-1',
        prompt: 'Genitiv-Relativpronomen: Das ist die Studentin, ________ Text ausgezeichnet wurde.',
        answer: 'deren',
        explanationDe: 'Bezugswort „die Studentin“ (feminin) + Genitiv → „deren“.',
      },
      {
        id: 'az-r-2',
        prompt: 'Relativpronomen nach Präposition: Der Kurs, für ________ ich mich angemeldet habe, startet bald.',
        answer: 'den',
        explanationDe: '„sich anmelden für“ + Akkusativ; „der Kurs“ (maskulin Akkusativ) → „den“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-s',
    key: 'S',
    title: 'Satzklammer, Subjekt-Verb-Kongruenz & Satznegation (nicht vs. kein)',
    levels: 'A1–B2',
    cefrTags: ['A1', 'A2', 'B1', 'B2'],
    examFocus: 'telc A1–B2 Schreiben & Sprachbausteine · Goethe A1–B2 · ÖSD',
    rule_de:
      'Die deutsche Satzklammer umrahmt das Mittelfeld: Position 2 = konjugiertes Verb, Satzende = Verbzusatz (Infinitiv, Partizip II oder trennbares Präfix). Bei der Negation gilt: „kein“ verneint Nomen mit unbestimmtem Artikel oder Nullartikel; „nicht“ verneint Verben, Adjektive, Adverbien sowie Nomen mit bestimmtem Artikel/Possessiv und steht meist vor dem verneinten Element.',
    explanation_ar_darija:
      'القوس الفعلي (Satzklammer) يضع الفعل المصرف في الموقع 2 والجزء الثاني (المصدر/اسم المفعول/البادئة) في آخر الجملة. للنفي: kein للأسماء النكرة أو بدون أداة، و nicht للأفعال والصفات والأسماء المعرّفة.',
    examples: [
      {
        de: 'Ich kaufe heute kein Brot, weil ich es nicht brauche.',
        ar: 'لن أشتري خبزًا اليوم لأنني لا أحتاجه.',
        context: 'Alltag',
      },
      {
        de: 'Sie hat das Dokument noch nicht an die Personalabteilung geschickt.',
        ar: 'لم ترسل الوثيقة بعد إلى قسم الموارد البشرية.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'In der Prüfung darf man das Wörterbuch nicht verwenden.',
        ar: 'في الامتحان لا يُسمح باستخدام القاموس.',
        context: 'Prüfung',
      },
    ],
    pitfall: '„nicht ein“ statt „kein“ schreiben oder Satzklammer zu früh schließen.',
    contrast: {
      wrong: 'Ich habe nicht eine Frage und ich will kaufen heute ein Buch.',
      right: 'Ich habe keine Frage und ich will heute ein Buch kaufen.',
      noteDe: 'Unbestimmter Artikel wird mit „kein“ verneint; der Infinitiv „kaufen“ gehört ganz ans Ende der Satzklammer.',
    },
    merksatz:
      'Nomen ohne/mit „ein“ → kein · Verb/Adjektiv/„der-die-das-mein“ → nicht · Zweiter Verbteil immer ganz ans Ende!',
    miniTest: [
      {
        id: 'az-s-1',
        prompt: 'Wähle „nicht“ oder „kein-“: Er hat leider ________ Zeit für ein Treffen.',
        answer: 'keine',
        explanationDe: '„Zeit“ steht ohne Artikel (feminin) → Negation mit „keine“.',
      },
      {
        id: 'az-s-2',
        prompt: 'Wähle „nicht“ oder „kein-“: Ich kenne diesen Text ________.',
        answer: 'nicht',
        explanationDe: 'Nach Demonstrativartikel „diesen“ und zur Satzverneinung steht „nicht“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-t',
    key: 'T',
    title: 'TeKaMoLo & Wortstellung im Mittelfeld',
    levels: 'B1–C1',
    cefrTags: ['B1', 'B2', 'C1'],
    examFocus: 'telc B1/B2 Schreiben · Goethe B1–C1 · ÖSD',
    rule_de:
      'Standardreihenfolge der Angaben im deutschen Mittelfeld: Temporal (wann?) → Kausal (warum?) → Modal (wie?) → Lokal (wo?/wohin?). Pronomen stehen grundsätzlich vor Nomen; ein besonders betontes Element darf zur Hervorhebung auf Position 1 ins Vorfeld rücken.',
    explanation_ar_darija:
      'ترتيب الظروف داخل الجملة الألمانية: الزمان (متى؟) ثم السبب (لماذا؟) ثم الكيفية (كيف؟) ثم المكان (أين/إلى أين؟). والضمائر تأتي قبل الأسماء.',
    examples: [
      {
        de: 'Wir bleiben am Wochenende (T) wegen des Regens (K) gemütlich (M) zu Hause (L).',
        ar: 'نبقى في نهاية الأسبوع بسبب المطر بارتياح في المنزل.',
        context: 'Alltag',
      },
      {
        de: 'Sie arbeitet am Montag (T) aus Zeitdruck (K) sehr konzentriert (M) im Büro (L).',
        ar: 'تعمل يوم الاثنين بسبب ضغط الوقت بتركيز كبير في المكتب.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Ich fahre morgen (T) wegen der Prüfung (K) mit dem Zug (M) nach Rabat (L).',
        ar: 'سأسافر غدًا بسبب الامتحان بالقطار إلى الرباط.',
        context: 'Prüfung',
      },
    ],
    pitfall: "Akkusativ-Pronomen ('ihn/sie/es') vor Dativ-Nomen stellen; Ortsangaben nicht vor Zeitangaben setzen.",
    contrast: {
      wrong: 'Ich fahre nach Rabat mit dem Zug morgen wegen der Prüfung.',
      right: 'Ich fahre morgen wegen der Prüfung mit dem Zug nach Rabat.',
      noteDe: 'Unmarkierte Standardfolge im Mittelfeld ist stets Te-Ka-Mo-Lo (Zeit → Grund → Art → Ort).',
    },
    merksatz:
      'Te (Wann?) → Ka (Warum?) → Mo (Wie?) → Lo (Wo/Wohin?) — und kurze Pronomen immer weit nach links!',
    miniTest: [
      {
        id: 'az-t-1',
        prompt: 'Ordne nach TeKaMoLo: (in die Stadt / ich / heute / mit dem Bus / fahre)',
        answer: 'Ich fahre heute mit dem Bus in die Stadt.',
        explanationDe: 'Reihenfolge: heute (T) → mit dem Bus (M) → in die Stadt (L).',
      },
      {
        id: 'az-t-2',
        prompt: 'Welche Position hat „aus Zeitmangel“ im TeKaMoLo-Schema?',
        answer: 'Ka (Kausal)',
        explanationDe: '„aus Zeitmangel“ beantwortet die Frage „Warum?“ → Kausal (Ka).',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-u',
    key: 'U',
    title: 'Untrennbare & trennbare Verben (Präfix-System)',
    levels: 'A1–C1',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1'],
    examFocus: 'telc A1–C1 Sprachbausteine · Goethe A1–C1 · ÖSD',
    rule_de:
      'Trennbare Präfixe (ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-) sind betont, wandern im Hauptsatz ans Ende und nehmen im Partizip II „-ge-“ in die Mitte (aufgemacht). Untrennbare Präfixe (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) sind unbetont, bleiben fest am Verb und bilden Partizip II ohne „ge-“ (verstanden). Doppelpräfixe (durch-, über-, um-, unter-, wieder-) sind je nach Betonung trennbar (konkret) oder untrennbar (übertragen).',
    explanation_ar_darija:
      'البادئات المنفصلة (ab-, an-, auf-, ein-…) عليها نبرة صوتية وتنتقل لآخر الجملة وتأخذ ge في الوسط؛ أما غير المنفصلة (be-, ver-, er-, ent-…) فتبقى ملتصقة بالفعل ولا تأخذ ge في اسم المفعول.',
    examples: [
      {
        de: 'Ich rufe dich heute Abend an; gestern habe ich schon angerufen.',
        ar: 'سأتصل بك مساء اليوم؛ لقد اتصلت بالفعل أمس.',
        context: 'Alltag',
      },
      {
        de: 'Der Ausbilder erklärt den Ablauf und bereitet die Unterlagen vor.',
        ar: 'المدرّب يشرح سير العمل ويحضّر الوثائق.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Sie übersetzt den Fachtext (untrennbar) und setzt danach über den Fluss über (trennbar).',
        ar: 'تترجم النص المتخصص (غير منفصل) ثم تعبر النهر (منفصل).',
        context: 'Prüfung',
      },
    ],
    pitfall: '„ge-“ bei untrennbaren Verben hinzufügen (*gebezahlt, *geverstanden) oder „übersetzen“ trennen.',
    contrast: {
      wrong: 'Ich habe die E-Mail schon gebekommt und übersetze den Satz nicht ab.',
      right: 'Ich habe die E-Mail schon bekommen und übersetze den Satz genau.',
      noteDe: 'be- und über- (unbetont: übersetzen = dolmetschen) sind untrennbar und stehen ohne „ge-“.',
    },
    merksatz:
      'be-, emp-, ent-, er-, ge-, miss-, ver-, zer- trennen wir nimmermehr (und niemals mit „ge-“)!',
    miniTest: [
      {
        id: 'az-u-1',
        prompt: 'Partizip II von „vorbereiten“: Wir haben die Präsentation gut ________.',
        answer: 'vorbereitet',
        explanationDe: '„vor-“ ist trennbar, aber „bereiten“ hat schon das untrennbare Präfix „be-“ → kein „-ge-“: vorbereitet.',
      },
      {
        id: 'az-u-2',
        prompt: 'Präsens Hauptsatz (anmelden): Er ________ sich heute für die Prüfung ________.',
        answer: 'meldet ... an',
        explanationDe: '„anmelden“ ist trennbar: Stammverb auf Position 2, Präfix „an“ am Satzende.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-v',
    key: 'V',
    title: 'Verben mit Präpositionen & Pronominaladverbien',
    levels: 'A2–C1',
    cefrTags: ['A2', 'B1', 'B2', 'C1'],
    examFocus: 'telc A2–C1 Sprachbausteine · Goethe B1–C1 · ÖSD',
    rule_de:
      'Viele deutsche Verben besitzen eine feste Präposition mit festem Kasus (warten auf + Akk., teilnehmen an + Dat., sich freuen über/auf + Akk.). Verweist man auf Sachen oder ganze Nebensätze, nutzt man Pronominaladverbien: da(r) + Präposition (darauf, darüber, daran) bzw. Fragewort wo(r) + Präposition (worauf, worüber). Bei Personen steht immer Präposition + Personal-/Fragepronomen (auf ihn, über wen).',
    explanation_ar_darija:
      'لكل فعل حرف جر وحالة إعرابية ثابتة: للأشياء والجمل نستعمل darauf/darüber/daran (وفي السؤال worauf/worüber)، أما للأشخاص فنستعمل حرف الجر + الضمير (auf ihn / mit wem).',
    examples: [
      {
        de: 'Worüber sprichst du? – Ich spreche darüber, dass wir bald Urlaub haben.',
        ar: 'عمّ تتحدث؟ — أتحدث عن أننا سنحصل على عطلة قريبًا.',
        context: 'Alltag',
      },
      {
        de: 'Ich warte fest darauf, dass die Zusage vom Ausbildungsbetrieb kommt.',
        ar: 'أنتظر بشدة وصول الموافقة من مؤسسة التكوين المهني.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Achten Sie in den Sprachbausteinen genau auf den Kasus nach der Präposition!',
        ar: 'انتبه في قسم Sprachbausteine بدقة إلى الحالة الإعرابية بعد حرف الجر!',
        context: 'Prüfung',
      },
    ],
    pitfall: "Kein 'daran/darauf' für Personen verwenden; bei Vokal-Anlaut das Bindungs-r nicht vergessen (darauf, worüber).",
    contrast: {
      wrong: 'Das ist mein Bruder. Ich warte schon lange darauf.',
      right: 'Das ist mein Bruder. Ich warte schon lange auf ihn.',
      noteDe: 'Pronominaladverbien (darauf/daran/damit) beziehen sich nur auf Sachen oder Sachverhalte, nie auf Personen.',
    },
    merksatz:
      'Sache/Satz = da(r)- / wo(r)- + Präposition · Person = Präposition + Pronomen (auf ihn / auf wen)!',
    miniTest: [
      {
        id: 'az-v-1',
        prompt: 'Ergänze das Pronominaladverb: Ich freue mich ________, dich bald wiederzusehen.',
        answer: 'darauf',
        explanationDe: '„sich freuen auf“ (Zukunft) + Infinitivsatz (Sache) → da + r + auf = darauf.',
      },
      {
        id: 'az-v-2',
        prompt: 'Frage nach einer Person: ________ ________ wartest du am Bahnhof? (auf)',
        answer: 'Auf wen',
        explanationDe: 'Bei Personen fragt man mit Präposition + wen/wem: „Auf wen wartest du?“',
      },
    ],
    source: 'extension-json',
    extensions: [],
  },
  {
    id: 'az-w',
    key: 'W',
    title: 'W-Fragen, Wortbildung (Komposita & Suffixe) & Weiterführende Nebensätze',
    levels: 'A1–C1',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1'],
    examFocus: 'telc A1–C1 Lesen & Schreiben · Goethe A1–C1 · ÖSD',
    rule_de:
      'Bei zusammengesetzten Nomen (Komposita) bestimmt immer das letzte Wort (Grundwort) Genus und Plural: der Deutsch + die Prüfung = die Deutschprüfung. Typische Suffixe legen das Genus fest: -ung, -heit, -keit, -schaft, -tion → immer feminin (die); -chen, -lein, -ment → immer neutrum (das); -er, -ismus, -ling → meist maskulin (der). Weiterführende Nebensätze mit „was / wobei / weshalb“ kommentieren einen ganzen Hauptsatz.',
    explanation_ar_darija:
      'في الكلمات المركبة (Komposita) الكلمة الأخيرة هي التي تحدد الأداة والجمع دائمًا. كما أن النهايات تساعد على معرفة الأداة بسهولة: -ung/-heit/-keit مؤنث (die)، و -chen/-ment محايد (das).',
    examples: [
      {
        de: 'Die Haustürschlüssel (der Schlüssel → Plural: die Schlüssel) liegen im Flur.',
        ar: 'مفاتيح باب المنزل موجودة في المدخل.',
        context: 'Alltag',
      },
      {
        de: 'Die Arbeitszeitregelung (die Regelung) ist im Vertrag klar beschrieben.',
        ar: 'تنظيم ساعات العمل موضح بدقة في العقد.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Alle Teilnehmer bestanden die Prüfung, was den Dozenten sehr freute.',
        ar: 'نجح جميع المشاركين في الامتحان، الأمر الذي أسعد الأستاذ كثيرًا.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Artikel am ersten statt am letzten Wortteil orientieren oder weiterführendes „was“ mit „das“ verwechseln.',
    contrast: {
      wrong: 'Der Deutschprüfung ist schwer, das mich nervös macht.',
      right: 'Die Deutschprüfung ist schwer, was mich nervös macht.',
      noteDe: 'Grundwort „Prüfung“ → die; Kommentar zu einem ganzen Hauptsatz → „was“.',
    },
    merksatz:
      'Im Kompositum regiert immer das letzte Wort — und -ung, -heit, -keit, -schaft, -tion sind zu 100 % feminin (die)!',
    miniTest: [
      {
        id: 'az-w-1',
        prompt: 'Bestimme den Artikel: ________ Vorstellungsgespräch (die Vorstellung + das Gespräch).',
        answer: 'das',
        explanationDe: 'Das Grundwort „das Gespräch“ bestimmt das Genus des gesamten Kompositums.',
      },
      {
        id: 'az-w-2',
        prompt: 'Weiterführender Nebensatz: Der Zug hatte Verspätung, ________ ich zu spät ankam.',
        answer: 'weshalb',
        explanationDe: 'Folge eines ganzen Sachverhalts im weiterführenden Nebensatz → „weshalb“ (oder „weswegen“).',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-x',
    key: 'X',
    title: 'X-Fälle, Fremdwörter & fachsprachliche Integration (Genus & Plural)',
    levels: 'B1–C2',
    cefrTags: ['B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc B2/C1 Beruf & Hochschule · Goethe B2–C2 · ÖSD',
    rule_de:
      'Fach- und Fremdwörter (z. B. die Praxis, das Lexikon, der Kontext, das Examen, der Export, das Extra) folgen im Deutschen festen Genus- und Pluralmustern: Wörter auf -is (die Praxis → die Praxen), -on/-um (das Lexikon → die Lexika, das Zentrum → die Zentren), -ex/-ix (der Index → die Indizes/Indexe). Das Wissen über diese Pluralformen verhindert typische Fehler in Fach- und Hochschulprüfungen.',
    explanation_ar_darija:
      'الكلمات الأجنبية والعلمية في الألمانية لها أنماط ثابتة في الجنس والجمع (مثل Praxis ← Praxen و Zentrum ← Zentren و Lexikon ← Lexika)، ومعرفتها ضرورية في نصوص الجامعة والامتحانات.',
    examples: [
      {
        de: 'Im Alltag helfen gute Online-Lexika beim schnellen Nachschlagen.',
        ar: 'في الحياة اليومية تساعد المعاجم الرقمية الجيدة في البحث السريع.',
        context: 'Alltag',
      },
      {
        de: 'In medizinischen Praxen spielt die klare Patientenkommunikation eine zentrale Rolle.',
        ar: 'في العيادات الطبية يلعب التواصل الواضح مع المرضى دورًا محوريًا.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Bitte erläutern Sie den Begriff im jeweiligen Textkontext genau.',
        ar: 'يُرجى شرح المصطلح بدقة في سياق النص المعني.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Fremdwörter regelmäßig mit -s deklinieren, wenn ein klassischer Plural gilt (*die Praxissen, *die Zentrumen).',
    contrast: {
      wrong: 'In vielen Arztpraxissen fehlen Fachkräfte und mehrere Zentrumen suchen Personal.',
      right: 'In vielen Arztpraxen fehlen Fachkräfte und mehrere Zentren suchen Personal.',
      noteDe: 'Fremdwörter auf -is → -en (Praxen); Fremdwörter auf -um → -en (Zentren, Praktika/Praktikums).',
    },
    merksatz:
      '-is → -en (Praxis → Praxen) · -um → -en (Zentrum → Zentren, Studium → Studien) · -a → -en (Thema → Themen)!',
    miniTest: [
      {
        id: 'az-x-1',
        prompt: 'Plural von „die Praxis“: Sie hat sich bei drei ________ beworben.',
        answer: 'Praxen',
        explanationDe: 'Nomen auf -is bilden den Plural auf -en: die Praxis → die Praxen.',
      },
      {
        id: 'az-x-2',
        prompt: 'Plural von „das Praktikum“: Er hat bereits zwei ________ absolviert.',
        answer: 'Praktika',
        explanationDe: '„das Praktikum“ hat den fachsprachlichen Plural „die Praktika“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-y',
    key: 'Y',
    title: 'Y-Fremdwörter, Bildungssprache & akademische Verb-Nomen-Muster',
    levels: 'B2–C2',
    cefrTags: ['B2', 'C1', 'C2'],
    examFocus: 'telc C1 Hochschule · Goethe C1/C2 · TestDaF/DSH',
    rule_de:
      'Bildungssprachliche Wörter griechischer Herkunft mit „y“ (die Analyse, die Hypothese, das System, die Synthese, der Typ, der Rhythmus, die Dynamik) sind Schlüsselbegriffe in C1/C2-Aufsätzen. Beachte das feste Genus (-e/-ik → die Analyse/Dynamik; -em → das System; -mus → der Rhythmus) sowie die Verben auf -ieren (analysieren, systematisieren), die im Partizip II niemals „ge-“ erhalten.',
    explanation_ar_darija:
      'المصطلحات الأكاديمية التي تحتوي على y (مثل Analyse و Hypothese و System) أساسية في كتابة المقالات الجامعية؛ وتذكّر أن الأفعال المنتهية بـ -ieren مثل analysieren لا تأخذ ge في اسم المفعول.',
    examples: [
      {
        de: 'Ein fester Lernrhythmus hilft mir, jeden Tag motiviert zu bleiben.',
        ar: 'إيقاع تعلم منتظم يساعدني على البقاء متحمسًا كل يوم.',
        context: 'Alltag',
      },
      {
        de: 'Im Betrieb wurde das neue digitale System systematisch getestet.',
        ar: 'في المؤسسة تم اختبار النظام الرقمي الجديد بشكل منهجي.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'In der Einleitung wird zunächst die zentrale Hypothese der Analyse vorgestellt.',
        ar: 'في المقدمة تُعرض أولاً الفرضية المركزية للتحليل.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Verben auf -ieren im Partizip II mit „ge-“ bilden (*geanalysiert, *gesystematisiert).',
    contrast: {
      wrong: 'Wir haben die Grafik genau geanalysiert und das System geoptimiert.',
      right: 'Wir haben die Grafik genau analysiert und das System optimiert.',
      noteDe: 'Alle Verben auf -ieren bilden das Partizip II strikt ohne „ge-“ (analysiert, optimiert, diskutiert).',
    },
    merksatz:
      'Verben auf -ieren → nie mit „ge-“! · -ik / -se → die (Analyse, Hypothese) · -em → das (System) · -mus → der (Rhythmus).',
    miniTest: [
      {
        id: 'az-y-1',
        prompt: 'Partizip II von „analysieren“: Die Studie hat alle Daten genau ________.',
        answer: 'analysiert',
        explanationDe: 'Verben auf -ieren bilden das Partizip II ohne „ge-“ → analysiert.',
      },
      {
        id: 'az-y-2',
        prompt: 'Artikel bestimmen: ________ Hypothese / ________ System.',
        answer: 'die ... das',
        explanationDe: 'Nomen auf -se sind feminin (die Hypothese), Nomen auf -em meist neutrum (das System).',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
  {
    id: 'az-z',
    key: 'Z',
    title: 'Zeitformen-System (6 Tempora) & Zweiteilige Konnektoren',
    levels: 'A1–C2',
    cefrTags: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    examFocus: 'telc A2–C2 Sprachbausteine & Schreiben · Goethe A2–C2 · ÖSD',
    rule_de:
      'Das Deutsche verfügt über 6 Zeitformen: Präsens (Gegenwart/nahe Zukunft), Perfekt (gesprochene Vergangenheit), Präteritum (schriftliche Erzählung & Hilfs-/Modalverben), Plusquamperfekt (Vorvergangenheit, oft mit „nachdem“), Futur I & II. Zweiteilige Konnektoren (sowohl … als auch, weder … noch, nicht nur … sondern auch, zwar … aber, entweder … oder) strukturieren Argumentationen auf B2–C2-Niveau präzise.',
    explanation_ar_darija:
      'الأزمنة الستة في الألمانية تنظم تسلسل الأحداث (وخاصة nachdem + Plusquamperfekt للحدث الأقدم). أما الروابط المزدوجة (sowohl…als auch / weder…noch / zwar…aber) فتقوّي الحجاج والتعبير في الامتحانات.',
    examples: [
      {
        de: 'Nachdem ich gefrühstückt hatte, ging ich pünktlich zum Deutschkurs.',
        ar: 'بعدما تناولت الفطور، ذهبت في الوقت المحدد إلى دورة الألمانية.',
        context: 'Alltag',
      },
      {
        de: 'Die Stelle bietet sowohl eine faire Vergütung als auch gute Aufstiegschancen.',
        ar: 'توفر الوظيفة أجرًا عادلًا وفرصًا جيدة للترقي معًا.',
        context: 'Beruf/Ausbildung',
      },
      {
        de: 'Zwar ist die Vorbereitung anspruchsvoll, aber mit klarem Plan gut machbar.',
        ar: 'صحيح أن التحضير متطلب، لكنه ممكن جدًا بخطة واضحة.',
        context: 'Prüfung',
      },
    ],
    pitfall: 'Nach „nachdem“ die Zeitstufe nicht angleichen oder bei „weder … noch“ zusätzlich „nicht/kein“ setzen (doppelte Verneinung!).',
    contrast: {
      wrong: 'Er spricht weder nicht Französisch noch kein Spanisch.',
      right: 'Er spricht weder Französisch noch Spanisch.',
      noteDe: '„weder … noch“ ist bereits negativ — niemals ein zusätzliches „nicht“ oder „kein“ einfügen!',
    },
    merksatz:
      'nachdem + Plusquamperfekt → Hauptsatz im Präteritum/Perfekt · weder … noch trägt die Verneinung allein!',
    miniTest: [
      {
        id: 'az-z-1',
        prompt: 'Vorvergangenheit mit „nachdem“: Nachdem sie den Brief ________ ________ (schreiben), schickte sie ihn ab.',
        answer: 'geschrieben hatte',
        explanationDe: 'Steht der Hauptsatz im Präteritum (schickte), verlangt „nachdem“ das Plusquamperfekt (geschrieben hatte).',
      },
      {
        id: 'az-z-2',
        prompt: 'Zweiteiliger Konnektor: Der Kurs stärkt ________ das Lesen ________ ________ das Sprechen (beides).',
        answer: 'sowohl ... als auch',
        explanationDe: 'Für eine positive Aufzählung zweier Elemente nutzt man „sowohl … als auch“.',
      },
    ],
    source: 'compendium-az',
    extensions: [],
  },
];

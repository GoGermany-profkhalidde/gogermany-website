import type {
  LiveCareerStudioPayload,
  LiveCefrLevel,
  LiveExamHoerenPayload,
  LiveExamLesenPayload,
  LiveExamPayload,
  LiveExamProvider,
  LiveExamQuestion,
  LiveExamSchreibenPayload,
  LiveExamSkill,
  LiveExamSprachbausteinePayload,
  LiveExamSprechenPayload,
  LiveGrammarItem,
  LiveGrammarPayload,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import {
  createAntiRepeatSeed,
  getGrammarTopicsForLevel,
  getProviderFullName,
} from './liveAiPromptLogic';

type LevelBand = 'basic' | 'mid' | 'adv';

interface RawGrammarSeed {
  topicId: string;
  sentenceWithGap: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
  grammarHintDe: string;
}

function getLevelBand(level: LiveCefrLevel): LevelBand {
  if (level === 'A1' || level === 'A2') return 'basic';
  if (level === 'B1' || level === 'B2') return 'mid';
  return 'adv';
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickVariant<T extends { theme: string }>(
  variants: readonly T[],
  excludeTheme?: string
): T {
  const filtered = excludeTheme
    ? variants.filter((v) => v.theme !== excludeTheme)
    : [...variants];
  const pool = filtered.length > 0 ? filtered : [...variants];
  return pool[Math.floor(Math.random() * pool.length)];
}

function shuffleQuestionOptions(questions: readonly LiveExamQuestion[]): LiveExamQuestion[] {
  return questions.map((q, idx) => ({
    ...q,
    id: `q-${idx + 1}`,
    number: idx + 1,
    options: q.options.length > 2 ? shuffleArray(q.options) : [...q.options],
  }));
}

/* ============================================================================
 * 1. COMPACT GRAMMAR BANK (A1–C2, 12 AUTHENTIC ITEMS PER LEVEL)
 * ============================================================================ */

const GRAMMAR_BANK: Record<LiveCefrLevel, readonly RawGrammarSeed[]> = {
  A1: [
    {
      topicId: 'artikel-genus',
      sentenceWithGap: 'Auf dem Tisch liegt ____ neuer Schlüssel.',
      options: ['ein', 'eine', 'einen', 'einem'],
      correctAnswer: 'ein',
      explanationDe: '„Schlüssel“ ist maskulin (der Schlüssel) und steht hier im Nominativ → ein.',
      explanationAr: 'كلمة Schlüssel مذكر في حالة الرفع (Nominativ)، لذا نستخدم ein.',
      grammarHintDe: 'Unbestimmter Artikel · Nominativ',
    },
    {
      topicId: 'artikel-genus',
      sentenceWithGap: 'Ich trinke morgens gern ____ Tasse Kaffee.',
      options: ['eine', 'ein', 'einen', 'einer'],
      correctAnswer: 'eine',
      explanationDe: '„die Tasse“ ist feminin; nach „trinken“ steht der Akkusativ → eine.',
      explanationAr: 'كلمة Tasse مؤنث وتأتي مفعولاً به (Akkusativ) بعد الفعل trinken، لذا نستخدم eine.',
      grammarHintDe: 'Artikel · Feminin Akkusativ',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: 'Wir kaufen heute ____ neuen Laptop für den Kurs.',
      options: ['einen', 'ein', 'einem', 'einer'],
      correctAnswer: 'einen',
      explanationDe: '„kaufen“ verlangt den Akkusativ; „der Laptop“ ist maskulin → einen.',
      explanationAr: 'الفعل kaufen يتطلب حالة النصب (Akkusativ) ومع الاسم المذكر نستخدم einen.',
      grammarHintDe: 'Akkusativ maskulin',
    },
    {
      topicId: 'verben-konjugation',
      sentenceWithGap: 'Am Wochenende ____ meine Schwester nach Berlin.',
      options: ['fährt', 'fahrt', 'fahren', 'fährst'],
      correctAnswer: 'fährt',
      explanationDe: 'Bei „fahren“ wechselt der Stammvokal in der 3. Person Singular zu ä → fährt.',
      explanationAr: 'مع الضمير الغائب المفرد يتغير حرف العلة في الفعل fahren إلى fährt.',
      grammarHintDe: 'Vokalwechsel (a → ä)',
    },
    {
      topicId: 'verben-konjugation',
      sentenceWithGap: 'Morgen früh ____ ich schon um 6 Uhr auf.',
      options: ['stehe', 'aufstehe', 'steht', 'stehen'],
      correctAnswer: 'stehe',
      explanationDe: '„aufstehen“ ist trennbar: das Präfix „auf“ steht am Satzende.',
      explanationAr: 'الفعل aufstehen منفصل، فيُصرّف stehe في المركز الثاني وتذهب auf لنهاية الجملة.',
      grammarHintDe: 'Trennbare Verben',
    },
    {
      topicId: 'verben-konjugation',
      sentenceWithGap: 'Hier im Krankenhaus ____ man nicht rauchen.',
      options: ['darf', 'darfst', 'dürfen', 'dürft'],
      correctAnswer: 'darf',
      explanationDe: 'Das Indefinitpronomen „man“ steht immer in der 3. Person Singular → darf.',
      explanationAr: 'الضمير man يُصرّف دائماً مع المفرد الغائب، فتصبح الإجابة darf.',
      grammarHintDe: 'Modalverb „dürfen“',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Gestern ____ wir zusammen im Park spazieren gegangen.',
      options: ['sind', 'haben', 'waren', 'werden'],
      correctAnswer: 'sind',
      explanationDe: 'Bewegungsverben wie „gehen“ bilden das Perfekt mit „sein“ → wir sind gegangen.',
      explanationAr: 'أفعال الحركة مثل gehen تبني الماضي التام (Perfekt) بالفعل المساعد sein.',
      grammarHintDe: 'Perfekt mit „sein“',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Am Montag ____ ich eine E-Mail an meinen Lehrer geschrieben.',
      options: ['habe', 'bin', 'hat', 'war'],
      correctAnswer: 'habe',
      explanationDe: '„schreiben“ bildet das Perfekt mit „haben“ → ich habe geschrieben.',
      explanationAr: 'الفعل schreiben يأخذ الفعل المساعد haben في زمن Perfekt.',
      grammarHintDe: 'Perfekt mit „haben“',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Der Deutschkurs beginnt genau ____ 9:00 Uhr.',
      options: ['um', 'am', 'im', 'bei'],
      correctAnswer: 'um',
      explanationDe: 'Für genaue Uhrzeiten verwendet man im Deutschen immer „um“.',
      explanationAr: 'نستخدم حرف الجر um دائماً قبل الساعات المحددة.',
      grammarHintDe: 'Temporale Präpositionen',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Nach der Arbeit fahre ich mit ____ Bus nach Hause.',
      options: ['dem', 'den', 'der', 'das'],
      correctAnswer: 'dem',
      explanationDe: 'Die Präposition „mit“ verlangt immer den Dativ; „der Bus“ → mit dem Bus.',
      explanationAr: 'حرف الجر mit يتطلب دائماً حالة الجر (Dativ)، ومع المذكر يصبح dem.',
      grammarHintDe: 'Präposition „mit“ + Dativ',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: 'Kannst du ____ bitte das Salz geben?',
      options: ['mir', 'mich', 'ich', 'mein'],
      correctAnswer: 'mir',
      explanationDe: 'Nach „geben“ steht die Person im Dativ → mir.',
      explanationAr: 'بعد الفعل geben يأتي الشخص في حالة الداتيف (Dativ)، لذا نستخدم mir.',
      grammarHintDe: 'Personalpronomen im Dativ',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Am Samstag gehe ich ____ Arzt, weil ich Husten habe.',
      options: ['zum', 'zur', 'im', 'ans'],
      correctAnswer: 'zum',
      explanationDe: 'zu + dem (der Arzt) verschmilzt zu „zum“.',
      explanationAr: 'تُدمج zu + dem مع الاسم المذكر (der Arzt) لتصبح zum.',
      grammarHintDe: 'zu + Dativ → zum',
    },
  ],
  A2: [
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Ich lerne jeden Tag Deutsch, ____ ich in Deutschland arbeiten möchte.',
      options: ['weil', 'denn', 'aber', 'oder'],
      correctAnswer: 'weil',
      explanationDe: 'Das Verb „möchte“ steht am Satzende → das verlangt die Nebensatz-Konjunktion „weil“.',
      explanationAr: 'الفعل جاء في نهاية الجملة، وهذا يتطلب أداة الربط weil وليس denn.',
      grammarHintDe: 'Kausaler Nebensatz mit „weil“',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Wir wissen noch nicht, ____ der Zug pünktlich ankommt.',
      options: ['ob', 'dass', 'weil', 'wenn'],
      correctAnswer: 'ob',
      explanationDe: 'Bei einer indirekten Ja/Nein-Frage („Kommt der Zug pünktlich?“) nutzt man „ob“.',
      explanationAr: 'في الأسئلة غير المباشرة التي إجابتها نعم أو لا نستخدم أداة الربط ob.',
      grammarHintDe: 'Indirekte Frage mit „ob“',
    },
    {
      topicId: 'adjektivdeklination',
      sentenceWithGap: 'Wir suchen eine ____ Wohnung in der Nähe der U-Bahn.',
      options: ['ruhige', 'ruhigen', 'ruhiger', 'ruhiges'],
      correctAnswer: 'ruhige',
      explanationDe: '„eine Wohnung“ (feminin Akkusativ) → Adjektivendung -e (eine ruhige Wohnung).',
      explanationAr: 'مع أداة النكرة eine والاسم المؤنث في النصب نضيف النهاية -e للصفة.',
      grammarHintDe: 'Adjektivdeklination · Feminin',
    },
    {
      topicId: 'adjektivdeklination',
      sentenceWithGap: 'Im Sommer ist es in Köln oft ____ als in Hamburg.',
      options: ['wärmer', 'warm', 'am wärmsten', 'wärmste'],
      correctAnswer: 'wärmer',
      explanationDe: 'Vor „als“ steht der Komparativ; „warm“ bildet den Umlaut → wärmer.',
      explanationAr: 'قبل als نستخدم صيغة المقارنة، وصفة warm تأخذ Umlaut فتصبح wärmer.',
      grammarHintDe: 'Komparativ mit Umlaut',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Das Buch liegt schon seit gestern auf ____ Schreibtisch.',
      options: ['dem', 'den', 'der', 'das'],
      correctAnswer: 'dem',
      explanationDe: '„liegen“ beschreibt einen Ort (Wo?) → Wechselpräposition „auf“ + Dativ (dem).',
      explanationAr: 'الفعل liegen يدل على مكان ثابت (أين؟)، لذا نستخدم الداتيف dem بعد auf.',
      grammarHintDe: 'Wechselpräposition · Wo? (Dativ)',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Ich stelle die Lampe direkt neben ____ Sessel.',
      options: ['den', 'dem', 'der', 'des'],
      correctAnswer: 'den',
      explanationDe: '„stellen“ beschreibt eine Richtung (Wohin?) → Wechselpräposition „neben“ + Akkusativ (den).',
      explanationAr: 'الفعل stellen يدل على حركة واتجاه (إلى أين؟)، لذا نستخدم النصب den.',
      grammarHintDe: 'Wechselpräposition · Wohin? (Akkusativ)',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Als Kind ____ ich im Winter immer viel Ski gefahren.',
      options: ['bin', 'habe', 'war', 'hatte'],
      correctAnswer: 'bin',
      explanationDe: '„fahren“ (Ortswechsel) bildet das Perfekt mit „sein“ → ich bin gefahren.',
      explanationAr: 'الفعل fahren يدل على الانتقال، فيأخذ الفعل المساعد bin في الماضي التام.',
      grammarHintDe: 'Perfekt bei Bewegung',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Letztes Jahr ____ wir leider keine Zeit für Urlaub.',
      options: ['hatten', 'haben', 'waren', 'wurden'],
      correctAnswer: 'hatten',
      explanationDe: 'Für „haben“ verwendet man in der Vergangenheit fast immer das Präteritum → hatten.',
      explanationAr: 'في الماضي نستخدم عادة صيغة Präteritum مع الفعل haben فتصبح hatten.',
      grammarHintDe: 'Präteritum von „haben“',
    },
    {
      topicId: 'verben-konjugation',
      sentenceWithGap: 'Am Morgen muss ich ____ beeilen, damit ich den Bus erreiche.',
      options: ['mich', 'mir', 'sich', 'uns'],
      correctAnswer: 'mich',
      explanationDe: '„sich beeilen“ ist reflexiv im Akkusativ → ich beeile mich.',
      explanationAr: 'الفعل sich beeilen فعل انعكاسي مع Akkusativ، ومع ich نستخدم mich.',
      grammarHintDe: 'Reflexive Verben (Akkusativ)',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: 'Das neue Fahrrad gehört ____ jüngeren Bruder.',
      options: ['meinem', 'meinen', 'meiner', 'mein'],
      correctAnswer: 'meinem',
      explanationDe: 'Das Verb „gehören“ verlangt immer den Dativ; „der Bruder“ → meinem Bruder.',
      explanationAr: 'الفعل gehören يتطلب دائماً الداتيف، ومع المذكر تصبح meinem.',
      grammarHintDe: 'Dativ-Verben („gehören“)',
    },
    {
      topicId: 'artikel-genus',
      sentenceWithGap: 'In der Stadt gibt es viele ____ Museen und Parks.',
      options: ['interessante', 'interessanten', 'interessanter', 'interessantes'],
      correctAnswer: 'interessante',
      explanationDe: 'Nach „viele“ (ohne Artikel im Plural) endet das Adjektiv im Akkusativ auf -e.',
      explanationAr: 'بعد كلمة viele في الجمع بدون أداة تعريف تنتهي الصفة بـ -e.',
      grammarHintDe: 'Plural ohne Artikel',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: '____ ich in München ankomme, rufe ich dich sofort an.',
      options: ['Wenn', 'Als', 'Ob', 'Weil'],
      correctAnswer: 'Wenn',
      explanationDe: 'Für die Gegenwart oder Zukunft verwendet man „wenn“ (nicht „als“).',
      explanationAr: 'للمضارع أو المستقبل نستخدم wenn أما als فتُستخدم للحدث الماضي المفرد فقط.',
      grammarHintDe: 'Temporalsatz „wenn“ vs. „als“',
    },
  ],
  B1: [
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: '____ es den ganzen Tag stark regnete, machten wir eine Stadtführung.',
      options: ['Obwohl', 'Weil', 'Trotzdem', 'Deshalb'],
      correctAnswer: 'Obwohl',
      explanationDe: '„Obwohl“ drückt einen Gegensatz aus und schickt das Verb „regnete“ ans Satzende.',
      explanationAr: 'أداة الربط Obwohl تفيد التناقض (رغم أن) وتُرسل الفعل إلى نهاية الجملة.',
      grammarHintDe: 'Konzessiver Nebensatz „obwohl“',
    },
    {
      topicId: 'relativsaetze',
      sentenceWithGap: 'Das ist die Kollegin, mit ____ ich das neue Projekt plane.',
      options: ['der', 'die', 'dem', 'den'],
      correctAnswer: 'der',
      explanationDe: '„mit“ verlangt den Dativ; das Bezugswort „die Kollegin“ ist feminin → mit der.',
      explanationAr: 'حرف الجر mit يتطلب الداتيف، واسم الموصول للمؤنث في الداتيف هو der.',
      grammarHintDe: 'Relativsatz mit Präposition',
    },
    {
      topicId: 'relativsaetze',
      sentenceWithGap: 'Ich habe vergessen, dir die Unterlagen rechtzeitig ____.',
      options: ['zuzuschicken', 'zu zuschicken', 'zuschicken', 'zugeschickt'],
      correctAnswer: 'zuzuschicken',
      explanationDe: 'Bei trennbaren Verben steht „zu“ zwischen Präfix und Verb in einem Wort: zuzuschicken.',
      explanationAr: 'في الأفعال المنفصلة توضع zu بين البادئة والفعل في كلمة واحدة: zuzuschicken.',
      grammarHintDe: 'Infinitiv mit „zu“ (trennbar)',
    },
    {
      topicId: 'passiv',
      sentenceWithGap: 'Die Bewerbungsunterlagen ____ bis Freitag sorgfältig geprüft.',
      options: ['werden', 'wird', 'sind', 'haben'],
      correctAnswer: 'werden',
      explanationDe: 'Vorgangspassiv Präsens im Plural („die Unterlagen“) → werden + Partizip II.',
      explanationAr: 'المبني للمجهول في المضارع مع الجمع يتكون من werden + التصريف الثالث.',
      grammarHintDe: 'Vorgangspassiv Präsens',
    },
    {
      topicId: 'konjunktiv',
      sentenceWithGap: 'Wenn ich mehr Freizeit ____, würde ich ein Musikinstrument lernen.',
      options: ['hätte', 'habe', 'hatte', 'würde'],
      correctAnswer: 'hätte',
      explanationDe: 'Irrealer Bedingungssatz im Konjunktiv II: „haben“ → hätte.',
      explanationAr: 'في جملة الشرط غير الواقعية نستخدم صيغة Konjunktiv II من haben وهي hätte.',
      grammarHintDe: 'Konjunktiv II („hätte“)',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Viele Kursteilnehmer interessieren sich sehr ____ deutsche Geschichte.',
      options: ['für', 'über', 'an', 'mit'],
      correctAnswer: 'für',
      explanationDe: 'Feste Verbindung: sich interessieren für + Akkusativ.',
      explanationAr: 'الفعل sich interessieren يرتبط دائماً بحرف الجر für مع النصب.',
      grammarHintDe: 'Verben mit Präpositionen',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: 'Wegen ____ starken Verkehrs kam der Zug 20 Minuten zu spät.',
      options: ['des', 'dem', 'den', 'der'],
      correctAnswer: 'des',
      explanationDe: 'Die Präposition „wegen“ steht im Standarddeutschen mit Genitiv; „der Verkehr“ → des.',
      explanationAr: 'حرف الجر wegen يتطلب حالة المضاف إليه (Genitiv)، ومع المذكر يصبح des.',
      grammarHintDe: 'Genitiv nach „wegen“',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Nachdem wir gegessen ____, gingen wir gemeinsam ins Kino.',
      options: ['hatten', 'haben', 'waren', 'sind'],
      correctAnswer: 'hatten',
      explanationDe: 'Nach „nachdem“ + Präteritum im Hauptsatz steht Vorzeitigkeit im Plusquamperfekt → hatten.',
      explanationAr: 'بعد nachdem مع الماضي البسيط في الجملة الرئيسية نستخدم Plusquamperfekt (hatten).',
      grammarHintDe: 'Vorzeitigkeit · Plusquamperfekt',
    },
    {
      topicId: 'adjektivdeklination',
      sentenceWithGap: 'Nach einer langen Reise freuen wir uns auf ein ____ Abendessen.',
      options: ['warmes', 'warmen', 'warme', 'warmer'],
      correctAnswer: 'warmes',
      explanationDe: '„das Abendessen“ ist neutral im Akkusativ nach „ein“ → warmes.',
      explanationAr: 'كلمة Abendessen محايد في النصب بعد ein، فتأخذ الصفة النهاية -es.',
      grammarHintDe: 'Adjektivdeklination · Neutral',
    },
    {
      topicId: 'verben-konjugation',
      sentenceWithGap: 'Mein Arzt hat mir empfohlen, mehr Wasser zu ____.',
      options: ['trinken', 'getrunken', 'trank', 'trinkt'],
      correctAnswer: 'trinken',
      explanationDe: 'Nach „zu“ folgt immer der reine Infinitiv → zu trinken.',
      explanationAr: 'بعد zu يأتي الفعل دائماً في المصدر (Infinitiv).',
      grammarHintDe: 'Infinitivkonstruktion',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Ich nehme einen Regenschirm mit, ____ ich nicht nass werde.',
      options: ['damit', 'um', 'weil', 'obwohl'],
      correctAnswer: 'damit',
      explanationDe: '„damit“ leitet einen Finalsatz mit vollständigem Subjekt und Verb am Ende ein.',
      explanationAr: 'أداة الربط damit تعبّر عن الغاية (لكي) وتأتي بجملة كاملة بفاعل وفعل في النهاية.',
      grammarHintDe: 'Finalsatz mit „damit“',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Wir freuen uns schon sehr ____ die gemeinsame Abschlussfeier.',
      options: ['auf', 'über', 'für', 'an'],
      correctAnswer: 'auf',
      explanationDe: 'Bei zukünftigen Ereignissen nutzt man „sich freuen auf + Akkusativ“.',
      explanationAr: 'عندما يكون الحدث في المستقبل نستخدم sich freuen auf (وليس über).',
      grammarHintDe: 'sich freuen auf vs. über',
    },
  ],
  B2: [
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Man kann Energie sparen, ____ man ungenutzte Geräte komplett ausschaltet.',
      options: ['indem', 'sodass', 'obgleich', 'während'],
      correctAnswer: 'indem',
      explanationDe: '„indem“ beschreibt das Mittel bzw. die Art und Weise (Wie spart man Energie?).',
      explanationAr: 'أداة الربط indem توضح الوسيلة أو الطريقة (عن طريق / من خلال).',
      grammarHintDe: 'Modalsatz mit „indem“',
    },
    {
      topicId: 'konjunktiv',
      sentenceWithGap: 'Die Sprecherin betonte, die Reform ____ bereits ab Herbst wirksam.',
      options: ['werde', 'wird', 'wurde', 'worden'],
      correctAnswer: 'werde',
      explanationDe: 'In der indirekten Rede (Pressesprache) steht der Konjunktiv I → werde.',
      explanationAr: 'في الكلام المنقول والصحفي نستخدم صيغة Konjunktiv I للفعل werden وهي werde.',
      grammarHintDe: 'Konjunktiv I · Indirekte Rede',
    },
    {
      topicId: 'passiv',
      sentenceWithGap: 'Diese komplexe Frage lässt sich nicht in zwei Minuten ____.',
      options: ['klären', 'geklärt', 'zu klären', 'klärte'],
      correctAnswer: 'klären',
      explanationDe: 'Passiversatzform: „sich lassen + Infinitiv“ (= kann nicht geklärt werden).',
      explanationAr: 'بديل المبني للمجهول sich lassen يأتي دائماً مع الفعل في المصدر بدون zu.',
      grammarHintDe: 'Passiversatzform „sich lassen“',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Trotz ____ sorgfältigen Vorbereitung traten unerwartete Probleme auf.',
      options: ['einer', 'eine', 'einen', 'einem'],
      correctAnswer: 'einer',
      explanationDe: '„trotz“ verlangt den Genitiv; „die Vorbereitung“ (feminin) → trotz einer Vorbereitung.',
      explanationAr: 'حرف الجر trotz يتطلب حالة المضاف إليه Genitiv ومع المؤنث تصبح einer.',
      grammarHintDe: 'Nominalstil · Präposition „trotz“',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Der gestern ____ Bericht enthält wichtige Zahlen zum Arbeitsmarkt.',
      options: ['veröffentlichte', 'veröffentlichende', 'veröffentlichen', 'veröffentlicht'],
      correctAnswer: 'veröffentlichte',
      explanationDe: 'Passivische abgeschlossene Handlung als Attribut → Partizip II („veröffentlichte“).',
      explanationAr: 'التقرير قد نُشر بالفعل (مبني للمجهول ومنتهٍ)، لذا نستخدم Partizip II كصفة.',
      grammarHintDe: 'Partizipialattribut (Partizip II)',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Je früher man mit der Vorbereitung beginnt, ____ sicherer fühlt man sich.',
      options: ['desto', 'als', 'wie', 'sondern'],
      correctAnswer: 'desto',
      explanationDe: 'Zweiteiliger Konnektor für proportionale Steigerung: je + Komparativ …, desto + Komparativ.',
      explanationAr: 'التركيب المزدوج للمقارنة الطردية هو دائماً je ... desto (كلما ... كلما).',
      grammarHintDe: 'Zweiteiliger Konnektor „je … desto“',
    },
    {
      topicId: 'relativsaetze',
      sentenceWithGap: 'Alles, ____ wir in diesem Seminar gelernt haben, hilft im Beruf.',
      options: ['was', 'das', 'welches', 'wer'],
      correctAnswer: 'was',
      explanationDe: 'Nach Indefinitpronomen wie „alles“, „etwas“, „nichts“ steht das Relativpronomen „was“.',
      explanationAr: 'بعد كلمات مثل alles و etwas و nichts نستخدم اسم الموصول was دائماً.',
      grammarHintDe: 'Relativpronomen „was“ nach „alles“',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: 'Die neue Regelung hängt stark ____ den Ergebnissen der Studie ab.',
      options: ['von', 'an', 'über', 'mit'],
      correctAnswer: 'von',
      explanationDe: 'Feste Verb-Präposition-Verbindung: abhängen von + Dativ.',
      explanationAr: 'الفعل abhängen يرتبط دائماً بحرف الجر von مع حالة الداتيف.',
      grammarHintDe: 'Verb + Präposition „abhängen von“',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Der Vorstand hat endlich eine klare Entscheidung ____.',
      options: ['getroffen', 'gemacht', 'gestellt', 'genommen'],
      correctAnswer: 'getroffen',
      explanationDe: 'Festes Funktionsverbgefüge im Deutschen: „eine Entscheidung treffen“.',
      explanationAr: 'التعبير الاصطلاحي الصحيح في الألمانية هو eine Entscheidung treffen (يتخذ قراراً).',
      grammarHintDe: 'Funktionsverbgefüge',
    },
    {
      topicId: 'konjunktiv',
      sentenceWithGap: 'Ohne deine rechtzeitige Hilfe ____ wir den Termin kaum geschafft.',
      options: ['hätten', 'haben', 'wären', 'würden'],
      correctAnswer: 'hätten',
      explanationDe: 'Konjunktiv II der Vergangenheit mit „schaffen“ → hätten geschafft.',
      explanationAr: 'صيغة التمني والشرط في الماضي مع الفعل schaffen تُبنى بـ hätten + التصريف الثالث.',
      grammarHintDe: 'Konjunktiv II Vergangenheit',
    },
    {
      topicId: 'adjektivdeklination',
      sentenceWithGap: 'Wir bedanken uns für Ihr ____ Verständnis in dieser Angelegenheit.',
      options: ['großes', 'großen', 'große', 'großer'],
      correctAnswer: 'großes',
      explanationDe: '„das Verständnis“ (neutral Akkusativ nach Possessivartikel „Ihr“) → großes.',
      explanationAr: 'كلمة Verständnis محايد في النصب بعد Ihr، لذا تأخذ الصفة النهاية -es.',
      grammarHintDe: 'Adjektivendung nach Possessivartikel',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: 'Anlässlich ____ Firmenjubiläums findet am Freitag ein Festakt statt.',
      options: ['des', 'dem', 'den', 'der'],
      correctAnswer: 'des',
      explanationDe: 'Die Präposition „anlässlich“ verlangt den Genitiv; „das Jubiläum“ → des Jubiläums.',
      explanationAr: 'حرف الجر anlässlich يتطلب حالة Genitiv ومع المحايد تصبح des.',
      grammarHintDe: 'Genitivpräposition „anlässlich“',
    },
  ],
  C1: [
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Die weltweit stark ____ Nachfrage nach Fachkräften verändert den Arbeitsmarkt.',
      options: ['steigende', 'gestiegene', 'steigenden', 'zu steigende'],
      correctAnswer: 'steigende',
      explanationDe: 'Gleichzeitiger, aktiver Vorgang („die Nachfrage steigt“) → Partizip I: steigende.',
      explanationAr: 'الطلب في حالة ارتفاع مستمر الآن (مبني للمعلوم)، لذا نستخدم Partizip I (steigende).',
      grammarHintDe: 'Erweitertes Partizipialattribut (Partizip I)',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Die Kritik der Fachleute muss dringend ernst ____ werden.',
      options: ['genommen', 'gemacht', 'gestellt', 'gezogen'],
      correctAnswer: 'genommen',
      explanationDe: 'Feste Wendung: „etwas ernst nehmen“ → Passiv: ernst genommen werden.',
      explanationAr: 'التعبير الاصطلاحي الصحيح هو etwas ernst nehmen (يأخذ الأمر بجدية).',
      grammarHintDe: 'Funktionsverbgefüge im Passiv',
    },
    {
      topicId: 'konjunktiv',
      sentenceWithGap: 'Die Forscherin erklärte, man ____ die Langzeitfolgen noch nicht abschließend beurteilen.',
      options: ['könne', 'kann', 'konnte', 'gekonnt'],
      correctAnswer: 'könne',
      explanationDe: 'Indirekte Rede im akademischen Kontext: Konjunktiv I von „können“ → könne.',
      explanationAr: 'في الكلام المنقول الأكاديمي نستخدم Konjunktiv I من können فتصبح könne.',
      grammarHintDe: 'Konjunktiv I · Modalverb',
    },
    {
      topicId: 'passiv',
      sentenceWithGap: 'Die noch zu ____ Daten werden erst nach der Freigabe publiziert.',
      options: ['prüfenden', 'geprüften', 'prüfende', 'prüfen'],
      correctAnswer: 'prüfenden',
      explanationDe: 'Gerundiv („zu + Partizip I“): drückt aus, was geprüft werden muss/kann → die zu prüfenden Daten.',
      explanationAr: 'تركيب Gerundiv (zu + Partizip I) يعبّر عن وجوب أو إمكانية الفعل في المبني للمجهول.',
      grammarHintDe: 'Gerundiv (zu + Partizip I)',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: '____ die Energiepreise sanken, blieben die Produktionskosten hoch.',
      options: ['Obgleich', 'Sofern', 'Zumal', 'Indes'],
      correctAnswer: 'Obgleich',
      explanationDe: '„Obgleich“ ist eine gehobene konzessive Konjunktion (= obwohl) mit Verbendstellung.',
      explanationAr: 'أداة الربط Obgleich مرادف راقٍ لـ obwohl وتعبّر عن التناقض.',
      grammarHintDe: 'Gehobene Konjunktion „obgleich“',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Der Antrag wird bewilligt, ____ alle Nachweise fristgerecht vorliegen.',
      options: ['sofern', 'obwohl', 'zumal', 'während'],
      correctAnswer: 'sofern',
      explanationDe: '„sofern“ leitet eine gehobene Bedingung (= falls / unter der Bedingung, dass) ein.',
      explanationAr: 'أداة الربط sofern تفيد الشرط الرسمي (بشرط أن / في حال).',
      grammarHintDe: 'Konditionalsatz „sofern“',
    },
    {
      topicId: 'stilistik-nuancen',
      sentenceWithGap: 'Das Projekt hat sich ____ als wirtschaftlich tragfähig erwiesen.',
      options: ['durchaus', 'kaum noch', 'zwar nicht', 'weder'],
      correctAnswer: 'durchaus',
      explanationDe: 'Die Gradpartikel „durchaus“ verstärkt differenziert eine positive Einschätzung (= durchaus / wirklich).',
      explanationAr: 'الأداة durchaus تؤكد الحكم الإيجابي بأسلوب علمي وأكاديمي متزن.',
      grammarHintDe: 'Stilistik & Gradpartikeln',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: '____ der neuen Richtlinie gelten strengere Datenschutzvorgaben.',
      options: ['Gemäß', 'Trotz', 'Anstelle', 'Mangels'],
      correctAnswer: 'Gemäß',
      explanationDe: '„gemäß“ (= entsprechend / laut) steht im gehobenen Stil mit Dativ oder Genitiv.',
      explanationAr: 'حرف الجر Gemäß يعني (وفقاً لـ / طبقاً لـ) ويُستخدم في النصوص القانونية والرسمية.',
      grammarHintDe: 'Gehobene Präpositionen',
    },
    {
      topicId: 'relativsaetze',
      sentenceWithGap: 'Die Studie, ____ Ergebnisse gestern vorgestellt wurden, sorgt für Diskussionen.',
      options: ['deren', 'dessen', 'der', 'die'],
      correctAnswer: 'deren',
      explanationDe: 'Genitiv-Relativpronomen für feminin Singular („die Studie“) → deren Ergebnisse.',
      explanationAr: 'اسم الموصول في حالة المضاف إليه للمفرد المؤنث (die Studie) هو deren.',
      grammarHintDe: 'Relativpronomen im Genitiv',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Bis zum Jahr 2030 ____ zahlreiche Prozesse vollständig automatisiert worden sein.',
      options: ['werden', 'haben', 'sind', 'wurden'],
      correctAnswer: 'werden',
      explanationDe: 'Futur II Passiv für abgeschlossene Zukunft: werden + Partizip II + worden sein.',
      explanationAr: 'زمن المستقبل التام المبني للمجهول (Futur II Passiv) يُبنى بـ werden ... worden sein.',
      grammarHintDe: 'Futur II im Passiv',
    },
    {
      topicId: 'faelle-kasus',
      sentenceWithGap: '____ ausreichender Beweise wurde das Verfahren eingestellt.',
      options: ['Mangels', 'Mithilfe', 'Zwecks', 'Infolge'],
      correctAnswer: 'Mangels',
      explanationDe: '„mangels + Genitiv“ bedeutet „weil etwas fehlt / aus Mangel an“.',
      explanationAr: 'حرف الجر Mangels يعني (بسبب نقص / لعدم توفر) ويأتي مع Genitiv.',
      grammarHintDe: 'Genitivpräposition „mangels“',
    },
    {
      topicId: 'stilistik-nuancen',
      sentenceWithGap: 'Es gilt ____ zu prüfen, welche Maßnahmen langfristig wirken.',
      options: ['nunmehr', 'irgendwo', 'etwaig', 'hingegen'],
      correctAnswer: 'nunmehr',
      explanationDe: '„nunmehr“ (= jetzt endlich / ab diesem Zeitpunkt) gehört zur gehobenen Schriftsprache.',
      explanationAr: 'الظرف nunmehr يُستخدم في اللغة المكتوبة الراقية بمعنى (الآن / منذ هذه اللحظة).',
      grammarHintDe: 'Gehobene Temporaladverbien',
    },
  ],
  C2: [
    {
      topicId: 'stilistik-nuancen',
      sentenceWithGap: 'Die These mag auf den ersten Blick überzeugend wirken, hält einer Prüfung ____ nicht stand.',
      options: ['indessen', 'deshalb', 'zumal', 'folglich'],
      correctAnswer: 'indessen',
      explanationDe: 'Das Konjunktionaladverb „indessen“ markiert einen eleganten, schriftsprachlichen Gegensatz (= jedoch).',
      explanationAr: 'الأداة indessen تُستخدم في الأسلوب الأكاديمي الرفيع للتعبير عن الاستدراك (إلا أن / ومع ذلك).',
      grammarHintDe: 'Schriftsprachliche Adversativadverbien',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Das Gutachten zieht die bisherigen Annahmen grundsätzlich in ____.',
      options: ['Zweifel', 'Fragezeichen', 'Anspruch', 'Betracht'],
      correctAnswer: 'Zweifel',
      explanationDe: 'Gehobenes Funktionsverbgefüge: „etwas in Zweifel ziehen“ (= bezweifeln).',
      explanationAr: 'التعبير الاصطلاحي الراقي etwas in Zweifel ziehen يعني (يشكك في صحة أمر ما).',
      grammarHintDe: 'Funktionsverbgefüge C2',
    },
    {
      topicId: 'konjunktiv',
      sentenceWithGap: 'Es hat den Anschein, als ____ die Kommission den Vorschlag stillschweigend verworfen.',
      options: ['habe', 'hat', 'hatte', 'hätte gehabt'],
      correctAnswer: 'habe',
      explanationDe: 'Irrealer Vergleich ohne „ob“: nach „als“ steht das finite Verb im Konjunktiv direkt an Position 1.',
      explanationAr: 'في جملة التشبيه غير الواقعي بـ als بدون ob يأتي الفعل المصرف في Konjunktiv مباشرة بعدها.',
      grammarHintDe: 'Verkürzter Vergleichssatz mit „als“',
    },
    {
      topicId: 'nebensaetze-konnektoren',
      sentenceWithGap: 'Die Reform stößt auf Widerstand, ____ ihre Finanzierung bislang ungeklärt ist.',
      options: ['zumal', 'obschon', 'wiewohl', 'gleichwohl'],
      correctAnswer: 'zumal',
      explanationDe: '„zumal“ (= besonders weil) verstärkt einen bereits angedeuteten Grund.',
      explanationAr: 'أداة الربط zumal تعني (لا سيما وأن) وتضيف سبباً قوياً داعماً.',
      grammarHintDe: 'Verstärkender Kausalsatz „zumal“',
    },
    {
      topicId: 'passiv',
      sentenceWithGap: 'Der vorliegende Entwurf bedarf einer grundlegenden ____.',
      options: ['Überarbeitung', 'überarbeiten', 'überarbeitet', 'Überarbeitens'],
      correctAnswer: 'Überarbeitung',
      explanationDe: 'Das gehobene Verb „bedürfen“ regiert den Genitiv (einer Überarbeitung) als Passiversatz.',
      explanationAr: 'الفعل الرسمي bedürfen يتطلب حالة Genitiv ويُستخدم كبديل للمبني للمجهول (يحتاج إلى مراجعة).',
      grammarHintDe: 'Passiversatz mit „bedürfen + Genitiv“',
    },
    {
      topicId: 'praepositionen',
      sentenceWithGap: '____ seiner langjährigen Erfahrung lehnte er das Mandat überraschend ab.',
      options: ['Ungeachtet', 'Vermöge', 'Zugunsten', 'Anhand'],
      correctAnswer: 'Ungeachtet',
      explanationDe: '„ungeachtet + Genitiv“ bedeutet „ohne Rücksicht auf / trotz“ auf C2-Niveau.',
      explanationAr: 'حرف الجر Ungeachtet يعني (بغض النظر عن / على الرغم من) ويأتي مع Genitiv.',
      grammarHintDe: 'Konzessive Genitivpräposition',
    },
    {
      topicId: 'relativsaetze',
      sentenceWithGap: 'Der Autor, ____ Werk mehrere Generationen prägte, blieb zeitlebens bescheiden.',
      options: ['dessen', 'deren', 'dem', 'den'],
      correctAnswer: 'dessen',
      explanationDe: 'Genitiv-Relativpronomen für maskulin Singular („der Autor“) → dessen Werk.',
      explanationAr: 'اسم الموصول في حالة المضاف إليه للمفرد المذكر هو dessen.',
      grammarHintDe: 'Genitiv-Relativpronomen maskulin',
    },
    {
      topicId: 'stilistik-nuancen',
      sentenceWithGap: '____ die Bedenken berechtigt sind, lässt sich der Kurswechsel nicht mehr aufhalten.',
      options: ['Wiewohl', 'Insofern', 'Demnach', 'Mithin'],
      correctAnswer: 'Wiewohl',
      explanationDe: '„Wiewohl“ ist eine literarisch-akademische Konjunktion (= obwohl / wenngleich).',
      explanationAr: 'أداة الربط Wiewohl صيغة أدبية وأكاديمية راقية تعني (على الرغم من أن).',
      grammarHintDe: 'Akademische Konzessivkonjunktion',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Mit dem Urteil wird ein seit Jahrzehnten ____ Rechtsstreit beigelegt.',
      options: ['schwelender', 'geschwelter', 'schwelenden', 'zu schwelender'],
      correctAnswer: 'schwelender',
      explanationDe: 'Ein noch andauernder Vorgang nach unbestimmtem Artikel maskulin → Partizip I: schwelender.',
      explanationAr: 'النزاع لا يزال قائماً ومستمراً، لذا نستخدم Partizip I مع نهاية المذكر النكرة (-er).',
      grammarHintDe: 'Partizip I als Attribut',
    },
    {
      topicId: 'zeiten',
      sentenceWithGap: 'Hätte man die Warnungen beachtet, ____ die Krise womöglich abwendbar gewesen.',
      options: ['wäre', 'sei', 'würde', 'hatte'],
      correctAnswer: 'wäre',
      explanationDe: 'Uneingeleiteter irrealer Bedingungssatz + Konjunktiv II Vergangenheit von „sein“ → wäre gewesen.',
      explanationAr: 'في جملة الشرط بدون wenn مع الفعل sein في الماضي غير الواقعي نستخدم wäre.',
      grammarHintDe: 'Uneingeleiteter Konditionalsatz',
    },
    {
      topicId: 'stilistik-nuancen',
      sentenceWithGap: 'Die Daten belegen den Trend eindeutig; ____ besteht dringender Handlungsbedarf.',
      options: ['mithin', 'obgleich', 'indem', 'sofern'],
      correctAnswer: 'mithin',
      explanationDe: '„mithin“ ist ein gehobenes Konsekutivadverb (= folglich / demzufolge) mit Inversion.',
      explanationAr: 'الظرف mithin يعني (وبناءً عليه / ومن ثمّ) في الكتابة العلمية والرسمية.',
      grammarHintDe: 'Konsekutivadverb „mithin“',
    },
    {
      topicId: 'nominalisierung-partizipien',
      sentenceWithGap: 'Die neue Verordnung tritt mit ____ Wirkung zum Monatsende in Kraft.',
      options: ['sofortiger', 'sofortigen', 'sofortige', 'sofortiges'],
      correctAnswer: 'sofortiger',
      explanationDe: 'Nach „mit“ (Dativ) + feminin Singular ohne Artikel („Wirkung“) → sofortiger.',
      explanationAr: 'بعد mit (داتيف) مع اسم مؤنث بدون أداة تعريف تأخذ الصفة النهاية -er.',
      grammarHintDe: 'Starke Adjektivdeklination · Dativ',
    },
  ],
};

export function generateLocalGrammarExercise(params: {
  level: LiveCefrLevel;
  topicId: string;
  excludeTheme?: string;
  itemCount?: number;
}): LiveGrammarPayload {
  const topics = getGrammarTopicsForLevel(params.level);
  const chosenTopic = topics.find((t) => t.id === params.topicId) ?? topics[0];
  const levelPool = GRAMMAR_BANK[params.level] ?? GRAMMAR_BANK.B1;

  // Prioritize items matching selected topic, then fill with shuffled remaining items from the same level
  const matching =
    chosenTopic.id === 'gemischt'
      ? []
      : shuffleArray(levelPool.filter((item) => item.topicId === chosenTopic.id));
  const rest = shuffleArray(levelPool.filter((item) => !matching.includes(item)));
  const desiredCount = Math.min(levelPool.length, Math.max(10, Math.min(12, params.itemCount ?? 12)));
  const selected = [...matching, ...rest].slice(0, desiredCount);

  const items: LiveGrammarItem[] = selected.map((raw, idx) => ({
    id: `loc-${params.level}-${idx + 1}-${Math.floor(Math.random() * 10000)}`,
    number: idx + 1,
    sentenceWithGap: raw.sentenceWithGap,
    options: shuffleArray(raw.options) as [string, string, string, string],
    correctAnswer: raw.correctAnswer,
    explanationDe: raw.explanationDe,
    explanationAr: raw.explanationAr,
    grammarHintDe: raw.grammarHintDe,
  }));

  const themes = ['Alltag & Beruf', 'Gesundheit & Reisen', 'Studium & Gesellschaft'];
  const theme = pickVariant(
    themes.map((t) => ({ theme: t })),
    params.excludeTheme
  ).theme;

  return {
    level: params.level,
    topicId: chosenTopic.id,
    topicLabel: chosenTopic.labelDe,
    title: `${chosenTopic.labelDe} (${params.level})`,
    introDe: `Löse die ${items.length} neu gemischten ${params.level}-Aufgaben mit direkter Korrektur.`,
    introAr: `أكمل الجمل التالية لمستوى ${params.level} مع التصحيح الفوري والشرح بالعربية والألمانية.`,
    items,
    meta: {
      seed: createAntiRepeatSeed(),
      theme,
      generatedAt: new Date().toISOString(),
      model: 'gogermany-local-engine',
    },
  };
}

/* ============================================================================
 * 2. COMPACT EXAM GENERATOR (TELC / GOETHE / ÖSD · A1–C2 · ALL 5 SKILLS)
 * ============================================================================ */

interface LesenVariant {
  theme: string;
  partTitleDe: string;
  instructionsDe: string;
  instructionsAr: string;
  referenceList?: { key: string; text: string }[];
  texts: { id: string; label: string; title: string; body: string }[];
  questions: LiveExamQuestion[];
}

const LESEN_VARIANTS: Record<LiveLesenPart, readonly LesenVariant[]> = {
  teil1: [
    {
      theme: 'Gesundheit & Alltag',
      partTitleDe: 'Lesen · Teil 1 (Globalverstehen)',
      instructionsDe: 'Lies die kurzen Sachtexte und ordne jedem Text die passende Überschrift zu.',
      instructionsAr: 'اقرأ النصوص القصيرة واختر العنوان الأنسب لكل نص.',
      referenceList: [
        { key: 'a', text: 'Kurze Spaziergänge stärken die Konzentration am Arbeitsplatz' },
        { key: 'b', text: 'Warum regelmäßiger Schlaf für das Gedächtnis entscheidend ist' },
        { key: 'c', text: 'Mehr Gemüse in deutschen Betriebskantinen gefragt' },
        { key: 'd', text: 'Neue Fitness-App speziell für Profisportler' },
        { key: 'e', text: 'Kostenlose Zahnvorsorge an Grundschulen geplant' },
      ],
      texts: [
        {
          id: 't1',
          label: 'Text 1',
          title: 'Bewegung in der Mittagspause',
          body: 'Eine aktuelle Umfrage unter Büroangestellten zeigt: Bereits 15 Minuten schnelles Gehen an der frischen Luft reichen aus, um am Nachmittag deutlich aufmerksamer und entspannter zu arbeiten.',
        },
        {
          id: 't2',
          label: 'Text 2',
          title: 'Erholung in der Nacht',
          body: 'Schlafforscher betonen, dass unser Gehirn nachts neue Vokabeln und Fachwissen dauerhaft abspeichert. Wer dauerhaft weniger als sechs Stunden schläft, vergisst Gelerntes deutlich schneller.',
        },
        {
          id: 't3',
          label: 'Text 3',
          title: 'Trend beim Mittagessen im Betrieb',
          body: 'Immer mehr Unternehmen stellen ihre Speisepläne um: Vegetarische Gerichte, frische Salate und saisonale Suppen stehen mittlerweile häufiger auf der Karte als klassische Fleischgerichte.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          targetTextLabel: 'Text 1',
          prompt: 'Welche Überschrift passt am besten zu Text 1?',
          options: [
            { key: 'a', label: 'Kurze Spaziergänge stärken die Konzentration am Arbeitsplatz' },
            { key: 'b', label: 'Warum regelmäßiger Schlaf für das Gedächtnis entscheidend ist' },
            { key: 'd', label: 'Neue Fitness-App speziell für Profisportler' },
          ],
          correctKey: 'a',
          explanationDe: 'Text 1 beschreibt, wie 15 Minuten Gehen in der Mittagspause die Konzentration steigern.',
          explanationAr: 'النص 1 يتحدث عن أن المشي 15 دقيقة في الاستراحة يزيد التركيز في العمل.',
        },
        {
          id: 'q2',
          number: 2,
          targetTextLabel: 'Text 2',
          prompt: 'Welche Überschrift passt am besten zu Text 2?',
          options: [
            { key: 'b', label: 'Warum regelmäßiger Schlaf für das Gedächtnis entscheidend ist' },
            { key: 'c', label: 'Mehr Gemüse in deutschen Betriebskantinen gefragt' },
            { key: 'e', label: 'Kostenlose Zahnvorsorge an Grundschulen geplant' },
          ],
          correctKey: 'b',
          explanationDe: 'Text 2 erklärt die Bedeutung von ausreichendem Schlaf für das Abspeichern von Wissen.',
          explanationAr: 'النص 2 يوضح أهمية النوم الكافي لتثبيت المعلومات في الذاكرة.',
        },
        {
          id: 'q3',
          number: 3,
          targetTextLabel: 'Text 3',
          prompt: 'Welche Überschrift passt am besten zu Text 3?',
          options: [
            { key: 'c', label: 'Mehr Gemüse in deutschen Betriebskantinen gefragt' },
            { key: 'a', label: 'Kurze Spaziergänge stärken die Konzentration am Arbeitsplatz' },
            { key: 'd', label: 'Neue Fitness-App speziell für Profisportler' },
          ],
          correctKey: 'c',
          explanationDe: 'Text 3 behandelt das wachsende vegetarische und frische Angebot in Kantinen.',
          explanationAr: 'النص 3 يتناول زيادة الطلب على الوجبات النباتية والخضروات في مطاعم الشركات.',
        },
      ],
    },
    {
      theme: 'Arbeit & Digitalisierung',
      partTitleDe: 'Lesen · Teil 1 (Globalverstehen)',
      instructionsDe: 'Lies die kurzen Sachtexte und wähle die jeweils passende Überschrift.',
      instructionsAr: 'اقرأ النصوص القصيرة ثم اختر العنوان المناسب لكل نص.',
      referenceList: [
        { key: 'a', text: 'Flexible Arbeitszeiten erhöhen die Zufriedenheit im Team' },
        { key: 'b', text: 'Handwerksbetriebe suchen verstärkt nach Auszubildenden' },
        { key: 'c', text: 'Digitale Lernplattformen ergänzen den Präsenzunterricht' },
        { key: 'd', text: 'Neue Steuerregeln für internationale Fluggesellschaften' },
      ],
      texts: [
        {
          id: 't1',
          label: 'Text 1',
          title: 'Gleitzeit im Büroalltag',
          body: 'Wenn Mitarbeitende selbst entscheiden können, ob sie um sieben oder um neun Uhr beginnen, sinkt der Stress am Morgen spürbar. Viele Betriebe melden dadurch weniger Krankheitstage.',
        },
        {
          id: 't2',
          label: 'Text 2',
          title: 'Nachwuchs im Handwerk',
          body: 'Ob Elektrotechnik, Sanitär oder Holzbau: Tausende Ausbildungsplätze bleiben derzeit unbesetzt. Betriebe bieten deshalb höhere Vergütungen und feste Übernahmegarantien an.',
        },
        {
          id: 't3',
          label: 'Text 3',
          title: 'Blended Learning in Sprachschulen',
          body: 'Interaktive Apps ersetzen zwar nicht das persönliche Gespräch im Kursraum, helfen Lernenden jedoch dabei, Grammatik und Wortschatz täglich flexibel zu wiederholen.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          targetTextLabel: 'Text 1',
          prompt: 'Welche Überschrift passt am besten zu Text 1?',
          options: [
            { key: 'a', label: 'Flexible Arbeitszeiten erhöhen die Zufriedenheit im Team' },
            { key: 'b', label: 'Handwerksbetriebe suchen verstärkt nach Auszubildenden' },
            { key: 'd', label: 'Neue Steuerregeln für internationale Fluggesellschaften' },
          ],
          correctKey: 'a',
          explanationDe: 'Text 1 schildert die positiven Folgen flexibler Arbeitszeiten (Gleitzeit).',
          explanationAr: 'النص 1 يشرح الفوائد الإيجابية لأوقات العمل المرنة.',
        },
        {
          id: 'q2',
          number: 2,
          targetTextLabel: 'Text 2',
          prompt: 'Welche Überschrift passt am besten zu Text 2?',
          options: [
            { key: 'b', label: 'Handwerksbetriebe suchen verstärkt nach Auszubildenden' },
            { key: 'c', label: 'Digitale Lernplattformen ergänzen den Präsenzunterricht' },
            { key: 'a', label: 'Flexible Arbeitszeiten erhöhen die Zufriedenheit im Team' },
          ],
          correctKey: 'b',
          explanationDe: 'Text 2 beschreibt den großen Bedarf an Auszubildenden im Handwerk.',
          explanationAr: 'النص 2 يتحدث عن حاجة شركات الحرف اليدوية إلى متدربين جدد.',
        },
        {
          id: 'q3',
          number: 3,
          targetTextLabel: 'Text 3',
          prompt: 'Welche Überschrift passt am besten zu Text 3?',
          options: [
            { key: 'c', label: 'Digitale Lernplattformen ergänzen den Präsenzunterricht' },
            { key: 'd', label: 'Neue Steuerregeln für internationale Fluggesellschaften' },
            { key: 'b', label: 'Handwerksbetriebe suchen verstärkt nach Auszubildenden' },
          ],
          correctKey: 'c',
          explanationDe: 'Text 3 betont die Kombination aus Kursraum und digitalen Lernplattformen.',
          explanationAr: 'النص 3 يبرز دور المنصات الرقمية كمكمّل للدروس الحضورية.',
        },
      ],
    },
  ],
  teil2: [
    {
      theme: 'Umwelt & Stadtverkehr',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen)',
      instructionsDe: 'Lies den Zeitungsartikel aufmerksam und wähle die jeweils richtige Antwort (a, b oder c).',
      instructionsAr: 'اقرأ المقال الصحفي بعناية واختر الإجابة الصحيحة لكل سؤال.',
      texts: [
        {
          id: 'art1',
          label: 'Artikel',
          title: 'Autofreie Innenstädte: Chance oder Belastung?',
          body: 'In immer mehr europäischen Großstädten werden historische Zentren für den privaten Autoverkehr gesperrt. Befürworter weisen darauf hin, dass Luftqualität und Lebensqualität in den betroffenen Vierteln spürbar steigen und Cafés sowie kleinere Geschäfte mehr Laufkundschaft anziehen. Kritiker hingegen befürchten längere Lieferwege für Handwerker und fordern zunächst einen deutlich dichteren Takt bei Bussen und Straßenbahnen. In Städten wie Freiburg oder Wien zeigt sich jedoch: Wo zuverlässiger Nahverkehr und sichere Radwege parallel ausgebaut werden, sinkt der Widerstand nach wenigen Monaten erheblich.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Welchen Vorteil nennen Befürworter autofreier Innenstädte?',
          options: [
            { key: 'a', label: 'Bessere Luft und mehr Besucher für kleine Läden und Cafés.' },
            { key: 'b', label: 'Niedrigere Mieten für alle Wohnungen im Zentrum.' },
            { key: 'c', label: 'Schnellere Parkplatzsuche für Pendler.' },
          ],
          correctKey: 'a',
          explanationDe: 'Im Text steht, dass Luft- und Lebensqualität steigen und Cafés sowie kleine Geschäfte mehr Laufkundschaft erhalten.',
          explanationAr: 'يذكر النص تحسن جودة الهواء وزيادة الزبائن للمقاهي والمتاجر الصغيرة.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Was fordern Kritiker vor einer Sperrung des Zentrums?',
          options: [
            { key: 'a', label: 'Den Bau zusätzlicher Autobahnen rund um den Stadtkern.' },
            { key: 'b', label: 'Häufigere Verbindungen bei Bussen und Straßenbahnen.' },
            { key: 'c', label: 'Ein generelles Verbot von Fahrrädern in Fußgängerzonen.' },
          ],
          correctKey: 'b',
          explanationDe: 'Kritiker fordern zunächst einen deutlich dichteren Takt im öffentlichen Nahverkehr.',
          explanationAr: 'يطالب المنتقدون أولاً بزيادة وتيرة الحافلات والترام بشكل ملحوظ.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Welche Erfahrung haben Städte wie Freiburg und Wien gemacht?',
          options: [
            { key: 'a', label: 'Die Skepsis nimmt ab, wenn Nahverkehr und Radwege mitwachsen.' },
            { key: 'b', label: 'Die Innenstädte mussten nach wenigen Monaten wieder geöffnet werden.' },
            { key: 'c', label: 'Nur Touristen profitieren von den neuen Maßnahmen.' },
          ],
          correctKey: 'a',
          explanationDe: 'Der letzte Satz zeigt, dass der Widerstand bei gutem Nahverkehr und Radwegen rasch abnimmt.',
          explanationAr: 'تُظهر الجملة الأخيرة أن الاعتراضات تتراجع سريعاً عند تطوير النقل العام ومسارات الدراجات.',
        },
      ],
    },
    {
      theme: 'Bildung & Mehrsprachigkeit',
      partTitleDe: 'Lesen · Teil 2 (Detailverstehen)',
      instructionsDe: 'Lies den Fachartikel und entscheide für jede Aufgabe, welche Lösung zutrifft.',
      instructionsAr: 'اقرأ المقال بعناية وحدد الإجابة الصحيحة لكل سؤال.',
      texts: [
        {
          id: 'art1',
          label: 'Artikel',
          title: 'Warum aktives Sprechen schneller zum Ziel führt als bloßes Auswendiglernen',
          body: 'Viele Sprachlernende verbringen Monate mit Vokabellisten und Grammatiktabellen, zögern jedoch im Alltag, den ersten Satz laut auszusprechen. Sprachdidaktiker erklären dieses Phänomen mit der Angst vor Fehlern. Studien belegen allerdings, dass Lernende, die schon früh kurze Dialoge führen und neue Ausdrücke in eigenen Sätzen anwenden, sich Wörter bis zu dreimal besser merken. Entscheidend ist dabei nicht Perfektion, sondern regelmäßige Praxis in realistischen Situationen — etwa beim Einkaufen, im Bewerbungsgespräch oder in Tandems.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Warum sprechen viele Lernende trotz guter Vorbereitung im Alltag nur zögerlich?',
          options: [
            { key: 'a', label: 'Weil sie Angst haben, Fehler zu machen.' },
            { key: 'b', label: 'Weil es zu wenige Grammatikbücher gibt.' },
            { key: 'c', label: 'Weil sie im Unterricht keine Vokabeln lernen.' },
          ],
          correctKey: 'a',
          explanationDe: 'Sprachdidaktiker führen das Zögern direkt auf die Angst vor Fehlern zurück.',
          explanationAr: 'يعزو خبراء اللغات التردد في الكلام إلى الخوف من ارتكاب الأخطاء.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Was zeigen Studien zum frühen aktiven Anwenden der Sprache?',
          options: [
            { key: 'a', label: 'Man behält neuen Wortschatz deutlich nachhaltiger.' },
            { key: 'b', label: 'Man braucht überhaupt keine Grammatik mehr zu lernen.' },
            { key: 'c', label: 'Es funktioniert nur bei Kindern unter zehn Jahren.' },
          ],
          correctKey: 'a',
          explanationDe: 'Wer neue Ausdrücke aktiv in eigenen Sätzen nutzt, merkt sich Wörter bis zu dreimal besser.',
          explanationAr: 'تثبت الدراسات أن توظيف الكلمات في جمل وحوارات يرسّخها ثلاث مرات أفضل.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Worauf kommt es laut Artikel beim Sprachenlernen besonders an?',
          options: [
            { key: 'a', label: 'Auf fehlerfreie Sätze ab dem ersten Tag.' },
            { key: 'b', label: 'Auf regelmäßige Anwendung in alltagsnahen Situationen.' },
            { key: 'c', label: 'Auf möglichst lange theoretische Vorträge.' },
          ],
          correctKey: 'b',
          explanationDe: 'Nicht Perfektion, sondern regelmäßige Praxis in realistischen Situationen ist entscheidend.',
          explanationAr: 'المهم ليس الكمال التام بل الممارسة المنتظمة في مواقف واقعية.',
        },
      ],
    },
  ],
  teil3: [
    {
      theme: 'Wohnen, Kurse & Service',
      partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen)',
      instructionsDe: 'Lies die Anzeigen (A–D) und ordne jeder Situation die passende Anzeige zu (oder „x“, wenn keine passt).',
      instructionsAr: 'اقرأ الإعلانات (A–D) واختر الإعلان المناسب لكل موقف (أو x إذا لم يناسب أي إعلان).',
      texts: [
        {
          id: 'a1',
          label: 'Anzeige A',
          title: 'Abendkurs Deutsch im Beruf (B2/C1)',
          body: 'Jeden Dienstag & Donnerstag, 18:30–20:30 Uhr. Schwerpunkt: Geschäftsbriefe, Telefonate und Präsentationen. Kleingruppen bis 10 Personen.',
        },
        {
          id: 'a2',
          label: 'Anzeige B',
          title: 'WG-Zimmer nahe Hauptbahnhof',
          body: 'Helles 16-m²-Zimmer ab 1. Mai an ruhige Studentin oder Auszubildende zu vermieten. 420 € warm inkl. WLAN. Keine Haustiere.',
        },
        {
          id: 'a3',
          label: 'Anzeige C',
          title: 'Fahrrad-Selbsthilfewerkstatt am Samstag',
          body: 'Bremsen einstellen, Schlauch wechseln, Licht prüfen — Werkzeug stellen wir kostenlos bereit! Jeden Samstag 10–15 Uhr im Bürgerhaus.',
        },
        {
          id: 'a4',
          label: 'Anzeige D',
          title: 'Kostenlose Bewerbungsberatung für Fachkräfte',
          body: 'Wir prüfen Lebenslauf und Anschreiben und trainieren typische Interviewfragen. Terminvereinbarung per E-Mail beim Karriere-Zentrum.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Karim arbeitet tagsüber und möchte abends sein Geschäftsdeutsch verbessern.',
          options: [
            { key: 'a', label: 'Anzeige A – Abendkurs Deutsch im Beruf' },
            { key: 'd', label: 'Anzeige D – Bewerbungsberatung' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'a',
          explanationDe: 'Anzeige A bietet abends (18:30–20:30 Uhr) gezielt Deutsch im Beruf an.',
          explanationAr: 'الإعلان A يقدم دورة مسائية مخصصة للألمانية المهنية.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Salma möchte vor ihrem Vorstellungsgespräch ihren Lebenslauf professionell prüfen lassen.',
          options: [
            { key: 'd', label: 'Anzeige D – Bewerbungsberatung' },
            { key: 'a', label: 'Anzeige A – Abendkurs Deutsch im Beruf' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'd',
          explanationDe: 'Anzeige D bietet eine kostenlose Prüfung von Lebenslauf, Anschreiben und Interviewtraining.',
          explanationAr: 'الإعلان D يوفر مراجعة مجانية للسيرة الذاتية والتدريب على المقابلة.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Tarik sucht eine Wohnung für sich und seinen großen Hund ab nächstem Monat.',
          options: [
            { key: 'b', label: 'Anzeige B – WG-Zimmer nahe Hauptbahnhof' },
            { key: 'c', label: 'Anzeige C – Fahrradwerkstatt' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'x',
          explanationDe: 'In Anzeige B sind Haustiere ausdrücklich ausgeschlossen („Keine Haustiere“), daher passt keine Anzeige.',
          explanationAr: 'الإعلان B يمنع الحيوانات الأليفة صراحةً، لذا لا يوجد إعلان مناسب (x).',
        },
      ],
    },
    {
      theme: 'Freizeit, Gesundheit & Mobilität',
      partTitleDe: 'Lesen · Teil 3 (Selektives Verstehen)',
      instructionsDe: 'Ordne jede Alltagssituation der passenden Anzeige zu (oder „x“).',
      instructionsAr: 'طابق كل موقف مع الإعلان المناسب له أو اختر x.',
      texts: [
        {
          id: 'a1',
          label: 'Anzeige A',
          title: 'Schwimmkurs für erwachsene Anfänger',
          body: 'Montags und mittwochs um 19 Uhr im Stadtbad Süd. Kleine Gruppen mit zertifizierten Trainern.',
        },
        {
          id: 'a2',
          label: 'Anzeige B',
          title: 'Sprachtandem Deutsch–Arabisch im Café',
          body: 'Jeden Freitag ab 17 Uhr treffen wir uns im Kulturcafé zum offenen Austausch. Eintritt frei, keine Anmeldung nötig.',
        },
        {
          id: 'a3',
          label: 'Anzeige C',
          title: 'Gebrauchte Laptops mit Garantie',
          body: 'Generalüberholte Business-Notebooks ab 220 € inkl. 12 Monate Gewährleistung — ideal für Studium und Ausbildung.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Youssef möchte am Wochenende ohne Anmeldung kostenlos Deutsch sprechen üben.',
          options: [
            { key: 'b', label: 'Anzeige B – Sprachtandem im Café' },
            { key: 'a', label: 'Anzeige A – Schwimmkurs' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'b',
          explanationDe: 'Anzeige B bietet kostenlosen offenen Austausch ohne Anmeldung (freitags ab 17 Uhr).',
          explanationAr: 'الإعلان B يوفر لقاءً مجانياً لتبادل اللغة دون الحاجة للتسجيل المسبق.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Nadia braucht für ihre Ausbildung ein günstiges Notebook mit Garantie.',
          options: [
            { key: 'c', label: 'Anzeige C – Gebrauchte Laptops mit Garantie' },
            { key: 'b', label: 'Anzeige B – Sprachtandem' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'c',
          explanationDe: 'Anzeige C verkauft günstige generalüberholte Notebooks mit 12 Monaten Gewährleistung.',
          explanationAr: 'الإعلان C يعرض حواسيب مجددة بسعر مناسب مع ضمان لمدة 12 شهراً.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Omar sucht einen Gitarrenlehrer für Samstagvormittag.',
          options: [
            { key: 'a', label: 'Anzeige A – Schwimmkurs' },
            { key: 'c', label: 'Anzeige C – Laptops' },
            { key: 'x', label: 'Keine Anzeige passt (x)' },
          ],
          correctKey: 'x',
          explanationDe: 'Keine der drei Anzeigen bietet Musik- oder Gitarrenunterricht an.',
          explanationAr: 'لا يوجد أي إعلان عن دروس الموسيقى أو الجيتار، لذا الإجابة هي x.',
        },
      ],
    },
  ],
};

interface SbVariant {
  theme: string;
  textTitle: string;
  clozeText: string;
  wordBank?: { key: string; word: string }[];
  questions: LiveExamQuestion[];
}

const SPRACHBAUSTEINE_VARIANTS: Record<LiveSprachbausteinePart, readonly SbVariant[]> = {
  teil1: [
    {
      theme: 'Bewerbung & Praktikum',
      textTitle: 'E-Mail an eine neue Kollegin',
      clozeText:
        'Liebe Hanna,\n\nich freue mich sehr, [1] ich nächste Woche mein Praktikum in eurer Abteilung beginnen kann. Gestern habe ich bereits alle Unterlagen an die Personalabteilung [2]. Könntest du mir kurz schreiben, [3] welcher Uhrzeit ich am Montag genau da sein soll? [4] ich die Stadt noch nicht gut kenne, fahre ich lieber etwas früher los.\n\nVielen Dank im Voraus [5] deine Hilfe!\nHerzliche Grüße\nAmir',
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Lücke [1]',
          options: [
            { key: 'a', label: 'dass' },
            { key: 'b', label: 'ob' },
            { key: 'c', label: 'denn' },
          ],
          correctKey: 'a',
          explanationDe: 'Nach „sich freuen“ folgt ein Inhaltssatz mit „dass“.',
          explanationAr: 'بعد الفعل sich freuen نستخدم أداة الربط dass لإدخال الجملة الفرعية.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Lücke [2]',
          options: [
            { key: 'a', label: 'geschickt' },
            { key: 'b', label: 'schicken' },
            { key: 'c', label: 'schickte' },
          ],
          correctKey: 'a',
          explanationDe: 'Perfekt mit „habe“ + Partizip II → habe geschickt.',
          explanationAr: 'في زمن Perfekt يأتي بعد habe التصريف الثالث geschickt.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Lücke [3]',
          options: [
            { key: 'a', label: 'zu' },
            { key: 'b', label: 'auf' },
            { key: 'c', label: 'über' },
          ],
          correctKey: 'a',
          explanationDe: 'Korrekte Verbindung: „zu welcher Uhrzeit“ (Dativ).',
          explanationAr: 'التركيب الصحيح للسؤال عن الوقت هو zu welcher Uhrzeit.',
        },
        {
          id: 'q4',
          number: 4,
          prompt: 'Lücke [4]',
          options: [
            { key: 'a', label: 'Weil' },
            { key: 'b', label: 'Obwohl' },
            { key: 'c', label: 'Trotzdem' },
          ],
          correctKey: 'a',
          explanationDe: 'Der Grund für die frühe Abfahrt wird mit dem Kausalsatz „Weil“ eingeleitet.',
          explanationAr: 'تبدأ الجملة السببية بأداة الربط Weil مع إرسال الفعل إلى النهاية.',
        },
        {
          id: 'q5',
          number: 5,
          prompt: 'Lücke [5]',
          options: [
            { key: 'a', label: 'für' },
            { key: 'b', label: 'mit' },
            { key: 'c', label: 'an' },
          ],
          correctKey: 'a',
          explanationDe: 'Feste Wendung: „Vielen Dank für + Akkusativ“.',
          explanationAr: 'التعبير الثابت هو Vielen Dank für + Akkusativ.',
        },
      ],
    },
    {
      theme: 'Wohnungssuche & Umzug',
      textTitle: 'Nachricht an einen guten Freund',
      clozeText:
        'Hallo Lukas,\n\nendlich habe ich eine helle Wohnung gefunden, [1] nicht weit von meiner Arbeitsstelle liegt. Am Samstag ziehe ich ein und wollte dich fragen, [2] du mir vielleicht zwei Stunden helfen könntest. Alle Kisten [3] schon fertig gepackt. Danach lade ich alle Helfer [4] einer großen Pizza ein. Sag mir einfach kurz Bescheid, [5] es bei dir klappt.\n\nViele Grüße\nLina',
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Lücke [1]',
          options: [
            { key: 'a', label: 'die' },
            { key: 'b', label: 'der' },
            { key: 'c', label: 'das' },
          ],
          correctKey: 'a',
          explanationDe: 'Bezugswort „die Wohnung“ (feminin Nominativ) → Relativpronomen „die“.',
          explanationAr: 'الكلمة المرجعية die Wohnung مؤنث في حالة الرفع، لذا نستخدم die.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Lücke [2]',
          options: [
            { key: 'a', label: 'ob' },
            { key: 'b', label: 'dass' },
            { key: 'c', label: 'weil' },
          ],
          correctKey: 'a',
          explanationDe: 'Indirekte Ja/Nein-Frage nach „fragen“ → „ob“.',
          explanationAr: 'بعد الفعل fragen في السؤال غير المباشر نستخدم ob.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Lücke [3]',
          options: [
            { key: 'a', label: 'sind' },
            { key: 'b', label: 'haben' },
            { key: 'c', label: 'wird' },
          ],
          correctKey: 'a',
          explanationDe: 'Zustandspassiv im Plural („alle Kisten“) → sind gepackt.',
          explanationAr: 'للدلالة على الحالة الناتجة (مُعبّأة وجاهزة) في الجمع نستخدم sind.',
        },
        {
          id: 'q4',
          number: 4,
          prompt: 'Lücke [4]',
          options: [
            { key: 'a', label: 'zu' },
            { key: 'b', label: 'für' },
            { key: 'c', label: 'auf' },
          ],
          correctKey: 'a',
          explanationDe: 'Feste Verbindung: „jemanden zu etwas einladen“ (Dativ).',
          explanationAr: 'الفعل einladen يرتبط بحرف الجر zu (يدعو إلى).',
        },
        {
          id: 'q5',
          number: 5,
          prompt: 'Lücke [5]',
          options: [
            { key: 'a', label: 'ob' },
            { key: 'b', label: 'wann' },
            { key: 'c', label: 'weil' },
          ],
          correctKey: 'a',
          explanationDe: '„Bescheid sagen, ob es klappt“ (Ja/Nein-Bedingung).',
          explanationAr: 'نستخدم ob للسؤال عما إذا كان الأمر ممكناً أم لا.',
        },
      ],
    },
  ],
  teil2: [
    {
      theme: 'Weiterbildung & Karriere',
      textTitle: 'Formelle Anfrage an ein Bildungsinstitut',
      clozeText:
        'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige zu den berufsbegleitenden Sprachkursen gelesen. [1] ich meine Deutschkenntnisse gezielt für die Pflegebranche ausbauen möchte, interessiere ich mich besonders für den Kurs ab Oktober. [2] möchte ich erfahren, ob eine staatliche Förderung möglich ist. Bitte senden Sie mir [3] das vollständige Kursprogramm zu. Für eine kurze Rückmeldung bin ich Ihnen [4] sehr dankbar.\n\nMit freundlichen Grüßen\nYasmine El Mansouri',
      wordBank: [
        { key: 'a', word: 'Da' },
        { key: 'b', word: 'Außerdem' },
        { key: 'c', word: 'darüber hinaus' },
        { key: 'd', word: 'im Voraus' },
        { key: 'e', word: 'trotzdem' },
        { key: 'f', word: 'obwohl' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Lücke [1]',
          options: [
            { key: 'a', label: 'Da' },
            { key: 'e', label: 'trotzdem' },
            { key: 'f', label: 'obwohl' },
          ],
          correctKey: 'a',
          explanationDe: '„Da“ leitet am Satzanfang elegant einen formellen Grund ein.',
          explanationAr: 'تُستخدم Da في بداية الجملة الرسمية لتقديم السبب بأسلوب راقٍ.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Lücke [2]',
          options: [
            { key: 'b', label: 'Außerdem' },
            { key: 'e', label: 'trotzdem' },
            { key: 'f', label: 'obwohl' },
          ],
          correctKey: 'b',
          explanationDe: '„Außerdem“ fügt eine weitere Frage hinzu und steht auf Position 1 vor dem Verb „möchte“.',
          explanationAr: 'الأداة Außerdem تضيف معلومة أو سؤالاً جديداً وتأتي في المركز الأول قبل الفعل.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Lücke [3]',
          options: [
            { key: 'c', label: 'darüber hinaus' },
            { key: 'a', label: 'Da' },
            { key: 'f', label: 'obwohl' },
          ],
          correctKey: 'c',
          explanationDe: '„darüber hinaus“ (= zusätzlich) passt stilistisch ideal in formelle E-Mails.',
          explanationAr: 'التعبير darüber hinaus يعني (علاوة على ذلك) ويناسب الرسائل الرسمية.',
        },
        {
          id: 'q4',
          number: 4,
          prompt: 'Lücke [4]',
          options: [
            { key: 'd', label: 'im Voraus' },
            { key: 'e', label: 'trotzdem' },
            { key: 'a', label: 'Da' },
          ],
          correctKey: 'd',
          explanationDe: 'Feste Schlussformel: „im Voraus sehr dankbar sein“.',
          explanationAr: 'التعبير الثابت في ختام الرسائل الرسمية هو im Voraus (مقدماً).',
        },
      ],
    },
    {
      theme: 'Reklamation & Kundenservice',
      textTitle: 'Formelle Beschwerde wegen Lieferverzögerung',
      clozeText:
        'Sehr geehrte Damen und Herren,\n\nam 4. März habe ich in Ihrem Online-Shop einen Schreibtisch bestellt. [1] einer zugesagten Lieferzeit von fünf Werktagen ist die Ware bis heute nicht eingetroffen. [2] konnte ich telefonisch niemanden im Kundenservice erreichen. Ich bitte Sie [3], den Lieferstatus umgehend zu klären und mir bis Freitag einen verbindlichen Termin zu nennen. [4] sehe ich mich gezwungen, vom Kaufvertrag zurückzutreten.\n\nMit freundlichen Grüßen\nMehdi Benali',
      wordBank: [
        { key: 'a', word: 'Trotz' },
        { key: 'b', word: 'Leider' },
        { key: 'c', word: 'daher' },
        { key: 'd', word: 'Andernfalls' },
        { key: 'e', word: 'Damit' },
        { key: 'f', word: 'Während' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Lücke [1]',
          options: [
            { key: 'a', label: 'Trotz' },
            { key: 'e', label: 'Damit' },
            { key: 'f', label: 'Während' },
          ],
          correctKey: 'a',
          explanationDe: '„Trotz + Genitiv“ („einer zugesagten Lieferzeit“) drückt den Gegensatz aus.',
          explanationAr: 'حرف الجر Trotz يأتي مع Genitiv ويوضح التناقض (رغم مدة التوصيل المتفق عليها).',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Lücke [2]',
          options: [
            { key: 'b', label: 'Leider' },
            { key: 'e', label: 'Damit' },
            { key: 'f', label: 'Während' },
          ],
          correctKey: 'b',
          explanationDe: '„Leider“ drückt das Bedauern über die fehlende Erreichbarkeit aus.',
          explanationAr: 'كلمة Leider تعبّر عن الأسف لعدم التمكن من الوصول لخدمة العملاء.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Lücke [3]',
          options: [
            { key: 'c', label: 'daher' },
            { key: 'a', label: 'Trotz' },
            { key: 'f', label: 'Während' },
          ],
          correctKey: 'c',
          explanationDe: '„daher“ (= aus diesem Grund) verbindet Problem und Forderung logisch.',
          explanationAr: 'الأداة daher تعني (ولذلك) وتربط بين المشكلة والطلب بشكل منطقي.',
        },
        {
          id: 'q4',
          number: 4,
          prompt: 'Lücke [4]',
          options: [
            { key: 'd', label: 'Andernfalls' },
            { key: 'b', label: 'Leider' },
            { key: 'e', label: 'Damit' },
          ],
          correctKey: 'd',
          explanationDe: '„Andernfalls“ (= sonst / wenn das nicht geschieht) leitet die Konsequenz ein.',
          explanationAr: 'كلمة Andernfalls تعني (وإلا / في حال عدم حدوث ذلك) وتُستخدم في الشكاوى الرسمية.',
        },
      ],
    },
  ],
};

interface HoerenVariant {
  theme: string;
  audioContextDe: string;
  transcript: { speaker: string; text: string }[];
  questions: LiveExamQuestion[];
}

const HOEREN_VARIANTS: Record<LiveHoerenPart, readonly HoerenVariant[]> = {
  teil1: [
    {
      theme: 'Kurzmeldungen & Wetter',
      audioContextDe: 'Du hörst kurze Radionachrichten. Entscheide für jede Aussage: Richtig (+) oder Falsch (-).',
      transcript: [
        { speaker: 'Sprecherin 1', text: 'Guten Morgen! Wegen Bauarbeiten am Hauptbahnhof fahren die S-Bahnen der Linie S3 heute bis 14 Uhr nur im 20-Minuten-Takt.' },
        { speaker: 'Sprecher 2', text: 'Gute Nachrichten für Familien: Das neue Naturkundemuseum öffnet am kommenden Sonntag mit freiem Eintritt für Kinder und Jugendliche unter 18 Jahren.' },
        { speaker: 'Sprecherin 1', text: 'Und das Wetter: Nach kühlem Nebel am Vormittag setzt sich am Nachmittag im ganzen Land die Sonne durch bei milden 19 Grad.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Die Linie S3 fällt heute den ganzen Tag komplett aus.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Die S3 fällt nicht aus, sondern fährt bis 14 Uhr im 20-Minuten-Takt.',
          explanationAr: 'القطار S3 لم يُلغَ تماماً، بل يعمل كل 20 دقيقة حتى الساعة 14.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Jugendliche unter 18 Jahren zahlen am Sonntag keinen Eintritt im Naturkundemuseum.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Der Eintritt ist für Kinder und Jugendliche unter 18 Jahren frei.',
          explanationAr: 'الدخول مجاني للأطفال واليافعين دون سن 18 عاماً يوم الأحد.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Am Nachmittag wird es sonnig und angenehm mild.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Nach dem Nebel am Vormittag kommt am Nachmittag die Sonne bei 19 Grad.',
          explanationAr: 'بعد الضباب الصباحي يصبح الطقس مشمساً ومعتدلاً بعد الظهر.',
        },
      ],
    },
    {
      theme: 'Kultur & Stadtleben',
      audioContextDe: 'Du hörst drei kurze Alltagsmeldungen im Lokalradio.',
      transcript: [
        { speaker: 'Moderator', text: 'Die Stadtbibliothek verlängert ab Mai ihre Öffnungszeiten: Dienstags und donnerstags können Besucher nun bis 21 Uhr lernen und Medien ausleihen.' },
        { speaker: 'Reporterin', text: 'Auf dem Marktplatz findet am Samstag ein internationaler Streetfood-Markt statt. Bei starkem Regen wird die Veranstaltung in die Stadthalle verlegt.' },
        { speaker: 'Moderator', text: 'Wer sein Fahrrad kostenlos registrieren lassen möchte, kann am Freitag zwischen 13 und 17 Uhr direkt vor dem Rathaus vorbeikommen.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Die Stadtbibliothek bleibt ab Mai zweimal pro Woche länger geöffnet.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Dienstags und donnerstags ist sie neu bis 21 Uhr geöffnet.',
          explanationAr: 'تبقى المكتبة مفتوحة حتى الساعة 21 يومي الثلاثاء والخميس.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Bei Regen wird der Streetfood-Markt abgesagt.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Er wird nicht abgesagt, sondern in die Stadthalle verlegt.',
          explanationAr: 'لن يُلغى السوق عند المطر، بل سيُنقل إلى القاعة البلدية (Stadthalle).',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Die Fahrradregistrierung am Freitag ist kostenfrei.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Im Text heißt es ausdrücklich „kostenlos registrieren lassen“.',
          explanationAr: 'يذكر النص صراحة أن تسجيل الدراجة مجاني.',
        },
      ],
    },
  ],
  teil2: [
    {
      theme: 'Radio-Interview · Ausbildung in Deutschland',
      audioContextDe: 'Du hörst ein kurzes Radio-Interview mit einer Auszubildenden in der Pflege.',
      transcript: [
        { speaker: 'Moderator', text: 'Heute zu Gast im Studio: Amina, die im zweiten Jahr ihre Ausbildung zur Pflegefachkraft in Stuttgart macht. Amina, was war am Anfang die größte Herausforderung?' },
        { speaker: 'Amina', text: 'Ganz klar die Fachsprache im Krankenhausalltag! Ich hatte zwar schon das B2-Zertifikat, aber die schnellen Übergaben im Team und der schwäbische Dialekt waren anfangs ungewohnt.' },
        { speaker: 'Moderator', text: 'Und wie hast du das gemeistert?' },
        { speaker: 'Amina', text: 'Meine Praxisanleiterin hat mir sehr geholfen. Ich habe mir jeden Tag fünf neue Fachbegriffe notiert und im Team offen nachgefragt, wenn ich etwas nicht sofort verstanden habe. Heute fühle ich mich sicher und übernehme schon eigene Aufgaben.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Amina befindet sich im ersten Monat ihrer Ausbildung.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Der Moderator sagt, dass Amina im zweiten Ausbildungsjahr ist.',
          explanationAr: 'أمينة في سنتها التدريبية الثانية وليست في شهرها الأول.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Trotz B2-Zertifikat fand sie die schnellen Gespräche und den Dialekt anfangs schwierig.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Amina erwähnt genau die Fachsprache, schnelle Übergaben und den schwäbischen Dialekt.',
          explanationAr: 'تؤكد أمينة أن المصطلحات المهنية واللهجة المحلية كانت تحدياً في البداية رغم شهادة B2.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Ihre Praxisanleiterin und das tägliche Notieren von Fachbegriffen haben ihr geholfen.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Sie notierte täglich fünf Fachbegriffe und bekam Unterstützung durch ihre Praxisanleiterin.',
          explanationAr: 'ساعدتها المشرفة العملية وتدوين خمسة مصطلحات مهنية يومياً.',
        },
      ],
    },
    {
      theme: 'Radio-Gespräch · Homeoffice & Teamkultur',
      audioContextDe: 'Du hörst ein Gespräch zwischen einer Moderatorin und einem IT-Projektleiter.',
      transcript: [
        { speaker: 'Moderatorin', text: 'Herr Weber, in Ihrer Firma arbeiten viele Teams hybrid — drei Tage zu Hause, zwei Tage im Büro. Funktioniert das?' },
        { speaker: 'Herr Weber', text: 'Sehr gut, solange die Regeln klar sind. Komplexe Programmieraufgaben erledigen viele konzentrierter im Homeoffice, aber für neue Ideen und den persönlichen Kontakt sind unsere gemeinsamen Bürotage unverzichtbar.' },
        { speaker: 'Moderatorin', text: 'Gilt das auch für neue Mitarbeitende?' },
        { speaker: 'Herr Weber', text: 'In den ersten vier Wochen empfehlen wir eine stärkere Präsenz vor Ort, damit die Einarbeitung reibungslos läuft und man alle Kollegen persönlich kennenlernt.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'In Herrn Webers Firma arbeiten die Teams an fünf Tagen im Büro.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Sie arbeiten hybrid: drei Tage zu Hause und zwei Tage im Büro.',
          explanationAr: 'يعمل الفريق بنظام هجين: ثلاثة أيام من المنزل ويومان في المكتب.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Für kreativen Austausch hält Herr Weber gemeinsame Tage im Büro für sehr wichtig.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Er bezeichnet die gemeinsamen Bürotage für neue Ideen als unverzichtbar.',
          explanationAr: 'يرى السيد فيبر أن أيام العمل المشتركة في المكتب ضرورية لتبادل الأفكار.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Neue Mitarbeitende sollen anfangs öfter persönlich vor Ort sein.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'In den ersten vier Wochen wird mehr Präsenz für eine gute Einarbeitung empfohlen.',
          explanationAr: 'يُنصح بحضور الموظفين الجدد أكثر في الأسابيع الأربعة الأولى لتسهيل الاندماج.',
        },
      ],
    },
  ],
  teil3: [
    {
      theme: 'Alltagsdurchsagen & Anrufbeantworter',
      audioContextDe: 'Du hörst kurze Durchsagen und Nachrichten auf dem Anrufbeantworter.',
      transcript: [
        { speaker: 'Praxis Dr. Klein', text: 'Guten Tag, hier ist die Zahnarztpraxis Dr. Klein. Ihr Termin am Mittwoch um 10 Uhr muss leider auf Donnerstag um 11:30 Uhr verschoben werden. Bitte rufen Sie kurz zurück, falls es nicht passt.' },
        { speaker: 'Bahnhofsdurchsage', text: 'Achtung an Gleis 4: Der ICE 624 nach Frankfurt fährt heute außergewöhnlich von Gleis 7 ab. Bitte wechseln Sie rechtzeitig den Bahnsteig.' },
        { speaker: 'Sprachschule', text: 'Hallo, hier ist das Sekretariat der Sprachschule. Ihre telc-Prüfungsergebnisse liegen ab sofort zur Abholung bereit. Bitte bringen Sie Ihren Personalausweis mit.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Der Zahnarzttermin findet wie geplant am Mittwoch statt.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Der Termin wurde auf Donnerstag um 11:30 Uhr verschoben.',
          explanationAr: 'تم تأجيل الموعد إلى يوم الخميس الساعة 11:30.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Reisende nach Frankfurt müssen zu Gleis 7 gehen.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Der ICE 624 fährt heute ausnahmsweise von Gleis 7 statt Gleis 4 ab.',
          explanationAr: 'سينطلق القطار إلى فرانكفورت اليوم من الرصيف 7 بدلاً من الرصيف 4.',
        },
        {
          id: 'q3',
          number: 3,
          prompt: 'Für die Abholung der Prüfungsergebnisse braucht man einen Ausweis.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Das Sekretariat bittet darum, den Personalausweis mitzubringen.',
          explanationAr: 'تطلب سكرتارية المدرسة إحضار بطاقة الهوية عند استلام النتائج.',
        },
      ],
    },
    {
      theme: 'Veranstaltungen & Servicehinweise',
      audioContextDe: 'Du hörst zwei kurze Ansagen aus dem Alltag.',
      transcript: [
        { speaker: 'Kaufhaus-Durchsage', text: 'Liebe Kundinnen und Kunden, unser Haus schließt in 15 Minuten. Bitte begeben Sie sich langsam zu den Kassen im Erdgeschoss.' },
        { speaker: 'Volkshochschule', text: 'Guten Tag! Der Kurs „Bewerbungstraining“ am Freitag findet nicht in Raum 204, sondern im großen Seminarraum im Erdgeschoss statt. Die Uhrzeit bleibt unverändert.' },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          prompt: 'Das Kaufhaus hat noch über eine Stunde geöffnet.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Das Kaufhaus schließt bereits in 15 Minuten.',
          explanationAr: 'سيغلق المتجر بعد 15 دقيقة فقط.',
        },
        {
          id: 'q2',
          number: 2,
          prompt: 'Der Kurs „Bewerbungstraining“ findet zur gewohnten Zeit in einem anderen Raum statt.',
          options: [
            { key: 'richtig', label: 'Richtig (+)' },
            { key: 'falsch', label: 'Falsch (-)' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Der Raum ändert sich (Erdgeschoss), aber die Uhrzeit bleibt gleich.',
          explanationAr: 'تغيرت القاعة فقط إلى الطابق الأرضي، أما التوقيت فبقي كما هو.',
        },
      ],
    },
  ],
};

interface SchreibenVariant {
  theme: string;
  taskType: string;
  title: string;
  situationDe: string;
  situationAr: string;
  instructionsDe: string;
  register: 'formell' | 'halbformell' | 'informell';
  minWords: number;
  contentPoints: string[];
  redemittel: { category: string; phrases: string[] }[];
  modelSolution: string;
  modelSolutionNotesDe: string;
}

const SCHREIBEN_BANK: Record<LevelBand, readonly SchreibenVariant[]> = {
  basic: [
    {
      theme: 'Einladung zum Geburtstag',
      taskType: 'Informelle E-Mail',
      title: 'Einladung zur kleinen Feier am Samstag',
      situationDe: 'Du feierst am Samstag deinen Geburtstag zu Hause und möchtest deine Freundin Sara einladen.',
      situationAr: 'ستحتفل بعيد ميلادك يوم السبت في المنزل وتريد دعوة صديقتك سارة عبر البريد الإلكتروني.',
      instructionsDe: 'Schreibe eine freundliche E-Mail (mind. 50 Wörter) und gehe auf alle 4 Punkte ein.',
      register: 'informell',
      minWords: 50,
      contentPoints: [
        'Warum schreibst du?',
        'Wann und wo findet die Feier statt?',
        'Was gibt es zu essen und zu trinken?',
        'Bitte um eine kurze Antwort.',
      ],
      redemittel: [
        { category: 'Anrede & Einleitung', phrases: ['Liebe Sara,', 'wie geht es dir? Ich habe am Samstag Geburtstag.'] },
        { category: 'Einladung & Schluss', phrases: ['Ich möchte dich herzlich einladen.', 'Bitte sag mir kurz Bescheid! Liebe Grüße'] },
      ],
      modelSolution:
        'Liebe Sara,\n\nwie geht es dir? Am Samstag habe ich Geburtstag und mache eine kleine Feier bei mir zu Hause. Ich möchte dich herzlich einladen!\n\nDie Party beginnt um 18:00 Uhr in der Gartenstraße 12. Es gibt selbstgemachte Pizza, Salat, Kuchen und kalte Getränke. Du musst nichts mitbringen.\n\nHast du Zeit? Bitte schreib mir bis Donnerstag kurz zurück. Ich freue mich sehr auf dich!\n\nLiebe Grüße\nNadia',
      modelSolutionNotesDe: 'Alle 4 Leitpunkte sind klar, kurz und im passenden „du“-Stil beantwortet.',
    },
    {
      theme: 'Termin verschieben',
      taskType: 'Halbformelle Nachricht',
      title: 'Deutschkurs: Entschuldigung wegen Arzttermin',
      situationDe: 'Du kannst morgen nicht in den Deutschkurs kommen, weil du einen wichtigen Arzttermin hast.',
      situationAr: 'لا يمكنك حضور درس اللغة الألمانية غداً لأن لديك موعداً مهماً عند الطبيب.',
      instructionsDe: 'Schreibe eine kurze E-Mail an deine Lehrerin Frau Bergmann (mind. 50 Wörter).',
      register: 'formell',
      minWords: 50,
      contentPoints: [
        'Warum kannst du morgen nicht kommen?',
        'Entschuldige dich höflich.',
        'Frage nach den Hausaufgaben.',
        'Wann kommst du wieder in den Kurs?',
      ],
      redemittel: [
        { category: 'Anrede', phrases: ['Sehr geehrte Frau Bergmann,', 'Entschuldigen Sie bitte, ...'] },
        { category: 'Frage & Abschluss', phrases: ['Könnten Sie mir bitte die Hausaufgaben schicken?', 'Mit freundlichen Grüßen'] },
      ],
      modelSolution:
        'Sehr geehrte Frau Bergmann,\n\nleider kann ich morgen nicht zum Deutschkurs kommen, weil ich um 10:00 Uhr einen wichtigen Arzttermin habe. Es tut mir sehr leid.\n\nKönnten Sie mir bitte schreiben, welche Hausaufgaben wir machen sollen? Am Donnerstag komme ich wieder pünktlich in den Unterricht.\n\nVielen Dank und mit freundlichen Grüßen\nYoussef',
      modelSolutionNotesDe: 'Höfliche Sie-Form, klarer Grund und direkte Frage nach den Hausaufgaben.',
    },
  ],
  mid: [
    {
      theme: 'Beschwerde · Sprachkurs',
      taskType: 'Formeller Beschwerdebrief',
      title: 'Beschwerde über einen Intensivkurs Deutsch',
      situationDe: 'Du hast einen 4-wöchigen Intensivkurs gebucht. Die Gruppe war jedoch mit 24 Personen viel zu groß und das angekündigte Zusatzmaterial fehlte.',
      situationAr: 'سجلت في دورة ألمانية مكثفة لمدة 4 أسابيع، لكن عدد الطلاب كان كبيراً جداً ولم تحصل على المواد التدريبية الموعودة.',
      instructionsDe: 'Schreibe eine formelle Beschwerde an die Kursleitung (mind. 150 Wörter) und behandle alle Leitpunkte.',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Grund Ihres Schreibens und Ihre Erwartungen aus der Anzeige',
        'Konkrete Probleme während des Kurses',
        'Welche Lösung oder Rückerstattung Sie fordern',
        'Klare Frist und freundlicher, aber bestimmter Abschluss',
      ],
      redemittel: [
        { category: 'Einleitung', phrases: ['Hiermit möchte ich mich über ... beschweren.', 'In Ihrer Anzeige hatten Sie versprochen, dass ...'] },
        { category: 'Forderung & Frist', phrases: ['Aus diesem Grund fordere ich eine anteilige Rückerstattung.', 'Ich bitte um Ihre Rückmeldung bis zum ...'] },
      ],
      modelSolution:
        'Sehr geehrte Damen und Herren,\n\nim vergangenen Monat habe ich an Ihrem vierwöchigen B2-Intensivkurs teilgenommen. Leider entsprach der Kurs in wesentlichen Punkten nicht den Versprechungen aus Ihrer Anzeige, weshalb ich mich heute an Sie wende.\n\nSie hatten ausdrücklich kleine Lerngruppen mit maximal zwölf Teilnehmenden sowie umfangreiche Prüfungsunterlagen zugesichert. Tatsächlich saßen wir mit 24 Personen in einem engen Raum, sodass kaum Zeit für individuelle Sprechübungen blieb. Darüber hinaus wurden die angekündigten Modelltests erst in der letzten Kurswoche verteilt.\n\nObwohl unsere Lehrkraft sehr bemüht war, konnte ich mein Lernziel unter diesen Bedingungen nicht vollständig erreichen. Daher halte ich eine anteilige Rückerstattung von 30 Prozent der Kursgebühr für angemessen.\n\nBitte teilen Sie mir bis zum kommenden Freitag mit, wie wir diese Angelegenheit einvernehmlich klären können.\n\nMit freundlichen Grüßen\nKarim Benali',
      modelSolutionNotesDe: 'Strukturierter B2-Beschwerdebrief mit klaren Konnektoren (weshalb, sodass, obwohl, daher) und sachlichem Ton.',
    },
    {
      theme: 'Bitte um Information · Weiterbildung',
      taskType: 'Formelle Informationsanfrage',
      title: 'Anfrage zu einem berufsbegleitenden Fachkurs',
      situationDe: 'Du interessierst dich für eine Weiterbildung in Deutschland und brauchst genaue Infos zu Terminen, Kosten und Anerkennung.',
      situationAr: 'أنت مهتم بدورة تكوين مهني في ألمانيا وتحتاج معلومات دقيقة حول المواعيد والتكاليف والاعتراف بالشهادة.',
      instructionsDe: 'Schreibe eine formelle E-Mail an das Institut (mind. 150 Wörter).',
      register: 'formell',
      minWords: 150,
      contentPoints: [
        'Stellen Sie sich kurz vor und erklären Sie Ihr Interesse.',
        'Fragen Sie nach den genauen Kurszeiten und Voraussetzungen.',
        'Erkundigen Sie sich nach Gebühren und Fördermöglichkeiten.',
        'Bitten Sie um Informationsmaterial oder einen Beratungstermin.',
      ],
      redemittel: [
        { category: 'Interesse zeigen', phrases: ['Mit großem Interesse habe ich Ihr Angebot entdeckt.', 'Da ich bald in Deutschland arbeiten möchte, ...'] },
        { category: 'Nachfragen', phrases: ['Könnten Sie mir bitte mitteilen, ob ...?', 'Ich wäre Ihnen sehr dankbar, wenn Sie mir ...'] },
      ],
      modelSolution:
        'Sehr geehrte Damen und Herren,\n\nauf Ihrer Website bin ich auf Ihren berufsbegleitenden Fachkurs aufmerksam geworden, der im Herbst beginnt. Da ich meine berufliche Zukunft in Deutschland plane und bereits über gute Deutschkenntnisse verfüge, passt dieses Programm hervorragend zu meinen Zielen.\n\nBevor ich mich verbindlich anmelde, hätte ich noch einige Fragen. Könnten Sie mir bitte mitteilen, an welchen Wochentagen der Unterricht stattfindet und ob ein Teil davon online absolviert werden kann? Außerdem würde ich gern wissen, welche Nachweise für die Zulassung erforderlich sind.\n\nDarüber hinaus interessiert mich, wie hoch die gesamten Kursgebühren sind und ob eine Ratenzahlung oder staatliche Förderung möglich ist. Über das aktuelle Informationspaket sowie einen kurzen telefonischen Beratungstermin würde ich mich sehr freuen.\n\nVielen Dank im Voraus für Ihre Mühe.\n\nMit freundlichen Grüßen\nSalma Haddad',
      modelSolutionNotesDe: 'Höfliche indirekte Fragen, saubere Gliederung und gehobener B2-Wortschatz.',
    },
  ],
  adv: [
    {
      theme: 'Künstliche Intelligenz in der Bildung',
      taskType: 'Akademische Stellungnahme / Erörterung',
      title: 'Chancen und Grenzen von KI im Hochschul- und Sprachunterricht',
      situationDe: 'Immer mehr Schulen und Universitäten diskutieren, wie KI-Tools sinnvoll in den Lernalltag integriert werden können, ohne selbstständiges Denken zu schwächen.',
      situationAr: 'تناقش الجامعات والمدارس كيفية دمج أدوات الذكاء الاصطناعي في التعليم دون إضعاف التفكير المستقل.',
      instructionsDe: 'Verfasse eine differenzierte Stellungnahme (mind. 220 Wörter) mit Pro-, Kontra-Argumenten und eigenem Fazit.',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Aktuelle Relevanz des Themas präzise einordnen',
        'Chancen für individualisiertes Lernen argumentativ entfalten',
        'Risiken (Abhängigkeit, Prüfungsfairness) kritisch beleuchten',
        'Abgewogene eigene Position und Ausblick formulieren',
      ],
      redemittel: [
        { category: 'Einleitung & These', phrases: ['In der gegenwärtigen Bildungsdebatte steht die Frage im Mittelpunkt, inwieweit ...', 'Die Meinungen hierzu gehen weit auseinander.'] },
        { category: 'Abwägung & Fazit', phrases: ['Dem steht jedoch der Einwand gegenüber, dass ...', 'Zusammenfassend lässt sich festhalten, dass ...'] },
      ],
      modelSolution:
        'Kaum eine technologische Entwicklung der vergangenen Jahre hat das Bildungswesen so tiefgreifend verändert wie der breite Einsatz generativer Künstlicher Intelligenz. Während Befürworter darin eine historische Chance für individuelle Förderung sehen, warnen Kritiker vor einem schleichenden Verlust grundlegender Schreib- und Analysekompetenzen.\n\nFür den gezielten Einsatz spricht zweifellos das Potenzial zur Personalisierung: Lernende erhalten unmittelbares Feedback, können komplexe grammatikalische Strukturen in eigenem Tempo trainieren und sprachliche Hürden schneller überwinden. Insbesondere in heterogenen Lerngruppen entlasten digitale Assistenzsysteme Lehrende von Routineaufgaben, sodass mehr Raum für persönlichen Austausch entsteht.\n\nDem steht allerdings das gewichtige Risiko gegenüber, dass eine unreflektierte Nutzung eigenständiges Denken ersetzt. Werden Texte ungeprüft übernommen, leidet nicht nur die kognitive Tiefe, sondern auch die Aussagekraft klassischer Prüfungsformate.\n\nZusammenfassend lässt sich festhalten, dass weder ein pauschales Verbot noch blinde Technikbegeisterung zielführend sind. Entscheidend ist vielmehr eine kritische Medienkompetenz, die KI als lernförderndes Werkzeug begreift — unter klarer pädagogischer Anleitung.',
      modelSolutionNotesDe: 'C1/C2-Niveau: Nominalstil, präzise Konnektoren (während, inwieweit, dem steht gegenüber, vielmehr) und klare Argumentationsstruktur.',
    },
    {
      theme: 'Vier-Tage-Woche im Arbeitsmarkt',
      taskType: 'Wissenschaftliche Erörterung',
      title: 'Ist die Vier-Tage-Woche ein tragfähiges Modell für die Zukunft?',
      situationDe: 'Angesichts von Fachkräftemangel und wachsender Arbeitsbelastung testen zahlreiche Unternehmen verkürzte Arbeitswochen bei vollem Lohnausgleich.',
      situationAr: 'في ظل نقص الكفاءات وضغط العمل، تختبر شركات عديدة أسبوع عمل من أربعة أيام بنفس الراتب.',
      instructionsDe: 'Schreibe eine strukturierte Erörterung (mind. 220 Wörter) unter Abwägung wirtschaftlicher und gesellschaftlicher Aspekte.',
      register: 'formell',
      minWords: 220,
      contentPoints: [
        'Ausgangslage auf dem modernen Arbeitsmarkt skizzieren',
        'Vorteile für Gesundheit, Motivation und Produktivität darlegen',
        'Branchenspezifische Grenzen (Pflege, Handwerk, Schichtdienst) analysieren',
        'Differenziertes Fazit ziehen',
      ],
      redemittel: [
        { category: 'Argumentation', phrases: ['Befürworter führen ins Feld, dass ...', 'Nicht außer Acht gelassen werden darf hingegen, dass ...'] },
        { category: 'Schlussfolgerung', phrases: ['Mithin erscheint eine branchenspezifische Lösung am sinnvollsten.'] },
      ],
      modelSolution:
        'Vor dem Hintergrund des demografischen Wandels und steigender psychischer Belastungen gewinnt die Debatte um die Vier-Tage-Woche zunehmend an Dynamik. Pilotprojekte in Europa legen nahe, dass eine Reduzierung der Arbeitszeit keineswegs automatisch zu Produktivitätseinbußen führen muss.\n\nBefürworter betonen vor allem den messbaren Gewinn an Lebensqualität: Erholtere Beschäftigte arbeiten fokussierter, weisen geringere Fehlzeiten auf und binden sich langfristiger an ihren Arbeitgeber. Zudem zwingt das Modell Betriebe dazu, ineffiziente Besprechungen und veraltete Abläufe konsequent zu straffen.\n\nGleichwohl darf nicht übersehen werden, dass sich dieses Konzept nicht schablonenhaft auf sämtliche Sektoren übertragen lässt. In personalintensiven Bereichen wie der stationären Pflege, dem Handwerk oder dem öffentlichen Nahverkehr ist Präsenzzeit nicht beliebig verdichtbar, sodass eine verkürzte Woche ohne zusätzliches Personal rasch an Kapazitätsgrenzen stößt.\n\nMithin spricht vieles dafür, die Vier-Tage-Woche nicht als starres Einheitsmodell, sondern als flexiblen Baustein moderner Arbeitszeitpolitik zu betrachten, der jeweils an die Realität der Branche angepasst wird.',
      modelSolutionNotesDe: 'C1/C2-Erörterung mit differenzierter Branchenperspektive und schriftsprachlichen Konnektoren (gleichwohl, mithin).',
    },
  ],
};

interface SprechenVariant {
  theme: string;
  title: string;
  topicSummaryDe: string;
  parts: LiveExamSprechenPayload['parts'];
}

const SPRECHEN_VARIANTS: readonly SprechenVariant[] = [
  {
    theme: 'Arbeit, Gesundheit & Alltag',
    title: 'Mündliche Prüfung · Gesundheit & moderne Arbeitswelt',
    topicSummaryDe: 'Präsentation, Pro-/Kontra-Diskussion und gemeinsame Planung rund um Beruf und Wohlbefinden.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation / Kurzreferat',
        taskDescriptionDe: 'Stelle eine persönliche Erfahrung oder ein wichtiges Buch/Projekt vor, das dich motiviert hat (ca. 2–3 Minuten).',
        taskDescriptionAr: 'قدّم عرضاً قصيراً (2–3 دقائق) حول تجربة شخصية أو مشروع ألهمك.',
        guidingQuestions: [
          'Worum ging es genau und warum hast du dieses Thema gewählt?',
          'Was war für dich besonders eindrucksvoll oder lehrreich?',
          'Wem würdest du diese Erfahrung weiterempfehlen?',
        ],
        redemittel: [
          { de: 'Ich möchte heute über ein Thema sprechen, das mir persönlich sehr am Herzen liegt.', ar: 'أود اليوم التحدث عن موضوع يهمني شخصياً.' },
          { de: 'Besonders beeindruckt hat mich dabei, dass ...', ar: 'ما أثار إعجابي بشكل خاص هو أن ...' },
          { de: 'Zusammenfassend lässt sich sagen, dass ...', ar: 'وخلاصة القول يمكننا القول إن ...' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Ich möchte heute kurz über mein erstes Praktikum im Krankenhaus sprechen. Besonders beeindruckt hat mich die gute Zusammenarbeit im Team.' },
          { speaker: 'Prüferin', text: 'Vielen Dank! Was war dabei die wichtigste Erfahrung für Ihren weiteren Weg?' },
          { speaker: 'Prüfling', text: 'Ich habe gemerkt, wie wichtig klare und empathische Kommunikation mit den Patientinnen und Patienten ist.' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion (Pro & Kontra)',
        taskDescriptionDe: 'Diskutiere mit deinem Partner über das Thema: „Sollte Homeoffice in allen Büroberufen ein gesetzliches Recht sein?“',
        taskDescriptionAr: 'ناقش مع زميلك الإيجابيات والسلبيات حول: هل يجب أن يكون العمل عن بُعد حقاً قانونياً؟',
        guidingQuestions: [
          'Welche Vorteile bietet Homeoffice für Familien und Pendler?',
          'Welche Nachteile entstehen für den Teamgeist?',
          'Welcher Kompromiss ist realistisch?',
        ],
        redemittel: [
          { de: 'Meiner Ansicht nach überwiegen die Vorteile, weil ...', ar: 'من وجهة نظري تفوق المزايا العيوب لأن ...' },
          { de: 'Da stimme ich dir teilweise zu, allerdings sollte man bedenken, dass ...', ar: 'أوافقك جزئياً، ولكن ينبغي أن نأخذ في الاعتبار أن ...' },
          { de: 'Könnten wir uns auf einen hybriden Kompromiss einigen?', ar: 'هل يمكننا الاتفاق على حل وسط هجين؟' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Ich finde Homeoffice großartig, weil man täglich viel Fahrzeit spart und konzentrierter arbeiten kann.' },
          { speaker: 'Partner B', text: 'Das stimmt zwar, aber mir persönlich fehlt der direkte Austausch im Büro. Zwei Tage vor Ort pro Woche wären ein guter Mittelweg.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam etwas planen',
        taskDescriptionDe: 'Plant gemeinsam einen „Tag der gesunden Ernährung und Bewegung“ für eure Sprachschule.',
        taskDescriptionAr: 'خططا معاً لتنظيم يوم للتغذية الصحية والرياضة في مدرستكم اللغوية.',
        guidingQuestions: [
          'Wann und wo soll die Veranstaltung stattfinden?',
          'Welche Aktivitäten (z. B. Workshop, gemeinsames Kochen) bietet ihr an?',
          'Wer übernimmt die Organisation und Werbung?',
        ],
        redemittel: [
          { de: 'Ich schlage vor, dass wir zuerst den Termin festlegen.', ar: 'أقترح أن نحدد الموعد أولاً.' },
          { de: 'Das ist eine ausgezeichnete Idee! Ich könnte die Einladungen gestalten.', ar: 'هذه فكرة ممتازة! يمكنني تصميم الدعوات.' },
          { de: 'Abgemacht, dann fassen wir unsere Aufgaben kurz zusammen.', ar: 'اتفقنا، دعنا نلخص مهامنا باختصار.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Wollen wir den Gesundheitstag am kommenden Samstagvormittag im Hof der Schule veranstalten?' },
          { speaker: 'Partner B', text: 'Gern! Ich organisiere frisches Obst und kleine Snacks, und du könntest einen kurzen Bewegungs-Workshop leiten.' },
        ],
      },
    ],
  },
  {
    theme: 'Digitalisierung, Reisen & Gemeinschaft',
    title: 'Mündliche Prüfung · Digitale Medien & Zusammenleben',
    topicSummaryDe: 'Kurzvortrag, Streitgespräch zu Smartphones im Unterricht und Planung eines internationalen Kulturabends.',
    parts: [
      {
        partNumber: 1,
        title: 'Präsentation / Erfahrungsbericht',
        taskDescriptionDe: 'Berichte über eine Reise oder eine Stadt, die dich besonders fasziniert hat.',
        taskDescriptionAr: 'تحدث عن رحلة أو مدينة أثارت إعجابك بشكل خاص.',
        guidingQuestions: [
          'Wann warst du dort und mit wem?',
          'Was hat dir an Kultur, Essen oder Menschen am besten gefallen?',
          'Warum lohnt sich ein Besuch?',
        ],
        redemittel: [
          { de: 'In meinem kurzen Vortrag möchte ich von meiner Reise nach ... berichten.', ar: 'في عرضي القصير أود أن أحكي عن رحلتي إلى ...' },
          { de: 'Ein unvergesslicher Moment war für mich, als ...', ar: 'كانت لحظة لا تُنسى بالنسبة لي عندما ...' },
        ],
        sampleDialogue: [
          { speaker: 'Prüfling', text: 'Letzten Sommer habe ich Hamburg besucht. Besonders faszinierend fand ich die Mischung aus modernem Hafen und grünen Parks.' },
          { speaker: 'Prüfer', text: 'Haben Sie einen Tipp für Besucher, die nur ein Wochenende Zeit haben?' },
        ],
      },
      {
        partNumber: 2,
        title: 'Diskussion (Pro & Kontra)',
        taskDescriptionDe: 'Tauscht eure Meinungen aus: „Sollten Smartphones in Schulen komplett verboten werden?“',
        taskDescriptionAr: 'تبادلا الآراء حول: هل ينبغي حظر الهواتف الذكية تماماً في المدارس؟',
        guidingQuestions: [
          'Stören Smartphones die Konzentration im Unterricht?',
          'Welche sinnvollen Lernmöglichkeiten bieten digitale Geräte?',
          'Wie kann man einen verantwortungsvollen Umgang lernen?',
        ],
        redemittel: [
          { de: 'Einerseits lenken Handys ab, andererseits gehören sie zur Lebensrealität.', ar: 'من ناحية تشتت الهواتف الانتباه، ومن ناحية أخرى هي جزء من الواقع.' },
          { de: 'Statt eines Totalverbots plädiere ich für klare Regeln.', ar: 'بدلاً من الحظر التام أدعو إلى وضع قواعد واضحة.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Im Unterricht sollten Handys in der Tasche bleiben, damit sich alle besser konzentrieren.' },
          { speaker: 'Partner B', text: 'Einverstanden — nur wenn die Lehrkraft eine Lern-App einsetzt, sollten sie genutzt werden dürfen.' },
        ],
      },
      {
        partNumber: 3,
        title: 'Gemeinsam etwas planen',
        taskDescriptionDe: 'Plant zusammen einen internationalen Kultur- und Sprachabend für neue Kursteilnehmende.',
        taskDescriptionAr: 'خططا معاً لأمسية ثقافية ولغوية دولية للطلاب الجدد.',
        guidingQuestions: [
          'Welches Programm (Musik, Quiz, Spezialitäten) passt am besten?',
          'Wie finanzieren und organisieren wir das Buffet?',
          'Wie laden wir alle Kurse ein?',
        ],
        redemittel: [
          { de: 'Wie wäre es, wenn jeder ein typisches Gericht aus seiner Heimat mitbringt?', ar: 'ما رأيك لو أحضر كل شخص طبقاً تقليدياً من بلده؟' },
          { de: 'Einverstanden! Dann übernehme ich die Musik und das Begrüßungsquiz.', ar: 'موافق! إذن سأتولى الموسيقى ومسابقـة الترحيب.' },
        ],
        sampleDialogue: [
          { speaker: 'Partner A', text: 'Sollen wir den Kulturabend am Freitag ab 18 Uhr im großen Saal organisieren?' },
          { speaker: 'Partner B', text: 'Perfekt! Jeder bringt etwas fürs Buffet mit, und wir machen ein kleines deutsch-internationales Quiz zum Kennenlernen.' },
        ],
      },
    ],
  },
];

export function generateLocalExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
}): LiveExamPayload {
  const providerFull = getProviderFullName(params.provider);
  const metaBase = {
    seed: createAntiRepeatSeed(),
    generatedAt: new Date().toISOString(),
    model: 'gogermany-local-engine',
  };

  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const variant = pickVariant(LESEN_VARIANTS[part], params.excludeTheme);
    return {
      skill: 'lesen',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${providerFull} ${params.level} · ${variant.partTitleDe}`,
      title: `${providerFull} ${params.level} – ${variant.theme}`,
      instructionsDe: variant.instructionsDe,
      instructionsAr: variant.instructionsAr,
      referenceList: variant.referenceList ? shuffleArray(variant.referenceList) : undefined,
      texts: variant.texts,
      questions: shuffleQuestionOptions(variant.questions),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamLesenPayload;
  }

  if (params.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = params.part === 'teil2' ? 'teil2' : 'teil1';
    const variant = pickVariant(SPRACHBAUSTEINE_VARIANTS[part], params.excludeTheme);
    return {
      skill: 'sprachbausteine',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${providerFull} ${params.level} · Sprachbausteine ${part === 'teil1' ? 'Teil 1' : 'Teil 2'}`,
      title: `${variant.textTitle} (${params.level})`,
      instructionsDe:
        part === 'teil1'
          ? 'Lies den Text und wähle für jede Lücke [1]–[5] die grammatikalisch richtige Lösung.'
          : 'Ergänze die Lücken mithilfe der Wortbox stilistisch und inhaltlich passend.',
      instructionsAr: 'اقرأ النص واختر الإجابة النحوية أو اللغوية الصحيحة لكل فراغ.',
      textTitle: variant.textTitle,
      clozeText: variant.clozeText,
      wordBank: variant.wordBank ? shuffleArray(variant.wordBank) : undefined,
      questions: shuffleQuestionOptions(variant.questions),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamSprachbausteinePayload;
  }

  if (params.skill === 'hoeren') {
    const part: LiveHoerenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const variant = pickVariant(HOEREN_VARIANTS[part], params.excludeTheme);
    return {
      skill: 'hoeren',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${providerFull} ${params.level} · Hören ${part.replace('teil', 'Teil ')}`,
      title: `${providerFull} ${params.level} – ${variant.theme}`,
      audioContextDe: variant.audioContextDe,
      instructionsDe: 'Starte die Audio-Wiedergabe, höre aufmerksam zu und löse alle Aussagen.',
      instructionsAr: 'شغّل التسجيل الصوتي، استمع بتركيز ثم أجب عن جميع الجمل.',
      transcript: variant.transcript,
      questions: shuffleQuestionOptions(variant.questions),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamHoerenPayload;
  }

  if (params.skill === 'schreiben') {
    const band = getLevelBand(params.level);
    const variant = pickVariant(SCHREIBEN_BANK[band], params.excludeTheme);
    return {
      skill: 'schreiben',
      provider: params.provider,
      level: params.level,
      taskType: variant.taskType,
      title: `${providerFull} ${params.level} – ${variant.title}`,
      situationDe: variant.situationDe,
      situationAr: variant.situationAr,
      instructionsDe: variant.instructionsDe,
      register: variant.register,
      minWords: variant.minWords,
      contentPoints: variant.contentPoints,
      redemittel: variant.redemittel,
      modelSolution: variant.modelSolution,
      modelSolutionNotesDe: variant.modelSolutionNotesDe,
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamSchreibenPayload;
  }

  const variant = pickVariant(SPRECHEN_VARIANTS, params.excludeTheme);
  return {
    skill: 'sprechen',
    provider: params.provider,
    level: params.level,
    title: `${providerFull} ${params.level} – ${variant.title}`,
    topicSummaryDe: variant.topicSummaryDe,
    parts: variant.parts,
    meta: { ...metaBase, theme: variant.theme },
  } satisfies LiveExamSprechenPayload;
}

/* ============================================================================
 * 3. COMPACT AUSBILDUNG & BEWERBUNGS-STUDIO GENERATOR
 * ============================================================================ */

const APPLICANTS = ['Youssef Benali', 'Salma El Idrissi', 'Amine Tahiri', 'Nadia Berrada'] as const;
const CITIES = ['München', 'Stuttgart', 'Hamburg', 'Köln', 'Frankfurt am Main', 'Nürnberg'] as const;

const COMPANIES_BY_KEYWORD: { match: RegExp; companies: readonly string[]; strengthDe: string }[] = [
  {
    match: /pflege|medizin|mfa|kranken/i,
    companies: ['Universitätsklinikum St. Marien', 'Caritas Pflegezentrum Süd', 'Klinikum am Stadtpark'],
    strengthDe: 'Empathie, Belastbarkeit im Schichtdienst und sorgfältige Dokumentation',
  },
  {
    match: /it|informatik|software/i,
    companies: ['NordTech Systems GmbH', 'AlpenCode Digital AG', 'RheinData Solutions GmbH'],
    strengthDe: 'analytisches Denken, saubere Problemlösung und schnelle Einarbeitung in neue Technologien',
  },
  {
    match: /handwerk|elektr|mechatronik|kfz|bau/i,
    companies: ['Meisterbetrieb Weber & Söhne GmbH', 'SüdTec Energie- & Gebäudetechnik', 'AutoHaus Berger GmbH'],
    strengthDe: 'handwerkliches Geschick, Präzision und Sicherheitsbewusstsein',
  },
  {
    match: /gastro|hotel|koch/i,
    companies: ['Grand Hotel Sonnenhof', 'Alpenblick Gastronomie GmbH', 'Parkhotel Residenz'],
    strengthDe: 'Gastfreundschaft, Organisationstalent und ruhiges Arbeiten auch zu Stoßzeiten',
  },
];

export function generateLocalCareerStudioPack(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
}): LiveCareerStudioPayload {
  const profession = params.profession.trim().slice(0, 120) || 'Pflegefachkraft / Krankenpflege';
  const applicantName = APPLICANTS[Math.floor(Math.random() * APPLICANTS.length)];
  const city = CITIES[Math.floor(Math.random() * CITIES.length)];
  const matchedProfile = COMPANIES_BY_KEYWORD.find((entry) => entry.match.test(profession));
  const companyPool = matchedProfile?.companies ?? [
    'Mittelstand Gruppe Deutschland GmbH',
    'RheinMain Service AG',
    'ZukunftWerk Ausbildungsbetrieb GmbH',
  ];
  const companyName = companyPool[Math.floor(Math.random() * companyPool.length)];
  const strengthDe =
    matchedProfile?.strengthDe ?? 'Zuverlässigkeit, Teamgeist und hohe Lernbereitschaft';

  const anschreibenSubject = `Bewerbung um einen Ausbildungsplatz als ${profession}`;
  const anschreibenBody = `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Stellenausschreibung für die Ausbildung als ${profession} bei ${companyName} in ${city} gelesen. Da ich mich intensiv auf eine berufliche Zukunft in Deutschland vorbereite und mein Deutsch bereits auf dem Niveau ${params.targetLevel} beherrsche, bewerbe ich mich hiermit mit großer Motivation bei Ihrem Unternehmen.

In meinen bisherigen Praktika und Projekten habe ich gelernt, strukturiert, verantwortungsbewusst und teamorientiert zu arbeiten. Zu meinen besonderen Stärken zählen ${strengthDe}. Die praxisnahe duale Ausbildung in Deutschland bietet mir die ideale Verbindung aus fundierter Theorie und direkter Anwendung im Betrieb.

Gern überzeuge ich Sie in einem persönlichen oder digitalen Vorstellungsgespräch von meiner Motivation und Einsatzbereitschaft. Über eine positive Rückmeldung freue ich mich sehr.

Mit freundlichen Grüßen

${applicantName}`;

  const interviewPool = shuffleArray([
    {
      questionDe: `Warum möchten Sie ausgerechnet eine Ausbildung als ${profession} in Deutschland machen?`,
      tipAr: 'اربط إجابتك بشغفك بالمهنة وجودة نظام التكوين المزدوج (Ausbildung) في ألمانيا.',
      sampleAnswerDe: `Mich begeistert an dem Beruf ${profession} die praxisnahe Arbeit mit klaren Ergebnissen. Das deutsche duale System verbindet Berufsschule und Betrieb optimal, sodass ich von Anfang an echte Erfahrung sammeln kann.`,
      followUpDe: 'Welche Aufgaben reizen Sie in diesem Beruf besonders?',
    },
    {
      questionDe: 'Was wissen Sie bereits über unser Unternehmen?',
      tipAr: 'اذكر اسم الشركة والمدينة ونقطة قوة حقيقية عنها لإظهار جديتك.',
      sampleAnswerDe: `${companyName} in ${city} steht für hohe Ausbildungsqualität und ein modernes Teamumfeld. Besonders angesprochen hat mich die gute Begleitung der Auszubildenden.`,
      followUpDe: 'Wie stellen Sie sich Ihren Arbeitsalltag bei uns vor?',
    },
    {
      questionDe: 'Was sind Ihre größten Stärken — und woran arbeiten Sie noch?',
      tipAr: 'اذكر نقطتي قوة عمليتين ونقطة تطوير واقعية تعمل على تحسينها حالياً.',
      sampleAnswerDe: `Meine Stärken sind ${strengthDe}. Gleichzeitig arbeite ich täglich weiter an meinem Fachwortschatz auf Deutsch, um im Team noch sicherer zu kommunizieren.`,
      followUpDe: 'Können Sie ein konkretes Beispiel für Ihre Zuverlässigkeit nennen?',
    },
    {
      questionDe: 'Wie gehen Sie mit Stress oder anspruchsvollen Situationen im Team um?',
      tipAr: 'أظهر هدوءك وتنظيمك واستعدادك لطلب المساعدة والتعاون مع الفريق.',
      sampleAnswerDe: 'Ich bleibe ruhig, priorisiere die wichtigsten Aufgaben Schritt für Schritt und stimme mich kurz mit meinen Kolleginnen und Kollegen ab.',
      followUpDe: 'Wie reagieren Sie auf konstruktive Kritik von Vorgesetzten?',
    },
    {
      questionDe: 'Wo sehen Sie sich nach dem erfolgreichen Abschluss Ihrer Ausbildung?',
      tipAr: 'عبّر عن رغبتك في الاستقرار المهني والتطور داخل نفس الشركة بعد التخرج.',
      sampleAnswerDe: `Nach dem Abschluss möchte ich gern als qualifizierte Fachkraft im Bereich ${profession} bei ${companyName} weiterarbeiten und mich langfristig fachlich spezialisieren.`,
      followUpDe: 'Wären Sie auch offen für spätere Weiterbildungen?',
    },
  ]);

  return {
    profession,
    targetLevel: params.targetLevel,
    applicantName,
    companyName,
    city,
    anschreibenSubject,
    anschreibenBody,
    anschreibenTipsAr:
      'احرص على تخصيص اسم الشركة والمدينة، وتجنب الأخطاء الإملائية، واحفظ الملف دائماً بصيغة PDF منظمة مع السيرة الذاتية.',
    lebenslaufProfileDe: `Motivierter Bewerber für die Ausbildung als ${profession} mit Deutschkenntnissen auf Niveau ${params.targetLevel}, hoher Lernbereitschaft und ausgeprägtem Teamgeist.`,
    lebenslaufSections: [
      {
        headingDe: 'Schulbildung & Qualifikation',
        entries: [
          'Abitur / Baccalauréat (Allgemeine Hochschulreife)',
          `Intensiver Deutschkurs GoGermany · Zielniveau ${params.targetLevel}`,
        ],
      },
      {
        headingDe: 'Praktika & Berufserfahrung',
        entries: [
          `Orientierungspraktikum im Bereich ${profession} (3 Monate)`,
          'Ehrenamtliche Mitarbeit in lokalen Jugend- und Bildungsprojekten',
        ],
      },
      {
        headingDe: 'Sprach- & Fachkenntnisse',
        entries: [
          `Deutsch: Niveau ${params.targetLevel} (fließend in Wort & Schrift)`,
          'Arabisch (Muttersprache), Französisch & Englisch (gut)',
          'MS Office, digitale Dokumentation & sorgfältige Arbeitsorganisation',
        ],
      },
      {
        headingDe: 'Stärken & Motivation',
        entries: [
          strengthDe,
          `Hohe Bereitschaft zum Umzug nach ${city} und langfristige Perspektive`,
        ],
      },
    ],
    interviewQuestions: interviewPool.map((q, idx) => ({
      id: `iq-${idx + 1}`,
      ...q,
    })),
    meta: {
      seed: createAntiRepeatSeed(),
      theme: profession,
      generatedAt: new Date().toISOString(),
      model: 'gogermany-local-engine',
    },
  };
}

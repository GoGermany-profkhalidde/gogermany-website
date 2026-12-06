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
  BASIC_HOEREN_SETS,
  BASIC_LESEN_SETS,
  BASIC_SCHREIBEN_SETS,
  BASIC_SPRACHBAUSTEINE_SETS,
  BASIC_SPRECHEN_SETS,
} from '../data/telcModelBankBasic';
import {
  MID_HOEREN_SETS,
  MID_LESEN_SETS,
  MID_SCHREIBEN_SETS,
  MID_SPRACHBAUSTEINE_SETS,
  MID_SPRECHEN_SETS,
} from '../data/telcModelBankMid';
import {
  MID_LESEN_EXTRA_SETS,
  MID_SPRACHBAUSTEINE_EXTRA_SETS,
} from '../data/telcModelBankMidExtra';
import {
  ADV_HOEREN_SETS,
  ADV_LESEN_SETS,
  ADV_SCHREIBEN_SETS,
  ADV_SPRACHBAUSTEINE_SETS,
  ADV_SPRECHEN_SETS,
} from '../data/telcModelBankAdv';
import {
  GOETHE_BASIC_HOEREN,
  GOETHE_BASIC_LESEN,
  GOETHE_BASIC_SB,
  GOETHE_BASIC_SCHREIBEN,
  GOETHE_BASIC_SPRECHEN,
  GOETHE_MID_HOEREN,
  GOETHE_MID_LESEN,
  GOETHE_MID_SB,
  GOETHE_MID_SCHREIBEN,
  GOETHE_MID_SPRECHEN,
} from '../data/goetheModelBankBasicMid';
import {
  GOETHE_ADV_HOEREN,
  GOETHE_ADV_LESEN,
  GOETHE_ADV_SB,
  GOETHE_ADV_SCHREIBEN,
  GOETHE_ADV_SPRECHEN,
} from '../data/goetheModelBankAdv';
import {
  getOesdHoerenSets,
  getOesdLesenSets,
  getOesdSchreibenSets,
  getOesdSprachbausteineSets,
  getOesdSprechenSets,
} from '../data/oesdModelBank';
import type {
  TelcHoerenSet,
  TelcLesenSet,
  TelcSchreibenSet,
  TelcSprachbausteineSet,
  TelcSprechenSet,
} from '../data/telcModelBankBasic';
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

function isAbcMultipleChoice(q: LiveExamQuestion): boolean {
  if (q.options.length !== 3) return false;
  const keys = q.options.map((o) => o.key.toLowerCase()).sort().join(',');
  return keys === 'a,b,c';
}

function isFixedOrderTruthChoice(q: LiveExamQuestion): boolean {
  if (q.options.length <= 2) return true;
  if (q.options.length === 3) {
    const keys = q.options.map((o) => o.key.toLowerCase()).sort().join(',');
    return keys === 'f,n,r';
  }
  return false;
}

function shuffleQuestionOptions(
  questions: readonly LiveExamQuestion[],
  mode: 'mc-relabel' | 'preserve-keys'
): LiveExamQuestion[] {
  return questions.map((q, idx) => {
    if (isFixedOrderTruthChoice(q)) {
      return {
        ...q,
        id: `q-${idx + 1}`,
        number: idx + 1,
        options: [...q.options],
      };
    }

    if (mode === 'mc-relabel' && isAbcMultipleChoice(q)) {
      const shuffled = shuffleArray(q.options);
      const abc = ['a', 'b', 'c'] as const;
      let nextCorrectKey = q.correctKey;
      const relabeled = shuffled.map((opt, optIdx) => {
        const newKey = abc[optIdx];
        if (opt.key.toLowerCase() === q.correctKey.toLowerCase()) {
          nextCorrectKey = newKey;
        }
        return { key: newKey, label: opt.label };
      });
      return {
        ...q,
        id: `q-${idx + 1}`,
        number: idx + 1,
        options: relabeled,
        correctKey: nextCorrectKey,
      };
    }

    const xOpt = q.options.find((o) => o.key.toLowerCase() === 'x');
    const nonX = shuffleArray(q.options.filter((o) => o.key.toLowerCase() !== 'x'));
    return {
      ...q,
      id: `q-${idx + 1}`,
      number: idx + 1,
      options: xOpt ? [...nonX, xOpt] : nonX,
    };
  });
}

function permuteKeyedList<T extends { key: string }>(
  list: readonly T[],
  questions: readonly LiveExamQuestion[]
): { list: T[]; questions: LiveExamQuestion[] } {
  const keys = list.map((item) => item.key);
  const shuffledItems = shuffleArray(list);
  const keyMap = new Map<string, string>();
  const remappedList = shuffledItems.map((item, idx) => {
    const newKey = keys[idx];
    keyMap.set(item.key, newKey);
    return { ...item, key: newKey };
  });

  const remappedQuestions = questions.map((q) => ({
    ...q,
    correctKey: keyMap.get(q.correctKey) ?? q.correctKey,
    options: q.options.map((opt) => ({
      ...opt,
      key: keyMap.get(opt.key) ?? opt.key,
    })),
  }));

  return { list: remappedList, questions: remappedQuestions };
}

function formatExamLabel(provider: LiveExamProvider, level: LiveCefrLevel): string {
  if (provider === 'telc' && level === 'A1') return 'telc Deutsch A1 (Start Deutsch 1)';
  if (provider === 'telc' && level === 'A2') return 'telc Deutsch A2 (Start Deutsch 2)';
  if (provider === 'telc' && level === 'C1') return 'telc Deutsch C1 / C1 Hochschule';
  if (provider === 'goethe' && level === 'A1') return 'Goethe-Zertifikat A1 (Start Deutsch 1)';
  if (provider === 'oesd') return `ÖSD Zertifikat ${level}`;
  return `${getProviderFullName(provider)} ${level}`;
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
 * 2. OFFICIAL MODEL TEST POOLS (TELC + GOETHE + ÖSD · A1–C2)
 * ============================================================================ */

function getLesenPool(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  part: LiveLesenPart
): readonly TelcLesenSet[] {
  const band = getLevelBand(level);
  if (provider === 'goethe') {
    return band === 'basic'
      ? GOETHE_BASIC_LESEN[part]
      : band === 'mid'
        ? GOETHE_MID_LESEN[part]
        : GOETHE_ADV_LESEN[part];
  }
  if (provider === 'oesd') {
    return getOesdLesenSets(level, part);
  }
  if (band === 'basic') return BASIC_LESEN_SETS[part];
  if (band === 'mid') return [...MID_LESEN_SETS[part], ...MID_LESEN_EXTRA_SETS[part]];
  return ADV_LESEN_SETS[part];
}

function getSprachbausteinePool(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  part: LiveSprachbausteinePart
): readonly TelcSprachbausteineSet[] {
  const band = getLevelBand(level);
  if (provider === 'goethe') {
    return band === 'basic'
      ? GOETHE_BASIC_SB[part]
      : band === 'mid'
        ? GOETHE_MID_SB[part]
        : GOETHE_ADV_SB[part];
  }
  if (provider === 'oesd') {
    return getOesdSprachbausteineSets(level, part);
  }
  if (band === 'basic') return BASIC_SPRACHBAUSTEINE_SETS[part];
  if (band === 'mid') {
    return [...MID_SPRACHBAUSTEINE_SETS[part], ...MID_SPRACHBAUSTEINE_EXTRA_SETS[part]];
  }
  return ADV_SPRACHBAUSTEINE_SETS[part];
}

function getHoerenPool(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  part: LiveHoerenPart
): readonly TelcHoerenSet[] {
  const band = getLevelBand(level);
  if (provider === 'goethe') {
    return band === 'basic'
      ? GOETHE_BASIC_HOEREN[part]
      : band === 'mid'
        ? GOETHE_MID_HOEREN[part]
        : GOETHE_ADV_HOEREN[part];
  }
  if (provider === 'oesd') {
    return getOesdHoerenSets(level, part);
  }
  return band === 'basic'
    ? BASIC_HOEREN_SETS[part]
    : band === 'mid'
      ? MID_HOEREN_SETS[part]
      : ADV_HOEREN_SETS[part];
}

function getSchreibenPool(
  provider: LiveExamProvider,
  level: LiveCefrLevel
): readonly TelcSchreibenSet[] {
  if (provider === 'goethe') {
    if (level === 'A1' || level === 'A2') return GOETHE_BASIC_SCHREIBEN[level];
    if (level === 'B1' || level === 'B2') return GOETHE_MID_SCHREIBEN[level];
    return GOETHE_ADV_SCHREIBEN[level];
  }
  if (provider === 'oesd') {
    return getOesdSchreibenSets(level);
  }
  if (level === 'A1' || level === 'A2') return BASIC_SCHREIBEN_SETS[level];
  if (level === 'B1' || level === 'B2') return MID_SCHREIBEN_SETS[level];
  return ADV_SCHREIBEN_SETS[level];
}

function getSprechenPool(
  provider: LiveExamProvider,
  level: LiveCefrLevel
): readonly TelcSprechenSet[] {
  const band = getLevelBand(level);
  if (provider === 'goethe') {
    return band === 'basic'
      ? GOETHE_BASIC_SPRECHEN
      : band === 'mid'
        ? GOETHE_MID_SPRECHEN
        : GOETHE_ADV_SPRECHEN;
  }
  if (provider === 'oesd') {
    return getOesdSprechenSets(level);
  }
  return band === 'basic'
    ? BASIC_SPRECHEN_SETS
    : band === 'mid'
      ? MID_SPRECHEN_SETS
      : ADV_SPRECHEN_SETS;
}

export function getLocalExamPoolCount(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
}): number {
  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    return getLesenPool(params.provider, params.level, part).length;
  }
  if (params.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = params.part === 'teil2' ? 'teil2' : 'teil1';
    return getSprachbausteinePool(params.provider, params.level, part).length;
  }
  if (params.skill === 'hoeren') {
    const part: LiveHoerenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    return getHoerenPool(params.provider, params.level, part).length;
  }
  if (params.skill === 'schreiben') {
    return getSchreibenPool(params.provider, params.level).length;
  }
  return getSprechenPool(params.provider, params.level).length;
}

export function generateLocalExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
}): LiveExamPayload {
  const band = getLevelBand(params.level);
  const examLabel = formatExamLabel(params.provider, params.level);
  const metaBase = {
    seed: createAntiRepeatSeed(),
    generatedAt: new Date().toISOString(),
    model: 'gogermany-local-engine',
  };

  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const bank = getLesenPool(params.provider, params.level, part);
    const variant = pickVariant(bank, params.excludeTheme);

    const hasReferenceList = Boolean(variant.referenceList && variant.referenceList.length > 0);
    const isMatchingPart =
      hasReferenceList || (params.provider === 'telc' && band === 'basic' && part === 'teil2');

    // Shuffle situation order on B1–C2 Lesen Teil 3 matching sets while keeping Anzeigen neatly ordered
    let preparedQuestions =
      band !== 'basic' && part === 'teil3' && hasReferenceList && variant.questions[0]?.targetTextLabel?.startsWith('Situation')
        ? shuffleArray(variant.questions).map((q, idx) => ({
            ...q,
            targetTextLabel: `Situation ${idx + 1}`,
          }))
        : variant.questions;

    let preparedRefList = variant.referenceList ? [...variant.referenceList] : undefined;
    if (preparedRefList && preparedRefList.length > 0) {
      const permuted = permuteKeyedList(preparedRefList, preparedQuestions);
      preparedRefList = permuted.list;
      preparedQuestions = permuted.questions;
    }

    return {
      skill: 'lesen',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${examLabel} · ${variant.partTitleDe}`,
      title: `${examLabel} – ${variant.theme}`,
      instructionsDe: variant.instructionsDe,
      instructionsAr: variant.instructionsAr,
      referenceList: preparedRefList,
      texts: [...variant.texts],
      questions: shuffleQuestionOptions(
        preparedQuestions,
        isMatchingPart ? 'preserve-keys' : 'mc-relabel'
      ),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamLesenPayload;
  }

  if (params.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = params.part === 'teil2' ? 'teil2' : 'teil1';
    const bank = getSprachbausteinePool(params.provider, params.level, part);
    const variant = pickVariant(bank, params.excludeTheme);
    const gapRange = `[1]–[${variant.questions.length}]`;

    let preparedWordBank = variant.wordBank ? [...variant.wordBank] : undefined;
    let preparedSbQuestions = variant.questions;
    if (preparedWordBank && preparedWordBank.length > 0) {
      const permuted = permuteKeyedList(preparedWordBank, preparedSbQuestions);
      preparedWordBank = permuted.list;
      preparedSbQuestions = permuted.questions;
    }

    return {
      skill: 'sprachbausteine',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${examLabel} · Sprachbausteine ${part === 'teil1' ? 'Teil 1 (Grammatik)' : 'Teil 2 (Wortschatz · Wortkasten)'}`,
      title: `${variant.textTitle} (${params.level})`,
      instructionsDe:
        part === 'teil1'
          ? `Lies den Text und wähle für jede Lücke ${gapRange} die grammatikalisch richtige Lösung (a, b oder c).`
          : `Lies den Text und ergänze die Lücken ${gapRange} mithilfe des Wortkastens (a–${preparedWordBank?.[preparedWordBank.length - 1]?.key ?? 'o'}).`,
      instructionsAr:
        part === 'teil1'
          ? `اقرأ النص واختر الإجابة النحوية الصحيحة لكل فراغ ${gapRange} (a أو b أو c).`
          : `اقرأ النص وأكمل الفراغات ${gapRange} باستخدام الكلمات المناسبة من صندوق الكلمات.`,
      textTitle: variant.textTitle,
      clozeText: variant.clozeText,
      wordBank: preparedWordBank,
      questions: shuffleQuestionOptions(
        preparedSbQuestions,
        part === 'teil2' ? 'preserve-keys' : 'mc-relabel'
      ),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamSprachbausteinePayload;
  }

  if (params.skill === 'hoeren') {
    const part: LiveHoerenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const bank = getHoerenPool(params.provider, params.level, part);
    const variant = pickVariant(bank, params.excludeTheme);

    return {
      skill: 'hoeren',
      provider: params.provider,
      level: params.level,
      part,
      partTitleDe: `${examLabel} · Hören ${part.replace('teil', 'Teil ')}`,
      title: `${examLabel} – ${variant.theme}`,
      audioContextDe: variant.audioContextDe,
      instructionsDe:
        'Starte die Audio-Wiedergabe, höre aufmerksam zu und löse alle Aussagen. Das Transkript lässt sich zur Kontrolle einblenden.',
      instructionsAr:
        'شغّل التسجيل الصوتي، استمع بتركيز ثم أجب عن جميع الأسئلة. يمكنك إظهار النص للمراجعة بعد الحل.',
      transcript: [...variant.transcript],
      questions: shuffleQuestionOptions(variant.questions, 'mc-relabel'),
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamHoerenPayload;
  }

  if (params.skill === 'schreiben') {
    const bank = getSchreibenPool(params.provider, params.level);
    const variant = pickVariant(bank, params.excludeTheme);

    return {
      skill: 'schreiben',
      provider: params.provider,
      level: params.level,
      taskType: variant.taskType,
      title: `${examLabel} – ${variant.title}`,
      situationDe: variant.situationDe,
      situationAr: variant.situationAr,
      instructionsDe: variant.instructionsDe,
      register: variant.register,
      minWords: variant.minWords,
      contentPoints: [...variant.contentPoints],
      redemittel: variant.redemittel.map((r) => ({ category: r.category, phrases: [...r.phrases] })),
      modelSolution: variant.modelSolution,
      modelSolutionNotesDe: variant.modelSolutionNotesDe,
      meta: { ...metaBase, theme: variant.theme },
    } satisfies LiveExamSchreibenPayload;
  }

  const sprechenBank = getSprechenPool(params.provider, params.level);
  const variant = pickVariant(sprechenBank, params.excludeTheme);

  return {
    skill: 'sprechen',
    provider: params.provider,
    level: params.level,
    title: `${examLabel} – ${variant.title}`,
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

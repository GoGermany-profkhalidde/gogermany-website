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
  LiveExamSprechenPart,
  LiveExamSprechenPayload,
  LiveExamTextCard,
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
 * 2. OFFICIAL EXAM SPECS, LOCALSTORAGE TRACKING & MODULAR MIXING ENGINE (A1–C2)
 * ============================================================================ */

export const EXAM_MIXER_STORAGE_KEY = 'gogermany_exam_mixer_seen_v1';

export interface ExamMixerStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface OfficialExamSpec {
  durationMinutes: number;
  maxPoints: number;
  sectionLabelDe: string;
  passThresholdPercent: number;
}

export function getOfficialExamSpec(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  skill: LiveExamSkill,
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart
): OfficialExamSpec {
  const passThresholdPercent = 60;

  if (provider === 'telc') {
    if (level === 'A1') {
      if (skill === 'lesen') {
        return { durationMinutes: 25, maxPoints: 5, sectionLabelDe: 'Lesen · 25 Min. (Teil 1–3 gesamt 15 Pkt.)', passThresholdPercent };
      }
      if (skill === 'sprachbausteine') {
        return { durationMinutes: 25, maxPoints: 10, sectionLabelDe: 'Wortschatz & Struktur · 25 Min.', passThresholdPercent };
      }
      if (skill === 'hoeren') {
        return { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'Hören · 20 Min.', passThresholdPercent };
      }
      if (skill === 'schreiben') {
        return { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'Schreiben · 20 Min.', passThresholdPercent };
      }
      return { durationMinutes: 15, maxPoints: 15, sectionLabelDe: 'Sprechen · 15 Min.', passThresholdPercent };
    }
    if (level === 'A2') {
      if (skill === 'lesen') {
        return { durationMinutes: 30, maxPoints: 5, sectionLabelDe: 'Lesen · 30 Min. (Teil 1–3 gesamt 15 Pkt.)', passThresholdPercent };
      }
      if (skill === 'sprachbausteine') {
        return { durationMinutes: 30, maxPoints: 10, sectionLabelDe: 'Wortschatz & Struktur · 30 Min.', passThresholdPercent };
      }
      if (skill === 'hoeren') {
        return { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'Hören · 20 Min.', passThresholdPercent };
      }
      if (skill === 'schreiben') {
        return { durationMinutes: 30, maxPoints: 15, sectionLabelDe: 'Schreiben · 30 Min.', passThresholdPercent };
      }
      return { durationMinutes: 15, maxPoints: 15, sectionLabelDe: 'Sprechen · 15 Min.', passThresholdPercent };
    }
    if (level === 'B1') {
      if (skill === 'lesen') {
        return { durationMinutes: 90, maxPoints: 25, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'sprachbausteine') {
        return { durationMinutes: 90, maxPoints: 15, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'hoeren') {
        return { durationMinutes: 30, maxPoints: 25, sectionLabelDe: 'Hören · 30 Min.', passThresholdPercent };
      }
      if (skill === 'schreiben') {
        return { durationMinutes: 30, maxPoints: 45, sectionLabelDe: 'Schreiben · 30 Min.', passThresholdPercent };
      }
      return { durationMinutes: 15, maxPoints: 75, sectionLabelDe: 'Sprechen · 15 Min.', passThresholdPercent };
    }
    if (level === 'B2') {
      if (skill === 'lesen') {
        return { durationMinutes: 90, maxPoints: 25, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'sprachbausteine') {
        return { durationMinutes: 90, maxPoints: 15, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'hoeren') {
        return { durationMinutes: 20, maxPoints: 25, sectionLabelDe: 'Hören · 20 Min.', passThresholdPercent };
      }
      if (skill === 'schreiben') {
        return { durationMinutes: 30, maxPoints: 45, sectionLabelDe: 'Schreiben · 30 Min.', passThresholdPercent };
      }
      return { durationMinutes: 15, maxPoints: 75, sectionLabelDe: 'Sprechen · 15 Min.', passThresholdPercent };
    }
    if (level === 'C1') {
      if (skill === 'lesen') {
        return { durationMinutes: 90, maxPoints: 24, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'sprachbausteine') {
        return { durationMinutes: 90, maxPoints: 22, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
      }
      if (skill === 'hoeren') {
        return { durationMinutes: 40, maxPoints: 48, sectionLabelDe: 'Hören · 40 Min.', passThresholdPercent };
      }
      if (skill === 'schreiben') {
        return { durationMinutes: 70, maxPoints: 48, sectionLabelDe: 'Schreiben · 70 Min.', passThresholdPercent };
      }
      return { durationMinutes: 16, maxPoints: 48, sectionLabelDe: 'Sprechen · 16 Min.', passThresholdPercent };
    }
    // telc C2
    if (skill === 'lesen') {
      return { durationMinutes: 90, maxPoints: 25, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
    }
    if (skill === 'sprachbausteine') {
      return { durationMinutes: 90, maxPoints: 20, sectionLabelDe: 'Lesen & Sprachbausteine · 90 Min.', passThresholdPercent };
    }
    if (skill === 'hoeren') {
      return { durationMinutes: 40, maxPoints: 30, sectionLabelDe: 'Hören · 40 Min.', passThresholdPercent };
    }
    if (skill === 'schreiben') {
      return { durationMinutes: 80, maxPoints: 45, sectionLabelDe: 'Schreiben · 80 Min.', passThresholdPercent };
    }
    return { durationMinutes: 20, maxPoints: 60, sectionLabelDe: 'Sprechen · 20 Min.', passThresholdPercent };
  }

  if (provider === 'goethe') {
    if (level === 'A1') {
      const map: Record<LiveExamSkill, OfficialExamSpec> = {
        lesen: { durationMinutes: 25, maxPoints: 15, sectionLabelDe: 'Goethe A1 Lesen · 25 Min.', passThresholdPercent },
        sprachbausteine: { durationMinutes: 25, maxPoints: 15, sectionLabelDe: 'Goethe A1 Strukturen · 25 Min.', passThresholdPercent },
        hoeren: { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'Goethe A1 Hören · 20 Min.', passThresholdPercent },
        schreiben: { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'Goethe A1 Schreiben · 20 Min.', passThresholdPercent },
        sprechen: { durationMinutes: 15, maxPoints: 15, sectionLabelDe: 'Goethe A1 Sprechen · 15 Min.', passThresholdPercent },
      };
      return map[skill];
    }
    if (level === 'A2') {
      const map: Record<LiveExamSkill, OfficialExamSpec> = {
        lesen: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe A2 Lesen · 30 Min.', passThresholdPercent },
        sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe A2 Strukturen · 30 Min.', passThresholdPercent },
        hoeren: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe A2 Hören · 30 Min.', passThresholdPercent },
        schreiben: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe A2 Schreiben · 30 Min.', passThresholdPercent },
        sprechen: { durationMinutes: 15, maxPoints: 25, sectionLabelDe: 'Goethe A2 Sprechen · 15 Min.', passThresholdPercent },
      };
      return map[skill];
    }
    if (level === 'B1') {
      const map: Record<LiveExamSkill, OfficialExamSpec> = {
        lesen: { durationMinutes: 65, maxPoints: 30, sectionLabelDe: 'Goethe B1 Modul Lesen · 65 Min.', passThresholdPercent },
        sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe B1 Wortschatz & Struktur · 30 Min.', passThresholdPercent },
        hoeren: { durationMinutes: 40, maxPoints: 30, sectionLabelDe: 'Goethe B1 Modul Hören · 40 Min.', passThresholdPercent },
        schreiben: { durationMinutes: 60, maxPoints: 100, sectionLabelDe: 'Goethe B1 Modul Schreiben · 60 Min.', passThresholdPercent },
        sprechen: { durationMinutes: 15, maxPoints: 100, sectionLabelDe: 'Goethe B1 Modul Sprechen · 15 Min.', passThresholdPercent },
      };
      return map[skill];
    }
    if (level === 'B2') {
      const map: Record<LiveExamSkill, OfficialExamSpec> = {
        lesen: { durationMinutes: 65, maxPoints: 30, sectionLabelDe: 'Goethe B2 Modul Lesen · 65 Min.', passThresholdPercent },
        sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe B2 Wortschatz & Struktur · 30 Min.', passThresholdPercent },
        hoeren: { durationMinutes: 40, maxPoints: 30, sectionLabelDe: 'Goethe B2 Modul Hören · 40 Min.', passThresholdPercent },
        schreiben: { durationMinutes: 75, maxPoints: 100, sectionLabelDe: 'Goethe B2 Modul Schreiben · 75 Min.', passThresholdPercent },
        sprechen: { durationMinutes: 15, maxPoints: 100, sectionLabelDe: 'Goethe B2 Modul Sprechen · 15 Min.', passThresholdPercent },
      };
      return map[skill];
    }
    if (level === 'C1') {
      const map: Record<LiveExamSkill, OfficialExamSpec> = {
        lesen: { durationMinutes: 65, maxPoints: 30, sectionLabelDe: 'Goethe C1 Modul Lesen · 65 Min.', passThresholdPercent },
        sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe C1 Strukturen · 30 Min.', passThresholdPercent },
        hoeren: { durationMinutes: 40, maxPoints: 30, sectionLabelDe: 'Goethe C1 Modul Hören · 40 Min.', passThresholdPercent },
        schreiben: { durationMinutes: 75, maxPoints: 100, sectionLabelDe: 'Goethe C1 Modul Schreiben · 75 Min.', passThresholdPercent },
        sprechen: { durationMinutes: 20, maxPoints: 100, sectionLabelDe: 'Goethe C1 Modul Sprechen · 20 Min.', passThresholdPercent },
      };
      return map[skill];
    }
    const mapC2: Record<LiveExamSkill, OfficialExamSpec> = {
      lesen: { durationMinutes: 80, maxPoints: 30, sectionLabelDe: 'Goethe C2 Modul Lesen · 80 Min.', passThresholdPercent },
      sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'Goethe C2 Strukturen · 30 Min.', passThresholdPercent },
      hoeren: { durationMinutes: 35, maxPoints: 30, sectionLabelDe: 'Goethe C2 Modul Hören · 35 Min.', passThresholdPercent },
      schreiben: { durationMinutes: 80, maxPoints: 100, sectionLabelDe: 'Goethe C2 Modul Schreiben · 80 Min.', passThresholdPercent },
      sprechen: { durationMinutes: 15, maxPoints: 100, sectionLabelDe: 'Goethe C2 Modul Sprechen · 15 Min.', passThresholdPercent },
    };
    return mapC2[skill];
  }

  // ÖSD (Österreichisches Sprachdiplom Deutsch)
  const oesdPartSuffix = part ? ` (${part.replace('teil', 'Teil ')})` : '';
  if (level === 'A1') {
    const map: Record<LiveExamSkill, OfficialExamSpec> = {
      lesen: { durationMinutes: 25, maxPoints: 20, sectionLabelDe: `ÖSD A1 Lesen${oesdPartSuffix} · 25 Min.`, passThresholdPercent },
      sprachbausteine: { durationMinutes: 20, maxPoints: 15, sectionLabelDe: 'ÖSD A1 Strukturen · 20 Min.', passThresholdPercent },
      hoeren: { durationMinutes: 15, maxPoints: 20, sectionLabelDe: 'ÖSD A1 Hören · 15 Min.', passThresholdPercent },
      schreiben: { durationMinutes: 20, maxPoints: 20, sectionLabelDe: 'ÖSD A1 Schreiben · 20 Min.', passThresholdPercent },
      sprechen: { durationMinutes: 10, maxPoints: 30, sectionLabelDe: 'ÖSD A1 Sprechen · 10 Min.', passThresholdPercent },
    };
    return map[skill];
  }
  if (level === 'A2') {
    const map: Record<LiveExamSkill, OfficialExamSpec> = {
      lesen: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: `ÖSD A2 Lesen${oesdPartSuffix} · 30 Min.`, passThresholdPercent },
      sprachbausteine: { durationMinutes: 25, maxPoints: 15, sectionLabelDe: 'ÖSD A2 Strukturen · 25 Min.', passThresholdPercent },
      hoeren: { durationMinutes: 20, maxPoints: 20, sectionLabelDe: 'ÖSD A2 Hören · 20 Min.', passThresholdPercent },
      schreiben: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'ÖSD A2 Schreiben · 30 Min.', passThresholdPercent },
      sprechen: { durationMinutes: 10, maxPoints: 30, sectionLabelDe: 'ÖSD A2 Sprechen · 10 Min.', passThresholdPercent },
    };
    return map[skill];
  }
  if (level === 'B1') {
    const map: Record<LiveExamSkill, OfficialExamSpec> = {
      lesen: { durationMinutes: 65, maxPoints: 25, sectionLabelDe: `ÖSD B1 Lesen${oesdPartSuffix} · 65 Min.`, passThresholdPercent },
      sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'ÖSD B1 Wortschatz & Struktur · 30 Min.', passThresholdPercent },
      hoeren: { durationMinutes: 40, maxPoints: 25, sectionLabelDe: 'ÖSD B1 Hören · 40 Min.', passThresholdPercent },
      schreiben: { durationMinutes: 60, maxPoints: 30, sectionLabelDe: 'ÖSD B1 Schreiben · 60 Min.', passThresholdPercent },
      sprechen: { durationMinutes: 15, maxPoints: 30, sectionLabelDe: 'ÖSD B1 Sprechen · 15 Min.', passThresholdPercent },
    };
    return map[skill];
  }
  if (level === 'B2') {
    const map: Record<LiveExamSkill, OfficialExamSpec> = {
      lesen: { durationMinutes: 90, maxPoints: 20, sectionLabelDe: `ÖSD B2 Lesen${oesdPartSuffix} · 90 Min.`, passThresholdPercent },
      sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'ÖSD B2 Wortschatz & Struktur · 30 Min.', passThresholdPercent },
      hoeren: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: 'ÖSD B2 Hören · 30 Min.', passThresholdPercent },
      schreiben: { durationMinutes: 90, maxPoints: 30, sectionLabelDe: 'ÖSD B2 Schreiben · 90 Min.', passThresholdPercent },
      sprechen: { durationMinutes: 15, maxPoints: 30, sectionLabelDe: 'ÖSD B2 Sprechen · 15 Min.', passThresholdPercent },
    };
    return map[skill];
  }
  const advDurationHoeren = 40;
  const advMaxLesen = level === 'C2' ? 25 : 20;
  const mapAdv: Record<LiveExamSkill, OfficialExamSpec> = {
    lesen: { durationMinutes: 90, maxPoints: advMaxLesen, sectionLabelDe: `ÖSD ${level} Lesen${oesdPartSuffix} · 90 Min.`, passThresholdPercent },
    sprachbausteine: { durationMinutes: 30, maxPoints: 20, sectionLabelDe: `ÖSD ${level} Strukturen · 30 Min.`, passThresholdPercent },
    hoeren: { durationMinutes: advDurationHoeren, maxPoints: advMaxLesen, sectionLabelDe: `ÖSD ${level} Hören · ${advDurationHoeren} Min.`, passThresholdPercent },
    schreiben: { durationMinutes: 90, maxPoints: 30, sectionLabelDe: `ÖSD ${level} Schreiben · 90 Min.`, passThresholdPercent },
    sprechen: { durationMinutes: 20, maxPoints: 30, sectionLabelDe: `ÖSD ${level} Sprechen · 20 Min.`, passThresholdPercent },
  };
  return mapAdv[skill];
}

function resolveMixerStorage(custom?: ExamMixerStorage): ExamMixerStorage | null {
  if (custom) return custom;
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function readSeenState(storage: ExamMixerStorage | null): Record<string, string[]> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(EXAM_MIXER_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, string[]> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(val)) {
        clean[key] = val.filter((entry): entry is string => typeof entry === 'string');
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function writeSeenState(storage: ExamMixerStorage | null, state: Record<string, string[]>): void {
  if (!storage) return;
  try {
    storage.setItem(EXAM_MIXER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

function makeBucketKey(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  skill: LiveExamSkill,
  sub?: string
): string {
  return sub ? `${provider}:${level}:${skill}:${sub}` : `${provider}:${level}:${skill}`;
}

interface PoolUnit {
  unitId: string;
  sourceTheme: string;
  dedupeKey?: string;
}

function pickFromModularPool<T extends PoolUnit>(params: {
  pool: readonly T[];
  count: number;
  bucketKey: string;
  storage: ExamMixerStorage | null;
  excludeIds?: ReadonlySet<string>;
  excludeTheme?: string;
  preferDistinctThemes?: boolean;
}): T[] {
  const {
    pool,
    count,
    bucketKey,
    storage,
    excludeIds,
    excludeTheme,
    preferDistinctThemes = true,
  } = params;
  if (pool.length === 0 || count <= 0) return [];

  const state = readSeenState(storage);
  const seenList = state[bucketKey] ?? [];
  const seenSet = new Set<string>(seenList);

  const pickDistinctBatch = (
    candidates: readonly T[],
    needed: number,
    alreadyPicked: readonly T[]
  ): T[] => {
    if (needed <= 0 || candidates.length === 0) return [];
    const usedIds = new Set(alreadyPicked.map((item) => item.unitId));
    const usedDedupe = new Set(
      alreadyPicked.map((item) => item.dedupeKey).filter((k): k is string => Boolean(k))
    );
    const usedThemes = new Set(alreadyPicked.map((item) => item.sourceTheme));

    const shuffled = shuffleArray(candidates);
    const chosen: T[] = [];

    const trySelect = (enforceThemeDiversity: boolean, enforceExcludeTheme: boolean) => {
      for (const item of shuffled) {
        if (chosen.length >= needed) break;
        if (usedIds.has(item.unitId)) continue;
        if (item.dedupeKey && usedDedupe.has(item.dedupeKey)) continue;
        if (enforceExcludeTheme && excludeTheme && item.sourceTheme === excludeTheme) continue;
        if (enforceThemeDiversity && preferDistinctThemes && usedThemes.has(item.sourceTheme)) continue;
        chosen.push(item);
        usedIds.add(item.unitId);
        if (item.dedupeKey) usedDedupe.add(item.dedupeKey);
        usedThemes.add(item.sourceTheme);
      }
    };

    trySelect(true, true);
    if (chosen.length < needed) trySelect(false, true);
    if (chosen.length < needed) trySelect(false, false);
    return chosen;
  };

  const notExcluded = excludeIds && excludeIds.size > 0
    ? pool.filter((item) => !excludeIds.has(item.unitId))
    : [...pool];
  const baseEligible = notExcluded.length >= count ? notExcluded : [...pool];

  const unseenCandidates = baseEligible.filter((item) => !seenSet.has(item.unitId));
  let selected = pickDistinctBatch(unseenCandidates, count, []);
  let wrappedAround = false;

  if (selected.length < count) {
    wrappedAround = true;
    // Pool exhausted: cycle cleanly while avoiding items already selected or explicitly excluded
    const remainingNeeded = count - selected.length;
    const refillCandidates = baseEligible.filter(
      (item) => !selected.some((s) => s.unitId === item.unitId)
    );
    const extra = pickDistinctBatch(refillCandidates, remainingNeeded, selected);
    selected = [...selected, ...extra];
    if (selected.length < count) {
      const lastResort = pool.filter((item) => !selected.some((s) => s.unitId === item.unitId));
      selected = [...selected, ...pickDistinctBatch(lastResort, count - selected.length, selected)];
    }
  }

  if (storage && selected.length > 0) {
    const newIds = selected.map((item) => item.unitId);
    const nextSeen = wrappedAround
      ? Array.from(new Set(newIds))
      : Array.from(new Set([...seenList, ...newIds]));
    state[bucketKey] = nextSeen;
    writeSeenState(storage, state);
  }

  return selected;
}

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

/* ---------- Modular Pool Extractors & Recombinators ---------- */

interface ModularLesen1Unit extends PoolUnit {
  text: LiveExamTextCard;
  headingText: string;
  explanationDe: string;
  explanationAr: string;
}

function isModularLesen1Bank(bank: readonly TelcLesenSet[]): boolean {
  if (bank.length < 2) return false;
  const sample = bank[0];
  return (
    sample.texts.length === 5 &&
    sample.questions.length === 5 &&
    Boolean(sample.referenceList && sample.referenceList.length >= 7) &&
    sample.questions.every((q, idx) => q.targetTextLabel === `Text ${idx + 1}`)
  );
}

function extractLesen1Units(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  bank: readonly TelcLesenSet[]
): { units: ModularLesen1Unit[]; distractors: string[]; targetHeadingCount: number } {
  const units: ModularLesen1Unit[] = [];
  const seenHeadings = new Set<string>();
  const distractorSet = new Set<string>();
  const targetHeadingCount = bank[0]?.referenceList?.length ?? 10;

  bank.forEach((set, setIdx) => {
    const refMap = new Map<string, string>(
      (set.referenceList ?? []).map((r) => [r.key, r.text])
    );
    const usedKeys = new Set<string>();

    set.questions.forEach((q, qIdx) => {
      const textCard = set.texts[qIdx];
      const headingText = refMap.get(q.correctKey);
      usedKeys.add(q.correctKey);
      if (!textCard || !headingText) return;
      const normHeading = headingText.trim().toLowerCase();
      if (seenHeadings.has(normHeading)) return;
      seenHeadings.add(normHeading);

      units.push({
        unitId: `${provider}:${level}:lesen:teil1:u:${setIdx}-${qIdx}`,
        sourceTheme: set.theme,
        dedupeKey: normHeading,
        text: textCard,
        headingText,
        explanationDe: q.explanationDe,
        explanationAr: q.explanationAr,
      });
    });

    (set.referenceList ?? []).forEach((r) => {
      if (!usedKeys.has(r.key)) {
        distractorSet.add(r.text);
      }
    });
  });

  return {
    units,
    distractors: Array.from(distractorSet),
    targetHeadingCount,
  };
}

function buildModularLesenTeil1Mix(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  examLabel: string;
  bank: readonly TelcLesenSet[];
  storage: ExamMixerStorage | null;
  excludeTheme?: string;
  excludeModuleIds?: ReadonlySet<string>;
  spec: OfficialExamSpec;
  metaBase: { seed: string; generatedAt: string; model: string };
}): LiveExamLesenPayload {
  const { provider, level, examLabel, bank, storage, excludeTheme, excludeModuleIds, spec, metaBase } = params;
  const template = bank[0];
  const { units, distractors, targetHeadingCount } = extractLesen1Units(provider, level, bank);
  const bucketKey = makeBucketKey(provider, level, 'lesen', 'teil1');

  const chosen = pickFromModularPool({
    pool: units,
    count: 5,
    bucketKey,
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme,
    preferDistinctThemes: true,
  });

  const chosenHeadingSet = new Set(chosen.map((u) => u.headingText.trim().toLowerCase()));
  const distractorNeeded = Math.max(2, targetHeadingCount - chosen.length);

  const cleanPureDistractors = shuffleArray(
    distractors.filter((d) => !chosenHeadingSet.has(d.trim().toLowerCase()))
  );
  const extraFallbackDistractors = shuffleArray(
    units
      .map((u) => u.headingText)
      .filter((h) => !chosenHeadingSet.has(h.trim().toLowerCase()))
  );

  const chosenDistractors: string[] = [];
  for (const cand of [...cleanPureDistractors, ...extraFallbackDistractors]) {
    if (chosenDistractors.length >= distractorNeeded) break;
    const norm = cand.trim().toLowerCase();
    if (!chosenHeadingSet.has(norm) && !chosenDistractors.some((d) => d.trim().toLowerCase() === norm)) {
      chosenDistractors.push(cand);
    }
  }

  const allKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
  const rawHeadings = [...chosen.map((u) => u.headingText), ...chosenDistractors];
  const rawRefList = rawHeadings.map((text, idx) => ({
    key: allKeys[idx] ?? `h${idx + 1}`,
    text,
  }));

  const rawTexts: LiveExamTextCard[] = chosen.map((u, idx) => ({
    id: `t-${idx + 1}`,
    label: `Text ${idx + 1}`,
    title: u.text.title,
    body: u.text.body,
  }));

  const rawQuestions: LiveExamQuestion[] = chosen.map((u, idx) => {
    const correctKey = rawRefList[idx].key;
    const otherRefs = shuffleArray(rawRefList.filter((r) => r.key !== correctKey)).slice(0, 3);
    const options = [rawRefList[idx], ...otherRefs].map((r) => ({
      key: r.key,
      label: r.text,
    }));
    const newNum = idx + 1;
    const rewrittenDe = u.explanationDe.replace(/\bText\s+[1-5]\b/g, `Text ${newNum}`);
    const rewrittenAr = u.explanationAr.replace(/النص\s+[1-5]/g, `النص ${newNum}`);
    const lastKey = rawRefList[rawRefList.length - 1]?.key ?? 'j';

    return {
      id: `q-${newNum}`,
      number: newNum,
      targetTextLabel: `Text ${newNum}`,
      prompt: `Welche Überschrift (a–${lastKey}) passt am besten zu Text ${newNum}?`,
      options,
      correctKey,
      explanationDe: rewrittenDe,
      explanationAr: rewrittenAr,
    };
  });

  const permuted = permuteKeyedList(rawRefList, rawQuestions);
  const shuffledQuestions = shuffleQuestionOptions(permuted.questions, 'preserve-keys');

  const shortTitles = chosen.slice(0, 2).map((u) => u.text.title);
  let mixTheme = `Modular-Mix: ${shortTitles.join(' · ')} (+3 Texte)`;
  if (excludeTheme && mixTheme === excludeTheme && chosen[2]) {
    mixTheme = `Modular-Mix: ${chosen[1].text.title} · ${chosen[2].text.title} (+3 Texte)`;
  }

  return {
    skill: 'lesen',
    provider,
    level,
    part: 'teil1',
    partTitleDe: `${examLabel} · ${template.partTitleDe}`,
    title: `${examLabel} – ${mixTheme}`,
    instructionsDe: template.instructionsDe,
    instructionsAr: template.instructionsAr,
    referenceList: permuted.list,
    texts: rawTexts,
    questions: shuffledQuestions,
    meta: {
      ...metaBase,
      theme: mixTheme,
      officialDurationMinutes: spec.durationMinutes,
      officialMaxPoints: spec.maxPoints,
      officialSectionLabelDe: spec.sectionLabelDe,
      passThresholdPercent: spec.passThresholdPercent,
      moduleIds: chosen.map((u) => u.unitId),
      isModularMix: true,
      poolSize: units.length,
    },
  };
}

interface ModularLesen3Pair extends PoolUnit {
  adTitle: string;
  adBody: string;
  prompt: string;
  explanationDe: string;
  explanationAr: string;
}

interface ModularLesen3Filler extends PoolUnit {
  adTitle: string;
  adBody: string;
}

interface ModularLesen3X extends PoolUnit {
  prompt: string;
  explanationDe: string;
  explanationAr: string;
}

const AD_LETTERS_12 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const;

function isModularLesen3Bank(bank: readonly TelcLesenSet[]): boolean {
  if (bank.length < 2) return false;
  const sample = bank[0];
  return (
    sample.texts.length === 12 &&
    sample.questions.length === 10 &&
    sample.texts.every((t) => t.label.startsWith('Anzeige ')) &&
    sample.questions.some((q) => q.correctKey.toLowerCase() === 'x')
  );
}

function extractLesen3Pools(
  provider: LiveExamProvider,
  level: LiveCefrLevel,
  bank: readonly TelcLesenSet[]
): {
  pairs: ModularLesen3Pair[];
  fillers: ModularLesen3Filler[];
  xSituations: ModularLesen3X[];
} {
  const pairs: ModularLesen3Pair[] = [];
  const fillers: ModularLesen3Filler[] = [];
  const xSituations: ModularLesen3X[] = [];

  bank.forEach((set, setIdx) => {
    const adByLetter = new Map<string, LiveExamTextCard>();
    set.texts.forEach((t) => {
      const letter = t.label.replace(/^Anzeige\s+/i, '').trim().toUpperCase();
      adByLetter.set(letter, t);
    });

    const referencedLetters = new Set<string>();

    set.questions.forEach((q, qIdx) => {
      const key = q.correctKey.trim();
      if (key.toLowerCase() === 'x') {
        xSituations.push({
          unitId: `${provider}:${level}:lesen:teil3:x:${setIdx}-${qIdx}`,
          sourceTheme: set.theme,
          dedupeKey: q.prompt.trim().toLowerCase(),
          prompt: q.prompt,
          explanationDe: q.explanationDe,
          explanationAr: q.explanationAr,
        });
        return;
      }
      const upperKey = key.toUpperCase();
      const matchedAd = adByLetter.get(upperKey);
      if (!matchedAd) return;
      referencedLetters.add(upperKey);
      pairs.push({
        unitId: `${provider}:${level}:lesen:teil3:p:${setIdx}-${qIdx}`,
        sourceTheme: set.theme,
        dedupeKey: matchedAd.title.trim().toLowerCase(),
        adTitle: matchedAd.title,
        adBody: matchedAd.body,
        prompt: q.prompt,
        explanationDe: q.explanationDe,
        explanationAr: q.explanationAr,
      });
    });

    adByLetter.forEach((ad, letter) => {
      if (!referencedLetters.has(letter)) {
        fillers.push({
          unitId: `${provider}:${level}:lesen:teil3:f:${setIdx}-${letter}`,
          sourceTheme: set.theme,
          dedupeKey: ad.title.trim().toLowerCase(),
          adTitle: ad.title,
          adBody: ad.body,
        });
      }
    });
  });

  return { pairs, fillers, xSituations };
}

function buildModularLesenTeil3Mix(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  examLabel: string;
  bank: readonly TelcLesenSet[];
  storage: ExamMixerStorage | null;
  excludeTheme?: string;
  excludeModuleIds?: ReadonlySet<string>;
  spec: OfficialExamSpec;
  metaBase: { seed: string; generatedAt: string; model: string };
}): LiveExamLesenPayload {
  const { provider, level, examLabel, bank, storage, excludeTheme, excludeModuleIds, spec, metaBase } = params;
  const template = bank[0];
  const { pairs, fillers, xSituations } = extractLesen3Pools(provider, level, bank);

  const chosenPairs = pickFromModularPool({
    pool: pairs,
    count: 9,
    bucketKey: makeBucketKey(provider, level, 'lesen', 'teil3'),
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme,
    preferDistinctThemes: true,
  });

  const chosenX = pickFromModularPool({
    pool: xSituations,
    count: 1,
    bucketKey: makeBucketKey(provider, level, 'lesen', 'teil3_x'),
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme,
    preferDistinctThemes: true,
  })[0];

  const usedAdTitles = new Set(chosenPairs.map((p) => p.adTitle.trim().toLowerCase()));
  const eligibleFillers = fillers.filter((f) => !usedAdTitles.has(f.adTitle.trim().toLowerCase()));
  const chosenFillers = pickFromModularPool({
    pool: eligibleFillers.length >= 3 ? eligibleFillers : fillers,
    count: 3,
    bucketKey: makeBucketKey(provider, level, 'lesen', 'teil3_fill'),
    storage,
    preferDistinctThemes: true,
  });

  // Combine 9 matched ads + 3 filler ads = 12 Anzeigen A–L
  interface SlotAd {
    pair?: ModularLesen3Pair;
    title: string;
    body: string;
  }
  const combinedAds: SlotAd[] = shuffleArray<SlotAd>([
    ...chosenPairs.map((pair) => ({ pair, title: pair.adTitle, body: pair.adBody })),
    ...chosenFillers.map((f) => ({ title: f.adTitle, body: f.adBody })),
  ]);

  const adLabelMap = new Map<string, string>();
  const pairLetterMap = new Map<string, string>();

  const texts: LiveExamTextCard[] = combinedAds.slice(0, 12).map((slot, idx) => {
    const letter = AD_LETTERS_12[idx];
    adLabelMap.set(letter, `Anzeige ${letter}: ${slot.title}`);
    if (slot.pair) {
      pairLetterMap.set(slot.pair.unitId, letter);
    }
    return {
      id: `ad-${letter}`,
      label: `Anzeige ${letter}`,
      title: slot.title,
      body: slot.body,
    };
  });

  const allLetters = texts.map((t) => t.label.replace(/^Anzeige\s+/i, '').trim());

  const rawQuestions: LiveExamQuestion[] = shuffleArray([
    ...chosenPairs.map((pair) => {
      const letter = pairLetterMap.get(pair.unitId) ?? 'A';
      const otherLetters = shuffleArray(allLetters.filter((l) => l !== letter)).slice(0, 2);
      const options = [
        { key: letter, label: adLabelMap.get(letter) ?? `Anzeige ${letter}` },
        ...otherLetters.map((l) => ({ key: l, label: adLabelMap.get(l) ?? `Anzeige ${l}` })),
        { key: 'x', label: 'Keine Anzeige passt (x)' },
      ];
      const rewrittenDe = pair.explanationDe
        .replace(/\bAnzeige\s+[A-L]\b/g, `Anzeige ${letter}`)
        .replace(/\bAusschreibung\s+[A-L]\b/g, `Ausschreibung ${letter}`);
      const rewrittenAr = pair.explanationAr.replace(/الإعلان\s+[A-L]\b/g, `الإعلان ${letter}`);

      return {
        id: pair.unitId,
        number: 0,
        targetTextLabel: 'Situation',
        prompt: pair.prompt,
        options,
        correctKey: letter,
        explanationDe: rewrittenDe,
        explanationAr: rewrittenAr,
      };
    }),
    ...(chosenX
      ? [
          {
            id: chosenX.unitId,
            number: 0,
            targetTextLabel: 'Situation',
            prompt: chosenX.prompt,
            options: [
              ...shuffleArray(allLetters)
                .slice(0, 3)
                .map((l) => ({ key: l, label: adLabelMap.get(l) ?? `Anzeige ${l}` })),
              { key: 'x', label: 'Keine Anzeige passt (x)' },
            ],
            correctKey: 'x',
            explanationDe: chosenX.explanationDe,
            explanationAr: chosenX.explanationAr,
          },
        ]
      : []),
  ]).map((q, idx) => ({
    ...q,
    id: `q-${idx + 1}`,
    number: idx + 1,
    targetTextLabel: `Situation ${idx + 1}`,
  }));

  const shuffledQuestions = shuffleQuestionOptions(rawQuestions, 'preserve-keys');
  const firstTwoAds = chosenPairs.slice(0, 2).map((p) => p.adTitle);
  let mixTheme = `Anzeigen-Mix: ${firstTwoAds.join(' · ')} (12 Anzeigen A–L)`;
  if (excludeTheme && mixTheme === excludeTheme && chosenPairs[2]) {
    mixTheme = `Anzeigen-Mix: ${chosenPairs[1].adTitle} · ${chosenPairs[2].adTitle} (12 Anzeigen A–L)`;
  }

  return {
    skill: 'lesen',
    provider,
    level,
    part: 'teil3',
    partTitleDe: `${examLabel} · ${template.partTitleDe}`,
    title: `${examLabel} – ${mixTheme}`,
    instructionsDe: template.instructionsDe,
    instructionsAr: template.instructionsAr,
    texts,
    questions: shuffledQuestions,
    meta: {
      ...metaBase,
      theme: mixTheme,
      officialDurationMinutes: spec.durationMinutes,
      officialMaxPoints: spec.maxPoints,
      officialSectionLabelDe: spec.sectionLabelDe,
      passThresholdPercent: spec.passThresholdPercent,
      moduleIds: [...chosenPairs.map((p) => p.unitId), ...(chosenX ? [chosenX.unitId] : [])],
      isModularMix: true,
      poolSize: pairs.length + xSituations.length,
    },
  };
}

interface ModularSprechenUnit extends PoolUnit {
  part: LiveExamSprechenPart;
}

function buildModularSprechenMix(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  examLabel: string;
  bank: readonly TelcSprechenSet[];
  storage: ExamMixerStorage | null;
  excludeTheme?: string;
  excludeModuleIds?: ReadonlySet<string>;
  spec: OfficialExamSpec;
  metaBase: { seed: string; generatedAt: string; model: string };
}): LiveExamSprechenPayload {
  const { provider, level, examLabel, bank, storage, excludeTheme, excludeModuleIds, spec, metaBase } = params;

  const p1Pool: ModularSprechenUnit[] = [];
  const p2Pool: ModularSprechenUnit[] = [];
  const p3Pool: ModularSprechenUnit[] = [];

  bank.forEach((set, idx) => {
    const [p1, p2, p3] = set.parts;
    if (p1) {
      p1Pool.push({
        unitId: `${provider}:${level}:sprechen:p1:${idx}`,
        sourceTheme: set.theme,
        part: p1,
      });
    }
    if (p2) {
      p2Pool.push({
        unitId: `${provider}:${level}:sprechen:p2:${idx}`,
        sourceTheme: set.theme,
        part: p2,
      });
    }
    if (p3) {
      p3Pool.push({
        unitId: `${provider}:${level}:sprechen:p3:${idx}`,
        sourceTheme: set.theme,
        part: p3,
      });
    }
  });

  const picked1 = pickFromModularPool({
    pool: p1Pool,
    count: 1,
    bucketKey: makeBucketKey(provider, level, 'sprechen', 'p1'),
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme,
  })[0];

  const picked2 = pickFromModularPool({
    pool: p2Pool,
    count: 1,
    bucketKey: makeBucketKey(provider, level, 'sprechen', 'p2'),
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme: picked1?.sourceTheme,
  })[0];

  const picked3 = pickFromModularPool({
    pool: p3Pool,
    count: 1,
    bucketKey: makeBucketKey(provider, level, 'sprechen', 'p3'),
    storage,
    excludeIds: excludeModuleIds,
    excludeTheme: picked2?.sourceTheme,
  })[0];

  const parts: LiveExamSprechenPart[] = [
    ...(picked1 ? [{ ...picked1.part, partNumber: 1 as const }] : []),
    ...(picked2 ? [{ ...picked2.part, partNumber: 2 as const }] : []),
    ...(picked3 ? [{ ...picked3.part, partNumber: 3 as const }] : []),
  ];

  let mixTheme = `${picked1?.sourceTheme ?? 'Sprechen'} · ${picked2?.part.title ?? 'Teil 2'}`;
  if (excludeTheme && mixTheme === excludeTheme) {
    mixTheme = `${picked2?.sourceTheme ?? 'Sprechen'} · ${picked3?.part.title ?? 'Teil 3'}`;
  }

  return {
    skill: 'sprechen',
    provider,
    level,
    title: `${examLabel} – Mündliche Prüfung (${picked1?.part.title ?? 'Teil 1–3'})`,
    topicSummaryDe: `Frisch kombinierte Sprechkarten: ${parts.map((p) => `Teil ${p.partNumber} (${p.title})`).join(' · ')}`,
    parts,
    meta: {
      ...metaBase,
      theme: mixTheme,
      officialDurationMinutes: spec.durationMinutes,
      officialMaxPoints: spec.maxPoints,
      officialSectionLabelDe: spec.sectionLabelDe,
      passThresholdPercent: spec.passThresholdPercent,
      moduleIds: [picked1?.unitId, picked2?.unitId, picked3?.unitId].filter(
        (id): id is string => Boolean(id)
      ),
      isModularMix: true,
      poolSize: p1Pool.length + p2Pool.length + p3Pool.length,
    },
  };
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

export interface ExamMixerSlotStats {
  bucketKey: string;
  totalUnits: number;
  seenUnits: number;
  remainingUnits: number;
  isModularPool: boolean;
}

export function getExamMixerStats(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  storage?: ExamMixerStorage;
}): ExamMixerSlotStats {
  const storage = resolveMixerStorage(params.storage);
  const state = readSeenState(storage);

  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const bank = getLesenPool(params.provider, params.level, part);
    const bucketKey = makeBucketKey(params.provider, params.level, 'lesen', part);

    if (part === 'teil1' && isModularLesen1Bank(bank)) {
      const totalUnits = extractLesen1Units(params.provider, params.level, bank).units.length;
      const seenUnits = Math.min(totalUnits, (state[bucketKey] ?? []).length);
      return {
        bucketKey,
        totalUnits,
        seenUnits,
        remainingUnits: Math.max(0, totalUnits - seenUnits),
        isModularPool: true,
      };
    }
    if (part === 'teil3' && isModularLesen3Bank(bank)) {
      const totalUnits = extractLesen3Pools(params.provider, params.level, bank).pairs.length;
      const seenUnits = Math.min(totalUnits, (state[bucketKey] ?? []).length);
      return {
        bucketKey,
        totalUnits,
        seenUnits,
        remainingUnits: Math.max(0, totalUnits - seenUnits),
        isModularPool: true,
      };
    }
    const totalUnits = bank.length;
    const seenUnits = Math.min(totalUnits, (state[bucketKey] ?? []).length);
    return {
      bucketKey,
      totalUnits,
      seenUnits,
      remainingUnits: Math.max(0, totalUnits - seenUnits),
      isModularPool: false,
    };
  }

  if (params.skill === 'sprechen') {
    const bank = getSprechenPool(params.provider, params.level);
    const k1 = makeBucketKey(params.provider, params.level, 'sprechen', 'p1');
    const k2 = makeBucketKey(params.provider, params.level, 'sprechen', 'p2');
    const k3 = makeBucketKey(params.provider, params.level, 'sprechen', 'p3');
    const totalUnits = bank.length * 3;
    const seenUnits = Math.min(
      totalUnits,
      (state[k1]?.length ?? 0) + (state[k2]?.length ?? 0) + (state[k3]?.length ?? 0)
    );
    return {
      bucketKey: makeBucketKey(params.provider, params.level, 'sprechen'),
      totalUnits,
      seenUnits,
      remainingUnits: Math.max(0, totalUnits - seenUnits),
      isModularPool: bank.length >= 2,
    };
  }

  const sub =
    params.skill === 'sprachbausteine'
      ? params.part === 'teil2'
        ? 'teil2'
        : 'teil1'
      : params.skill === 'hoeren'
        ? params.part === 'teil2' || params.part === 'teil3'
          ? params.part
          : 'teil1'
        : undefined;
  const bucketKey = makeBucketKey(params.provider, params.level, params.skill, sub);
  const totalUnits = getLocalExamPoolCount(params);
  const seenUnits = Math.min(totalUnits, (state[bucketKey] ?? []).length);
  return {
    bucketKey,
    totalUnits,
    seenUnits,
    remainingUnits: Math.max(0, totalUnits - seenUnits),
    isModularPool: false,
  };
}

export function resetExamMixerHistory(
  scope?: {
    provider: LiveExamProvider;
    level: LiveCefrLevel;
    skill?: LiveExamSkill;
    part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  },
  customStorage?: ExamMixerStorage
): void {
  const storage = resolveMixerStorage(customStorage);
  if (!storage) return;
  if (!scope) {
    storage.removeItem(EXAM_MIXER_STORAGE_KEY);
    return;
  }
  const state = readSeenState(storage);
  const prefix = scope.skill
    ? makeBucketKey(scope.provider, scope.level, scope.skill, scope.part)
    : `${scope.provider}:${scope.level}:`;
  for (const key of Object.keys(state)) {
    if (key === prefix || key.startsWith(`${prefix}:`) || key.startsWith(`${prefix}_`)) {
      delete state[key];
    }
  }
  writeSeenState(storage, state);
}

export function generateLocalExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
  excludeModuleIds?: readonly string[];
  storage?: ExamMixerStorage;
}): LiveExamPayload {
  const band = getLevelBand(params.level);
  const examLabel = formatExamLabel(params.provider, params.level);
  const storage = resolveMixerStorage(params.storage);
  const excludeIdSet = params.excludeModuleIds ? new Set(params.excludeModuleIds) : undefined;
  const metaBase = {
    seed: createAntiRepeatSeed(),
    generatedAt: new Date().toISOString(),
    model: 'gogermany-local-engine',
  };

  if (params.skill === 'lesen') {
    const part: LiveLesenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const spec = getOfficialExamSpec(params.provider, params.level, 'lesen', part);
    const bank = getLesenPool(params.provider, params.level, part);

    // Modular dynamic recombination for Lesen Teil 1 (5 texts + headings)
    if (part === 'teil1' && isModularLesen1Bank(bank)) {
      return buildModularLesenTeil1Mix({
        provider: params.provider,
        level: params.level,
        examLabel,
        bank,
        storage,
        excludeTheme: params.excludeTheme,
        excludeModuleIds: excludeIdSet,
        spec,
        metaBase,
      });
    }

    // Modular dynamic recombination for Lesen Teil 3 (12 Anzeigen A–L + 10 Situationen incl. x)
    if (part === 'teil3' && isModularLesen3Bank(bank)) {
      return buildModularLesenTeil3Mix({
        provider: params.provider,
        level: params.level,
        examLabel,
        bank,
        storage,
        excludeTheme: params.excludeTheme,
        excludeModuleIds: excludeIdSet,
        spec,
        metaBase,
      });
    }

    // Standard unseen-tracked selection from pool (Lesen Teil 2, A1/A2, Goethe, ÖSD C1/C2)
    const wrappedPool = bank.map((item, idx) => ({
      unitId: `${params.provider}:${params.level}:lesen:${part}:${idx}`,
      sourceTheme: item.theme,
      item,
    }));
    const picked = pickFromModularPool({
      pool: wrappedPool,
      count: 1,
      bucketKey: makeBucketKey(params.provider, params.level, 'lesen', part),
      storage,
      excludeIds: excludeIdSet,
      excludeTheme: params.excludeTheme,
    })[0];
    const variant = picked.item;

    const hasReferenceList = Boolean(variant.referenceList && variant.referenceList.length > 0);
    const isMatchingPart =
      hasReferenceList || (params.provider === 'telc' && band === 'basic' && part === 'teil2');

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
      meta: {
        ...metaBase,
        theme: variant.theme,
        officialDurationMinutes: spec.durationMinutes,
        officialMaxPoints: spec.maxPoints,
        officialSectionLabelDe: spec.sectionLabelDe,
        passThresholdPercent: spec.passThresholdPercent,
        moduleIds: [picked.unitId],
        isModularMix: false,
        poolSize: bank.length,
      },
    } satisfies LiveExamLesenPayload;
  }

  if (params.skill === 'sprachbausteine') {
    const part: LiveSprachbausteinePart = params.part === 'teil2' ? 'teil2' : 'teil1';
    const spec = getOfficialExamSpec(params.provider, params.level, 'sprachbausteine', part);
    const bank = getSprachbausteinePool(params.provider, params.level, part);
    const wrappedPool = bank.map((item, idx) => ({
      unitId: `${params.provider}:${params.level}:sprachbausteine:${part}:${idx}`,
      sourceTheme: item.theme,
      item,
    }));
    const picked = pickFromModularPool({
      pool: wrappedPool,
      count: 1,
      bucketKey: makeBucketKey(params.provider, params.level, 'sprachbausteine', part),
      storage,
      excludeIds: excludeIdSet,
      excludeTheme: params.excludeTheme,
    })[0];
    const variant = picked.item;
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
      meta: {
        ...metaBase,
        theme: variant.theme,
        officialDurationMinutes: spec.durationMinutes,
        officialMaxPoints: spec.maxPoints,
        officialSectionLabelDe: spec.sectionLabelDe,
        passThresholdPercent: spec.passThresholdPercent,
        moduleIds: [picked.unitId],
        isModularMix: false,
        poolSize: bank.length,
      },
    } satisfies LiveExamSprachbausteinePayload;
  }

  if (params.skill === 'hoeren') {
    const part: LiveHoerenPart =
      params.part === 'teil2' || params.part === 'teil3' ? params.part : 'teil1';
    const spec = getOfficialExamSpec(params.provider, params.level, 'hoeren', part);
    const bank = getHoerenPool(params.provider, params.level, part);
    const wrappedPool = bank.map((item, idx) => ({
      unitId: `${params.provider}:${params.level}:hoeren:${part}:${idx}`,
      sourceTheme: item.theme,
      item,
    }));
    const picked = pickFromModularPool({
      pool: wrappedPool,
      count: 1,
      bucketKey: makeBucketKey(params.provider, params.level, 'hoeren', part),
      storage,
      excludeIds: excludeIdSet,
      excludeTheme: params.excludeTheme,
    })[0];
    const variant = picked.item;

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
      meta: {
        ...metaBase,
        theme: variant.theme,
        officialDurationMinutes: spec.durationMinutes,
        officialMaxPoints: spec.maxPoints,
        officialSectionLabelDe: spec.sectionLabelDe,
        passThresholdPercent: spec.passThresholdPercent,
        moduleIds: [picked.unitId],
        isModularMix: false,
        poolSize: bank.length,
      },
    } satisfies LiveExamHoerenPayload;
  }

  if (params.skill === 'schreiben') {
    const spec = getOfficialExamSpec(params.provider, params.level, 'schreiben');
    const bank = getSchreibenPool(params.provider, params.level);
    const wrappedPool = bank.map((item, idx) => ({
      unitId: `${params.provider}:${params.level}:schreiben:${idx}`,
      sourceTheme: item.theme,
      item,
    }));
    const picked = pickFromModularPool({
      pool: wrappedPool,
      count: 1,
      bucketKey: makeBucketKey(params.provider, params.level, 'schreiben'),
      storage,
      excludeIds: excludeIdSet,
      excludeTheme: params.excludeTheme,
    })[0];
    const variant = picked.item;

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
      meta: {
        ...metaBase,
        theme: variant.theme,
        officialDurationMinutes: spec.durationMinutes,
        officialMaxPoints: spec.maxPoints,
        officialSectionLabelDe: spec.sectionLabelDe,
        passThresholdPercent: spec.passThresholdPercent,
        moduleIds: [picked.unitId],
        isModularMix: false,
        poolSize: bank.length,
      },
    } satisfies LiveExamSchreibenPayload;
  }

  const sprechenSpec = getOfficialExamSpec(params.provider, params.level, 'sprechen');
  const sprechenBank = getSprechenPool(params.provider, params.level);

  if (sprechenBank.length >= 2 && sprechenBank[0]?.parts.length === 3) {
    return buildModularSprechenMix({
      provider: params.provider,
      level: params.level,
      examLabel,
      bank: sprechenBank,
      storage,
      excludeTheme: params.excludeTheme,
      excludeModuleIds: excludeIdSet,
      spec: sprechenSpec,
      metaBase,
    });
  }

  const fallbackSprechen = pickVariant(sprechenBank, params.excludeTheme);
  return {
    skill: 'sprechen',
    provider: params.provider,
    level: params.level,
    title: `${examLabel} – ${fallbackSprechen.title}`,
    topicSummaryDe: fallbackSprechen.topicSummaryDe,
    parts: fallbackSprechen.parts,
    meta: {
      ...metaBase,
      theme: fallbackSprechen.theme,
      officialDurationMinutes: sprechenSpec.durationMinutes,
      officialMaxPoints: sprechenSpec.maxPoints,
      officialSectionLabelDe: sprechenSpec.sectionLabelDe,
      passThresholdPercent: sprechenSpec.passThresholdPercent,
      moduleIds: [`${params.provider}:${params.level}:sprechen:0`],
      isModularMix: false,
      poolSize: sprechenBank.length,
    },
  } satisfies LiveExamSprechenPayload;
}

export interface LocalMixedExamSession {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  lesenTeil1: LiveExamLesenPayload;
  lesenTeil2: LiveExamLesenPayload;
  lesenTeil3: LiveExamLesenPayload;
  sprachbausteineTeil1: LiveExamSprachbausteinePayload;
  sprachbausteineTeil2: LiveExamSprachbausteinePayload;
  hoerenTeil1: LiveExamHoerenPayload;
  schreiben: LiveExamSchreibenPayload;
  sprechen: LiveExamSprechenPayload;
}

export function generateLocalMixedExamSession(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  storage?: ExamMixerStorage;
}): LocalMixedExamSession {
  const lesenTeil1 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'lesen',
    part: 'teil1',
    storage: params.storage,
  }) as LiveExamLesenPayload;

  const lesenTeil2 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'lesen',
    part: 'teil2',
    excludeTheme: lesenTeil1.meta.theme,
    storage: params.storage,
  }) as LiveExamLesenPayload;

  const lesenTeil3 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'lesen',
    part: 'teil3',
    excludeTheme: lesenTeil2.meta.theme,
    storage: params.storage,
  }) as LiveExamLesenPayload;

  const sprachbausteineTeil1 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'sprachbausteine',
    part: 'teil1',
    storage: params.storage,
  }) as LiveExamSprachbausteinePayload;

  const sprachbausteineTeil2 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'sprachbausteine',
    part: 'teil2',
    excludeTheme: sprachbausteineTeil1.meta.theme,
    storage: params.storage,
  }) as LiveExamSprachbausteinePayload;

  const hoerenTeil1 = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'hoeren',
    part: 'teil1',
    storage: params.storage,
  }) as LiveExamHoerenPayload;

  const schreiben = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'schreiben',
    storage: params.storage,
  }) as LiveExamSchreibenPayload;

  const sprechen = generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: 'sprechen',
    storage: params.storage,
  }) as LiveExamSprechenPayload;

  return {
    provider: params.provider,
    level: params.level,
    lesenTeil1,
    lesenTeil2,
    lesenTeil3,
    sprachbausteineTeil1,
    sprachbausteineTeil2,
    hoerenTeil1,
    schreiben,
    sprechen,
  };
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

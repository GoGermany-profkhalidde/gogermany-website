export interface SelectionTranslationResult {
  original: string;
  arabic: string;
  french: string;
  isSingleWord: boolean;
  wordType?: string;
  article?: string;
  grammarNoteDe?: string;
  grammarNoteAr?: string;
  source: 'instant' | 'ai';
}

export interface TooltipPosition {
  top: number;
  left: number;
  placement: 'above' | 'below';
}

const MAX_SELECTION_LENGTH = 320;
const MIN_SELECTION_LENGTH = 2;

/**
 * Normalizes user-selected text for translation. Returns empty string if the selection
 * is too short, purely numeric/symbolic, or contains no Latin/German letters.
 */
export function normalizeSelectedText(raw: string): string {
  const cleaned = (raw || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[\s"'„“‚‘«»()[\]{}.,;:!?•·–—-]+|[\s"'„“‚‘«»()[\]{}.,;:!?•·–—-]+$/g, '')
    .trim();

  if (cleaned.length < MIN_SELECTION_LENGTH) return '';

  // Must contain at least two Latin/German letters so Arabic-only or pure numbers do not trigger German translation
  const latinLetters = cleaned.match(/[A-Za-zÄÖÜäöüß]/g);
  if (!latinLetters || latinLetters.length < 2) return '';

  return cleaned.slice(0, MAX_SELECTION_LENGTH);
}

/**
 * Checks whether the normalized selection is a single German word (including hyphenated compounds).
 */
export function isSingleGermanWord(text: string): boolean {
  const trimmed = (text || '').trim();
  if (!trimmed) return false;
  return /^[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)?$/.test(trimmed);
}

interface DictionaryEntry {
  ar: string;
  fr: string;
  wordType: string;
  article?: string;
  grammarDe: string;
  grammarAr: string;
}

const INSTANT_GERMAN_DICTIONARY: Record<string, DictionaryEntry> = {
  ausbildung: {
    ar: 'التكوين المهني / التدريب المهني',
    fr: 'formation professionnelle',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Ausbildung · Pl. die Ausbildungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Ausbildungen',
  },
  ausbildungsvertrag: {
    ar: 'عقد التكوين المهني',
    fr: 'contrat de formation professionnelle',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Ausbildungsvertrag · Pl. die Ausbildungsverträge',
    grammarAr: 'اسم مذكر (der) · الجمع: die Ausbildungsverträge',
  },
  anerkennung: {
    ar: 'الاعتراف بالشهادات / المعادلة',
    fr: 'reconnaissance (de diplômes)',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Anerkennung · Pl. die Anerkennungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Anerkennungen',
  },
  sperrkonto: {
    ar: 'الحساب البنكي المغلق',
    fr: 'compte bloqué',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Sperrkonto · Pl. die Sperrkonten',
    grammarAr: 'اسم محايد (das) · الجمع: die Sperrkonten',
  },
  visum: {
    ar: 'التأشيرة (الفيزا)',
    fr: 'visa',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Visum · Pl. die Visa / Visen',
    grammarAr: 'اسم محايد (das) · الجمع: die Visa',
  },
  studium: {
    ar: 'الدراسة الجامعية',
    fr: 'études universitaires',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Studium · Pl. die Studien',
    grammarAr: 'اسم محايد (das) · الجمع: die Studien',
  },
  studienkolleg: {
    ar: 'السنة التحضيرية الجامعية في ألمانيا',
    fr: 'collège préparatoire universitaire',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Studienkolleg · Pl. die Studienkollegs',
    grammarAr: 'اسم محايد (das) · الجمع: die Studienkollegs',
  },
  bewerbung: {
    ar: 'طلب التوظيف / الترشح',
    fr: 'candidature',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Bewerbung · Pl. die Bewerbungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Bewerbungen',
  },
  lebenslauf: {
    ar: 'السيرة الذاتية',
    fr: 'curriculum vitae (CV)',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Lebenslauf · Pl. die Lebensläufe',
    grammarAr: 'اسم مذكر (der) · الجمع: die Lebensläufe',
  },
  anschreiben: {
    ar: 'رسالة التقديم / رسالة التحفيز',
    fr: 'lettre de motivation',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Anschreiben · Pl. die Anschreiben',
    grammarAr: 'اسم محايد (das) · الجمع: die Anschreiben',
  },
  prüfung: {
    ar: 'الامتحان / الاختبار',
    fr: 'examen',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Prüfung · Pl. die Prüfungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Prüfungen',
  },
  prüfungsvorbereitung: {
    ar: 'التحضير للامتحان',
    fr: "préparation à l'examen",
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Prüfungsvorbereitung · Pl. die Prüfungsvorbereitungen',
    grammarAr: 'اسم مؤنث (die) · اسم مركب من Prüfung + Vorbereitung',
  },
  sprachniveau: {
    ar: 'المستوى اللغوي',
    fr: 'niveau de langue',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Sprachniveau · Pl. die Sprachniveaus',
    grammarAr: 'اسم محايد (das) · الجمع: die Sprachniveaus',
  },
  lernzentrum: {
    ar: 'مركز التعلم',
    fr: "centre d'apprentissage",
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Lernzentrum · Pl. die Lernzentren',
    grammarAr: 'اسم محايد (das) · الجمع: die Lernzentren',
  },
  prüfungszentrum: {
    ar: 'مركز الامتحانات',
    fr: "centre d'examen",
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Prüfungszentrum · Pl. die Prüfungszentren',
    grammarAr: 'اسم محايد (das) · الجمع: die Prüfungszentren',
  },
  pflege: {
    ar: 'التمريض / الرعاية الصحية',
    fr: 'soins infirmiers',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Pflege · meist Singular',
    grammarAr: 'اسم مؤنث (die) · يُستخدم غالباً بصيغة المفرد',
  },
  arbeitgeber: {
    ar: 'صاحب العمل / المشغّل',
    fr: 'employeur',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Arbeitgeber · Pl. die Arbeitgeber',
    grammarAr: 'اسم مذكر (der) · الجمع: die Arbeitgeber',
  },
  arbeit: {
    ar: 'العمل / الشغل',
    fr: 'travail',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Arbeit · Pl. die Arbeiten',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Arbeiten',
  },
  beruf: {
    ar: 'المهنة / الوظيفة',
    fr: 'métier / profession',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Beruf · Pl. die Berufe',
    grammarAr: 'اسم مذكر (der) · الجمع: die Berufe',
  },
  gehalt: {
    ar: 'الراتب الشهري / الأجر',
    fr: 'salaire',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Gehalt · Pl. die Gehälter',
    grammarAr: 'اسم محايد (das) · الجمع: die Gehälter',
  },
  vergütung: {
    ar: 'الأجر / التعويض المالي للتكوين',
    fr: 'rémunération',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Vergütung · Pl. die Vergütungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Vergütungen',
  },
  beratung: {
    ar: 'الاستشارة / التوجيه',
    fr: 'conseil / consultation',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Beratung · Pl. die Beratungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Beratungen',
  },
  registrierung: {
    ar: 'التسجيل',
    fr: 'inscription',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Registrierung · Pl. die Registrierungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Registrierungen',
  },
  bestätigung: {
    ar: 'التأكيد / المصادقة',
    fr: 'confirmation',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Bestätigung · Pl. die Bestätigungen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Bestätigungen',
  },
  freigabe: {
    ar: 'التفعيل / الإذن بالوصول',
    fr: 'validation / déblocage',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Freigabe · Pl. die Freigaben',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Freigaben',
  },
  wortschatz: {
    ar: 'المفردات / الرصيد اللغوي',
    fr: 'vocabulaire',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Wortschatz · Pl. die Wortschätze',
    grammarAr: 'اسم مذكر (der) · الجمع: die Wortschätze',
  },
  grammatik: {
    ar: 'القواعد النحوية',
    fr: 'grammaire',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Grammatik · Pl. die Grammatiken',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Grammatiken',
  },
  aussprache: {
    ar: 'النطق / التلفظ',
    fr: 'prononciation',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Aussprache · Pl. die Aussprachen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Aussprachen',
  },
  vorstellungsgespräch: {
    ar: 'مقابلة العمل',
    fr: "entretien d'embauche",
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Vorstellungsgespräch · Pl. die Vorstellungsgespräche',
    grammarAr: 'اسم محايد (das) · الجمع: die Vorstellungsgespräche',
  },
  botschaft: {
    ar: 'السفارة / الرسالة',
    fr: 'ambassade / message',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Botschaft · Pl. die Botschaften',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Botschaften',
  },
  zeugnis: {
    ar: 'الشهادة المدرسية / كشف النقاط',
    fr: 'certificat / bulletin scolaire',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Zeugnis · Pl. die Zeugnisse',
    grammarAr: 'اسم محايد (das) · الجمع: die Zeugnisse',
  },
  zertifikat: {
    ar: 'الشهادة الرسمية',
    fr: 'certificat officiel',
    wordType: 'Nomen',
    article: 'das',
    grammarDe: 'das Zertifikat · Pl. die Zertifikate',
    grammarAr: 'اسم محايد (das) · الجمع: die Zertifikate',
  },
  alltag: {
    ar: 'الحياة اليومية',
    fr: 'vie quotidienne',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Alltag · Singular',
    grammarAr: 'اسم مذكر (der) · يُستخدم بصيغة المفرد',
  },
  willkommen: {
    ar: 'مرحباً / أهلاً وسهلاً',
    fr: 'bienvenue',
    wordType: 'Ausdruck / Adjektiv',
    grammarDe: 'Adjektiv / Begrüßung (Willkommen bei ...)',
    grammarAr: 'عبارة ترحيبية (مرحباً بكم في ...)',
  },
  deutsch: {
    ar: 'اللغة الألمانية / ألماني',
    fr: 'allemand',
    wordType: 'Nomen / Adjektiv',
    article: 'das',
    grammarDe: 'das Deutsch (Sprache) / deutsch (Adjektiv)',
    grammarAr: 'اللغة الألمانية (das Deutsch) أو صفة',
  },
  lernen: {
    ar: 'يتعلّم',
    fr: 'apprendre',
    wordType: 'Verb',
    grammarDe: 'regelmäßiges Verb · er lernt · lernte · hat gelernt',
    grammarAr: 'فعل منتظم · الماضي التام: hat gelernt',
  },
  sprechen: {
    ar: 'يتحدّث / يتكلّم',
    fr: 'parler',
    wordType: 'Verb',
    grammarDe: 'starkes Verb · er spricht · sprach · hat gesprochen',
    grammarAr: 'فعل قوي (شاذ) · er spricht · hat gesprochen',
  },
  schreiben: {
    ar: 'يكتب',
    fr: 'écrire',
    wordType: 'Verb',
    grammarDe: 'starkes Verb · er schreibt · schrieb · hat geschrieben',
    grammarAr: 'فعل قوي · الماضي التام: hat geschrieben',
  },
  lesen: {
    ar: 'يقرأ',
    fr: 'lire',
    wordType: 'Verb',
    grammarDe: 'starkes Verb · er liest · las · hat gelesen',
    grammarAr: 'فعل قوي · er liest · hat gelesen',
  },
  hören: {
    ar: 'يسمع / يستمع',
    fr: 'écouter / entendre',
    wordType: 'Verb',
    grammarDe: 'regelmäßiges Verb · er hört · hörte · hat gehört',
    grammarAr: 'فعل منتظم · الماضي التام: hat gehört',
  },
  bewerben: {
    ar: 'يتقدّم بطلب (وظيفة أو تكوين)',
    fr: 'postuler / déposer sa candidature',
    wordType: 'Verb (reflexiv)',
    grammarDe: 'sich bewerben (um + Akk.) · er bewirbt sich · hat sich beworben',
    grammarAr: 'فعل انعكاسي قوي (sich bewerben um) · hat sich beworben',
  },
  entdecken: {
    ar: 'يكتشف',
    fr: 'découvrir',
    wordType: 'Verb',
    grammarDe: 'untrennbares Verb · er entdeckt · hat entdeckt',
    grammarAr: 'فعل غير منفصل · الماضي التام: hat entdeckt',
  },
  zuverlässig: {
    ar: 'موثوق / يُعتمد عليه',
    fr: 'fiable',
    wordType: 'Adjektiv',
    grammarDe: 'Adjektiv · zuverlässiger · am zuverlässigsten',
    grammarAr: 'صفة · المقارنة: zuverlässiger',
  },
  kostenlos: {
    ar: 'مجاني / بدون رسوم',
    fr: 'gratuit',
    wordType: 'Adjektiv',
    grammarDe: 'Adjektiv / Adverb (ohne Kosten)',
    grammarAr: 'صفة / ظرف (بالمجان)',
  },
  hochschule: {
    ar: 'المؤسسة الجامعية / المدرسة العليا',
    fr: 'établissement supérieur / université',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Hochschule · Pl. die Hochschulen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Hochschulen',
  },
  universität: {
    ar: 'الجامعة',
    fr: 'université',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Universität · Pl. die Universitäten',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Universitäten',
  },
  fachsprache: {
    ar: 'اللغة التخصصية / المهنية',
    fr: 'langue de spécialité',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Fachsprache · Pl. die Fachsprachen',
    grammarAr: 'اسم مؤنث (die) · الجمع: die Fachsprachen',
  },
  anfänger: {
    ar: 'مبتدئ',
    fr: 'débutant',
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Anfänger · Pl. die Anfänger (f. die Anfängerin)',
    grammarAr: 'اسم مذكر (der) · المؤنث: die Anfängerin',
  },
  mittelstufe: {
    ar: 'المستوى المتوسط (B1–B2)',
    fr: 'niveau intermédiaire',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Mittelstufe · Pl. die Mittelstufen',
    grammarAr: 'اسم مؤنث (die) · يشير إلى المستوى المتوسط',
  },
  grundlagen: {
    ar: 'الأساسيات / القواعد الأساسية',
    fr: 'bases / fondamentaux',
    wordType: 'Nomen (Plural)',
    article: 'die',
    grammarDe: 'die Grundlage · Pl. die Grundlagen',
    grammarAr: 'جمع مؤنث (die Grundlagen) · المفرد: die Grundlage',
  },
  verständigung: {
    ar: 'التفاهم / التواصل',
    fr: 'compréhension / communication',
    wordType: 'Nomen',
    article: 'die',
    grammarDe: 'die Verständigung · Singular',
    grammarAr: 'اسم مؤنث (die) ينتهي بـ -ung',
  },
  übernahmechancen: {
    ar: 'فرص التثبيت والعمل بعد التكوين',
    fr: "chances d'embauche après la formation",
    wordType: 'Nomen (Plural)',
    article: 'die',
    grammarDe: 'die Übernahmechance · Pl. die Übernahmechancen',
    grammarAr: 'جمع مؤنث · فرص التوظيف الدائم بعد نهاية التكوين',
  },
  voraussetzungen: {
    ar: 'الشروط / المتطلبات',
    fr: 'conditions / prérequis',
    wordType: 'Nomen (Plural)',
    article: 'die',
    grammarDe: 'die Voraussetzung · Pl. die Voraussetzungen',
    grammarAr: 'جمع مؤنث · المفرد: die Voraussetzung',
  },
  urheberrechtsschutz: {
    ar: 'حماية حقوق الطبع والنشر',
    fr: "protection des droits d'auteur",
    wordType: 'Nomen',
    article: 'der',
    grammarDe: 'der Urheberrechtsschutz · Singular',
    grammarAr: 'اسم مذكر (der) · حماية الملكية الفكرية وحقوق النشر',
  },
};

/**
 * Looks up an immediate local dictionary entry for common GoGermany / DaF German words
 * so learners see instant Arabic + French + grammar feedback without network latency.
 */
export function lookupInstantGermanEntry(
  normalizedText: string
): SelectionTranslationResult | null {
  const key = (normalizedText || '').trim().toLowerCase();
  if (!key) return null;

  const exact = INSTANT_GERMAN_DICTIONARY[key];
  if (exact) {
    return {
      original: normalizedText,
      arabic: exact.ar,
      french: exact.fr,
      isSingleWord: true,
      wordType: exact.wordType,
      article: exact.article,
      grammarNoteDe: exact.grammarDe,
      grammarNoteAr: exact.grammarAr,
      source: 'instant',
    };
  }

  return null;
}

/**
 * Infers reliable German noun-article/grammar hints from unambiguous suffixes
 * when an external translation is unavailable or still loading.
 */
export function inferGermanGrammarHint(word: string): {
  article?: string;
  grammarNoteDe?: string;
  grammarNoteAr?: string;
} {
  if (!isSingleGermanWord(word)) return {};
  const isCapitalized = /^[A-ZÄÖÜ]/.test(word);
  const lower = word.toLowerCase();

  if (isCapitalized) {
    if (/(ung|heit|keit|schaft|tion|tät|ik)$/.test(lower)) {
      return {
        article: 'die',
        grammarNoteDe: `Nomen (feminin · die ${word})`,
        grammarNoteAr: `اسم مؤنث (die) لانتهائه بلاحقة مؤنثة`,
      };
    }
    if (/(chen|lein|ment|tum)$/.test(lower)) {
      return {
        article: 'das',
        grammarNoteDe: `Nomen (neutrum · das ${word})`,
        grammarNoteAr: `اسم محايد (das)`,
      };
    }
    if (/(ismus|ling)$/.test(lower)) {
      return {
        article: 'der',
        grammarNoteDe: `Nomen (maskulin · der ${word})`,
        grammarNoteAr: `اسم مذكر (der)`,
      };
    }
  }

  if (!isCapitalized && /(en|ern|eln)$/.test(lower) && lower.length >= 4) {
    return {
      grammarNoteDe: 'Verb (Infinitiv / Pluralform)',
      grammarAr: undefined,
      grammarNoteAr: 'فعل (صيغة المصدر أو الجمع)',
    } as { article?: string; grammarNoteDe?: string; grammarNoteAr?: string };
  }

  return {};
}

/**
 * Computes viewport-safe floating coordinates for the selection translator tooltip.
 * Places the tooltip above the selection when space permits, otherwise below it,
 * and clamps horizontally inside the viewport with 12px margins.
 */
export function computeTooltipPosition(
  selectionRect: { top: number; bottom: number; left: number; right: number; width: number },
  viewport: { width: number; height: number },
  tooltipSize: { width: number; height: number } = { width: 320, height: 190 }
): TooltipPosition {
  const margin = 12;
  const gap = 10;

  const centerX = selectionRect.left + selectionRect.width / 2;
  const clampedLeft = Math.max(
    margin,
    Math.min(viewport.width - tooltipSize.width - margin, centerX - tooltipSize.width / 2)
  );

  const spaceAbove = selectionRect.top;
  const spaceBelow = viewport.height - selectionRect.bottom;

  if (spaceAbove >= tooltipSize.height + gap + margin || spaceAbove >= spaceBelow) {
    const top = Math.max(margin, selectionRect.top - tooltipSize.height - gap);
    return { top: Math.round(top), left: Math.round(clampedLeft), placement: 'above' };
  }

  const top = Math.min(
    viewport.height - tooltipSize.height - margin,
    selectionRect.bottom + gap
  );
  return { top: Math.round(Math.max(margin, top)), left: Math.round(clampedLeft), placement: 'below' };
}

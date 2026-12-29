export const LESEPROBE_A1_ROUTE_PATH = '/leseprobe-a1';
export const LESEPROBE_A1_PDF_HREF = '/downloads/gogermany_band1_a1_leseprobe.pdf';
export const LESEPROBE_A1_BRAND = 'GoGermany';
export const LESEPROBE_A1_DOMAIN = 'www.gogermany.club';
export const LESEPROBE_A1_AUTHOR = 'Prof. Khalid';
export const LESEPROBE_A1_BOOK_TITLE = 'GoGermany Lehrbuch · Band 1 (A1 · Kapitel 1–3)';
export const LESEPROBE_A1_BOOK_SUBTITLE = 'Einstieg in die deutsche Sprache · Kostenlose Leseprobe';
export const LESEPROBE_A1_EXAM_TARGETS = 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1';
export const LESEPROBE_A1_NO_SOLUTIONS_NOTICE =
  'Schülerfassung ohne Lösungsblatt — vollständige Lösungen & Korrekturen im GoGermany-Kurs / nach Login.';
export const LESEPROBE_A1_NO_SOLUTIONS_NOTICE_AR =
  'نسخة الطالب بدون ورقة الحلول — الحلول الكاملة والتصحيح متوفرة داخل دورة GoGermany أو بعد تسجيل الدخول.';
export const LESEPROBE_A1_CTA_TITLE = 'Vollständiger Kurs, Lösungsblätter & Prüfungstraining';

/** Raw input shape matching `band1-a1-kap1-3.json` */
export interface RawBand1A1JsonDialogLine {
  speaker: string;
  text: string;
}

export interface RawBand1A1JsonVocab {
  de: string;
  meta: string;
  ar: string;
  example: string;
}

export interface RawBand1A1JsonExercise {
  id: number;
  type: string;
  prompt: string;
  answer?: string;
}

export interface RawBand1A1JsonChapter {
  id: string;
  number: number;
  title: string;
  cefr: string;
  a_dialog: {
    bridge_de_ar_darija: string;
    lines: RawBand1A1JsonDialogLine[];
  };
  b_vocabulary: RawBand1A1JsonVocab[];
  c_grammar: string[];
  d_exercises: RawBand1A1JsonExercise[];
  e_speaking: string;
}

export interface RawBand1A1Json {
  brand: string;
  domain: string;
  band: number;
  level: string;
  title: string;
  chapters: RawBand1A1JsonChapter[];
  print_rules?: {
    student_pdf_includes_answers?: boolean;
    answer_sheet_standalone_last_page?: boolean;
    watermark_logo?: boolean;
  };
}

/**
 * Strictly public exercise item for `/leseprobe-a1`.
 * `answer` is structurally omitted so solutions can never leak into the public DOM.
 */
export interface PublicA1SampleExercise {
  id: number;
  type: string;
  typeLabelDe: string;
  prompt: string;
}

export interface PublicA1SampleVocabRow {
  de: string;
  meta: string;
  ar: string;
  darija: string;
  example: string;
}

export interface PublicA1SampleChapter {
  id: string;
  number: number;
  title: string;
  cefr: string;
  pageNumber: number;
  bridgeDeArDarija: string;
  darijaNoteAr: string;
  dialogueLines: RawBand1A1JsonDialogLine[];
  vocabulary: PublicA1SampleVocabRow[];
  grammarRules: string[];
  exercises: PublicA1SampleExercise[];
  speakingTask: string;
}

export interface PublicA1SampleBook {
  brand: string;
  domain: string;
  author: string;
  band: number;
  level: string;
  title: string;
  fullTitle: string;
  subtitle: string;
  examTargets: string;
  pdfDownloadHref: string;
  noSolutionsNotice: string;
  noSolutionsNoticeAr: string;
  ctaTitle: string;
  coverPage: number;
  ctaPage: number;
  totalPages: number;
  chapters: PublicA1SampleChapter[];
}

const EXERCISE_TYPE_LABELS: Record<string, string> = {
  gap: 'Lückentext',
  sentence: 'Satzbildung',
  question: 'Frage bilden',
  convert: 'Uhrzeit umformen',
};

interface ChapterDarijaMeta {
  darijaNoteAr: string;
  vocabDarija: Record<string, string>;
}

const BAND1_A1_DARIJA_META: Record<string, ChapterDarijaMeta> = {
  'a1-k01': {
    darijaNoteAr:
      'بالدارجة المغربية: الفعل فالألمانية كيجي ديما فالموقع الثاني (Position 2)، عكس العربية اللي كنبداو فيها بالفعل. صيغة الاحترام هي «\u2066Sie\u2069» بحال: \u2066Wie heißen Sie?\u2069',
    vocabDarija: {
      heißen: 'سميتو / كيتسمّى',
      'kommen aus': 'جاي من',
      'wohnen in': 'ساكن فـ',
    },
  },
  'a1-k02': {
    darijaNoteAr:
      'بالدارجة المغربية: ردّ البال! «\u2066halb neun\u2069» هي الثامنة ونص (\u206608:30\u2069) يعني نص ساعة قبل التسعة، ومع الأيام كنستعملو «\u2066am\u2069» ومع الساعة «\u2066um\u2069».',
    vocabDarija: {
      'der Montag, -e': 'نهار الاثنين',
      'die Uhrzeit, -en': 'شحال فالساعة / التوقيت',
    },
  },
  'a1-k03': {
    darijaNoteAr:
      'بالدارجة المغربية: من بعد أفعال بحال «\u2066kaufen\u2069» و«\u2066brauchen\u2069» و«\u2066möchten\u2069» غير المذكر اللي كيتبدل: «\u2066der → den\u2069» و«\u2066ein → einen\u2069».',
    vocabDarija: {
      'der Supermarkt, die Supermärkte': 'السوبرمارشي',
      'die Kasse, -n': 'لاكيس / صندوق الخلاص',
      kaufen: 'كيشري',
    },
  },
};

/**
 * Pure parser that converts `band1-a1-kap1-3.json` into the public `/leseprobe-a1`
 * book model while physically stripping every `answer` field.
 */
export function parseAndStripBand1A1Json(raw: RawBand1A1Json): PublicA1SampleBook {
  const coverPage = 1;
  const chapters: PublicA1SampleChapter[] = raw.chapters.slice(0, 3).map((ch, index) => {
    const darijaMeta = BAND1_A1_DARIJA_META[ch.id] ?? {
      darijaNoteAr: '',
      vocabDarija: {},
    };

    return {
      id: ch.id,
      number: ch.number,
      title: ch.title,
      cefr: ch.cefr,
      pageNumber: coverPage + 1 + index,
      bridgeDeArDarija: ch.a_dialog.bridge_de_ar_darija,
      darijaNoteAr: darijaMeta.darijaNoteAr,
      dialogueLines: ch.a_dialog.lines.map((l) => ({
        speaker: l.speaker,
        text: l.text,
      })),
      vocabulary: ch.b_vocabulary.map((v) => ({
        de: v.de,
        meta: v.meta,
        ar: v.ar,
        darija: darijaMeta.vocabDarija[v.de] ?? v.ar,
        example: v.example,
      })),
      grammarRules: [...ch.c_grammar],
      exercises: ch.d_exercises.map((ex) => ({
        id: ex.id,
        type: ex.type,
        typeLabelDe: EXERCISE_TYPE_LABELS[ex.type] ?? 'Aufgabe',
        prompt: ex.prompt,
      })),
      speakingTask: ch.e_speaking,
    };
  });

  const ctaPage = coverPage + chapters.length + 1;

  return {
    brand: raw.brand || LESEPROBE_A1_BRAND,
    domain: raw.domain || LESEPROBE_A1_DOMAIN,
    author: LESEPROBE_A1_AUTHOR,
    band: raw.band || 1,
    level: raw.level || 'A1',
    title: raw.title || 'Einstieg in die deutsche Sprache',
    fullTitle: LESEPROBE_A1_BOOK_TITLE,
    subtitle: LESEPROBE_A1_BOOK_SUBTITLE,
    examTargets: LESEPROBE_A1_EXAM_TARGETS,
    pdfDownloadHref: LESEPROBE_A1_PDF_HREF,
    noSolutionsNotice: LESEPROBE_A1_NO_SOLUTIONS_NOTICE,
    noSolutionsNoticeAr: LESEPROBE_A1_NO_SOLUTIONS_NOTICE_AR,
    ctaTitle: LESEPROBE_A1_CTA_TITLE,
    coverPage,
    ctaPage,
    totalPages: ctaPage,
    chapters,
  };
}

/**
 * Solution-free static projection of `band1-a1-kap1-3.json` (Kapitel 1–3).
 * Contains ZERO `answer` fields even inside the bundled JS asset.
 */
const BAND1_A1_STRIPPED_SOURCE: RawBand1A1Json = {
  brand: 'GoGermany',
  domain: 'www.gogermany.club',
  band: 1,
  level: 'A1',
  title: 'Einstieg in die deutsche Sprache',
  chapters: [
    {
      id: 'a1-k01',
      number: 1,
      title: 'Hallo & Willkommen',
      cefr: 'A1',
      a_dialog: {
        bridge_de_ar_darija:
          'Verb an Position 2 (im Arabischen oft Satzanfang); Vorstellung und Herkunft.',
        lines: [
          { speaker: 'A', text: 'Hallo! Ich heiße Khalid. Und wie heißen Sie?' },
          { speaker: 'B', text: 'Guten Tag, ich heiße Sara. Woher kommen Sie?' },
          { speaker: 'A', text: 'Ich komme aus Marokko, aus Fès. Und Sie?' },
          { speaker: 'B', text: 'Ich komme aus Deutschland.' },
        ],
      },
      b_vocabulary: [
        { de: 'heißen', meta: 'Verb', ar: 'يُدعى / اسمه', example: 'Ich heiße Khalid.' },
        {
          de: 'kommen aus',
          meta: 'Verb + Dat.',
          ar: 'يأتي من / من',
          example: 'Ich komme aus Marokko.',
        },
        { de: 'wohnen in', meta: 'Verb + Dat.', ar: 'يسكن في', example: 'Ich wohne in Fès.' },
      ],
      c_grammar: [
        'Präsens: Verb steht an Position 2.',
        'W-Fragen: Wer, Was, Woher, Wo.',
      ],
      d_exercises: [
        {
          id: 1,
          type: 'gap',
          prompt: 'Woher ________ du? – Ich ________ aus Marokko.',
        },
        {
          id: 2,
          type: 'sentence',
          prompt: "Bilde einen Satz mit 'wohnen' und einer Stadt.",
        },
        {
          id: 3,
          type: 'question',
          prompt: 'Schreibe eine höfliche Frage nach dem Namen (Sie-Form).',
        },
      ],
      e_speaking: 'Partner-Dialog: Namen, Herkunft und Telefonnummer austauschen.',
    },
    {
      id: 'a1-k02',
      number: 2,
      title: 'Zahlen, Uhrzeiten & Wochentage',
      cefr: 'A1',
      a_dialog: {
        bridge_de_ar_darija:
          "Bei 'halb + Stunde' gilt die kommende Stunde (halb neun = 08:30); am + Wochentag, um + Uhrzeit.",
        lines: [
          { speaker: 'A', text: 'Entschuldigung, wie spät ist es?' },
          { speaker: 'B', text: 'Es ist Viertel nach vier.' },
          { speaker: 'A', text: 'Danke! Und wann beginnt morgen der Deutschkurs?' },
          { speaker: 'B', text: 'Um neun Uhr – am Dienstag.' },
        ],
      },
      b_vocabulary: [
        {
          de: 'der Montag, -e',
          meta: 'Nomen',
          ar: 'الاثنين',
          example: 'Am Montag beginnt der Kurs.',
        },
        {
          de: 'die Uhrzeit, -en',
          meta: 'Nomen',
          ar: 'التوقيت / الساعة',
          example: 'Wie spät ist es?',
        },
      ],
      c_grammar: [
        'Zeitpräpositionen: am (Tag), um (Uhrzeit), von ... bis.',
        'Informelle Zeit: halb + nächste Stunde.',
      ],
      d_exercises: [
        {
          id: 1,
          type: 'gap',
          prompt: 'Der Unterricht ist ___ Montag ___ 09:00 Uhr.',
        },
        {
          id: 2,
          type: 'convert',
          prompt: 'Informell: 08:30',
        },
        {
          id: 3,
          type: 'convert',
          prompt: 'Formell: 19:45',
        },
        {
          id: 4,
          type: 'gap',
          prompt: 'Welcher Tag kommt nach Donnerstag?',
        },
      ],
      e_speaking: 'Terminvereinbarung: Kurszeiten und Treffen abstimmen.',
    },
    {
      id: 'a1-k03',
      number: 3,
      title: 'Einkaufen & Preise',
      cefr: 'A1',
      a_dialog: {
        bridge_de_ar_darija:
          'Akkusativ nach kaufen/brauchen/möchten: maskulin der -> den, ein -> einen.',
        lines: [
          { speaker: 'A', text: 'Was kostet ein Kilo Tomaten?' },
          { speaker: 'B', text: 'Das kostet 2,90 Euro. Möchten Sie noch etwas?' },
        ],
      },
      b_vocabulary: [
        {
          de: 'der Supermarkt, die Supermärkte',
          meta: 'Nomen',
          ar: 'السوبرماركت',
          example: 'Ich gehe in den Supermarkt.',
        },
        {
          de: 'die Kasse, -n',
          meta: 'Nomen',
          ar: 'صندوق الدفع',
          example: 'Bezahlen Sie an der Kasse.',
        },
        { de: 'kaufen', meta: 'Verb', ar: 'يشتري', example: 'Wir kaufen Brot.' },
      ],
      c_grammar: [
        'Akkusativ unbestimmter Artikel: einen / eine / ein.',
        'Singular: kostet | Plural: kosten.',
      ],
      d_exercises: [
        { id: 1, type: 'gap', prompt: 'Ich kaufe ____________ Brot.' },
        { id: 2, type: 'gap', prompt: 'Wir brauchen ____________ Apfel.' },
        { id: 3, type: 'gap', prompt: 'Wie viel ____________ der Käse?' },
        { id: 4, type: 'gap', prompt: 'Was ____________ drei Äpfel?' },
      ],
      e_speaking: 'Rollenspiel im Supermarkt / in der Bäckerei.',
    },
  ],
};

export function getPublicLeseprobeA1Book(): PublicA1SampleBook {
  return parseAndStripBand1A1Json(BAND1_A1_STRIPPED_SOURCE);
}

/**
 * Matches the dedicated public route `/leseprobe-a1` (and `?view=leseprobe-a1`).
 */
export function isLeseprobeA1RouteTarget(search: string, pathname: string): boolean {
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalizedPath === LESEPROBE_A1_ROUTE_PATH) {
    return true;
  }
  const params = new URLSearchParams(search);
  const rawView = (params.get('view') ?? '').trim().toLowerCase();
  return rawView === 'leseprobe-a1';
}

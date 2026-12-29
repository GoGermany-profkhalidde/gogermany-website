import { LEHRBUCH_BAND_1_A1 } from '../data/lehrbuchA1';
import { LEHRBUCH_VOLUMES } from './lehrbuchLogic';
import type {
  LehrbuchDialogueLine,
  LehrbuchExamBridge,
  LehrbuchExerciseBlock,
  LehrbuchGrammarTable,
  LehrbuchLevel,
  LehrbuchPhraseItem,
  LehrbuchStolperfalle,
} from '../types/lehrbuch';

export const LESEPROBE_BOOK_TITLE =
  'GoGermany Lehrbuch · Band 1 (A1) – Einstieg in die deutsche Sprache';
export const LESEPROBE_SUBTITLE = 'Kostenlose Leseprobe · Kapitel 1–3';
export const LESEPROBE_EXAM_TARGETS = 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1';
export const LESEPROBE_AUTHOR = 'Prof. Khalid';
export const LESEPROBE_DOMAIN = 'www.gogermany.club';
export const LESEPROBE_SOLUTION_LOCK_NOTICE =
  'Lösungsblatt & Korrekturen im GoGermany-Kurs / nach Anmeldung';
export const LESEPROBE_SOLUTION_LOCK_NOTICE_AR =
  'ورقة الحلول والتصحيح الكامل متوفرة داخل دورة GoGermany أو بعد التسجيل.';
export const LESEPROBE_CTA_HEADLINE =
  'Komplettes Lehrbuch (A1–C2), Lösungsblätter & Prüfungstraining sichern';

/**
 * Strictly public student exercise item.
 * By design, `answer` and `explanation` do NOT exist on this type so
 * solutions can never leak into the public Leseprobe state or DOM.
 */
export interface PublicLeseprobeExerciseItem {
  num: string;
  prompt: string;
  options?: string[];
}

export interface PublicLeseprobeExerciseBlock {
  id: string;
  title: string;
  instruction: string;
  kind: LehrbuchExerciseBlock['kind'];
  items: PublicLeseprobeExerciseItem[];
}

export interface PublicLeseprobeVocabRow {
  term: string;
  forms?: string;
  exampleDe: string;
  ar: string;
  darija: string;
}

export interface PublicLeseprobeChapter {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  /** Printed DIN-A4 page number for Bausteine A–C */
  startPage: number;
  /** Printed DIN-A4 page number for Bausteine D–E */
  exercisePage: number;
  introDe: string;
  introAr: string;
  darijaBridgeTitle: string;
  darijaBridgeAr: string;
  darijaBridgeDe: string;
  learningGoals: string[];
  dialogueTitle: string;
  dialogue: LehrbuchDialogueLine[];
  vocabulary: PublicLeseprobeVocabRow[];
  collocations: string[];
  phrases: LehrbuchPhraseItem[];
  grammarTitle: string;
  grammarExplanationDe: string;
  grammarExplanationAr: string;
  grammarFormula: string;
  grammarTable: LehrbuchGrammarTable;
  stolperfallen: LehrbuchStolperfalle[];
  exercises: PublicLeseprobeExerciseBlock[];
  totalExercises: number;
  examBridge: LehrbuchExamBridge;
}

export interface PublicLeseprobeBook {
  title: string;
  subtitle: string;
  examTargets: string;
  author: string;
  domain: string;
  solutionLockNotice: string;
  solutionLockNoticeAr: string;
  ctaHeadline: string;
  coverPage: number;
  tocPage: number;
  ctaPage: number;
  totalPages: number;
  chapters: PublicLeseprobeChapter[];
}

interface ChapterDarijaEnrichment {
  darijaBridgeTitle: string;
  darijaBridgeAr: string;
  darijaBridgeDe: string;
  vocabDarija: Record<string, string>;
}

const CHAPTER_DARIJA_ENRICHMENT: Record<number, ChapterDarijaEnrichment> = {
  1: {
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (du vs. Sie)',
    darijaBridgeDe:
      'Im Deutschen trennt man streng zwischen „du“ (Freunde, Familie) und „Sie“ (Kursleitung, Behörden, Fremde). Nach „Sie“ endet das Verb immer auf „-en“.',
    darijaBridgeAr:
      'بالدارجة المغربية: «du» كتستعمل غير مع الصحاب والعائلة (نتا/نتي)، أما «Sie» فهي صيغة الاحترام (حضرتك/سيدي/لالا) مع الأساتذة والإدارة والناس الجداد، والفعل معاها كيسالي ديما بـ ‎-en‎ بحال: \u2066Wie heißen Sie?\u2069',
    vocabDarija: {
      'der Name, -n': 'السمية',
      'das Land, Länder': 'البلاد',
      'die Sprache, -n': 'اللوغة',
      heißen: 'سميتو / كيتسمّى',
      'kommen (aus)': 'جاي من',
      'wohnen (in)': 'ساكن فـ',
    },
  },
  2: {
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („halb acht“ = 07:30)',
    darijaBridgeDe:
      'Achtung bei deutschen Uhrzeiten: „halb acht“ bedeutet immer 30 Minuten VOR acht (07:30 Uhr), nicht 08:30 Uhr. Für Uhrzeiten steht immer „um“, für Tage „am“.',
    darijaBridgeAr:
      'بالدارجة المغربية: ردّ البال مزيان! فالمغرب كنقولو «الثامنة ونص» (\u206608:30\u2069)، ولكن فالألمانية «\u2066halb acht\u2069» هي السبعة ونص (\u206607:30\u2069) يعني نص ساعة قبل الثامنة! ومع الساعة ديما «\u2066um\u2069» ومع الأيام «\u2066am\u2069».',
    vocabDarija: {
      'die Uhrzeit, -en': 'شحال فالساعة / الوقت',
      'der Wochentag, -e': 'نهار فالسيمانة',
      'das Wochenende, -n': 'الويكاند',
      'der Termin, -e': 'الرونديفو / الموعد',
      dauern: 'كيدوم / كياخد الوقت',
      pünktlich: 'فالوقت بالضبط',
    },
  },
  3: {
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Höflich bestellen & Akkusativ)',
    darijaBridgeDe:
      'Auf dem Markt bestellt man höflich mit „Ich hätte gern …“. Nach Verben wie „kaufen“ oder „brauchen“ ändert sich nur der maskuline Artikel: der → den, ein → einen.',
    darijaBridgeAr:
      'بالدارجة المغربية: فالمارشي ولا السوبرمارشي كنطلبو بأدب بـ «\u2066Ich hätte gern …\u2069» (عافاك بغيت...). وملي كتكون الكلمة مذكر بحال «\u2066der Salat\u2069» ولا «\u2066der Apfel\u2069» كتتبدل «\u2066ein\u2069» لـ «\u2066einen\u2069»: \u2066Ich kaufe einen Salat.\u2069',
    vocabDarija: {
      'der Apfel, Äpfel': 'التفاح',
      'das Brot, -e': 'الخبز',
      'die Milch (Sg.)': 'الحليب',
      'der Preis, -e': 'الثمن',
      'die Quittung, -en': 'التيكي دالخلاص / الورقة',
      bezahlen: 'كيخلّص',
    },
  },
};

/**
 * Strips all solution fields (`answer`, `explanation`) from exercise blocks
 * so the public Leseprobe contains strictly student-facing tasks only.
 */
export function stripSolutionsFromExerciseBlocks(
  blocks: LehrbuchExerciseBlock[]
): PublicLeseprobeExerciseBlock[] {
  return blocks.map((block) => ({
    id: block.id,
    title: block.title,
    instruction: block.instruction,
    kind: block.kind,
    items: block.items.map((item) => {
      const cleanItem: PublicLeseprobeExerciseItem = {
        num: item.num,
        prompt: item.prompt,
      };
      if (Array.isArray(item.options) && item.options.length > 0) {
        cleanItem.options = [...item.options];
      }
      return cleanItem;
    }),
  }));
}

/**
 * Builds the complete public Band 1 (A1) Leseprobe book (Chapters 1–3)
 * with sequential printed page numbers, Darija bridges, and zero solutions.
 */
export function buildPublicLeseprobeBook(): PublicLeseprobeBook {
  const sourceChapters = LEHRBUCH_BAND_1_A1.chapters.slice(0, 3);
  const coverPage = 1;
  const tocPage = 2;

  const chapters: PublicLeseprobeChapter[] = sourceChapters.map((chapter, idx) => {
    const enrichment = CHAPTER_DARIJA_ENRICHMENT[chapter.chapterNumber] ?? {
      darijaBridgeTitle: 'DE / AR · Darija-Brücke',
      darijaBridgeDe: chapter.introDe,
      darijaBridgeAr: chapter.introAr,
      vocabDarija: {},
    };

    const strippedExercises = stripSolutionsFromExerciseBlocks(chapter.exerciseBlocks);
    const totalExercises = strippedExercises.reduce(
      (sum, block) => sum + block.items.length,
      0
    );

    const startPage = tocPage + 1 + idx * 2;
    const exercisePage = startPage + 1;

    return {
      id: chapter.id,
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
      subtitle: chapter.subtitle,
      startPage,
      exercisePage,
      introDe: chapter.introDe,
      introAr: chapter.introAr,
      darijaBridgeTitle: enrichment.darijaBridgeTitle,
      darijaBridgeAr: enrichment.darijaBridgeAr,
      darijaBridgeDe: enrichment.darijaBridgeDe,
      learningGoals: [...chapter.learningGoals],
      dialogueTitle: chapter.dialogueTitle,
      dialogue: chapter.dialogue.map((line) => ({ ...line })),
      vocabulary: chapter.vocabulary.map((row) => ({
        term: row.term,
        forms: row.forms,
        exampleDe: row.exampleDe,
        ar: row.ar,
        darija: enrichment.vocabDarija[row.term] ?? row.ar,
      })),
      collocations: [...chapter.collocations],
      phrases: chapter.phrases.map((p) => ({ ...p })),
      grammarTitle: chapter.grammarTitle,
      grammarExplanationDe: chapter.grammarExplanationDe,
      grammarExplanationAr: chapter.grammarExplanationAr,
      grammarFormula: chapter.grammarFormula,
      grammarTable: {
        title: chapter.grammarTable.title,
        headers: [...chapter.grammarTable.headers],
        rows: chapter.grammarTable.rows.map((r) => [...r]),
      },
      stolperfallen: chapter.stolperfallen.map((s) => ({ ...s })),
      exercises: strippedExercises,
      totalExercises,
      examBridge: {
        examName: chapter.examBridge.examName,
        speakingTaskDe: chapter.examBridge.speakingTaskDe,
        speakingTaskAr: chapter.examBridge.speakingTaskAr,
        speakingChecklist: [...chapter.examBridge.speakingChecklist],
        writingTaskDe: chapter.examBridge.writingTaskDe,
        writingTaskAr: chapter.examBridge.writingTaskAr,
        writingChecklist: [...chapter.examBridge.writingChecklist],
        examTips: [...chapter.examBridge.examTips],
      },
    };
  });

  const ctaPage =
    chapters.length > 0 ? chapters[chapters.length - 1].exercisePage + 1 : tocPage + 1;

  return {
    title: LESEPROBE_BOOK_TITLE,
    subtitle: LESEPROBE_SUBTITLE,
    examTargets: LESEPROBE_EXAM_TARGETS,
    author: LESEPROBE_AUTHOR,
    domain: LESEPROBE_DOMAIN,
    solutionLockNotice: LESEPROBE_SOLUTION_LOCK_NOTICE,
    solutionLockNoticeAr: LESEPROBE_SOLUTION_LOCK_NOTICE_AR,
    ctaHeadline: LESEPROBE_CTA_HEADLINE,
    coverPage,
    tocPage,
    ctaPage,
    totalPages: ctaPage,
    chapters,
  };
}

export type LehrbuchExamProviderFilter = 'all' | 'telc' | 'goethe' | 'oesd';

export interface PublicLehrbuchChapterMeta {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  taskCount: number;
  isFreeSample: boolean;
}

export interface PublicLehrbuchModelTestSummary {
  title: string;
  examFormat: string;
  durationMinutes: number;
  maxPoints: number;
  readingTitle: string;
  itemCount: number;
  providers: Array<'telc' | 'goethe' | 'oesd'>;
}

export interface PublicLehrbuchVolumeSummary {
  bandNumber: number;
  level: LehrbuchLevel;
  title: string;
  subtitle: string;
  subtitleAr: string;
  targetDescription: string;
  examFocus: string;
  status: 'free-sample' | 'course-unlocked';
  statusLabelDe: string;
  statusLabelAr: string;
  chapterCount: number;
  totalExercises: number;
  sampleChapterCount: number;
  chapters: PublicLehrbuchChapterMeta[];
  modelTest: PublicLehrbuchModelTestSummary;
}

const VOLUME_SUBTITLE_AR: Record<LehrbuchLevel, string> = {
  A1: 'المستوى التأسيسي: الحياة اليومية، التعارف، التسوق، السكن، الصحة وبداية الماضي',
  A2: 'مستوى البناء: العمل، السفر، المواعيد، الخدمات، الشكاوى البسيطة والحياة اليومية',
  B1: 'المستوى المتوسط: النقاش، الرأي، المهنة، الثقافة والتحضير الكامل لامتحان B1',
  B2: 'مستوى الإتقان المهني: الحجاج، الكتابة الرسمية، التكوين المهني و telc / Goethe B2',
  C1: 'المستوى الأكاديمي والجامعي: النصوص العلمية، الأسلوب الرسمي وامتحان C1 Hochschule',
  C2: 'المستوى الأعلى للإتقان: الأسلوب الرفيع، التحليل الدقيق والخطاب المهني والعلمي',
};

function detectExamProviders(text: string): Array<'telc' | 'goethe' | 'oesd'> {
  const lower = text.toLowerCase();
  const providers: Array<'telc' | 'goethe' | 'oesd'> = [];
  if (lower.includes('telc')) providers.push('telc');
  if (lower.includes('goethe') || lower.includes('start deutsch')) providers.push('goethe');
  if (lower.includes('ösd') || lower.includes('osd') || lower.includes('oesd')) {
    providers.push('oesd');
  }
  return providers.length > 0 ? providers : ['telc', 'goethe', 'oesd'];
}

/**
 * Builds the strictly public 6-volume GoGermany Lehrbuch catalog (Band 1 A1 – Band 6 C2).
 * Never exposes exercise answers or explanations.
 */
export function buildPublicLehrbuchCatalog(): PublicLehrbuchVolumeSummary[] {
  return LEHRBUCH_VOLUMES.map((volume) => {
    const isBand1 = volume.bandNumber === 1;
    const chapters: PublicLehrbuchChapterMeta[] = volume.chapters.map((chapter) => ({
      id: chapter.id,
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
      subtitle: chapter.subtitle,
      taskCount: chapter.exerciseBlocks.reduce((sum, block) => sum + block.items.length, 0),
      isFreeSample: isBand1 && chapter.chapterNumber <= 3,
    }));

    const totalExercises = chapters.reduce((sum, ch) => sum + ch.taskCount, 0);
    const mt = volume.appendix.modelTest;
    const providers = detectExamProviders(`${volume.examFocus} ${mt.examFormat} ${mt.title}`);

    return {
      bandNumber: volume.bandNumber,
      level: volume.level,
      title: volume.title,
      subtitle: volume.subtitle,
      subtitleAr: VOLUME_SUBTITLE_AR[volume.level],
      targetDescription: volume.targetDescription,
      examFocus: volume.examFocus,
      status: isBand1 ? 'free-sample' : 'course-unlocked',
      statusLabelDe: isBand1 ? 'Kostenlose Leseprobe verfügbar' : 'Im Kurs freigeschaltet',
      statusLabelAr: isBand1 ? 'عينة قراءة مجانية متاحة' : 'متاح داخل الدورة',
      chapterCount: chapters.length,
      totalExercises,
      sampleChapterCount: isBand1 ? Math.min(3, chapters.length) : 0,
      chapters,
      modelTest: {
        title: mt.title,
        examFormat: mt.examFormat,
        durationMinutes: mt.durationMinutes,
        maxPoints: mt.maxPoints,
        readingTitle: mt.readingTitle,
        itemCount: mt.items.length,
        providers,
      },
    };
  });
}

export function filterPublicModelExamsByProvider(
  catalog: readonly PublicLehrbuchVolumeSummary[],
  provider: LehrbuchExamProviderFilter
): PublicLehrbuchVolumeSummary[] {
  if (provider === 'all') return [...catalog];
  return catalog.filter((vol) => vol.modelTest.providers.includes(provider));
}

export interface LehrbuchShareTargets {
  url: string;
  whatsappHref: string;
  telegramHref: string;
}

export function buildLehrbuchShareLinks(
  url: string,
  title: string = 'GoGermany Lehrbuch (A1–C2) & Kostenlose Leseprobe Band 1 (A1)'
): LehrbuchShareTargets {
  const shareText = `${title} — ${url}`;
  return {
    url,
    whatsappHref: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
    telegramHref: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  };
}

/**
 * Checks whether the current browser location targets the public Lehrbuch / Leseprobe route.
 */
export function isLeseprobeUrlTarget(search: string, pathname: string): boolean {
  const params = new URLSearchParams(search);
  const rawView = (params.get('view') ?? '').trim().toLowerCase();
  if (
    rawView === 'lehrbuch' ||
    rawView === 'lehrbuch-a1-c2' ||
    rawView === 'leseprobe' ||
    rawView === 'lehrbuch-leseprobe'
  ) {
    return true;
  }
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  return (
    normalizedPath === '/lehrbuch' ||
    normalizedPath === '/lehrbuch-a1-c2' ||
    normalizedPath === '/lehrbuch-reihe' ||
    normalizedPath === '/leseprobe' ||
    normalizedPath === '/lehrbuch-leseprobe'
  );
}

import type {
  BilingualText,
  InterviewQuestionItem,
  InterviewSectorId,
} from '../data/deutschland/karriereHubData';

export type WegFinderSchool =
  | 'ohne-bac'
  | 'bac'
  | 'bac-plus-uni'
  | 'berufsabschluss';

export type WegFinderLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type WegFinderGoal = 'ausbildung' | 'studium' | 'beides';

export interface WegFinderInput {
  school: WegFinderSchool;
  germanLevel: WegFinderLevel;
  goal: WegFinderGoal;
}

export type RecommendedPathId =
  | 'ausbildung'
  | 'duales-studium'
  | 'studienkolleg'
  | 'direktstudium';

export interface WegFinderRecommendation {
  pathId: RecommendedPathId;
  title: BilingualText;
  summary: BilingualText;
  readinessBadge: BilingualText;
  steps: BilingualText[];
  suggestedTab: 'berufe' | 'studium' | 'marokko' | 'portale';
}

/**
 * Pure decision engine for „Mein Weg-Finder“ (Tab 6).
 * Recommends the best legal & practical pathway to Germany based on school degree,
 * German CEFR level (A1–C1), and primary goal (earn immediately via Ausbildung vs. study).
 */
export function recommendGermanyPath(input: WegFinderInput): WegFinderRecommendation {
  const { school, germanLevel, goal } = input;
  const isHighGerman = germanLevel === 'B2' || germanLevel === 'C1';
  const isReadyAusbildung = germanLevel === 'B1' || isHighGerman;

  // 1. Direct earning / Ausbildung goal (or without Baccalauréat)
  if (goal === 'ausbildung' || school === 'ohne-bac') {
    return {
      pathId: 'ausbildung',
      title: {
        de: 'Empfohlener Weg: Duale Ausbildung in Deutschland',
        ar: 'المسار الأنسب لك: التكوين المهني المزدوج في ألمانيا (Ausbildung)',
      },
      summary: {
        de: isReadyAusbildung
          ? 'Du verdienst ab dem 1. Monat ca. 1.100–1.400 € brutto und lernst direkt im Betrieb und in der Berufsschule. Dein aktuelles Sprachniveau passt hervorragend für Bewerbungen!'
          : 'Die duale Ausbildung ist ideal, um ab dem 1. Tag Gehalt zu verdienen. Baue zuerst dein Deutsch gezielt bis B1 (oder B2 für Pflege/IT) aus und bereite deine Unterlagen vor.',
        ar: isReadyAusbildung
          ? 'تحصل على راتب شهري من الشهر الأول (حوالي 1.100–1.400 يورو) وتجمع بين التدريب في الشركة والمدرسة المهنية. مستواك اللغوي الحالي ممتاز لبدء التقديم!'
          : 'التكوين المهني المزدوج مثالي لتحقيق دخل شهري منذ اليوم الأول. ركّز أولاً على الوصول إلى مستوى B1 (أو B2 للتمريض والمعلوميات) وتجهيز وثائقك.',
      },
      readinessBadge: isReadyAusbildung
        ? { de: 'Jetzt bewerbungsbereit', ar: 'جاهز للتقديم الآن' }
        : { de: 'Zuerst B1/B2 abschließen', ar: 'أكمل مستوى B1/B2 أولاً' },
      steps: [
        isReadyAusbildung
          ? {
              de: '1. Offizielles B1/B2-Zertifikat (Goethe / telc / ÖSD) bereithalten.',
              ar: '1. جهّز شهادة اللغة الرسمية B1/B2 (غوته / telc / ÖSD).',
            }
          : {
              de: `1. Deutsch von ${germanLevel} gezielt auf B1/B2 steigern (im GoGermany Lernzentrum).`,
              ar: `1. طوّر مستواك من ${germanLevel} إلى B1/B2 عبر مركز التعلم في GoGermany.`,
            },
        {
          de: '2. Zeugnisse beglaubigt übersetzen lassen und Lebenslauf + Anschreiben erstellen.',
          ar: '2. ترجم شهاداتك ترجمة محلفة وجهّز السيرة الذاتية ورسالة التقديم بالألمانية.',
        },
        {
          de: '3. Direkt & kostenlos über Tab 3 (AHK AS4G, ZAV, Kliniken, Hotels, HWK/IHK) bewerben.',
          ar: '3. قدّم مباشرة ومجاناً عبر التبويب 3 (برامج AHK وZAV والمستشفيات والفنادق).',
        },
        {
          de: '4. Mit dem Video-Interview-Trainer (unten) üben und nach Vertrag Visum in Rabat beantragen.',
          ar: '4. تدرّب على مقابلة الفيديو أدناه وبعد الحصول على العقد قدّم لطلب التأشيرة بالرباط.',
        },
      ],
      suggestedTab: 'marokko',
    };
  }

  // 2. Wants both earning + degree AND already has Bac + strong German (C1) or Uni background
  if (goal === 'beides' && (germanLevel === 'C1' || (school === 'bac-plus-uni' && isHighGerman))) {
    return {
      pathId: 'duales-studium',
      title: {
        de: 'Empfohlener Weg: Duales Studium (Bachelor + Monatsgehalt)',
        ar: 'المسار الأنسب لك: الدراسة الجامعية المزدوجة (بكالوريوس + راتب شهري)',
      },
      summary: {
        de: 'Du verbindest ein vollwertiges Hochschulstudium mit bezahlter Praxis in einem deutschen Unternehmen – ideal für starke Sprachkenntnisse und direkte Karrierechancen.',
        ar: 'تجمع بين شهادة جامعية معترف بها وعمل تطبيقي مدفوع الأجر داخل شركة ألمانية، وهو خيار ممتاز لمستواك اللغوي والأكاديمي.',
      },
      readinessBadge: { de: 'Top-Option mit Gehalt & Bachelor', ar: 'خيار ممتاز يجمع الشهادة والراتب' },
      steps: [
        {
          de: '1. Hochschulzugangsberechtigung (HZB) für deinen Abschluss in anabin prüfen.',
          ar: '1. تحقق من أهلية القبول الجامعي (HZB) لشهادتك في قاعدة بيانات anabin.',
        },
        {
          de: '2. C1-Sprachnachweis (telc C1 Hochschule / TestDaF / Goethe) sicherstellen.',
          ar: '2. تأكد من الحصول على شهادة C1 الجامعية المعترف بها.',
        },
        {
          de: '3. Mindestens 9–12 Monate vor Studienbeginn bei Partnerunternehmen bewerben (IHK, AUBI-plus, Deutsche Bahn, DHL).',
          ar: '3. قدّم للشركات الشريكة قبل 9 إلى 12 شهراً من بداية الدراسة (IHK وAUBI-plus وDHL).',
        },
        {
          de: '4. Studien- und Ausbildungsvertrag für das Visum bei der Deutschen Botschaft einreichen.',
          ar: '4. أودع عقد الدراسة والعمل ضمن ملف التأشيرة لدى السفارة الألمانية.',
        },
      ],
      suggestedTab: 'studium',
    };
  }

  // 3. Direct university study (already completed 1–2+ uni years after Baccalauréat)
  if (school === 'bac-plus-uni') {
    const canApplyDirectNow = germanLevel === 'C1';
    return {
      pathId: 'direktstudium',
      title: {
        de: 'Empfohlener Weg: Direktstudium an Universität oder HAW/FH',
        ar: 'المسار الأنسب لك: الدراسة الجامعية المباشرة في جامعة أو جامعة تطبيقية',
      },
      summary: {
        de: canApplyDirectNow
          ? 'Mit deinem Baccalauréat plus erfolgreichen Studienjahren und C1 Deutsch erfüllst du in vielen Fächern die Voraussetzungen für die direkte Bewerbung über uni-assist.'
          : 'Mit deinem bisherigen Studium kannst du laut anabin oft direkt ohne Studienkolleg studieren – schließe dafür dein Sprachzertifikat bis C1 ab (TestDaF, DSH oder telc C1 Hochschule).',
        ar: canApplyDirectNow
          ? 'بفضل البكالوريا مع سنوات الدراسة الجامعية ومستوى C1، يمكنك التقديم مباشرة للتخصصات الجامعية عبر uni-assist.'
          : 'بفضل سنواتك الجامعية السابقة يمكنك غالباً الدخول مباشرة للجامعة دون سنة تحضيرية بعد إكمال شهادة اللغة C1 (TestDaF أو DSH أو telc C1 Hochschule).',
      },
      readinessBadge: canApplyDirectNow
        ? { de: 'Direktbewerbung möglich', ar: 'التقديم المباشر متاح' }
        : { de: 'Ziel: C1 Sprachnachweis', ar: 'الهدف: شهادة اللغة C1' },
      steps: [
        {
          de: '1. Exakte Zulassung in anabin & Hochschulkompass prüfen.',
          ar: '1. تحقق من شروط القبول الدقيقة في anabin وHochschulkompass.',
        },
        {
          de: canApplyDirectNow
            ? '2. Unterlagen über uni-assist fristgerecht einreichen (15. Juli / 15. Januar).'
            : `2. Deutsch von ${germanLevel} auf C1 (telc C1 Hochschule / TestDaF) ausbauen.`,
          ar: canApplyDirectNow
            ? '2. قدّم ملفك عبر uni-assist قبل آخر أجل (15 يوليو / 15 يناير).'
            : `2. طوّر مستواك اللغوي من ${germanLevel} إلى C1 الجامعي.`,
        },
        {
          de: '3. Sperrkonto (11.904 €/Jahr) oder Verpflichtungserklärung vorbereiten.',
          ar: '3. جهّز الحساب البنكي المغلق (Sperrkonto) أو التعهد المالي الرسمي.',
        },
        {
          de: '4. Mit Zulassungsbescheid das Studentenvisum in Rabat beantragen.',
          ar: '4. بعد رسالة القبول الجامعي قدّم لطلب تأشيرة الدراسة بالرباط.',
        },
      ],
      suggestedTab: 'studium',
    };
  }

  // 4. Baccalauréat (or Berufsabschluss) + Studium/Beides -> Studienkolleg
  return {
    pathId: 'studienkolleg',
    title: {
      de: 'Empfohlener Weg: Studienkolleg → Bachelor-Studium in Deutschland',
      ar: 'المسار الأنسب لك: السنة التحضيرية (Studienkolleg) ثم الجامعة في ألمانيا',
    },
    summary: {
      de: isHighGerman
        ? 'Mit deinem Baccalauréat und starkem Deutsch (B2/C1) kannst du dich direkt für den Aufnahmetest eines staatlichen Studienkollegs bewerben (T-, M-, W- oder G-Kurs).'
        : 'Mit dem marokkanischen Baccalauréat führt der reguläre Weg ins Studium über das 1-jährige Studienkolleg. Erreiche zuerst B2 Deutsch als Eintrittskarte für den Aufnahmetest.',
      ar: isHighGerman
        ? 'بشهادة البكالوريا ومستواك القوي في الألمانية (B2/C1)، يمكنك التقديم مباشرة لامتحان الولوج للسنة التحضيرية (Studienkolleg) في المسار المناسب لتخصصك.'
        : 'بشهادة البكالوريا المغربية يمر المسار الجامعي عادة عبر السنة التحضيرية (Studienkolleg). اعمل أولاً على بلوغ مستوى B2 للتقديم لامتحان القبول.',
    },
    readinessBadge: isHighGerman
      ? { de: 'Bereit für Studienkolleg-Bewerbung', ar: 'جاهز للتقديم للسنة التحضيرية' }
      : { de: 'Ziel: B2 für Studienkolleg', ar: 'الهدف: مستوى B2 للسنة التحضيرية' },
    steps: [
      {
        de: isHighGerman
          ? '1. Passenden Schwerpunktkurs wählen (T = Technik, M = Medizin, W = Wirtschaft, G = Geisteswissenschaften).'
          : `1. Deutsch von ${germanLevel} auf mindestens B2 ausbauen (Voraussetzung fürs Studienkolleg).`,
        ar: isHighGerman
          ? '1. اختر مسار السنة التحضيرية المناسب (T للتقنية، M للطب، W للاقتصاد، G للآداب).'
          : `1. طوّر مستواك اللغوي من ${germanLevel} إلى B2 كحد أدنى للسنة التحضيرية.`,
      },
      {
        de: '2. Baccalauréat + Notenübersichten beglaubigt übersetzen und über uni-assist einreichen.',
        ar: '2. ترجم البكالوريا وكشوف النقاط ترجمة محلفة وقدّم عبر منصة uni-assist.',
      },
      {
        de: '3. Finanzierungsnachweis (Sperrkonto oder Verpflichtungserklärung) für das Visum organisieren.',
        ar: '3. جهّز إثبات التمويل (الحساب المغلق Sperrkonto أو التعهد المالي) للتأشيرة.',
      },
      {
        de: '4. Nach der Feststellungsprüfung frei an deutschen Universitäten und HAWs studieren.',
        ar: '4. بعد اجتياز امتحان Feststellungsprüfung يمكنك الالتحاق بالجامعة الألمانية التي تختارها.',
      },
    ],
    suggestedTab: 'studium',
  };
}

/**
 * Selects up to `count` questions for the Live Interview Simulator filtered by sector.
 * Deterministic when a custom `rng` function is provided for unit testing.
 */
export function selectInterviewSimulationQuestions(
  allQuestions: InterviewQuestionItem[],
  sector: InterviewSectorId,
  count = 5,
  rng: () => number = Math.random
): InterviewQuestionItem[] {
  const pool =
    sector === 'alle'
      ? [...allQuestions]
      : allQuestions.filter((q) => q.sectors.includes(sector));

  const list = pool.length >= count ? pool : [...allQuestions];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list.slice(0, Math.min(count, list.length));
}

export interface InterviewDraftFeedback {
  wordCount: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  scorePercent: number;
  levelLabel: BilingualText;
}

/**
 * Evaluates a candidate's drafted interview response against expected B1/B2 keywords
 * and response length so learners receive instant structured feedback in the simulator.
 */
export function evaluateInterviewDraft(
  draft: string,
  keywords: string[]
): InterviewDraftFeedback {
  const cleaned = (draft || '').trim();
  const normalized = cleaned.toLowerCase();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of keywords) {
    if (normalized.includes(kw.toLowerCase())) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const keywordRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0;
  const lengthBonus = Math.min(1, wordCount / 28);
  const rawScore = wordCount === 0 ? 0 : Math.round((keywordRatio * 0.65 + lengthBonus * 0.35) * 100);
  const scorePercent = Math.min(100, Math.max(0, rawScore));

  let levelLabel: BilingualText;
  if (scorePercent >= 75) {
    levelLabel = {
      de: 'Sehr überzeugend (B1+/B2-Niveau)',
      ar: 'إجابة مقنعة جداً (مستوى B1+/B2)',
    };
  } else if (scorePercent >= 45) {
    levelLabel = {
      de: 'Gute Basis – noch 1–2 Schlüsselwörter ergänzen',
      ar: 'أساس جيد — أضف كلمة أو كلمتين مفتاحيتين لتقوية الإجابة',
    };
  } else {
    levelLabel = {
      de: 'Noch zu kurz – nutze die Musterantwort als Orientierung',
      ar: 'الإجابة قصيرة جداً — استعن بالإجابة النموذجية والكلمات المفتاحية',
    };
  }

  return {
    wordCount,
    matchedKeywords,
    missingKeywords,
    scorePercent,
    levelLabel,
  };
}

/**
 * Builds a safe HTTPS Google Maps search URL for an official institution address.
 */
export function buildGoogleMapsSearchUrl(address: string): string {
  const clean = (address || '').trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clean)}`;
}

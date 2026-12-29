import {
  THEME_BLUEPRINTS_PART_1,
  type UnifiedThemeBlueprint,
} from '../data/unifiedExamThemeBankPart1';
import {
  EXAM_INLINE_GLOSSARY,
  THEME_BLUEPRINTS_PART_2,
} from '../data/unifiedExamThemeBankPart2';
import type {
  UnifiedExamLevel,
  UnifiedExamProvider,
  UnifiedExamTabId,
  UnifiedExamThemeSet,
  UnifiedObjectiveQuestion,
  UnifiedSpeakingPartSheet,
  UnifiedWritingEvalResult,
  UnifiedWritingRedemittelGroup,
  UnifiedWritingSection,
} from '../types/unifiedExamTraining';
import { resolveApiUrl } from './apiClient';
import { providerHasSprachbausteineModule } from './examProviderModuleRules';

export const ALL_UNIFIED_THEME_BLUEPRINTS: UnifiedThemeBlueprint[] = [
  ...THEME_BLUEPRINTS_PART_1,
  ...THEME_BLUEPRINTS_PART_2,
];

export const UNIFIED_EXAM_PROVIDERS: UnifiedExamProvider[] = [
  'telc',
  'goethe',
  'oesd',
];

export const UNIFIED_EXAM_LEVELS: UnifiedExamLevel[] = ['A1', 'A2', 'B1', 'B2'];

export function getOfficialExamDurationMinutes(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): number {
  if (provider === 'telc') {
    if (level === 'B2' || level === 'B1') return 90;
    if (level === 'A2') return 60;
    return 45;
  }
  if (provider === 'goethe') {
    if (level === 'B2' || level === 'B1') return 65;
    if (level === 'A2') return 60;
    return 45;
  }
  // ÖSD
  if (level === 'B2') return 90;
  if (level === 'B1') return 70;
  if (level === 'A2') return 60;
  return 45;
}

export function getProviderDisplayName(provider: UnifiedExamProvider): string {
  switch (provider) {
    case 'telc':
      return 'TELC';
    case 'goethe':
      return 'GOETHE';
    case 'oesd':
      return 'ÖSD';
  }
}

export function getProviderBadgeLabel(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): string {
  return `${getProviderDisplayName(provider)} ${level}`;
}

export function getProviderFullFormatLabel(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): string {
  switch (provider) {
    case 'telc':
      return `telc Deutsch ${level}`;
    case 'goethe':
      return `Goethe-Zertifikat ${level}`;
    case 'oesd':
      return `ÖSD Zertifikat ${level}`;
  }
}

export function getTabsForProvider(
  provider: UnifiedExamProvider,
  _activeSet?: UnifiedExamThemeSet | null
): UnifiedExamTabId[] {
  if (providerHasSprachbausteineModule(provider)) {
    return ['lesen', 'sprachbausteine', 'hoeren', 'schreiben', 'sprechen'];
  }
  return ['lesen', 'hoeren', 'schreiben', 'sprechen'];
}

export function getTabLabelDe(tab: UnifiedExamTabId): string {
  switch (tab) {
    case 'lesen':
      return 'Lesen';
    case 'sprachbausteine':
      return 'Sprachbausteine';
    case 'hoeren':
      return 'Hören';
    case 'schreiben':
      return 'Schreiben';
    case 'sprechen':
      return 'Sprechen';
  }
}

function getMinWordsForLevel(level: UnifiedExamLevel): number {
  switch (level) {
    case 'A1':
      return 45;
    case 'A2':
      return 75;
    case 'B1':
      return 115;
    case 'B2':
      return 150;
  }
}

function getReadingInstructions(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): string {
  const format = getProviderFullFormatLabel(provider, level);
  if (level === 'A1' || level === 'A2') {
    return `${format} · Lesen: Lesen Sie die kurzen Texte 1–3 aufmerksam und wählen Sie die passende Antwort (a, b oder c). Tippen Sie auf unbekannte Wörter für eine sofortige Übersetzung.`;
  }
  return `${format} · Leseverstehen: Analysieren Sie die Texte 1–3 im Detail und entscheiden Sie für jede Aufgabe, welche Lösung (a, b oder c) exakt durch den Text belegt ist.`;
}

function getListeningInstructions(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): string {
  const format = getProviderFullFormatLabel(provider, level);
  if (level === 'A1' || level === 'A2') {
    return `${format} · Hören: Starten Sie die Audioaufnahme (bei Bedarf auf 0.8x verlangsamen) und beantworten Sie die Fragen. Das Transkript wird erst nach „Prüfung auswerten“ freigeschaltet.`;
  }
  return `${format} · Hörverstehen: Hören Sie den Beitrag konzentriert an und lösen Sie die Richtig/Falsch- und Auswahlaufgaben. Nach dem Auswerten können Sie das komplette Transkript einblenden.`;
}

function buildWritingRedemittel(
  register: 'formell' | 'halbformell' | 'informell',
  level: UnifiedExamLevel
): UnifiedWritingRedemittelGroup[] {
  const isAdvanced = level === 'B1' || level === 'B2';
  if (register === 'formell') {
    return [
      {
        category: 'Anrede & Einleitung',
        phrases: isAdvanced
          ? [
              'Sehr geehrte Damen und Herren,',
              'hiermit wende ich mich mit einem wichtigen Anliegen an Sie.',
              'mit großem Interesse habe ich Ihre Mitteilung / Ausschreibung gelesen.',
            ]
          : [
              'Sehr geehrte Damen und Herren,',
              'ich schreibe Ihnen, weil ich eine wichtige Frage habe.',
              'vielen Dank für Ihre Information.',
            ],
      },
      {
        category: 'Argumentation & Bitte',
        phrases: isAdvanced
          ? [
              'Aus diesem Grund möchte ich Sie höflich bitten, den Sachverhalt zu prüfen.',
              'Darüber hinaus wäre es für mich sehr hilfreich, wenn Sie mir zeitnah Rückmeldung geben könnten.',
              'Einerseits verstehe ich die Umstände, andererseits erwarte ich eine faire Lösung.',
            ]
          : [
              'Deshalb möchte ich Sie freundlich um Hilfe bitten.',
              'Könnten Sie mir bitte bald eine Antwort schicken?',
              'Das ist für mich im Alltag sehr wichtig.',
            ],
      },
      {
        category: 'Schluss & Grußformel',
        phrases: [
          'Für Ihre Mühe und eine baldige Rückmeldung danke ich Ihnen im Voraus.',
          'Über eine positive Antwort würde ich mich sehr freuen.',
          'Mit freundlichen Grüßen',
        ],
      },
    ];
  }

  return [
    {
      category: 'Begrüßung & Einstieg',
      phrases: isAdvanced
        ? [
            'Hallo zusammen / Liebe Nachbarinnen und Nachbarn,',
            'ich möchte heute gerne meine Meinung zu diesem aktuellen Thema teilen.',
            'aus eigener Erfahrung weiß ich, wie wichtig dieser Punkt im Alltag ist.',
          ]
        : [
            'Hallo zusammen,',
            'ich schreibe heute kurz zu diesem Thema.',
            'ich habe eine gute Idee für uns.',
          ],
    },
    {
      category: 'Meinung & Vorschlag',
      phrases: isAdvanced
        ? [
            'Meiner Ansicht nach sollten wir dabei sowohl die Vorteile als auch die Risiken berücksichtigen.',
            'Ein konkreter Vorschlag wäre, gemeinsam feste Regeln zu vereinbaren.',
            'Zusammenfassend lässt sich sagen, dass ein offener Austausch allen hilft.',
          ]
        : [
            'Ich finde das sehr wichtig, weil es allen hilft.',
            'Wie wäre es, wenn wir uns bald treffen?',
            'Schreibt mir bitte, was ihr davon haltet.',
          ],
    },
    {
      category: 'Abschluss',
      phrases: [
        'Ich freue mich auf eure Rückmeldungen!',
        'Herzliche Grüße',
      ],
    },
  ];
}

function buildSpeakingRedemittelForPart(
  partNumber: 1 | 2 | 3,
  level: UnifiedExamLevel
): { de: string; ar: string }[] {
  const isAdvanced = level === 'B1' || level === 'B2';
  if (partNumber === 1) {
    return isAdvanced
      ? [
          {
            de: 'Ich möchte heute ein Thema vorstellen, das mich persönlich sehr beschäftigt hat.',
            ar: 'أود اليوم تقديم موضوع شغلني شخصياً بشكل كبير.',
          },
          {
            de: 'Besonders beeindruckt hat mich dabei der direkte Nutzen im Alltag.',
            ar: 'ما أثار إعجابي بشكل خاص هو الفائدة المباشرة في الحياة اليومية.',
          },
          {
            de: 'Zusammenfassend kann ich sagen, dass ich viel daraus gelernt habe.',
            ar: 'باختصار يمكنني القول إنني تعلمت الكثير من ذلك.',
          },
          {
            de: 'Vielen Dank für Ihre Aufmerksamkeit – haben Sie noch Fragen dazu?',
            ar: 'شكراً لانتباهكم – هل لديكم أي أسئلة حول ذلك؟',
          },
        ]
      : [
          {
            de: 'Hallo! Ich heiße … und möchte kurz über meine Erfahrungen erzählen.',
            ar: 'مرحباً! اسمي ... وأود التحدث باختصار عن تجربتي.',
          },
          {
            de: 'In meinem Alltag ist dieses Thema sehr wichtig für mich.',
            ar: 'في حياتي اليومية هذا الموضوع مهم جداً بالنسبة لي.',
          },
          {
            de: 'Ich finde das gut, weil man viel dabei lernen kann.',
            ar: 'أجد ذلك جيداً لأنه يمكن تعلم الكثير منه.',
          },
        ];
  }
  if (partNumber === 2) {
    return isAdvanced
      ? [
          {
            de: 'Meiner Meinung nach überwiegen die Vorteile, solange klare Regeln gelten.',
            ar: 'في رأيي تغلب الإيجابيات طالما توجد قواعد واضحة.',
          },
          {
            de: 'Da stimme ich dir teilweise zu, allerdings sollte man auch die Kosten bedenken.',
            ar: 'أوافقك جزئياً في ذلك، ولكن ينبغي أيضاً مراعاة التكاليف.',
          },
          {
            de: 'Ein entscheidendes Argument aus meiner Sicht ist die langfristige Wirkung.',
            ar: 'حجة حاسمة من وجهة نظري هي التأثير طويل المدى.',
          },
          {
            de: 'Wie siehst du diesen Punkt im Vergleich zur Situation in deinem Heimatland?',
            ar: 'كيف ترى هذه النقطة مقارنة بالوضع في بلدك؟',
          },
        ]
      : [
          {
            de: 'Ich finde diese Idee gut, weil sie im Alltag praktisch ist.',
            ar: 'أرى هذه الفكرة جيدة لأنها عملية في الحياة اليومية.',
          },
          {
            de: 'Das sehe ich genauso! Aber es gibt auch einen Nachteil.',
            ar: 'أرى الأمر بنفس الطريقة! ولكن هناك سلبية أيضاً.',
          },
          {
            de: 'Was meinst du dazu? Hast du schon Erfahrungen damit?',
            ar: 'ما رأيك في ذلك؟ هل لديك تجربة مسبقة معه؟',
          },
        ];
  }
  return isAdvanced
    ? [
        {
          de: 'Lass uns zunächst festlegen, wann und wo die Veranstaltung stattfinden soll.',
          ar: 'دعنا نحدد أولاً متى وأين ستقام الفعالية.',
        },
        {
          de: 'Wie wäre es, wenn ich die Einladungen übernehme und du den Raum reservierst?',
          ar: 'ما رأيك لو أتولى الدعوات وتتولى أنت حجز القاعة؟',
        },
        {
          de: 'Das klingt nach einem realistischen Plan. Sollen wir noch das Budget klären?',
          ar: 'يبدو ذلك خطة واقعية. هل نوضح الميزانية أيضاً؟',
        },
        {
          de: 'Perfekt, dann sind wir uns bei allen Punkten einig!',
          ar: 'ممتاز، إذاً نحن متفقون على جميع النقاط!',
        },
      ]
    : [
        {
          de: 'Wann hast du Zeit? Passt dir der Samstag um 15 Uhr?',
          ar: 'متى لديك وقت؟ هل يناسبك يوم السبت الساعة الثالثة؟',
        },
        {
          de: 'Gute Idee! Ich kann Getränke und Snacks mitbringen.',
          ar: 'فكرة جيدة! أستطيع إحضار المشروبات والوجبات الخفيفة.',
        },
        {
          de: 'Super, dann machen wir das genau so!',
          ar: 'رائع، إذاً سنفعل ذلك تماماً هكذا!',
        },
      ];
}

function buildOptionsForQuestion(
  options: [string, string, string],
  correctIndex: 0 | 1 | 2,
  seed: number
): { mappedOptions: { key: string; label: string }[]; correctKey: string } {
  // Deterministic rotation based on seed so the right answer isn't always 'a'!
  const shift = seed % 3;
  const keys = ['a', 'b', 'c'] as const;
  const order = [0, 1, 2].map((i) => (i + shift) % 3);
  const mappedOptions = order.map((origIdx, pos) => ({
    key: keys[pos],
    label: options[origIdx],
  }));
  const newCorrectPos = order.indexOf(correctIndex);
  return {
    mappedOptions,
    correctKey: keys[newCorrectPos],
  };
}

function buildBlueprintSet(
  bp: UnifiedThemeBlueprint,
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): UnifiedExamThemeSet {
  const isAdvanced = level === 'B1' || level === 'B2';
  const providerSeed = provider === 'telc' ? 0 : provider === 'goethe' ? 1 : 2;
  const levelSeed = level === 'A1' ? 0 : level === 'A2' ? 1 : level === 'B1' ? 2 : 3;

  const rawTexts = isAdvanced ? bp.readingTextsAdvanced : bp.readingTextsBasic;
  const texts = rawTexts.map((t, idx) => ({
    id: `t${idx + 1}`,
    label: `Text ${idx + 1}`,
    title: t.title,
    body: t.body,
  }));

  const readingQuestions: UnifiedObjectiveQuestion[] = bp.readingQuestions.map(
    (q, idx) => {
      const { mappedOptions, correctKey } = buildOptionsForQuestion(
        q.options,
        q.correctIndex,
        bp.setNumber + idx + providerSeed + levelSeed
      );
      return {
        id: `rq_${bp.setNumber}_${idx + 1}`,
        number: idx + 1,
        targetTextId: `t${q.targetIndex + 1}`,
        targetTextLabel: `Text ${q.targetIndex + 1}`,
        prompt: isAdvanced ? q.promptAdvanced : q.promptBasic,
        options: mappedOptions,
        correctKey,
        explanationDe: q.explanationDe,
        explanationAr: q.explanationAr,
        evidenceQuote: q.evidenceQuote,
      };
    }
  );

  const sprachbausteineSection =
    provider === 'telc'
      ? {
          instructionsDe: `${getProviderFullFormatLabel(provider, level)} · Sprachbausteine: Ergänzen Sie jede nummerierte Lücke [1]–[5] im Text durch die grammatikalisch und inhaltlich passende Option.`,
          texts: [
            {
              id: 'sb1',
              label: 'Text 1',
              title: bp.sprachbausteineTitle,
              body: isAdvanced
                ? bp.sprachbausteineBodyAdvanced
                : bp.sprachbausteineBodyBasic,
            },
          ],
          questions: bp.sprachbausteineItems.map((item, idx) => {
            const { mappedOptions, correctKey } = buildOptionsForQuestion(
              item.options,
              item.correctIndex,
              bp.setNumber + idx * 2 + levelSeed
            );
            return {
              id: `sbq_${bp.setNumber}_${idx + 1}`,
              number: idx + 1,
              targetTextId: 'sb1',
              targetTextLabel: 'Text 1',
              prompt: item.prompt,
              options: mappedOptions,
              correctKey,
              explanationDe: item.explanationDe,
              explanationAr: item.explanationAr,
            };
          }),
        }
      : undefined;

  const rawTranscript = isAdvanced
    ? bp.listeningTranscriptAdvanced
    : bp.listeningTranscriptBasic;
  const listeningQuestions: UnifiedObjectiveQuestion[] =
    bp.listeningQuestions.map((q, idx) => {
      if (q.isTrueFalse) {
        return {
          id: `hq_${bp.setNumber}_${idx + 1}`,
          number: idx + 1,
          prompt: q.prompt,
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: q.correctKey,
          explanationDe: q.explanationDe,
          explanationAr: q.explanationAr,
        };
      }
      const origIdx = q.correctKey === 'b' ? 1 : q.correctKey === 'c' ? 2 : 0;
      const opts = q.options ?? ['Option A', 'Option B', 'Option C'];
      const { mappedOptions, correctKey } = buildOptionsForQuestion(
        opts,
        origIdx,
        bp.setNumber + idx + providerSeed
      );
      return {
        id: `hq_${bp.setNumber}_${idx + 1}`,
        number: idx + 1,
        prompt: q.prompt,
        options: mappedOptions,
        correctKey,
        explanationDe: q.explanationDe,
        explanationAr: q.explanationAr,
      };
    });

  const minWords = getMinWordsForLevel(level);
  const writingSection: UnifiedWritingSection = {
    taskType: bp.writingTaskType,
    title: bp.writingTitle,
    situation: bp.writingSituation,
    instructionsDe: `${getProviderFullFormatLabel(provider, level)} · Schreiben: Verfassen Sie einen zusammenhängenden Text (${bp.writingTaskType}, mindestens ${minWords} Wörter) und berücksichtigen Sie alle Inhaltspunkte.`,
    register: bp.writingRegister,
    minWords,
    contentPoints: [...bp.writingPoints],
    redemittel: buildWritingRedemittel(bp.writingRegister, level),
    modelSolution: isAdvanced ? bp.writingModelAdvanced : bp.writingModelBasic,
    modelSolutionNotesDe: `Diese Musterlösung deckt alle ${bp.writingPoints.length} Inhaltspunkte auf Niveau ${level} im passenden Register (${bp.writingRegister}) strukturiert ab.`,
  };

  const speakingParts: [
    UnifiedSpeakingPartSheet,
    UnifiedSpeakingPartSheet,
    UnifiedSpeakingPartSheet,
  ] = [
    {
      partNumber: 1,
      title: 'Teil 1: Präsentation / Kontaktaufnahme',
      subtitle: bp.speakingPart1Topic,
      taskDescription: bp.speakingPart1Task,
      exampleTopics: [
        bp.speakingPart1Topic,
        `Persönliche Erfahrung zum Thema „${bp.title}“`,
        `Vergleich zwischen Ihrem Heimatland und Deutschland`,
      ],
      guidingQuestions: [
        'Welches konkrete Beispiel oder Erlebnis möchten Sie vorstellen?',
        'Warum ist dieses Thema im Alltag oder Beruf für Sie bedeutsam?',
        'Welche Schlussfolgerung oder Empfehlung geben Sie den Zuhörern?',
      ],
      redemittel: buildSpeakingRedemittelForPart(1, level),
      sampleDialogue: bp.speakingDialogues[0],
    },
    {
      partNumber: 2,
      title: 'Teil 2: Diskussion / Meinungsaustausch',
      subtitle: bp.speakingPart2Topic,
      taskDescription: bp.speakingPart2Task,
      exampleTopics: [
        bp.speakingPart2Topic,
        'Chancen und Risiken im Vergleich',
        'Praktische Lösungen für den Alltag',
      ],
      guidingQuestions: [
        'Welche zwei starken Argumente sprechen für diese Position?',
        'Welche Gegenargumente oder Grenzen müssen beachtet werden?',
        'Wie reagieren Sie höflich auf eine andere Meinung Ihres Partners?',
      ],
      redemittel: buildSpeakingRedemittelForPart(2, level),
      sampleDialogue: bp.speakingDialogues[1],
    },
    {
      partNumber: 3,
      title: 'Teil 3: Gemeinsam etwas planen',
      subtitle: bp.speakingPart3Topic,
      taskDescription: bp.speakingPart3Task,
      exampleTopics: [
        bp.speakingPart3Topic,
        'Termin, Ort und Ablauf abstimmen',
        'Aufgabenverteilung und Einladung klären',
      ],
      guidingQuestions: [
        'Wann und wo soll die gemeinsame Aktion stattfinden?',
        'Welche konkreten Aufgaben übernimmt jede Person?',
        'Welchen Kompromiss finden Sie bei unterschiedlichen Vorschlägen?',
      ],
      redemittel: buildSpeakingRedemittelForPart(3, level),
      sampleDialogue: bp.speakingDialogues[2],
    },
  ];

  return {
    id: `${provider}_${level}_set_${bp.setNumber}_${bp.slug}`,
    setNumber: bp.setNumber,
    provider,
    level,
    domain: bp.domain,
    domainLabelDe: bp.domainLabelDe,
    title: bp.title,
    subtitleDe: `${getProviderBadgeLabel(provider, level)} · ${bp.domainLabelDe}`,
    officialDurationMinutes: getOfficialExamDurationMinutes(provider, level),
    lesen: {
      instructionsDe: getReadingInstructions(provider, level),
      texts,
      questions: readingQuestions,
    },
    ...(sprachbausteineSection ? { sprachbausteine: sprachbausteineSection } : {}),
    hoeren: {
      instructionsDe: getListeningInstructions(provider, level),
      audioTitle: bp.listeningTitle,
      audioDurationLabel: isAdvanced ? '02:15' : '01:35',
      transcript: [
        {
          id: `hl_${bp.setNumber}_intro`,
          speaker: 'Prüfungsansage',
          text: isAdvanced
            ? `${getProviderFullFormatLabel(provider, level)}, Hörverstehen. Sie hören nun einen Beitrag zum Thema „${bp.listeningTitle}“.`
            : `${getProviderFullFormatLabel(provider, level)}, Hören. Sie hören jetzt ein Gespräch zum Thema „${bp.listeningTitle}“.`,
        },
        ...rawTranscript.map((line, idx) => ({
          id: `hl_${bp.setNumber}_${idx + 1}`,
          speaker: line.speaker,
          text: line.text,
        })),
      ],
      questions: listeningQuestions,
    },
    schreiben: writingSection,
    sprechen: {
      instructionsDe: `${getProviderFullFormatLabel(provider, level)} · Sprechen: Trainieren Sie alle drei Prüfungsteile strukturiert mit Aufgabenblatt, Leitfragen, Redemitteln und Musterdialogen.`,
      parts: speakingParts,
    },
  };
}

export function buildUnifiedExamSetsFor(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel,
  customSets: UnifiedExamThemeSet[] = []
): UnifiedExamThemeSet[] {
  const builtIn = ALL_UNIFIED_THEME_BLUEPRINTS.map((bp) =>
    buildBlueprintSet(bp, provider, level)
  );
  const matchingCustom = customSets
    .filter((set) => set.provider === provider && set.level === level)
    .map((set, idx) => ({
      ...set,
      setNumber: builtIn.length + idx + 1,
      isCustomAdmin: true,
    }));
  return [...builtIn, ...matchingCustom];
}

/* ==================== WORD LOOKUP FOR CLICK-TO-TRANSLATE ==================== */

export interface WordLookupResult {
  word: string;
  normalized: string;
  translationAr: string;
  explanationDe: string;
  found: boolean;
}

const SUFFIXES_TO_TRY = ['innen', 'ungen', 'heit', 'keit', 'lich', 'isch', 'en', 'er', 'es', 'em', 'e', 'n', 's'];

export function cleanWordToken(rawWord: string): string {
  return rawWord
    .replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g, '')
    .trim();
}

export function lookupWordTranslation(rawWord: string): WordLookupResult {
  const cleaned = cleanWordToken(rawWord);
  const lower = cleaned.toLowerCase();
  if (!lower) {
    return {
      word: rawWord,
      normalized: '',
      translationAr: '',
      explanationDe: '',
      found: false,
    };
  }

  // 1. Direct match
  if (EXAM_INLINE_GLOSSARY[lower]) {
    return {
      word: cleaned,
      normalized: lower,
      translationAr: EXAM_INLINE_GLOSSARY[lower].ar,
      explanationDe: EXAM_INLINE_GLOSSARY[lower].de,
      found: true,
    };
  }

  // 2. Suffix stripping match
  for (const suffix of SUFFIXES_TO_TRY) {
    if (lower.length > suffix.length + 3 && lower.endsWith(suffix)) {
      const stem = lower.slice(0, -suffix.length);
      if (EXAM_INLINE_GLOSSARY[stem]) {
        return {
          word: cleaned,
          normalized: stem,
          translationAr: EXAM_INLINE_GLOSSARY[stem].ar,
          explanationDe: EXAM_INLINE_GLOSSARY[stem].de,
          found: true,
        };
      }
    }
  }

  // 3. Compound word substring match (for German Komposita like "Krankenhausalltag")
  const keys = Object.keys(EXAM_INLINE_GLOSSARY).sort(
    (a, b) => b.length - a.length
  );
  for (const key of keys) {
    if (key.length >= 5 && lower.includes(key)) {
      return {
        word: cleaned,
        normalized: key,
        translationAr: EXAM_INLINE_GLOSSARY[key].ar,
        explanationDe: `Enthält „${key}“: ${EXAM_INLINE_GLOSSARY[key].de}`,
        found: true,
      };
    }
  }

  return {
    word: cleaned,
    normalized: lower,
    translationAr: 'كلمة ألمانية من نص الامتحان — يمكنك حفظها في قائمة المفردات للمراجعة',
    explanationDe: `Prüfungsvokabel aus dem Kontext („${cleaned}“). Speichere das Wort direkt in deiner Merkliste.`,
    found: false,
  };
}

/* ==================== OBJECTIVE EVALUATION ==================== */

export interface ObjectiveEvaluationSummary {
  correctCount: number;
  totalCount: number;
  answeredCount: number;
  percent: number;
  passed: boolean;
  itemResults: Record<
    string,
    {
      selectedKey: string | null;
      correctKey: string;
      isCorrect: boolean;
    }
  >;
}

export function evaluateObjectiveSection(
  questions: UnifiedObjectiveQuestion[],
  answers: Record<string, string>
): ObjectiveEvaluationSummary {
  let correctCount = 0;
  let answeredCount = 0;
  const itemResults: ObjectiveEvaluationSummary['itemResults'] = {};

  for (const q of questions) {
    const selected = answers[q.id] ?? null;
    if (selected !== null) answeredCount += 1;
    const isCorrect = selected === q.correctKey;
    if (isCorrect) correctCount += 1;
    itemResults[q.id] = {
      selectedKey: selected,
      correctKey: q.correctKey,
      isCorrect,
    };
  }

  const totalCount = questions.length;
  const percent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    correctCount,
    totalCount,
    answeredCount,
    percent,
    passed: percent >= 60,
    itemResults,
  };
}

/* ==================== WRITING EVALUATION (AI + DETERMINISTIC RUBRIC) ==================== */

export function countGermanWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

const GERMAN_CONNECTORS = [
  'weil',
  'da',
  'obwohl',
  'deshalb',
  'daher',
  'außerdem',
  'darüber hinaus',
  'jedoch',
  'allerdings',
  'einerseits',
  'andererseits',
  'trotzdem',
  'damit',
  'wenn',
  'dass',
  'zusammenfassend',
];

export function evaluateWritingRubricFallback(
  section: UnifiedWritingSection,
  level: UnifiedExamLevel,
  draftText: string
): UnifiedWritingEvalResult {
  const wordCount = countGermanWords(draftText);
  const lower = draftText.toLowerCase();

  // 1. Aufgabenerfüllung (0–25)
  const wordRatio = Math.min(1, wordCount / Math.max(1, section.minWords));
  const paragraphs = draftText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const taskScore = Math.min(
    25,
    Math.round(wordRatio * 18 + Math.min(7, paragraphs.length * 2.5))
  );

  // 2. Kommunikative Gestaltung (0–25)
  const hasSalutation =
    /(sehr geehrte|hallo|liebe[rn]?|guten tag|guten morgen)/i.test(draftText);
  const hasClosing =
    /(mit freundlichen grüßen|viele grüße|herzliche grüße|beste grüße|freundliche grüße)/i.test(
      draftText
    );
  const registerOk =
    section.register === 'formell'
      ? /\b(sie|ihnen|ihr|ihre|ihren|ihrem)\b/i.test(draftText)
      : true;
  const commScore = Math.min(
    25,
    (hasSalutation ? 9 : 2) +
      (hasClosing ? 9 : 2) +
      (registerOk ? 5 : 1) +
      (paragraphs.length >= 3 ? 2 : 0)
  );

  // 3. Grammatik & Satzbau (0–25)
  const connectorHits = GERMAN_CONNECTORS.filter((c) =>
    lower.includes(c)
  ).length;
  const sentences = draftText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
  const avgWordsPerSentence =
    sentences.length > 0 ? wordCount / sentences.length : 0;
  const goodSentenceStructure =
    avgWordsPerSentence >= 7 && avgWordsPerSentence <= 24;
  const grammarScore = Math.min(
    25,
    Math.round(
      Math.min(12, connectorHits * 3) +
        (goodSentenceStructure ? 8 : 4) +
        (wordCount >= section.minWords * 0.6 ? 5 : 2)
    )
  );

  // 4. Wortschatz & Ausdruck (0–25)
  const uniqueWords = new Set(
    lower
      .replace(/[^a-zäöüß\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4)
  ).size;
  const vocabRatio = wordCount > 0 ? uniqueWords / wordCount : 0;
  const vocabScore = Math.min(
    25,
    Math.round(
      Math.min(15, uniqueWords * 0.35) +
        (vocabRatio >= 0.35 ? 10 : Math.round(vocabRatio * 25))
    )
  );

  const scorePercent =
    wordCount < 12
      ? Math.min(25, Math.round((wordCount / 12) * 20))
      : Math.min(100, taskScore + commScore + grammarScore + vocabScore);
  const passed = scorePercent >= 60 && wordCount >= Math.round(section.minWords * 0.7);

  const tipsDe: string[] = [];
  if (wordCount < section.minWords) {
    tipsDe.push(
      `Erweitere deinen Text auf mindestens ${section.minWords} Wörter (aktuell ${wordCount} Wörter), um alle Inhaltspunkte ausführlich abzudecken.`
    );
  }
  if (!hasSalutation) {
    tipsDe.push(
      section.register === 'formell'
        ? 'Beginne mit einer passenden formellen Anrede (z. B. „Sehr geehrte Damen und Herren,“).'
        : 'Beginne mit einer passenden Begrüßung (z. B. „Hallo zusammen,“ oder „Liebe/r …,“).'
    );
  }
  if (!hasClosing) {
    tipsDe.push(
      section.register === 'formell'
        ? 'Schließe mit einer Grußformel wie „Mit freundlichen Grüßen“ und deinem Namen ab.'
        : 'Ergänze eine freundliche Grußformel am Ende (z. B. „Herzliche Grüße“).'
    );
  }
  if (connectorHits < 2) {
    tipsDe.push(
      'Nutze mehr Konnektoren (z. B. „deshalb“, „außerdem“, „obwohl“, „darüber hinaus“), um Sätze flüssiger zu verbinden.'
    );
  }
  if (tipsDe.length === 0) {
    tipsDe.push(
      'Sehr gute Struktur und überzeugender Ausdruck! Vergleiche deinen Text jetzt mit der Musterlösung für letzte Feinheiten.'
    );
  }

  return {
    wordCount,
    minWords: section.minWords,
    scorePercent,
    passed,
    cefrEstimate: passed ? level : level === 'B2' ? 'B1' : level === 'B1' ? 'A2' : 'A1',
    summaryDe: passed
      ? `Stark geschrieben! Dein Text erreicht ${scorePercent}% und erfüllt die Anforderungen für ${level} (${wordCount}/${section.minWords} Wörter).`
      : `Guter Ansatz (${scorePercent}%), aber einige Prüfkriterien fehlen noch (${wordCount}/${section.minWords} Wörter). Sieh dir die Tipps und die Musterlösung an.`,
    summaryAr: passed
      ? `أحسنت! حقق نصك نسبة ${scorePercent}% ويستوفي متطلبات مستوى ${level}.`
      : `محاولة جيدة (${scorePercent}%)، لكن يُنصح بإكمال عدد الكلمات والنقاط المطلوبة ثم مقارنة نصك بالحل النموذجي.`,
    criteria: [
      {
        labelDe: 'Aufgabenerfüllung & Länge',
        score: taskScore,
        maxScore: 25,
        feedbackDe:
          wordCount >= section.minWords
            ? `Zielwortzahl erreicht (${wordCount}/${section.minWords} Wörter) und klar gegliedert.`
            : `Aktuell ${wordCount} von empfohlenen ${section.minWords} Wörtern.`,
      },
      {
        labelDe: 'Kommunikative Gestaltung',
        score: commScore,
        maxScore: 25,
        feedbackDe:
          hasSalutation && hasClosing
            ? `Anrede, Schluss und Register (${section.register}) sind stimmig.`
            : 'Prüfe Anrede, Schlussformel und Absätze passend zur Textsorte.',
      },
      {
        labelDe: 'Grammatik & Satzverknüpfung',
        score: grammarScore,
        maxScore: 25,
        feedbackDe:
          connectorHits >= 2
            ? `${connectorHits} sinnvolle Satzverknüpfungen erkannt.`
            : 'Verbinde Hauptsätze stärker mit Nebensätzen und Konnektoren.',
      },
      {
        labelDe: 'Wortschatz & Ausdruck',
        score: vocabScore,
        maxScore: 25,
        feedbackDe: `${uniqueWords} verschiedene Inhaltswörter verwendet.`,
      },
    ],
    tipsDe,
    source: 'rubric',
  };
}

export async function evaluateUnifiedWriting(
  set: UnifiedExamThemeSet,
  draftText: string
): Promise<UnifiedWritingEvalResult> {
  const fallback = evaluateWritingRubricFallback(
    set.schreiben,
    set.level,
    draftText
  );
  if (countGermanWords(draftText) < 12) {
    return fallback;
  }

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? globalThis.setTimeout(() => controller.abort(), 4500)
    : null;

  try {
    const res = await fetch(resolveApiUrl('/api/exam-center/evaluate-writing'), {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller?.signal,
      body: JSON.stringify({
        level: set.level,
        provider: set.provider,
        formatName: getProviderFullFormatLabel(set.provider, set.level),
        taskTitle: set.schreiben.title,
        situation: set.schreiben.situation,
        instructions: set.schreiben.instructionsDe,
        contentPoints: set.schreiben.contentPoints,
        register: set.schreiben.register,
        minWords: set.schreiben.minWords,
        studentText: draftText,
      }),
    });

    if (!res.ok) return fallback;
    const data = await res.json();
    const evalObj = data?.evaluation;
    if (!evalObj || typeof evalObj !== 'object') return fallback;

    const aiPercent =
      typeof evalObj.overallScorePercent === 'number'
        ? Math.max(0, Math.min(100, Math.round(evalObj.overallScorePercent)))
        : typeof evalObj.scorePercent === 'number'
        ? Math.max(0, Math.min(100, Math.round(evalObj.scorePercent)))
        : fallback.scorePercent;

    const aiTips: string[] = Array.isArray(evalObj.improvementTipsDe)
      ? evalObj.improvementTipsDe.filter((t: unknown): t is string => typeof t === 'string')
      : Array.isArray(evalObj.tipsDe)
      ? evalObj.tipsDe.filter((t: unknown): t is string => typeof t === 'string')
      : fallback.tipsDe;

    return {
      ...fallback,
      scorePercent: aiPercent,
      passed: aiPercent >= 60,
      cefrEstimate:
        typeof evalObj.estimatedCefr === 'string'
          ? evalObj.estimatedCefr
          : fallback.cefrEstimate,
      summaryDe:
        typeof evalObj.summaryDe === 'string' && evalObj.summaryDe.trim()
          ? evalObj.summaryDe.trim()
          : fallback.summaryDe,
      summaryAr:
        typeof evalObj.summaryAr === 'string' && evalObj.summaryAr.trim()
          ? evalObj.summaryAr.trim()
          : fallback.summaryAr,
      tipsDe: aiTips.length > 0 ? aiTips : fallback.tipsDe,
      source: 'ai',
    };
  } catch {
    return fallback;
  } finally {
    if (timeoutId !== null) {
      globalThis.clearTimeout(timeoutId);
    }
  }
}

export function formatCountdownSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

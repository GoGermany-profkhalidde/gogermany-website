import type {
  CustomVocabList,
  CustomVocabWord,
  InlinePracticeItem,
  LearningCenterCmsTopic,
  LearningCenterLevel,
  MatchingPair,
  ThematicClozeItem,
  ThematicTopicPackage,
  ThematicTopicSeed,
  ThematicTrueFalseItem,
  ThematicVocabItem,
} from '../types/learningCenter';
import { THEMATIC_LIBRARY_A1 } from '../data/learningCenter/thematicLibraryA1';
import { THEMATIC_LIBRARY_A2 } from '../data/learningCenter/thematicLibraryA2';
import { THEMATIC_LIBRARY_B1 } from '../data/learningCenter/thematicLibraryB1';
import { THEMATIC_LIBRARY_B2 } from '../data/learningCenter/thematicLibraryB2';
import { THEMATIC_LIBRARY_C1 } from '../data/learningCenter/thematicLibraryC1';
import { THEMATIC_LIBRARY_C2 } from '../data/learningCenter/thematicLibraryC2';
import { buildLevelSeeds, type CompactTopicInput } from '../data/learningCenter/thematicLibraryHelpers';

export const BUILTIN_THEMATIC_SEEDS: ThematicTopicSeed[] = [
  ...THEMATIC_LIBRARY_A1,
  ...THEMATIC_LIBRARY_A2,
  ...THEMATIC_LIBRARY_B1,
  ...THEMATIC_LIBRARY_B2,
  ...THEMATIC_LIBRARY_C1,
  ...THEMATIC_LIBRARY_C2,
];

export const THEMATIC_LEVEL_ORDER: LearningCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function parseGermanTerm(raw: string): { article?: 'der' | 'die' | 'das'; word: string; full: string } {
  const trimmed = raw.trim();
  const match = trimmed.match(/^(der|die|das)\s+(.+)$/i);
  if (match) {
    const art = match[1].toLowerCase() as 'der' | 'die' | 'das';
    return { article: art, word: match[2].trim(), full: `${art} ${match[2].trim()}` };
  }
  return { word: trimmed, full: trimmed };
}

function normalizeAnswer(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:„“"'()]/g, '')
    .replace(/\s+/g, ' ');
}

export function checkClozeAnswer(input: string, item: ThematicClozeItem): boolean {
  const normalized = normalizeAnswer(input);
  if (!normalized) return false;
  const targets = [item.answer, ...(item.acceptedAnswers ?? [])].map(normalizeAnswer);
  return targets.includes(normalized);
}

export function cmsTopicToSeed(cms: LearningCenterCmsTopic): ThematicTopicSeed {
  let parsed: Partial<CompactTopicInput> = {};
  try {
    parsed = JSON.parse(cms.payloadJson || '{}') as Partial<CompactTopicInput>;
  } catch {
    parsed = {};
  }

  const vocab: [string, string, string?][] =
    Array.isArray(parsed.vocab) && parsed.vocab.length >= 3
      ? parsed.vocab
      : [
          ['der Schwerpunkt', 'المحور الأساسي', 'die Schwerpunkte'],
          ['die Übung', 'التمرين', 'die Übungen'],
          ['der Ausdruck', 'التعبير', 'die Ausdrücke'],
          ['die Aufgabe', 'المهمة', 'die Aufgaben'],
          ['verstehen', 'يفهم'],
          ['anwenden', 'يطبّق'],
        ];

  const phrases: [string, string][] =
    Array.isArray(parsed.phrases) && parsed.phrases.length >= 2
      ? parsed.phrases
      : [
          [`Heute vertiefen wir das Thema „${cms.titleDe}“.`, `نتعمق اليوم في موضوع «${cms.titleAr}».`],
          ['Bitte achten Sie auf den genauen Wortschatz und die Satzstruktur.', 'يرجى الانتباه إلى دقة المفردات وبنية الجملة.'],
          ['Mit regelmäßiger Wiederholung sitzen alle Ausdrücke sicher.', 'بالمراجعة المنتظمة تثبت جميع التعبيرات بقوة.'],
        ];

  const built = buildLevelSeeds(cms.level, [
    {
      categoryDe: cms.categoryDe || 'Prof. Khalid Spezial',
      categoryAr: cms.categoryAr || 'مواضيع خاصة من البروفيسور خالد',
      defaultGrammarDe: parsed.grammarDe || `Grammatikfokus ${cms.level}`,
      defaultGrammarAr: parsed.grammarAr || `تركيز القواعد لمستوى ${cms.level}`,
      defaultGrammarPattern: parsed.grammarPattern || 'Subjekt + Verb (Pos. 2) + Ergänzung',
      defaultGrammarRuleDe:
        parsed.grammarRuleDe || `Achte beim Thema „${cms.titleDe}“ auf präzise Satzverknüpfung auf ${cms.level}-Niveau.`,
      defaultGrammarRuleAr:
        parsed.grammarRuleAr || `انتبه في موضوع «${cms.titleAr}» إلى دقة الروابط وبناء الجملة وفق مستوى ${cms.level}.`,
      topics: [
        {
          slug: cms.id.replace(/^th-[a-z0-9]+-/, ''),
          titleDe: cms.titleDe,
          titleAr: cms.titleAr,
          difficulty: cms.difficulty,
          summaryDe: cms.summaryDe,
          summaryAr: cms.summaryAr,
          grammarDe: parsed.grammarDe || '',
          grammarAr: parsed.grammarAr || '',
          grammarPattern: parsed.grammarPattern || '',
          grammarRuleDe: parsed.grammarRuleDe || '',
          grammarRuleAr: parsed.grammarRuleAr || '',
          vocab,
          phrases,
          readingDe: parsed.readingDe,
          readingAr: parsed.readingAr,
          listeningDe: parsed.listeningDe,
          listeningAr: parsed.listeningAr,
          writingPromptDe: parsed.writingPromptDe,
          writingPromptAr: parsed.writingPromptAr,
          writingModelDe: parsed.writingModelDe,
          writingModelAr: parsed.writingModelAr,
          roleA: parsed.roleA,
          roleB: parsed.roleB,
        },
      ],
    },
  ])[0];

  return {
    ...built,
    id: cms.id,
    audioUrl: cms.audioUrl || undefined,
    targetGroups: cms.targetGroups,
    isCustomCms: true,
  };
}

export function getAllThematicSeeds(cmsTopics: LearningCenterCmsTopic[] = []): ThematicTopicSeed[] {
  const publishedCms = cmsTopics.filter((item) => item.published).map(cmsTopicToSeed);
  const existingIds = new Set(BUILTIN_THEMATIC_SEEDS.map((s) => s.id));
  const merged = [...BUILTIN_THEMATIC_SEEDS];
  for (const custom of publishedCms) {
    if (existingIds.has(custom.id)) {
      const idx = merged.findIndex((m) => m.id === custom.id);
      if (idx >= 0) merged[idx] = custom;
    } else {
      merged.unshift(custom);
    }
  }
  return merged;
}

export function getThematicSeedsByLevel(
  level: LearningCenterLevel,
  cmsTopics: LearningCenterCmsTopic[] = []
): ThematicTopicSeed[] {
  return getAllThematicSeeds(cmsTopics).filter((s) => s.level === level);
}

export function getThematicCategoriesByLevel(
  level: LearningCenterLevel,
  cmsTopics: LearningCenterCmsTopic[] = []
): { categoryDe: string; categoryAr: string; count: number }[] {
  const seeds = getThematicSeedsByLevel(level, cmsTopics);
  const map = new Map<string, { categoryDe: string; categoryAr: string; count: number }>();
  for (const s of seeds) {
    const existing = map.get(s.categoryDe);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(s.categoryDe, { categoryDe: s.categoryDe, categoryAr: s.categoryAr, count: 1 });
    }
  }
  return Array.from(map.values());
}

/** Deterministic option rotation so the correct answer is never always in position 0 */
function rotateOptions(options: string[], seedStr: string): string[] {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 997;
  }
  const unique = Array.from(new Set(options));
  const shift = unique.length > 0 ? hash % unique.length : 0;
  return [...unique.slice(shift), ...unique.slice(0, shift)];
}

export function buildThematicPackage(seed: ThematicTopicSeed): ThematicTopicPackage {
  const vocabItems: ThematicVocabItem[] = seed.vocab.map(([rawDe, ar, exDe, plural]) => {
    const parsed = parseGermanTerm(rawDe);
    return {
      word: parsed.word,
      article: parsed.article,
      plural,
      ar,
      exampleDe: exDe || `Im Thema „${seed.titleDe}“ verwendet man „${parsed.full}“.`,
      exampleAr: `في موضوع «${seed.titleAr}» نستخدم مفردة «${ar}».`,
    };
  });

  const v0 = vocabItems[0] ?? { word: seed.titleDe, ar: seed.titleAr, exampleDe: seed.summaryDe, exampleAr: seed.summaryAr };
  const v1 = vocabItems[1] ?? v0;
  const v2 = vocabItems[2] ?? v0;
  const v3 = vocabItems[3] ?? v1;
  const v4 = vocabItems[4] ?? v2;
  const v5 = vocabItems[5] ?? v3;

  const fullWord = (v: ThematicVocabItem) => (v.article ? `${v.article} ${v.word}` : v.word);

  const redemittel = seed.redemittel.map(([de, ar]) => ({ de, ar }));
  const r0 = redemittel[0] ?? { de: seed.summaryDe, ar: seed.summaryAr };
  const r1 = redemittel[1] ?? r0;
  const r2 = redemittel[2] ?? r0;

  const examples = [
    ...redemittel.map((r) => ({ de: r.de, ar: r.ar })),
    { de: v0.exampleDe, ar: v0.exampleAr },
    { de: v1.exampleDe, ar: v1.exampleAr },
  ];

  // 5. Reading comprehension questions (3 items)
  const readingQuestions: InlinePracticeItem[] = [
    {
      id: `${seed.id}-rq1`,
      promptDe: `Worum geht es im Lesetext zum Thema „${seed.titleDe}“ hauptsächlich?`,
      promptAr: `ما الفكرة الرئيسية لنص القراءة حول موضوع «${seed.titleAr}»؟`,
      options: rotateOptions(
        [
          seed.summaryDe,
          `Es geht ausschließlich um historische Architektur im 18. Jahrhundert.`,
          `Der Text empfiehlt, das Thema „${seed.titleDe}“ im Alltag komplett zu ignorieren.`,
          `Der Text handelt nur von Wettervorhersagen auf dem Meer.`,
        ],
        `${seed.id}-rq1`
      ),
      correctAnswer: seed.summaryDe,
      explanationDe: `Der Lesetext vermittelt die Kerninhalte von „${seed.titleDe}“: ${seed.summaryDe}`,
      explanationAr: `يقدّم النص المحاور الأساسية لموضوع «${seed.titleAr}»: ${seed.summaryAr}`,
    },
    {
      id: `${seed.id}-rq2`,
      promptDe: `Welches Schlüsselwort spielt laut Text im Bereich „${seed.titleDe}“ eine zentrale Rolle?`,
      promptAr: `ما الكلمة المفتاحية التي تلعب دوراً محورياً في النص؟`,
      options: rotateOptions(
        [fullWord(v0), 'das U-Boot', 'der Komet', 'die Steinzeit'],
        `${seed.id}-rq2`
      ),
      correctAnswer: fullWord(v0),
      explanationDe: `„${fullWord(v0)}“ (${v0.ar}) ist ein zentraler Schlüsselbegriff dieses Themenpakets.`,
      explanationAr: `«${fullWord(v0)}» (${v0.ar}) هو مصطلح مفتاحي أساسي في هذا الدرس.`,
    },
    {
      id: `${seed.id}-rq3`,
      promptDe: `Welche Aussage passt inhaltlich zum Lesetext?`,
      promptAr: `أي عبارة تتوافق مع مضمون نص القراءة؟`,
      options: rotateOptions(
        [
          r0.de,
          `Begriffe wie „${fullWord(v1)}“ haben nichts mit diesem Thema zu tun.`,
          `Auf ${seed.level}-Niveau braucht man keine Redemittel für „${seed.titleDe}“.`,
          `Das Thema ist im deutschsprachigen Raum völlig unbekannt.`,
        ],
        `${seed.id}-rq3`
      ),
      correctAnswer: r0.de,
      explanationDe: `Der Satz „${r0.de}“ stammt direkt aus den zentralen Aussagen des Lesetextes.`,
      explanationAr: `العبارة «${r0.ar}» مأخوذة مباشرة من صلب أفكار نص القراءة.`,
    },
  ];

  // 6. Listening comprehension questions (3 items)
  const firstTurn = seed.dialogue[0] ?? [seed.roleA, r0.de, r0.ar];
  const secondTurn = seed.dialogue[1] ?? [seed.roleB, r1.de, r1.ar];
  const lastTurn = seed.dialogue[seed.dialogue.length - 1] ?? [seed.roleB, r2.de, r2.ar];

  const listeningQuestions: InlinePracticeItem[] = [
    {
      id: `${seed.id}-lq1`,
      promptDe: `Welches Thema besprechen ${firstTurn[0]} und ${secondTurn[0]} im Hörtext?`,
      promptAr: `ما الموضوع الذي يناقشه المتحدثان في نص الاستماع؟`,
      options: rotateOptions(
        [
          seed.titleDe,
          'Reparatur eines Segelboots',
          'Astronomie im Mittelalter',
          'Regeln für Schachturniere',
        ],
        `${seed.id}-lq1`
      ),
      correctAnswer: seed.titleDe,
      explanationDe: `Im gesamten Hördialog geht es konkret um „${seed.titleDe}“ (${seed.categoryDe}).`,
      explanationAr: `يدور الحوار الصوتي بالكامل حول موضوع «${seed.titleAr}».`,
    },
    {
      id: `${seed.id}-lq2`,
      promptDe: `Welche Begriffe nennt ${secondTurn[0]} im Gespräch ausdrücklich?`,
      promptAr: `ما المفردات التي ذكرها المتحدث الثاني صراحةً في الحوار؟`,
      options: rotateOptions(
        [
          `${fullWord(v0)} und ${fullWord(v1)}`,
          'Nur Fahrpläne nach Australien',
          'Ausschließlich historische Jahreszahlen',
          'Nichts zum Thema',
        ],
        `${seed.id}-lq2`
      ),
      correctAnswer: `${fullWord(v0)} und ${fullWord(v1)}`,
      explanationDe: `Höre genau auf die zweite Sprechzeile: Dort werden „${fullWord(v0)}“ und „${fullWord(v1)}“ erwähnt.`,
      explanationAr: `في الجملة الثانية من الحوار يتم ذكر «${v0.ar}» و«${v1.ar}» بوضوح.`,
    },
    {
      id: `${seed.id}-lq3`,
      promptDe: `Wie fasst ${lastTurn[0]} das Gespräch am Ende zusammen?`,
      promptAr: `كيف يختم المتحدث الحوار في النهاية؟`,
      options: rotateOptions(
        [
          r2.de,
          'Das Gespräch wird ohne Ergebnis abgebrochen.',
          'Beide beschließen, das Thema nie wieder anzusprechen.',
          'Es gibt keine Lösung für das Anliegen.',
        ],
        `${seed.id}-lq3`
      ),
      correctAnswer: r2.de,
      explanationDe: `Am Schluss des Hördialogs fällt die Aussage: „${r2.de}“`,
      explanationAr: `يختتم الحوار الصوتي بالعبارة: «${r2.ar}».`,
    },
  ];

  // 10. Multiple-Choice exercises (4 items)
  const multipleChoice: InlinePracticeItem[] = [
    {
      id: `${seed.id}-mc1`,
      promptDe: `Was bedeutet „${fullWord(v0)}“ auf Arabisch?`,
      promptAr: `ما معنى «${fullWord(v0)}» باللغة العربية؟`,
      options: rotateOptions([v0.ar, v1.ar, v2.ar, v3.ar], `${seed.id}-mc1`),
      correctAnswer: v0.ar,
      explanationDe: `„${fullWord(v0)}“ heißt auf Arabisch „${v0.ar}“.`,
      explanationAr: `الترجمة الصحيحة لـ «${fullWord(v0)}» هي «${v0.ar}».`,
    },
    {
      id: `${seed.id}-mc2`,
      promptDe: `Welches deutsche Wort entspricht „${v2.ar}“?`,
      promptAr: `ما الكلمة الألمانية المقابلة لـ «${v2.ar}»؟`,
      options: rotateOptions([fullWord(v2), fullWord(v0), fullWord(v4), fullWord(v5)], `${seed.id}-mc2`),
      correctAnswer: fullWord(v2),
      explanationDe: `„${v2.ar}“ wird im Deutschen mit „${fullWord(v2)}“ übersetzt.`,
      explanationAr: `الكلمة الألمانية الصحيحة لـ «${v2.ar}» هي «${fullWord(v2)}».`,
    },
    {
      id: `${seed.id}-mc3`,
      promptDe: `Welche Grammatikregel gehört besonders zu diesem Thema („${seed.grammarFocusDe}“)?`,
      promptAr: `أي قاعدة نحوية ترتبط بهذا الدرس («${seed.grammarFocusAr}»)؟`,
      options: rotateOptions(
        [
          seed.grammarRuleDe,
          'Im Deutschen steht das konjugierte Verb im Aussagesatz immer ganz am Anfang.',
          'Nomen werden im Deutschen grundsätzlich klein geschrieben.',
          'Adjektive erhalten im Deutschen niemals Endungen.',
        ],
        `${seed.id}-mc3`
      ),
      correctAnswer: seed.grammarRuleDe,
      explanationDe: `Muster: ${seed.grammarPattern} — ${seed.grammarRuleDe}`,
      explanationAr: `القاعدة: ${seed.grammarRuleAr}`,
    },
    {
      id: `${seed.id}-mc4`,
      promptDe: `Welches Redemittel passt inhaltlich am besten zu „${r1.ar}“?`,
      promptAr: `أي عبارة ألمانية تعبّر بدقة عن «${r1.ar}»؟`,
      options: rotateOptions(
        [
          r1.de,
          r0.de === r1.de ? `Ich weiß gar nichts über ${seed.titleDe}.` : r0.de,
          r2.de === r1.de ? `Dieses Thema interessiert mich nicht.` : r2.de,
          'Guten Appetit und gute Reise!',
        ],
        `${seed.id}-mc4`
      ),
      correctAnswer: r1.de,
      explanationDe: `„${r1.de}“ entspricht genau der Bedeutung „${r1.ar}“.`,
      explanationAr: `«${r1.de}» تعني بدقة «${r1.ar}».`,
    },
  ];

  // 11. Cloze (Lückentexte) — 3 items
  const clozeExercises: ThematicClozeItem[] = [
    {
      id: `${seed.id}-cl1`,
      sentenceBefore: `Im Bereich „${seed.titleDe}“ ist der Begriff `,
      sentenceAfter: ` besonders wichtig.`,
      answer: fullWord(v0),
      acceptedAnswers: [v0.word, fullWord(v0)],
      hintAr: `المعنى المطلوب: ${v0.ar}${v0.article ? ` (الأداة: ${v0.article})` : ''}`,
      explanationDe: `Die gesuchte Vokabel lautet „${fullWord(v0)}“ (${v0.ar}).`,
      explanationAr: `الكلمة المطلوبة في الفراغ هي «${fullWord(v0)}» وتعني «${v0.ar}».`,
    },
    {
      id: `${seed.id}-cl2`,
      sentenceBefore: `Für einen sicheren Umgang mit diesem Thema sollte man auch `,
      sentenceAfter: ` genau kennen.`,
      answer: fullWord(v1),
      acceptedAnswers: [v1.word, fullWord(v1)],
      hintAr: `المعنى المطلوب: ${v1.ar}${v1.article ? ` (الأداة: ${v1.article})` : ''}`,
      explanationDe: `Richtig eingesetzt heißt es „${fullWord(v1)}“ (${v1.ar}).`,
      explanationAr: `الإجابة الصحيحة هي «${fullWord(v1)}» (${v1.ar}).`,
    },
    {
      id: `${seed.id}-cl3`,
      sentenceBefore: `Ein weiterer zentraler Ausdruck in dieser Lektion ist `,
      sentenceAfter: `.`,
      answer: fullWord(v3),
      acceptedAnswers: [v3.word, fullWord(v3)],
      hintAr: `المعنى المطلوب: ${v3.ar}${v3.article ? ` (الأداة: ${v3.article})` : ''}`,
      explanationDe: `Hier passt „${fullWord(v3)}“ (${v3.ar}).`,
      explanationAr: `المفردة المناسبة هنا هي «${fullWord(v3)}» (${v3.ar}).`,
    },
  ];

  // 12. Matching Pairs (Zuordnungsübungen) — 5 pairs
  const matchingPairs: MatchingPair[] = vocabItems.slice(0, 5).map((item, idx) => ({
    id: `${seed.id}-mp${idx + 1}`,
    left: fullWord(item),
    right: item.ar,
  }));

  // 13. True / False exercises (4 items)
  const trueFalseExercises: ThematicTrueFalseItem[] = [
    {
      id: `${seed.id}-tf1`,
      statementDe: `„${fullWord(v0)}“ bedeutet auf Arabisch „${v0.ar}“.`,
      statementAr: `تعني كلمة «${fullWord(v0)}» باللغة العربية «${v0.ar}».`,
      isTrue: true,
      explanationDe: `Richtig! „${fullWord(v0)}“ entspricht exakt „${v0.ar}“.`,
      explanationAr: `صحيح! الترجمة الدقيقة لـ «${fullWord(v0)}» هي «${v0.ar}».`,
    },
    {
      id: `${seed.id}-tf2`,
      statementDe: `„${fullWord(v1)}“ bedeutet auf Arabisch „${v4.ar}“.`,
      statementAr: `تعني كلمة «${fullWord(v1)}» باللغة العربية «${v4.ar}».`,
      isTrue: v1.ar === v4.ar,
      explanationDe:
        v1.ar === v4.ar
          ? `Richtig! Beide Bedeutungen stimmen überein.`
          : `Falsch! „${fullWord(v1)}“ bedeutet „${v1.ar}“, während „${v4.ar}“ zu „${fullWord(v4)}“ gehört.`,
      explanationAr:
        v1.ar === v4.ar
          ? `صحيح!`
          : `خطأ! «${fullWord(v1)}» تعني «${v1.ar}»، أما «${v4.ar}» فمقابلها «${fullWord(v4)}».`,
    },
    {
      id: `${seed.id}-tf3`,
      statementDe: `Im Fokus dieser ${seed.level}-Einheit steht die Grammatik „${seed.grammarFocusDe}“.`,
      statementAr: `تركّز وحدة ${seed.level} هذه على القاعدة النحوية «${seed.grammarFocusAr}».`,
      isTrue: true,
      explanationDe: `Richtig! Muster: ${seed.grammarPattern}`,
      explanationAr: `صحيح! القاعدة المحورية هنا هي: ${seed.grammarFocusAr}.`,
    },
    {
      id: `${seed.id}-tf4`,
      statementDe: `Der Satz „${r0.de}“ hat nichts mit dem Thema „${seed.titleDe}“ zu tun.`,
      statementAr: `الجملة «${r0.de}» لا علاقة لها بموضوع «${seed.titleAr}».`,
      isTrue: false,
      explanationDe: `Falsch! Das ist eines der wichtigsten Redemittel dieses Themas (${r0.ar}).`,
      explanationAr: `خطأ! هذه الجملة من أهم العبارات الجاهزة لهذا الموضوع (${r0.ar}).`,
    },
  ];

  // 14 & 15. Final Test (Abschlusstest + ausführliche Lösungen) — 5 items
  const finalTest: InlinePracticeItem[] = [
    {
      id: `${seed.id}-ft1`,
      promptDe: `Wortschatz: Wie übersetzt man „${v4.ar}“ korrekt ins Deutsche?`,
      promptAr: `المفردات: ما الترجمة الألمانية الصحيحة لـ «${v4.ar}»؟`,
      options: rotateOptions([fullWord(v4), fullWord(v0), fullWord(v1), fullWord(v2)], `${seed.id}-ft1`),
      correctAnswer: fullWord(v4),
      explanationDe: `Korrekt ist „${fullWord(v4)}“ (${v4.ar}).`,
      explanationAr: `الإجابة الصحيحة هي «${fullWord(v4)}».`,
    },
    {
      id: `${seed.id}-ft2`,
      promptDe: `Redemittel: Welcher Satz passt ideal zum Abschluss einer Aussage über „${seed.titleDe}“?`,
      promptAr: `العبارات الجاهزة: أي جملة تناسب ختام حديثك عن «${seed.titleAr}»؟`,
      options: rotateOptions(
        [
          r2.de,
          'Entschuldigung, wo ist der nächste Zoo?',
          'Ich habe meinen Regenschirm gestern verloren.',
          'Das Buch hat genau dreihundert grüne Seiten.',
        ],
        `${seed.id}-ft2`
      ),
      correctAnswer: r2.de,
      explanationDe: `„${r2.de}“ (${r2.ar}) rundet das Thema stilistisch passend auf ${seed.level}-Niveau ab.`,
      explanationAr: `الجملة «${r2.ar}» تختم الحديث بأسلوب مناسب لمستوى ${seed.level}.`,
    },
    {
      id: `${seed.id}-ft3`,
      promptDe: `Grammatik (${seed.grammarFocusDe}): Welches Strukturmuster gehört zu dieser Lektion?`,
      promptAr: `القواعد: أي نموذج تركيبي ينتمي إلى هذا الدرس؟`,
      options: rotateOptions(
        [
          seed.grammarPattern,
          'Verb (Pos. 4) + Artikel + kein Subjekt',
          'Nur Infinitiv ohne Subjekt und ohne Verb',
          'Alle Wörter rückwärts anordnen',
        ],
        `${seed.id}-ft3`
      ),
      correctAnswer: seed.grammarPattern,
      explanationDe: `Das zentrale Grammatikmuster lautet: „${seed.grammarPattern}“. ${seed.grammarRuleDe}`,
      explanationAr: `النموذج النحوي الصحيح هو «${seed.grammarPattern}». ${seed.grammarRuleAr}`,
    },
    {
      id: `${seed.id}-ft4`,
      promptDe: `Textverständnis: Welche Begriffe gehören gemeinsam zum Kernwortschatz von „${seed.titleDe}“?`,
      promptAr: `الفهم: أي مجموعة مفردات تنتمي معاً إلى صلب موضوع «${seed.titleAr}»؟`,
      options: rotateOptions(
        [
          `${fullWord(v0)}, ${fullWord(v2)}, ${fullWord(v5)}`,
          'der Vulkan, die Galaxie, der Dinosaurier',
          'der Pirat, das Segel, die Schatzinsel',
          'der Pinguin, der Gletscher, der Eisberg',
        ],
        `${seed.id}-ft4`
      ),
      correctAnswer: `${fullWord(v0)}, ${fullWord(v2)}, ${fullWord(v5)}`,
      explanationDe: `Alle drei Begriffe (${v0.ar}, ${v2.ar}, ${v5.ar}) sind Kernvokabeln dieser Einheit.`,
      explanationAr: `المفردات الثلاث (${v0.ar}، ${v2.ar}، ${v5.ar}) من صلب مفردات هذا الدرس.`,
    },
    {
      id: `${seed.id}-ft5`,
      promptDe: `Sprachpraxis: Welche Kombination aus Ziel und Strategie hilft dir beim Thema „${seed.titleDe}“ am meisten?`,
      promptAr: `التطبيق العملي: أي استراتيجية تساعدك أكثر لإتقان موضوع «${seed.titleAr}»؟`,
      options: rotateOptions(
        [
          `Wortschatz (${fullWord(v0)}, ${fullWord(v1)}) aktiv in eigenen Sätzen mit „${seed.grammarFocusDe}“ anwenden`,
          'Nur einzelne Wörter lesen und niemals laut sprechen oder schreiben',
          'Die Grammatikregel komplett ignorieren und ohne Struktur antworten',
          'Auf die Schreib- und Sprechübung vollständig verzichten',
        ],
        `${seed.id}-ft5`
      ),
      correctAnswer: `Wortschatz (${fullWord(v0)}, ${fullWord(v1)}) aktiv in eigenen Sätzen mit „${seed.grammarFocusDe}“ anwenden`,
      explanationDe: `Aktive Anwendung von Wortschatz, Redemitteln und Grammatik in Sprechen und Schreiben festigt das ${seed.level}-Niveau nachhaltig.`,
      explanationAr: `التطبيق العملي للمفردات والعبارات والقواعد في التحدث والكتابة هو أفضل طريق لإتقان مستوى ${seed.level}.`,
    },
  ];

  const checklistByLevel: Record<LearningCenterLevel, string[]> = {
    A1: [
      'Freundliche Anrede und passender Gruß am Ende',
      `Mindestens 3 Wörter aus dem Wortschatz (${v0.word}, ${v1.word}, ${v2.word}) eingebaut`,
      'Kurze, klare Hauptsätze mit Verb auf Position 2',
      'Alle Punkte der Aufgabe vollständig beantwortet',
    ],
    A2: [
      'Passende Einleitung, Hauptteil und freundlicher Abschluss mit Frage',
      `Themenwortschatz (${v0.word}, ${v1.word}) und mindestens ein Redemittel verwendet`,
      `Grammatik „${seed.grammarFocusDe}“ bewusst angewendet`,
      'Verbindungswörter wie „weil“, „deshalb“ oder „außerdem“ eingebaut',
    ],
    B1: [
      'Klare Gliederung: Einleitung, eigene Erfahrung, Vor-/Nachteile, Fazit',
      `Schlüsselbegriffe (${v0.word}, ${v1.word}, ${v2.word}) präzise eingesetzt`,
      `Nebensätze und Grammatik „${seed.grammarFocusDe}“ sicher genutzt`,
      'Wortzahl und Adressatenbezug (Goethe/telc/ÖSD B1) eingehalten',
    ],
    B2: [
      'Strukturierte Argumentation mit These, Begründung, Gegenargument und Fazit',
      `Differenzierter B2-Wortschatz (${v0.word}, ${v1.word}, ${v2.word}) verwendet`,
      `Gehobene Konnektoren und „${seed.grammarFocusDe}“ korrekt eingebunden`,
      'Sachlicher, kohärenter Stil passend zu Goethe/telc/ÖSD B2',
    ],
    C1: [
      'Präzise Fragestellung, analytische Tiefe und differenzierte Perspektiven',
      `Akademischer Wortschatz (${v0.word}, ${v1.word}, ${v2.word}) und Nominalstil`,
      `Komplexe Satzgefüge und „${seed.grammarFocusDe}“ stilsicher eingesetzt`,
      'Klare Textkohäsion und überzeugendes Resümee auf C1-Niveau',
    ],
    C2: [
      'Mehrperspektivische Durchdringung normativer und begrifflicher Spannungsfelder',
      `Nuancierte Wortwahl (${v0.word}, ${v1.word}, ${v2.word}) ohne Redundanzen`,
      `Stilistische Eleganz und „${seed.grammarFocusDe}“ makellos beherrscht`,
      'Pointierte Schlussfolgerung auf muttersprachnahem C2-Niveau',
    ],
  };

  return {
    id: seed.id,
    level: seed.level,
    categoryDe: seed.categoryDe,
    categoryAr: seed.categoryAr,
    titleDe: seed.titleDe,
    titleAr: seed.titleAr,
    difficulty: seed.difficulty,
    isCustomCms: seed.isCustomCms,
    targetGroups: seed.targetGroups,
    audioUrl: seed.audioUrl,
    descriptionDe: seed.summaryDe,
    descriptionAr: seed.summaryAr,
    goalsDe: seed.goalsDe,
    goalsAr: seed.goalsAr,
    vocab: vocabItems,
    examples,
    redemittel,
    grammar: {
      titleDe: seed.grammarFocusDe,
      titleAr: seed.grammarFocusAr,
      pattern: seed.grammarPattern,
      ruleDe: seed.grammarRuleDe,
      ruleAr: seed.grammarRuleAr,
      examples: [
        { de: r0.de, ar: r0.ar },
        { de: r1.de, ar: r1.ar },
      ],
    },
    reading: {
      titleDe: `Lesetext (${seed.level}): ${seed.titleDe}`,
      textDe: seed.readingDe,
      textAr: seed.readingAr,
      questions: readingQuestions,
    },
    listening: {
      titleDe: `Hörverstehen (${seed.level}): ${seed.titleDe}`,
      scriptDe: seed.listeningDe,
      scriptAr: seed.listeningAr,
      audioUrl: seed.audioUrl,
      questions: listeningQuestions,
    },
    writing: {
      promptDe: seed.writingPromptDe,
      promptAr: seed.writingPromptAr,
      checklistDe: checklistByLevel[seed.level],
      modelSolutionDe: seed.writingModelDe,
      modelSolutionAr: seed.writingModelAr,
    },
    speaking: {
      dialogue: seed.dialogue.map(([speaker, de, ar]) => ({ speaker, de, ar })),
      speakingPromptsDe: [
        `Stelle das Thema „${seed.titleDe}“ in 4–6 Sätzen frei vor und nutze dabei „${fullWord(v0)}“ und „${fullWord(v1)}“.`,
        `Welche persönlichen Erfahrungen oder Beobachtungen hast du zu „${seed.titleDe}“ in deinem Heimatland und in Deutschland gemacht?`,
        `Wende den Satz „${r0.de}“ in einem eigenen Beispiel an und begründe deine Sichtweise.`,
      ],
      speakingPromptsAr: [
        `قدّم موضوع «${seed.titleAr}» بحرية في 4 إلى 6 جمل مستعملاً المفردات الأساسية.`,
        `ما تجربتك أو ملاحظاتك حول «${seed.titleAr}» بين بلدك وألمانيا؟`,
        `وظّف العبارة «${r0.ar}» في مثال من عندك مع تعليل رأيك.`,
      ],
    },
    roleplay: {
      titleDe: `Partner-Rollenspiel: ${seed.titleDe}`,
      titleAr: `لعب أدوار ثنائي: ${seed.titleAr}`,
      contextDe: `Übt zu zweit (oder mit dem KI-Dialog-Simulator) eine realistische Gesprächssituation zum Thema „${seed.titleDe}“ auf ${seed.level}-Niveau.`,
      contextAr: `تدرّب مع زميلك (أو عبر محاكي الحوار الذكي) على موقف واقعي حول «${seed.titleAr}» بمستوى ${seed.level}.`,
      roleADe: `${seed.roleA}: Eröffnet das Gespräch, stellt Fragen zu „${fullWord(v0)}“ und bringt einen eigenen Vorschlag ein.`,
      roleAAr: `الدور أ (${seed.roleA}): يفتتح الحوار ويطرح أسئلة حول «${v0.ar}» ويقدم اقتراحاً.`,
      roleBDe: `${seed.roleB}: Reagiert freundlich, erklärt „${fullWord(v1)}“ und „${fullWord(v2)}“ und findet gemeinsam eine Lösung.`,
      roleBAr: `الدور ب (${seed.roleB}): يتفاعل بأدب ويشرح «${v1.ar}» و«${v2.ar}» ويصل مع الشريك إلى اتفاق.`,
      guidingPointsDe: [
        `Begrüßung und Einstieg zum Thema „${seed.titleDe}“`,
        `Austausch über ${fullWord(v0)} und ${fullWord(v1)}`,
        `Rückfrage, Reaktion und Einsatz von „${seed.grammarFocusDe}“`,
        `Gemeinsames Ergebnis und höfliche Verabschiedung`,
      ],
      starterPhrases: redemittel,
    },
    multipleChoice,
    clozeExercises,
    matchingPairs,
    trueFalseExercises,
    finalTest,
  };
}

/* ==================== PURE HELPERS FOR PERSONAL VOCAB LISTS ==================== */

export function addCustomVocabList(
  lists: CustomVocabList[],
  name: string,
  level: LearningCenterLevel | 'ALLE'
): CustomVocabList[] {
  const trimmed = name.trim();
  if (!trimmed) return lists;
  const newList: CustomVocabList = {
    id: `cvl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: trimmed,
    level,
    words: [],
    createdAt: new Date().toISOString(),
  };
  return [newList, ...lists];
}

export function deleteCustomVocabList(lists: CustomVocabList[], listId: string): CustomVocabList[] {
  return lists.filter((list) => list.id !== listId);
}

export function addWordToCustomList(
  lists: CustomVocabList[],
  listId: string,
  wordInput: Omit<CustomVocabWord, 'id' | 'addedAt'>
): CustomVocabList[] {
  const cleanWord = wordInput.word.trim();
  const cleanAr = wordInput.arTranslation.trim();
  if (!cleanWord || !cleanAr) return lists;

  return lists.map((list) => {
    if (list.id !== listId) return list;
    const duplicate = list.words.some(
      (w) => w.word.toLowerCase() === cleanWord.toLowerCase() && (w.article ?? '') === (wordInput.article ?? '')
    );
    if (duplicate) return list;
    const nextWord: CustomVocabWord = {
      id: `cvw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: cleanWord,
      article: wordInput.article ?? '',
      arTranslation: cleanAr,
      exampleDe: wordInput.exampleDe?.trim() || undefined,
      level: wordInput.level,
      addedAt: new Date().toISOString(),
    };
    return { ...list, words: [nextWord, ...list.words] };
  });
}

export function removeWordFromCustomList(
  lists: CustomVocabList[],
  listId: string,
  wordId: string
): CustomVocabList[] {
  return lists.map((list) =>
    list.id === listId ? { ...list, words: list.words.filter((w) => w.id !== wordId) } : list
  );
}

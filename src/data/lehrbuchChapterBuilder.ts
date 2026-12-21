import type {
  LehrbuchChapter,
  LehrbuchDialogueLine,
  LehrbuchExamBridge,
  LehrbuchExerciseBlock,
  LehrbuchExerciseItem,
  LehrbuchGrammarTable,
  LehrbuchLevel,
  LehrbuchPhraseItem,
  LehrbuchStolperfalle,
  LehrbuchVocabItem,
} from '../types/lehrbuch';

export type ClozeTuple = readonly [prompt: string, answer: string, explanation: string];
export type ChoiceTuple = readonly [
  prompt: string,
  options: readonly [string, string, string],
  answer: string,
  explanation: string,
];

export interface LehrbuchCustomBlockSeed {
  title: string;
  kind: 'lueckentext' | 'auswahl' | 'satzbau' | 'fehlerkorrektur' | 'umformung';
  instruction: string;
  items: ClozeTuple[] | ChoiceTuple[];
}

export interface LehrbuchChapterSeed {
  id: string;
  level: LehrbuchLevel;
  bandNumber: number;
  chapterNumber: number;
  title: string;
  subtitle: string;
  introDe: string;
  introAr: string;
  learningGoals: string[];
  dialogueTitle: string;
  dialogue: LehrbuchDialogueLine[];
  vocabulary: LehrbuchVocabItem[];
  collocations: string[];
  phrases: LehrbuchPhraseItem[];
  grammarTitle: string;
  grammarExplanationDe: string;
  grammarExplanationAr: string;
  grammarFormula: string;
  grammarTable: LehrbuchGrammarTable;
  stolperfallen: LehrbuchStolperfalle[];
  block1Title?: string;
  block1Instruction?: string;
  block1Items?: ClozeTuple[];
  block2Title?: string;
  block2Instruction?: string;
  block2Items?: ChoiceTuple[];
  block3Title?: string;
  block3Instruction?: string;
  block3Kind?: 'satzbau' | 'fehlerkorrektur' | 'umformung';
  block3Items?: ClozeTuple[];
  customBlocks?: LehrbuchCustomBlockSeed[];
  examBridge: LehrbuchExamBridge;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function isChoiceTuple(entry: ClozeTuple | ChoiceTuple): entry is ChoiceTuple {
  return entry.length === 4 && Array.isArray(entry[1]);
}

export function buildLehrbuchChapter(seed: LehrbuchChapterSeed): LehrbuchChapter {
  let num = 1;
  const mapCloze = (tuples: ClozeTuple[]): LehrbuchExerciseItem[] =>
    tuples.map(([prompt, answer, explanation]) => ({
      num: pad2(num++),
      prompt,
      answer,
      explanation,
    }));

  const mapChoice = (tuples: ChoiceTuple[]): LehrbuchExerciseItem[] =>
    tuples.map(([prompt, options, answer, explanation]) => ({
      num: pad2(num++),
      prompt,
      options: [...options],
      answer,
      explanation,
    }));

  const mapMixed = (tuples: ClozeTuple[] | ChoiceTuple[]): LehrbuchExerciseItem[] =>
    tuples.map((entry) => {
      if (isChoiceTuple(entry)) {
        const [prompt, options, answer, explanation] = entry;
        return { num: pad2(num++), prompt, options: [...options], answer, explanation };
      }
      const [prompt, answer, explanation] = entry;
      return { num: pad2(num++), prompt, answer, explanation };
    });

  const exerciseBlocks: LehrbuchExerciseBlock[] = seed.customBlocks
    ? seed.customBlocks.map((b, idx) => ({
        id: `${seed.id}-b${idx + 1}`,
        title: b.title,
        kind: b.kind,
        instruction: b.instruction,
        items: mapMixed(b.items),
      }))
    : [
        {
          id: `${seed.id}-b1`,
          title: seed.block1Title ?? 'Übung 1',
          kind: 'lueckentext',
          instruction: seed.block1Instruction ?? '',
          items: mapCloze(seed.block1Items ?? []),
        },
        {
          id: `${seed.id}-b2`,
          title: seed.block2Title ?? 'Übung 2',
          kind: 'auswahl',
          instruction: seed.block2Instruction ?? '',
          items: mapChoice(seed.block2Items ?? []),
        },
        {
          id: `${seed.id}-b3`,
          title: seed.block3Title ?? 'Übung 3',
          kind: seed.block3Kind ?? 'umformung',
          instruction: seed.block3Instruction ?? '',
          items: mapCloze(seed.block3Items ?? []),
        },
      ];

  return {
    id: seed.id,
    level: seed.level,
    bandNumber: seed.bandNumber,
    chapterNumber: seed.chapterNumber,
    title: seed.title,
    subtitle: seed.subtitle,
    introDe: seed.introDe,
    introAr: seed.introAr,
    learningGoals: [...seed.learningGoals],
    dialogueTitle: seed.dialogueTitle,
    dialogue: seed.dialogue,
    vocabulary: seed.vocabulary,
    collocations: seed.collocations,
    phrases: seed.phrases,
    grammarTitle: seed.grammarTitle,
    grammarExplanationDe: seed.grammarExplanationDe,
    grammarExplanationAr: seed.grammarExplanationAr,
    grammarFormula: seed.grammarFormula,
    grammarTable: seed.grammarTable,
    stolperfallen: [...seed.stolperfallen],
    exerciseBlocks,
    examBridge: seed.examBridge,
  };
}

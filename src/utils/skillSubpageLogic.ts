import { THEMATIC_VOCAB_LISTS } from '../data/grammarWorksheets/thematicVocabData';
import { VOCAB_ENTRIES } from '../data/vocabData';
import type {
  Exercise,
  HoerenExercise,
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  ModelltestExercise,
  SchreibenExercise,
  SprechenExercise,
} from '../types/exam';
import type { EntryHubLevel } from './levelHubCatalog';
import { HANGMAN_VOCAB_BY_LEVEL } from './studyPlanData';

export interface HangmanVocabItem {
  word: string;
  hintDe: string;
  hintArDarija: string;
  topic: string;
}

export type SkillSubpageId = 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';
export type SkillPartFilter = 'all' | 'teil-1' | 'teil-2' | 'teil-3' | 'simulation';

export interface LevelEntryCardSpec {
  level: EntryHubLevel;
  titleDe: string;
  badgeDe: string;
  descriptionDe: string;
  descriptionAr: string;
  accentTone: 'navy' | 'gold' | 'crimson' | 'navy-crimson';
}

export const GERMAN_LEVEL_ENTRY_CARDS: LevelEntryCardSpec[] = [
  {
    level: 'A1',
    titleDe: 'A1 · Anfänger',
    badgeDe: 'Start & Grundlagen',
    descriptionDe: 'Erste Sätze, Alltagswortschatz, Basis-Grammatik und Start-Deutsch-Training.',
    descriptionAr: 'المستوى الأول · البداية والأساسيات اليومية',
    accentTone: 'navy',
  },
  {
    level: 'A2',
    titleDe: 'A2 · Grundstufe',
    badgeDe: 'Alltag & Beruf',
    descriptionDe: 'Sichere Gespräche im Alltag, E-Mails verstehen, Hören & Lesen Schritt für Schritt.',
    descriptionAr: 'المستوى الثاني · المحادثة والحياة اليومية',
    accentTone: 'gold',
  },
  {
    level: 'B1',
    titleDe: 'B1 · Mittelstufe',
    badgeDe: 'telc · Goethe · ÖSD',
    descriptionDe: 'Komplette Prüfungsvorbereitung für Zertifikat B1: Lesen, Hören, Schreiben & Sprechen.',
    descriptionAr: 'المستوى المتوسط B1 · التحضير الشامل للامتحان',
    accentTone: 'crimson',
  },
  {
    level: 'B2',
    titleDe: 'B2 · Beruf & Prüfung',
    badgeDe: 'telc B2 & Ausbildung',
    descriptionDe: 'Originalnahe Modelltests, anspruchsvolle Texte, formelle Briefe und Ausbildungsvorbereitung.',
    descriptionAr: 'المستوى المتقدم B2 · الامتحان والتكوين المهني',
    accentTone: 'navy-crimson',
  },
];

export interface SkillExerciseCard {
  id: string;
  level: EntryHubLevel;
  skill: SkillSubpageId;
  part: Exclude<SkillPartFilter, 'all'>;
  partLabelDe: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCount: number;
  isFreePreview: boolean;
  isSimulation: boolean;
  exercise?: Exercise;
}

export interface SplitScreenQuestionOption {
  key: string;
  label: string;
}

export interface SplitScreenQuestion {
  id: string;
  number: number;
  prompt: string;
  options: SplitScreenQuestionOption[];
  correctKey: string;
  explanationDe: string;
}

export interface SplitScreenMeaningEntry {
  term: string;
  meaningDe: string;
  meaningAr: string;
}

export interface SplitScreenPassageSection {
  id: string;
  heading?: string;
  sentences: string[];
}

export interface SplitScreenPracticePayload {
  id: string;
  level: EntryHubLevel;
  skill: SkillSubpageId;
  partLabelDe: string;
  title: string;
  instructionsDe: string;
  durationMinutes: number;
  mode: 'reading' | 'listening' | 'writing' | 'speaking';
  sections: SplitScreenPassageSection[];
  audioTranscript?: { speaker: string; line: string }[];
  questions: SplitScreenQuestion[];
  meanings: SplitScreenMeaningEntry[];
  writingPrompt?: {
    situation: string;
    bullets: string[];
    minWords: number;
    sampleLetter: string;
    closingReminder: string;
  };
  speakingPrompt?: {
    overview: string;
    tasks: { heading: string; description: string; prompts: string[] }[];
    redemittel: { category: string; phrases: string[] }[];
  };
}

export function getSkillHeadingDe(level: EntryHubLevel, skill: SkillSubpageId): string {
  const prefix = level === 'B1' || level === 'B2' ? `telc ${level}` : `Deutsch ${level}`;
  switch (skill) {
    case 'hoeren':
      return `${prefix} Hören`;
    case 'lesen':
      return `Deutsch ${level} Lesen`;
    case 'schreiben':
      return `Deutsch ${level} Schreiben`;
    case 'sprechen':
      return `Deutsch ${level} Sprechen`;
  }
}

export function getSkillSubtitleDe(level: EntryHubLevel, skill: SkillSubpageId): string {
  switch (skill) {
    case 'hoeren':
      return `Hörverstehen auf Niveau ${level} mit Audio-Player, Transkript und direkter Auswertung.`;
    case 'lesen':
      return `Leseverstehen auf Niveau ${level} im Split-Screen mit Markier-Stift, Bedeutungen und Timer.`;
    case 'schreiben':
      return `E-Mails, Briefe und Stellungnahmen auf Niveau ${level} mit Leitpunkten und Musterlösung.`;
    case 'sprechen':
      return `Mündliche Prüfung auf Niveau ${level} mit Aufgabenkarten, Redemitteln und Gesprächsleitfaden.`;
  }
}

export function splitIntoHighlightableSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const rawParts = cleaned.split(/(?<=[.!?])\s+/);
  return rawParts.map((s) => s.trim()).filter(Boolean);
}

const FALLBACK_MEANINGS: Record<EntryHubLevel, SplitScreenMeaningEntry[]> = {
  A1: [
    { term: 'Termin', meaningDe: 'festgelegter Zeitpunkt für ein Treffen', meaningAr: 'موعد' },
    { term: 'Anmeldung', meaningDe: 'Registrierung für einen Kurs oder eine Stelle', meaningAr: 'التسجيل' },
    { term: 'geöffnet', meaningDe: 'nicht geschlossen, man kann hineingehen', meaningAr: 'مفتوح' },
    { term: 'Auskunft', meaningDe: 'Information oder Antwort auf eine Frage', meaningAr: 'معلومة / استفسار' },
  ],
  A2: [
    { term: 'Vereinbarung', meaningDe: 'gemeinsame Abmachung zwischen zwei Personen', meaningAr: 'اتفاق' },
    { term: 'Ermäßigung', meaningDe: 'günstigerer Preis (Rabatt)', meaningAr: 'تخفيض' },
    { term: 'Teilnahme', meaningDe: 'das Mitmachen bei einem Kurs oder Event', meaningAr: 'المشاركة' },
    { term: 'Verspätung', meaningDe: 'etwas kommt später als geplant', meaningAr: 'تأخر' },
  ],
  B1: [
    { term: 'Voraussetzung', meaningDe: 'Bedingung, die vorher erfüllt sein muss', meaningAr: 'شرط أساسي' },
    { term: 'Erfahrung', meaningDe: 'Wissen aus eigener Praxis', meaningAr: 'خبرة / تجربة' },
    { term: 'Entscheidung', meaningDe: 'Wahl zwischen mehreren Möglichkeiten', meaningAr: 'قرار' },
    { term: 'Unterstützung', meaningDe: 'Hilfe in einer wichtigen Situation', meaningAr: 'دعم / مساعدة' },
  ],
  B2: [
    { term: 'Maßnahme', meaningDe: 'gezielter Schritt zur Lösung eines Problems', meaningAr: 'إجراء / تدبير' },
    { term: 'Verantwortung', meaningDe: 'Pflicht, für Aufgaben oder Folgen einzustehen', meaningAr: 'مسؤولية' },
    { term: 'Nachhaltigkeit', meaningDe: 'langfristig umwelt- und zukunftsschonendes Handeln', meaningAr: 'الاستدامة' },
    { term: 'Stellungnahme', meaningDe: 'begründete eigene Meinung zu einem Thema', meaningAr: 'موقف / تعليق مكتوب' },
  ],
};

function extractContextualMeanings(
  level: EntryHubLevel,
  fullText: string
): SplitScreenMeaningEntry[] {
  const lower = fullText.toLowerCase();
  const matched: SplitScreenMeaningEntry[] = [];
  const seen = new Set<string>();

  for (const entry of VOCAB_ENTRIES) {
    const base = entry.word.trim();
    if (base.length < 4) continue;
    const key = base.toLowerCase();
    if (seen.has(key)) continue;
    if (lower.includes(key)) {
      seen.add(key);
      matched.push({
        term: entry.article ? `${entry.article} ${base}` : base,
        meaningDe: entry.germanExplanation,
        meaningAr: entry.arabic,
      });
      if (matched.length >= 6) break;
    }
  }

  for (const fb of FALLBACK_MEANINGS[level]) {
    if (matched.length >= 6) break;
    if (!seen.has(fb.term.toLowerCase())) {
      seen.add(fb.term.toLowerCase());
      matched.push(fb);
    }
  }

  return matched;
}

export function buildSkillExerciseCards(
  exercises: Exercise[],
  level: EntryHubLevel,
  skill: SkillSubpageId,
  filter: SkillPartFilter = 'all'
): SkillExerciseCard[] {
  const levelExercises = exercises.filter((e) => e.level === level);
  const cards: SkillExerciseCard[] = [];

  if (skill === 'lesen') {
    const lesen1 = levelExercises.filter((e): e is Lesen1Exercise => e.category === 'lesen-1');
    const lesen2 = levelExercises.filter((e): e is Lesen2Exercise => e.category === 'lesen-2');
    const lesen3 = levelExercises.filter((e): e is Lesen3Exercise => e.category === 'lesen-3');

    lesen1.slice(0, 6).forEach((ex) => {
      cards.push({
        id: ex.id,
        level,
        skill,
        part: 'teil-1',
        partLabelDe: 'Teil 1',
        title: ex.title,
        subtitle: 'Globalverstehen · Überschriften zuordnen',
        durationMinutes: 15,
        questionCount: ex.texts.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });

    lesen2.slice(0, 6).forEach((ex) => {
      cards.push({
        id: ex.id,
        level,
        skill,
        part: 'teil-2',
        partLabelDe: 'Teil 2',
        title: ex.title,
        subtitle: ex.subtitle || 'Detailverstehen · Multiple Choice (a/b/c)',
        durationMinutes: 20,
        questionCount: ex.questions.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });

    lesen3.slice(0, 6).forEach((ex) => {
      cards.push({
        id: ex.id,
        level,
        skill,
        part: 'teil-3',
        partLabelDe: 'Teil 3',
        title: ex.title,
        subtitle: 'Selektives Lesen · Anzeigen zuordnen',
        durationMinutes: 15,
        questionCount: ex.situations.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });
  } else if (skill === 'hoeren') {
    const hoeren = levelExercises.filter((e): e is HoerenExercise => e.category === 'hoeren');
    hoeren.slice(0, 12).forEach((ex) => {
      const part: Exclude<SkillPartFilter, 'all'> =
        ex.part === 1 ? 'teil-1' : ex.part === 2 ? 'teil-2' : 'teil-3';
      cards.push({
        id: ex.id,
        level,
        skill,
        part,
        partLabelDe: `Teil ${ex.part}`,
        title: ex.title,
        subtitle: ex.partLabel || `Hörverstehen Teil ${ex.part} · Richtig / Falsch`,
        durationMinutes: 10,
        questionCount: ex.statements.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });
  } else if (skill === 'schreiben') {
    const schreiben = levelExercises.filter(
      (e): e is SchreibenExercise => e.category === 'schreiben'
    );
    schreiben.slice(0, 9).forEach((ex, idx) => {
      const partIdx = (idx % 3) + 1;
      const part: Exclude<SkillPartFilter, 'all'> =
        partIdx === 1 ? 'teil-1' : partIdx === 2 ? 'teil-2' : 'teil-3';
      cards.push({
        id: ex.id,
        level,
        skill,
        part,
        partLabelDe: `Teil ${partIdx}`,
        title: ex.title,
        subtitle: `${ex.taskType} · mind. ${ex.minWords} Wörter`,
        durationMinutes: ex.durationMinutes || 30,
        questionCount: ex.bullets.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });
  } else if (skill === 'sprechen') {
    const sprechen = levelExercises.filter(
      (e): e is SprechenExercise => e.category === 'sprechen'
    );
    sprechen.slice(0, 9).forEach((ex, idx) => {
      const partIdx = (idx % 3) + 1;
      const part: Exclude<SkillPartFilter, 'all'> =
        partIdx === 1 ? 'teil-1' : partIdx === 2 ? 'teil-2' : 'teil-3';
      cards.push({
        id: ex.id,
        level,
        skill,
        part,
        partLabelDe: `Teil ${partIdx}`,
        title: ex.title,
        subtitle: ex.partLabel || 'Mündliche Prüfung · Gespräch & Redemittel',
        durationMinutes: ex.durationMinutes || 15,
        questionCount: ex.tasks.length,
        isFreePreview: false,
        isSimulation: false,
        exercise: ex,
      });
    });
  }

  // Append official full simulations for the selected level
  const modelltests = levelExercises.filter(
    (e): e is ModelltestExercise => e.category === 'modelltest'
  );
  modelltests.slice(0, 3).forEach((mt) => {
    cards.push({
      id: `${skill}-sim-${mt.id}`,
      level,
      skill,
      part: 'simulation',
      partLabelDe: 'Simulation',
      title: `${mt.title} (${skill === 'hoeren' ? 'Hören' : skill === 'lesen' ? 'Lesen' : skill === 'schreiben' ? 'Schreiben' : 'Sprechen'})`,
      subtitle: mt.subtitle || `Komplette Prüfungssimulation ${level}`,
      durationMinutes: mt.durationMinutes || 45,
      questionCount: 15,
      isFreePreview: false,
      isSimulation: true,
      exercise: mt,
    });
  });

  const filtered = filter === 'all' ? cards : cards.filter((c) => c.part === filter);

  // Guarantee Card 1 (index 0) is ALWAYS free for guests, and Card 2+ carries lock badge for guests
  return filtered.map((card, index) => ({
    ...card,
    isFreePreview: index === 0,
  }));
}

export function buildSplitScreenPracticePayload(
  card: SkillExerciseCard
): SplitScreenPracticePayload | null {
  const ex = card.exercise;
  if (!ex) return null;

  if (ex.category === 'lesen-2') {
    const fullText = ex.paragraphs.join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        'Lesen Sie den Text aufmerksam und wählen Sie für jede Aufgabe die richtige Lösung (a, b oder c).',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.paragraphs.map((p, idx) => ({
        id: `p-${idx}`,
        sentences: splitIntoHighlightableSentences(p),
      })),
      questions: ex.questions.map((q) => ({
        id: `q-${q.number}`,
        number: q.number,
        prompt: q.prompt,
        options: q.options.map((o) => ({ key: o.key, label: o.text })),
        correctKey: q.correct,
        explanationDe: q.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'lesen-1') {
    const fullText = ex.texts.map((t) => t.content).join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Lesen Sie die kurzen Texte und ordnen Sie jedem Text die passende Überschrift zu.',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.texts.map((t) => ({
        id: `t-${t.number}`,
        heading: `Text ${t.number}`,
        sentences: splitIntoHighlightableSentences(t.content),
      })),
      questions: ex.texts.map((t) => {
        // Show the correct headline + 3 plausible distractors as clean large choice buttons
        const correctHeadline = ex.headlines.find(
          (h) => h.key.toLowerCase() === t.correctHeadline.toLowerCase()
        );
        const distractors = ex.headlines
          .filter((h) => h.key.toLowerCase() !== t.correctHeadline.toLowerCase())
          .slice(0, 3);
        const combined = correctHeadline
          ? [correctHeadline, ...distractors].sort((a, b) => a.key.localeCompare(b.key))
          : ex.headlines.slice(0, 4);
        return {
          id: `t-q-${t.number}`,
          number: t.number,
          prompt: `Welche Überschrift passt am besten zu Text ${t.number}?`,
          options: combined.map((h) => ({ key: h.key, label: h.text })),
          correctKey: t.correctHeadline,
          explanationDe: t.explanation,
        };
      }),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'lesen-3') {
    const fullText = ex.ads.map((a) => `${a.headline} ${a.body}`).join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Lesen Sie die Anzeigen links und finden Sie für jede Situation die passende Anzeige (oder X = nicht passend).',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.ads.map((ad) => ({
        id: `ad-${ad.key}`,
        heading: `Anzeige ${ad.key.toUpperCase()} · ${ad.headline}`,
        sentences: splitIntoHighlightableSentences(
          ad.contact ? `${ad.body} ${ad.contact}` : ad.body
        ),
      })),
      questions: ex.situations.slice(0, 6).map((sit) => {
        const correctKey = sit.correctAd.toLowerCase();
        const candidateKeys = new Set<string>([correctKey, 'x']);
        for (const ad of ex.ads) {
          if (candidateKeys.size >= 4) break;
          candidateKeys.add(ad.key.toLowerCase());
        }
        const options = Array.from(candidateKeys)
          .sort()
          .map((k) => {
            if (k === 'x') {
              return { key: 'x', label: 'Keine Anzeige passt (X)' };
            }
            const ad = ex.ads.find((a) => a.key.toLowerCase() === k);
            return {
              key: k,
              label: ad ? `Anzeige ${k.toUpperCase()}: ${ad.headline}` : `Anzeige ${k.toUpperCase()}`,
            };
          });
        return {
          id: `sit-${sit.number}`,
          number: sit.number,
          prompt: sit.text,
          options,
          correctKey,
          explanationDe: sit.explanation,
        };
      }),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'hoeren') {
    const fullText = ex.transcript.map((t) => t.line).join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'hoeren',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Hören Sie den Hörtext aufmerksam an und entscheiden Sie: Richtig oder Falsch.',
      durationMinutes: card.durationMinutes,
      mode: 'listening',
      sections: ex.transcript.map((line, idx) => ({
        id: `tr-${idx}`,
        heading: line.speaker,
        sentences: splitIntoHighlightableSentences(line.line),
      })),
      audioTranscript: ex.transcript,
      questions: ex.statements.map((st) => ({
        id: `h-${st.number}`,
        number: st.number,
        prompt: st.text,
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: st.correct,
        explanationDe: st.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'schreiben') {
    const fullText = [...ex.flyerParagraphs, ex.promptIntro, ...ex.bullets].join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'schreiben',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe: ex.promptIntro,
      durationMinutes: ex.durationMinutes || 30,
      mode: 'writing',
      sections: [
        {
          id: 'flyer',
          heading: ex.flyerTitle,
          sentences: ex.flyerParagraphs.flatMap((p) => splitIntoHighlightableSentences(p)),
        },
      ],
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      writingPrompt: {
        situation: ex.promptIntro,
        bullets: ex.bullets,
        minWords: ex.minWords,
        sampleLetter: ex.sampleLetter,
        closingReminder: ex.closingReminder,
      },
    };
  }

  if (ex.category === 'sprechen') {
    const fullText = [
      ex.overview,
      ...ex.tasks.flatMap((t) => [t.heading, t.description, ...t.prompts]),
    ].join(' ');
    return {
      id: ex.id,
      level: card.level,
      skill: 'sprechen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe: ex.overview,
      durationMinutes: ex.durationMinutes || 15,
      mode: 'speaking',
      sections: ex.tasks.map((t, idx) => ({
        id: `sp-${idx}`,
        heading: t.heading,
        sentences: splitIntoHighlightableSentences(t.description),
      })),
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      speakingPrompt: {
        overview: ex.overview,
        tasks: ex.tasks,
        redemittel: ex.redemittel,
      },
    };
  }

  return null;
}

const VALID_GERMAN_WORD_RE = /^[A-ZÄÖÜß]{3,20}$/;

const EXTRA_A1_A2_HANGMAN_WORDS: Record<'A1' | 'A2', HangmanVocabItem[]> = {
  A1: [
    { word: 'APOTHEKE', hintDe: 'Dort kauft man Medikamente.', hintArDarija: 'الصيدلية', topic: 'Gesundheit' },
    { word: 'ARBEIT', hintDe: 'Tätigkeit im Beruf oder Job.', hintArDarija: 'العمل / الخدمة', topic: 'Beruf' },
    { word: 'BAHNHOF', hintDe: 'Dort fahren die Züge ab.', hintArDarija: 'محطة القطار', topic: 'Verkehr' },
    { word: 'BÄCKEREI', hintDe: 'Geschäft für Brot und Brötchen.', hintArDarija: 'المخبزة', topic: 'Einkaufen' },
    { word: 'BRÜDER', hintDe: 'Plural von Bruder in der Familie.', hintArDarija: 'الإخوة', topic: 'Familie' },
    { word: 'EINKAUFEN', hintDe: 'Lebensmittel oder Kleidung kaufen.', hintArDarija: 'التسوق', topic: 'Alltag' },
    { word: 'FAHRKARTE', hintDe: 'Ticket für Bus oder Zug.', hintArDarija: 'تذكرة القطار أو الحافلة', topic: 'Verkehr' },
    { word: 'FAMILIE', hintDe: 'Eltern, Kinder und Geschwister.', hintArDarija: 'العائلة', topic: 'Familie' },
    { word: 'FENSTER', hintDe: 'Durch das Glas sieht man nach draußen.', hintArDarija: 'النافذة', topic: 'Wohnen' },
    { word: 'FLUGHAFEN', hintDe: 'Ort, an dem Flugzeuge starten und landen.', hintArDarija: 'المطار', topic: 'Reisen' },
    { word: 'FRÜHSTÜCK', hintDe: 'Die erste Mahlzeit am Morgen.', hintArDarija: 'الفطور', topic: 'Essen' },
    { word: 'GESCHENK', hintDe: 'Etwas Schönes zum Geburtstag.', hintArDarija: 'هدية', topic: 'Freizeit' },
    { word: 'HALTESTELLE', hintDe: 'Dort wartet man auf den Bus.', hintArDarija: 'موقف الحافلة', topic: 'Verkehr' },
    { word: 'HAUSAUFGABE', hintDe: 'Übung für den Deutschkurs zu Hause.', hintArDarija: 'الواجب المنزلي', topic: 'Lernen' },
    { word: 'KAFFEE', hintDe: 'Warmes Getränk am Morgen.', hintArDarija: 'القهوة', topic: 'Essen' },
    { word: 'KLEIDUNG', hintDe: 'Jacke, Hose, Hemd und Schuhe.', hintArDarija: 'الملابس', topic: 'Alltag' },
    { word: 'KÜHLSCHRANK', hintDe: 'Hält Lebensmittel in der Küche kalt.', hintArDarija: 'الثلاجة', topic: 'Wohnen' },
    { word: 'LEHRERIN', hintDe: 'Sie unterrichtet im Sprachkurs.', hintArDarija: 'الأستاذة', topic: 'Schule' },
    { word: 'MITTAGESSEN', hintDe: 'Mahlzeit um zwölf oder ein Uhr.', hintArDarija: 'الغداء', topic: 'Essen' },
    { word: 'NACHBAR', hintDe: 'Person, die nebenan wohnt.', hintArDarija: 'الجار', topic: 'Wohnen' },
    { word: 'RECHNUNG', hintDe: 'Papier mit dem Preis zum Bezahlen.', hintArDarija: 'الفاتورة', topic: 'Einkaufen' },
    { word: 'SCHLÜSSEL', hintDe: 'Damit öffnet man die Wohnungstür.', hintArDarija: 'المفتاح', topic: 'Wohnen' },
    { word: 'SONNENSCHEIN', hintDe: 'Warmes, schönes Wetter ohne Regen.', hintArDarija: 'أشعة الشمس', topic: 'Wetter' },
    { word: 'SUPERMARKT', hintDe: 'Großes Geschäft für Lebensmittel.', hintArDarija: 'المتجر الكبير', topic: 'Einkaufen' },
  ],
  A2: [
    { word: 'ANMELDUNG', hintDe: 'Offizielle Registrierung beim Amt oder Kurs.', hintArDarija: 'التسجيل الرسمي', topic: 'Amt' },
    { word: 'AUSKUNFT', hintDe: 'Information am Schalter oder Telefon.', hintArDarija: 'معلومة / استفسار', topic: 'Alltag' },
    { word: 'BEWERBUNG', hintDe: 'Unterlagen für eine neue Arbeitsstelle.', hintArDarija: 'طلب عمل', topic: 'Beruf' },
    { word: 'EINLADUNG', hintDe: 'Brief oder Nachricht zu einer Feier.', hintArDarija: 'دعوة', topic: 'Freizeit' },
    { word: 'EMPFEHLUNG', hintDe: 'Guter Rat für ein Buch oder Restaurant.', hintArDarija: 'توصية / نصيحة', topic: 'Alltag' },
    { word: 'ENTSCHEIDUNG', hintDe: 'Wahl zwischen mehreren Möglichkeiten.', hintArDarija: 'قرار', topic: 'Alltag' },
    { word: 'ERFAHRUNG', hintDe: 'Wissen aus der eigenen Praxis.', hintArDarija: 'تجربة / خبرة', topic: 'Beruf' },
    { word: 'ERMÄßIGUNG', hintDe: 'Günstigerer Eintritt für Schüler oder Studenten.', hintArDarija: 'تخفيض', topic: 'Einkaufen' },
    { word: 'GESUNDHEIT', hintDe: 'Körperliches und seelisches Wohlbefinden.', hintArDarija: 'الصحة', topic: 'Gesundheit' },
    { word: 'HEIZUNG', hintDe: 'Macht die Wohnung im Winter warm.', hintArDarija: 'التدفئة', topic: 'Wohnen' },
    { word: 'KRANKENHAUS', hintDe: 'Klinik für Behandlungen und Operationen.', hintArDarija: 'المستشفى', topic: 'Gesundheit' },
    { word: 'LEBENSLAUF', hintDe: 'Übersicht über Schule, Studium und Beruf.', hintArDarija: 'السيرة الذاتية', topic: 'Beruf' },
    { word: 'MIETVERTRAG', hintDe: 'Schriftlicher Vertrag für eine Wohnung.', hintArDarija: 'عقد الكراء', topic: 'Wohnen' },
    { word: 'NACHRICHT', hintDe: 'Kurze Mitteilung per Handy oder E-Mail.', hintArDarija: 'رسالة', topic: 'Medien' },
    { word: 'PRÜFUNG', hintDe: 'Offizieller Test für ein Zertifikat.', hintArDarija: 'الامتحان', topic: 'Lernen' },
    { word: 'REISEBÜRO', hintDe: 'Dort bucht man Flüge und Hotels.', hintArDarija: 'وكالة الأسفار', topic: 'Reisen' },
    { word: 'STUNDENPLAN', hintDe: 'Übersicht aller Unterrichtszeiten.', hintArDarija: 'جدول الحصص', topic: 'Schule' },
    { word: 'TEILNAHME', hintDe: 'Mitmachen an einem Kurs oder Projekt.', hintArDarija: 'المشاركة', topic: 'Lernen' },
    { word: 'UMGEBUNG', hintDe: 'Die Gegend rund um einen Ort.', hintArDarija: 'المحيط / الجوار', topic: 'Wohnen' },
    { word: 'UNTERRICHT', hintDe: 'Lernen im Kursraum mit Lehrkraft.', hintArDarija: 'الدرس / الحصة', topic: 'Lernen' },
    { word: 'VERABREDUNG', hintDe: 'Geplantes Treffen mit Freunden.', hintArDarija: 'موعد مع أصدقاء', topic: 'Freizeit' },
    { word: 'VERSPÄTUNG', hintDe: 'Wenn ein Zug später ankommt.', hintArDarija: 'تأخر', topic: 'Verkehr' },
    { word: 'VORSCHLAG', hintDe: 'Eine Idee, die man anderen anbietet.', hintArDarija: 'اقتراح', topic: 'Kommunikation' },
    { word: 'WERKSTATT', hintDe: 'Dort wird ein Auto oder Fahrrad repariert.', hintArDarija: 'ورشة الإصلاح', topic: 'Alltag' },
  ],
};

function normalizeHangmanToken(raw: string): string {
  const withoutArticle = raw.trim().replace(/^(der|die|das|ein|eine)\s+/i, '');
  const firstPart = withoutArticle.split(/[\s,/(-]/)[0] ?? '';
  return firstPart.trim().toUpperCase();
}

/**
 * Merges curated Hangman words + EXTRA A1/A2 core words + VOCAB_ENTRIES + THEMATIC_VOCAB_LISTS
 * into a rich 140+ word bank across A1–B2, prioritizing the selected level first.
 */
export function buildExpandedHangmanPool(level: EntryHubLevel): {
  levelWords: HangmanVocabItem[];
  totalWordsAllLevels: number;
} {
  const extrasByLevel: Record<EntryHubLevel, HangmanVocabItem[]> = {
    A1: [...HANGMAN_VOCAB_BY_LEVEL.A1, ...EXTRA_A1_A2_HANGMAN_WORDS.A1],
    A2: [...HANGMAN_VOCAB_BY_LEVEL.A2, ...EXTRA_A1_A2_HANGMAN_WORDS.A2],
    B1: [...HANGMAN_VOCAB_BY_LEVEL.B1],
    B2: [...HANGMAN_VOCAB_BY_LEVEL.B2],
  };

  const seenGlobal = new Set<string>();
  for (const lvl of ['A1', 'A2', 'B1', 'B2'] as const) {
    extrasByLevel[lvl] = extrasByLevel[lvl].filter((item) => {
      const key = item.word.toUpperCase();
      if (seenGlobal.has(key)) return false;
      seenGlobal.add(key);
      return true;
    });
  }

  // Add authentic VOCAB_ENTRIES (B1/B2)
  for (const v of VOCAB_ENTRIES) {
    const clean = normalizeHangmanToken(v.word);
    if (!VALID_GERMAN_WORD_RE.test(clean) || seenGlobal.has(clean)) continue;
    seenGlobal.add(clean);
    const targetLevel: EntryHubLevel = v.level === 'B2' ? 'B2' : 'B1';
    extrasByLevel[targetLevel].push({
      word: clean,
      hintDe: v.germanExplanation,
      hintArDarija: v.arabic,
      topic: v.topicId.replace('-', ' / '),
    });
  }

  // Add authentic THEMATIC_VOCAB_LISTS across A1–B2
  const levelsCycle: EntryHubLevel[] = ['A1', 'A2', 'B1', 'B2'];
  let idx = 0;
  for (const list of THEMATIC_VOCAB_LISTS) {
    for (const entry of list.entries) {
      const clean = normalizeHangmanToken(entry.word);
      if (!VALID_GERMAN_WORD_RE.test(clean) || seenGlobal.has(clean)) continue;
      seenGlobal.add(clean);
      const targetLevel = levelsCycle[idx % levelsCycle.length];
      idx += 1;
      extrasByLevel[targetLevel].push({
        word: clean,
        hintDe: entry.exampleSentence,
        hintArDarija: `${list.title} (${entry.articleAndPlural})`,
        topic: list.title,
      });
    }
  }

  const totalWordsAllLevels =
    extrasByLevel.A1.length +
    extrasByLevel.A2.length +
    extrasByLevel.B1.length +
    extrasByLevel.B2.length;

  return {
    levelWords: extrasByLevel[level],
    totalWordsAllLevels,
  };
}

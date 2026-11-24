import { Type } from '@google/genai';
import { AssistantApiError, createGeminiClient, resolveGeminiApiKey } from './aiAssistant.ts';
import { synthesizeLessonAudio } from './aiExamServices.ts';
import type {
  ExamCenterLevel,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterSkill,
} from '../src/types/examCenter.ts';

const TEXT_MODEL = 'gemini-4-hydrogen';
const TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';

function requireGeminiKey(): string {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Dienst ist momentan nicht verbunden. Bitte prüfen Sie den GEMINI_API_KEY in den Server-Einstellungen.'
    );
  }
  return apiKey;
}

function mapGeminiError(err: unknown, fallback: string): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  const e = err as Record<string, unknown> | null;
  const status =
    typeof e?.status === 'number'
      ? e.status
      : typeof e?.code === 'number'
        ? e.code
        : undefined;
  const msg = err instanceof Error ? err.message : String(err);

  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(msg)) {
    return new AssistantApiError(
      503,
      'Der KI-Dienst konnte nicht authentifiziert werden. Bitte prüfen Sie die Server-Konfiguration.'
    );
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
    return new AssistantApiError(
      429,
      'Gerade sind sehr viele KI-Anfragen aktiv. Bitte warten Sie einen kurzen Moment und versuchen Sie es erneut.'
    );
  }
  return new AssistantApiError(502, fallback);
}

function providerLabel(provider: ExamCenterProvider, level: ExamCenterLevel): string {
  if (provider === 'goethe') return `Goethe-Zertifikat ${level}`;
  if (provider === 'telc') return `telc Deutsch ${level}`;
  return `ÖSD Zertifikat ${level}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function clamp10(n: unknown): number {
  const v = typeof n === 'number' && Number.isFinite(n) ? n : 0;
  return Math.max(0, Math.min(10, Math.round(v * 10) / 10));
}

/* ============================================================================
 * 1. Writing AI Evaluation (A1–C2, Goethe · telc · ÖSD)
 * ============================================================================ */

export interface ExamCenterWritingEvalInput {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  taskTitle: string;
  situation: string;
  instructions: string;
  contentPoints: string[];
  register: string;
  minWords: number;
  studentText: string;
}

export interface ExamCenterWritingEvalResult {
  wordCount: number;
  estimatedPercentage: number;
  passed: boolean;
  cefrEstimate: string;
  summaryDe: string;
  summaryAr: string;
  criteria: {
    id: string;
    labelDe: string;
    labelAr: string;
    score: number;
    maxScore: number;
    commentDe: string;
    commentAr: string;
  }[];
  errors: {
    original: string;
    corrected: string;
    category: string;
    explanationDe: string;
    explanationAr: string;
  }[];
  correctedVersion: string;
  modelSolution: string;
  tipsDe: string[];
  tipsAr: string[];
  disclaimerDe: string;
  disclaimerAr: string;
}

export async function evaluateExamCenterWriting(
  input: ExamCenterWritingEvalInput
): Promise<ExamCenterWritingEvalResult> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const words = countWords(input.studentText);
  const examLabel = input.formatName || providerLabel(input.provider, input.level);

  const prompt = [
    `Du bist ein erfahrener, fairer DaF-Prüfer für ${examLabel} (Niveau ${input.level}).`,
    `Bewerte den folgenden Schülertext streng, aber pädagogisch konstruktiv nach den offiziellen Bewertungskriterien von ${examLabel}.`,
    `WICHTIG: Gib ausführliche Erklärungen auf Deutsch UND Arabisch. Passe Tiefe und Anspruch exakt an GER-Niveau ${input.level} an.`,
    ``,
    `AUFGABE: ${input.taskTitle}`,
    `SITUATION: ${input.situation}`,
    `ANWEISUNG: ${input.instructions}`,
    `LEITPUNKTE: ${input.contentPoints.join(' | ')}`,
    `REGISTER: ${input.register} · MINDESTWORTZAHL: ${input.minWords} · AKTUELLE WORTZAHL: ${words}`,
    ``,
    `SCHÜLERTEXT:`,
    input.studentText,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cefrEstimate: { type: Type.STRING },
            summaryDe: { type: Type.STRING },
            summaryAr: { type: Type.STRING },
            criteria: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  labelDe: { type: Type.STRING },
                  labelAr: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  commentDe: { type: Type.STRING },
                  commentAr: { type: Type.STRING },
                },
                required: ['id', 'labelDe', 'labelAr', 'score', 'commentDe', 'commentAr'],
              },
            },
            errors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  corrected: { type: Type.STRING },
                  category: { type: Type.STRING },
                  explanationDe: { type: Type.STRING },
                  explanationAr: { type: Type.STRING },
                },
                required: ['original', 'corrected', 'category', 'explanationDe', 'explanationAr'],
              },
            },
            correctedVersion: { type: Type.STRING },
            modelSolution: { type: Type.STRING },
            tipsDe: { type: Type.ARRAY, items: { type: Type.STRING } },
            tipsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            'cefrEstimate',
            'summaryDe',
            'summaryAr',
            'criteria',
            'errors',
            'correctedVersion',
            'modelSolution',
            'tipsDe',
            'tipsAr',
          ],
        },
      },
    });

    const raw = JSON.parse(response.text || '{}') as Record<string, unknown>;
    const rawCriteria = Array.isArray(raw.criteria) ? raw.criteria : [];
    const criteria = rawCriteria.slice(0, 8).map((c, idx) => {
      const item = c as Record<string, unknown>;
      return {
        id: String(item.id || `crit-${idx + 1}`),
        labelDe: String(item.labelDe || `Kriterium ${idx + 1}`),
        labelAr: String(item.labelAr || `معيار ${idx + 1}`),
        score: clamp10(item.score),
        maxScore: 10,
        commentDe: String(item.commentDe || ''),
        commentAr: String(item.commentAr || ''),
      };
    });

    const avgPct =
      criteria.length > 0
        ? Math.round(
            (criteria.reduce((sum, c) => sum + c.score, 0) / (criteria.length * 10)) * 100
          )
        : 0;

    const rawErrors = Array.isArray(raw.errors) ? raw.errors : [];
    const errors = rawErrors.slice(0, 12).map((e) => {
      const item = e as Record<string, unknown>;
      return {
        original: String(item.original || ''),
        corrected: String(item.corrected || ''),
        category: String(item.category || 'Grammatik'),
        explanationDe: String(item.explanationDe || ''),
        explanationAr: String(item.explanationAr || ''),
      };
    });

    return {
      wordCount: words,
      estimatedPercentage: avgPct,
      passed: avgPct >= 60,
      cefrEstimate: String(raw.cefrEstimate || input.level),
      summaryDe: String(raw.summaryDe || ''),
      summaryAr: String(raw.summaryAr || ''),
      criteria,
      errors,
      correctedVersion: String(raw.correctedVersion || input.studentText),
      modelSolution: String(raw.modelSolution || ''),
      tipsDe: Array.isArray(raw.tipsDe) ? raw.tipsDe.map(String).slice(0, 5) : [],
      tipsAr: Array.isArray(raw.tipsAr) ? raw.tipsAr.map(String).slice(0, 5) : [],
      disclaimerDe:
        'KI-Trainingseinschätzung von GoGermany – kein offizielles Prüfungsergebnis von Goethe-Institut, telc oder ÖSD.',
      disclaimerAr:
        'تقييم تدريبي بالذكاء الاصطناعي من GoGermany – وليس شهادة رسمية من معهد غوته أو telc أو ÖSD.',
    };
  } catch (err) {
    throw mapGeminiError(
      err,
      'Die KI-Schreibbewertung ist momentan nicht erreichbar. Bitte versuchen Sie es gleich erneut.'
    );
  }
}

/* ============================================================================
 * 2. Speaking AI Examiner Turn + Optional STT & Voice Reply (A1–C2)
 * ============================================================================ */

export interface ExamCenterSpeakingTurnInput {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  topic: string;
  phaseTitle: string;
  phaseDescription: string;
  history: { role: 'examiner' | 'student'; text: string }[];
  studentText?: string;
  audioBase64?: string;
  audioMimeType?: string;
  withVoiceReply?: boolean;
  ttsCacheDir: string;
}

export async function runExamCenterSpeakingTurn(input: ExamCenterSpeakingTurnInput): Promise<{
  transcript: string;
  examinerReply: string;
  coachingHintDe: string;
  coachingHintAr: string;
  replyAudioBase64?: string;
  replyAudioMimeType?: string;
}> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  let studentTranscript = (input.studentText || '').trim();

  // Optional audio transcription via Gemini STT model
  if (!studentTranscript && input.audioBase64 && input.audioMimeType) {
    try {
      const sttRes = await ai.models.generateContent({
        model: TRANSCRIBE_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: input.audioMimeType,
                  data: input.audioBase64,
                },
              },
              {
                text: `Transkribiere exakt, was der Deutschlernende (Niveau ${input.level}) auf Deutsch gesagt hat. Korrigiere keine Fehler. Gib nur das reine Transkript zurück.`,
              },
            ],
          },
        ],
      });
      studentTranscript = (sttRes.text || '').trim();
    } catch (err) {
      throw mapGeminiError(
        err,
        'Die Sprachaufnahme konnte nicht transkribiert werden. Bitte sprechen Sie noch einmal oder tippen Sie Ihre Antwort.'
      );
    }
  }

  if (!studentTranscript) {
    throw new AssistantApiError(400, 'Bitte sprechen Sie einen Satz ein oder geben Sie eine Antwort ein.');
  }

  const examLabel = input.formatName || providerLabel(input.provider, input.level);
  const formattedHistory = input.history
    .slice(-10)
    .map((m) => `${m.role === 'examiner' ? 'Prüfer' : 'Prüfling'}: ${m.text}`)
    .join('\n');

  const prompt = [
    `Du bist ein freundlicher, realistischer mündlicher Prüfer für ${examLabel} (Niveau ${input.level}).`,
    `Prüfungsthema: ${input.topic}`,
    `Aktuelle Phase: ${input.phaseTitle} – ${input.phaseDescription}`,
    `Bisheriger Dialog:\n${formattedHistory || '(Beginn des Gesprächs)'}`,
    `Neue Aussage des Prüflings: ${studentTranscript}`,
    ``,
    `Antworte als Prüfer in 2–3 natürlichen deutschen Sätzen passend zu Niveau ${input.level} und stelle eine weiterführende Frage.`,
    `Gib außerdem einen kurzen, ermutigenden Coaching-Hinweis (Deutsch + Arabisch) zu Ausdruck oder Aussprache/Grammatik.`,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            examinerReply: { type: Type.STRING },
            coachingHintDe: { type: Type.STRING },
            coachingHintAr: { type: Type.STRING },
          },
          required: ['examinerReply', 'coachingHintDe', 'coachingHintAr'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as Record<string, unknown>;
    const examinerReply = String(
      parsed.examinerReply || 'Vielen Dank! Könnten Sie diesen Punkt noch etwas genauer ausführen?'
    );
    const coachingHintDe = String(parsed.coachingHintDe || '');
    const coachingHintAr = String(parsed.coachingHintAr || '');

    let replyAudioBase64: string | undefined;
    let replyAudioMimeType: string | undefined;
    if (input.withVoiceReply) {
      try {
        const audio = await synthesizeLessonAudio({
          cacheDir: input.ttsCacheDir,
          transcript: [{ speaker: 'Prüfer', line: examinerReply }],
        });
        replyAudioBase64 = audio.wavBuffer.toString('base64');
        replyAudioMimeType = 'audio/wav';
      } catch {
        // Non-fatal: client falls back to browser speech synthesis if TTS fails
      }
    }

    return {
      transcript: studentTranscript,
      examinerReply,
      coachingHintDe,
      coachingHintAr,
      replyAudioBase64,
      replyAudioMimeType,
    };
  } catch (err) {
    throw mapGeminiError(
      err,
      'Der KI-Prüfer konnte gerade keine Antwort erzeugen. Bitte versuchen Sie es erneut.'
    );
  }
}

/* ============================================================================
 * 3. Speaking Full Session Evaluation (A1–C2)
 * ============================================================================ */

export async function evaluateExamCenterSpeaking(input: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  topic: string;
  dialogue: { role: 'examiner' | 'student'; text: string }[];
}) {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const examLabel = input.formatName || providerLabel(input.provider, input.level);
  const studentTurns = input.dialogue.filter((d) => d.role === 'student');
  if (studentTurns.length === 0) {
    throw new AssistantApiError(
      400,
      'Bitte führen Sie zuerst mindestens eine kurze mündliche Antwort im Gespräch, bevor Sie die Auswertung starten.'
    );
  }

  const transcriptBlock = input.dialogue
    .slice(-24)
    .map((m) => `${m.role === 'examiner' ? 'Prüfer' : 'Prüfling'}: ${m.text}`)
    .join('\n');

  const prompt = [
    `Du bist zertifizierter Prüfer für ${examLabel} (Niveau ${input.level}).`,
    `Bewerte das mündliche Prüfungsgespräch zum Thema "${input.topic}" nach den 5 Kriterien:`,
    `1. Aufgabenbewältigung & Interaktion, 2. Flüssigkeit & Zusammenhängendes Sprechen, 3. Wortschatz & Ausdruck, 4. Grammatik & Korrektheit, 5. Aussprache- & Intonationshinweise.`,
    `Gib alle Bewertungen auf Deutsch UND Arabisch zurück.`,
    ``,
    transcriptBlock,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryDe: { type: Type.STRING },
            summaryAr: { type: Type.STRING },
            criteria: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  labelDe: { type: Type.STRING },
                  labelAr: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  commentDe: { type: Type.STRING },
                  commentAr: { type: Type.STRING },
                },
                required: ['labelDe', 'labelAr', 'score', 'commentDe', 'commentAr'],
              },
            },
            betterPhrases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  studentSaid: { type: Type.STRING },
                  improvedGerman: { type: Type.STRING },
                  noteAr: { type: Type.STRING },
                },
                required: ['studentSaid', 'improvedGerman', 'noteAr'],
              },
            },
            nextStepsDe: { type: Type.ARRAY, items: { type: Type.STRING } },
            nextStepsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['summaryDe', 'summaryAr', 'criteria', 'betterPhrases', 'nextStepsDe', 'nextStepsAr'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as Record<string, unknown>;
    const rawCriteria = Array.isArray(parsed.criteria) ? parsed.criteria : [];
    const criteria = rawCriteria.slice(0, 5).map((c, idx) => {
      const item = c as Record<string, unknown>;
      return {
        labelDe: String(item.labelDe || `Kriterium ${idx + 1}`),
        labelAr: String(item.labelAr || `معيار ${idx + 1}`),
        score: clamp10(item.score),
        maxScore: 10,
        commentDe: String(item.commentDe || ''),
        commentAr: String(item.commentAr || ''),
      };
    });

    const estimatedPercentage =
      criteria.length > 0
        ? Math.round(
            (criteria.reduce((sum, c) => sum + c.score, 0) / (criteria.length * 10)) * 100
          )
        : 0;

    return {
      estimatedPercentage,
      passed: estimatedPercentage >= 60,
      summaryDe: String(parsed.summaryDe || ''),
      summaryAr: String(parsed.summaryAr || ''),
      criteria,
      betterPhrases: Array.isArray(parsed.betterPhrases) ? parsed.betterPhrases.slice(0, 6) : [],
      nextStepsDe: Array.isArray(parsed.nextStepsDe) ? parsed.nextStepsDe.map(String).slice(0, 5) : [],
      nextStepsAr: Array.isArray(parsed.nextStepsAr) ? parsed.nextStepsAr.map(String).slice(0, 5) : [],
    };
  } catch (err) {
    throw mapGeminiError(err, 'Die mündliche KI-Auswertung konnte gerade nicht erstellt werden.');
  }
}

/* ============================================================================
 * 4. Generate Extra Training Exercises (Modus B Trainingsmodus)
 * ============================================================================ */

export async function generateExamCenterExtraExercises(input: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  skill: ExamCenterSkill;
  theme: string;
  weakTopics?: string[];
}): Promise<{ passageTitle: string; passageText: string; questions: ExamCenterQuestion[] }> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const examName = providerLabel(input.provider, input.level);

  const prompt = [
    `Erstelle eine neue, 100 % eigenständige Trainingsaufgabe im Stil von ${examName} (Fertigkeit: ${input.skill}, Thema: ${input.theme}).`,
    input.weakTopics?.length
      ? `Berücksichtige besonders diese Fehlerschwerpunkte: ${input.weakTopics.join(', ')}.`
      : '',
    `Erstelle einen kurzen, authentischen deutschen Prüfungstext (4–6 Sätze) und genau 2 Multiple-Choice-Fragen (a, b, c) mit vollständiger 10-Punkte-Erklärung auf Deutsch UND Arabisch.`,
    `WICHTIG: Das Feld evidenceQuote MUSS wörtlich im Feld passageText vorkommen!`,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            passageTitle: { type: Type.STRING },
            passageText: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  prompt: { type: Type.STRING },
                  optionA: { type: Type.STRING },
                  optionB: { type: Type.STRING },
                  optionC: { type: Type.STRING },
                  correctKey: { type: Type.STRING },
                  reasonCorrectDe: { type: Type.STRING },
                  reasonCorrectAr: { type: Type.STRING },
                  whyOthersWrongDe: { type: Type.STRING },
                  whyOthersWrongAr: { type: Type.STRING },
                  evidenceQuote: { type: Type.STRING },
                  grammarRuleDe: { type: Type.STRING },
                  grammarRuleAr: { type: Type.STRING },
                  typicalMistakeDe: { type: Type.STRING },
                  typicalMistakeAr: { type: Type.STRING },
                  studyTipDe: { type: Type.STRING },
                  studyTipAr: { type: Type.STRING },
                  difficultWord: { type: Type.STRING },
                  difficultWordDe: { type: Type.STRING },
                  difficultWordAr: { type: Type.STRING },
                },
                required: [
                  'prompt',
                  'optionA',
                  'optionB',
                  'optionC',
                  'correctKey',
                  'reasonCorrectDe',
                  'reasonCorrectAr',
                  'whyOthersWrongDe',
                  'whyOthersWrongAr',
                  'evidenceQuote',
                  'grammarRuleDe',
                  'grammarRuleAr',
                  'typicalMistakeDe',
                  'typicalMistakeAr',
                  'studyTipDe',
                  'studyTipAr',
                ],
              },
            },
          },
          required: ['passageTitle', 'passageText', 'questions'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as Record<string, unknown>;
    const passageTitle = String(parsed.passageTitle || `Zusatzübung ${examName}`);
    const passageText = String(parsed.passageText || '');
    const rawQuestions = Array.isArray(parsed.questions) ? parsed.questions : [];

    const questions: ExamCenterQuestion[] = rawQuestions.slice(0, 3).map((q, idx) => {
      const item = q as Record<string, unknown>;
      const rawKey = String(item.correctKey || 'a').toLowerCase().trim();
      const correctKey = rawKey === 'b' || rawKey === 'c' ? rawKey : 'a';
      return {
        id: `ai-extra-${Date.now()}-${idx + 1}`,
        number: idx + 1,
        type: 'multiple-choice',
        prompt: String(item.prompt || ''),
        passageId: 'ai-extra-passage',
        options: [
          { key: 'a', label: String(item.optionA || '') },
          { key: 'b', label: String(item.optionB || '') },
          { key: 'c', label: String(item.optionC || '') },
        ],
        correctKey,
        points: 10,
        explanation: {
          reasonCorrectDe: String(item.reasonCorrectDe || ''),
          reasonCorrectAr: String(item.reasonCorrectAr || ''),
          whyOthersWrongDe: String(item.whyOthersWrongDe || ''),
          whyOthersWrongAr: String(item.whyOthersWrongAr || ''),
          evidenceQuote: String(item.evidenceQuote || ''),
          difficultWords: item.difficultWord
            ? [
                {
                  word: String(item.difficultWord),
                  de: String(item.difficultWordDe || ''),
                  ar: String(item.difficultWordAr || ''),
                },
              ]
            : [],
          grammarRuleDe: String(item.grammarRuleDe || ''),
          grammarRuleAr: String(item.grammarRuleAr || ''),
          typicalMistakeDe: String(item.typicalMistakeDe || ''),
          typicalMistakeAr: String(item.typicalMistakeAr || ''),
          studyTipDe: String(item.studyTipDe || ''),
          studyTipAr: String(item.studyTipAr || ''),
        },
      };
    });

    return { passageTitle, passageText, questions };
  } catch (err) {
    throw mapGeminiError(
      err,
      'Zusätzliche KI-Übungen konnten gerade nicht generiert werden. Bitte versuchen Sie es später erneut.'
    );
  }
}

/* ============================================================================
 * 5. Personalized AI Study Plan (Student Dashboard)
 * ============================================================================ */

export async function generateExamCenterStudyPlan(input: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  totalAttempts: number;
  passRatePercent: number;
  weakSkills: string[];
  strongSkills: string[];
}) {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const examName = providerLabel(input.provider, input.level);

  const prompt = [
    `Du bist Studienberater bei GoGermany (Prof. Khalid). Erstelle einen konkreten 7-Tage-Lernplan für die Prüfungsvorbereitung auf ${examName}.`,
    `Statistik des Schülers: ${input.totalAttempts} absolvierte Prüfungen, Bestehensquote ${input.passRatePercent} %.`,
    `Schwächste Bereiche: ${input.weakSkills.join(', ') || 'Noch im Aufbau'}.`,
    `Stärkste Bereiche: ${input.strongSkills.join(', ') || 'Noch im Aufbau'}.`,
    `Gib den Plan strukturiert auf Deutsch UND Arabisch zurück (motivierend, konkret, realistisch, ohne falsche Versprechen).`,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlineDe: { type: Type.STRING },
            headlineAr: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayLabel: { type: Type.STRING },
                  focusSkill: { type: Type.STRING },
                  taskDe: { type: Type.STRING },
                  taskAr: { type: Type.STRING },
                  minutes: { type: Type.NUMBER },
                },
                required: ['dayLabel', 'focusSkill', 'taskDe', 'taskAr', 'minutes'],
              },
            },
          },
          required: ['headlineDe', 'headlineAr', 'days'],
        },
      },
    });
    return JSON.parse(response.text || '{}');
  } catch (err) {
    throw mapGeminiError(err, 'Der individuelle KI-Lernplan konnte gerade nicht erzeugt werden.');
  }
}

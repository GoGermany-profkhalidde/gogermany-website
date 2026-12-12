import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { AssistantApiError, createGeminiClient, resolveGeminiApiKey } from './aiAssistant.ts';
import type {
  B2SchreibenAiEvaluation,
  B2SchreibenCriterionResult,
} from '../src/types/b2Schreiben.ts';
import type {
  ExamProvider,
  PrepLevel,
  SpeakingAiFeedback,
  SpeakingDialogueMessage,
  WritingAiEvaluation,
  WritingCriterionScore,
} from '../src/types/exam.ts';

const VALID_VOICES = new Set(['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr']);

const WRITING_DISCLAIMER_DE =
  'KI-Übungseinschätzung (GoGermany Trainingsmaterial) – kein offizielles Prüfungsergebnis von Goethe-Institut, telc oder ÖSD.';
const WRITING_DISCLAIMER_AR =
  'تقدير تدريبي بالذكاء الاصطناعي (مادة تدريبية من GoGermany) – وليس نتيجة امتحان رسمية من معهد غوته أو telc أو ÖSD.';

const SPEAKING_DISCLAIMER_DE =
  'KI-Übungseinschätzung für das mündliche Training – kein offizielles Prüfungsergebnis von Goethe-Institut, telc oder ÖSD.';
const SPEAKING_DISCLAIMER_AR =
  'تقدير تدريبي بالذكاء الاصطناعي للتدريب الشفوي – وليس نتيجة امتحان رسمية من غوته أو telc أو ÖSD.';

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

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function clampScore(val: unknown): number {
  const num = typeof val === 'number' && Number.isFinite(val) ? val : 0;
  return Math.max(0, Math.min(10, Math.round(num * 10) / 10));
}

function providerDisplayName(provider: ExamProvider, level: PrepLevel): string {
  if (provider === 'goethe') return `Goethe-Zertifikat ${level}`;
  if (provider === 'telc') return `telc Deutsch ${level}`;
  return `ÖSD Zertifikat ${level}`;
}

/* ============================================================================
 * 1. Writing AI Evaluation (8 Criteria, DE + AR, Errors, Correction, Model Text)
 * ============================================================================ */

export interface EvaluateWritingInput {
  taskId: string;
  level: PrepLevel;
  provider: ExamProvider;
  taskTitle: string;
  situation: string;
  topic: string;
  instructions: string;
  contentPoints: string[];
  register: string;
  minWords: number;
  studentText: string;
}

const CRITERION_DEFS: {
  id: WritingCriterionScore['id'];
  labelDe: string;
  labelAr: string;
}[] = [
  { id: 'aufgabenbewaeltigung', labelDe: 'Aufgabenbewältigung', labelAr: 'إنجاز المهمة' },
  {
    id: 'inhalt_vollstaendigkeit',
    labelDe: 'Inhalt und Vollständigkeit',
    labelAr: 'المحتوى والشمولية',
  },
  { id: 'grammatik', labelDe: 'Grammatik', labelAr: 'القواعد' },
  { id: 'wortschatz', labelDe: 'Wortschatz', labelAr: 'المفردات' },
  { id: 'rechtschreibung', labelDe: 'Rechtschreibung', labelAr: 'الإملاء' },
  { id: 'satzbau', labelDe: 'Satzbau', labelAr: 'بناء الجملة' },
  {
    id: 'kohaerenz_kohaesion',
    labelDe: 'Kohärenz und Kohäsion',
    labelAr: 'التماسك والربط النصي',
  },
  {
    id: 'register_struktur',
    labelDe: 'Register und Textstruktur',
    labelAr: 'الأسلوب وهيكلة النص',
  },
];

export async function evaluateWritingWithAi(
  input: EvaluateWritingInput
): Promise<WritingAiEvaluation> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const wordCount = countWords(input.studentText);
  const formatName = providerDisplayName(input.provider, input.level);

  const systemInstruction = `Du bist ein erfahrener DaF-Prüfer bei GoGermany – Deutsch lernen mit Prof. Khalid.
Bewerte den Schülertext fair, realistisch und konstruktiv nach dem Niveau ${input.level} und dem Prüfungsformat ${formatName}.
Achte besonders auf typische Fehler arabisch-/französischsprachiger Lernender aus Marokko (Artikel, Verbposition, Präpositionen, Kasus, Groß-/Kleinschreibung, Register).
Bewerte exakt diese 8 Kriterien (jeweils 0 bis 10 Punkte):
1. aufgabenbewaeltigung
2. inhalt_vollstaendigkeit
3. grammatik
4. wortschatz
5. rechtschreibung
6. satzbau
7. kohaerenz_kohaesion
8. register_struktur

Regeln:
- Wenn der Text extrem kurz, leer oder völlig am Thema vorbei ist, gib entsprechend niedrige Punktzahlen (0–3).
- Markiere konkrete Fehler aus dem Schülertext (original -> correction) mit klarer Erklärung auf Deutsch UND Arabisch.
- Erstelle eine sauber korrigierte Version des Schülertexts (behält seine Ideen bei) UND eine noch bessere Musterlösung auf starkem ${input.level}-Niveau.
- Alle Kommentare, Tipps und Zusammenfassungen müssen sowohl auf Deutsch als auch auf natürlichem Arabisch vorliegen.`;

  const prompt = `Prüfungsformat: ${formatName}
Aufgabe: ${input.taskTitle}
Situation: ${input.situation}
Thema: ${input.topic}
Arbeitsanweisung: ${input.instructions}
Register: ${input.register}
Mindestwortzahl: ${input.minWords} Wörter (Eingereicht: ${wordCount} Wörter)
Erforderliche Inhaltspunkte:
${input.contentPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}

--- SCHÜLERTEXT ---
${input.studentText}
--- ENDE SCHÜLERTEXT ---`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            criteria: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  commentDe: { type: Type.STRING },
                  commentAr: { type: Type.STRING },
                },
                required: ['id', 'score', 'commentDe', 'commentAr'],
              },
            },
            errors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  correction: { type: Type.STRING },
                  category: { type: Type.STRING },
                  explanationDe: { type: Type.STRING },
                  explanationAr: { type: Type.STRING },
                },
                required: [
                  'original',
                  'correction',
                  'category',
                  'explanationDe',
                  'explanationAr',
                ],
              },
            },
            improvementTipsDe: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvementTipsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctedVersion: { type: Type.STRING },
            betterModelSolution: { type: Type.STRING },
            summaryDe: { type: Type.STRING },
            summaryAr: { type: Type.STRING },
          },
          required: [
            'criteria',
            'errors',
            'improvementTipsDe',
            'improvementTipsAr',
            'correctedVersion',
            'betterModelSolution',
            'summaryDe',
            'summaryAr',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const parsed = JSON.parse(rawText) as {
      criteria?: { id?: string; score?: number; commentDe?: string; commentAr?: string }[];
      errors?: {
        original?: string;
        correction?: string;
        category?: string;
        explanationDe?: string;
        explanationAr?: string;
      }[];
      improvementTipsDe?: string[];
      improvementTipsAr?: string[];
      correctedVersion?: string;
      betterModelSolution?: string;
      summaryDe?: string;
      summaryAr?: string;
    };

    const incomingMap = new Map(
      (parsed.criteria ?? []).map((c) => [String(c.id || '').toLowerCase(), c])
    );

    const criteria: WritingCriterionScore[] = CRITERION_DEFS.map((def) => {
      const hit = incomingMap.get(def.id);
      return {
        id: def.id,
        labelDe: def.labelDe,
        labelAr: def.labelAr,
        score: clampScore(hit?.score ?? 5),
        maxScore: 10,
        commentDe: (hit?.commentDe || 'Bewertet im Rahmen der Übungseinschätzung.').slice(0, 400),
        commentAr: (hit?.commentAr || 'تم التقييم ضمن التقدير التدريبي.').slice(0, 400),
      };
    });

    const totalScore = criteria.reduce((sum, c) => sum + c.score, 0);
    const estimatedPercentage = Math.round((totalScore / 80) * 100);
    const estimatedPassed = estimatedPercentage >= 60;

    const formatBandLabel =
      estimatedPercentage >= 85
        ? `Sehr gute Trainingsleistung (${formatName})`
        : estimatedPercentage >= 70
          ? `Gute Trainingsleistung (${formatName})`
          : estimatedPercentage >= 60
            ? `Bestanden-Bereich (${formatName})`
            : `Noch gezielt trainieren (${formatName})`;

    return {
      id: `wev_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      taskId: input.taskId,
      level: input.level,
      provider: input.provider,
      submittedAt: new Date().toISOString(),
      wordCount,
      estimatedPercentage,
      estimatedPassed,
      formatBandLabel,
      disclaimerDe: WRITING_DISCLAIMER_DE,
      disclaimerAr: WRITING_DISCLAIMER_AR,
      criteria,
      errors: (parsed.errors ?? []).slice(0, 14).map((e) => ({
        original: String(e.original ?? '').slice(0, 220),
        correction: String(e.correction ?? '').slice(0, 220),
        category: String(e.category ?? 'Sprache').slice(0, 60),
        explanationDe: String(e.explanationDe ?? '').slice(0, 320),
        explanationAr: String(e.explanationAr ?? '').slice(0, 320),
      })),
      improvementTipsDe: (parsed.improvementTipsDe ?? []).slice(0, 6).map((t) => String(t).slice(0, 260)),
      improvementTipsAr: (parsed.improvementTipsAr ?? []).slice(0, 6).map((t) => String(t).slice(0, 260)),
      correctedVersion: String(parsed.correctedVersion ?? input.studentText).slice(0, 6000),
      betterModelSolution: String(parsed.betterModelSolution ?? '').slice(0, 6000),
      summaryDe: String(parsed.summaryDe ?? '').slice(0, 600),
      summaryAr: String(parsed.summaryAr ?? '').slice(0, 600),
    };
  } catch (err) {
    console.error('[GoGermany Writing AI] Evaluation failed:', err);
    throw mapGeminiError(
      err,
      'Die KI-Textkorrektur konnte gerade nicht abgeschlossen werden. Bitte versuchen Sie es erneut.'
    );
  }
}

/* ============================================================================
 * 2. Speaking AI Examiner Turn (Optional Audio Transcription + Examiner Reply)
 * ============================================================================ */

export interface SpeakingTurnInput {
  level: PrepLevel;
  provider: ExamProvider;
  taskTitle: string;
  topic: string;
  phaseNumber: number;
  phaseTitle: string;
  phaseDescription: string;
  history: SpeakingDialogueMessage[];
  studentText?: string;
  audioBase64?: string;
  audioMimeType?: string;
  withVoiceReply?: boolean;
}

export interface SpeakingTurnResult {
  transcript: string;
  examinerReply: string;
  quickCorrection?: string;
  audioBase64?: string;
  audioMimeType?: string;
}

const ALLOWED_STT_MIMES = new Set([
  'audio/webm',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg',
  'audio/mp4',
  'audio/x-m4a',
]);

export async function runSpeakingExaminerTurn(
  input: SpeakingTurnInput
): Promise<SpeakingTurnResult> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const formatName = providerDisplayName(input.provider, input.level);

  let transcript = (input.studentText || '').trim();

  if (!transcript && input.audioBase64) {
    const cleanMime = (input.audioMimeType || 'audio/webm').split(';')[0].trim().toLowerCase();
    if (!ALLOWED_STT_MIMES.has(cleanMime)) {
      throw new AssistantApiError(400, 'Nicht unterstütztes Audioformat für die Spracherkennung.');
    }
    try {
      const sttResponse = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: cleanMime,
                  data: input.audioBase64,
                },
              },
              {
                text: 'Transkribiere diese deutsche Prüfungsantwort wortgetreu ohne zusätzliche Kommentare.',
              },
            ],
          },
        ],
      });
      transcript = (sttResponse.text ?? '').trim();
    } catch (err) {
      console.error('[GoGermany Speaking STT] Failed:', err);
      throw mapGeminiError(
        err,
        'Die Sprachaufnahme konnte nicht transkribiert werden. Bitte sprechen Sie erneut oder nutzen Sie das Textfeld.'
      );
    }
  }

  if (!transcript) {
    throw new AssistantApiError(
      400,
      'Es wurde kein gesprochener oder getippter Beitrag erkannt. Bitte versuchen Sie es noch einmal.'
    );
  }

  const recentHistory = input.history
    .slice(-10)
    .map((m) => `${m.role === 'examiner' ? 'Prüfer' : 'Teilnehmer'}: ${m.text}`)
    .join('\n');

  const systemInstruction = `Du bist ein freundlicher, realistischer mündlicher Prüfer für ${formatName} bei GoGermany – Deutsch lernen mit Prof. Khalid.
Aktuelle Prüfungsphase: Teil ${input.phaseNumber} – ${input.phaseTitle} (${input.phaseDescription}).
Thema: ${input.topic}.
Aufgabe:
1. Reagiere natürlich, wertschätzend und prüfungsgerecht auf den Beitrag des Teilnehmers (2–4 kurze Sätze auf Deutsch auf ${input.level}-Niveau) und stelle genau EINE sinnvolle, weiterführende Rückfrage oder gib einen kurzen Impuls für den nächsten Schritt.
2. Falls der Teilnehmer einen wichtigen Grammatik- oder Ausdrucksfehler gemacht hat, gib in "quickCorrection" genau EINE kurze, motivierende Korrektur (z. B. „Tipp: besser ‚weil ich Erfahrung sammeln möchte‘“). Wenn der Satz gut war, lass quickCorrection leer.`;

  const userPrompt = `${recentHistory ? `Bisheriges Gespräch:\n${recentHistory}\n\n` : ''}Aktueller Beitrag des Teilnehmers:\n${transcript}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: userPrompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            examinerReply: { type: Type.STRING },
            quickCorrection: { type: Type.STRING },
          },
          required: ['examinerReply'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      examinerReply?: string;
      quickCorrection?: string;
    };

    const examinerReply =
      (parsed.examinerReply || '').trim() ||
      'Vielen Dank für Ihren Beitrag! Können Sie dazu noch ein konkretes Beispiel nennen?';
    const quickCorrection = (parsed.quickCorrection || '').trim() || undefined;

    let audioBase64: string | undefined;
    let audioMimeType: string | undefined;

    if (input.withVoiceReply) {
      try {
        const ttsRes = await ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: `Sprich freundlich, klar und deutlich als Deutschprüfer: ${examinerReply}`,
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Charon' },
              },
            },
          },
        });
        const inline = ttsRes.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inline?.data) {
          audioBase64 = inline.data;
          audioMimeType = inline.mimeType || 'audio/wav';
        }
      } catch (ttsErr) {
        console.warn('[GoGermany Speaking TTS] Examiner voice fallback:', ttsErr);
      }
    }

    return {
      transcript,
      examinerReply,
      quickCorrection,
      audioBase64,
      audioMimeType,
    };
  } catch (err) {
    console.error('[GoGermany Speaking Turn] Failed:', err);
    throw mapGeminiError(
      err,
      'Der KI-Prüfer konnte gerade nicht antworten. Bitte versuchen Sie es noch einmal.'
    );
  }
}

/* ============================================================================
 * 3. Speaking Full Session Evaluation (DE + AR Feedback Report)
 * ============================================================================ */

export async function evaluateSpeakingSessionWithAi(input: {
  taskId: string;
  level: PrepLevel;
  provider: ExamProvider;
  taskTitle: string;
  topic: string;
  dialogue: SpeakingDialogueMessage[];
}): Promise<SpeakingAiFeedback> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const formatName = providerDisplayName(input.provider, input.level);

  const studentTurns = input.dialogue.filter((m) => m.role === 'student');
  if (studentTurns.length === 0) {
    throw new AssistantApiError(
      400,
      'Bitte sprechen oder schreiben Sie mindestens einen Beitrag, bevor Sie das Feedback anfordern.'
    );
  }

  const formattedTranscript = input.dialogue
    .map(
      (m) =>
        `[Teil ${m.phaseNumber}] ${m.role === 'examiner' ? 'Prüfer' : 'Teilnehmer'}: ${m.text}`
    )
    .join('\n');

  const systemInstruction = `Du bist ein erfahrener mündlicher Prüfer für ${formatName} bei GoGermany – Deutsch lernen mit Prof. Khalid.
Bewerte das mündliche Trainingsgespräch nach 5 Kriterien (jeweils 0–10 Punkte):
1. Aufgabenbewältigung & Inhalt (إنجاز المهمة والمحتوى)
2. Interaktion & Reaktionsfähigkeit (التفاعل وسرعة الاستجابة)
3. Flüssigkeit & Verständlichkeit (الطلاقة والوضوح)
4. Grammatik & Satzbau (القواعد وبناء الجملة)
5. Wortschatz & Ausdruck (المفردات والتعبير)

Gib zusätzlich:
- Hinweise zu Verständlichkeit & Aussprachetraining (DE + AR)
- Konkrete Korrekturen einzelner Sätze des Teilnehmers (said -> better, DE + AR)
- 3 konkrete nächste Lernschritte (DE + AR).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: `Prüfungsformat: ${formatName}\nAufgabe: ${input.taskTitle} (${input.topic})\n\nGesprächsprotokoll:\n${formattedTranscript}`,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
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
            pronunciationAndClarityDe: { type: Type.STRING },
            pronunciationAndClarityAr: { type: Type.STRING },
            grammarVocabularyCorrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  said: { type: Type.STRING },
                  better: { type: Type.STRING },
                  explanationDe: { type: Type.STRING },
                  explanationAr: { type: Type.STRING },
                },
                required: ['said', 'better', 'explanationDe', 'explanationAr'],
              },
            },
            nextStepsDe: { type: Type.ARRAY, items: { type: Type.STRING } },
            nextStepsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            'criteria',
            'pronunciationAndClarityDe',
            'pronunciationAndClarityAr',
            'grammarVocabularyCorrections',
            'nextStepsDe',
            'nextStepsAr',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      criteria?: {
        labelDe?: string;
        labelAr?: string;
        score?: number;
        commentDe?: string;
        commentAr?: string;
      }[];
      pronunciationAndClarityDe?: string;
      pronunciationAndClarityAr?: string;
      grammarVocabularyCorrections?: {
        said?: string;
        better?: string;
        explanationDe?: string;
        explanationAr?: string;
      }[];
      nextStepsDe?: string[];
      nextStepsAr?: string[];
    };

    const criteria = (parsed.criteria ?? []).slice(0, 6).map((c) => ({
      labelDe: String(c.labelDe || 'Kriterium').slice(0, 80),
      labelAr: String(c.labelAr || 'معيار').slice(0, 80),
      score: clampScore(c.score ?? 6),
      maxScore: 10 as const,
      commentDe: String(c.commentDe || '').slice(0, 320),
      commentAr: String(c.commentAr || '').slice(0, 320),
    }));

    const maxSum = Math.max(10, criteria.length * 10);
    const totalScore = criteria.reduce((s, c) => s + c.score, 0);
    const estimatedPercentage = Math.round((totalScore / maxSum) * 100);

    return {
      id: `sev_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      taskId: input.taskId,
      level: input.level,
      provider: input.provider,
      submittedAt: new Date().toISOString(),
      estimatedPercentage,
      estimatedPassed: estimatedPercentage >= 60,
      disclaimerDe: SPEAKING_DISCLAIMER_DE,
      disclaimerAr: SPEAKING_DISCLAIMER_AR,
      criteria,
      pronunciationAndClarityDe: String(parsed.pronunciationAndClarityDe || '').slice(0, 500),
      pronunciationAndClarityAr: String(parsed.pronunciationAndClarityAr || '').slice(0, 500),
      grammarVocabularyCorrections: (parsed.grammarVocabularyCorrections ?? [])
        .slice(0, 8)
        .map((g) => ({
          said: String(g.said || '').slice(0, 200),
          better: String(g.better || '').slice(0, 200),
          explanationDe: String(g.explanationDe || '').slice(0, 260),
          explanationAr: String(g.explanationAr || '').slice(0, 260),
        })),
      nextStepsDe: (parsed.nextStepsDe ?? []).slice(0, 4).map((n) => String(n).slice(0, 220)),
      nextStepsAr: (parsed.nextStepsAr ?? []).slice(0, 4).map((n) => String(n).slice(0, 220)),
    };
  } catch (err) {
    console.error('[GoGermany Speaking Eval] Failed:', err);
    throw mapGeminiError(
      err,
      'Das mündliche KI-Feedback konnte gerade nicht erstellt werden. Bitte versuchen Sie es erneut.'
    );
  }
}

/* ============================================================================
 * 4. Natural German TTS Audio Synthesis with Disk WAV Cache (1 or 2 Speakers)
 * ============================================================================ */

export interface SynthesizeAudioInput {
  cacheDir: string;
  transcript: { speaker: string; line: string }[];
  speakers?: { name: string; voice: string; style?: string }[];
}

export async function synthesizeLessonAudio(
  input: SynthesizeAudioInput
): Promise<{ wavBuffer: Buffer; cached: boolean }> {
  const cleanTranscript = input.transcript
    .filter((t) => t && typeof t.line === 'string' && t.line.trim().length > 0)
    .slice(0, 30)
    .map((t) => ({
      speaker: (t.speaker || 'Sprecher').replace(/[\r\n:]+/g, ' ').trim().slice(0, 40) || 'Sprecher',
      line: t.line.replace(/[\r\n]+/g, ' ').trim().slice(0, 600),
    }));

  if (cleanTranscript.length === 0) {
    throw new AssistantApiError(400, 'Kein Hörtext zur Vertonung vorhanden.');
  }

  const resolvedCacheDir = path.resolve(input.cacheDir);
  fs.mkdirSync(resolvedCacheDir, { recursive: true });

  const hashPayload = JSON.stringify({
    transcript: cleanTranscript,
    speakers: input.speakers ?? [],
  });
  const hash = crypto.createHash('sha256').update(hashPayload).digest('hex').slice(0, 32);
  const cachePath = path.resolve(resolvedCacheDir, `${hash}.wav`);

  if (!cachePath.startsWith(resolvedCacheDir + path.sep)) {
    throw new AssistantApiError(400, 'Ungültiger Cache-Pfad.');
  }

  if (fs.existsSync(cachePath)) {
    return { wavBuffer: fs.readFileSync(cachePath), cached: true };
  }

  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  // Collect distinct speakers in order
  const distinctSpeakers: string[] = [];
  for (const item of cleanTranscript) {
    if (!distinctSpeakers.includes(item.speaker)) {
      distinctSpeakers.push(item.speaker);
    }
  }

  const speakerVoiceMap = new Map<string, string>();
  for (const s of input.speakers ?? []) {
    if (s.name && VALID_VOICES.has(s.voice)) {
      speakerVoiceMap.set(s.name, s.voice);
    }
  }

  const defaultVoices = ['Kore', 'Puck'];

  try {
    let response;
    if (distinctSpeakers.length === 2) {
      const [sp1, sp2] = distinctSpeakers;
      const v1 = speakerVoiceMap.get(sp1) || defaultVoices[0];
      const v2 = speakerVoiceMap.get(sp2) || defaultVoices[1];
      const script = cleanTranscript.map((t) => `${t.speaker}: ${t.line}`).join('\n');

      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: `Lies folgenden deutschen Dialog in natürlichem, gut verständlichem Prüfungstempo vor:\n${script}`,
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                { speaker: sp1, voiceConfig: { prebuiltVoiceConfig: { voiceName: v1 } } },
                { speaker: sp2, voiceConfig: { prebuiltVoiceConfig: { voiceName: v2 } } },
              ],
            },
          },
        },
      });
    } else {
      const voiceName =
        (distinctSpeakers[0] && speakerVoiceMap.get(distinctSpeakers[0])) || 'Charon';
      const script =
        distinctSpeakers.length === 1
          ? cleanTranscript.map((t) => t.line).join(' ')
          : cleanTranscript.map((t) => `${t.speaker}: ${t.line}`).join(' ');

      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: `Lies folgenden deutschen Hörtext klar, natürlich und im realistischen Prüfungstempo vor: ${script}`,
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });
    }

    const base64Data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Data) {
      throw new AssistantApiError(502, 'Die Sprachausgabe konnte nicht erzeugt werden.');
    }

    // Unary Gemini 3.8 TTS already returns a complete WAV file (24kHz mono 16-bit with RIFF header)
    const wavBuffer = Buffer.from(base64Data, 'base64');
    const tmpPath = path.join(resolvedCacheDir, `.tmp-${crypto.randomUUID()}.wav`);
    fs.writeFileSync(tmpPath, wavBuffer);
    fs.renameSync(tmpPath, cachePath);

    return { wavBuffer, cached: false };
  } catch (err) {
    console.error('[GoGermany Audio TTS] Synthesis failed:', err);
    throw mapGeminiError(
      err,
      'Die natürliche Hördatei konnte gerade nicht erzeugt werden. Die Browser-Stimme steht als Alternative bereit.'
    );
  }
}

/* ============================================================================
 * 5. Official telc B2 Schriftlicher Ausdruck AI Correction (gemini-4-hydrogen)
 * ============================================================================ */

export interface EvaluateB2SchreibenInput {
  topicId: string;
  topicTitle: string;
  offerTitle: string;
  situationPromptDe: string;
  guidePoints: string[];
  studentText: string;
}

const B2_SCHREIBEN_CRITERIA_DEFS: ReadonlyArray<{
  id: B2SchreibenCriterionResult['id'];
  labelDe: string;
  labelAr: string;
  maxScore: number;
}> = [
  {
    id: 'aufgabenbewaeltigung',
    labelDe: 'Aufgabenbewältigung (Inhalt & Leitpunkte)',
    labelAr: 'إنجاز المهمة وتغطية النقاط',
    maxScore: 15,
  },
  {
    id: 'kommunikative_gestaltung',
    labelDe: 'Kommunikative Gestaltung (Aufbau, Betreff, Register)',
    labelAr: 'التنظيم النصي والأسلوب الرسمي',
    maxScore: 10,
  },
  {
    id: 'korrektheit',
    labelDe: 'Korrektheit (Grammatik & Rechtschreibung)',
    labelAr: 'الدقة النحوية والإملائية',
    maxScore: 10,
  },
  {
    id: 'wortschatz',
    labelDe: 'Wortschatz & B2-Ausdruck',
    labelAr: 'المفردات والتعبير بمستوى B2',
    maxScore: 10,
  },
];

function scoreToTelcGrade(score: number, maxScore: number): 'A' | 'B' | 'C' | 'D' {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  if (ratio >= 0.85) return 'A';
  if (ratio >= 0.65) return 'B';
  if (ratio >= 0.4) return 'C';
  return 'D';
}

export async function evaluateB2SchreibenWithAi(
  input: EvaluateB2SchreibenInput
): Promise<B2SchreibenAiEvaluation> {
  const apiKey = requireGeminiKey();
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const wordCount = countWords(input.studentText);
  const targetMinWords = 150;
  const targetMaxWords = 180;

  const hasBetreff =
    /betreff\s*:/i.test(input.studentText) ||
    /^[^\n]{6,95}\n\s*\n\s*(sehr geehrte|guten tag)/im.test(input.studentText);
  const hasAnrede = /(sehr geehrte|geehrter|guten tag|hallo)/i.test(input.studentText);
  const hasGrussformel =
    /(mit freundlichen grüßen|mit freundlichem gruß|freundliche grüße|hochachtungsvoll)/i.test(
      input.studentText
    );

  const systemInstruction = `Du bist ein offizieller telc-Deutsch-B2-Prüfer bei GoGermany – Deutsch lernen mit Prof. Khalid.
Bewerte den eingereichten Beschwerdebrief (telc B2 Schriftlicher Ausdruck, Aufgabe B) fair, präzise und motivierend nach den 4 offiziellen telc-B2-Kriterien (insgesamt 45 Punkte):
1. aufgabenbewaeltigung (0–15 Punkte): Wurden die geforderten Leitpunkte (mind. 3 Punkte bzw. 2 Punkte + eigener Aspekt) vollständig, logisch und überzeugend behandelt?
2. kommunikative_gestaltung (0–10 Punkte): Passendes formelles Register (Sie), klarer Aufbau (Einleitung, Hauptteil, Schluss), Konnektoren, Betreff, Anrede und Grußformel.
3. korrektheit (0–10 Punkte): Grammatik (Satzbau, Verbposition, Kasus, Zeitformen, Konjunktiv/Passiv) und Rechtschreibung/Zeichensetzung.
4. wortschatz (0–10 Punkte): Angemessener, differenzierter B2-Wortschatz für eine formelle Beschwerde.

Wichtige Regeln:
- Prüfe Wortanzahl (Ziel: 150–180 Wörter; aktuell: ${wordCount} Wörter). Bei deutlich zu kurzen Texten (< 100 Wörter) oder Themenverfehlung gib entsprechend niedrige Punkte.
- Nenne konkrete Fehler direkt aus dem Schülertext (original -> corrected) mit klarer, knapper Erklärung auf Deutsch UND natürlichem Arabisch.
- Schreibe eine flüssige, verbesserte B2-Version des Schülerbriefs (improvedVersionDe, ca. 155–175 Wörter, mit Betreff, Anrede, klaren Absätzen und Schlussformel), die die eigenen Ideen des Teilnehmers aufgreift.
- Alle Kommentare, Tipps und die Gesamtbewertung müssen auf Deutsch UND natürlichem Arabisch vorliegen.`;

  const prompt = `Thema: ${input.topicTitle} (${input.offerTitle})
Situation: ${input.situationPromptDe}
Leitpunkte:
${input.guidePoints.map((pt, idx) => `${idx + 1}. ${pt}`).join('\n')}

Eingereichte Wortanzahl: ${wordCount} Wörter (Ziel: ${targetMinWords}–${targetMaxWords} Wörter)

--- SCHÜLERBRIEF ---
${input.studentText}
--- ENDE SCHÜLERBRIEF ---`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            criteria: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  commentDe: { type: Type.STRING },
                  commentAr: { type: Type.STRING },
                },
                required: ['id', 'score', 'commentDe', 'commentAr'],
              },
            },
            corrections: {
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
            tipsDe: { type: Type.ARRAY, items: { type: Type.STRING } },
            tipsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
            summaryDe: { type: Type.STRING },
            summaryAr: { type: Type.STRING },
            improvedVersionDe: { type: Type.STRING },
          },
          required: [
            'criteria',
            'corrections',
            'tipsDe',
            'tipsAr',
            'summaryDe',
            'summaryAr',
            'improvedVersionDe',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      criteria?: Array<{ id?: string; score?: number; commentDe?: string; commentAr?: string }>;
      corrections?: Array<{
        original?: string;
        corrected?: string;
        category?: string;
        explanationDe?: string;
        explanationAr?: string;
      }>;
      tipsDe?: string[];
      tipsAr?: string[];
      summaryDe?: string;
      summaryAr?: string;
      improvedVersionDe?: string;
    };

    const incoming = new Map(
      (parsed.criteria ?? []).map((c) => [String(c.id || '').toLowerCase(), c])
    );

    const criteria: B2SchreibenCriterionResult[] = B2_SCHREIBEN_CRITERIA_DEFS.map((def) => {
      const hit = incoming.get(def.id);
      const rawScore = typeof hit?.score === 'number' && Number.isFinite(hit.score) ? hit.score : 0;
      const clamped = Math.max(0, Math.min(def.maxScore, Math.round(rawScore * 2) / 2));
      return {
        id: def.id,
        labelDe: def.labelDe,
        labelAr: def.labelAr,
        grade: scoreToTelcGrade(clamped, def.maxScore),
        score: clamped,
        maxScore: def.maxScore,
        commentDe: String(hit?.commentDe || 'Bewertet nach telc-B2-Kriterien.').slice(0, 420),
        commentAr: String(hit?.commentAr || 'تم التقييم وفق معايير telc B2.').slice(0, 420),
      };
    });

    const maxScore = 45;
    const totalScore = Math.round(criteria.reduce((sum, c) => sum + c.score, 0) * 2) / 2;
    const percentage = Math.round((totalScore / maxScore) * 100);
    const passed = percentage >= 60;

    const levelBandDe =
      percentage >= 85
        ? 'Starkes B2-Niveau · Sehr gut bestanden'
        : percentage >= 70
          ? 'Solides B2-Niveau · Gut bestanden'
          : percentage >= 60
            ? 'B2-Bestanden-Bereich · Noch kleine Optimierungen'
            : 'Noch unter B2-Bestehensgrenze · Gezielt nachbessern';

    const levelBandAr =
      percentage >= 85
        ? 'مستوى B2 قوي · نجاح ممتاز'
        : percentage >= 70
          ? 'مستوى B2 جيد جدًا · ناجح'
          : percentage >= 60
            ? 'ضمن حد النجاح في B2 · تحسينات بسيطة مطلوبة'
            : 'أقل من حد النجاح في B2 · يحتاج إلى مراجعة مركّزة';

    return {
      id: `b2sch_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      topicId: input.topicId,
      submittedAt: new Date().toISOString(),
      wordCount,
      targetMinWords,
      targetMaxWords,
      totalScore,
      maxScore,
      percentage,
      passed,
      levelBandDe,
      levelBandAr,
      formalCheck: {
        hasBetreff,
        hasAnrede,
        hasGrussformel,
        wordCountInRange: wordCount >= targetMinWords && wordCount <= targetMaxWords + 30,
      },
      criteria,
      corrections: (parsed.corrections ?? []).slice(0, 12).map((c) => ({
        original: String(c.original ?? '').slice(0, 220),
        corrected: String(c.corrected ?? '').slice(0, 220),
        category: String(c.category ?? 'Grammatik').slice(0, 60),
        explanationDe: String(c.explanationDe ?? '').slice(0, 320),
        explanationAr: String(c.explanationAr ?? '').slice(0, 320),
      })),
      tipsDe: (parsed.tipsDe ?? []).slice(0, 5).map((t) => String(t).slice(0, 260)),
      tipsAr: (parsed.tipsAr ?? []).slice(0, 5).map((t) => String(t).slice(0, 260)),
      summaryDe: String(parsed.summaryDe ?? '').slice(0, 700),
      summaryAr: String(parsed.summaryAr ?? '').slice(0, 700),
      improvedVersionDe: String(parsed.improvedVersionDe ?? input.studentText).slice(0, 5000),
    };
  } catch (err) {
    console.error('[GoGermany B2 Schreiben AI] Evaluation failed:', err);
    throw mapGeminiError(
      err,
      'Die telc-B2-Schreibkorrektur konnte gerade nicht abgeschlossen werden. Bitte versuchen Sie es erneut.'
    );
  }
}

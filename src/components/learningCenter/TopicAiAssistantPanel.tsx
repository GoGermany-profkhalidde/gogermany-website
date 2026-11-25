import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ListChecks,
  Loader2,
  LogIn,
  MessageSquare,
  PenTool,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  AiTutorAskResponse,
  AiTutorCorrectionResponse,
  AiTutorDialogueTurn,
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  BilingualDisplayMode,
  LearningCenterLevel,
} from '../../types/learningCenter';
import {
  requestLearningCenterAiAsk,
  requestLearningCenterAiCorrection,
  requestLearningCenterAiDialogue,
  requestLearningCenterAiExercises,
  requestLearningCenterAiExplain,
} from '../../utils/learningCenterStorage';
import { speakGermanText } from './LearningCenterSpeech';

type AssistantTab = 'explain' | 'dialogue' | 'correct' | 'exercises' | 'ask';

interface TopicAiAssistantPanelProps {
  level: LearningCenterLevel;
  topicTitleDe: string;
  topicTitleAr: string;
  grammarFocusDe?: string;
  displayMode: BilingualDisplayMode;
  isSignedIn: boolean;
  initialDraftText?: string;
  onOpenLogin?: () => void;
}

export function TopicAiAssistantPanel({
  level,
  topicTitleDe,
  topicTitleAr,
  grammarFocusDe,
  displayMode,
  isSignedIn,
  initialDraftText = '',
  onOpenLogin,
}: TopicAiAssistantPanelProps) {
  const [activeTab, setActiveTab] = useState<AssistantTab>('explain');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1. Explain
  const [explainPrompt, setExplainPrompt] = useState(
    grammarFocusDe ? `${topicTitleDe} (${grammarFocusDe})` : topicTitleDe
  );
  const [explanation, setExplanation] = useState<AiTutorExplainResponse | null>(null);

  // 2. Interactive Dialogue Simulation
  const [dialogueTurns, setDialogueTurns] = useState<AiTutorDialogueTurn[]>([
    {
      speaker: 'assistant',
      textDe: `Hallo! Lass uns gemeinsam auf ${level}-Niveau über „${topicTitleDe}“ sprechen. Wie fängst du an?`,
      translationAr: `مرحباً! لنتحدث معاً بمستوى ${level} حول موضوع «${topicTitleAr}». كيف تبدأ الحوار؟`,
    },
  ]);
  const [dialogueInput, setDialogueInput] = useState('');
  const [lastDialogueFeedback, setLastDialogueFeedback] = useState<{
    feedbackDe: string;
    feedbackAr: string;
    betterExpressionDe?: string;
    suggestedRepliesDe: string[];
  } | null>(null);

  // 3. Correction & Error Analysis
  const [correctionInput, setCorrectionInput] = useState(initialDraftText);
  const [correctionResult, setCorrectionResult] = useState<AiTutorCorrectionResponse | null>(null);

  // 4. Extra Exercises
  const [exercises, setExercises] = useState<AiTutorGeneratedExercise[]>([]);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});

  // 5. Ask & Study Plan
  const [questionInput, setQuestionInput] = useState('');
  const [askResult, setAskResult] = useState<AiTutorAskResponse | null>(null);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const handleExplain = async (customTopic?: string) => {
    const query = (customTopic ?? explainPrompt).trim();
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const res = await requestLearningCenterAiExplain({ level, topic: query });
      setExplanation(res.explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Anfrage fehlgeschlagen.');
    } finally {
      setLoading(false);
    }
  };

  const handleDialogueSend = async (customMessage?: string) => {
    const msg = (customMessage ?? dialogueInput).trim();
    if (msg.length < 2) return;
    setLoading(true);
    setError(null);
    const updatedHistory: AiTutorDialogueTurn[] = [
      ...dialogueTurns,
      { speaker: 'student', textDe: msg },
    ];
    setDialogueTurns(updatedHistory);
    setDialogueInput('');

    try {
      const res = await requestLearningCenterAiDialogue({
        level,
        topic: topicTitleDe,
        studentMessage: msg,
        history: updatedHistory,
      });
      setDialogueTurns([
        ...updatedHistory,
        {
          speaker: 'assistant',
          textDe: res.dialogue.replyDe,
          translationAr: res.dialogue.replyAr,
        },
      ]);
      setLastDialogueFeedback({
        feedbackDe: res.dialogue.feedbackDe,
        feedbackAr: res.dialogue.feedbackAr,
        betterExpressionDe: res.dialogue.betterExpressionDe,
        suggestedRepliesDe: res.dialogue.suggestedRepliesDe,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dialog-Antwort fehlgeschlagen.');
    } finally {
      setLoading(false);
    }
  };

  const handleCorrect = async () => {
    const txt = correctionInput.trim();
    if (txt.length < 4) return;
    setLoading(true);
    setError(null);
    try {
      const res = await requestLearningCenterAiCorrection({ level, text: txt });
      setCorrectionResult(res.correction);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Korrektur fehlgeschlagen.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateExercises = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await requestLearningCenterAiExercises({
        level,
        topic: topicTitleDe,
        count: 4,
      });
      setExercises(res.exercises);
      setExerciseAnswers({});
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Übungsgenerierung fehlgeschlagen.');
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async (customQuestion?: string) => {
    const q = (customQuestion ?? questionInput).trim();
    if (q.length < 3) return;
    setLoading(true);
    setError(null);
    try {
      const res = await requestLearningCenterAiAsk({ level, question: q });
      setAskResult(res.answer);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Frage konnte nicht beantwortet werden.');
    } finally {
      setLoading(false);
    }
  };

  const tabs: { id: AssistantTab; labelDe: string; icon: typeof Sparkles }[] = [
    { id: 'explain', labelDe: 'Erklären & Beispiele', icon: BookOpen },
    { id: 'dialogue', labelDe: 'Dialog simulieren', icon: MessageSquare },
    { id: 'correct', labelDe: 'Text korrigieren', icon: PenTool },
    { id: 'exercises', labelDe: 'Extra-Übungen', icon: ListChecks },
    { id: 'ask', labelDe: 'Frage & Lernplan', icon: Sparkles },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
            KI-Lernassistent im Thema · Niveau {level}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Persönliche Lernhilfe zu „{topicTitleDe}“
          </h3>
          {showAr && (
            <p className="mt-0.5 text-sm text-slate-600" dir="rtl" lang="ar">
              مساعدك الذكي لتعلّم موضوع «{topicTitleAr}»: شرح القواعد والمفردات، تصحيح الكتابة، محاكاة الحوار وتمارين إضافية.
            </p>
          )}
        </div>
      </div>

      {!isSignedIn ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              Anmeldung erforderlich für den KI-Lernassistenten
            </p>
            <p className="text-xs text-slate-600">
              Alle 15 Themenbereiche funktionieren jederzeit direkt. Für KI-Erklärungen, Dialog-Simulation und Textkorrektur melde dich bitte kurz an.
            </p>
          </div>
          {onOpenLogin && (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <LogIn className="h-4 w-4" />
              Jetzt anmelden
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="KI-Assistent Modi">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.labelDe}
                </button>
              );
            })}
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {error}
            </div>
          )}

          {/* TAB 1: EXPLAIN & EXAMPLES */}
          {activeTab === 'explain' && (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    const q = `Grammatik „${grammarFocusDe || topicTitleDe}“ im Thema „${topicTitleDe}“`;
                    setExplainPrompt(q);
                    void handleExplain(q);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Grammatik DE & AR erklären
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    const q = `Wichtigster Wortschatz und neue Beispielsätze für „${topicTitleDe}“`;
                    setExplainPrompt(q);
                    void handleExplain(q);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Neue Beispielsätze & Vokabeln
                </button>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="topic-ai-explain-input" className="sr-only">
                  Thema oder Grammatikfrage
                </label>
                <input
                  id="topic-ai-explain-input"
                  type="text"
                  value={explainPrompt}
                  onChange={(e) => setExplainPrompt(e.target.value)}
                  placeholder="Was möchtest du erklärt bekommen?"
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={loading || explainPrompt.trim().length < 2}
                  onClick={() => void handleExplain()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  Erklären
                </button>
              </div>

              {explanation && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="font-bold text-slate-900">{explanation.titleDe}</h4>
                  {showDe && <p className="text-sm leading-relaxed text-slate-700">{explanation.explanationDe}</p>}
                  {showAr && (
                    <p className="text-sm leading-relaxed text-slate-700" dir="rtl" lang="ar">
                      {explanation.explanationAr}
                    </p>
                  )}
                  {explanation.examples.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Beispielsätze
                      </p>
                      {explanation.examples.map((ex, i) => (
                        <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-medium text-slate-900">{ex.de}</p>
                            <button
                              type="button"
                              aria-label={`Beispiel ${i + 1} vorlesen`}
                              onClick={() => speakGermanText(ex.de)}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                          {showAr && (
                            <p className="mt-1 text-xs text-slate-600" dir="rtl" lang="ar">
                              {ex.ar}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: INTERACTIVE DIALOGUE SIMULATION */}
          {activeTab === 'dialogue' && (
            <div className="mt-4 space-y-4">
              <div className="max-h-80 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
                {dialogueTurns.map((turn, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      turn.speaker === 'student' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                        turn.speaker === 'student'
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-200 bg-white text-slate-900'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p>{turn.textDe}</p>
                        {turn.speaker === 'assistant' && (
                          <button
                            type="button"
                            aria-label="Dialogzeile vorlesen"
                            onClick={() => speakGermanText(turn.textDe)}
                            className="shrink-0 rounded p-1 text-slate-500 hover:bg-slate-100"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      {turn.translationAr && showAr && (
                        <p className="mt-1 text-xs text-slate-500" dir="rtl" lang="ar">
                          {turn.translationAr}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {lastDialogueFeedback && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm">
                  <p className="font-semibold text-emerald-900">Feedback zu deiner Antwort</p>
                  {showDe && <p className="mt-1 text-emerald-800">{lastDialogueFeedback.feedbackDe}</p>}
                  {showAr && lastDialogueFeedback.feedbackAr && (
                    <p className="mt-1 text-xs text-emerald-800" dir="rtl" lang="ar">
                      {lastDialogueFeedback.feedbackAr}
                    </p>
                  )}
                  {lastDialogueFeedback.betterExpressionDe && (
                    <p className="mt-1.5 text-xs font-medium text-slate-700">
                      Noch natürlicher: „{lastDialogueFeedback.betterExpressionDe}“
                    </p>
                  )}
                  {lastDialogueFeedback.suggestedRepliesDe.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {lastDialogueFeedback.suggestedRepliesDe.map((sug, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setDialogueInput(sug)}
                          className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-xs text-emerald-900 hover:bg-emerald-100"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                <label htmlFor="topic-ai-dialogue-input" className="sr-only">
                  Deine Antwort im Dialog
                </label>
                <input
                  id="topic-ai-dialogue-input"
                  type="text"
                  value={dialogueInput}
                  onChange={(e) => setDialogueInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !loading) void handleDialogueSend();
                  }}
                  placeholder={`Antworte auf Deutsch (${level})...`}
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={loading || dialogueInput.trim().length < 2}
                  onClick={() => void handleDialogueSend()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Senden
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: WRITING CORRECTION & ERROR ANALYSIS */}
          {activeTab === 'correct' && (
            <div className="mt-4 space-y-3">
              <label htmlFor="topic-ai-correct-textarea" className="block text-xs font-semibold text-slate-700">
                Eigener Satz oder Text zum Thema „{topicTitleDe}“ ({level}):
              </label>
              <textarea
                id="topic-ai-correct-textarea"
                rows={4}
                value={correctionInput}
                onChange={(e) => setCorrectionInput(e.target.value)}
                placeholder="Schreibe hier deinen deutschen Text zur sofortigen Korrektur und Fehleranalyse..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
              <button
                type="button"
                disabled={loading || correctionInput.trim().length < 4}
                onClick={() => void handleCorrect()}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                Text korrigieren & Fehler analysieren
              </button>

              {correctionResult && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase text-emerald-700">Korrigierte Version</p>
                    <p className="mt-1 whitespace-pre-line font-medium text-slate-900">
                      {correctionResult.correctedText}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Stilistisch verbessert ({level})
                    </p>
                    <p className="mt-1 whitespace-pre-line text-slate-800">
                      {correctionResult.improvedVersion}
                    </p>
                  </div>
                  {showDe && <p className="text-slate-700">{correctionResult.summaryDe}</p>}
                  {showAr && (
                    <p className="text-slate-700" dir="rtl" lang="ar">
                      {correctionResult.summaryAr}
                    </p>
                  )}
                  {correctionResult.errors.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {correctionResult.errors.map((errItem, idx) => (
                        <div key={idx} className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="text-xs">
                            <span className="line-through text-rose-700">{errItem.wrong}</span>{' '}
                            → <span className="font-semibold text-emerald-700">{errItem.correct}</span>
                          </p>
                          {showDe && <p className="mt-1 text-xs text-slate-600">{errItem.explanationDe}</p>}
                          {showAr && (
                            <p className="mt-1 text-xs text-slate-600" dir="rtl" lang="ar">
                              {errItem.explanationAr}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: EXTRA EXERCISES */}
          {activeTab === 'exercises' && (
            <div className="mt-4 space-y-4">
              <button
                type="button"
                disabled={loading}
                onClick={() => void handleGenerateExercises()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ListChecks className="h-4 w-4" />}
                4 neue {level}-Übungen zu „{topicTitleDe}“ erstellen
              </button>

              {exercises.length > 0 && (
                <div className="space-y-3">
                  {exercises.map((ex, idx) => {
                    const picked = exerciseAnswers[ex.id];
                    const isCorrect = picked === ex.correctAnswer;
                    return (
                      <div key={ex.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                          {idx + 1}. {ex.promptDe}
                        </p>
                        {showAr && ex.promptAr && (
                          <p className="mt-0.5 text-xs text-slate-600" dir="rtl" lang="ar">
                            {ex.promptAr}
                          </p>
                        )}
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {ex.options.map((opt) => {
                            const selected = picked === opt;
                            const showRight = Boolean(picked) && opt === ex.correctAnswer;
                            const showWrong = selected && !isCorrect;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setExerciseAnswers((prev) => ({ ...prev, [ex.id]: opt }))}
                                className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                                  showRight
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                    : showWrong
                                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {picked && (
                          <div className="mt-3 rounded-lg bg-white p-2.5 text-xs text-slate-700">
                            <p>{ex.explanationDe}</p>
                            {showAr && ex.explanationAr && (
                              <p className="mt-1 text-slate-600" dir="rtl" lang="ar">
                                {ex.explanationAr}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: FREE QUESTION & STUDY RECOMMENDATIONS */}
          {activeTab === 'ask' && (
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    const q = `Erstelle mir eine kurze Lernempfehlung für das Thema „${topicTitleDe}“ auf Niveau ${level} (für Goethe, telc, ÖSD).`;
                    setQuestionInput(q);
                    void handleAsk(q);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Lernempfehlung zum Thema
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    const q = `Was sind typische Fehler von arabischsprachigen Lernenden beim Thema „${topicTitleDe}“ (${level})?`;
                    setQuestionInput(q);
                    void handleAsk(q);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Typische Fehler vermeiden
                </button>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="topic-ai-ask-input" className="sr-only">
                  Deine Frage zum Thema
                </label>
                <input
                  id="topic-ai-ask-input"
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !loading) void handleAsk();
                  }}
                  placeholder="Stelle eine Frage auf Deutsch oder Arabisch..."
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={loading || questionInput.trim().length < 3}
                  onClick={() => void handleAsk()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Fragen
                </button>
              </div>

              {askResult && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <h4 className="font-bold text-slate-900">{askResult.headlineDe}</h4>
                  {showDe && <p className="text-slate-700">{askResult.answerDe}</p>}
                  {showAr && (
                    <p className="text-slate-700" dir="rtl" lang="ar">
                      {askResult.answerAr}
                    </p>
                  )}
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <p className="font-semibold">Lerntipp: {askResult.studyTipDe}</p>
                    {showAr && askResult.studyTipAr && (
                      <p className="mt-1" dir="rtl" lang="ar">
                        {askResult.studyTipAr}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

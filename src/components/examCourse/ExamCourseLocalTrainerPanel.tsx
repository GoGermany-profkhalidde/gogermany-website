import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getLocalExamCoursePack, type LocalMcQuestion } from '../../data/examCourseLocalContent';
import type { ExamCourseBlueprint, ExamCourseCardId } from '../../utils/examCourseInteriorLogic';

interface ExamCourseLocalTrainerPanelProps {
  blueprint: ExamCourseBlueprint;
  activeCard: ExamCourseCardId;
  onRecordResult: (cardId: ExamCourseCardId, scorePercent: number, completedUnits: number) => void;
  onOpenPrintModal: () => void;
  onLaunchFullProviderWorkspace?: (skill?: 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | null) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function ExamCourseLocalTrainerPanel({
  blueprint,
  activeCard,
  onRecordResult,
  onOpenPrintModal,
  onLaunchFullProviderWorkspace,
}: ExamCourseLocalTrainerPanelProps) {
  const pack = getLocalExamCoursePack(blueprint.provider, blueprint.level);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedCards, setCheckedCards] = useState<Record<string, boolean>>({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);
  const [writingDraft, setWritingDraft] = useState('');
  const [checkedBullets, setCheckedBullets] = useState<Record<number, boolean>>({});
  const [showModelWriting, setShowModelWriting] = useState(false);
  const [checkedTips, setCheckedTips] = useState<Record<number, boolean>>({});
  const [savedFeedbackDe, setSavedFeedbackDe] = useState<string | null>(null);

  useEffect(() => {
    setSavedFeedbackDe(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeakingAudio(false);
    }
  }, [blueprint.provider, blueprint.level, activeCard]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingAudio(false);
  };

  const speakGermanTranscript = (rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(pack.listening.transcriptDe);
    utterance.lang = 'de-DE';
    utterance.rate = rate;
    utterance.onend = () => setIsSpeakingAudio(false);
    utterance.onerror = () => setIsSpeakingAudio(false);
    setIsSpeakingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const evaluateQuestions = (cardId: ExamCourseCardId, questions: readonly LocalMcQuestion[]) => {
    const correctCount = questions.reduce(
      (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const percent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    setCheckedCards((prev) => ({ ...prev, [cardId]: true }));
    onRecordResult(cardId, percent, Math.max(1, correctCount));
    setSavedFeedbackDe(
      `Auswertung gespeichert: ${correctCount}/${questions.length} richtig (${percent} %).`
    );
  };

  const resetQuestions = (cardId: ExamCourseCardId, questions: readonly LocalMcQuestion[]) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        delete next[q.id];
      }
      return next;
    });
    setCheckedCards((prev) => ({ ...prev, [cardId]: false }));
    setSavedFeedbackDe(null);
  };

  const renderQuizBlock = (cardId: ExamCourseCardId, questions: readonly LocalMcQuestion[]) => {
    const isChecked = Boolean(checkedCards[cardId]);
    const answeredCount = questions.filter((q) => typeof selectedAnswers[q.id] === 'number').length;

    return (
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = selectedAnswers[q.id];
          const isCorrect = isChecked && picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <p className="text-sm font-extrabold text-[#0F2B5B]">
                {idx + 1}. {q.promptDe}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, oi) => {
                  const selected = picked === oi;
                  const showRight = isChecked && oi === q.correctIndex;
                  const showWrong = isChecked && selected && oi !== q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      data-testid={`local-quiz-opt-${q.id}-${oi}`}
                      onClick={() =>
                        setSelectedAnswers((prev) => ({ ...prev, [q.id]: oi }))
                      }
                      className={`min-h-[42px] w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2.5 ${
                        showRight
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : showWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : selected
                              ? 'border-[#0F2B5B] bg-[#EFF6FF] text-[#0F2B5B]'
                              : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F2B5B]/45'
                      }`}
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current text-xs font-extrabold">
                        {OPTION_LETTERS[oi]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <div
                  className={`rounded-lg px-3 py-2 text-xs space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-950 border border-amber-200'
                  }`}
                >
                  <p className="font-bold">
                    {isCorrect ? 'Richtig gelöst:' : `Lösung ${OPTION_LETTERS[q.correctIndex]}:`}{' '}
                    {q.explanationDe}
                  </p>
                  <p dir="rtl" lang="ar" className="text-right font-semibold">
                    {q.explanationAr}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid={`local-trainer-evaluate-${cardId}`}
              disabled={answeredCount === 0}
              onClick={() => evaluateQuestions(cardId, questions)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] disabled:opacity-45 px-4 py-2 text-xs sm:text-sm font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Auswerten &amp; Ergebnis speichern</span>
            </button>

            <button
              type="button"
              onClick={() => resetQuestions(cardId, questions)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurücksetzen</span>
            </button>
          </div>

          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {answeredCount}/{questions.length} beantwortet
          </span>
        </div>
      </div>
    );
  };

  return (
    <div
      data-testid={`exam-course-local-trainer-${activeCard}`}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
    >
      {/* Feedback strip after saving */}
      {savedFeedbackDe && (
        <div
          role="status"
          data-testid="exam-course-saved-status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-900"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{savedFeedbackDe}</span>
        </div>
      )}

      {/* LESEN */}
      {activeCard === 'lesen' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · Lesen · Sofort lokal trainieren
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              {pack.reading.titleDe}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">{pack.reading.contextDe}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
            {pack.reading.passageDe}
          </div>

          {renderQuizBlock('lesen', pack.reading.questions)}
        </div>
      )}

      {/* HÖREN */}
      {activeCard === 'hoeren' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · Hören · inkl. Transkription
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              {pack.listening.titleDe}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">{pack.listening.situationDe}</p>
          </div>

          {/* Local Browser Audio Bar + Transcript toggle */}
          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <button
              type="button"
              onClick={() => speakGermanTranscript(1.0)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-2 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Hörtext abspielen (1.0×)</span>
            </button>

            <button
              type="button"
              onClick={() => speakGermanTranscript(0.82)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#0F2B5B] px-3 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer whitespace-nowrap"
            >
              <span>Langsam (0.8×)</span>
            </button>

            {isSpeakingAudio && (
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 cursor-pointer whitespace-nowrap"
              >
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stopp</span>
              </button>
            )}

            <button
              type="button"
              data-testid="local-hoeren-transcript-toggle"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#0F2B5B] px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
            >
              {showTranscript ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{showTranscript ? 'Transkript ausblenden' : 'Transkription anzeigen'}</span>
            </button>
          </div>

          {showTranscript && (
            <div
              data-testid="local-hoeren-transcript-box"
              className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-line"
            >
              <p className="mb-1.5 text-xs font-extrabold text-[#0F2B5B]">
                Transkription ({blueprint.providerDisplayDe} {blueprint.level})
              </p>
              {pack.listening.transcriptDe}
            </div>
          )}

          {renderQuizBlock('hoeren', pack.listening.questions)}
        </div>
      )}

      {/* SCHREIBEN */}
      {activeCard === 'schreiben' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · {pack.writing.registerDe}
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              {pack.writing.titleDe}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{pack.writing.promptDe}</p>
            <p dir="rtl" lang="ar" className="text-sm font-semibold text-[#0F2B5B] text-right">
              {pack.writing.promptAr}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
            <p className="text-xs font-extrabold text-[#0F2B5B]">
              Leitpunkte-Checkliste (abhaken beim Schreiben):
            </p>
            {pack.writing.bulletPointsDe.map((pt, idx) => (
              <label
                key={pt}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedBullets[idx])}
                  onChange={(e) =>
                    setCheckedBullets((prev) => ({ ...prev, [idx]: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2B5B]"
                />
                <span>{pt}</span>
              </label>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <label htmlFor="local-writing-textarea">Dein Entwurf:</label>
              <span className="tabular-nums font-bold text-[#0F2B5B]">
                {countWords(writingDraft)} / mind. {pack.writing.minWords} Wörter
              </span>
            </div>
            <textarea
              id="local-writing-textarea"
              rows={7}
              value={writingDraft}
              onChange={(e) => setWritingDraft(e.target.value)}
              placeholder="Schreibe hier deinen Text mit Anrede, allen Leitpunkten und Grußformel …"
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-800 focus:border-[#0F2B5B] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                const words = countWords(writingDraft);
                const checkedCount = Object.values(checkedBullets).filter(Boolean).length;
                const wordScore = Math.min(60, Math.round((words / pack.writing.minWords) * 60));
                const bulletScore = Math.round(
                  (checkedCount / Math.max(1, pack.writing.bulletPointsDe.length)) * 40
                );
                const totalScore = Math.max(25, Math.min(100, wordScore + bulletScore));
                onRecordResult('schreiben', totalScore, 1);
                setSavedFeedbackDe(
                  `Schreib-Fortschritt gespeichert (${words} Wörter · Selbstbewertung ${totalScore} %).`
                );
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Entwurf bewerten &amp; speichern</span>
            </button>

            <button
              type="button"
              onClick={() => setShowModelWriting((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:border-[#0F2B5B] px-3.5 py-2 text-xs font-bold text-[#0F2B5B] cursor-pointer whitespace-nowrap"
            >
              <span>{showModelWriting ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}</span>
            </button>
          </div>

          {showModelWriting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-line">
              <p className="mb-1.5 text-xs font-extrabold text-emerald-900">
                Musterlösung ({blueprint.providerDisplayDe} {blueprint.level})
              </p>
              {pack.writing.modelAnswerDe}
            </div>
          )}
        </div>
      )}

      {/* SPRECHEN */}
      {activeCard === 'sprechen' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · {pack.speaking.partLabelDe}
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              {pack.speaking.titleDe}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{pack.speaking.promptDe}</p>
            <p dir="rtl" lang="ar" className="text-sm font-semibold text-[#0F2B5B] text-right">
              {pack.speaking.promptAr}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#0F2B5B]">
                Wichtige Redemittel ({blueprint.level})
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                {pack.speaking.usefulPhrasesDe.map((ph) => (
                  <li key={ph}>{ph}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#0F2B5B]">Musterdialog</p>
              <div className="space-y-2">
                {pack.speaking.sampleDialogueDe.map((line, i) => (
                  <div key={`${line.speaker}-${i}`} className="text-xs sm:text-sm text-slate-700">
                    <span className="font-extrabold text-[#0F2B5B]">{line.speaker}: </span>
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onRecordResult('sprechen', 100, 1);
              setSavedFeedbackDe('Sprechen-Training als geübt gespeichert (100 %).');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Als mündlich geübt speichern</span>
          </button>
        </div>
      )}

      {/* MODELLTESTS */}
      {activeCard === 'modelltests' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.officialName} · Komplett lokal &amp; sofort startklar
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              Modelltests &amp; Prüfungssimulation ({blueprint.providerDisplayDe}{' '}
              {blueprint.level})
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Gesamtzeit: ca. {blueprint.totalDurationMinutes} Min. · Maximalpunkte:{' '}
              {blueprint.totalPoints} Pkt. · {blueprint.passingRuleDe}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1">
                <p className="text-sm font-extrabold text-[#0F2B5B]">
                  Komplettes S/W-Arbeits- &amp; Lösungsblatt
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Drucke den kompletten {blueprint.providerDisplayDe}-{blueprint.level}-Übungssatz
                  mit Lesen, Hören + Transkription, Schreiben, Sprechen und separatem Lösungsblatt.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenPrintModal}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-4 py-2 text-xs font-extrabold text-white cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Druck- &amp; Lösungsblatt öffnen</span>
              </button>
            </div>

            {onLaunchFullProviderWorkspace && (
              <div className="rounded-xl border border-[#D4AF37]/70 bg-amber-50/40 p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-[#0F2B5B]">
                    Interaktiven {blueprint.providerDisplayDe}-{blueprint.level}-Prüfungstrainer starten
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Öffne alle verfügbaren {blueprint.providerDisplayDe}-{blueprint.level}-Module
                    und Themenpakete im vollständigen Prüfungs-Arbeitsbereich.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchFullProviderWorkspace(null)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#EAB308] hover:bg-[#D4AF37] px-4 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer whitespace-nowrap"
                >
                  <span>Prüfungs-Arbeitsbereich öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TIPPS & SCHEMATA */}
      {activeCard === 'tipps-schemata' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · Strategien &amp; Checkliste
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              Tipps &amp; Prüfungs-Schemata
            </h3>
          </div>

          <div className="space-y-3">
            {pack.tipsChecklistDe.map((tip, idx) => (
              <label
                key={tip.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedTips[idx])}
                  onChange={(e) => {
                    const next = { ...checkedTips, [idx]: e.target.checked };
                    setCheckedTips(next);
                    const done = Object.values(next).filter(Boolean).length;
                    const pct = Math.round((done / pack.tipsChecklistDe.length) * 100);
                    onRecordResult('tipps-schemata', pct, done);
                  }}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2B5B]"
                />
                <div className="space-y-1 flex-1">
                  <p className="text-sm font-extrabold text-[#0F2B5B]">{tip.title}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tip.detail}</p>
                  <p dir="rtl" lang="ar" className="text-xs font-semibold text-[#9A6F00] text-right">
                    {tip.ar}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* WORTSCHATZ & D/A/CH */}
      {activeCard === 'wortschatz-dach' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">
                {blueprint.providerDisplayDe} {blueprint.level} · Themenwortschatz &amp; regionale Varianten
              </p>
              <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
                Wortschatz &amp; D/A/CH-Übersicht
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                onRecordResult('wortschatz-dach', 100, pack.vocabEntries.length);
                setSavedFeedbackDe('Wortschatz-Einheit als wiederholt gespeichert (100 %).');
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0F2B5B] hover:bg-[#163870] px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Als gelernt markieren</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-[#F8FAFC] text-[#0F2B5B] border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-extrabold">Begriff</th>
                  <th className="px-4 py-3 font-extrabold">D / A / CH &amp; Gebrauch</th>
                  <th className="px-4 py-3 font-extrabold text-right">Bedeutung (AR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {pack.vocabEntries.map((entry) => (
                  <tr key={entry.termDe}>
                    <td className="px-4 py-3 align-top">
                      <p className="font-extrabold text-[#0F2B5B]">{entry.termDe}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{entry.exampleDe}</p>
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700">{entry.variantDachDe}</td>
                    <td
                      dir="rtl"
                      lang="ar"
                      className="px-4 py-3 align-top text-right font-bold text-[#9A6F00]"
                    >
                      {entry.meaningAr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* GRAMMATIK & STRUKTUREN */}
      {activeCard === 'grammatik-strukturen' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {blueprint.providerDisplayDe} {blueprint.level} · Kernstrukturen &amp; Selbsttest
            </p>
            <h3 className="font-display text-lg font-extrabold text-[#0F2B5B]">
              {pack.grammar.titleDe}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{pack.grammar.ruleDe}</p>
            <p dir="rtl" lang="ar" className="text-sm font-semibold text-[#0F2B5B] text-right">
              {pack.grammar.ruleAr}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
            <p className="text-xs font-extrabold text-[#0F2B5B]">Beispiele:</p>
            <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-700">
              {pack.grammar.examplesDe.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>

          {renderQuizBlock('grammatik-strukturen', pack.grammar.quiz)}
        </div>
      )}
    </div>
  );
}

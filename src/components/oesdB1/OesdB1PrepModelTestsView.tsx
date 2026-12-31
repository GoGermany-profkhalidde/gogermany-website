import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  Headphones,
  Mic,
  PenLine,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  OESD_B1_PREP_MODEL_TESTS,
  getOesdB1PrepModelTestById,
} from '../../data/oesdB1PrepModelTests';
import type {
  OesdB1PrepGradeResult,
  OesdB1PrepSkillId,
  OesdB1PrepTestId,
  OesdB1PrepUserAnswers,
} from '../../types/oesdB1Prep';
import {
  countGermanWords,
  createEmptyPrepAnswers,
  gradePrepListening,
  gradePrepReading,
  loadStoredPrepAnswers,
  saveStoredPrepAnswers,
} from '../../utils/oesdB1PrepLogic';
import { assignUniqueExerciseImages } from '../../utils/exerciseImageLogic';
import { ExercisePreviewImage } from '../shared/ExercisePreviewImage';

const SKILL_TABS: ReadonlyArray<{
  id: OesdB1PrepSkillId;
  label: string;
  meta: string;
}> = [
  { id: 'lesen', label: 'Lesen', meta: '65 Min. · 5 Teile' },
  { id: 'hoeren', label: 'Hören', meta: '40 Min. · 4 Teile + Transkript' },
  { id: 'schreiben', label: 'Schreiben', meta: '60 Min. · 3 Aufgaben' },
  { id: 'sprechen', label: 'Sprechen', meta: '15 Min. · 3 Teile' },
];

function renderSkillIcon(skillId: OesdB1PrepSkillId) {
  switch (skillId) {
    case 'lesen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'hoeren':
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case 'schreiben':
      return <PenLine className="h-4 w-4" aria-hidden="true" />;
    case 'sprechen':
      return <Mic className="h-4 w-4" aria-hidden="true" />;
  }
}

interface OesdB1PrepModelTestsViewProps {
  initialSkill?: OesdB1PrepSkillId;
  onOpenPrintModal: (testId: OesdB1PrepTestId, skill: OesdB1PrepSkillId) => void;
}

export function OesdB1PrepModelTestsView({
  initialSkill,
  onOpenPrintModal,
}: OesdB1PrepModelTestsViewProps) {
  const [selectedTestId, setSelectedTestId] = useState<OesdB1PrepTestId>('b1-test-1');
  const [activeSkill, setActiveSkill] = useState<OesdB1PrepSkillId>(initialSkill ?? 'lesen');
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [openModelAnswers, setOpenModelAnswers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSkill) {
      setActiveSkill(initialSkill);
    }
  }, [initialSkill]);

  const [answersByTest, setAnswersByTest] = useState<
    Record<OesdB1PrepTestId, OesdB1PrepUserAnswers>
  >(() => ({
    'b1-test-1': loadStoredPrepAnswers('b1-test-1'),
    'b1-test-2': loadStoredPrepAnswers('b1-test-2'),
    'b1-test-3': loadStoredPrepAnswers('b1-test-3'),
    'b1-test-4': loadStoredPrepAnswers('b1-test-4'),
  }));

  const [readingGrades, setReadingGrades] = useState<
    Partial<Record<OesdB1PrepTestId, OesdB1PrepGradeResult>>
  >({});
  const [listeningGrades, setListeningGrades] = useState<
    Partial<Record<OesdB1PrepTestId, OesdB1PrepGradeResult>>
  >({});

  const currentTest = getOesdB1PrepModelTestById(selectedTestId);
  const currentAnswers = answersByTest[selectedTestId] ?? createEmptyPrepAnswers();

  useEffect(() => {
    saveStoredPrepAnswers(selectedTestId, currentAnswers);
  }, [selectedTestId, currentAnswers]);

  const updateCurrentAnswers = useCallback(
    (updater: (prev: OesdB1PrepUserAnswers) => OesdB1PrepUserAnswers) => {
      setAnswersByTest((prev) => ({
        ...prev,
        [selectedTestId]: updater(prev[selectedTestId] ?? createEmptyPrepAnswers()),
      }));
    },
    [selectedTestId]
  );

  const handleSelectReadingOption = (questionId: string, optionKey: string) => {
    updateCurrentAnswers((prev) => ({
      ...prev,
      reading: { ...prev.reading, [questionId]: optionKey },
    }));
  };

  const handleSelectListeningOption = (questionId: string, optionKey: string) => {
    updateCurrentAnswers((prev) => ({
      ...prev,
      listening: { ...prev.listening, [questionId]: optionKey },
    }));
  };

  const handleWritingChange = (taskKey: string, value: string) => {
    updateCurrentAnswers((prev) => ({
      ...prev,
      writing: { ...prev.writing, [taskKey]: value },
    }));
  };

  const handleEvaluateReading = () => {
    setReadingGrades((prev) => ({
      ...prev,
      [selectedTestId]: gradePrepReading(currentTest, currentAnswers.reading),
    }));
  };

  const handleResetReading = () => {
    updateCurrentAnswers((prev) => ({ ...prev, reading: {} }));
    setReadingGrades((prev) => {
      const next = { ...prev };
      delete next[selectedTestId];
      return next;
    });
  };

  const handleEvaluateListening = () => {
    setListeningGrades((prev) => ({
      ...prev,
      [selectedTestId]: gradePrepListening(currentTest, currentAnswers.listening),
    }));
  };

  const handleResetListening = () => {
    updateCurrentAnswers((prev) => ({ ...prev, listening: {} }));
    setListeningGrades((prev) => {
      const next = { ...prev };
      delete next[selectedTestId];
      return next;
    });
  };

  const readingGrade = readingGrades[selectedTestId] ?? null;
  const listeningGrade = listeningGrades[selectedTestId] ?? null;

  const uniqueTestImages = useMemo(
    () =>
      assignUniqueExerciseImages(
        OESD_B1_PREP_MODEL_TESTS.map((test) => ({
          id: test.id,
          title: `${test.title} ${test.subtitle}`,
          topic: test.subtitle,
          skill: activeSkill,
        }))
      ),
    [activeSkill]
  );

  return (
    <div data-testid="oesd-b1-prep-modelltests-panel" className="space-y-5">
      {/* Test 1–4 Selector Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Modelltest auswählen (1–4) · Sofort lokal verfügbar
          </p>
          <button
            type="button"
            data-testid="oesd-b1-prep-print-test-btn"
            onClick={() => onOpenPrintModal(selectedTestId, activeSkill)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Druck- &amp; Lösungsblatt (SW)</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="B1 Modelltest auswählen"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {OESD_B1_PREP_MODEL_TESTS.map((test) => {
            const active = test.id === selectedTestId;
            const rGrade = readingGrades[test.id];
            const lGrade = listeningGrades[test.id];
            return (
              <button
                key={test.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`oesd-b1-prep-select-${test.id}`}
                onClick={() => setSelectedTestId(test.id)}
                className={`group overflow-hidden rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between bg-white ${
                  active
                    ? 'border-[#0F2B5B] ring-2 ring-[#D4AF37]/60 shadow-md'
                    : 'border-slate-200 hover:border-[#0F2B5B]/50 hover:shadow-sm'
                }`}
              >
                <ExercisePreviewImage
                  title={`${test.title} ${test.subtitle}`}
                  topic={test.subtitle}
                  skill={activeSkill}
                  resolvedImage={uniqueTestImages[test.id]}
                  accessBadge="free"
                  topLeftBadge={`Test ${test.testNumber}`}
                  isCompleted={Boolean(rGrade?.passed || lGrade?.passed)}
                  completedPercent={rGrade?.percent ?? lGrade?.percent ?? null}
                  roundedClass="rounded-none"
                />

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-[#0F2B5B]">
                        Modelltest {test.testNumber}
                      </span>
                      {active && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0F2B5B]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                          <span>Aktiv</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-sm font-extrabold text-[#0F2B5B] leading-snug">
                      {test.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                      {test.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {(rGrade || lGrade) && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 text-[11px] font-bold">
                        {rGrade && (
                          <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-emerald-800">
                            Lesen: {rGrade.earned}/{rGrade.total}
                          </span>
                        )}
                        {lGrade && (
                          <span className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[#0F2B5B]">
                            Hören: {lGrade.earned}/{lGrade.total}
                          </span>
                        )}
                      </div>
                    )}

                    <span
                      className={`w-full min-h-[34px] inline-flex items-center justify-center rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                        active
                          ? 'bg-[#0F2B5B] text-white'
                          : 'bg-[#F1F5F9] text-[#0F2B5B] group-hover:bg-[#0F2B5B] group-hover:text-white'
                      }`}
                    >
                      {active ? 'Ausgewählt' : 'Modelltest öffnen →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Skill Tabs */}
      <div
        role="tablist"
        aria-label="Fertigkeit im Modelltest auswählen"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2"
      >
        {SKILL_TABS.map((tab) => {
          const active = tab.id === activeSkill;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`oesd-b1-prep-skill-${tab.id}`}
              onClick={() => setActiveSkill(tab.id)}
              className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
                active
                  ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  active ? 'bg-white/15 text-[#FDE68A]' : 'bg-slate-100 text-[#0F2B5B]'
                }`}
              >
                {renderSkillIcon(tab.id)}
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold truncate">{tab.label}</p>
                <p
                  className={`text-[11px] truncate ${
                    active ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {tab.meta}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ================= LESEN ================= */}
      {activeSkill === 'lesen' && (
        <div data-testid="oesd-b1-prep-lesen-view" className="space-y-5">
          {readingGrade && (
            <div
              data-testid="oesd-b1-prep-lesen-result"
              className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                readingGrade.passed
                  ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950'
                  : 'border-amber-300 bg-amber-50/80 text-amber-950'
              }`}
            >
              <div className="space-y-0.5">
                <p className="text-sm font-extrabold">
                  Auswertung Lesen ({currentTest.title}): {readingGrade.earned} von{' '}
                  {readingGrade.total} Punkten ({readingGrade.percent} %)
                </p>
                <p className="text-xs opacity-90">
                  {readingGrade.passed
                    ? 'Bestanden (ab 60 %) – sehr gut vorbereitet!'
                    : 'Noch unter 60 % – schau dir die Erklärungen unten an und versuche es erneut.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetReading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zurücksetzen</span>
              </button>
            </div>
          )}

          {currentTest.readingParts.map((part) => (
            <article
              key={`${currentTest.id}-r-${part.partNumber}`}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
            >
              <div className="space-y-1 border-b border-slate-100 pb-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                  Leseverstehen · {part.title}
                </p>
                <p className="text-xs text-slate-600">{part.instruction}</p>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2.5">
                <h4 className="text-sm font-extrabold text-[#0F2B5B]">{part.textHeading}</h4>
                {part.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="space-y-3">
                {part.questions.map((q) => {
                  const selected = currentAnswers.reading[q.id] ?? '';
                  const detail = readingGrade?.details[q.id];
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-3.5 space-y-2.5 ${
                        detail
                          ? detail.isCorrect
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : 'border-rose-300 bg-rose-50/40'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <p className="text-sm font-bold text-[#0F2B5B]">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold mr-2">
                          {q.number}
                        </span>
                        {q.prompt}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt) => {
                          const isChosen = selected === opt.key;
                          const isRightChoice = detail && opt.key === q.correctKey;
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              data-testid={`prep-q-${q.id}-opt-${opt.key}`}
                              onClick={() => handleSelectReadingOption(q.id, opt.key)}
                              className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                                isRightChoice
                                  ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                                  : isChosen
                                    ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2B5B]/50 hover:bg-white'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {detail && (
                        <div className="flex items-start gap-2 pt-1 text-xs">
                          {detail.isCorrect ? (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-4 w-4 text-rose-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <p className="text-slate-700">
                            <span className="font-bold">
                              {detail.isCorrect
                                ? 'Richtig!'
                                : `Lösung: ${q.correctKey}.`}
                            </span>{' '}
                            {q.explanationDe}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-600">
              Beantwortet:{' '}
              <strong className="text-[#0F2B5B]">
                {Object.keys(currentAnswers.reading).length} /{' '}
                {currentTest.readingParts.reduce((sum, p) => sum + p.questions.length, 0)}
              </strong>{' '}
              Aufgaben
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetReading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Leeren</span>
              </button>
              <button
                type="button"
                data-testid="oesd-b1-prep-eval-lesen-btn"
                onClick={handleEvaluateReading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#162647] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                <span>Lesen auswerten &amp; Lösungen zeigen</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= HÖREN ================= */}
      {activeSkill === 'hoeren' && (
        <div data-testid="oesd-b1-prep-hoeren-view" className="space-y-5">
          {listeningGrade && (
            <div
              data-testid="oesd-b1-prep-hoeren-result"
              className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                listeningGrade.passed
                  ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950'
                  : 'border-amber-300 bg-amber-50/80 text-amber-950'
              }`}
            >
              <div>
                <p className="text-sm font-extrabold">
                  Auswertung Hören ({currentTest.title}): {listeningGrade.earned} von{' '}
                  {listeningGrade.total} Punkten ({listeningGrade.percent} %)
                </p>
                <p className="text-xs opacity-90">
                  {listeningGrade.passed
                    ? 'Starkes Ergebnis! Alle Lösungen und Transkriptionen stehen direkt bereit.'
                    : 'Nutze die aufklappbare Transkription zur Kontrolle und wiederhole die Aufgaben.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetListening}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zurücksetzen</span>
              </button>
            </div>
          )}

          {currentTest.listeningParts.map((part) => {
            const trKey = `${currentTest.id}-l-${part.partNumber}`;
            const isTranscriptOpen = Boolean(openTranscripts[trKey]);
            return (
              <article
                key={trKey}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
              >
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                    Hörverstehen · {part.title}
                  </p>
                  <p className="text-xs text-slate-600">{part.instruction}</p>
                  <p className="text-xs font-semibold text-[#0F2B5B]">
                    Situation: {part.situation}
                  </p>
                </div>

                {/* Expandable Transcript Box */}
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 overflow-hidden">
                  <button
                    type="button"
                    data-testid={`oesd-b1-prep-transcript-toggle-${part.partNumber}`}
                    aria-expanded={isTranscriptOpen}
                    onClick={() =>
                      setOpenTranscripts((prev) => ({
                        ...prev,
                        [trKey]: !prev[trKey],
                      }))
                    }
                    className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-[#9A6F00] hover:bg-amber-100/50 transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isTranscriptOpen
                          ? `Transkription ausblenden (Teil ${part.partNumber})`
                          : `Transkription anzeigen (Teil ${part.partNumber})`}
                      </span>
                    </span>
                    {isTranscriptOpen ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  {isTranscriptOpen && (
                    <div
                      data-testid={`oesd-b1-prep-transcript-body-${part.partNumber}`}
                      className="px-4 pb-4 pt-1 border-t border-amber-200/70 bg-white space-y-2.5"
                    >
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                        {part.transcriptTitle}
                      </p>
                      {part.transcriptLines.map((line, idx) => (
                        <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                          <strong className="text-[#0F2B5B]">{line.speaker}:</strong> {line.text}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {part.questions.map((q) => {
                    const selected = currentAnswers.listening[q.id] ?? '';
                    const detail = listeningGrade?.details[q.id];
                    return (
                      <div
                        key={q.id}
                        className={`rounded-xl border p-3.5 space-y-2.5 ${
                          detail
                            ? detail.isCorrect
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-rose-300 bg-rose-50/40'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <p className="text-sm font-bold text-[#0F2B5B]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold mr-2">
                            {q.number}
                          </span>
                          {q.prompt}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {q.options.map((opt) => {
                            const isChosen = selected === opt.key;
                            const isRightChoice = detail && opt.key === q.correctKey;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => handleSelectListeningOption(q.id, opt.key)}
                                className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                                  isRightChoice
                                    ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                                    : isChosen
                                      ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white'
                                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2B5B]/50 hover:bg-white'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>

                        {detail && (
                          <div className="flex items-start gap-2 pt-1 text-xs">
                            {detail.isCorrect ? (
                              <CheckCircle2
                                className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="h-4 w-4 text-rose-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            )}
                            <p className="text-slate-700">
                              <span className="font-bold">
                                {detail.isCorrect
                                  ? 'Richtig!'
                                  : `Lösung: ${q.correctKey}.`}
                              </span>{' '}
                              {q.explanationDe}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-600">
              Beantwortet:{' '}
              <strong className="text-[#0F2B5B]">
                {Object.keys(currentAnswers.listening).length} /{' '}
                {currentTest.listeningParts.reduce((sum, p) => sum + p.questions.length, 0)}
              </strong>{' '}
              Aufgaben
            </p>
            <button
              type="button"
              data-testid="oesd-b1-prep-eval-hoeren-btn"
              onClick={handleEvaluateListening}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#162647] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Hören auswerten &amp; Lösungen zeigen</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= SCHREIBEN ================= */}
      {activeSkill === 'schreiben' && (
        <div data-testid="oesd-b1-prep-schreiben-view" className="space-y-5">
          {currentTest.writingTasks.map((task) => {
            const taskKey = `${currentTest.id}-w-${task.taskNumber}`;
            const userText = currentAnswers.writing[taskKey] ?? '';
            const words = countGermanWords(userText);
            const showModel = Boolean(openModelAnswers[taskKey]);
            return (
              <article
                key={taskKey}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                      Schreiben · {task.durationHint}
                    </p>
                    <h4 className="text-base font-extrabold text-[#0F2B5B]">{task.title}</h4>
                  </div>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                      words >= task.targetWords
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    Wörter: {words} / Ziel ca. {task.targetWords}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{task.situation}</p>

                <ul className="space-y-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 text-sm text-slate-700">
                  {task.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#9A6F00] font-extrabold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-600">
                    Dein Entwurf (wird lokal im Browser gespeichert):
                  </span>
                  <textarea
                    rows={6}
                    value={userText}
                    onChange={(e) => handleWritingChange(taskKey, e.target.value)}
                    placeholder="Schreibe hier deine Antwort zu allen Inhaltspunkten..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0F2B5B] focus:outline-none focus:ring-2 focus:ring-[#0F2B5B]/15"
                  />
                </label>

                <div className="space-y-3">
                  <button
                    type="button"
                    data-testid={`oesd-b1-prep-model-answer-btn-${task.taskNumber}`}
                    onClick={() =>
                      setOpenModelAnswers((prev) => ({ ...prev, [taskKey]: !prev[taskKey] }))
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0F2B5B]/25 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#0F2B5B] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {showModel ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
                    </span>
                  </button>

                  {showModel && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                        Musterlösung ({task.title})
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                        {task.modelAnswer}
                      </pre>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* ================= SPRECHEN ================= */}
      {activeSkill === 'sprechen' && (
        <div data-testid="oesd-b1-prep-sprechen-view" className="space-y-5">
          {currentTest.speakingParts.map((part) => (
            <article
              key={`${currentTest.id}-s-${part.partNumber}`}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
            >
              <div className="space-y-1 border-b border-slate-100 pb-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                  Sprechen · {part.durationHint}
                </p>
                <h4 className="text-base font-extrabold text-[#0F2B5B]">{part.title}</h4>
                <p className="text-sm text-slate-700">{part.situation}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F2B5B]">
                    Leitpunkte / Aufgabenstellung
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {part.bulletPoints.map((bp, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#9A6F00] font-extrabold">•</span>
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-amber-50/50 border border-amber-200/80 p-4 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#9A6F00]">
                    Hilfreiche Redemittel
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-800">
                    {part.usefulPhrases.map((phrase, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#0F2B5B] font-extrabold">›</span>
                        <span>„{phrase}“</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Musterbeitrag / Beispieldialog
                </p>
                <div className="space-y-2">
                  {part.sampleDialogue.map((line, idx) => (
                    <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                      <strong className="text-[#0F2B5B]">{line.speaker}:</strong> {line.text}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  Mic,
  PenTool,
  RotateCcw,
} from 'lucide-react';
import type {
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterProvider,
  FontSizeScale,
  TextHighlight,
} from '../../types/examCenter';
import { getFormatById, PROVIDER_META } from '../../data/examCenter/formatsCatalog';
import { buildExamSkillDrillItems } from '../../utils/learningProEngine';
import { ExamListeningAudioPlayer } from './ExamListeningAudioPlayer';
import { HighlightableReadingPassage } from './HighlightableReadingPassage';
import { PedagogicalExplanationCard } from './PedagogicalExplanationCard';
import { ExamWritingPanel } from './ExamWritingPanel';
import { ExamSpeakingPanel } from './ExamSpeakingPanel';
import {
  getOesdB2LesenHint,
  providerHasSprachbausteineModule,
} from '../../utils/examProviderModuleRules';

type DrillSkill = 'lesen' | 'sprachbausteine' | 'hoeren' | 'schreiben' | 'sprechen';

interface ExamSkillDrillViewProps {
  allExams: ExamCenterModelExam[];
  selectedLevel: ExamCenterLevel;
  selectedProvider: ExamCenterProvider | 'all';
  fontSizeScale: FontSizeScale;
  onSelectLevel: (level: ExamCenterLevel) => void;
  onSelectProvider: (provider: ExamCenterProvider | 'all') => void;
}

const LEVELS: ExamCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const ExamSkillDrillView: React.FC<ExamSkillDrillViewProps> = ({
  allExams,
  selectedLevel,
  selectedProvider,
  fontSizeScale,
  onSelectLevel,
  onSelectProvider,
}) => {
  const [activeSkill, setActiveSkill] = useState<DrillSkill>('lesen');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [highlights, setHighlights] = useState<TextHighlight[]>([]);
  const [writingDrafts, setWritingDrafts] = useState<Record<string, string>>({});
  const [sessionScore, setSessionScore] = useState<{ correct: number; answered: number }>({
    correct: 0,
    answered: 0,
  });

  const showSprachbausteineSkill =
    selectedProvider === 'all' || providerHasSprachbausteineModule(selectedProvider);
  const effectiveActiveSkill: DrillSkill =
    !showSprachbausteineSkill && activeSkill === 'sprachbausteine'
      ? 'lesen'
      : activeSkill;

  const objectiveSkill =
    effectiveActiveSkill === 'lesen' ||
    effectiveActiveSkill === 'sprachbausteine' ||
    effectiveActiveSkill === 'hoeren'
      ? effectiveActiveSkill
      : null;

  const drillItems = useMemo(
    () =>
      objectiveSkill
        ? buildExamSkillDrillItems(allExams, selectedLevel, selectedProvider, objectiveSkill)
        : [],
    [allExams, selectedLevel, selectedProvider, objectiveSkill]
  );

  const filteredExams = useMemo(
    () =>
      allExams.filter(
        (ex) =>
          ex.level === selectedLevel &&
          (selectedProvider === 'all' || ex.provider === selectedProvider)
      ),
    [allExams, selectedLevel, selectedProvider]
  );

  const writingDrillItems = useMemo(
    () =>
      filteredExams.flatMap((ex) =>
        ex.sections
          .filter((s) => s.skill === 'schreiben')
          .flatMap((s) =>
            (s.writingTasks || []).map((task) => ({
              exam: ex,
              sectionTitle: s.title,
              task,
            }))
          )
      ),
    [filteredExams]
  );

  const speakingDrillItems = useMemo(
    () =>
      filteredExams.flatMap((ex) =>
        ex.sections
          .filter((s) => s.skill === 'sprechen' && Boolean(s.speakingTask))
          .map((s) => ({
            exam: ex,
            sectionTitle: s.title,
            task: s.speakingTask!,
          }))
      ),
    [filteredExams]
  );

  // Also check if Sprachbausteine exists for telc on this level when another provider is filtered
  const telcSprachbausteineCount = useMemo(
    () => buildExamSkillDrillItems(allExams, selectedLevel, 'telc', 'sprachbausteine').length,
    [allExams, selectedLevel]
  );

  const safeIdx = drillItems.length > 0 ? currentIndex % drillItems.length : 0;
  const currentDrill = drillItems[safeIdx];
  const safeWritingIdx =
    writingDrillItems.length > 0 ? currentIndex % writingDrillItems.length : 0;
  const currentWritingDrill = writingDrillItems[safeWritingIdx];
  const safeSpeakingIdx =
    speakingDrillItems.length > 0 ? currentIndex % speakingDrillItems.length : 0;
  const currentSpeakingDrill = speakingDrillItems[safeSpeakingIdx];

  const handleResetQuestionState = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    setSelectedChoice(null);
    setIsChecked(false);
  };

  const handleSwitchSkill = (skill: DrillSkill) => {
    setActiveSkill(skill);
    handleResetQuestionState(0);
  };

  const handleCheckAnswer = () => {
    if (!currentDrill || !selectedChoice || isChecked) return;
    setIsChecked(true);
    const isCorrect =
      selectedChoice.trim().toLowerCase() === currentDrill.question.correctKey.trim().toLowerCase();
    setSessionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      answered: prev.answered + 1,
    }));
  };

  const accuracyPct =
    sessionScore.answered > 0
      ? Math.round((sessionScore.correct / sessionScore.answered) * 100)
      : 0;

  return (
    <div className="space-y-6" data-testid="exam-skill-drill-view">
      {/* Control Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Gezieltes Prüfungsteil-Training · Sofort-Feedback &amp; 10-Punkte-Erklärung
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1426] mt-0.5">
              Einzeltraining nach Prüfungsteil (
              {showSprachbausteineSkill
                ? 'Lesen · Sprachbausteine · Hören · Schreiben · Sprechen'
                : 'Lesen · Hören · Schreiben · Sprechen'}
              )
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Trainiere echte Originalformat-Aufgaben aus allen {allExams.length} GoGermany-Modelltests ohne Zeitdruck — mit Textmarker, deutscher Sprachausgabe, Checklisten, Redemitteln und mehrsprachigen Erklärungen.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-right shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Sitzungs-Trefferquote
            </p>
            <p className="text-lg font-extrabold text-[#0B1426] tabular-nums">
              {sessionScore.correct} / {sessionScore.answered}{' '}
              <span className="text-xs font-bold text-emerald-700">({accuracyPct}%)</span>
            </p>
          </div>
        </div>

        {/* Filter Row: Skill + Level + Provider */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'lesen', label: 'Lesen', icon: BookOpen },
                { id: 'sprachbausteine', label: 'Sprachbausteine', icon: Layers },
                { id: 'hoeren', label: 'Hören', icon: Headphones },
                { id: 'schreiben', label: 'Schreiben', icon: PenTool },
                { id: 'sprechen', label: 'Sprechen', icon: Mic },
              ] as const
            )
              .filter(
                (s) => showSprachbausteineSkill || s.id !== 'sprachbausteine'
              )
              .map((s) => {
                const Icon = s.icon;
                const active = effectiveActiveSkill === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    data-testid={`drill-skill-${s.id}`}
                    onClick={() => handleSwitchSkill(s.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold border transition cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0B1426] text-white border-[#0B1426]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{s.label}</span>
                  </button>
                );
              })}
          </div>

          {selectedProvider !== 'all' &&
            getOesdB2LesenHint(selectedProvider, selectedLevel, effectiveActiveSkill) && (
              <div
                data-testid="drill-oesd-b2-lesen-note"
                className="rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs font-semibold text-[#78350F]"
              >
                {getOesdB2LesenHint(selectedProvider, selectedLevel, effectiveActiveSkill)}
              </div>
            )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  onSelectLevel(lvl);
                  handleResetQuestionState(0);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-extrabold border transition cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'goethe', 'telc', 'oesd'] as const).map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => {
                    onSelectProvider(prov);
                    handleResetQuestionState(0);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold border transition cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedProvider === prov
                      ? 'bg-[#0B1426] text-white border-[#0B1426]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {prov === 'all' ? 'Alle' : PROVIDER_META[prov].shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCHREIBEN Einzeltraining */}
      {activeSkill === 'schreiben' ? (
        currentWritingDrill ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="text-xs text-slate-700">
                <span className="font-extrabold text-[#0B1426] tabular-nums">
                  Schreibaufgabe {safeWritingIdx + 1} von {writingDrillItems.length}
                </span>{' '}
                · {PROVIDER_META[currentWritingDrill.exam.provider].name} ·{' '}
                {currentWritingDrill.exam.title} ·{' '}
                <span className="font-semibold">{currentWritingDrill.sectionTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleResetQuestionState(
                      (safeWritingIdx - 1 + writingDrillItems.length) % writingDrillItems.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Zurück
                </button>
                <button
                  type="button"
                  data-testid="drill-next-btn"
                  onClick={() =>
                    handleResetQuestionState((safeWritingIdx + 1) % writingDrillItems.length)
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Nächste Aufgabe
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <ExamWritingPanel
              task={currentWritingDrill.task}
              level={currentWritingDrill.exam.level}
              provider={currentWritingDrill.exam.provider}
              formatName={
                getFormatById(currentWritingDrill.exam.formatId)?.officialName ||
                currentWritingDrill.exam.title
              }
              mode="training"
              isSubmitted={false}
              fontSizeScale={fontSizeScale}
              value={writingDrafts[currentWritingDrill.task.id] || ''}
              onChange={(txt) =>
                setWritingDrafts((prev) => ({
                  ...prev,
                  [currentWritingDrill.task.id]: txt,
                }))
              }
            />
          </div>
        ) : (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <p className="text-base font-extrabold text-[#0B1426]">
              Für diesen Filter wurden keine Schreibaufgaben gefunden.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectProvider('all');
                handleResetQuestionState(0);
              }}
              className="rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 cursor-pointer"
            >
              Alle 3 Anbieter für {selectedLevel} anzeigen
            </button>
          </section>
        )
      ) : activeSkill === 'sprechen' ? (
        currentSpeakingDrill ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="text-xs text-slate-700">
                <span className="font-extrabold text-[#0B1426] tabular-nums">
                  Sprechprüfung {safeSpeakingIdx + 1} von {speakingDrillItems.length}
                </span>{' '}
                · {PROVIDER_META[currentSpeakingDrill.exam.provider].name} ·{' '}
                {currentSpeakingDrill.exam.title} ·{' '}
                <span className="font-semibold">{currentSpeakingDrill.sectionTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleResetQuestionState(
                      (safeSpeakingIdx - 1 + speakingDrillItems.length) %
                        speakingDrillItems.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Zurück
                </button>
                <button
                  type="button"
                  data-testid="drill-next-btn"
                  onClick={() =>
                    handleResetQuestionState((safeSpeakingIdx + 1) % speakingDrillItems.length)
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Nächste Prüfung
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <ExamSpeakingPanel
              task={currentSpeakingDrill.task}
              level={currentSpeakingDrill.exam.level}
              provider={currentSpeakingDrill.exam.provider}
              formatName={
                getFormatById(currentSpeakingDrill.exam.formatId)?.officialName ||
                currentSpeakingDrill.exam.title
              }
              mode="training"
              isSubmitted={false}
              fontSizeScale={fontSizeScale}
            />
          </div>
        ) : (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <p className="text-base font-extrabold text-[#0B1426]">
              Für diesen Filter wurden keine Sprechaufgaben gefunden.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectProvider('all');
                handleResetQuestionState(0);
              }}
              className="rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 cursor-pointer"
            >
              Alle 3 Anbieter für {selectedLevel} anzeigen
            </button>
          </section>
        )
      ) : drillItems.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-base font-extrabold text-[#0B1426]">
            {activeSkill === 'sprachbausteine'
              ? `Sprachbausteine gibt es offiziell vor allem bei telc B1, B2 und C1 Hochschule.`
              : `Für ${selectedLevel} (${selectedProvider === 'all' ? 'Alle Anbieter' : PROVIDER_META[selectedProvider].name}) sind in diesem Teil aktuell keine Aufgaben gefiltert.`}
          </p>
          <p className="text-xs text-slate-600 max-w-xl mx-auto">
            {activeSkill === 'sprachbausteine'
              ? 'Wechsle mit einem Klick auf telc (B1 / B2 / C1), um echte Grammatik- und Wortschatz-Lückentexte im telc-Originalformat zu trainieren.'
              : 'Wähle „Alle“ Anbieter oder ein anderes Niveau (A1–C2), um sofort weiterzutrainieren.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {activeSkill === 'sprachbausteine' && telcSprachbausteineCount > 0 ? (
              <button
                type="button"
                onClick={() => {
                  onSelectProvider('telc');
                  handleResetQuestionState(0);
                }}
                className="rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 cursor-pointer"
              >
                telc Sprachbausteine für {selectedLevel} öffnen ({telcSprachbausteineCount})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onSelectProvider('telc');
                    onSelectLevel('B1');
                    handleResetQuestionState(0);
                  }}
                  className="rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 cursor-pointer"
                >
                  telc B1 Sprachbausteine starten
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectProvider('all');
                    handleResetQuestionState(0);
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Alle 3 Anbieter anzeigen
                </button>
              </>
            )}
          </div>
        </section>
      ) : (
        currentDrill && (
          <div className="space-y-5">
            {/* Active Drill Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="text-xs text-slate-700">
                <span className="font-extrabold text-[#0B1426]">
                  Aufgabe {safeIdx + 1} von {drillItems.length}
                </span>{' '}
                · {PROVIDER_META[currentDrill.provider].name} · {currentDrill.examTitle} ·{' '}
                <span className="font-semibold">{currentDrill.sectionTitle}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleResetQuestionState((safeIdx - 1 + drillItems.length) % drillItems.length)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Zurück
                </button>
                <button
                  type="button"
                  data-testid="drill-next-btn"
                  onClick={() => handleResetQuestionState((safeIdx + 1) % drillItems.length)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Nächste Aufgabe
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Passage / Listening Audio */}
            {currentDrill.passage && currentDrill.skill === 'hoeren' && (
              <ExamListeningAudioPlayer
                passage={currentDrill.passage}
                mode="training"
                isSubmitted={isChecked}
                fontSizeScale={fontSizeScale}
              />
            )}

            {currentDrill.passage && currentDrill.skill !== 'hoeren' && (
              <HighlightableReadingPassage
                passage={currentDrill.passage}
                highlights={highlights}
                onHighlightsChange={setHighlights}
                fontSizeScale={fontSizeScale}
                evidenceQuotes={
                  isChecked && currentDrill.question.explanation.evidenceQuote
                    ? [
                        {
                          questionNumber: currentDrill.question.number,
                          quote: currentDrill.question.explanation.evidenceQuote,
                        },
                      ]
                    : []
                }
              />
            )}

            {/* Question Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                  Aufgabe #{currentDrill.question.number} · {currentDrill.question.points} Punkte
                </span>
                {isChecked && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedChoice(null);
                      setIsChecked(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0B1426] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Nochmal versuchen
                  </button>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0B1426] leading-snug">
                {currentDrill.question.prompt}
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {currentDrill.question.options.map((opt) => {
                  const isSelected = selectedChoice === opt.key;
                  const isCorrectOpt =
                    opt.key.toLowerCase() === currentDrill.question.correctKey.toLowerCase();

                  let style =
                    'border-slate-200 bg-white text-slate-900 hover:border-[#0B1426] hover:bg-slate-50';
                  if (isChecked) {
                    if (isCorrectOpt) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (isSelected && !isCorrectOpt) {
                      style = 'border-rose-500 bg-rose-50 text-rose-950';
                    } else {
                      style = 'border-slate-200 bg-slate-50 text-slate-500';
                    }
                  } else if (isSelected) {
                    style = 'border-[#0B1426] bg-[#0B1426] text-white';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={isChecked}
                      data-testid={`drill-option-${opt.key}`}
                      onClick={() => setSelectedChoice(opt.key)}
                      className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition flex items-start gap-3 ${
                        isChecked ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span className="font-extrabold uppercase shrink-0">{opt.key})</span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {!isChecked && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    data-testid="drill-check-answer-btn"
                    disabled={!selectedChoice}
                    onClick={handleCheckAnswer}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-red-700 disabled:opacity-40 transition cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Antwort prüfen &amp; 10-Punkte-Erklärung anzeigen</span>
                  </button>
                </div>
              )}

              {isChecked && (
                <PedagogicalExplanationCard
                  question={currentDrill.question}
                  studentAnswerKey={selectedChoice || undefined}
                  fontSizeScale={fontSizeScale}
                />
              )}
            </section>
          </div>
        )
      )}
    </div>
  );
};

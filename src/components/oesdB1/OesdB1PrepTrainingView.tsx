import {
  BookMarked,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe2,
  Info,
  Layers,
  MessageSquareQuote,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  OESD_B1_PREP_DACH_ENTRIES,
  OESD_B1_PREP_DACH_QUIZ,
  OESD_B1_PREP_GRAMMAR_UNITS,
  OESD_B1_PREP_REDEMITTEL,
  OESD_B1_PREP_STRATEGIES,
  OESD_B1_PREP_TRAINING_TRANSCRIPTS,
  OESD_B1_PREP_VOCAB_TOPICS,
  OESD_B1_TRAINING_EXCERPT_NOTICE,
  getAllTrainingQuizItems,
} from '../../data/oesdB1PrepTrainingData';
import type {
  OesdB1PrepGradeResult,
  OesdB1PrepTrainingQuizItem,
  OesdB1TrainingSubTab,
} from '../../types/oesdB1Prep';
import {
  gradePrepQuestionList,
  loadStoredTrainingAnswers,
  saveStoredTrainingAnswers,
} from '../../utils/oesdB1PrepLogic';

const TRAINING_TABS: ReadonlyArray<{
  id: OesdB1TrainingSubTab;
  label: string;
}> = [
  { id: 'strategien', label: 'Prüfungs-Strategien' },
  { id: 'wortschatz', label: 'Wortschatz-Themen' },
  { id: 'grammatik', label: 'Strukturen & Grammatik' },
  { id: 'redemittel', label: 'Redemittel' },
  { id: 'dach', label: 'D/A/CH-Vergleich' },
  { id: 'loesungen', label: 'Lösungen & Transkriptionen' },
];

function renderSubTabIcon(id: OesdB1TrainingSubTab) {
  switch (id) {
    case 'strategien':
      return <Compass className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'wortschatz':
      return <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'grammatik':
      return <Layers className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'redemittel':
      return <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'dach':
      return <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'loesungen':
      return <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

interface OesdB1PrepTrainingViewProps {
  onOpenPrintModal: () => void;
  mode?: 'lernstoff' | 'uebungen' | 'all';
}

const LERNSTOFF_SUBTABS: readonly OesdB1TrainingSubTab[] = [
  'grammatik',
  'wortschatz',
  'redemittel',
  'dach',
];

const UEBUNGEN_SUBTABS: readonly OesdB1TrainingSubTab[] = [
  'strategien',
  'loesungen',
];

export function OesdB1PrepTrainingView({
  onOpenPrintModal,
  mode = 'all',
}: OesdB1PrepTrainingViewProps) {
  const visibleTabs =
    mode === 'lernstoff'
      ? TRAINING_TABS.filter((t) => LERNSTOFF_SUBTABS.includes(t.id))
      : mode === 'uebungen'
        ? TRAINING_TABS.filter((t) => UEBUNGEN_SUBTABS.includes(t.id))
        : TRAINING_TABS;

  const defaultSubTab: OesdB1TrainingSubTab =
    mode === 'lernstoff' ? 'grammatik' : 'strategien';

  const [subTab, setSubTab] = useState<OesdB1TrainingSubTab>(defaultSubTab);
  const [answers, setAnswers] = useState<Record<string, string>>(() =>
    loadStoredTrainingAnswers()
  );
  const [checkedSections, setCheckedSections] = useState<
    Partial<Record<'wortschatz' | 'grammatik' | 'dach', OesdB1PrepGradeResult>>
  >({});

  useEffect(() => {
    const allowed = visibleTabs.map((t) => t.id);
    if (!allowed.includes(subTab)) {
      setSubTab(defaultSubTab);
    }
  }, [mode, defaultSubTab, subTab, visibleTabs]);

  useEffect(() => {
    saveStoredTrainingAnswers(answers);
  }, [answers]);

  const handleSelectOption = (questionId: string, optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
  };

  const handleCheckSection = (
    sectionKey: 'wortschatz' | 'grammatik' | 'dach',
    items: ReadonlyArray<OesdB1PrepTrainingQuizItem>
  ) => {
    setCheckedSections((prev) => ({
      ...prev,
      [sectionKey]: gradePrepQuestionList(items, answers),
    }));
  };

  const handleResetSection = (
    sectionKey: 'wortschatz' | 'grammatik' | 'dach',
    items: ReadonlyArray<OesdB1PrepTrainingQuizItem>
  ) => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const item of items) {
        delete next[item.id];
      }
      return next;
    });
    setCheckedSections((prev) => {
      const next = { ...prev };
      delete next[sectionKey];
      return next;
    });
  };

  const allVocabItems = OESD_B1_PREP_VOCAB_TOPICS.flatMap((t) => t.exercises);
  const allGrammarItems = OESD_B1_PREP_GRAMMAR_UNITS.flatMap((u) => u.exercises);
  const allQuizItems = getAllTrainingQuizItems();

  const renderQuizCard = (
    q: OesdB1PrepTrainingQuizItem,
    grade: OesdB1PrepGradeResult | undefined
  ) => {
    const selected = answers[q.id] ?? '';
    const detail = grade?.details[q.id];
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
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-bold text-[#0F2B5B]">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2B5B] text-white text-xs font-extrabold mr-2">
              {q.number}
            </span>
            {q.prompt}
          </p>
          <span className="shrink-0 text-[11px] font-bold text-slate-500">{q.topicTag}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {q.options.map((opt) => {
            const isChosen = selected === opt.key;
            const isRightChoice = detail && opt.key === q.correctKey;
            return (
              <button
                key={opt.key}
                type="button"
                data-testid={`training-q-${q.id}-opt-${opt.key}`}
                onClick={() => handleSelectOption(q.id, opt.key)}
                className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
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
              <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-slate-700">
              <span className="font-bold">
                {detail.isCorrect ? 'Richtig!' : `Lösung: ${q.correctKey}.`}
              </span>{' '}
              {q.explanationDe}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div data-testid="oesd-b1-prep-training-panel" className="space-y-5">
      {/* Subtle Auszug / Teilbestand bar + Print button */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div className="flex items-start sm:items-center gap-2.5 text-xs text-slate-600">
          <Info className="h-4 w-4 text-[#0F2B5B] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span data-testid="oesd-b1-training-excerpt-badge">
            <strong className="text-[#0F2B5B]">Auszug / Teilbestand:</strong>{' '}
            {OESD_B1_TRAINING_EXCERPT_NOTICE.replace(/^Auszug \/ Teilbestand:\s*/i, '')}
          </span>
        </div>

        <button
          type="button"
          data-testid="oesd-b1-prep-print-training-btn"
          onClick={onOpenPrintModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] hover:bg-[#EAB308] text-[#0F2B5B] px-3.5 py-2 text-xs font-extrabold shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {mode === 'lernstoff'
              ? 'Lernstoff & Regeln drucken (SW)'
              : 'Trainings- & Lösungsblatt (SW)'}
          </span>
        </button>
      </div>

      {/* Sub-Tabs */}
      <div
        role="tablist"
        aria-label={
          mode === 'lernstoff'
            ? 'B1 Lernstoff Bereiche'
            : mode === 'uebungen'
              ? 'B1 Teil-Training & Transkriptionen'
              : 'Training & Grammatik Bereiche'
        }
        className="flex flex-wrap gap-2"
      >
        {visibleTabs.map((tab) => {
          const active = tab.id === subTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`oesd-b1-training-tab-${tab.id}`}
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                active
                  ? 'border-[#0F2B5B] bg-[#0F2B5B] text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2B5B]/50'
              }`}
            >
              {renderSubTabIcon(tab.id)}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================= 1. PRÜFUNGS-STRATEGIEN ================= */}
      {subTab === 'strategien' && (
        <div
          data-testid="oesd-b1-training-strategien"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {OESD_B1_PREP_STRATEGIES.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 className="text-sm font-extrabold text-[#0F2B5B]">{item.skillLabel}</h4>
                <span className="text-[11px] font-bold text-[#9A6F00]">{item.duration}</span>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Erfolgs-Strategien
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {item.coreTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-extrabold">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-amber-50/60 border border-amber-200/70 p-3 space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                  Typische Stolperfallen vermeiden
                </p>
                <ul className="space-y-1 text-xs text-slate-700">
                  {item.commonPitfalls.map((pitfall, idx) => (
                    <li key={idx}>• {pitfall}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ================= 2. WORTSCHATZ-THEMEN ================= */}
      {subTab === 'wortschatz' && (
        <div data-testid="oesd-b1-training-wortschatz" className="space-y-5">
          {checkedSections.wortschatz && (
            <div
              data-testid="oesd-b1-training-wortschatz-result"
              className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-4 flex flex-wrap items-center justify-between gap-2 text-emerald-950"
            >
              <p className="text-sm font-extrabold">
                Selbstkontrolle Wortschatz: {checkedSections.wortschatz.earned} /{' '}
                {checkedSections.wortschatz.total} richtig ({checkedSections.wortschatz.percent} %)
              </p>
              <button
                type="button"
                onClick={() => handleResetSection('wortschatz', allVocabItems)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neu starten</span>
              </button>
            </div>
          )}

          {OESD_B1_PREP_VOCAB_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-base font-extrabold text-[#0F2B5B]">{topic.title}</h4>
                  <p className="text-xs font-semibold text-[#9A6F00]" dir="rtl">
                    {topic.titleAr}
                  </p>
                </div>
                {topic.isExcerpt && (
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    Auszug / Teilbestand
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topic.keyWords.map((kw, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-3 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#0F2B5B]">{kw.de}</span>
                      <span className="text-xs font-bold text-[#9A6F00]" dir="rtl">
                        {kw.ar}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 italic">{kw.example}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-1">
                {topic.exercises.map((q) => renderQuizCard(q, checkedSections.wortschatz))}
              </div>
            </article>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              data-testid="oesd-b1-training-check-wortschatz-btn"
              onClick={() => handleCheckSection('wortschatz', allVocabItems)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#162647] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Wortschatz-Übungen prüfen</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= 3. STRUKTUREN & GRAMMATIK ================= */}
      {subTab === 'grammatik' && (
        <div data-testid="oesd-b1-training-grammatik" className="space-y-5">
          {checkedSections.grammatik && (
            <div
              data-testid="oesd-b1-training-grammatik-result"
              className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-4 flex flex-wrap items-center justify-between gap-2 text-emerald-950"
            >
              <p className="text-sm font-extrabold">
                Selbstkontrolle Grammatik: {checkedSections.grammatik.earned} /{' '}
                {checkedSections.grammatik.total} richtig ({checkedSections.grammatik.percent} %)
              </p>
              <button
                type="button"
                onClick={() => handleResetSection('grammatik', allGrammarItems)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neu starten</span>
              </button>
            </div>
          )}

          {OESD_B1_PREP_GRAMMAR_UNITS.map((unit) => (
            <article
              key={unit.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h4 className="text-base font-extrabold text-[#0F2B5B]">{unit.title}</h4>
                {unit.isExcerpt && (
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    Auszug / Teilbestand
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{unit.ruleSummaryDe}</p>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                  Mustersätze
                </p>
                {unit.examples.map((ex, idx) => (
                  <p key={idx} className="text-sm text-[#0F2B5B] font-medium">
                    • {ex}
                  </p>
                ))}
              </div>

              <div className="space-y-3">
                {unit.exercises.map((q) => renderQuizCard(q, checkedSections.grammatik))}
              </div>
            </article>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              data-testid="oesd-b1-training-check-grammatik-btn"
              onClick={() => handleCheckSection('grammatik', allGrammarItems)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#162647] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Grammatik-Übungen prüfen</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= 4. REDEMITTEL ================= */}
      {subTab === 'redemittel' && (
        <div
          data-testid="oesd-b1-training-redemittel"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {OESD_B1_PREP_REDEMITTEL.map((group) => (
            <article
              key={group.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-2xs"
            >
              <div className="border-b border-slate-100 pb-2.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A6F00]">
                  {group.category === 'schreiben' ? 'Schriftlicher Ausdruck' : 'Mündlicher Ausdruck'}
                </p>
                <h4 className="text-sm font-extrabold text-[#0F2B5B]">{group.title}</h4>
                <p className="text-xs text-slate-500">{group.subtitle}</p>
              </div>

              <div className="space-y-2.5">
                {group.phrases.map((ph, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-3 space-y-1"
                  >
                    <p className="text-sm font-bold text-[#0F2B5B]">„{ph.de}“</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500">{ph.usageHint}</span>
                      <span className="font-semibold text-[#9A6F00]" dir="rtl">
                        {ph.ar}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ================= 5. D/A/CH-VERGLEICH ================= */}
      {subTab === 'dach' && (
        <div data-testid="oesd-b1-training-dach" className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
            <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-base font-extrabold text-[#0F2B5B]">
                  D/A/CH-Wortschatzvergleich (Deutschland · Österreich · Schweiz)
                </h4>
                <p className="text-xs text-slate-600">
                  Wichtige regionale Varianten für Hör- und Lesetexte im Goethe-/ÖSD-Zertifikat B1
                </p>
              </div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                Auszug / Teilbestand
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-[#0F2B5B]">
                    <th className="px-4 py-2.5 font-extrabold">Bereich</th>
                    <th className="px-4 py-2.5 font-extrabold">Deutschland (D)</th>
                    <th className="px-4 py-2.5 font-extrabold">Österreich (A)</th>
                    <th className="px-4 py-2.5 font-extrabold">Schweiz (CH)</th>
                    <th className="px-4 py-2.5 font-extrabold text-right">Bedeutung (AR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {OESD_B1_PREP_DACH_ENTRIES.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2.5 font-bold text-slate-600">{row.topic}</td>
                      <td className="px-4 py-2.5 font-semibold text-slate-800">{row.de}</td>
                      <td className="px-4 py-2.5 font-bold text-[#0F2B5B]">{row.at}</td>
                      <td className="px-4 py-2.5 font-semibold text-slate-800">{row.ch}</td>
                      <td className="px-4 py-2.5 font-semibold text-[#9A6F00] text-right" dir="rtl">
                        {row.meaningAr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-extrabold text-[#0F2B5B]">
                Interaktiver D/A/CH-Kurztest
              </h4>
              {checkedSections.dach && (
                <span
                  data-testid="oesd-b1-training-dach-result"
                  className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-extrabold text-emerald-800"
                >
                  Ergebnis: {checkedSections.dach.earned}/{checkedSections.dach.total} (
                  {checkedSections.dach.percent} %)
                </span>
              )}
            </div>

            <div className="space-y-3">
              {OESD_B1_PREP_DACH_QUIZ.map((q) => renderQuizCard(q, checkedSections.dach))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleResetSection('dach', OESD_B1_PREP_DACH_QUIZ)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Leeren</span>
              </button>
              <button
                type="button"
                data-testid="oesd-b1-training-check-dach-btn"
                onClick={() => handleCheckSection('dach', OESD_B1_PREP_DACH_QUIZ)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] hover:bg-[#162647] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                <span>D/A/CH-Test auswerten</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 6. LÖSUNGEN & TRANSKRIPTIONEN ================= */}
      {subTab === 'loesungen' && (
        <div data-testid="oesd-b1-training-loesungen" className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-base font-extrabold text-[#0F2B5B]">
                  Lösungsschlüssel · Training &amp; Grammatik
                </h4>
                <p className="text-xs text-slate-500">
                  Alle Antworten der Selbstkontrollen (Wortschatz, Grammatik &amp; D/A/CH)
                </p>
              </div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                Auszug / Teilbestand
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {allQuizItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-3 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#0F2B5B]">
                      {item.topicTag} · Nr. {item.number}
                    </span>
                    <span className="rounded bg-emerald-100 text-emerald-900 px-2 py-0.5 font-extrabold">
                      Lösung: {item.correctKey}
                    </span>
                  </div>
                  <p className="text-slate-600">{item.explanationDe}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
            <h4 className="text-base font-extrabold text-[#0F2B5B]">
              Hör-Transkriptionen (Training &amp; D/A/CH)
            </h4>
            <div className="space-y-4">
              {OESD_B1_PREP_TRAINING_TRANSCRIPTS.map((tr) => (
                <div
                  key={tr.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-sm font-extrabold text-[#0F2B5B]">{tr.title}</h5>
                    {tr.isExcerpt && (
                      <span className="text-[11px] font-bold text-slate-500">
                        Auszug / Teilbestand
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{tr.context}</p>
                  <div className="space-y-1.5 pt-1">
                    {tr.lines.map((line, idx) => (
                      <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                        <strong className="text-[#0F2B5B]">{line.speaker}:</strong> {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

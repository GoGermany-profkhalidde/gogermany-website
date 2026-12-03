import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  Globe2,
  Headphones,
  Loader2,
  MessageSquare,
  PenLine,
  Printer,
  SlidersHorizontal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { DozentenExamPaper, ExamGenerationProgress } from '../../types/dozentenExam';
import { extractExamAnswerKey } from '../../utils/dozentenExamLogic';
import { printDozentenExamA4 } from '../../utils/dozentenExamStorage';
import { DozentenArchivePublishModal } from './DozentenArchivePublishModal';
import { DozentenExamAudioPlayer } from './DozentenExamAudioPlayer';

interface DozentenExamViewerProps {
  exam: DozentenExamPaper;
  isAdmin?: boolean;
  saveStatusMessage?: string | null;
  generationProgress?: ExamGenerationProgress | null;
}

type ExamViewTab = 'lesen' | 'sprachbausteine' | 'hoeren' | 'schreiben-sprechen' | 'loesungen';

function renderGapText(text: string) {
  const parts = text.split(/(\[\d{2}\])/g);
  return parts.map((segment, idx) => {
    const match = segment.match(/^\[(\d{2})\]$/);
    if (match) {
      return (
        <span
          key={idx}
          className="mx-1 inline-flex items-baseline gap-1 rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs font-extrabold text-[#0F1B33] tabular-nums"
        >
          <span>{match[1]}</span>
          <span className="inline-block w-14 border-b border-slate-500" aria-hidden="true" />
        </span>
      );
    }
    return <span key={idx}>{segment}</span>;
  });
}

export function DozentenExamViewer({
  exam,
  isAdmin = true,
  saveStatusMessage,
  generationProgress,
}: DozentenExamViewerProps) {
  const [activeTab, setActiveTab] = useState<ExamViewTab>('lesen');
  const [showSolutionsInline, setShowSolutionsInline] = useState(false);
  const [showTranscripts, setShowTranscripts] = useState(true);
  const [showModelAnswers, setShowModelAnswers] = useState(true);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [archivePublishMessage, setArchivePublishMessage] = useState<string | null>(null);

  const isPart2Loading = Boolean(generationProgress && !exam.loadedParts?.part2);
  const isPart3Loading = Boolean(generationProgress && !exam.loadedParts?.part3);

  const answerKeys = useMemo(() => extractExamAnswerKey(exam), [exam]);

  const readingKeys = useMemo(
    () => answerKeys.filter((k) => k.section === 'Leseverstehen'),
    [answerKeys]
  );
  const sprachKeys = useMemo(
    () => answerKeys.filter((k) => k.section === 'Sprachbausteine'),
    [answerKeys]
  );
  const listeningKeys = useMemo(
    () => answerKeys.filter((k) => k.section === 'Hörverstehen'),
    [answerKeys]
  );

  return (
    <div data-testid="dozenten-exam-viewer" className="space-y-4">
      {/* OFFICIAL GOGERMANY EXAM HEADER & A4 PRINT ACTIONS */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-4 w-6 overflow-hidden rounded-[2px] border border-slate-300 shrink-0"
                aria-hidden="true"
              >
                <span className="flex h-full w-full flex-col">
                  <span className="h-1/3 bg-[#111827]" />
                  <span className="h-1/3 bg-[#DC2626]" />
                  <span className="h-1/3 bg-[#FBBF24]" />
                </span>
              </span>
              <span className="text-xs font-bold text-[#C81E1E]">
                {exam.spec.examFullName} · GoGermany A4-Prüfungsheft
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F1B33]">
              {exam.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 tabular-nums">
              <span>Niveau {exam.level}</span>
              <span aria-hidden="true">·</span>
              <span>Gesamtzeit ca. {exam.spec.totalMinutes} Min.</span>
              <span aria-hidden="true">·</span>
              <span>
                {exam.spec.totalPoints} Punkte (Bestanden ab {exam.spec.passingPoints} Pkt.)
              </span>
              <span aria-hidden="true">·</span>
              <span>60 Aufgaben + Schreiben &amp; Sprechen</span>
            </div>
          </div>

          {/* TWO OFFICIAL A4 PRINT BUTTONS */}
          <div className="print:hidden flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="exam-print-student-btn"
              onClick={() => printDozentenExamA4(exam, 'student')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#192B4D] whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prüfungsheft für Schüler drucken</span>
            </button>
            <button
              type="button"
              data-testid="exam-print-teacher-btn"
              onClick={() => printDozentenExamA4(exam, 'teacher')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#A81818] whitespace-nowrap cursor-pointer"
            >
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dozenten- &amp; Prüferheft drucken</span>
            </button>
            {isAdmin && (
              <button
                type="button"
                data-testid="exam-publish-archive-btn"
                onClick={() => setPublishModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-[#0F1B33] transition-colors hover:bg-amber-100 whitespace-nowrap cursor-pointer"
              >
                <Globe2 className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                <span>Für Schüler in B1/B2-Archiv veröffentlichen</span>
              </button>
            )}
          </div>
        </div>

        {archivePublishMessage && (
          <div
            data-testid="exam-publish-archive-notice"
            className="print:hidden flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{archivePublishMessage}</span>
            </span>
            <button
              type="button"
              onClick={() => setArchivePublishMessage(null)}
              className="text-[11px] font-extrabold underline cursor-pointer"
            >
              OK
            </button>
          </div>
        )}

        {generationProgress && (
          <div
            data-testid="exam-viewer-progress-banner"
            className="print:hidden rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 space-y-1.5"
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#0F1B33]">
              <span className="inline-flex items-center gap-1.5">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C81E1E]" aria-hidden="true" />
                <span>{generationProgress.label}</span>
              </span>
              <span className="tabular-nums text-[#C81E1E]">
                Schritt {generationProgress.currentStep}/3 · {generationProgress.percent}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#C81E1E] transition-all duration-500"
                style={{ width: `${generationProgress.percent}%` }}
              />
            </div>
            {generationProgress.retryNote && (
              <div className="text-[11px] font-semibold text-amber-800">
                {generationProgress.retryNote}
              </div>
            )}
          </div>
        )}

        {saveStatusMessage && !generationProgress && (
          <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{saveStatusMessage}</span>
          </div>
        )}

        {exam.notice && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
            {exam.notice}
          </div>
        )}

        {/* 5 EXAM SECTION TABS */}
        <div
          role="tablist"
          aria-label="Prüfungsteile"
          className="print:hidden flex flex-wrap items-center gap-1 border-t border-slate-100 pt-3"
        >
          {(
            [
              { id: 'lesen', label: '1. Lesen', icon: BookOpen, pending: false },
              {
                id: 'sprachbausteine',
                label: `2. ${exam.sprachbausteine.sectionTitle}`,
                icon: SlidersHorizontal,
                pending: isPart2Loading,
              },
              {
                id: 'hoeren',
                label: '3. Hören & Transkript',
                icon: Headphones,
                pending: isPart2Loading,
              },
              {
                id: 'schreiben-sprechen',
                label: '4. Schreiben & Sprechen',
                icon: PenLine,
                pending: isPart3Loading,
              },
              {
                id: 'loesungen',
                label: '5. Antwortbogen & Lösungen',
                icon: FileCheck2,
                pending: isPart2Loading || isPart3Loading,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`exam-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F1B33] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.pending ? (
                  <Loader2 className="h-3 w-3 shrink-0 animate-spin text-[#C81E1E]" aria-hidden="true" />
                ) : (
                  <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: 1. LESEN ==================== */}
      {activeTab === 'lesen' && (
        <div data-testid="exam-panel-lesen" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="font-extrabold text-[#0F1B33]">
              1. Leseverstehen · {exam.leseverstehen.timeMinutes} Min. ·{' '}
              {exam.leseverstehen.points} Punkte (Aufgaben 01–20)
            </div>
            <button
              type="button"
              onClick={() => setShowSolutionsInline((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {showSolutionsInline ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showSolutionsInline ? 'Lösungen verbergen' : 'Lösungen einblenden'}</span>
            </button>
          </div>

          {/* Teil 1: Globalverstehen */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.leseverstehen.teil1.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.leseverstehen.teil1.points} Punkte · Aufgaben 01–05
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.leseverstehen.teil1.instruction}</p>

            {/* 10 Überschriften a–j */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="text-xs font-extrabold text-[#0F1B33]">Überschriften (a – j)</div>
              <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
                {exam.leseverstehen.teil1.headlines.map((h) => (
                  <div key={h.key} className="flex items-baseline gap-2 text-xs text-slate-800">
                    <span className="font-extrabold text-[#0F1B33] w-5 shrink-0">{h.key})</span>
                    <span>{h.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Texte 1–5 */}
            <div className="space-y-3">
              {exam.leseverstehen.teil1.texts.map((t) => (
                <article
                  key={t.number}
                  className="rounded-lg border border-slate-200 p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#0F1B33]">
                    <span>Text {String(t.number).padStart(2, '0')}</span>
                    {showSolutionsInline && (
                      <span className="font-bold text-emerald-700">
                        Lösung: {t.correctHeadline})
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">{t.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Teil 2: Detailverstehen */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.leseverstehen.teil2.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.leseverstehen.teil2.points} Punkte · Aufgaben 06–10
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.leseverstehen.teil2.instruction}</p>

            <article className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <div>
                <h4 className="text-base font-extrabold text-[#0F1B33]">
                  {exam.leseverstehen.teil2.articleTitle}
                </h4>
                {exam.leseverstehen.teil2.articleSubtitle && (
                  <p className="text-xs font-medium italic text-slate-600 mt-0.5">
                    {exam.leseverstehen.teil2.articleSubtitle}
                  </p>
                )}
              </div>
              <div className="space-y-2.5 text-sm leading-relaxed text-slate-800">
                {exam.leseverstehen.teil2.articleParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              {exam.leseverstehen.teil2.articleSource && (
                <div className="text-right text-[11px] text-slate-500">
                  Quelle: {exam.leseverstehen.teil2.articleSource}
                </div>
              )}
            </article>

            <div className="space-y-3">
              {exam.leseverstehen.teil2.questions.map((q) => (
                <div key={q.number} className="rounded-lg border border-slate-200 p-3.5 space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-sm font-bold text-[#0F1B33]">
                    <span>
                      {String(q.number).padStart(2, '0')}. {q.question}
                    </span>
                    {showSolutionsInline && (
                      <span className="text-xs font-extrabold text-emerald-700 shrink-0">
                        Lösung: {q.correctKey})
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 pl-2 text-xs sm:text-sm text-slate-700">
                    {(['a', 'b', 'c'] as const).map((k) => (
                      <div
                        key={k}
                        className={
                          showSolutionsInline && q.correctKey === k
                            ? 'font-bold text-emerald-800'
                            : ''
                        }
                      >
                        <span className="font-bold">{k})</span> {q.options[k]}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Teil 3: Selektives Verstehen */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.leseverstehen.teil3.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.leseverstehen.teil3.points} Punkte · Aufgaben 11–20
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.leseverstehen.teil3.instruction}</p>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="text-xs font-extrabold text-[#0F1B33] mb-1">
                Situationen (11 – 20) · „x“ = keine passende Anzeige
              </div>
              {exam.leseverstehen.teil3.situations.map((s) => (
                <div
                  key={s.number}
                  className="flex items-baseline justify-between gap-3 text-xs sm:text-sm text-slate-800 py-0.5"
                >
                  <div>
                    <span className="font-extrabold text-[#0F1B33] tabular-nums mr-1.5">
                      {s.number}.
                    </span>
                    <span>{s.text}</span>
                  </div>
                  {showSolutionsInline && (
                    <span className="shrink-0 text-xs font-extrabold text-emerald-700">
                      → {s.correctAd}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
              {exam.leseverstehen.teil3.ads.map((ad) => (
                <article
                  key={ad.key}
                  className="rounded-lg border border-slate-200 bg-white p-3 space-y-1"
                >
                  <div className="text-xs font-extrabold text-[#0F1B33]">
                    {ad.key.toUpperCase()}) {ad.title}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700">{ad.text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: 2. SPRACHBAUSTEINE ==================== */}
      {activeTab === 'sprachbausteine' && (
        <div data-testid="exam-panel-sprachbausteine" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="font-extrabold text-[#0F1B33]">
              2. {exam.sprachbausteine.sectionTitle} · {exam.sprachbausteine.timeMinutes} Min. ·{' '}
              {exam.sprachbausteine.points} Punkte (Aufgaben 21–40)
            </div>
            <button
              type="button"
              onClick={() => setShowSolutionsInline((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {showSolutionsInline ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showSolutionsInline ? 'Lösungen verbergen' : 'Lösungen einblenden'}</span>
            </button>
          </div>

          {/* Teil 1: Grammatik im Kontext */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.sprachbausteine.teil1.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.sprachbausteine.teil1.points} Punkte · Aufgaben 21–30
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.sprachbausteine.teil1.instruction}</p>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2">
              <div className="text-sm font-extrabold text-[#0F1B33]">
                {exam.sprachbausteine.teil1.textTitle}
              </div>
              <div className="whitespace-pre-line text-sm leading-loose text-slate-800">
                {renderGapText(exam.sprachbausteine.teil1.textWithGaps)}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {exam.sprachbausteine.teil1.items.map((item) => (
                <div
                  key={item.number}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="space-x-2 text-slate-800">
                    <strong className="text-[#0F1B33] tabular-nums">{item.number}.</strong>
                    <span className={showSolutionsInline && item.correctKey === 'a' ? 'font-extrabold text-emerald-700' : ''}>
                      a) {item.options.a}
                    </span>
                    <span className={showSolutionsInline && item.correctKey === 'b' ? 'font-extrabold text-emerald-700' : ''}>
                      b) {item.options.b}
                    </span>
                    <span className={showSolutionsInline && item.correctKey === 'c' ? 'font-extrabold text-emerald-700' : ''}>
                      c) {item.options.c}
                    </span>
                  </div>
                  {showSolutionsInline && (
                    <span className="font-extrabold text-emerald-700">{item.correctKey})</span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Teil 2: Wortschatz im Kontext */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.sprachbausteine.teil2.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.sprachbausteine.teil2.points} Punkte · Aufgaben 31–40
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.sprachbausteine.teil2.instruction}</p>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2">
              <div className="text-sm font-extrabold text-[#0F1B33]">
                {exam.sprachbausteine.teil2.textTitle}
              </div>
              <div className="whitespace-pre-line text-sm leading-loose text-slate-800">
                {renderGapText(exam.sprachbausteine.teil2.textWithGaps)}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="mb-2 text-xs font-extrabold text-[#0F1B33]">
                Wortkasten (a – o · 15 Wörter, 5 bleiben übrig)
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 text-xs">
                {exam.sprachbausteine.teil2.wordBank.map((wb) => (
                  <div
                    key={wb.key}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-800"
                  >
                    <strong className="text-[#0F1B33] mr-1">{wb.key})</strong>
                    {wb.word}
                  </div>
                ))}
              </div>
            </div>

            {showSolutionsInline && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <strong className="mr-2">Lösungen Teil 2 (31–40):</strong>
                <span className="tabular-nums">
                  {exam.sprachbausteine.teil2.items
                    .map((it) => {
                      const matchedWord = exam.sprachbausteine.teil2.wordBank.find(
                        (w) => w.key === it.correctKey
                      )?.word;
                      return `${it.number}: ${it.correctKey}${matchedWord ? ` (${matchedWord})` : ''}`;
                    })
                    .join(' · ')}
                </span>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== TAB 3: 3. HÖREN & TRANSKRIPT ==================== */}
      {activeTab === 'hoeren' && (
        <div data-testid="exam-panel-hoeren" className="space-y-5">
          <DozentenExamAudioPlayer exam={exam} />

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="font-extrabold text-[#0F1B33]">
              3. Hörverstehen · {exam.hoerverstehen.timeMinutes} Min. ·{' '}
              {exam.hoerverstehen.points} Punkte (Aufgaben 41–60)
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTranscripts((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {showTranscripts ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showTranscripts ? 'Transkript ausblenden' : 'Prüfer-Transkript zeigen'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowSolutionsInline((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <span>{showSolutionsInline ? 'R/F Lösungen aus' : 'R/F Lösungen zeigen'}</span>
              </button>
            </div>
          </div>

          {/* Hörverstehen Teil 1 */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.hoerverstehen.teil1.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.hoerverstehen.teil1.points} Punkte · Aufgaben 41–45
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.hoerverstehen.teil1.instruction}</p>

            <div className="space-y-3">
              {exam.hoerverstehen.teil1.items.map((item) => (
                <div key={item.number} className="rounded-lg border border-slate-200 p-3.5 space-y-2">
                  <div className="flex items-baseline justify-between gap-3 text-sm font-bold text-[#0F1B33]">
                    <span>
                      {item.number}. {item.statement}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums">
                      {showSolutionsInline ? (
                        <strong className={item.isTrue ? 'text-emerald-700' : 'text-rose-700'}>
                          {item.isTrue ? 'Richtig (R)' : 'Falsch (F)'}
                        </strong>
                      ) : (
                        <span className="text-slate-400">[ R ] / [ F ]</span>
                      )}
                    </span>
                  </div>
                  {showTranscripts && (
                    <div className="rounded-md bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700">
                      <strong className="text-[#0F1B33]">{item.label} (Transkript): </strong>
                      {item.transcript}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Hörverstehen Teil 2 */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.hoerverstehen.teil2.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.hoerverstehen.teil2.points} Punkte · Aufgaben 46–55
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.hoerverstehen.teil2.instruction}</p>

            {showTranscripts && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="text-xs font-extrabold text-[#0F1B33]">
                  Prüfer-Transkript · {exam.hoerverstehen.teil2.interviewTitle}
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                  {exam.hoerverstehen.teil2.dialogue.map((line, idx) => (
                    <p key={idx}>
                      <strong className="text-[#0F1B33]">{line.speaker}:</strong> {line.text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
              {exam.hoerverstehen.teil2.statements.map((st) => (
                <div
                  key={st.number}
                  className="flex items-baseline justify-between gap-3 px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="text-slate-800">
                    <strong className="text-[#0F1B33] tabular-nums mr-1.5">{st.number}.</strong>
                    {st.statement}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums">
                    {showSolutionsInline ? (
                      <strong className={st.isTrue ? 'text-emerald-700' : 'text-rose-700'}>
                        {st.isTrue ? 'R' : 'F'}
                      </strong>
                    ) : (
                      <span className="text-slate-400">R / F</span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Hörverstehen Teil 3 */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                {exam.hoerverstehen.teil3.title}
              </h3>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.hoerverstehen.teil3.points} Punkte · Aufgaben 56–60
              </span>
            </div>
            <p className="text-xs italic text-slate-600">{exam.hoerverstehen.teil3.instruction}</p>

            <div className="space-y-3">
              {exam.hoerverstehen.teil3.items.map((item) => (
                <div key={item.number} className="rounded-lg border border-slate-200 p-3.5 space-y-2">
                  <div className="flex items-baseline justify-between gap-3 text-sm font-bold text-[#0F1B33]">
                    <span>
                      {item.number}. {item.statement}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums">
                      {showSolutionsInline ? (
                        <strong className={item.isTrue ? 'text-emerald-700' : 'text-rose-700'}>
                          {item.isTrue ? 'Richtig (R)' : 'Falsch (F)'}
                        </strong>
                      ) : (
                        <span className="text-slate-400">[ R ] / [ F ]</span>
                      )}
                    </span>
                  </div>
                  {showTranscripts && (
                    <div className="rounded-md bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700">
                      <strong className="text-[#0F1B33]">{item.label} (Transkript): </strong>
                      {item.transcript}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 4: 4. SCHREIBEN & SPRECHEN ==================== */}
      {activeTab === 'schreiben-sprechen' && (
        <div data-testid="exam-panel-schreiben-sprechen" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
            <div className="font-extrabold text-[#0F1B33]">
              4. Schriftlicher Ausdruck ({exam.schreiben.timeMinutes} Min. · {exam.schreiben.points}{' '}
              Pkt.) &amp; 5. Mündliche Prüfung ({exam.sprechen.timeMinutes} Min. ·{' '}
              {exam.sprechen.points} Pkt.)
            </div>
            <button
              type="button"
              onClick={() => setShowModelAnswers((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {showModelAnswers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>
                {showModelAnswers ? 'Musterlösungen verbergen' : 'Musterlösungen einblenden'}
              </span>
            </button>
          </div>

          {/* 4. SCHREIBEN */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="text-base font-extrabold text-[#0F1B33]">{exam.schreiben.title}</h3>
                <p className="text-xs text-slate-500">
                  {exam.schreiben.taskType} · Mindestwortzahl: ca. {exam.schreiben.minWords} Wörter
                </p>
              </div>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.schreiben.timeMinutes} Min. · {exam.schreiben.points} Punkte
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3 text-sm text-slate-800">
              <p className="font-semibold text-[#0F1B33]">{exam.schreiben.situation}</p>
              <p className="text-slate-700 leading-relaxed">{exam.schreiben.promptText}</p>
              <div>
                <div className="text-xs font-extrabold text-[#0F1B33] mb-1.5">
                  Gehen Sie auf alle vier Inhaltspunkte ein:
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
                  {exam.schreiben.contentPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs italic text-slate-600">{exam.schreiben.writingInstruction}</p>
            </div>

            {showModelAnswers && (
              <div className="space-y-4">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-emerald-900">
                    <span>Musterlösung für Dozenten (Niveau {exam.level})</span>
                    <span className="tabular-nums">ca. {exam.schreiben.modelAnswer.wordCount} Wörter</span>
                  </div>
                  {exam.schreiben.modelAnswer.subject && (
                    <div className="text-xs font-bold text-[#0F1B33]">
                      {exam.schreiben.modelAnswer.subject}
                    </div>
                  )}
                  <p className="text-sm text-slate-900">{exam.schreiben.modelAnswer.salutation}</p>
                  <div className="space-y-2 text-sm leading-relaxed text-slate-800">
                    {exam.schreiben.modelAnswer.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  <p className="whitespace-pre-line text-sm font-medium text-slate-900 pt-1">
                    {exam.schreiben.modelAnswer.closing}
                  </p>
                </div>

                {/* Bewertungskriterien */}
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-[#0F1B33]">
                      <tr>
                        <th className="px-3 py-2 font-extrabold">Bewertungskriterium</th>
                        <th className="px-3 py-2 font-extrabold text-right whitespace-nowrap">
                          Max. Pkt.
                        </th>
                        <th className="px-3 py-2 font-extrabold">Erwartungshorizont</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {exam.schreiben.gradingCriteria.map((c, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2 font-bold text-[#0F1B33]">{c.criterion}</td>
                          <td className="px-3 py-2 text-right font-bold tabular-nums">
                            {c.maxPoints}
                          </td>
                          <td className="px-3 py-2 text-slate-700">{c.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* 5. SPRECHEN (KANDIDAT A & B) */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#0F1B33]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-extrabold text-[#0F1B33]">{exam.sprechen.title}</h3>
                  <p className="text-xs text-slate-500">{exam.sprechen.formatNote}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#C81E1E] tabular-nums">
                {exam.sprechen.timeMinutes} Min. · {exam.sprechen.points} Punkte
              </span>
            </div>

            {/* Sprechen Teil 1 */}
            <div className="space-y-3 border-b border-slate-100 pb-4">
              <h4 className="text-sm font-extrabold text-[#0F1B33]">{exam.sprechen.teil1.title}</h4>
              <p className="text-xs italic text-slate-600">{exam.sprechen.teil1.instruction}</p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
                  <div className="font-extrabold text-[#0F1B33]">Kandidat A</div>
                  <p className="text-slate-800">{exam.sprechen.teil1.topicCardA}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
                  <div className="font-extrabold text-[#0F1B33]">Kandidat B</div>
                  <p className="text-slate-800">{exam.sprechen.teil1.topicCardB}</p>
                </div>
              </div>
              <ul className="list-disc pl-5 text-xs text-slate-700 space-y-0.5">
                {exam.sprechen.teil1.guidingQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
              {showModelAnswers && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs space-y-2">
                  <div>
                    <strong className="text-[#0F1B33]">Muster-Präsentation A: </strong>
                    {exam.sprechen.teil1.samplePresentationA}
                  </div>
                  <div>
                    <strong className="text-[#0F1B33]">Muster-Präsentation B: </strong>
                    {exam.sprechen.teil1.samplePresentationB}
                  </div>
                  <div className="pt-1 border-t border-emerald-200/70 text-slate-700">
                    <strong className="text-emerald-900">Redemittel: </strong>
                    {exam.sprechen.teil1.redemittel.join(' · ')}
                  </div>
                </div>
              )}
            </div>

            {/* Sprechen Teil 2 */}
            <div className="space-y-3 border-b border-slate-100 pb-4">
              <h4 className="text-sm font-extrabold text-[#0F1B33]">{exam.sprechen.teil2.title}</h4>
              <p className="text-xs italic text-slate-600">{exam.sprechen.teil2.instruction}</p>
              <blockquote className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800 space-y-1">
                <div className="text-xs font-extrabold text-[#C81E1E]">
                  {exam.sprechen.teil2.thesisTitle}
                </div>
                <p className="italic">
                  „{exam.sprechen.teil2.impulseQuote.replace(/^[„“"»«\s]+|[„“"»«\s]+$/g, '')}“
                </p>
                <footer className="text-[11px] text-slate-500">
                  — {exam.sprechen.teil2.impulseSource}
                </footer>
              </blockquote>
              {showModelAnswers && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs space-y-1.5">
                  <div className="font-extrabold text-emerald-900">Muster-Dialog (Diskussion):</div>
                  {exam.sprechen.teil2.sampleDialogue.map((d, i) => (
                    <p key={i} className="text-slate-800">
                      <strong className="text-[#0F1B33]">{d.speaker}:</strong> {d.text}
                    </p>
                  ))}
                  <div className="pt-1.5 border-t border-emerald-200/70 text-slate-700">
                    <strong className="text-emerald-900">Redemittel: </strong>
                    {exam.sprechen.teil2.redemittel.join(' · ')}
                  </div>
                </div>
              )}
            </div>

            {/* Sprechen Teil 3 */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold text-[#0F1B33]">{exam.sprechen.teil3.title}</h4>
              <p className="text-xs italic text-slate-600">{exam.sprechen.teil3.instruction}</p>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm space-y-2">
                <p className="font-semibold text-[#0F1B33]">{exam.sprechen.teil3.scenario}</p>
                <ul className="list-disc pl-5 text-slate-700 space-y-0.5">
                  {exam.sprechen.teil3.planningPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              {showModelAnswers && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs space-y-1.5">
                  <div className="font-extrabold text-emerald-900">
                    Muster-Dialog (Gemeinsam planen):
                  </div>
                  {exam.sprechen.teil3.sampleDialogue.map((d, i) => (
                    <p key={i} className="text-slate-800">
                      <strong className="text-[#0F1B33]">{d.speaker}:</strong> {d.text}
                    </p>
                  ))}
                  <div className="pt-1.5 border-t border-emerald-200/70 text-slate-700">
                    <strong className="text-emerald-900">Redemittel: </strong>
                    {exam.sprechen.teil3.redemittel.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 5: 5. ANTWORTBOGEN & LÖSUNGEN ==================== */}
      {activeTab === 'loesungen' && (
        <section
          data-testid="exam-panel-loesungen"
          className="rounded-xl border border-slate-200 bg-white p-5 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-[#0F1B33]">
                5. Offizieller Antwortbogen &amp; Lösungsschlüssel (Aufgaben 01–60)
              </h3>
              <p className="text-xs text-slate-500">
                Gesamtpunktzahl: {exam.spec.totalPoints} Punkte · Bestanden ab{' '}
                {exam.spec.passingPoints} Punkten (60 %)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => printDozentenExamA4(exam, 'student')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Leerer Antwortbogen (Schüler)</span>
              </button>
              <button
                type="button"
                onClick={() => printDozentenExamA4(exam, 'teacher')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192B4D] cursor-pointer"
              >
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lösungsschlüssel drucken</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { title: '1. Leseverstehen (01–20)', rows: readingKeys },
              { title: `2. ${exam.sprachbausteine.sectionTitle} (21–40)`, rows: sprachKeys },
              { title: '3. Hörverstehen (41–60)', rows: listeningKeys },
            ].map((col) => (
              <div key={col.title} className="overflow-hidden rounded-lg border border-slate-200">
                <div className="bg-[#0F1B33] px-3 py-2 text-xs font-extrabold text-white">
                  {col.title}
                </div>
                <table className="w-full text-xs tabular-nums">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-2.5 py-1.5 text-left font-bold">Nr.</th>
                      <th className="px-2.5 py-1.5 text-left font-bold">Teil</th>
                      <th className="px-2.5 py-1.5 text-right font-bold">Lösung</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {col.rows.map((r) => (
                      <tr key={r.number} className="hover:bg-slate-50">
                        <td className="px-2.5 py-1.5 font-extrabold text-[#0F1B33]">
                          {String(r.number).padStart(2, '0')}
                        </td>
                        <td className="px-2.5 py-1.5 text-slate-600">{r.partLabel}</td>
                        <td className="px-2.5 py-1.5 text-right font-extrabold text-emerald-700">
                          {r.answer}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>
      )}

      {isAdmin && publishModalOpen && (
        <DozentenArchivePublishModal
          exam={exam}
          onClose={() => setPublishModalOpen(false)}
          onPublished={(msg) => setArchivePublishMessage(msg)}
        />
      )}
    </div>
  );
}

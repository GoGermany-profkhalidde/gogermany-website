import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  FileCheck2,
  FileText,
  Lock,
  MessageSquare,
  Mic,
  PenTool,
  Printer,
  Send,
  Unlock,
} from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import type { LehrbuchLevel } from '../../types/lehrbuch';
import {
  buildTonerSavingStudentPrintHtml,
  type ExamProviderFilter,
  filterGesamtausgabeExamsByProvider,
  getAccessibleStudentChapter,
  getChapterSolutionSheet,
  type PublicGesamtausgabeVolume,
  triggerTonerSavingDownload,
} from '../../utils/lehrbuchGesamtausgabeLogic';
import { LOGO_SRC } from '../BrandLogo';

interface EditorialSheetFrameProps {
  testId?: string;
  runningHeaderLeft?: string;
  runningHeaderRight?: string;
  footerLeft: string;
  footerRight: string;
  children: ReactNode;
}

export function EditorialSheetFrame({
  testId,
  runningHeaderLeft = 'GoGermany Lehrbuch · Band 1–6 (A1–C2)',
  runningHeaderRight,
  footerLeft,
  footerRight,
  children,
}: EditorialSheetFrameProps) {
  return (
    <article
      data-testid={testId}
      className="gg-leseprobe-print-page relative mx-auto w-full max-w-[840px] overflow-hidden rounded-sm border border-stone-200/90 bg-white text-stone-900 shadow-[0_14px_38px_rgba(28,25,23,0.06)]"
    >
      {/* Schwarz-Rot-Gold Verlags-Akzentlinie */}
      <div aria-hidden="true" className="flex h-[3px] w-full">
        <span className="flex-1 bg-[#111827]" />
        <span className="flex-1 bg-[#B91C1C]" />
        <span className="flex-1 bg-[#D97706]" />
      </div>

      {/* Dezentes GoGermany-Wasserzeichen im Hintergrund */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center opacity-[0.032]"
      >
        <img
          src={LOGO_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className="h-56 w-56 sm:h-72 sm:w-72 rounded-full object-cover grayscale"
        />
        <span className="mt-4 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-[0.22em] text-stone-900 uppercase">
          www.gogermany.club · Prof. Khalid
        </span>
      </div>

      <div className="relative z-10 flex min-h-full flex-col px-5 py-6 sm:px-11 sm:py-10">
        <header className="mb-6 flex items-center justify-between gap-3 border-b border-stone-200 pb-3 text-[11px] sm:text-xs text-stone-500">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={LOGO_SRC}
              alt="GoGermany Logo"
              referrerPolicy="no-referrer"
              className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-stone-300"
            />
            <span className="truncate font-semibold text-stone-700">{runningHeaderLeft}</span>
          </div>
          {runningHeaderRight && (
            <span className="shrink-0 font-medium text-stone-500 text-right">
              {runningHeaderRight}
            </span>
          )}
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-8 flex items-center justify-between gap-4 border-t border-stone-200 pt-3.5 text-[11px] sm:text-xs text-stone-500">
          <span className="truncate">{footerLeft}</span>
          <span className="shrink-0 font-mono font-medium tabular-nums text-stone-700">
            {footerRight}
          </span>
        </footer>
      </div>
    </article>
  );
}

interface LehrbuchVolumesOverviewSheetProps {
  catalog: readonly PublicGesamtausgabeVolume[];
  hasCourseAccess: boolean;
  domain: string;
  author: string;
  telegramHref: string;
  onOpenBand1Sample: (chapterNumber?: number) => void;
  onOpenSolutionsForLevel: (level: LehrbuchLevel) => void;
  onOpenModelExamsForLevel: (level: LehrbuchLevel) => void;
  onOpenCourseInquiry: () => void;
  onPrintCurrentView: () => void;
}

export function LehrbuchVolumesOverviewSheet({
  catalog,
  hasCourseAccess,
  domain,
  author,
  telegramHref,
  onOpenBand1Sample,
  onOpenSolutionsForLevel,
  onOpenModelExamsForLevel,
  onOpenCourseInquiry,
  onPrintCurrentView,
}: LehrbuchVolumesOverviewSheetProps) {
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>({
    A1: true,
    A2: true,
    B1: true,
    B2: true,
    C1: true,
    C2: true,
  });
  const [activeUnlockedChapterNum, setActiveUnlockedChapterNum] = useState<number | null>(null);

  const totalChapters = useMemo(
    () => catalog.reduce((sum, v) => sum + v.chapterCount, 0),
    [catalog]
  );

  const unlockedChapter = useMemo(() => {
    if (!hasCourseAccess || activeUnlockedChapterNum === null) return null;
    return getAccessibleStudentChapter(activeUnlockedChapterNum, true);
  }, [hasCourseAccess, activeUnlockedChapterNum]);

  const toggleLevel = (level: LehrbuchLevel) => {
    setExpandedLevels((prev) => ({ ...prev, [level]: !prev[level] }));
  };

  const handleExportChapter = (chapterNumber: number) => {
    const payload = buildTonerSavingStudentPrintHtml({
      mode: 'chapter',
      chapterNumber,
      hasCourseAccess,
    });
    if (payload) {
      triggerTonerSavingDownload(payload);
    }
  };

  return (
    <div className="space-y-6">
      <EditorialSheetFrame
        testId="lehrbuch-volumes-overview"
        runningHeaderRight="Gesamtausgabe · Band 1–6 · Kapitel 1–16"
        footerLeft={`${domain} · ${author} · GoGermany Lehrbuch (A1–C2)`}
        footerRight={`6 Bände · ${totalChapters} Kapitel`}
      >
        <div className="space-y-6">
          <div className="border-b border-stone-300 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
                GoGermany Gesamtausgabe · 6 Bände · {totalChapters} Kapitel (A1–C2)
              </p>
              <button
                type="button"
                onClick={onPrintCurrentView}
                className="gg-no-print inline-flex h-8 items-center gap-1.5 rounded-sm border border-stone-300 bg-white hover:bg-stone-50 px-2.5 text-[11px] font-semibold text-stone-700 transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                <span>Übersicht drucken</span>
              </button>
            </div>
            <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Alle 6 Bände (A1 bis C2) &amp; Kapitel 1–16
            </h2>
            <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
              Systematischer Aufbau von Band 1 (A1) bis Band 6 (C2) mit Dialogen, DE/AR/Darija-Brücke,
              Wortschatz, Grammatik, Schüleraufgaben, separaten Lösungsblättern und Prüfungstraining
              für telc, Goethe-Zertifikat &amp; ÖSD.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
            >
              السلسلة الكاملة لكتب GoGermany من A1 إلى C2 (16 فصلاً منهجياً): الفصول 1–3 في الجزء
              الأول متاحة مجاناً كعينة قراءة، وتُفتح جميع الأجزاء وأوراق الحلول داخل الدورة مع الأستاذ
              خالد.
            </p>
          </div>

          {/* Alle 6 Bände mit ihren 16 Kapiteln */}
          <div className="space-y-4">
            {catalog.map((volume) => {
              const isFreeSample = volume.status === 'free-sample';
              const isExpanded = Boolean(expandedLevels[volume.level]);

              return (
                <div
                  key={volume.level}
                  data-testid={`lehrbuch-volume-card-${volume.level}`}
                  className={`rounded-sm border transition-colors ${
                    isFreeSample
                      ? 'border-stone-300 bg-[#FAF8F4]'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                            Band {volume.bandNumber} · {volume.level}
                          </span>
                          <span
                            data-testid={`lehrbuch-volume-status-${volume.level}`}
                            className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[11px] font-semibold ${
                              isFreeSample
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                                : hasCourseAccess
                                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                                  : 'border-stone-300 bg-stone-100 text-stone-700'
                            }`}
                          >
                            {isFreeSample ? (
                              <BookOpen className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                            ) : hasCourseAccess ? (
                              <Unlock className="h-3 w-3 text-amber-700" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3 w-3 text-stone-500" aria-hidden="true" />
                            )}
                            <span>{volume.statusLabelDe}</span>
                          </span>
                        </div>

                        <h3 className="font-['Playfair_Display',Georgia,serif] text-lg sm:text-xl font-bold text-stone-950">
                          {volume.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {volume.subtitleDe}
                        </p>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="font-['Cairo',sans-serif] text-xs sm:text-sm font-medium text-stone-600 text-right"
                        >
                          {volume.subtitleAr}
                        </p>
                      </div>
                    </div>

                    {/* Metadaten */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-stone-200/80 py-2.5 text-xs text-stone-600">
                      <span>
                        <strong className="font-mono text-stone-900">{volume.chapterCount}</strong>{' '}
                        Kapitel (Kap. {volume.chapters[0]?.chapterNumber}–
                        {volume.chapters[volume.chapters.length - 1]?.chapterNumber})
                      </span>
                      <span className="text-stone-700 font-medium">{volume.examFocus}</span>
                    </div>

                    {/* Aktionen pro Band */}
                    <div className="gg-no-print flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {isFreeSample ? (
                          <button
                            type="button"
                            data-testid="lehrbuch-volume-open-sample-btn"
                            onClick={() => onOpenBand1Sample()}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-stone-900 hover:bg-stone-800 px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Leseprobe öffnen (Kap. 1–3)</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={onOpenCourseInquiry}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                          >
                            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Im Kurs anfragen</span>
                          </button>
                        )}

                        <button
                          type="button"
                          data-testid={`lehrbuch-volume-solutions-btn-${volume.level}`}
                          onClick={() => onOpenSolutionsForLevel(volume.level)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                        >
                          <FileCheck2 className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                          <span>Lösungsblätter</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenModelExamsForLevel(volume.level)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                        >
                          <Award className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                          <span>Prüfungstraining ({volume.level})</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleLevel(volume.level)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Kapitel ausblenden' : 'Kapitelübersicht'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {/* Kapitel 1–16 im Detail */}
                    {isExpanded && (
                      <div className="mt-3 border-t border-stone-200 pt-3 space-y-2">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                          Kapitel in Band {volume.bandNumber} ({volume.level})
                        </p>
                        <ol className="divide-y divide-stone-200/80">
                          {volume.chapters.map((ch) => (
                            <li
                              key={ch.id}
                              data-testid={`lehrbuch-chapter-row-${ch.chapterNumber}`}
                              className="py-3 space-y-1.5"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <span className="font-mono text-xs font-bold text-[#B91C1C] mr-2">
                                    Kapitel {ch.chapterNumber}
                                  </span>
                                  <span className="font-['Playfair_Display',Georgia,serif] text-sm sm:text-base font-bold text-stone-950">
                                    {ch.title}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  {ch.isFreeSample ? (
                                    <button
                                      type="button"
                                      onClick={() => onOpenBand1Sample(ch.chapterNumber)}
                                      className="gg-no-print font-mono text-[11px] font-bold text-emerald-800 hover:underline cursor-pointer"
                                    >
                                      Kostenlos lesen →
                                    </button>
                                  ) : hasCourseAccess ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveUnlockedChapterNum(
                                          activeUnlockedChapterNum === ch.chapterNumber
                                            ? null
                                            : ch.chapterNumber
                                        )
                                      }
                                      className="gg-no-print font-mono text-[11px] font-bold text-[#B91C1C] hover:underline cursor-pointer"
                                    >
                                      {activeUnlockedChapterNum === ch.chapterNumber
                                        ? 'Kapitel schließen'
                                        : 'Kapitel öffnen →'}
                                    </button>
                                  ) : (
                                    <span className="font-mono text-[11px] font-semibold text-stone-500">
                                      Im Kurs freigeschaltet
                                    </span>
                                  )}
                                </div>
                              </div>

                              <p className="text-xs text-stone-600 leading-relaxed">
                                <strong className="text-stone-800">Grammatik &amp; Schwerpunkte:</strong>{' '}
                                {ch.grammarFocus.join(' · ')}
                              </p>
                              <p className="text-xs text-stone-600 leading-relaxed">
                                <strong className="text-stone-800">Übungstypen:</strong>{' '}
                                {ch.exerciseTypes.join(' · ')}
                                {' · '}
                                <span className="font-medium text-stone-700">{ch.examReference}</span>
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Abschluss-CTA */}
          <div className="gg-no-print flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
            <p className="text-xs sm:text-sm text-stone-600">
              Alle 6 Bände (Kapitel 1–16), separaten Lösungsblätter &amp; Prüfungstrainings im
              GoGermany-Kurs.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenCourseInquiry}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-4 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Kursanfrage senden</span>
              </button>
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#0284C7] bg-white hover:bg-sky-50 px-4 text-xs sm:text-sm font-semibold text-[#0369A1] transition-colors"
              >
                <Send className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Telegram (Prof. Khalid)</span>
              </a>
            </div>
          </div>
        </div>
      </EditorialSheetFrame>

      {/* Freigeschaltete Kapitelansicht für Band 2–6 (nur für freigeschaltete Kursteilnehmer / Dozent) */}
      {unlockedChapter && (
        <EditorialSheetFrame
          testId={`unlocked-chapter-reader-${unlockedChapter.chapterNumber}`}
          runningHeaderLeft={`GoGermany Lehrbuch · Band ${unlockedChapter.bandNumber} (${unlockedChapter.level})`}
          runningHeaderRight={`Kapitel ${unlockedChapter.chapterNumber} · ${unlockedChapter.title}`}
          footerLeft={`${domain} · ${author} · Band ${unlockedChapter.bandNumber} (${unlockedChapter.level})`}
          footerRight={`Kapitel ${unlockedChapter.chapterNumber} / 16`}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-300 pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#B91C1C]">
                  Band {unlockedChapter.bandNumber} · {unlockedChapter.level} · Kapitel{' '}
                  {unlockedChapter.chapterNumber}
                </p>
                <h3 className="mt-1 font-['Playfair_Display',Georgia,serif] text-2xl font-bold text-stone-950">
                  {unlockedChapter.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-stone-600">{unlockedChapter.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => handleExportChapter(unlockedChapter.chapterNumber)}
                className="gg-no-print inline-flex h-9 items-center gap-1.5 rounded-sm border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                <span>Kapitel druckfertig exportieren</span>
              </button>
            </div>

            <div className="space-y-2 text-sm text-stone-800">
              <p>{unlockedChapter.introDe}</p>
              <p dir="rtl" lang="ar" className="font-['Cairo',sans-serif] text-stone-700 text-right">
                {unlockedChapter.introAr}
              </p>
            </div>

            <div className="rounded-sm border border-stone-200 bg-[#FAF8F4] p-3.5 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                {unlockedChapter.darijaBridgeTitle}
              </p>
              <p className="text-xs sm:text-sm text-stone-700">{unlockedChapter.darijaBridgeDe}</p>
              <p dir="rtl" lang="ar" className="font-['Cairo',sans-serif] text-sm text-stone-900 text-right border-t border-stone-200 pt-1.5">
                {unlockedChapter.darijaBridgeAr}
              </p>
            </div>

            {/* Dialog */}
            <div className="space-y-2">
              <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-stone-900">
                A · {unlockedChapter.dialogueTitle}
              </h4>
              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {unlockedChapter.dialogue.map((line, i) => (
                  <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-2 text-xs sm:text-sm">
                    <div>
                      <strong className="text-stone-950">{line.speaker}:</strong> {line.de}
                    </div>
                    {line.ar && (
                      <p dir="rtl" lang="ar" className="font-['Cairo',sans-serif] text-stone-600 text-right">
                        {line.ar}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Grammatik */}
            <div className="space-y-2">
              <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-stone-900">
                C · {unlockedChapter.grammarTitle}
              </h4>
              <p className="text-xs sm:text-sm text-stone-700">{unlockedChapter.grammarExplanationDe}</p>
              <div className="border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-mono text-xs text-stone-900">
                {unlockedChapter.grammarFormula}
              </div>
            </div>

            {/* Schüleraufgaben */}
            <div className="space-y-3">
              <h4 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-stone-900">
                D · Schüleraufgaben (ohne Lösungen)
              </h4>
              {unlockedChapter.exercises.map((block) => (
                <div key={block.id} className="rounded-sm border border-stone-200 p-3.5 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                    {block.title}
                  </p>
                  <p className="text-xs text-stone-600 italic">{block.instruction}</p>
                  <ol className="space-y-1.5 text-xs sm:text-sm">
                    {block.items.map((it) => (
                      <li key={it.num}>
                        <strong className="font-mono text-stone-500 mr-1.5">{it.num}.</strong>
                        <span>{it.prompt}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </EditorialSheetFrame>
      )}
    </div>
  );
}

interface LehrbuchSolutionsRegisterSheetProps {
  catalog: readonly PublicGesamtausgabeVolume[];
  initialLevel: LehrbuchLevel;
  hasCourseAccess: boolean;
  domain: string;
  author: string;
  telegramHref: string;
  onOpenLogin: () => void;
  onOpenCourseInquiry: () => void;
}

export function LehrbuchSolutionsRegisterSheet({
  catalog,
  initialLevel,
  hasCourseAccess,
  domain,
  author,
  telegramHref,
  onOpenLogin,
  onOpenCourseInquiry,
}: LehrbuchSolutionsRegisterSheetProps) {
  const [selectedLevel, setSelectedLevel] = useState<LehrbuchLevel>(initialLevel);
  const [openSolutionChapterNum, setOpenSolutionChapterNum] = useState<number | null>(null);

  const selectedSummary =
    catalog.find((vol) => vol.level === selectedLevel) ?? catalog[0];

  // Strictly load 3-part solution keys ONLY for authenticated, approved course members / admins
  const unlockedSolutionSheet = useMemo(() => {
    if (!hasCourseAccess || openSolutionChapterNum === null) return null;
    return getChapterSolutionSheet(openSolutionChapterNum, true);
  }, [hasCourseAccess, openSolutionChapterNum]);

  const handleDownloadSolutionPdf = (chapterNumber: number) => {
    const payload = buildTonerSavingStudentPrintHtml({
      mode: 'solution-sheet',
      chapterNumber,
      hasCourseAccess,
    });
    if (payload) {
      triggerTonerSavingDownload(payload);
    }
  };

  return (
    <EditorialSheetFrame
      testId="lehrbuch-solutions-register"
      runningHeaderRight="Separate Lösungsblätter · Kapitel 1–16"
      footerLeft={`${domain} · ${author} · Lösungsblätter (Kurzantwort · Begründung · Fehler)`}
      footerRight={`Band ${selectedSummary.bandNumber} (${selectedSummary.level})`}
    >
      <div className="space-y-6">
        <div className="border-b border-stone-300 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
            Separates Lösungsbuch · Alle 16 Kapitel (A1–C2)
          </p>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            Lösungsblätter &amp; grammatikalische Begründungen
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
            Jedes Kapitel (Kapitel 1 bis 16) besitzt ein eigenes, strikt getrenntes Lösungsblatt im
            3-Punkte-Format: <strong>Kurzantwort</strong> +{' '}
            <strong>1-Satz-Grammatikbegründung</strong> + <strong>häufigster Fehler</strong>.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
          >
            يحتوي كل فصل من الفصول 16 (A1–C2) على ورقة حلول منفصلة تشمل: الإجابة المختصرة + قاعدة
            نحوية في جملة واحدة + الخطأ الأكثر شيوعاً، وتُفتح بالكامل داخل دورة GoGermany.
          </p>
        </div>

        {/* Band-Auswahl-Register */}
        <div
          role="tablist"
          aria-label="Band-Auswahl für Lösungsblätter"
          className="flex flex-wrap items-center gap-2"
        >
          {catalog.map((vol) => {
            const active = vol.level === selectedLevel;
            return (
              <button
                key={vol.level}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`solutions-band-tab-${vol.level}`}
                onClick={() => {
                  setSelectedLevel(vol.level);
                  setOpenSolutionChapterNum(null);
                }}
                className={`h-9 rounded-sm border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-300 bg-[#FAF8F4] text-stone-700 hover:border-stone-500 hover:text-stone-950'
                }`}
              >
                Band {vol.bandNumber} ({vol.level})
              </button>
            );
          })}
        </div>

        {/* Zugriffsstatus-Hinweis für Gäste */}
        {!hasCourseAccess && (
          <div
            data-testid="solutions-guest-lock-card"
            className="rounded-sm border border-stone-300 bg-[#FAF8F4] p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-stone-950">
                  Lösungsblätter &amp; Korrekturen im GoGermany-Kurs freigeschaltet
                </p>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  In der öffentlichen Vorschau bleiben alle Lösungen bewusst geschützt, damit alle
                  Schüleraufgaben selbstständig bearbeitet werden können. Nach Kursanmeldung
                  schaltet Prof. Khalid sämtliche Lösungsblätter (Kapitel 1–16 inkl.
                  Grammatikbegründung &amp; häufigster Fehler + PDF-Druck) frei.
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-['Cairo',sans-serif] text-xs sm:text-sm text-stone-600 text-right pt-1"
                >
                  أوراق الحلول والتصحيح الكامل محمية في العينة المجانية وتُفعَّل بالكامل لطلبة
                  دورات GoGermany مع الأستاذ خالد.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenCourseInquiry}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-4 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Kursanfrage senden</span>
              </button>
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#0284C7] bg-white hover:bg-sky-50 px-4 text-xs sm:text-sm font-semibold text-[#0369A1] transition-colors"
              >
                <Send className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Telegram (Prof. Khalid)</span>
              </a>
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-4 text-xs sm:text-sm font-semibold text-stone-800 transition-colors cursor-pointer"
              >
                <span>Mit Kurskonto anmelden</span>
              </button>
            </div>
          </div>
        )}

        {/* Kapitel-Lösungsblätter Liste */}
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {selectedSummary.chapters.map((ch) => {
            const isOpen = hasCourseAccess && openSolutionChapterNum === ch.chapterNumber;
            return (
              <div key={ch.id} className="py-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xs font-bold text-[#B91C1C]">
                        Lösungsblatt Kapitel {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {ch.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500">
                      {ch.taskCount} Aufgaben · Kurzantwort + 1-Satz-Grammatikbegründung + häufigster Fehler ·{' '}
                      {selectedSummary.level}
                    </p>
                  </div>

                  {hasCourseAccess ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSolutionChapterNum(isOpen ? null : ch.chapterNumber)
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-stone-300 bg-[#FAF8F4] hover:bg-stone-100 px-3 text-xs font-semibold text-stone-900 transition-colors cursor-pointer"
                      >
                        <FileCheck2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>{isOpen ? 'Ausblenden' : 'Lösungsblatt öffnen'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadSolutionPdf(ch.chapterNumber)}
                        title="Tonersparende Druck-/PDF-Ansicht herunterladen"
                        className="inline-flex h-8 items-center gap-1 rounded-sm border border-stone-300 bg-white hover:bg-stone-50 px-2.5 text-xs font-semibold text-stone-700 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                        <span className="hidden sm:inline">PDF</span>
                      </button>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-semibold text-stone-600">
                      <Lock className="h-3 w-3 text-stone-400" aria-hidden="true" />
                      <span>Im Kurs freigeschaltet</span>
                    </span>
                  )}
                </div>

                {/* Nur für freigeschaltete Kursteilnehmer / Dozent */}
                {isOpen && unlockedSolutionSheet && (
                  <div
                    data-testid={`solution-sheet-content-${ch.chapterNumber}`}
                    className="rounded-sm border border-stone-200 bg-[#FAF8F4] p-4 space-y-4"
                  >
                    {unlockedSolutionSheet.blocks.map((block) => (
                      <div key={block.id} className="space-y-2.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-700">
                          {block.title}
                        </p>
                        <ol className="space-y-2.5 text-xs sm:text-sm">
                          {block.items.map((item) => (
                            <li
                              key={item.num}
                              className="rounded-sm border border-stone-200/80 bg-white p-3 space-y-1"
                            >
                              <div className="flex flex-wrap items-baseline gap-2">
                                <span className="font-mono text-xs font-bold text-stone-500">
                                  {item.num}
                                </span>
                                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                                  Kurzantwort:
                                </span>
                                <span className="font-bold text-emerald-950">
                                  {item.shortAnswer}
                                </span>
                              </div>
                              <p className="text-xs text-stone-700 leading-relaxed">
                                <strong className="text-stone-900">Grammatikbegründung:</strong>{' '}
                                {item.grammarRuleOneSentence}
                              </p>
                              <p className="flex items-start gap-1.5 text-xs text-amber-900 bg-amber-50/70 border border-amber-200/70 rounded-sm px-2.5 py-1.5">
                                <AlertTriangle
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
                                  aria-hidden="true"
                                />
                                <span>
                                  <strong>Häufigster Fehler:</strong> {item.commonMistake}
                                </span>
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </EditorialSheetFrame>
  );
}

type ExamSkillTab = 'lesen' | 'sprachbausteine' | 'schreiben' | 'sprechen';

interface LehrbuchModelExamsRegisterSheetProps {
  catalog: readonly PublicGesamtausgabeVolume[];
  initialLevel?: LehrbuchLevel;
  domain: string;
  author: string;
  telegramHref: string;
  onOpenExamCenter?: (level: LehrbuchLevel, provider: 'telc' | 'goethe' | 'oesd') => void;
  onOpenCourseInquiry: () => void;
  onPrintCurrentView: () => void;
}

export function LehrbuchModelExamsRegisterSheet({
  catalog,
  initialLevel = 'A1',
  domain,
  author,
  telegramHref,
  onOpenExamCenter,
  onOpenCourseInquiry,
  onPrintCurrentView,
}: LehrbuchModelExamsRegisterSheetProps) {
  const [providerFilter, setProviderFilter] = useState<ExamProviderFilter>('all');
  const [activeExamLevel, setActiveExamLevel] = useState<LehrbuchLevel>(initialLevel);
  const [activeSkillTab, setActiveSkillTab] = useState<ExamSkillTab>('lesen');

  const filteredVolumes = useMemo(
    () => filterGesamtausgabeExamsByProvider(catalog, providerFilter),
    [catalog, providerFilter]
  );

  const selectedVolume =
    filteredVolumes.find((v) => v.level === activeExamLevel) ?? filteredVolumes[0];

  const filterButtons: Array<{ id: ExamProviderFilter; label: string }> = [
    { id: 'all', label: 'Alle Prüfungen (A1–C2)' },
    { id: 'telc', label: 'telc' },
    { id: 'goethe', label: 'Goethe-Zertifikat' },
    { id: 'oesd', label: 'ÖSD' },
  ];

  const handleDownloadExamModule = (level: LehrbuchLevel) => {
    const payload = buildTonerSavingStudentPrintHtml({
      mode: 'exam-module',
      level,
      hasCourseAccess: false,
    });
    if (payload) {
      triggerTonerSavingDownload(payload);
    }
  };

  return (
    <EditorialSheetFrame
      testId="lehrbuch-model-exams-register"
      runningHeaderRight="Prüfungstraining-Module · A1–C2 · telc · Goethe · ÖSD"
      footerLeft={`${domain} · ${author} · Prüfungstraining (A1–C2)`}
      footerRight={`${filteredVolumes.length} Module · A1–C2`}
    >
      <div className="space-y-6">
        <div className="border-b border-stone-300 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
              Systematisches Prüfungstraining · 6 Stufen (A1–C2)
            </p>
            <button
              type="button"
              onClick={onPrintCurrentView}
              className="gg-no-print inline-flex h-8 items-center gap-1.5 rounded-sm border border-stone-300 bg-white hover:bg-stone-50 px-2.5 text-[11px] font-semibold text-stone-700 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
              <span>Tonersparend drucken</span>
            </button>
          </div>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            Prüfungstraining-Module (telc, Goethe &amp; ÖSD)
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
            Für jede Stufe (A1 bis C2) steht ein komplettes Prüfungstraining-Modul mit{' '}
            <strong>Lesen</strong>, <strong>Sprachbausteine</strong>, <strong>Schreiben</strong>{' '}
            und <strong>Sprech-Impulsen</strong> inklusive offizieller Zeitvorgabe bereit.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
          >
            لكل مستوى من A1 إلى C2 وحدة تدريب امتحاني كاملة (telc و Goethe و ÖSD) تشمل القراءة،
            القواعد، الكتابة ومحفزات التحدث مع التوقيت الرسمي لكل جزء.
          </p>
        </div>

        {/* Prüfungsanbieter-Filter */}
        <div className="gg-no-print space-y-3">
          <div
            role="tablist"
            aria-label="Prüfungsanbieter filtern"
            className="flex flex-wrap items-center gap-2"
          >
            {filterButtons.map((btn) => {
              const active = providerFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`model-exams-filter-${btn.id}`}
                  onClick={() => setProviderFilter(btn.id)}
                  className={`h-9 rounded-sm border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                      : 'border-stone-300 bg-[#FAF8F4] text-stone-700 hover:border-stone-500 hover:text-stone-950'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Stufen-Register A1–C2 */}
          <div
            role="tablist"
            aria-label="Prüfungsstufe wählen"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filteredVolumes.map((vol) => {
              const active = selectedVolume?.level === vol.level;
              return (
                <button
                  key={vol.level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`exam-level-tab-${vol.level}`}
                  onClick={() => {
                    setActiveExamLevel(vol.level);
                    setActiveSkillTab('lesen');
                  }}
                  className={`h-9 rounded-sm border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:border-stone-500'
                  }`}
                >
                  Stufe {vol.level} · {vol.examModule.totalDurationMinutes} Min.
                </button>
              );
            })}
          </div>
        </div>

        {/* Aktives Prüfungstraining-Modul (4 Fertigkeiten + Zeitvorgabe) */}
        {selectedVolume && (() => {
          const em = selectedVolume.examModule;
          const preferredProvider: 'telc' | 'goethe' | 'oesd' =
            providerFilter !== 'all' ? providerFilter : em.providers[0] ?? 'telc';

          const skillTabs: Array<{
            id: ExamSkillTab;
            label: string;
            minutes: number;
            icon: typeof FileText;
          }> = [
            { id: 'lesen', label: 'Lesen', minutes: em.lesen.durationMinutes, icon: FileText },
            {
              id: 'sprachbausteine',
              label: 'Sprachbausteine',
              minutes: em.sprachbausteine.durationMinutes,
              icon: Check,
            },
            {
              id: 'schreiben',
              label: 'Schreiben',
              minutes: em.schreiben.durationMinutes,
              icon: PenTool,
            },
            {
              id: 'sprechen',
              label: 'Sprech-Impulse',
              minutes: em.sprechen.durationMinutes,
              icon: Mic,
            },
          ];

          return (
            <div
              data-testid={`exam-module-detail-${em.level}`}
              className="rounded-sm border border-stone-300 bg-[#FAF8F4]/70 p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-3.5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                      Band {em.bandNumber} · {em.level}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-stone-600">
                      {em.examFormatsLabel}
                    </span>
                  </div>
                  <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold text-stone-950">
                    {em.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-stone-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-stone-800">
                      <Clock className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                      Gesamtzeit: {em.totalDurationMinutes} Min.
                    </span>
                    <span>Max. {em.maxPoints} Punkte</span>
                  </div>
                </div>

                <div className="gg-no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid={`exam-module-export-${em.level}`}
                    onClick={() => handleDownloadExamModule(em.level)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                    <span>PDF / Druckblatt</span>
                  </button>
                  {onOpenExamCenter && (
                    <button
                      type="button"
                      data-testid={`model-exam-open-btn-${em.level}`}
                      onClick={() => onOpenExamCenter(em.level, preferredProvider)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md bg-stone-900 hover:bg-stone-800 px-3.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <span>Interaktiver Prüfer ({em.level})</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* 4 Fertigkeiten-Tabs inkl. Zeitvorgabe */}
              <div
                role="tablist"
                aria-label={`Prüfungsteile Stufe ${em.level}`}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {skillTabs.map((st) => {
                  const Icon = st.icon;
                  const active = activeSkillTab === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-testid={`exam-skill-tab-${st.id}`}
                      onClick={() => setActiveSkillTab(st.id)}
                      className={`flex flex-col items-start rounded-sm border px-3 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-stone-900 bg-white text-stone-950 shadow-xs'
                          : 'border-stone-200 bg-white/60 text-stone-600 hover:border-stone-400'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                        <Icon className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                        {st.label}
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-stone-500">
                        Zeitvorgabe: {st.minutes} Min.
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Inhalt des aktiven Prüfungsteils (streng ohne Lösungen) */}
              <div className="rounded-sm border border-stone-200 bg-white p-4 space-y-3.5">
                {activeSkillTab === 'lesen' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                      <h4 className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {em.lesen.title}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                        Zeitvorgabe: {em.lesen.durationMinutes} Min.
                      </span>
                    </div>
                    <p className="text-xs text-stone-600">{em.lesen.instructionDe}</p>
                    {em.lesen.readingPassage && (
                      <blockquote className="border-l-2 border-[#B91C1C] bg-[#FAF8F4] px-3.5 py-3 text-xs sm:text-sm leading-relaxed text-stone-800">
                        {em.lesen.readingPassage}
                      </blockquote>
                    )}
                    <ol className="space-y-2.5 text-xs sm:text-sm">
                      {em.lesen.tasks.map((t) => (
                        <li key={t.num} className="border-b border-stone-100 pb-2 last:border-b-0">
                          <p className="font-medium text-stone-900">
                            <span className="font-mono text-xs font-bold text-[#B91C1C] mr-2">
                              {t.num}.
                            </span>
                            {t.prompt}
                          </p>
                          {t.options && (
                            <p className="mt-1 pl-7 text-xs text-stone-600">
                              {t.options.join('  ·  ')}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                {activeSkillTab === 'sprachbausteine' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                      <h4 className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {em.sprachbausteine.title}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                        Zeitvorgabe: {em.sprachbausteine.durationMinutes} Min.
                      </span>
                    </div>
                    <p className="text-xs text-stone-600">{em.sprachbausteine.instructionDe}</p>
                    <ol className="space-y-2.5 text-xs sm:text-sm">
                      {em.sprachbausteine.tasks.map((t) => (
                        <li key={t.num} className="border-b border-stone-100 pb-2 last:border-b-0">
                          <p className="font-medium text-stone-900">
                            <span className="font-mono text-xs font-bold text-[#B91C1C] mr-2">
                              {t.num}.
                            </span>
                            {t.prompt}
                          </p>
                          {t.options && (
                            <p className="mt-1 pl-7 text-xs text-stone-600">
                              {t.options.join('  ·  ')}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                {activeSkillTab === 'schreiben' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                      <h4 className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {em.schreiben.title}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                        Zeitvorgabe: {em.schreiben.durationMinutes} Min.
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-800">
                      {em.schreiben.taskDe}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-['Cairo',sans-serif] text-xs sm:text-sm text-stone-600 text-right"
                    >
                      {em.schreiben.taskAr}
                    </p>
                    <div className="rounded-sm border border-stone-200 bg-[#FAF8F4] p-3 space-y-1.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        Prüfungs-Checkliste
                      </p>
                      <ul className="space-y-1 text-xs text-stone-700">
                        {em.schreiben.checklist.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {activeSkillTab === 'sprechen' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                      <h4 className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {em.sprechen.title}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                        Zeitvorgabe: {em.sprechen.durationMinutes} Min.
                      </span>
                    </div>
                    <div className="space-y-3">
                      {em.sprechen.impulses.map((imp, idx) => (
                        <div
                          key={idx}
                          className="rounded-sm border border-stone-200 bg-[#FAF8F4]/70 p-3.5 space-y-1.5"
                        >
                          <p className="font-mono text-xs font-bold text-[#B91C1C]">{imp.part}</p>
                          <p className="text-xs sm:text-sm text-stone-800">{imp.promptDe}</p>
                          <p
                            dir="rtl"
                            lang="ar"
                            className="font-['Cairo',sans-serif] text-xs sm:text-sm text-stone-600 text-right"
                          >
                            {imp.promptAr}
                          </p>
                          <p className="pt-1 text-xs text-stone-700">
                            <strong className="text-stone-900">Redemittel:</strong>{' '}
                            {imp.redemittel.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })()}

        {/* Footer CTA */}
        <div className="gg-no-print flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
          <p className="text-xs sm:text-sm text-stone-600">
            Persönliche Prüfungssimulation &amp; Korrekturen durch {author}.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCourseInquiry}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-4 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Kursanfrage senden</span>
            </button>
            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#0284C7] bg-white hover:bg-sky-50 px-4 text-xs sm:text-sm font-semibold text-[#0369A1] transition-colors"
            >
              <Send className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              <span>Telegram (Prof. Khalid)</span>
            </a>
          </div>
        </div>
      </div>
    </EditorialSheetFrame>
  );
}

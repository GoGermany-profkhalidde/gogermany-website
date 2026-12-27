import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  Lock,
  MessageSquare,
  Send,
  Unlock,
} from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import type { LehrbuchLevel } from '../../types/lehrbuch';
import {
  filterPublicModelExamsByProvider,
  type LehrbuchExamProviderFilter,
  type PublicLehrbuchVolumeSummary,
} from '../../utils/lehrbuchLeseprobeLogic';
import { getLehrbuchVolume } from '../../utils/lehrbuchLogic';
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
      className="relative mx-auto w-full max-w-[840px] overflow-hidden rounded-sm border border-stone-200/90 bg-white text-stone-900 shadow-[0_14px_38px_rgba(28,25,23,0.06)]"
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
          www.gogermany.eu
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
  catalog: readonly PublicLehrbuchVolumeSummary[];
  hasCourseAccess: boolean;
  domain: string;
  author: string;
  telegramHref: string;
  onOpenBand1Sample: () => void;
  onOpenSolutionsForLevel: (level: LehrbuchLevel) => void;
  onOpenModelExams: () => void;
  onOpenCourseInquiry: () => void;
}

export function LehrbuchVolumesOverviewSheet({
  catalog,
  hasCourseAccess,
  domain,
  author,
  telegramHref,
  onOpenBand1Sample,
  onOpenSolutionsForLevel,
  onOpenModelExams,
  onOpenCourseInquiry,
}: LehrbuchVolumesOverviewSheetProps) {
  const [expandedLevel, setExpandedLevel] = useState<LehrbuchLevel | null>('A1');

  const totalChapters = useMemo(
    () => catalog.reduce((sum, v) => sum + v.chapterCount, 0),
    [catalog]
  );
  const totalExercises = useMemo(
    () => catalog.reduce((sum, v) => sum + v.totalExercises, 0),
    [catalog]
  );

  return (
    <EditorialSheetFrame
      testId="lehrbuch-volumes-overview"
      runningHeaderRight="Gesamtreihe · Band 1–6 (A1–C2)"
      footerLeft={`${domain} · ${author} · GoGermany Lehrbuch (A1–C2)`}
      footerRight="6 Bände · A1–C2"
    >
      <div className="space-y-6">
        <div className="border-b border-stone-300 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
            GoGermany Gesamtreihe · {totalChapters} Kapitel · {totalExercises} Aufgaben
          </p>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            Alle 6 Bände (A1 bis C2) im Überblick
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
            Jeder Band folgt dem festen 5-Bausteine-Aufbau (Dialog &amp; DE/AR/Darija-Brücke,
            Wortschatz, Grammatik im Kontext, Schüleraufgaben ohne Lösungen &amp;
            Prüfungstraining) samt separatem Lösungsblatt und Modellprüfung.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
          >
            سلسلة كتب GoGermany الكاملة من A1 إلى C2: الجزء الأول (A1) متاح كعينة قراءة مجانية
            (الفصول 1–3)، وجميع الأجزاء وأوراق الحلول متاحة داخل الدورة مع الأستاذ خالد.
          </p>
        </div>

        {/* 6 Bände Liste */}
        <div className="space-y-4">
          {catalog.map((volume) => {
            const isFreeSample = volume.status === 'free-sample';
            const isExpanded = expandedLevel === volume.level;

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
                        {volume.subtitle}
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

                  {/* Metadaten-Zeile */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-stone-200/80 py-2.5 text-xs text-stone-600">
                    <span>
                      <strong className="font-mono text-stone-900">{volume.chapterCount}</strong>{' '}
                      Kapitel
                    </span>
                    <span>
                      <strong className="font-mono text-stone-900">{volume.totalExercises}</strong>{' '}
                      Schüleraufgaben
                    </span>
                    <span className="text-stone-700 font-medium">{volume.examFocus}</span>
                  </div>

                  {/* Aktionen pro Band */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {isFreeSample ? (
                        <button
                          type="button"
                          data-testid="lehrbuch-volume-open-sample-btn"
                          onClick={onOpenBand1Sample}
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
                        onClick={onOpenModelExams}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                      >
                        <Award className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                        <span>Modellprüfung</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedLevel(isExpanded ? null : volume.level)}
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

                  {/* Ausklappbare Kapitelübersicht */}
                  {isExpanded && (
                    <div className="mt-3 border-t border-stone-200 pt-3 space-y-1.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                        Kapitel in Band {volume.bandNumber} ({volume.level})
                      </p>
                      <ol className="divide-y divide-stone-200/70">
                        {volume.chapters.map((ch) => (
                          <li
                            key={ch.id}
                            className="flex flex-wrap items-baseline justify-between gap-2 py-2 text-xs sm:text-sm"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="font-mono text-xs font-bold text-[#B91C1C] mr-2">
                                {String(ch.chapterNumber).padStart(2, '0')}
                              </span>
                              <span className="font-semibold text-stone-900">{ch.title}</span>
                              <span className="hidden sm:inline text-stone-500">
                                {' '}
                                — {ch.subtitle}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[11px] font-semibold ${
                                ch.isFreeSample ? 'text-emerald-800' : 'text-stone-500'
                              }`}
                            >
                              {ch.isFreeSample ? 'Gratis-Leseprobe' : `${ch.taskCount} Aufgaben`}
                            </span>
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

        {/* Abschluss-Hinweis */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
          <p className="text-xs sm:text-sm text-stone-600">
            Alle 6 Bände (A1–C2), Lösungsblätter &amp; Korrekturen sind im GoGermany-Kurs
            enthalten.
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

interface LehrbuchSolutionsRegisterSheetProps {
  catalog: readonly PublicLehrbuchVolumeSummary[];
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
  const [openSolutionChapterId, setOpenSolutionChapterId] = useState<string | null>(null);

  const selectedSummary =
    catalog.find((vol) => vol.level === selectedLevel) ?? catalog[0];

  // Strictly load actual answer keys ONLY for authenticated, approved course members / admins
  const unlockedChapterSolutions = useMemo(() => {
    if (!hasCourseAccess || !openSolutionChapterId) return null;
    const fullVolume = getLehrbuchVolume(selectedLevel);
    return fullVolume.chapters.find((ch) => ch.id === openSolutionChapterId) ?? null;
  }, [hasCourseAccess, openSolutionChapterId, selectedLevel]);

  return (
    <EditorialSheetFrame
      testId="lehrbuch-solutions-register"
      runningHeaderRight="Separate Lösungsblätter · Band 1–6"
      footerLeft={`${domain} · ${author} · Lösungsblätter & Erklärungen`}
      footerRight={`Band ${selectedSummary.bandNumber} (${selectedSummary.level})`}
    >
      <div className="space-y-6">
        <div className="border-b border-stone-300 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
            Separates Lösungsbuch · Band 1–6 (A1–C2)
          </p>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            Lösungsblätter &amp; grammatikalische Erklärungen
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
            Zu jedem Kapitel aller 6 Bände existiert ein eigenes, getrenntes Lösungsblatt mit
            eindeutigen Antworten und grammatikalischen Begründungen — sauber getrennt von der
            Schülerausgabe.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
          >
            تتوفر أوراق الحلول المنفصلة مع الشرح النحوي لكل فصل من الأجزاء الستة (A1–C2) بشكل
            منفصل عن نسخة الطالب، وتُفتح بالكامل داخل الدورة أو بعد تفعيل الحساب.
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
                  setOpenSolutionChapterId(null);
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

        {/* Zugriffsstatus-Hinweis */}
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
                  In der öffentlichen Vorschau bleiben die Lösungen bewusst geschützt, damit alle
                  Aufgaben eigenständig bearbeitet werden können. Nach Kursanmeldung schaltet
                  Prof. Khalid sämtliche Lösungsblätter (A1–C2) frei.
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
            const isOpen = hasCourseAccess && openSolutionChapterId === ch.id;
            return (
              <div key={ch.id} className="py-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-bold text-[#B91C1C]">
                        Lösungsblatt {String(ch.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950">
                        {ch.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500">
                      {ch.taskCount} Aufgaben inkl. Begründungen · {selectedSummary.level}
                    </p>
                  </div>

                  {hasCourseAccess ? (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSolutionChapterId(isOpen ? null : ch.id)
                      }
                      className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-stone-300 bg-[#FAF8F4] hover:bg-stone-100 px-3 text-xs font-semibold text-stone-900 transition-colors cursor-pointer"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>{isOpen ? 'Ausblenden' : 'Lösungsblatt öffnen'}</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-semibold text-stone-600">
                      <Lock className="h-3 w-3 text-stone-400" aria-hidden="true" />
                      <span>Im Kurs freigeschaltet</span>
                    </span>
                  )}
                </div>

                {/* Nur für freigeschaltete Kursteilnehmer / Dozent */}
                {isOpen && unlockedChapterSolutions && (
                  <div className="rounded-sm border border-stone-200 bg-[#FAF8F4] p-4 space-y-4">
                    {unlockedChapterSolutions.exerciseBlocks.map((block) => (
                      <div key={block.id} className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-700">
                          {block.title}
                        </p>
                        <ol className="space-y-1.5 text-xs sm:text-sm">
                          {block.items.map((item) => (
                            <li
                              key={item.num}
                              className="border-b border-stone-200/70 pb-1.5 last:border-b-0"
                            >
                              <span className="font-mono text-xs font-bold text-stone-500 mr-2">
                                {item.num}.
                              </span>
                              <span className="font-bold text-emerald-900">{item.answer}</span>
                              <p className="mt-0.5 text-xs text-stone-600">{item.explanation}</p>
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

interface LehrbuchModelExamsRegisterSheetProps {
  catalog: readonly PublicLehrbuchVolumeSummary[];
  domain: string;
  author: string;
  telegramHref: string;
  onOpenExamCenter?: (level: LehrbuchLevel, provider: 'telc' | 'goethe' | 'oesd') => void;
  onOpenCourseInquiry: () => void;
}

export function LehrbuchModelExamsRegisterSheet({
  catalog,
  domain,
  author,
  telegramHref,
  onOpenExamCenter,
  onOpenCourseInquiry,
}: LehrbuchModelExamsRegisterSheetProps) {
  const [providerFilter, setProviderFilter] = useState<LehrbuchExamProviderFilter>('all');

  const filteredVolumes = useMemo(
    () => filterPublicModelExamsByProvider(catalog, providerFilter),
    [catalog, providerFilter]
  );

  const filterButtons: Array<{ id: LehrbuchExamProviderFilter; label: string }> = [
    { id: 'all', label: 'Alle Prüfungen (A1–C2)' },
    { id: 'telc', label: 'telc' },
    { id: 'goethe', label: 'Goethe-Zertifikat' },
    { id: 'oesd', label: 'ÖSD' },
  ];

  return (
    <EditorialSheetFrame
      testId="lehrbuch-model-exams-register"
      runningHeaderRight="Modellprüfungen · telc · Goethe · ÖSD"
      footerLeft={`${domain} · ${author} · Prüfungstraining (A1–C2)`}
      footerRight={`${filteredVolumes.length} Modellprüfungen`}
    >
      <div className="space-y-6">
        <div className="border-b border-stone-300 pb-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
            Systematisches Prüfungstraining · A1–C2
          </p>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            Modellprüfungen (telc, Goethe &amp; ÖSD)
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-stone-600">
            Jeder Band der GoGermany-Reihe schließt mit einer prüfungsnahen Modellprüfung in den
            Bereichen Lesen, Sprachbausteine/Grammatik, Schreiben und Sprechen ab.
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="mt-1.5 font-['Cairo',sans-serif] text-sm font-medium leading-relaxed text-stone-600 text-right"
          >
            يتضمن كل جزء من سلسلة GoGermany امتحاناً تجريبياً كاملاً مطابقاً لمعايير telc و
            Goethe و ÖSD في القراءة والقواعد والكتابة والتحدث.
          </p>
        </div>

        {/* Prüfungsanbieter-Filter */}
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

        {/* Modellprüfungen Karten */}
        <div className="space-y-4">
          {filteredVolumes.map((vol) => {
            const mt = vol.modelTest;
            const preferredProvider: 'telc' | 'goethe' | 'oesd' =
              providerFilter !== 'all' ? providerFilter : mt.providers[0] ?? 'telc';

            return (
              <div
                key={vol.level}
                data-testid={`model-exam-card-${vol.level}`}
                className="rounded-sm border border-stone-200 bg-[#FAF8F4]/70 p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                        Band {vol.bandNumber} · {vol.level}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-stone-500">
                        {mt.examFormat}
                      </span>
                    </div>
                    <h3 className="font-['Playfair_Display',Georgia,serif] text-lg sm:text-xl font-bold text-stone-950">
                      {mt.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-y border-stone-200 py-2 text-xs text-stone-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
                    <span>Dauer: {mt.durationMinutes} Min.</span>
                  </span>
                  <span>Max. {mt.maxPoints} Punkte</span>
                  <span>Lesetext: „{mt.readingTitle}“</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-700">
                    <span className="inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                      <span>Lesen &amp; Grammatik ({mt.itemCount} Aufgaben)</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                      <span>Schreiben &amp; Sprechen</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onOpenExamCenter && (
                      <button
                        type="button"
                        data-testid={`model-exam-open-btn-${vol.level}`}
                        onClick={() => onOpenExamCenter(vol.level, preferredProvider)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-stone-900 hover:bg-stone-800 px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        <span>Prüfungstraining ({vol.level})</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onOpenCourseInquiry}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-3 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                    >
                      <span>Kurs anfragen</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
          <p className="text-xs sm:text-sm text-stone-600">
            Gezielte Prüfungsvorbereitung mit persönlichen Korrekturen durch {author}.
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

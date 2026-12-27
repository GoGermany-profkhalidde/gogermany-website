import {
  Check,
  ClipboardCheck,
  FileDown,
  MessageCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  buildLiveCoursePdfDocumentModel,
  buildLiveCoursesAdviceWhatsAppHref,
  LIVE_COURSE_PROGRAMS,
  type LiveCourseProgramInfo,
} from '../../utils/liveCourseCatalogLogic';
import { PUBLIC_ROUTE_PATHS } from '../../utils/publicRouteLogic';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';
import { LiveCourseInfoA4PrintPortal } from './LiveCourseInfoA4PrintPortal';

interface HomeLiveCoursesViewProps {
  onBack: () => void;
  onOpenPlacementTest: () => void;
}

export function HomeLiveCoursesView({
  onBack,
  onOpenPlacementTest,
}: HomeLiveCoursesViewProps) {
  const [printProgram, setPrintProgram] = useState<LiveCourseProgramInfo | null>(
    null
  );
  const previousTitleRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      document.body.classList.remove('gg-printing-live-course-info');
      if (previousTitleRef.current !== null) {
        document.title = previousTitleRef.current;
        previousTitleRef.current = null;
      }
    };
  }, []);

  const handleDownloadProgramPdf = (program: LiveCourseProgramInfo) => {
    setPrintProgram(program);
    const pdfModel = buildLiveCoursePdfDocumentModel(program);

    if (previousTitleRef.current === null) {
      previousTitleRef.current = document.title;
    }
    document.title = pdfModel.documentTitle;
    document.body.classList.add('gg-printing-live-course-info');

    const handleAfterPrint = () => {
      document.body.classList.remove('gg-printing-live-course-info');
      if (previousTitleRef.current !== null) {
        document.title = previousTitleRef.current;
        previousTitleRef.current = null;
      }
    };

    window.addEventListener('afterprint', handleAfterPrint, { once: true });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  return (
    <section
      data-testid="home-live-courses-view"
      aria-label="Deutsch online lernen – Live-Kurse mit Prof. Khalid"
      className="space-y-6"
    >
      {/* Kompakte Navigationszeile */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="live-courses-back-btn"
          onClick={onBack}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <span>← Zurück zur Startseite</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <DirectShareLinkButton
            path={PUBLIC_ROUTE_PATHS.onlineCourses}
            shareTitle="GoGermany · Deutsch online lernen"
            variant="dark"
            size="sm"
            showShareButton
            testId="live-courses-copy-link-btn"
          />

          <button
            type="button"
            data-testid="live-courses-open-placement-btn"
            onClick={onOpenPlacementTest}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#F87171]/40 bg-[#F87171]/10 hover:bg-[#F87171]/20 px-3.5 py-2 text-xs font-extrabold text-[#FCA5A5] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Einstufungstest gratis</span>
          </button>
        </div>
      </div>

      {/* Kurze, klare Überschrift (DE + AR) */}
      <div className="flex flex-wrap items-end justify-between gap-2 px-1">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Deutsch online lernen
          </h2>
          <p
            dir="rtl"
            lang="ar"
            className="text-sm sm:text-base font-bold text-[#FBBF24] text-left"
          >
            دورات أونلاين مباشرة مع الأستاذ خالد
          </p>
        </div>
        <p
          data-testid="live-courses-pricing-notice"
          className="text-xs sm:text-sm font-semibold text-slate-300"
        >
          Live-Gruppenkurse &amp; Prüfungsvorbereitung mit Prof. Khalid ·{' '}
          <span className="text-[#FBBF24] font-bold">
            Termine &amp; Preise nach Absprache
          </span>
        </p>
      </div>

      {/* Kompakte Kurskarten (4 Elemente pro Karte: Titel/Niveau, 3 kurze Stichpunkte, Zeit & Preis, WhatsApp + Kurs-PDF) */}
      <div
        data-testid="live-courses-compact-grid"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {LIVE_COURSE_PROGRAMS.map((program) => {
          const accentTextClass =
            program.accent === 'red'
              ? 'text-[#FCA5A5]'
              : program.accent === 'emerald'
                ? 'text-emerald-300'
                : 'text-[#FBBF24]';

          const cardBorderClass =
            program.accent === 'red'
              ? 'border-[#F87171]/30 hover:border-[#F87171]/60'
              : program.accent === 'emerald'
                ? 'border-emerald-400/30 hover:border-emerald-400/60'
                : 'border-white/12 hover:border-[#FBBF24]/55';

          return (
            <article
              key={program.id}
              data-testid={`live-course-card-${program.id}`}
              className={`flex flex-col justify-between gap-4 rounded-2xl border ${cardBorderClass} bg-[#1E293B]/95 p-5 transition-colors`}
            >
              <div className="space-y-4">
                {/* 1. Kurstitel & Niveau (DE + kurz AR) */}
                <div className="space-y-1">
                  <p className={`text-xs font-extrabold tracking-wide ${accentTextClass}`}>
                    {program.badgeDe}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug text-balance">
                    {program.titleDe}
                  </h3>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
                  >
                    {program.titleAr}
                  </p>
                </div>

                {/* 2. 2–3 ganz kurze Stichpunkte */}
                <ul className="space-y-1.5 text-sm text-slate-200 font-medium">
                  {program.shortHighlightsDe.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-3.5">
                {/* 3. Zeit & Preis: nach Absprache / حسب الاتفاق */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-400">
                    Zeit &amp; Preis
                  </span>
                  <span className="font-extrabold text-white">
                    {program.scheduleAndPriceDe}{' '}
                    <span className="text-slate-500 font-normal">/</span>{' '}
                    <span dir="rtl" lang="ar" className="text-[#FBBF24]">
                      {program.scheduleAndPriceAr}
                    </span>
                  </span>
                </div>

                {/* 4. Klarer WhatsApp-Button + optional Kurs-PDF */}
                <div className="flex flex-col gap-2">
                  <a
                    href={buildLiveCoursesAdviceWhatsAppHref(program.titleDe)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`course-whatsapp-btn-${program.id}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(22,163,74,0.26)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Jetzt per WhatsApp anfragen</span>
                  </a>

                  <button
                    type="button"
                    data-testid={`program-card-pdf-btn-${program.id}`}
                    aria-label={`Kurs-PDF herunterladen für ${program.titleDe}`}
                    onClick={() => handleDownloadProgramPdf(program)}
                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#0F172A]/90 hover:border-[#FBBF24]/60 hover:bg-[#17253D] px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                  >
                    <FileDown className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    <span>Kurs-PDF</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Kompakte direkte Kursanfrage (Termine & Preise nach Absprache) */}
      <div
        data-testid="live-courses-inquiry-bar"
        className="rounded-2xl border border-[#FBBF24]/25 bg-[#1E293B]/90 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="space-y-0.5">
          <p className="text-sm font-extrabold text-white">
            Persönliche Kursberatung · Termine &amp; Preise nach Absprache
          </p>
          <p dir="rtl" lang="ar" className="text-xs font-semibold text-[#FBBF24] text-left">
            استشارة شخصية ومواعيد وأسعار حسب الاتفاق مع الأستاذ خالد
          </p>
        </div>

        <a
          href={buildLiveCoursesAdviceWhatsAppHref('Deutsch Online-Kurs (Individuelle Anfrage)')}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="live-courses-general-whatsapp-btn"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_16px_rgba(22,163,74,0.28)] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Per WhatsApp anfragen</span>
        </a>
      </div>

      {/* Verstecktes A4-Briefpapier-Layout (nur für @media print bei Klick auf "Kurs-PDF") */}
      <LiveCourseInfoA4PrintPortal program={printProgram} />
    </section>
  );
}

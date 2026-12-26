import {
  Check,
  ClipboardCheck,
  FileDown,
  Lock,
  LogIn,
  MessageCircle,
  Video,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import {
  buildLiveCoursePdfDocumentModel,
  buildLiveCoursesAdviceWhatsAppHref,
  LIVE_COURSE_MATRIX,
  LIVE_COURSE_PROGRAMS,
  type LiveCourseProgramInfo,
} from '../../utils/liveCourseCatalogLogic';
import {
  countConfiguredMeetRooms,
  hasApprovedLiveCourseMeetAccess,
  type LiveCourseMeetRoomConfig,
  type LiveCourseMeetRoomDraft,
} from '../../utils/liveCourseMeetLogic';
import {
  fetchLiveCourseMeetRooms,
  LIVE_COURSE_MEET_UPDATED_EVENT,
  saveLiveCourseMeetRoom,
} from '../../utils/liveCourseMeetService';
import { resolvePlatformAccessState } from '../../utils/platformAuthGuard';
import { CourseMeetAccessBlock } from './CourseMeetAccessBlock';
import { LiveCourseInfoA4PrintPortal } from './LiveCourseInfoA4PrintPortal';

interface HomeLiveCoursesViewProps {
  currentUser?: UserProfile | null;
  onBack: () => void;
  onOpenPlacementTest: () => void;
  onOpenLogin?: (prompt?: string) => void;
}

export function HomeLiveCoursesView({
  currentUser,
  onBack,
  onOpenPlacementTest,
  onOpenLogin,
}: HomeLiveCoursesViewProps) {
  const [printProgram, setPrintProgram] = useState<LiveCourseProgramInfo | null>(
    null
  );
  const previousTitleRef = useRef<string | null>(null);

  const hasApprovedMeetAccess = hasApprovedLiveCourseMeetAccess(currentUser);
  const isAdmin = resolvePlatformAccessState(currentUser) === 'admin';
  const [meetRooms, setMeetRooms] = useState<
    Record<string, LiveCourseMeetRoomConfig>
  >({});

  useEffect(() => {
    let active = true;

    if (!hasApprovedMeetAccess) {
      setMeetRooms({});
      return () => {
        active = false;
      };
    }

    void fetchLiveCourseMeetRooms(currentUser).then((rooms) => {
      if (active) {
        setMeetRooms(rooms);
      }
    });

    const handleRoomsUpdated = (event: Event) => {
      if (!active || !hasApprovedMeetAccess) return;
      const customEvent = event as CustomEvent<{
        rooms?: Record<string, LiveCourseMeetRoomConfig>;
      }>;
      if (customEvent.detail?.rooms) {
        setMeetRooms(customEvent.detail.rooms);
      }
    };

    window.addEventListener(LIVE_COURSE_MEET_UPDATED_EVENT, handleRoomsUpdated);
    return () => {
      active = false;
      window.removeEventListener(
        LIVE_COURSE_MEET_UPDATED_EVENT,
        handleRoomsUpdated
      );
    };
  }, [
    hasApprovedMeetAccess,
    currentUser?.id,
    currentUser?.status,
    currentUser?.isApproved,
    currentUser?.role,
  ]);

  const handleSaveMeetRoom = async (
    courseId: string,
    draft: LiveCourseMeetRoomDraft
  ) => {
    const result = await saveLiveCourseMeetRoom(courseId, draft, currentUser);
    setMeetRooms((prev) => ({
      ...prev,
      [courseId]: result.room,
    }));
    return { savedToCloud: result.savedToCloud };
  };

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
        <p className="text-xs font-semibold text-slate-400">
          Live per Google Meet · Zeit &amp; Preis nach Absprache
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

      {/* Google-Meet-Zugang: Kompakter 1-Zeilen-Hinweis für Besucher ODER freigeschaltete Räume für Teilnehmer/Admin */}
      {hasApprovedMeetAccess ? (
        <div
          data-testid="live-meet-approved-section"
          className="space-y-3 border-t border-white/10 pt-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h3 className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-extrabold text-white">
              <Video className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>
                {isAdmin
                  ? 'Google Meet · Kurs-Links verwalten'
                  : 'Google Meet · Dein freigeschalteter Live-Zugang'}
              </span>
            </h3>
            <span className="text-xs font-bold text-emerald-300 tabular-nums">
              {countConfiguredMeetRooms(meetRooms)} aktive Links
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {LIVE_COURSE_MATRIX.map((course) => (
              <div
                key={course.id}
                data-testid={`live-matrix-row-${course.id}`}
                className="rounded-2xl border border-white/10 bg-[#1E293B]/80 p-4 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-sm font-extrabold text-white">
                    {course.titleDe}
                  </h4>
                  <span className="text-xs font-bold text-[#FBBF24] shrink-0">
                    {course.levelCode}
                  </span>
                </div>
                <CourseMeetAccessBlock
                  courseId={course.id}
                  courseTitleDe={course.titleDe}
                  currentUser={currentUser}
                  roomConfig={meetRooms[course.id] ?? null}
                  onSaveRoom={isAdmin ? handleSaveMeetRoom : undefined}
                  onOpenLogin={onOpenLogin}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          data-testid="live-meet-status-banner-locked"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0F172A]/85 px-4 py-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-bold text-white">Google Meet:</span> Nach deiner Anmeldung &amp; Freischaltung durch Prof. Khalid erscheint dein Link hier.{' '}
              <span dir="rtl" lang="ar" className="text-[#FBBF24] font-semibold">
                رابط Google Meet يظهر بعد التفعيل
              </span>
            </p>
          </div>

          {onOpenLogin && (
            <button
              type="button"
              data-testid="live-meet-login-shortcut-btn"
              onClick={() =>
                onOpenLogin(
                  'Melde dich an, um nach der Freischaltung deine Google-Meet-Links zu sehen.'
                )
              }
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-3.5 py-1.5 text-xs font-extrabold text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Anmelden</span>
            </button>
          )}
        </div>
      )}

      {/* Verstecktes A4-Briefpapier-Layout (nur für @media print bei Klick auf "Kurs-PDF") */}
      <LiveCourseInfoA4PrintPortal program={printProgram} />
    </section>
  );
}

import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import { DEFAULT_CONTACT_SETTINGS } from '../../utils/contactConfig';
import {
  buildCourseSelectionSummary,
  buildLiveCoursePdfDocumentModel,
  buildLiveCoursesAdviceWhatsAppHref,
  buildRegistrationWhatsAppHref,
  formatCoursePriceLabel,
  formatCourseScheduleLabel,
  getCoursesByCategory,
  getLiveCoursesTelegramHref,
  LIVE_COURSE_BY_ARRANGEMENT,
  LIVE_COURSE_LEVEL_OPTIONS,
  LIVE_COURSE_PAYMENT_METHODS,
  validateLiveCourseRegistration,
  type LiveCourseLevelOption,
  type LiveCourseMatrixItem,
  type LiveCoursePaymentMethod,
  type LiveCourseProgramInfo,
  type LiveCourseRegistrationInput,
} from '../../utils/liveCourseCatalogLogic';
import {
  submitLiveCourseRegistration,
  type SubmittedLiveCourseRegistration,
} from '../../utils/liveCourseRegistrationService';
import {
  countConfiguredMeetRooms,
  hasApprovedLiveCourseMeetAccess,
  LIVE_MEET_LOCKED_NOTICE,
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
import { LiveCourseProgramAccordion } from './LiveCourseProgramAccordion';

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
  const intensiveCourses = getCoursesByCategory('intensive-evening');
  const examPrepCourses = getCoursesByCategory('exam-prep');
  const telegramHref = getLiveCoursesTelegramHref();

  const formSectionRef = useRef<HTMLDivElement | null>(null);

  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [selectedCourseTitle, setSelectedCourseTitle] = useState<string>('');
  const [preferredScheduleNote, setPreferredScheduleNote] = useState<string>('');
  const [highlightForm, setHighlightForm] = useState(false);

  const [fullName, setFullName] = useState<string>(currentUser?.fullName ?? '');
  const [email, setEmail] = useState<string>(
    currentUser?.email && !currentUser.email.endsWith('@student.gogermany.eu')
      ? currentUser.email
      : ''
  );
  const [emailConfirm, setEmailConfirm] = useState<string>('');
  const [phoneWhatsapp, setPhoneWhatsapp] = useState<string>(
    currentUser?.phone ?? ''
  );
  const [currentLevel, setCurrentLevel] = useState<LiveCourseLevelOption>(
    currentUser?.targetLevel &&
      LIVE_COURSE_LEVEL_OPTIONS.includes(
        currentUser.targetLevel as LiveCourseLevelOption
      )
      ? (currentUser.targetLevel as LiveCourseLevelOption)
      : 'Weiß ich noch nicht'
  );
  const [paymentMethod, setPaymentMethod] = useState<LiveCoursePaymentMethod>(
    'Banküberweisung (Marokko)'
  );

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof LiveCourseRegistrationInput, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedLiveCourseRegistration | null>(null);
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

  const handleSelectCourseByMeta = (courseId: string, courseTitle: string) => {
    setSelectedCourseId(courseId);
    setSelectedCourseTitle(courseTitle);
    setSubmittedRecord(null);
    setSubmitError(null);
    setHighlightForm(true);

    window.setTimeout(() => {
      formSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);

    window.setTimeout(() => {
      setHighlightForm(false);
    }, 1600);
  };

  const handleSelectCourse = (course: LiveCourseMatrixItem) => {
    handleSelectCourseByMeta(course.id, course.titleDe);
  };

  const handleSelectProgram = (program: LiveCourseProgramInfo) => {
    handleSelectCourseByMeta(program.id, program.titleDe);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const payload: LiveCourseRegistrationInput = {
      selectedCourseTitle,
      preferredScheduleNote,
      courseId: selectedCourseId,
      slotId: 'nach-absprache',
      fullName,
      email,
      emailConfirm,
      phoneWhatsapp,
      currentLevel,
      paymentMethod,
    };

    const check = validateLiveCourseRegistration(payload);
    if (!check.ok) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const record = await submitLiveCourseRegistration(payload);
      setSubmittedRecord(record);
      window.setTimeout(() => {
        formSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Die Anmeldung konnte nicht verarbeitet werden. Bitte versuche es erneut.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewRegistration = () => {
    setSubmittedRecord(null);
    setSubmitError(null);
    setFieldErrors({});
  };

  const renderCourseRow = (course: LiveCourseMatrixItem) => {
    const isExam = course.category === 'exam-prep';
    const isCourseActive = selectedCourseId === course.id;
    const borderClass = isCourseActive
      ? 'border-[#FBBF24] shadow-[0_0_24px_rgba(251,191,36,0.16)]'
      : isExam
        ? 'border-[#F87171]/35 hover:border-[#F87171]/65'
        : 'border-white/12 hover:border-[#FBBF24]/50';

    const levelBadgeClass = isExam
      ? 'border-[#F87171]/40 bg-[#EF4444]/15 text-[#FCA5A5]'
      : course.accent === 'emerald'
        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
        : 'border-[#FBBF24]/40 bg-[#FBBF24]/15 text-[#FBBF24]';

    return (
      <article
        key={course.id}
        data-testid={`live-matrix-row-${course.id}`}
        className={`rounded-2xl border ${borderClass} bg-[#1E293B]/95 p-4 sm:p-5 transition-all space-y-3.5`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-black tracking-wide ${levelBadgeClass}`}
              >
                {course.levelCode}
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                {course.groupSizeDe}
              </span>
            </div>

            <h4 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
              {course.titleDe}
            </h4>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
            >
              {course.titleAr}
            </p>
          </div>

          <button
            type="button"
            data-testid={`select-course-${course.id}`}
            aria-pressed={isCourseActive}
            onClick={() => handleSelectCourse(course)}
            className={`inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
              isCourseActive
                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120] shadow-[0_6px_18px_rgba(251,191,36,0.28)]'
                : 'border-white/15 bg-[#0F172A]/90 text-slate-100 hover:border-[#FBBF24]/70 hover:bg-[#17253D]'
            }`}
          >
            {isCourseActive ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Ausgewählt</span>
              </>
            ) : (
              <>
                <span>Kurs anfragen</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        {/* Preis & Zeit / Termine: jeweils nach Absprache (DE + AR) */}
        <div className="border-t border-white/10 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-[#0F172A]/85 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Preis
              </p>
              <p className="font-display text-sm font-extrabold text-emerald-400">
                {formatCoursePriceLabel(course)}
              </p>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs font-bold text-[#FBBF24] shrink-0"
            >
              {course.priceLabelAr}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0F172A]/85 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Calendar className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                <span>Zeit / Termine</span>
              </p>
              <p className="font-display text-sm font-extrabold text-slate-100">
                {formatCourseScheduleLabel(course)}
              </p>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs font-bold text-[#FBBF24] shrink-0"
            >
              {course.scheduleLabelAr}
            </p>
          </div>
        </div>

        {/* Google Meet Link-Integration (kein iframe-Embed; streng freigabegeschützt) */}
        <CourseMeetAccessBlock
          courseId={course.id}
          courseTitleDe={course.titleDe}
          currentUser={currentUser}
          roomConfig={hasApprovedMeetAccess ? meetRooms[course.id] : null}
          onSaveRoom={isAdmin ? handleSaveMeetRoom : undefined}
          onOpenLogin={onOpenLogin}
        />
      </article>
    );
  };

  return (
    <section
      data-testid="home-live-courses-view"
      aria-label="Deutsch online lernen – Live-Gruppenkurse mit Prof. Khalid"
      className="space-y-6"
    >
      {/* 1. KLARER ZURÜCK-BUTTON OBEN */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="live-courses-back-btn"
          onClick={onBack}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/55 px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
        >
          <span>← Zurück zur Startseite</span>
        </button>

        <button
          type="button"
          data-testid="live-courses-open-placement-btn"
          onClick={onOpenPlacementTest}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#F87171]/40 bg-[#F87171]/10 hover:bg-[#F87171]/20 px-3.5 py-2 text-xs font-extrabold text-[#FCA5A5] hover:text-white transition-colors cursor-pointer"
        >
          <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Niveau unsicher? Einstufungstest gratis</span>
        </button>
      </div>

      {/* 2. ÜBERSCHRIFT & KURZINFO (DE + AR) */}
      <div className="rounded-2xl border border-[#FBBF24]/35 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.34)] space-y-4">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#FBBF24] border border-[#FBBF24]/35">
            <Video className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1 min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
              GOGERMANY LIVE-AKADEMIE · PROF. KHALID
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
              Deutsch online lernen – Live-Gruppenkurse
            </h2>
            <p
              dir="rtl"
              lang="ar"
              className="text-sm sm:text-base font-bold text-[#FBBF24] text-left leading-snug"
            >
              تعلم الألمانية أونلاين – دروس مباشرة في مجموعات صغيرة
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-200 font-medium">
          Direkter Live-Unterricht mit Prof. Khalid in kleinen Gruppen (A1–C2 &amp; Prüfungstraining).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0F172A]/85 px-3 py-2.5 text-slate-200 font-semibold">
            <Users className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>Kleine Gruppen (6–10 TN)</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0F172A]/85 px-3 py-2.5 text-slate-200 font-semibold">
            <Video className="h-4 w-4 text-[#F87171] shrink-0" aria-hidden="true" />
            <span>Live + Aufzeichnung &amp; PDF</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0F172A]/85 px-3 py-2.5 text-slate-200 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Zeiten &amp; Preise nach Absprache</span>
          </div>
        </div>

        {/* Kompakte Google-Meet-Zugangsinfo (freigeschaltet vs. geschützt) */}
        {hasApprovedMeetAccess ? (
          <div
            data-testid="live-meet-status-banner-approved"
            className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300">
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAdmin
                    ? 'Admin-Modus · Google-Meet-Links pro Kurs verwalten'
                    : 'Google-Meet-Live-Zugang für deinen Account freigeschaltet'}
                </span>
              </span>
              <span className="text-[11px] font-bold text-slate-300 tabular-nums">
                {countConfiguredMeetRooms(meetRooms)} aktive Meet-Links
              </span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {isAdmin
                ? 'Klicke unten bei jedem Kurs auf „Meet-Link bearbeiten“, um Google-Meet-Link, nächsten Termin („nach Absprache“) und Gruppen-Hinweis zu speichern.'
                : 'Unten bei deinem Kurs findest du den direkten Button „Google Meet öffnen“ (neuer Tab) sowie den Kopier-Button für den Link.'}
            </p>
          </div>
        ) : (
          <div
            data-testid="live-meet-status-banner-locked"
            className="rounded-xl border border-[#FBBF24]/30 bg-[#0F172A]/85 px-4 py-3 space-y-1.5"
          >
            <p className="text-xs font-extrabold text-[#FBBF24]">
              {LIVE_MEET_LOCKED_NOTICE.badgeDe}
            </p>
            <p className="text-xs text-slate-200 leading-relaxed">
              {LIVE_MEET_LOCKED_NOTICE.bodyDe}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs font-semibold text-[#FBBF24]/95 text-right border-t border-white/10 pt-1.5"
            >
              {LIVE_MEET_LOCKED_NOTICE.bodyAr}
            </p>
          </div>
        )}
      </div>

      {/* 2B. AUFKLAPPBARE INFO-BOX FÜR JEDEN DER 4 LIVE-KURSE (DE + AR) */}
      <LiveCourseProgramAccordion
        selectedCourseId={selectedCourseId}
        onInquireProgram={handleSelectProgram}
        onDownloadProgramPdf={handleDownloadProgramPdf}
      />

      {/* Verstecktes A4-Briefpapier-Layout (nur für @media print) */}
      <LiveCourseInfoA4PrintPortal program={printProgram} />

      {/* 3A. KATEGORIE 1: LIVE-INTENSIV & ABENDKURSE (A1–C2) */}
      <div
        data-testid="live-category-intensive"
        className="space-y-3.5"
      >
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div className="space-y-0.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
              Kategorie 1 · Alle Niveaus
            </p>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
              Live-Intensiv &amp; Abendkurse (A1–C2)
            </h3>
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left">
              دورات مكثفة ومسائية مباشرة لجميع المستويات (A1–C2)
            </p>
          </div>
          <span className="text-[11px] font-semibold text-slate-400">
            Preise &amp; Termine: nach Absprache
          </span>
        </div>

        <div className="space-y-3">
          {intensiveCourses.map(renderCourseRow)}
        </div>
      </div>

      {/* 3B. KATEGORIE 2: PRÜFUNGSVORBEREITUNG (LIVE-TRAINING) */}
      <div
        data-testid="live-category-exam-prep"
        className="space-y-3.5 pt-1"
      >
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div className="space-y-0.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F87171]">
              Kategorie 2 · Zertifikatstraining
            </p>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
              Prüfungsvorbereitung (Live-Training)
            </h3>
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left">
              التحضير المباشر لامتحانات telc و Goethe و ÖSD
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FCA5A5]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Schriftlich &amp; Mündlich live</span>
          </span>
        </div>

        <div className="space-y-3">
          {examPrepCourses.map(renderCourseRow)}
        </div>
      </div>

      {/* 4. DIREKTES ANMELDEFORMULAR ("JETZT PLATZ SICHERN") ODER 5. BESTÄTIGUNGSBOX */}
      <div
        ref={formSectionRef}
        id="live-course-registration-form"
        className="scroll-mt-24 pt-2"
      >
        {submittedRecord ? (
          /* 5. BESTÄTIGUNGSBOX (DE + AR) NACH DEM ABSENDEN */
          <div
            data-testid="live-course-confirmation-box"
            role="status"
            aria-live="polite"
            className="rounded-2xl border-2 border-emerald-400/55 bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_16px_40px_rgba(16,185,129,0.16)] space-y-5"
          >
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/40">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <span className="inline-flex items-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">
                  Anmeldung eingegangen · Ref. {submittedRecord.referenceCode}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Vielen Dank, {submittedRecord.fullName}!
                </h3>
              </div>
            </div>

            {/* Zweisprachiger Bestätigungshinweis DE + AR */}
            <div className="rounded-xl border border-white/10 bg-[#0F172A]/85 p-4 space-y-3">
              <p className="text-sm leading-relaxed text-slate-100 font-medium">
                Deine Anmeldung ist bei GoGermany eingegangen. Dein Kursplatz wird nach kurzer
                Bestätigung per WhatsApp bzw. Zahlungseingang persönlich von Prof. Khalid
                freigeschaltet.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-white/10 pt-3 text-sm leading-relaxed font-semibold text-[#FBBF24] text-right"
              >
                شكراً لتسجيلك في منصة GoGermany! لقد تم استلام طلبك بنجاح. سيتم تأكيد مقعدك
                وتفعيله شخصياً من طرف الأستاذ خالد بعد تأكيد قصير عبر واتساب أو بعد الدفع.
              </p>
            </div>

            {/* Übersicht der eingereichten Daten */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              <div className="rounded-xl border border-white/10 bg-[#0F172A]/70 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Kurs &amp; Wunschzeit (nach Absprache)
                </dt>
                <dd className="font-extrabold text-[#FBBF24] mt-0.5">
                  {submittedRecord.courseSelection}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F172A]/70 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Zahlungsart
                </dt>
                <dd className="font-bold text-white mt-0.5">
                  {submittedRecord.paymentMethod}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F172A]/70 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Aktuelles Niveau
                </dt>
                <dd className="font-bold text-white mt-0.5">
                  {submittedRecord.currentLevel}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F172A]/70 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Telefon / WhatsApp
                </dt>
                <dd className="font-bold text-white mt-0.5">
                  {submittedRecord.phoneWhatsapp}
                </dd>
              </div>
            </dl>

            {/* Direkte WhatsApp-Bestätigung + weitere Aktionen */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildRegistrationWhatsAppHref(submittedRecord)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="live-confirmation-whatsapp-btn"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(22,163,74,0.3)] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Platz jetzt per WhatsApp bestätigen</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleNewRegistration}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer"
              >
                <span>Weitere Anmeldung ausfüllen</span>
              </button>

              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-transparent hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <span>← Zurück zur Startseite</span>
              </button>
            </div>
          </div>
        ) : (
          /* 4. ANMELDEFORMULAR ("JETZT PLATZ SICHERN") */
          <div
            data-testid="live-course-registration-card"
            className={`rounded-2xl border bg-[#1E293B]/95 p-5 sm:p-6 shadow-[0_14px_36px_rgba(0,0,0,0.36)] transition-all space-y-5 ${
              highlightForm
                ? 'border-[#FBBF24] ring-2 ring-[#FBBF24]/50'
                : 'border-[#FBBF24]/35'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
                  DIREKTE KURSANMELDUNG
                </p>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                Jetzt Platz sichern
              </h3>
              <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left">
                احجز مقعدك الآن في الدورة المباشرة مع الأستاذ خالد
              </p>
            </div>

            {/* Zweisprachiger Hinweis zu Zeiten & Preisen nach Absprache */}
            <div
              data-testid="live-arrangement-notice"
              className="rounded-xl border border-[#FBBF24]/25 bg-[#0F172A]/85 p-3.5 sm:p-4 space-y-2"
            >
              <p className="text-xs sm:text-sm leading-relaxed text-slate-100 font-medium">
                {LIVE_COURSE_BY_ARRANGEMENT.noticeDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-white/10 pt-2 text-xs sm:text-sm leading-relaxed font-semibold text-[#FBBF24] text-right"
              >
                {LIVE_COURSE_BY_ARRANGEMENT.noticeAr}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              {/* Optionaler Hinweis, falls oben ein Kurs angeklickt wurde */}
              {selectedCourseTitle && (
                <div
                  data-testid="live-selected-course-banner"
                  className="flex items-center justify-between gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="font-bold text-emerald-200">
                    Gewählter Kurs:{' '}
                    <strong className="text-white">{selectedCourseTitle}</strong>{' '}
                    <span className="text-emerald-300/90">(nach Absprache)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCourseId('');
                      setSelectedCourseTitle('');
                    }}
                    className="text-xs font-bold text-slate-300 hover:text-white underline cursor-pointer shrink-0"
                  >
                    Entfernen
                  </button>
                </div>
              )}

              {/* Feld 1 (OPTIONAL): Wunschzeit / Hinweis (nach Absprache) */}
              <div className="space-y-1.5">
                <label
                  htmlFor="live-reg-schedule-note"
                  className="block text-xs sm:text-sm font-extrabold text-slate-100"
                >
                  Wunschzeit / Hinweis (nach Absprache){' '}
                  <span className="text-[11px] font-semibold text-slate-400">
                    (optional)
                  </span>
                </label>
                <input
                  id="live-reg-schedule-note"
                  data-testid="live-reg-schedule-note-input"
                  type="text"
                  value={preferredScheduleNote}
                  onChange={(e) => setPreferredScheduleNote(e.target.value)}
                  placeholder="z. B. Abends ab 19 Uhr, Wochenende oder Einzeltraining (optional)..."
                  className="w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] transition-colors"
                />
              </div>

              {/* Feld 2 & Feld 4: Vorname & Nachname + Telefon/WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="live-reg-fullname"
                    className="block text-xs sm:text-sm font-extrabold text-slate-100"
                  >
                    Vorname &amp; Nachname <span className="text-[#F87171]">*</span>
                  </label>
                  <input
                    id="live-reg-fullname"
                    data-testid="live-reg-fullname-input"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="z. B. Youssef El Amrani"
                    className={`w-full rounded-xl border bg-[#0F172A] px-3.5 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                      fieldErrors.fullName ? 'border-[#EF4444]' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="live-reg-phone"
                    className="block text-xs sm:text-sm font-extrabold text-slate-100"
                  >
                    Telefon / WhatsApp-Nummer <span className="text-[#F87171]">*</span>
                  </label>
                  <input
                    id="live-reg-phone"
                    data-testid="live-reg-phone-input"
                    type="tel"
                    autoComplete="tel"
                    value={phoneWhatsapp}
                    onChange={(e) => {
                      setPhoneWhatsapp(e.target.value);
                      setFieldErrors((prev) => ({ ...prev, phoneWhatsapp: undefined }));
                    }}
                    placeholder="+212 6..."
                    className={`w-full rounded-xl border bg-[#0F172A] px-3.5 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                      fieldErrors.phoneWhatsapp ? 'border-[#EF4444]' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.phoneWhatsapp && (
                    <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                      {fieldErrors.phoneWhatsapp}
                    </p>
                  )}
                </div>
              </div>

              {/* Feld 3: E-Mail-Adresse + optionales Bestätigungsfeld */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="live-reg-email"
                    className="block text-xs sm:text-sm font-extrabold text-slate-100"
                  >
                    E-Mail-Adresse <span className="text-[#F87171]">*</span>
                  </label>
                  <input
                    id="live-reg-email"
                    data-testid="live-reg-email-input"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@beispiel.de"
                    className={`w-full rounded-xl border bg-[#0F172A] px-3.5 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                      fieldErrors.email ? 'border-[#EF4444]' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="live-reg-email-confirm"
                    className="block text-xs sm:text-sm font-extrabold text-slate-200"
                  >
                    E-Mail bestätigen{' '}
                    <span className="text-[11px] font-semibold text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="live-reg-email-confirm"
                    data-testid="live-reg-email-confirm-input"
                    type="email"
                    autoComplete="email"
                    value={emailConfirm}
                    onChange={(e) => {
                      setEmailConfirm(e.target.value);
                      setFieldErrors((prev) => ({ ...prev, emailConfirm: undefined }));
                    }}
                    placeholder="E-Mail erneut eingeben"
                    className={`w-full rounded-xl border bg-[#0F172A] px-3.5 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                      fieldErrors.emailConfirm ? 'border-[#EF4444]' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.emailConfirm && (
                    <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                      {fieldErrors.emailConfirm}
                    </p>
                  )}
                </div>
              </div>

              {/* Feld 5: Aktuelles Niveau (Dropdown) */}
              <div className="space-y-1.5">
                <label
                  htmlFor="live-reg-level"
                  className="block text-xs sm:text-sm font-extrabold text-slate-100"
                >
                  Aktuelles Niveau <span className="text-[#F87171]">*</span>
                </label>
                <select
                  id="live-reg-level"
                  data-testid="live-reg-level-select"
                  value={currentLevel}
                  onChange={(e) =>
                    setCurrentLevel(e.target.value as LiveCourseLevelOption)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                >
                  {LIVE_COURSE_LEVEL_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl} className="bg-[#0F172A] text-white">
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              {/* Feld 6: Zahlungsart (Auswahl-Chips) */}
              <div className="space-y-2">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-100">
                  <CreditCard className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>
                    Zahlungsart wählen <span className="text-[#F87171]">*</span>
                  </span>
                </span>
                <div
                  role="radiogroup"
                  aria-label="Zahlungsart wählen"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                >
                  {LIVE_COURSE_PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-testid={`payment-chip-${method.id}`}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] space-y-1 ${
                          active
                            ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-white shadow-[0_0_20px_rgba(251,191,36,0.16)]'
                            : 'border-white/12 bg-[#0F172A]/85 text-slate-200 hover:border-[#FBBF24]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-[13px] font-extrabold leading-snug">
                            {method.labelDe}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1120]'
                                : 'border-slate-500'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="text-[11px] font-bold text-[#FBBF24] text-left"
                        >
                          {method.labelAr}
                        </p>
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {method.hintDe}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#EF4444]/45 bg-[#EF4444]/15 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#FCA5A5]"
                >
                  {submitError}
                </div>
              )}

              {/* Submit-Button + direkter WhatsApp-Beratungs-Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 border-t border-white/10">
                <button
                  type="submit"
                  data-testid="live-reg-submit-btn"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] disabled:opacity-60 px-5 py-3 text-sm font-black text-[#0B1120] shadow-[0_8px_22px_rgba(251,191,36,0.28)] transition-colors cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Anmeldung wird übermittelt...'
                      : 'Verbindlich anfragen / Anmelden'}
                  </span>
                </button>

                <a
                  href={buildLiveCoursesAdviceWhatsAppHref(
                    buildCourseSelectionSummary(selectedCourseTitle, preferredScheduleNote)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="live-reg-whatsapp-advice-btn"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(22,163,74,0.26)] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Fragen? Direkt per WhatsApp schreiben</span>
                </a>
              </div>

              {/* Dezente Zusatz-Kontakte */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                <span>
                  Persönliche Freischaltung &amp; Zahlungsdetails direkt durch Prof. Khalid.
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-sky-300 hover:text-white transition-colors"
                  >
                    <Send className="h-3 w-3" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={`mailto:${DEFAULT_CONTACT_SETTINGS.email}?subject=${encodeURIComponent(
                      'GoGermany Live-Online-Kurs Anfrage'
                    )}`}
                    className="inline-flex items-center gap-1 font-bold text-slate-300 hover:text-[#FBBF24] transition-colors"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    <span>{DEFAULT_CONTACT_SETTINGS.email}</span>
                  </a>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

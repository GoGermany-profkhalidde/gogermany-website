import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  FolderLock,
  Globe,
  GraduationCap,
  Lock,
  LogIn,
  Mic,
  Phone,
  Settings2,
  UserPlus,
} from 'lucide-react';
import { useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import {
  canAccessExamCenter,
  canAccessLearningCenter,
  canAccessLevel,
  computeLevelStats,
} from '../utils/examLogic';
import { t } from '../utils/i18n';
import { ApprovalNotificationBanner } from './ApprovalNotificationBanner';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';
import { OnboardingVideoModal } from './OnboardingVideoModal';
import { UserProfileBar } from './UserProfileBar';

import type { DeutschlandSectionId } from '../types/deutschlandCenter';
import type { LearningCenterLevel } from '../types/learningCenter';

interface WelcomeScreenProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  unreadNotifications: number;
  visitorSummary: PublicVisitorSummary;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  onChangeLang: (lang: UiLanguage) => void;
  onToggleNotifications: () => void;
  onOpenVisitorDetails: () => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onOpenC2Level?: () => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level?: LearningCenterLevel) => void;
  onOpenExamCenter?: (level?: LearningCenterLevel) => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenVipPortal?: () => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
  dismissingApprovalNotification?: boolean;
  onDismissApprovalNotification?: () => void | Promise<void>;
}

const LEVEL_META: {
  level: LearningCenterLevel;
  examLevel?: ExamLevel;
  accentClass: string;
  titleDe: string;
  titleAr: string;
  descDe: string;
  descAr: string;
}[] = [
  {
    level: 'A1',
    examLevel: 'A1',
    accentClass: 'text-white',
    titleDe: 'Anfänger · Start Deutsch 1',
    titleAr: 'المستوى التأسيسي A1',
    descDe: 'Erste Grundlagen für Alltag, Einkaufen, Termine & einfache Gespräche.',
    descAr: 'أساسيات الحياة اليومية والتسوق والمواعيد والمحادثات البسيطة.',
  },
  {
    level: 'A2',
    examLevel: 'A2',
    accentClass: 'text-sky-300',
    titleDe: 'Grundlagen Alltag & Beruf',
    titleAr: 'أساسيات الحياة اليومية A2',
    descDe: 'Sichere Verständigung in Beruf, Freizeit, Reisen, E-Mails & Terminen.',
    descAr: 'تواصل واثق في العمل وأوقات الفراغ والسفر والرسائل اليومية.',
  },
  {
    level: 'B1',
    examLevel: 'B1',
    accentClass: 'text-white',
    titleDe: 'Mittelstufe · Zertifikat',
    titleAr: 'المستوى المتوسط B1',
    descDe: 'Goethe, telc & ÖSD B1 mit Argumentieren, Grammatik & Simulationen.',
    descAr: 'تحضير كامل لغوته وtelc وÖSD مع القواعد والمحادثة والمحاكاة.',
  },
  {
    level: 'B2',
    examLevel: 'B2',
    accentClass: 'text-[#F87171]',
    titleDe: 'Beruf, Ausbildung & Alltag',
    titleAr: 'المتوسط المتقدم B2',
    descDe: 'Goethe, telc & ÖSD B2 mit Sachtexten, Hören, Schreiben & Debatten.',
    descAr: 'تحضير احترافي لـ B2 للدراسة والتدريب المهني والعمل بألمانيا.',
  },
  {
    level: 'C1',
    examLevel: 'C1',
    accentClass: 'text-[#FBBF24]',
    titleDe: 'Hochschule & Fachsprache',
    titleAr: 'مستوى الجامعة والعمل C1',
    descDe: 'Akademische Texte, Erörterung, C1 Hochschule & komplexe Hörbeiträge.',
    descAr: 'نصوص أكاديمية ومناقشات معمقة ومواضيع جامعية ومهنية متقدمة.',
  },
  {
    level: 'C2',
    accentClass: 'text-emerald-300',
    titleDe: 'Nahezu muttersprachlich',
    titleAr: 'الإتقان المتقدم C2',
    descDe: 'Stilistik, Rhetorik, Wissenschaftssprache, Goethe GDS, telc & ÖSD C2.',
    descAr: 'الأسلوب الرفيع والخطابة واللغة العلمية والتحضير لامتحانات C2.',
  },
];

export function WelcomeScreen({
  exercises,
  progressMap,
  unreadNotifications,
  visitorSummary,
  currentUser,
  lang,
  onChangeLang,
  onToggleNotifications,
  onOpenVisitorDetails,
  onOpenLevelProviders,
  onOpenC2Level,
  onSelectExtraLevel,
  onOpenLearningCenter,
  onOpenExamCenter,
  onOpenDeutschlandCenter,
  onOpenVideoStudio,
  onOpenDictationTrainer,
  onOpenPronunciationTrainer,
  onOpenVipPortal,
  onOpenRegister,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
  dismissingApprovalNotification = false,
  onDismissApprovalNotification,
}: WelcomeScreenProps) {
  const [showOnboardingVideo, setShowOnboardingVideo] = useState(false);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const isAdmin = Boolean(
    currentUser && (currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin')
  );

  const isLevelUnlocked = (level: LearningCenterLevel): boolean =>
    canAccessLevel(level, Boolean(currentUser), currentUser?.role, {
      status: currentUser?.status,
      allowedLevels: currentUser?.allowedLevels,
    });

  const learningCenterUnlocked = canAccessLearningCenter(
    Boolean(currentUser),
    currentUser?.role,
    {
      status: currentUser?.status,
      allowLearningCenter: currentUser?.allowLearningCenter,
    }
  );

  const examCenterUnlocked = canAccessExamCenter(
    Boolean(currentUser),
    currentUser?.role,
    {
      status: currentUser?.status,
      allowExamCenter: currentUser?.allowExamCenter,
    }
  );

  const unlockedCount = LEVEL_META.filter((item) => isLevelUnlocked(item.level)).length;

  const handleOpenLevel = (item: (typeof LEVEL_META)[number]) => {
    if (item.examLevel) {
      onOpenLevelProviders(item.examLevel);
    } else if (onOpenC2Level) {
      onOpenC2Level();
    } else {
      onOpenLearningCenter(item.level);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white">
      <div>
        {/* Deep Midnight Navy Top Bar matching GoGermany Brand Reference */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-5 sm:py-3.5 xl:px-6">
            <div className="shrink-0">
              <BrandLogo variant="dark" showSubtitle={false} size="sm" />
            </div>

            <nav
              aria-label="Niveaus A1 bis C2"
              className="hidden items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-200 xl:gap-2.5 xl:text-xs lg:flex"
            >
              {LEVEL_META.map((item) => {
                const locked = !isLevelUnlocked(item.level);
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`nav-level-${item.level}`}
                    onClick={() => handleOpenLevel(item)}
                    title={
                      locked
                        ? `${item.level} — ${t(lang, 'levelLockedNotReleased')}`
                        : `${item.level} — ${t(lang, 'levelOpenNow')}`
                    }
                    className={`inline-flex items-center gap-0.5 xl:gap-1 transition-colors whitespace-nowrap shrink-0 ${
                      locked
                        ? 'text-slate-400 hover:text-amber-300'
                        : 'text-slate-100 hover:text-[#FBBF24]'
                    }`}
                  >
                    {locked && (
                      <Lock className="h-2.5 w-2.5 xl:h-3 xl:w-3 text-[#FBBF24]/80" aria-hidden="true" />
                    )}
                    <span>{item.level}</span>
                  </button>
                );
              })}

              <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0" />

              {onOpenExamCenter && (
                <button
                  type="button"
                  data-testid="nav-exam-center-btn"
                  data-locked={examCenterUnlocked ? 'false' : 'true'}
                  onClick={() => onOpenExamCenter('B1')}
                  title={
                    examCenterUnlocked
                      ? lang === 'ar'
                        ? 'مركز الامتحانات A1–C2 مفتوح'
                        : 'Prüfungszentrum A1–C2 freigegeben'
                      : lang === 'ar'
                        ? 'مغلق حتى تأكيد الأستاذ خالد'
                        : 'Gesperrt bis zur Bestätigung durch Prof. Khalid'
                  }
                  className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
                    examCenterUnlocked
                      ? 'text-[#FBBF24] hover:text-amber-200'
                      : 'text-amber-300/85 hover:text-[#FBBF24]'
                  }`}
                >
                  {!examCenterUnlocked && (
                    <Lock className="h-3 w-3 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  )}
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'الامتحانات' : 'Prüfungszentrum'}</span>
                </button>
              )}

              {onOpenDeutschlandCenter && (
                <button
                  type="button"
                  data-testid="nav-deutschland-center-btn"
                  onClick={() => onOpenDeutschlandCenter('karriere-hub')}
                  className="inline-flex items-center gap-1 text-emerald-300 transition-colors hover:text-emerald-200 whitespace-nowrap shrink-0"
                >
                  <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مركز ألمانيا' : 'Deutschland-Zentrum'}</span>
                </button>
              )}

              {onOpenPronunciationTrainer && (
                <button
                  type="button"
                  data-testid="nav-pronunciation-trainer-btn"
                  onClick={onOpenPronunciationTrainer}
                  className="inline-flex items-center gap-1 text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap shrink-0"
                >
                  <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مدرب النطق' : 'Sprechtrainer'}</span>
                </button>
              )}

              <a
                href="#kontakt"
                data-testid="nav-contact-link"
                onClick={(e) => {
                  const target = document.getElementById('kontakt');
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="hidden xl:inline-flex items-center gap-1 text-slate-100 transition-colors hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تواصل معنا' : 'Kontakt'}</span>
              </a>
            </nav>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {/* Bilingual DE / العربية Switcher */}
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                aria-label="Sprache wechseln"
                data-testid="lang-toggle-btn"
                className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2 sm:px-2.5 text-xs font-bold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Globe className="hidden sm:block h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span className="sm:hidden">{lang === 'de' ? 'AR' : 'DE'}</span>
                <span className="hidden sm:inline">{lang === 'de' ? 'العربية' : 'Deutsch'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={t(lang, 'notifications')}
                title={t(lang, 'notifications')}
                className="relative inline-flex h-8 sm:h-9 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0 sm:px-2.5"
              >
                <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24]" aria-hidden="true" />
                <span className="hidden 2xl:inline">{t(lang, 'notifications')}</span>
                {unreadNotifications > 0 && (
                  <span className="font-mono text-[11px] font-bold text-[#FBBF24] tabular-nums">
                    ({unreadNotifications})
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenLearningCenter()}
                data-testid="open-learning-center-btn"
                data-locked={learningCenterUnlocked ? 'false' : 'true'}
                title={
                  learningCenterUnlocked
                    ? 'Deutsch-Lernzentrum A1–C2 freigegeben'
                    : 'Erst nach Bestätigung durch Prof. Khalid freigegeben'
                }
                aria-label="Deutsch-Lernzentrum A1–C2 | مركز تعلم اللغة الألمانية"
                className="hidden sm:inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/60 bg-[#C81E1E] px-2 sm:px-2.5 text-[11px] sm:text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0"
              >
                {!learningCenterUnlocked ? (
                  <Lock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                ) : (
                  <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                )}
                <span className="2xl:hidden">Lernzentrum</span>
                <span className="hidden 2xl:inline">
                  Lernzentrum A1–C2
                </span>
              </button>

              <UserProfileBar
                currentUser={currentUser}
                lang={lang}
                onOpenRegister={onOpenRegister}
                onOpenProfile={onOpenProfile}
                onOpenAdminFolder={onOpenAdminFolder}
                onLogout={onLogout}
              />
            </div>
          </div>
        </header>

        <main className="pb-12 pt-6 sm:pt-7 space-y-8">
          {onDismissApprovalNotification && (
            <ApprovalNotificationBanner
              currentUser={currentUser}
              dismissing={dismissingApprovalNotification}
              onDismiss={onDismissApprovalNotification}
            />
          )}
          {/* Centered GoGermany Emblem Hero + Symmetrical Left Deutschland-Zentrum Card & Right VIP Card on Desktop */}
          <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 xl:min-h-[332px]">
            <section className="mx-auto max-w-3xl xl:max-w-[660px] 2xl:max-w-3xl text-center space-y-4">
              <div className="flex justify-center">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany – Deutsch lernen mit Prof. Khalid"
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-[0_0_32px_rgba(251,191,36,0.28)]"
                />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FBBF24]">
                {lang === 'ar'
                  ? 'تعلم الألمانية مع الأستاذ خالد · التفعيل بعد تأكيد المشرف'
                  : 'DEUTSCH LERNEN MIT PROF. KHALID · FREIGABE NACH BESTÄTIGUNG'}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight break-words">
                {lang === 'ar' ? (
                  <>
                    مرحباً بكم في{' '}
                    <span className="text-[#F87171]">GO</span>
                    <span>GERMANY</span>
                  </>
                ) : (
                  <>
                    Willkommen bei{' '}
                    <span className="text-[#F87171]">GO</span>
                    <span>GERMANY</span>
                  </>
                )}
              </h1>

              {/* Signature German-Flag Accent Bar */}
              <div
                aria-hidden="true"
                className="mx-auto h-1 w-28 rounded-full bg-gradient-to-r from-slate-700 via-[#DC2626] to-[#FBBF24]"
              />

              <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                {lang === 'ar'
                  ? 'يُفتح مركز تعلم اللغة الألمانية (30 قسماً · مكتبة المواضيع A1–C2) ومركز الامتحانات A1–C2 (Goethe · telc · ÖSD) وجميع المستويات A1–C2 بعد التسجيل وتأكيد الأستاذ خالد.'
                  : 'Das Deutsch-Lernzentrum (30 Bereiche · Themenbibliothek A1–C2), das Prüfungszentrum A1–C2 (Goethe · telc · ÖSD) sowie alle Sprachniveaus A1 bis C2 werden nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.'}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:hidden">
                {onOpenPronunciationTrainer && (
                  <button
                    type="button"
                    data-testid="mobile-pronunciation-trainer-btn"
                    onClick={onOpenPronunciationTrainer}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-xs sm:text-sm font-bold text-sky-200 transition-colors hover:border-sky-300 hover:text-white"
                  >
                    <Mic className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'مدرب النطق والمحادثة' : 'Aussprache & Sprechtrainer'}</span>
                  </button>
                )}

                <a
                  href="#kontakt"
                  data-testid="mobile-contact-jump-link"
                  onClick={(e) => {
                    const target = document.getElementById('kontakt');
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تواصل معنا · Prof. Khalid' : 'Kontakt · Prof. Khalid'}</span>
                </a>
              </div>
            </section>

            {/* Symmetrical Hero Side Cards: Left Deutschland-Zentrum Karriere Card & Right VIP Card */}
            <div className="mx-auto mt-6 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2 xl:contents">
              {onOpenDeutschlandCenter && (
                <div className="w-full xl:absolute xl:left-6 xl:top-[102px] xl:mt-0 xl:w-[272px]">
                  <button
                    type="button"
                    data-testid="hero-deutschland-karriere-card"
                    onClick={() => onOpenDeutschlandCenter('karriere-hub')}
                    className="group relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border border-emerald-400/65 bg-gradient-to-br from-[#0D2136] via-[#112A3E] to-[#0B1426] p-4 text-left shadow-[0_14px_38px_rgba(16,185,129,0.22)] transition-all hover:-translate-y-0.5 hover:border-[#FBBF24] hover:shadow-[0_18px_46px_rgba(16,185,129,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 xl:min-h-[224px]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-300 to-[#FBBF24]"
                    />

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/50 transition-transform group-hover:scale-105">
                        <Compass className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-right text-[10px] font-extrabold uppercase tracking-[0.14em] text-emerald-300">
                        NEU · MAROKKO &amp; INTERNATIONAL
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-display text-[15px] font-extrabold leading-snug text-white group-hover:text-emerald-200 transition-colors">
                        Ausbildung, Studium &amp; Arbeit in Deutschland
                      </p>
                      <p
                        dir="rtl"
                        className="text-right text-xs font-bold leading-snug text-[#FDE68A]"
                      >
                        التكوين المهني، الدراسة والعمل في ألمانيا
                      </p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        Offizielle Wege, Portale, Adressen &amp; Interview-Trainer
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-2 text-xs font-bold text-emerald-300 group-hover:text-[#FBBF24] transition-colors">
                      <span>
                        {lang === 'ar'
                          ? 'اكتشف وقدّم الآن'
                          : 'Jetzt entdecken & bewerben'}
                      </span>
                      <ArrowIcon
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              )}

              {/* Exclusive VIP B1/B2 Card: Right side at height of "Willkommen bei GOGERMANY" on Desktop */}
              {onOpenVipPortal && (
                <div className="w-full xl:absolute xl:right-6 xl:top-[102px] xl:mt-0 xl:w-[272px]">
                  <button
                    type="button"
                    data-testid="hero-open-vip-portal-btn"
                    onClick={onOpenVipPortal}
                    className="group relative flex h-full w-full flex-col justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#FBBF24]/55 bg-gradient-to-br from-[#0F1E3A] via-[#15284E] to-[#0B1426] p-4 text-left shadow-[0_14px_38px_rgba(251,191,36,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#FBBF24] hover:shadow-[0_18px_44px_rgba(251,191,36,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] xl:min-h-[224px]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] via-[#FBBF24] to-[#FDE68A]"
                    />

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24] ring-1 ring-[#FBBF24]/45 transition-transform group-hover:scale-105">
                        <Crown className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
                        {currentUser?.vipStatus === 'approved' || isAdmin
                          ? 'VIP AKTIV · B1 & B2'
                          : 'VIP · B1 & B2'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-display text-[15px] font-extrabold leading-snug text-white group-hover:text-[#FDE68A] transition-colors">
                        VIP Prüfungsvorbereitung &amp; Beratung
                      </p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        Exklusive B1/B2-Vorbereitung (telc · Goethe · ÖSD) &amp; 1:1-Beratung
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-2 text-xs font-bold text-[#FBBF24]">
                      <span>
                        {lang === 'ar'
                          ? 'افتح بوابة VIP · Prof. Khalid'
                          : 'VIP-Portal & Anmeldung'}
                      </span>
                      <ArrowIcon
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 6-Card Hauptbereiche & Lernmodule Grid (exaktes einheitliches Karten-Design wie A1–C2 unten) */}
          <section
            aria-label="Hauptbereiche und Lernmodule wählen"
            data-testid="main-modules-section"
            className="space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                Hauptbereiche &amp; Lernmodule wählen
              </h2>
              <span className="text-xs font-semibold text-emerald-300">
                Alle 6 Werkzeuge sofort verfügbar
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {/* Karte 1: Deutsch-Lernzentrum (Rot-Akzent #ef4444) */}
              <button
                type="button"
                data-testid="hero-open-learning-center-btn"
                data-locked={learningCenterUnlocked ? 'false' : 'true'}
                onClick={() => onOpenLearningCenter()}
                title={
                  learningCenterUnlocked
                    ? 'Deutsch-Lernzentrum öffnen'
                    : 'Erst nach Bestätigung durch Prof. Khalid freigegeben'
                }
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#ef4444]">
                      <span aria-hidden="true">📖</span>
                      <span>Lernzentrum</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      30 Bereiche
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Deutsch-Lernzentrum
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Strukturierte Lektionen, Grammatik, Wortschatz und Übungen von A1 bis C2.
                  </p>
                  <p className="mt-2.5 text-[11px] font-medium text-slate-400">
                    A1 · A2 · B1 · B2 · C1 · C2
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Lernzentrum öffnen</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* Karte 2: Prüfungszentrum (Gold-Akzent #f59e0b) */}
              <button
                type="button"
                data-testid="hero-open-exam-center-btn"
                data-locked={examCenterUnlocked ? 'false' : 'true'}
                onClick={() => onOpenExamCenter?.('B1')}
                title={
                  examCenterUnlocked
                    ? 'Prüfungszentrum A1–C2 öffnen'
                    : 'Erst nach Bestätigung durch Prof. Khalid freigegeben'
                }
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#f59e0b]">
                      <span aria-hidden="true">🎓</span>
                      <span>Prüfungen</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      A1–C2
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Prüfungszentrum
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Echte Modelltests mit Timer, Auswertung und Musterlösungen für alle Zertifikate.
                  </p>
                  <p className="mt-2.5 text-[11px] font-medium text-slate-400">
                    Goethe · telc · ÖSD
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Prüfungen starten</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* Karte 3: Deutschland-Zentrum (Smaragdgrün-Akzent #10b981) */}
              <button
                type="button"
                data-testid="hero-open-deutschland-center-btn"
                onClick={() => onOpenDeutschlandCenter?.('karriere-hub')}
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#10b981]">
                      <span aria-hidden="true">🧭</span>
                      <span>Karriere &amp; Visum</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      Offiziell
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Deutschland-Zentrum
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Ausbildung, Arbeit, Studium, Visum-Wege sowie der interaktive Interview-Trainer.
                  </p>
                  <p className="mt-2.5 text-[11px] font-medium text-slate-400">
                    Ohne Vermittler · 15 Fragen
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Zentrum öffnen</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* Karte 4: Interaktive Video-Lektionen (Blau/Violett-Akzent #6366f1) */}
              <button
                type="button"
                data-testid="hero-open-video-studio-btn"
                onClick={() => onOpenVideoStudio?.()}
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#818cf8]">
                      <span aria-hidden="true">🎬</span>
                      <span>Videos</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      A1–B2
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Interaktive Video-Lektionen
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Animierte Lernvideos mit klarer deutscher Sprachausgabe und arabischer Erklärung.
                  </p>
                  <p className="mt-2.5 text-[11px] font-medium text-slate-400">
                    Mit Sprachausgabe
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Videos ansehen</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* Karte 5: Wie funktioniert GoGermany? (Amber/Orange-Akzent #f97316) */}
              <button
                type="button"
                data-testid="hero-open-onboarding-video-btn"
                onClick={() => setShowOnboardingVideo(true)}
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#f97316]">
                      <span aria-hidden="true">▶️</span>
                      <span>Anleitung</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      5 Schritte
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Wie funktioniert GoGermany?
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Kurzanleitung zur Bedienung der Plattform auf Deutsch und Arabisch.
                  </p>
                  <p dir="rtl" lang="ar" className="mt-2.5 text-left text-[11px] font-medium text-slate-400">
                    طريقة استخدام المنصة
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Anleitung starten</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* Karte 6: Interaktives Diktat-Training (Türkis-Akzent #14b8a6) */}
              <button
                type="button"
                data-testid="hero-open-dictation-trainer-btn"
                onClick={() => onOpenDictationTrainer?.()}
                className="group flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#131d33] p-4 lg:px-3.5 lg:py-4 text-start shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:bg-[#17243f] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-extrabold tracking-tight text-[#14b8a6]">
                      <span aria-hidden="true">✍️</span>
                      <span>Diktate</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-medium text-slate-400">
                      A1–B2
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-bold text-white leading-snug">
                    Interaktives Diktat-Training
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Hörverstehen und Rechtschreibung trainieren mit sofortiger Fehlerkorrektur.
                  </p>
                  <p dir="rtl" lang="ar" className="mt-2.5 text-left text-[11px] font-medium text-slate-400">
                    تدريب الإملاء التفاعلي
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold tracking-tight text-amber-400 group-hover:text-amber-300">
                    <span>Diktat starten</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* 6-Card Sprachniveau wählen Grid (A1–C2 gesperrt bis Admin-Freigabe) */}
          <section aria-label="Prüfungsniveaus A1 bis C2" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? 'اختر مستواك اللغوي (A1–C2)' : 'Sprachniveau wählen (A1–C2)'}
              </h2>
              <span
                data-testid="levels-access-summary"
                className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums ${
                  unlockedCount === LEVEL_META.length
                    ? 'text-emerald-300'
                    : unlockedCount > 0
                      ? 'text-[#FBBF24]'
                      : 'text-amber-300'
                }`}
              >
                {unlockedCount < LEVEL_META.length && (
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                )}
                <span>
                  {unlockedCount === LEVEL_META.length
                    ? lang === 'ar'
                      ? `جميع المستويات A1–C2 مفتوحة لحسابك · ${exercises.length} وحدة تدريبية`
                      : `Alle Niveaus A1–C2 für dich freigeschaltet · ${exercises.length} Prüfungsmodule`
                    : unlockedCount > 0
                      ? lang === 'ar'
                        ? `${unlockedCount} من 6 مستويات مفتوحة لك (بقية المستويات بعد موافقة المشرف)`
                        : `${unlockedCount} von 6 Sprachniveaus freigeschaltet (weitere nach Admin-Freigabe)`
                      : lang === 'ar'
                        ? 'مركز التعلم والامتحانات والمستويات A1–C2 مغلقة · تُفتح فقط بعد تأكيد الأستاذ خالد'
                        : 'Lernzentrum, Prüfungszentrum & A1–C2 gesperrt · Freigabe erst nach Bestätigung durch Prof. Khalid'}
                </span>
              </span>
            </div>

            {lockedLevelNotice && (
              <div
                role="status"
                data-testid="locked-level-notice"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/10 px-4 py-3.5 text-xs sm:text-sm text-amber-100"
              >
                <div className="flex items-start gap-2.5 max-w-2xl">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                  <span>{lockedLevelNotice}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {!currentUser && (
                    <>
                      <button
                        type="button"
                        data-testid="locked-notice-register-btn"
                        onClick={onOpenRegister}
                        className="rounded-lg bg-[#FBBF24] px-3 py-1.5 text-xs font-bold text-[#0B1426] hover:bg-[#FDE047]"
                      >
                        {lang === 'ar' ? 'تسجيل الآن' : 'Registrieren'}
                      </button>
                      <button
                        type="button"
                        data-testid="locked-notice-login-btn"
                        onClick={onOpenLogin}
                        className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                      >
                        {lang === 'ar' ? 'تسجيل الدخول' : 'Anmelden'}
                      </button>
                    </>
                  )}
                  {learningCenterUnlocked && (
                    <button
                      type="button"
                      onClick={() => onOpenLearningCenter()}
                      className="rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#DC2626]"
                    >
                      {lang === 'ar' ? 'فتح مركز التعلم' : 'Deutsch-Lernzentrum öffnen'}
                    </button>
                  )}
                  {onDismissLockedNotice && (
                    <button
                      type="button"
                      onClick={onDismissLockedNotice}
                      aria-label="Hinweis schließen"
                      className="rounded-lg border border-white/15 px-2 py-1 text-xs font-semibold text-slate-200 hover:bg-white/10"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {LEVEL_META.map((item) => {
                const stats = item.examLevel
                  ? computeLevelStats(exercises, progressMap, item.examLevel)
                  : { totalExercises: 30, extraCount: 12, completedCount: 0, completionRate: 0 };
                const locked = !isLevelUnlocked(item.level);
                const progressWidth = Math.max(
                  stats.completedCount > 0 ? 4 : 0,
                  stats.completionRate
                );
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`level-card-${item.level}`}
                    data-locked={locked ? 'true' : 'false'}
                    onClick={() => handleOpenLevel(item)}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-start backdrop-blur-xs transition-all ${
                      locked
                        ? 'border-white/15 bg-white/[0.04] opacity-90 hover:border-[#FBBF24]/50 hover:bg-white/[0.07]'
                        : 'border-[#FBBF24]/55 bg-white/[0.08] shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-white/[0.12] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-3xl font-extrabold tracking-tight ${
                            locked ? 'text-slate-300' : item.accentClass
                          }`}
                        >
                          {item.level}
                        </span>
                        {locked ? (
                          <span
                            title={lang === 'ar' ? 'مغلق حتى موافقة المشرف' : 'Gesperrt bis Admin-Freigabe'}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-400/10 text-[#FBBF24]"
                          >
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-300/80 tabular-nums">
                            {item.examLevel
                              ? `${stats.totalExercises} ${lang === 'ar' ? 'وحدة' : 'Module'}`
                              : lang === 'ar'
                                ? '30 قسماً'
                                : '30 Bereiche'}
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 font-display text-sm font-bold text-white">
                        {lang === 'ar' ? item.titleAr : item.titleDe}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300/90">
                        {lang === 'ar' ? item.descAr : item.descDe}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-slate-300/80">
                        telc · Goethe · ÖSD
                      </p>
                    </div>

                    <div className="mt-5 pt-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-300/80 tabular-nums">
                        <span>
                          {item.examLevel
                            ? `${stats.extraCount} ${lang === 'ar' ? 'إضافية' : 'Extras'}`
                            : lang === 'ar'
                              ? 'مستوى متقدم'
                              : 'Oberstufe'}
                        </span>
                        <span>
                          {locked
                            ? lang === 'ar'
                              ? 'بعد الموافقة'
                              : 'Admin-Freigabe'
                            : item.examLevel
                              ? `${stats.completedCount} ${lang === 'ar' ? 'مكتمل' : 'erledigt'}`
                              : 'GDS · C2'}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            locked ? 'bg-slate-500/40' : 'bg-[#FBBF24]'
                          }`}
                          style={{ width: `${locked ? 0 : progressWidth}%` }}
                        />
                      </div>

                      <span
                        className={`mt-3 inline-flex items-center gap-1.5 text-xs font-bold ${
                          locked
                            ? 'text-amber-300/95'
                            : 'text-[#FBBF24] group-hover:text-amber-200'
                        }`}
                      >
                        {locked ? (
                          <>
                            <Lock className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                            <span>
                              {lang === 'ar' ? 'مغلق · بموافقة المشرف' : 'Gesperrt · Admin-Freigabe'}
                            </span>
                          </>
                        ) : (
                          <>
                            <span>
                              {item.examLevel
                                ? t(lang, 'levelOpenNow')
                                : lang === 'ar'
                                  ? 'ابدأ C2 الآن'
                                  : 'C2 direkt öffnen'}
                            </span>
                            <ArrowIcon
                              className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Bottom Extraübungen für alle Niveaus Bar (A1–C2 nach Admin-Freigabe) */}
          <section
            aria-label="Extraübungen für alle Niveaus"
            className="rounded-2xl border border-white/15 bg-white/[0.04] p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5 max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                  {lang === 'ar' ? 'تدريبات إضافية A1–C2' : 'ZUSATZTRAINING A1–C2'}
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  {lang === 'ar'
                    ? 'تمارين إضافية لجميع المستويات'
                    : 'Extraübungen für alle Niveaus'}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                  {lang === 'ar'
                    ? 'وصول مباشر إلى نماذج الاختبارات واختبارات القواعد والنصائح بعد تفعيل المستوى من قِبل الأستاذ خالد.'
                    : 'Komplette Modelltests, Grammatiktests, Tipps sowie Zusatzübungen zu Lesen, Sprachbausteinen, Hören, Schreiben und Sprechen — freigeschaltet nach Admin-Freigabe.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {LEVEL_META.map((item) => {
                  const stats = item.examLevel
                    ? computeLevelStats(exercises, progressMap, item.examLevel)
                    : null;
                  const locked = !isLevelUnlocked(item.level);
                  return (
                    <button
                      key={item.level}
                      type="button"
                      data-testid={`extra-level-${item.level}`}
                      onClick={() =>
                        item.examLevel
                          ? onSelectExtraLevel(item.examLevel)
                          : onOpenC2Level
                            ? onOpenC2Level()
                            : onOpenLearningCenter('C2')
                      }
                      title={
                        locked
                          ? `${item.level} Extra — ${t(lang, 'levelLockedNotReleased')}`
                          : `${item.level} Extra — ${t(lang, 'levelOpenNow')}`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        locked
                          ? 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#FBBF24]/50 hover:text-amber-200'
                          : 'border-[#FBBF24]/50 bg-white/[0.08] text-white hover:border-[#FBBF24] hover:bg-[#C81E1E] hover:text-white'
                      }`}
                    >
                      {locked && (
                        <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                      )}
                      <span>{item.level} Extra</span>
                      {stats && <span className="text-slate-300">({stats.extraCount})</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Kostenlose Benutzerregistrierung & Persönliches Konto */}
          <section
            aria-label={lang === 'ar' ? 'تسجيل المستخدمين وحساب التعلم' : 'Benutzerregistrierung und Konto'}
            data-testid="welcome-registration-section"
            className="rounded-2xl border border-[#FBBF24]/30 bg-gradient-to-r from-[#0B1426] via-[#132240] to-[#0B1426] p-6"
          >
            {!currentUser ? (
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                    {lang === 'ar'
                      ? 'حساب متعلم مجاني · GOOGLE / GMAIL'
                      : 'KOSTENLOSES BENUTZERKONTO · REGISTRIERUNG'}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    {lang === 'ar'
                      ? 'سجّل حسابك المجاني لفتح المستويات A1–C2'
                      : 'Jetzt kostenlos bei GoGermany registrieren'}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    {lang === 'ar'
                      ? 'بعد تسجيلك يقوم الأستاذ خالد بتأكيد حسابك وتفعيل مركز تعلم الألمانية ومركز الامتحانات والمستويات A1–C2 المناسبة لك.'
                      : 'Nach deiner Registrierung bestätigt Prof. Khalid dein Konto und schaltet das Deutsch-Lernzentrum, das Prüfungszentrum A1–C2 sowie deine gewünschten Sprachniveaus für dich frei.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? '1. تسجيل مجاني عبر Google' : '1. Kostenlos registrieren'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? '2. تأكيد المشرف وفتح المستويات' : '2. Freigabe durch den Admin (A1–C2)'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? '3. تسجيل الدخول وحفظ التقدم' : '3. Einloggen & Fortschritt speichern'}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    data-testid="welcome-register-cta"
                    onClick={onOpenRegister}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-3 text-xs sm:text-sm font-bold text-[#0B1426] shadow-sm transition-colors hover:bg-[#FDE047] whitespace-nowrap"
                  >
                    <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'ar' ? 'إنشاء حساب مجاني' : 'Kostenlos registrieren'}
                    </span>
                  </button>
                  <button
                    type="button"
                    data-testid="welcome-login-cta"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap"
                  >
                    <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'تسجيل الدخول' : 'Anmelden'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                    {lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'BENUTZERKONTO AKTIV'}
                  </p>
                  <h2 className="font-display text-lg font-bold text-white">
                    {lang === 'ar'
                      ? `مرحباً ${currentUser.fullName}`
                      : `Willkommen zurück, ${currentUser.fullName}`}
                  </h2>
                  <p className="text-xs text-slate-300">
                    {currentUser.email} · {lang === 'ar' ? 'المستوى المستهدف:' : 'Zielniveau:'}{' '}
                    <strong className="text-[#FBBF24]">{currentUser.targetLevel}</strong> ·{' '}
                    {lang === 'ar' ? 'مزامنة تلقائية مفعّلة' : 'Fortschritt wird automatisch gespeichert'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.08] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#FBBF24]/60 hover:text-[#FBBF24]"
                  >
                    <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'إدارة الحساب' : 'Mein Konto verwalten'}</span>
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdminFolder}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#A81818]"
                    >
                      <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(lang, 'adminPanel')}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

          </div>
        </main>
      </div>

      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />

      <OnboardingVideoModal
        isOpen={showOnboardingVideo}
        onClose={() => setShowOnboardingVideo(false)}
      />
    </div>
  );
}

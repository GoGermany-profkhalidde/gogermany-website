import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Briefcase,
  Compass,
  Crown,
  FileText,
  FolderLock,
  Globe,
  GraduationCap,
  Home,
  Lock,
  LogIn,
  Mail,
  Mic,
  PenTool,
  PlayCircle,
  Settings2,
  Video,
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
import { FREE_PREVIEW_BADGE } from '../utils/quickNameAuthLogic';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';
import { OnboardingVideoModal } from './OnboardingVideoModal';
import { UserProfileBar } from './UserProfileBar';

import type { DeutschlandSectionId } from '../types/deutschlandCenter';
import type { LearningCenterLevel } from '../types/learningCenter';

type HomeTabId = 'levels' | 'videos' | 'dictation' | 'vip';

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
  onOpenTelcTrainer?: () => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenGrammarVocab?: () => void;
  onOpenAusbildungMarokko?: () => void;
  grammarVocabLocked?: boolean;
  careerStudioLocked?: boolean;
  onOpenVipPortal?: () => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
  onOpenDozentenStudio?: () => void;
  onLogout: () => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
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
    descDe: 'Erste Grundlagen für Alltag, Einkaufen, Termine und einfache Gespräche.',
    descAr: 'أساسيات الحياة اليومية، التسوق، المواعيد والمحادثات البسيطة.',
  },
  {
    level: 'A2',
    examLevel: 'A2',
    accentClass: 'text-sky-300',
    titleDe: 'Grundlagen Alltag & Beruf',
    titleAr: 'أساسيات الحياة اليومية والعمل A2',
    descDe: 'Sichere Verständigung in Beruf, Freizeit, Reisen, E-Mails und Terminen.',
    descAr: 'تواصل واثق في العمل، السفر، الرسائل اليومية والمواقف العملية.',
  },
  {
    level: 'B1',
    examLevel: 'B1',
    accentClass: 'text-white',
    titleDe: 'Mittelstufe · Zertifikat B1',
    titleAr: 'المستوى المتوسط B1',
    descDe: 'Goethe, telc & ÖSD B1 mit Argumentieren, Grammatik und Modelltests.',
    descAr: 'تحضير كامل لامتحانات Goethe وtelc وÖSD مع القواعد والمحادثة.',
  },
  {
    level: 'B2',
    examLevel: 'B2',
    accentClass: 'text-[#F87171]',
    titleDe: 'Beruf, Ausbildung & Alltag',
    titleAr: 'المتوسط المتقدم B2',
    descDe: 'Goethe, telc & ÖSD B2 mit Sachtexten, Hören, Schreiben und Debatten.',
    descAr: 'تحضير احترافي لمستوى B2 للتكوين المهني، الدراسة والعمل بألمانيا.',
  },
  {
    level: 'C1',
    examLevel: 'C1',
    accentClass: 'text-[#FBBF24]',
    titleDe: 'Hochschule & Fachsprache',
    titleAr: 'مستوى الجامعة والعمل C1',
    descDe: 'Akademische Texte, Erörterung, C1 Hochschule und komplexe Hörbeiträge.',
    descAr: 'نصوص أكاديمية، مناقشات معمقة ومواضيع جامعية ومهنية متقدمة.',
  },
  {
    level: 'C2',
    accentClass: 'text-emerald-300',
    titleDe: 'Nahezu muttersprachlich',
    titleAr: 'الإتقان المتقدم C2',
    descDe: 'Stilistik, Rhetorik, Wissenschaftssprache, Goethe GDS, telc & ÖSD C2.',
    descAr: 'الأسلوب الرفيع، الخطابة واللغة العلمية والتحضير لامتحانات C2.',
  },
];

const VIDEO_PREVIEW_ITEMS = [
  {
    level: 'A1',
    titleAr: 'التحية وتقديم النفس بالألمانية',
    titleDe: 'Begrüßung & sich vorstellen',
  },
  {
    level: 'A2',
    titleAr: 'الفرق بين weil و dass في الجملة',
    titleDe: 'Nebensätze mit weil & dass',
  },
  {
    level: 'B1',
    titleAr: 'الأفعال مع حروف الجر المهمة للامتحان',
    titleDe: 'Verben mit Präpositionen',
  },
  {
    level: 'B2',
    titleAr: 'مقابلة العمل والتكوين المهني بألمانيا',
    titleDe: 'Vorstellungsgespräch & Beruf',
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
  onOpenTelcTrainer,
  onOpenDeutschlandCenter,
  onOpenCareerStudio,
  onOpenVideoStudio,
  onOpenDictationTrainer,
  onOpenPronunciationTrainer,
  onOpenGrammarVocab,
  onOpenAusbildungMarokko,
  grammarVocabLocked = true,
  careerStudioLocked = true,
  onOpenVipPortal,
  onOpenRegister,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onOpenDozentenStudio,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: WelcomeScreenProps) {
  const [showOnboardingVideo, setShowOnboardingVideo] = useState(false);
  const [activeHomeTab, setActiveHomeTab] = useState<HomeTabId>('levels');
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white">
      <div>
        {/* 1. Aufgeräumte Top-Navigation: maximal 4 klare Hauptpunkte für Besucher */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-3 py-2.5 sm:px-5 sm:py-3">
            <div className="flex items-center justify-between gap-2 whitespace-nowrap">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="GoGermany Startseite"
                className="shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-lg cursor-pointer"
              >
                <BrandLogo variant="dark" showSubtitle={false} size="sm" />
              </button>

              <nav
                aria-label="Hauptnavigation"
                className="hidden md:flex items-center gap-1.5 xl:gap-2 text-xs font-semibold text-slate-200 whitespace-nowrap"
              >
                {/* Punkt 1: Startseite / الرئيسية */}
                <button
                  type="button"
                  data-testid="nav-home-btn"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-slate-100 transition-colors hover:text-[#FBBF24] cursor-pointer"
                >
                  <Home className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  <span>Startseite / الرئيسية</span>
                </button>

                {/* Eigenständige Haupt-Rubrik: Grammatik & Wortschatz (A1–C2) */}
                {onOpenGrammarVocab && (
                  <button
                    type="button"
                    data-testid="nav-grammar-vocab-btn"
                    onClick={onOpenGrammarVocab}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20 hover:text-white cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>Grammatik &amp; Wortschatz</span>
                    {grammarVocabLocked && (
                      <Lock className="h-3.5 w-3.5 text-amber-300/90 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                )}

                {/* Admin/Dozent-Button im Header: kompakter Direktzugriff auf Dozent-Studio (nur für Admin/Dozent sichtbar) */}
                {isAdmin && onOpenDozentenStudio && (
                  <button
                    type="button"
                    data-testid="nav-dozenten-studio-btn"
                    onClick={onOpenDozentenStudio}
                    title="Dozent-Studio (Kurse, Grammatik & A4-Übungen)"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-[#FBBF24]/60 bg-[#FBBF24]/15 px-2.5 py-1.5 text-[#FDE68A] shadow-sm transition-all hover:bg-[#FBBF24] hover:text-[#0B1426] cursor-pointer"
                  >
                    <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Dozent-Studio</span>
                  </button>
                )}

                {/* Punkt 2: ▶ Anleitung / طريقة الاستخدام */}
                <button
                  type="button"
                  data-testid="nav-onboarding-video-btn"
                  onClick={() => setShowOnboardingVideo(true)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5 text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/20 hover:text-white cursor-pointer"
                >
                  <span aria-hidden="true" className="text-[#FBBF24]">▶</span>
                  <span dir="ltr" lang="de">Anleitung</span>
                  <span aria-hidden="true" className="hidden 2xl:inline opacity-50">/</span>
                  <span dir="rtl" lang="ar" className="hidden 2xl:inline">طريقة الاستخدام</span>
                </button>
              </nav>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
                {/* Punkt 3: Sprachumschalter العربية | Deutsch sauber im Flex-Fluss */}
                <button
                  type="button"
                  onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                  aria-label="Sprache wechseln: العربية | Deutsch"
                  data-testid="lang-toggle-btn"
                  className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.08] px-2.5 sm:px-3 text-xs font-bold text-white transition-colors hover:border-[#FBBF24]/70 hover:text-[#FBBF24] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Globe className="hidden sm:block h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    <span className={lang === 'ar' ? 'text-[#FBBF24]' : 'text-slate-200'}>
                      العربية
                    </span>
                    <span className="mx-1 text-slate-400">|</span>
                    <span className={lang === 'de' ? 'text-[#FBBF24]' : 'text-slate-200'}>
                      Deutsch
                    </span>
                  </span>
                  <span className="sm:hidden">{lang === 'de' ? 'العربية' : 'DE'}</span>
                </button>

                {/* Glocke NUR für eingeloggte Nutzer; Hinweise-Zähler NUR für Prof. Khalid (Admin) */}
                {currentUser && (
                  <button
                    type="button"
                    onClick={onToggleNotifications}
                    data-testid="header-notifications-btn"
                    aria-label={t(lang, 'notifications')}
                    title={t(lang, 'notifications')}
                    className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Bell className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                    {isAdmin && unreadNotifications > 0 && (
                      <span
                        data-testid="admin-unread-counter"
                        className="font-mono text-xs font-bold text-[#FBBF24] tabular-nums"
                      >
                        ({unreadNotifications})
                      </span>
                    )}
                  </button>
                )}

                {/* Punkt 4: Login / Registrieren bzw. Benutzername + Abmelden (ohne Studio-Button im Header) */}
                <UserProfileBar
                  currentUser={currentUser}
                  lang={lang}
                  onOpenRegister={onOpenLogin}
                  onOpenProfile={onOpenProfile}
                  onOpenAdminFolder={onOpenAdminFolder}
                  onLogout={onLogout}
                  registerLabel="دخول / Login"
                  registerMobileLabel="دخول"
                />
              </div>
            </div>
          </div>

          {/* Mobile Schnellzugriff-Leiste */}
          <div className="md:hidden border-t border-white/10 bg-[#0B1426]/95 px-3 py-2">
            <div className="mx-auto flex max-w-6xl items-center gap-1.5">
              {onOpenGrammarVocab && (
                <button
                  type="button"
                  data-testid="nav-grammar-vocab-mobile-btn"
                  onClick={onOpenGrammarVocab}
                  aria-label="Grammatik & Wortschatz (A1–C2)"
                  className="flex-1 min-w-0 inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2 text-[11px] font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span className="truncate">Grammatik &amp; Wortschatz</span>
                  {grammarVocabLocked && (
                    <Lock className="h-3 w-3 text-amber-300/90 shrink-0" aria-hidden="true" />
                  )}
                </button>
              )}
              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="nav-dozenten-studio-mobile-btn"
                  onClick={onOpenDozentenStudio}
                  aria-label="Dozent-Studio öffnen"
                  className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[#FBBF24]/60 bg-[#FBBF24]/15 px-2.5 text-[11px] font-extrabold text-[#FDE68A] transition-colors hover:bg-[#FBBF24] hover:text-[#0B1426] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Dozent-Studio</span>
                </button>
              )}
              <button
                type="button"
                data-testid="nav-onboarding-video-mobile-btn"
                onClick={() => setShowOnboardingVideo(true)}
                aria-label="Anleitung / طريقة الاستخدام"
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 text-[11px] font-bold text-amber-200 transition-colors hover:bg-amber-500/25 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span aria-hidden="true" className="text-[#FBBF24]">▶</span>
                <span>Anleitung</span>
              </button>
            </div>
          </div>
        </header>

        <main className="py-8 sm:py-9 space-y-12">
          {/* 2. Klarer, ruhiger Hero-Bereich mit Prof. Khalid Porträt, Top-Right Bewerbungs-Studio-Karte & genau 3 Hauptwegen */}
          <section
            aria-label="Willkommen bei GoGermany"
            data-testid="hero-section"
            className="mx-auto max-w-5xl px-4 sm:px-6"
          >
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Willkommens-Header (Portrait + Titel + Zielhinweis) */}
              <div className="text-center lg:col-span-7 lg:text-left space-y-3.5">
                <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center">
                  <img
                    src={LOGO_SRC}
                    alt="GoGermany – Deutsch lernen mit Prof. Khalid"
                    className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-[0_0_28px_rgba(251,191,36,0.24)]"
                  />

                  <h1 className="space-y-1.5">
                    <span
                      dir="ltr"
                      lang="de"
                      className="block font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
                    >
                      Willkommen bei <span className="text-[#F87171]">GO</span>GERMANY
                    </span>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="block text-2xl sm:text-[26px] font-extrabold text-[#FDE68A] leading-snug lg:text-right"
                    >
                      مرحباً بك في منصة الأستاذ خالد
                    </span>
                  </h1>
                </div>

                {/* Dezente deutsche Akzentlinie */}
                <div
                  aria-hidden="true"
                  className="mx-auto lg:mx-0 h-1 w-24 rounded-full bg-gradient-to-r from-slate-600 via-[#DC2626] to-[#FBBF24]"
                />

                <div className="space-y-1 pt-0.5">
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-base sm:text-lg font-semibold leading-relaxed text-slate-100 lg:text-right"
                  >
                    اختر وجهتك للبدء خطوة بخطوة
                  </p>
                  <p
                    dir="ltr"
                    lang="de"
                    className="text-base leading-relaxed text-slate-300"
                  >
                    Wähle dein Ziel, um Schritt für Schritt zu starten:
                  </p>
                </div>
              </div>

              {/* Eigene Schnellzugriff-Karte oben rechts: Ausbildungsplätze (NEU) + Bewerbungs-Studio */}
              {(onOpenAusbildungMarokko || onOpenCareerStudio) && (
                <aside
                  aria-label="Ausbildungsplätze in Deutschland und Bewerbungs-Studio Schnellzugriff"
                  data-testid="hero-career-studio-card"
                  className="lg:col-span-5"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[#FBBF24]/55 bg-gradient-to-br from-[#192847] via-[#13203A] to-[#0E182D] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.3)] transition-all hover:border-[#FBBF24]/90">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C81E1E]/20 blur-2xl"
                    />

                    <div className="relative z-10 space-y-4">
                      {/* 1. Ganz oben: Prominenter Highlight-Bereich Ausbildungsplätze in Deutschland (NEU) */}
                      {onOpenAusbildungMarokko && (
                        <div
                          data-testid="hero-ausbildung-marokko-section"
                          className="space-y-3"
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#991B1B] text-white shadow-sm ring-1 ring-[#FBBF24]/60">
                              <Briefcase className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-base sm:text-[17px] font-extrabold leading-snug text-white">
                                  Ausbildungsplätze in Deutschland
                                </h2>
                                <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-xs ring-1 ring-[#FBBF24]/60">
                                  NEU
                                </span>
                              </div>
                              <p
                                dir="ltr"
                                lang="de"
                                className="text-xs sm:text-[13px] leading-relaxed text-slate-200"
                              >
                                Aktuelle Lehrstellen &amp; Direktbewerbung für Marokko
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            data-testid="hero-open-ausbildung-marokko-btn"
                            onClick={onOpenAusbildungMarokko}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FBBF24]/50 bg-gradient-to-r from-[#C81E1E] to-[#B91C1C] hover:from-[#DC2626] hover:to-[#C81E1E] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all cursor-pointer"
                          >
                            <span>Ausbildungsplätze entdecken →</span>
                          </button>
                        </div>
                      )}

                      {/* 2. Direkt darunter in derselben Karte: أستوديو التقديم · Bewerbungs-Studio */}
                      {onOpenCareerStudio && (
                        <div
                          className={
                            onOpenAusbildungMarokko
                              ? 'border-t border-white/15 pt-4 space-y-3'
                              : 'space-y-3.5'
                          }
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24] text-[#0B1426] shadow-sm">
                              <Briefcase className="h-5 w-5" aria-hidden="true" />
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <h2 className="text-base sm:text-[17px] font-extrabold leading-snug text-white">
                                <span dir="rtl" lang="ar" className="text-[#FDE68A]">
                                  أستوديو التقديم
                                </span>{' '}
                                <span aria-hidden="true" className="text-white/40">
                                  ·
                                </span>{' '}
                                <span dir="ltr" lang="de">
                                  Bewerbungs-Studio
                                </span>
                              </h2>
                              <p
                                dir="ltr"
                                lang="de"
                                className="text-xs sm:text-[13px] leading-relaxed text-slate-200"
                              >
                                Karriere, Ausbildung &amp; Jobsuche in Deutschland (CV &amp;
                                Motivationsbrief)
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            data-testid="hero-open-career-studio-btn"
                            onClick={() => onOpenCareerStudio('home')}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] px-4 py-2.5 text-sm font-extrabold text-[#0B1426] shadow-sm transition-colors cursor-pointer"
                          >
                            {careerStudioLocked ? (
                              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                            )}
                            <span>Jetzt erstellen →</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </aside>
              )}
            </div>

            {/* Genau 3 große, gut lesbare Haupt-Karten nebeneinander */}
            <div
              data-testid="main-three-paths-grid"
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {/* Karte 1 (Grün/Blau): Deutsch lernen (A1–C2) */}
              <article className="flex flex-col justify-between rounded-2xl border border-sky-400/35 bg-[#131d33] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.24)] transition-all hover:-translate-y-0.5 hover:border-sky-300/80">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/40">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm font-bold text-sky-300">A1 – C2</span>
                  </div>

                  <div className="space-y-1.5">
                    <h2
                      dir="rtl"
                      lang="ar"
                      className="text-right text-xl font-extrabold leading-snug text-white"
                    >
                      1. تعلم اللغة الألمانية{' '}
                      <span dir="ltr" className="inline-block whitespace-nowrap">
                        (A1–C2)
                      </span>
                    </h2>
                    <p
                      dir="ltr"
                      lang="de"
                      className="text-left text-base font-semibold text-sky-300"
                    >
                      Deutsch lernen (A1–C2)
                    </p>
                  </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-right text-base leading-relaxed text-slate-200"
                    >
                      دروس منظمة، فيديوهات ناطقة، وتدريب الإملاء من الصفر حتى الاحتراف.
                    </p>
                    {!learningCenterUnlocked && !currentUser && (
                      <p
                        data-testid="hero-learning-free-preview-badge"
                        className="text-right text-xs font-bold text-emerald-300"
                      >
                        <span dir="rtl" lang="ar">
                          {FREE_PREVIEW_BADGE.ar}
                        </span>{' '}
                        <span aria-hidden="true" className="opacity-60">
                          /
                        </span>{' '}
                        <span dir="ltr" lang="de">
                          {FREE_PREVIEW_BADGE.de}
                        </span>
                      </p>
                    )}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    data-testid="hero-open-learning-center-btn"
                    data-locked={learningCenterUnlocked || !currentUser ? 'false' : 'true'}
                    onClick={() => onOpenLearningCenter()}
                    className="flex w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 px-4 py-3 text-[#071525] shadow-sm transition-all hover:from-sky-300 hover:to-teal-300 cursor-pointer"
                  >
                    <span dir="rtl" lang="ar" className="text-base font-extrabold leading-tight">
                      ابدأ التعلم الآن
                    </span>
                    <span
                      dir="ltr"
                      lang="de"
                      className="inline-flex items-center gap-1 text-sm font-bold opacity-90"
                    >
                      <span>Jetzt lernen</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </article>

              {/* Karte 2 (Gold): Prüfungszentrum (Goethe · telc · ÖSD) */}
              <article className="flex flex-col justify-between rounded-2xl border border-amber-400/35 bg-[#131d33] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.24)] transition-all hover:-translate-y-0.5 hover:border-amber-300/80">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-[#FBBF24] ring-1 ring-amber-400/40">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-amber-300">Goethe · telc · ÖSD</span>
                  </div>

                  <div className="space-y-1.5">
                    <h2
                      dir="rtl"
                      lang="ar"
                      className="text-right text-xl font-extrabold leading-snug text-white"
                    >
                      2. التحضير للامتحانات
                    </h2>
                    <p
                      dir="ltr"
                      lang="de"
                      className="text-left text-base font-semibold text-[#FBBF24]"
                    >
                      Prüfungszentrum (Goethe · telc · ÖSD)
                    </p>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-right text-base leading-relaxed text-slate-200"
                  >
                    نماذج امتحانات حقيقية مع المؤقت والحلول النموذجية لجميع المستويات.
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5 space-y-2.5">
                  <button
                    type="button"
                    data-testid="hero-open-exam-center-btn"
                    data-locked={examCenterUnlocked ? 'false' : 'true'}
                    onClick={() => onOpenExamCenter?.('B1')}
                    className="flex w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-[#FBBF24] px-4 py-3 text-[#0B1426] shadow-sm transition-colors hover:bg-[#FDE047] cursor-pointer"
                  >
                    <span dir="rtl" lang="ar" className="text-base font-extrabold leading-tight">
                      تدرب على الامتحان
                    </span>
                    <span
                      dir="ltr"
                      lang="de"
                      className="inline-flex items-center gap-1 text-sm font-bold opacity-90"
                    >
                      <span>Prüfungen starten</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                  {onOpenTelcTrainer && (
                    <button
                      type="button"
                      data-testid="hero-open-telc-trainer-btn"
                      onClick={onOpenTelcTrainer}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-300/40 bg-white/5 px-3 py-2 text-xs font-extrabold text-amber-200 hover:bg-amber-400/15 transition cursor-pointer"
                    >
                      <span dir="ltr" lang="de">
                        telc Prüfungstraining (B1 &amp; B2)
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>

              {/* Karte 3 (Smaragd): Deutschland-Zentrum & VIP */}
              <article className="flex flex-col justify-between rounded-2xl border border-emerald-400/35 bg-[#131d33] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.24)] transition-all hover:-translate-y-0.5 hover:border-emerald-300/80">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-emerald-300">Ausbildung · Arbeit</span>
                  </div>

                  <div className="space-y-1.5">
                    <h2
                      dir="rtl"
                      lang="ar"
                      className="text-right text-xl font-extrabold leading-snug text-white"
                    >
                      3. التكوين المهني، الدراسة والعمل بألمانيا
                    </h2>
                    <p
                      dir="ltr"
                      lang="de"
                      className="text-left text-base font-semibold text-emerald-300"
                    >
                      Deutschland-Zentrum &amp; VIP
                    </p>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-right text-base leading-relaxed text-slate-200"
                  >
                    الطرق الرسمية بدون وسطاء، مدرب مقابلات العمل، ومرافقة VIP.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    data-testid="hero-open-deutschland-center-btn"
                    onClick={() => onOpenDeutschlandCenter?.('karriere-hub')}
                    className="flex w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-400 px-4 py-3 text-[#062018] shadow-sm transition-colors hover:bg-emerald-300 cursor-pointer"
                  >
                    <span dir="rtl" lang="ar" className="text-base font-extrabold leading-tight">
                      اكتشف الفرص
                    </span>
                    <span
                      dir="ltr"
                      lang="de"
                      className="inline-flex items-center gap-1 text-sm font-bold opacity-90"
                    >
                      <span>Wege entdecken</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>

                  {onOpenVipPortal && (
                    <button
                      type="button"
                      data-testid="hero-open-vip-portal-btn"
                      onClick={onOpenVipPortal}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg py-1 text-sm font-semibold text-amber-300 transition-colors hover:text-[#FDE68A] whitespace-nowrap cursor-pointer"
                    >
                      <Crown className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <span dir="rtl" lang="ar">
                        بوابة VIP
                      </span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span dir="ltr" lang="de">
                        VIP-Portal →
                      </span>
                    </button>
                  )}
                </div>
              </article>
            </div>

            {/* Hinweis bei gesperrtem Bereich (z. B. wenn ein Gast auf Lernzentrum/Prüfungszentrum klickt) */}
            {lockedLevelNotice && (
              <div
                role="status"
                data-testid="locked-level-notice"
                className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FBBF24]/50 bg-[#FBBF24]/10 px-5 py-4 text-sm sm:text-base text-amber-100"
              >
                <div className="flex items-start gap-3 max-w-2xl">
                  <Lock className="mt-1 h-5 w-5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                  <span>{lockedLevelNotice}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {!currentUser && (
                    <>
                      <button
                        type="button"
                        data-testid="locked-notice-register-btn"
                        onClick={onOpenRegister}
                        className="rounded-xl bg-[#FBBF24] px-4 py-2 text-sm font-bold text-[#0B1426] hover:bg-[#FDE047] cursor-pointer"
                      >
                        {lang === 'ar' ? 'تسجيل الآن' : 'Registrieren'}
                      </button>
                      <button
                        type="button"
                        data-testid="locked-notice-login-btn"
                        onClick={onOpenLogin}
                        className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/20 cursor-pointer"
                      >
                        {lang === 'ar' ? 'تسجيل الدخول' : 'Anmelden'}
                      </button>
                    </>
                  )}
                  {onDismissLockedNotice && (
                    <button
                      type="button"
                      onClick={onDismissLockedNotice}
                      aria-label="Hinweis schließen"
                      className="rounded-xl border border-white/15 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* 3. Saubere Reiter-Ansicht (4 klare Tabs – immer nur ein Tab gleichzeitig geöffnet, Standard: Tab 1) */}
          <section
            aria-label="Lernbereiche und Werkzeuge"
            data-testid="home-tabs-section"
            className="mx-auto max-w-5xl px-4 sm:px-6 space-y-6"
          >
            <div
              role="tablist"
              aria-label="Startseiten-Bereiche"
              className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0B1426]/85 p-2.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              <button
                type="button"
                role="tab"
                id="tab-levels"
                aria-selected={activeHomeTab === 'levels'}
                aria-controls="panel-levels"
                data-testid="home-tab-levels"
                onClick={() => setActiveHomeTab('levels')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeHomeTab === 'levels'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span dir="rtl" lang="ar">
                  📚 المستويات (A1–C2)
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-videos"
                aria-selected={activeHomeTab === 'videos'}
                aria-controls="panel-videos"
                data-testid="home-tab-videos"
                onClick={() => setActiveHomeTab('videos')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeHomeTab === 'videos'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span dir="rtl" lang="ar">
                  🎬 دروس الفيديو (A1–B2)
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-dictation"
                aria-selected={activeHomeTab === 'dictation'}
                aria-controls="panel-dictation"
                data-testid="home-tab-dictation"
                onClick={() => setActiveHomeTab('dictation')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeHomeTab === 'dictation'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span dir="rtl" lang="ar">
                  ✍️ تدريب الإملاء (Diktate)
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-vip"
                aria-selected={activeHomeTab === 'vip'}
                aria-controls="panel-vip"
                data-testid="home-tab-vip"
                onClick={() => setActiveHomeTab('vip')}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeHomeTab === 'vip'
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                    : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span dir="rtl" lang="ar">
                  👑 بوابة VIP والمرافقة الخاصة
                </span>
              </button>
            </div>

            {/* Tab 1 Inhalt: Die 6 Sprachniveau-Karten A1–C2 mit arabischer + deutscher Kurzinfo */}
            {activeHomeTab === 'levels' && (
              <div
                role="tabpanel"
                id="panel-levels"
                aria-labelledby="tab-levels"
                data-testid="home-tabpanel-levels"
                className="space-y-6"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-1">
                    <h2 dir="rtl" lang="ar" className="text-xl sm:text-2xl font-extrabold text-white text-right sm:text-left">
                      اختر مستواك اللغوي (A1–C2)
                    </h2>
                    <p dir="ltr" lang="de" className="text-base text-slate-300">
                      Sprachniveau wählen (A1–C2)
                    </p>
                  </div>

                  <p
                    data-testid="levels-access-summary"
                    className={`inline-flex items-center gap-2 text-sm font-semibold tabular-nums ${
                      unlockedCount === LEVEL_META.length ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {unlockedCount < LEVEL_META.length && (
                      <Lock className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    )}
                    <span>
                      {unlockedCount === LEVEL_META.length
                        ? lang === 'ar'
                          ? `جميع المستويات مفتوحة · ${exercises.length} وحدة تدريبية`
                          : `Alle Niveaus A1–C2 freigeschaltet · ${exercises.length} Module`
                        : unlockedCount > 0
                          ? lang === 'ar'
                            ? `${unlockedCount} من 6 مستويات مفتوحة لحسابك`
                            : `${unlockedCount} von 6 Niveaus freigeschaltet`
                          : lang === 'ar'
                            ? 'تُفتح المستويات بعد التسجيل وتأكيد الأستاذ خالد'
                            : 'Freigabe nach Registrierung & Bestätigung durch Prof. Khalid'}
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                        className={`group flex flex-col justify-between rounded-2xl border p-6 text-start transition-all cursor-pointer ${
                          locked
                            ? 'border-white/15 bg-[#131d33]/85 hover:border-[#FBBF24]/60 hover:bg-[#17243f]'
                            : 'border-[#FBBF24]/50 bg-[#131d33] shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-[#17243f]'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-display text-3xl font-extrabold tracking-tight ${
                                locked ? 'text-slate-200' : item.accentClass
                              }`}
                            >
                              {item.level}
                            </span>
                            {locked ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                                <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                                <span>{lang === 'ar' ? 'بعد التفعيل' : 'Admin-Freigabe'}</span>
                              </span>
                            ) : (
                              <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                                {item.examLevel
                                  ? `${stats.totalExercises} ${lang === 'ar' ? 'وحدة' : 'Module'}`
                                  : lang === 'ar'
                                    ? '30 قسماً'
                                    : '30 Bereiche'}
                              </span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-right text-lg font-bold text-white leading-snug"
                            >
                              {item.titleAr}
                            </p>
                            <p
                              dir="ltr"
                              lang="de"
                              className="text-left text-sm font-semibold text-amber-300/95"
                            >
                              {item.titleDe}
                            </p>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-right text-sm sm:text-base leading-relaxed text-slate-200"
                            >
                              {item.descAr}
                            </p>
                            <p
                              dir="ltr"
                              lang="de"
                              className="text-left text-sm leading-relaxed text-slate-300"
                            >
                              {item.descDe}
                            </p>
                            <p dir="ltr" className="pt-1 text-xs font-medium text-slate-400">
                              telc · Goethe · ÖSD
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                locked ? 'bg-slate-500/40' : 'bg-[#FBBF24]'
                              }`}
                              style={{ width: `${locked ? 0 : progressWidth}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-sm font-bold whitespace-nowrap">
                            {locked ? (
                              <span className="inline-flex items-center gap-1.5 text-amber-300">
                                <Lock className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                                <span>
                                  {lang === 'ar' ? 'مغلق · بعد موافقة الأستاذ' : 'Gesperrt · Admin-Freigabe'}
                                </span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[#FBBF24] group-hover:text-amber-200">
                                <span>
                                  {item.examLevel
                                    ? lang === 'ar'
                                      ? `افتح مستوى ${item.level}`
                                      : `${item.level} öffnen`
                                    : lang === 'ar'
                                      ? 'افتح مستوى C2'
                                      : 'C2 direkt öffnen'}
                                </span>
                                <ArrowIcon
                                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Dezenter Zusatz-Zugang für Extraübungen & Sprechtrainer innerhalb von Tab 1 */}
                <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1426]/60 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p dir="rtl" lang="ar" className="text-base font-bold text-white text-right sm:text-left">
                      تمارين إضافية ومدرب النطق (A1–C2)
                    </p>
                    <p dir="ltr" lang="de" className="text-sm text-slate-300">
                      Extraübungen &amp; Aussprache-Trainer
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {LEVEL_META.map((item) => (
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
                        className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] cursor-pointer"
                      >
                        {item.level} Extra
                      </button>
                    ))}
                    {onOpenPronunciationTrainer && (
                      <button
                        type="button"
                        data-testid="tab-pronunciation-trainer-btn"
                        onClick={onOpenPronunciationTrainer}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-200 transition-colors hover:border-sky-300 hover:text-white cursor-pointer"
                      >
                        <Mic className="h-4 w-4 text-sky-300 shrink-0" aria-hidden="true" />
                        <span>Sprechtrainer</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2 Inhalt: Interaktive Video-Lektionen (A1–B2) */}
            {activeHomeTab === 'videos' && (
              <div
                role="tabpanel"
                id="panel-videos"
                aria-labelledby="tab-videos"
                data-testid="home-tabpanel-videos"
                className="rounded-2xl border border-indigo-400/35 bg-[#131d33] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-indigo-300">
                      <Video className="h-5 w-5" aria-hidden="true" />
                      <span>Interaktives Video-Lernstudio (A1–B2)</span>
                    </div>
                    <h2 dir="rtl" lang="ar" className="text-right text-2xl font-extrabold text-white">
                      دروس الفيديو التفاعلية بالصوت الألماني والشرح العربي
                    </h2>
                    <p dir="rtl" lang="ar" className="text-right text-base leading-relaxed text-slate-200">
                      شاهد 8 دروس فيديو متحركة مع نطق ألماني واضح (عادي أو بطيء للتكرار)، أمثلة ملونة واختبار قصير في نهاية كل درس.
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-base leading-relaxed text-slate-300">
                      Animierte Lernvideos mit klarer deutscher Sprachausgabe, arabischer Erklärung und Abschluss-Quiz – direkt im Browser.
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid="hero-open-video-studio-btn"
                    onClick={() => onOpenVideoStudio?.()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-4 text-base font-extrabold text-white shadow-sm transition-colors hover:bg-indigo-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span dir="rtl" lang="ar">
                      افتح دروس الفيديو
                    </span>
                    <span aria-hidden="true" className="opacity-70">
                      /
                    </span>
                    <span dir="ltr" lang="de" className="inline-flex items-center gap-1">
                      <span>Videos öffnen</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {VIDEO_PREVIEW_ITEMS.map((vid, index) => {
                    const isFreePreview = index === 0 && !learningCenterUnlocked;
                    const isLockedItem = index > 0 && !learningCenterUnlocked;
                    return (
                      <button
                        key={vid.level}
                        type="button"
                        data-testid={`home-video-preview-item-${index}`}
                        data-locked={isLockedItem ? 'true' : 'false'}
                        onClick={() =>
                          isLockedItem ? onOpenLogin() : onOpenVideoStudio?.()
                        }
                        className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-start transition-all cursor-pointer ${
                          isFreePreview
                            ? 'border-emerald-400/45 bg-emerald-950/25 hover:border-emerald-300'
                            : 'border-white/10 bg-[#0B1426]/70 hover:border-indigo-400/60 hover:bg-[#0F1B33]'
                        }`}
                      >
                        <div className="space-y-1 flex-1">
                          <p dir="rtl" lang="ar" className="text-right text-base font-bold text-white">
                            {vid.titleAr}
                          </p>
                          <p dir="ltr" lang="de" className="text-left text-sm text-indigo-200">
                            {vid.level} · {vid.titleDe}
                          </p>
                          {isFreePreview && (
                            <p
                              data-testid="tab-video-free-preview-badge"
                              className="text-right text-xs font-bold text-emerald-300"
                            >
                              <span dir="rtl" lang="ar">
                                {FREE_PREVIEW_BADGE.ar}
                              </span>{' '}
                              <span aria-hidden="true" className="opacity-60">
                                /
                              </span>{' '}
                              <span dir="ltr" lang="de">
                                {FREE_PREVIEW_BADGE.de}
                              </span>
                            </p>
                          )}
                        </div>
                        {isLockedItem ? (
                          <Lock className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                        ) : (
                          <PlayCircle
                            className={`h-6 w-6 shrink-0 ${
                              isFreePreview ? 'text-emerald-300' : 'text-indigo-300'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 3 Inhalt: Interaktives Diktat-Training (A1–B2) */}
            {activeHomeTab === 'dictation' && (
              <div
                role="tabpanel"
                id="panel-dictation"
                aria-labelledby="tab-dictation"
                data-testid="home-tabpanel-dictation"
                className="rounded-2xl border border-teal-400/35 bg-[#131d33] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-teal-300">
                      <PenTool className="h-5 w-5" aria-hidden="true" />
                      <span>Interaktives Diktat-Training (A1–B2)</span>
                    </div>
                    <h2 dir="rtl" lang="ar" className="text-right text-2xl font-extrabold text-white">
                      تدريب الإملاء التفاعلي مع التصحيح الفوري للأخطاء
                    </h2>
                    <p dir="rtl" lang="ar" className="text-right text-base leading-relaxed text-slate-200">
                      استمع إلى النص الألماني بالسرعة العادية أو البطيئة، اكتب ما سمعته باستخدام أزرار الحروف الألمانية (ä, ö, ü, ß)، واحصل فوراً على تصحيح كلمة بكلمة ونسبة النجاح.
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-base leading-relaxed text-slate-300">
                      Hörverstehen und Rechtschreibung trainieren: Satz für Satz anhören, eintippen und sofort eine präzise Wort-für-Wort-Korrektur erhalten.
                    </p>
                    {!learningCenterUnlocked && (
                      <p
                        data-testid="tab-dictation-free-preview-badge"
                        className="text-right text-sm font-bold text-emerald-300"
                      >
                        <span dir="rtl" lang="ar">
                          {FREE_PREVIEW_BADGE.ar}
                        </span>{' '}
                        <span aria-hidden="true" className="opacity-60">
                          /
                        </span>{' '}
                        <span dir="ltr" lang="de">
                          {FREE_PREVIEW_BADGE.de}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    data-testid="hero-open-dictation-trainer-btn"
                    onClick={() => onOpenDictationTrainer?.()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 px-6 py-4 text-base font-extrabold text-[#06201D] shadow-sm transition-colors hover:bg-teal-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span dir="rtl" lang="ar">
                      ابدأ الإملاء الآن
                    </span>
                    <span aria-hidden="true" className="opacity-70">
                      /
                    </span>
                    <span dir="ltr" lang="de" className="inline-flex items-center gap-1">
                      <span>Diktat starten</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-[#0B1426]/70 p-4 space-y-1.5">
                    <p dir="rtl" lang="ar" className="text-right text-base font-bold text-teal-300">
                      1. استمع بوضوح
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-sm text-slate-300">
                      Normal (0.95x), langsam (0.70x) oder Satz für Satz abspielen.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0B1426]/70 p-4 space-y-1.5">
                    <p dir="rtl" lang="ar" className="text-right text-base font-bold text-teal-300">
                      2. اكتب بسهولة
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-sm text-slate-300">
                      Direkte Tasten für ä, ö, ü, Ä, Ö, Ü und ß im Schreibfeld.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0B1426]/70 p-4 space-y-1.5">
                    <p dir="rtl" lang="ar" className="text-right text-base font-bold text-teal-300">
                      3. تصحيح فوري
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-sm text-slate-300">
                      Grün für richtig, rot/gelb für Korrekturen inkl. Prozentzahl.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4 Inhalt: VIP-Prüfungsvorbereitung B1/B2 & direkter Kontakt zu Prof. Khalid */}
            {activeHomeTab === 'vip' && (
              <div
                role="tabpanel"
                id="panel-vip"
                aria-labelledby="tab-vip"
                data-testid="home-tabpanel-vip"
                className="rounded-2xl border border-amber-400/40 bg-[#131d33] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FBBF24]">
                      <Crown className="h-5 w-5" aria-hidden="true" />
                      <span>VIP-Prüfungsvorbereitung B1 &amp; B2 · Prof. Khalid</span>
                    </div>
                    <h2 dir="rtl" lang="ar" className="text-right text-2xl font-extrabold text-white">
                      بوابة VIP للتحضير المكثف والمرافقة الشخصية مع الأستاذ خالد
                    </h2>
                    <p dir="rtl" lang="ar" className="text-right text-base leading-relaxed text-slate-200">
                      تحضير خاص ومكثف لامتحانات B1 و B2 (Goethe · telc · ÖSD) مع تصحيح فردي، توجيه مباشر ومرافقة خطوة بخطوة نحو النجاح والسفر إلى ألمانيا.
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-base leading-relaxed text-slate-300">
                      Exklusive 1:1-Prüfungsvorbereitung für B1 &amp; B2, persönliches Feedback und direkte Begleitung durch Prof. Khalid.
                    </p>
                  </div>

                  {onOpenVipPortal && (
                    <button
                      type="button"
                      data-testid="tab-open-vip-portal-btn"
                      onClick={onOpenVipPortal}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-6 py-4 text-base font-extrabold text-[#0B1426] shadow-sm transition-colors hover:bg-[#FDE047] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span dir="rtl" lang="ar">
                        افتح بوابة VIP
                      </span>
                      <span aria-hidden="true" className="opacity-70">
                        /
                      </span>
                      <span dir="ltr" lang="de" className="inline-flex items-center gap-1">
                        <span>VIP-Portal öffnen</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href="https://wa.me/212607949632"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-sm sm:text-base font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                  >
                    <span>WhatsApp · Prof. Khalid (+212607949632)</span>
                  </a>
                  <a
                    href="mailto:prof.khalid.de@gmail.com"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm sm:text-base font-semibold text-slate-200 transition-colors hover:border-[#FBBF24]/60 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>prof.khalid.de@gmail.com</span>
                  </a>
                </div>
              </div>
            )}
          </section>

          {/* Ruhiger Konto- / Registrierungsbereich */}
          <section
            aria-label={lang === 'ar' ? 'تسجيل المستخدمين وحساب التعلم' : 'Benutzerregistrierung und Konto'}
            data-testid="welcome-registration-section"
            className="mx-auto max-w-5xl px-4 sm:px-6"
          >
            <div className="rounded-2xl border border-[#FBBF24]/30 bg-gradient-to-r from-[#0B1426] via-[#132240] to-[#0B1426] p-6 sm:p-8">
              {!currentUser ? (
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2.5 max-w-2xl">
                    <h2 dir="rtl" lang="ar" className="text-right text-xl sm:text-2xl font-extrabold text-white">
                      الدخول السريع للمنصة (الاسم + رمز سري من 6 أرقام)
                    </h2>
                    <p dir="ltr" lang="de" className="text-left text-base font-semibold text-[#FBBF24]">
                      Schnell-Zugang (Name + 6-stelliger Geheimcode)
                    </p>
                    <p dir="rtl" lang="ar" className="text-right text-base leading-relaxed text-slate-200">
                      اكتب اسمك الكامل واختر رمزاً سرياً من 6 أرقام للدخول أو التسجيل فوراً. بعد تفعيل حسابك من الأستاذ خالد تفتح لك جميع المستويات A1–C2 والامتحانات مباشرة.
                    </p>
                    <p dir="ltr" lang="de" className="text-left text-sm sm:text-base leading-relaxed text-slate-300">
                      Gib einfach deinen Namen und einen 6-stelligen Geheimcode (PIN) ein — keine E-Mail nötig. Nach der Freischaltung durch Prof. Khalid bleibst du dauerhaft eingeloggt.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      data-testid="welcome-quick-login-cta"
                      onClick={onOpenLogin}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-6 py-4 text-base font-extrabold text-[#0B1426] shadow-sm transition-colors hover:bg-[#FDE047] whitespace-nowrap cursor-pointer"
                    >
                      <LogIn className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span dir="rtl" lang="ar">
                        دخول
                      </span>
                      <span aria-hidden="true" className="opacity-60">
                        /
                      </span>
                      <span dir="ltr" lang="de">
                        Weiter →
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-bold text-white">
                      {lang === 'ar'
                        ? `مرحباً بك مجدداً، ${currentUser.fullName}`
                        : `Willkommen zurück, ${currentUser.fullName}`}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300">
                      {currentUser.loginIdentifier || currentUser.email} ·{' '}
                      {lang === 'ar' ? 'المستوى المستهدف:' : 'Zielniveau:'}{' '}
                      <strong className="text-[#FBBF24]">{currentUser.targetLevel}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={onOpenProfile}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-4 py-2.5 text-sm font-bold text-white transition hover:border-[#FBBF24]/60 hover:text-[#FBBF24] cursor-pointer"
                    >
                      <Settings2 className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'إدارة الحساب' : 'Mein Konto verwalten'}</span>
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={onOpenAdminFolder}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#A81818] cursor-pointer"
                      >
                        <FolderLock className="h-4 w-4" aria-hidden="true" />
                        <span>{t(lang, 'adminPanel')}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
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

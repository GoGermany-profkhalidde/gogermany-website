import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Crown,
  FileText,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  Lock,
  Mic,
  PenTool,
  Play,
  Settings2,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import type { DeutschlandSectionId } from '../types/deutschlandCenter';
import type { LearningCenterLevel } from '../types/learningCenter';
import { canAccessLevel, computeLevelStats } from '../utils/examLogic';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import { ContactSection } from './contact/ContactSection';
import { FooterVisitorBar } from './FooterVisitorBar';
import { OnboardingVideoModal } from './OnboardingVideoModal';
import { UserProfileBar } from './UserProfileBar';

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

const LEVEL_CARDS: {
  level: ExamLevel | 'C2';
  titleDe: string;
  titleAr: string;
  descDe: string;
  descAr: string;
  accentBorder: string;
  badgeClass: string;
}[] = [
  {
    level: 'A1',
    titleDe: 'Start Deutsch A1',
    titleAr: 'المستوى التأسيسي A1',
    descDe: 'Erste Schritte, Alltag, Vorstellung & offizielle Start-Deutsch-1-Aufgaben (telc · Goethe · ÖSD).',
    descAr: 'الخطوات الأولى، الحياة اليومية، التعريف بالنفس وتمارين Start Deutsch 1 الرسمية.',
    accentBorder: 'hover:border-sky-400/60',
    badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
  },
  {
    level: 'A2',
    titleDe: 'Grundlagen A2',
    titleAr: 'مستوى الأساسيات A2',
    descDe: 'Alltagssituationen, Perfekt, Briefe, Durchsagen & prüfungsnahe A2-Modelltests.',
    descAr: 'مواقف الحياة اليومية، الزمن الماضي، الرسائل ونماذج امتحانات A2 الأصلية.',
    accentBorder: 'hover:border-emerald-400/60',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
  {
    level: 'B1',
    titleDe: 'Zertifikat Deutsch B1',
    titleAr: 'شهادة اللغة الألمانية B1',
    descDe: 'Lesen, Sprachbausteine, Hören, Schreiben & Sprechen nach telc-, Goethe- & ÖSD-Format.',
    descAr: 'القراءة، القواعد، الاستماع، الكتابة والتحدث وفق صيغ telc و Goethe و ÖSD.',
    accentBorder: 'hover:border-[#FBBF24]/70',
    badgeClass: 'bg-[#FBBF24]/20 text-[#FBBF24] border-[#FBBF24]/40',
  },
  {
    level: 'B2',
    titleDe: 'Beruf & Zertifikat B2',
    titleAr: 'المستوى المهني والشهادة B2',
    descDe: 'Anspruchsvolle Sachtexte, Beschwerdebriefe, Präsentationen & 9 komplette telc-B2-Modelltests.',
    descAr: 'نصوص متقدمة، رسائل الشكوى، العروض التقديمية ونماذج امتحانات telc B2 الكاملة.',
    accentBorder: 'hover:border-[#F87171]/70',
    badgeClass: 'bg-[#C81E1E]/25 text-rose-200 border-[#F87171]/40',
  },
  {
    level: 'C1',
    titleDe: 'Hochschule & Beruf C1',
    titleAr: 'مستوى الجامعة والمهنة C1',
    descDe: 'Akademische Texte, komplexe Argumentation, Hochschule C1 & präziser Ausdruck.',
    descAr: 'نصوص أكاديمية، حجج متقدمة، تحضير C1 Hochschule وتعبير دقيق.',
    accentBorder: 'hover:border-violet-400/60',
    badgeClass: 'bg-violet-500/20 text-violet-200 border-violet-400/35',
  },
  {
    level: 'C2',
    titleDe: 'Großes Sprachdiplom C2',
    titleAr: 'المستوى الإتقاني C2',
    descDe: 'Stilsicherheit auf muttersprachlichem Niveau, Fachsprache, Wissenschaft & C2-Lernzentrum.',
    descAr: 'إتقان اللغة بمستوى متقدم جداً، اللغة التخصصية والأكاديمية في مركز التعلم C2.',
    accentBorder: 'hover:border-amber-300/60',
    badgeClass: 'bg-amber-400/20 text-amber-200 border-amber-300/40',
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
  grammarVocabLocked = false,
  careerStudioLocked = false,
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
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  const isAr = lang === 'ar';
  const isAdmin = Boolean(
    currentUser && (currentUser.role === 'admin' || currentUser.firebaseRole === 'dozent')
  );
  const completedTotal = Object.values(progressMap).filter((p) => p.completed).length;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-testid="welcome-screen"
      className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white"
    >
      <div>
        {/* FULL MIDNIGHT-NAVY HEADER BAR */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="h-[2px] w-full bg-gradient-to-r from-[#0B1426] via-[#C81E1E] to-[#FBBF24]" />
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:flex-nowrap sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 shrink-0">
              <div className="sm:hidden">
                <BrandLogo variant="dark" size="sm" />
              </div>
              <div className="hidden sm:block">
                <BrandLogo variant="dark" showSubtitle size="md" />
              </div>

              {/* Primary Desktop Navigation */}
              <nav
                aria-label="Hauptnavigation"
                className="hidden lg:flex items-center gap-1 ml-2"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('niveaus')}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'المستويات A1–C2' : 'Niveaus A1–C2'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTelcTrainer?.()}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'تدريب telc' : 'telc Training'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenExamCenter?.('B2')}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'مركز الامتحانات' : 'Prüfungszentrum'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLearningCenter()}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'مركز التعلم' : 'Lernzentrum'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('karriere')}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'التكوين والعمل' : 'Ausbildung & Karriere'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('kontakt')}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-[#FBBF24] transition-colors cursor-pointer"
                >
                  {isAr ? 'التواصل' : 'Kontakt'}
                </button>
              </nav>
            </div>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Language Toggle DE / AR */}
              <div
                role="group"
                aria-label="Sprache wählen"
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.06] p-0.5 text-[11px] font-bold"
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('de')}
                  className={`rounded-md px-2 py-1 transition cursor-pointer ${
                    lang === 'de'
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('ar')}
                  className={`rounded-md px-2 py-1 transition cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>

              {/* Notifications Bell */}
              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={isAr ? 'الإشعارات' : 'Benachrichtigungen'}
                className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {unreadNotifications > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C81E1E] px-1 text-[10px] font-extrabold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Admin Dozenten-Studio Button */}
              {isAdmin && onOpenDozentenStudio && (
                <button
                  type="button"
                  data-testid="header-dozenten-studio-btn"
                  onClick={onOpenDozentenStudio}
                  className="hidden sm:inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#FBBF24] px-2.5 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dozent-Studio</span>
                </button>
              )}

              {/* Account / Login / Profile Bar */}
              {!currentUser && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 text-xs font-bold text-white hover:border-[#FBBF24]/60 hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'تسجيل الدخول' : 'Anmelden'}
                </button>
              )}

              <UserProfileBar
                currentUser={currentUser}
                lang={lang}
                onOpenRegister={onOpenRegister}
                onOpenProfile={onOpenProfile}
                onOpenAdminFolder={onOpenAdminFolder}
                onOpenDozentenStudio={onOpenDozentenStudio}
                onLogout={onLogout}
              />
            </div>
          </div>
        </header>

        {/* OPTIONAL LOCKED NOTICE */}
        {lockedLevelNotice && (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
            <div className="rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-amber-100">
              <span>{lockedLevelNotice}</span>
              {onDismissLockedNotice && (
                <button
                  type="button"
                  onClick={onDismissLockedNotice}
                  aria-label="Hinweis schließen"
                  className="rounded-lg p-1 text-amber-200 hover:bg-white/10 cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* MAIN CONTENT (FULL WIDTH max-w-7xl) */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
          {/* HERO SECTION */}
          <section
            aria-label="GoGermany Hero"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/10 px-3.5 py-1.5 text-xs font-bold text-[#FBBF24]">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'GoGermany · المنصة الشاملة لتعلم الألمانية والتحضير للامتحانات الرسمية'
                    : 'GoGermany · Offizielle Prüfungsvorbereitung & Deutsch-Akademie'}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {isAr ? (
                    <>
                      تعلم الألمانية ونجح في امتحانات{' '}
                      <span className="text-[#FBBF24]">telc و Goethe و ÖSD</span> مع الأستاذ خالد
                    </>
                  ) : (
                    <>
                      Deutsch lernen &amp; sicher bestehen —{' '}
                      <span className="text-[#FBBF24]">telc, Goethe &amp; ÖSD</span> mit Prof. Khalid
                    </>
                  )}
                </h1>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                  {isAr
                    ? 'تدريب تفاعلي كامل لجميع المستويات من A1 إلى C2: نماذج امتحانات أصلية، مركز تعلم اللغة الألمانية، قواعد ومفردات جاهزة للطباعة، أستوديو السيرة الذاتية ورسائل التحفيز، وفرص التكوين المهني في ألمانيا.'
                    : 'Interaktive Prüfungssimulationen, vollständige Modelltests, Deutsch-Lernzentrum A1–C2, druckbare Grammatik-Arbeitsblätter, Video- & Diktat-Training sowie dein direkter Weg zu Ausbildung & Karriere in Deutschland.'}
                </p>
              </div>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-testid="hero-open-exam-center"
                  onClick={() => onOpenExamCenter?.('B2')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#A81818] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-colors cursor-pointer"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isAr ? 'مركز الامتحانات A1–C2' : 'Prüfungszentrum A1–C2 öffnen'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-testid="hero-open-learning-center"
                  onClick={() => onOpenLearningCenter('A1')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#FDE047] px-5 py-3 text-sm font-extrabold text-[#0B1426] shadow-md transition-colors cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isAr ? 'مركز تعلم الألمانية A1–C2' : 'Deutsch-Lernzentrum A1–C2'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="hero-onboarding-video-btn"
                  onClick={() => setOnboardingOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] hover:border-[#FBBF24]/60 hover:bg-white/[0.14] px-4 py-3 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4 text-[#FBBF24] fill-current" aria-hidden="true" />
                  <span>{isAr ? 'كيف تعمل المنصة؟' : 'Erklärvideo ansehen'}</span>
                </button>
              </div>

              {/* Key Platform Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <p className="font-display text-lg sm:text-xl font-extrabold text-[#FBBF24] tabular-nums">
                    A1–C2
                  </p>
                  <p className="text-[11px] font-medium text-slate-300">
                    {isAr ? 'جميع المستويات' : 'Alle 6 GER-Stufen'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <p className="font-display text-lg sm:text-xl font-extrabold text-white tabular-nums">
                    telc · Goethe · ÖSD
                  </p>
                  <p className="text-[11px] font-medium text-slate-300">
                    {isAr ? '3 جهات رسمية' : '3 Prüfungsformate'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <p className="font-display text-lg sm:text-xl font-extrabold text-white tabular-nums">
                    {exercises.length}+
                  </p>
                  <p className="text-[11px] font-medium text-slate-300">
                    {isAr ? 'تمرين ونموذج امتحان' : 'Übungen & Modelltests'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <p className="font-display text-lg sm:text-xl font-extrabold text-emerald-300 tabular-nums">
                    {completedTotal}
                  </p>
                  <p className="text-[11px] font-medium text-slate-300">
                    {isAr ? 'تمارينك المكتملة' : 'Erledigte Übungen'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hero Showcase Card — Prof. Khalid & Quick Highlights */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0B1426] via-[#132548] to-[#0B1426] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.35)] space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={LOGO_SRC}
                    alt="Prof. Khalid — GoGermany"
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-md shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                      {isAr ? 'الأستاذ خالد · GoGermany' : 'PROF. KHALID · GOGERMANY'}
                    </p>
                    <h2 className="font-display text-xl font-extrabold text-white leading-snug">
                      {isAr
                        ? 'مرافقة شخصية حتى النجاح في الامتحان'
                        : 'Dein kompletter Begleiter zum Zertifikat'}
                    </h2>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    data-testid="hero-telc-shortcut"
                    onClick={() => onOpenTelcTrainer?.()}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#FBBF24]/35 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-4 py-3 text-left transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Award className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-white">
                          telc Prüfungstraining (B1 &amp; B2)
                        </p>
                        <p className="text-xs text-slate-300 truncate">
                          9 komplette Modelltests · Prüfungsarchiv DE/AR · Hören &amp; Sprechen
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    data-testid="hero-ausbildung-shortcut"
                    onClick={() => onOpenAusbildungMarokko?.()}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.05] hover:border-[#F87171]/60 hover:bg-white/[0.09] px-4 py-3 text-left transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Briefcase className="h-5 w-5 text-[#F87171] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-white">
                          Ausbildungsplätze für Marokkaner
                        </p>
                        <p className="text-xs text-slate-300 truncate">
                          Chancen-Check · 31 Top-Arbeitgeber · Direkt bewerben
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    data-testid="hero-vip-shortcut"
                    onClick={() => onOpenVipPortal?.()}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.05] hover:border-[#FBBF24]/60 hover:bg-white/[0.09] px-4 py-3 text-left transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Crown className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-white">
                          VIP Prüfungsvorbereitung &amp; Beratung
                        </p>
                        <p className="text-xs text-slate-300 truncate">
                          Persönliches B1/B2-Coaching &amp; exklusive Materialien
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                {isAdmin && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {onOpenDozentenStudio && (
                      <button
                        type="button"
                        onClick={onOpenDozentenStudio}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FBBF24] px-3 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 cursor-pointer"
                      >
                        <Settings2 className="h-3.5 w-3.5" />
                        Dozenten-Studio
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onOpenAdminFolder}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C81E1E] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#A81818] cursor-pointer"
                    >
                      Admin-Dashboard
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 1: SPRACHNIVEAUS A1–C2 */}
          <section id="niveaus" className="scroll-mt-24 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
                  {isAr ? 'الخطوة 1 · اختر مستواك' : 'SCHRITT 1 · SPRACHNIVEAU WÄHLEN'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
                  {isAr
                    ? 'جميع مستويات اللغة الألمانية (A1 – C2)'
                    : 'Deutsch-Niveaus von A1 bis C2 (telc · Goethe · ÖSD)'}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                {isAr
                  ? 'اختر مستواك للوصول إلى جميع التمارين ونماذج الامتحانات حسب الجهة الرسمية.'
                  : 'Wähle dein Zielniveau für gezielte Prüfungsformate, Übungskataloge und Extraübungen.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LEVEL_CARDS.map((card) => {
                const examLevel: ExamLevel | null = card.level === 'C2' ? null : card.level;
                const stats = examLevel
                  ? computeLevelStats(exercises, progressMap, examLevel)
                  : null;
                const unlocked = canAccessLevel(
                  card.level,
                  Boolean(currentUser),
                  currentUser?.role,
                  currentUser
                    ? {
                        status: currentUser.status,
                        allowedLevels: currentUser.allowedLevels,
                      }
                    : undefined
                );

                return (
                  <div
                    key={card.level}
                    data-testid={`level-card-${card.level}`}
                    className={`flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:bg-white/[0.07] ${card.accentBorder}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-extrabold ${card.badgeClass}`}
                        >
                          {card.level}
                        </span>
                        {unlocked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isAr ? 'مفتوح' : 'Freigeschaltet'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isAr ? 'يتطلب تسجيل الدخول' : 'Mit Anmeldung'}</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-extrabold text-white">
                          {isAr ? card.titleAr : card.titleDe}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {isAr ? card.descAr : card.descDe}
                        </p>
                      </div>

                      {stats && stats.totalExercises > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
                            <span>
                              {stats.completedCount} / {stats.totalExercises}{' '}
                              {isAr ? 'تمرين' : 'Übungen'}
                            </span>
                            <span className="font-bold text-[#FBBF24]">{stats.completionRate}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#FBBF24]"
                              style={{ width: `${stats.completionRate}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() =>
                          examLevel ? onOpenLevelProviders(examLevel) : onOpenC2Level?.()
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#FBBF24] hover:text-[#0B1426] px-3.5 py-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer"
                      >
                        <span>
                          {!examLevel
                            ? isAr
                              ? 'فتح مستوى C2'
                              : 'C2 Lernzentrum öffnen'
                            : isAr
                              ? `فتح مستوى ${examLevel}`
                              : `${examLevel} öffnen`}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {examLevel && stats && stats.extraCount > 0 && (
                        <button
                          type="button"
                          onClick={() => onSelectExtraLevel(examLevel)}
                          className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#FBBF24]/50 px-3 py-2.5 text-[11px] font-bold text-slate-200 hover:text-[#FBBF24] transition-colors cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                          <span>Extra ({stats.extraCount})</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 2: ZENTRALE LERN- & PRÜFUNGSZENTREN */}
          <section id="zentren" className="scroll-mt-24 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
                {isAr ? 'مراكز التدريب والتعلم التفاعلي' : 'PRÜFUNGS- & LERNZENTREN'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
                {isAr
                  ? 'أدوات GoGermany المتخصصة للنجاح في الامتحان'
                  : 'Alle Trainingsmodule & Fachzentren auf einen Blick'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. telc Prüfungstraining (B1 & B2) */}
              <button
                type="button"
                data-testid="card-telc-trainer"
                onClick={() => onOpenTelcTrainer?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-[#FBBF24]/35 bg-gradient-to-br from-[#0B1426] via-[#16284C] to-[#0B1426] p-6 shadow-md transition-all hover:-translate-y-0.5 hover:border-[#FBBF24] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-[#FBBF24]/20 border border-[#FBBF24]/40 px-2.5 py-1 text-[11px] font-extrabold text-[#FBBF24]">
                      B1 &amp; B2 · 9 Modelltests
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    telc Prüfungstraining &amp; Archiv
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Zweisprachiges Prüfungsarchiv (DE/AR), 9 komplette telc-Modelltests mit 90-Min.-Timer,
                    Lesen 1–3, Sprachbausteine 1–2, Hörverstehen, Schreiben &amp; Sprechen.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24] group-hover:translate-x-0.5 transition-transform">
                  <span>telc-Training starten</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 2. GoGermany Prüfungszentrum A1–C2 */}
              <button
                type="button"
                data-testid="card-exam-center"
                onClick={() => onOpenExamCenter?.('B2')}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-[#F87171]/70 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E]/20 text-[#F87171]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      Goethe · telc · ÖSD
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Prüfungszentrum A1–C2
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Alle offiziellen Formate von Goethe-Institut, telc und ÖSD mit Simulations- &amp;
                    Trainingsmodus, Redemittel-Tresor und Prüfungsstrategie.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F87171] group-hover:translate-x-0.5 transition-transform">
                  <span>Prüfungszentrum öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 3. Deutsch-Lernzentrum A1–C2 */}
              <button
                type="button"
                data-testid="card-learning-center"
                onClick={() => onOpenLearningCenter('A1')}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-[#FBBF24]/70 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBBF24]/20 text-[#FBBF24]">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      30 Bereiche · A1–C2
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Deutsch-Lernzentrum
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Themenbibliothek, Verben &amp; Präpositionen, Redewendungen, Dialoge, Fehlerkorrektur
                    und interaktive Quizze auf Deutsch &amp; Arabisch.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24] group-hover:translate-x-0.5 transition-transform">
                  <span>Lernzentrum betreten</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 4. Grammatik & Wortschatz (A1–C2 · A4 Arbeitsblätter) */}
              <button
                type="button"
                data-testid="card-grammar-vocab"
                onClick={() => onOpenGrammarVocab?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      {grammarVocabLocked && <Lock className="h-3 w-3 text-[#FBBF24]" />}
                      <span>A1–C2 · A4 PDF</span>
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Grammatik &amp; Wortschatz
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Übungs-Generator (A1–C2), prüfungsrelevante Grammatik-Arbeitsblätter, thematische
                    Vokabellisten &amp; druckfertige DIN-A4-PDFs mit Lösungen.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300 group-hover:translate-x-0.5 transition-transform">
                  <span>Grammatik &amp; Übungen öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 5. Interaktives Video-Lernstudio */}
              <button
                type="button"
                data-testid="card-video-studio"
                onClick={() => onOpenVideoStudio?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                      <Film className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      A1–B2 · Video
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Interaktives Video-Lernstudio
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Authentische Deutsch-Videos mit zweisprachigen Untertiteln, Vokabelhilfen und
                    direkten Verständnisfragen zum Mitlernen.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 group-hover:translate-x-0.5 transition-transform">
                  <span>Video-Lektionen ansehen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 6. Diktat- & Aussprache-Training */}
              <div className="flex flex-col justify-between gap-3">
                <button
                  type="button"
                  data-testid="card-dictation-trainer"
                  onClick={() => onOpenDictationTrainer?.()}
                  className="group flex-1 text-left flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.05] p-5 transition-all hover:border-teal-400/60 hover:bg-white/[0.08] cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 shrink-0">
                      <PenTool className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-extrabold text-white">
                        Diktat-Training (A1–B2)
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Hören, tippen &amp; Rechtschreibung mit Sofortkorrektur trainieren.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-teal-300 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-testid="card-pronunciation-trainer"
                  onClick={() => onOpenPronunciationTrainer?.()}
                  className="group flex-1 text-left flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.05] p-5 transition-all hover:border-amber-400/60 hover:bg-white/[0.08] cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 shrink-0">
                      <Volume2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-extrabold text-white">
                        Aussprache- &amp; Sprechtrainer
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Phonetik, Umlaute, Mikrofon-Check &amp; Pflege-Aussprache.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 3: AUSBILDUNG, BEWERBUNG & DEUTSCHLAND-ZENTRUM */}
          <section id="karriere" className="scroll-mt-24 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
                {isAr ? 'التكوين المهني، العمل والحياة في ألمانيا' : 'KARRIERE, AUSBILDUNG & VISUM'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
                {isAr
                  ? 'طريقك العملي إلى التكوين المهني والعمل في ألمانيا'
                  : 'Dein Weg nach Deutschland — Ausbildung, Bewerbung & Beratung'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 1. Ausbildungsplätze für Marokkaner */}
              <button
                type="button"
                data-testid="card-ausbildung-marokko"
                onClick={() => onOpenAusbildungMarokko?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-[#F87171]/35 bg-gradient-to-br from-[#0B1426] via-[#1C2342] to-[#0B1426] p-6 transition-all hover:-translate-y-0.5 hover:border-[#F87171] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-extrabold text-white">
                      DIREKT &amp; AKTUELL
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Ausbildungsplätze für Marokkaner
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    3-Sekunden-Chancen-Check, 31 geprüfte Top-Arbeitgeber in Pflege, IT, Handwerk &amp;
                    Hotellerie, 5 Live-Suchportale und persönliche Merkliste.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24]">
                  <span>Ausbildungsplätze entdecken</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 2. Bewerbungs-Studio */}
              <button
                type="button"
                data-testid="card-career-studio"
                onClick={() => onOpenCareerStudio?.('home')}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-[#FBBF24]/70 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBBF24]/20 text-[#FBBF24]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      {careerStudioLocked && <Lock className="h-3 w-3 text-[#FBBF24]" />}
                      <span>DIN 5008 · A4 PDF</span>
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    GoGermany Bewerbungs-Studio (CV &amp; Anschreiben)
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Professionellen deutschen Lebenslauf und formelles Motivationsschreiben mit
                    Berufs-Vorlagen und sauberem DIN-A4-Export erstellen.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24]">
                  <span>Bewerbungs-Studio öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 3. Deutschland-Zentrum */}
              <button
                type="button"
                data-testid="card-deutschland-center"
                onClick={() => onOpenDeutschlandCenter?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-white/[0.08] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                      <Globe className="h-3 w-3 text-sky-300" />
                      <span>DE + العربية</span>
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Deutschland-Zentrum
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Alle Schritte für Ausbildung, Studium, Arbeit, Visum, Chancenkarte,
                    Zeugnisanerkennung und Behörden in Deutschland zweisprachig erklärt.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300">
                  <span>Deutschland-Zentrum öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              {/* 4. VIP Prüfungsvorbereitung & Beratung */}
              <button
                type="button"
                data-testid="card-vip-portal"
                onClick={() => onOpenVipPortal?.()}
                className="group text-left flex flex-col justify-between rounded-2xl border border-[#FBBF24]/35 bg-[#FBBF24]/[0.07] p-6 transition-all hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-[#FBBF24]/[0.12] cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBBF24] text-[#0B1426]">
                      <Crown className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#FBBF24]/20 border border-[#FBBF24]/40 px-2.5 py-1 text-[11px] font-extrabold text-[#FBBF24]">
                      <Headphones className="h-3 w-3" />
                      <Mic className="h-3 w-3" />
                      <span>VIP B1 &amp; B2</span>
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    VIP Prüfungsvorbereitung mit Prof. Khalid
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    Intensives B1/B2-Prüfungstraining, persönliche Begleitung, exklusive VIP-Themen
                    und direkte Unterstützung bei Freischaltung &amp; Prüfungsanmeldung.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FBBF24]">
                  <span>VIP-Portal öffnen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>
            </div>
          </section>

          {/* SECTION 4: DIREKTER KONTAKT (ORIGINAL CONTACT SECTION) */}
          <ContactSection lang={lang} />
        </main>
      </div>

      {/* ORIGINAL DARK FOOTER */}
      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />

      {/* ONBOARDING VIDEO MODAL */}
      <OnboardingVideoModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
      />
    </div>
  );
}

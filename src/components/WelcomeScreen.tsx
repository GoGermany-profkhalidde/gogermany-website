import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  FolderLock,
  Globe,
  Lock,
  LogIn,
  Phone,
  Settings2,
  UserPlus,
} from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import { canAccessLevel, computeLevelStats } from '../utils/examLogic';
import { t } from '../utils/i18n';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';
import { UserProfileBar } from './UserProfileBar';
import { ContactSection } from './contact/ContactSection';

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
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level?: LearningCenterLevel) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenAdminFolder: () => void;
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
  onSelectExtraLevel,
  onOpenLearningCenter,
  onOpenRegister,
  onOpenLogin,
  onOpenProfile,
  onOpenAdminFolder,
  onLogout,
  lockedLevelNotice,
  onDismissLockedNotice,
}: WelcomeScreenProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const isAdmin = Boolean(
    currentUser && (currentUser.firebaseRole === 'dozent' || currentUser.role === 'admin')
  );

  const handleOpenLevel = (item: (typeof LEVEL_META)[number]) => {
    if (item.examLevel) {
      onOpenLevelProviders(item.examLevel);
    } else {
      onOpenLearningCenter(item.level);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white">
      <div>
        {/* Deep Midnight Navy Top Bar matching GoGermany Brand Reference */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
            <div className="min-w-0 shrink">
              <BrandLogo variant="dark" showSubtitle size="sm" />
            </div>

            <nav
              aria-label="Niveaus A1 bis C2"
              className="hidden items-center gap-4 text-xs font-semibold tracking-wide text-slate-200 lg:flex"
            >
              {LEVEL_META.map((item) => (
                <button
                  key={item.level}
                  type="button"
                  data-testid={`nav-level-${item.level}`}
                  onClick={() => handleOpenLevel(item)}
                  title={`${item.level} — ${t(lang, 'levelOpenNow')}`}
                  className="inline-flex items-center gap-1 text-slate-100 transition-colors hover:text-[#FBBF24] whitespace-nowrap shrink-0"
                >
                  <span>{item.level}</span>
                </button>
              ))}

              <span aria-hidden="true" className="h-4 w-px bg-white/15" />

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
                className="inline-flex items-center gap-1.5 text-slate-100 transition-colors hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تواصل معنا' : 'Kontakt'}</span>
              </a>
            </nav>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Bilingual DE / العربية Switcher */}
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                aria-label="Sprache wechseln"
                data-testid="lang-toggle-btn"
                className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2 sm:px-3 text-xs font-bold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Globe className="hidden sm:block h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span className="sm:hidden">{lang === 'de' ? 'AR' : 'DE'}</span>
                <span className="hidden sm:inline">{lang === 'de' ? 'العربية' : 'Deutsch'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={t(lang, 'notifications')}
                className="relative inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0 sm:px-3"
              >
                <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24]" aria-hidden="true" />
                <span className="hidden md:inline">{t(lang, 'notifications')}</span>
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
                aria-label="Deutsch-Lernzentrum A1–C2 | مركز تعلم اللغة الألمانية"
                className="hidden sm:inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/60 bg-[#C81E1E] px-2 sm:px-3 text-[11px] sm:text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span className="2xl:hidden">Lernzentrum A1–C2</span>
                <span className="hidden 2xl:inline">
                  Deutsch-Lernzentrum A1–C2 | مركز تعلم الألمانية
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

        <main className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-8 space-y-10">
          {/* Centered GoGermany Emblem Hero (Exact Pattern from Reference) */}
          <section className="mx-auto max-w-3xl text-center space-y-4">
            <div className="flex justify-center">
              <img
                src={LOGO_SRC}
                alt="GoGermany – Deutsch lernen mit Prof. Khalid"
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover ring-2 ring-[#FBBF24] shadow-[0_0_32px_rgba(251,191,36,0.28)]"
              />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FBBF24]">
              {lang === 'ar'
                ? 'تعلم الألمانية مع الأستاذ خالد · A1–C2 مفتوح بالكامل'
                : 'DEUTSCH LERNEN MIT PROF. KHALID · ALLE NIVEAUS A1–C2 FREI ZUGÄNGLICH'}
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
                ? 'منصتك التفاعلية الشاملة لتعلم اللغة الألمانية من A1 إلى C2 — قواعد، مفردات، أفعال، محادثة، حياة يومية في ألمانيا، تدريب مهني، جامعة وامتحانات Goethe و telc و ÖSD بدون أي قيود.'
                : 'Das vollständige Deutsch-Lernzentrum für alle Niveaus von A1 bis C2: Grammatik, Wortschatz, Verben, Beruf & Studium, Alltag in Deutschland sowie telc-, Goethe- & ÖSD-Prüfungsvorbereitung — komplett frei zugänglich.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                data-testid="hero-open-learning-center-btn"
                onClick={() => onOpenLearningCenter()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition-colors hover:bg-[#DC2626]"
              >
                <BookOpen className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'افتح مركز تعلم الألمانية (30 قسماً · A1–C2)'
                    : 'Deutsch-Lernzentrum öffnen (30 Bereiche · A1–C2)'}
                </span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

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
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] lg:hidden"
              >
                <Phone className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تواصل معنا · Prof. Khalid' : 'Kontakt · Prof. Khalid'}</span>
              </a>
            </div>
          </section>

          {/* 6-Card Sprachniveau wählen Grid (A1–C2 alle frei zugänglich) */}
          <section aria-label="Prüfungsniveaus A1 bis C2" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? 'اختر مستواك اللغوي (A1–C2)' : 'Sprachniveau wählen (A1–C2)'}
              </h2>
              <span className="text-xs font-medium text-emerald-300 tabular-nums">
                {lang === 'ar'
                  ? `جميع المستويات A1–C2 مفتوحة بالكامل · ${exercises.length} وحدة تدريبية + 30 قسم تعلم`
                  : `Alle Niveaus A1–C2 frei zugänglich · ${exercises.length} Prüfungsmodule + 30 Lernbereiche`}
              </span>
            </div>

            {lockedLevelNotice && (
              <div
                role="status"
                data-testid="locked-level-notice"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-4 py-3 text-xs sm:text-sm text-amber-100"
              >
                <div className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                  <span>{lockedLevelNotice}</span>
                </div>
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
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {LEVEL_META.map((item) => {
                const stats = item.examLevel
                  ? computeLevelStats(exercises, progressMap, item.examLevel)
                  : { totalExercises: 30, extraCount: 12, completedCount: 0, completionRate: 0 };
                const locked = item.examLevel ? !canAccessLevel(item.examLevel, false) : false;
                const progressWidth = Math.max(
                  stats.completedCount > 0 ? 4 : 0,
                  stats.completionRate
                );
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`level-card-${item.level}`}
                    onClick={() => handleOpenLevel(item)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#FBBF24]/45 bg-white/[0.07] p-5 text-start backdrop-blur-xs shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-white/[0.11] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)]"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-3xl font-extrabold tracking-tight ${item.accentClass}`}
                        >
                          {item.level}
                        </span>
                        <span className="font-mono text-[11px] text-slate-300/80 tabular-nums">
                          {item.examLevel
                            ? `${stats.totalExercises} ${lang === 'ar' ? 'وحدة' : 'Module'}`
                            : lang === 'ar'
                              ? '30 قسماً'
                              : '30 Bereiche'}
                        </span>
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
                              ? 'مركز التعلم'
                              : 'Lernzentrum'}
                        </span>
                        <span>
                          {item.examLevel
                            ? `${stats.completedCount} ${lang === 'ar' ? 'مكتمل' : 'erledigt'}`
                            : 'GDS · C2'}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-[#FBBF24] transition-all duration-300"
                          style={{ width: `${progressWidth}%` }}
                        />
                      </div>

                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#FBBF24] group-hover:text-amber-200">
                        {locked ? (
                          <>
                            <Lock className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]/80" aria-hidden="true" />
                            <span>{t(lang, 'levelLockedNotReleased')}</span>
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

          {/* Bottom Extraübungen für alle Niveaus Bar (A1–C2 frei zugänglich) */}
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
                    ? 'وصول مباشر إلى نماذج الاختبارات، اختبارات القواعد، النصائح وتمارين القراءة والـ Sprachbausteine لجميع المستويات.'
                    : 'Direktzugriff auf komplette Modelltests, Grammatiktests, Tipps sowie Zusatzübungen zu Lesen, Sprachbausteinen, Hören, Schreiben und Sprechen für alle Niveaus.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {LEVEL_META.map((item) => {
                  const stats = item.examLevel
                    ? computeLevelStats(exercises, progressMap, item.examLevel)
                    : null;
                  return (
                    <button
                      key={item.level}
                      type="button"
                      onClick={() =>
                        item.examLevel
                          ? onSelectExtraLevel(item.examLevel)
                          : onOpenLearningCenter('C2')
                      }
                      title={`${item.level} Extra — ${t(lang, 'levelOpenNow')}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/50 bg-white/[0.08] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FBBF24] hover:bg-[#C81E1E] hover:text-white whitespace-nowrap shrink-0 tabular-nums"
                    >
                      <span>{item.level} {item.examLevel ? 'Extra' : 'Lernzentrum'}</span>
                      {stats && <span className="text-slate-200">({stats.extraCount})</span>}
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
                      ? 'سجّل حسابك المجاني واحفظ تقدمك في جميع المستويات'
                      : 'Jetzt kostenlos bei GoGermany registrieren'}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    {lang === 'ar'
                      ? 'التعلم مفتوح للجميع دون قيود، وبعد التسجيل يراجع الأستاذ خالد حسابك ويؤكده لتفعيل تسجيل الدخول وحفظ تقدمك تلقائياً على جميع أجهزتك.'
                      : 'Alle Lerninhalte A1–C2 bleiben frei zugänglich. Nach deiner Registrierung bestätigt Prof. Khalid dein Konto – danach kannst du dich jederzeit anmelden und deinen Fortschritt geräteübergreifend speichern.'}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? '1. تسجيل مجاني عبر Google' : '1. Kostenlos registrieren'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? '2. تأكيد المشرف (الأستاذ خالد)' : '2. Bestätigung durch den Admin'}</span>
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

          {/* Offizieller Kontaktbereich GoGermany – Prof. Khalid */}
          <ContactSection lang={lang} />
        </main>
      </div>

      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={isAdmin}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}

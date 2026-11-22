import {
  ArrowLeft,
  ArrowRight,
  Bell,
  FolderLock,
  Globe,
  Lock,
  LogOut,
  User,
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

interface WelcomeScreenProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  unreadNotifications: number;
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  lang: UiLanguage;
  onChangeLang: (lang: UiLanguage) => void;
  onToggleNotifications: () => void;
  onOpenAuth: () => void;
  onOpenAdminFolder: () => void;
  onOpenVisitorDetails: () => void;
  onLogout: () => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  lockedLevelNotice?: string | null;
  onDismissLockedNotice?: () => void;
}

const LEVEL_META: {
  level: ExamLevel;
  accentClass: string;
  titleDe: string;
  titleAr: string;
  descDe: string;
  descAr: string;
}[] = [
  {
    level: 'A1',
    accentClass: 'text-white',
    titleDe: 'Start Deutsch 1',
    titleAr: 'المستوى التأسيسي A1',
    descDe: 'Erste Grundlagen für Alltag, Einkaufen & einfache Gespräche.',
    descAr: 'أساسيات الحياة اليومية والتسوق والمحادثات البسيطة.',
  },
  {
    level: 'A2',
    accentClass: 'text-sky-300',
    titleDe: 'Grundlagen Alltag',
    titleAr: 'أساسيات الحياة اليومية A2',
    descDe: 'Sichere Verständigung in Beruf, Freizeit & Reisen.',
    descAr: 'تواصل واثق في العمل وأوقات الفراغ والسفر.',
  },
  {
    level: 'B1',
    accentClass: 'text-white',
    titleDe: 'Zertifikat Deutsch',
    titleAr: 'التحضير الشامل B1',
    descDe: 'Goethe, telc & ÖSD B1 mit KI-Korrektur, Grammatik & Simulationen.',
    descAr: 'تحضير كامل لغوته وtelc وÖSD مع تصحيح ذكي ومحاكاة.',
  },
  {
    level: 'B2',
    accentClass: 'text-[#F87171]',
    titleDe: 'Beruf & Alltag',
    titleAr: 'التحضير الشامل B2',
    descDe: 'Goethe, telc & ÖSD B2 mit Sachtexten, Hören, Schreiben & Sprechen.',
    descAr: 'تحضير احترافي لـ B2 للدراسة والتدريب المهني والعمل بألمانيا.',
  },
  {
    level: 'C1',
    accentClass: 'text-[#FBBF24]',
    titleDe: 'Hochschule & Beruf',
    titleAr: 'مستوى الجامعة والعمل C1',
    descDe: 'Akademische Texte, Erörterung & komplexe Hörbeiträge.',
    descAr: 'نصوص أكاديمية ومناقشات معمقة ومواضيع استماع متقدمة.',
  },
];

export function WelcomeScreen({
  exercises,
  progressMap,
  unreadNotifications,
  currentUser,
  visitorSummary,
  lang,
  onChangeLang,
  onToggleNotifications,
  onOpenAuth,
  onOpenAdminFolder,
  onOpenVisitorDetails,
  onLogout,
  onOpenLevelProviders,
  onSelectExtraLevel,
  lockedLevelNotice,
  onDismissLockedNotice,
}: WelcomeScreenProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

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
              aria-label="Niveaus A1 bis C1"
              className="hidden items-center gap-5 text-xs font-semibold tracking-wide text-slate-200 lg:flex"
            >
              {LEVEL_META.map((item) => {
                const locked = !canAccessLevel(
                  item.level,
                  Boolean(currentUser),
                  currentUser?.role
                );
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`nav-level-${item.level}`}
                    onClick={() => onOpenLevelProviders(item.level)}
                    title={
                      locked
                        ? `${item.level} — ${t(lang, 'levelLockedNotReleased')}`
                        : `${item.level} — ${t(lang, 'levelOpenNow')}`
                    }
                    className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      locked
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-100 hover:text-[#FBBF24]'
                    }`}
                  >
                    <span>{item.level}</span>
                    {locked && (
                      <Lock className="h-3 w-3 text-[#FBBF24]/80" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Bilingual DE / العربية Switcher */}
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'de' ? 'ar' : 'de')}
                aria-label="Sprache wechseln"
                data-testid="lang-toggle-btn"
                className="inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2 sm:px-3 text-xs font-bold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Globe className="hidden sm:block h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>{lang === 'de' ? 'العربية' : 'Deutsch'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleNotifications}
                aria-label={t(lang, 'notifications')}
                className="relative inline-flex h-8 sm:h-9 items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0 sm:px-3"
              >
                <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24]" aria-hidden="true" />
                <span className="hidden sm:inline">{t(lang, 'notifications')}</span>
                {unreadNotifications > 0 && (
                  <span className="font-mono text-[11px] font-bold text-[#FBBF24] tabular-nums">
                    ({unreadNotifications})
                  </span>
                )}
              </button>

              {currentUser?.role === 'admin' ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenAdminFolder}
                    className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 sm:px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#A81818] whitespace-nowrap shrink-0"
                  >
                    <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t(lang, 'adminPanel')}</span>
                    <span className="sm:hidden">Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    aria-label={t(lang, 'logout')}
                    className="inline-flex h-8 sm:h-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] px-2.5 text-slate-200 transition-colors hover:border-rose-400/60 hover:text-rose-300 shrink-0"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              ) : currentUser ? (
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="hidden max-w-[140px] truncate rounded-lg border border-[#FBBF24]/30 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-[#FBBF24] sm:inline-block">
                    {currentUser.fullName}
                  </span>
                  <button
                    type="button"
                    onClick={onLogout}
                    aria-label={t(lang, 'logout')}
                    className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/60 hover:text-rose-300 whitespace-nowrap shrink-0"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t(lang, 'logout')}</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 sm:px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#A81818] whitespace-nowrap shrink-0"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t(lang, 'loginOrAccount')}</span>
                  <span className="sm:hidden">{t(lang, 'loginShort')}</span>
                </button>
              )}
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
                ? 'تعلم الألمانية مع الأستاذ خالد'
                : 'DEUTSCH LERNEN MIT PROF. KHALID'}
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
                ? 'منصتك التفاعلية للتحضير لامتحانات A1 و A2 و B1 و B2 و C1 (Goethe و telc و ÖSD) — تدريب منهجي مع تصحيح ذكي فوري وشرح واضح.'
                : 'Ihr interaktives Prüfungstraining für A1, A2, B1, B2 und C1 (Goethe, telc & ÖSD) — gezielt üben mit sofortiger Auswertung, KI-Korrektur und klaren Erklärungen.'}
            </p>
          </section>

          {/* 5-Card Sprachniveau wählen Grid */}
          <section aria-label="Prüfungsniveaus A1 bis C1" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? 'اختر مستواك اللغوي' : 'Sprachniveau wählen'}
              </h2>
              <span className="text-xs font-medium text-slate-300/80 tabular-nums">
                {currentUser?.role === 'admin'
                  ? lang === 'ar'
                    ? `معاينة المدير · متاح للطلاب: A1 فقط · ${exercises.length} وحدة`
                    : `Admin-Vorschau · Für Schüler nur A1 geöffnet · ${exercises.length} Module`
                  : lang === 'ar'
                    ? `A1 مفتوح الآن · A2–C1 غير مفتوحة بعد · ${exercises.length} وحدة`
                    : `A1 jetzt geöffnet · A2–C1 noch nicht freigeschaltet · ${exercises.length} Module`}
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
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLevelProviders('A1')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#A81818]"
                  >
                    <span>{lang === 'ar' ? 'فتح A1 الآن' : 'Jetzt A1 lernen'}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LEVEL_META.map((item) => {
                const stats = computeLevelStats(exercises, progressMap, item.level);
                const locked = !canAccessLevel(
                  item.level,
                  Boolean(currentUser),
                  currentUser?.role
                );
                const progressWidth = Math.max(
                  stats.completedCount > 0 ? 4 : 0,
                  stats.completionRate
                );
                return (
                  <button
                    key={item.level}
                    type="button"
                    data-testid={`level-card-${item.level}`}
                    onClick={() => onOpenLevelProviders(item.level)}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-start backdrop-blur-xs transition-all ${
                      locked
                        ? 'border-white/10 bg-white/[0.03] opacity-80 hover:border-white/20 hover:bg-white/[0.05]'
                        : 'border-[#FBBF24]/50 bg-white/[0.07] shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:border-[#FBBF24] hover:bg-white/[0.11] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-3xl font-extrabold tracking-tight ${item.accentClass}`}
                        >
                          {item.level}
                        </span>
                        <span className="font-mono text-xs text-slate-300/80 tabular-nums">
                          {stats.totalExercises} {lang === 'ar' ? 'وحدة' : 'Module'}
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
                          {stats.extraCount} {lang === 'ar' ? 'إضافية' : 'Extraübungen'}
                        </span>
                        <span>
                          {stats.completedCount} {lang === 'ar' ? 'مكتمل' : 'erledigt'}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            locked ? 'bg-slate-400/50' : 'bg-[#FBBF24]'
                          }`}
                          style={{ width: `${progressWidth}%` }}
                        />
                      </div>

                      <span
                        className={`mt-3 inline-flex items-center gap-1.5 text-xs font-bold ${
                          locked
                            ? 'text-slate-300/80'
                            : 'text-[#FBBF24] group-hover:text-amber-200'
                        }`}
                      >
                        {locked ? (
                          <>
                            <Lock className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]/80" aria-hidden="true" />
                            <span>{t(lang, 'levelLockedNotReleased')}</span>
                          </>
                        ) : (
                          <>
                            <span>{t(lang, 'levelOpenNow')}</span>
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

          {/* Bottom Extraübungen für alle Niveaus Bar (Exact Reference Pattern) */}
          <section
            aria-label="Extraübungen für alle Niveaus"
            className="rounded-2xl border border-white/15 bg-white/[0.04] p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5 max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                  {lang === 'ar' ? 'تدريبات إضافية A1–C1' : 'ZUSATZTRAINING A1–C1'}
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  {lang === 'ar'
                    ? 'تمارين إضافية لجميع المستويات'
                    : 'Extraübungen für alle Niveaus'}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                  {lang === 'ar'
                    ? 'وصول مباشر إلى نماذج الاختبارات، اختبارات القواعد، النصائح وتمارين القراءة والـ Sprachbausteine المتجددة.'
                    : 'Direktzugriff auf komplette TELC-Modelltests, Grammatiktests, Tipps sowie Zusatzübungen zu Lesen, Sprachbausteinen, Hören, Schreiben und Sprechen.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {LEVEL_META.map((item) => {
                  const stats = computeLevelStats(exercises, progressMap, item.level);
                  const locked = !canAccessLevel(
                    item.level,
                    Boolean(currentUser),
                    currentUser?.role
                  );
                  return (
                    <button
                      key={item.level}
                      type="button"
                      onClick={() => onSelectExtraLevel(item.level)}
                      title={
                        locked
                          ? `${item.level} Extra — ${t(lang, 'levelLockedNotReleased')}`
                          : `${item.level} Extra — ${t(lang, 'levelOpenNow')}`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        locked
                          ? 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                          : 'border-[#FBBF24]/50 bg-white/[0.08] text-white hover:border-[#FBBF24] hover:bg-[#C81E1E] hover:text-white'
                      }`}
                    >
                      {locked && (
                        <Lock className="h-3 w-3 text-[#FBBF24]/80" aria-hidden="true" />
                      )}
                      <span>{item.level} Extra</span>
                      <span className={locked ? 'text-slate-400' : 'text-slate-200'}>
                        ({stats.extraCount})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>

      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={currentUser?.role === 'admin'}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}

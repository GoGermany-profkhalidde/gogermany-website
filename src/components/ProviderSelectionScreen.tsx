import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { getA1ProviderExerciseIds } from '../data/a1ProviderTracks';
import { EXAM_PROVIDERS_LIST, getExamProviderSpec } from '../data/examProviders';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type {
  ExamLevel,
  ExamProvider,
  Exercise,
  ExerciseProgress,
  UiLanguage,
} from '../types/exam';
import {
  canAccessLearningCenter,
  canAccessLevel,
  computeLevelStats,
} from '../utils/examLogic';
import { pickText, t } from '../utils/i18n';
import { BrandLogo } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';

interface ProviderSelectionScreenProps {
  level: ExamLevel;
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  visitorSummary: PublicVisitorSummary;
  currentUser?: UserProfile | null;
  lang: UiLanguage;
  lockedNotice: string | null;
  onDismissLockedNotice: () => void;
  onChangeLang: (lang: UiLanguage) => void;
  onSelectProvider: (level: ExamLevel, provider: ExamProvider) => void;
  onJumpToOpenA1: () => void;
  onOpenRegister?: () => void;
  onOpenLogin?: () => void;
  onBackToLevels: () => void;
  onOpenVisitorDetails: () => void;
  onOpenLearningCenter: () => void;
}

const PROVIDER_CARD_META: Record<
  ExamProvider,
  {
    accentText: string;
    badgeBg: string;
    titlePrefixDe: string;
    titlePrefixAr: string;
  }
> = {
  telc: {
    accentText: 'text-white',
    badgeBg: 'border-sky-400/30 bg-sky-400/10 text-sky-200',
    titlePrefixDe: 'telc',
    titlePrefixAr: 'telc',
  },
  goethe: {
    accentText: 'text-[#F87171]',
    badgeBg: 'border-rose-400/30 bg-rose-400/10 text-rose-200',
    titlePrefixDe: 'Goethe-Zertifikat',
    titlePrefixAr: 'Goethe-Zertifikat',
  },
  oesd: {
    accentText: 'text-[#FBBF24]',
    badgeBg: 'border-[#FBBF24]/30 bg-[#FBBF24]/10 text-amber-200',
    titlePrefixDe: 'ÖSD',
    titlePrefixAr: 'ÖSD',
  },
};

function computeProviderProgress(
  level: ExamLevel,
  provider: ExamProvider,
  exercises: Exercise[],
  progressMap: Record<string, ExerciseProgress>
): { completed: number; total: number; rate: number } {
  if (level === 'A1' && (provider === 'goethe' || provider === 'oesd')) {
    const ids = getA1ProviderExerciseIds(provider);
    const completed = ids.filter((id) => progressMap[id]?.completed).length;
    return {
      completed,
      total: ids.length,
      rate: ids.length > 0 ? Math.round((completed / ids.length) * 100) : 0,
    };
  }
  if (provider === 'telc') {
    const stats = computeLevelStats(exercises, progressMap, level);
    return {
      completed: stats.completedCount,
      total: stats.totalExercises,
      rate: stats.completionRate,
    };
  }
  // For B1/B2 Goethe & ÖSD, count completed prep items matching that provider or level
  const prefix = `${provider}-${level.toLowerCase()}-`;
  const matchingCompleted = Object.values(progressMap).filter(
    (p) => p.completed && p.exerciseId.toLowerCase().startsWith(prefix)
  ).length;
  const spec = getExamProviderSpec(provider, level);
  const total = Math.max(spec.modules.length + 2, matchingCompleted);
  return {
    completed: matchingCompleted,
    total,
    rate: total > 0 ? Math.min(100, Math.round((matchingCompleted / total) * 100)) : 0,
  };
}

export function ProviderSelectionScreen({
  level,
  exercises,
  progressMap,
  visitorSummary,
  currentUser = null,
  lang,
  lockedNotice,
  onDismissLockedNotice,
  onChangeLang,
  onSelectProvider,
  onOpenRegister,
  onOpenLogin,
  onBackToLevels,
  onOpenVisitorDetails,
  onOpenLearningCenter,
}: ProviderSelectionScreenProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const locked = !canAccessLevel(level, Boolean(currentUser), currentUser?.role, {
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
  const isAdminPreview = Boolean(
    currentUser && (currentUser.role === 'admin' || currentUser.firebaseRole === 'dozent')
  );

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gradient-to-b from-[#0E1B33] via-[#132240] to-[#0E1A30] text-white">
      <div>
        {/* Midnight Navy Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
            <button
              type="button"
              onClick={onBackToLevels}
              className="min-w-0 shrink rounded-lg text-start focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
            >
              <BrandLogo variant="dark" showSubtitle size="sm" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onBackToLevels}
                aria-label={t(lang, 'backToLevels')}
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 sm:px-3 text-xs font-semibold text-slate-100 transition-colors hover:border-[#FBBF24]/60 hover:text-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t(lang, 'backToLevels')}</span>
              </button>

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
                onClick={onOpenLearningCenter}
                data-testid="open-learning-center-btn"
                data-locked={learningCenterUnlocked ? 'false' : 'true'}
                aria-label="Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية"
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#FBBF24]/60 bg-[#C81E1E] px-2.5 sm:px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0"
              >
                {!learningCenterUnlocked ? (
                  <Lock className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                ) : (
                  <BookOpen className="h-3.5 w-3.5 text-[#FBBF24] shrink-0" aria-hidden="true" />
                )}
                <span className="sm:hidden">Lernzentrum</span>
                <span className="hidden sm:inline xl:hidden">Deutsch-Lernzentrum</span>
                <span className="hidden xl:inline">
                  Deutsch-Lernzentrum | مركز تعلم اللغة الألمانية
                </span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8 space-y-8">
          {/* Step Indicator & Level Title */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                <span>{lang === 'ar' ? 'الخطوة 2 من 4' : 'SCHRITT 2 VON 4'}</span>
                <span className="text-white/30">·</span>
                <span>{t(lang, 'chooseExamProvider')}</span>
              </div>

              {locked ? (
                <span
                  data-testid="provider-page-status-badge"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-200"
                >
                  <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>{t(lang, 'levelLockedNotReleased')}</span>
                </span>
              ) : isAdminPreview ? (
                <span
                  data-testid="provider-page-status-badge"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-3 py-1 text-xs font-bold text-[#FBBF24]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? 'معاينة المدير (مغلق للطلاب)'
                      : 'Admin-Vorschau (für Schüler gesperrt)'}
                  </span>
                </span>
              ) : (
                <span
                  data-testid="provider-page-status-badge"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>{t(lang, 'levelOpenNow')}</span>
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {lang === 'ar'
                  ? `${level} – التحضير للامتحان`
                  : `${level} – Prüfungsvorbereitung`}
              </h1>
              <div
                aria-hidden="true"
                className="h-1 w-24 rounded-full bg-gradient-to-r from-slate-700 via-[#DC2626] to-[#FBBF24]"
              />
              <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
                {locked
                  ? lang === 'ar'
                    ? `المستوى ${level} مغلق حالياً ولا يُفتح إلا بعد التسجيل وموافقة وتفعيل الأستاذ خالد.`
                    : `Das Sprachniveau ${level} ist gesperrt und wird erst nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.`
                  : lang === 'ar'
                    ? `اختر جهة الامتحان المناسبة لمستوى ${level}. لكل جهة مسار تحضير مستقل تماماً بهيكله الرسمي الخاص دون خلط بين المحتويات.`
                    : `Wähle deinen Prüfungsanbieter für ${level}. Jeder Anbieter besitzt einen eigenen, strikt getrennten Vorbereitungsbereich mit passender Prüfungsstruktur, eigenen Übungen, Modelltests und eigenem Fortschritt.`}
              </p>
            </div>
          </section>

          {/* Locked Level Banner for A1–C1 */}
          {(locked || lockedNotice) && (
            <div
              role="status"
              data-testid="provider-locked-banner"
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-5 py-4 text-sm text-amber-100"
            >
              <div className="flex items-start gap-3 max-w-2xl">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-white">
                    {lockedNotice ||
                      (lang === 'ar'
                        ? `المستوى ${level} مغلق حتى موافقة المشرف.`
                        : `Sprachniveau ${level} ist gesperrt (Freigabe durch Admin erforderlich).`)}
                  </p>
                  <p className="mt-0.5 text-xs text-amber-100/90">
                    {lang === 'ar'
                      ? 'يُفتح مركز التعلم ومركز الامتحانات والمستويات A1–C2 (telc و Goethe و ÖSD) بعد التسجيل وتأكيد الأستاذ خالد.'
                      : 'Das Deutsch-Lernzentrum, das Prüfungszentrum A1–C2 sowie alle Sprachniveaus (telc, Goethe-Zertifikat & ÖSD) werden erst nach Registrierung und Bestätigung durch Prof. Khalid freigegeben.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {!currentUser && onOpenRegister && (
                  <button
                    type="button"
                    data-testid="provider-locked-register-btn"
                    onClick={onOpenRegister}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3.5 py-2 text-xs font-bold text-[#0B1426] transition-colors hover:bg-[#FDE047]"
                  >
                    <span>{lang === 'ar' ? 'تسجيل حساب جديد' : 'Registrieren'}</span>
                  </button>
                )}
                {!currentUser && onOpenLogin && (
                  <button
                    type="button"
                    data-testid="provider-locked-login-btn"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <span>{lang === 'ar' ? 'تسجيل الدخول' : 'Anmelden'}</span>
                  </button>
                )}
                {learningCenterUnlocked && (
                  <button
                    type="button"
                    data-testid="provider-locked-open-lc-btn"
                    onClick={onOpenLearningCenter}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#A81818]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'فتح مركز التعلم' : 'Deutsch-Lernzentrum öffnen'}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {lockedNotice && !locked && (
                  <button
                    type="button"
                    onClick={onDismissLockedNotice}
                    className="rounded-lg border border-white/20 px-2.5 py-2 text-xs text-white hover:bg-white/10"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 3 Separate Provider Cards: telc, Goethe-Zertifikat, ÖSD */}
          <section aria-label="Prüfungsanbieter auswählen" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EXAM_PROVIDERS_LIST.map((prov) => {
              const spec = getExamProviderSpec(prov.id, level);
              const meta = PROVIDER_CARD_META[prov.id];
              const prog = computeProviderProgress(level, prov.id, exercises, progressMap);
              const progressWidth = Math.max(prog.completed > 0 ? 6 : 0, prog.rate);

              return (
                <div
                  key={prov.id}
                  data-testid={`provider-card-${prov.id}`}
                  className={`flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-xs transition-all ${
                    locked
                      ? 'border-white/10 bg-white/[0.04] opacity-85'
                      : 'border-white/15 bg-white/[0.06] hover:-translate-y-0.5 hover:border-[#FBBF24]/60 hover:bg-white/[0.09] hover:shadow-[0_18px_36px_rgba(0,0,0,0.3)]'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${meta.badgeBg}`}
                        >
                          {prov.id === 'telc'
                            ? `telc ${level}`
                            : prov.id === 'goethe'
                              ? `Goethe-Zertifikat ${level}`
                              : `ÖSD ${level}`}
                        </span>
                        <h2 className={`mt-2.5 font-display text-2xl font-extrabold tracking-tight ${meta.accentText}`}>
                          {prov.id === 'telc'
                            ? `telc ${level}`
                            : prov.id === 'goethe'
                              ? `Goethe-Zertifikat ${level}`
                              : `ÖSD ${level}`}
                        </h2>
                        <p className="mt-0.5 text-xs font-medium text-slate-300">
                          {spec.officialName}
                        </p>
                      </div>

                      {locked ? (
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#FBBF24]">
                          <Lock className="h-4 w-4" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/30 bg-[#FBBF24]/15 text-[#FBBF24]">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                    </div>

                    {/* Key Exam Facts */}
                    <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-white/10 bg-[#0B1426]/60 p-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-200">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                        <span className="tabular-nums">
                          ca. {spec.totalDurationMinutes} {lang === 'ar' ? 'دقيقة' : 'Min.'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-200">
                        <Layers className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                        <span className="tabular-nums">
                          {spec.modules.length} {lang === 'ar' ? 'أقسام' : 'Prüfungsteile'}
                        </span>
                      </div>
                      <div className="col-span-2 text-[11px] leading-relaxed text-slate-300/90 border-t border-white/10 pt-2">
                        {pickText(lang, spec.passingRule)}
                      </div>
                    </div>

                    {/* Official Exam Parts List */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {lang === 'ar' ? 'أقسام الامتحان الرسمية' : 'Enthaltene Prüfungsteile'}
                      </p>
                      <ul className="space-y-1.5">
                        {spec.modules.map((mod) => (
                          <li
                            key={mod.id}
                            className="flex items-center justify-between gap-2 text-xs text-slate-200"
                          >
                            <span className="inline-flex items-center gap-1.5 min-w-0">
                              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]/80" aria-hidden="true" />
                              <span className="truncate">{pickText(lang, mod.label)}</span>
                            </span>
                            <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                              {mod.durationMinutes} min
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-[11px] text-slate-400">
                        {spec.includesSprachbausteine
                          ? lang === 'ar'
                            ? '✓ يشمل قسم Sprachbausteine / التراكيب اللغوية حسب الصيغة الرسمية.'
                            : '✓ Enthält Sprachbausteine / Textstrukturen gemäß Prüfungsformat.'
                          : lang === 'ar'
                            ? '• لا يوجد قسم Sprachbausteine مستقل في هذا الامتحان.'
                            : '• Kein separater Prüfungsteil Sprachbausteine in diesem Format.'}
                      </p>
                    </div>
                  </div>

                  {/* Separate Progress Bar & Action CTA */}
                  <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-300/80 tabular-nums">
                      <span>
                        {lang === 'ar' ? `تقدم ${spec.shortName}` : `Fortschritt ${spec.shortName}`}
                      </span>
                      <span>
                        {prog.completed} / {prog.total} ({prog.rate}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          locked ? 'bg-slate-500/50' : 'bg-[#FBBF24]'
                        }`}
                        style={{ width: `${progressWidth}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      data-testid={`open-provider-${prov.id}`}
                      onClick={() => onSelectProvider(level, prov.id)}
                      className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-colors ${
                        locked
                          ? 'border border-white/15 bg-white/[0.05] text-slate-300 hover:bg-white/[0.08]'
                          : 'bg-[#C81E1E] text-white shadow-xs hover:bg-[#A81818]'
                      }`}
                    >
                      {locked ? (
                        <>
                          <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                          <span>{t(lang, 'levelLockedNotReleased')}</span>
                        </>
                      ) : (
                        <>
                          <span>
                            {lang === 'ar'
                              ? `فتح ${spec.shortName}`
                              : `${spec.shortName} öffnen`}
                          </span>
                          <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        </main>
      </div>

      <FooterVisitorBar
        variant="dark"
        visitorSummary={visitorSummary}
        isAdmin={false}
        onOpenVisitorDetails={onOpenVisitorDetails}
      />
    </div>
  );
}

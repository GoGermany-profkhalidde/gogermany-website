import { ArrowRight, Bell, FolderLock, Lock, LogOut, User } from 'lucide-react';
import type { PublicVisitorSummary, UserProfile } from '../types/account';
import type { ExamLevel, Exercise, ExerciseProgress } from '../types/exam';
import { canAccessLevel, computeLevelStats } from '../utils/examLogic';
import { BrandLogo, LOGO_SRC } from './BrandLogo';
import { FooterVisitorBar } from './FooterVisitorBar';

interface WelcomeScreenProps {
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  unreadNotifications: number;
  currentUser: UserProfile | null;
  visitorSummary: PublicVisitorSummary;
  onToggleNotifications: () => void;
  onOpenAuth: () => void;
  onOpenAdminFolder: () => void;
  onOpenVisitorDetails: () => void;
  onLogout: () => void;
  onSelectLevel: (level: ExamLevel) => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
}

const LEVEL_META: {
  level: ExamLevel;
  title: string;
  description: string;
  accentColor: string;
}[] = [
  {
    level: 'A1',
    title: 'Start Deutsch 1',
    description: 'Erste Grundlagen für Alltag, Einkaufen & einfache Gespräche.',
    accentColor: 'text-white',
  },
  {
    level: 'A2',
    title: 'Grundlagen Alltag',
    description: 'Sichere Verständigung in Beruf, Freizeit & Reisen.',
    accentColor: 'text-sky-200',
  },
  {
    level: 'B1',
    title: 'Zertifikat Deutsch',
    description: 'Selbstständige Sprachverwendung für Alltag & Beruf.',
    accentColor: 'text-white',
  },
  {
    level: 'B2',
    title: 'Beruf & Alltag',
    description: 'Umfassende Vorbereitung mit Sachtexten, Hören & Briefen.',
    accentColor: 'text-[#F87171]',
  },
  {
    level: 'C1',
    title: 'Hochschule & Beruf',
    description: 'Akademische Texte, Erörterung & komplexe Hörbeiträge.',
    accentColor: 'text-[#FBBF24]',
  },
];

export function WelcomeScreen({
  exercises,
  progressMap,
  unreadNotifications,
  currentUser,
  visitorSummary,
  onToggleNotifications,
  onOpenAuth,
  onOpenAdminFolder,
  onOpenVisitorDetails,
  onLogout,
  onSelectLevel,
  onSelectExtraLevel,
}: WelcomeScreenProps) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[radial-gradient(circle_at_50%_14%,_#223A66_0%,_#152440_48%,_#0F1A30_100%)] text-white">
      <div>
      {/* Strict 3-zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0F1A30]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6">
          <div className="shrink-0">
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </div>

          <nav
            aria-label="Niveaus A1 bis C1"
            className="hidden items-center gap-5 text-sm font-medium text-slate-300 md:flex"
          >
            {LEVEL_META.map((item) => {
              const locked = !canAccessLevel(item.level, Boolean(currentUser));
              return (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => onSelectLevel(item.level)}
                  title={
                    locked
                      ? `TELC ${item.level} — Anmeldung erforderlich`
                      : `TELC ${item.level}`
                  }
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#FBBF24] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>TELC {item.level}</span>
                  {locked && (
                    <Lock className="h-3 w-3 text-[#FBBF24]/80" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleNotifications}
              aria-label="Benachrichtigungen"
              className="relative inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 sm:h-10 sm:gap-2 sm:px-3"
            >
              <Bell className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span className="hidden sm:inline">Hinweise</span>
              {unreadNotifications > 0 && (
                <span className="font-mono text-[11px] font-bold text-[#F87171] tabular-nums">
                  ({unreadNotifications})
                </span>
              )}
            </button>

            {currentUser?.role === 'admin' ? (
              <>
                <button
                  type="button"
                  onClick={onOpenAdminFolder}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap shrink-0 sm:h-10 sm:px-3"
                >
                  <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dozenten-Ordner</span>
                  <span className="sm:hidden">Ordner</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Abmelden"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] px-2 text-slate-200 transition-colors hover:bg-white/[0.14] hover:text-white shrink-0 sm:h-10 sm:px-2.5"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : currentUser ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="hidden max-w-[140px] truncate rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-[#FBBF24] sm:inline-block">
                  {currentUser.fullName}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Abmelden"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.14] whitespace-nowrap shrink-0 sm:h-10 sm:px-3"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abmelden</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 sm:h-10 sm:px-3.5"
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Konto / Login</span>
                <span className="sm:hidden">Login</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-12 pt-8">
        {/* Hero Matching User Reference */}
        <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <img
            src={LOGO_SRC}
            alt="GOGERMANY — Deutsch lernen mit Prof. Khalid"
            className="h-24 w-24 rounded-full object-cover ring-2 ring-[#EAB308] shadow-[0_0_32px_rgba(234,179,8,0.3)] sm:h-28 sm:w-28"
          />

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
            Deutsch lernen mit Prof. Khalid
          </p>

          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold tracking-tight text-white [text-wrap:balance]">
            Willkommen bei{' '}
            <span className="text-[#F87171]">GO</span>
            <span>GERMANY</span>
          </h1>

          <div
            aria-hidden="true"
            className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-slate-900 via-[#EF4444] to-[#FBBF24]"
          />

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Ihr interaktives TELC-Prüfungstraining für A1, A2, B1, B2 und C1 —
            gezielt üben mit sofortiger Auswertung und klaren Erklärungen.
          </p>
        </section>

        {/* 5-Level Selection Grid on Dark Navy Surface */}
        <section aria-label="Prüfungsniveaus A1 bis C1" className="mt-8">
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white">
              Sprachniveau wählen
            </h2>
            <span className="text-xs text-slate-300 tabular-nums">
              {!currentUser
                ? `A1 frei zugänglich · A2–C1 mit Login · ${exercises.length} Module`
                : `${exercises.length} Übungsmodule insgesamt`}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LEVEL_META.map((item) => {
              const stats = computeLevelStats(exercises, progressMap, item.level);
              const locked = !canAccessLevel(item.level, Boolean(currentUser));
              return (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => onSelectLevel(item.level)}
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FBBF24]/70 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] sm:p-5"
                >
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span
                        className={`font-display text-3xl font-extrabold tracking-tight ${item.accentColor}`}
                      >
                        {item.level}
                      </span>
                      <span className="font-mono text-xs text-slate-300 tabular-nums">
                        {stats.totalExercises} Module
                      </span>
                    </div>

                    <p className="mt-2 font-display text-sm font-bold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                      <span>{stats.extraCount} Extraübungen</span>
                      <span>{stats.completedCount} erledigt</span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-[#FBBF24] transition-all duration-300"
                        style={{ width: `${stats.completionRate}%` }}
                      />
                    </div>

                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FBBF24] group-hover:text-white">
                      {locked ? (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Mit Anmeldung</span>
                        </>
                      ) : (
                        <span>{!currentUser && item.level === 'A1' ? 'Öffnen (Frei)' : 'Öffnen'}</span>
                      )}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Extraübungen Strip across all 5 levels */}
        <section
          aria-label="Extraübungen für alle Niveaus"
          className="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                Zusatztraining A1–C1
              </p>
              <h2 className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                Extraübungen für alle Niveaus
              </h2>
              <p className="mt-0.5 text-sm text-slate-300">
                Direktzugriff auf komplette TELC-Modelltests, Grammatiktests, Tipps sowie Zusatzübungen zu Lesen, Sprachbausteinen, Hören, Schreiben und Sprechen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {LEVEL_META.map((item) => {
                const stats = computeLevelStats(exercises, progressMap, item.level);
                const locked = !canAccessLevel(item.level, Boolean(currentUser));
                return (
                  <button
                    key={item.level}
                    type="button"
                    onClick={() => onSelectExtraLevel(item.level)}
                    title={
                      locked
                        ? `${item.level} Extra — Anmeldung erforderlich`
                        : `${item.level} Extra öffnen`
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F87171] hover:bg-[#C81E1E] focus-visible:outline-2 focus-visible:outline-[#FBBF24] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {locked && (
                      <Lock className="h-3 w-3 text-[#FBBF24]" aria-hidden="true" />
                    )}
                    <span>{item.level} Extra</span>
                    <span className="text-slate-300">({stats.extraCount})</span>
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

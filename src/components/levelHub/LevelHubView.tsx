import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Crown,
  FileText,
  Film,
  GraduationCap,
  Headphones,
  Landmark,
  Layers,
  Lock,
  MessageSquareQuote,
  Mic,
  PenTool,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { UserProfile } from '../../types/account';
import type { DeutschlandSectionId } from '../../types/deutschlandCenter';
import type { ExamLevel, Exercise, ExerciseProgress, UiLanguage } from '../../types/exam';
import type { ExamCenterLevel, ExamCenterProvider } from '../../types/examCenter';
import type { GrammarVocabTabId } from '../../types/grammarWorksheets';
import type { LearningCenterLevel } from '../../types/learningCenter';
import type { TelcArchivePartId } from '../../types/telcArchive';
import type { TelcHubTab } from '../../types/telcSimulator';
import type { ExamCenterTabId } from '../examCenter/ExamCenterScreen';
import { canAccessLevel } from '../../utils/examLogic';
import {
  buildLevelHubSummary,
  ENTRY_LEVEL_TILES,
  type EntryHubLevel,
} from '../../utils/levelHubCatalog';

interface LevelHubViewProps {
  level: EntryHubLevel;
  exercises: Exercise[];
  progressMap: Record<string, ExerciseProgress>;
  currentUser: UserProfile | null;
  lang: UiLanguage;
  onBackToLevels: () => void;
  onSwitchLevel: (level: EntryHubLevel) => void;
  onOpenExamCenter: (options: {
    level: ExamCenterLevel;
    provider?: ExamCenterProvider;
    tab?: ExamCenterTabId;
    telcHubTab?: TelcHubTab;
    telcArchivePart?: TelcArchivePartId;
  }) => void;
  onOpenLevelProviders: (level: ExamLevel) => void;
  onSelectExtraLevel: (level: ExamLevel) => void;
  onOpenLearningCenter: (level: LearningCenterLevel) => void;
  onOpenGrammarVocab: (tab?: GrammarVocabTabId) => void;
  onOpenVideoStudio?: () => void;
  onOpenDictationTrainer?: () => void;
  onOpenPronunciationTrainer?: () => void;
  onOpenAusbildungMarokko?: () => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenDeutschlandCenter?: (section?: DeutschlandSectionId) => void;
  onOpenVipPortal?: () => void;
  grammarVocabLocked?: boolean;
  careerStudioLocked?: boolean;
}

interface HubActionCardProps {
  testId: string;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  onClick: () => void;
  accent?: 'navy' | 'crimson' | 'gold';
  locked?: boolean;
}

function HubActionCard({
  testId,
  icon,
  eyebrow,
  title,
  description,
  ctaLabel,
  onClick,
  accent = 'navy',
  locked = false,
}: HubActionCardProps) {
  const borderAccent =
    accent === 'crimson'
      ? 'border-[#C81E1E]/40 hover:border-[#C81E1E]/80 bg-[#152444]'
      : accent === 'gold'
        ? 'border-[#FBBF24]/35 hover:border-[#FBBF24]/75 bg-[#152444]'
        : 'border-white/12 hover:border-white/30 bg-[#132240]';

  const iconBg =
    accent === 'crimson'
      ? 'bg-[#C81E1E]/20 text-rose-200'
      : accent === 'gold'
        ? 'bg-[#FBBF24]/15 text-[#FBBF24]'
        : 'bg-white/10 text-slate-100';

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className={`group flex flex-col justify-between text-left rounded-2xl border p-5 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${borderAccent}`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
            >
              {icon}
            </span>
            <span className="text-xs font-semibold text-slate-300 truncate">{eyebrow}</span>
          </div>
          {locked && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 shrink-0">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Konto</span>
            </span>
          )}
        </div>

        <h3 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{description}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-extrabold text-[#FBBF24]">
        <span>{ctaLabel}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

export function LevelHubView({
  level,
  exercises,
  progressMap,
  currentUser,
  lang,
  onBackToLevels,
  onSwitchLevel,
  onOpenExamCenter,
  onOpenLevelProviders,
  onSelectExtraLevel,
  onOpenLearningCenter,
  onOpenGrammarVocab,
  onOpenVideoStudio,
  onOpenDictationTrainer,
  onOpenPronunciationTrainer,
  onOpenAusbildungMarokko,
  onOpenCareerStudio,
  onOpenDeutschlandCenter,
  onOpenVipPortal,
  grammarVocabLocked = false,
  careerStudioLocked = false,
}: LevelHubViewProps) {
  const isAr = lang === 'ar';
  const summary = buildLevelHubSummary(level, exercises, progressMap);
  const isB1OrB2 = level === 'B1' || level === 'B2';

  const levelUnlocked = canAccessLevel(
    level,
    Boolean(currentUser),
    currentUser?.role,
    currentUser
      ? { status: currentUser.status, allowedLevels: currentUser.allowedLevels }
      : undefined
  );

  return (
    <div data-testid={`level-hub-view-${level}`} className="space-y-8 sm:space-y-10">
      {/* TOP NAVIGATION BAR: ← Alle Niveaus (A1–B2) + Fast Level Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="level-hub-back-btn"
          onClick={onBackToLevels}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 px-4 py-2 text-sm font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
          <span>{isAr ? 'جميع المستويات (A1–B2)' : 'Alle Niveaus (A1–B2)'}</span>
        </button>

        {/* Quick 1-Tap Switcher between A1 / A2 / B1 / B2 */}
        <div
          role="tablist"
          aria-label={isAr ? 'تبديل المستوى' : 'Niveau wechseln'}
          className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-[#0B1426]/80 p-1"
        >
          {ENTRY_LEVEL_TILES.map((item) => {
            const active = item.level === level;
            return (
              <button
                key={item.level}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`level-hub-switch-${item.level}`}
                onClick={() => onSwitchLevel(item.level)}
                className={`min-h-[36px] min-w-[44px] rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#C81E1E] text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.level}
              </button>
            );
          })}
        </div>
      </div>

      {/* LEVEL OVERVIEW HEADER */}
      <section className="rounded-2xl border border-white/12 bg-[#132240] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="text-[#FBBF24] font-extrabold">GoGermany · Niveau {level}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>
                {levelUnlocked
                  ? isAr
                    ? 'مفتوح بالكامل'
                    : 'Voll freigeschaltet'
                  : isAr
                    ? 'تجربة مجانية متاحة · المزيد بعد الدخول'
                    : 'Erster Test frei schnuppern · Alle Inhalte mit Konto'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isAr ? summary.tile.titleAr : summary.tile.titleDe}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isAr ? summary.tile.infoAr : summary.tile.infoDe}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 tabular-nums shrink-0">
            {levelUnlocked ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <GraduationCap className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            )}
            <span>
              {summary.exerciseStats.completedCount} / {summary.exerciseStats.totalExercises}{' '}
              {isAr ? 'تمرين مكتمل' : 'Übungen erledigt'}
            </span>
          </div>
        </div>

        {summary.exerciseStats.totalExercises > 0 && (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] to-[#FBBF24] transition-all duration-300"
              style={{ width: `${summary.exerciseStats.completionRate}%` }}
            />
          </div>
        )}
      </section>

      {/* GROUP 1: telc PRÜFUNGSVORBEREITUNG */}
      <section data-testid="level-hub-group-telc" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `1. التحضير لامتحان telc ${level}`
                : `1. telc Prüfungsvorbereitung (${level})`}
            </span>
          </h2>
          <span className="text-xs font-semibold text-slate-400 tabular-nums">
            {isB1OrB2
              ? `${summary.telcSimulatorTestsCount} Modelltests · ${summary.telcArchiveTopicsCount} Archiv-Themen`
              : `${summary.telcFormatsCount} Prüfungsformat · ${summary.exerciseStats.totalExercises} Übungen`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isB1OrB2 ? (
            <>
              <HubActionCard
                testId={`hub-${level}-telc-modelltests`}
                icon={<Award className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`telc Deutsch ${level} · ${summary.telcSimulatorTestsCount} Modelltests`}
                title={
                  isAr
                    ? `نماذج امتحانات telc ${level} الكاملة`
                    : `telc ${level} Komplette Modelltests`
                }
                description={
                  isAr
                    ? 'محاكاة امتحان 90 دقيقة مع التصحيح الفوري: القراءة 1–3، القواعد 1–2 والكتابة مع الحلول النموذجية.'
                    : `Originalnahe 90-Minuten-Simulation & Übungsmodus: Lesen 1–3, Sprachbausteine 1–2 & Schreiben inkl. Musterlösungen.`
                }
                ctaLabel={isAr ? 'فتح نماذج الامتحان' : 'Modelltests öffnen'}
                accent="crimson"
                onClick={() =>
                  onOpenExamCenter({
                    level,
                    provider: 'telc',
                    tab: 'telc-sim',
                    telcHubTab: 'exams',
                  })
                }
              />

              <HubActionCard
                testId={`hub-${level}-telc-archive`}
                icon={<Layers className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`telc ${level} · ${summary.telcArchiveTopicsCount} Themen (DE/AR)`}
                title={
                  isAr
                    ? `أرشيف امتحانات telc ${level} التفاعلي`
                    : `telc ${level} Prüfungsarchiv (DE & العربية)`
                }
                description={
                  isAr
                    ? 'مواضيع الامتحانات المصنفة حسب كل جزء مع ترجمة وشروحات عربية فورية ونسخ متعددة.'
                    : 'Zweisprachiger Themen-Katalog für Lesen 1–3, Sprachbausteine 1–2 & Schreiben mit sofortigen DE/AR-Erklärungen.'
                }
                ctaLabel={isAr ? 'فتح الأرشيف' : 'Prüfungsarchiv öffnen'}
                accent="gold"
                onClick={() =>
                  onOpenExamCenter({
                    level,
                    provider: 'telc',
                    tab: 'telc-sim',
                    telcHubTab: 'archive',
                  })
                }
              />

              <HubActionCard
                testId={`hub-${level}-telc-listening`}
                icon={<Headphones className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`telc ${level} · ${summary.telcListeningTasksCount} Audio-Aufgaben & Sprechen`}
                title={
                  isAr
                    ? `الاستماع والمحادثة telc ${level}`
                    : `telc ${level} Hörverstehen & Mündliche Prüfung`
                }
                description={
                  isAr
                    ? 'تمارين الاستماع بالصوت الألماني مع النص بعد التصحيح، وتدريب كامل للمحادثة (الأجزاء 1–3).'
                    : 'Audio-Hörtexte (Teil 1–3) mit Transkript nach Abgabe sowie vollständiges Sprechtraining mit Redemitteln.'
                }
                ctaLabel={isAr ? 'بدء الاستماع' : 'Hören & Sprechen starten'}
                onClick={() =>
                  onOpenExamCenter({
                    level,
                    provider: 'telc',
                    tab: 'telc-sim',
                    telcHubTab: 'listening',
                  })
                }
              />

              <HubActionCard
                testId={`hub-${level}-telc-catalog`}
                icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`telc ${level} · ${summary.exerciseStats.totalExercises} Übungen · ${summary.exerciseStats.extraCount} Extra`}
                title={
                  isAr
                    ? `كتالوج تمارين ${level} والتمارين الإضافية`
                    : `telc ${level} Aufgabenkatalog & Extraübungen`
                }
                description={
                  isAr
                    ? 'جميع تمارين المستوى الكاملة مع متابعة التقدم اليومي والتمارين الإضافية المركزة.'
                    : 'Gezielter Aufgabenkatalog mit Fortschrittsverfolgung, Schreib- & Sprechaufgaben sowie Extraübungen.'
                }
                ctaLabel={isAr ? 'فتح الكتالوج' : 'Aufgabenkatalog öffnen'}
                locked={!levelUnlocked}
                onClick={() => onOpenLevelProviders(level)}
              />
            </>
          ) : (
            <>
              <HubActionCard
                testId={`hub-${level}-telc-examcenter`}
                icon={<Award className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`telc Deutsch ${level} · Prüfungszentrum`}
                title={
                  level === 'A1'
                    ? isAr
                      ? 'Start Deutsch 1 (telc A1) — نماذج الامتحان'
                      : 'Start Deutsch 1 (telc A1) — Modelltests'
                    : isAr
                      ? 'telc Deutsch A2 — نماذج الامتحان'
                      : 'telc Deutsch A2 — Modelltests'
                }
                description={
                  isAr
                    ? 'نماذج امتحانات أصلية بوضع الامتحان ووضع التدريب مع الشرح بالعربية والألمانية.'
                    : `Authentische telc-${level}-Modellprüfungen im Prüfungs- oder Trainingsmodus mit sofortiger Auswertung.`
                }
                ctaLabel={isAr ? 'فتح امتحانات telc' : `telc ${level} starten`}
                accent="crimson"
                onClick={() =>
                  onOpenExamCenter({
                    level,
                    provider: 'telc',
                    tab: 'catalog',
                  })
                }
              />

              <HubActionCard
                testId={`hub-${level}-telc-catalog`}
                icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
                eyebrow={`${summary.exerciseStats.totalExercises} Übungen · ${summary.exerciseStats.extraCount} Extraübungen`}
                title={
                  isAr
                    ? `تمارين telc ${level} والتمارين الإضافية`
                    : `telc ${level} Übungskatalog & Extraübungen`
                }
                description={
                  isAr
                    ? 'تدريب منظم على القراءة والاستماع والكتابة والمحادثة مع حفظ تقدمك تلقائياً.'
                    : 'Alle strukturierten Übungen und Extraaufgaben für dieses Niveau inkl. Fortschrittsanzeige.'
                }
                ctaLabel={isAr ? 'فتح التمارين' : 'Übungen öffnen'}
                accent="gold"
                locked={!levelUnlocked}
                onClick={() => onOpenLevelProviders(level)}
              />
            </>
          )}
        </div>
      </section>

      {/* GROUP 2: GOETHE & ÖSD PRÜFUNGEN */}
      <section data-testid="level-hub-group-goethe-oesd" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Landmark className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `2. امتحانات Goethe و ÖSD (${level})`
                : `2. Goethe & ÖSD Prüfungen (${level})`}
            </span>
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            Goethe-Institut · ÖSD · Offizielle Formate
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HubActionCard
            testId={`hub-${level}-goethe`}
            icon={<Landmark className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`Goethe-Zertifikat ${level} · ${summary.goetheFormatsCount} Format`}
            title={isAr ? `امتحان Goethe-Zertifikat ${level}` : `Goethe-Zertifikat ${level}`}
            description={
              isAr
                ? 'تدريب شامل وفق بنية معهد غوته الرسمية مع وضع المحاكاة ووضع التدريب والتقييم التلقائي.'
                : `Originalgetreue Goethe-${level}-Modelltests mit offizieller Punkteverteilung, Countdown und Trainingsmodus.`
            }
            ctaLabel={isAr ? 'فتح نماذج Goethe' : `Goethe ${level} öffnen`}
            accent="crimson"
            onClick={() =>
              onOpenExamCenter({
                level,
                provider: 'goethe',
                tab: 'catalog',
              })
            }
          />

          <HubActionCard
            testId={`hub-${level}-oesd`}
            icon={<Award className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`ÖSD Zertifikat ${level} · ${summary.oesdFormatsCount} Format`}
            title={isAr ? `امتحان ÖSD ${level}` : `ÖSD Prüfung ${level}`}
            description={
              isAr
                ? 'نماذج امتحان ÖSD النمساوي الرسمية مع التمارين الكاملة والتقييم الفوري لكل مهارة.'
                : `Offizielle ÖSD-${level}-Struktur mit allen Prüfungsteilen (Lesen, Hören, Schreiben & Sprechen).`
            }
            ctaLabel={isAr ? 'فتح نماذج ÖSD' : `ÖSD ${level} öffnen`}
            onClick={() =>
              onOpenExamCenter({
                level,
                provider: 'oesd',
                tab: 'catalog',
              })
            }
          />
        </div>
      </section>

      {/* GROUP 3: GRAMMATIK & WORTSCHATZ */}
      <section data-testid="level-hub-group-grammar" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `3. القواعد والمفردات (${level})`
                : `3. Grammatik & Wortschatz (${level})`}
            </span>
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            Arbeitsblätter · Lernzentrum · Artikel &amp; Verben
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <HubActionCard
            testId={`hub-${level}-grammar-worksheets`}
            icon={<PenTool className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`Grammatik ${level} · DIN A4 PDF`}
            title={
              isAr
                ? `أوراق عمل القواعد ${level}`
                : `Grammatik-Arbeitsblätter ${level}`
            }
            description={
              summary.grammarTopicTitles.length > 0
                ? `${summary.grammarTopicTitles.join(' · ')} — inkl. interaktiver Korrektur & A4-PDF.`
                : `Gezielte Grammatik-Übungen und Arbeitsblätter für Niveau ${level}.`
            }
            ctaLabel={isAr ? 'فتح القواعد' : `Grammatik ${level} öffnen`}
            accent="gold"
            locked={grammarVocabLocked}
            onClick={() => onOpenGrammarVocab(level)}
          />

          <HubActionCard
            testId={`hub-${level}-learning-center`}
            icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`Deutsch-Lernzentrum · ${level}`}
            title={
              isAr
                ? `مركز التعلم ${level} (مفردات، أفعال وألعاب)`
                : `Deutsch-Lernzentrum ${level}`
            }
            description={
              isAr
                ? 'الأفعال مع حروف الجر، ألعاب الأدوات der/die/das، الحوارات، وتصحيح الأخطاء بالألمانية والعربية.'
                : 'Themenbibliothek, Verben mit Präpositionen, Artikel-Training, Dialoge & Quizze auf Deutsch & Arabisch.'
            }
            ctaLabel={isAr ? 'دخول مركز التعلم' : `Lernzentrum ${level} öffnen`}
            onClick={() => onOpenLearningCenter(level)}
          />

          <HubActionCard
            testId={`hub-${level}-vocab-generator`}
            icon={<FileText className="h-5 w-5" aria-hidden="true" />}
            eyebrow="Übungs-Generator & Vokabellisten"
            title={
              isAr
                ? 'مولّد التمارين وقوائم المفردات'
                : 'Wortschatz & Übungs-Generator'
            }
            description={
              isAr
                ? 'قوائم مفردات موضوعية ومولّد تمارين قواعد تفاعلي جاهز للطباعة بصيغة PDF.'
                : 'Thematische Vokabellisten (A1–B2) und individueller Übungs-Generator mit Lösungen zum Drucken.'
            }
            ctaLabel={isAr ? 'فتح المفردات' : 'Wortschatz öffnen'}
            locked={grammarVocabLocked}
            onClick={() => onOpenGrammarVocab('vocab')}
          />
        </div>
      </section>

      {/* GROUP 4: HÖREN, LESEN, SCHREIBEN & SPRECHEN */}
      <section data-testid="level-hub-group-skills" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Headphones className="h-5 w-5 text-[#FBBF24] shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `4. الاستماع، القراءة، الكتابة والتحدث (${level})`
                : `4. Hören, Lesen, Schreiben & Sprechen (${level})`}
            </span>
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            Gezieltes Fertigkeitstraining
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <HubActionCard
            testId={`hub-${level}-skill-drill`}
            icon={<Layers className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`Teil-Training · ${level}`}
            title={isAr ? 'تدريب المهارات الأربع' : `Teil-Training ${level}`}
            description={
              isAr
                ? 'تدرّب بشكل مستقل على القراءة أو الاستماع أو الكتابة أو المحادثة.'
                : 'Einzelne Prüfungsteile für Lesen, Hören, Schreiben & Sprechen gezielt üben.'
            }
            ctaLabel={isAr ? 'بدء التدريب' : 'Training starten'}
            accent="crimson"
            onClick={() =>
              onOpenExamCenter({
                level,
                tab: 'drill',
              })
            }
          />

          <HubActionCard
            testId={`hub-${level}-redemittel`}
            icon={<MessageSquareQuote className="h-5 w-5" aria-hidden="true" />}
            eyebrow={`Redemittel & Strategie · ${level}`}
            title={isAr ? 'جمل جاهزة واستراتيجية الامتحان' : `Redemittel-Tresor ${level}`}
            description={
              isAr
                ? 'أهم الجمل الجاهزة لكتابة الرسائل والعروض الشفوية والمناقشة.'
                : 'Prüfungsstarke Satzbausteine für Briefe, E-Mails, Präsentationen & Diskussionen.'
            }
            ctaLabel={isAr ? 'عرض الجمل' : 'Redemittel öffnen'}
            onClick={() =>
              onOpenExamCenter({
                level,
                tab: 'redemittel',
              })
            }
          />

          {onOpenVideoStudio && (
            <HubActionCard
              testId={`hub-${level}-video`}
              icon={<Film className="h-5 w-5" aria-hidden="true" />}
              eyebrow="Video-Lernstudio"
              title={isAr ? 'فيديوهات تعليمية تفاعلية' : 'Video-Lernstudio'}
              description={
                isAr
                  ? 'شاهد الفيديوهات مع الترجمة الألمانية والعربية وأسئلة الفهم المباشرة.'
                  : 'Deutsch-Videos mit zweisprachigen Untertiteln, Vokabelhilfen & Verständnisfragen.'
              }
              ctaLabel={isAr ? 'مشاهدة الدروس' : 'Videos ansehen'}
              onClick={onOpenVideoStudio}
            />
          )}

          {(onOpenDictationTrainer || onOpenPronunciationTrainer) && (
            <div className="flex flex-col gap-3">
              {onOpenDictationTrainer && (
                <button
                  type="button"
                  data-testid={`hub-${level}-dictation`}
                  onClick={onOpenDictationTrainer}
                  className="flex-1 text-left rounded-2xl border border-white/12 bg-[#132240] hover:border-[#FBBF24]/60 p-4 transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FBBF24]">
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-white truncate">
                        {isAr ? 'تدريب الإملاء' : 'Diktat-Training'}
                      </p>
                      <p className="text-xs text-slate-300 truncate">
                        {isAr ? 'استمع واكتب مع التصحيح الفوري' : 'Hören, tippen & Rechtschreibung'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                </button>
              )}

              {onOpenPronunciationTrainer && (
                <button
                  type="button"
                  data-testid={`hub-${level}-pronunciation`}
                  onClick={onOpenPronunciationTrainer}
                  className="flex-1 text-left rounded-2xl border border-white/12 bg-[#132240] hover:border-[#FBBF24]/60 p-4 transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FBBF24]">
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-white truncate">
                        {isAr ? 'مدرب النطق' : 'Aussprachetrainer'}
                      </p>
                      <p className="text-xs text-slate-300 truncate">
                        {isAr ? 'تحسين النطق وفحص الميكروفون' : 'Phonetik, Umlaute & Mikrofon-Check'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* EXTRA ÜBUNGEN QUICK LINK IF AVAILABLE */}
      {summary.exerciseStats.extraCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
          <div className="text-xs sm:text-sm text-slate-200">
            <strong className="text-white">
              {isAr
                ? `تمارين إضافية لمستوى ${level}`
                : `${summary.exerciseStats.extraCount} Extraübungen für ${level}`}
            </strong>{' '}
            —{' '}
            {isAr
              ? 'تدريب مكثف إضافي للتحضير السريع قبل الامتحان.'
              : 'Zusätzliche Prüfungsaufgaben für sicheres Bestehen.'}
          </div>
          <button
            type="button"
            onClick={() => onSelectExtraLevel(level)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#FBBF24] hover:text-[#0B1426] px-4 py-2 text-xs font-extrabold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAr ? `فتح التمارين الإضافية ${level}` : `Extraübungen ${level} öffnen`}</span>
          </button>
        </div>
      )}

      {/* GENERAL CROSS-LEVEL AREAS: Ausbildung in Deutschland & Bewerbungs-Studio */}
      <section className="border-t border-white/10 pt-6 space-y-3">
        <p className="text-xs font-bold text-slate-400">
          {isAr
            ? 'أقسام عامة للعمل والتكوين في ألمانيا'
            : 'Ausbildung in Deutschland, Bewerbung & Beratung'}
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenAusbildungMarokko && (
            <button
              type="button"
              onClick={onOpenAusbildungMarokko}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#FBBF24]/60 hover:text-[#FBBF24] px-4 py-2 text-xs sm:text-sm font-bold text-slate-100 transition-colors cursor-pointer"
            >
              <Briefcase className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>
                {isAr ? 'مقاعد التكوين المهني للمغاربة' : 'Ausbildungsplätze für Marokkaner'}
              </span>
            </button>
          )}
          {onOpenCareerStudio && (
            <button
              type="button"
              onClick={() => onOpenCareerStudio('home')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#FBBF24]/60 hover:text-[#FBBF24] px-4 py-2 text-xs sm:text-sm font-bold text-slate-100 transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>
                {isAr ? 'ستوديو السيرة الذاتية ورسالة التحفيز' : 'Bewerbungs-Studio (CV & Anschreiben)'}
              </span>
              {careerStudioLocked && <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            </button>
          )}
          {onOpenDeutschlandCenter && (
            <button
              type="button"
              onClick={() => onOpenDeutschlandCenter('karriere-hub')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#FBBF24]/60 hover:text-[#FBBF24] px-4 py-2 text-xs sm:text-sm font-bold text-slate-100 transition-colors cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>{isAr ? 'مركز ألمانيا (التأشيرة والعمل)' : 'Deutschland-Zentrum'}</span>
            </button>
          )}
          {onOpenVipPortal && (
            <button
              type="button"
              onClick={onOpenVipPortal}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FBBF24]/30 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-4 py-2 text-xs sm:text-sm font-bold text-[#FBBF24] transition-colors cursor-pointer"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? 'بوابة VIP مع الأستاذ خالد' : 'VIP-Beratung'}</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

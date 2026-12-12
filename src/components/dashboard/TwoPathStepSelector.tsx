import {
  ArrowLeft,
  ArrowRight,
  Award,
  GraduationCap,
  Landmark,
} from 'lucide-react';
import type { ExamCenterProvider } from '../../types/examCenter';
import type { LiveCefrLevel } from '../../types/liveAiGenerator';
import { LIVE_LEVEL_METADATA } from '../../utils/liveAiPromptLogic';
import { B1TelcSpezialCard } from '../telcSpezial/B1TelcSpezialCard';
import { B2TelcSpezialCard } from '../telcSpezial/B2TelcSpezialCard';
import { B2SchreibenSpezialCard } from '../telcSpezial/B2SchreibenSpezialCard';
import { B2TelcSpezial2Card } from '../telcSpezial/B2TelcSpezial2Card';

interface LevelStepProps {
  mode: 'learn' | 'exam';
  onBackHome: () => void;
  onSelectLevel: (level: LiveCefrLevel) => void;
  onOpenB1TelcSpezial?: () => void;
  onOpenB2TelcSpezial?: () => void;
  onOpenB2SchreibenSpezial?: () => void;
  onOpenB2TelcSpezial2?: () => void;
}

export function TwoPathLevelSelector({
  mode,
  onBackHome,
  onSelectLevel,
  onOpenB1TelcSpezial,
  onOpenB2TelcSpezial,
  onOpenB2SchreibenSpezial,
  onOpenB2TelcSpezial2,
}: LevelStepProps) {
  const isExam = mode === 'exam';

  return (
    <section
      data-testid={`two-path-level-step-${mode}`}
      className="mx-auto max-w-[760px] space-y-6"
    >
      <div className="space-y-2">
        <button
          type="button"
          data-testid="step-back-home-btn"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück zur Startseite</span>
        </button>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647]">
          {isExam
            ? 'Prüfungsvorbereitung – Niveau wählen (A1–C2)'
            : 'Deutsch lernen – Niveau wählen (A1–C2)'}
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-600">
          {isExam
            ? 'Wähle dein Sprachniveau (A1 bis C2) und danach deinen Prüfungsanbieter (TELC, Goethe oder ÖSD) mit unbegrenzter KI-Live-Generierung.'
            : 'Wähle dein Niveau (A1 bis C2) – der Live KI-Grammatik-Trainer erstellt für jede Sitzung brandneue Übungen mit deutscher & arabischer Erklärung.'}
        </p>
        <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309]">
          {isExam
            ? 'اختر مستواك من A1 إلى C2 ثم اختر الامتحان (TELC · Goethe · ÖSD)'
            : 'اختر مستواك من A1 إلى C2 لتوليد تمارين قواعد حية ومفردات مخصصة لمستواك'}
        </p>
      </div>

      {/* 6 CLEAR LEVEL BUTTONS: [ A1 ] [ A2 ] [ B1 ] [ B2 ] [ C1 ] [ C2 ] */}
      <div
        data-testid="step-level-grid"
        className="grid grid-cols-2 sm:grid-cols-3 gap-4"
      >
        {LIVE_LEVEL_METADATA.map((item) => (
          <button
            key={item.level}
            type="button"
            data-testid={`step-level-${item.level}`}
            onClick={() => onSelectLevel(item.level)}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.05)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.10)] hover:-translate-y-0.5 hover:border-[#162647]/40 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E]"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1.5 ${item.accentTop}`}
            />

            <div className="flex items-start justify-between gap-2 pt-1">
              <span
                className={`font-display text-3xl sm:text-4xl font-black tracking-tight leading-none ${item.badgeColor}`}
              >
                {item.level}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4F6FA] text-[#162647] group-hover:bg-[#162647] group-hover:text-white transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 space-y-1">
              <p className="text-sm sm:text-base font-extrabold text-[#162647]">
                {item.labelDe}
              </p>
              <p dir="rtl" className="text-xs font-semibold text-slate-500">
                {item.labelAr}
              </p>
            </div>
          </button>
        ))}
      </div>

      {isExam &&
        (onOpenB1TelcSpezial ||
          onOpenB2TelcSpezial ||
          onOpenB2SchreibenSpezial ||
          onOpenB2TelcSpezial2) && (
        <div className="space-y-3 pt-1">
          {onOpenB1TelcSpezial && (
            <B1TelcSpezialCard
              variant="prominent"
              testId="exam-level-b1-spezial-card"
              onOpen={onOpenB1TelcSpezial}
            />
          )}
          {onOpenB2TelcSpezial && (
            <B2TelcSpezialCard
              variant="prominent"
              testId="exam-level-b2-spezial-card"
              onOpen={onOpenB2TelcSpezial}
            />
          )}
          {onOpenB2SchreibenSpezial && (
            <B2SchreibenSpezialCard
              variant="prominent"
              testId="exam-level-b2-schreiben-card"
              onOpen={onOpenB2SchreibenSpezial}
            />
          )}
          {onOpenB2TelcSpezial2 && (
            <B2TelcSpezial2Card
              variant="prominent"
              testId="exam-level-b2-spezial2-card"
              onOpen={onOpenB2TelcSpezial2}
            />
          )}
        </div>
      )}
    </section>
  );
}

interface ProviderStepProps {
  level: LiveCefrLevel;
  onBackToLevels: () => void;
  onBackHome: () => void;
  onSelectProvider: (provider: ExamCenterProvider) => void;
  onOpenB1TelcSpezial?: () => void;
  onOpenB2TelcSpezial?: () => void;
  onOpenB2SchreibenSpezial?: () => void;
  onOpenB2TelcSpezial2?: () => void;
}

const PROVIDER_CARDS: {
  id: ExamCenterProvider;
  titlePrefix: string;
  subtitleDe: string;
  subtitleAr: string;
  highlighted?: boolean;
  Icon: typeof GraduationCap;
}[] = [
  {
    id: 'telc',
    titlePrefix: 'TELC',
    subtitleDe: 'Offizielles TELC-Format: Lesen, Sprachbausteine, Hören, Schreiben, Sprechen & KI-Live-Generator',
    subtitleAr: 'امتحان TELC الرسمي بجميع أقسامه ونماذج الامتحانات الحية المتجددة',
    highlighted: true,
    Icon: GraduationCap,
  },
  {
    id: 'goethe',
    titlePrefix: 'Goethe',
    subtitleDe: 'Goethe-Zertifikat: Hören, Lesen, Sprachbausteine, Schreiben, Sprechen & KI-Live-Generator',
    subtitleAr: 'شهادة معهد غوته بجميع المهارات والنماذج التدريبية الحية',
    Icon: Landmark,
  },
  {
    id: 'oesd',
    titlePrefix: 'ÖSD',
    subtitleDe: 'Österreichisches Sprachdiplom: Hören, Lesen, Sprachbausteine, Schreiben, Sprechen & KI-Live-Generator',
    subtitleAr: 'شهادة ÖSD النمساوية بجميع الأقسام والاختبارات الحية المتجددة',
    Icon: Award,
  },
];

export function TwoPathExamProviderSelector({
  level,
  onBackToLevels,
  onBackHome,
  onSelectProvider,
  onOpenB1TelcSpezial,
  onOpenB2TelcSpezial,
  onOpenB2SchreibenSpezial,
  onOpenB2TelcSpezial2,
}: ProviderStepProps) {
  return (
    <section
      data-testid={`two-path-provider-step-${level}`}
      className="mx-auto max-w-[680px] space-y-6"
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-extrabold text-slate-500">
          <button
            type="button"
            data-testid="provider-back-levels-btn"
            onClick={onBackToLevels}
            className="inline-flex items-center gap-1.5 hover:text-[#162647] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Niveau ändern</span>
          </button>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-[#162647] transition-colors cursor-pointer"
          >
            Zur Startseite
          </button>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#162647]">
          Prüfungsanbieter wählen – Niveau {level}
        </h1>
        <p dir="rtl" className="text-xs sm:text-sm font-bold text-[#B45309]">
          اختر نوع الامتحان لمستوى {level} (TELC · Goethe · ÖSD)
        </p>
      </div>

      {/* 3 LARGE PROVIDER CARDS: TELC (highlighted first), Goethe, ÖSD */}
      <div className="space-y-4">
        {PROVIDER_CARDS.map((prov) => {
          const Icon = prov.Icon;
          return (
            <button
              key={prov.id}
              type="button"
              data-testid={`step-provider-${prov.id}`}
              onClick={() => onSelectProvider(prov.id)}
              className={`group relative w-full overflow-hidden rounded-2xl border p-5 sm:p-6 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                prov.highlighted
                  ? 'border-[#C81E1E]/35 bg-white shadow-[0_6px_24px_rgba(200,30,30,0.08)] hover:shadow-[0_12px_32px_rgba(200,30,30,0.14)] hover:border-[#C81E1E]/60 hover:-translate-y-0.5'
                  : 'border-slate-200/90 bg-white shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:border-[#162647]/40 hover:-translate-y-0.5'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${
                  prov.highlighted
                    ? 'bg-gradient-to-r from-[#C81E1E] to-[#D97706]'
                    : prov.id === 'goethe'
                      ? 'bg-[#162647]'
                      : 'bg-[#B45309]'
                }`}
              />

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="flex items-start gap-4 min-w-0">
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      prov.highlighted
                        ? 'bg-[#FEF2F2] text-[#C81E1E] border-rose-200/80'
                        : prov.id === 'goethe'
                          ? 'bg-[#EFF6FF] text-[#162647] border-blue-200/70'
                          : 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className={`font-display font-black tracking-tight leading-none ${
                          prov.highlighted
                            ? 'text-2xl sm:text-3xl text-[#C81E1E]'
                            : 'text-xl sm:text-2xl text-[#162647]'
                        }`}
                      >
                        {prov.titlePrefix} {level}
                      </span>
                      {prov.highlighted && (
                        <span className="text-xs font-extrabold text-[#B45309]">
                          · Meistgewählt
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                      {prov.subtitleDe}
                    </p>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500">
                      {prov.subtitleAr}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    prov.highlighted
                      ? 'bg-[#C81E1E] text-white group-hover:bg-[#AE1919]'
                      : 'bg-[#F4F6FA] text-[#162647] group-hover:bg-[#162647] group-hover:text-white'
                  }`}
                >
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {(onOpenB1TelcSpezial ||
        onOpenB2TelcSpezial ||
        onOpenB2SchreibenSpezial ||
        onOpenB2TelcSpezial2) && (
        <div className="space-y-3 pt-1">
          {onOpenB1TelcSpezial && (
            <B1TelcSpezialCard
              variant="prominent"
              testId="exam-provider-b1-spezial-card"
              onOpen={onOpenB1TelcSpezial}
            />
          )}
          {onOpenB2TelcSpezial && (
            <B2TelcSpezialCard
              variant="prominent"
              testId="exam-provider-b2-spezial-card"
              onOpen={onOpenB2TelcSpezial}
            />
          )}
          {onOpenB2SchreibenSpezial && (
            <B2SchreibenSpezialCard
              variant="prominent"
              testId="exam-provider-b2-schreiben-card"
              onOpen={onOpenB2SchreibenSpezial}
            />
          )}
          {onOpenB2TelcSpezial2 && (
            <B2TelcSpezial2Card
              variant="prominent"
              testId="exam-provider-b2-spezial2-card"
              onOpen={onOpenB2TelcSpezial2}
            />
          )}
        </div>
      )}
    </section>
  );
}

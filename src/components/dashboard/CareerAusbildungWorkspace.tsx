import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChevronRight,
  Compass,
  Crown,
  FileCheck2,
  FileText,
  Lock,
  MessageSquare,
} from 'lucide-react';
import { LiveAiCareerStudioPanel } from '../liveAi/LiveAiCareerStudioPanel';

interface CareerAusbildungWorkspaceProps {
  careerStudioLocked: boolean;
  isLoggedIn: boolean;
  onBackHome: () => void;
  onBackToLevels?: () => void;
  onOpenAusbildungMarokko?: () => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
  onOpenDeutschlandCenter?: () => void;
  onOpenVipPortal?: () => void;
  onOpenLogin: (prompt?: string) => void;
}

export function CareerAusbildungWorkspace({
  careerStudioLocked,
  isLoggedIn,
  onBackHome,
  onBackToLevels,
  onOpenAusbildungMarokko,
  onOpenCareerStudio,
  onOpenDeutschlandCenter,
  onOpenVipPortal,
  onOpenLogin,
}: CareerAusbildungWorkspaceProps) {
  const handleInterviewTraining = () => {
    if (isLoggedIn && onOpenDeutschlandCenter) {
      onOpenDeutschlandCenter();
      return;
    }
    if (onOpenCareerStudio) {
      onOpenCareerStudio('home');
      return;
    }
    onOpenLogin(
      'Melde dich an, um das Vorstellungsgespräch-Training und den Karriere-Hub zu öffnen.'
    );
  };

  return (
    <section
      data-testid="career-ausbildung-workspace"
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* TOP BAR WITH BREADCRUMB ("Deutsch selber lernen -> Ausbildung-Studio") & "← ZURÜCK ZU DEN NIVEAUS" */}
      <div className="rounded-2xl border border-slate-200/90 bg-white px-4 py-4 sm:px-6 shadow-[0_2px_12px_rgba(15,27,51,0.04)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="career-back-to-levels-btn"
              onClick={onBackToLevels ?? onBackHome}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#162647]/35 hover:bg-slate-100 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              <span>Zurück zu den Niveaus</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              data-testid="career-breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500"
            >
              <button
                type="button"
                onClick={onBackToLevels ?? onBackHome}
                className="hover:text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                Deutsch selber lernen
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="font-extrabold text-[#162647] whitespace-nowrap">
                Ausbildung-Studio
              </span>
            </nav>
          </div>

          <button
            type="button"
            data-testid="career-back-home-btn"
            onClick={onBackHome}
            className="text-xs font-extrabold text-slate-500 hover:text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
          >
            Startseite
          </button>
        </div>

        <div className="space-y-1">
          <h1
            data-testid="career-workspace-heading"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#162647]"
          >
            Ausbildung &amp; Bewerbungs-Studio
          </h1>
          <p dir="rtl" className="text-sm sm:text-base font-bold text-[#B45309] text-left">
            التكوين المهني في ألمانيا واستوديو السيرة الذاتية
          </p>
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Ausbildungsplätze finden, Lebenslauf &amp; Anschreiben erstellen und dein Vorstellungsgespräch gezielt trainieren.
          </p>
        </div>
      </div>

      {/* LIVE KI-GENERATOR FÜR ANSCHREIBEN, LEBENSLAUF & VORSTELLUNGSGESPRÄCH */}
      <LiveAiCareerStudioPanel />

      {/* 4 CLEAR ACTION CARDS FOR AUSBILDUNG & BEWERBUNGS-STUDIO */}
      <div
        data-testid="career-4-cards-grid"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
      >
        {/* CARD 1: AUSBILDUNGSPLÄTZE IN DEUTSCHLAND */}
        <button
          type="button"
          data-testid="career-card-ausbildung"
          onClick={() => onOpenAusbildungMarokko?.()}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#C81E1E]/45 transition-all cursor-pointer flex flex-col justify-between gap-4"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#C81E1E]" />
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#C81E1E] border border-rose-200/80">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-extrabold text-[#C81E1E]">
                Aktuelle Stellen
              </span>
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Ausbildungsplätze in Deutschland
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Offene Ausbildungsplätze für Bewerber aus Marokko &amp; Nordafrika — direkt filtern und bewerben.
              </p>
              <p dir="rtl" className="mt-1.5 text-xs font-semibold text-slate-500 text-left">
                عروض التكوين المهني المباشرة في ألمانيا
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-extrabold text-[#C81E1E]">
            <span>Ausbildungsplätze ansehen</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        {/* CARD 2: LEBENSLAUF (CV) ERSTELLEN */}
        <button
          type="button"
          data-testid="career-card-cv"
          onClick={() => onOpenCareerStudio?.('cv')}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#162647]/45 transition-all cursor-pointer flex flex-col justify-between gap-4"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#162647]" />
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#162647] border border-blue-200/70">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              {careerStudioLocked ? (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Studio-Zugang</span>
                </span>
              ) : (
                <span className="text-xs font-extrabold text-[#162647]">
                  Deutscher Standard
                </span>
              )}
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Lebenslauf (CV) erstellen
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tabellarischer Lebenslauf nach deutschem Bewerbungsstandard — Schritt für Schritt zum PDF.
              </p>
              <p dir="rtl" className="mt-1.5 text-xs font-semibold text-slate-500 text-left">
                إنشاء سيرة ذاتية احترافية وفق المعايير الألمانية
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
            <span>Lebenslauf-Editor öffnen</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        {/* CARD 3: ANSCHREIBEN & MOTIVATIONSBRIEF */}
        <button
          type="button"
          data-testid="career-card-cover-letter"
          onClick={() => onOpenCareerStudio?.('cover-letter')}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-[#D97706]/55 transition-all cursor-pointer flex flex-col justify-between gap-4"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#D97706]" />
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#B45309] border border-amber-200/80">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              {careerStudioLocked ? (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Studio-Zugang</span>
                </span>
              ) : (
                <span className="text-xs font-extrabold text-[#B45309]">
                  Vorlagen &amp; Export
                </span>
              )}
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Anschreiben &amp; Motivationsbrief
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Überzeugende Bewerbungsanschreiben für Pflege, Handwerk, IT, Hotellerie &amp; Gastronomie.
              </p>
              <p dir="rtl" className="mt-1.5 text-xs font-semibold text-slate-500 text-left">
                كتابة رسالة التحفيز والتقديم للتكوين المهني
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-extrabold text-[#B45309]">
            <span>Anschreiben erstellen</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>

        {/* CARD 4: VORSTELLUNGSGESPRÄCH & BEWERBUNGS-TRAINING */}
        <button
          type="button"
          data-testid="career-card-interview"
          onClick={handleInterviewTraining}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5 hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-emerald-600" />
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-emerald-700 border border-emerald-200/80">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-extrabold text-emerald-700">
                Interview &amp; Tipps
              </span>
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
                Vorstellungsgespräch trainieren
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Typische Interviewfragen, sichere Antworten auf Deutsch sowie Visum- und Karrieretipps.
              </p>
              <p dir="rtl" className="mt-1.5 text-xs font-semibold text-slate-500 text-left">
                التدريب على مقابلة العمل ونصائح السفر إلى ألمانيا
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-extrabold text-emerald-700">
            <span>Interview-Training öffnen</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* OPTIONAL SECONDARY ROW: DEUTSCHLAND-ZENTRUM & VIP-BERATUNG */}
      {(onOpenDeutschlandCenter || onOpenVipPortal) && (
        <div className="rounded-2xl border border-slate-200/85 bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {onOpenDeutschlandCenter && (
              <button
                type="button"
                data-testid="career-deutschland-center-btn"
                onClick={() => {
                  if (isLoggedIn) {
                    onOpenDeutschlandCenter();
                  } else {
                    onOpenLogin(
                      'Melde dich an, um das Deutschland-Zentrum (Visum, Alltag & Beruf) zu öffnen.'
                    );
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                <span>Deutschland-Zentrum</span>
                {!isLoggedIn && <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              </button>
            )}

            {onOpenVipPortal && (
              <button
                type="button"
                data-testid="career-vip-btn"
                onClick={onOpenVipPortal}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-[#FFFBEB] hover:bg-[#FEF3C7] px-3.5 py-2 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer"
              >
                <Crown className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                <span>VIP-Beratung mit Prof. Khalid</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenCareerStudio?.('home')}
            className="text-xs font-extrabold text-[#162647] hover:text-[#C81E1E] transition-colors cursor-pointer"
          >
            Komplettes Bewerbungs-Studio →
          </button>
        </div>
      )}
    </section>
  );
}

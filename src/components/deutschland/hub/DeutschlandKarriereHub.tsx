import {
  ArrowRight,
  Briefcase,
  Compass,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  MapPin,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import {
  HUB_GLOSSARY_TERMS,
  type HubDisplayMode,
  type KarriereHubTabId,
} from '../../../data/deutschland/karriereHubData';
import type { DeutschlandSectionId } from '../../../types/deutschlandCenter';
import {
  BerufeAusbildungTab,
  MarokkoDirektArbeitgeberTab,
  StudiumUniversitaetTab,
} from './KarriereHubTabs1To3';
import {
  InteraktiveToolsUndInterviewTab,
  OfficialAddressesTab,
  VerifiedPortalsTab,
} from './KarriereHubTabs4To6';

interface DeutschlandKarriereHubProps {
  displayMode: HubDisplayMode;
  onChangeDisplayMode: (mode: HubDisplayMode) => void;
  onOpenLegacySection: (section: DeutschlandSectionId) => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
}

const HUB_TABS: {
  id: KarriereHubTabId;
  num: string;
  labelDe: string;
  labelAr: string;
  icon: typeof Briefcase;
}[] = [
  {
    id: 'berufe',
    num: '1',
    labelDe: 'Berufe & Ausbildung',
    labelAr: 'التكوين المهني',
    icon: Briefcase,
  },
  {
    id: 'studium',
    num: '2',
    labelDe: 'Studium & Universität',
    labelAr: 'الدراسة الجامعية',
    icon: GraduationCap,
  },
  {
    id: 'marokko',
    num: '3',
    labelDe: 'Marokko & Direkt-Arbeitgeber',
    labelAr: 'للمغاربة وأرباب العمل',
    icon: Handshake,
  },
  {
    id: 'portale',
    num: '4',
    labelDe: 'Verifizierte Portale (25)',
    labelAr: 'البوابات الرسمية',
    icon: Globe2,
  },
  {
    id: 'adressen',
    num: '5',
    labelDe: 'Aktuelle Adressen (9)',
    labelAr: 'العناوين الرسمية',
    icon: MapPin,
  },
  {
    id: 'tools',
    num: '6',
    labelDe: 'Tools & Interview-Trainer',
    labelAr: 'الأدوات ومدرب المقابلات',
    icon: Wrench,
  },
];

export function DeutschlandKarriereHub({
  displayMode,
  onChangeDisplayMode,
  onOpenLegacySection,
  onOpenCareerStudio,
}: DeutschlandKarriereHubProps) {
  const [activeTab, setActiveTab] = useState<KarriereHubTabId>('berufe');

  return (
    <div className="space-y-6" data-testid="deutschland-karriere-hub">
      {/* Startbereich: Karriereunterstützung – Hilfe bei der Jobsuche (Bewerbungs-Studio) */}
      {onOpenCareerStudio && (
        <section
          aria-label="Karriereunterstützung – Hilfe bei der Jobsuche"
          className="rounded-2xl bg-[#0B1426] text-white border border-slate-800 p-6 sm:p-7 shadow-md"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                Karriereunterstützung – Hilfe bei der Jobsuche
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Wir unterstützen Sie bei der Bewerbung in Deutschland
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Erstellen Sie in wenigen Minuten einen professionellen deutschen Lebenslauf (CV)
                und ein überzeugendes Motivationsschreiben für Ausbildung, Studium oder Job.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenCareerStudio('cv')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1426] font-bold px-5 py-3 text-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lebenslauf (CV) erstellen</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenCareerStudio('cover-letter')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 text-[#0B1426] font-bold px-5 py-3 text-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0 text-[#C81E1E]" aria-hidden="true" />
                <span>Motivationsbrief schreiben</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}
      {/* Hero Overview Banner (Light Card with GoGermany Navy + Gold + Emerald Signature) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#0B1426] via-[#C81E1E] to-[#FBBF24]"
        />
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#059669]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>
                  {displayMode === 'ar'
                    ? 'مركز ألمانيا · التكوين المهني، الدراسة والعمل في ألمانيا'
                    : 'DEUTSCHLAND-ZENTRUM · AUSBILDUNG, STUDIUM & KARRIERE'}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1426]">
                {displayMode === 'ar' ? (
                  <span dir="rtl" className="block text-right">
                    مركز ألمانيا الشامل: التكوين المهني، الدراسة الجامعية والعمل في ألمانيا
                  </span>
                ) : (
                  <>
                    <span>Ausbildung, Studium &amp; Karriere in Deutschland</span>
                    {displayMode === 'both' && (
                      <span
                        dir="rtl"
                        className="mt-1 block text-right text-lg sm:text-xl font-bold text-slate-600"
                      >
                        التكوين المهني، الدراسة الجامعية والعمل في ألمانيا
                      </span>
                    )}
                  </>
                )}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                {displayMode === 'ar' ? (
                  <span dir="rtl" className="block text-right">
                    دليلك الرسمي ثنائي اللغة (الألمانية والعربية) مع 15 مهنة تكوين، خارطة الدراسة الجامعية، برامج المغرب الرسمية و15 شركة للتقديم المباشر بدون وسطاء، 25 بوابة موثوقة، 9 عناوين رسمية ومدرب مقابلات الفيديو.
                  </span>
                ) : (
                  <>
                    <span>
                      Offizielle Wege, 15 Ausbildungsberufe mit Gehalt, Studien-Roadmap, bilaterale Programme &amp; 15 Direkt-Arbeitgeber ohne Vermittler, 25 geprüfte Portale, 9 offizielle Adressen und B1/B2 Video-Interview-Trainer.
                    </span>
                    {displayMode === 'both' && (
                      <span dir="rtl" className="mt-1 block text-right text-xs sm:text-sm text-slate-500">
                        جميع المسارات الرسمية والمجانية بين المغرب وألمانيا بالألمانية والعربية مع مدرب مقابلات الفيديو ومكتشف المسار.
                      </span>
                    )}
                  </>
                )}
              </p>
            </div>

            {/* Prominent Bilingual Display Switch (DE | العربية | Zweisprachig) */}
            <div className="flex flex-col items-end gap-2 shrink-0">
              <div
                role="group"
                aria-label="Anzeigesprache im Deutschland-Zentrum"
                data-testid="hub-bilingual-toggle"
                className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-bold"
              >
                {(
                  [
                    { id: 'both', label: 'both' },
                    { id: 'de', label: 'Deutsch' },
                    { id: 'ar', label: 'العربية' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`hub-mode-${opt.id}`}
                    onClick={() => onChangeDisplayMode(opt.id)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 transition ${
                      displayMode === opt.id
                        ? 'bg-[#0B1426] text-[#FBBF24] shadow-2xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {opt.id === 'both' ? (
                      <>
                        <span dir="ltr">DE</span>
                        <span aria-hidden="true">+</span>
                        <span dir="rtl">العربية</span>
                      </>
                    ) : (
                      <span>{opt.label}</span>
                    )}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                {displayMode === 'ar'
                  ? 'الألمانية والعربية فقط · بإشراف الأستاذ خالد'
                  : 'Deutsch & Arabisch · Leitung: Prof. Khalid'}
              </span>
            </div>
          </div>

          {/* Official Bilingual Key Glossary Terms Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3.5 text-xs">
            <span className="font-extrabold uppercase tracking-wider text-slate-400">
              {displayMode === 'ar' ? 'مصطلحات رسمية:' : 'Wichtige Begriffe:'}
            </span>
            {HUB_GLOSSARY_TERMS.map((term) => (
              <span key={term.de} className="inline-flex items-center gap-1.5 text-slate-700">
                <strong className="font-extrabold text-[#0B1426]">{term.de}</strong>
                <span className="text-slate-400">/</span>
                <span dir="rtl" className="font-semibold text-[#059669]">
                  {term.ar}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 6-Tab Interactive Navigation Bar */}
      <nav
        aria-label="Deutschland-Zentrum 6 Hauptbereiche"
        className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
      >
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {HUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`hub-tab-${tab.id}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-start justify-between gap-1.5 rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-sm'
                    : 'border-transparent bg-slate-50/70 text-slate-700 hover:border-slate-200 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#FBBF24]' : 'text-[#059669]'}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-[10px] font-extrabold tabular-nums ${
                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                  >
                    0{tab.num}
                  </span>
                </div>
                <div className="w-full min-w-0">
                  <div className="truncate text-xs font-extrabold leading-tight">
                    {displayMode === 'ar' ? tab.labelAr : tab.labelDe}
                  </div>
                  {displayMode === 'both' && (
                    <div
                      dir="rtl"
                      className={`mt-0.5 truncate text-right text-[11px] font-semibold ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {tab.labelAr}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Tab Content */}
      <div>
        {activeTab === 'berufe' && <BerufeAusbildungTab mode={displayMode} />}
        {activeTab === 'studium' && <StudiumUniversitaetTab mode={displayMode} />}
        {activeTab === 'marokko' && <MarokkoDirektArbeitgeberTab mode={displayMode} />}
        {activeTab === 'portale' && <VerifiedPortalsTab mode={displayMode} />}
        {activeTab === 'adressen' && <OfficialAddressesTab mode={displayMode} />}
        {activeTab === 'tools' && (
          <InteraktiveToolsUndInterviewTab
            mode={displayMode}
            onJumpToTab={(t) => setActiveTab(t)}
          />
        )}
      </div>

      {/* Preserved Extended GoGermany Deutschland-Zentrum Tools Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
            <Sparkles className="h-4 w-4 text-[#D4A017]" aria-hidden="true" />
            <span>
              {displayMode === 'ar'
                ? 'أدوات إضافية في مركز ألمانيا (الأخبار، السيرة الذاتية، بطاقة الفرص، استشارة الأستاذ خالد)'
                : 'Weitere GoGermany-Werkzeuge (Nachrichten · Lebenslauf · Chancenkarte · Prof. Khalid Service)'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'news', de: 'Live-Nachrichten', ar: 'الأخبار' },
                { id: 'bewerbung', de: 'Lebenslauf-Generator', ar: 'السيرة الذاتية' },
                { id: 'chancenkarte', de: 'Chancenkarte-Rechner', ar: 'بطاقة الفرص' },
                { id: 'assistent', de: 'KI-Assistent', ar: 'المساعد الذكي' },
                { id: 'service', de: 'Service Prof. Khalid', ar: 'خدمات الأستاذ خالد' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => onOpenLegacySection(btn.id)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-[#0B1426] hover:bg-[#0B1426] hover:text-white"
              >
                {displayMode === 'ar' ? btn.ar : btn.de}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

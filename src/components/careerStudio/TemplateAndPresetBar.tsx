import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  ChevronDown,
  LayoutTemplate,
  Sparkles,
} from 'lucide-react';
import type { CareerPresetId, CvTemplateId } from '../../types/careerStudio';
import { CAREER_PROFESSION_PRESETS } from '../../data/careerStudioPresets';
import { CV_TEMPLATE_META, CV_TEMPLATE_ORDER } from '../../utils/careerStudioEngine';

interface TemplateAndPresetBarProps {
  activeTemplate: CvTemplateId;
  onSelectTemplate: (templateId: CvTemplateId) => void;
  activePresetId: CareerPresetId | null;
  onLoadPreset: (presetId: CareerPresetId) => void;
  presetNotice?: string | null;
}

/**
 * Miniature schematic visual thumbnail for each of the 5 German CV/Letter templates
 * so learners immediately see the structural layout difference before clicking.
 */
function TemplateMiniPreview({ templateId }: { templateId: CvTemplateId }) {
  if (templateId === 'berlin-modern') {
    return (
      <div className="h-14 w-full rounded-md border border-slate-200 bg-white overflow-hidden grid grid-cols-[34%_66%]">
        <div className="bg-[#132444] p-1.5 flex flex-col gap-1">
          <div className="h-3.5 w-3.5 rounded-sm bg-white/85 mx-auto" />
          <div className="h-1 w-full rounded-full bg-amber-300/80" />
          <div className="h-1 w-4/5 rounded-full bg-white/40" />
          <div className="h-1 w-3/4 rounded-full bg-white/30" />
        </div>
        <div className="p-1.5 flex flex-col gap-1">
          <div className="h-1.5 w-3/4 rounded-full bg-[#132444]" />
          <div className="flex gap-1 items-start mt-0.5">
            <div className="w-0.5 h-7 bg-blue-500/70 rounded-full shrink-0" />
            <div className="flex-1 space-y-1">
              <div className="h-1 w-full rounded-full bg-slate-300" />
              <div className="h-1 w-5/6 rounded-full bg-slate-200" />
              <div className="h-1 w-4/5 rounded-full bg-slate-300" />
              <div className="h-1 w-2/3 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'muenchen-klassik') {
    return (
      <div className="h-14 w-full rounded-md border border-slate-200 bg-white p-1.5 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-1 border-b border-slate-300 pb-1">
          <div className="space-y-0.5 flex-1">
            <div className="h-1.5 w-3/4 rounded-full bg-slate-800" />
            <div className="h-1 w-1/2 rounded-full bg-slate-400" />
          </div>
          <div className="h-4 w-3.5 rounded-[2px] border border-slate-400 bg-slate-200 shrink-0" />
        </div>
        <div className="space-y-1 pt-0.5">
          <div className="flex gap-1.5">
            <div className="h-1 w-5 rounded-full bg-slate-400" />
            <div className="h-1 flex-1 rounded-full bg-slate-300" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-1 w-5 rounded-full bg-slate-400" />
            <div className="h-1 flex-1 rounded-full bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'frankfurt-executive') {
    return (
      <div className="h-14 w-full rounded-md border border-slate-200 bg-white overflow-hidden flex flex-col">
        <div className="bg-[#064E3B] px-1.5 py-1.5 flex items-center justify-between border-b-2 border-[#D97706]">
          <div className="space-y-0.5 flex-1">
            <div className="h-1.5 w-3/4 rounded-full bg-white" />
            <div className="h-1 w-1/2 rounded-full bg-emerald-200/80" />
          </div>
          <div className="h-4 w-3.5 rounded-sm bg-white/90 border border-amber-300 shrink-0" />
        </div>
        <div className="p-1.5 space-y-1 flex-1">
          <div className="h-1 w-1/2 rounded-full bg-[#064E3B]/80" />
          <div className="h-1 w-full rounded-full bg-slate-200" />
          <div className="h-1 w-5/6 rounded-full bg-slate-200" />
        </div>
      </div>
    );
  }

  if (templateId === 'hamburg-kreativ') {
    return (
      <div className="h-14 w-full rounded-md border border-slate-200 bg-white overflow-hidden flex flex-col">
        <div className="bg-[#F0F9FF] px-1.5 py-1.5 flex items-center gap-1.5 border-b border-[#BAE6FD]">
          <div className="h-4 w-4 rounded-full bg-[#0E7490] border border-white shrink-0" />
          <div className="space-y-0.5 flex-1">
            <div className="h-1.5 w-3/4 rounded-full bg-[#0E7490]" />
            <div className="h-1 w-1/2 rounded-full bg-sky-400" />
          </div>
        </div>
        <div className="p-1.5 space-y-1 flex-1">
          <div className="h-1.5 w-full rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full w-4/5 bg-[#0284C7] rounded-full" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full w-3/5 bg-[#0E7490] rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  // kompakt-einseiter
  return (
    <div className="h-14 w-full rounded-md border border-slate-200 bg-white p-1.5 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b-2 border-[#B91C1C] pb-1">
        <div className="space-y-0.5 flex-1">
          <div className="h-1.5 w-2/3 rounded-full bg-slate-900" />
          <div className="h-1 w-4/5 rounded-full bg-slate-400" />
        </div>
        <div className="h-3.5 w-3 rounded-[2px] bg-slate-300 shrink-0" />
      </div>
      <div className="grid grid-cols-2 gap-1 pt-0.5">
        <div className="space-y-0.5">
          <div className="h-1 w-full rounded-full bg-slate-300" />
          <div className="h-1 w-4/5 rounded-full bg-slate-200" />
        </div>
        <div className="space-y-0.5">
          <div className="h-1 w-full rounded-full bg-slate-300" />
          <div className="h-1 w-3/4 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export const TemplateAndPresetBar: React.FC<TemplateAndPresetBarProps> = ({
  activeTemplate,
  onSelectTemplate,
  activePresetId,
  onLoadPreset,
  presetNotice,
}) => {
  const [presetMenuOpen, setPresetMenuOpen] = useState(false);

  return (
    <section
      aria-label="Design-Vorlagen und Berufs-Muster"
      data-testid="template-and-preset-bar"
      className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4"
    >
      {/* Top Row: Heading + 1-Click Profession Preset Picker */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1426] text-[#FBBF24]">
            <LayoutTemplate className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              className="text-sm sm:text-base font-bold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              5 Moderne Design-Vorlagen (für Lebenslauf &amp; Motivationsschreiben gleichzeitig)
            </h2>
            <p className="text-xs text-slate-500">
              Wähle ein Layout – Lebenslauf, Motivationsbrief &amp; DIN-A4-PDF passen sich sofort im
              einheitlichen Stil an.
            </p>
          </div>
        </div>

        {/* 1-Click Profession Preset Loader */}
        <div className="relative shrink-0">
          <button
            type="button"
            data-testid="load-profession-preset-toggle"
            aria-expanded={presetMenuOpen}
            onClick={() => setPresetMenuOpen((prev) => !prev)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-[#0B1426] shadow-xs transition-colors cursor-pointer"
          >
            <Briefcase className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>Muster-Vorlage nach Beruf laden</span>
            <ChevronDown
              className={`h-4 w-4 text-slate-600 transition-transform ${
                presetMenuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Expandable 5 Profession Presets Grid (1-Click Load) */}
      {presetMenuOpen && (
        <div
          data-testid="profession-presets-panel"
          className="rounded-xl border border-amber-200/90 bg-amber-50/50 p-3.5 sm:p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1426]">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              <span>
                1-Klick Berufs-Muster laden (befüllt Lebenslauf &amp; Motivationsschreiben sofort –
                hochgeladenes Foto bleibt erhalten)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPresetMenuOpen(false)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              Schließen
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {CAREER_PROFESSION_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`profession-preset-${preset.id}`}
                  onClick={() => {
                    onLoadPreset(preset.id);
                    setPresetMenuOpen(false);
                  }}
                  className={`flex flex-col justify-between gap-2 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#0B1426] bg-white ring-2 ring-[#0B1426]/15 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-[#0B1426]/50 hover:shadow-xs'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                        {preset.categoryTag}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Aktiv
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-900 leading-snug">{preset.label}</p>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0F766E]">
                    Mit 1 Klick in CV &amp; Motivationsbrief laden →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {presetNotice && (
        <div
          role="status"
          data-testid="profession-preset-notice"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900"
        >
          <Check className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{presetNotice}</span>
        </div>
      )}

      {/* 5 Visual Template Cards */}
      <div
        role="radiogroup"
        aria-label="Design-Vorlage wählen"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {CV_TEMPLATE_ORDER.map((templateId) => {
          const meta = CV_TEMPLATE_META[templateId];
          const active = activeTemplate === templateId;
          return (
            <button
              key={templateId}
              type="button"
              role="radio"
              aria-checked={active}
              data-testid={`design-template-${templateId}`}
              onClick={() => onSelectTemplate(templateId)}
              className={`group flex flex-col gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#0B1426] bg-slate-50 ring-2 ring-[#0B1426]/15 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <TemplateMiniPreview templateId={templateId} />

              <div className="space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {meta.numberLabel} · {meta.badge}
                  </span>
                  {active && (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0B1426] text-[#FBBF24]">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold text-slate-900 leading-tight">{meta.shortName}</p>
                <p className="text-[10.5px] text-slate-500 leading-snug line-clamp-2">
                  {meta.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

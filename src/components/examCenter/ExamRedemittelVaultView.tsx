import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Languages,
  MessageSquareQuote,
  Mic,
  PenTool,
  Volume2,
} from 'lucide-react';
import {
  EXAM_MODEL_TEMPLATES,
  EXAM_REDEMITTEL_GROUPS,
} from '../../data/examCenter/examMasteryData';
import type { ExamCenterLevel } from '../../types/examCenter';
import { speakGermanText } from '../learningCenter/LearningCenterSpeech';

interface ExamRedemittelVaultViewProps {
  selectedLevel: ExamCenterLevel;
  onSelectLevel: (level: ExamCenterLevel) => void;
}

const LEVELS: ExamCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const ExamRedemittelVaultView: React.FC<ExamRedemittelVaultViewProps> = ({
  selectedLevel,
  onSelectLevel,
}) => {
  const [skillFilter, setSkillFilter] = useState<'all' | 'schreiben' | 'sprechen'>('all');
  const [showAllLevels, setShowAllLevels] = useState(false);
  const [showArabic, setShowArabic] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredGroups = useMemo(() => {
    return EXAM_REDEMITTEL_GROUPS.filter((g) => {
      const matchesSkill = skillFilter === 'all' || g.skill === skillFilter;
      const matchesLevel = showAllLevels || g.levels.includes(selectedLevel);
      return matchesSkill && matchesLevel;
    });
  }, [skillFilter, showAllLevels, selectedLevel]);

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <div className="space-y-8" data-testid="exam-redemittel-vault-view">
      {/* Header & Filter Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Prüfungs-Tresor · Goethe · telc · ÖSD
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1426]">
              Top-Redemittel &amp; Punkte-Mustertexte (Schreiben &amp; Sprechen)
            </h2>
            <p className="text-sm text-slate-600">
              Prüfergeprüfte Formulierungen mit Aussprache-Audio, 1-Klick-Kopierfunktion, Register-Angabe und arabischer Übersetzung.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowArabic((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              showArabic
                ? 'border-[#0B1426] bg-[#0B1426] text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>{showArabic ? 'Arabisch: AN' : 'Arabisch: AUS'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Alle Fertigkeiten', icon: MessageSquareQuote },
                { id: 'schreiben', label: 'Schreiben', icon: PenTool },
                { id: 'sprechen', label: 'Sprechen', icon: Mic },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              const active = skillFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSkillFilter(btn.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                    active
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setShowAllLevels(false);
                  onSelectLevel(lvl);
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  !showAllLevels && selectedLevel === lvl
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAllLevels((v) => !v)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                showAllLevels
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Alle A1–C2
            </button>
          </div>
        </div>
      </section>

      {/* Redemittel Groups */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredGroups.map((group) => (
          <article
            key={group.id}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col"
          >
            <div className="bg-[#0B1426] text-white px-5 py-4 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#FBBF24]">
                <span>
                  {group.skill === 'schreiben' ? 'SCHREIBEN' : 'SPRECHEN'} · {group.levels.join(' / ')}
                </span>
                <span className="text-slate-300 font-semibold">{group.applicableExams}</span>
              </div>
              <h3 className="text-base font-extrabold text-white">{group.purposeDe}</h3>
              {showArabic && (
                <p dir="rtl" lang="ar" className="text-xs text-slate-300">
                  {group.purposeAr}
                </p>
              )}
            </div>

            <div className="divide-y divide-slate-100 p-4 sm:p-5 space-y-3">
              {group.phrases.map((phrase, idx) => {
                const phraseKey = `${group.id}-${idx}`;
                const isCopied = copiedId === phraseKey;
                return (
                  <div key={phraseKey} className="pt-3 first:pt-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-slate-900 leading-relaxed">
                        {phrase.de}
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakGermanText(phrase.de.replace(/…/g, ''))}
                          aria-label="Satz anhören"
                          className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:border-[#0B1426] hover:text-[#0B1426] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(phraseKey, phrase.de)}
                          aria-label="Formulierung kopieren"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-[11px] font-bold text-slate-700 hover:border-[#0B1426] cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-700" />
                              <span className="text-emerald-700">Kopiert</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Kopieren</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Stil: {phrase.register}
                      </span>
                      {showArabic && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                          {phrase.ar}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </section>

      {/* Annotated Model Templates */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-extrabold text-[#0B1426] flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#C81E1E]" />
            <span>Schreib-Grundgerüste &amp; Mustervorlagen (B1 · B2 · C1/C2)</span>
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Direkt prüfungstaugliche Textgerüste mit Schritt-für-Schritt-Aufbau für volle Punktzahl in Textaufbau &amp; Kohärenz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {EXAM_MODEL_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-xs font-bold text-[#C81E1E]">
                      Niveau {tpl.level} · {tpl.providers}
                    </p>
                    <h4 className="text-lg font-extrabold text-[#0B1426] mt-0.5">{tpl.titleDe}</h4>
                    {showArabic && (
                      <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600 mt-0.5">
                        {tpl.titleAr}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakGermanText(tpl.templateDe)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#0B1426] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Vorlesen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.id, tpl.templateDe)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{isCopied ? 'Vorlage kopiert' : 'Vorlage kopieren'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      Aufbau in 4 Schritten
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-800">
                      {tpl.structureStepsDe.map((step, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ul>
                    {showArabic && (
                      <div
                        dir="rtl"
                        lang="ar"
                        className="mt-3 pt-3 border-t border-slate-200 text-xs font-semibold text-[#0B1426] leading-relaxed"
                      >
                        نصيحة الأستاذ خالد: {tpl.tipAr}
                      </div>
                    )}
                  </div>

                  <pre className="lg:col-span-8 whitespace-pre-wrap font-sans text-sm text-slate-900 leading-relaxed rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    {tpl.templateDe}
                  </pre>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

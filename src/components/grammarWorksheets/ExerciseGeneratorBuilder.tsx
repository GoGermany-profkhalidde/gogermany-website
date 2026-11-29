import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  GraduationCap,
  Layers,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Square,
} from 'lucide-react';
import {
  GENERATOR_LEVEL_DEFINITIONS,
  getGeneratorLevelDefinition,
} from '../../data/grammarWorksheets/generatorCatalog';
import {
  GeneratorExerciseFormat,
  GrammarWorksheetLevel,
  GrammarWorksheetTopic,
} from '../../types/grammarWorksheets';
import {
  generateCustomWorksheet,
  getTopicsForLevel,
} from '../../utils/exerciseGeneratorEngine';
import { GrammarTopicWorksheetCard } from './GrammarTopicWorksheetCard';

interface ExerciseGeneratorBuilderProps {
  onPrintWorksheet: (topic: GrammarWorksheetTopic) => void;
  onPrintSolutions: (topic: GrammarWorksheetTopic) => void;
  onGeneratedTopicChange?: (topic: GrammarWorksheetTopic) => void;
}

const FORMAT_OPTIONS: { id: GeneratorExerciseFormat; label: string }[] = [
  { id: 'mixed', label: 'Gemischt (Lücke & Auswahl)' },
  { id: 'fill', label: 'Nur Lückentext' },
  { id: 'mc', label: 'Nur Multiple-Choice' },
];

const COUNT_OPTIONS = [6, 8, 10, 12];

const CATEGORY_LABELS: Record<'grammatik' | 'wortschatz' | 'stilistik', string> = {
  grammatik: 'Grammatik',
  wortschatz: 'Wortschatz',
  stilistik: 'Stilistik & Rhetorik',
};

export const ExerciseGeneratorBuilder: React.FC<ExerciseGeneratorBuilderProps> = ({
  onPrintWorksheet,
  onPrintSolutions,
  onGeneratedTopicChange,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<GrammarWorksheetLevel>('A1');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([
    getTopicsForLevel('A1')[0].id,
  ]);
  const [sublevelFilter, setSublevelFilter] = useState<string>('ALL');
  const [format, setFormat] = useState<GeneratorExerciseFormat>('mixed');
  const [count, setCount] = useState<number>(6);
  const [seed, setSeed] = useState<number>(1);

  const levelDef = useMemo(
    () => getGeneratorLevelDefinition(selectedLevel),
    [selectedLevel]
  );
  const topicsForLevel = useMemo(
    () => getTopicsForLevel(selectedLevel),
    [selectedLevel]
  );

  // Dynamically reset topic list & sublevel filter whenever the CEFR level changes
  const handleSelectLevel = (level: GrammarWorksheetLevel) => {
    setSelectedLevel(level);
    const nextTopics = getTopicsForLevel(level);
    setSelectedTopicIds(nextTopics.length > 0 ? [nextTopics[0].id] : []);
    setSublevelFilter('ALL');
    setSeed((prev) => prev + 1);
  };

  const handleToggleTopic = (topicId: string) => {
    setSelectedTopicIds((prev) => {
      if (prev.includes(topicId)) {
        if (prev.length === 1) return prev; // Keep at least one topic selected
        return prev.filter((id) => id !== topicId);
      }
      return [...prev, topicId];
    });
  };

  const handleSelectSingleTopic = (topicId: string) => {
    setSelectedTopicIds([topicId]);
    setSeed((prev) => prev + 1);
  };

  const handleSelectAllTopics = () => {
    setSelectedTopicIds(topicsForLevel.map((t) => t.id));
    setSeed((prev) => prev + 1);
  };

  const generatedWorksheet = useMemo(
    () =>
      generateCustomWorksheet({
        level: selectedLevel,
        selectedTopicIds,
        sublevelFilter,
        format,
        count,
        seed,
      }),
    [selectedLevel, selectedTopicIds, sublevelFilter, format, count, seed]
  );

  useEffect(() => {
    onGeneratedTopicChange?.(generatedWorksheet);
  }, [generatedWorksheet, onGeneratedTopicChange]);

  const allTopicsSelected = selectedTopicIds.length === topicsForLevel.length;

  return (
    <div className="space-y-6" data-testid="exercise-generator-builder">
      {/* Control Panel: Übungs-Generator & Aufgaben-Baukasten (A1–C2) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#C81E1E]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Übungs-Generator &amp; Aufgaben-Baukasten (A1–C2)
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1426] tracking-tight">
              Individuelle Deutsch-Arbeitsblätter für alle Stufen generieren
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Wählen Sie Ihr Sprachniveau von A1 bis C2, kombinieren Sie gezielt Themen im Aufgaben-Baukasten und drucken Sie das fertige Schüler-Arbeitsblatt samt separatem Lehrer-Lösungsblatt direkt im DIN-A4-Format aus.
            </p>
          </div>

          <button
            type="button"
            data-testid="generator-regenerate-btn"
            onClick={() => setSeed((prev) => prev + 1)}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-red-700 transition cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-4 h-4" />
            Neu mischen / Variante #{seed + 1}
          </button>
        </div>

        {/* 1. NIVEAU-AUSWAHL (A1 BIS C2) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-extrabold text-[#0B1426] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#C81E1E]" />
              1. Sprachniveau wählen (A1 bis C2 inkl. Unterstufen)
            </p>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
              {levelDef.registerLabel}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Sprachniveau für Übungs-Generator (A1 bis C2)"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
          >
            {GENERATOR_LEVEL_DEFINITIONS.map((def) => {
              const active = def.level === selectedLevel;
              return (
                <button
                  key={def.level}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  data-testid={`gen-level-btn-${def.level}`}
                  onClick={() => handleSelectLevel(def.level)}
                  className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#0B1426] hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-extrabold ${
                        active
                          ? 'bg-amber-400 text-[#0B1426]'
                          : 'bg-[#0B1426] text-amber-300'
                      }`}
                    >
                      {def.level}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        active ? 'text-amber-200' : 'text-slate-500'
                      }`}
                    >
                      {getTopicsForLevel(def.level).length} Themen
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm font-extrabold leading-snug">
                    {def.label}
                  </p>
                  <p
                    className={`mt-1 text-[11px] leading-snug ${
                      active ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {def.registerLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. DYNAMISCHE THEMEN-AUSWAHL JE NACH GEWÄHLTEM NIVEAU */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-[#0B1426] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C81E1E]" />
                2. Themen für Niveau {selectedLevel} auswählen ({selectedTopicIds.length} von{' '}
                {topicsForLevel.length} aktiv)
              </p>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                {levelDef.complexitySummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="gen-select-all-topics-btn"
                onClick={handleSelectAllTopics}
                className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  allTopicsSelected
                    ? 'border-[#0B1426] bg-[#0B1426] text-amber-300'
                    : 'border-slate-300 bg-white text-[#0B1426] hover:bg-slate-50'
                }`}
              >
                Alle {selectedLevel}-Themen mischen
              </button>
              {selectedTopicIds.length > 1 && (
                <button
                  type="button"
                  data-testid="gen-select-first-topic-btn"
                  onClick={() => handleSelectSingleTopic(topicsForLevel[0].id)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Nur 1 Thema fokussieren
                </button>
              )}
            </div>
          </div>

          <div
            data-testid="gen-topic-grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-2.5"
          >
            {topicsForLevel.map((topic) => {
              const checked = selectedTopicIds.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  data-testid={`gen-topic-btn-${topic.id}`}
                  aria-pressed={checked}
                  onClick={() => handleToggleTopic(topic.id)}
                  className={`rounded-xl border p-3.5 text-left transition cursor-pointer flex items-start gap-3 ${
                    checked
                      ? 'border-[#0B1426] bg-sky-50/70 text-[#0B1426] ring-1 ring-[#0B1426]/15'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-[#0B1426]" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                        {topic.sublevel}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          topic.category === 'wortschatz'
                            ? 'bg-emerald-100 text-emerald-900'
                            : topic.category === 'stilistik'
                              ? 'bg-violet-100 text-violet-900'
                              : 'bg-amber-100 text-amber-950'
                        }`}
                      >
                        {CATEGORY_LABELS[topic.category]}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-extrabold leading-snug">
                      {topic.title}
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {topic.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. FEINEINSTELLUNGEN (UNTERSTUFE, AUFGABENTYP, UMFANG) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          {/* Unterstufe (for A1–B2) */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              Unterstufe / Fokus
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                data-testid="gen-sublevel-ALL"
                onClick={() => setSublevelFilter('ALL')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-extrabold cursor-pointer ${
                  sublevelFilter === 'ALL'
                    ? 'bg-[#0B1426] text-amber-300'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {levelDef.sublevels.length > 1
                  ? `Alle (${levelDef.sublevels.join(' & ')})`
                  : `${selectedLevel} Gesamt`}
              </button>
              {levelDef.sublevels.length > 1 &&
                levelDef.sublevels.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    data-testid={`gen-sublevel-${sub}`}
                    onClick={() => setSublevelFilter(sub)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-extrabold cursor-pointer ${
                      sublevelFilter === sub
                        ? 'bg-[#0B1426] text-amber-300'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
            </div>
          </div>

          {/* Aufgabentyp */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              Aufgabentyp
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`gen-format-${opt.id}`}
                  onClick={() => setFormat(opt.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-extrabold cursor-pointer ${
                    format === opt.id
                      ? 'bg-[#0B1426] text-amber-300'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Umfang */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              Anzahl Aufgaben
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COUNT_OPTIONS.map((n) => (
                <button
                  key={n}
                  type="button"
                  data-testid={`gen-count-${n}`}
                  onClick={() => setCount(n)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                    count === n
                      ? 'bg-[#0B1426] text-amber-300'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {n} Aufgaben
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Status Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1426]">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Aktives Blatt: <strong>{generatedWorksheet.title}</strong> ({generatedWorksheet.items.length} Aufgaben · Variante #{seed})
          </span>
          <span className="text-[11px] text-slate-500">
            Inkl. DIN A4 Schüler-Arbeitsblatt &amp; separatem Lehrer-Lösungsblatt
          </span>
        </div>
      </section>

      {/* Generated Interactive Worksheet + DIN A4 Print Buttons */}
      <GrammarTopicWorksheetCard
        key={generatedWorksheet.id}
        topic={generatedWorksheet}
        badgeText={`Baukasten · Variante #${seed}`}
        worksheetPrintLabel="Schüler-Arbeitsblatt drucken (ohne Lösungen)"
        solutionsPrintLabel="Lehrer-Lösungsblatt drucken"
        onPrintWorksheet={onPrintWorksheet}
        onPrintSolutions={onPrintSolutions}
      />
    </div>
  );
};

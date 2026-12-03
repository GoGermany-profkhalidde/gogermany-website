import {
  Dices,
  Download,
  FileCheck2,
  FolderOpen,
  Loader2,
  Printer,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useMemo, useRef } from 'react';
import { DOZENTEN_LEVELS } from '../../data/dozentenStudioCatalog';
import type {
  DozentenExamPaper,
  ExamGenerationProgress,
  ExamInstitute,
} from '../../types/dozentenExam';
import type { DozentenLevel } from '../../types/dozentenStudio';
import {
  EXAM_INSTITUTES,
  getOfficialExamSpec,
  pickRandomExamTopic,
} from '../../utils/dozentenExamLogic';

interface DozentenExamSidebarProps {
  institute: ExamInstitute;
  level: DozentenLevel;
  title: string;
  sourceText: string;
  isGenerating: boolean;
  generationProgress?: ExamGenerationProgress | null;
  savedExams: DozentenExamPaper[];
  activeExamId?: string | null;
  backupStatusMessage?: string | null;
  onChangeInstitute: (val: ExamInstitute) => void;
  onChangeLevel: (val: DozentenLevel) => void;
  onChangeTitle: (val: string) => void;
  onChangeSourceText: (val: string) => void;
  onGenerate: () => void;
  onLoadExam: (exam: DozentenExamPaper) => void;
  onPrintExam: (exam: DozentenExamPaper, mode: 'student' | 'teacher') => void;
  onDeleteExam: (examId: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
}

export function DozentenExamSidebar({
  institute,
  level,
  title,
  sourceText,
  isGenerating,
  generationProgress,
  savedExams,
  activeExamId,
  backupStatusMessage,
  onChangeInstitute,
  onChangeLevel,
  onChangeTitle,
  onChangeSourceText,
  onGenerate,
  onLoadExam,
  onPrintExam,
  onDeleteExam,
  onExportBackup,
  onImportBackup,
}: DozentenExamSidebarProps) {
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const spec = useMemo(() => getOfficialExamSpec(institute, level), [institute, level]);
  const trimmedSource = sourceText.trim();
  const sourceWordCount = trimmedSource ? trimmedSource.split(/\s+/).filter(Boolean).length : 0;
  const canGenerate = !isGenerating && (title.trim().length >= 2 || trimmedSource.length >= 20);

  return (
    <div className="space-y-4">
      {/* EXAM GENERATOR CONFIGURATION CARD */}
      <section
        data-testid="dozenten-exam-generator-form"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4"
      >
        <div className="border-b border-slate-100 pb-2.5">
          <div className="text-[11px] font-bold tracking-wide text-[#C81E1E]">
            Prüfungs-Generator · Modelltest A4
          </div>
          <h2 className="text-sm font-extrabold text-[#0F1B33]">
            telc · Goethe · ÖSD komplett erstellen
          </h2>
        </div>

        {/* 1. Prüfungsinstitut */}
        <div>
          <label
            htmlFor="exam-institute-select"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            1. Prüfungsinstitut
          </label>
          <select
            id="exam-institute-select"
            data-testid="exam-institute-select"
            value={institute}
            onChange={(e) => onChangeInstitute(e.target.value as ExamInstitute)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F1B33] focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          >
            {EXAM_INSTITUTES.map((inst) => (
              <option key={inst} value={inst}>
                {inst}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Niveau */}
        <div>
          <label
            htmlFor="exam-level-select"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            2. Niveau (GER A1–C2)
          </label>
          <select
            id="exam-level-select"
            data-testid="exam-level-select"
            value={level}
            onChange={(e) => onChangeLevel(e.target.value as DozentenLevel)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F1B33] focus:border-[#0F1B33] focus:bg-white focus:outline-none"
          >
            {DOZENTEN_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                Niveau {lvl}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Prüfungstitel / Thema + Zufallsthema */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="exam-title-input"
              className="block text-xs font-bold text-slate-700"
            >
              3. Prüfungstitel / Thema
            </label>
            <button
              type="button"
              data-testid="exam-random-topic-btn"
              onClick={() => onChangeTitle(pickRandomExamTopic(title))}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-2 py-1 text-[11px] font-bold text-[#0F1B33] transition-colors hover:border-[#0F1B33] hover:bg-slate-100 whitespace-nowrap cursor-pointer"
            >
              <Dices className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>Zufallsthema vorschlagen</span>
            </button>
          </div>
          <input
            id="exam-title-input"
            data-testid="exam-title-input"
            type="text"
            value={title}
            onChange={(e) => onChangeTitle(e.target.value)}
            placeholder="z. B. Arbeit & Beruf, Umwelt & Klima, Gesundheit..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#0F1B33] placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
          />
        </div>

        {/* 4. Eigener Ausgangstext / Prüfungsstoff (optional) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="exam-source-text-input"
              className="block text-xs font-bold text-slate-700"
            >
              4. Eigener Ausgangstext / Prüfungsstoff (optional)
            </label>
            {trimmedSource.length > 0 && (
              <button
                type="button"
                data-testid="exam-source-text-clear-btn"
                onClick={() => onChangeSourceText('')}
                className="text-[11px] font-bold text-slate-500 hover:text-[#C81E1E] cursor-pointer"
              >
                Leeren
              </button>
            )}
          </div>
          <textarea
            id="exam-source-text-input"
            data-testid="exam-source-text-input"
            rows={5}
            maxLength={8000}
            value={sourceText}
            onChange={(e) => onChangeSourceText(e.target.value)}
            placeholder="Füge hier deinen eigenen Text, Artikel oder Dialog ein – oder lasse das Feld leer, damit die KI alles neu erstellt."
            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs leading-relaxed text-[#0F1B33] placeholder:text-slate-400 focus:border-[#0F1B33] focus:outline-none"
          />
          {trimmedSource.length > 0 && (
            <p
              data-testid="exam-source-text-active-hint"
              className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800"
            >
              Eigene Vorlage aktiv ({sourceWordCount} Wörter): Wird direkt für Leseverstehen,
              Sprachbausteine und Prüfungsfragen verwendet.
            </p>
          )}
        </div>

        {/* Official Blueprint Summary */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[11px] text-slate-700 space-y-1">
          <div className="font-extrabold text-[#0F1B33]">{spec.examFullName}</div>
          <div className="tabular-nums text-slate-600">
            Gesamtzeit ca. {spec.totalMinutes} Min. · {spec.totalPoints} Pkt. (ab{' '}
            {spec.passingPoints} Pkt.)
          </div>
          <div className="text-slate-500">
            Lesen (T1–3) · {spec.sprachbausteineTitle} (T1–2) · Hören + Transkript · Schreiben ·
            Sprechen
          </div>
        </div>

        {/* Primary CTA */}
        <button
          type="button"
          data-testid="exam-generate-btn"
          disabled={!canGenerate}
          onClick={onGenerate}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#A81818] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>
                {generationProgress
                  ? `Schritt ${generationProgress.currentStep}/3 wird erstellt...`
                  : 'Komplette Prüfung wird erstellt...'}
              </span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Komplette Prüfung generieren</span>
            </>
          )}
        </button>

        {isGenerating && (
          <div
            data-testid="exam-sidebar-progress"
            className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-[#0F1B33]">
              <span className="truncate">
                {generationProgress?.label || 'Schritt 1/3: Teil 1 – Leseverstehen wird generiert...'}
              </span>
              <span className="shrink-0 tabular-nums text-[#C81E1E]">
                {generationProgress?.percent ?? 18}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#C81E1E] transition-all duration-500"
                style={{ width: `${generationProgress?.percent ?? 18}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-1 text-[10px] font-bold">
              {(
                [
                  { step: 1, title: '1. Lesen' },
                  { step: 2, title: '2. Sprache & Hören' },
                  { step: 3, title: '3. Schreiben & Sprechen' },
                ] as const
              ).map((item) => {
                const done = generationProgress?.completedSteps.includes(item.step);
                const active = generationProgress?.currentStep === item.step;
                return (
                  <div
                    key={item.step}
                    className={`rounded px-1.5 py-1 text-center truncate ${
                      done
                        ? 'bg-emerald-100 text-emerald-800'
                        : active
                          ? 'bg-[#0F1B33] text-white'
                          : 'bg-white text-slate-500 border border-slate-200'
                    }`}
                  >
                    {done ? `✓ ${item.title}` : item.title}
                  </div>
                );
              })}
            </div>
            {generationProgress?.sublabel && (
              <p className="text-[11px] text-slate-600 leading-snug">
                {generationProgress.sublabel}
              </p>
            )}
            {generationProgress?.retryNote && (
              <p className="rounded bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800">
                {generationProgress.retryNote}
              </p>
            )}
          </div>
        )}
      </section>

      {/* SAVED EXAMS (LOCALSTORAGE + JSON-BACKUP) */}
      <section
        data-testid="dozenten-sidebar-saved-exams"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <FolderOpen className="h-4 w-4 shrink-0 text-[#0F1B33]" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0F1B33]">
                Gespeicherte Prüfungen ({savedExams.length})
              </h3>
              <p className="text-[11px] text-slate-500">
                Auto-Save (LocalStorage) &amp; JSON-Backup
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            data-testid="exam-backup-export-btn"
            disabled={savedExams.length === 0}
            onClick={onExportBackup}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#0F1B33]" aria-hidden="true" />
            <span>JSON-Backup</span>
          </button>

          <button
            type="button"
            data-testid="exam-backup-import-btn"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 transition-colors hover:border-[#0F1B33] hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
            <span>JSON laden</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportBackup(file);
              e.target.value = '';
            }}
          />
        </div>

        {backupStatusMessage && (
          <div className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800">
            {backupStatusMessage}
          </div>
        )}

        {savedExams.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-3 py-4 text-center text-xs text-slate-500">
            Noch keine Prüfungen gespeichert. Jede generierte Prüfung wird hier automatisch
            abgelegt.
          </p>
        ) : (
          <div className="max-h-[260px] divide-y divide-slate-100 overflow-y-auto pr-0.5">
            {savedExams.slice(0, 20).map((item) => {
              const isActive = item.id === activeExamId;
              return (
                <div
                  key={item.id}
                  className={`flex items-start justify-between gap-2 py-2 px-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onLoadExam(item)}
                    className="min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 tabular-nums">
                      <span className="text-[#0F1B33]">
                        {item.institute} · {item.level}
                      </span>
                      <span>·</span>
                      <span>
                        {new Date(item.updatedAt || item.createdAt).toLocaleDateString('de-DE')}
                      </span>
                    </div>
                    <div className="truncate text-xs font-bold text-[#0F1B33]">{item.topic}</div>
                  </button>

                  <div className="flex shrink-0 items-center gap-0.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onPrintExam(item, 'student')}
                      title="Schüler-Prüfungsheft drucken"
                      aria-label={`${item.topic} Schülerheft drucken`}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-[#0F1B33] cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPrintExam(item, 'teacher')}
                      title="Dozenten- & Prüferheft drucken"
                      aria-label={`${item.topic} Dozentenheft drucken`}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-[#C81E1E] cursor-pointer"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteExam(item.id)}
                      title="Prüfung löschen"
                      aria-label={`${item.topic} löschen`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

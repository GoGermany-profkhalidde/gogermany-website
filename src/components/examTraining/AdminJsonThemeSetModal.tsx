import {
  AlertCircle,
  CheckCircle2,
  FileJson,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import type {
  UnifiedExamLevel,
  UnifiedExamProvider,
  UnifiedExamThemeSet,
} from '../../types/unifiedExamTraining';
import {
  deleteCustomUnifiedExamSet,
  getUnifiedExamJsonTemplate,
  loadCustomUnifiedExamSets,
  saveCustomUnifiedExamSet,
  validateUnifiedExamSetJson,
} from '../../utils/unifiedExamCustomStorage';
import {
  getProviderBadgeLabel,
  UNIFIED_EXAM_LEVELS,
  UNIFIED_EXAM_PROVIDERS,
} from '../../utils/unifiedExamTrainingLogic';

interface AdminJsonThemeSetModalProps {
  isOpen: boolean;
  defaultProvider?: UnifiedExamProvider;
  defaultLevel?: UnifiedExamLevel;
  onClose: () => void;
  onSetsChanged?: (sets: UnifiedExamThemeSet[]) => void;
}

export function AdminJsonThemeSetModal({
  isOpen,
  defaultProvider = 'telc',
  defaultLevel = 'B2',
  onClose,
  onSetsChanged,
}: AdminJsonThemeSetModalProps) {
  const [provider, setProvider] = useState<UnifiedExamProvider>(defaultProvider);
  const [level, setLevel] = useState<UnifiedExamLevel>(defaultLevel);
  const [jsonText, setJsonText] = useState<string>(() =>
    getUnifiedExamJsonTemplate(defaultProvider, defaultLevel)
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [savedSets, setSavedSets] = useState<UnifiedExamThemeSet[]>(() =>
    loadCustomUnifiedExamSets()
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleLoadTemplate = (
    nextProvider: UnifiedExamProvider = provider,
    nextLevel: UnifiedExamLevel = level
  ) => {
    setJsonText(getUnifiedExamJsonTemplate(nextProvider, nextLevel));
    setErrors([]);
    setSuccessMsg(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      setJsonText(content);
      setErrors([]);
      setSuccessMsg(`Datei „${file.name}“ geladen. Prüfe das JSON und klicke auf Speichern.`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSave = () => {
    setSuccessMsg(null);
    const result = validateUnifiedExamSetJson(jsonText);
    if (!result.valid || !result.parsed) {
      setErrors(result.errors);
      return;
    }
    const updated = saveCustomUnifiedExamSet(result.parsed);
    setSavedSets(updated);
    setErrors([]);
    setSuccessMsg(
      `Themen-Set „${result.parsed.title}“ (${getProviderBadgeLabel(
        result.parsed.provider,
        result.parsed.level
      )}) wurde erfolgreich gespeichert und steht sofort im Übungsset-Menü bereit.`
    );
    onSetsChanged?.(updated);
  };

  const handleDelete = (id: string) => {
    const updated = deleteCustomUnifiedExamSet(id);
    setSavedSets(updated);
    onSetsChanged?.(updated);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Neues Prüfungsthemen-Set per JSON hinzufügen"
      data-testid="admin-json-theme-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white text-[#162647] shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 bg-[#F8FAFC]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#162647] text-[#FBBF24] shrink-0">
              <FileJson className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#162647] truncate">
                Admin · Neues Themen-Set per JSON hinzufügen
              </h2>
              <p className="text-xs text-slate-500">
                Einheitliches Schema für TELC, Goethe &amp; ÖSD (A1–B2) · erscheint sofort im Übungsset-Dropdown
              </p>
            </div>
          </div>
          <button
            type="button"
            data-testid="admin-json-modal-close"
            onClick={onClose}
            aria-label="Dialog schließen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Template Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                Vorlage:
              </span>
              <select
                aria-label="Prüfungsanbieter für Vorlage"
                value={provider}
                onChange={(e) => {
                  const nextP = e.target.value as UnifiedExamProvider;
                  setProvider(nextP);
                  handleLoadTemplate(nextP, level);
                }}
                className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#162647]"
              >
                {UNIFIED_EXAM_PROVIDERS.map((p) => (
                  <option key={p} value={p}>
                    {p === 'telc' ? 'TELC' : p === 'goethe' ? 'Goethe-Institut' : 'ÖSD'}
                  </option>
                ))}
              </select>

              <select
                aria-label="Niveau für Vorlage"
                value={level}
                onChange={(e) => {
                  const nextL = e.target.value as UnifiedExamLevel;
                  setLevel(nextL);
                  handleLoadTemplate(provider, nextL);
                }}
                className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#162647]"
              >
                {UNIFIED_EXAM_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Niveau {lvl}
                  </option>
                ))}
              </select>

              <button
                type="button"
                data-testid="admin-json-load-template-btn"
                onClick={() => handleLoadTemplate(provider, level)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-3 text-xs font-bold text-[#162647] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                <span>Vorlage laden</span>
              </button>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#162647] hover:bg-[#1E3561] px-3 text-xs font-bold text-white cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>.json Datei laden</span>
              </button>
            </div>
          </div>

          {/* Feedback messages */}
          {errors.length > 0 && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900 space-y-1"
            >
              <div className="flex items-center gap-1.5 font-extrabold">
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                <span>Bitte korrigiere folgende JSON-Felder:</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              data-testid="admin-json-success-banner"
              className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* JSON Editor */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-unified-json-input"
              className="block text-xs font-extrabold uppercase tracking-wide text-slate-500"
            >
              Themen-Set JSON (Lesen, optional Sprachbausteine, Hören, Schreiben, Sprechen)
            </label>
            <textarea
              id="admin-unified-json-input"
              data-testid="admin-json-textarea"
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              rows={13}
              spellCheck={false}
              className="w-full rounded-xl border border-slate-300 bg-[#0F172A] text-slate-100 font-mono text-xs leading-relaxed p-3.5 focus:outline-none focus:ring-2 focus:ring-[#162647]"
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Schließen
            </button>
            <button
              type="button"
              data-testid="admin-json-save-btn"
              onClick={handleSave}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 text-xs font-extrabold text-white shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Themen-Set speichern</span>
            </button>
          </div>

          {/* Saved Custom Admin Sets */}
          <div className="border-t border-slate-200 pt-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                Gespeicherte Admin-Themensets ({savedSets.length})
              </h3>
            </div>
            {savedSets.length === 0 ? (
              <p className="text-xs text-slate-500">
                Noch keine eigenen JSON-Themensets gespeichert. Alle 15 Standard-Sets pro Anbieter &amp; Niveau sind bereits aktiv.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {savedSets.map((set) => (
                  <div
                    key={set.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex rounded bg-[#162647] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                          {getProviderBadgeLabel(set.provider, set.level)}
                        </span>
                        <span className="text-xs font-bold text-[#162647] truncate">
                          {set.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {set.domainLabelDe} · {set.lesen.questions.length} Leseaufgaben · {set.hoeren.questions.length} Höraufgaben
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(set.id)}
                      aria-label={`Set ${set.title} löschen`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

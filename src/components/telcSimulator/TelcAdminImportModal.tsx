import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Download,
  FileText,
  Save,
  Upload,
  X,
} from 'lucide-react';
import { TELC_B1_MODEL_TEST_1, TELC_B2_MODEL_TEST_1 } from '../../data/telcSimulator';
import { TelcSimExamSet, TelcSimLevel } from '../../types/telcSimulator';
import { validateTelcSimExamJson } from '../../utils/telcSimulatorEngine';

interface TelcAdminImportModalProps {
  isOpen: boolean;
  editingExam?: TelcSimExamSet | null;
  onClose: () => void;
  onSave: (exam: TelcSimExamSet, isNew: boolean) => Promise<void>;
}

function createTemplateForLevel(level: TelcSimLevel): TelcSimExamSet {
  const base = structuredClone(level === 'B1' ? TELC_B1_MODEL_TEST_1 : TELC_B2_MODEL_TEST_1);
  return {
    ...base,
    id: `telc-custom-${level.toLowerCase()}-${Date.now()}`,
    title: `telc Deutsch ${level} – Eigener Modelltest`,
    subtitle: `Benutzerdefinierter telc-${level}-Prüfungssatz`,
    isBuiltIn: false,
    createdAt: new Date().toISOString(),
  };
}

export const TelcAdminImportModal: React.FC<TelcAdminImportModalProps> = ({
  isOpen,
  editingExam,
  onClose,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<'form' | 'json'>('form');
  const [draft, setDraft] = useState<TelcSimExamSet>(() =>
    editingExam ? structuredClone(editingExam) : createTemplateForLevel('B2')
  );
  const [jsonText, setJsonText] = useState<string>('');
  const [formSection, setFormSection] = useState<'meta' | 'lv1' | 'lv2' | 'lv3' | 'sb1' | 'sb2' | 'sa'>('meta');
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const initial = editingExam ? structuredClone(editingExam) : createTemplateForLevel('B2');
    setDraft(initial);
    setJsonText(JSON.stringify(initial, null, 2));
    setErrors([]);
    setFormSection('meta');
  }, [isOpen, editingExam]);

  if (!isOpen) return null;

  const isEditing = Boolean(editingExam && !editingExam.isBuiltIn);

  const handleSwitchLevel = (newLevel: TelcSimLevel) => {
    if (draft.level === newLevel) return;
    const nextTemplate = createTemplateForLevel(newLevel);
    nextTemplate.title = draft.title.replace(/\bB[12]\b/, newLevel);
    nextTemplate.subtitle = draft.subtitle;
    setDraft(nextTemplate);
    setJsonText(JSON.stringify(nextTemplate, null, 2));
    setErrors([]);
  };

  const handleSwitchTab = (tab: 'form' | 'json') => {
    setErrors([]);
    if (tab === 'json') {
      setJsonText(JSON.stringify(draft, null, 2));
      setActiveTab('json');
    } else {
      try {
        const parsed = JSON.parse(jsonText);
        const check = validateTelcSimExamJson(parsed);
        if (check.valid && check.exam) {
          setDraft(check.exam);
          setActiveTab('form');
        } else {
          setErrors(check.errors);
        }
      } catch {
        setErrors(['Ungültige JSON-Syntax. Bitte korrigieren Sie das JSON, bevor Sie zum Formular wechseln.']);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setJsonText(content);
      setErrors([]);
      try {
        const parsed = JSON.parse(content);
        const check = validateTelcSimExamJson(parsed);
        if (check.valid && check.exam) {
          setDraft(check.exam);
        } else {
          setErrors(check.errors);
        }
      } catch {
        setErrors(['Die hochgeladene Datei enthält kein gültiges JSON.']);
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadTemplate = (level: TelcSimLevel) => {
    const tpl = createTemplateForLevel(level);
    const blob = new Blob([JSON.stringify(tpl, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `telc-${level.toLowerCase()}-vorlage.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async () => {
    setErrors([]);
    let candidate: unknown = draft;
    if (activeTab === 'json') {
      try {
        candidate = JSON.parse(jsonText);
      } catch {
        setErrors(['Die JSON-Eingabe ist syntaktisch ungültig.']);
        return;
      }
    }

    const check = validateTelcSimExamJson(candidate);
    if (!check.valid || !check.exam) {
      setErrors(check.errors);
      return;
    }

    setSaving(true);
    try {
      await onSave(check.exam, !isEditing);
      onClose();
    } catch (err) {
      setErrors([err instanceof Error ? err.message : 'Speichern fehlgeschlagen.']);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      data-testid="telc-admin-modal"
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 bg-[#0B1426] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
              Admin-Verwaltung · telc Prüfungstraining
            </p>
            <h2 className="text-lg font-extrabold">
              {isEditing ? 'telc-Prüfungssatz bearbeiten' : 'Neuen telc-Test hinzufügen (B1 / B2)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="telc-admin-tab-form"
              onClick={() => handleSwitchTab('form')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-[#0B1426] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              Formular-Editor
            </button>
            <button
              type="button"
              data-testid="telc-admin-tab-json"
              onClick={() => handleSwitchTab('json')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                activeTab === 'json'
                  ? 'bg-[#0B1426] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Code2 className="w-4 h-4" />
              JSON-Import &amp; Export
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleDownloadTemplate('B1')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              B1-Vorlage (.json)
            </button>
            <button
              type="button"
              onClick={() => handleDownloadTemplate('B2')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              B2-Vorlage (.json)
            </button>
          </div>
        </div>

        {/* Validation Errors */}
        {errors.length > 0 && (
          <div className="mx-6 mt-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900 space-y-1">
            <p className="font-extrabold inline-flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-[#C81E1E]" />
              Bitte korrigieren Sie folgende Punkte:
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {activeTab === 'json' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs text-slate-700 space-y-0.5">
                  <p className="font-extrabold text-[#0B1426]">
                    Prüfungssatz als JSON einfügen oder Datei hochladen
                  </p>
                  <p>
                    Unterstützt vollständige telc-B1- (12 LV3-Situationen) und telc-B2-Sätze (10 LV3-Situationen) inklusive Lösungsbegründungen.
                  </p>
                </div>
                <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-slate-800 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  JSON-Datei wählen
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <textarea
                data-testid="telc-admin-json-textarea"
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                rows={18}
                spellCheck={false}
                className="w-full rounded-xl border border-slate-300 bg-slate-950 p-4 font-mono text-xs text-emerald-200 focus:border-amber-400 focus:outline-none"
              />
            </div>
          ) : (
            <div className="space-y-5">
              {/* Sub-section pills */}
              <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
                {[
                  { id: 'meta', label: '1. Basisdaten' },
                  { id: 'lv1', label: '2. LV Teil 1 (5 Texte / A–J)' },
                  { id: 'lv2', label: '3. LV Teil 2 (Sachtext / 5 MC)' },
                  { id: 'lv3', label: `4. LV Teil 3 (${draft.lv3.situations.length} Sit. / A–J)` },
                  { id: 'sb1', label: '5. SB Teil 1 (10 Lücken)' },
                  { id: 'sb2', label: '6. SB Teil 2 (Wortkasten A–O)' },
                  { id: 'sa', label: '7. Schriftlicher Ausdruck' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormSection(tab.id as typeof formSection)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                      formSection === tab.id
                        ? 'bg-[#C81E1E] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {formSection === 'meta' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Titel des Modelltests *
                    </label>
                    <input
                      type="text"
                      data-testid="telc-admin-title-input"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0B1426]"
                      placeholder="z. B. telc Deutsch B2 – Modelltest 2 (Beruf & Gesellschaft)"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Sprachniveau *
                    </label>
                    <div className="flex gap-2">
                      {(['B1', 'B2'] as TelcSimLevel[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => handleSwitchLevel(lvl)}
                          className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-extrabold transition cursor-pointer ${
                            draft.level === lvl
                              ? 'border-[#0B1426] bg-[#0B1426] text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          telc Deutsch {lvl} ({lvl === 'B1' ? '110 Pkt.' : '105 Pkt.'})
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Prüfungsdauer (Minuten für LV + SB)
                    </label>
                    <input
                      type="number"
                      min={15}
                      max={180}
                      value={draft.durationMinutes}
                      onChange={(e) =>
                        setDraft({ ...draft, durationMinutes: Number(e.target.value) || 90 })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#0B1426]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Kurzbeschreibung / Untertitel
                    </label>
                    <input
                      type="text"
                      value={draft.subtitle ?? ''}
                      onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1426]"
                    />
                  </div>

                  <div className="sm:col-span-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Die Vorlage ist bereits vollständig mit allen prüfungsrelevanten Abschnitten vorbefüllt. Sie können einzelne Texte, Überschriften, Fragen oder Lösungen direkt anpassen oder den kompletten Satz im Tab „JSON-Import“ einfügen.
                    </span>
                  </div>
                </div>
              )}

              {formSection === 'lv1' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-sm font-extrabold text-[#0B1426]">Überschriften (A–J)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {draft.lv1.headings.map((h, idx) => (
                        <div key={h.letter} className="flex items-center gap-2">
                          <span className="w-7 h-8 shrink-0 inline-flex items-center justify-center rounded-lg bg-[#0B1426] text-xs font-extrabold text-white">
                            {h.letter}
                          </span>
                          <input
                            type="text"
                            value={h.text}
                            onChange={(e) => {
                              const headings = [...draft.lv1.headings];
                              headings[idx] = { ...h, text: e.target.value };
                              setDraft({ ...draft, lv1: { ...draft.lv1, headings } });
                            }}
                            className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-[#0B1426]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-extrabold text-[#0B1426]">Kurztexte (1–5) &amp; Lösungen</h4>
                    {draft.lv1.texts.map((t, idx) => (
                      <div key={t.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#0B1426]">Text {t.id}</span>
                          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                            Lösung:
                            <select
                              value={t.correctHeading}
                              onChange={(e) => {
                                const texts = [...draft.lv1.texts];
                                texts[idx] = { ...t, correctHeading: e.target.value };
                                setDraft({ ...draft, lv1: { ...draft.lv1, texts } });
                              }}
                              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-extrabold"
                            >
                              {draft.lv1.headings.map((h) => (
                                <option key={h.letter} value={h.letter}>
                                  {h.letter}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <textarea
                          rows={3}
                          value={t.text}
                          onChange={(e) => {
                            const texts = [...draft.lv1.texts];
                            texts[idx] = { ...t, text: e.target.value };
                            setDraft({ ...draft, lv1: { ...draft.lv1, texts } });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-[#0B1426]"
                        />
                        <input
                          type="text"
                          value={t.explanation}
                          onChange={(e) => {
                            const texts = [...draft.lv1.texts];
                            texts[idx] = { ...t, explanation: e.target.value };
                            setDraft({ ...draft, lv1: { ...draft.lv1, texts } });
                          }}
                          placeholder="Kurze Begründung der Lösung"
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formSection === 'lv2' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">Sachtext-Titel</label>
                    <input
                      type="text"
                      value={draft.lv2.title}
                      onChange={(e) =>
                        setDraft({ ...draft, lv2: { ...draft.lv2, title: e.target.value } })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#0B1426]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Absätze (durch eine Leerzeile getrennt)
                    </label>
                    <textarea
                      rows={6}
                      value={draft.lv2.paragraphs.join('\n\n')}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          lv2: {
                            ...draft.lv2,
                            paragraphs: e.target.value
                              .split(/\n\s*\n/)
                              .map((p) => p.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 p-3 text-xs text-[#0B1426]"
                    />
                  </div>
                  {draft.lv2.questions.map((q, idx) => (
                    <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#0B1426]">
                          Aufgabe {q.numberLabel}
                        </span>
                        <select
                          value={q.correctOption}
                          onChange={(e) => {
                            const questions = [...draft.lv2.questions];
                            questions[idx] = {
                              ...q,
                              correctOption: e.target.value as 'a' | 'b' | 'c',
                            };
                            setDraft({ ...draft, lv2: { ...draft.lv2, questions } });
                          }}
                          className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-extrabold"
                        >
                          <option value="a">Lösung: a</option>
                          <option value="b">Lösung: b</option>
                          <option value="c">Lösung: c</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={q.question}
                        onChange={(e) => {
                          const questions = [...draft.lv2.questions];
                          questions[idx] = { ...q, question: e.target.value };
                          setDraft({ ...draft, lv2: { ...draft.lv2, questions } });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                      />
                      {(['a', 'b', 'c'] as const).map((opt) => (
                        <input
                          key={opt}
                          type="text"
                          value={q.options[opt]}
                          onChange={(e) => {
                            const questions = [...draft.lv2.questions];
                            questions[idx] = {
                              ...q,
                              options: { ...q.options, [opt]: e.target.value },
                            };
                            setDraft({ ...draft, lv2: { ...draft.lv2, questions } });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs"
                          placeholder={`Option ${opt})`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {formSection === 'lv3' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">
                    Bearbeiten Sie Anzeigen (A–J) und die {draft.lv3.situations.length} Situationen (Lösung A–J oder X).
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {draft.lv3.ads.map((ad, idx) => (
                      <div key={ad.letter} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                        <span className="text-xs font-extrabold text-[#C81E1E]">Anzeige {ad.letter}</span>
                        <input
                          type="text"
                          value={ad.title}
                          onChange={(e) => {
                            const ads = [...draft.lv3.ads];
                            ads[idx] = { ...ad, title: e.target.value };
                            setDraft({ ...draft, lv3: { ...draft.lv3, ads } });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold"
                        />
                        <textarea
                          rows={2}
                          value={ad.content}
                          onChange={(e) => {
                            const ads = [...draft.lv3.ads];
                            ads[idx] = { ...ad, content: e.target.value };
                            setDraft({ ...draft, lv3: { ...draft.lv3, ads } });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {draft.lv3.situations.map((sit, idx) => (
                      <div key={sit.id} className="flex flex-col sm:flex-row gap-2 rounded-xl border border-slate-200 bg-white p-3">
                        <span className="text-xs font-extrabold text-[#0B1426] sm:w-20 shrink-0">
                          Sit. {sit.numberLabel}
                        </span>
                        <input
                          type="text"
                          value={sit.situation}
                          onChange={(e) => {
                            const situations = [...draft.lv3.situations];
                            situations[idx] = { ...sit, situation: e.target.value };
                            setDraft({ ...draft, lv3: { ...draft.lv3, situations } });
                          }}
                          className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs"
                        />
                        <select
                          value={sit.correctAd}
                          onChange={(e) => {
                            const situations = [...draft.lv3.situations];
                            situations[idx] = { ...sit, correctAd: e.target.value };
                            setDraft({ ...draft, lv3: { ...draft.lv3, situations } });
                          }}
                          className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs font-extrabold"
                        >
                          {[...draft.lv3.ads.map((a) => a.letter), 'X'].map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formSection === 'sb1' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Lückentext (Platzhalter &#123;&#123;1&#125;&#125; bis &#123;&#123;10&#125;&#125;)
                    </label>
                    <textarea
                      rows={6}
                      value={draft.sb1.textTemplate}
                      onChange={(e) =>
                        setDraft({ ...draft, sb1: { ...draft.sb1, textTemplate: e.target.value } })
                      }
                      className="w-full rounded-lg border border-slate-300 p-3 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {draft.sb1.gaps.map((g, idx) => (
                      <div key={g.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#0B1426]">
                            Lücke {g.numberLabel} (&#123;&#123;{g.id}&#125;&#125;)
                          </span>
                          <select
                            value={g.correctOption}
                            onChange={(e) => {
                              const gaps = [...draft.sb1.gaps];
                              gaps[idx] = { ...g, correctOption: e.target.value as 'a' | 'b' | 'c' };
                              setDraft({ ...draft, sb1: { ...draft.sb1, gaps } });
                            }}
                            className="rounded-lg border border-slate-300 bg-white px-2 py-0.5 text-xs font-extrabold"
                          >
                            <option value="a">a</option>
                            <option value="b">b</option>
                            <option value="c">c</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {(['a', 'b', 'c'] as const).map((opt) => (
                            <input
                              key={opt}
                              type="text"
                              value={g.options[opt]}
                              onChange={(e) => {
                                const gaps = [...draft.sb1.gaps];
                                gaps[idx] = { ...g, options: { ...g.options, [opt]: e.target.value } };
                                setDraft({ ...draft, sb1: { ...draft.sb1, gaps } });
                              }}
                              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formSection === 'sb2' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-[#0B1426]">
                      Lückentext (Platzhalter &#123;&#123;1&#125;&#125; bis &#123;&#123;10&#125;&#125;)
                    </label>
                    <textarea
                      rows={6}
                      value={draft.sb2.textTemplate}
                      onChange={(e) =>
                        setDraft({ ...draft, sb2: { ...draft.sb2, textTemplate: e.target.value } })
                      }
                      className="w-full rounded-lg border border-slate-300 p-3 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {draft.sb2.wordBank.map((w, idx) => (
                      <div key={w.letter} className="flex items-center gap-1">
                        <span className="text-xs font-extrabold text-[#C81E1E] w-4">{w.letter}</span>
                        <input
                          type="text"
                          value={w.word}
                          onChange={(e) => {
                            const wordBank = [...draft.sb2.wordBank];
                            wordBank[idx] = { ...w, word: e.target.value };
                            setDraft({ ...draft, sb2: { ...draft.sb2, wordBank } });
                          }}
                          className="w-full rounded-lg border border-slate-300 px-2 py-1 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formSection === 'sa' && (
                <div className="space-y-4">
                  {draft.sa.topics.map((topic, idx) => (
                    <div key={topic.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                      <p className="text-xs font-extrabold uppercase text-[#C81E1E]">
                        Wahlthema {topic.id}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={topic.category}
                          onChange={(e) => {
                            const topics = [...draft.sa.topics] as [typeof topic, typeof topic];
                            topics[idx] = { ...topic, category: e.target.value };
                            setDraft({ ...draft, sa: { ...draft.sa, topics } });
                          }}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                          placeholder="Kategorie (z. B. Beschwerde)"
                        />
                        <input
                          type="text"
                          value={topic.title}
                          onChange={(e) => {
                            const topics = [...draft.sa.topics] as [typeof topic, typeof topic];
                            topics[idx] = { ...topic, title: e.target.value };
                            setDraft({ ...draft, sa: { ...draft.sa, topics } });
                          }}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                          placeholder="Titel"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={topic.situation}
                        onChange={(e) => {
                          const topics = [...draft.sa.topics] as [typeof topic, typeof topic];
                          topics[idx] = { ...topic, situation: e.target.value };
                          setDraft({ ...draft, sa: { ...draft.sa, topics } });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Abbrechen
          </button>
          <button
            type="button"
            data-testid="telc-admin-save-btn"
            disabled={saving}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2 text-sm font-extrabold text-white hover:bg-red-700 disabled:opacity-50 transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Wird gespeichert …' : 'telc-Prüfungssatz speichern'}
          </button>
        </div>
      </div>
    </div>
  );
};

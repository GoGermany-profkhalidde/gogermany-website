import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Headphones,
  Plus,
  Printer,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import type { StudioWorksheetExercise } from '../../types/worksheetPrint';
import { convertCustomLessonToWorksheet } from '../../utils/worksheetPrintEngine';
import { WorksheetPrintPreviewModal } from './WorksheetPrintPreviewModal';
import {
  deleteAdminAudio,
  deleteAdminLesson,
  fetchAdminAudioFiles,
  fetchAdminLessons,
  saveAdminLesson,
  uploadAdminAudio,
} from '../../utils/apiClient';
import { updateFirestoreStudentByDozent } from '../../utils/firebaseUserService';
import { formatAdminFirestoreError } from '../../utils/adminStudentUpdateLogic';
import type { StudentRecord } from '../../types/account';
import type {
  CustomLessonRecord,
  ExamProvider,
  PrepLevel,
  SkillDomain,
  StudentAssignment,
  UploadedAudioMeta,
} from '../../types/exam';

const MODULES: { id: SkillDomain | 'simulation'; label: string }[] = [
  { id: 'lesen', label: 'Lesen' },
  { id: 'hoeren', label: 'Hören' },
  { id: 'schreiben', label: 'Schreiben' },
  { id: 'sprechen', label: 'Sprechen' },
  { id: 'grammatik', label: 'Grammatik' },
  { id: 'wortschatz', label: 'Wortschatz' },
  { id: 'sprachbausteine', label: 'Sprachbausteine' },
  { id: 'simulation', label: 'Prüfungssimulation' },
];

/* ============================================================================
 * 1. Admin Lessons CMS Tab (Create, Edit, Publish/Unpublish, Delete)
 * ============================================================================ */

export const AdminLessonsTab: React.FC<{ token: string }> = ({ token }) => {
  const [lessons, setLessons] = useState<CustomLessonRecord[]>([]);
  const [audioFiles, setAudioFiles] = useState<UploadedAudioMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const [editId, setEditId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [level, setLevel] = useState<PrepLevel>('B1');
  const [module, setModule] = useState<SkillDomain | 'simulation'>('lesen');
  const [providers, setProviders] = useState<ExamProvider[]>(['goethe', 'telc', 'oesd']);
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [bodyText, setBodyText] = useState('');
  const [arabicSupport, setArabicSupport] = useState('');
  const [audioId, setAudioId] = useState('');
  const [published, setPublished] = useState(true);
  const [qPrompt, setQPrompt] = useState('');
  const [qA, setQA] = useState('');
  const [qB, setQB] = useState('');
  const [qC, setQC] = useState('');
  const [qCorrect, setQCorrect] = useState<'a' | 'b' | 'c'>('a');
  const [qExplanation, setQExplanation] = useState('');
  const [questions, setQuestions] = useState<CustomLessonRecord['questions']>([]);
  const [printExercise, setPrintExercise] = useState<StudioWorksheetExercise | null>(null);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [lRes, aRes] = await Promise.all([
        fetchAdminLessons(token),
        fetchAdminAudioFiles(token),
      ]);
      setLessons(lRes.lessons);
      setAudioFiles(aRes.audioFiles);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, [token]);

  const resetForm = () => {
    setEditId(undefined);
    setTitle('');
    setSubtitle('');
    setLevel('B1');
    setModule('lesen');
    setProviders(['goethe', 'telc', 'oesd']);
    setDurationMinutes(20);
    setBodyText('');
    setArabicSupport('');
    setAudioId('');
    setPublished(true);
    setQuestions([]);
    setQPrompt('');
    setQA('');
    setQB('');
    setQC('');
    setQExplanation('');
  };

  const loadIntoForm = (l: CustomLessonRecord) => {
    setEditId(l.id);
    setTitle(l.title);
    setSubtitle(l.subtitle);
    setLevel(l.level);
    setModule(l.module);
    setProviders(l.providers);
    setDurationMinutes(l.durationMinutes);
    setBodyText(l.bodyText);
    setArabicSupport(l.arabicSupport ?? '');
    setAudioId(l.audioId ?? '');
    setPublished(l.published);
    setQuestions(l.questions);
    setMsg(null);
    setErr(null);
  };

  const toggleProvider = (p: ExamProvider) => {
    setProviders((prev) =>
      prev.includes(p) ? (prev.length > 1 ? prev.filter((x) => x !== p) : prev) : [...prev, p]
    );
  };

  const addQuestion = () => {
    if (!qPrompt.trim() || !qA.trim() || !qB.trim()) return;
    setQuestions((prev) => [
      ...prev,
      {
        number: prev.length + 1,
        prompt: qPrompt.trim(),
        options: [
          { key: 'a', text: qA.trim() },
          { key: 'b', text: qB.trim() },
          ...(qC.trim() ? [{ key: 'c' as const, text: qC.trim() }] : []),
        ],
        correct: qCorrect,
        explanation: qExplanation.trim(),
      },
    ]);
    setQPrompt('');
    setQA('');
    setQB('');
    setQC('');
    setQExplanation('');
  };

  const handleSave = async () => {
    setErr(null);
    setMsg(null);
    if (title.trim().length < 2) {
      setErr('Bitte geben Sie einen Titel ein.');
      return;
    }
    setSaving(true);
    try {
      await saveAdminLesson(token, {
        id: editId,
        level,
        providers,
        module,
        title: title.trim(),
        subtitle: subtitle.trim(),
        bodyText: bodyText.trim(),
        arabicSupport: arabicSupport.trim() || undefined,
        audioId: audioId || undefined,
        durationMinutes,
        published,
        questions,
      });
      setMsg(editId ? 'Lektion aktualisiert.' : 'Neue Lektion erstellt und gespeichert.');
      resetForm();
      await loadAll();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAdminLesson(token, id);
      if (editId === id) resetForm();
      await loadAll();
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Existing Custom Lessons */}
      <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            <BookOpen className="w-4 h-4 text-[#C81E1E]" />
            B1/B2 Lektionen ({lessons.length})
          </h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C81E1E] hover:underline"
          >
            <Plus className="w-3.5 h-3.5" />
            Neu
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500 py-8 text-center">Wird geladen...</p>
        ) : lessons.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Noch keine eigenen Lektionen angelegt. Erstellen Sie rechts Ihre erste B1/B2-Lektion.
          </p>
        ) : (
          <div className="space-y-2.5">
            {lessons.map((l) => (
              <div
                key={l.id}
                className={`p-3.5 rounded-xl border transition ${
                  editId === l.id
                    ? 'border-[#C81E1E] bg-[#C81E1E]/5'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => loadIntoForm(l)}
                    className="text-start flex-1 min-w-0"
                  >
                    <div className="text-xs font-bold text-[#C81E1E]">
                      {l.level} · {l.module.toUpperCase()} ·{' '}
                      {l.published ? 'Veröffentlicht' : 'Entwurf'}
                    </div>
                    <div className="font-bold text-sm text-slate-900 truncate mt-0.5">
                      {l.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {l.questions.length} Fragen · {l.durationMinutes} min
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrintExercise(convertCustomLessonToWorksheet(l))}
                    title="Als persönliches Arbeitsblatt drucken / PDF"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#C81E1E] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#AE1919] shrink-0 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(l.id)}
                    aria-label="Lektion löschen"
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Right: Editor */}
      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-bold text-slate-900 text-base">
            {editId ? 'Lektion bearbeiten' : 'Neue B1/B2-Lektion erstellen'}
          </h2>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded border-slate-300 text-[#C81E1E] focus:ring-[#162647]"
            />
            Für Schüler veröffentlichen
          </label>
        </div>

        {err && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
            {err}
          </div>
        )}
        {msg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-[#162647]">
            {msg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Niveau</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as PrepLevel)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="B1">B1</option>
              <option value="B2">B2</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Modul</label>
            <select
              value={module}
              onChange={(e) => setModule(e.target.value as SkillDomain | 'simulation')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dauer (Min.)</label>
            <input
              type="number"
              min={5}
              max={180}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value) || 20)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Prüfungsformate:</span>
          {(['goethe', 'telc', 'oesd'] as ExamProvider[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => toggleProvider(p)}
              className={`px-3 py-1 rounded-lg border text-xs font-semibold ${
                providers.includes(p)
                  ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Titel</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="z. B. B2 Lesen: Nachhaltigkeit am Arbeitsplatz"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Untertitel</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Kurze Beschreibung der Aufgabe"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {audioFiles.length > 0 && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Verknüpfte Hördatei (optional)
            </label>
            <select
              value={audioId}
              onChange={(e) => setAudioId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="">Keine Hördatei</option>
              {audioFiles.map((a) => (
                <option key={a.id} value={a.id}>
                  [{a.level}] {a.title} ({a.originalName})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Lektionstext / Aufgabenstellung (Deutsch)
          </label>
          <textarea
            rows={5}
            value={bodyText}
            onChange={(e) => setBodyText(e.target.value)}
            placeholder="Lesetext, Grammatikerklärung oder Arbeitsanweisung..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Arabische / Darija-Erklärung (optional)
          </label>
          <textarea
            rows={2}
            dir="rtl"
            value={arabicSupport}
            onChange={(e) => setArabicSupport(e.target.value)}
            placeholder="شرح مختصر بالعربية أو الدارجة..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        {/* Inline Question Builder */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="text-xs font-bold text-slate-800">
            Multiple-Choice-Fragen ({questions.length})
          </div>
          {questions.map((q) => (
            <div
              key={q.number}
              className="flex items-center justify-between gap-2 text-xs bg-white p-2.5 rounded-lg border border-slate-200"
            >
              <span className="truncate">
                <strong>{q.number}.</strong> {q.prompt} (Lösung: {q.correct.toUpperCase()})
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuestions((prev) =>
                    prev
                      .filter((x) => x.number !== q.number)
                      .map((x, idx) => ({ ...x, number: idx + 1 }))
                  )
                }
                className="text-rose-600 hover:underline shrink-0"
              >
                Entfernen
              </button>
            </div>
          ))}

          <input
            type="text"
            value={qPrompt}
            onChange={(e) => setQPrompt(e.target.value)}
            placeholder="Neue Frage eingeben..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={qA}
              onChange={(e) => setQA(e.target.value)}
              placeholder="Option A"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
            />
            <input
              type="text"
              value={qB}
              onChange={(e) => setQB(e.target.value)}
              placeholder="Option B"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
            />
            <input
              type="text"
              value={qC}
              onChange={(e) => setQC(e.target.value)}
              placeholder="Option C (optional)"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={qCorrect}
              onChange={(e) => setQCorrect(e.target.value as 'a' | 'b' | 'c')}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
            >
              <option value="a">Richtig: A</option>
              <option value="b">Richtig: B</option>
              <option value="c">Richtig: C</option>
            </select>
            <input
              type="text"
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              placeholder="Kurze Erklärung zur Lösung"
              className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
            />
            <button
              type="button"
              onClick={addQuestion}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap"
            >
              + Frage hinzufügen
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] disabled:opacity-60 whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Speichert...' : editId ? 'Lektion aktualisieren' : 'Lektion speichern'}
          </button>

          <button
            type="button"
            onClick={() => {
              const nowIso = new Date().toISOString();
              setPrintExercise(
                convertCustomLessonToWorksheet({
                  id: editId || `draft-${Date.now()}`,
                  level,
                  providers,
                  module,
                  title: title.trim() || 'GoGermany Arbeitsblatt',
                  subtitle: subtitle.trim(),
                  bodyText: bodyText.trim(),
                  arabicSupport: arabicSupport.trim() || undefined,
                  audioId: audioId || undefined,
                  durationMinutes,
                  published,
                  questions,
                  createdAt: nowIso,
                  updatedAt: nowIso,
                })
              );
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f172a] text-white text-xs sm:text-sm font-bold hover:bg-[#1e293b] whitespace-nowrap cursor-pointer"
          >
            <span>🖨️ Arbeitsblatt drucken / PDF (25 Übungen)</span>
          </button>
        </div>
      </section>

      {printExercise && (
        <WorksheetPrintPreviewModal
          exercise={printExercise}
          onClose={() => setPrintExercise(null)}
        />
      )}
    </div>
  );
};

/* ============================================================================
 * 2. Admin Audio Upload Tab (MP3, WAV, OGG, M4A, WebM <= 8 MB)
 * ============================================================================ */

export const AdminAudioTab: React.FC<{ token: string }> = ({ token }) => {
  const [files, setFiles] = useState<UploadedAudioMeta[]>([]);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<PrepLevel>('B1');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const loadAudio = async () => {
    try {
      const res = await fetchAdminAudioFiles(token);
      setFiles(res.audioFiles);
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  useEffect(() => {
    void loadAudio();
  }, [token]);

  const handleUpload = async () => {
    setErr(null);
    setMsg(null);
    if (!selectedFile) {
      setErr('Bitte wählen Sie zuerst eine Audiodatei (MP3, WAV, OGG, M4A oder WebM) aus.');
      return;
    }
    if (selectedFile.size > 8 * 1024 * 1024) {
      setErr('Die Datei ist größer als 8 MB.');
      return;
    }

    setUploading(true);
    try {
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const str = typeof reader.result === 'string' ? reader.result : '';
          resolve(str.includes(',') ? str.split(',')[1] : '');
        };
        reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
        reader.readAsDataURL(selectedFile);
      });

      await uploadAdminAudio(token, {
        title: title.trim() || selectedFile.name,
        originalName: selectedFile.name,
        level,
        mimeType: selectedFile.type || 'audio/mpeg',
        dataBase64,
      });

      setTitle('');
      setSelectedFile(null);
      setMsg('Hördatei erfolgreich hochgeladen.');
      await loadAudio();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAdminAudio(token, id);
      await loadAudio();
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900 flex items-center gap-2 text-base">
          <Upload className="w-4 h-4 text-[#C81E1E]" />
          Neue Hördatei hochladen
        </h2>
        <p className="text-xs text-slate-500">
          Zulässige Formate: MP3, WAV, OGG, M4A, WebM (max. 8 MB). Hochgeladene Dateien können
          direkt mit eigenen B1/B2-Lektionen verknüpft werden.
        </p>

        {err && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
            {err}
          </div>
        )}
        {msg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-[#162647]">
            {msg}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Titel der Hördatei</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="z. B. B1 Hören Teil 2 – Radiointerview"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Niveau</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as PrepLevel)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Audiodatei wählen</label>
          <input
            type="file"
            accept="audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/webm,.mp3,.wav,.ogg,.m4a,.webm"
            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
            className="w-full text-xs text-slate-600 file:me-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#162647] file:text-white file:font-semibold hover:file:bg-[#0F1B33]"
          />
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={handleUpload}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] disabled:opacity-60 whitespace-nowrap"
        >
          <Upload className="w-4 h-4" />
          {uploading ? 'Lädt hoch...' : 'Audiodatei speichern'}
        </button>
      </section>

      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900 flex items-center gap-2 text-base">
          <Headphones className="w-4 h-4 text-[#C81E1E]" />
          Hochgeladene Hördateien ({files.length})
        </h2>

        {files.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Noch keine eigenen Audiodateien hochgeladen.
          </p>
        ) : (
          <div className="space-y-3">
            {files.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#C81E1E]">
                      {a.level} · {Math.max(1, Math.round(a.sizeBytes / 1024))} KB · {a.originalName}
                    </div>
                    <div className="font-bold text-sm text-slate-900">{a.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(a.id)}
                    aria-label="Hördatei löschen"
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <audio controls src={a.url} className="w-full h-9" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

/* ============================================================================
 * 3. Student Assignments & B1/B2 Analytics Card (inside Student Detail)
 * ============================================================================ */

export const AdminStudentAssignmentsCard: React.FC<{
  token?: string | null;
  student: StudentRecord;
  onStudentUpdated: (updated: StudentRecord) => void;
}> = ({ student, onStudentUpdated }) => {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<PrepLevel>(
    student.targetLevel === 'B2' ? 'B2' : 'B1'
  );
  const [provider, setProvider] = useState<ExamProvider>(
    student.preferredProvider ?? 'telc'
  );
  const [module, setModule] = useState<SkillDomain | 'simulation'>('schreiben');
  const [instructions, setInstructions] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  const handleAssign = async () => {
    if (title.trim().length < 2) return;
    setSaving(true);
    setAssignError(null);
    try {
      const trimmedDueDate = dueDate.trim();
      const nextAssignment: StudentAssignment = {
        id: `asgn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        title: title.trim(),
        level,
        provider,
        module,
        instructions: instructions.trim(),
        ...(trimmedDueDate ? { dueDate: trimmedDueDate } : {}),
        status: 'open',
        assignedAt: new Date().toISOString(),
      };
      const nextAssignments = [nextAssignment, ...(student.assignments ?? [])].slice(0, 50);
      const updated = await updateFirestoreStudentByDozent(student.id, {
        assignments: nextAssignments,
      });
      if (updated) {
        onStudentUpdated(updated);
      }
      setTitle('');
      setInstructions('');
      setDueDate('');
    } catch (err) {
      setAssignError(
        formatAdminFirestoreError(err, 'Aufgabe konnte nicht in Firestore gespeichert werden.')
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (assignmentId: string) => {
    setAssignError(null);
    try {
      const nextAssignments = (student.assignments ?? []).filter((a) => a.id !== assignmentId);
      const updated = await updateFirestoreStudentByDozent(student.id, {
        assignments: nextAssignments,
      });
      if (updated) {
        onStudentUpdated(updated);
      }
    } catch (err) {
      setAssignError(
        formatAdminFirestoreError(err, 'Aufgabe konnte nicht entfernt werden.')
      );
    }
  };

  const sims = student.simulationHistory ?? [];
  const writings = student.writingEvaluations ?? [];
  const speakings = student.speakingEvaluations ?? [];
  const assignments = student.assignments ?? [];

  return (
    <div className="space-y-5 border-t border-slate-100 pt-5">
      {/* B1/B2 Performance Snapshot */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-[#162647]/[0.04] border border-[#162647]/20">
          <div className="text-lg font-bold text-[#162647]">{sims.length}</div>
          <div className="text-[11px] font-semibold text-slate-600">Simulationen</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-lg font-bold text-slate-900">{writings.length}</div>
          <div className="text-[11px] font-semibold text-slate-600">KI-Schreibchecks</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="text-lg font-bold text-slate-900">{speakings.length}</div>
          <div className="text-[11px] font-semibold text-slate-600">KI-Sprechchecks</div>
        </div>
      </div>

      {/* Assign Task Form */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <ClipboardList className="w-4 h-4 text-[#C81E1E]" />
          Aufgabe zuweisen (erscheint im Schüler-Dashboard)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as PrepLevel)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
          >
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as ExamProvider)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
          >
            <option value="goethe">Goethe</option>
            <option value="telc">telc</option>
            <option value="oesd">ÖSD</option>
          </select>
          <select
            value={module}
            onChange={(e) => setModule(e.target.value as SkillDomain | 'simulation')}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Aufgabentitel (z. B. B2 Beschwerdebrief)"
            className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
          />
        </div>

        <input
          type="text"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="Hinweis von Prof. Khalid (optional)..."
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
        />

        {assignError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-[#C81E1E]"
          >
            {assignError}
          </div>
        )}

        <button
          type="button"
          disabled={saving || title.trim().length < 2}
          onClick={handleAssign}
          className="px-4 py-2 rounded-lg bg-[#C81E1E] text-white text-xs font-semibold hover:bg-[#A81818] disabled:opacity-50 whitespace-nowrap"
        >
          Aufgabe zuweisen
        </button>

        {assignments.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-200">
            {assignments.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                    {a.status === 'completed' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C81E1E] shrink-0" />
                    )}
                    <span className="truncate">{a.title}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {a.provider.toUpperCase()} {a.level} · {a.module}
                    {a.dueDate ? ` · Frist: ${a.dueDate}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(a.id)}
                  className="text-slate-400 hover:text-rose-600 shrink-0"
                  aria-label="Aufgabe entfernen"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

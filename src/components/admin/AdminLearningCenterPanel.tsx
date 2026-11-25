import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import { auth } from '../../firebase';
import type { LearningCenterCmsTopic, LearningCenterLevel } from '../../types/learningCenter';
import {
  deleteLearningCenterCmsTopic,
  listAllLearningCenterCmsTopicsAdmin,
  upsertLearningCenterCmsTopic,
} from '../../utils/learningCenterFirestore';

const LEVELS: LearningCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const GROUP_PRESETS = ['Alle Lernenden', 'A1–A2 Anfänger', 'B1–B2 Beruf & Ausbildung', 'C1–C2 Studium & Akademie', 'Präsenzkurs Prof. Khalid'];

interface EditorFormState {
  id: string;
  isNew: boolean;
  level: LearningCenterLevel;
  categoryDe: string;
  categoryAr: string;
  titleDe: string;
  titleAr: string;
  difficulty: 'leicht' | 'mittel' | 'anspruchsvoll';
  summaryDe: string;
  summaryAr: string;
  grammarDe: string;
  grammarAr: string;
  grammarPattern: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  vocabLines: string;
  phrasesLines: string;
  readingDe: string;
  readingAr: string;
  writingPromptDe: string;
  writingModelDe: string;
  audioUrl: string;
  materialUrl: string;
  targetGroups: string[];
  published: boolean;
}

function createEmptyForm(level: LearningCenterLevel = 'B1'): EditorFormState {
  return {
    id: `cms-${level.toLowerCase()}-${Date.now()}`,
    isNew: true,
    level,
    categoryDe: 'Prof. Khalid Unterrichtsmaterial',
    categoryAr: 'مواد تعليمية خاصة من البروفيسور خالد',
    titleDe: '',
    titleAr: '',
    difficulty: 'mittel',
    summaryDe: '',
    summaryAr: '',
    grammarDe: '',
    grammarAr: '',
    grammarPattern: '',
    grammarRuleDe: '',
    grammarRuleAr: '',
    vocabLines: 'der Begriff | المصطلح | die Begriffe\ndie Übung | التمرين | die Übungen\ndie Lösung | الحل | die Lösungen\nder Satz | الجملة | die Sätze\nverstehen | يفهم\nanwenden | يطبّق',
    phrasesLines: 'Ich möchte dieses Thema klar erklären. | أود شرح هذا الموضوع بوضوح.\nEin wichtiges Beispiel aus dem Alltag ist … | من الأمثلة المهمة في الواقع…\nZusammenfassend lässt sich sagen, dass … | وخلاصة القول يمكن التأكيد على أن…',
    readingDe: '',
    readingAr: '',
    writingPromptDe: '',
    writingModelDe: '',
    audioUrl: '',
    materialUrl: '',
    targetGroups: ['Alle Lernenden'],
    published: true,
  };
}

function topicToForm(topic: LearningCenterCmsTopic): EditorFormState {
  let payload: Record<string, unknown> = {};
  try {
    payload = JSON.parse(topic.payloadJson || '{}') as Record<string, unknown>;
  } catch {
    payload = {};
  }
  const vocabArr = Array.isArray(payload.vocab) ? (payload.vocab as [string, string, string?][]) : [];
  const phrasesArr = Array.isArray(payload.phrases) ? (payload.phrases as [string, string][]) : [];

  return {
    id: topic.id,
    isNew: false,
    level: topic.level,
    categoryDe: topic.categoryDe,
    categoryAr: topic.categoryAr,
    titleDe: topic.titleDe,
    titleAr: topic.titleAr,
    difficulty: topic.difficulty,
    summaryDe: topic.summaryDe,
    summaryAr: topic.summaryAr,
    grammarDe: String(payload.grammarDe ?? ''),
    grammarAr: String(payload.grammarAr ?? ''),
    grammarPattern: String(payload.grammarPattern ?? ''),
    grammarRuleDe: String(payload.grammarRuleDe ?? ''),
    grammarRuleAr: String(payload.grammarRuleAr ?? ''),
    vocabLines: vocabArr.map((row) => row.filter(Boolean).join(' | ')).join('\n'),
    phrasesLines: phrasesArr.map((row) => row.join(' | ')).join('\n'),
    readingDe: String(payload.readingDe ?? ''),
    readingAr: String(payload.readingAr ?? ''),
    writingPromptDe: String(payload.writingPromptDe ?? ''),
    writingModelDe: String(payload.writingModelDe ?? ''),
    audioUrl: topic.audioUrl || '',
    materialUrl: topic.materialUrl || '',
    targetGroups: topic.targetGroups.length > 0 ? topic.targetGroups : ['Alle Lernenden'],
    published: topic.published,
  };
}

export function AdminLearningCenterPanel() {
  const [topics, setTopics] = useState<LearningCenterCmsTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [levelFilter, setLevelFilter] = useState<LearningCenterLevel | 'ALLE'>('ALLE');
  const [form, setForm] = useState<EditorFormState>(createEmptyForm('B1'));
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadTopics = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listAllLearningCenterCmsTopicsAdmin();
      setTopics(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'CMS-Themen konnten nicht geladen werden.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTopics();
  }, []);

  const handleSave = async () => {
    if (!form.titleDe.trim() || !form.titleAr.trim() || !form.summaryDe.trim()) {
      setError('Bitte Titel (Deutsch & Arabisch) sowie Kurzbeschreibung ausfüllen.');
      return;
    }
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const vocab = form.vocabLines
        .split('\n')
        .map((line) => line.split('|').map((s) => s.trim()))
        .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
        .map((parts) => (parts[2] ? [parts[0], parts[1], parts[2]] : [parts[0], parts[1]]));

      const phrases = form.phrasesLines
        .split('\n')
        .map((line) => line.split('|').map((s) => s.trim()))
        .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
        .map((parts) => [parts[0], parts[1]]);

      const payloadJson = JSON.stringify({
        grammarDe: form.grammarDe.trim(),
        grammarAr: form.grammarAr.trim(),
        grammarPattern: form.grammarPattern.trim(),
        grammarRuleDe: form.grammarRuleDe.trim(),
        grammarRuleAr: form.grammarRuleAr.trim(),
        vocab,
        phrases,
        readingDe: form.readingDe.trim() || undefined,
        readingAr: form.readingAr.trim() || undefined,
        writingPromptDe: form.writingPromptDe.trim() || undefined,
        writingModelDe: form.writingModelDe.trim() || undefined,
      });

      await upsertLearningCenterCmsTopic(
        {
          id: form.id,
          level: form.level,
          categoryDe: form.categoryDe,
          categoryAr: form.categoryAr,
          titleDe: form.titleDe,
          titleAr: form.titleAr,
          difficulty: form.difficulty,
          summaryDe: form.summaryDe,
          summaryAr: form.summaryAr || form.titleAr,
          audioUrl: form.audioUrl,
          materialUrl: form.materialUrl,
          targetGroups: form.targetGroups,
          published: form.published,
          payloadJson,
          createdByUid: auth.currentUser?.uid || 'admin',
        },
        form.isNew
      );

      setFeedback(
        form.isNew
          ? `Neues Thema „${form.titleDe}“ (${form.level}) wurde gespeichert und ist sofort verfügbar.`
          : `Änderungen an „${form.titleDe}“ wurden gespeichert.`
      );
      await loadTopics();
      setForm((prev) => ({ ...prev, isNew: false }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Speichern fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (topic: LearningCenterCmsTopic) => {
    setError(null);
    try {
      await upsertLearningCenterCmsTopic({ ...topic, published: !topic.published }, false);
      await loadTopics();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
  };

  const handleDelete = async (topicId: string) => {
    setError(null);
    try {
      await deleteLearningCenterCmsTopic(topicId);
      if (form.id === topicId) setForm(createEmptyForm());
      setFeedback('Thema wurde gelöscht.');
      await loadTopics();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen.');
    }
  };

  const filteredTopics =
    levelFilter === 'ALLE' ? topics : topics.filter((t) => t.level === levelFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
            Admin-Verwaltung · Deutsch-Lernzentrum A1–C2
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Eigene Themen, Lektionen, Übungen & Audioinhalte verwalten
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Alle hier veröffentlichten Themen erscheinen automatisch als vollständiges 15-teiliges Lernpaket in der Themenbibliothek A1–C2.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadTopics()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            Aktualisieren
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(createEmptyForm(levelFilter === 'ALLE' ? 'B1' : levelFilter));
              setFeedback(null);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Neues Thema
          </button>
        </div>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Left List */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap gap-1.5">
            {(['ALLE', ...LEVELS] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  levelFilter === lvl
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-10 text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : filteredTopics.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
              Noch keine eigenen CMS-Themen in diesem Filter. Erstelle rechts dein erstes Thema!
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTopics.map((topic) => (
                <div
                  key={topic.id}
                  className={`rounded-xl border p-3 transition ${
                    form.id === topic.id
                      ? 'border-slate-900 bg-slate-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setForm(topicToForm(topic));
                      setFeedback(null);
                      setError(null);
                    }}
                    className="w-full text-left"
                  >
                    <p className="text-xs font-semibold text-red-700">
                      {topic.level} · {topic.published ? 'Veröffentlicht' : 'Versteckt'}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">{topic.titleDe}</p>
                    <p className="text-xs text-slate-500">{topic.categoryDe}</p>
                  </button>
                  <div className="mt-2 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2">
                    <button
                      type="button"
                      onClick={() => void handleTogglePublished(topic)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      {topic.published ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          Verstecken
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          Veröffentlichen
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={`Thema ${topic.titleDe} löschen`}
                      onClick={() => void handleDelete(topic.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Editor */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-red-600" />
              <h3 className="text-base font-bold text-slate-900">
                {form.isNew ? 'Neues Themenpaket erstellen' : `Bearbeiten: ${form.titleDe}`}
              </h3>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="h-4 w-4 rounded border-slate-300"
              />
              Für Lernende veröffentlichen
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Niveau</label>
              <select
                value={form.level}
                onChange={(e) => setForm((p) => ({ ...p, level: e.target.value as LearningCenterLevel }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Schwierigkeit</label>
              <select
                value={form.difficulty}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    difficulty: e.target.value as 'leicht' | 'mittel' | 'anspruchsvoll',
                  }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="leicht">Leicht</option>
                <option value="mittel">Mittel</option>
                <option value="anspruchsvoll">Anspruchsvoll</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kategorie (DE)</label>
              <input
                type="text"
                value={form.categoryDe}
                onChange={(e) => setForm((p) => ({ ...p, categoryDe: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Titel (Deutsch)*</label>
              <input
                type="text"
                value={form.titleDe}
                onChange={(e) => setForm((p) => ({ ...p, titleDe: e.target.value }))}
                placeholder="z. B. Pflegegespräch im Krankenhaus"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Titel (Arabisch)*</label>
              <input
                type="text"
                dir="rtl"
                value={form.titleAr}
                onChange={(e) => setForm((p) => ({ ...p, titleAr: e.target.value }))}
                placeholder="مثلاً: حوار التمريض في المستشفى"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kurzbeschreibung (DE)*</label>
              <textarea
                rows={2}
                value={form.summaryDe}
                onChange={(e) => setForm((p) => ({ ...p, summaryDe: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kurzbeschreibung (AR)</label>
              <textarea
                rows={2}
                dir="rtl"
                value={form.summaryAr}
                onChange={(e) => setForm((p) => ({ ...p, summaryAr: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Wortschatz (eine Zeile pro Wort: Deutsch | Arabisch | Plural)
              </label>
              <textarea
                rows={5}
                value={form.vocabLines}
                onChange={(e) => setForm((p) => ({ ...p, vocabLines: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 p-2.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Redemittel (eine Zeile pro Satz: Deutsch | Arabisch)
              </label>
              <textarea
                rows={5}
                value={form.phrasesLines}
                onChange={(e) => setForm((p) => ({ ...p, phrasesLines: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 p-2.5 font-mono text-xs"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Audio-URL (optional MP3/Audio)</label>
              <input
                type="url"
                value={form.audioUrl}
                onChange={(e) => setForm((p) => ({ ...p, audioUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Zusatzmaterial / PDF-URL (optional)</label>
              <input
                type="url"
                value={form.materialUrl}
                onChange={(e) => setForm((p) => ({ ...p, materialUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-slate-700">Lernergruppen zuweisen</p>
            <div className="flex flex-wrap gap-2">
              {GROUP_PRESETS.map((grp) => {
                const selected = form.targetGroups.includes(grp);
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        targetGroups: selected
                          ? p.targetGroups.filter((g) => g !== grp)
                          : [...p.targetGroups, grp],
                      }))
                    }
                    className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                      selected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {grp}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Themenpaket speichern
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

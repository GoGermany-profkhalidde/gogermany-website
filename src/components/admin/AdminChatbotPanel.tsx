import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  MessageSquareText,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { auth } from '../../firebase';
import {
  createChatbotKnowledgeEntry,
  deleteChatbotFaqLog,
  deleteChatbotKnowledgeEntry,
  fetchAllChatbotKnowledgeEntries,
  fetchChatbotFaqLogs,
  summarizeChatbotFaqLogs,
  updateChatbotKnowledgeEntry,
  type ChatbotFaqLogEntry,
  type ChatbotKnowledgeEntry,
  type FaqTopicKey,
  type KnowledgeCategory,
  type KnowledgeLevel,
} from '../../utils/chatbotAdminService';

const KNOWLEDGE_CATEGORIES: Array<{ value: KnowledgeCategory; label: string }> = [
  { value: 'grammatik', label: 'Grammatik' },
  { value: 'pruefung', label: 'Prüfung (telc / Goethe / ÖSD)' },
  { value: 'ausbildung', label: 'Ausbildung & Deutschland' },
  { value: 'kurse', label: 'GoGermany Kurse & Fès' },
  { value: 'alltag', label: 'Alltag in Deutschland' },
  { value: 'faq', label: 'Häufige Fragen (FAQ)' },
  { value: 'sonstiges', label: 'Sonstiges' },
];

const KNOWLEDGE_LEVELS: KnowledgeLevel[] = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const FAQ_TOPIC_LABELS: Record<FaqTopicKey, string> = {
  grammatik: 'Grammatik',
  wortschatz: 'Wortschatz',
  pruefung: 'Prüfungsvorbereitung',
  schreiben: 'Schreiben & Korrektur',
  sprechen: 'Sprechen & Aussprache',
  ausbildung: 'Ausbildung & Visum',
  lernplan: 'Lernplan & Fortschritt',
  kurse: 'GoGermany Kurse',
  sonstiges: 'Sonstiges',
};

const FAQ_LANG_LABELS: Record<ChatbotFaqLogEntry['language'], string> = {
  de: 'Deutsch',
  ar: 'العربية',
  darija: 'Darija',
  fr: 'Français',
  en: 'English',
};

export function AdminChatbotPanel() {
  const [entries, setEntries] = useState<ChatbotKnowledgeEntry[]>([]);
  const [faqLogs, setFaqLogs] = useState<ChatbotFaqLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Knowledge base editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<KnowledgeCategory>('kurse');
  const [level, setLevel] = useState<KnowledgeLevel>('ALL');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [kb, logs] = await Promise.all([
        fetchAllChatbotKnowledgeEntries(),
        fetchChatbotFaqLogs(120),
      ]);
      setEntries(kb);
      setFaqLogs(logs);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Chatbot-Wissensdatenbank oder FAQ-Statistiken konnten nicht geladen werden.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('kurse');
    setLevel('ALL');
    setContent('');
    setPublished(true);
  };

  const handleEdit = (entry: ChatbotKnowledgeEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setCategory(entry.category);
    setLevel(entry.level);
    setContent(entry.content);
    setPublished(entry.published);
    setFeedback(null);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const adminUid = auth.currentUser?.uid;
    if (!adminUid) {
      setError('Bitte erneut als Dozent anmelden.');
      return;
    }
    if (title.trim().length < 2 || content.trim().length < 10) {
      setError('Titel (mind. 2 Zeichen) und Inhalt (mind. 10 Zeichen) sind erforderlich.');
      return;
    }

    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      if (editingId) {
        await updateChatbotKnowledgeEntry(
          editingId,
          { title, category, level, content, published },
          adminUid
        );
        setFeedback('Wissenseintrag wurde aktualisiert und steht dem GoGermany Lernassistenten sofort zur Verfügung.');
      } else {
        await createChatbotKnowledgeEntry(
          { title, category, level, content, published },
          adminUid
        );
        setFeedback('Neuer Wissenseintrag wurde gespeichert und in die Chatbot-Wissensdatenbank aufgenommen.');
      }
      resetForm();
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Speichern fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (entry: ChatbotKnowledgeEntry) => {
    const adminUid = auth.currentUser?.uid;
    if (!adminUid) return;
    setSaving(true);
    setError(null);
    try {
      await updateChatbotKnowledgeEntry(
        entry.id,
        {
          title: entry.title,
          category: entry.category,
          level: entry.level,
          content: entry.content,
          published: !entry.published,
        },
        adminUid
      );
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteKnowledge = async (entryId: string) => {
    setSaving(true);
    setError(null);
    try {
      await deleteChatbotKnowledgeEntry(entryId);
      if (editingId === entryId) resetForm();
      setFeedback('Wissenseintrag wurde gelöscht.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFaqLog = async (logId: string) => {
    try {
      await deleteChatbotFaqLog(logId);
      setFaqLogs((prev) => prev.filter((item) => item.id !== logId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eintrag konnte nicht entfernt werden.');
    }
  };

  const summary = summarizeChatbotFaqLogs(faqLogs);
  const topTopic = summary.byTopic[0];
  const activeKbCount = entries.filter((e) => e.published).length;

  return (
    <div className="space-y-6 p-6" data-testid="admin-chatbot-panel">
      {/* Header & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#162647]">
            GoGermany Lernassistent · Wissensdatenbank &amp; FAQ-Analyse
          </h2>
          <p className="text-xs text-slate-600">
            Erweitern Sie das offizielle GoGermany-Wissen des Chatbots und analysieren Sie die häufigsten Schülerfragen.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Aktualisieren</span>
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-900">
          {error}
        </div>
      )}
      {feedback && (
        <div role="status" className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Aktive Wissenseinträge
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#162647]">
            {activeKbCount} <span className="text-xs font-normal text-slate-500">/ {entries.length} gesamt</span>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Erfasste Schülerfragen
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#162647]">
            {summary.totalQuestions}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Häufigstes Thema
          </p>
          <p className="mt-1 font-display text-lg font-bold text-[#C81E1E]">
            {topTopic ? `${FAQ_TOPIC_LABELS[topTopic.topic]} (${topTopic.percent}%)` : 'Noch keine Daten'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Knowledge Base Management */}
        <div className="space-y-5 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#162647]">
                <BookOpen className="h-4 w-4 text-[#C81E1E]" />
                <span>
                  {editingId ? 'Wissenseintrag bearbeiten' : 'Neuen Wissenseintrag für den Chatbot anlegen'}
                </span>
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-3.5 w-3.5" /> Abbrechen
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Titel / Thema
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={140}
                  required
                  placeholder="z. B. Präsenzkurse in Fès – Ablauf & Anmeldung"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategorie
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as KnowledgeCategory)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
                >
                  {KNOWLEDGE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Niveau
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as KnowledgeLevel)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
                >
                  {KNOWLEDGE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl === 'ALL' ? 'Alle Niveaus' : lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Inhalt / Antwortwissen für den GoGermany Lernassistenten
              </label>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={4000}
                required
                placeholder="Verbindliche Informationen, Erklärungen oder Hinweise, die der GoGermany Lernassistent bei passenden Fragen nutzen soll…"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#162647]"
                />
                <span>Aktiv (sofort für den GoGermany Lernassistenten nutzbar)</span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-[#162647] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E335E] disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : editingId ? (
                  <Save className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                <span>{editingId ? 'Änderungen speichern' : 'Wissenseintrag hinzufügen'}</span>
              </button>
            </div>
          </form>

          {/* Saved Knowledge Entries */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Gespeicherte Chatbot-Wissensdatenbank ({entries.length})
              </h3>
            </div>
            {loading ? (
              <div className="flex items-center justify-center py-8 text-xs text-slate-500 gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Lade Wissensdatenbank…
              </div>
            ) : entries.length === 0 ? (
              <p className="p-5 text-xs text-slate-500">
                Noch keine benutzerdefinierten Wissenseinträge hinterlegt. Fügen Sie oben offizielle GoGermany-Hinweise, Kursdetails oder Prüfungstipps hinzu.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {entries.map((entry) => (
                  <li key={entry.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-[#162647]/10 px-2 py-0.5 text-[10px] font-bold text-[#162647]">
                            {entry.level === 'ALL' ? 'Alle' : entry.level}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                            {KNOWLEDGE_CATEGORIES.find((c) => c.value === entry.category)?.label || entry.category}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                              entry.published
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {entry.published ? 'Aktiv' : 'Entwurf'}
                          </span>
                        </div>
                        <p className="mt-1 font-display text-sm font-bold text-slate-900">
                          {entry.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleTogglePublished(entry)}
                          title={entry.published ? 'Deaktivieren' : 'Aktivieren'}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        >
                          {entry.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEdit(entry)}
                          title="Bearbeiten"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#162647]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteKnowledge(entry.id)}
                          title="Löschen"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="whitespace-pre-line text-xs leading-relaxed text-slate-600">
                      {entry.content}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column: FAQ Analytics */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#162647]">
              <BarChart3 className="h-4 w-4 text-[#C81E1E]" />
              <span>Häufig gestellte Themen (FAQ-Analyse)</span>
            </h3>

            {summary.byTopic.length === 0 ? (
              <p className="text-xs text-slate-500">
                Sobald angemeldete Schüler Fragen im GoGermany Lernassistenten stellen, erscheinen hier automatisch die häufigsten Themen, Niveaus und Sprachen.
              </p>
            ) : (
              <div className="space-y-3">
                {summary.byTopic.map((item) => (
                  <div key={item.topic} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {FAQ_TOPIC_LABELS[item.topic]}
                      </span>
                      <span className="font-mono text-slate-600">
                        {item.count} ({item.percent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#162647]"
                        style={{ width: `${Math.max(4, item.percent)}%` }}
                      />
                    </div>
                  </div>
                ))}

                {summary.byLanguage.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Sprachen der Anfragen
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {summary.byLanguage.map((lang) => (
                        <span
                          key={lang.language}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          {FAQ_LANG_LABELS[lang.language]}: {lang.count}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 flex items-center justify-between">
              <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <MessageSquareText className="h-3.5 w-3.5 text-[#C81E1E]" />
                <span>Letzte Schülerfragen ({faqLogs.length})</span>
              </h3>
            </div>
            {faqLogs.length === 0 ? (
              <p className="p-4 text-xs text-slate-500">
                Noch keine protokollierten Schülerfragen vorhanden.
              </p>
            ) : (
              <ul className="max-h-[28rem] divide-y divide-slate-100 overflow-y-auto">
                {faqLogs.slice(0, 40).map((log) => (
                  <li key={log.id} className="p-3.5 flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                        <span className="rounded bg-[#162647] px-1.5 py-0.5 text-[#FBBF24]">
                          {log.level}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                          {FAQ_TOPIC_LABELS[log.topic]}
                        </span>
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-800">
                          {FAQ_LANG_LABELS[log.language]}
                        </span>
                      </div>
                      <p className="text-xs leading-snug text-slate-800 break-words">
                        {log.questionPreview}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(log.createdAt).toLocaleString('de-DE')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteFaqLog(log.id)}
                      title="Eintrag entfernen"
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

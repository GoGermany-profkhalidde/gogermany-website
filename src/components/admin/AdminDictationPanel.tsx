import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Mic,
  Pause,
  PenLine,
  Play,
  Plus,
  Save,
  Square,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { STARTER_DICTATIONS } from '../../data/starterDictations';
import type { DictationExercise, DictationLevel } from '../../types/dictation';
import { loadDictationCustomAudio } from '../../utils/dictationAudioStore';
import {
  deleteCustomDictation,
  listAllCustomDictationsAdmin,
  saveDictationExercise,
  toggleCustomDictationPublished,
} from '../../utils/dictationFirestore';
import {
  DICTATION_LEVELS,
  slugifyDictationId,
  splitDictationIntoSentences,
  tokenizeDictationWords,
} from '../../utils/dictationLogic';
import { blobToAudioDataUrl, readAudioFileAsDataUrl } from '../../utils/videoSceneAudioStore';
import {
  playCustomSceneAudio,
  speakGermanText,
  stopGermanSpeech,
} from '../learningCenter/LearningCenterSpeech';

export function AdminDictationPanel() {
  const [customDictations, setCustomDictations] = useState<DictationExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [titleDe, setTitleDe] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [level, setLevel] = useState<DictationLevel>('B1');
  const [germanText, setGermanText] = useState('');
  const [arabicTranslation, setArabicTranslation] = useState('');
  const [tipDe, setTipDe] = useState('');
  const [tipAr, setTipAr] = useState('');
  const [published, setPublished] = useState(true);
  const [customAudioDataUrl, setCustomAudioDataUrl] = useState<string | undefined>(undefined);

  // Audio recording / preview state
  const [isRecording, setIsRecording] = useState(false);
  const [isPreviewingAudio, setIsPreviewingAudio] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const loadCustomDictations = useCallback(async () => {
    setLoading(true);
    try {
      const items = await listAllCustomDictationsAdmin();
      setCustomDictations(items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCustomDictations();
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      stopGermanSpeech();
    };
  }, [loadCustomDictations]);

  const resetForm = () => {
    stopGermanSpeech();
    setIsPreviewingAudio(false);
    setEditingId(null);
    setTitleDe('');
    setTitleAr('');
    setLevel('B1');
    setGermanText('');
    setArabicTranslation('');
    setTipDe('');
    setTipAr('');
    setPublished(true);
    setCustomAudioDataUrl(undefined);
  };

  const handleEdit = async (item: DictationExercise) => {
    stopGermanSpeech();
    setIsPreviewingAudio(false);
    setNotice(null);
    setEditingId(item.id);
    setTitleDe(item.titleDe);
    setTitleAr(item.titleAr);
    setLevel(item.level);
    setGermanText(item.germanText);
    setArabicTranslation(item.arabicTranslation);
    setTipDe(item.tipDe);
    setTipAr(item.tipAr);
    setPublished(item.published);
    const storedAudio = item.customAudioDataUrl ?? (await loadDictationCustomAudio(item.id));
    setCustomAudioDataUrl(storedAudio);
  };

  const handleUploadAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setNotice(null);
    try {
      const dataUrl = await readAudioFileAsDataUrl(file);
      setCustomAudioDataUrl(dataUrl);
      setNotice({ kind: 'success', text: `Audio-Datei „${file.name}“ geladen.` });
    } catch (err) {
      setNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Audio konnte nicht geladen werden.',
      });
    }
  };

  const handleStartRecording = async () => {
    setNotice(null);
    stopGermanSpeech();
    setIsPreviewingAudio(false);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setNotice({
        kind: 'error',
        text: 'Mikrofonaufnahme wird in diesem Browser nicht unterstützt – bitte .mp3/.wav hochladen.',
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const preferredMime =
        typeof MediaRecorder.isTypeSupported === 'function' &&
        MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : undefined;

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime, audioBitsPerSecond: 24000 })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        const tracks = mediaStreamRef.current?.getTracks() ?? [];
        tracks.forEach((t) => t.stop());
        mediaStreamRef.current = null;
        setIsRecording(false);
        if (chunksRef.current.length === 0) return;

        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        try {
          const dataUrl = await blobToAudioDataUrl(blob);
          setCustomAudioDataUrl(dataUrl);
          setNotice({ kind: 'success', text: 'Mikrofon-Aufnahme erfolgreich gespeichert.' });
        } catch (err) {
          setNotice({
            kind: 'error',
            text: err instanceof Error ? err.message : 'Aufnahme konnte nicht verarbeitet werden.',
          });
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setNotice({
        kind: 'error',
        text: 'Mikrofon-Zugriff abgelehnt oder kein Mikrofon verfügbar.',
      });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handlePreviewAudio = () => {
    if (isPreviewingAudio) {
      stopGermanSpeech();
      setIsPreviewingAudio(false);
      return;
    }
    if (customAudioDataUrl) {
      setIsPreviewingAudio(true);
      playCustomSceneAudio(customAudioDataUrl, {
        onEnd: () => setIsPreviewingAudio(false),
      });
      return;
    }
    if (germanText.trim()) {
      setIsPreviewingAudio(true);
      speakGermanText(germanText.trim(), {
        rate: 0.95,
        onEnd: () => setIsPreviewingAudio(false),
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    if (titleDe.trim().length < 2) {
      setNotice({ kind: 'error', text: 'Bitte gib einen deutschen Diktat-Titel ein.' });
      return;
    }
    if (germanText.trim().length < 10) {
      setNotice({ kind: 'error', text: 'Bitte gib einen deutschen Originaltext (mind. 10 Zeichen) ein.' });
      return;
    }
    if (arabicTranslation.trim().length < 4) {
      setNotice({ kind: 'error', text: 'Bitte gib die arabische Übersetzung ein.' });
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingId;
      const id = editingId ?? slugifyDictationId(titleDe);
      const draft: DictationExercise = {
        id,
        level,
        titleDe: titleDe.trim(),
        titleAr: titleAr.trim() || `إملاء: ${titleDe.trim()}`,
        germanText: germanText.trim(),
        arabicTranslation: arabicTranslation.trim(),
        tipDe:
          tipDe.trim() ||
          'Achte besonders auf Groß- und Kleinschreibung der Nomen, zusammengesetzte Wörter sowie Umlaute (ä, ö, ü) und ß.',
        tipAr:
          tipAr.trim() ||
          'انتبه لكتابة جميع الأسماء بحرف كبير، والأسماء المركبة ككلمة واحدة، وأحرف ä و ö و ü و ß.',
        customAudioDataUrl,
        published,
        source: 'custom',
      };

      const { savedToCloud } = await saveDictationExercise(draft, isNew);
      await loadCustomDictations();
      resetForm();
      setNotice({
        kind: 'success',
        text: savedToCloud
          ? 'Diktat erfolgreich gespeichert und sofort für alle Schüler in der Cloud verfügbar!'
          : 'Diktat erfolgreich lokal gespeichert und sofort im Diktat-Training verfügbar!',
      });
    } catch (err) {
      setNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Fehler beim Speichern des Diktats.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: DictationExercise) => {
    await toggleCustomDictationPublished(item.id, !item.published);
    await loadCustomDictations();
  };

  const handleDelete = async (item: DictationExercise) => {
    if (editingId === item.id) resetForm();
    await deleteCustomDictation(item.id);
    await loadCustomDictations();
    setNotice({ kind: 'success', text: `Diktat „${item.titleDe}“ wurde entfernt.` });
  };

  const sentenceCountPreview = splitDictationIntoSentences(germanText).length;
  const wordCountPreview = tokenizeDictationWords(germanText).length;

  return (
    <div className="space-y-6" data-testid="admin-dictation-panel">
      {/* Form Card: Neues Diktat hinzufügen */}
      <form
        onSubmit={(e) => void handleSave(e)}
        className="rounded-xl border border-slate-200 bg-white overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0B1426] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <PenLine className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold text-white">
                {editingId ? '✍️ Diktat bearbeiten' : '✍️ Neues Diktat hinzufügen'}
              </h2>
              <p className="text-xs text-slate-300">
                100 % lokal im Browser + Cloud-Sync · Sofort für deine Klassen (A1–C2) spielbar
              </p>
            </div>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Neues Diktat</span>
            </button>
          )}
        </div>

        <div className="p-5 space-y-4">
          {notice && (
            <div
              role="status"
              data-testid="admin-dictation-notice"
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-bold ${
                notice.kind === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{notice.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="md:col-span-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Sprachniveau (A1–C2) *
              </label>
              <select
                data-testid="admin-dictation-level-select"
                value={level}
                onChange={(e) => setLevel(e.target.value as DictationLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-[#0B1426] focus:outline-none"
              >
                {DICTATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Niveau {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Titel auf Deutsch *
              </label>
              <input
                type="text"
                data-testid="admin-dictation-title-de"
                value={titleDe}
                onChange={(e) => setTitleDe(e.target.value)}
                placeholder="z. B. Ein Besuch im Bürgeramt"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>

            <div className="md:col-span-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Titel auf Arabisch (العنوان بالعربية)
              </label>
              <input
                type="text"
                dir="rtl"
                lang="ar"
                data-testid="admin-dictation-title-ar"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="مثال: زيارة إلى مكتب شؤون المواطنين"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Deutscher Originaltext *
                </label>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {sentenceCountPreview} Sätze · {wordCountPreview} Wörter
                </span>
              </div>
              <textarea
                dir="ltr"
                lang="de"
                rows={5}
                data-testid="admin-dictation-german-text"
                value={germanText}
                onChange={(e) => setGermanText(e.target.value)}
                placeholder="Schreibe hier den vollständigen deutschen Diktat-Text mit Satzzeichen (. ! ?)..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Arabische Übersetzung (الترجمة العربية) *
              </label>
              <textarea
                dir="rtl"
                lang="ar"
                rows={5}
                data-testid="admin-dictation-arabic-text"
                value={arabicTranslation}
                onChange={(e) => setArabicTranslation(e.target.value)}
                placeholder="اكتب هنا الترجمة العربية الواضحة لنص الإملاء..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Grammatik- / Rechtschreib-Tipp von Prof. Khalid (Deutsch, optional)
              </label>
              <input
                type="text"
                value={tipDe}
                onChange={(e) => setTipDe(e.target.value)}
                placeholder="z. B. Achte auf Nomen-Großschreibung und „ß“ in Straße."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tipp auf Arabisch (نصيحة الأستاذ خالد، اختياري)
              </label>
              <input
                type="text"
                dir="rtl"
                lang="ar"
                value={tipAr}
                onChange={(e) => setTipAr(e.target.value)}
                placeholder="مثال: انتبه لكتابة الأسماء بحرف كبير وحرف ß..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
              />
            </div>
          </div>

          {/* Optional Own Audio Recording / Upload */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-950">
                <Volume2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>Eigene Audio-Aufnahme von Prof. Khalid (optional · .mp3 / .wav oder Mikrofon)</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".mp3,.wav,.m4a,.ogg,.webm,audio/*"
                  data-testid="admin-dictation-audio-upload"
                  onChange={(e) => void handleUploadAudio(e)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                  <span>.mp3 / .wav hochladen</span>
                </button>

                {!isRecording ? (
                  <button
                    type="button"
                    data-testid="admin-dictation-audio-record"
                    onClick={() => void handleStartRecording()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mit Mikrofon aufnehmen</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStopRecording}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Aufnahme stoppen</span>
                  </button>
                )}

                {(customAudioDataUrl || germanText.trim().length > 0) && (
                  <button
                    type="button"
                    onClick={handlePreviewAudio}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    {isPreviewingAudio ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Stopp</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current text-[#FBBF24]" aria-hidden="true" />
                        <span>{customAudioDataUrl ? 'Aufnahme anhören' : 'Stimme testen'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {customAudioDataUrl && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                <span className="text-xs font-bold text-emerald-900">
                  🎙️ Eigene Prof. Khalid Audio-Datei hinterlegt (wird beim Anhören abgespielt)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    stopGermanSpeech();
                    setIsPreviewingAudio(false);
                    setCustomAudioDataUrl(undefined);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-rose-200 bg-white px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  <span>Audio entfernen</span>
                </button>
              </div>
            )}
          </div>

          {/* Publish Toggle & Submit */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#0B1426]"
              />
              <span>Sofort im Schüler-Diktat-Training veröffentlichen</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              data-testid="admin-dictation-save-btn"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 transition cursor-pointer"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Speichert…' : editingId ? 'Änderungen speichern' : 'Diktat speichern & veröffentlichen'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Existing Custom Dictations + Built-in Overview */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-[#0B1426]">
              Deine eigenen Diktate ({customDictations.length})
            </h3>
            <p className="text-xs text-slate-500">
              Zusätzlich zu den {STARTER_DICTATIONS.length} fest integrierten Starter-Diktaten (A1–B2).
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-slate-500">Lade eigene Diktate…</p>
        ) : customDictations.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-xs text-slate-600">
            Noch keine eigenen Diktate angelegt. Nutze das Formular oben, um dein erstes eigenes Diktat für deine Klassen hinzuzufügen.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {customDictations.map((item) => (
              <div
                key={item.id}
                data-testid={`admin-dictation-row-${item.id}`}
                className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between bg-white hover:bg-slate-50/70"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-500">
                    <span className="text-[#0B1426]">{item.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tokenizeDictationWords(item.germanText).length} Wörter</span>
                    <span aria-hidden="true">·</span>
                    <span className={item.published ? 'text-emerald-700' : 'text-amber-700'}>
                      {item.published ? 'Veröffentlicht' : 'Entwurf'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 truncate">{item.titleDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-500 truncate">
                    {item.titleAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleEdit(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bearbeiten</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {item.published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verbergen</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Veröffentlichen</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Löschen</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

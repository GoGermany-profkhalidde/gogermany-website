import {
  CheckCircle2,
  Eye,
  EyeOff,
  Film,
  Loader2,
  Play,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { STARTER_VIDEO_LESSONS } from '../../data/starterVideoLessons';
import type { VideoLessonLevel, VideoStudioLesson } from '../../types/videoStudio';
import {
  deleteVideoStudioLessonFromFirestore,
  listAllVideoStudioLessonsAdmin,
  requestGenerateVideoLessonWithAi,
  saveVideoStudioLessonToFirestore,
  toggleVideoStudioLessonPublished,
} from '../../utils/videoStudioFirestore';
import { VALID_VIDEO_LEVELS } from '../../utils/videoStudioLogic';
import { VideoStudioPlayerView } from '../learningCenter/VideoStudioPlayerView';

interface AdminVideoStudioPanelProps {
  legacyToken?: string | null;
}

const TOPIC_SUGGESTIONS: { label: string; topic: string; level: VideoLessonLevel }[] = [
  { label: 'Dativ & Akkusativ (A2)', topic: 'Dativ und Akkusativ sicher unterscheiden', level: 'A2' },
  { label: 'telc B1 Brief schreiben', topic: 'telc B1 Brief schreiben – Aufbau & Redemittel', level: 'B1' },
  { label: 'Perfekt haben/sein (A1)', topic: 'Perfekt mit haben und sein im Alltag', level: 'A1' },
  { label: 'Goethe B2 Grafik (B2)', topic: 'Goethe B2 Grafik beschreiben & Meinung äußern', level: 'B2' },
  { label: 'Konjunktiv II (B2)', topic: 'Konjunktiv II für höfliche Bitten & Wünsche', level: 'B2' },
  { label: 'Erörterung (C1)', topic: 'Wissenschaftliche Argumentation & Konnektoren auf C1', level: 'C1' },
];

export function AdminVideoStudioPanel({ legacyToken = null }: AdminVideoStudioPanelProps) {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState<VideoLessonLevel>('B1');
  const [generating, setGenerating] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [savedLessons, setSavedLessons] = useState<VideoStudioLesson[]>([]);
  const [previewLesson, setPreviewLesson] = useState<VideoStudioLesson | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSavedLessons = async () => {
    setLoadingList(true);
    try {
      const list = await listAllVideoStudioLessonsAdmin();
      setSavedLessons(list);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gespeicherte Video-Lektionen konnten nicht geladen werden.'
      );
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    void loadSavedLessons();
  }, []);

  const handleGenerateAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = topic.trim();
    if (trimmed.length < 2) {
      setError('Bitte gib zuerst ein Thema für die neue Video-Lektion ein.');
      return;
    }

    setGenerating(true);
    setError(null);
    setFeedback(null);
    try {
      const generated = await requestGenerateVideoLessonWithAi(trimmed, level, legacyToken);
      const saved = await saveVideoStudioLessonToFirestore(generated, true);
      setSavedLessons((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
      setPreviewLesson(saved);
      setTopic('');
      setFeedback(
        `Neue Video-Lektion „${saved.titleDe}“ (${saved.level}) wurde generiert, gespeichert und sofort im Deutsch-Lernzentrum veröffentlicht!`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Die Video-Lektion konnte gerade nicht erstellt werden.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleTogglePublished = async (lesson: VideoStudioLesson) => {
    setError(null);
    setFeedback(null);
    try {
      const nextState = !lesson.published;
      await toggleVideoStudioLessonPublished(lesson.id, nextState);
      setSavedLessons((prev) =>
        prev.map((item) => (item.id === lesson.id ? { ...item, published: nextState } : item))
      );
      if (previewLesson?.id === lesson.id) {
        setPreviewLesson({ ...previewLesson, published: nextState });
      }
      setFeedback(
        nextState
          ? `„${lesson.titleDe}“ ist jetzt für alle Schüler sichtbar.`
          : `„${lesson.titleDe}“ wurde als Entwurf verborgen.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status konnte nicht geändert werden.');
    }
  };

  const handleDelete = async (lesson: VideoStudioLesson) => {
    setError(null);
    setFeedback(null);
    try {
      await deleteVideoStudioLessonFromFirestore(lesson.id);
      setSavedLessons((prev) => prev.filter((item) => item.id !== lesson.id));
      if (previewLesson?.id === lesson.id) {
        setPreviewLesson(null);
      }
      setFeedback(`Video-Lektion „${lesson.titleDe}“ wurde gelöscht.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lektion konnte nicht gelöscht werden.');
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-video-studio-panel">
      {/* AI Video Lesson Generator Card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="bg-gradient-to-r from-[#0B1426] via-[#162647] to-[#1E3A5F] px-6 py-5 text-white">
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#FBBF24]/15 border border-[#FBBF24]/40 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FBBF24]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>KI-Video-Generator · Prof. Khalid Studio</span>
          </div>
          <h2 className="mt-2 font-display text-xl font-extrabold text-white">
            Neue Video-Lektion generieren (A1–C2)
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-200">
            Gib einfach Thema und Niveau ein – die KI erstellt automatisch alle 5 Szenen (Intro,
            Grammatik-Regel, 4 markierte Beispielsätze mit deutscher Stimme, Prüfungs-Tipp,
            Abschluss-Quiz &amp; getrennte arabische Erklärung) und veröffentlicht das Video direkt im
            Deutsch-Lernzentrum.
          </p>
        </div>

        <form onSubmit={handleGenerateAndSave} className="p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-8">
              <label
                htmlFor="admin-video-topic"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Thema der Video-Lektion
              </label>
              <input
                id="admin-video-topic"
                data-testid="admin-video-topic-input"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                maxLength={140}
                placeholder="z. B. Dativ und Akkusativ oder telc B1 Brief schreiben"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none"
                disabled={generating}
              />
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="admin-video-level"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                GER-Niveau (A1–C2)
              </label>
              <select
                id="admin-video-level"
                data-testid="admin-video-level-select"
                value={level}
                onChange={(e) => setLevel(e.target.value as VideoLessonLevel)}
                disabled={generating}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#0B1426] focus:bg-white focus:outline-none"
              >
                {VALID_VIDEO_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Niveau {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 mr-1">Schnellideen:</span>
            {TOPIC_SUGGESTIONS.map((s) => (
              <button
                key={s.label}
                type="button"
                disabled={generating}
                onClick={() => {
                  setTopic(s.topic);
                  setLevel(s.level);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#0B1426] hover:bg-white transition cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Wird direkt in Firestore (<code className="font-mono">video_studio_lessons</code>) gespeichert.
            </p>
            <button
              type="submit"
              data-testid="admin-video-generate-btn"
              disabled={generating || topic.trim().length < 2}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-red-700 disabled:opacity-50 transition cursor-pointer"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Video-Lektion wird generiert &amp; gespeichert...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Neue Video-Lektion generieren</span>
                </>
              )}
            </button>
          </div>

          {feedback && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
              {error}
            </div>
          )}
        </form>
      </section>

      {/* Live Preview Stage when Admin clicks Preview or just generated a lesson */}
      {previewLesson && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-[#0B1426]">
              Live-Vorschau im Video-Player: {previewLesson.titleDe} ({previewLesson.level})
            </h3>
            <button
              type="button"
              onClick={() => setPreviewLesson(null)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Vorschau schließen
            </button>
          </div>
          <VideoStudioPlayerView previewLesson={previewLesson} />
        </section>
      )}

      {/* Saved AI-Generated Video Lessons List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-extrabold text-[#0B1426]">
              Generierte &amp; gespeicherte Video-Lektionen ({savedLessons.length})
            </h3>
            <p className="text-xs text-slate-500">
              Alle veröffentlichten Videos erscheinen sofort im Bereich „Interaktive Video-Lektionen“ für deine Schüler.
            </p>
          </div>
        </div>

        {loadingList ? (
          <div className="flex items-center gap-2 py-6 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Video-Bibliothek wird geladen...</span>
          </div>
        ) : savedLessons.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-1.5">
            <Film className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
            <p className="text-sm font-bold text-slate-700">
              Noch keine eigenen KI-Video-Lektionen erstellt
            </p>
            <p className="text-xs text-slate-500">
              Starte oben mit einem Thema wie „Dativ und Akkusativ“ oder „telc B1 Brief schreiben“.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {savedLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#0B1426] px-2 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                      {lesson.level}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        lesson.published
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {lesson.published ? 'Veröffentlicht' : 'Verborgen'}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {lesson.durationLabel}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{lesson.titleDe}</p>
                  <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                    {lesson.titleAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewLesson(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#162647] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Abspielen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {lesson.published ? (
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
                    onClick={() => void handleDelete(lesson)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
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

      {/* Built-in Starter Videos Reference */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
        <h3 className="font-display text-sm font-extrabold text-[#0B1426]">
          4 integrierte Starter-Video-Lektionen (immer aktiv im Lernzentrum)
        </h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {STARTER_VIDEO_LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <span className="inline-block rounded bg-[#0B1426] px-1.5 py-0.5 text-[10px] font-extrabold text-[#FBBF24]">
                  {lesson.level}
                </span>
                <p className="mt-1 text-xs font-bold text-slate-900 truncate">{lesson.titleDe}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLesson(lesson)}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Play className="h-3 w-3 text-[#C81E1E]" aria-hidden="true" />
                <span>Testen</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

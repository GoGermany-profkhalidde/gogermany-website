import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Square,
  Star,
  StickyNote,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  BilingualDisplayMode,
  LearningCenterLevel,
  SkillLesson,
} from '../../types/learningCenter';
import { ALL_SKILL_LESSONS } from '../../utils/learningCenterQuiz';
import { speakGermanText, stopGermanSpeech } from './LearningCenterSpeech';

interface SkillLessonsViewProps {
  category: SkillLesson['category'];
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  completedTopicIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  onToggleComplete: (topicId: string) => void;
  onToggleFavorite: (topicId: string) => void;
  onSaveNote: (topicId: string, note: string) => void;
}

const CATEGORY_TITLES: Record<SkillLesson['category'], { de: string; ar: string }> = {
  satzbau: { de: 'Satzbau', ar: 'تركيب الجمل' },
  aussprache: { de: 'Aussprache', ar: 'النطق والصوتيات' },
  schreiben: { de: 'Schreiben', ar: 'الكتابة' },
  sprechen: { de: 'Sprechen', ar: 'المحادثة والتحدث' },
  hoeren: { de: 'Hören', ar: 'الاستماع' },
  lesen: { de: 'Lesen', ar: 'القراءة' },
  pruefungstipps: { de: 'Prüfungstipps', ar: 'نصائح الامتحانات' },
};

export function SkillLessonsView({
  category,
  level,
  displayMode,
  completedTopicIds,
  favoriteIds,
  notesByTopicId,
  onToggleComplete,
  onToggleFavorite,
  onSaveNote,
}: SkillLessonsViewProps) {
  const lessons = ALL_SKILL_LESSONS.filter(
    (l) => l.category === category && l.level === level
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [noteOpenId, setNoteOpenId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    setAnswers({});
    setNoteOpenId(null);
    stopGermanSpeech();
    setSpeakingId(null);
    return () => stopGermanSpeech();
  }, [category, level]);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';
  const headerMeta = CATEGORY_TITLES[category];

  const openNoteEditor = (id: string) => {
    if (noteOpenId === id) {
      setNoteOpenId(null);
      return;
    }
    setNoteOpenId(id);
    setNoteDraft(notesByTopicId[id] ?? '');
    setNoteSaved(false);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {headerMeta.de} · Niveau {level}
          </h2>
          <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
            {headerMeta.ar} — دروس عملية وتمارين تفاعلية لمستوى {level}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span>Sprechtempo:</span>
          <button
            type="button"
            onClick={() => setSpeechRate(0.8)}
            className={`rounded-md border px-2 py-1 font-semibold transition ${
              speechRate === 0.8
                ? 'border-[#0B1426] bg-[#0B1426] text-white'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            0.8x (Langsam)
          </button>
          <button
            type="button"
            onClick={() => setSpeechRate(0.95)}
            className={`rounded-md border px-2 py-1 font-semibold transition ${
              speechRate === 0.95
                ? 'border-[#0B1426] bg-[#0B1426] text-white'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            1.0x (Normal)
          </button>
        </div>
      </section>

      {lessons.map((lesson) => {
        const isCompleted = completedTopicIds.includes(lesson.id);
        const isFav = favoriteIds.includes(lesson.id);
        const hasNote = Boolean(notesByTopicId[lesson.id]);
        const audioText = lesson.audioScript || lesson.contentDe;
        const isPlaying = speakingId === lesson.id;

        return (
          <article
            key={lesson.id}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
          >
            <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6 flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-500">
                  {headerMeta.de} · Niveau {lesson.level}
                </p>
                {showDe && (
                  <h3 dir="ltr" lang="de" className="text-xl font-bold text-slate-950">
                    {lesson.titleDe}
                  </h3>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-base font-semibold text-slate-700">
                    {lesson.titleAr}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(lesson.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                    isFav
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-amber-400'
                  }`}
                >
                  <Star className={`h-3.5 w-3.5 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                  <span>{isFav ? 'Favorit' : 'Merken'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openNoteEditor(lesson.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                    hasNote || noteOpenId === lesson.id
                      ? 'border-sky-300 bg-sky-50 text-sky-900'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-[#0B1426]'
                  }`}
                >
                  <StickyNote className="h-3.5 w-3.5" />
                  <span>Notiz</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleComplete(lesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B1426]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isCompleted ? 'Abgeschlossen · مكتمل' : 'Als abgeschlossen markieren'}</span>
                </button>
              </div>
            </div>

            {noteOpenId === lesson.id && (
              <div className="border-b border-slate-200 bg-sky-50/40 px-5 py-3.5 sm:px-6 space-y-2">
                <label className="text-xs font-bold text-slate-900 block">
                  Persönliche Notiz zu „{lesson.titleDe}“
                </label>
                <textarea
                  rows={2}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Schreibe hier eigene Notizen, Vokabeln oder Tipps..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700">
                    {noteSaved ? 'Notiz gespeichert!' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveNote(lesson.id, noteDraft);
                      setNoteSaved(true);
                      window.setTimeout(() => setNoteSaved(false), 1800);
                    }}
                    className="rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Notiz speichern
                  </button>
                </div>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-6">
              {/* Bilingual Explanation */}
              <div
                className={`grid gap-4 ${
                  displayMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {showDe && (
                  <div
                    dir="ltr"
                    lang="de"
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0B1426]">
                      Erklärung auf Deutsch
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {lesson.explanationDe}
                    </p>
                  </div>
                )}
                {showAr && (
                  <div
                    dir="rtl"
                    lang="ar"
                    className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#0B1426]">الشرح بالعربية الفصحى</p>
                    <p className="text-sm text-slate-800 leading-loose">
                      {lesson.explanationAr}
                    </p>
                  </div>
                )}
              </div>

              {/* Key Points */}
              <section className="space-y-2.5">
                <h4 className="text-sm font-bold text-slate-900">
                  Wichtige Punkte · النقاط الأساسية
                </h4>
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {lesson.keyPoints.map((kp, idx) => (
                    <div
                      key={`${lesson.id}-kp-${idx}`}
                      className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5"
                    >
                      {showDe && (
                        <p dir="ltr" lang="de" className="text-xs font-medium text-slate-900 leading-relaxed">
                          {idx + 1}. {kp.de}
                        </p>
                      )}
                      {showAr && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                          {kp.ar}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Main Practice / Reading / Listening / Writing / Speaking Text Block + Audio */}
              <section className="rounded-xl border border-slate-200 bg-[#0B1426]/[0.02] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    {showDe && (
                      <h4 dir="ltr" lang="de" className="text-sm font-bold text-slate-900">
                        {lesson.contentBlockTitleDe || 'Praxisbeispiel / Modelltext'}
                      </h4>
                    )}
                    {showAr && lesson.contentBlockTitleAr && (
                      <p dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
                        {lesson.contentBlockTitleAr}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isPlaying ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopGermanSpeech();
                          setSpeakingId(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A61717]"
                      >
                        <Square className="h-3.5 w-3.5" />
                        <span>Audio stoppen</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          speakGermanText(audioText, {
                            rate: speechRate,
                            onStart: () => setSpeakingId(lesson.id),
                            onEnd: () => setSpeakingId(null),
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
                      >
                        {category === 'hoeren' ? (
                          <Play className="h-3.5 w-3.5 text-[#FBBF24]" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" />
                        )}
                        <span>
                          {category === 'hoeren' ? 'Hörtext abspielen' : 'Deutsch vorlesen'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className={`grid gap-4 ${
                    displayMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {showDe && (
                    <div
                      dir="ltr"
                      lang="de"
                      className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 whitespace-pre-line leading-relaxed"
                    >
                      {lesson.contentDe}
                    </div>
                  )}
                  {showAr && (
                    <div
                      dir="rtl"
                      lang="ar"
                      className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 whitespace-pre-line leading-loose"
                    >
                      {lesson.contentAr}
                    </div>
                  )}
                </div>
              </section>

              {/* Everyday Use */}
              <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                  <Lightbulb className="h-4 w-4 text-sky-700" />
                  <span>Anwendung im Alltag · التطبيق في الحياة اليومية</span>
                </div>
                <div
                  className={`grid gap-3 ${
                    displayMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-800 leading-relaxed">
                      {lesson.everydayUseDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-800 leading-loose">
                      {lesson.everydayUseAr}
                    </p>
                  )}
                </div>
              </section>

              {/* Common Mistakes */}
              {lesson.commonMistakes.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <h4 className="text-sm font-bold text-slate-900">
                      Typische Fehler und Korrektur · أخطاء شائعة وتصحيحها
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {lesson.commonMistakes.map((m, idx) => (
                      <div
                        key={`${lesson.id}-err-${idx}`}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                      >
                        <div dir="ltr" lang="de" className="text-sm space-y-1">
                          <p className="text-rose-700 line-through">✗ {m.wrong}</p>
                          <p className="font-semibold text-emerald-800">✓ {m.correct}</p>
                        </div>
                        {showDe && (
                          <p dir="ltr" lang="de" className="text-xs text-slate-700">
                            {m.explanationDe}
                          </p>
                        )}
                        {showAr && (
                          <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                            {m.explanationAr}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Interactive Practice */}
              {lesson.practiceItems.length > 0 && (
                <section className="space-y-3 pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">
                      Interaktive Übung · تمرين تفاعلي
                    </h4>
                    {Object.keys(answers).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setAnswers({})}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Zurücksetzen</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {lesson.practiceItems.map((item, idx) => {
                      const picked = answers[item.id];
                      const isCorrect = picked === item.correctAnswer;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                        >
                          <div className="space-y-1">
                            {showDe && (
                              <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                                {idx + 1}. {item.promptDe}
                              </p>
                            )}
                            {showAr && (
                              <p dir="rtl" lang="ar" className="text-sm text-slate-700">
                                {item.promptAr}
                              </p>
                            )}
                          </div>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {item.options.map((opt) => {
                              const isPicked = picked === opt;
                              const isAnswer = opt === item.correctAnswer;
                              let cls =
                                'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]/40';
                              if (picked) {
                                if (isAnswer) {
                                  cls =
                                    'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                                } else if (isPicked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  dir="ltr"
                                  lang="de"
                                  onClick={() =>
                                    setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                                  }
                                  className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <div
                              className={`rounded-lg border p-3 text-xs space-y-1 ${
                                isCorrect
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                  : 'border-rose-200 bg-rose-50 text-rose-950'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-semibold">
                                {isCorrect ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    <span>Richtig! · أحسنت</span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="h-4 w-4 text-rose-600" />
                                    <span>Richtige Antwort: {item.correctAnswer}</span>
                                  </>
                                )}
                              </div>
                              {showDe && <p dir="ltr" lang="de">{item.explanationDe}</p>}
                              {showAr && <p dir="rtl" lang="ar">{item.explanationAr}</p>}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

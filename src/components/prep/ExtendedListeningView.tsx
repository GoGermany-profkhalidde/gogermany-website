import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { EXTENDED_LISTENING_LESSONS } from '../../data/prepModulesData';
import { synthesizeTtsAudio } from '../../utils/apiClient';
import { t } from '../../utils/i18n';
import type {
  ExamProvider,
  ExerciseProgress,
  PrepLevel,
  UiLanguage,
} from '../../types/exam';

interface ExtendedListeningViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  progressMap: Record<string, ExerciseProgress>;
  onSaveProgress: (lessonId: string, score: number, maxScore: number) => void;
  onOpenClassicListening: () => void;
  onBack: () => void;
}

export const ExtendedListeningView: React.FC<ExtendedListeningViewProps> = ({
  level,
  provider,
  lang,
  progressMap,
  onSaveProgress,
  onOpenClassicListening,
  onBack,
}) => {
  const lessons = useMemo(() => {
    const exact = EXTENDED_LISTENING_LESSONS.filter(
      (l) => l.level === level && l.providers.includes(provider)
    );
    return exact.length > 0
      ? exact
      : EXTENDED_LISTENING_LESSONS.filter((l) => l.level === level);
  }, [level, provider]);

  const [selectedId, setSelectedId] = useState(lessons[0]?.id ?? '');
  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === selectedId) ?? lessons[0],
    [lessons, selectedId]
  );

  const [examLockMode, setExamLockMode] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playsUsed, setPlaysUsed] = useState(0);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioStatusNote, setAudioStatusNote] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlCacheRef = useRef<Record<string, string>>({});

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
      Object.values(audioUrlCacheRef.current).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const selectLesson = (id: string) => {
    stopAudio();
    setSelectedId(id);
    setPlaysUsed(0);
    setShowTranscript(false);
    setAudioStatusNote(null);
    setAnswers({});
    setChecked(false);
  };

  if (!activeLesson) return null;

  const maxAllowedPlays = activeLesson.maxPlaysExam;
  const playLimitReached = playsUsed >= maxAllowedPlays;

  const playWithBrowserSpeechFallback = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioStatusNote(
        lang === 'ar'
          ? 'المتصفح لا يدعم التشغيل الصوتي المباشر.'
          : 'Ihr Browser unterstützt keine Sprachausgabe.'
      );
      return;
    }
    window.speechSynthesis.cancel();
    const lines = activeLesson.transcript;
    let idx = 0;
    setIsPlaying(true);

    const speakNext = () => {
      if (idx >= lines.length) {
        setIsPlaying(false);
        return;
      }
      const utter = new SpeechSynthesisUtterance(lines[idx].line);
      utter.lang = 'de-DE';
      utter.rate = 0.96;
      utter.pitch = idx % 2 === 0 ? 1.0 : 1.08;
      utter.onend = () => {
        idx += 1;
        speakNext();
      };
      utter.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  };

  const handlePlay = async () => {
    if (playLimitReached || isPlaying || isLoadingAudio) return;

    setAudioStatusNote(null);

    // 1. Direct uploaded audio URL if present
    if (activeLesson.audioUrl) {
      const audio = new Audio(activeLesson.audioUrl);
      audioRef.current = audio;
      setPlaysUsed((p) => p + 1);
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        playWithBrowserSpeechFallback();
      };
      audio.play().catch(() => {
        setIsPlaying(false);
        playWithBrowserSpeechFallback();
      });
      return;
    }

    // 2. Cached server-side natural Gemini TTS WAV
    const cachedUrl = audioUrlCacheRef.current[activeLesson.id];
    if (cachedUrl) {
      const audio = new Audio(cachedUrl);
      audioRef.current = audio;
      setPlaysUsed((p) => p + 1);
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.play().catch(() => {
        setIsPlaying(false);
        playWithBrowserSpeechFallback();
      });
      return;
    }

    // 3. Request natural German multi-speaker TTS from server
    setIsLoadingAudio(true);
    try {
      const res = await synthesizeTtsAudio({
        transcript: activeLesson.transcript,
        speakers: activeLesson.speakers,
      });
      const bytes = Uint8Array.from(atob(res.audioBase64), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: res.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);
      audioUrlCacheRef.current[activeLesson.id] = url;

      const audio = new Audio(url);
      audioRef.current = audio;
      setPlaysUsed((p) => p + 1);
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        playWithBrowserSpeechFallback();
      };
      await audio.play();
    } catch {
      setPlaysUsed((p) => p + 1);
      setAudioStatusNote(
        lang === 'ar'
          ? 'تم التبديل تلقائياً إلى صوت المتصفح الطبيعي.'
          : 'Natürliche Browser-Sprachausgabe aktiviert.'
      );
      playWithBrowserSpeechFallback();
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const score = activeLesson.questions.reduce(
    (s, q) => s + (answers[q.number] === q.correct ? 1 : 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => {
              stopAudio();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162647] hover:text-[#C81E1E] mb-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(lang, 'backToDashboard')}
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {level} {t(lang, 'listening')} ({provider.toUpperCase()})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {lang === 'ar'
              ? 'تدريب استماع طبيعي بأصوات متعددة وحد صارم لعدد مرات التشغيل.'
              : 'Natürliches Hörverständnis mit mehreren Sprechern und realer Abspielbegrenzung.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            stopAudio();
            onOpenClassicListening();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
        >
          <Headphones className="w-4 h-4" />
          {lang === 'ar' ? 'كل تمارين الاستماع الكلاسيكية' : 'Alle telc-Hörübungen'}
        </button>
      </div>

      {/* Lesson Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {lessons.map((lesson) => {
          const isActive = lesson.id === activeLesson.id;
          const prog = progressMap[lesson.id];
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => selectLesson(lesson.id)}
              className={`text-start p-4 rounded-xl border transition ${
                isActive
                  ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                  : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#C81E1E]">
                <span className="uppercase">{lesson.genre}</span>
                {prog?.completed && <CheckCircle2 className="w-4 h-4 text-[#C81E1E]" />}
              </div>
              <div className="font-bold text-sm text-slate-900 mt-1">{lesson.title}</div>
              <div className="text-xs text-slate-500 mt-1">
                {lesson.maxPlaysExam}× {lang === 'ar' ? 'استماع مسموح' : 'abspielbar'} ·{' '}
                {lesson.speakers.length}{' '}
                {lang === 'ar' ? 'متحدثين' : 'Sprecher'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Audio Player Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{activeLesson.title}</h2>
            <p className="text-sm text-slate-600 mt-0.5">{activeLesson.subtitle}</p>
          </div>

          {/* Exam Lock Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !examLockMode;
              setExamLockMode(next);
              if (next) setShowTranscript(false);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition whitespace-nowrap self-start sm:self-center ${
              examLockMode
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/40'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            {examLockMode
              ? lang === 'ar'
                ? 'وضع الامتحان مفعل (النص مخفي)'
                : 'Prüfungsmodus aktiv (Skript gesperrt)'
              : lang === 'ar'
                ? 'تفعيل وضع الامتحان الصارم'
                : 'Prüfungsmodus aktivieren'}
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-[#162647]/[0.04] border border-[#162647]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {!isPlaying ? (
              <button
                type="button"
                disabled={playLimitReached || isLoadingAudio}
                onClick={handlePlay}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition whitespace-nowrap ${
                  playLimitReached
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'bg-[#C81E1E] text-white hover:bg-[#A81818] shadow-sm'
                }`}
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {isLoadingAudio
                  ? lang === 'ar'
                    ? 'جاري تجهيز الصوت...'
                    : 'Audio wird geladen...'
                  : playLimitReached
                    ? lang === 'ar'
                      ? 'انتهى عدد مرات التشغيل'
                      : 'Abspiellimit erreicht'
                    : lang === 'ar'
                      ? 'تشغيل الملف الصوتي'
                      : 'Hörtext abspielen'}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopAudio}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition whitespace-nowrap"
              >
                <Square className="w-4 h-4" />
                {lang === 'ar' ? 'إيقاف' : 'Stoppen'}
              </button>
            )}

            <div className="text-xs text-slate-700">
              <div className="font-bold flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#C81E1E]" />
                {lang === 'ar'
                  ? `عدد مرات التشغيل: ${playsUsed} / ${maxAllowedPlays}`
                  : `Abgespielt: ${playsUsed} von ${maxAllowedPlays}× erlaubt`}
              </div>
              <div className="text-slate-500 mt-0.5">
                {activeLesson.speakers.map((s) => s.name).join(' · ')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!examLockMode && (
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
              >
                {showTranscript ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
                {showTranscript
                  ? lang === 'ar'
                    ? 'إخفاء النص'
                    : 'Hörtext ausblenden'
                  : lang === 'ar'
                    ? 'إظهار النص (للتدريب)'
                    : 'Hörtext einblenden (Training)'}
              </button>
            )}
            {!examLockMode && playsUsed > 0 && (
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setPlaysUsed(0);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:border-[#162647]/40 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'ar' ? 'إعادة العداد' : 'Zähler zurücksetzen'}
              </button>
            )}
          </div>
        </div>

        {audioStatusNote && (
          <p className="text-xs text-slate-500">{audioStatusNote}</p>
        )}

        {/* Transcript strictly hidden during Exam Mode */}
        {!examLockMode && showTranscript && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang === 'ar' ? 'النص الصوتي (للمراجعة بعد الاستماع)' : 'Transkript (Trainingsansicht)'}
            </div>
            {activeLesson.transcript.map((line, i) => (
              <p key={i} className="text-sm text-slate-800 leading-relaxed">
                <strong className="text-[#162647]">{line.speaker}:</strong> {line.line}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Listening Comprehension Questions */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          {lang === 'ar' ? 'أسئلة الفهم السمعي' : 'Hörverständnis-Aufgaben'}
        </h3>

        <div className="space-y-4">
          {activeLesson.questions.map((q) => {
            const picked = answers[q.number];
            return (
              <div
                key={q.number}
                className="p-4 rounded-xl border border-slate-200 space-y-3"
              >
                <div className="text-sm font-semibold text-slate-900">
                  {q.number}. {q.prompt}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const sel = picked === opt.key;
                    const right = checked && opt.key === q.correct;
                    const wrong = checked && sel && opt.key !== q.correct;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={checked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.number]: opt.key }))
                        }
                        className={`text-start px-3.5 py-2.5 rounded-lg border text-sm transition ${
                          right
                            ? 'bg-emerald-50 border-emerald-500 text-[#162647] font-semibold'
                            : wrong
                              ? 'bg-rose-50 border-rose-400 text-rose-900'
                              : sel
                                ? 'bg-[#162647]/5 border-[#162647] text-[#162647] font-medium'
                                : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
                        }`}
                      >
                        <span className="font-bold uppercase me-2">{opt.key})</span>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="text-slate-800">{q.explanationDe}</div>
                    {q.explanationAr && (
                      <div dir="rtl" className="text-[#162647]">
                        {q.explanationAr}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          {!checked ? (
            <button
              type="button"
              onClick={() => {
                setChecked(true);
                onSaveProgress(activeLesson.id, score, activeLesson.questions.length);
              }}
              className="px-6 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] whitespace-nowrap"
            >
              {t(lang, 'checkAnswers')}
            </button>
          ) : (
            <>
              <div className="text-base font-bold text-emerald-700">
                {score} / {activeLesson.questions.length}{' '}
                {lang === 'ar' ? 'إجابات صحيحة' : 'richtig'}
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setChecked(false);
                  setPlaysUsed(0);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                {t(lang, 'reset')}
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

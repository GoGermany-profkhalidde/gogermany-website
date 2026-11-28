import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  HelpCircle,
  Lock,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STARTER_VIDEO_LESSONS } from '../../data/starterVideoLessons';
import type {
  VideoAspectRatio,
  VideoHighlightColor,
  VideoLessonLevel,
  VideoSpeechRate,
  VideoStudioLesson,
} from '../../types/videoStudio';
import {
  DEFAULT_GERMAN_SPEECH_RATE,
  SLOW_GERMAN_SPEECH_RATE,
} from '../../utils/germanVoiceSelection';
import {
  loadLessonSceneAudioMap,
  type SceneAudioMap,
} from '../../utils/videoSceneAudioStore';
import {
  listPublishedVideoStudioLessons,
  loadLocalCustomVideoLessons,
} from '../../utils/videoStudioFirestore';
import {
  buildSceneNarrationSteps,
  computeVideoProgressPercent,
  evaluateVideoQuizAnswer,
  getArabicExplanationForScene,
  VIDEO_SCENE_META,
} from '../../utils/videoStudioLogic';
import {
  FREE_PREVIEW_BADGE,
  isPreviewItemByIdUnlocked,
} from '../../utils/quickNameAuthLogic';
import { BrandLogo, LOGO_SRC } from '../BrandLogo';
import {
  playCustomSceneAudio,
  speakGermanText,
  stopGermanSpeech,
  useGermanVoices,
} from './LearningCenterSpeech';

interface VideoStudioPlayerViewProps {
  initialLevel?: VideoLessonLevel;
  /** Optional single-lesson preview mode used inside Prof. Khalid's Admin Generator */
  previewLesson?: VideoStudioLesson | null;
  hasFullAccess?: boolean;
  onRequireAuth?: (prompt?: string) => void;
}

const HIGHLIGHT_CLASSES: Record<VideoHighlightColor, string> = {
  gold: 'bg-[#FBBF24]/25 text-[#FDE68A] ring-1 ring-[#FBBF24]/50',
  emerald: 'bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/50',
  sky: 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/50',
  rose: 'bg-rose-500/25 text-rose-200 ring-1 ring-rose-400/50',
};

const LEVEL_BADGE_CLASSES: Record<VideoLessonLevel, string> = {
  A1: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  A2: 'bg-teal-500/20 text-teal-200 border-teal-400/40',
  B1: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  B2: 'bg-sky-500/20 text-sky-200 border-sky-400/40',
  C1: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
  C2: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
};

export function VideoStudioPlayerView({
  initialLevel,
  previewLesson = null,
  hasFullAccess = true,
  onRequireAuth,
}: VideoStudioPlayerViewProps) {
  const [remoteLessons, setRemoteLessons] = useState<VideoStudioLesson[]>(() =>
    previewLesson ? [] : loadLocalCustomVideoLessons().filter((l) => l.published)
  );
  const [levelFilter, setLevelFilter] = useState<VideoLessonLevel | 'alle'>('alle');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    if (previewLesson) return previewLesson.id;
    if (!hasFullAccess) return STARTER_VIDEO_LESSONS[0].id;
    const match = initialLevel
      ? STARTER_VIDEO_LESSONS.find((l) => l.level === initialLevel)
      : null;
    return match ? match.id : STARTER_VIDEO_LESSONS[0].id;
  });

  // Video player state
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('16:9');
  const [speechRate, setSpeechRate] = useState<VideoSpeechRate>(DEFAULT_GERMAN_SPEECH_RATE);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [activeSpokenText, setActiveSpokenText] = useState<string>('');
  const [playingCustomAudio, setPlayingCustomAudio] = useState(false);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [indexedSceneAudio, setIndexedSceneAudio] = useState<SceneAudioMap>({});

  const { germanVoices, selectedVoiceURI, selectVoiceURI, formatVoiceLabel } = useGermanVoices();

  // Playback engine refs (prevents stale closures & overlapping speech across re-renders)
  const runIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechRateRef = useRef<VideoSpeechRate>(speechRate);
  const mutedRef = useRef<boolean>(muted);
  const selectedVoiceURIRef = useRef<string>(selectedVoiceURI);
  const resolvedSceneAudioRef = useRef<SceneAudioMap>({});
  speechRateRef.current = speechRate;
  mutedRef.current = muted;
  selectedVoiceURIRef.current = selectedVoiceURI;

  // Load published AI-generated lessons from Firestore when not in preview mode
  useEffect(() => {
    if (previewLesson) return;
    let mounted = true;
    void listPublishedVideoStudioLessons()
      .then((list) => {
        if (mounted) setRemoteLessons(list);
      })
      .catch(() => {
        // Starter lessons remain immediately available offline or if Firestore is temporarily unreachable
      });
    return () => {
      mounted = false;
    };
  }, [previewLesson]);

  const allLessons = useMemo(() => {
    if (previewLesson) return [previewLesson];
    const seen = new Set<string>();
    const combined: VideoStudioLesson[] = [];
    for (const item of [...STARTER_VIDEO_LESSONS, ...remoteLessons]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [previewLesson, remoteLessons]);

  const availableLevels = useMemo(() => {
    const present = new Set<VideoLessonLevel>(allLessons.map((l) => l.level));
    const ordered: VideoLessonLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    return ordered.filter((lvl) => present.has(lvl));
  }, [allLessons]);

  const filteredLessons = useMemo(() => {
    if (levelFilter === 'alle') return allLessons;
    return allLessons.filter((l) => l.level === levelFilter);
  }, [allLessons, levelFilter]);

  const freePreviewLessonId = allLessons[0]?.id ?? STARTER_VIDEO_LESSONS[0].id;
  const isGuestPreview = !previewLesson && !hasFullAccess;

  const activeLesson = useMemo(() => {
    if (previewLesson) return previewLesson;
    if (!hasFullAccess) {
      return allLessons.find((l) => l.id === freePreviewLessonId) ?? STARTER_VIDEO_LESSONS[0];
    }
    return (
      allLessons.find((l) => l.id === selectedLessonId) ??
      filteredLessons[0] ??
      STARTER_VIDEO_LESSONS[0]
    );
  }, [previewLesson, hasFullAccess, freePreviewLessonId, allLessons, filteredLessons, selectedLessonId]);

  const resolvedSceneAudio = useMemo<SceneAudioMap>(
    () => ({
      ...(activeLesson.sceneAudio ?? {}),
      ...indexedSceneAudio,
    }),
    [activeLesson.sceneAudio, indexedSceneAudio]
  );
  resolvedSceneAudioRef.current = resolvedSceneAudio;

  // Load any Prof. Khalid custom audio recordings saved in IndexedDB for this lesson
  useEffect(() => {
    let active = true;
    void loadLessonSceneAudioMap(activeLesson.id)
      .then((map) => {
        if (active) setIndexedSceneAudio(map);
      })
      .catch(() => {
        if (active) setIndexedSceneAudio({});
      });
    return () => {
      active = false;
    };
  }, [activeLesson.id]);

  const clearPlaybackHandles = useCallback(() => {
    runIdRef.current += 1;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    activeUtteranceRef.current = null;
    setPlayingCustomAudio(false);
    stopGermanSpeech();
  }, []);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      clearPlaybackHandles();
    };
  }, [clearPlaybackHandles]);

  // Reset player state whenever lesson switches
  useEffect(() => {
    clearPlaybackHandles();
    setIsPlaying(false);
    setSceneIndex(0);
    setStepIndex(0);
    setActiveSpokenText('');
    setQuizSelected(null);
  }, [activeLesson.id, clearPlaybackHandles]);

  const playFromPoint = useCallback(
    (lesson: VideoStudioLesson, startScene: number, startStep: number) => {
      clearPlaybackHandles();
      const myRunId = runIdRef.current;
      setIsPlaying(true);

      const speakStep = (sIdx: number, stIdx: number) => {
        if (runIdRef.current !== myRunId) return;

        const sceneMeta = VIDEO_SCENE_META[sIdx];
        const steps = buildSceneNarrationSteps(lesson, sIdx, speechRateRef.current);

        // If Prof. Khalid uploaded/recorded custom audio for this scene, play it instead of TTS
        const customAudioForScene =
          stIdx === 0 && !mutedRef.current && sceneMeta
            ? resolvedSceneAudioRef.current[sceneMeta.type] || lesson.sceneAudio?.[sceneMeta.type]
            : undefined;

        if (customAudioForScene) {
          setSceneIndex(sIdx);
          setStepIndex(0);
          setPlayingCustomAudio(true);
          setActiveSpokenText(`🎙️ Prof. Khalid erklärt: ${sceneMeta.labelDe}`);

          const finishCustomScene = () => {
            if (runIdRef.current !== myRunId) return;
            setPlayingCustomAudio(false);
            if (sIdx >= VIDEO_SCENE_META.length - 1) {
              setIsPlaying(false);
              setActiveSpokenText('');
              return;
            }
            const nextScene = sIdx + 1;
            setSceneIndex(nextScene);
            setStepIndex(0);
            timerRef.current = window.setTimeout(() => {
              speakStep(nextScene, 0);
            }, 520);
          };

          const played = playCustomSceneAudio(customAudioForScene, {
            playbackRate: speechRateRef.current === SLOW_GERMAN_SPEECH_RATE ? 0.85 : 1.0,
            onEnd: ({ errored }) => {
              if (runIdRef.current !== myRunId) return;
              if (errored) {
                setPlayingCustomAudio(false);
                // Fall back seamlessly to German TTS if the audio clip failed to decode
                timerRef.current = window.setTimeout(() => {
                  if (runIdRef.current === myRunId) {
                    const fallbackSteps = buildSceneNarrationSteps(lesson, sIdx, speechRateRef.current);
                    if (fallbackSteps.length > 0) {
                      speakTtsStep(sIdx, 0, fallbackSteps);
                    }
                  }
                }, 120);
                return;
              }
              finishCustomScene();
            },
          });

          if (played) return;
          setPlayingCustomAudio(false);
        }

        speakTtsStep(sIdx, stIdx, steps);
      };

      const speakTtsStep = (
        sIdx: number,
        stIdx: number,
        steps: ReturnType<typeof buildSceneNarrationSteps>
      ) => {
        if (runIdRef.current !== myRunId) return;

        if (stIdx >= steps.length) {
          if (sIdx < VIDEO_SCENE_META.length - 1) {
            const nextScene = sIdx + 1;
            setSceneIndex(nextScene);
            setStepIndex(0);
            timerRef.current = window.setTimeout(() => {
              speakStep(nextScene, 0);
            }, 520);
          } else {
            setIsPlaying(false);
            setActiveSpokenText('');
          }
          return;
        }

        const currentStep = steps[stIdx];
        setSceneIndex(sIdx);
        setStepIndex(stIdx);
        setPlayingCustomAudio(false);
        setActiveSpokenText(currentStep.textDe);

        const advance = () => {
          if (runIdRef.current !== myRunId) return;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          // After reading the quiz prompt on Scene 4, pause automatically so learner can click an answer
          if (sIdx === VIDEO_SCENE_META.length - 1) {
            setIsPlaying(false);
            setActiveSpokenText('');
            return;
          }
          timerRef.current = window.setTimeout(() => {
            speakStep(sIdx, stIdx + 1);
          }, 420);
        };

        if (mutedRef.current) {
          stopGermanSpeech();
          timerRef.current = window.setTimeout(advance, currentStep.fallbackDurationMs);
          return;
        }

        let settled = false;
        const startedAt = Date.now();

        const scheduleFallback = () => {
          if (settled || runIdRef.current !== myRunId) return;
          settled = true;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          const remaining = Math.max(1000, currentStep.fallbackDurationMs - (Date.now() - startedAt));
          timerRef.current = window.setTimeout(advance, remaining);
        };

        // Safety watchdog in case a browser/headless engine never fires onend
        timerRef.current = window.setTimeout(() => {
          if (settled || runIdRef.current !== myRunId) return;
          settled = true;
          advance();
        }, Math.max(currentStep.fallbackDurationMs + 3000, 5200));

        const started = speakGermanText(currentStep.textDe, {
          rate: speechRateRef.current,
          voiceURI: selectedVoiceURIRef.current || null,
          onUtteranceCreated: (utterance) => {
            activeUtteranceRef.current = utterance;
          },
          onEnd: ({ elapsedMs, errored }) => {
            activeUtteranceRef.current = null;
            if (settled || runIdRef.current !== myRunId) return;
            if (errored || elapsedMs < 450) {
              scheduleFallback();
              return;
            }
            settled = true;
            advance();
          },
        });

        if (!started) {
          scheduleFallback();
        }
      };

      speakStep(startScene, startStep);
    },
    [clearPlaybackHandles]
  );

  const handleTogglePlay = () => {
    if (isPlaying) {
      clearPlaybackHandles();
      setIsPlaying(false);
      return;
    }
    playFromPoint(activeLesson, sceneIndex, stepIndex);
  };

  const handleRestart = () => {
    setQuizSelected(null);
    playFromPoint(activeLesson, 0, 0);
  };

  const handleJumpScene = (targetScene: number) => {
    const clamped = Math.max(0, Math.min(VIDEO_SCENE_META.length - 1, targetScene));
    if (clamped !== 4) {
      setQuizSelected(null);
    }
    if (isPlaying) {
      playFromPoint(activeLesson, clamped, 0);
    } else {
      clearPlaybackHandles();
      setSceneIndex(clamped);
      setStepIndex(0);
      setActiveSpokenText('');
    }
  };

  const handleChangeSpeechRate = (nextRate: VideoSpeechRate) => {
    setSpeechRate(nextRate);
    speechRateRef.current = nextRate;
    if (isPlaying) {
      playFromPoint(activeLesson, sceneIndex, stepIndex);
    }
  };

  const handleChangeVoice = (nextVoiceURI: string) => {
    selectVoiceURI(nextVoiceURI);
    selectedVoiceURIRef.current = nextVoiceURI;
    if (isPlaying) {
      playFromPoint(activeLesson, sceneIndex, stepIndex);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    mutedRef.current = nextMuted;
    if (isPlaying) {
      playFromPoint(activeLesson, sceneIndex, stepIndex);
    } else if (nextMuted) {
      clearPlaybackHandles();
    }
  };

  const handleSpeakSingleSentence = (textDe: string) => {
    if (isPlaying) {
      clearPlaybackHandles();
      setIsPlaying(false);
    }
    if (mutedRef.current) return;
    setActiveSpokenText(textDe);
    speakGermanText(textDe, {
      rate: speechRateRef.current,
      voiceURI: selectedVoiceURIRef.current || null,
      onUtteranceCreated: (utterance) => {
        activeUtteranceRef.current = utterance;
      },
      onEnd: () => {
        activeUtteranceRef.current = null;
        setActiveSpokenText('');
      },
    });
  };

  const handleSelectLessonCard = (lessonId: string) => {
    if (!isPreviewItemByIdUnlocked(lessonId, freePreviewLessonId, hasFullAccess || Boolean(previewLesson))) {
      onRequireAuth?.(
        'لفتح جميع دروس الفيديو (A1–B2)، أدخل اسمك فقط / Für alle weiteren Video-Lektionen gib einfach deinen Namen ein.'
      );
      return;
    }
    setSelectedLessonId(lessonId);
  };

  const handleSelectNextLesson = () => {
    if (isGuestPreview) {
      onRequireAuth?.(
        'لفتح الدرس التالي وجميع دروس الفيديو (A1–B2)، أدخل اسمك فقط / Für die nächste Video-Lektion gib einfach deinen Namen ein.'
      );
      return;
    }
    const idx = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx >= 0 && allLessons.length > 1) {
      const next = allLessons[(idx + 1) % allLessons.length];
      setSelectedLessonId(next.id);
    }
  };

  const currentSceneSteps = useMemo(
    () => buildSceneNarrationSteps(activeLesson, sceneIndex, speechRate),
    [activeLesson, sceneIndex, speechRate]
  );
  const progressPercent = computeVideoProgressPercent(
    sceneIndex,
    stepIndex,
    currentSceneSteps.length
  );
  const currentSceneMeta = VIDEO_SCENE_META[sceneIndex] ?? VIDEO_SCENE_META[0];
  const arabicSceneExplanation = getArabicExplanationForScene(activeLesson, sceneIndex);
  const quizResult =
    quizSelected !== null ? evaluateVideoQuizAnswer(activeLesson.quiz, quizSelected) : null;

  const isVertical = aspectRatio === '9:16';

  return (
    <div className="space-y-6" data-testid="video-studio-root">
      {/* Studio Header & Lesson Picker (hidden in single-lesson Admin preview mode) */}
      {!previewLesson && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#0B1426] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GoGermany Video-Lernstudio</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1426]">
                Interaktive Video-Lektionen (A1–B2)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Animierte Erklärvideos mit natürlicher deutscher Sprachausgabe (0.95x &amp; 0.8x zum Nachsprechen),
                Prüfungs-Tipps und Abschluss-Quiz – direkt im Browser.
              </p>
              <p dir="rtl" lang="ar" className="text-xs sm:text-sm font-medium text-slate-600">
                دروس فيديو تعليمية تفاعلية مع نطق ألماني واضح (سرعة عادية وبطيئة للترديد) وشرح عربي مفصول أسفل اللوحة.
              </p>
            </div>

            {/* Level Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0" role="group" aria-label="Video-Niveau filtern">
              <button
                type="button"
                data-testid="video-filter-alle"
                onClick={() => setLevelFilter('alle')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  levelFilter === 'alle'
                    ? 'bg-[#0B1426] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Alle ({allLessons.length})
              </button>
              {availableLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  data-testid={`video-filter-${lvl}`}
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#C81E1E] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {isGuestPreview && (
            <div
              data-testid="video-guest-preview-banner"
              className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="text-xs font-extrabold text-emerald-800">
                  {FREE_PREVIEW_BADGE.combined}
                </p>
                <p dir="rtl" lang="ar" className="text-right text-sm font-bold text-slate-900 sm:text-left">
                  يمكنك مشاهدة درس الفيديو الأول مجاناً بدون تسجيل. لفتح باقي الدروس أدخل اسمك فقط.
                </p>
                <p className="text-xs text-slate-600">
                  Das 1. Video ist kostenlos testbar. Für alle weiteren Videos (A1–B2) gib einfach deinen Namen ein.
                </p>
              </div>
              {onRequireAuth && (
                <button
                  type="button"
                  data-testid="video-preview-login-btn"
                  onClick={() => onRequireAuth()}
                  className="shrink-0 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-extrabold text-[#FBBF24] hover:bg-[#162647] transition whitespace-nowrap cursor-pointer"
                >
                  دخول بالاسم / Mit Namen anmelden
                </button>
              )}
            </div>
          )}

          {/* Video Lesson Cards Grid */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredLessons.map((lesson) => {
              const selected = lesson.id === activeLesson.id;
              const isFreePreviewCard = isGuestPreview && lesson.id === freePreviewLessonId;
              const isLockedCard =
                isGuestPreview &&
                !isPreviewItemByIdUnlocked(lesson.id, freePreviewLessonId, hasFullAccess);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  data-testid={`video-lesson-card-${lesson.id}`}
                  data-locked={isLockedCard ? 'true' : 'false'}
                  onClick={() => handleSelectLessonCard(lesson.id)}
                  className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition cursor-pointer ${
                    selected
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-md ring-2 ring-[#FBBF24]/70'
                      : isLockedCard
                        ? 'border-slate-200 bg-slate-50/75 text-slate-700 hover:border-amber-400 hover:bg-amber-50/40'
                        : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-[#0B1426]/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                          selected
                            ? 'bg-[#FBBF24] text-[#0B1426]'
                            : 'bg-[#0B1426] text-[#FBBF24]'
                        }`}
                      >
                        {lesson.level}
                      </span>
                      {isFreePreviewCard && (
                        <span
                          data-testid="video-free-preview-badge"
                          className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-300"
                        >
                          {FREE_PREVIEW_BADGE.combined}
                        </span>
                      )}
                      {isLockedCard && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700">
                          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Login</span>
                        </span>
                      )}
                      {lesson.source === 'ai-generated' && !isLockedCard && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            selected
                              ? 'bg-emerald-500/20 text-emerald-200'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Neu · Prof. Khalid</span>
                        </span>
                      )}
                    </div>
                    <span
                      className={`font-mono text-[11px] font-semibold shrink-0 ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {lesson.durationLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold leading-snug" dir="ltr" lang="de">
                    {lesson.titleDe}
                  </p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`mt-1 text-xs leading-relaxed ${
                      selected ? 'text-[#FDE68A]' : 'text-slate-600'
                    }`}
                  >
                    {lesson.titleAr}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Interactive Video Player Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-5">
        {/* Format & Audio Bar Above Stage */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#C81E1E] px-2 py-0.5 text-[11px] font-extrabold text-white">
                {activeLesson.level}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0B1426] truncate" dir="ltr" lang="de">
                {activeLesson.titleDe}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-500" dir="ltr" lang="de">
              {activeLesson.subtitleDe}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Aspect Ratio Toggle: 16:9 vs 9:16 */}
            <div
              role="group"
              aria-label="Videoformat wählen"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs"
            >
              <button
                type="button"
                data-testid="video-aspect-16-9"
                onClick={() => setAspectRatio('16:9')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                  aspectRatio === '16:9'
                    ? 'bg-[#0B1426] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>16:9</span>
              </button>
              <button
                type="button"
                data-testid="video-aspect-9-16"
                onClick={() => setAspectRatio('9:16')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                  aspectRatio === '9:16'
                    ? 'bg-[#0B1426] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>9:16</span>
              </button>
            </div>

            {/* Speech Speed Toggle: 0.95x Normal / 0.8x Langsam */}
            <div
              role="group"
              aria-label="Sprechgeschwindigkeit wählen"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs"
            >
              <button
                type="button"
                data-testid="video-speed-095"
                onClick={() => handleChangeSpeechRate(DEFAULT_GERMAN_SPEECH_RATE)}
                className={`rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                  speechRate === DEFAULT_GERMAN_SPEECH_RATE
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                0.95x Normal
              </button>
              <button
                type="button"
                data-testid="video-speed-08"
                onClick={() => handleChangeSpeechRate(SLOW_GERMAN_SPEECH_RATE)}
                className={`rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                  speechRate === SLOW_GERMAN_SPEECH_RATE
                    ? 'bg-[#FBBF24] text-[#0B1426] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                0.8x Langsam
              </button>
            </div>

            {germanVoices.length > 1 && (
              <select
                aria-label="Deutsche Stimme wählen"
                data-testid="video-voice-select"
                value={selectedVoiceURI}
                onChange={(e) => handleChangeVoice(e.target.value)}
                className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs focus:border-[#0B1426] focus:outline-none cursor-pointer"
              >
                {germanVoices.map((voice) => (
                  <option key={voice.voiceURI} value={voice.voiceURI}>
                    {formatVoiceLabel(voice)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* === GERMAN VIDEO STAGE (STRICTLY LTR) === */}
        <div
          dir="ltr"
          lang="de"
          data-testid="video-german-stage"
          data-aspect={aspectRatio}
          className={`relative mx-auto w-full rounded-2xl border-2 border-[#1E335A] bg-gradient-to-br from-[#081224] via-[#0F1E3A] to-[#162B52] text-white shadow-xl flex flex-col justify-between transition-all duration-300 ${
            isVertical
              ? 'max-w-[390px] min-h-[600px] p-4 sm:p-5'
              : 'min-h-[380px] sm:min-h-[430px] p-5 sm:p-7'
          }`}
        >
          {/* Stage Top Studio HUD */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <BrandLogo variant="dark" size="sm" />
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${
                  LEVEL_BADGE_CLASSES[activeLesson.level]
                }`}
              >
                {activeLesson.level}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isPlaying && !muted && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[11px] font-bold text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {playingCustomAudio
                      ? '🎙️ Prof. Khalid Audio'
                      : `de-DE · ${speechRate === SLOW_GERMAN_SPEECH_RATE ? '0.8x' : '0.95x'}`}
                  </span>
                </span>
              )}
              <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FBBF24]">
                Szene {sceneIndex + 1} / {VIDEO_SCENE_META.length}
              </span>
            </div>
          </div>

          {/* Animated Scene Canvas */}
          <div className="flex-1 flex flex-col justify-center py-5">
            <AnimatePresence mode="wait">
              {sceneIndex === 0 && (
                <motion.div
                  key={`scene-intro-${activeLesson.id}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="text-center space-y-4 max-w-2xl mx-auto"
                >
                  <div className="flex justify-center">
                    <div className="relative rounded-full p-1.5 bg-gradient-to-tr from-[#C81E1E] via-[#FBBF24] to-emerald-400 shadow-[0_0_28px_rgba(251,191,36,0.35)]">
                      <img
                        src={LOGO_SRC}
                        alt="GoGermany Logo"
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 border-[#0B1426]"
                      />
                    </div>
                  </div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FBBF24]">
                    GoGermany Video-Lektion · Niveau {activeLesson.level}
                  </p>
                  <h4
                    className={`font-display font-extrabold tracking-tight text-white ${
                      isVertical ? 'text-xl leading-snug' : 'text-2xl sm:text-3xl leading-tight'
                    }`}
                  >
                    {activeLesson.intro.headlineDe}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {activeLesson.intro.taglineDe}
                  </p>
                  {!isPlaying && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-2.5 text-sm font-extrabold text-[#0B1426] shadow-lg hover:bg-amber-300 transition cursor-pointer"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>Video-Lektion jetzt starten</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {sceneIndex === 1 && (
                <motion.div
                  key={`scene-grammar-${activeLesson.id}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 max-w-3xl mx-auto w-full"
                >
                  <div className="flex items-center gap-2 text-[#FBBF24]">
                    <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      Grammatik &amp; Struktur-Regel
                    </span>
                  </div>
                  <h4 className={`font-display font-extrabold text-white ${isVertical ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
                    {activeLesson.grammar.headingDe}
                  </h4>
                  <div className="rounded-xl border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-4 py-3 font-mono text-xs sm:text-sm font-bold text-[#FDE68A]">
                    {activeLesson.grammar.formulaDe}
                  </div>
                  <ul className="space-y-2.5">
                    {activeLesson.grammar.rulePointsDe.map((point, idx) => {
                      const activePoint = isPlaying && stepIndex === idx;
                      return (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition ${
                            activePoint
                              ? 'border-[#FBBF24] bg-white/15 text-white shadow-md'
                              : 'border-white/10 bg-white/[0.05] text-slate-100'
                          }`}
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FBBF24] text-[11px] font-extrabold text-[#0B1426]">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}

              {sceneIndex === 2 && (
                <motion.div
                  key={`scene-examples-${activeLesson.id}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-3.5 max-w-3xl mx-auto w-full"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`font-display font-extrabold text-[#FBBF24] ${isVertical ? 'text-base' : 'text-lg sm:text-xl'}`}>
                      {activeLesson.examples.headingDe}
                    </h4>
                    <span className="text-[11px] font-semibold text-slate-300">
                      Klicke 🔊 zum Nachsprechen
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {activeLesson.examples.sentences.map((sent, idx) => {
                      const isCurrentSpoken = isPlaying && stepIndex === idx;
                      return (
                        <div
                          key={sent.id}
                          className={`rounded-xl border p-3 sm:p-3.5 transition ${
                            isCurrentSpoken
                              ? 'border-[#FBBF24] bg-white/15 shadow-[0_0_20px_rgba(251,191,36,0.22)]'
                              : 'border-white/12 bg-white/[0.06] hover:bg-white/[0.1]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2.5">
                            <p className={`${isVertical ? 'text-xs' : 'text-sm sm:text-base'} font-semibold leading-relaxed text-white`}>
                              <span className="mr-2 font-mono text-xs font-bold text-[#FBBF24]">
                                {idx + 1}.
                              </span>
                              <span>{sent.prefixDe}</span>
                              <mark
                                className={`rounded-md px-1.5 py-0.5 font-extrabold ${
                                  HIGHLIGHT_CLASSES[sent.highlightColor]
                                }`}
                              >
                                {sent.highlightDe}
                              </mark>
                              <span>{sent.suffixDe}</span>
                            </p>
                            <button
                              type="button"
                              onClick={() => handleSpeakSingleSentence(sent.fullDe)}
                              aria-label={`Satz ${idx + 1} anhören`}
                              className="shrink-0 rounded-lg border border-white/20 bg-white/10 p-1.5 text-[#FBBF24] hover:bg-[#FBBF24] hover:text-[#0B1426] transition cursor-pointer"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          {sent.noteDe && (
                            <p className="mt-1.5 pl-5 text-[11px] font-medium text-slate-300">
                              Hinweis: {sent.noteDe}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {sceneIndex === 3 && (
                <motion.div
                  key={`scene-exam-tip-${activeLesson.id}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 max-w-3xl mx-auto w-full"
                >
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#FBBF24]/50 bg-[#FBBF24]/15 px-3 py-1 text-xs font-extrabold text-[#FBBF24]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>{activeLesson.examTip.examBadgeDe}</span>
                  </div>
                  <h4 className={`font-display font-extrabold text-white ${isVertical ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
                    {activeLesson.examTip.tipTitleDe}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {activeLesson.examTip.tipBodyDe}
                  </p>
                  <div className={`grid gap-3 ${isVertical ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-300">
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Häufiger Fehler</span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm font-semibold text-rose-100">
                        {activeLesson.examTip.mistakeDe}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-400/45 bg-emerald-500/15 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Besser in der Prüfung</span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm font-semibold text-emerald-100">
                        {activeLesson.examTip.correctDe}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {sceneIndex === 4 && (
                <motion.div
                  key={`scene-quiz-${activeLesson.id}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 max-w-3xl mx-auto w-full"
                >
                  <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-extrabold text-emerald-200">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Abschluss-Quiz · Teste dich direkt!</span>
                  </div>
                  <h4 className={`font-display font-extrabold text-white ${isVertical ? 'text-base' : 'text-lg sm:text-xl'}`}>
                    {activeLesson.quiz.questionDe}
                  </h4>

                  <div className="space-y-2.5">
                    {activeLesson.quiz.options.map((opt, idx) => {
                      const isChosen = quizSelected === idx;
                      const isCorrectOption = idx === activeLesson.quiz.correctIndex;
                      let btnClasses =
                        'border-white/20 bg-white/[0.07] text-white hover:border-[#FBBF24] hover:bg-white/15';
                      if (quizSelected !== null) {
                        if (isCorrectOption) {
                          btnClasses =
                            'border-emerald-400 bg-emerald-500/25 text-emerald-100 ring-1 ring-emerald-400';
                        } else if (isChosen) {
                          btnClasses =
                            'border-rose-400 bg-rose-500/25 text-rose-100 ring-1 ring-rose-400';
                        } else {
                          btnClasses = 'border-white/10 bg-white/[0.03] text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          data-testid={`video-quiz-option-${idx}`}
                          onClick={() => setQuizSelected(idx)}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${btnClasses}`}
                        >
                          <span>
                            <span className="mr-2 font-mono font-extrabold text-[#FBBF24]">
                              {String.fromCharCode(65 + idx)})
                            </span>
                            {opt}
                          </span>
                          {quizSelected !== null && isCorrectOption && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                          )}
                          {quizSelected !== null && isChosen && !isCorrectOption && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizResult && (
                    <div
                      data-testid="video-quiz-feedback"
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        quizResult.isCorrect
                          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
                          : 'border-amber-400/50 bg-amber-500/20 text-amber-100'
                      }`}
                    >
                      <p className="text-xs sm:text-sm font-extrabold">
                        {quizResult.isCorrect
                          ? 'Richtig gelöst! Starke Leistung!'
                          : 'Fast! Schau dir die richtige Antwort oben an:'}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {activeLesson.quiz.explanationDe}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleRestart}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25 transition cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Video wiederholen</span>
                        </button>
                        {!previewLesson && allLessons.length > 1 && (
                          <button
                            type="button"
                            onClick={handleSelectNextLesson}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3 py-1.5 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 transition cursor-pointer"
                          >
                            <span>Nächstes Video</span>
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Live German Subtitle / Spoken Caption Strip */}
          <div className="border-t border-white/10 pt-3 min-h-[42px] flex items-center justify-between gap-3">
            <p className="text-xs text-slate-200 leading-snug line-clamp-2">
              {activeSpokenText ? (
                <>
                  <span className="mr-1.5 font-extrabold text-[#FBBF24]">Sprecher (DE):</span>
                  <span>{activeSpokenText}</span>
                </>
              ) : (
                <span className="text-slate-400">
                  Tippe auf „Abspielen“, um alle 5 Szenen automatisch mit deutscher Stimme anzuhören.
                </span>
              )}
            </p>
            <span className="shrink-0 font-mono text-[11px] font-bold text-slate-300 tabular-nums">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* === PLAYER CONTROLS & TIMELINE === */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
          {/* Progress Bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              data-testid="video-progress-bar"
              className="h-full rounded-full bg-gradient-to-r from-[#C81E1E] via-[#FBBF24] to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Transport Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="video-play-pause-btn"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1426] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#162647] transition cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#FBBF24] fill-current" aria-hidden="true" />
                    <span>Abspielen</span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="video-restart-btn"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neustart</span>
              </button>

              <button
                type="button"
                data-testid="video-mute-btn"
                onClick={handleToggleMute}
                aria-label={muted ? 'Ton einschalten' : 'Ton ausschalten'}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  muted
                    ? 'border-rose-300 bg-rose-50 text-rose-800'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {muted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ton Aus</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Ton An</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={sceneIndex === 0}
                onClick={() => handleJumpScene(sceneIndex - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zurück</span>
              </button>
              <button
                type="button"
                disabled={sceneIndex === VIDEO_SCENE_META.length - 1}
                onClick={() => handleJumpScene(sceneIndex + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <span>Weiter</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 5 Scene Direct Jump Buttons */}
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5" role="tablist" aria-label="Video-Szenen">
            {VIDEO_SCENE_META.map((scene) => {
              const active = scene.index === sceneIndex;
              return (
                <button
                  key={scene.type}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`video-scene-btn-${scene.index}`}
                  onClick={() => handleJumpScene(scene.index)}
                  className={`rounded-lg border px-2.5 py-2 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <p className="text-[11px] font-extrabold truncate" dir="ltr" lang="de">
                    {scene.labelDe}
                  </p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`mt-0.5 text-[10px] font-semibold truncate ${
                      active ? 'text-[#FBBF24]' : 'text-slate-500'
                    }`}
                  >
                    {scene.labelAr}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* === SEPARATE ARABIC EXPLANATION PANEL BELOW GERMAN BOARD (STRICTLY RTL) === */}
        <div
          dir="rtl"
          lang="ar"
          data-testid="video-arabic-panel"
          className="rounded-2xl border-2 border-amber-200/80 bg-gradient-to-l from-amber-50/90 via-white to-slate-50 p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/70 pb-2.5">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1426]">
              <span className="rounded-md bg-[#0B1426] px-2 py-0.5 text-xs text-[#FBBF24]">
                الشرح بالعربية
              </span>
              <span>{currentSceneMeta.labelAr}</span>
            </span>
            <span className="text-xs font-bold text-amber-900">
              {activeLesson.titleAr}
            </span>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 font-medium">
            {arabicSceneExplanation}
          </p>

          {/* Clean RTL Arabic translations for Scene 2 example sentences (never mixed inside LTR board) */}
          {sceneIndex === 2 && (
            <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
              {activeLesson.examples.sentences.map((sent, idx) => {
                const activeSent = isPlaying && stepIndex === idx;
                return (
                  <div
                    key={`${sent.id}-ar`}
                    className={`rounded-xl border px-3 py-2 text-xs sm:text-sm transition ${
                      activeSent
                        ? 'border-amber-500 bg-amber-100/70 text-[#0B1426] font-bold'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <span className="ml-1.5 inline-block rounded bg-[#0B1426] px-1.5 py-0.5 text-[10px] font-extrabold text-[#FBBF24]">
                      {idx + 1}
                    </span>
                    <span>{sent.ar}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Clean RTL Arabic feedback after answering Quiz on Scene 4 */}
          {sceneIndex === 4 && quizResult && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-emerald-950">
              {activeLesson.quiz.explanationAr}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

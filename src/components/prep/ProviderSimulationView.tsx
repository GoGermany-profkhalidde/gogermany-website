import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import { getExamProviderSpec, PROVIDER_LIST } from '../../data/examProviders';
import {
  EXTENDED_LISTENING_LESSONS,
  EXTENDED_READING_LESSONS,
  SPEAKING_TASKS,
  WRITING_TASKS,
} from '../../data/prepModulesData';
import {
  requestWritingAiEvaluation,
  synthesizeTtsAudio,
} from '../../utils/apiClient';
import { evaluateProviderSimulation } from '../../utils/prepAnalytics';
import { pickText, t } from '../../utils/i18n';
import type {
  ExamProvider,
  ExamSimulationRecord,
  Exercise,
  PrepLevel,
  SimulationModuleResult,
  Sprachbausteine1Exercise,
  UiLanguage,
  WritingAiEvaluation,
} from '../../types/exam';

interface ProviderSimulationViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  authToken?: string | null;
  allExercises: Exercise[];
  onChangeProvider: (provider: ExamProvider) => void;
  onSaveSimulation: (record: ExamSimulationRecord) => void;
  onBack: () => void;
}

type SimMode = 'complete' | 'lesen' | 'hoeren' | 'sprachbausteine' | 'schreiben';

export const ProviderSimulationView: React.FC<ProviderSimulationViewProps> = ({
  level,
  provider,
  lang,
  authToken,
  allExercises,
  onChangeProvider,
  onSaveSimulation,
  onBack,
}) => {
  const spec = getExamProviderSpec(provider, level);

  const [mode, setMode] = useState<SimMode>('complete');
  const [phase, setPhase] = useState<'setup' | 'running' | 'finished'>('setup');
  const [secondsLeft, setSecondsLeft] = useState(spec.totalDurationMinutes * 60);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(
    spec.totalDurationMinutes * 60
  );

  // Answers state
  const [readingAnswers, setReadingAnswers] = useState<Record<number, string>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, string>>({});
  const [sbAnswers, setSbAnswers] = useState<Record<number, string>>({});
  const [writingText, setWritingText] = useState('');

  // Strict listening state (transcript NEVER shown during simulation)
  const [playsUsed, setPlaysUsed] = useState(0);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioBlobUrlRef = useRef<string | null>(null);

  // Result state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [writingAiEval, setWritingAiEval] = useState<WritingAiEvaluation | null>(null);
  const [finalRecord, setFinalRecord] = useState<ExamSimulationRecord | null>(null);
  const [finalSummary, setFinalSummary] = useState<{ de: string; ar: string } | null>(null);

  const readingSet = useMemo(() => {
    const exact = EXTENDED_READING_LESSONS.find(
      (r) => r.level === level && r.providers.includes(provider)
    );
    return exact ?? EXTENDED_READING_LESSONS.find((r) => r.level === level)!;
  }, [level, provider]);

  const listeningSet = useMemo(() => {
    const exact = EXTENDED_LISTENING_LESSONS.find(
      (l) => l.level === level && l.providers.includes(provider)
    );
    return exact ?? EXTENDED_LISTENING_LESSONS.find((l) => l.level === level)!;
  }, [level, provider]);

  const writingSet = useMemo(() => {
    const exact = WRITING_TASKS.find(
      (w) => w.level === level && w.providers.includes(provider)
    );
    return exact ?? WRITING_TASKS.find((w) => w.level === level)!;
  }, [level, provider]);

  const speakingSet = useMemo(() => {
    const exact = SPEAKING_TASKS.find(
      (s) => s.level === level && s.providers.includes(provider)
    );
    return exact ?? SPEAKING_TASKS.find((s) => s.level === level);
  }, [level, provider]);

  const sbSet = useMemo(() => {
    return allExercises.find(
      (e): e is Sprachbausteine1Exercise =>
        e.level === level && e.category === 'sprachbausteine-1'
    );
  }, [allExercises, level]);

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
    setIsPlayingAudio(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioBlobUrlRef.current) URL.revokeObjectURL(audioBlobUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'running' || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, secondsLeft]);

  const startSimulation = (chosenMode: SimMode) => {
    stopAudio();
    setMode(chosenMode);
    const modSpec = spec.modules.find((m) => m.id === chosenMode);
    const durationMin =
      chosenMode === 'complete'
        ? spec.totalDurationMinutes
        : modSpec?.durationMinutes ?? 30;
    const secs = durationMin * 60;
    setTotalDurationSeconds(secs);
    setSecondsLeft(secs);
    setReadingAnswers({});
    setListeningAnswers({});
    setSbAnswers({});
    setWritingText('');
    setPlaysUsed(0);
    setWritingAiEval(null);
    setFinalRecord(null);
    setFinalSummary(null);
    setPhase('running');
  };

  const handlePlayStrictAudio = async () => {
    if (playsUsed >= listeningSet.maxPlaysExam || isPlayingAudio || isLoadingAudio) return;

    const fallbackSpeech = () => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      let idx = 0;
      setIsPlayingAudio(true);
      const next = () => {
        if (idx >= listeningSet.transcript.length) {
          setIsPlayingAudio(false);
          return;
        }
        const u = new SpeechSynthesisUtterance(listeningSet.transcript[idx].line);
        u.lang = 'de-DE';
        u.rate = 0.96;
        u.onend = () => {
          idx += 1;
          next();
        };
        u.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(u);
      };
      next();
    };

    if (audioBlobUrlRef.current) {
      const audio = new Audio(audioBlobUrlRef.current);
      audioRef.current = audio;
      setPlaysUsed((p) => p + 1);
      setIsPlayingAudio(true);
      audio.onended = () => setIsPlayingAudio(false);
      audio.play().catch(() => {
        setIsPlayingAudio(false);
        fallbackSpeech();
      });
      return;
    }

    setIsLoadingAudio(true);
    try {
      const res = await synthesizeTtsAudio({
        transcript: listeningSet.transcript,
        speakers: listeningSet.speakers,
      });
      const bytes = Uint8Array.from(atob(res.audioBase64), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: res.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);
      audioBlobUrlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      setPlaysUsed((p) => p + 1);
      setIsPlayingAudio(true);
      audio.onended = () => setIsPlayingAudio(false);
      await audio.play();
    } catch {
      setPlaysUsed((p) => p + 1);
      fallbackSpeech();
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handleFinishSimulation = async () => {
    stopAudio();
    setIsSubmitting(true);
    const modules: SimulationModuleResult[] = [];

    if (mode === 'complete' || mode === 'lesen') {
      const score = readingSet.questions.reduce(
        (s, q) => s + (readingAnswers[q.number] === q.correct ? 1 : 0),
        0
      );
      const max = readingSet.questions.length;
      const pct = max > 0 ? Math.round((score / max) * 100) : 0;
      modules.push({
        moduleId: 'lesen',
        label: 'Lesen',
        score,
        maxScore: max,
        percentage: pct,
        passed: pct >= 60,
      });
    }

    if ((mode === 'complete' || mode === 'sprachbausteine') && spec.includesSprachbausteine && sbSet) {
      const score = sbSet.gaps.reduce(
        (s, g) => s + (sbAnswers[g.number] === g.correct ? 1 : 0),
        0
      );
      const max = sbSet.gaps.length;
      const pct = max > 0 ? Math.round((score / max) * 100) : 0;
      modules.push({
        moduleId: 'sprachbausteine',
        label: 'Sprachbausteine',
        score,
        maxScore: max,
        percentage: pct,
        passed: pct >= 60,
      });
    }

    if (mode === 'complete' || mode === 'hoeren') {
      const score = listeningSet.questions.reduce(
        (s, q) => s + (listeningAnswers[q.number] === q.correct ? 1 : 0),
        0
      );
      const max = listeningSet.questions.length;
      const pct = max > 0 ? Math.round((score / max) * 100) : 0;
      modules.push({
        moduleId: 'hoeren',
        label: 'Hören',
        score,
        maxScore: max,
        percentage: pct,
        passed: pct >= 60,
      });
    }

    if (mode === 'complete' || mode === 'schreiben') {
      const wordCount = writingText.trim()
        ? writingText.trim().split(/\s+/).filter(Boolean).length
        : 0;
      let pct = 0;
      if (writingText.trim().length >= 25) {
        try {
          const { evaluation } = await requestWritingAiEvaluation(
            {
              taskId: `sim-${provider}-${level}-${writingSet.id}`,
              level,
              provider,
              taskTitle: writingSet.title,
              situation: writingSet.situation,
              topic: writingSet.topic,
              instructions: writingSet.instructions,
              contentPoints: writingSet.contentPoints,
              register: writingSet.register,
              minWords: writingSet.minWords,
              studentText: writingText,
            },
            authToken
          );
          setWritingAiEval(evaluation);
          pct = evaluation.estimatedPercentage;
        } catch {
          // Graceful local fallback if AI endpoint unavailable
          pct = Math.min(85, Math.round((wordCount / Math.max(1, writingSet.minWords)) * 70));
        }
      }
      modules.push({
        moduleId: 'schreiben',
        label: 'Schreiben',
        score: pct,
        maxScore: 100,
        percentage: pct,
        passed: pct >= 60,
        isAiEstimate: true,
      });
    }

    const graded = evaluateProviderSimulation({ provider, level, modules });
    const record: ExamSimulationRecord = {
      id: `sim_${Date.now()}`,
      level,
      provider,
      mode,
      completedAt: new Date().toISOString(),
      durationUsedSeconds: Math.max(1, totalDurationSeconds - secondsLeft),
      totalPercentage: graded.totalPercentage,
      passed: graded.passed,
      modules,
    };

    setFinalRecord(record);
    setFinalSummary({ de: graded.summaryDe, ar: graded.summaryAr });
    onSaveSimulation(record);
    setPhase('finished');
    setIsSubmitting(false);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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
            {t(lang, 'simulations')} — {spec.officialName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {t(lang, 'trainingMaterialNotice')}
          </p>
        </div>

        {phase === 'running' && (
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold whitespace-nowrap">
            <Clock className="w-4 h-4 text-[#FBBF24]" />
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
        )}
      </div>

      {/* SETUP SCREEN */}
      {phase === 'setup' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {t(lang, 'chooseProvider')}
            </div>
            <div className="flex flex-wrap gap-2">
              {PROVIDER_LIST.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChangeProvider(p.id)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold transition whitespace-nowrap ${
                    provider === p.id
                      ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/35'
                  }`}
                >
                  {p.label} {level}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#162647]/[0.04] border border-[#162647]/20 text-sm text-slate-800 space-y-1">
            <div className="font-bold text-[#162647]">{spec.officialName}</div>
            <div>{pickText(lang, spec.passingRule)}</div>
            <div className="text-xs text-slate-600 pt-1">
              {lang === 'ar'
                ? 'في وضع المحاكاة: المؤقت الرسمي مفعل، والنص الصوتي مخفي تماماً أثناء الاستماع.'
                : 'Simulationsregeln: Offizieller Timer aktiv, Hörtexte bleiben während der Prüfung strikt unsichtbar.'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => startSimulation('complete')}
              className="text-start p-5 rounded-2xl border-2 border-[#C81E1E] bg-[#C81E1E]/5 hover:bg-[#C81E1E]/10 transition space-y-1.5"
            >
              <div className="text-xs font-bold uppercase text-[#C81E1E]">
                {spec.totalDurationMinutes} min · {lang === 'ar' ? 'شامل' : 'Empfohlen'}
              </div>
              <div className="text-lg font-bold text-slate-900">
                {lang === 'ar'
                  ? `امتحان كامل (${spec.shortName})`
                  : `Komplette Prüfungssimulation (${spec.shortName})`}
              </div>
              <p className="text-xs text-slate-600">
                Lesen{spec.includesSprachbausteine ? ' + Sprachbausteine' : ''} + Hören + Schreiben
                {speakingSet ? ' (inkl. Sprechen-Hinweis)' : ''}
              </p>
            </button>

            <div className="p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="text-sm font-bold text-slate-900">
                {lang === 'ar' ? 'أو اختر وحدة واحدة فقط:' : 'Oder einzelnes Modul trainieren:'}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startSimulation('lesen')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
                >
                  {t(lang, 'reading')}
                </button>
                <button
                  type="button"
                  onClick={() => startSimulation('hoeren')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
                >
                  {t(lang, 'listening')}
                </button>
                {spec.includesSprachbausteine && sbSet && (
                  <button
                    type="button"
                    onClick={() => startSimulation('sprachbausteine')}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
                  >
                    {t(lang, 'sprachbausteine')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startSimulation('schreiben')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
                >
                  {t(lang, 'writing')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RUNNING SIMULATION */}
      {phase === 'running' && (
        <div className="space-y-6">
          {/* 1. LESEN */}
          {(mode === 'complete' || mode === 'lesen') && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                1. {t(lang, 'reading')} — {readingSet.passageTitle}
              </h2>
              <div className="space-y-3 text-sm text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                {readingSet.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="space-y-3">
                {readingSet.questions.map((q) => (
                  <div key={q.number} className="p-3.5 rounded-xl border border-slate-200 space-y-2">
                    <div className="text-sm font-semibold text-slate-900">
                      {q.number}. {q.prompt}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() =>
                            setReadingAnswers((prev) => ({ ...prev, [q.number]: opt.key }))
                          }
                          className={`px-3 py-2 rounded-lg border text-xs font-semibold transition ${
                            readingAnswers[q.number] === opt.key
                              ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/40'
                          }`}
                        >
                          {opt.key.toUpperCase()}) {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 2. SPRACHBAUSTEINE (only where official provider includes them) */}
          {(mode === 'complete' || mode === 'sprachbausteine') &&
            spec.includesSprachbausteine &&
            sbSet && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  2. {t(lang, 'sprachbausteine')} — {sbSet.title}
                </h2>
                <div className="text-sm text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="font-semibold">{sbSet.salutation}</div>
                  {sbSet.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <div>{sbSet.closing}</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sbSet.gaps.map((gap) => (
                    <div
                      key={gap.number}
                      className="p-3 rounded-xl border border-slate-200 space-y-2"
                    >
                      <div className="text-xs font-bold text-slate-700">Lücke {gap.number}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {gap.options.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() =>
                              setSbAnswers((prev) => ({ ...prev, [gap.number]: opt.key }))
                            }
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                              sbAnswers[gap.number] === opt.key
                                ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/40'
                            }`}
                          >
                            {opt.key}) {opt.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* 3. HÖREN (Strict: No Transcript Visible!) */}
          {(mode === 'complete' || mode === 'hoeren') && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {t(lang, 'listening')} — {listeningSet.title}
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Lock className="w-3.5 h-3.5 text-[#C81E1E]" />
                  {lang === 'ar'
                    ? `النص مخفي · التشغيل ${playsUsed}/${listeningSet.maxPlaysExam}`
                    : `Hörtext gesperrt · Abgespielt ${playsUsed}/${listeningSet.maxPlaysExam}×`}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#162647]/[0.04] border border-[#162647]/20 flex items-center gap-3">
                {!isPlayingAudio ? (
                  <button
                    type="button"
                    disabled={playsUsed >= listeningSet.maxPlaysExam || isLoadingAudio}
                    onClick={handlePlayStrictAudio}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] disabled:bg-slate-300 disabled:text-slate-600 whitespace-nowrap"
                  >
                    {isLoadingAudio ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    {playsUsed >= listeningSet.maxPlaysExam
                      ? lang === 'ar'
                        ? 'انتهى الحد المسموح'
                        : 'Abspiellimit erreicht'
                      : lang === 'ar'
                        ? 'تشغيل المقطع الصوتي'
                        : 'Audio abspielen'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopAudio}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 whitespace-nowrap"
                  >
                    <Square className="w-4 h-4" />
                    {lang === 'ar' ? 'إيقاف' : 'Stoppen'}
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {listeningSet.questions.map((q) => (
                  <div key={q.number} className="p-3.5 rounded-xl border border-slate-200 space-y-2">
                    <div className="text-sm font-semibold text-slate-900">
                      {q.number}. {q.prompt}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() =>
                            setListeningAnswers((prev) => ({ ...prev, [q.number]: opt.key }))
                          }
                          className={`px-3 py-2 rounded-lg border text-xs font-semibold transition ${
                            listeningAnswers[q.number] === opt.key
                              ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/40'
                          }`}
                        >
                          {opt.key.toUpperCase()}) {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. SCHREIBEN */}
          {(mode === 'complete' || mode === 'schreiben') && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                {t(lang, 'writing')} — {writingSet.title}
              </h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-2">
                <p>{writingSet.situation}</p>
                <ul className="list-disc ps-5 space-y-1 text-xs">
                  {writingSet.contentPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              <textarea
                value={writingText}
                onChange={(e) => setWritingText(e.target.value)}
                rows={9}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب نص الامتحان هنا...'
                    : 'Schreibe deinen Prüfungstext hier...'
                }
                className="w-full rounded-xl border border-slate-200 p-4 text-sm focus:outline-none focus:border-[#162647]"
              />
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setPhase('setup');
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              {lang === 'ar' ? 'إلغاء' : 'Abbrechen'}
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleFinishSimulation}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] shadow-sm disabled:opacity-60 whitespace-nowrap"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
              {isSubmitting
                ? lang === 'ar'
                  ? 'جاري تصحيح المحاكاة...'
                  : 'Prüfung wird ausgewertet...'
                : lang === 'ar'
                  ? 'إنهاء وتسليم المحاكاة'
                  : 'Prüfung abgeben & auswerten'}
            </button>
          </div>
        </div>
      )}

      {/* FINISHED RESULTS */}
      {phase === 'finished' && finalRecord && (
        <div className="bg-white border-2 border-[#162647]/20 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#162647] text-[#FBBF24] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-[#C81E1E]">
                  {spec.officialName} · {lang === 'ar' ? 'نتيجة المحاكاة' : 'Simulationsergebnis'}
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {finalRecord.totalPercentage}% —{' '}
                  {finalRecord.passed
                    ? lang === 'ar'
                      ? 'تقدير: ناجح'
                      : 'Übungseinschätzung: Bestanden'
                    : lang === 'ar'
                      ? 'تقدير: يحتاج تدريباً إضافياً'
                      : 'Übungseinschätzung: Weiter trainieren'}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'ar' ? 'محاكاة جديدة' : 'Neue Simulation'}
            </button>
          </div>

          {finalSummary && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-1">
              <div className="text-slate-800">{finalSummary.de}</div>
              <div dir="rtl" className="text-[#162647]">
                {finalSummary.ar}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {finalRecord.modules.map((m) => (
              <div
                key={m.moduleId}
                className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5"
              >
                <div className="text-xs font-bold uppercase text-slate-500">{m.label}</div>
                <div className="text-2xl font-bold text-slate-900">{m.percentage}%</div>
                <div className="text-xs text-slate-600">
                  {m.score} / {m.maxScore}
                  {m.isAiEstimate ? ' (KI-Einschätzung)' : ''}
                </div>
              </div>
            ))}
          </div>

          {writingAiEval && (
            <div className="p-4 rounded-xl bg-[#162647]/[0.04] border border-[#162647]/20 text-xs space-y-1.5">
              <div className="font-bold text-[#162647]">
                {lang === 'ar' ? 'ملخص تصحيح الكتابة:' : 'KI-Zusammenfassung Schreiben:'}
              </div>
              <div className="text-slate-800">{writingAiEval.summaryDe}</div>
              <div dir="rtl" className="text-[#162647]">
                {writingAiEval.summaryAr}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

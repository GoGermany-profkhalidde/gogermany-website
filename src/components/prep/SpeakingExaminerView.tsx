import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SPEAKING_TASKS } from '../../data/prepModulesData';
import {
  requestSpeakingExaminerTurn,
  requestSpeakingSessionEvaluation,
} from '../../utils/apiClient';
import { t } from '../../utils/i18n';
import type {
  ExamProvider,
  PrepLevel,
  SpeakingAiFeedback,
  SpeakingDialogueMessage,
  UiLanguage,
} from '../../types/exam';

interface SpeakingExaminerViewProps {
  level: PrepLevel;
  provider: ExamProvider;
  lang: UiLanguage;
  authToken?: string | null;
  onFeedbackComplete: (feedback: SpeakingAiFeedback) => void;
  onOpenClassicSpeaking: () => void;
  onBack: () => void;
}

export const SpeakingExaminerView: React.FC<SpeakingExaminerViewProps> = ({
  level,
  provider,
  lang,
  authToken,
  onFeedbackComplete,
  onOpenClassicSpeaking,
  onBack,
}) => {
  const tasks = useMemo(() => {
    const exact = SPEAKING_TASKS.filter(
      (s) => s.level === level && s.providers.includes(provider)
    );
    return exact.length > 0 ? exact : SPEAKING_TASKS.filter((s) => s.level === level);
  }, [level, provider]);

  const [selectedId, setSelectedId] = useState(tasks[0]?.id ?? '');
  const activeTask = useMemo(
    () => tasks.find((s) => s.id === selectedId) ?? tasks[0],
    [tasks, selectedId]
  );

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [dialogue, setDialogue] = useState<SpeakingDialogueMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [withVoiceReply, setWithVoiceReply] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<SpeakingAiFeedback | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activePhase = activeTask?.phases[phaseIdx] ?? activeTask?.phases[0];

  useEffect(() => {
    if (!activeTask) return;
    setPhaseIdx(0);
    setFeedback(null);
    setErrorMsg(null);
    const firstPhase = activeTask.phases[0];
    setDialogue(
      firstPhase
        ? [
            {
              id: `open_${activeTask.id}_1`,
              role: 'examiner',
              phaseNumber: firstPhase.phaseNumber,
              text: firstPhase.examinerOpening,
              timestamp: new Date().toISOString(),
            },
          ]
        : []
    );
  }, [activeTask?.id]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
    };
  }, []);

  if (!activeTask || !activePhase) return null;

  const playBase64Audio = (base64: string, mimeType = 'audio/wav') => {
    try {
      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => URL.revokeObjectURL(url);
      audio.play().catch(() => {
        URL.revokeObjectURL(url);
      });
    } catch {
      // ignore playback error
    }
  };

  const handlePhaseChange = (idx: number) => {
    setPhaseIdx(idx);
    const nextPhase = activeTask.phases[idx];
    if (!nextPhase) return;
    const alreadyOpened = dialogue.some(
      (m) => m.role === 'examiner' && m.phaseNumber === nextPhase.phaseNumber
    );
    if (!alreadyOpened) {
      setDialogue((prev) => [
        ...prev,
        {
          id: `open_${activeTask.id}_${nextPhase.phaseNumber}_${Date.now()}`,
          role: 'examiner',
          phaseNumber: nextPhase.phaseNumber,
          text: nextPhase.examinerOpening,
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  };

  const submitTurn = async (payload: {
    studentText?: string;
    audioBase64?: string;
    audioMimeType?: string;
  }) => {
    setErrorMsg(null);
    setIsSending(true);
    try {
      const res = await requestSpeakingExaminerTurn(
        {
          level,
          provider,
          taskTitle: activeTask.title,
          topic: activeTask.topic,
          phaseNumber: activePhase.phaseNumber,
          phaseTitle: activePhase.titleDe,
          phaseDescription: activePhase.descriptionDe,
          history: dialogue,
          studentText: payload.studentText,
          audioBase64: payload.audioBase64,
          audioMimeType: payload.audioMimeType,
          withVoiceReply,
        },
        authToken
      );

      const now = new Date().toISOString();
      const studentMsg: SpeakingDialogueMessage = {
        id: `stu_${Date.now()}`,
        role: 'student',
        phaseNumber: activePhase.phaseNumber,
        text: res.transcript,
        timestamp: now,
        quickCorrection: res.quickCorrection,
      };
      const examinerMsg: SpeakingDialogueMessage = {
        id: `exm_${Date.now() + 1}`,
        role: 'examiner',
        phaseNumber: activePhase.phaseNumber,
        text: res.examinerReply,
        timestamp: now,
      };
      setDialogue((prev) => [...prev, studentMsg, examinerMsg]);
      setInputText('');

      if (res.audioBase64 && withVoiceReply) {
        playBase64Audio(res.audioBase64, res.audioMimeType);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Der KI-Prüfer konnte gerade nicht antworten.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleToggleRecording = async () => {
    setErrorMsg(null);
    if (isRecording) {
      recorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMsg(
        lang === 'ar'
          ? 'الميكروفون غير متاح في هذا المتصفح. يمكنك كتابة إجابتك في الحقل النصي أدناه.'
          : 'Mikrofonaufnahme wird in diesem Browser nicht unterstützt. Bitte nutzen Sie das Textfeld unten.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/ogg')
          ? 'audio/ogg'
          : '';
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: mimeType || 'audio/webm' });
        if (blob.size < 200) return;
        const reader = new FileReader();
        reader.onloadend = () => {
          const resultStr = typeof reader.result === 'string' ? reader.result : '';
          const base64 = resultStr.includes(',') ? resultStr.split(',')[1] : '';
          if (base64) {
            submitTurn({
              audioBase64: base64,
              audioMimeType: blob.type || 'audio/webm',
            });
          }
        };
        reader.readAsDataURL(blob);
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMsg(
        lang === 'ar'
          ? 'تعذر الوصول إلى الميكروفون. يمكنك مواصلة التدريب بكتابة إجابتك أدناه.'
          : 'Kein Zugriff auf das Mikrofon. Sie können das Prüfungsgespräch bequem per Texteingabe fortführen.'
      );
    }
  };

  const handleEvaluateSession = async () => {
    setErrorMsg(null);
    setIsEvaluating(true);
    try {
      const { feedback: report } = await requestSpeakingSessionEvaluation(
        {
          taskId: activeTask.id,
          level,
          provider,
          taskTitle: activeTask.title,
          topic: activeTask.topic,
          dialogue,
        },
        authToken
      );
      setFeedback(report);
      onFeedbackComplete(report);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Das mündliche Feedback konnte nicht erstellt werden.'
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  const studentTurnsCount = dialogue.filter((m) => m.role === 'student').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162647] hover:text-[#C81E1E] mb-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(lang, 'backToDashboard')}
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {level} {t(lang, 'speaking')} —{' '}
            {lang === 'ar'
              ? 'المدرب الشفوي التفاعلي مع الممتحن الذكي'
              : 'Interaktiver mündlicher Prüfungstrainer (KI-Prüfer)'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {provider.toUpperCase()} {level} · {activeTask.totalDurationMinutes} min ·{' '}
            {lang === 'ar' ? `تحضير ${activeTask.prepMinutes} دقيقة` : `${activeTask.prepMinutes} Min. Vorbereitung`}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenClassicSpeaking}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
        >
          <Clock className="w-4 h-4" />
          {lang === 'ar' ? 'بطاقات التحدث الكلاسيكية' : 'Alle telc-Sprechkarten'}
        </button>
      </div>

      {/* Task Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tasks.map((task) => {
          const isActive = task.id === activeTask.id;
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => setSelectedId(task.id)}
              className={`text-start p-4 rounded-xl border transition ${
                isActive
                  ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                  : 'bg-white border-slate-200 hover:border-[#162647]/35 text-slate-700'
              }`}
            >
              <div className="text-xs font-semibold text-[#C81E1E]">
                {task.phases.length} {lang === 'ar' ? 'مراحل امتحانية' : 'Prüfungsteile'} ·{' '}
                {task.totalDurationMinutes} min
              </div>
              <div className="font-bold text-sm text-slate-900 mt-1">{task.title}</div>
              <div className="text-xs text-slate-500 mt-0.5">{task.topic}</div>
            </button>
          );
        })}
      </div>

      {/* Phase Stepper */}
      <div className="flex flex-wrap gap-2">
        {activeTask.phases.map((ph, idx) => (
          <button
            key={ph.phaseNumber}
            type="button"
            onClick={() => handlePhaseChange(idx)}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold transition whitespace-nowrap ${
              idx === phaseIdx
                ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/40'
            }`}
          >
            {lang === 'ar' ? ph.titleAr : ph.titleDe} ({ph.durationMinutes} min)
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Current Phase Instructions & Redemittel */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
              {lang === 'ar' ? `الجزء ${activePhase.phaseNumber}` : `Prüfungsteil ${activePhase.phaseNumber}`}
            </div>
            <h2 className="text-lg font-bold text-slate-900 mt-1">
              {lang === 'ar' ? activePhase.titleAr : activePhase.titleDe}
            </h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              {lang === 'ar' ? activePhase.descriptionAr : activePhase.descriptionDe}
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase text-slate-500">
              {lang === 'ar' ? 'نقاط الحديث:' : 'Leitpunkte:'}
            </div>
            <ul className="space-y-1.5 text-sm text-slate-800">
              {activePhase.prompts.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#C81E1E] font-bold">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="text-xs font-bold uppercase text-[#C81E1E]">
              {lang === 'ar' ? 'عبارات مفيدة (Redemittel):' : 'Hilfreiche Redemittel:'}
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {activePhase.redemittel.map((r, i) => (
                <li key={i}>„{r}“</li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right: Interactive Examiner Conversation */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="font-bold text-slate-900 text-sm">
                {lang === 'ar' ? 'الحوار المباشر مع الممتحن' : 'Prüfungsgespräch mit dem KI-Prüfer'}
              </div>
              <button
                type="button"
                onClick={() => setWithVoiceReply((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#C81E1E] whitespace-nowrap"
              >
                {withVoiceReply ? (
                  <Volume2 className="w-4 h-4 text-[#C81E1E]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                {withVoiceReply
                  ? lang === 'ar'
                    ? 'صوت الممتحن مفعل'
                    : 'Prüfer-Stimme aktiv'
                  : lang === 'ar'
                    ? 'نص فقط'
                    : 'Nur Text'}
              </button>
            </div>

            {/* Dialogue Stream */}
            <div className="space-y-3 max-h-[380px] overflow-y-auto pe-1">
              {dialogue.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'student' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'student'
                        ? 'bg-[#C81E1E] text-white'
                        : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    <div className="text-[11px] font-bold opacity-80 mb-1">
                      {msg.role === 'examiner'
                        ? lang === 'ar'
                          ? `الممتحن (الجزء ${msg.phaseNumber})`
                          : `Prüfer (Teil ${msg.phaseNumber})`
                        : lang === 'ar'
                          ? 'إجابتك'
                          : 'Dein Beitrag'}
                    </div>
                    <div>{msg.text}</div>
                  </div>
                  {msg.quickCorrection && (
                    <div className="mt-1.5 max-w-[85%] text-xs text-[#162647] bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                      {msg.quickCorrection}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Voice + Text Controls */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  disabled={isSending}
                  onClick={handleToggleRecording}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap shrink-0 ${
                    isRecording
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-slate-100 text-[#162647] border border-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isRecording
                    ? lang === 'ar'
                      ? 'إيقاف وإرسال التسجيل'
                      : 'Aufnahme stoppen & senden'
                    : lang === 'ar'
                      ? 'تحدث بالميكروفون'
                      : 'Sprechen (Mikrofon)'}
                </button>

                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    disabled={isSending || isRecording}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && inputText.trim() && !isSending) {
                        submitTurn({ studentText: inputText.trim() });
                      }
                    }}
                    placeholder={
                      lang === 'ar'
                        ? 'أو اكتب إجابتك بالألمانية هنا...'
                        : 'Oder Antwort auf Deutsch eingeben...'
                    }
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#162647]"
                  />
                  <button
                    type="button"
                    disabled={isSending || !inputText.trim()}
                    onClick={() => submitTurn({ studentText: inputText.trim() })}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#C81E1E] text-white text-sm font-semibold hover:bg-[#A81818] disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    {isSending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {lang === 'ar' ? 'إرسال' : 'Senden'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-500">
                  {studentTurnsCount}{' '}
                  {lang === 'ar' ? 'مشاركات مسجلة في هذه الجلسة' : 'Beiträge in dieser Sitzung'}
                </span>

                <button
                  type="button"
                  disabled={isEvaluating || studentTurnsCount === 0}
                  onClick={handleEvaluateSession}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
                >
                  {isEvaluating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Award className="w-4 h-4" />
                  )}
                  {isEvaluating
                    ? lang === 'ar'
                      ? 'جاري إعداد التقييم الشفوي...'
                      : 'Feedback wird erstellt...'
                    : lang === 'ar'
                      ? 'إنهاء الجلسة وطلب التقييم الشفوي'
                      : 'Gespräch auswerten (KI-Feedback)'}
                </button>
              </div>
            </div>
          </div>

          {/* Speaking AI Evaluation Report */}
          {feedback && (
            <div className="bg-white border-2 border-[#162647]/20 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {lang === 'ar'
                      ? 'تقرير التقييم الشفوي'
                      : 'Mündliches KI-Prüfungsfeedback'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {provider.toUpperCase()} {level}
                  </p>
                </div>
                <div className="text-2xl font-bold text-[#162647]">
                  {feedback.estimatedPercentage}%
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                <div>{feedback.disclaimerDe}</div>
                <div dir="rtl">{feedback.disclaimerAr}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {feedback.criteria.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-900">
                        {lang === 'ar' ? c.labelAr : c.labelDe}
                      </span>
                      <span className="text-[#162647]">
                        {c.score}/{c.maxScore}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {lang === 'ar' ? c.commentAr : c.commentDe}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-1">
                <div className="font-bold text-slate-900">
                  {lang === 'ar' ? 'الوضوح والنطق:' : 'Verständlichkeit & Aussprache:'}
                </div>
                <p className="text-slate-700">{feedback.pronunciationAndClarityDe}</p>
                <p dir="rtl" className="text-[#162647]">
                  {feedback.pronunciationAndClarityAr}
                </p>
              </div>

              {feedback.grammarVocabularyCorrections.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {lang === 'ar' ? 'تحسينات لغوية:' : 'Sprachliche Optimierungen:'}
                  </h4>
                  {feedback.grammarVocabularyCorrections.map((g, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 text-xs space-y-1"
                    >
                      <div>
                        <span className="text-rose-700 line-through me-2">{g.said}</span>
                        <span className="font-bold text-emerald-700">{g.better}</span>
                      </div>
                      <div className="text-slate-600">
                        {lang === 'ar' ? g.explanationAr : g.explanationDe}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-slate-900">
                  {lang === 'ar' ? 'الخطوات القادمة:' : 'Nächste Trainingsschritte:'}
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {(lang === 'ar' ? feedback.nextStepsAr : feedback.nextStepsDe).map(
                    (step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

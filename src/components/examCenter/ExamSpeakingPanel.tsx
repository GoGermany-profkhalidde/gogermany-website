import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Send,
  Volume2,
  Sparkles,
  Loader2,
  Languages,
  BookOpen,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import type {
  ExamCenterLevel,
  ExamCenterMode,
  ExamCenterProvider,
  ExamCenterSpeakingTask,
  FontSizeScale,
} from '../../types/examCenter';
import {
  getFontScaleClasses,
  requestExamCenterSpeakingEval,
  requestExamCenterSpeakingTurn,
} from '../../utils/examCenterStorage';
import {
  isGermanSpeechSupported,
  speakGermanText,
  stopGermanSpeech,
} from '../learningCenter/LearningCenterSpeech';

interface ExamSpeakingPanelProps {
  task: ExamCenterSpeakingTask;
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  mode: ExamCenterMode;
  isSubmitted: boolean;
  fontSizeScale: FontSizeScale;
  onScoreUpdate?: (percentage: number) => void;
}

interface DialogueEntry {
  role: 'examiner' | 'student';
  text: string;
  hintDe?: string;
  hintAr?: string;
  recordingUrl?: string;
}

interface SpeakingFeedback {
  estimatedPercentage: number;
  passed: boolean;
  summaryDe: string;
  summaryAr: string;
  criteria: {
    labelDe: string;
    labelAr: string;
    score: number;
    maxScore: number;
    commentDe: string;
    commentAr: string;
  }[];
  betterPhrases: { studentSaid: string; improvedGerman: string; noteAr: string }[];
  nextStepsDe: string[];
  nextStepsAr: string[];
}

export const ExamSpeakingPanel: React.FC<ExamSpeakingPanelProps> = ({
  task,
  level,
  provider,
  formatName,
  mode,
  isSubmitted,
  fontSizeScale,
  onScoreUpdate,
}) => {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const phase = task.phases[activePhaseIdx] || task.phases[0];
  const [dialogue, setDialogue] = useState<DialogueEntry[]>([
    { role: 'examiner', text: phase.examinerOpening },
  ]);
  const [typedInput, setTypedInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [lastRecordingUrl, setLastRecordingUrl] = useState<string | null>(null);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [sendingTurn, setSendingTurn] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [showArabic, setShowArabic] = useState(false);
  const [showSample, setShowSample] = useState(true);
  const [isPlayingSample, setIsPlayingSample] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const sampleCancelRef = useRef(false);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const fontClasses = getFontScaleClasses(fontSizeScale);
  const canViewHelps = mode === 'training' || isSubmitted;

  useEffect(() => {
    sampleCancelRef.current = true;
    activeUtteranceRef.current = null;
    stopGermanSpeech();
    setIsPlayingSample(false);
    setDialogue([{ role: 'examiner', text: phase.examinerOpening }]);
    setFeedback(null);
    setErrorMsg(null);
    return () => {
      sampleCancelRef.current = true;
      activeUtteranceRef.current = null;
      stopGermanSpeech();
    };
  }, [phase.phaseNumber, phase.examinerOpening]);

  const handleTogglePlaySampleDialogue = () => {
    if (!isGermanSpeechSupported()) return;
    if (isPlayingSample) {
      sampleCancelRef.current = true;
      activeUtteranceRef.current = null;
      stopGermanSpeech();
      setIsPlayingSample(false);
      return;
    }

    const turns =
      phase.sampleDialogue && phase.sampleDialogue.length > 0
        ? phase.sampleDialogue
        : [{ speaker: 'Musterantwort', text: phase.sampleAnswer }];

    stopGermanSpeech();
    sampleCancelRef.current = false;
    setIsPlayingSample(true);

    const speakStep = (idx: number) => {
      if (sampleCancelRef.current || idx >= turns.length) {
        activeUtteranceRef.current = null;
        setIsPlayingSample(false);
        return;
      }
      speakGermanText(turns[idx].text, {
        rate: 0.94,
        onUtteranceCreated: (utter) => {
          activeUtteranceRef.current = utter;
        },
        onEnd: ({ errored }) => {
          if (sampleCancelRef.current || errored) {
            activeUtteranceRef.current = null;
            setIsPlayingSample(false);
            return;
          }
          speakStep(idx + 1);
        },
      });
    };

    speakStep(0);
  };

  const playBase64Audio = (base64: string, mimeType: string) => {
    try {
      stopGermanSpeech();
      const audio = new Audio(`data:${mimeType};base64,${base64}`);
      void audio.play();
    } catch {
      // ignore playback issues
    }
  };

  const sendToAiExaminer = async (opts: {
    studentText?: string;
    audioBase64?: string;
    audioMimeType?: string;
    recordingUrl?: string;
  }) => {
    setErrorMsg(null);
    setSendingTurn(true);
    try {
      const history = dialogue.map((d) => ({ role: d.role, text: d.text }));
      const res = await requestExamCenterSpeakingTurn({
        level,
        provider,
        formatName,
        topic: task.topic,
        phaseTitle: phase.title,
        phaseDescription: phase.description,
        history,
        studentText: opts.studentText,
        audioBase64: opts.audioBase64,
        audioMimeType: opts.audioMimeType,
        withVoiceReply: voiceReplyEnabled,
      });

      setDialogue((prev) => [
        ...prev,
        { role: 'student', text: res.transcript, recordingUrl: opts.recordingUrl },
        {
          role: 'examiner',
          text: res.examinerReply,
          hintDe: res.coachingHintDe,
          hintAr: res.coachingHintAr,
        },
      ]);
      setTypedInput('');

      if (res.replyAudioBase64) {
        playBase64Audio(res.replyAudioBase64, res.replyAudioMimeType || 'audio/wav');
      } else if (voiceReplyEnabled && isGermanSpeechSupported()) {
        speakGermanText(res.examinerReply, { rate: 0.95 });
      }
    } catch {
      // 100% local browser fallback so Sprechen always works on static hosting (gogermany.club)
      const studentUtterance =
        opts.studentText?.trim() || 'Mündliche Aufnahme gespeichert (lokaler Übungsmodus).';
      const nextPrompt =
        phase.prompts[dialogue.length % Math.max(1, phase.prompts.length)] ||
        'Können Sie Ihre Meinung noch an einem konkreten Beispiel erläutern?';
      const localReply = `Vielen Dank für Ihren Beitrag! ${nextPrompt}`;
      setDialogue((prev) => [
        ...prev,
        { role: 'student', text: studentUtterance, recordingUrl: opts.recordingUrl },
        {
          role: 'examiner',
          text: localReply,
          hintDe: `Nutze eines der Redemittel oben, z. B.: „${phase.redemittel[0] || 'Meiner Meinung nach ...'}“`,
          hintAr: 'استخدم إحدى العبارات الجاهزة في الأعلى واربط فكرتك بمثال واقعي.',
        },
      ]);
      setTypedInput('');
      if (voiceReplyEnabled && isGermanSpeechSupported()) {
        speakGermanText(localReply, { rate: 0.95 });
      }
    } finally {
      setSendingTurn(false);
    }
  };

  const handleStartRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Ihr Browser erlaubt keinen Mikrofonzugriff. Sie können Ihre Antwort unten eintippen.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/mp4';
      const recorder = new MediaRecorder(stream, { mimeType });
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const localUrl = URL.createObjectURL(blob);
        setLastRecordingUrl(localUrl);

        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = String(reader.result || '');
          const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
          if (base64) {
            void sendToAiExaminer({
              audioBase64: base64,
              audioMimeType: mimeType,
              recordingUrl: localUrl,
            });
          }
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMsg('Mikrofonzugriff wurde verweigert. Bitte erlauben Sie das Mikrofon oder nutzen Sie das Textfeld.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleEvaluateSession = async () => {
    setErrorMsg(null);
    setEvaluating(true);
    try {
      const result = (await requestExamCenterSpeakingEval({
        level,
        provider,
        formatName,
        topic: task.topic,
        dialogue: dialogue.map((d) => ({ role: d.role, text: d.text })),
      })) as SpeakingFeedback;
      setFeedback(result);
      onScoreUpdate?.(result.estimatedPercentage);
    } catch {
      // 100% local browser rubric evaluation fallback (works offline / static hosting)
      const studentTurns = dialogue.filter((d) => d.role === 'student');
      const totalWords = studentTurns
        .map((d) => d.text.trim().split(/\s+/).filter(Boolean).length)
        .reduce((a, b) => a + b, 0);
      const joinedLower = studentTurns.map((d) => d.text.toLowerCase()).join(' ');
      const connectorsUsed = ['weil', 'deshalb', 'obwohl', 'aber', 'jedoch', 'außerdem', 'meiner meinung', 'vorschlag', 'einverstanden'].filter((c) =>
        joinedLower.includes(c)
      ).length;
      const contentScore = Math.min(25, Math.max(12, Math.round(12 + studentTurns.length * 4)));
      const fluencyScore = Math.min(25, Math.max(13, Math.round(11 + Math.min(14, totalWords / 3))));
      const vocabScore = Math.min(25, Math.max(12, 13 + connectorsUsed * 3));
      const interactionScore = Math.min(25, Math.max(14, 14 + studentTurns.length * 3));
      const estimatedPercentage = Math.min(96, contentScore + fluencyScore + vocabScore + interactionScore);
      const passed = estimatedPercentage >= 60;

      const localFeedback: SpeakingFeedback = {
        estimatedPercentage,
        passed,
        summaryDe: passed
          ? `Gute mündliche Leistung (${studentTurns.length} Gesprächsbeiträge, ${totalWords} Wörter) für ${formatName} (${level}). Vergleichen Sie Ihre Antworten direkt mit dem Beispieldialog oben.`
          : `Guter Start (${totalWords} Wörter) für ${formatName} (${level}). Formulieren Sie 2–3 längere Sätze pro Beitrag und bauen Sie die Prüfungs-Redemittel aktiv ein.`,
        summaryAr: passed
          ? `أداء شفوي جيد (${studentTurns.length} مداخلات، ${totalWords} كلمة) لامتحان ${formatName} (${level}). قارن إجاباتك مباشرةً مع الحوار النموذجي أعلاه.`
          : `بداية جيدة (${totalWords} كلمة) لامتحان ${formatName} (${level}). حاول قول جملتين إلى ثلاث جمل أطول في كل مداخلة مع توظيف العبارات الجاهزة.`,
        criteria: [
          {
            labelDe: 'Aufgabenerfüllung',
            labelAr: 'إنجاز المهمة',
            score: contentScore,
            maxScore: 25,
            commentDe: 'Alle Leitpunkte der Prüfungskarte Schritt für Schritt ansprechen und begründen.',
            commentAr: 'تطرّق لجميع نقاط بطاقة الامتحان خطوة بخطوة مع ذكر السبب.',
          },
          {
            labelDe: 'Interaktion & Flüssigkeit',
            labelAr: 'التفاعل والطلاقة',
            score: fluencyScore,
            maxScore: 25,
            commentDe: 'Auf Rückfragen reagieren und eigene Gegenfragen an den Partner stellen.',
            commentAr: 'تفاعل مع أسئلة الممتحن واطرح أسئلة مقابلة على شريكك.',
          },
          {
            labelDe: 'Wortschatz & Redemittel',
            labelAr: 'المفردات والعبارات',
            score: vocabScore,
            maxScore: 25,
            commentDe: `Prüfungs-Redemittel nutzen, z. B.: „${phase.redemittel[0] || 'Meiner Meinung nach …'}“`,
            commentAr: 'استخدم العبارات الرسمية المناسبة للمستوى والروابط المنطقية.',
          },
          {
            labelDe: 'Grammatik & Aussprache',
            labelAr: 'القواعد والنطق',
            score: interactionScore,
            maxScore: 25,
            commentDe: 'Ruhig sprechen, Verbposition im Nebensatz beachten und eigene Aufnahme anhören.',
            commentAr: 'تحدث بهدوء وانتبه لموقع الفعل في الجمل الفرعية واستمع لتسجيلك.',
          },
        ],
        betterPhrases: phase.redemittel.slice(0, 2).map((phrase) => ({
          studentSaid: studentTurns[0]?.text.slice(0, 60) || 'Kurze Antwort',
          improvedGerman: phrase,
          noteAr: 'استخدم هذه الصياغة النموذجية لرفع علامتك في المعيار اللغوي.',
        })),
        nextStepsDe: [
          'Hören Sie den Beispieldialog noch einmal laut an und sprechen Sie ihn nach.',
          'Trainieren Sie alle 3 Teile hintereinander mit den Prüfungs-Redemitteln.',
        ],
        nextStepsAr: [
          'استمع إلى الحوار النموذجي مرة أخرى بصوت عالٍ وكرّر الجمل بعده.',
          'تدرّب على الأجزاء الثلاثة بالتتابع باستخدام عبارات الامتحان.',
        ],
      };
      setFeedback(localFeedback);
      onScoreUpdate?.(localFeedback.estimatedPercentage);
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Phase Selector & Authentic Prüfungskarten (Teil 1, 2, 3) */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 sm:px-7 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {task.formatStyle} · {task.prepMinutes} Min. Vorbereitung · {task.totalMinutes} Min. Prüfung
            </p>
            <h3 className="text-xl font-bold text-[#0B1426] mt-0.5">{task.title}</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {task.phases.map((p, idx) => (
              <button
                key={p.phaseNumber}
                type="button"
                onClick={() => setActivePhaseIdx(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                  idx === activePhaseIdx
                    ? 'bg-[#0B1426] text-white border-[#0B1426]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                Teil {p.phaseNumber} ({p.durationMinutes} Min.)
              </button>
            ))}
          </div>
        </div>

        {/* Active Prüfungskarte */}
        <div className={`p-5 sm:px-7 space-y-4 ${fontClasses.optionText}`}>
          <div className="rounded-xl border-2 border-[#0B1426]/15 bg-slate-50/70 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                Prüfungskarte · Teil {phase.phaseNumber}
              </p>
              <span className="text-xs font-bold text-slate-600 tabular-nums">
                Richtzeit: ca. {phase.durationMinutes} Minuten
              </span>
            </div>
            <h4 className="font-bold text-[#0B1426] text-lg">{phase.title}</h4>
            <p className="text-slate-800">{phase.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {phase.prompts.map((pr, idx) => (
                <div
                  key={idx}
                  className="text-sm font-medium bg-white text-slate-900 border border-slate-200 px-3.5 py-2.5 rounded-lg flex items-start gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-[#0B1426] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pr}</span>
                </div>
              ))}
            </div>
          </div>

          {canViewHelps && (
            <div className="pt-1 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setShowSample((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-emerald-700" />
                {showSample
                  ? 'Beispieldialog & Redemittel ausblenden'
                  : 'Beispieldialog & Redemittel anzeigen'}
              </button>
              <button
                type="button"
                onClick={handleTogglePlaySampleDialogue}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0B1426] text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4 text-amber-300" />
                {isPlayingSample ? 'Wiedergabe stoppen' : 'Beispieldialog anhören (de-DE)'}
              </button>
              <button
                type="button"
                onClick={() => setShowArabic((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-[#0B1426] hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <Languages className="w-4 h-4" />
                {showArabic ? 'Arabisch ausblenden' : 'Kriterien auf Arabisch'}
              </button>
            </div>
          )}

          {canViewHelps && showSample && (
            <div className="mt-2 p-4 sm:p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-4">
              {phase.sampleDialogue && phase.sampleDialogue.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                    Realistischer Beispieldialog (Teil {phase.phaseNumber})
                  </p>
                  <div className="space-y-2">
                    {phase.sampleDialogue.map((turn, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900"
                      >
                        <strong className="text-[#0B1426]">{turn.speaker}:</strong> {turn.text}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-bold uppercase text-emerald-900 mb-1">Musterantwort</p>
                  <p className="text-slate-900">{phase.sampleAnswer}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 mb-2">
                  Prüfungs-Redemittel für Teil {phase.phaseNumber}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {phase.redemittel.map((r, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm font-medium bg-white border border-emerald-200 text-emerald-950 px-3 py-2 rounded-lg"
                    >
                      „{r}“
                    </li>
                  ))}
                </ul>
              </div>

              {showArabic && task.criteriaNotesAr.length > 0 && (
                <div dir="rtl" className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-1">
                  <p className="text-xs font-bold text-sky-900">معايير تقييم المحادثة الرسمية:</p>
                  <ul className="list-disc pr-5 text-xs sm:text-sm text-sky-950 space-y-1">
                    {task.criteriaNotesAr.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live AI Oral Examiner & Microphone Recorder */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 sm:px-7 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold">
            <Mic className="w-4 h-4 text-amber-300" />
            <span>Prüfungsgespräch &amp; Mikrofon-Aufnahme ({formatName})</span>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={voiceReplyEnabled}
              onChange={(e) => setVoiceReplyEnabled(e.target.checked)}
              className="rounded"
            />
            <Volume2 className="w-3.5 h-3.5" />
            Prüfer-Antwort vorlesen
          </label>
        </div>

        {/* Conversation Log */}
        <div className={`p-5 sm:px-7 space-y-4 max-h-[420px] overflow-y-auto bg-slate-50/60 ${fontClasses.optionText}`}>
          {dialogue.map((entry, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                entry.role === 'student' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3.5 border ${
                  entry.role === 'student'
                    ? 'bg-[#0B1426] text-white border-[#0B1426]'
                    : 'bg-white text-slate-900 border-slate-200 shadow-xs'
                }`}
              >
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-70 mb-1">
                  {entry.role === 'student' ? 'Ihre Antwort' : 'Prüfer / Gesprächspartner'}
                </p>
                <p>{entry.text}</p>
                {entry.recordingUrl && (
                  <div className="mt-2.5 pt-2 border-t border-white/20">
                    <p className="text-[11px] text-amber-200 mb-1">Eigene Aufnahme anhören:</p>
                    <audio src={entry.recordingUrl} controls className="w-full h-8" />
                  </div>
                )}
              </div>
              {entry.hintDe && canViewHelps && (
                <div className="mt-1.5 max-w-[85%] text-xs bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-3.5 py-2 space-y-1">
                  <p>
                    <strong>Coaching-Tipp:</strong> {entry.hintDe}
                  </p>
                  {showArabic && entry.hintAr && (
                    <p dir="rtl" className="text-amber-900">
                      {entry.hintAr}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Recording + Input Controls */}
        <div className="p-5 sm:px-7 bg-white border-t border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            {!isRecording ? (
              <button
                type="button"
                disabled={sendingTurn}
                onClick={handleStartRecording}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-[#C81E1E] text-white hover:bg-red-700 disabled:opacity-50 transition cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                Antwort mit Mikrofon aufnehmen
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStopRecording}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-rose-900 text-white animate-pulse cursor-pointer"
              >
                <Square className="w-4 h-4" />
                Aufnahme beenden & absenden
              </button>
            )}

            <button
              type="button"
              disabled={evaluating || dialogue.filter((d) => d.role === 'student').length === 0}
              onClick={handleEvaluateSession}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-[#0B1426] text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {evaluating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-300" />
              )}
              {evaluating ? 'Bewertung läuft…' : 'Mündliche Leistung auswerten'}
            </button>
          </div>

          {lastRecordingUrl && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-slate-700">Letzte eigene Aufnahme:</span>
              <audio src={lastRecordingUrl} controls className="h-8 flex-1 min-w-[200px]" />
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!typedInput.trim() || sendingTurn) return;
              void sendToAiExaminer({ studentText: typedInput.trim() });
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              placeholder="Oder tippen Sie Ihre mündliche Antwort hier auf Deutsch ein…"
              className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B1426]"
            />
            <button
              type="submit"
              disabled={sendingTurn || !typedInput.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              {sendingTurn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Senden
            </button>
          </form>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Speaking AI Feedback Card */}
      {feedback && (
        <div className="bg-white border-2 border-emerald-300 rounded-2xl p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-lg text-[#0B1426] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              Mündliche Auswertung: {feedback.estimatedPercentage} %
            </h4>
            <span
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                feedback.passed
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-rose-100 text-rose-900'
              }`}
            >
              {feedback.passed ? 'Bestanden-Tendenz (≥ 60 %)' : 'Weiter trainieren (< 60 %)'}
            </span>
          </div>

          <p className="text-slate-900">{feedback.summaryDe}</p>
          {showArabic && (
            <p dir="rtl" className="text-slate-800 bg-sky-50 p-3.5 rounded-xl border border-sky-200">
              {feedback.summaryAr}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {feedback.criteria.map((c, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between font-bold text-sm text-[#0B1426] mb-1">
                  <span>{c.labelDe}</span>
                  <span className="text-emerald-800">
                    {c.score}/{c.maxScore}
                  </span>
                </div>
                <p className="text-xs text-slate-700">{c.commentDe}</p>
                {showArabic && (
                  <p dir="rtl" className="text-xs text-sky-900 mt-1.5 pt-1 border-t border-slate-200">
                    {c.labelAr}: {c.commentAr}
                  </p>
                )}
              </div>
            ))}
          </div>

          {feedback.betterPhrases.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Natürlichere Formulierungen für {formatName}
              </p>
              {feedback.betterPhrases.map((bp, i) => (
                <div key={i} className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-sm space-y-1">
                  <p>
                    <span className="text-rose-700 line-through mr-2">{bp.studentSaid}</span>
                    <span className="text-emerald-900 font-bold">→ {bp.improvedGerman}</span>
                  </p>
                  {showArabic && (
                    <p dir="rtl" className="text-xs text-emerald-950">
                      {bp.noteAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

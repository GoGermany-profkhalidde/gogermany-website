import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Crown,
  Eye,
  EyeOff,
  FileCheck2,
  Headphones,
  MessageSquare,
  PenTool,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  getVipTopicById,
  VIP_PROVIDER_GUIDANCE,
  VIP_TOPICS,
} from '../../data/vipExamLibrary';
import type { UserProfile } from '../../types/account';
import type {
  VipExamProvider,
  VipLibraryLevel,
  VipSkillTab,
  VipTopicId,
  VipWritingCheckResult,
} from '../../types/vip';
import {
  countGermanWords,
  evaluateVipWritingDraft,
} from '../../utils/vipHelpers';
import { submitVipWritingForCorrection } from '../../utils/vipFirestoreService';

interface VipLibraryWorkspaceProps {
  currentUser: UserProfile | null;
  initialTopicId?: VipTopicId;
  initialLevel?: VipLibraryLevel;
  initialProvider?: VipExamProvider;
  onSubmissionSaved?: () => void;
}

const PROVIDERS: { id: VipExamProvider; label: string }[] = [
  { id: 'telc', label: 'telc' },
  { id: 'goethe', label: 'Goethe' },
  { id: 'oesd', label: 'ÖSD' },
];

const SKILL_TABS: {
  id: VipSkillTab;
  label: string;
  shortLabel: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'lesen', label: 'Lesen & Sprachbausteine', shortLabel: 'Lesen', icon: BookOpen },
  { id: 'schreiben', label: 'Schreiben (Briefe & E-Mails)', shortLabel: 'Schreiben', icon: PenTool },
  { id: 'sprechen', label: 'Sprechen (Teil 1, 2 & 3)', shortLabel: 'Sprechen', icon: MessageSquare },
  { id: 'hoeren', label: 'Hörverstehen (Audio)', shortLabel: 'Hören', icon: Headphones },
];

export function VipLibraryWorkspace({
  currentUser,
  initialTopicId = 'arbeit',
  initialLevel = 'B2',
  initialProvider = 'telc',
  onSubmissionSaved,
}: VipLibraryWorkspaceProps) {
  const [selectedLevel, setSelectedLevel] = useState<VipLibraryLevel>(initialLevel);
  const [selectedProvider, setSelectedProvider] = useState<VipExamProvider>(initialProvider);
  const [selectedTopicId, setSelectedTopicId] = useState<VipTopicId>(initialTopicId);
  const [activeSkill, setActiveSkill] = useState<VipSkillTab>('lesen');

  // Reading & Sprachbausteine answers keyed by question/gap id
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});
  const [readingChecked, setReadingChecked] = useState(false);

  // Listening answers & TTS state
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [listeningChecked, setListeningChecked] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Writing interactive state keyed by `${topicId}_${level}`
  const [draftsByKey, setDraftsByKey] = useState<Record<string, string>>({});
  const [showModelSolution, setShowModelSolution] = useState(false);
  const [writingEval, setWritingEval] = useState<VipWritingCheckResult | null>(null);
  const [submittingWriting, setSubmittingWriting] = useState(false);
  const [submitWritingFeedback, setSubmitWritingFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const topic = getVipTopicById(selectedTopicId);
  const levelContent = topic.levels[selectedLevel];
  const providerInfo = VIP_PROVIDER_GUIDANCE[selectedProvider];
  const draftKey = `${selectedTopicId}_${selectedLevel}`;
  const currentDraft = draftsByKey[draftKey] ?? '';
  const liveWordCount = countGermanWords(currentDraft);

  // Stop speech synthesis cleanly on topic/level/tab change or unmount
  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingAudio(false);
  };

  useEffect(() => {
    setReadingChecked(false);
    setListeningChecked(false);
    setShowTranscript(false);
    setShowModelSolution(false);
    setWritingEval(null);
    setSubmitWritingFeedback(null);
    stopAudio();
  }, [selectedTopicId, selectedLevel]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const handlePlayAudio = () => {
    setAudioError(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioError(
        'Ihr Browser unterstützt keine direkte Sprachausgabe. Öffnen Sie das Transkript zum Mitlesen.'
      );
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(levelContent.listening.transcript);
    utterance.lang = 'de-DE';
    utterance.rate = speechRate;
    const voices = window.speechSynthesis.getVoices();
    const germanVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('de-de')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (germanVoice) {
      utterance.voice = germanVoice;
    }
    utterance.onstart = () => setIsSpeakingAudio(true);
    utterance.onend = () => setIsSpeakingAudio(false);
    utterance.onerror = () => {
      setIsSpeakingAudio(false);
      setAudioError('Audio konnte im aktuellen Browser nicht gestartet werden. Nutzen Sie gern das Transkript.');
    };
    setIsSpeakingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleInsertRedemittel = (phrase: string) => {
    const clean = phrase.replace(/…/g, '').trim();
    const next = currentDraft.trim().length > 0 ? `${currentDraft.trimEnd()} ${clean} ` : `${clean} `;
    setDraftsByKey((prev) => ({ ...prev, [draftKey]: next }));
    setWritingEval(null);
    textareaRef.current?.focus();
  };

  const handleCheckWriting = () => {
    const result = evaluateVipWritingDraft(currentDraft, levelContent.writing, selectedLevel);
    setWritingEval(result);
    setSubmitWritingFeedback(null);
  };

  const handleSubmitWritingToProf = async () => {
    if (!currentUser) {
      setSubmitWritingFeedback({
        type: 'error',
        text: 'Bitte melden Sie sich mit Ihrem GoGermany-Konto an, um Texte zur Korrektur einzureichen.',
      });
      return;
    }
    const evaluated =
      writingEval ?? evaluateVipWritingDraft(currentDraft, levelContent.writing, selectedLevel);
    setWritingEval(evaluated);

    if (currentDraft.trim().length < 20) {
      setSubmitWritingFeedback({
        type: 'error',
        text: 'Bitte schreiben Sie zunächst mindestens 20 Zeichen, bevor Sie Ihren Text einreichen.',
      });
      return;
    }

    setSubmittingWriting(true);
    setSubmitWritingFeedback(null);
    try {
      await submitVipWritingForCorrection({
        uid: currentUser.id,
        studentName: currentUser.fullName,
        studentEmail: currentUser.email,
        level: selectedLevel,
        provider: selectedProvider,
        topicId: selectedTopicId,
        topicTitle: topic.titleDe,
        taskTitle: levelContent.writing.title,
        draftText: currentDraft,
        wordCount: evaluated.wordCount,
        autoScore: evaluated.score,
      });
      setSubmitWritingFeedback({
        type: 'success',
        text: 'Ihr Text wurde erfolgreich an Prof. Khalid zur individuellen Fehlerkorrektur übermittelt! Das Feedback erscheint unter „Meine Korrekturen“.',
      });
      onSubmissionSaved?.();
    } catch (err) {
      setSubmitWritingFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Der Text konnte leider nicht übermittelt werden. Bitte versuchen Sie es erneut.',
      });
    } finally {
      setSubmittingWriting(false);
    }
  };

  // Reading + Sprachbausteine scoring summary
  const totalReadingItems =
    levelContent.readingQuestions.length + levelContent.sprachbausteine.length;
  const correctReadingItems =
    levelContent.readingQuestions.filter((q) => readingAnswers[q.id] === q.correctIndex).length +
    levelContent.sprachbausteine.filter((s) => readingAnswers[s.id] === s.correctIndex).length;

  // Listening scoring summary
  const totalListeningItems = levelContent.listening.questions.length;
  const correctListeningItems = levelContent.listening.questions.filter(
    (q) => listeningAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6" data-testid="vip-library-workspace">
      {/* Control Strip: Level (B1/B2) + Provider (telc/Goethe/ÖSD) */}
      <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-[#0F1B33] via-[#132242] to-[#1A2D54] p-4 sm:p-5 text-white shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exklusive VIP-Prüfungsbibliothek · 10 Kernthemen</span>
            </div>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
              {selectedLevel === 'B1' ? providerInfo.b1FormatName : providerInfo.b2FormatName}
            </h3>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-2xl">
              {providerInfo.scoringTip}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Level Selector */}
            <div
              role="group"
              aria-label="Zielniveau wählen"
              className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1"
            >
              {(['B1', 'B2'] as VipLibraryLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  data-testid={`vip-level-btn-${lvl}`}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-[#FBBF24] text-[#0B1426] shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  Niveau {lvl}
                </button>
              ))}
            </div>

            {/* Exam Institute Selector */}
            <div
              role="group"
              aria-label="Prüfungsinstitut wählen"
              className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1"
            >
              {PROVIDERS.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  data-testid={`vip-provider-btn-${prov.id}`}
                  onClick={() => setSelectedProvider(prov.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    selectedProvider === prov.id
                      ? 'bg-white text-[#0B1426] shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {prov.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: 10-Topic Selector + Interactive Skill Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* Left Sidebar: 10 Exam Topics */}
        <aside aria-label="10 Prüfungsthemen B1 und B2" className="space-y-2">
          <p className="px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Alle 10 Prüfungsthemen
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
            {VIP_TOPICS.map((item) => {
              const active = item.id === selectedTopicId;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`vip-topic-btn-${item.id}`}
                  onClick={() => setSelectedTopicId(item.id)}
                  className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all ${
                    active
                      ? 'border-amber-400 bg-[#0F1B33] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold ${
                        active
                          ? 'bg-[#FBBF24] text-[#0B1426]'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-amber-100 group-hover:text-amber-900'
                      }`}
                    >
                      {item.order}
                    </span>
                    <span className="truncate text-xs font-bold">{item.shortTitle}</span>
                  </div>
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? 'text-[#FBBF24]' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Panel: Selected Topic Content */}
        <div className="min-w-0 space-y-5">
          {/* Topic Overview Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                    Thema {topic.order} / 10
                  </span>
                  <span className="inline-flex items-center rounded-md bg-[#0F1B33] px-2 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                    {selectedLevel} · {providerInfo.label}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-slate-900">
                  {topic.titleDe}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{topic.subtitleDe}</p>
              </div>
            </div>

            {/* Provider-specific exam focus note */}
            <div className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
              <span className="font-bold">{providerInfo.label}-Prüfungsfokus: </span>
              {topic.providerFocusNote[selectedProvider]}
            </div>

            {/* Key Exam Vocabulary */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 mr-1">
                Schlüsselwortschatz:
              </span>
              {topic.keyVocab.map((word) => (
                <span
                  key={word}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>

          {/* 4 Skill Tabs */}
          <div
            role="tablist"
            aria-label="Prüfungsteile"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {SKILL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSkill === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  data-testid={`vip-skill-tab-${tab.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveSkill(tab.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                    isActive
                      ? 'border-[#0F1B33] bg-[#0F1B33] text-[#FBBF24] shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/40'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden xl:inline">{tab.label}</span>
                  <span className="xl:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* =============================================================== */}
          {/* SKILL 1: LESEN & SPRACHBAUSTEINE */}
          {/* =============================================================== */}
          {activeSkill === 'lesen' && (
            <div className="space-y-5" data-testid="vip-skill-panel-lesen">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      {levelContent.readingSourceLabel}
                    </p>
                    <h5 className="mt-0.5 font-display text-base sm:text-lg font-bold text-slate-900">
                      {levelContent.readingTitle}
                    </h5>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {providerInfo.label} · {selectedLevel}
                  </span>
                </div>

                <p className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                  {providerInfo.readingNote}
                </p>

                <article className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4 sm:p-5 text-sm leading-7 text-slate-800">
                  {levelContent.readingPassage}
                </article>

                {/* Comprehension Questions */}
                <div className="space-y-4 pt-2">
                  <h6 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Teil A · Leseverstehen (Detail- & Globalverstehen)
                  </h6>
                  {levelContent.readingQuestions.map((q, idx) => {
                    const selected = readingAnswers[q.id];
                    const isCorrect = selected === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                      >
                        <p className="text-sm font-bold text-slate-900">
                          {idx + 1}. {q.prompt}
                        </p>
                        <div className="space-y-1.5">
                          {q.options.map((opt, optIdx) => {
                            const chosen = selected === optIdx;
                            let stateStyle =
                              'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-amber-400';
                            if (readingChecked) {
                              if (optIdx === q.correctIndex) {
                                stateStyle =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                              } else if (chosen && optIdx !== q.correctIndex) {
                                stateStyle =
                                  'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            } else if (chosen) {
                              stateStyle =
                                'border-[#0F1B33] bg-[#0F1B33]/5 text-[#0F1B33] font-semibold';
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setReadingAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                }
                                className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${stateStyle}`}
                              >
                                <span className="font-mono font-bold">
                                  {String.fromCharCode(65 + optIdx)})
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {readingChecked && (
                          <div
                            className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-amber-50 text-amber-950 border border-amber-200'
                            }`}
                          >
                            <span className="font-bold">
                              {isCorrect ? 'Richtig! ' : 'Erklärung: '}
                            </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Sprachbausteine Cloze */}
                <div className="space-y-4 pt-3 border-t border-slate-100">
                  <div>
                    <h6 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Teil B · Sprachbausteine (Grammatik & Wortschatz im Kontext)
                    </h6>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {levelContent.sprachbausteineIntro}
                    </p>
                  </div>

                  {levelContent.sprachbausteine.map((item) => {
                    const selected = readingAnswers[item.id];
                    const isCorrect = selected === item.correctIndex;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2.5"
                      >
                        <p className="text-sm leading-relaxed text-slate-900">
                          <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded bg-[#0F1B33] text-[11px] font-bold text-[#FBBF24]">
                            {item.gapNumber}
                          </span>
                          {item.sentenceBefore}
                          <span className="mx-1 inline-block rounded border border-dashed border-amber-500 bg-amber-50 px-2 py-0.5 font-bold text-amber-950">
                            {selected !== undefined ? item.options[selected] : '_____'}
                          </span>
                          {item.sentenceAfter}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.options.map((opt, optIdx) => {
                            const chosen = selected === optIdx;
                            let btnClass =
                              'border-slate-300 bg-white text-slate-800 hover:border-amber-400';
                            if (readingChecked) {
                              if (optIdx === item.correctIndex) {
                                btnClass =
                                  'border-emerald-500 bg-emerald-600 text-white font-bold';
                              } else if (chosen) {
                                btnClass = 'border-rose-500 bg-rose-600 text-white font-bold';
                              }
                            } else if (chosen) {
                              btnClass = 'border-[#0F1B33] bg-[#0F1B33] text-[#FBBF24] font-bold';
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setReadingAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                                }
                                className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${btnClass}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {readingChecked && (
                          <div
                            className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-amber-50 text-amber-950 border border-amber-200'
                            }`}
                          >
                            <span className="font-bold">
                              {isCorrect ? 'Korrekt! ' : 'Grammatik-Erklärung: '}
                            </span>
                            {item.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Check / Reset Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      data-testid="vip-check-reading-btn"
                      onClick={() => setReadingChecked(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F1B33] px-4 py-2.5 text-xs font-bold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#192A4D]"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Auswerten &amp; Erklärungen anzeigen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReadingAnswers({});
                        setReadingChecked(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zurücksetzen</span>
                    </button>
                  </div>

                  {readingChecked && (
                    <div
                      data-testid="vip-reading-score"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-900"
                    >
                      <Award className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        Ergebnis: {correctReadingItems} / {totalReadingItems} richtig (
                        {Math.round((correctReadingItems / Math.max(1, totalReadingItems)) * 100)}
                        %)
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SKILL 2: SCHRIFTLICHER AUSDRUCK (BRIEFE & E-MAILS) */}
          {/* =============================================================== */}
          {activeSkill === 'schreiben' && (
            <div className="space-y-5" data-testid="vip-skill-panel-schreiben">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      {levelContent.writing.taskType}
                    </p>
                    <h5 className="mt-0.5 font-display text-base sm:text-lg font-bold text-slate-900">
                      {levelContent.writing.title}
                    </h5>
                  </div>
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-950">
                    Ziel: {levelContent.writing.minWords}–{levelContent.writing.maxWords} Wörter
                  </span>
                </div>

                <p className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                  {providerInfo.writingNote}
                </p>

                {/* Situation & Bullet Points */}
                <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 space-y-3">
                  <p className="text-sm leading-relaxed text-slate-800">
                    {levelContent.writing.situation}
                  </p>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
                      Alle Leitpunkte bearbeiten:
                    </p>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-800">
                      {levelContent.writing.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Aufbau / Outline */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {levelContent.writing.structureOutline.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-white p-3"
                    >
                      <p className="text-xs font-extrabold text-[#0F1B33]">{st.step}</p>
                      <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Clickable Redemittel Chips */}
                <div>
                  <p className="text-xs font-bold text-slate-700 mb-2">
                    Prüfungs-Redemittel (Anklicken zum Einfügen in Ihren Text):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {levelContent.writing.redemittel.map((phrase) => (
                      <button
                        key={phrase}
                        type="button"
                        onClick={() => handleInsertRedemittel(phrase)}
                        className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100"
                      >
                        + {phrase}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Writing Workspace */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="vip-writing-draft"
                      className="text-xs font-extrabold uppercase tracking-wide text-slate-700"
                    >
                      Ihr Prüfungstext ({selectedLevel})
                    </label>
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        liveWordCount >= levelContent.writing.minWords
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {liveWordCount} / {levelContent.writing.minWords}–
                      {levelContent.writing.maxWords} Wörter
                    </span>
                  </div>
                  <textarea
                    ref={textareaRef}
                    id="vip-writing-draft"
                    rows={9}
                    value={currentDraft}
                    onChange={(e) => {
                      setDraftsByKey((prev) => ({ ...prev, [draftKey]: e.target.value }));
                      setSubmitWritingFeedback(null);
                    }}
                    placeholder="Schreiben Sie hier Ihren Brief, Ihre E-Mail oder Ihren Forumsbeitrag …"
                    className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    data-testid="vip-writing-check-btn"
                    onClick={handleCheckWriting}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F1B33] px-4 py-2.5 text-xs font-bold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#192A4D]"
                  >
                    <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                    <span>Text automatisch prüfen</span>
                  </button>

                  <button
                    type="button"
                    data-testid="vip-writing-submit-prof-btn"
                    disabled={submittingWriting}
                    onClick={() => void handleSubmitWritingToProf()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C81E1E] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#DC2626] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {submittingWriting
                        ? 'Wird übermittelt …'
                        : 'Zur Korrektur an Prof. Khalid senden'}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="vip-toggle-model-solution-btn"
                    onClick={() => setShowModelSolution((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {showModelSolution ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {showModelSolution ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
                    </span>
                  </button>
                </div>

                {submitWritingFeedback && (
                  <div
                    role="status"
                    className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                      submitWritingFeedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-rose-200 bg-rose-50 text-rose-900'
                    }`}
                  >
                    {submitWritingFeedback.text}
                  </div>
                )}

                {/* Automated Check Result */}
                {writingEval && (
                  <div
                    data-testid="vip-writing-eval-result"
                    className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-amber-700" aria-hidden="true" />
                        <span className="text-sm font-extrabold text-slate-900">
                          VIP-Schreibcheck: {writingEval.score} / 100 Punkte
                        </span>
                      </div>
                      <span className="rounded-lg bg-[#0F1B33] px-2.5 py-1 text-xs font-bold text-[#FBBF24]">
                        {writingEval.gradeLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {writingEval.feedbackItems.map((fb, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 rounded-lg border border-white/80 bg-white p-2.5 text-xs"
                        >
                          {fb.ok ? (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-amber-600 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <p className="font-bold text-slate-900">{fb.label}</p>
                            <p className="mt-0.5 text-slate-600 leading-relaxed">{fb.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Model Solution */}
                {showModelSolution && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                      Komplette VIP-Musterlösung ({selectedLevel})
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-800">
                      {levelContent.writing.modelSolution}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SKILL 3: MÜNDLICHER AUSDRUCK (SPRECHEN TEIL 1, 2 & 3) */}
          {/* =============================================================== */}
          {activeSkill === 'sprechen' && (
            <div className="space-y-4" data-testid="vip-skill-panel-sprechen">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
                <span className="font-bold text-slate-800">{providerInfo.label}-Hinweis: </span>
                {providerInfo.speakingNote}
              </div>

              {/* Teil 1: Präsentation */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#0F1B33] px-2 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                    Teil 1 · Präsentation
                  </span>
                  <h5 className="font-display text-base font-bold text-slate-900">
                    {levelContent.speaking.teil1.title}
                  </h5>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  {levelContent.speaking.teil1.prompt}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {levelContent.speaking.teil1.structure.map((step, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
                    >
                      {i + 1}. {step}
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-900 mb-1">
                    Komplettes Vortragsbeispiel ({selectedLevel})
                  </p>
                  <p className="text-sm leading-7 text-slate-800">
                    „{levelContent.speaking.teil1.samplePresentation}“
                  </p>
                </div>
                <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                  <span className="font-bold">Prüfer-Tipp: </span>
                  {levelContent.speaking.teil1.examinerTip}
                </p>
              </section>

              {/* Teil 2: Diskussion (Pro & Contra) */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#C81E1E] px-2 py-0.5 text-[11px] font-extrabold text-white">
                    Teil 2 · Diskussion
                  </span>
                  <h5 className="font-display text-base font-bold text-slate-900">
                    {levelContent.speaking.teil2.title}
                  </h5>
                </div>
                <blockquote className="rounded-xl border-l-4 border-amber-400 bg-slate-50 px-4 py-2.5 text-sm font-semibold italic text-slate-800">
                  {levelContent.speaking.teil2.statement}
                </blockquote>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                      Pro-Argumente
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                      {levelContent.speaking.teil2.proArguments.map((arg, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 space-y-1.5">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-rose-900">
                      Contra-Argumente
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                      {levelContent.speaking.teil2.contraArguments.map((arg, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <XCircle
                            className="h-3.5 w-3.5 shrink-0 text-rose-600 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {levelContent.speaking.teil2.redemittel.map((rm) => (
                    <span
                      key={rm}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {rm}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                  <span className="font-bold">Prüfer-Tipp: </span>
                  {levelContent.speaking.teil2.examinerTip}
                </p>
              </section>

              {/* Teil 3: Gemeinsam etwas planen */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-extrabold text-[#0B1426]">
                    Teil 3 · Gemeinsam planen
                  </span>
                  <h5 className="font-display text-base font-bold text-slate-900">
                    {levelContent.speaking.teil3.title}
                  </h5>
                </div>
                <p className="text-xs sm:text-sm text-slate-700">
                  {levelContent.speaking.teil3.scenario}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {levelContent.speaking.teil3.planningPoints.map((pt, i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-950"
                    >
                      • {pt}
                    </span>
                  ))}
                </div>
                <div className="space-y-2 rounded-xl border border-slate-200 bg-[#FAFBFD] p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Musterdialog (Partnerarbeit)
                  </p>
                  {levelContent.speaking.teil3.dialogueTemplate.map((turn, idx) => (
                    <div
                      key={idx}
                      className={`rounded-lg px-3 py-2 text-xs sm:text-sm ${
                        turn.speaker === 'Kandidat A'
                          ? 'bg-white border border-slate-200 text-slate-800'
                          : 'bg-[#0F1B33]/5 border border-[#0F1B33]/15 text-slate-900'
                      }`}
                    >
                      <span className="font-extrabold text-[#0F1B33] mr-1.5">
                        {turn.speaker}:
                      </span>
                      <span>{turn.line}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                  <span className="font-bold">Prüfer-Tipp: </span>
                  {levelContent.speaking.teil3.examinerTip}
                </p>
              </section>
            </div>
          )}

          {/* =============================================================== */}
          {/* SKILL 4: HÖRVERSTEHEN (AUDIO + VERSTÄNDNISFRAGEN) */}
          {/* =============================================================== */}
          {activeSkill === 'hoeren' && (
            <div className="space-y-5" data-testid="vip-skill-panel-hoeren">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      Hörverstehen · {selectedLevel} · {providerInfo.label}
                    </p>
                    <h5 className="mt-0.5 font-display text-base sm:text-lg font-bold text-slate-900">
                      {levelContent.listening.title}
                    </h5>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {levelContent.listening.context}
                    </p>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {levelContent.listening.durationHint}
                  </span>
                </div>

                {/* Audio Player Box */}
                <div className="rounded-xl border border-[#1E335A] bg-[#0F1B33] p-4 text-white flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24] text-[#0B1426]">
                      <Volume2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#FBBF24]">
                        Deutsche Prüfungs-Sprachausgabe (de-DE)
                      </p>
                      <p className="text-xs text-slate-300">
                        {isSpeakingAudio
                          ? 'Hörtext wird gerade abgespielt …'
                          : 'Starten Sie die Aufnahme und beantworten Sie die Fragen.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Sprechgeschwindigkeit"
                      value={speechRate}
                      onChange={(e) => setSpeechRate(Number(e.target.value))}
                      className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-xs font-semibold text-white"
                    >
                      <option value={0.85} className="text-slate-900">
                        0.85× Langsam
                      </option>
                      <option value={0.95} className="text-slate-900">
                        1.0× Prüfungstempo
                      </option>
                      <option value={1.1} className="text-slate-900">
                        1.1× Schnell
                      </option>
                    </select>

                    {!isSpeakingAudio ? (
                      <button
                        type="button"
                        data-testid="vip-audio-play-btn"
                        onClick={handlePlayAudio}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#FBBF24] px-3.5 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-[#FDE047]"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Abspielen</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopAudio}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#DC2626]"
                      >
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Stopp</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowTranscript((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      {showTranscript ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{showTranscript ? 'Transkript ausblenden' : 'Transkript'}</span>
                    </button>
                  </div>
                </div>

                {audioError && (
                  <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {audioError}
                  </p>
                )}

                {showTranscript && (
                  <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 text-sm leading-7 text-slate-800">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      Hörtext-Transkript zum Nachlesen
                    </p>
                    {levelContent.listening.transcript}
                  </div>
                )}

                {/* Listening Questions */}
                <div className="space-y-3 pt-1">
                  {levelContent.listening.questions.map((q, idx) => {
                    const selected = listeningAnswers[q.id];
                    const isCorrect = selected === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                      >
                        <p className="text-sm font-bold text-slate-900">
                          {idx + 1}. {q.prompt}
                        </p>
                        <div className="space-y-1.5">
                          {q.options.map((opt, optIdx) => {
                            const chosen = selected === optIdx;
                            let stateStyle =
                              'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-amber-400';
                            if (listeningChecked) {
                              if (optIdx === q.correctIndex) {
                                stateStyle =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                              } else if (chosen && optIdx !== q.correctIndex) {
                                stateStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            } else if (chosen) {
                              stateStyle =
                                'border-[#0F1B33] bg-[#0F1B33]/5 text-[#0F1B33] font-semibold';
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setListeningAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                }
                                className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${stateStyle}`}
                              >
                                <span className="font-mono font-bold">
                                  {String.fromCharCode(65 + optIdx)})
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {listeningChecked && (
                          <div
                            className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-amber-50 text-amber-950 border border-amber-200'
                            }`}
                          >
                            <span className="font-bold">
                              {isCorrect ? 'Richtig! ' : 'Erklärung: '}
                            </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      data-testid="vip-check-listening-btn"
                      onClick={() => setListeningChecked(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F1B33] px-4 py-2.5 text-xs font-bold text-[#FBBF24] hover:bg-[#192A4D]"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Hörverstehen auswerten</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setListeningAnswers({});
                        setListeningChecked(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zurücksetzen</span>
                    </button>
                  </div>

                  {listeningChecked && (
                    <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-900">
                      <Award className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        Ergebnis: {correctListeningItems} / {totalListeningItems} richtig
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

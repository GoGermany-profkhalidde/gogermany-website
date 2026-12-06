import {
  AlertCircle,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileCheck2,
  FileText,
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import type {
  LiveCareerStudioPayload,
  LiveCefrLevel,
} from '../../types/liveAiGenerator';
import { fetchLiveCareerStudioPack } from '../../utils/liveAiClient';
import {
  getDiagnosticLabelDe,
  LiveAiDiagnosticError,
  type LiveAiErrorCode,
} from '../../utils/liveAiErrorDiagnosis';
import { AUSBILDUNG_PROFESSIONS } from '../../utils/liveAiPromptLogic';

type CareerSubTab = 'anschreiben' | 'lebenslauf' | 'interview';

const CAREER_LEVELS: LiveCefrLevel[] = ['A2', 'B1', 'B2', 'C1'];

function speakGermanText(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'de-DE';
  utter.rate = 0.94;
  window.speechSynthesis.speak(utter);
}

export function LiveAiCareerStudioPanel() {
  const [selectedProfessionId, setSelectedProfessionId] = useState<string>(
    AUSBILDUNG_PROFESSIONS[0].id
  );
  const [customProfession, setCustomProfession] = useState<string>('');
  const [targetLevel, setTargetLevel] = useState<LiveCefrLevel>('B2');
  const [activeTab, setActiveTab] = useState<CareerSubTab>('anschreiben');
  const [payload, setPayload] = useState<LiveCareerStudioPayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    code?: LiveAiErrorCode;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openQuestionIds, setOpenQuestionIds] = useState<Record<string, boolean>>({});
  const abortRef = useRef<AbortController | null>(null);

  const resolvedProfession =
    customProfession.trim() ||
    AUSBILDUNG_PROFESSIONS.find((p) => p.id === selectedProfessionId)?.labelDe ||
    'Pflegefachkraft / Krankenpflege';

  const generateCareerPack = useCallback(
    async (profession: string, level: LiveCefrLevel) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setErrorState(null);
      setOpenQuestionIds({});

      try {
        const result = await fetchLiveCareerStudioPack({
          profession,
          targetLevel: level,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setPayload(result);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof LiveAiDiagnosticError) {
          setErrorState({ message: err.message, code: err.code });
        } else {
          setErrorState({
            message:
              err instanceof Error
                ? err.message
                : 'Die Bewerbungsunterlagen konnten gerade nicht erstellt werden.',
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section
      data-testid="live-ai-career-studio"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_3px_16px_rgba(15,27,51,0.05)] space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C81E1E]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live KI-Generator · Ausbildung &amp; Bewerbungs-Studio</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#162647]">
            Maßgeschneidertes Anschreiben, Lebenslauf &amp; Vorstellungsgespräch
          </h2>
          <p dir="rtl" className="text-xs font-semibold text-slate-500 text-left">
            إنشاء رسالة تحفيز وسيرة ذاتية وأسئلة مقابلة عمل حية حسب المهنة المختارة
          </p>
        </div>

        <button
          type="button"
          data-testid="live-career-generate-btn"
          disabled={isLoading}
          onClick={() => void generateCareerPack(resolvedProfession, targetLevel)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {payload
              ? 'Neue Übung / Neuen Test generieren'
              : 'Live Bewerbung & Interview generieren'}
          </span>
        </button>
      </div>

      {/* PROFESSION + LEVEL SELECTION */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pt-3 border-t border-slate-100">
        <div className="md:col-span-5 space-y-1.5">
          <label
            htmlFor="live-career-profession-select"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500"
          >
            Ausbildungsberuf wählen
          </label>
          <select
            id="live-career-profession-select"
            data-testid="live-career-profession-select"
            disabled={isLoading}
            value={selectedProfessionId}
            onChange={(e) => {
              setSelectedProfessionId(e.target.value);
              setCustomProfession('');
            }}
            className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs sm:text-sm font-bold text-[#162647] focus:outline-none focus:ring-2 focus:ring-[#162647] disabled:opacity-60"
          >
            {AUSBILDUNG_PROFESSIONS.map((prof) => (
              <option key={prof.id} value={prof.id}>
                {prof.labelDe}
              </option>
            ))}
          </select>
          {AUSBILDUNG_PROFESSIONS.find((p) => p.id === selectedProfessionId)?.labelAr && (
            <p dir="rtl" className="text-[11px] font-semibold text-[#92400E] text-left">
              {AUSBILDUNG_PROFESSIONS.find((p) => p.id === selectedProfessionId)?.labelAr}
            </p>
          )}
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <label
            htmlFor="live-career-custom-profession"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500"
          >
            Oder eigener Wunschberuf (optional)
          </label>
          <input
            id="live-career-custom-profession"
            type="text"
            disabled={isLoading}
            value={customProfession}
            onChange={(e) => setCustomProfession(e.target.value)}
            placeholder="z. B. Erzieher, Bäcker, Zahnmedizinische FA..."
            className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs sm:text-sm font-medium text-[#162647] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#162647]"
          />
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            Sprachniveau
          </span>
          <div className="flex items-center gap-1.5">
            {CAREER_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                disabled={isLoading}
                onClick={() => setTargetLevel(lvl)}
                className={`h-10 flex-1 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer disabled:opacity-60 ${
                  targetLevel === lvl
                    ? 'bg-[#162647] border-[#162647] text-white'
                    : 'bg-[#F8FAFC] border-slate-200 text-[#162647] hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* LOADING STATE */}
      {isLoading && (
        <div
          data-testid="live-career-loading"
          className="rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-10 text-center space-y-2.5"
        >
          <Loader2
            className="mx-auto h-8 w-8 animate-spin text-[#C81E1E]"
            aria-hidden="true"
          />
          <p className="font-display text-base font-extrabold text-[#162647]">
            Neue KI-Aufgabe wird erstellt...
          </p>
          <p className="text-xs text-slate-500">
            Frisches Anschreiben, Lebenslauf-Muster &amp; 6 Interviewfragen für „{resolvedProfession}“ werden generiert.
          </p>
        </div>
      )}

      {/* ERROR STATE */}
      {!isLoading && errorState && (
        <div
          role="alert"
          data-testid="live-career-error"
          className="rounded-2xl border border-rose-200 bg-[#FEF2F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-extrabold text-[#162647]">
                  {getDiagnosticLabelDe(errorState.code)}
                </p>
                {errorState.code && (
                  <span
                    data-testid="live-career-error-code"
                    className="rounded-md bg-rose-100 border border-rose-200 px-2 py-0.5 text-[11px] font-mono font-bold text-[#991B1B]"
                  >
                    {errorState.code}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {errorState.message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void generateCareerPack(resolvedProfession, targetLevel)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#162647] px-3.5 py-2 text-xs font-extrabold text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Erneut versuchen</span>
          </button>
        </div>
      )}

      {/* GENERATED CONTENT TABS */}
      {!isLoading && !errorState && payload && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="live-career-tab-anschreiben"
                onClick={() => setActiveTab('anschreiben')}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === 'anschreiben'
                    ? 'bg-[#162647] text-white'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                }`}
              >
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>Anschreiben (DIN 5008)</span>
              </button>
              <button
                type="button"
                data-testid="live-career-tab-lebenslauf"
                onClick={() => setActiveTab('lebenslauf')}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === 'lebenslauf'
                    ? 'bg-[#162647] text-white'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Lebenslauf-Muster</span>
              </button>
              <button
                type="button"
                data-testid="live-career-tab-interview"
                onClick={() => setActiveTab('interview')}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === 'interview'
                    ? 'bg-[#162647] text-white'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/70'
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Vorstellungsgespräch ({payload.interviewQuestions.length} Fragen)</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <Briefcase className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
              <span>
                {payload.companyName} · {payload.city}
              </span>
            </span>
          </div>

          {activeTab === 'anschreiben' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-[#162647]">
                    Betreff: {payload.anschreibenSubject}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        'anschreiben',
                        `${payload.anschreibenSubject}\n\n${payload.anschreibenBody}`
                      )
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-[#162647] hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedKey === 'anschreiben' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === 'anschreiben' ? 'Kopiert' : 'Text kopieren'}</span>
                  </button>
                </div>
                <div className="whitespace-pre-line text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {payload.anschreibenBody}
                </div>
              </div>
              {payload.anschreibenTipsAr && (
                <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] p-4 space-y-1">
                  <p className="text-xs font-extrabold text-[#92400E]">
                    Bewerbungstipps (Arabisch)
                  </p>
                  <p dir="rtl" className="text-xs sm:text-sm font-semibold text-[#92400E] leading-relaxed text-right">
                    {payload.anschreibenTipsAr}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'lebenslauf' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
                <p className="text-xs font-extrabold text-[#162647]">
                  Kurzprofil – {payload.applicantName} ({payload.profession})
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {payload.lebenslaufProfileDe}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {payload.lebenslaufSections.map((sec, idx) => (
                  <article
                    key={`${sec.headingDe}-${idx}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                  >
                    <h3 className="font-display text-sm font-extrabold text-[#162647]">
                      {sec.headingDe}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {sec.entries.map((entry, eIdx) => (
                        <li key={eIdx} className="leading-relaxed">
                          • {entry}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'interview' && (
            <div className="space-y-3">
              {payload.interviewQuestions.map((q, idx) => {
                const isOpen = Boolean(openQuestionIds[q.id]);
                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenQuestionIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="text-left flex-1 space-y-1 cursor-pointer"
                      >
                        <span className="text-[11px] font-extrabold text-[#C81E1E]">
                          Interviewfrage {idx + 1}
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#162647]">
                          {q.questionDe}
                        </h3>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakGermanText(q.questionDe)}
                          aria-label={`Frage ${idx + 1} anhören`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#162647] hover:bg-[#162647] hover:text-white cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenQuestionIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#162647] cursor-pointer"
                        >
                          <span>{isOpen ? 'Ausblenden' : 'Musterantwort'}</span>
                          {isOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-medium text-[#162647] leading-relaxed">
                            <span className="font-extrabold text-emerald-700">Musterantwort: </span>
                            {q.sampleAnswerDe}
                          </p>
                          <button
                            type="button"
                            onClick={() => speakGermanText(q.sampleAnswerDe)}
                            aria-label="Musterantwort anhören"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#162647] hover:bg-[#162647] hover:text-white cursor-pointer"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p
                          dir="rtl"
                          className="text-xs font-semibold text-[#92400E] leading-relaxed text-right"
                        >
                          نصيحة: {q.tipAr}
                        </p>
                        {q.followUpDe && (
                          <p className="text-xs text-slate-500">
                            <span className="font-bold text-slate-700">Typische Rückfrage: </span>
                            {q.followUpDe}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

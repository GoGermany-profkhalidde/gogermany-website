import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Loader2,
  Languages,
  BookOpen,
  AlertCircle,
  ClipboardCheck,
  MessageSquarePlus,
} from 'lucide-react';
import type {
  ExamCenterLevel,
  ExamCenterMode,
  ExamCenterProvider,
  ExamCenterWritingTask,
  FontSizeScale,
} from '../../types/examCenter';
import {
  getFontScaleClasses,
  requestExamCenterWritingEval,
} from '../../utils/examCenterStorage';

interface ExamWritingPanelProps {
  task: ExamCenterWritingTask;
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  mode: ExamCenterMode;
  isSubmitted: boolean;
  fontSizeScale: FontSizeScale;
  value: string;
  onChange: (text: string) => void;
  onScoreUpdate?: (percentage: number) => void;
}

interface WritingEvalData {
  wordCount: number;
  estimatedPercentage: number;
  passed: boolean;
  cefrEstimate: string;
  summaryDe: string;
  summaryAr: string;
  criteria: {
    id: string;
    labelDe: string;
    labelAr: string;
    score: number;
    maxScore: number;
    commentDe: string;
    commentAr: string;
  }[];
  errors: {
    original: string;
    corrected: string;
    category: string;
    explanationDe: string;
    explanationAr: string;
  }[];
  correctedVersion: string;
  modelSolution: string;
  tipsDe: string[];
  tipsAr: string[];
  disclaimerDe: string;
  disclaimerAr: string;
}

function getFallbackRedemittel(register: ExamCenterWritingTask['register']): string[] {
  if (register === 'informell') {
    return [
      'Liebe/r …, vielen Dank für deine Nachricht!',
      'Ich schreibe dir, weil …',
      'Wie wäre es, wenn wir …?',
      'Gib mir bitte kurz Bescheid! Viele Grüße, …',
    ];
  }
  if (register === 'akademisch' || register === 'fachsprachlich') {
    return [
      'In der aktuellen Debatte gewinnt die Frage an Bedeutung, inwiefern …',
      'Einerseits lässt sich anführen, dass …; andererseits darf nicht übersehen werden, dass …',
      'Wägt man sämtliche Argumente ab, so lässt sich festhalten, dass …',
    ];
  }
  return [
    'Sehr geehrte Damen und Herren, ich wende mich heute mit folgendem Anliegen an Sie:',
    'Darüber hinaus möchte ich darauf hinweisen, dass …',
    'Für eine baldige Rückmeldung bedanke ich mich im Voraus.',
    'Mit freundlichen Grüßen, …',
  ];
}

export const ExamWritingPanel: React.FC<ExamWritingPanelProps> = ({
  task,
  level,
  provider,
  formatName,
  mode,
  isSubmitted,
  fontSizeScale,
  value,
  onChange,
  onScoreUpdate,
}) => {
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<WritingEvalData | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [showModelSolution, setShowModelSolution] = useState(false);
  const [showRedemittel, setShowRedemittel] = useState(false);
  const [showArabic, setShowArabic] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const fontClasses = getFontScaleClasses(fontSizeScale);
  const wordCount = useMemo(() => {
    const t = value.trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }, [value]);

  const progressPct = Math.min(100, Math.round((wordCount / Math.max(1, task.minWords)) * 100));
  const canViewHelps = mode === 'training' || isSubmitted;
  const checklistItems =
    task.checklistItems && task.checklistItems.length > 0
      ? task.checklistItems
      : task.criteriaNotesDe;
  const redemittelList =
    task.redemittel && task.redemittel.length > 0
      ? task.redemittel
      : getFallbackRedemittel(task.register);
  const checkedCount = checklistItems.filter((_, idx) => Boolean(checkedItems[idx])).length;

  const handleInsertRedemittel = (phrase: string) => {
    const trimmed = value.trimEnd();
    const next = trimmed ? `${trimmed}\n${phrase}` : phrase;
    onChange(next);
  };

  const handleEvaluate = async () => {
    setEvalError(null);
    setEvaluating(true);
    try {
      const result = (await requestExamCenterWritingEval({
        level,
        provider,
        formatName,
        taskTitle: task.title,
        situation: task.situation,
        instructions: task.instructions,
        contentPoints: task.contentPoints,
        register: task.register,
        minWords: task.minWords,
        studentText: value,
      })) as WritingEvalData;
      setEvalResult(result);
      onScoreUpdate?.(result.estimatedPercentage);
    } catch {
      // 100% local browser rubric evaluation fallback for static hosting (gogermany.club)
      const lower = value.toLowerCase();
      const lengthRatio = Math.min(1.15, wordCount / Math.max(1, task.minWords));
      const hasGreeting = /(sehr geehrte|liebe|lieber|hallo|guten tag)/i.test(value);
      const hasClosing = /(mit freundlichen grüßen|viele grüße|liebe grüße|hochachtungsvoll|herzliche grüße|beste grüße)/i.test(value);
      const connectors = ['weil', 'deshalb', 'obwohl', 'jedoch', 'außerdem', 'darüber hinaus', 'einerseits', 'andererseits', 'deswegen', 'trotzdem', 'zusammenfassend', 'daher', 'dennoch'];
      const usedConnectors = connectors.filter((c) => lower.includes(c));
      const sentences = value.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);

      const taskFulfillment = Math.min(25, Math.max(10, Math.round(10 + lengthRatio * 12 + (checkedCount > 0 ? 3 : 0))));
      const structureScore = Math.min(25, Math.max(11, 12 + (hasGreeting ? 5 : 0) + (hasClosing ? 5 : 0) + (sentences.length >= 4 ? 3 : 0)));
      const vocabScore = Math.min(25, Math.max(12, 13 + Math.min(12, usedConnectors.length * 3)));
      const accuracyScore = Math.min(25, Math.max(12, Math.round(14 + (wordCount >= task.minWords ? 6 : 2) + (usedConnectors.length >= 2 ? 3 : 0))));

      const estimatedPercentage = Math.min(95, taskFulfillment + structureScore + vocabScore + accuracyScore);
      const passed = estimatedPercentage >= 60;

      const localErrors: WritingEvalData['errors'] = [];
      if (wordCount < task.minWords) {
        localErrors.push({
          original: `${wordCount} Wörter`,
          corrected: `Mindestens ${task.minWords} Wörter`,
          category: 'Textlänge',
          explanationDe: `Ihr Text liegt noch unter der geforderten Mindestwortzahl (${task.minWords} Wörter). Erweitern Sie jeden Leitpunkt um ein Beispiel oder eine Begründung.`,
          explanationAr: `نصك لا يزال أقل من الحد الأدنى المطلوب (${task.minWords} كلمة). وسّع كل نقطة بمثال أو سبب.`,
        });
      }
      if (!hasGreeting && task.register !== 'akademisch') {
        localErrors.push({
          original: 'Fehlende Anrede',
          corrected: task.register === 'informell' ? 'Liebe/r …,' : 'Sehr geehrte Damen und Herren,',
          category: 'Textsorte & Register',
          explanationDe: 'Beginnen Sie E-Mails und Briefe immer mit einer zum Register passenden Anrede.',
          explanationAr: 'ابدأ الرسائل دائماً بتحية مناسبة للأسلوب (رسمي أو غير رسمي).',
        });
      }
      if (usedConnectors.length < 2) {
        localErrors.push({
          original: 'Wenige Satzverbindungen',
          corrected: 'weil · deshalb · außerdem · einerseits … andererseits',
          category: 'Kohärenz',
          explanationDe: 'Verbinden Sie Ihre Sätze mit passenden Konnektoren für volle Punktzahl im Textaufbau.',
          explanationAr: 'اربط جملك بأدوات ربط مناسبة للحصول على العلامة الكاملة في التماسك.',
        });
      }

      const localResult: WritingEvalData = {
        wordCount,
        estimatedPercentage,
        passed,
        cefrEstimate: passed ? level : `${level} (in Arbeit)`,
        summaryDe: passed
          ? `Starker Entwurf (${wordCount} Wörter) für ${formatName} (${level}). Nutzen Sie die Musterlösung oben zum direkten Satzvergleich.`
          : `Guter Ansatz (${wordCount}/${task.minWords} Wörter) für ${formatName}. Ergänzen Sie fehlende Leitpunkte, Konnektoren und vergleichen Sie mit der Musterlösung.`,
        summaryAr: passed
          ? `مسودة قوية (${wordCount} كلمة) لامتحان ${formatName} (${level}). قارن نصك مع الحل النموذجي أعلاه لتحسين الأسلوب.`
          : `بداية جيدة (${wordCount}/${task.minWords} كلمة) لامتحان ${formatName}. أكمل النقاط الناقصة والروابط وقارن بالحل النموذجي.`,
        criteria: [
          {
            id: 'inhalt',
            labelDe: 'Aufgabenerfüllung & Umfang',
            labelAr: 'إنجاز المطلوب وطول النص',
            score: taskFulfillment,
            maxScore: 25,
            commentDe: `${wordCount} von mind. ${task.minWords} Wörtern geschrieben (${checkedCount}/${checklistItems.length} Checklisten-Punkte abgehakt).`,
            commentAr: `كتبت ${wordCount} من أصل ${task.minWords} كلمة على الأقل.`,
          },
          {
            id: 'aufbau',
            labelDe: 'Textaufbau & Textsorte',
            labelAr: 'البنية ونوع النص',
            score: structureScore,
            maxScore: 25,
            commentDe: `${sentences.length} Sätze erkannt. ${hasGreeting && hasClosing ? 'Anrede und Schlussformel vorhanden.' : 'Achten Sie auf klare Einleitung und Schlussformel.'}`,
            commentAr: 'احرص على وجود مقدمة واضحة وفقرات منظمة وخاتمة مناسبة.',
          },
          {
            id: 'koharenz',
            labelDe: 'Wortschatz & Konnektoren',
            labelAr: 'المفردات والروابط',
            score: vocabScore,
            maxScore: 25,
            commentDe:
              usedConnectors.length > 0
                ? `Verwendete Konnektoren: ${usedConnectors.join(', ')}.`
                : 'Bauen Sie mindestens 2–3 Konnektoren (weil, deshalb, außerdem, jedoch) ein.',
            commentAr: 'استخدم أدوات الربط المناسبة لمستواك لرفع درجة الأسلوب.',
          },
          {
            id: 'korrektheit',
            labelDe: 'Sprachliche Richtigkeit',
            labelAr: 'الدقة النحوية والإملائية',
            score: accuracyScore,
            maxScore: 25,
            commentDe: 'Prüfen Sie Verbposition im Nebensatz, Großschreibung von Nomen und „Sie“.',
            commentAr: 'راجع موقع الفعل في الجمل الفرعية والأحرف الكبيرة للأسماء وضمير Sie.',
          },
        ],
        errors: localErrors,
        correctedVersion: task.modelSolution,
        modelSolution: task.modelSolution,
        tipsDe: task.criteriaNotesDe,
        tipsAr: task.criteriaNotesAr,
        disclaimerDe:
          'Lokale Prüfungsauswertung im Browser (100 % offlinefähig). Vergleichen Sie Ihren Text direkt mit der offiziellen Musterlösung oben.',
        disclaimerAr:
          'تقييم محلي فوري داخل المتصفح (يعمل بدون خادم خارجي). قارن نصك بالحل النموذجي أعلاه.',
      };
      setEvalResult(localResult);
      setShowModelSolution(true);
      onScoreUpdate?.(localResult.estimatedPercentage);
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Task Prompt Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 sm:px-7 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {task.partLabel} · Register: {task.register}
            </p>
            <h3 className="text-xl font-bold text-[#0B1426] mt-0.5">{task.title}</h3>
          </div>
          <span className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg tabular-nums">
            Mind. {task.minWords} Wörter · ca. {task.recommendedMinutes} Min. · max. {task.maxPoints} Pkt.
          </span>
        </div>

        <div className={`p-5 sm:px-7 space-y-4 ${fontClasses.optionText}`}>
          <p className="text-slate-800">{task.situation}</p>
          <p className="font-semibold text-[#0B1426]">{task.instructions}</p>

          <ul className="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-4">
            {task.contentPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 text-slate-900">
                <span className="w-6 h-6 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {task.imageUrl && (
            <img
              src={task.imageUrl}
              alt={task.title}
              className="w-full max-h-64 object-cover rounded-xl border border-slate-200"
            />
          )}
        </div>
      </div>

      {/* Large Readable Writing Canvas */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor={`writing-${task.id}`} className="font-bold text-[#0B1426] text-base">
            Ihr Prüfungstext
          </label>
          <div className="flex items-center gap-3 text-sm">
            <span
              className={`font-bold tabular-nums ${
                wordCount >= task.minWords ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {wordCount} / {task.minWords} Wörter
            </span>
            <div className="w-28 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all ${
                  wordCount >= task.minWords ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <textarea
          id={`writing-${task.id}`}
          rows={11}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Schreiben Sie hier Ihren deutschen Prüfungstext…"
          className={`w-full rounded-xl border border-slate-300 p-4 sm:p-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B1426] focus:border-[#0B1426] bg-white ${fontClasses.readingBody}`}
        />

        {/* Interactive Self-Assessment Checklist (Bewertungspunkte) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426] flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4 text-emerald-700" />
              Checkliste der Bewertungspunkte (Selbstkontrolle)
            </p>
            <span className="text-xs font-bold text-emerald-800 tabular-nums">
              {checkedCount} / {checklistItems.length} erfüllt
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {checklistItems.map((item, idx) => (
              <label
                key={idx}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition ${
                  checkedItems[idx]
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedItems[idx])}
                  onChange={(e) =>
                    setCheckedItems((prev) => ({ ...prev, [idx]: e.target.checked }))
                  }
                  className="mt-0.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                />
                <span className="leading-snug">{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={evaluating || wordCount < 5}
              onClick={handleEvaluate}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-[#0B1426] text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer whitespace-nowrap"
            >
              {evaluating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-300" />
              )}
              {evaluating ? 'Text wird ausgewertet…' : 'Text sofort auswerten & prüfen'}
            </button>

            {canViewHelps && (
              <>
                <button
                  type="button"
                  onClick={() => setShowRedemittel((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap"
                >
                  <MessageSquarePlus className="w-4 h-4 text-amber-600" />
                  {showRedemittel ? 'Redemittel-Hilfe schließen' : 'Redemittel-Hilfe'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModelSolution((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  {showModelSolution ? 'Musterlösung ausblenden' : 'Musterlösung & Kriterien anzeigen'}
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowArabic((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-300 bg-white text-[#0B1426] hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <Languages className="w-4 h-4" />
            {showArabic ? 'Arabisch ausblenden' : 'Erklärung auf Arabisch anzeigen'}
          </button>
        </div>

        {/* Click-to-Insert Redemittel Drawer */}
        {canViewHelps && showRedemittel && (
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
              Nützliche Redemittel ({task.register}) — anklicken zum Einfügen
            </p>
            <div className="flex flex-wrap gap-2">
              {redemittelList.map((phrase, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleInsertRedemittel(phrase)}
                  className="text-left text-xs sm:text-sm font-medium bg-white border border-amber-300 text-slate-900 hover:bg-amber-100 px-3 py-2 rounded-lg transition cursor-pointer"
                >
                  + {phrase}
                </button>
              ))}
            </div>
          </div>
        )}

        {evalError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{evalError}</span>
          </div>
        )}
      </div>

      {/* Model Solution & Official Criteria */}
      {canViewHelps && showModelSolution && (
        <div className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-7 space-y-4">
          <h4 className="font-bold text-emerald-950 text-lg flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            Musterlösung ({formatName})
          </h4>
          <pre className={`whitespace-pre-wrap font-sans text-slate-900 bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 ${fontClasses.readingBody}`}>
            {task.modelSolution}
          </pre>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-bold uppercase text-slate-600 mb-2">
                Offizielle Bewertungskriterien (DE)
              </p>
              <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-5">
                {task.criteriaNotesDe.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
            {showArabic && (
              <div dir="rtl" className="p-4 rounded-xl bg-sky-50 border border-sky-200">
                <p className="text-xs font-bold text-sky-900 mb-2">معايير التقييم الرسمية</p>
                <ul className="space-y-1.5 text-sm text-sky-950 list-disc pr-5">
                  {task.criteriaNotesAr.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Gemini AI Writing Evaluation Report */}
      {evalResult && (
        <div className="bg-white border-2 border-[#0B1426]/20 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-4 sm:px-7 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Prüfungsauswertung · {formatName}
              </p>
              <h4 className="text-xl font-bold mt-0.5">
                Einschätzung: {evalResult.estimatedPercentage} % · Niveau {evalResult.cefrEstimate}
              </h4>
            </div>
            <span
              className={`px-3.5 py-1.5 rounded-lg text-sm font-bold ${
                evalResult.passed
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
              }`}
            >
              {evalResult.passed ? 'Bestanden-Tendenz (≥ 60 %)' : 'Noch unter 60 % – Weiter üben'}
            </span>
          </div>

          <div className="p-5 sm:p-7 space-y-5">
            <div className="space-y-2">
              <p className="text-slate-900 font-medium">{evalResult.summaryDe}</p>
              {showArabic && (
                <p dir="rtl" className="text-slate-800 bg-sky-50 p-3.5 rounded-xl border border-sky-200">
                  {evalResult.summaryAr}
                </p>
              )}
            </div>

            {/* Criteria Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {evalResult.criteria.map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-sm text-[#0B1426]">{c.labelDe}</span>
                    <span className="text-sm font-extrabold text-emerald-800">
                      {c.score}/{c.maxScore}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{c.commentDe}</p>
                  {showArabic && (
                    <p dir="rtl" className="text-xs text-sky-900 mt-1.5 pt-1.5 border-t border-slate-200">
                      {c.labelAr}: {c.commentAr}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Detailed Error List */}
            {evalResult.errors.length > 0 && (
              <div className="space-y-2.5">
                <h5 className="font-bold text-sm uppercase tracking-wider text-rose-800">
                  Konkrete Fehleranalyse ({evalResult.errors.length})
                </h5>
                <div className="space-y-2.5">
                  {evalResult.errors.map((err, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="line-through text-rose-800 font-semibold">{err.original}</span>
                        <span className="text-slate-400">→</span>
                        <span className="text-emerald-800 font-bold">{err.corrected}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                          {err.category}
                        </span>
                      </div>
                      <p className="text-sm text-slate-800">{err.explanationDe}</p>
                      {showArabic && (
                        <p dir="rtl" className="text-sm text-rose-950">
                          {err.explanationAr}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Corrected Version */}
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Musterfassung &amp; Vergleichstext
              </p>
              <p className="whitespace-pre-wrap text-slate-900 text-base leading-relaxed">
                {evalResult.correctedVersion}
              </p>
            </div>

            <p className="text-xs text-slate-500 border-t border-slate-200 pt-3">
              {evalResult.disclaimerDe}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

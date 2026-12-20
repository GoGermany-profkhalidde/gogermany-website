import {
  AlertTriangle,
  BookMarked,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  LayoutGrid,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Send,
  Table2,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import type {
  DailyVocabArticle,
  DailyVocabItem,
  DailyVocabLevel,
  DailyVocabPartOfSpeech,
  DailyVocabPrintMode,
  DailyVocabSet,
  DailyVocabTopicId,
} from '../../types/dailyVocab';
import {
  buildDaySetLabel,
  buildStarterA1VocabSet,
  buildStarterDailyVocabSet,
  buildTelegramShareUrl,
  buildWhatsAppShareText,
  buildWhatsAppShareUrl,
  computeNextDayNumber,
  createRandomVocabSeed,
  DAILY_VOCAB_LEVELS,
  formatGermanDate,
  getDefaultTopicForVocabLevel,
  getTopicsForVocabLevel,
  loadSavedDailyVocabSets,
  loadUsedVocabWords,
  mergeUsedVocabWords,
  persistDailyVocabSets,
  persistUsedVocabWords,
  removeDailyVocabSet,
  resolveDailyVocabTopicLabel,
  splitGermanArticlePrefix,
  upsertDailyVocabSet,
} from '../../utils/dailyVocabLogic';
import { requestGenerateDailyVocab } from '../../utils/dailyVocabClient';
import {
  speakGermanGrammarText,
  stopGermanGrammarSpeech,
} from '../../utils/dozentenGrammarLogic';
import {
  normalizeReviewStatus,
  parseDailyVocabImportText,
  REVIEW_STATUS_META,
  serializeDailyVocabSetsToCsv,
  serializeDailyVocabSetsToJson,
  toggleReviewStatus,
} from '../../utils/courseAuthorLogic';

import type { PdfExportResult } from '../../utils/dozentenPdfExporter';

interface DailyVocabStudioViewProps {
  legacyAdminToken?: string | null;
  onPrintDailyVocab: (
    vocabSet: DailyVocabSet,
    mode: DailyVocabPrintMode
  ) => Promise<PdfExportResult> | void;
}

const LEVEL_BADGE_COLORS: Record<DailyVocabLevel, string> = {
  A1: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  A2: 'bg-teal-50 text-teal-800 border-teal-200',
  B1: 'bg-sky-50 text-sky-800 border-sky-200',
  B2: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  C1: 'bg-purple-50 text-purple-800 border-purple-200',
  C2: 'bg-rose-50 text-rose-800 border-rose-200',
};

const POS_BADGE_COLORS: Record<DailyVocabItem['partOfSpeech'], string> = {
  Nomen: 'bg-blue-50 text-blue-800 border-blue-200',
  Verb: 'bg-amber-50 text-amber-800 border-amber-200',
  Adjektiv: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Ausdruck: 'bg-slate-100 text-slate-700 border-slate-200',
};

const ARTICLE_BADGE_STYLES: Record<Exclude<DailyVocabArticle, null>, string> = {
  der: 'bg-blue-50 text-blue-800 border-blue-200',
  die: 'bg-rose-50 text-rose-800 border-rose-200',
  das: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

function renderFormattedWord(item: DailyVocabItem, highlightArticles: boolean) {
  if (!highlightArticles) {
    return <span>{item.word}</span>;
  }
  const { article, rest } = splitGermanArticlePrefix(item.word, item.partOfSpeech);
  if (!article) {
    return <span>{item.word}</span>;
  }
  return (
    <span className="inline-flex flex-wrap items-baseline gap-1.5">
      <span
        data-testid={`a1-article-badge-${article}`}
        className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[11px] font-extrabold leading-none ${ARTICLE_BADGE_STYLES[article]}`}
      >
        {article}
      </span>
      <span>{rest}</span>
    </span>
  );
}

export function DailyVocabStudioView({
  legacyAdminToken,
  onPrintDailyVocab,
}: DailyVocabStudioViewProps) {
  const [savedSets, setSavedSets] = useState<DailyVocabSet[]>(() =>
    loadSavedDailyVocabSets()
  );
  const [usedWords, setUsedWords] = useState<string[]>(() => loadUsedVocabWords());

  const [activeSet, setActiveSet] = useState<DailyVocabSet>(() => {
    const existing = loadSavedDailyVocabSets();
    return existing[0] ?? buildStarterDailyVocabSet();
  });

  const [selectedLevel, setSelectedLevel] = useState<DailyVocabLevel>(
    () => activeSet.level
  );
  const [selectedTopicId, setSelectedTopicId] = useState<DailyVocabTopicId>(
    () => activeSet.topicId
  );
  const [customTopic, setCustomTopic] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [historyOpen, setHistoryOpen] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);
  const [offlineDebugDetail, setOfflineDebugDetail] = useState<string | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pdfExportingMode, setPdfExportingMode] =
    useState<DailyVocabPrintMode | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const vocabImportInputRef = useRef<HTMLInputElement | null>(null);

  const todayGerman = useMemo(() => formatGermanDate(new Date()), []);
  const nextDayNumber = useMemo(() => computeNextDayNumber(savedSets), [savedSets]);

  const availableTopics = useMemo(
    () => getTopicsForVocabLevel(selectedLevel),
    [selectedLevel]
  );

  const isA1ControlMode = selectedLevel === 'A1';
  const isActiveSetA1 = activeSet.level === 'A1';

  const isCurrentSetSaved = useMemo(
    () => savedSets.some((s) => s.id === activeSet.id),
    [savedSets, activeSet.id]
  );

  useEffect(() => {
    return () => {
      stopGermanGrammarSpeech();
    };
  }, []);

  const flashToast = useCallback((msg: string) => {
    setStatusToast(msg);
    window.setTimeout(() => {
      setStatusToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const handleSelectLevel = useCallback(
    (lvl: DailyVocabLevel) => {
      setSelectedLevel(lvl);
      const nextTopics = getTopicsForVocabLevel(lvl);
      const currentTopicValid = nextTopics.some((t) => t.id === selectedTopicId);
      if (!currentTopicValid) {
        setSelectedTopicId(getDefaultTopicForVocabLevel(lvl));
      }

      if (lvl === 'A1' && activeSet.level !== 'A1') {
        const savedA1 = savedSets.find((s) => s.level === 'A1');
        setActiveSet(savedA1 ?? buildStarterA1VocabSet());
      } else if (lvl !== 'A1' && activeSet.level === 'A1' && activeSet.source === 'starter') {
        const savedMatching =
          savedSets.find((s) => s.level === lvl) ??
          savedSets.find((s) => s.level !== 'A1');
        setActiveSet(savedMatching ?? buildStarterDailyVocabSet());
      }
    },
    [activeSet.level, activeSet.source, savedSets, selectedTopicId]
  );

  const handleSpeak = useCallback(
    (key: string, text: string) => {
      if (speakingKey === key) {
        stopGermanGrammarSpeech();
        setSpeakingKey(null);
        return;
      }
      setSpeakingKey(key);
      const ok = speakGermanGrammarText(text, () => {
        setSpeakingKey((curr) => (curr === key ? null : curr));
      });
      if (!ok) {
        setSpeakingKey(null);
      }
    },
    [speakingKey]
  );

  const handleGenerateNewSet = useCallback(async () => {
    setErrorMsg(null);
    setStatusToast(null);
    setOfflineNotice(null);
    setOfflineDebugDetail(null);
    setIsGenerating(true);
    stopGermanGrammarSpeech();
    setSpeakingKey(null);

    try {
      const now = new Date();
      const dateLabel = formatGermanDate(now);
      const seed = createRandomVocabSeed();
      const topicLabel = resolveDailyVocabTopicLabel(selectedTopicId, customTopic);
      const dayNumber = computeNextDayNumber(savedSets);

      const outcome = await requestGenerateDailyVocab(
        {
          level: selectedLevel,
          topicId: selectedTopicId,
          topicLabel,
          customTopic: selectedTopicId === 'eigenes-thema' ? customTopic.trim() : '',
          excludeWords: usedWords.slice(0, 250),
          seed,
          dayNumber,
          dateLabel,
        },
        legacyAdminToken
      );

      const newSet = outcome.vocabSet;

      const nextUsed = mergeUsedVocabWords(usedWords, newSet.items);
      persistUsedVocabWords(nextUsed);
      setUsedWords(nextUsed);

      const nextHistory = upsertDailyVocabSet(savedSets, newSet);
      persistDailyVocabSets(nextHistory);
      setSavedSets(nextHistory);
      setActiveSet(newSet);

      if (outcome.isOfflineFallback) {
        setOfflineNotice(
          outcome.notice || 'Offline-Modus aktiv – vorgefertigtes Set geladen.'
        );
        setOfflineDebugDetail(
          outcome.debugDetail ||
            (outcome.failedUrl ? `Fehlgeschlagener Endpunkt: ${outcome.failedUrl}` : null)
        );
      } else {
        setOfflineDebugDetail(null);
        flashToast(
          `Neues KI-Set (${buildDaySetLabel(dayNumber, dateLabel)} · ${selectedLevel}) generiert & im Verlauf gespeichert.`
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unbekannter Fehler beim Generieren der 15 Wörter.';
      setErrorMsg(msg);
    } finally {
      setIsGenerating(false);
    }
  }, [
    customTopic,
    flashToast,
    legacyAdminToken,
    savedSets,
    selectedLevel,
    selectedTopicId,
    usedWords,
  ]);

  const handleSaveActiveSet = useCallback(() => {
    const nextHistory = upsertDailyVocabSet(savedSets, activeSet);
    persistDailyVocabSets(nextHistory);
    setSavedSets(nextHistory);

    const nextUsed = mergeUsedVocabWords(usedWords, activeSet.items);
    persistUsedVocabWords(nextUsed);
    setUsedWords(nextUsed);

    flashToast(
      `Set „${buildDaySetLabel(activeSet.dayNumber, activeSet.dateLabel)}“ wurde im Verlauf gespeichert.`
    );
  }, [activeSet, flashToast, savedSets, usedWords]);

  const handleDeleteSavedSet = useCallback(
    (setId: string) => {
      const nextHistory = removeDailyVocabSet(savedSets, setId);
      persistDailyVocabSets(nextHistory);
      setSavedSets(nextHistory);
      flashToast('Gespeichertes Set wurde aus dem Verlauf entfernt.');
    },
    [flashToast, savedSets]
  );

  const handleResetUsedWords = useCallback(() => {
    persistUsedVocabWords([]);
    setUsedWords([]);
    flashToast('Wort-Wiederholungssperre wurde zurückgesetzt.');
  }, [flashToast]);

  const handleToggleActiveSetStatus = useCallback(() => {
    const nextStatus = toggleReviewStatus(activeSet.reviewStatus);
    const updatedSet: DailyVocabSet = {
      ...activeSet,
      reviewStatus: nextStatus,
    };
    setActiveSet(updatedSet);
    const nextHistory = upsertDailyVocabSet(savedSets, updatedSet);
    persistDailyVocabSets(nextHistory);
    setSavedSets(nextHistory);
    flashToast(`Set-Status auf „${REVIEW_STATUS_META[nextStatus].label}“ geändert.`);
  }, [activeSet, flashToast, savedSets]);

  const handleUpdateActiveSetField = useCallback(
    (updater: (prev: DailyVocabSet) => DailyVocabSet) => {
      setActiveSet((prev) => updater(prev));
    },
    []
  );

  const triggerTextDownload = useCallback((content: string, mime: string, filename: string) => {
    if (typeof document === 'undefined') return;
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, []);

  const handleExportVocabJson = useCallback(
    (setsToExport: DailyVocabSet[], label: string) => {
      if (setsToExport.length === 0) return;
      const json = serializeDailyVocabSetsToJson(setsToExport);
      const stamp = new Date().toISOString().slice(0, 10);
      triggerTextDownload(
        json,
        'application/json;charset=utf-8',
        `gogermany-wortschatz-sets-${stamp}.json`
      );
      flashToast(`${label} als JSON exportiert.`);
    },
    [flashToast, triggerTextDownload]
  );

  const handleExportVocabCsv = useCallback(
    (setsToExport: DailyVocabSet[], label: string) => {
      if (setsToExport.length === 0) return;
      const csv = serializeDailyVocabSetsToCsv(setsToExport);
      const stamp = new Date().toISOString().slice(0, 10);
      triggerTextDownload(
        csv,
        'text/csv;charset=utf-8',
        `gogermany-wortschatz-sets-${stamp}.csv`
      );
      flashToast(`${label} als CSV exportiert.`);
    },
    [flashToast, triggerTextDownload]
  );

  const handleImportVocabFile = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      setErrorMsg(null);
      try {
        const rawText = await file.text();
        const imported = parseDailyVocabImportText(rawText, file.name);
        let nextHistory = savedSets;
        for (const importedSet of [...imported].reverse()) {
          nextHistory = upsertDailyVocabSet(nextHistory, importedSet);
        }
        persistDailyVocabSets(nextHistory);
        setSavedSets(nextHistory);
        setActiveSet(imported[0]);
        setSelectedLevel(imported[0].level);
        flashToast(
          `${imported.length} Wortschatz-Set(s) aus „${file.name}“ importiert (Verlauf blieb unberührt).`
        );
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Import fehlgeschlagen. Bitte eine gültige JSON- oder CSV-Datei auswählen.'
        );
      }
    },
    [flashToast, savedSets]
  );

  const handleCopyShareText = useCallback(
    async (set: DailyVocabSet) => {
      const text = buildWhatsAppShareText(set);
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(set.id);
        flashToast('Wortschatz-Text für WhatsApp/Telegram in die Zwischenablage kopiert.');
        window.setTimeout(() => {
          setCopiedId((curr) => (curr === set.id ? null : curr));
        }, 2200);
      } catch {
        flashToast('Kopieren fehlgeschlagen — bitte nutze den direkten WhatsApp- oder Telegram-Link.');
      }
    },
    [flashToast]
  );

  const handleExportPdf = useCallback(
    async (vocabSet: DailyVocabSet, mode: DailyVocabPrintMode) => {
      if (pdfExportingMode !== null) return;
      setPdfExportingMode(mode);
      setErrorMsg(null);
      try {
        const result = await onPrintDailyVocab(vocabSet, mode);
        if (result && result.filename) {
          flashToast(
            result.method === 'pdf-download'
              ? `✅ DIN-A4 PDF „${result.filename}“ heruntergeladen.`
              : `Druckansicht für „${result.filename}“ geöffnet.`
          );
        }
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'PDF konnte nicht erstellt werden. Bitte erneut versuchen.';
        setErrorMsg(msg);
      } finally {
        setPdfExportingMode(null);
      }
    },
    [flashToast, onPrintDailyVocab, pdfExportingMode]
  );

  const activeDayLabel = buildDaySetLabel(activeSet.dayNumber, activeSet.dateLabel);

  return (
    <div className="space-y-5" data-testid="daily-vocab-studio-view">
      {/* Top Control Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-700 mb-1">
              <BookMarked className="w-4 h-4" aria-hidden="true" />
              GoGermany Dozenten-Studio · Täglicher Wortschatz
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              📚 Täglicher Wortschatz (15 Wörter · A1–C2)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Täglich 15 neue, nicht wiederholte Wörter inkl. Artikel/Plural, Verbformen, Gegenteilen, Arabisch (RTL), Audio (de-DE) &amp; GoGermany DIN-A4-Druck.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              data-testid="daily-vocab-today-badge"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold tabular-nums"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              {buildDaySetLabel(nextDayNumber, todayGerman)}
            </span>
            <span className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 tabular-nums">
              {usedWords.length} genutzte Wörter gemerkt
            </span>
          </div>
        </div>

        {/* Dedicated A1-Anfänger-Modus Banner when Level A1 is selected */}
        {isA1ControlMode && (
          <div
            data-testid="daily-vocab-a1-mode-banner"
            className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5"
          >
            <div className="space-y-0.5">
              <div className="text-xs font-extrabold text-emerald-900">
                🌱 A1-Anfänger-Modus aktiv · Ganz leichte Alltagswörter &amp; kurze Präsens-Sätze (5–8 Wörter)
              </div>
              <p className="text-[11px] text-emerald-800">
                Keine schweren Grammatikbegriffe: Nomen mit farbigem Artikel + Plural, Verben als{' '}
                <span className="font-bold">Infinitiv · ich ... / er ...</span>, 2–4 Wörter Hilfe &amp; leichtes A1-Übungsblatt (Artikel + Zuordnung).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0 text-[11px] font-extrabold">
              <span className="px-2 py-0.5 rounded border bg-blue-50 text-blue-800 border-blue-200">
                der (maskulin)
              </span>
              <span className="px-2 py-0.5 rounded border bg-rose-50 text-rose-800 border-rose-200">
                die (feminin)
              </span>
              <span className="px-2 py-0.5 rounded border bg-emerald-50 text-emerald-800 border-emerald-300">
                das (neutral)
              </span>
            </div>
          </div>
        )}

        {/* Row 1: Level Selector (A1-C2) + Topic Selector + Generate CTA */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-end">
          {/* Level Buttons A1-C2 */}
          <div className="xl:col-span-4 space-y-1.5">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              1. Niveau-Auswahl (A1–C2)
            </label>
            <div
              role="group"
              aria-label="Niveau-Auswahl A1 bis C2"
              className="grid grid-cols-6 gap-1.5"
            >
              {DAILY_VOCAB_LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={active}
                    data-testid={`daily-vocab-level-${lvl}`}
                    onClick={() => handleSelectLevel(lvl)}
                    className={`py-2 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                      active
                        ? lvl === 'A1'
                          ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                          : 'bg-red-600 border-red-600 text-white shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Selector + Optional Custom Input */}
          <div className="xl:col-span-5 space-y-1.5">
            <label
              htmlFor="daily-vocab-topic-select"
              className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600"
            >
              {isA1ControlMode
                ? '2. A1-Anfänger-Thema wählen'
                : '2. Themen-Auswahl (optional)'}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                id="daily-vocab-topic-select"
                data-testid="daily-vocab-topic-select"
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value as DailyVocabTopicId)}
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:border-red-600"
              >
                {availableTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.label}
                  </option>
                ))}
              </select>

              {selectedTopicId === 'eigenes-thema' && (
                <input
                  type="text"
                  data-testid="daily-vocab-custom-topic-input"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  maxLength={120}
                  placeholder={
                    isA1ControlMode
                      ? 'z. B. Farben & Kleidung, Mein Tag...'
                      : 'z. B. Pflege & Krankenhaus, Bewerbung...'
                  }
                  aria-label="Eigenes Thema eingeben"
                  className="flex-1 rounded-lg border border-red-300 bg-red-50/40 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:bg-white"
                />
              )}
            </div>
          </div>

          {/* Primary Generate Button */}
          <div className="xl:col-span-3">
            <button
              type="button"
              data-testid="daily-vocab-generate-btn"
              disabled={isGenerating}
              onClick={handleGenerateNewSet}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer disabled:cursor-wait"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  15 Wörter werden generiert...
                </>
              ) : (
                <span>
                  {isA1ControlMode
                    ? '✨ 15 neue A1-Wörter generieren'
                    : '✨ 15 neue Wörter generieren'}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: Direct DIN-A4 PDF Downloads + Save/History + Share + View Switch */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="daily-vocab-print-study-btn"
              disabled={pdfExportingMode !== null}
              onClick={() => handleExportPdf(activeSet, 'study')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait"
              title={
                isActiveSetA1
                  ? 'A1-Anfänger-Lernblatt (15 Wörter mit farbigen Artikeln & Arabisch) als DIN-A4 PDF herunterladen'
                  : 'Schüler-Lernblatt (15 Wörter mit Erklärung, Beispiel & Arabisch) als DIN-A4 PDF herunterladen'
              }
            >
              {pdfExportingMode === 'study' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  PDF wird erstellt…
                </>
              ) : isActiveSetA1 ? (
                '📄 A1-Lernblatt (PDF)'
              ) : (
                '📄 Lernblatt (PDF)'
              )}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-pdf-exercises-btn"
              disabled={pdfExportingMode !== null}
              onClick={() => handleExportPdf(activeSet, 'exercises')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-900 text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait"
              title={
                isActiveSetA1
                  ? 'Separates A1-Schüler-Übungsblatt (Artikel + Zuordnung, ohne Lösungen) als DIN-A4 PDF herunterladen'
                  : 'Separates Schüler-Übungsblatt (15 Lückensätze + Wort-Box, ohne Lösungen) als DIN-A4 PDF herunterladen'
              }
            >
              {pdfExportingMode === 'exercises' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" aria-hidden="true" />
                  PDF wird erstellt…
                </>
              ) : (
                '📝 Übungen (PDF)'
              )}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-pdf-solutions-btn"
              disabled={pdfExportingMode !== null}
              onClick={() => handleExportPdf(activeSet, 'solutions')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait"
              title={
                isActiveSetA1
                  ? 'Separates A1-Dozenten-Lösungsblatt (alle Lösungen zu Artikel & Zuordnung) als DIN-A4 PDF herunterladen'
                  : 'Separates Dozenten-Lösungsblatt (alle 15 Lösungen) als DIN-A4 PDF herunterladen'
              }
            >
              {pdfExportingMode === 'solutions' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  PDF wird erstellt…
                </>
              ) : (
                '🔑 Lösungen (PDF)'
              )}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-save-btn"
              onClick={handleSaveActiveSet}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
            >
              {isCurrentSetSaved ? '✅ Gespeichert' : '💾 Set speichern'}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-status-toggle-btn"
              onClick={handleToggleActiveSetStatus}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-extrabold transition-colors cursor-pointer ${
                normalizeReviewStatus(activeSet.reviewStatus) === 'approved'
                  ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-950'
              }`}
              title="Status zwischen Entwurf und Geprüft – Freigegeben umschalten"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {REVIEW_STATUS_META[normalizeReviewStatus(activeSet.reviewStatus)].label}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-edit-toggle-btn"
              aria-expanded={editorOpen}
              onClick={() => setEditorOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                editorOpen
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              {editorOpen ? 'Editor schließen' : 'Set bearbeiten'}
            </button>

            <button
              type="button"
              data-testid="daily-vocab-history-toggle-btn"
              aria-expanded={historyOpen}
              onClick={() => setHistoryOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                historyOpen
                  ? 'bg-amber-50 border-amber-400 text-amber-900'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              💾 Verlauf ({savedSets.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick WhatsApp / Telegram / Copy Share */}
            <a
              href={buildWhatsAppShareUrl(activeSet)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="daily-vocab-whatsapp-link"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition-colors"
              title="Aktuelles 15-Wörter-Set direkt per WhatsApp an deine Klasse teilen"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              WhatsApp
            </a>

            <a
              href={buildTelegramShareUrl(activeSet)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="daily-vocab-telegram-link"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold transition-colors"
              title="Aktuelles 15-Wörter-Set direkt per Telegram teilen"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              Telegram
            </a>

            <button
              type="button"
              onClick={() => handleCopyShareText(activeSet)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              title="Formatierten Text kopieren"
            >
              {copiedId === activeSet.id ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {copiedId === activeSet.id ? 'Kopiert' : 'Kopieren'}
            </button>

            {/* Table / Cards View Toggle */}
            <div
              role="group"
              aria-label="Ansicht wechseln"
              className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'table'}
                data-testid="daily-vocab-view-table-btn"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                Tabelle
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'cards'}
                data-testid="daily-vocab-view-cards-btn"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                Karten
              </button>
            </div>
          </div>
        </div>

        {/* Status Toast or Error Banner */}
        {statusToast && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold"
          >
            <span>{statusToast}</span>
            <button
              type="button"
              onClick={() => setStatusToast(null)}
              aria-label="Meldung schließen"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Offline Fallback Banner (with direct live-AI retry button & exact failed endpoint URL) */}
        {offlineNotice && (
          <div
            role="status"
            data-testid="daily-vocab-offline-banner"
            className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold"
          >
            <div className="flex items-start gap-2 min-w-0 flex-1">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0 space-y-0.5">
                <div>{offlineNotice}</div>
                {offlineDebugDetail && (
                  <div
                    data-testid="daily-vocab-debug-url"
                    className="text-[11px] font-mono font-semibold text-amber-900/90 break-all"
                  >
                    Debug-Hinweis: {offlineDebugDetail}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="daily-vocab-retry-ai-btn"
                disabled={isGenerating}
                onClick={handleGenerateNewSet}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-xs font-extrabold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                Erneut mit KI generieren
              </button>
              <button
                type="button"
                onClick={() => {
                  setOfflineNotice(null);
                  setOfflineDebugDetail(null);
                }}
                aria-label="Hinweis schließen"
                className="text-amber-800 hover:text-amber-950 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            data-testid="daily-vocab-error-banner"
            className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs font-bold"
          >
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
              {errorMsg}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleGenerateNewSet}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                Erneut mit KI generieren
              </button>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                aria-label="Fehlermeldung schließen"
                className="text-red-700 hover:text-red-950 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Direct Inline Set Editor (Table, Texts, Cloze Worksheet & Separate Solutions) */}
      {editorOpen && (
        <section
          data-testid="daily-vocab-inline-editor"
          className="bg-white border border-slate-300 rounded-2xl shadow-xs p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                ✏️ Direkt-Editor: Wortschatz-Set, Arbeitsblatt &amp; Lösungsblatt
              </h2>
              <p className="text-xs text-slate-500">
                Bearbeite Titel, Niveau, Wörter, Erklärungen, Beispielsätze, Lückensätze und
                Lösungen direkt und speichere dein Set.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleUpdateActiveSetField((prev) => ({
                    ...prev,
                    source: 'manual',
                    items: [
                      ...prev.items,
                      {
                        index: prev.items.length + 1,
                        word: 'neues Wort',
                        baseLemma: 'Wort',
                        partOfSpeech: 'Nomen',
                        explanationDe: 'kurze Erklärung',
                        exampleDe: 'Ich übe dieses neue Wort.',
                        arabic: 'كلمة جديدة',
                        clozeSentence: 'Ich übe dieses neue _____.',
                        clozeAnswer: 'Wort',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                Zeile hinzufügen
              </button>
              <button
                type="button"
                onClick={handleSaveActiveSet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
              >
                💾 Änderungen speichern
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">Thema / Titel</span>
              <input
                type="text"
                value={activeSet.topicLabel}
                onChange={(e) =>
                  handleUpdateActiveSetField((prev) => ({
                    ...prev,
                    source: 'manual',
                    topicLabel: e.target.value,
                  }))
                }
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">Niveau</span>
              <select
                value={activeSet.level}
                onChange={(e) =>
                  handleUpdateActiveSetField((prev) => ({
                    ...prev,
                    source: 'manual',
                    level: e.target.value as DailyVocabLevel,
                  }))
                }
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900"
              >
                {DAILY_VOCAB_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">Datum</span>
              <input
                type="text"
                value={activeSet.dateLabel}
                onChange={(e) =>
                  handleUpdateActiveSetField((prev) => ({
                    ...prev,
                    source: 'manual',
                    dateLabel: e.target.value,
                  }))
                }
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-left text-[11px] font-extrabold text-slate-700">
                  <th className="p-2 border border-slate-200 w-9">#</th>
                  <th className="p-2 border border-slate-200 min-w-[150px]">Wort</th>
                  <th className="p-2 border border-slate-200 w-24">Wortart</th>
                  <th className="p-2 border border-slate-200 min-w-[140px]">Erklärung (DE)</th>
                  <th className="p-2 border border-slate-200 min-w-[160px]">Beispielsatz</th>
                  <th className="p-2 border border-slate-200 min-w-[110px]">Arabisch</th>
                  <th className="p-2 border border-slate-200 min-w-[160px]">Arbeitsblatt (Lücke)</th>
                  <th className="p-2 border border-slate-200 min-w-[100px]">Lösung</th>
                  <th className="p-2 border border-slate-200 w-9" />
                </tr>
              </thead>
              <tbody>
                {activeSet.items.map((item, idx) => (
                  <tr key={idx} className="bg-white">
                    <td className="p-1.5 border border-slate-200 font-bold text-slate-500 text-center">
                      {idx + 1}
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        value={item.word}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx
                                ? {
                                    ...row,
                                    word: e.target.value,
                                    baseLemma: e.target.value.split(/[,–↔·]/)[0].trim() || row.baseLemma,
                                  }
                                : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs font-semibold"
                      />
                    </td>
                    <td className="p-1 border border-slate-200">
                      <select
                        value={item.partOfSpeech}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx
                                ? { ...row, partOfSpeech: e.target.value as DailyVocabPartOfSpeech }
                                : row
                            ),
                          }))
                        }
                        className="w-full px-1 py-1 rounded bg-white text-[11px] font-bold"
                      >
                        <option value="Nomen">Nomen</option>
                        <option value="Verb">Verb</option>
                        <option value="Adjektiv">Adjektiv</option>
                        <option value="Ausdruck">Ausdruck</option>
                      </select>
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        value={item.explanationDe}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx ? { ...row, explanationDe: e.target.value } : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs"
                      />
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        value={item.exampleDe}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx ? { ...row, exampleDe: e.target.value } : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs"
                      />
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        dir="rtl"
                        value={item.arabic}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx ? { ...row, arabic: e.target.value } : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs"
                      />
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        value={item.clozeSentence}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx ? { ...row, clozeSentence: e.target.value } : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-red-500 focus:outline-none text-xs"
                      />
                    </td>
                    <td className="p-1 border border-slate-200">
                      <input
                        type="text"
                        value={item.clozeAnswer}
                        onChange={(e) =>
                          handleUpdateActiveSetField((prev) => ({
                            ...prev,
                            source: 'manual',
                            items: prev.items.map((row, ri) =>
                              ri === idx ? { ...row, clozeAnswer: e.target.value } : row
                            ),
                          }))
                        }
                        className="w-full px-1.5 py-1 rounded border border-transparent focus:border-emerald-600 focus:outline-none text-xs font-extrabold text-emerald-800"
                      />
                    </td>
                    <td className="p-1 border border-slate-200 text-center">
                      {activeSet.items.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateActiveSetField((prev) => ({
                              ...prev,
                              source: 'manual',
                              items: prev.items
                                .filter((_, ri) => ri !== idx)
                                .map((row, ni) => ({ ...row, index: ni + 1 })),
                            }))
                          }
                          aria-label={`Zeile ${idx + 1} entfernen`}
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Collapsible Saved History Drawer */}
      {historyOpen && (
        <section
          data-testid="daily-vocab-history-panel"
          className="bg-white border border-amber-200 rounded-2xl shadow-xs p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                💾 Gespeicherte Tages-Sets &amp; Verlauf ({savedSets.length})
              </h2>
              <p className="text-xs text-slate-500">
                Öffne frühere Tages-Sets erneut, exportiere/importiere sie als JSON oder CSV oder teile sie direkt per WhatsApp/Telegram.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={vocabImportInputRef}
                type="file"
                accept=".json,.csv,application/json,text/csv"
                onChange={handleImportVocabFile}
                className="hidden"
                data-testid="daily-vocab-import-input"
              />
              <button
                type="button"
                data-testid="daily-vocab-import-btn"
                onClick={() => vocabImportInputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-800 cursor-pointer"
              >
                <Upload className="w-3 h-3 text-red-600" aria-hidden="true" />
                Import (JSON/CSV)
              </button>
              <button
                type="button"
                data-testid="daily-vocab-export-json-btn"
                onClick={() =>
                  handleExportVocabJson(
                    savedSets.length > 0 ? savedSets : [activeSet],
                    savedSets.length > 0 ? `${savedSets.length} Set(s)` : 'Aktives Set'
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-800 cursor-pointer"
              >
                <Download className="w-3 h-3 text-slate-600" aria-hidden="true" />
                Export JSON
              </button>
              <button
                type="button"
                data-testid="daily-vocab-export-csv-btn"
                onClick={() =>
                  handleExportVocabCsv(
                    savedSets.length > 0 ? savedSets : [activeSet],
                    savedSets.length > 0 ? `${savedSets.length} Set(s)` : 'Aktives Set'
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-800 cursor-pointer"
              >
                <FileSpreadsheet className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                Export CSV
              </button>
              {usedWords.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetUsedWords}
                  className="text-[11px] font-bold text-slate-500 hover:text-red-700 underline underline-offset-2 cursor-pointer"
                >
                  Wort-Sperre zurücksetzen ({usedWords.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Verlauf schließen"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {savedSets.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              Noch keine Tages-Sets gespeichert. Klicke auf „✨ 15 neue Wörter generieren“ oder „💾 Set speichern“.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {savedSets.map((set) => {
                const isSelected = set.id === activeSet.id;
                const label = buildDaySetLabel(set.dayNumber, set.dateLabel);
                const setStatus = normalizeReviewStatus(set.reviewStatus);
                return (
                  <div
                    key={set.id}
                    className={`rounded-xl border p-3 flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'border-red-300 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-900">
                          {label}
                        </span>
                        <div className="flex items-center gap-1">
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[10px] font-extrabold ${
                              setStatus === 'approved'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            {REVIEW_STATUS_META[setStatus].label}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded border text-[10px] font-extrabold ${LEVEL_BADGE_COLORS[set.level]}`}
                          >
                            {set.level === 'A1' ? 'A1 Anfänger' : set.level}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-slate-600 mt-1 truncate">
                        Thema: {set.topicLabel}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                        {set.items.slice(0, 3).map((x) => x.baseLemma).join(', ')} … ({set.items.length} Wörter)
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200/70">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSet(set);
                          setSelectedLevel(set.level);
                          setSelectedTopicId(set.topicId);
                          flashToast(`Set „${label}“ geladen.`);
                        }}
                        className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold cursor-pointer"
                      >
                        Öffnen
                      </button>
                      <button
                        type="button"
                        disabled={pdfExportingMode !== null}
                        onClick={() => handleExportPdf(set, 'study')}
                        className="px-2 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-60 border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                      >
                        Lernblatt (PDF)
                      </button>
                      <button
                        type="button"
                        disabled={pdfExportingMode !== null}
                        onClick={() => handleExportPdf(set, 'exercises')}
                        className="px-2 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-60 border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                      >
                        Übungen
                      </button>
                      <button
                        type="button"
                        disabled={pdfExportingMode !== null}
                        onClick={() => handleExportPdf(set, 'solutions')}
                        className="px-2 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 disabled:opacity-60 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer"
                      >
                        Lösungen
                      </button>
                      <a
                        href={buildWhatsAppShareUrl(set)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold"
                      >
                        WA
                      </a>
                      <a
                        href={buildTelegramShareUrl(set)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 rounded-md bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-[11px] font-bold"
                      >
                        TG
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteSavedSet(set.id)}
                        aria-label={`Set ${label} löschen`}
                        className="ml-auto p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Active Set Header Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold ${LEVEL_BADGE_COLORS[activeSet.level]}`}
            >
              {isActiveSetA1 ? 'A1 · Anfänger-Modus' : `Niveau ${activeSet.level}`}
            </span>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              {isActiveSetA1
                ? `A1 · Wortschatz für Anfänger (15 Wörter) · ${activeSet.topicLabel}`
                : `${activeDayLabel} · ${activeSet.topicLabel}`}
            </h2>
            {activeSet.source === 'starter' ? (
              <span className="px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold">
                {isActiveSetA1
                  ? 'A1-Beispiel-Set · Klicke oben auf „✨ 15 neue A1-Wörter generieren“'
                  : 'Beispiel-Set · Klicke oben auf „✨ 15 neue Wörter generieren“'}
              </span>
            ) : activeSet.source === 'offline' ? (
              <span className="px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold">
                Offline-Modus · 15 vorgefertigte Wörter ({activeSet.level})
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-bold">
                KI-Tages-Set · 15 frische Wörter
              </span>
            )}
          </div>
          <span className="text-xs font-bold text-slate-500 tabular-nums">
            {activeSet.items.length} Einträge · Audio (de-DE)
          </span>
        </div>

        {/* TABLE VIEW */}
        {viewMode === 'table' ? (
          <div className="overflow-x-auto" data-testid="daily-vocab-table-view">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3 font-extrabold w-12 text-center">Nr.</th>
                  <th className="py-3 px-3 font-extrabold min-w-[220px]">
                    {isActiveSetA1
                      ? 'Wort (der / die / das + Plural · ich / er)'
                      : 'Wort (Artikel/Plural · Formen · Gegenteil)'}
                  </th>
                  <th className="py-3 px-3 font-extrabold min-w-[180px]">
                    {isActiveSetA1 ? 'Einfache Hilfe (Deutsch)' : 'Deutsche Erklärung'}
                  </th>
                  <th className="py-3 px-3 font-extrabold min-w-[240px]">
                    {isActiveSetA1 ? 'Kurzer A1-Beispielsatz' : 'Beispielsatz auf Deutsch'}
                  </th>
                  <th
                    className="py-3 px-3 font-extrabold min-w-[140px] text-right"
                    dir="rtl"
                    lang="ar"
                  >
                    الترجمة العربية
                  </th>
                  <th className="py-3 px-3 font-extrabold w-28 text-center">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px]">
                {activeSet.items.map((item) => {
                  const wordSpeakKey = `w-${activeSet.id}-${item.index}`;
                  const exSpeakKey = `ex-${activeSet.id}-${item.index}`;
                  return (
                    <tr
                      key={item.index}
                      data-testid={`daily-vocab-row-${item.index}`}
                      className="hover:bg-slate-50/90 transition-colors align-top"
                    >
                      <td className="py-3 px-3 text-center font-extrabold text-slate-500 tabular-nums">
                        {item.index}.
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-extrabold text-slate-900 leading-snug">
                          {renderFormattedWord(item, isActiveSetA1)}
                        </div>
                        <span
                          className={`inline-flex mt-1 px-1.5 py-0.5 rounded border text-[10px] font-bold ${POS_BADGE_COLORS[item.partOfSpeech]}`}
                        >
                          {item.partOfSpeech}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-700 leading-relaxed font-medium">
                        {item.explanationDe}
                      </td>
                      <td className="py-3 px-3 text-slate-800 leading-relaxed">
                        {item.exampleDe}
                      </td>
                      <td
                        className="py-3 px-3 text-right font-bold text-emerald-900 text-sm leading-relaxed"
                        dir="rtl"
                        lang="ar"
                      >
                        {item.arabic}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-col items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSpeak(wordSpeakKey, item.word)}
                            aria-label={`Wort ${item.word} vorlesen`}
                            className={`w-full inline-flex items-center justify-center gap-1 px-2 py-1 rounded-md border text-[11px] font-bold transition-colors cursor-pointer ${
                              speakingKey === wordSpeakKey
                                ? 'bg-red-600 border-red-600 text-white'
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <Volume2 className="w-3 h-3" aria-hidden="true" />
                            Wort
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeak(exSpeakKey, item.exampleDe)}
                            aria-label={`Beispielsatz ${item.index} vorlesen`}
                            className={`w-full inline-flex items-center justify-center gap-1 px-2 py-1 rounded-md border text-[11px] font-bold transition-colors cursor-pointer ${
                              speakingKey === exSpeakKey
                                ? 'bg-red-600 border-red-600 text-white'
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <Volume2 className="w-3 h-3" aria-hidden="true" />
                            Satz
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* CARDS VIEW */
          <div
            className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-testid="daily-vocab-cards-view"
          >
            {activeSet.items.map((item) => {
              const wordSpeakKey = `cw-${activeSet.id}-${item.index}`;
              const exSpeakKey = `cex-${activeSet.id}-${item.index}`;
              return (
                <article
                  key={item.index}
                  data-testid={`daily-vocab-card-${item.index}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between gap-3 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded border text-[10px] font-extrabold ${POS_BADGE_COLORS[item.partOfSpeech]}`}
                        >
                          {item.partOfSpeech}
                        </span>
                      </div>
                      <span
                        className="text-sm font-extrabold text-emerald-800 text-right"
                        dir="rtl"
                        lang="ar"
                      >
                        {item.arabic}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {renderFormattedWord(item, isActiveSetA1)}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-800">
                        {isActiveSetA1 ? 'Einfache Hilfe: ' : 'Erklärung: '}
                      </span>
                      {item.explanationDe}
                    </p>

                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-800 leading-relaxed">
                      <span className="font-bold text-red-700">Beispiel: </span>
                      {item.exampleDe}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleSpeak(wordSpeakKey, item.word)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        speakingKey === wordSpeakKey
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Wort
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak(exSpeakKey, item.exampleDe)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        speakingKey === exSpeakKey
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Beispielsatz
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

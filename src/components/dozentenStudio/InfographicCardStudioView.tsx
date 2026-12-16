import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Image as ImageIcon,
  Loader2,
  Pencil,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { LOGO_SRC } from '../BrandLogo';
import type {
  InfographicCardData,
  InfographicExportFormat,
  InfographicLevel,
  InfographicPresetTopicId,
  InfographicTopicId,
} from '../../types/infographicCard';
import { requestGenerateInfographicCard } from '../../utils/infographicCardClient';
import {
  exportInfographicCardAsImage,
  exportInfographicCardAsPdf,
} from '../../utils/infographicCardExporter';
import {
  buildPresetInfographicCard,
  ensureLevelInSubtitle,
  getDefaultTopicIdForLevel,
  getTopicsForInfographicLevel,
  INFOGRAPHIC_FOOTER_LINE_1,
  INFOGRAPHIC_FOOTER_LINE_2,
  INFOGRAPHIC_LEVEL_LABELS,
  INFOGRAPHIC_LEVELS,
  INFOGRAPHIC_TOPICS,
  loadSavedInfographicCards,
  parseBoldSegments,
  persistInfographicCards,
  removeInfographicCard,
  upsertInfographicCard,
} from '../../utils/infographicCardLogic';

function FormattedExampleSentence({ text }: { text: string }) {
  const segments = useMemo(() => parseBoldSegments(text), [text]);
  return (
    <>
      {segments.map((seg, i) =>
        seg.bold ? (
          <strong key={i} className="font-extrabold text-slate-950">
            {seg.text}
          </strong>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

export function InfographicCardStudioView() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [savedCards, setSavedCards] = useState<InfographicCardData[]>(() =>
    loadSavedInfographicCards()
  );

  const [selectedLevel, setSelectedLevel] = useState<InfographicLevel>('B2');
  const [selectedTopicId, setSelectedTopicId] = useState<InfographicTopicId>(
    'b2-redewendungen-alltag'
  );
  const [customTopic, setCustomTopic] = useState<string>('');

  // Start immediately with the flagship Redewendungen (B2) card without waiting
  const [card, setCard] = useState<InfographicCardData>(() =>
    buildPresetInfographicCard('B2', 'b2-redewendungen-alltag')
  );

  const [isGenerating, setIsGenerating] = useState(false);
  const [exportingFormat, setExportingFormat] =
    useState<InfographicExportFormat | null>(null);
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const levelTopics = useMemo(
    () => getTopicsForInfographicLevel(selectedLevel),
    [selectedLevel]
  );

  const isCurrentCardSaved = useMemo(
    () => savedCards.some((c) => c.id === card.id),
    [savedCards, card.id]
  );

  const flashToast = useCallback((msg: string) => {
    setStatusToast(msg);
    window.setTimeout(() => {
      setStatusToast((curr) => (curr === msg ? null : curr));
    }, 4200);
  }, []);

  /**
   * Instant level switch: immediately loads the first prefilled card for that level
   * with zero loading delay.
   */
  const handleSelectLevel = useCallback((lvl: InfographicLevel) => {
    const firstTopicId = getDefaultTopicIdForLevel(lvl);
    setSelectedLevel(lvl);
    setSelectedTopicId(firstTopicId);
    setCustomTopic('');
    setOfflineNotice(null);
    setCard(buildPresetInfographicCard(lvl, firstTopicId));
  }, []);

  /**
   * Instant topic switch: immediately renders the selected prefilled card from the library.
   */
  const handleSelectPresetTopic = useCallback(
    (topicId: InfographicPresetTopicId) => {
      setSelectedTopicId(topicId);
      setCustomTopic('');
      setOfflineNotice(null);
      setCard(buildPresetInfographicCard(selectedLevel, topicId));
    },
    [selectedLevel]
  );

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true);
    setOfflineNotice(null);

    const trimmedCustom = customTopic.trim();
    const effectiveTopicId: InfographicTopicId = trimmedCustom
      ? 'custom'
      : selectedTopicId;

    try {
      const result = await requestGenerateInfographicCard({
        level: selectedLevel,
        topicId: effectiveTopicId,
        customTopic: trimmedCustom || undefined,
      });

      setCard(result.card);
      setSavedCards((prev) => {
        const next = upsertInfographicCard(prev, result.card);
        persistInfographicCards(next);
        return next;
      });

      if (result.usedFallback) {
        const reasonSuffix = result.diagnosticReason
          ? ` (${result.diagnosticReason})`
          : '';
        setOfflineNotice(
          `Offline-Vorlage geladen${reasonSuffix} – die Karte ist sofort einsatzbereit und vollständig exportierbar.`
        );
      } else {
        flashToast(
          `Neue ${result.card.level}-Infografik „${result.card.title}“ generiert.`
        );
      }
    } catch {
      const fallback = buildPresetInfographicCard(
        selectedLevel,
        effectiveTopicId,
        trimmedCustom || undefined
      );
      setCard(fallback);
      setOfflineNotice(
        'Offline-Vorlage geladen (Verbindungsfehler) – die Karte ist sofort exportierbar.'
      );
    } finally {
      setIsGenerating(false);
    }
  }, [customTopic, flashToast, selectedLevel, selectedTopicId]);

  const handleSaveCard = useCallback(() => {
    setSavedCards((prev) => {
      const next = upsertInfographicCard(prev, card);
      persistInfographicCards(next);
      return next;
    });
    flashToast(`Karte „${card.title} (${card.level})“ im Verlauf gespeichert.`);
  }, [card, flashToast]);

  const handleDeleteSavedCard = useCallback((id: string) => {
    setSavedCards((prev) => {
      const next = removeInfographicCard(prev, id);
      persistInfographicCards(next);
      return next;
    });
  }, []);

  const handleExport = useCallback(
    async (format: InfographicExportFormat) => {
      setExportingFormat(format);
      try {
        const res =
          format === 'pdf'
            ? await exportInfographicCardAsPdf(card)
            : await exportInfographicCardAsImage(card, format);
        flashToast(
          format === 'pdf'
            ? `DIN-A4 PDF „${res.filename}“ heruntergeladen.`
            : `Bilddatei „${res.filename}“ (${format.toUpperCase()}) heruntergeladen.`
        );
      } catch (err) {
        console.error(`Infografik-Export (${format}) fehlgeschlagen:`, err);
        flashToast(
          `Export (${format.toUpperCase()}) konnte nicht erstellt werden – bitte erneut versuchen.`
        );
      } finally {
        setExportingFormat(null);
      }
    },
    [card, flashToast]
  );

  const updateColumnItem = useCallback(
    (
      side: 'leftColumn' | 'rightColumn',
      index: number,
      field: 'term' | 'explanation',
      value: string
    ) => {
      setCard((prev) => {
        const col = prev[side];
        const nextItems = col.items.map((item, idx) =>
          idx === index ? { ...item, [field]: value } : item
        );
        return {
          ...prev,
          [side]: {
            ...col,
            items: nextItems,
          },
        };
      });
    },
    []
  );

  const updateExample = useCallback((index: number, value: string) => {
    setCard((prev) => ({
      ...prev,
      examples: prev.examples.map((ex, idx) => (idx === index ? value : ex)),
    }));
  }, []);

  const displaySubtitle = useMemo(
    () => ensureLevelInSubtitle(card.subtitle, card.level),
    [card.subtitle, card.level]
  );

  return (
    <section
      data-testid="infographic-card-studio"
      aria-label="Infografik-Karten-Generator"
      className="space-y-4"
    >
      {/* Status Toast */}
      {statusToast && (
        <div
          role="status"
          data-testid="infographic-status-toast"
          className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold shadow-xs"
        >
          <span className="inline-flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            {statusToast}
          </span>
          <button
            type="button"
            onClick={() => setStatusToast(null)}
            aria-label="Hinweis schließen"
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Offline Fallback Notice */}
      {offlineNotice && (
        <div
          role="status"
          data-testid="infographic-offline-notice"
          className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold"
        >
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            {offlineNotice}
          </span>
          <button
            type="button"
            onClick={() => setOfflineNotice(null)}
            aria-label="Warnung schließen"
            className="text-amber-700 hover:text-amber-950 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Main Two-Zone Studio Workspace: Prefilled Library & Controls Left + Live Card Stage & Export Bar Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[420px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Control & 25-Card Instant Library Deck */}
        <aside className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 space-y-5 lg:sticky lg:top-[118px]">
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <div className="flex w-8 h-1.5 rounded-full overflow-hidden shrink-0" aria-hidden="true">
                  <span className="flex-1 bg-slate-900" />
                  <span className="flex-1 bg-red-600" />
                  <span className="flex-1 bg-amber-400" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Dozenten-Studio
                </span>
              </div>
              <span className="text-[11px] font-extrabold text-slate-600 tabular-nums">
                {INFOGRAPHIC_TOPICS.length} fertige Karten
              </span>
            </div>
            <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Infografik-Karten-Generator
            </h1>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Sofort fertige Lernkarten (A1–C1) ohne Wartezeit – plus eigenes Thema für Unterricht &amp; Social Media.
            </p>
          </div>

          {/* 1. Niveau Selector (Instant Switch) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-extrabold text-slate-800">
                1. Sprachniveau wählen
              </label>
              <span className="text-[11px] font-semibold text-slate-500 truncate">
                {INFOGRAPHIC_LEVEL_LABELS[selectedLevel]}
              </span>
            </div>
            <div
              role="group"
              aria-label="Sprachniveau auswählen"
              className="grid grid-cols-5 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200"
            >
              {INFOGRAPHIC_LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    data-testid={`infographic-level-${lvl}`}
                    aria-pressed={active}
                    onClick={() => handleSelectLevel(lvl)}
                    className={`py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-transparent text-slate-700 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Instant Prefilled 5-Card Topic Library for Selected Level */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-800">
                2. Fertige {selectedLevel}-Themen (sofort anzeigbar)
              </span>
              <span className="text-[11px] font-bold text-emerald-700">
                5 Karten
              </span>
            </div>

            <div
              role="listbox"
              aria-label={`Vorbefüllte ${selectedLevel}-Themen`}
              data-testid="infographic-library-list"
              className="space-y-1.5"
            >
              {levelTopics.map((topic) => {
                const isSelected =
                  selectedTopicId === topic.id && customTopic.trim().length === 0;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-testid={`infographic-topic-${topic.id}`}
                    onClick={() => handleSelectPresetTopic(topic.id)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-red-50 border-red-300 text-red-950 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                        isSelected
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {topic.order}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold leading-snug">
                        {topic.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Custom Single Topic Input + Optional AI Regeneration */}
          <div className="border-t border-slate-100 pt-4 space-y-2.5">
            <label
              htmlFor="infographic-custom-topic"
              className="block text-xs font-extrabold text-slate-800"
            >
              3. Eigenes Thema eingeben (optional)
            </label>
            <input
              id="infographic-custom-topic"
              data-testid="infographic-custom-topic-input"
              type="text"
              value={customTopic}
              onChange={(e) => {
                const val = e.target.value;
                setCustomTopic(val);
                if (val.trim()) {
                  setSelectedTopicId('custom');
                }
              }}
              placeholder="z. B. Bewerbungsgespräch, Arztbesuch, Futur I & II..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600"
            />
            <button
              type="button"
              data-testid="infographic-generate-btn"
              disabled={isGenerating}
              onClick={handleGenerate}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-65 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer disabled:cursor-wait"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  Karte wird generiert…
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  {customTopic.trim()
                    ? 'Eigenes Thema als Karte generieren'
                    : 'Frische KI-Variante generieren'}
                </>
              )}
            </button>
          </div>

          {/* 4. Optional Inline Text Editor & Saved Cards Accordion */}
          <div className="border-t border-slate-100 pt-3 space-y-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="infographic-toggle-editor-btn"
                onClick={() => setEditorOpen((prev) => !prev)}
                aria-expanded={editorOpen}
                className="flex-1 inline-flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Pencil className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  Kartentexte bearbeiten
                </span>
                {editorOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleSaveCard}
                title="Aktuelle Karte im Verlauf speichern"
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                  isCurrentCardSaved
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                {isCurrentCardSaved ? 'Gespeichert' : 'Merken'}
              </button>
            </div>

            {editorOpen && (
              <div
                data-testid="infographic-inline-editor"
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 max-h-[380px] overflow-y-auto"
              >
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Überschrift
                  </label>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => setCard((p) => ({ ...p, title: e.target.value }))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Untertitel
                  </label>
                  <input
                    type="text"
                    value={card.subtitle}
                    onChange={(e) => setCard((p) => ({ ...p, subtitle: e.target.value }))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                  />
                </div>

                {/* Left column editor */}
                <div className="space-y-1.5 pt-1 border-t border-slate-200">
                  <label className="block text-[11px] font-extrabold text-blue-800">
                    Linke Spalte (Blau)
                  </label>
                  <input
                    type="text"
                    value={card.leftColumn.title}
                    onChange={(e) =>
                      setCard((p) => ({
                        ...p,
                        leftColumn: { ...p.leftColumn, title: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-bold text-slate-900"
                  />
                  {card.leftColumn.items.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-1 pt-1">
                      <input
                        type="text"
                        value={item.term}
                        onChange={(e) =>
                          updateColumnItem('leftColumn', idx, 'term', e.target.value)
                        }
                        aria-label={`Linke Spalte Begriff ${idx + 1}`}
                        className="w-full px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        value={item.explanation}
                        onChange={(e) =>
                          updateColumnItem('leftColumn', idx, 'explanation', e.target.value)
                        }
                        aria-label={`Linke Spalte Erklärung ${idx + 1}`}
                        className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-[11px] text-slate-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Right column editor */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200">
                  <label className="block text-[11px] font-extrabold text-red-800">
                    Rechte Spalte (Rot)
                  </label>
                  <input
                    type="text"
                    value={card.rightColumn.title}
                    onChange={(e) =>
                      setCard((p) => ({
                        ...p,
                        rightColumn: { ...p.rightColumn, title: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-red-200 bg-white text-xs font-bold text-slate-900"
                  />
                  {card.rightColumn.items.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-1 pt-1">
                      <input
                        type="text"
                        value={item.term}
                        onChange={(e) =>
                          updateColumnItem('rightColumn', idx, 'term', e.target.value)
                        }
                        aria-label={`Rechte Spalte Begriff ${idx + 1}`}
                        className="w-full px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        value={item.explanation}
                        onChange={(e) =>
                          updateColumnItem('rightColumn', idx, 'explanation', e.target.value)
                        }
                        aria-label={`Rechte Spalte Erklärung ${idx + 1}`}
                        className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-[11px] text-slate-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Examples editor */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200">
                  <label className="block text-[11px] font-extrabold text-amber-800">
                    Beispiele im Satz (**Wort** für Fettdruck)
                  </label>
                  {card.examples.map((ex, idx) => (
                    <textarea
                      key={idx}
                      rows={2}
                      value={ex}
                      onChange={(e) => updateExample(idx, e.target.value)}
                      aria-label={`Beispielsatz ${idx + 1}`}
                      className="w-full px-2 py-1 rounded border border-amber-200 bg-white text-[11px] text-slate-800 resize-none"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Saved History Collapsible */}
            {savedCards.length > 0 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((p) => !p)}
                  aria-expanded={historyOpen}
                  className="w-full inline-flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <span>Gespeicherte Karten ({savedCards.length})</span>
                  {historyOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  )}
                </button>
                {historyOpen && (
                  <ul className="mt-2 space-y-1.5 max-h-48 overflow-y-auto">
                    {savedCards.map((saved) => {
                      const active = saved.id === card.id;
                      return (
                        <li
                          key={saved.id}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border text-xs ${
                            active
                              ? 'bg-red-50 border-red-200 text-red-900'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setCard(saved);
                              setSelectedLevel(saved.level);
                              setSelectedTopicId(saved.topicId);
                              if (saved.topicId === 'custom') {
                                setCustomTopic(saved.topicLabel);
                              } else {
                                setCustomTopic('');
                              }
                            }}
                            className="flex-1 text-left truncate font-bold cursor-pointer"
                          >
                            {saved.level} · {saved.title}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSavedCard(saved.id)}
                            aria-label={`Karte ${saved.title} entfernen`}
                            className="text-slate-400 hover:text-red-600 p-0.5 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Right Live Infographic Preview Stage + Direct Export Bar Underneath */}
        <div className="flex flex-col items-center justify-start gap-4">
          {/* Pure Vertical Infographic Card Preview (exact Redewendungen.jpeg style) */}
          <div
            ref={cardRef}
            data-testid="infographic-card-preview"
            className="relative w-full max-w-[700px] rounded-[24px] border-2 border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100/95 shadow-md overflow-visible px-5 sm:px-7 pt-6 pb-5 flex flex-col justify-between"
          >
            {/* Subtle Center GoGermany Logo Watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
            >
              <img
                src={LOGO_SRC}
                alt=""
                className="w-72 h-72 sm:w-80 sm:h-80 rounded-full object-cover opacity-[0.055] grayscale-[15%]"
              />
            </div>

            {/* Top Center Schwarz-Rot-Gold Bar + Circular GoGermany Emblem + Headline */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div
                data-testid="infographic-flag-bar"
                className="flex w-28 h-[7px] rounded-full overflow-hidden mb-3 shadow-xs"
                aria-hidden="true"
              >
                <span className="flex-1 bg-slate-900" />
                <span className="flex-1 bg-red-600" />
                <span className="flex-1 bg-amber-400" />
              </div>

              <img
                src={LOGO_SRC}
                alt="GoGermany Logo"
                data-testid="infographic-top-logo"
                className="w-16 h-16 rounded-full object-cover border-[3px] border-amber-600 shadow-sm bg-white mb-3"
              />

              <h2
                data-testid="infographic-card-title"
                className="text-2xl sm:text-[28px] font-black text-slate-900 tracking-tight leading-tight max-w-[600px]"
              >
                {card.title}
              </h2>
              <p
                data-testid="infographic-card-subtitle"
                className="text-sm sm:text-[15px] font-semibold text-slate-600 mt-1.5 max-w-[580px]"
              >
                {displaySubtitle}
              </p>
            </div>

            {/* Two Side-by-Side Colored Columns */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 my-5 items-stretch">
              {/* Left Column (Blue) */}
              <div
                data-testid="infographic-left-column"
                className="flex flex-col rounded-2xl border border-blue-200 bg-blue-50/90 overflow-visible"
              >
                <div className="rounded-t-[15px] bg-gradient-to-r from-blue-700 to-blue-600 text-white px-4 py-2.5 text-center text-[15px] font-extrabold tracking-tight">
                  {card.leftColumn.title}
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col">
                  {card.leftColumn.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-blue-100 rounded-xl px-3 py-2.5 shadow-2xs"
                    >
                      <div className="text-[13.5px] font-extrabold text-blue-950 leading-snug">
                        {item.term}
                      </div>
                      <div className="text-[12.5px] font-medium text-slate-700 leading-snug mt-0.5">
                        <span className="text-blue-600 font-extrabold mr-1.5">→</span>
                        {item.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (Coral-Red) */}
              <div
                data-testid="infographic-right-column"
                className="flex flex-col rounded-2xl border border-red-200 bg-red-50/90 overflow-visible"
              >
                <div className="rounded-t-[15px] bg-gradient-to-r from-red-600 to-rose-600 text-white px-4 py-2.5 text-center text-[15px] font-extrabold tracking-tight">
                  {card.rightColumn.title}
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col">
                  {card.rightColumn.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-rose-100 rounded-xl px-3 py-2.5 shadow-2xs"
                    >
                      <div className="text-[13.5px] font-extrabold text-red-950 leading-snug">
                        {item.term}
                      </div>
                      <div className="text-[12.5px] font-medium text-slate-700 leading-snug mt-0.5">
                        <span className="text-red-600 font-extrabold mr-1.5">→</span>
                        {item.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Yellow Examples Box ("Beispiele im Satz:") */}
            <div
              data-testid="infographic-examples-box"
              className="relative z-10 rounded-2xl border border-amber-300 bg-gradient-to-b from-amber-50 to-yellow-100/75 px-4 py-3.5 mb-5"
            >
              <div className="text-sm font-black text-amber-900 mb-2.5 tracking-tight">
                Beispiele im Satz:
              </div>
              <ol className="space-y-2">
                {card.examples.map((ex, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] leading-relaxed text-slate-800"
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <FormattedExampleSentence text={ex} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Bottom GoGermany Brand Footer */}
            <footer
              data-testid="infographic-card-footer"
              className="relative z-10 border-t border-slate-200 pt-3.5"
            >
              <div className="flex w-full h-[3px] rounded-full overflow-hidden mb-3" aria-hidden="true">
                <span className="flex-1 bg-slate-900" />
                <span className="flex-1 bg-red-600" />
                <span className="flex-1 bg-amber-400" />
              </div>
              <div className="flex items-center gap-3.5">
                <img
                  src={LOGO_SRC}
                  alt="GoGermany Emblem"
                  data-testid="infographic-footer-logo"
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-600 bg-white shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm sm:text-[15px] font-black text-slate-900 leading-tight">
                    {INFOGRAPHIC_FOOTER_LINE_1}
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-0.5">
                    {INFOGRAPHIC_FOOTER_LINE_2}
                  </div>
                </div>
              </div>
            </footer>
          </div>

          {/* Dedicated Export Action Bar Directly Below the Card (strictly outside exported image/PDF) */}
          <div
            data-testid="infographic-export-bar"
            className="w-full max-w-[700px] bg-white border border-slate-200 rounded-2xl shadow-xs p-4 flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-900">
                Diese Lernkarte direkt speichern &amp; teilen
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                Exportiert nur die reine Infografik ohne Buttons
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                data-testid="infographic-export-png-btn"
                disabled={exportingFormat !== null}
                onClick={() => handleExport('png')}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait whitespace-nowrap"
              >
                {exportingFormat === 'png' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    PNG wird erstellt…
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                    Als Bild speichern (PNG)
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="infographic-export-jpg-btn"
                disabled={exportingFormat !== null}
                onClick={() => handleExport('jpg')}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-900 text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait whitespace-nowrap"
              >
                {exportingFormat === 'jpg' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-red-600" aria-hidden="true" />
                    JPG wird erstellt…
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-slate-700" aria-hidden="true" />
                    Als Bild speichern (JPG)
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="infographic-export-pdf-btn"
                disabled={exportingFormat !== null}
                onClick={() => handleExport('pdf')}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:cursor-wait whitespace-nowrap"
              >
                {exportingFormat === 'pdf' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    PDF wird erstellt…
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    Als PDF speichern (DIN A4)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

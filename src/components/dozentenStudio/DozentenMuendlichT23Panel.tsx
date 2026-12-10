import {
  BookOpen,
  CheckSquare,
  Download,
  FileText,
  Handshake,
  Lock,
  MessageSquareQuote,
  Printer,
  Search,
  Square,
  ThumbsDown,
  ThumbsUp,
  Unlock,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TELC_B2_MUENDLICH_T23_ALL_TOPICS } from '../../data/telcB2MuendlichT23Data';
import type { TelcB2MuendlichPrintMode } from '../../types/telcB2MuendlichT23';
import {
  downloadTelcB2MuendlichHtmlFile,
  filterTelcB2MuendlichT23Topics,
  getTelcB2MuendlichCategories,
  getTelcB2MuendlichT23ArticleSpeechText,
  printTelcB2MuendlichT23A4,
} from '../../utils/telcB2MuendlichT23Logic';

export function DozentenMuendlichT23Panel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [activeId, setActiveId] = useState<string>(
    TELC_B2_MUENDLICH_T23_ALL_TOPICS[0]?.id ?? 'b2-muendlich-t23-01'
  );
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [includeArabic, setIncludeArabic] = useState<boolean>(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const categories = useMemo(
    () => getTelcB2MuendlichCategories(TELC_B2_MUENDLICH_T23_ALL_TOPICS),
    []
  );

  const filteredTopics = useMemo(
    () =>
      filterTelcB2MuendlichT23Topics(
        TELC_B2_MUENDLICH_T23_ALL_TOPICS,
        searchQuery,
        selectedCategory
      ),
    [searchQuery, selectedCategory]
  );

  const activeTopic = useMemo(
    () =>
      TELC_B2_MUENDLICH_T23_ALL_TOPICS.find((t) => t.id === activeId) ??
      TELC_B2_MUENDLICH_T23_ALL_TOPICS[0],
    [activeId]
  );

  const checkedTopics = useMemo(
    () => TELC_B2_MUENDLICH_T23_ALL_TOPICS.filter((t) => checkedIds.includes(t.id)),
    [checkedIds]
  );

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
  }, [activeId]);

  const handleToggleSpeech = () => {
    if (!activeTopic || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (speakingId === activeTopic.id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      getTelcB2MuendlichT23ArticleSpeechText(activeTopic)
    );
    utter.lang = 'de-DE';
    utter.rate = 0.95;
    const deVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(activeTopic.id);
    window.speechSynthesis.speak(utter);
  };

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllFiltered = () => {
    setCheckedIds(filteredTopics.map((t) => t.id));
  };

  const clearSelection = () => {
    setCheckedIds([]);
  };

  const handlePrint = (mode: TelcB2MuendlichPrintMode, useSelection = false) => {
    const targets = useSelection
      ? checkedTopics
      : activeTopic
        ? [activeTopic]
        : [];
    if (targets.length === 0) return;
    printTelcB2MuendlichT23A4(targets, { mode, includeArabic });
  };

  const handleDownloadHtml = (mode: TelcB2MuendlichPrintMode, useSelection = false) => {
    const targets = useSelection
      ? checkedTopics
      : activeTopic
        ? [activeTopic]
        : [];
    if (targets.length === 0) return;
    downloadTelcB2MuendlichHtmlFile(targets, { mode, includeArabic });
  };

  const handleExportJson = () => {
    if (typeof document === 'undefined') return;
    const payload = {
      brand: 'GoGermany (gogermany.eu)',
      module: 'telc Deutsch B2 · Mündlich Teil 2 & Teil 3',
      exportedAt: new Date().toISOString(),
      totalSets: TELC_B2_MUENDLICH_T23_ALL_TOPICS.length,
      topics: TELC_B2_MUENDLICH_T23_ALL_TOPICS,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gogermany-telc-b2-muendlich-t2-t3-${TELC_B2_MUENDLICH_T23_ALL_TOPICS.length}-sets.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section
      data-testid="dozenten-muendlich-t23-panel"
      aria-label="telc B2 Mündlich Teil 2 & Teil 3 Unterrichts-Sets"
      className="space-y-5"
    >
      {/* TOP BAR: SUMMARY + BATCH PRINT / EXPORT */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#0F1B33] px-2.5 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                telc Deutsch B2 · Mündlich T2 &amp; T3
              </span>
              <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                {TELC_B2_MUENDLICH_T23_ALL_TOPICS.length} Unterrichts-Sets (01–
                {TELC_B2_MUENDLICH_T23_ALL_TOPICS[TELC_B2_MUENDLICH_T23_ALL_TOPICS.length - 1]
                  ?.numberLabel ?? String(TELC_B2_MUENDLICH_T23_ALL_TOPICS.length)}
                )
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                Thema 01 frei · ab Thema 02 Freigabe nach Bestätigung
              </span>
            </div>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#0F1B33]">
              🗣️ Mündlich Teil 2 &amp; Teil 3 (Diskussion &amp; Problemlösung) — Druck- &amp; Export-Studio
            </h2>
            <p className="text-xs text-slate-600">
              Wähle ein Set für den Unterricht oder markiere mehrere Sets für ein druckfertiges A4-Kurspaket (Schüler- oder Dozentenfassung).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeArabic}
                onChange={(e) => setIncludeArabic(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#0F1B33]"
              />
              <span>Arabisch im Druck anzeigen</span>
            </label>

            <button
              type="button"
              data-testid="dozenten-muendlich-export-json-btn"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Alle {TELC_B2_MUENDLICH_T23_ALL_TOPICS.length} Sets (JSON)</span>
            </button>
          </div>
        </div>

        {/* MULTI-SELECT BATCH BAR */}
        {checkedTopics.length > 0 && (
          <div
            data-testid="dozenten-muendlich-batch-bar"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F1B33]">
              <CheckSquare className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              <span>{checkedTopics.length} Sets für Sammel-Druck ausgewählt</span>
              <button
                type="button"
                onClick={clearSelection}
                className="ml-1 text-[11px] font-bold text-slate-600 underline hover:text-slate-900 cursor-pointer"
              >
                Auswahl aufheben
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handlePrint('student', true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192B4D] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Schülerpaket drucken ({checkedTopics.length})</span>
              </button>
              <button
                type="button"
                onClick={() => handlePrint('teacher', true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dozentenpaket drucken ({checkedTopics.length})</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadHtml('teacher', true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>HTML-Export</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TWO-COLUMN WORKSPACE: TOPIC LIST + LIVE TEACHING PREVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT SIDEBAR: SEARCHABLE LIST OF ALL 24 SETS */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="dozenten-muendlich-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Thema filtern..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-8 text-xs font-medium text-slate-900 focus:border-[#0F1B33] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Filter leeren"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-2 py-1 text-[11px] font-bold cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F1B33] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            <span className="font-bold">{filteredTopics.length} Sets sichtbar</span>
            <button
              type="button"
              onClick={
                checkedIds.length === filteredTopics.length
                  ? clearSelection
                  : selectAllFiltered
              }
              className="font-bold text-[#0F1B33] hover:underline cursor-pointer"
            >
              {checkedIds.length === filteredTopics.length
                ? 'Keine auswählen'
                : 'Alle sichtbaren wählen'}
            </button>
          </div>

          <div className="max-h-[640px] overflow-y-auto space-y-1.5 pr-1">
            {filteredTopics.map((topic) => {
              const isActive = activeTopic?.id === topic.id;
              const isChecked = checkedIds.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 transition-colors ${
                    isActive
                      ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-white text-slate-900'
                  }`}
                >
                  <input
                    type="checkbox"
                    aria-label={`Thema ${topic.numberLabel} für Sammel-Druck auswählen`}
                    checked={isChecked}
                    onChange={() => toggleChecked(topic.id)}
                    className="mt-1 h-3.5 w-3.5 shrink-0 accent-[#FBBF24] cursor-pointer"
                  />
                  <button
                    type="button"
                    data-testid={`dozenten-muendlich-item-${topic.numberLabel}`}
                    onClick={() => setActiveId(topic.id)}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-black uppercase tabular-nums ${
                          isActive ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                        }`}
                      >
                        Thema {topic.numberLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 text-[10px] font-bold ${
                          topic.isFreeForGuests
                            ? isActive
                              ? 'text-emerald-300'
                              : 'text-emerald-700'
                            : isActive
                              ? 'text-slate-300'
                              : 'text-slate-500'
                        }`}
                      >
                        {topic.isFreeForGuests ? (
                          <>
                            <Unlock className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Gast frei</span>
                          </>
                        ) : (
                          <>
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>Freigabe</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold leading-snug">
                      {topic.title}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] truncate ${
                        isActive ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      T3: {topic.teil3.titleDe}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PREVIEW & PRINT SHEET */}
        {activeTopic && (
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              {/* ACTION TOOLBAR */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-xs font-black uppercase text-[#C81E1E] tabular-nums">
                    Set {activeTopic.numberLabel} · {activeTopic.categoryDe}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0F1B33]">
                    {activeTopic.title}
                  </h3>
                  <p dir="rtl" className="text-xs font-semibold text-slate-500">
                    {activeTopic.titleAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      speakingId === activeTopic.id
                        ? 'bg-[#0F1B33] text-white'
                        : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {speakingId === activeTopic.id ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Stopp</span>
                      </>
                    ) : (
                      <span>🔊 Text anhören</span>
                    )}
                  </button>

                  <button
                    type="button"
                    data-testid="dozenten-muendlich-print-student-btn"
                    onClick={() => handlePrint('student', false)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] hover:bg-[#192B4D] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Schülerblatt drucken</span>
                  </button>

                  <button
                    type="button"
                    data-testid="dozenten-muendlich-print-teacher-btn"
                    onClick={() => handlePrint('teacher', false)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] hover:bg-[#AE1919] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dozentenblatt (DE/AR)</span>
                  </button>

                  <button
                    type="button"
                    data-testid="dozenten-muendlich-download-html-btn"
                    onClick={() => handleDownloadHtml('teacher', false)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>HTML-Export</span>
                  </button>
                </div>
              </div>

              {/* TEIL 2 ARTICLE */}
              <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#0F1B33] bg-[#F8FAFC] p-4 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#0F1B33]">
                  <BookOpen className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  <span>Teil 2 · Diskussion (Zeitschriftentext)</span>
                </div>
                <p className="text-[11px] italic text-slate-500">
                  {activeTopic.teil2.instructionDe}
                </p>
                {activeTopic.teil2.articleParagraphs.map((para, idx) => (
                  <p key={idx} className="text-xs sm:text-sm leading-relaxed text-slate-800">
                    {para}
                  </p>
                ))}
              </div>

              {/* TEIL 3 PROMPT */}
              <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#C81E1E]">
                  <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Teil 3 · Problemlösung — {activeTopic.teil3.titleDe}</span>
                </div>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-800">
                  {activeTopic.teil3.promptDe}
                </p>
              </div>

              {/* BILINGUAL ARGUMENTATION & REDEMITTEL PREVIEW */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-3.5 space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pro-Argumente (DE &amp; AR)</span>
                  </p>
                  <ul className="space-y-2 text-xs">
                    {activeTopic.help.proArguments.map((item, idx) => (
                      <li key={idx} className="space-y-0.5">
                        <p className="font-semibold text-slate-900">{item.de}</p>
                        <p dir="rtl" className="text-slate-600">{item.ar}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-rose-200 bg-rose-50/30 p-3.5 space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C81E1E]">
                    <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Contra-Argumente (DE &amp; AR)</span>
                  </p>
                  <ul className="space-y-2 text-xs">
                    {activeTopic.help.contraArguments.map((item, idx) => (
                      <li key={idx} className="space-y-0.5">
                        <p className="font-semibold text-slate-900">{item.de}</p>
                        <p dir="rtl" className="text-slate-600">{item.ar}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F1B33]">
                    <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Meinungsäußerung &amp; Begründung</span>
                  </p>
                  <ul className="space-y-2 text-xs">
                    {activeTopic.help.opinionPhrases.map((item, idx) => (
                      <li key={idx} className="space-y-0.5">
                        <p className="font-semibold text-slate-900">{item.de}</p>
                        <p dir="rtl" className="text-slate-600">{item.ar}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                    <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lösungsvorschläge (Teil 3)</span>
                  </p>
                  <ul className="space-y-2 text-xs">
                    {activeTopic.help.solutionIdeas.map((item, idx) => (
                      <li key={idx} className="space-y-0.5">
                        <p className="font-semibold text-slate-900">{item.de}</p>
                        <p dir="rtl" className="text-slate-600">{item.ar}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

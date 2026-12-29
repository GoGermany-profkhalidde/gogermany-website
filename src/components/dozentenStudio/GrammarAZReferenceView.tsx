import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Lightbulb,
  Printer,
  Save,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { LOGO_SRC } from '../BrandLogo';
import type {
  GrammarAZCefrLevel,
  GrammarAZContextTag,
  GrammarAZEntry,
  GrammarAZPrintMode,
} from '../../types/grammarAZExtension';
import {
  GRAMMAR_AZ_CEFR_ORDER,
  GRAMMAR_AZ_EXTENSION_ASSET_URL,
  buildGrammarAZPrintHtml,
  filterGrammarAZEntries,
  loadLocalGrammarAZEntries,
  mergeGrammarAZExtensionAdditive,
  saveLocalGrammarAZEntries,
  serializeGrammarAZJson,
} from '../../utils/grammarAZExtensionLogic';
import { printLehrbuchHtmlA4 } from '../../utils/lehrbuchStorage';

interface GrammarAZReferenceViewProps {
  searchQuery: string;
  externalLevelFilter?: 'ALLE' | GrammarAZCefrLevel;
}

function getContextTagClasses(context: GrammarAZContextTag): string {
  switch (context) {
    case 'Alltag':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Beruf/Ausbildung':
      return 'bg-amber-50 text-amber-900 border-amber-200';
    case 'Prüfung':
      return 'bg-red-50 text-red-800 border-red-200';
  }
}

export function GrammarAZReferenceView({
  searchQuery,
  externalLevelFilter = 'ALLE',
}: GrammarAZReferenceViewProps) {
  const [entries, setEntries] = useState<GrammarAZEntry[]>(() =>
    loadLocalGrammarAZEntries()
  );
  const [selectedLetter, setSelectedLetter] = useState<string>('ALLE');
  const [cefrFilter, setCefrFilter] = useState<'ALLE' | GrammarAZCefrLevel>(
    externalLevelFilter
  );
  // Lösungs-Toggle Standard: AUS (Schüleransicht)
  const [showSolutions, setShowSolutions] = useState<boolean>(false);
  const [statusBanner, setStatusBanner] = useState<{
    tone: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync top-level studio filter if user changes it
  useEffect(() => {
    setCefrFilter(externalLevelFilter);
  }, [externalLevelFilter]);

  // Additive auto-merge of bundled gogermany-grammatik-az-erweiterung_6050ed18.json (idempotent)
  useEffect(() => {
    let active = true;
    fetch(GRAMMAR_AZ_EXTENSION_ASSET_URL, { cache: 'no-cache' })
      .then((res) => (res.ok ? res.text() : null))
      .then((rawText) => {
        if (!active || !rawText) return;
        setEntries((prev) => {
          try {
            const merged = mergeGrammarAZExtensionAdditive(
              prev,
              rawText,
              'gogermany-grammatik-az-erweiterung.json'
            );
            if (merged.addedKeys.length > 0 || merged.extendedKeys.length > 0) {
              saveLocalGrammarAZEntries(merged.entries);
              return merged.entries;
            }
            return prev;
          } catch {
            return prev;
          }
        });
      })
      .catch(() => {
        // Bundled base A-Z data is already loaded cleanly
      });

    return () => {
      active = false;
    };
  }, []);

  const availableLetters = useMemo(
    () => entries.map((e) => e.key),
    [entries]
  );

  const filteredEntries = useMemo(
    () => filterGrammarAZEntries(entries, selectedLetter, cefrFilter, searchQuery),
    [entries, selectedLetter, cefrFilter, searchQuery]
  );

  const handleAdditiveJsonImport = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;

      try {
        const rawText = await file.text();
        const result = mergeGrammarAZExtensionAdditive(entries, rawText, file.name);
        setEntries(result.entries);
        saveLocalGrammarAZEntries(result.entries);
        setStatusBanner({
          tone: 'success',
          text: `Additiver JSON-Merge („${file.name}“): ${result.addedKeys.length} neue Buchstaben ergänzt, ${result.extendedKeys.length} bestehende Einträge im extensions-Block erweitert, ${result.preservedKeys.length} bestehende Einträge unverändert geschützt.`,
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Die JSON-Datei konnte nicht additiv zusammengeführt werden.';
        setStatusBanner({ tone: 'error', text: msg });
      }
    },
    [entries]
  );

  const handleSaveChanges = useCallback(() => {
    saveLocalGrammarAZEntries(entries);
    setStatusBanner({
      tone: 'success',
      text: `Änderungen gesichert (${entries.length} A–Z-Grammatikeinträge mit Bestandsschutz lokal gespeichert).`,
    });
  }, [entries]);

  const handleExportJson = useCallback(() => {
    const jsonText = serializeGrammarAZJson(entries);
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gogermany-grammatik-az-komplett-${new Date().toISOString().slice(0, 10)}.json`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [entries]);

  const handlePrint = useCallback(
    (mode: GrammarAZPrintMode) => {
      const targetEntries = filteredEntries.length > 0 ? filteredEntries : entries;
      const suffix =
        selectedLetter !== 'ALLE'
          ? `Buchstabe ${selectedLetter} (${targetEntries[0]?.levels ?? 'A1–C2'})`
          : `${targetEntries.length} Einträge (A1–C2)`;
      const html = buildGrammarAZPrintHtml(targetEntries, mode, {
        logoUrl: LOGO_SRC,
        titleSuffix: suffix,
      });
      printLehrbuchHtmlA4(
        html,
        mode === 'solutions'
          ? 'GoGermany Grammatik A–Z – Separates Lösungsblatt'
          : 'GoGermany Grammatik A–Z – Schüleransicht'
      );
    },
    [entries, filteredEntries, selectedLetter]
  );

  return (
    <section
      aria-label="GoGermany Deutsche Grammatik A–Z Kompendium (Erweitert)"
      data-testid="grammar-az-reference-view"
      className="space-y-4"
    >
      {/* Publisher Header Card with PK Emblem & Schwarz-Rot-Gold Accent */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div
          className="h-1.5 w-full bg-gradient-to-r from-slate-950 via-red-600 to-amber-400"
          aria-hidden="true"
        />

        <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany Emblem — Prof. Khalid"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-500"
              />
              <span
                aria-label="Initialen PK"
                className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-slate-900 border border-amber-400 text-[10px] font-black text-amber-300 tracking-tight"
              >
                PK
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                  1. Deutsche Grammatik (A–Z) · Ausführliches Kompendium
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-[11px] font-extrabold">
                  A1–C2 · {entries.length} Buchstaben
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                telc · Goethe · ÖSD · Bilinguale DE/AR/Darija-Brücken, Kontrastbeispiele &amp; Mini-Tests ·{' '}
                <span className="font-bold text-slate-800">www.gogermany.club</span>
              </p>
            </div>
          </div>

          {/* Action Bar: Solutions Toggle (Default OFF), Print Student / Solutions, Additive JSON Merge, Save */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="grammar-az-solutions-toggle"
              aria-pressed={showSolutions}
              onClick={() => setShowSolutions((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                showSolutions
                  ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
              }`}
            >
              {showSolutions ? (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Lösungen: AN
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  Lösungen: AUS
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="grammar-az-print-student-btn"
              onClick={() => handlePrint('student')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              title="Schüleransicht (DIN-A4) streng ohne Lösungen drucken oder als PDF speichern"
            >
              <Printer className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
              Schülerblatt (ohne Lösungen)
            </button>

            <button
              type="button"
              data-testid="grammar-az-print-solutions-btn"
              onClick={() => handlePrint('solutions')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer"
              title="Separates Lösungsblatt (DIN-A4) für alle Mini-Tests drucken"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Separates Lösungsblatt
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleAdditiveJsonImport}
              className="hidden"
              aria-label="Grammatik A–Z JSON additiv importieren"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              JSON additiv mergen
            </button>

            <button
              type="button"
              onClick={handleSaveChanges}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              Änderungen sichern
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              title="Komplettes A–Z-Kompendium als JSON sichern"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              JSON
            </button>
          </div>
        </div>

        {/* Status Toast for Additive Merge / Save */}
        {statusBanner && (
          <div
            role="status"
            className={`px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold border-b ${
              statusBanner.tone === 'error'
                ? 'bg-red-50 text-red-900 border-red-200'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              {statusBanner.text}
            </span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              aria-label="Meldung schließen"
              className="p-0.5 hover:opacity-75 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Alphabet Strip (A–Z) + CEFR Filter */}
        <div className="p-3.5 sm:px-5 bg-slate-50/70 space-y-2.5">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Grammatik Buchstaben A bis Z">
            <button
              type="button"
              role="tab"
              aria-selected={selectedLetter === 'ALLE'}
              onClick={() => setSelectedLetter('ALLE')}
              className={`px-2.5 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                selectedLetter === 'ALLE'
                  ? 'bg-red-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Alle ({entries.length})
            </button>
            {availableLetters.map((letter) => {
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-7 h-7 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-amber-300 shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-red-400 hover:text-red-700'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap items-center gap-1" role="group" aria-label="CEFR-Filter A1 bis C2">
              <span className="text-[11px] font-bold text-slate-500 mr-1">CEFR-Niveau:</span>
              {(['ALLE', ...GRAMMAR_AZ_CEFR_ORDER] as const).map((lvl) => {
                const active = cefrFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCefrFilter(lvl)}
                    className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {lvl === 'ALLE' ? 'Alle (A1–C2)' : lvl}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              {filteredEntries.length} von {entries.length} Einträgen angezeigt
            </span>
          </div>
        </div>
      </div>

      {/* Entry Cards */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          Keine Grammatik-Einträge für diesen Filter gefunden. Setzen Sie Buchstabe, CEFR-Filter oder Suche zurück.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              data-testid={`grammar-az-card-${entry.key}`}
              className="relative bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden"
            >
              {/* Subtle Publisher Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-6 bottom-4 text-2xl sm:text-3xl font-black tracking-widest text-slate-900/[0.035] rotate-[-8deg]"
              >
                GoGermany · PK · www.gogermany.club
              </div>

              {/* Card Header */}
              <div className="px-4 sm:px-5 py-3.5 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-amber-300 font-black text-lg flex items-center justify-center shrink-0 shadow-xs">
                    {entry.key}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {entry.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-red-50 border border-red-200 text-red-800 text-[11px] font-extrabold">
                        CEFR {entry.levels}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[11px] font-semibold">
                        {entry.examFocus}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-slate-400 shrink-0">
                  PK · www.gogermany.club
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-4 relative z-10">
                {/* 1. German Rule + 2. Bilingual Arabic/Darija RTL Bridge */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-700 mb-1.5 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Klare Regel (Deutsch)
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                      {entry.rule_de}
                    </p>
                  </div>

                  <div
                    dir="rtl"
                    lang="ar"
                    className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5 text-right"
                  >
                    <div className="text-[11px] font-extrabold text-emerald-800 mb-1.5">
                      الجسر اللغوي المختصر (عربي + دارجة)
                    </div>
                    <p className="text-xs sm:text-[13.5px] text-emerald-950 leading-relaxed font-medium">
                      {entry.explanation_ar_darija}
                    </p>
                  </div>
                </div>

                {/* 3. Contextual Examples (Alltag, Beruf/Ausbildung, Prüfung) */}
                <div>
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                    Beispielsätze mit Kontext ({entry.examples.length})
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                          <th className="py-2 px-3 font-extrabold w-36">Kontext</th>
                          <th className="py-2 px-3 font-extrabold">Deutsch</th>
                          <th className="py-2 px-3 font-extrabold text-right">Arabisch</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {entry.examples.map((ex, idx) => (
                          <tr key={`${entry.id}-ex-${idx}`} className="bg-white">
                            <td className="py-2 px-3 align-top">
                              <span
                                className={`inline-block px-2 py-0.5 rounded border text-[10px] font-extrabold whitespace-nowrap ${getContextTagClasses(
                                  ex.context
                                )}`}
                              >
                                {ex.context}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-slate-900 font-medium leading-snug">
                              {ex.de}
                            </td>
                            <td
                              dir="rtl"
                              lang="ar"
                              className="py-2 px-3 text-right text-emerald-900 font-medium leading-snug"
                            >
                              {ex.ar}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 4. Stolperfalle & Kontrastbeispiel + 5. Merksatz-Box */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-red-50/70 border border-red-200 p-3.5 space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      Typische Stolperfalle &amp; Kontrastbeispiel
                    </div>
                    <p className="text-xs text-red-950 font-medium">{entry.pitfall}</p>
                    <div className="space-y-1 text-xs pt-1 border-t border-red-200/70">
                      <p className="text-red-700 font-bold">✗ {entry.contrast.wrong}</p>
                      <p className="text-emerald-800 font-bold">✓ {entry.contrast.right}</p>
                      <p className="text-[11px] text-slate-700">{entry.contrast.noteDe}</p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                        Merksatz-Box
                      </div>
                      <p className="text-xs sm:text-[13px] font-bold text-slate-900 leading-relaxed">
                        {entry.merksatz}
                      </p>
                    </div>
                    <div className="text-[11px] text-amber-900/80 font-semibold pt-2 border-t border-amber-200/80">
                      GoGermany Prüfungs-Tipp · Prof. Khalid (PK)
                    </div>
                  </div>
                </div>

                {/* 6. Mini-Test (Respects Lösungs-Toggle Standard: AUS) */}
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                      Mini-Test ({entry.miniTest.length} Aufgaben)
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        showSolutions ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {showSolutions
                        ? 'Dozentenansicht · Lösungen eingeblendet'
                        : 'Schüleransicht · Lösungen ausgeblendet'}
                    </span>
                  </div>

                  <ol className="space-y-2 list-decimal list-inside text-xs sm:text-[13px] text-slate-900">
                    {entry.miniTest.map((mt) => (
                      <li key={mt.id} className="bg-white border border-slate-200 rounded-lg p-2.5">
                        <span className="font-medium">{mt.prompt}</span>
                        {showSolutions ? (
                          <div
                            data-testid={`grammar-az-solution-${mt.id}`}
                            className="mt-2 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs text-emerald-950"
                          >
                            <span className="font-extrabold">🔑 Lösung: {mt.answer}</span>
                            <span className="block text-[11px] text-emerald-800 mt-0.5">
                              {mt.explanationDe}
                            </span>
                          </div>
                        ) : (
                          <div className="mt-1.5 text-[11px] italic text-slate-400">
                            Lösung ausgeblendet (Lösungs-Toggle oben aktivieren oder separates Lösungsblatt drucken)
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 7. Additive Extensions Block (from additional JSON merges without modifying base entry) */}
                {entry.extensions.length > 0 && (
                  <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3.5 space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Zusatz-Erweiterungen (additiver JSON-Merge)
                    </div>
                    {entry.extensions.map((ext, idx) => (
                      <div
                        key={`${entry.id}-ext-${idx}`}
                        className="bg-white border border-indigo-100 rounded-lg p-2.5 text-xs space-y-1.5"
                      >
                        <div className="font-extrabold text-indigo-900">
                          {ext.title ? `${ext.title} · ` : ''}Quelle: {ext.sourceLabel}
                        </div>
                        {ext.rule_de && <p className="text-slate-800">{ext.rule_de}</p>}
                        {ext.explanation_ar_darija && (
                          <p dir="rtl" lang="ar" className="text-right text-emerald-900 font-medium">
                            {ext.explanation_ar_darija}
                          </p>
                        )}
                        {ext.examples && ext.examples.length > 0 && (
                          <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                            {ext.examples.map((ex, eIdx) => (
                              <li key={eIdx}>
                                {ex.de}
                                {ex.ar ? (
                                  <span dir="rtl" className="text-emerald-800 ml-2">
                                    ({ex.ar})
                                  </span>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        )}
                        {ext.pitfall && (
                          <p className="text-red-800 font-semibold">Stolperfalle: {ext.pitfall}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

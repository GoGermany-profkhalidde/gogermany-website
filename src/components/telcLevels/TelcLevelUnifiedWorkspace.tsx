import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Headphones,
  Lock,
  MessageCircle,
  PenLine,
  Puzzle,
  Search,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getTelcJuniorExamsByLevel } from '../../data/telcLevels/telcLevelsCatalog';
import type {
  TelcJuniorExam,
  TelcJuniorLevel,
  TelcLevelProgressMap,
  TelcLevelTabId,
} from '../../types/telcLevels';
import {
  isTelcJuniorExamUnlocked,
  TELC_LEVEL_FORMAT_META,
} from '../../utils/telcLevelEngine';
import { TelcA2OfficialWorkspace } from '../telcA2Official/TelcA2OfficialWorkspace';

export interface TelcLevelUnifiedWorkspaceProps {
  level: TelcJuniorLevel;
  hasFullAccess: boolean;
  isAdmin?: boolean;
  progressMap: TelcLevelProgressMap;
  onOpenExam: (exam: TelcJuniorExam, initialTab: TelcLevelTabId) => void;
  onRequestUnlock: (areaLabel?: string) => void;
  onOpenFullExamCenter?: () => void;
}

type ExamFilterMode = 'all' | 'free' | 'open' | 'passed';

export function TelcLevelUnifiedWorkspace({
  level,
  hasFullAccess,
  isAdmin = false,
  progressMap,
  onOpenExam,
  onRequestUnlock,
  onOpenFullExamCenter,
}: TelcLevelUnifiedWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<TelcLevelTabId>('komplett');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<ExamFilterMode>('all');
  const exams = getTelcJuniorExamsByLevel(level);
  const meta = TELC_LEVEL_FORMAT_META[level];

  useEffect(() => {
    setSearchQuery('');
    setFilterMode('all');
  }, [level]);

  const tabs: {
    id: TelcLevelTabId;
    label: string;
    detail: string;
    Icon: typeof BookOpen;
  }[] = [
    {
      id: 'komplett',
      label: 'Komplette Modellprüfungen',
      detail: `${exams.length} Prüfungen`,
      Icon: FileCheck2,
    },
    ...(level === 'B1'
      ? [
          { id: 'lesen' as const, label: 'Leseverstehen', detail: 'T1–T3 · 75 Pkt.', Icon: BookOpen },
          { id: 'sprachbausteine' as const, label: 'Sprachbausteine', detail: 'T1–T2 · 30 Pkt.', Icon: Puzzle },
          { id: 'hoeren' as const, label: 'Hörverstehen', detail: 'T1–T3 · 75 Pkt.', Icon: Headphones },
          { id: 'schreiben' as const, label: 'Schreiben', detail: 'E-Mail · 45 Pkt.', Icon: PenLine },
          { id: 'sprechen' as const, label: 'Sprechen', detail: 'T1–T3 · 75 Pkt.', Icon: MessageCircle },
        ]
      : [
          { id: 'hoeren' as const, label: 'Hören', detail: 'T1–T3 · 15 Pkt.', Icon: Headphones },
          { id: 'lesen' as const, label: 'Lesen', detail: 'T1–T3 · 15 Pkt.', Icon: BookOpen },
          { id: 'schreiben' as const, label: 'Schreiben', detail: 'Formular + E-Mail · 15 Pkt.', Icon: PenLine },
          { id: 'sprechen' as const, label: 'Sprechen', detail: 'T1–T3 · 15 Pkt.', Icon: MessageCircle },
        ]),
  ];

  const passedCount = exams.filter((ex) => progressMap[ex.id]?.passed).length;
  const openCount = exams.length - passedCount;
  const progressPercent = Math.round((passedCount / exams.length) * 100);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return exams.filter((exam) => {
      if (filterMode === 'free' && exam.examNumber !== 1) return false;
      if (filterMode === 'passed' && !progressMap[exam.id]?.passed) return false;
      if (filterMode === 'open' && progressMap[exam.id]?.passed) return false;
      if (!q) return true;
      return (
        String(exam.examNumber).includes(q) ||
        `nr. ${exam.examNumber}`.includes(q) ||
        `modellprüfung ${exam.examNumber}`.includes(q) ||
        exam.themeDe.toLowerCase().includes(q) ||
        exam.themeAr.toLowerCase().includes(q) ||
        (exam.sourceBadge?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [exams, filterMode, progressMap, searchQuery]);

  const handleCardClick = (exam: TelcJuniorExam, tab: TelcLevelTabId) => {
    const unlocked = isTelcJuniorExamUnlocked(exam.examNumber, hasFullAccess, isAdmin);
    if (!unlocked) {
      onRequestUnlock(`${meta.shortLabel} · Modellprüfung ${exam.examNumber} (${exam.themeDe})`);
      return;
    }
    onOpenExam(exam, tab === 'komplett' ? (level === 'B1' ? 'lesen' : 'hoeren') : tab);
  };

  const handleStartRandom = () => {
    const unlockedExams = exams.filter((ex) =>
      isTelcJuniorExamUnlocked(ex.examNumber, hasFullAccess, isAdmin)
    );
    const pool = unlockedExams.length > 0 ? unlockedExams : exams.slice(0, 1);
    const picked = pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
    if (picked) {
      const targetTab: TelcLevelTabId =
        activeTab === 'komplett' ? (level === 'B1' ? 'lesen' : 'hoeren') : activeTab;
      onOpenExam(picked, targetTab);
    }
  };

  const getTabCtaLabel = (tab: TelcLevelTabId): string => {
    switch (tab) {
      case 'komplett':
        return level === 'B1'
          ? 'Komplette B1-Prüfung (300 Pkt.) starten'
          : `Komplette ${level}-Prüfung (60 Pkt.) starten`;
      case 'lesen':
        return level === 'B1' ? 'Leseverstehen T1–T3 öffnen' : 'Lesen Teil 1–3 öffnen';
      case 'sprachbausteine':
        return 'Sprachbausteine T1–T2 öffnen';
      case 'hoeren':
        return 'Hören mit Audio & Transkript öffnen';
      case 'schreiben':
        return level === 'B1'
          ? 'Schreiben (E-Mail + Musterlösung)'
          : 'Formular + E-Mail öffnen';
      case 'sprechen':
        return 'Sprechen Teil 1–3 mit Karten öffnen';
    }
  };

  return (
    <div
      data-testid={`telc-level-unified-workspace-${level}`}
      className="space-y-5 min-w-0"
    >
      {level === 'A2' && (
        <TelcA2OfficialWorkspace
          hasFullAccess={hasFullAccess}
          isAdmin={isAdmin}
          onRequestUnlock={onRequestUnlock}
        />
      )}

      {/* OFFICIAL TELC FORMAT SUMMARY CARD */}
      <div className="rounded-2xl border-2 border-[#162647]/15 bg-white p-5 sm:p-6 shadow-[0_4px_18px_rgba(15,27,51,0.06)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Offizielles Prüfungsformat · {meta.officialName}</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Modellprüfung Nr. 1 gratis für Gäste</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-700">
              {meta.passSummaryDe}
            </p>
            <p dir="rtl" className="text-xs sm:text-sm font-semibold text-slate-500">
              {meta.passSummaryAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid={`telc-${level.toLowerCase()}-random-btn`}
              onClick={handleStartRandom}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C81E1E] hover:bg-[#AE1919] px-4 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Übung starten</span>
            </button>
            {onOpenFullExamCenter && (
              <button
                type="button"
                onClick={() => {
                  if (!hasFullAccess && !isAdmin) {
                    onRequestUnlock(`${meta.shortLabel} Komplett-Archiv`);
                    return;
                  }
                  onOpenFullExamCenter();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 text-xs font-extrabold text-[#162647] transition-colors cursor-pointer whitespace-nowrap"
              >
                {!hasFullAccess && !isAdmin && <Lock className="h-3.5 w-3.5 text-amber-600" />}
                <span>Prüfungszentrum</span>
              </button>
            )}
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
              Prüfungszeit: ca. {meta.totalMinutes} Min.
            </span>
            <span>·</span>
            <span>
              Fortschritt: <strong className="text-[#162647]">{passedCount}/{exams.length}</strong> Modellprüfungen bestanden
            </span>
          </div>
          <div className="w-full sm:w-48 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* MODULE TABS */}
      <nav
        aria-label={`${meta.shortLabel} Prüfungsteile`}
        data-testid={`telc-${level.toLowerCase()}-module-tabs`}
        className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_2px_12px_rgba(15,27,51,0.04)]"
      >
        <div
          role="tablist"
          className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap pb-0.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.Icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`telc-${level.toLowerCase()}-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#162647] text-white shadow-xs'
                    : 'bg-[#F4F6FA] text-[#162647] hover:bg-slate-200/75'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-slate-500 border border-slate-200/80'
                  }`}
                >
                  {tab.detail}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* SEARCH & FILTER BAR FOR 27 OFFICIAL MODEL EXAMS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_2px_10px_rgba(15,27,51,0.03)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `Alle (${exams.length})` },
              { id: 'free', label: 'Gratis (1)' },
              { id: 'open', label: `Offen (${openCount})` },
              { id: 'passed', label: `Bestanden (${passedCount})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              data-testid={`telc-${level.toLowerCase()}-filter-${f.id}`}
              onClick={() => setFilterMode(f.id)}
              className={`h-8 rounded-lg px-3 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === f.id
                  ? 'bg-[#162647] text-white'
                  : 'bg-[#F4F6FA] text-slate-600 hover:bg-slate-200/80'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid={`telc-${level.toLowerCase()}-search-input`}
            placeholder="Nummer oder Thema suchen (z. B. 27)…"
            aria-label={`${meta.shortLabel} Modellprüfungen durchsuchen`}
            className="h-9 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-9 pr-8 text-xs font-semibold text-[#162647] placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Suche zurücksetzen"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* OFFICIAL MODEL EXAMS / SINGLE-PART CARDS GRID */}
      {filteredExams.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-extrabold text-[#162647]">
            Keine Modellprüfung für „{searchQuery}“ gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterMode('all');
            }}
            className="inline-flex h-9 items-center rounded-xl bg-[#162647] px-4 text-xs font-extrabold text-white cursor-pointer"
          >
            Alle {exams.length} Modellprüfungen anzeigen
          </button>
        </div>
      ) : (
        <div
          data-testid={`telc-${level.toLowerCase()}-exams-grid`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredExams.map((exam) => {
            const unlocked = isTelcJuniorExamUnlocked(exam.examNumber, hasFullAccess, isAdmin);
            const prog = progressMap[exam.id];

            return (
              <button
                key={`${activeTab}-${exam.id}`}
                type="button"
                data-testid={`telc-${level.toLowerCase()}-exam-card-${exam.examNumber}`}
                onClick={() => handleCardClick(exam, activeTab)}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E1E] ${
                  unlocked
                    ? 'border-slate-200/90 bg-white shadow-[0_3px_14px_rgba(15,27,51,0.04)] hover:border-[#C81E1E]/60 hover:shadow-[0_10px_28px_rgba(15,27,51,0.09)] hover:-translate-y-0.5'
                    : 'border-slate-200/80 bg-slate-50/85 hover:border-amber-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    exam.examNumber === 1
                      ? 'bg-emerald-600'
                      : unlocked
                        ? 'bg-[#162647]'
                        : 'bg-amber-400'
                  }`}
                />

                <div className="space-y-2.5 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-[#C81E1E]">
                      {meta.shortLabel} · Nr. {exam.examNumber}
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {exam.sourceBadge && (
                        <span className="rounded-lg bg-[#162647]/10 px-2 py-0.5 text-[10px] font-black text-[#162647]">
                          {exam.sourceBadge}
                        </span>
                      )}
                      {exam.examNumber === 1 ? (
                        <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-800">
                          Gratis testen
                        </span>
                      ) : !unlocked ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Freigabe nach Bestätigung</span>
                        </span>
                      ) : prog?.passed ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>{prog.bestPercent}%</span>
                        </span>
                      ) : (
                        <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-[10px] font-black uppercase text-[#162647]">
                          Freigeschaltet
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#162647] leading-snug">
                      {exam.themeDe}
                    </h3>
                    <p dir="rtl" className="text-xs font-semibold text-slate-500 mt-0.5">
                      {exam.themeAr}
                    </p>
                  </div>

                  <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                    {level === 'B1'
                      ? 'Leseverstehen (T1–T3) · Sprachbausteine (T1–T2) · Hören (41–60) · Schreiben · Sprechen'
                      : level === 'A2'
                        ? 'Hören (T1–T3) · Lesen (Infotafel, Artikel, Anzeigen) · Formular & E-Mail · Sprechen'
                        : 'Hören (T1–T3) · Lesen (Mails, Web-Anzeigen, Schilder) · Formular & Mail · Wort-/Bildkarten'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#162647] group-hover:text-[#C81E1E]">
                  <span>
                    {unlocked ? getTabCtaLabel(activeTab) : 'Anmelden & freischalten'}
                  </span>
                  {unlocked ? (
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}


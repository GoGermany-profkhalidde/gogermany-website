import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Globe2,
  Languages,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Video,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APPLICATION_CHECKLIST_ITEMS,
  INTERVIEW_QUESTIONS,
  INTERVIEW_SECTORS,
  OFFICIAL_ADDRESSES,
  PORTAL_CATEGORIES,
  VERIFIED_PORTALS,
  VIDEO_INTERVIEW_CHECKLIST,
  type HubDisplayMode,
  type InterviewQuestionItem,
  type InterviewSectorId,
  type KarriereHubTabId,
  type PortalCategoryId,
} from '../../../data/deutschland/karriereHubData';
import {
  buildGoogleMapsSearchUrl,
  evaluateInterviewDraft,
  recommendGermanyPath,
  selectInterviewSimulationQuestions,
  type WegFinderGoal,
  type WegFinderLevel,
  type WegFinderSchool,
} from '../../../utils/karriereHubLogic';
import { BilingualTextView } from './KarriereHubTabs1To3';

/* ============================================================================
 * TAB 4: WICHTIGE PORTALE & VERIFIZIERTE LINKS (25 OFFICIAL PORTALS)
 * ========================================================================== */

export function VerifiedPortalsTab({ mode }: { mode: HubDisplayMode }) {
  const [category, setCategory] = useState<PortalCategoryId>('alle');
  const [query, setQuery] = useState('');

  const filteredPortals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_PORTALS.filter((item) => {
      if (category !== 'alle' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.de.toLowerCase().includes(q) ||
        item.description.ar.toLowerCase().includes(q) ||
        item.sectorBadge.de.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <section className="space-y-6" aria-label="Wichtige Portale und verifizierte Links">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#059669]">
              {mode === 'ar'
                ? '25 بوابة رسمية وموثوقة للعمل والتكوين والدراسة والتأشيرة'
                : '25 VERIFIZIERTE OFFIZIELLE PORTALE · GEPRÜFTE QUELLEN'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={{
                  de: 'Wichtige Portale & Verifizierte Links für deinen Weg nach Deutschland',
                  ar: 'البوابات الرسمية والروابط الموثوقة لطريقك نحو ألمانيا',
                }}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-base sm:text-lg font-bold text-slate-600"
              />
            </h2>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-right">
            <div className="font-mono text-xl font-extrabold text-[#0B1426] tabular-nums">
              {filteredPortals.length} / {VERIFIED_PORTALS.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              {mode === 'ar' ? 'بوابة متاحة' : 'Portale gefunden'}
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="portals-search-input"
            aria-label="Portale durchsuchen"
            placeholder={
              mode === 'ar'
                ? 'ابحث عن بوابة (مثل: Pflege، DAAD، Rabat، IHK، Ausbildungsvertrag)...'
                : 'Portal suchen (z. B. Pflege, DAAD, Rabat, IHK, uni-assist, Hotel)...'
            }
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1426]/15"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Portal-Kategorie wählen">
          {PORTAL_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`portal-cat-${cat.id}`}
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                <span>{mode === 'ar' ? cat.label.ar : cat.label.de}</span>
                {mode === 'both' && (
                  <>
                    <span aria-hidden="true" className={active ? 'text-[#FBBF24]/70' : 'text-slate-400'}>·</span>
                    <span dir="rtl" className={active ? 'text-[#FBBF24]' : 'text-slate-500 font-normal'}>
                      {cat.label.ar}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {filteredPortals.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {mode === 'ar'
            ? 'لا توجد بوابات مطابقة لبحثك. جرّب كلمة بحث أخرى.'
            : 'Keine Portale für diese Suche gefunden. Bitte Suchbegriff oder Kategorie anpassen.'}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredPortals.map((portal) => (
            <article
              key={portal.id}
              data-testid={`portal-card-${portal.id}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-[11px]">
                  <span className="font-extrabold uppercase tracking-wider text-[#059669]">
                    {mode === 'ar' ? portal.sectorBadge.ar : portal.sectorBadge.de}
                  </span>
                  <Globe2 className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-extrabold text-[#0B1426]">
                  {portal.name}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  <BilingualTextView
                    text={portal.description}
                    mode={mode}
                    deClassName="text-slate-600"
                    arClassName="text-xs sm:text-sm text-slate-500"
                  />
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="truncate font-mono text-[11px] text-slate-400">
                  {portal.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </span>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#192A4C]"
                >
                  <span>{mode === 'ar' ? 'فتح الرابط' : 'Portal öffnen'}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

/* ============================================================================
 * TAB 5: AKTUELLE ADRESSEN & ANLAUFSTELLEN (9 OFFICIAL ADDRESSES)
 * ========================================================================== */

export function OfficialAddressesTab({ mode }: { mode: HubDisplayMode }) {
  const [countryFilter, setCountryFilter] = useState<'alle' | 'Marokko' | 'Deutschland'>('alle');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAddresses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OFFICIAL_ADDRESSES.filter((a) => {
      if (countryFilter !== 'alle' && a.country !== countryFilter) return false;
      if (!q) return true;
      return (
        a.name.de.toLowerCase().includes(q) ||
        a.name.ar.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.address.toLowerCase().includes(q) ||
        a.role.de.toLowerCase().includes(q)
      );
    });
  }, [countryFilter, search]);

  const handleCopyAddress = async (id: string, addressText: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(addressText);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <section className="space-y-6" aria-label="Aktuelle Adressen und Anlaufstellen">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C81E1E]">
              {mode === 'ar'
                ? 'عناوين رسمية محدثة في المغرب وألمانيا'
                : 'VERIFIZIERTE OFFIZIELLE ADRESSEN · MAROKKO & DEUTSCHLAND'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={{
                  de: 'Aktuelle Adressen & Anlaufstellen (Botschaft, Goethe, AHK, ZAV, uni-assist, DAAD, ZAB)',
                  ar: 'العناوين الرسمية والمؤسسات المهمة (السفارة، معهد غوته، AHK، ZAV، uni-assist، DAAD، ZAB)',
                }}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-base sm:text-lg font-bold text-slate-600"
              />
            </h2>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="addresses-search-input"
              aria-label="Adressen durchsuchen"
              placeholder={
                mode === 'ar'
                  ? 'ابحث بالمدينة أو المؤسسة (الرباط، الدار البيضاء، بون، برلين)...'
                  : 'Nach Stadt oder Institution suchen (Rabat, Casablanca, Bonn, Berlin)...'
              }
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1426]/15"
            />
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 shrink-0">
            {(
              [
                { id: 'alle', de: 'Alle (9)', ar: 'الكل (9)' },
                { id: 'Marokko', de: 'Marokko (4)', ar: 'المغرب (4)' },
                { id: 'Deutschland', de: 'Deutschland (5)', ar: 'ألمانيا (5)' },
              ] as const
            ).map((btn) => {
              const active = countryFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  data-testid={`address-country-${btn.id}`}
                  onClick={() => setCountryFilter(btn.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1426] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {mode === 'ar' ? btn.ar : btn.de}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredAddresses.map((entry) => {
          const isCopied = copiedId === entry.id;
          const mapsUrl = buildGoogleMapsSearchUrl(`${entry.name.de}, ${entry.address}`);
          return (
            <article
              key={entry.id}
              data-testid={`address-card-${entry.id}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                  <span className={entry.country === 'Marokko' ? 'text-[#059669]' : 'text-[#C81E1E]'}>
                    {entry.country === 'Marokko'
                      ? mode === 'ar'
                        ? 'المغرب'
                        : 'Marokko'
                      : mode === 'ar'
                        ? 'ألمانيا'
                        : 'Deutschland'}{' '}
                    · {entry.city}
                  </span>
                  <MapPin className="h-4 w-4 shrink-0 text-[#D4A017]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-base font-extrabold text-[#0B1426]">
                  <BilingualTextView
                    text={entry.name}
                    mode={mode}
                    deClassName="text-[#0B1426]"
                    arClassName="text-sm font-bold text-slate-600"
                  />
                </h3>

                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs font-semibold text-slate-800">
                  {entry.address}
                </div>

                <p className="text-xs leading-relaxed text-slate-600">
                  <BilingualTextView
                    text={entry.role}
                    mode={mode}
                    deClassName="text-slate-600"
                    arClassName="text-slate-500"
                  />
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  data-testid={`copy-address-${entry.id}`}
                  onClick={() => void handleCopyAddress(entry.id, entry.address)}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-bold transition ${
                    isCopied
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                      <span>{mode === 'ar' ? 'تم النسخ!' : 'Kopiert!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{mode === 'ar' ? 'نسخ العنوان' : 'Adresse kopieren'}</span>
                    </>
                  )}
                </button>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1426] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#192B4E]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>{mode === 'ar' ? 'خرائط جوجل' : 'Google Maps'}</span>
                </a>
                {entry.website && (
                  <a
                    href={entry.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${entry.name.de} Website öffnen`}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 hover:bg-slate-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
 * TAB 6: INTERAKTIVE TOOLS & VIDEO-INTERVIEW-TRAINER (B1–B2)
 * ========================================================================== */

const APP_CHECKLIST_STORAGE_KEY = 'gogermany-karriere-app-checklist-v1';
const VIDEO_CHECKLIST_STORAGE_KEY = 'gogermany-karriere-video-checklist-v1';

export function InteraktiveToolsUndInterviewTab({
  mode,
  onJumpToTab,
}: {
  mode: HubDisplayMode;
  onJumpToTab: (tab: KarriereHubTabId) => void;
}) {
  // 1. Mein Weg-Finder State
  const [school, setSchool] = useState<WegFinderSchool>('bac');
  const [germanLevel, setGermanLevel] = useState<WegFinderLevel>('B1');
  const [goal, setGoal] = useState<WegFinderGoal>('ausbildung');

  const recommendation = useMemo(
    () => recommendGermanyPath({ school, germanLevel, goal }),
    [school, germanLevel, goal]
  );

  // 2. Bewerbungs-Checkliste State
  const [appChecked, setAppChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(APP_CHECKLIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const toggleAppCheck = (id: string) => {
    setAppChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(APP_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const appProgressPct = Math.round((appChecked.length / APPLICATION_CHECKLIST_ITEMS.length) * 100);

  // 3. Video-Interview-Trainer State
  const [interviewSector, setInterviewSector] = useState<InterviewSectorId>('alle');
  const [trainerMode, setTrainerMode] = useState<'library' | 'simulator'>('library');
  const [openArabicIds, setOpenArabicIds] = useState<Record<string, boolean>>({});
  const [speakingQuestionId, setSpeakingQuestionId] = useState<string | null>(null);

  // Live Simulator State (5 questions, 90-second timer)
  const [simQuestions, setSimQuestions] = useState<InterviewQuestionItem[]>([]);
  const [simIndex, setSimIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const [simDraft, setSimDraft] = useState('');
  const [simEvaluated, setSimEvaluated] = useState(false);

  // Pre-Interview Video Checklist State
  const [videoChecked, setVideoChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(VIDEO_CHECKLIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const toggleVideoCheck = (id: string) => {
    setVideoChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(VIDEO_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  // Speech Synthesis Cleanup on unmount
  const speechActiveRef = useRef(false);
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Countdown Timer Effect for Simulator
  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning, secondsLeft]);

  const handleSpeakGerman = (id: string, textToSpeak: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingQuestionId === id) {
      window.speechSynthesis.cancel();
      setSpeakingQuestionId(null);
      speechActiveRef.current = false;
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(textToSpeak);
    utter.lang = 'de-DE';
    utter.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) utter.voice = deVoice;
    utter.onend = () => {
      setSpeakingQuestionId(null);
      speechActiveRef.current = false;
    };
    utter.onerror = () => {
      setSpeakingQuestionId(null);
      speechActiveRef.current = false;
    };
    speechActiveRef.current = true;
    setSpeakingQuestionId(id);
    window.speechSynthesis.speak(utter);
  };

  const filteredQuestions = useMemo(() => {
    if (interviewSector === 'alle') return INTERVIEW_QUESTIONS;
    return INTERVIEW_QUESTIONS.filter((q) => q.sectors.includes(interviewSector));
  }, [interviewSector]);

  const startLiveSimulator = (sectorToUse: InterviewSectorId = interviewSector) => {
    const picked = selectInterviewSimulationQuestions(INTERVIEW_QUESTIONS, sectorToUse, 5);
    setSimQuestions(picked);
    setSimIndex(0);
    setSecondsLeft(90);
    setTimerRunning(true);
    setSimDraft('');
    setSimEvaluated(false);
    setTrainerMode('simulator');
  };

  const activeSimQuestion = simQuestions[simIndex] || null;
  const simFeedback = useMemo(() => {
    if (!activeSimQuestion || !simEvaluated) return null;
    return evaluateInterviewDraft(simDraft, activeSimQuestion.keywords);
  }, [activeSimQuestion, simDraft, simEvaluated]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="space-y-8" aria-label="Interaktive Tools und Video-Interview-Trainer">
      {/* ====================================================================
       * TOOL 1: MEIN WEG-FINDER
       * ==================================================================== */}
      <div
        data-testid="weg-finder-section"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1426] text-[#FBBF24]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#059669]">
              {mode === 'ar' ? 'الأداة التفاعلية 1 · مكتشف المسار' : 'INTERAKTIVES TOOL 1 · MEIN WEG-FINDER'}
            </p>
            <h2 className="font-display text-xl font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={{
                  de: 'Welcher Weg nach Deutschland passt zu dir? (3 kurze Fragen)',
                  ar: 'ما هو المسار الأنسب لك نحو ألمانيا؟ (3 أسئلة سريعة)',
                }}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-base font-bold text-slate-600"
              />
            </h2>
          </div>
        </div>

        {/* 3 Questions */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Q1: Schulabschluss */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0B1426]">
              {mode === 'ar' ? '1. مستواك الدراسي الحالي' : '1. Dein Schulabschluss'}
            </label>
            <div className="space-y-1.5">
              {(
                [
                  { id: 'ohne-bac', de: 'Schulabschluss (ohne Bac)', ar: 'مستوى ثانوي (بدون بكالوريا)' },
                  { id: 'bac', de: 'Baccalauréat / Abitur', ar: 'شهادة البكالوريا' },
                  { id: 'bac-plus-uni', de: 'Bac + 1–2 Jahre Uni / Licence', ar: 'بكالوريا + جامعة / إجازة' },
                  { id: 'berufsabschluss', de: 'Berufsdiplom (OFPPT o. ä.)', ar: 'دبلوم تكوين مهني (OFPPT)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`weg-school-${opt.id}`}
                  onClick={() => setSchool(opt.id)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-bold transition ${
                    school === opt.id
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span>{mode === 'ar' ? opt.ar : opt.de}</span>
                  {mode === 'both' && (
                    <span dir="rtl" className={`block text-right text-[11px] mt-0.5 ${school === opt.id ? 'text-[#FBBF24]' : 'text-slate-500 font-normal'}`}>
                      {opt.ar}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Q2: Deutsch-Niveau */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0B1426]">
              {mode === 'ar' ? '2. مستواك في اللغة الألمانية' : '2. Dein aktuelles Deutsch-Niveau'}
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  data-testid={`weg-level-${lvl}`}
                  onClick={() => setGermanLevel(lvl)}
                  className={`rounded-lg border py-2.5 text-center font-mono text-sm font-extrabold transition ${
                    germanLevel === lvl
                      ? 'border-[#059669] bg-[#059669] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-slate-600 pt-1">
              {mode === 'ar'
                ? 'مستوى B1 يكفي للعديد من مهن التكوين، وB2 ضروري للتمريض والسنة التحضيرية، وC1 للدراسة الجامعية المباشرة.'
                : 'B1 reicht für viele Ausbildungen, B2 wird für Pflege & Studienkolleg erwartet, C1 für das Direktstudium.'}
            </p>
          </div>

          {/* Q3: Ziel */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0B1426]">
              {mode === 'ar' ? '3. هدفك الأساسي' : '3. Dein Hauptziel'}
            </label>
            <div className="space-y-1.5">
              {(
                [
                  { id: 'ausbildung', de: 'Sofort Geld verdienen (Ausbildung)', ar: 'راتب شهري فوري (تكوين مهني)' },
                  { id: 'studium', de: 'Akademisch studieren (Uni / HAW)', ar: 'الدراسة الجامعية (بكالوريوس/ماستر)' },
                  { id: 'beides', de: 'Beides verbinden (Duales Studium)', ar: 'الجمع بين الدراسة والراتب الشهري' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`weg-goal-${opt.id}`}
                  onClick={() => setGoal(opt.id)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-bold transition ${
                    goal === opt.id
                      ? 'border-[#0B1426] bg-[#0B1426] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span>{mode === 'ar' ? opt.ar : opt.de}</span>
                  {mode === 'both' && (
                    <span dir="rtl" className={`block text-right text-[11px] mt-0.5 ${goal === opt.id ? 'text-[#FBBF24]' : 'text-slate-500 font-normal'}`}>
                      {opt.ar}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Instant Recommendation Result */}
        <div
          data-testid="weg-finder-result"
          data-path-id={recommendation.pathId}
          className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/40 p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#059669]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {mode === 'ar' ? recommendation.readinessBadge.ar : recommendation.readinessBadge.de}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onJumpToTab(recommendation.suggestedTab)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#192A4C]"
            >
              <span>
                {mode === 'ar' ? 'انتقل مباشرة للقسم المناسب' : 'Passenden Bereich öffnen'}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
            </button>
          </div>

          <h3 className="font-display text-lg font-extrabold text-[#0B1426]">
            <BilingualTextView
              text={recommendation.title}
              mode={mode}
              deClassName="text-[#0B1426]"
              arClassName="text-base font-bold text-emerald-900"
            />
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
            <BilingualTextView
              text={recommendation.summary}
              mode={mode}
              deClassName="text-slate-700"
              arClassName="text-slate-600"
            />
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {recommendation.steps.map((stepText, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-emerald-200/80 bg-white p-3 text-xs leading-relaxed text-slate-800"
              >
                <BilingualTextView
                  text={stepText}
                  mode={mode}
                  deClassName="font-semibold text-slate-800"
                  arClassName="text-slate-600"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====================================================================
       * TOOL 2: INTERAKTIVE BEWERBUNGS-CHECKLISTE
       * ==================================================================== */}
      <div
        data-testid="bewerbungs-checklist-section"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-[#D4A017]" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D4A017]">
                {mode === 'ar' ? 'الأداة التفاعلية 2 · قائمة وثائق التقديم' : 'INTERAKTIVES TOOL 2 · BEWERBUNGS-CHECKLISTE'}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                <BilingualTextView
                  text={{
                    de: 'Sind alle deine Bewerbungsunterlagen komplett?',
                    ar: 'هل جميع وثائق التقديم الخاصة بك جاهزة؟',
                  }}
                  mode={mode}
                  deClassName="text-[#0B1426]"
                  arClassName="text-sm font-bold text-slate-600"
                />
              </h2>
            </div>
          </div>
          <span
            data-testid="app-checklist-progress"
            className="font-mono text-lg font-extrabold text-[#059669] tabular-nums"
          >
            {appChecked.length}/{APPLICATION_CHECKLIST_ITEMS.length} ({appProgressPct}%)
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#D4A017] to-[#C81E1E] transition-all duration-300"
            style={{ width: `${appProgressPct}%` }}
          />
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {APPLICATION_CHECKLIST_ITEMS.map((item) => {
            const done = appChecked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`app-check-${item.id}`}
                aria-pressed={done}
                onClick={() => toggleAppCheck(item.id)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-white'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className={`text-xs sm:text-sm font-bold ${done ? 'text-emerald-950 line-through decoration-emerald-500/60' : 'text-[#0B1426]'}`}>
                    <BilingualTextView
                      text={item.label}
                      mode={mode}
                      deClassName={done ? 'text-emerald-950' : 'text-[#0B1426]'}
                      arClassName="text-xs font-semibold text-slate-600"
                      gapClassName="mt-0.5"
                    />
                  </div>
                  <div className="text-[11px] text-slate-500">
                    <BilingualTextView
                      text={item.hint}
                      mode={mode}
                      deClassName="text-slate-500"
                      arClassName="text-slate-500"
                      gapClassName="mt-0.5"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
       * TOOL 3: VIDEO-INTERVIEW-TRAINER (B1–B2 · 15 FRAGEN + LIVE SIMULATOR)
       * ==================================================================== */}
      <div
        data-testid="interview-trainer-section"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
              <Video className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C81E1E]">
                {mode === 'ar'
                  ? 'الأداة التفاعلية 3 · مدرب مقابلات الفيديو (Zoom / Teams)'
                  : 'INTERAKTIVES TOOL 3 · VIDEO-INTERVIEW-TRAINER (B1–B2)'}
              </p>
              <h2 className="font-display text-xl font-extrabold text-[#0B1426]">
                <BilingualTextView
                  text={{
                    de: 'Vorstellungsgespräch für Ausbildung & Job in Deutschland meistern',
                    ar: 'مدرب مقابلة العمل والتكوين المهني عبر الفيديو (15 سؤالاً + محاكي مباشر)',
                  }}
                  mode={mode}
                  deClassName="text-[#0B1426]"
                  arClassName="text-base font-bold text-slate-600"
                />
              </h2>
            </div>
          </div>

          {/* Mode Toggle: 15 Fragen vs Live Simulator */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="interview-mode-library"
              onClick={() => setTrainerMode('library')}
              className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition ${
                trainerMode === 'library'
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
              }`}
            >
              {mode === 'ar' ? 'مكتبة 15 سؤالاً' : '15 Interview-Fragen'}
            </button>
            <button
              type="button"
              data-testid="interview-start-simulator-btn"
              onClick={() => startLiveSimulator(interviewSector)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition ${
                trainerMode === 'simulator'
                  ? 'border-[#059669] bg-[#059669] text-white shadow-xs'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {mode === 'ar'
                  ? 'ابدأ المحاكي المباشر (5 أسئلة · 90 ثانية)'
                  : 'Live Interview-Simulator starten (5 Fragen · 90s)'}
              </span>
            </button>
          </div>
        </div>

        {/* Industry Filter */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Interview-Branche wählen">
          {INTERVIEW_SECTORS.map((sec) => {
            const active = interviewSector === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                data-testid={`interview-sector-${sec.id}`}
                onClick={() => {
                  setInterviewSector(sec.id);
                  if (trainerMode === 'simulator') {
                    startLiveSimulator(sec.id);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                <span>{mode === 'ar' ? sec.label.ar : sec.label.de}</span>
                {mode === 'both' && (
                  <>
                    <span aria-hidden="true" className={active ? 'text-[#FBBF24]/70' : 'text-slate-400'}>·</span>
                    <span dir="rtl" className={active ? 'text-[#FBBF24]' : 'text-slate-500 font-normal'}>
                      {sec.label.ar}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* MODE A: LIVE SIMULATOR (5 Questions · 90-Second Countdown Timer) */}
        {trainerMode === 'simulator' && activeSimQuestion ? (
          <div
            data-testid="live-interview-simulator"
            className="rounded-2xl border-2 border-[#0B1426]/20 bg-slate-50 p-5 space-y-5"
          >
            {/* Simulator Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="space-y-0.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#059669]">
                  {mode === 'ar'
                    ? `محاكاة مباشرة · السؤال ${simIndex + 1} من ${simQuestions.length}`
                    : `Live-Simulation · Frage ${simIndex + 1} von ${simQuestions.length}`}
                </span>
                <p className="text-xs text-slate-500">
                  {mode === 'ar'
                    ? 'أجب بصوت عالٍ أو اكتب إجابتك بالألمانية ثم قارنها بالإجابة النموذجية.'
                    : 'Antworte laut oder schreibe deine Antwort auf Deutsch und vergleiche sie mit der Musterantwort.'}
                </p>
              </div>

              {/* 90s Countdown Timer */}
              <div className="flex items-center gap-2">
                <div
                  data-testid="simulator-timer"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-base font-extrabold tabular-nums ${
                    secondsLeft <= 15
                      ? 'border-red-300 bg-red-50 text-[#C81E1E]'
                      : 'border-slate-300 bg-white text-[#0B1426]'
                  }`}
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{formatTimer(secondsLeft)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Timer pausieren' : 'Timer starten'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                >
                  {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSecondsLeft(90);
                    setTimerRunning(true);
                  }}
                  aria-label="Timer zurücksetzen"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active Question */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-extrabold text-[#0B1426]">
                  „{activeSimQuestion.questionDe}“
                </h3>
                <button
                  type="button"
                  onClick={() => handleSpeakGerman(`sim-${activeSimQuestion.id}`, activeSimQuestion.questionDe)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1426] hover:bg-slate-100"
                >
                  {speakingQuestionId === `sim-${activeSimQuestion.id}` ? (
                    <Square className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  )}
                  <span>{speakingQuestionId === `sim-${activeSimQuestion.id}` ? 'Stopp' : 'Vorlesen'}</span>
                </button>
              </div>
              <p dir="rtl" className="text-right text-sm font-semibold text-slate-600">
                {activeSimQuestion.questionAr}
              </p>
            </div>

            {/* Draft Input */}
            <div className="space-y-2">
              <label
                htmlFor="simulator-answer-textarea"
                className="block text-xs font-bold text-slate-700"
              >
                {mode === 'ar'
                  ? 'اكتب إجابتك بالألمانية (أو ملاحظاتك الرئيسية):'
                  : 'Deine Antwort auf Deutsch (zum direkten Vergleich mit der Musterantwort):'}
              </label>
              <textarea
                id="simulator-answer-textarea"
                data-testid="simulator-answer-input"
                rows={4}
                value={simDraft}
                onChange={(e) => setSimDraft(e.target.value)}
                placeholder="z. B. Guten Tag, vielen Dank für die Einladung. Ich bin sehr zuverlässig und motiviert für diese Ausbildung in Deutschland..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none focus:ring-2 focus:ring-[#0B1426]/15"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  data-testid="simulator-evaluate-btn"
                  onClick={() => {
                    setTimerRunning(false);
                    setSimEvaluated(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {mode === 'ar'
                      ? 'قارن إجابتي بالإجابة النموذجية'
                      : 'Antwort auswerten & Musterantwort zeigen'}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {simIndex < simQuestions.length - 1 ? (
                    <button
                      type="button"
                      data-testid="simulator-next-btn"
                      onClick={() => {
                        setSimIndex((i) => i + 1);
                        setSecondsLeft(90);
                        setTimerRunning(true);
                        setSimDraft('');
                        setSimEvaluated(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-bold text-white hover:bg-[#192B4E]"
                    >
                      <span>{mode === 'ar' ? 'السؤال التالي' : 'Nächste Frage'}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startLiveSimulator(interviewSector)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A017] px-4 py-2 text-xs font-extrabold text-[#0B1426] hover:bg-[#FBBF24]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{mode === 'ar' ? 'جولة جديدة (5 أسئلة)' : 'Neue Simulation starten'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Simulator Evaluation & Model Answer Comparison */}
            {simEvaluated && simFeedback && (
              <div
                data-testid="simulator-feedback-panel"
                className="rounded-xl border border-emerald-300 bg-white p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#059669]">
                      {mode === 'ar' ? simFeedback.levelLabel.ar : simFeedback.levelLabel.de}
                    </div>
                    {mode === 'both' && (
                      <div dir="rtl" className="text-xs font-semibold text-slate-600 mt-0.5">
                        {simFeedback.levelLabel.ar}
                      </div>
                    )}
                  </div>
                  <div className="font-mono text-lg font-extrabold text-[#0B1426] tabular-nums">
                    {simFeedback.scorePercent}% · {simFeedback.wordCount}{' '}
                    {mode === 'ar' ? 'كلمة' : 'Wörter'}
                  </div>
                </div>

                {/* Matched vs Missing Keywords */}
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
                    <div className="font-bold text-emerald-900 mb-1">
                      {mode === 'ar' ? 'كلمات مفتاحية استعملتها:' : 'Verwendete Schlüsselwörter:'}
                    </div>
                    <p className="text-emerald-800">
                      {simFeedback.matchedKeywords.length > 0
                        ? simFeedback.matchedKeywords.join(' · ')
                        : mode === 'ar'
                          ? 'لم تُستخدم بعد'
                          : 'Noch keine erkannt'}
                    </p>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                    <div className="font-bold text-amber-900 mb-1">
                      {mode === 'ar' ? 'كلمات يُنصح بإضافتها:' : 'Empfohlene B1/B2-Schlüsselwörter:'}
                    </div>
                    <p className="text-amber-950">
                      {simFeedback.missingKeywords.length > 0
                        ? simFeedback.missingKeywords.join(' · ')
                        : mode === 'ar'
                          ? 'ممتاز! استخدمت كل الكلمات الرئيسية.'
                          : 'Stark! Alle Kernbegriffe eingebaut.'}
                    </p>
                  </div>
                </div>

                {/* Model Answer */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B1426]">
                      Musterantwort (B1/B2)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeakGerman(`sim-ans-${activeSimQuestion.id}`, activeSimQuestion.modelAnswerDe)
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Musterantwort anhören</span>
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">
                    „{activeSimQuestion.modelAnswerDe}“
                  </p>
                  <p dir="rtl" className="text-right text-xs leading-relaxed text-slate-600 pt-1 border-t border-slate-200">
                    {activeSimQuestion.arabicExplanation}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* MODE B: 15 ESSENTIAL INTERVIEW QUESTIONS LIBRARY */
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const arabicOpen = Boolean(openArabicIds[q.id]);
              const isSpeakingQ = speakingQuestionId === `q-${q.id}`;
              const isSpeakingA = speakingQuestionId === `a-${q.id}`;
              return (
                <article
                  key={q.id}
                  data-testid={`interview-question-${q.id}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-4 transition hover:border-slate-300"
                >
                  {/* Question Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1426] font-mono text-xs font-extrabold text-[#FBBF24] tabular-nums">
                        {String(q.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#059669]">
                          {mode === 'ar' ? q.sectorLabel.ar : q.sectorLabel.de}
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B1426]">
                          „{q.questionDe}“
                        </h3>
                        {mode !== 'de' && (
                          <p dir="rtl" className="text-right text-sm font-semibold text-slate-600">
                            {q.questionAr}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* TTS Audio Button */}
                    <button
                      type="button"
                      data-testid={`interview-tts-${q.id}`}
                      onClick={() => handleSpeakGerman(`q-${q.id}`, q.questionDe)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                        isSpeakingQ
                          ? 'border-red-300 bg-red-50 text-[#C81E1E]'
                          : 'border-slate-300 bg-white text-[#0B1426] hover:bg-slate-100'
                      }`}
                    >
                      {isSpeakingQ ? (
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                      )}
                      <span>{isSpeakingQ ? 'Stopp' : 'Vorlesen'}</span>
                    </button>
                  </div>

                  {/* Psychology + Model Answer + Pro Tip */}
                  <div className="grid gap-3 lg:grid-cols-3">
                    {/* Psychology */}
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        {mode === 'ar' ? 'ماذا يختبر صاحب العمل؟' : 'Psychologie · Was wird geprüft?'}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700">
                        <BilingualTextView
                          text={{ de: q.psychologyDe, ar: q.psychologyAr }}
                          mode={mode}
                          deClassName="text-slate-700"
                          arClassName="text-slate-500"
                        />
                      </p>
                    </div>

                    {/* Model Answer (B1/B2) */}
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2 lg:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#059669]">
                          Perfekte Musterantwort (B1/B2)
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSpeakGerman(`a-${q.id}`, q.modelAnswerDe)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669] hover:underline"
                        >
                          {isSpeakingA ? (
                            <Square className="h-3 w-3 text-[#C81E1E]" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{isSpeakingA ? 'Stopp' : 'Antwort anhören'}</span>
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-900 font-medium">
                        „{q.modelAnswerDe}“
                      </p>
                      <div className="border-t border-emerald-200/70 pt-2 text-xs text-slate-700">
                        <span className="font-extrabold text-[#C81E1E]">Pro-Tipp: </span>
                        <BilingualTextView
                          text={{ de: q.proTipDe, ar: q.proTipAr }}
                          mode={mode}
                          deClassName="text-slate-700"
                          arClassName="text-slate-600"
                          gapClassName="mt-0.5"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Arabic Explanation & Vocab Toggle */}
                  <div>
                    <button
                      type="button"
                      data-testid={`interview-arabic-toggle-${q.id}`}
                      aria-expanded={arabicOpen}
                      onClick={() =>
                        setOpenArabicIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-950 transition hover:bg-amber-100"
                    >
                      <Languages className="h-4 w-4 text-[#D4A017]" aria-hidden="true" />
                      <span>Arabische Erklärung &amp; Vokabelhilfe (العربية)</span>
                    </button>

                    {arabicOpen && (
                      <div
                        dir="rtl"
                        data-testid={`interview-arabic-panel-${q.id}`}
                        className="mt-3 rounded-xl border border-amber-200 bg-white p-4 space-y-3 text-right"
                      >
                        <p className="text-sm leading-relaxed text-slate-800 font-medium">
                          {q.arabicExplanation}
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-100 pt-3">
                          {q.vocabHelp.map((v, i) => (
                            <div
                              key={i}
                              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                            >
                              <div dir="ltr" className="text-left text-xs font-extrabold text-[#0B1426]">
                                {v.de}
                              </div>
                              <div className="text-xs font-semibold text-[#059669] mt-0.5">
                                {v.ar}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pre-Interview Video Checklist (5 items) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
          <h3 className="font-display text-sm sm:text-base font-extrabold text-[#0B1426]">
            <BilingualTextView
              text={{
                de: 'Video-Interview Checkliste (15 Minuten vor Zoom / Teams prüfen)',
                ar: 'قائمة فحص سريعة قبل مقابلة الفيديو بـ 15 دقيقة (Zoom / Teams)',
              }}
              mode={mode}
              deClassName="text-[#0B1426]"
              arClassName="text-xs sm:text-sm font-bold text-slate-600"
            />
          </h3>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_INTERVIEW_CHECKLIST.map((item) => {
              const done = videoChecked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={done}
                  onClick={() => toggleVideoCheck(item.id)}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 text-left transition ${
                    done
                      ? 'border-emerald-300 bg-emerald-50/80'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  )}
                  <div className="min-w-0 flex-1 text-xs">
                    <div className="font-bold text-[#0B1426]">
                      <BilingualTextView
                        text={item.label}
                        mode={mode}
                        deClassName="text-[#0B1426]"
                        arClassName="text-slate-600 font-semibold"
                        gapClassName="mt-0.5"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  ArrowLeft,
  Award,
  Briefcase,
  Building2,
  Compass,
  FileCheck2,
  FilePenLine,
  FileText,
  GraduationCap,
  HeartHandshake,
  Home,
  LayoutDashboard,
  Menu,
  Newspaper,
  Settings2,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useContact } from '../../context/ContactContext';
import { AUSBILDUNG_OCCUPATIONS } from '../../data/deutschland/ausbildungData';
import { CURATED_JOB_LISTINGS, UNIVERSITY_PROGRAMS } from '../../data/deutschland/arbeitAndStudiumData';
import {
  CURATED_OFFICIAL_NEWS,
  DEFAULT_CONSULTATION_SERVICES,
} from '../../data/deutschland/visumAndLifeData';
import type { UserProfile } from '../../types/account';
import type { UiLanguage } from '../../types/exam';
import type { HubDisplayMode } from '../../data/deutschland/karriereHubData';
import type {
  AusbildungOccupation,
  ConsultationService,
  DeutschlandCmsItem,
  DeutschlandLang,
  DeutschlandNewsArticle,
  DeutschlandSectionId,
  DeutschlandUserState,
  JobListing,
  NewsCategory,
  SavedApplicationDocument,
  ServiceInquiryRecord,
  UniversityProgram,
} from '../../types/deutschlandCenter';
import { buildWhatsAppHref } from '../../utils/contactConfig';
import {
  fetchDeutschlandCmsItems,
  fetchLiveGermanNews,
  fetchOwnServiceInquiries,
  loadDeutschlandWorkspaceFromCloud,
  loadLocalDeutschlandState,
  saveDeutschlandWorkspaceToCloud,
  saveLocalDeutschlandState,
} from '../../utils/deutschlandStorage';
import { emitLiveActivity } from '../../utils/liveMonitoringClient';
import { BrandLogo } from '../BrandLogo';
import { AusbildungAndArbeitView } from './AusbildungAndArbeitView';
import { BewerbungsZentrumView } from './BewerbungsZentrumView';
import { DeutschlandAssistantView } from './DeutschlandAssistantView';
import { DeutschlandNewsView } from './DeutschlandNewsView';
import { DeutschlandKarriereHub } from './hub/DeutschlandKarriereHub';
import { LebenUndBehoerdenView } from './LebenUndBehoerdenView';
import { ServiceAndDashboardView } from './ServiceAndDashboardView';
import { StudiumView } from './StudiumView';
import { VisumAndAnerkennungView } from './VisumAndAnerkennungView';

interface DeutschlandCenterScreenProps {
  initialSection?: DeutschlandSectionId;
  initialLang?: UiLanguage;
  onChangeLang?: (lang: UiLanguage) => void;
  currentUser: UserProfile | null;
  isAdmin: boolean;
  onBackHome: () => void;
  onOpenAdminPanel?: () => void;
  onOpenCareerStudio?: (tool?: 'home' | 'cv' | 'cover-letter') => void;
}

const NAV_ITEMS: {
  id: DeutschlandSectionId;
  labelDe: string;
  labelAr: string;
  icon: typeof Newspaper;
}[] = [
  {
    id: 'karriere-hub',
    labelDe: 'Ausbildung, Studium & Karriere (6 Tabs)',
    labelAr: 'التكوين والدراسة والعمل (6 أقسام)',
    icon: Compass,
  },
  { id: 'news', labelDe: 'Deutschland-Nachrichten', labelAr: 'أخبار ألمانيا', icon: Newspaper },
  { id: 'ausbildung', labelDe: 'Ausbildung in Deutschland', labelAr: 'التكوين المهني', icon: Wrench },
  { id: 'arbeit', labelDe: 'Arbeiten in Deutschland', labelAr: 'العمل في ألمانيا', icon: Briefcase },
  { id: 'studium', labelDe: 'Studieren in Deutschland', labelAr: 'الدراسة الجامعية', icon: GraduationCap },
  { id: 'visum', labelDe: 'Visum und Einreise', labelAr: 'التأشيرة والدخول', icon: FileCheck2 },
  { id: 'bewerbung', labelDe: 'Bewerbung & Lebenslauf', labelAr: 'السيرة الذاتية والتقديم', icon: FileText },
  { id: 'motivation', labelDe: 'Motivationsschreiben', labelAr: 'رسالة الدوافع', icon: FilePenLine },
  { id: 'anerkennung', labelDe: 'Anerkennung Abschlüsse', labelAr: 'معادلة الشهادات', icon: Award },
  { id: 'chancenkarte', labelDe: 'Chancenkarte & Punkte', labelAr: 'بطاقة الفرص', icon: Compass },
  { id: 'leben', labelDe: 'Leben in Deutschland', labelAr: 'الحياة في ألمانيا', icon: Home },
  { id: 'behoerden', labelDe: 'Behörden & Institutionen', labelAr: 'الإدارات الرسمية', icon: Building2 },
  { id: 'assistent', labelDe: 'KI-Deutschland-Assistent', labelAr: 'المساعد الذكي', icon: Sparkles },
  { id: 'service', labelDe: 'Service von Prof. Khalid', labelAr: 'خدمات الأستاذ خالد', icon: HeartHandshake },
  { id: 'dashboard', labelDe: 'Mein Dashboard', labelAr: 'لوحتي الشخصية', icon: LayoutDashboard },
];

export function DeutschlandCenterScreen({
  initialSection = 'karriere-hub',
  initialLang = 'de',
  onChangeLang,
  currentUser,
  isAdmin,
  onBackHome,
  onOpenAdminPanel,
  onOpenCareerStudio,
}: DeutschlandCenterScreenProps) {
  const { contact } = useContact();
  const [section, setSection] = useState<DeutschlandSectionId>(initialSection);
  const [displayMode, setDisplayMode] = useState<HubDisplayMode>(() =>
    initialLang === 'ar' ? 'ar' : 'both'
  );
  const lang: DeutschlandLang = displayMode === 'ar' ? 'ar' : 'de';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prefillTarget, setPrefillTarget] = useState<string>('');

  useEffect(() => {
    setDisplayMode((prev) => {
      if (initialLang === 'ar' && prev === 'de') return 'ar';
      if (initialLang === 'de' && prev === 'ar') return 'both';
      return prev;
    });
  }, [initialLang]);

  const handleChangeDisplayMode = (nextMode: HubDisplayMode) => {
    setDisplayMode(nextMode);
    if (onChangeLang) {
      if (nextMode === 'ar') onChangeLang('ar');
      else onChangeLang('de');
    }
  };

  // Dynamic data: Live news + Admin CMS items + User workspace + Inquiries
  const [newsArticles, setNewsArticles] = useState<DeutschlandNewsArticle[]>(CURATED_OFFICIAL_NEWS);
  const [newsLoading, setNewsLoading] = useState(false);
  const [liveNewsCount, setLiveNewsCount] = useState(0);
  const [newsFetchedAt, setNewsFetchedAt] = useState<string | null>(null);
  const [cmsItems, setCmsItems] = useState<DeutschlandCmsItem[]>([]);
  const [userState, setUserState] = useState<DeutschlandUserState>(() =>
    loadLocalDeutschlandState()
  );
  const [inquiries, setInquiries] = useState<ServiceInquiryRecord[]>([]);

  useEffect(() => {
    const activityMap: Record<DeutschlandSectionId, { activity: string; sectionLabel: string }> = {
      'karriere-hub': {
        activity: 'Erkundet das Deutschland-Zentrum (Ausbildung, Studium & Karriere)',
        sectionLabel: 'Ausbildung, Studium & Karriere',
      },
      news: { activity: 'Liest gerade einen Deutschland-Artikel', sectionLabel: 'Deutschland-Nachrichten' },
      ausbildung: { activity: 'Sucht nach einer Ausbildung', sectionLabel: 'Ausbildung in Deutschland' },
      arbeit: { activity: 'Informiert sich über Arbeit in Deutschland', sectionLabel: 'Arbeiten in Deutschland' },
      studium: { activity: 'Informiert sich über Studium in Deutschland', sectionLabel: 'Studieren in Deutschland' },
      visum: { activity: 'Öffnet Informationen zum Visum', sectionLabel: 'Visum und Einreise' },
      bewerbung: { activity: 'Arbeitet an einem Lebenslauf', sectionLabel: 'Bewerbung & Lebenslauf' },
      motivation: { activity: 'Schreibt ein Motivationsschreiben', sectionLabel: 'Motivationsschreiben' },
      anerkennung: { activity: 'Prüft Anerkennung ausländischer Abschlüsse', sectionLabel: 'Anerkennung Abschlüsse' },
      chancenkarte: { activity: 'Berechnet Punkte für die Chancenkarte', sectionLabel: 'Chancenkarte & Punkte' },
      leben: { activity: 'Liest Ratgeber zum Leben in Deutschland', sectionLabel: 'Leben in Deutschland' },
      behoerden: { activity: 'Informiert sich über deutsche Behörden', sectionLabel: 'Behörden & Institutionen' },
      assistent: { activity: 'Verwendet den KI-Assistenten', sectionLabel: 'Persönlicher Deutschland-Assistent' },
      service: { activity: 'Öffnet Beratungsservice von Prof. Khalid', sectionLabel: 'Service von Prof. Khalid' },
      dashboard: { activity: 'Öffnet persönliches Deutschland-Dashboard', sectionLabel: 'Mein Dashboard' },
    };
    const meta = activityMap[section];
    if (!meta) return;
    emitLiveActivity({
      kind: 'activity',
      page: `Deutschland-Zentrum · ${meta.sectionLabel}`,
      area: section === 'assistent' ? 'KI-Assistent' : 'Deutschland-Zentrum',
      activity: meta.activity,
      deutschlandSection: meta.sectionLabel,
    });
  }, [section]);

  const loadNews = async (forceRefresh = false) => {
    setNewsLoading(true);
    try {
      const res = await fetchLiveGermanNews(forceRefresh);
      if (res.articles.length > 0) {
        setNewsArticles(res.articles);
        setLiveNewsCount(res.liveCount);
        setNewsFetchedAt(res.fetchedAt);
      }
    } catch {
      // Keep verified curated official news if network unavailable
    } finally {
      setNewsLoading(false);
    }
  };

  useEffect(() => {
    void loadNews(false);
    void fetchDeutschlandCmsItems(false).then(setCmsItems);
    void fetchOwnServiceInquiries().then(setInquiries);
    void loadDeutschlandWorkspaceFromCloud().then((cloud) => {
      if (cloud) {
        setUserState(cloud);
        saveLocalDeutschlandState(cloud);
      }
    });
  }, [currentUser?.id]);

  const updateUserState = (patch: Partial<DeutschlandUserState>) => {
    setUserState((prev) => {
      const next: DeutschlandUserState = {
        ...prev,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      saveLocalDeutschlandState(next);
      void saveDeutschlandWorkspaceToCloud(next);
      return next;
    });
  };

  const toggleIdInList = (
    key:
      | 'checkedVisaDocs'
      | 'checkedArrivalSteps'
      | 'savedAusbildungIds'
      | 'savedJobIds'
      | 'savedStudyIds'
      | 'savedNewsIds',
    id: string
  ) => {
    const existing = userState[key];
    const next = existing.includes(id)
      ? existing.filter((x) => x !== id)
      : [...existing, id];
    updateUserState({ [key]: next });
  };

  // Merge Admin CMS custom items cleanly into each view
  const mergedNews = useMemo<DeutschlandNewsArticle[]>(() => {
    const adminNews: DeutschlandNewsArticle[] = cmsItems
      .filter((c) => c.kind === 'news' && c.published)
      .map((c) => ({
        id: `cms-${c.id}`,
        title: c.title,
        summaryDe: c.summaryDe,
        summaryAr: c.summaryAr,
        category: (c.category as NewsCategory) || 'Aktuelles Deutschland',
        sourceName: c.sourceName || 'GoGermany Redaktion (Prof. Khalid)',
        sourceUrl: c.sourceUrl || 'https://www.make-it-in-germany.com/de/',
        publishedAt: c.updatedAt || c.createdAt || new Date().toISOString(),
        isAdminCustom: true,
        published: true,
      }));
    return [...adminNews, ...newsArticles];
  }, [cmsItems, newsArticles]);

  const mergedAusbildung = useMemo<AusbildungOccupation[]>(() => {
    const custom: AusbildungOccupation[] = cmsItems
      .filter((c) => c.kind === 'ausbildung' && c.published)
      .map((c) => ({
        id: `cms-${c.id}`,
        title: c.title,
        titleAr: c.titleAr || c.title,
        branch: (c.category as AusbildungOccupation['branch']) || 'IT & Technik',
        trainingType: 'Dual',
        duration: c.priceOrMeta || '3 Jahre',
        descriptionDe: c.summaryDe,
        descriptionAr: c.summaryAr || c.summaryDe,
        requirementsDe: 'Siehe offizielle Stellenbeschreibung und Betriebsanforderungen.',
        schoolDegree: 'Schulabschluss je nach Ausbildungsbetrieb',
        germanLevel: 'Mindestens B1 / B2',
        salaryInfoDe: 'Tarif- und betriebsabhängig.',
        tasksDe: [c.summaryDe],
        prospectsDe: 'Gute Perspektiven in Deutschland.',
        applicationPeriod: 'Ganzjährig',
        startMonths: ['August', 'September'],
        topCities: ['Bundesweit'],
        bundeslaender: ['Bundesweit'],
        officialSources: c.sourceUrl
          ? [{ label: c.sourceName || 'Offizielle Quelle', url: c.sourceUrl }]
          : [],
        lastVerified: (c.updatedAt || new Date().toISOString()).slice(0, 10),
        isAdminCustom: true,
      }));
    return [...custom, ...AUSBILDUNG_OCCUPATIONS];
  }, [cmsItems]);

  const mergedJobs = useMemo<JobListing[]>(() => {
    const custom: JobListing[] = cmsItems
      .filter((c) => c.kind === 'job' && c.published)
      .map((c) => ({
        id: `cms-${c.id}`,
        title: c.title,
        companyOrPortal: c.sourceName || 'GoGermany Empfehlung',
        sourceName: c.sourceName || 'GoGermany',
        sourceUrl: c.sourceUrl || 'https://www.arbeitsagentur.de/jobsuche/',
        applyUrl: c.sourceUrl || 'https://www.arbeitsagentur.de/jobsuche/',
        publishedDate: (c.updatedAt || new Date().toISOString()).slice(0, 10),
        city: 'Bundesweit',
        bundesland: 'Bundesweit',
        sector: c.category || 'Fachkräfte',
        employmentType: 'Vollzeit',
        experienceLevel: 'Fachkraft',
        qualification: 'Fachkraft / Anerkennung',
        salaryBandDe: c.priceOrMeta || 'Nach Vereinbarung / Tarif',
        germanLevel: 'B1–B2',
        summaryDe: c.summaryDe,
        summaryAr: c.summaryAr || c.summaryDe,
        isAdminCustom: true,
      }));
    return [...custom, ...CURATED_JOB_LISTINGS];
  }, [cmsItems]);

  const mergedStudies = useMemo<UniversityProgram[]>(() => {
    const custom: UniversityProgram[] = cmsItems
      .filter((c) => c.kind === 'studium' && c.published)
      .map((c) => ({
        id: `cms-${c.id}`,
        university: c.sourceName || 'Deutsche Hochschule',
        institutionType: 'Universität',
        programName: c.title,
        field: c.category || 'Allgemein',
        degree: 'Bachelor',
        bundesland: 'Bundesweit',
        city: 'Deutschland',
        language: 'Deutsch',
        germanRequirement: 'Gemäß Hochschulordnung',
        tuitionInfoDe: c.priceOrMeta || 'Semesterbeitrag gemäß Hochschule',
        applicationDeadlinesDe: 'Aktuelle Fristen direkt auf der Hochschulseite prüfen',
        hzbNotesDe: 'Anerkannte HZB gemäß anabin',
        officialUrl: c.sourceUrl || 'https://www.hochschulkompass.de/',
        portalUrl: 'https://www.hochschulkompass.de/',
        summaryDe: c.summaryDe,
        summaryAr: c.summaryAr || c.summaryDe,
        lastVerified: (c.updatedAt || new Date().toISOString()).slice(0, 10),
        isAdminCustom: true,
      }));
    return [...custom, ...UNIVERSITY_PROGRAMS];
  }, [cmsItems]);

  const mergedServices = useMemo<ConsultationService[]>(() => {
    const custom: ConsultationService[] = cmsItems
      .filter((c) => c.kind === 'service' && c.published)
      .map((c) => ({
        id: `cms-${c.id}`,
        titleDe: c.title,
        titleAr: c.titleAr || c.title,
        descriptionDe: c.summaryDe,
        descriptionAr: c.summaryAr || c.summaryDe,
        scopeDe: [c.summaryDe],
        priceLabel: c.priceOrMeta || 'Auf Anfrage',
        durationLabel: c.category || 'Individuell',
        published: true,
        isAdminCustom: true,
      }));
    return [...custom, ...DEFAULT_CONSULTATION_SERVICES];
  }, [cmsItems]);

  const handleSaveDocument = (docItem: SavedApplicationDocument) => {
    updateUserState({
      savedDocuments: [docItem, ...userState.savedDocuments].slice(0, 25),
    });
  };

  const handleDeleteDocument = (id: string) => {
    updateUserState({
      savedDocuments: userState.savedDocuments.filter((d) => d.id !== id),
    });
  };

  const baseWa = buildWhatsAppHref(contact.whatsapp) || 'https://wa.me/212607949632';
  const whatsappHref = `${baseWa}?text=${encodeURIComponent(
    'Hallo Prof. Khalid, ich interessiere mich für eine Beratung über das GoGermany Deutschland-Zentrum.'
  )}`;

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F8FAFC] text-slate-900"
    >
      {/* Top GoGermany Midnight Navy Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Zurück zu GoGermany Start"
              data-testid="dz-back-home-btn"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">GoGermany Start</span>
            </button>

            <div className="flex min-w-0 items-center gap-2.5">
              <div className="hidden md:block shrink-0">
                <BrandLogo variant="dark" size="sm" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-bold tracking-tight sm:text-base">
                  DEUTSCHLAND-ZENTRUM
                </h1>
                <p className="hidden truncate text-[11px] text-slate-300 sm:block">
                  GoGermany – Dein Weg nach Deutschland · Leitung: Prof. Khalid
                </p>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Bilingual Language Switcher: Deutsch & Arabisch ONLY (Zero French) */}
            <div
              className="inline-flex rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs"
              role="group"
              aria-label="Sprache wählen (Deutsch / Arabisch)"
              data-testid="dz-header-lang-switcher"
            >
              {(
                [
                  { code: 'both', label: 'both' },
                  { code: 'de', label: 'DE' },
                  { code: 'ar', label: 'العربية' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  data-testid={`dz-lang-${item.code}`}
                  onClick={() => handleChangeDisplayMode(item.code)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 font-semibold transition ${
                    displayMode === item.code
                      ? 'bg-[#D4A017] text-[#0B1426]'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {item.code === 'both' ? (
                    <>
                      <span dir="ltr">DE</span>
                      <span aria-hidden="true">+</span>
                      <span dir="rtl">عربي</span>
                    </>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </button>
              ))}
            </div>

            {isAdmin && onOpenAdminPanel && (
              <button
                type="button"
                onClick={onOpenAdminPanel}
                className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4A017]/50 bg-[#D4A017]/15 px-3 py-1.5 text-xs font-semibold text-[#FBBF24] hover:bg-[#D4A017]/25 md:inline-flex"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Admin CMS
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menü umschalten"
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-white lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Horizontal Section Bar */}
        <nav
          aria-label="Deutschland-Zentrum Schnellnavigation"
          className="flex gap-1.5 overflow-x-auto border-t border-white/10 bg-[#111E36] px-4 py-2 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`dz-mobile-nav-${item.id}`}
                onClick={() => {
                  setSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#D4A017] text-[#0B1426]'
                    : 'bg-white/5 text-slate-200 hover:bg-white/15'
                }`}
              >
                {lang === 'ar' ? item.labelAr : item.labelDe}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Mobile Full Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white p-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                    active
                      ? 'border-[#111E36] bg-[#111E36] text-white'
                      : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{lang === 'ar' ? item.labelAr : item.labelDe}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Layout: Full-Width 6-Tab Hub OR Desktop Left Sidebar + Legacy Extended Sections */}
      {section === 'karriere-hub' ? (
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
          <DeutschlandKarriereHub
            displayMode={displayMode}
            onChangeDisplayMode={handleChangeDisplayMode}
            onOpenLegacySection={(sec) => setSection(sec)}
            onOpenCareerStudio={onOpenCareerStudio}
          />
        </main>
      ) : (
      <div className="mx-auto grid max-w-[1400px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Deutschland-Zentrum Bereiche"
            className="sticky top-20 rounded-xl border border-slate-200 bg-white p-3"
          >
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {lang === 'ar' ? 'أقسام مركز ألمانيا (15)' : 'Alle 15 Bereiche'}
            </p>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      data-testid={`dz-nav-${item.id}`}
                      onClick={() => setSection(item.id)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                        active
                          ? 'bg-[#111E36] text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#111E36]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#FBBF24]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {lang === 'ar' ? item.labelAr : item.labelDe}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0 lg:col-span-9">
          {section === 'news' && (
            <DeutschlandNewsView
              lang={lang}
              articles={mergedNews}
              loading={newsLoading}
              liveCount={liveNewsCount}
              fetchedAt={newsFetchedAt}
              savedNewsIds={userState.savedNewsIds}
              onToggleSaveNews={(id) => toggleIdInList('savedNewsIds', id)}
              onRefresh={() => void loadNews(true)}
            />
          )}

          {(section === 'ausbildung' || section === 'arbeit') && (
            <AusbildungAndArbeitView
              mode={section}
              lang={lang}
              occupations={mergedAusbildung}
              jobs={mergedJobs}
              savedAusbildungIds={userState.savedAusbildungIds}
              savedJobIds={userState.savedJobIds}
              onToggleSaveAusbildung={(id) => toggleIdInList('savedAusbildungIds', id)}
              onToggleSaveJob={(id) => toggleIdInList('savedJobIds', id)}
              onJumpToBewerbung={(target) => {
                setPrefillTarget(target);
                setSection('bewerbung');
              }}
            />
          )}

          {section === 'studium' && (
            <StudiumView
              lang={lang}
              programs={mergedStudies}
              savedStudyIds={userState.savedStudyIds}
              onToggleSaveStudy={(id) => toggleIdInList('savedStudyIds', id)}
              onJumpToMotivation={(target) => {
                setPrefillTarget(target);
                setSection('motivation');
              }}
            />
          )}

          {(section === 'visum' || section === 'anerkennung' || section === 'chancenkarte') && (
            <VisumAndAnerkennungView
              mode={section}
              lang={lang}
              checkedVisaDocs={userState.checkedVisaDocs}
              onToggleVisaDoc={(id) => toggleIdInList('checkedVisaDocs', id)}
              onJumpToMotivation={(purpose) => {
                setPrefillTarget(purpose);
                setSection('motivation');
              }}
            />
          )}

          {(section === 'bewerbung' || section === 'motivation') && (
            <BewerbungsZentrumView
              mode={section}
              lang={lang}
              prefillTarget={prefillTarget}
              defaultName={currentUser?.fullName || ''}
              defaultEmail={currentUser?.email || ''}
              defaultGermanLevel={userState.germanLevel}
              savedDocuments={userState.savedDocuments}
              onSaveDocument={handleSaveDocument}
              onDeleteDocument={handleDeleteDocument}
            />
          )}

          {(section === 'leben' || section === 'behoerden') && (
            <LebenUndBehoerdenView
              mode={section}
              lang={lang}
              checkedArrivalSteps={userState.checkedArrivalSteps}
              onToggleArrivalStep={(id) => toggleIdInList('checkedArrivalSteps', id)}
            />
          )}

          {section === 'assistent' && (
            <DeutschlandAssistantView lang={lang} userState={userState} />
          )}

          {(section === 'service' || section === 'dashboard') && (
            <ServiceAndDashboardView
              mode={section}
              lang={lang}
              services={mergedServices}
              userState={userState}
              inquiries={inquiries}
              defaultName={currentUser?.fullName || ''}
              defaultEmail={currentUser?.email || ''}
              whatsappHref={whatsappHref}
              onUpdateUserState={updateUserState}
              onInquiryCreated={(rec) => setInquiries((prev) => [rec, ...prev])}
              onNavigateSection={(sec) => setSection(sec)}
            />
          )}
        </main>
      </div>
      )}
    </div>
  );
}

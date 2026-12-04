import {
  ArrowLeft,
  Building2,
  Compass,
  FileText,
  MessageCircle,
  Sparkles,
  Star,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_EXCLUSIVE_OFFERS } from '../../data/ausbildungMarokkoData';
import type {
  AusbildungSector,
  ExclusiveOfferItem,
  GermanLevelOption,
  SavedFavoriteItem,
  SchoolDegreeOption,
  TrackerStatus,
} from '../../types/ausbildungMarokko';
import type { CareerPresetId } from '../../types/careerStudio';
import {
  buildWhatsAppShareUrl,
  evaluateChancenCheck,
  sortExclusiveOffers,
  toggleFavoriteItem,
  updateFavoriteStatus,
} from '../../utils/ausbildungMarokkoLogic';
import {
  listExclusiveOffers,
  loadSavedFavorites,
  persistExclusiveOffer,
  removeExclusiveOffer,
  saveSavedFavorites,
} from '../../utils/ausbildungMarokkoStorage';
import { ChancenCheckHero } from './ChancenCheckHero';
import { ExclusiveBoardPillar } from './ExclusiveBoardPillar';
import { LiveSearchPillar } from './LiveSearchPillar';
import { MerklistePanel } from './MerklistePanel';
import { TopEmployersPillar } from './TopEmployersPillar';

type PillarTabId = 'employers' | 'live-search' | 'exclusive' | 'merkliste';

interface AusbildungMarokkoScreenProps {
  isAdmin: boolean;
  onBackHome: () => void;
  onOpenCareerStudioWithPrefill: (params: {
    profession: string;
    employer?: string;
    presetId: CareerPresetId;
  }) => void;
}

export function AusbildungMarokkoScreen({
  isAdmin,
  onBackHome,
  onOpenCareerStudioWithPrefill,
}: AusbildungMarokkoScreenProps) {
  const [germanLevel, setGermanLevel] = useState<GermanLevelOption>('B1');
  const [schoolDegree, setSchoolDegree] = useState<SchoolDegreeOption>('bac');
  const [sector, setSector] = useState<AusbildungSector>('all');
  const [activeTab, setActiveTab] = useState<PillarTabId>('employers');

  const [favorites, setFavorites] = useState<SavedFavoriteItem[]>(() =>
    loadSavedFavorites()
  );
  const [exclusiveOffers, setExclusiveOffers] = useState<ExclusiveOfferItem[]>(() =>
    sortExclusiveOffers(DEFAULT_EXCLUSIVE_OFFERS)
  );
  const [exclusiveLoading, setExclusiveLoading] = useState(true);

  useEffect(() => {
    saveSavedFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    let active = true;
    setExclusiveLoading(true);
    void listExclusiveOffers(isAdmin).then((loaded) => {
      if (active) {
        setExclusiveOffers(loaded);
        setExclusiveLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const evaluation = useMemo(
    () => evaluateChancenCheck(germanLevel, schoolDegree, sector),
    [germanLevel, schoolDegree, sector]
  );

  const favoriteKeys = useMemo(
    () => new Set(favorites.map((item) => item.key)),
    [favorites]
  );

  const handleToggleFavorite = (
    candidate: Omit<SavedFavoriteItem, 'status' | 'savedAtIso'>
  ) => {
    setFavorites((prev) => toggleFavoriteItem(prev, candidate));
  };

  const handleUpdateTrackerStatus = (key: string, nextStatus: TrackerStatus) => {
    setFavorites((prev) => updateFavoriteStatus(prev, key, nextStatus));
  };

  const handleRemoveFavorite = (key: string) => {
    setFavorites((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSaveExclusiveOffer = async (
    offer: ExclusiveOfferItem,
    isNew: boolean
  ) => {
    const result = await persistExclusiveOffer(offer, isNew);
    setExclusiveOffers((prev) =>
      sortExclusiveOffers([
        result.offer,
        ...prev.filter((item) => item.id !== result.offer.id),
      ])
    );
  };

  const handleDeleteExclusiveOffer = async (offerId: string) => {
    await removeExclusiveOffer(offerId);
    setExclusiveOffers((prev) => prev.filter((item) => item.id !== offerId));
  };

  const topShareUrl = buildWhatsAppShareUrl({
    title: 'Ausbildungsplätze für Marokkaner in Deutschland (Direkt & Aktuell)',
    subtitle: '3-Sekunden-Chancen-Check, 31 Top-Arbeitgeber, 5 Live-Suchportale & Bewerbungs-Studio',
  });

  return (
    <div
      data-testid="ausbildung-marokko-screen"
      className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col pb-10"
    >
      {/* Original Midnight-Navy Subpage Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1426] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/15 px-3 py-2 text-xs font-bold text-white transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Startseite</span>
            </button>
            <div className="hidden sm:block shrink-0">
              <BrandLogo variant="dark" size="sm" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-white truncate">
                Ausbildungsplätze für Marokkaner
              </h1>
              <p className="text-[11px] text-slate-300 truncate hidden md:block">
                Direkt &amp; Aktuell · Chancen-Check, 31 Top-Arbeitgeber &amp; Live-Suche
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('merkliste');
                const el = document.getElementById('stellenwelt-tabs-anchor');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              data-testid="header-merkliste-btn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/15 hover:bg-[#FBBF24]/25 px-3 py-2 text-xs font-extrabold text-[#FBBF24] transition-colors cursor-pointer"
            >
              <Star className="h-3.5 w-3.5 fill-[#FBBF24]" aria-hidden="true" />
              <span>Merkliste ({favorites.length})</span>
            </button>
            <a
              href={topShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp teilen"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-3 py-2 text-xs font-bold text-white transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Teilen</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-3 sm:px-6 py-5 sm:py-6 space-y-8">
        {/* 1. Hero + 3-Sekunden-Chancen-Check */}
        <ChancenCheckHero
          germanLevel={germanLevel}
          schoolDegree={schoolDegree}
          sector={sector}
          evaluation={evaluation}
          favoriteKeys={favoriteKeys}
          onChangeGermanLevel={setGermanLevel}
          onChangeSchoolDegree={setSchoolDegree}
          onChangeSector={setSector}
          onToggleFavorite={handleToggleFavorite}
          onLaunchStudio={onOpenCareerStudioWithPrefill}
        />

        {/* 2. Die unversiegbare 3-Säulen-Stellenwelt + Persönliche Merkliste */}
        <div id="stellenwelt-tabs-anchor" className="space-y-5 scroll-mt-20">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
              Dauerhaft aktuell · 3-Säulen-Stellenwelt &amp; Tracker
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1B33]">
              Direkt bewerben, live suchen &amp; Favoriten verwalten
            </h2>
          </div>

          {/* Clean Tab Switcher */}
          <div
            role="tablist"
            aria-label="Stellenwelt Bereiche"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'employers'}
              data-testid="tab-pillar-employers"
              onClick={() => setActiveTab('employers')}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTab === 'employers'
                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#0F1B33]/40'
              }`}
            >
              <Building2
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'employers' ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                }`}
                aria-hidden="true"
              />
              <span>Säule A · Top-Arbeitgeber</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'live-search'}
              data-testid="tab-pillar-live-search"
              onClick={() => setActiveTab('live-search')}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTab === 'live-search'
                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#0F1B33]/40'
              }`}
            >
              <Compass
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'live-search' ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                }`}
                aria-hidden="true"
              />
              <span>Säule B · Live-Suche (5 Portale)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'exclusive'}
              data-testid="tab-pillar-exclusive"
              onClick={() => setActiveTab('exclusive')}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTab === 'exclusive'
                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#0F1B33]/40'
              }`}
            >
              <Sparkles
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'exclusive' ? 'text-[#FBBF24]' : 'text-[#C81E1E]'
                }`}
                aria-hidden="true"
              />
              <span>Säule C · Exklusiv-Board ({exclusiveOffers.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'merkliste'}
              data-testid="tab-pillar-merkliste"
              onClick={() => setActiveTab('merkliste')}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTab === 'merkliste'
                  ? 'border-[#0F1B33] bg-[#0F1B33] text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#0F1B33]/40'
              }`}
            >
              <Star
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'merkliste'
                    ? 'fill-[#FBBF24] text-[#FBBF24]'
                    : 'text-[#D97706]'
                }`}
                aria-hidden="true"
              />
              <span>Meine Merkliste ({favorites.length})</span>
            </button>
          </div>

          {/* Active Tab Content */}
          {activeTab === 'employers' && (
            <TopEmployersPillar
              favoriteKeys={favoriteKeys}
              onToggleFavorite={handleToggleFavorite}
              onLaunchStudio={onOpenCareerStudioWithPrefill}
            />
          )}

          {activeTab === 'live-search' && (
            <LiveSearchPillar onLaunchStudio={onOpenCareerStudioWithPrefill} />
          )}

          {activeTab === 'exclusive' && (
            <ExclusiveBoardPillar
              offers={exclusiveOffers}
              isAdmin={isAdmin}
              isLoading={exclusiveLoading}
              favoriteKeys={favoriteKeys}
              onToggleFavorite={handleToggleFavorite}
              onSaveOffer={handleSaveExclusiveOffer}
              onDeleteOffer={handleDeleteExclusiveOffer}
              onLaunchStudio={onOpenCareerStudioWithPrefill}
            />
          )}

          {activeTab === 'merkliste' && (
            <MerklistePanel
              favorites={favorites}
              onUpdateStatus={handleUpdateTrackerStatus}
              onRemoveFavorite={handleRemoveFavorite}
              onLaunchStudio={onOpenCareerStudioWithPrefill}
              onJumpToEmployers={() => setActiveTab('employers')}
            />
          )}
        </div>

        {/* Bottom Direct Bridge to GoGermany Bewerbungs-Studio */}
        <section className="rounded-2xl bg-[#0F1B33] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-lg">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">
              Nächster Schritt zur Zusage in Deutschland
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Professionelle deutsche Bewerbungsmappe nach DIN 5008 erstellen
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Erstelle im GoGermany Bewerbungs-Studio direkt deinen deutschen Lebenslauf &amp; dein Motivationsschreiben – fertig zum Absenden als PDF.
            </p>
            <p dir="rtl" lang="ar" className="text-xs sm:text-sm text-amber-200 font-semibold">
              جهّز سيرتك الذاتية الألمانية ورسالة التحفيز وفق معيار DIN 5008 مباشرة داخل ستوديو التقديم.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              data-testid="bottom-launch-studio-btn"
              onClick={() =>
                onOpenCareerStudioWithPrefill({
                  profession:
                    evaluation.matchingProfessions[0]?.titleDe ||
                    'Pflegefachmann / Pflegefachfrau',
                  presetId: evaluation.matchingProfessions[0]?.studioPresetId || 'pflege',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#FBBF24] hover:bg-amber-300 px-5 py-3 text-sm font-extrabold text-[#0F1B33] transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Jetzt Anschreiben &amp; Lebenslauf erstellen</span>
            </button>
            <a
              href={topShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-3 text-sm font-bold text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Freunden auf WhatsApp senden</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

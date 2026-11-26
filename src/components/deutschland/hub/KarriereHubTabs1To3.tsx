import {
  AlertTriangle,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  GraduationCap,
  Handshake,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BERUF_CARDS,
  BERUF_SECTORS,
  BILATERAL_MOROCCO_PROGRAMS,
  DIRECT_EMPLOYERS,
  DIRECT_EMPLOYER_SECTORS,
  MOROCCO_GOLDEN_TIPS,
  STUDY_CHECKLIST_ITEMS,
  STUDY_ROADMAP_STEPS,
  UNIVERSITY_TYPES,
  type BerufSectorId,
  type BilingualText,
  type DirectEmployerSectorId,
  type HubDisplayMode,
} from '../../../data/deutschland/karriereHubData';

export function BilingualTextView({
  text,
  mode,
  deClassName = 'text-slate-900',
  arClassName = 'text-slate-600',
  gapClassName = 'mt-1',
}: {
  text: BilingualText;
  mode: HubDisplayMode;
  deClassName?: string;
  arClassName?: string;
  gapClassName?: string;
}) {
  if (mode === 'de') {
    return <span className={deClassName}>{text.de}</span>;
  }
  if (mode === 'ar') {
    return (
      <span dir="rtl" className={`block text-right ${deClassName}`}>
        {text.ar}
      </span>
    );
  }
  return (
    <span className="block">
      <span className={`block ${deClassName}`}>{text.de}</span>
      <span dir="rtl" className={`block text-right ${gapClassName} ${arClassName}`}>
        {text.ar}
      </span>
    </span>
  );
}

/* ============================================================================
 * TAB 1: BERUFE & AUSBILDUNG
 * ========================================================================== */

export function BerufeAusbildungTab({ mode }: { mode: HubDisplayMode }) {
  const [sector, setSector] = useState<BerufSectorId>('alle');

  const filteredCards = useMemo(() => {
    if (sector === 'alle') return BERUF_CARDS;
    return BERUF_CARDS.filter((c) => c.sector === sector);
  }, [sector]);

  return (
    <section className="space-y-6" aria-label="Berufe und Ausbildung">
      {/* Section Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#059669]">
              {mode === 'ar'
                ? 'التكوين المهني المزدوج في ألمانيا · راتب من الشهر الأول'
                : 'DUALE AUSBILDUNG IN DEUTSCHLAND · GEHALT AB DEM 1. MONAT'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={{
                  de: 'Gefragte Ausbildungsberufe mit Vergütung & Direktbewerbung',
                  ar: 'المهن المطلوبة في التكوين المهني بألمانيا مع الأجور وروابط التقديم المباشر',
                }}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-base sm:text-lg font-bold text-slate-600"
              />
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              <BilingualTextView
                text={{
                  de: 'Wähle eine Branche und vergleiche Ausbildungsdauer, benötigtes Deutsch-Niveau, Vergütung vom 1. bis 3. Lehrjahr sowie offizielle Bewerbungsportale.',
                  ar: 'اختر المجال وقارن بين مدة التكوين، مستوى اللغة الألمانية المطلوب، الراتب الشهري في السنوات الثلاث الأولى، وروابط التقديم الرسمية.',
                }}
                mode={mode}
                deClassName="text-slate-600"
                arClassName="text-sm text-slate-500"
              />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-right shrink-0">
            <div className="text-2xl font-extrabold text-[#059669] tabular-nums">
              {filteredCards.length}
            </div>
            <div className="text-xs font-semibold text-emerald-900">
              {mode === 'ar' ? 'مهنة معروضة' : 'Berufe angezeigt'}
            </div>
          </div>
        </div>

        {/* Sector Filter Buttons */}
        <div
          className="mt-5 flex flex-wrap gap-2"
          role="group"
          aria-label="Branche filtern"
        >
          {BERUF_SECTORS.map((item) => {
            const active = sector === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`beruf-filter-${item.id}`}
                onClick={() => setSector(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <span>{mode === 'ar' ? item.label.ar : item.label.de}</span>
                {mode === 'both' && (
                  <>
                    <span aria-hidden="true" className={active ? 'text-[#FBBF24]/70' : 'text-slate-400'}>·</span>
                    <span
                      dir="rtl"
                      className={active ? 'text-[#FBBF24] font-semibold' : 'text-slate-500 font-normal'}
                    >
                      {item.label.ar}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Occupation Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredCards.map((card) => (
          <article
            key={card.id}
            data-testid={`beruf-card-${card.id}`}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="space-y-4">
              {/* Top Meta Line (zero pill clutter) */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#059669]">
                  <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{mode === 'ar' ? card.sectorLabel.ar : card.sectorLabel.de}</span>
                </span>
                <span className="text-xs font-bold text-slate-600 tabular-nums">
                  {mode === 'ar' ? card.duration.ar : card.duration.de}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-extrabold leading-snug text-[#0B1426]">
                <BilingualTextView
                  text={card.title}
                  mode={mode}
                  deClassName="text-[#0B1426]"
                  arClassName="text-sm font-bold text-slate-600"
                />
              </h3>

              {/* Summary */}
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                <BilingualTextView
                  text={card.summary}
                  mode={mode}
                  deClassName="text-slate-600"
                  arClassName="text-xs text-slate-500"
                />
              </p>

              {/* Salary Strip (1./2./3. Lehrjahr) */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <span>{mode === 'ar' ? 'الأجر الشهري (إجمالي)' : 'Ausbildungsvergütung (brutto/Monat)'}</span>
                  {mode === 'both' && <span dir="rtl">الراتب الشهري</span>}
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-white px-2 py-1.5 border border-slate-200/80">
                    <div className="text-[10px] font-semibold text-slate-500">
                      {mode === 'ar' ? 'السنة 1' : '1. Jahr'}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#0B1426] tabular-nums">
                      {card.salaryYear1}
                    </div>
                  </div>
                  <div className="rounded-lg bg-white px-2 py-1.5 border border-slate-200/80">
                    <div className="text-[10px] font-semibold text-slate-500">
                      {mode === 'ar' ? 'السنة 2' : '2. Jahr'}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#0B1426] tabular-nums">
                      {card.salaryYear2}
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-50/80 px-2 py-1.5 border border-emerald-200">
                    <div className="text-[10px] font-semibold text-emerald-800">
                      {mode === 'ar' ? 'السنة 3' : '3. Jahr'}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#059669] tabular-nums">
                      {card.salaryYear3}
                    </div>
                  </div>
                </div>
              </div>

              {/* Language & Requirements */}
              <div className="space-y-2 text-xs">
                <div className="rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-2">
                  <span className="font-extrabold text-amber-900">
                    {mode === 'ar' ? 'المستوى اللغوي: ' : 'Sprachniveau: '}
                  </span>
                  <span className="font-semibold text-amber-950">
                    {mode === 'ar' ? card.languageLevel.ar : card.languageLevel.de}
                  </span>
                  {mode === 'both' && (
                    <span dir="rtl" className="block text-right text-amber-900 mt-0.5">
                      {card.languageLevel.ar}
                    </span>
                  )}
                </div>
                <div className="text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">
                    {mode === 'ar' ? 'الشروط: ' : 'Voraussetzungen: '}
                  </span>
                  <BilingualTextView
                    text={card.requirements}
                    mode={mode}
                    deClassName="text-slate-600"
                    arClassName="text-slate-500"
                    gapClassName="mt-0.5"
                  />
                </div>
              </div>
            </div>

            {/* Direct Official Apply Buttons */}
            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {card.applyLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1426] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#18294A]"
                >
                  <span className="truncate">{mode === 'ar' ? lnk.label.ar : lnk.label.de}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
 * TAB 2: STUDIUM & UNIVERSITÄT
 * ========================================================================== */

const STUDY_CHECKLIST_STORAGE_KEY = 'gogermany-karriere-study-checklist-v1';

export function StudiumUniversitaetTab({ mode }: { mode: HubDisplayMode }) {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STUDY_CHECKLIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STUDY_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const progressPercent = Math.round((checkedIds.length / STUDY_CHECKLIST_ITEMS.length) * 100);

  return (
    <section className="space-y-6" aria-label="Studium und Universität in Deutschland">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C81E1E]">
          {mode === 'ar'
            ? 'الدراسة الجامعية في ألمانيا · الجامعات الحكومية مجانية تقريباً'
            : 'STUDIEREN IN DEUTSCHLAND · STAATLICHE HOCHSCHULEN OHNE STUDIENGEBÜHREN'}
        </p>
        <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0B1426]">
          <BilingualTextView
            text={{
              de: 'Schritt-für-Schritt-Roadmap: Vom Baccalauréat zum deutschen Abschluss',
              ar: 'خارطة الطريق خطوة بخطوة: من البكالوريا إلى الدراسة الجامعية في ألمانيا',
            }}
            mode={mode}
            deClassName="text-[#0B1426]"
            arClassName="text-base sm:text-lg font-bold text-slate-600"
          />
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://anabin.kmk.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#172848]"
          >
            <span>anabin (HZB prüfen)</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
          </a>
          <a
            href="https://www.uni-assist.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0B1426] hover:bg-slate-50"
          >
            <span>uni-assist Bewerbung</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
          </a>
          <a
            href="https://www.hochschulkompass.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0B1426] hover:bg-slate-50"
          >
            <span>Hochschulkompass</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
          </a>
          <a
            href="https://www.daad.de/de/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0B1426] hover:bg-slate-50"
          >
            <span>DAAD Stipendien &amp; Infos</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 4-Step Roadmap */}
      <div className="grid gap-4 md:grid-cols-2">
        {STUDY_ROADMAP_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1426] font-mono text-sm font-extrabold text-[#FBBF24] tabular-nums">
                  {item.step}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {mode === 'ar' ? `الخطوة ${item.step}` : `Schritt ${item.step}`}
                </span>
              </div>
              {item.keyTerm && (
                <span className="text-xs font-bold text-[#059669]">
                  {mode === 'ar' ? item.keyTerm.ar : item.keyTerm.de}
                </span>
              )}
            </div>
            <h3 className="font-display text-base font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={item.title}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-sm font-bold text-slate-600"
              />
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
              <BilingualTextView
                text={item.description}
                mode={mode}
                deClassName="text-slate-600"
                arClassName="text-xs sm:text-sm text-slate-500"
              />
            </p>
          </div>
        ))}
      </div>

      {/* 4 University Types */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[#D4A017]" aria-hidden="true" />
          <h3 className="font-display text-lg font-extrabold text-[#0B1426]">
            {mode === 'ar'
              ? 'أنواع المؤسسات الجامعية في ألمانيا'
              : mode === 'de'
                ? 'Hochschularten in Deutschland im Überblick'
                : 'Hochschularten in Deutschland · أنواع الجامعات الألمانية'}
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {UNIVERSITY_TYPES.map((uni) => (
            <div
              key={uni.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
            >
              <h4 className="font-display text-sm font-extrabold text-[#0B1426]">
                <BilingualTextView
                  text={uni.name}
                  mode={mode}
                  deClassName="text-[#0B1426]"
                  arClassName="text-xs font-bold text-[#059669]"
                />
              </h4>
              <p className="text-xs leading-relaxed text-slate-600">
                <BilingualTextView
                  text={uni.focus}
                  mode={mode}
                  deClassName="text-slate-600"
                  arClassName="text-slate-500"
                />
              </p>
              <div className="border-t border-slate-200 pt-2 text-[11px] font-semibold text-slate-700">
                <BilingualTextView
                  text={uni.bestFor}
                  mode={mode}
                  deClassName="text-slate-700"
                  arClassName="text-slate-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Study Documents Checklist */}
      <div
        data-testid="study-checklist-box"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#0B1426]">
              <BilingualTextView
                text={{
                  de: 'Interaktive Studien-Checkliste (Unterlagen & Visum)',
                  ar: 'قائمة التحقق التفاعلية لوثائق الدراسة الجامعية والتأشيرة',
                }}
                mode={mode}
                deClassName="text-[#0B1426]"
                arClassName="text-sm font-bold text-slate-600"
              />
            </h3>
          </div>
          <div className="text-right">
            <span
              data-testid="study-checklist-progress"
              className="font-mono text-lg font-extrabold text-[#059669] tabular-nums"
            >
              {checkedIds.length}/{STUDY_CHECKLIST_ITEMS.length} ({progressPercent}%)
            </span>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#D4A017] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {STUDY_CHECKLIST_ITEMS.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`study-check-${item.id}`}
                aria-pressed={done}
                onClick={() => toggleItem(item.id)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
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
    </section>
  );
}

/* ============================================================================
 * TAB 3: SPEZIELL FÜR MAROKKO & DIREKT-ARBEITGEBER
 * ========================================================================== */

export function MarokkoDirektArbeitgeberTab({ mode }: { mode: HubDisplayMode }) {
  const [employerSector, setEmployerSector] = useState<DirectEmployerSectorId>('alle');
  const [openTipId, setOpenTipId] = useState<string>(MOROCCO_GOLDEN_TIPS[0]?.id || 'tip-1');

  const filteredEmployers = useMemo(() => {
    if (employerSector === 'alle') return DIRECT_EMPLOYERS;
    return DIRECT_EMPLOYERS.filter((e) => e.sector === employerSector);
  }, [employerSector]);

  return (
    <section className="space-y-6" aria-label="Programme für Marokko und seriöse Direkt-Arbeitgeber">
      {/* Prominent Anti-Fraud Warning Banner */}
      <div
        data-testid="marokko-antifraud-banner"
        className="rounded-2xl border-2 border-[#C81E1E]/40 bg-gradient-to-r from-red-50 via-amber-50/70 to-emerald-50/60 p-5 shadow-xs"
      >
        <div className="flex items-start gap-3.5">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#991B1B]">
              {mode === 'ar'
                ? '⚠️ 100% مجاني وموثوق: جميع البرامج وأرباب العمل أدناه رسميون ومجانيون'
                : '⚠️ 100 % Kostenlos & Seriös: Alle Programme & Arbeitgeber unten sind offiziell'}
            </h2>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
              <BilingualTextView
                text={{
                  de: 'Alle hier aufgeführten Programme und Direkt-Arbeitgeber sind 100 % kostenlos und seriös. Zahlen Sie niemals Geld an dubiose Vermittler für einen Ausbildungsvertrag!',
                  ar: 'جميع البرامج وأرباب العمل المدرجين هنا مجانيون 100% وموثوقون رسمياً. لا تدفعوا أبداً أي مبلغ مالي للوسطاء المشبوهين مقابل عقد تكوين مهني (Ausbildungsvertrag)!',
                }}
                mode={mode}
                deClassName="text-slate-900"
                arClassName="text-sm font-bold text-[#991B1B]"
              />
            </p>
          </div>
        </div>
      </div>

      {/* Block A: 4 Official Bilateral Programs (Morocco ↔ Germany) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <Handshake className="h-5 w-5 text-[#059669]" aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
            <BilingualTextView
              text={{
                de: 'Block A · Offizielle bilaterale Programme (Marokko ↔ Deutschland)',
                ar: 'القسم أ · البرامج الثنائية الرسمية بين المغرب وألمانيا',
              }}
              mode={mode}
              deClassName="text-[#0B1426]"
              arClassName="text-sm sm:text-base font-bold text-slate-600"
            />
          </h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {BILATERAL_MOROCCO_PROGRAMS.map((prog) => (
            <article
              key={prog.id}
              data-testid={`bilateral-program-${prog.id}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 transition hover:border-emerald-300 hover:bg-white"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#059669]">
                    {prog.organization}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                    <span>{mode === 'ar' ? 'رسمي ومجاني' : 'Offiziell & Kostenlos'}</span>
                  </span>
                </div>
                <h4 className="font-display text-base font-extrabold text-[#0B1426]">
                  <BilingualTextView
                    text={prog.name}
                    mode={mode}
                    deClassName="text-[#0B1426]"
                    arClassName="text-sm font-bold text-slate-700"
                  />
                </h4>
                <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1.5">
                  <BilingualTextView
                    text={prog.targetGroup}
                    mode={mode}
                    deClassName="text-amber-950"
                    arClassName="text-amber-900"
                    gapClassName="mt-0.5"
                  />
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  <BilingualTextView
                    text={prog.description}
                    mode={mode}
                    deClassName="text-slate-600"
                    arClassName="text-xs sm:text-sm text-slate-500"
                  />
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200">
                <a
                  href={prog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <span>
                    {mode === 'ar' ? 'فتح البوابة الرسمية' : 'Offizielles Programm öffnen'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Block B: 15 Verified Direct Employers & Hospital Groups */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#D4A017]" aria-hidden="true" />
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
                <BilingualTextView
                  text={{
                    de: 'Block B · Seriöse Direkt-Arbeitgeber & Klinikgruppen (15 Top-Adressen)',
                    ar: 'القسم ب · 15 من كبرى الشركات والمستشفيات للتقديم المباشر بدون وسطاء',
                  }}
                  mode={mode}
                  deClassName="text-[#0B1426]"
                  arClassName="text-sm sm:text-base font-bold text-slate-600"
                />
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              <BilingualTextView
                text={{
                  de: 'Bewirb dich direkt auf den offiziellen Karriereportalen dieser großen deutschen Arbeitgeber – komplett ohne Vermittlungsgebühren.',
                  ar: 'قدّم مباشرة عبر بوابات التوظيف الرسمية لهذه المؤسسات الألمانية الكبرى دون أي رسوم أو وسطاء.',
                }}
                mode={mode}
                deClassName="text-slate-600"
                arClassName="text-xs sm:text-sm text-slate-500"
              />
            </p>
          </div>
          <span className="font-mono text-sm font-extrabold text-[#059669] tabular-nums">
            {filteredEmployers.length} / {DIRECT_EMPLOYERS.length}
          </span>
        </div>

        {/* Sector Filter */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Arbeitgeber nach Branche filtern">
          {DIRECT_EMPLOYER_SECTORS.map((item) => {
            const active = employerSector === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`employer-filter-${item.id}`}
                onClick={() => setEmployerSector(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                <span>{mode === 'ar' ? item.label.ar : item.label.de}</span>
                {mode === 'both' && (
                  <>
                    <span aria-hidden="true" className={active ? 'text-[#FBBF24]/70' : 'text-slate-400'}>·</span>
                    <span dir="rtl" className={active ? 'text-[#FBBF24]' : 'text-slate-500 font-normal'}>
                      {item.label.ar}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Employer Cards */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredEmployers.map((emp) => (
            <article
              key={emp.id}
              data-testid={`direct-employer-${emp.id}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-emerald-300 hover:shadow-sm"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-slate-500">
                    {mode === 'ar' ? emp.sectorLabel.ar : emp.sectorLabel.de}
                  </span>
                  <span className="inline-flex items-center gap-1 font-extrabold text-[#059669]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>100 % Kostenlos &amp; Direkt</span>
                  </span>
                </div>
                <h4 className="font-display text-base font-extrabold text-[#0B1426]">
                  {emp.name}
                </h4>
                <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900">
                  <BilingualTextView
                    text={emp.perk}
                    mode={mode}
                    deClassName="text-emerald-950"
                    arClassName="text-emerald-800"
                    gapClassName="mt-0.5"
                  />
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  <BilingualTextView
                    text={emp.description}
                    mode={mode}
                    deClassName="text-slate-600"
                    arClassName="text-slate-500"
                  />
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <a
                  href={emp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#18294A]"
                >
                  <span>{mode === 'ar' ? 'التقديم المباشر على موقع المؤسسة' : 'Direkt beim Arbeitgeber bewerben'}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Block C: 5 Goldene Bewerbungstipps für Azubis aus Marokko (Accordion) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <Award className="h-5 w-5 text-[#D4A017]" aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1426]">
            <BilingualTextView
              text={{
                de: 'Block C · 5 Goldene Bewerbungstipps für Azubis aus Marokko',
                ar: 'القسم ج · 5 نصائح ذهبية لنجاح طلب التكوين المهني من المغرب',
              }}
              mode={mode}
              deClassName="text-[#0B1426]"
              arClassName="text-sm sm:text-base font-bold text-slate-600"
            />
          </h3>
        </div>

        <div className="space-y-2.5">
          {MOROCCO_GOLDEN_TIPS.map((tip) => {
            const isOpen = openTipId === tip.id;
            return (
              <div
                key={tip.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60"
              >
                <button
                  type="button"
                  data-testid={`morocco-tip-${tip.id}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenTipId(isOpen ? '' : tip.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-100/80"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0B1426] font-mono text-xs font-extrabold text-[#FBBF24] tabular-nums">
                      {tip.number}
                    </span>
                    <div className="min-w-0 font-display text-sm font-extrabold text-[#0B1426]">
                      <BilingualTextView
                        text={tip.title}
                        mode={mode}
                        deClassName="text-[#0B1426]"
                        arClassName="text-xs font-bold text-slate-600"
                        gapClassName="mt-0.5"
                      />
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-xs sm:text-sm leading-relaxed text-slate-700">
                    <BilingualTextView
                      text={tip.body}
                      mode={mode}
                      deClassName="text-slate-700"
                      arClassName="text-slate-600"
                    />
                    {tip.link && (
                      <a
                        href={tip.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                      >
                        <span>{mode === 'ar' ? tip.link.label.ar : tip.link.label.de}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Download,
  Lock,
  LogIn,
  MessageSquare,
  Printer,
  Send,
} from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import type { UserProfile } from '../../types/account';
import {
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from '../../utils/contactConfig';
import {
  getPublicLeseprobeA1Book,
  type PublicA1SampleChapter,
} from '../../utils/leseprobeA1JsonLogic';
import { PUBLIC_ROUTE_PATHS } from '../../utils/publicRouteLogic';
import { LOGO_SRC } from '../BrandLogo';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';

interface LeseprobeA1RouteViewProps {
  currentUser: UserProfile | null;
  onBackHome: () => void;
  onOpenLogin: () => void;
  onOpenRegister?: () => void;
  onOpenCourseInquiry: () => void;
}

type A1JumpTargetId =
  | 'a1-cover'
  | 'a1-kap-1'
  | 'a1-kap-2'
  | 'a1-kap-3'
  | 'a1-cta';

interface A1BookPageProps {
  id?: string;
  pageNumber: number;
  totalPages: number;
  runningRight?: string;
  showHeader?: boolean;
  domain: string;
  author: string;
  testId?: string;
  children: ReactNode;
}

function A1BookPage({
  id,
  pageNumber,
  totalPages,
  runningRight,
  showHeader = true,
  domain,
  author,
  testId,
  children,
}: A1BookPageProps) {
  return (
    <article
      id={id}
      data-testid={testId}
      className="gg-leseprobe-print-page relative mx-auto w-full max-w-[840px] scroll-mt-28 overflow-hidden rounded-sm border border-stone-200/90 bg-white text-stone-900 shadow-[0_14px_38px_rgba(28,25,23,0.06)]"
    >
      {/* Schwarz-Rot-Gold Akzentlinie */}
      <div aria-hidden="true" className="flex h-[3px] w-full">
        <span className="flex-1 bg-[#111827]" />
        <span className="flex-1 bg-[#B91C1C]" />
        <span className="flex-1 bg-[#D97706]" />
      </div>

      {/* Dezentes Wasserzeichen im Hintergrund */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center opacity-[0.035]"
      >
        <img
          src={LOGO_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className="h-56 w-56 sm:h-72 sm:w-72 rounded-full object-cover grayscale"
        />
        <span className="mt-4 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-[0.22em] text-stone-900 uppercase">
          {domain}
        </span>
      </div>

      <div className="gg-leseprobe-print-inner relative z-10 flex min-h-full flex-col px-5 py-6 sm:px-11 sm:py-9 print:px-5 print:py-4">
        {showHeader && (
          <header className="mb-5 print:mb-2.5 flex items-center justify-between gap-3 border-b border-stone-200 pb-3 print:pb-1.5 text-[11px] sm:text-xs text-stone-500">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany"
                referrerPolicy="no-referrer"
                className="h-6 w-6 print:h-5 print:w-5 shrink-0 rounded-full object-cover ring-1 ring-stone-300"
              />
              <span className="truncate font-semibold text-stone-700">
                <span className="sm:hidden">GoGermany · Band 1 (A1)</span>
                <span className="hidden sm:inline">GoGermany Lehrbuch · Band 1 (A1)</span>
              </span>
            </div>
            {runningRight && (
              <span className="shrink-0 font-medium text-stone-500 text-right">
                {runningRight}
              </span>
            )}
          </header>
        )}

        <div className="flex-1">{children}</div>

        <footer className="mt-7 print:mt-auto flex items-center justify-between gap-4 border-t border-stone-200 pt-3 print:pt-2 text-[11px] sm:text-xs print:text-[10px] text-stone-500">
          <span className="truncate">
            {domain} · {author} · Kostenlose Leseprobe (Band 1 · A1)
          </span>
          <span
            data-testid={`a1-page-num-${pageNumber}`}
            className="shrink-0 font-mono font-medium tabular-nums text-stone-700"
          >
            Seite {pageNumber} / {totalPages}
          </span>
        </footer>
      </div>
    </article>
  );
}

function BausteinHeading({
  letter,
  title,
  arTitle,
}: {
  letter: string;
  title: string;
  arTitle: string;
}) {
  return (
    <div className="mb-3 print:mb-1.5 print:break-after-avoid flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-stone-200 pb-1.5 print:pb-1">
      <h3 className="flex items-baseline gap-2.5 font-['Playfair_Display',Georgia,serif] text-lg sm:text-xl print:text-[14px] font-bold tracking-tight text-stone-900">
        <span className="font-mono text-xs print:text-[10px] font-semibold uppercase tracking-widest text-[#B91C1C]">
          Baustein {letter}
        </span>
        <span>{title}</span>
      </h3>
      <span
        dir="rtl"
        lang="ar"
        className="font-['Cairo',sans-serif] text-xs sm:text-sm print:text-[11px] font-semibold text-stone-500"
      >
        {arTitle}
      </span>
    </div>
  );
}

function formatBlankLine(prompt: string): string {
  return prompt.replace(/_{3,}/g, '______________');
}

function ChapterPageCard({
  chapter,
  totalPages,
  domain,
  author,
  noSolutionsNotice,
  noSolutionsNoticeAr,
}: {
  chapter: PublicA1SampleChapter;
  totalPages: number;
  domain: string;
  author: string;
  noSolutionsNotice: string;
  noSolutionsNoticeAr: string;
}) {
  const numCode = String(chapter.number).padStart(2, '0');

  return (
    <A1BookPage
      id={`a1-kap-${chapter.number}`}
      testId={`a1-chapter-page-${chapter.number}`}
      pageNumber={chapter.pageNumber}
      totalPages={totalPages}
      runningRight={`Kapitel ${chapter.number} · ${chapter.title}`}
      domain={domain}
      author={author}
    >
      {/* Kapitel-Header */}
      <div className="mb-6 print:mb-2.5 border-b border-stone-300 pb-4 print:pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-xs print:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
            Band 1 · {chapter.cefr} · Kapitel {numCode}
          </span>
          <span className="font-mono text-xs print:text-[10px] text-stone-500">Bausteine A–E</span>
        </div>
        <h2 className="mt-1.5 print:mt-0.5 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl print:text-xl font-bold tracking-tight text-stone-950">
          {chapter.number}. {chapter.title}
        </h2>
      </div>

      <div className="space-y-6 print:space-y-2.5">
        {/* A. EINSTIEG & MINI-DIALOG (DE/AR + DARIJA-BRÜCKE) */}
        <section className="space-y-3 print:space-y-1.5 print:break-inside-avoid">
          <BausteinHeading
            letter="A"
            title="Einstieg & Mini-Dialog"
            arTitle="المدخل والحوار التطبيقي"
          />

          <div
            data-testid={`a1-kap-${chapter.number}-bridge`}
            className="rounded-sm border border-stone-200 bg-[#FAF8F4] px-4 py-3 print:px-3 print:py-1.5 space-y-2 print:space-y-1"
          >
            <p className="font-mono text-[11px] print:text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#9A3412]">
              DE / AR · Darija-Brücke
            </p>
            <p className="text-xs sm:text-sm print:text-[11px] leading-relaxed print:leading-snug text-stone-800">
              {chapter.bridgeDeArDarija}
            </p>
            {chapter.darijaNoteAr && (
              <p
                dir="rtl"
                lang="ar"
                className="border-t border-stone-200/80 pt-2 print:pt-1 font-['Cairo',sans-serif] text-sm print:text-[11.5px] leading-relaxed print:leading-snug font-medium text-stone-900 text-right"
              >
                {chapter.darijaNoteAr}
              </p>
            )}
          </div>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {chapter.dialogueLines.map((line, idx) => (
              <div key={idx} className="flex items-baseline gap-3 py-2 print:py-1 text-sm print:text-[11.5px]">
                <span className="font-mono text-xs print:text-[10.5px] font-bold text-[#B91C1C] shrink-0">
                  {line.speaker}:
                </span>
                <span className="text-stone-900 leading-relaxed print:leading-snug">{line.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* B. WORTSCHATZ-TABELLE (MIT KORREKTER RTL-AUSRICHTUNG FÜR AR & DARIJA) */}
        <section className="space-y-3 print:space-y-1.5 print:break-inside-avoid">
          <BausteinHeading
            letter="B"
            title="Wortschatz im Kontext"
            arTitle="المفردات الأساسية"
          />

          {/* Desktop- & Druck-Tabelle */}
          <div className="hidden sm:block print:block overflow-hidden border border-stone-200">
            <table className="w-full border-collapse text-left text-sm print:text-[11px]">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF8F4] text-[11px] print:text-[9.5px] font-bold uppercase tracking-wider text-stone-600">
                  <th className="px-3 py-2 print:px-2 print:py-1 w-[25%]">Deutsch</th>
                  <th className="px-3 py-2 print:px-2 print:py-1 w-[31%]">Beispielsatz</th>
                  <th
                    dir="rtl"
                    lang="ar"
                    className="px-3 py-2 print:px-2 print:py-1 w-[22%] text-right font-['Cairo',sans-serif] normal-case text-xs print:text-[10.5px]"
                  >
                    العربية (فصحى)
                  </th>
                  <th
                    dir="rtl"
                    lang="ar"
                    className="px-3 py-2 print:px-2 print:py-1 w-[22%] text-right font-['Cairo',sans-serif] normal-case text-xs print:text-[10.5px]"
                  >
                    الدارجة المغربية
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {chapter.vocabulary.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="px-3 py-2 print:px-2 print:py-1 font-semibold text-stone-950">
                      {row.de}
                      <span className="block text-[11px] print:text-[9.5px] font-normal text-stone-500">
                        {row.meta}
                      </span>
                    </td>
                    <td className="px-3 py-2 print:px-2 print:py-1 text-stone-700">{row.example}</td>
                    <td
                      dir="rtl"
                      lang="ar"
                      className="px-3 py-2 print:px-2 print:py-1 text-right font-['Cairo',sans-serif] font-medium text-stone-800"
                    >
                      {row.ar}
                    </td>
                    <td
                      dir="rtl"
                      lang="ar"
                      className="px-3 py-2 print:px-2 print:py-1 text-right font-['Cairo',sans-serif] font-medium text-[#9A3412]"
                    >
                      {row.darija}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile-First Buchkarten */}
          <div className="sm:hidden print:hidden divide-y divide-stone-200 border border-stone-200">
            {chapter.vocabulary.map((row, idx) => (
              <div key={idx} className="p-3 space-y-1.5 bg-white">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-stone-950">{row.de}</span>
                  <span className="text-[11px] text-stone-500">{row.meta}</span>
                </div>
                <p className="text-xs text-stone-700">{row.example}</p>
                <div className="grid grid-cols-2 gap-3 border-t border-stone-100 pt-1.5">
                  <div dir="rtl" lang="ar" className="text-right font-['Cairo',sans-serif]">
                    <span className="block text-[10px] text-stone-400">العربية</span>
                    <span className="text-sm font-semibold text-stone-800">{row.ar}</span>
                  </div>
                  <div dir="rtl" lang="ar" className="text-right font-['Cairo',sans-serif]">
                    <span className="block text-[10px] text-stone-400">الدارجة</span>
                    <span className="text-sm font-semibold text-[#9A3412]">{row.darija}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* C. GRAMMATIK IM KONTEXT */}
        <section className="space-y-2.5 print:space-y-1 print:break-inside-avoid">
          <BausteinHeading
            letter="C"
            title="Grammatik im Kontext"
            arTitle="القواعد في السياق"
          />
          <ul className="space-y-1.5 print:space-y-1 text-sm print:text-[11px] text-stone-800">
            {chapter.grammarRules.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 print:gap-2 border border-stone-200 bg-[#FAF8F4] px-3.5 py-2 print:px-2.5 print:py-1"
              >
                <Check
                  className="mt-0.5 h-4 w-4 print:h-3.5 print:w-3.5 shrink-0 text-[#B91C1C]"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* D. ÜBUNGSTEIL (STRIKT OHNE LÖSUNGSBLATT IM ÖFFENTLICHEN BEREICH) */}
        <section
          data-testid={`a1-kap-${chapter.number}-exercises`}
          className="space-y-3 print:space-y-1.5 print:break-inside-avoid"
        >
          <BausteinHeading
            letter="D"
            title="Übungsteil (Schüleraufgaben)"
            arTitle="التمارين (بدون حلول)"
          />

          <div
            data-testid={`a1-kap-${chapter.number}-no-solutions`}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 print:gap-1 border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 print:px-2.5 print:py-1 text-xs print:text-[10px]"
          >
            <div className="flex items-start sm:items-center gap-2 font-medium text-stone-800">
              <Lock className="mt-0.5 sm:mt-0 h-3.5 w-3.5 print:h-3 print:w-3 shrink-0 text-[#B91C1C]" aria-hidden="true" />
              <span>{noSolutionsNotice}</span>
            </div>
            <span
              dir="rtl"
              lang="ar"
              className="font-['Cairo',sans-serif] text-xs print:text-[10.5px] text-stone-600 text-right"
            >
              {noSolutionsNoticeAr}
            </span>
          </div>

          <ol className="space-y-2.5 print:space-y-1.5 text-sm print:text-[11.5px] text-stone-900">
            {chapter.exercises.map((ex) => (
              <li key={ex.id} className="border-b border-stone-100 pb-2.5 print:pb-1 last:border-b-0">
                <div className="flex items-baseline gap-2.5 print:gap-2">
                  <span className="font-mono text-xs print:text-[10.5px] font-bold tabular-nums text-stone-400 shrink-0">
                    {String(ex.id).padStart(2, '0')}.
                  </span>
                  <div className="flex-1 min-w-0 space-y-1.5 print:space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="leading-relaxed print:leading-snug text-stone-900">
                        {formatBlankLine(ex.prompt)}
                      </p>
                      <span className="font-mono text-[10px] print:text-[9px] uppercase tracking-wider text-stone-400">
                        {ex.typeLabelDe}
                      </span>
                    </div>
                    {ex.type !== 'gap' && (
                      <div
                        aria-hidden="true"
                        className="h-5 print:h-3.5 border-b border-dotted border-stone-300"
                      />
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* E. SPRECHEN & PRÜFUNG */}
        <section className="space-y-2 print:space-y-1 print:break-inside-avoid">
          <BausteinHeading
            letter="E"
            title="Sprechen & Prüfungstraining"
            arTitle="التحدث والتدريب على الامتحان"
          />
          <div className="border border-stone-200 bg-[#FAF8F4] px-4 py-3 print:px-3 print:py-1.5 text-sm print:text-[11.5px] text-stone-800 leading-relaxed print:leading-snug">
            <span className="font-semibold text-stone-950">Aufgabe: </span>
            {chapter.speakingTask}
          </div>
        </section>
      </div>
    </A1BookPage>
  );
}

export function LeseprobeA1RouteView({
  currentUser,
  onBackHome,
  onOpenLogin,
  onOpenRegister,
  onOpenCourseInquiry,
}: LeseprobeA1RouteViewProps) {
  const book = useMemo(() => getPublicLeseprobeA1Book(), []);
  const [activeJump, setActiveJump] = useState<A1JumpTargetId>('a1-cover');
  const telegramHref =
    resolveTelegramHref(DEFAULT_CONTACT_SETTINGS.telegram) ?? 'https://t.me/ProfKhalidde';

  // Enable clean DIN-A4 book printing while on `/leseprobe-a1`
  useEffect(() => {
    document.body.classList.add('gg-printing-leseprobe');
    return () => {
      document.body.classList.remove('gg-printing-leseprobe');
    };
  }, []);

  const navItems: Array<{ id: A1JumpTargetId; label: string }> = useMemo(
    () => [
      { id: 'a1-cover', label: 'Deckblatt' },
      { id: 'a1-kap-1', label: 'Kap. 1' },
      { id: 'a1-kap-2', label: 'Kap. 2' },
      { id: 'a1-kap-3', label: 'Kap. 3' },
      { id: 'a1-cta', label: 'Vollkurs' },
    ],
    []
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const ids: A1JumpTargetId[] = ['a1-cover', 'a1-kap-1', 'a1-kap-2', 'a1-kap-3', 'a1-cta'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveJump(visible[0].target.id as A1JumpTargetId);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const jumpTo = (targetId: A1JumpTargetId) => {
    setActiveJump(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  return (
    <div
      data-testid="leseprobe-a1-route-view"
      className="min-h-screen bg-[#F3EFE7] text-stone-900"
    >
      {/* KOMPAKTE 3-ZONEN VERLAGS-LEISTE (IM DRUCK AUSGEBLENDET) */}
      <header
        data-testid="leseprobe-a1-topbar"
        className="gg-no-print sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF8F4]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1060px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6">
          {/* Zone 1: Rückweg & Marke */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              data-testid="leseprobe-a1-back-home-btn"
              onClick={onBackHome}
              className="inline-flex h-9 items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-stone-950 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Startseite</span>
            </button>
            <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-stone-300" />
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany"
                referrerPolicy="no-referrer"
                className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-stone-300"
              />
              <span className="truncate font-['Playfair_Display',Georgia,serif] text-sm font-bold text-stone-900">
                Band 1 (A1) · Leseprobe
              </span>
            </div>
          </div>

          {/* Zone 2: Kapitel-Navigation (Desktop) */}
          <nav
            aria-label="Kapitel-Navigation Leseprobe A1"
            className="hidden md:flex items-center gap-5"
          >
            {navItems.map((item) => {
              const isActive = activeJump === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                    isActive
                      ? 'border-[#B91C1C] text-stone-950'
                      : 'border-transparent text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Direktlink, Drucken & PDF-Download */}
          <div className="flex items-center gap-2 shrink-0">
            <DirectShareLinkButton
              path={PUBLIC_ROUTE_PATHS.leseprobeA1}
              shareTitle="GoGermany · Leseprobe A1 (Band 1)"
              variant="warm"
              size="sm"
              showShareButton
              hideLabelOnMobile
              testId="leseprobe-a1-copy-link-btn"
            />
            <button
              type="button"
              data-testid="leseprobe-a1-print-btn"
              onClick={handlePrint}
              aria-label="Aktuelle Buchansicht drucken oder als PDF speichern"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-2.5 sm:px-3 text-xs font-semibold text-stone-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Drucken</span>
            </button>

            <a
              href={book.pdfDownloadHref}
              target="_blank"
              rel="noopener"
              data-testid="leseprobe-a1-header-pdf-link"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-3 text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PDF</span>
            </a>
          </div>
        </div>

        {/* Kompakte mobile Kapitel-Navigation */}
        <nav
          aria-label="Mobile Kapitel-Navigation"
          className="flex md:hidden items-center justify-between gap-1 border-t border-stone-200/80 px-3 py-1.5 overflow-x-auto"
        >
          {navItems.map((item) => {
            const isActive = activeJump === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-[#B91C1C] text-stone-950'
                    : 'border-transparent text-stone-500'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* BUCHSEITEN-STAPEL (DIN A4 VERLAGS-LAYOUT) */}
      <main className="mx-auto max-w-[920px] px-3 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* SEITE 1: DECKBLATT & KLICKBARES INHALTSVERZEICHNIS */}
        <A1BookPage
          id="a1-cover"
          testId="leseprobe-a1-cover-page"
          pageNumber={book.coverPage}
          totalPages={book.totalPages}
          showHeader={false}
          domain={book.domain}
          author={book.author}
        >
          <div className="flex flex-col items-center text-center py-2 sm:py-5">
            <img
              src={LOGO_SRC}
              alt="GoGermany — Prof. Khalid"
              referrerPolicy="no-referrer"
              className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover ring-2 ring-stone-200 shadow-sm"
            />

            <p className="mt-4 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              {book.subtitle}
            </p>

            <h1 className="mt-2.5 max-w-2xl font-['Playfair_Display',Georgia,serif] font-bold tracking-tight text-stone-950 text-balance">
              <span className="block text-3xl sm:text-[40px] leading-[1.12]">
                GoGermany Lehrbuch
              </span>
              <span className="mt-1 block text-xl sm:text-[26px] font-semibold leading-[1.22] text-stone-800">
                Band 1 (A1 · Kapitel 1–3) – {book.title}
              </span>
            </h1>

            <div aria-hidden="true" className="mt-4 flex h-[3px] w-32 overflow-hidden">
              <span className="flex-1 bg-[#111827]" />
              <span className="flex-1 bg-[#B91C1C]" />
              <span className="flex-1 bg-[#D97706]" />
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
              Öffentliche Leseprobe mit den Kapiteln 1–3 (Bausteine A–E inkl. DE/AR- und
              Darija-Brücke) — Schülerfassung ohne Lösungsblatt.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="mt-1.5 max-w-xl font-['Cairo',sans-serif] text-sm leading-relaxed font-medium text-stone-600"
            >
              نموذج مجاني للقراءة والتحميل من كتاب GoGermany للمستوى A1 (الفصول 1–3 مع شرح بالعربية
              والدارجة المغربية — بدون ورقة الحلول).
            </p>

            {/* Download-Button & Druck-Button direkt auf dem Deckblatt (gg-no-print) */}
            <div className="gg-no-print mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={book.pdfDownloadHref}
                target="_blank"
                rel="noopener"
                data-testid="leseprobe-a1-pdf-download-btn"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-5 text-sm font-semibold text-white transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Leseprobe als PDF herunterladen</span>
              </a>

              <button
                type="button"
                data-testid="leseprobe-a1-cover-print-btn"
                onClick={handlePrint}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-5 text-sm font-semibold text-stone-900 transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Buchansicht drucken / speichern</span>
              </button>
            </div>

            {/* Kompaktes klickbares Inhaltsverzeichnis für Kapitel 1–3 */}
            <div className="mt-7 w-full max-w-xl border-t border-stone-200 pt-5 text-left">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2">
                Inhaltsverzeichnis · Kapitel 1–3
              </p>
              <nav aria-label="Inhaltsverzeichnis Kapitel 1 bis 3" className="divide-y divide-stone-200">
                {book.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    data-testid={`a1-toc-kap-${ch.number}`}
                    onClick={() => jumpTo(`a1-kap-${ch.number}` as A1JumpTargetId)}
                    className="group flex w-full items-baseline justify-between gap-3 py-2.5 text-left hover:bg-[#FAF8F4] px-2 -mx-2 rounded-xs transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-bold tabular-nums text-[#B91C1C]">
                        0{ch.number}
                      </span>
                      <span className="font-['Playfair_Display',Georgia,serif] text-base font-bold text-stone-950 group-hover:text-[#B91C1C] transition-colors truncate">
                        {ch.title}
                      </span>
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-stone-500">
                      <span>Seite {ch.pageNumber}</span>
                      <ArrowRight className="gg-no-print h-3.5 w-3.5 text-stone-400 group-hover:text-[#B91C1C]" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Verlagsmetadaten */}
            <dl className="mt-6 grid w-full max-w-xl grid-cols-1 sm:grid-cols-3 gap-3 border-t border-stone-200 pt-4 text-left sm:text-center">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                  Prüfungsziele
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-stone-800">
                  {book.examTargets}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                  Autor
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-stone-800">
                  {book.author}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                  Webseite
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-stone-800">
                  {book.domain}
                </dd>
              </div>
            </dl>
          </div>
        </A1BookPage>

        {/* SEITEN 2–4: KAPITEL 1 BIS 3 (AUS band1-a1-kap1-3.json, OHNE LÖSUNGEN) */}
        {book.chapters.map((chapter) => (
          <ChapterPageCard
            key={chapter.id}
            chapter={chapter}
            totalPages={book.totalPages}
            domain={book.domain}
            author={book.author}
            noSolutionsNotice={book.noSolutionsNotice}
            noSolutionsNoticeAr={book.noSolutionsNoticeAr}
          />
        ))}

        {/* SEITE 5: DEZENTER CTA-BLOCK AM ENDE VON KAPITEL 3 */}
        <A1BookPage
          id="a1-cta"
          testId="leseprobe-a1-cta-block"
          pageNumber={book.ctaPage}
          totalPages={book.totalPages}
          runningRight="Vollständiger Kurs & Kontakt"
          domain={book.domain}
          author={book.author}
        >
          <div className="py-3 sm:py-6 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src={LOGO_SRC}
                alt="GoGermany — Prof. Khalid"
                referrerPolicy="no-referrer"
                className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-stone-200"
              />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B91C1C]">
                  GoGermany Sprachschule · {book.domain}
                </p>
                <p className="text-xs sm:text-sm text-stone-500">
                  Band 1–6 (A1 bis C2) · {book.author}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-stone-200 pt-4">
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 leading-snug">
                {book.ctaTitle}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-stone-700">
                Sichern Sie sich den vollständigen GoGermany-Kurs mit allen Lehrbuch-Bänden
                (A1–C2), separaten Lösungsblättern samt Erklärungen sowie gezieltem
                telc-, Goethe- und ÖSD-Prüfungstraining.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-['Cairo',sans-serif] text-sm leading-relaxed font-medium text-stone-700 text-right"
              >
                انضم إلى دورة GoGermany الكاملة للحصول على جميع مستويات الكتاب (A1–C2)، وأوراق
                الحلول والتصحيح، والتحضير الشامل لامتحانات telc و Goethe و ÖSD.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-stone-200 py-4 text-xs sm:text-sm text-stone-700">
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Komplettes Lehrbuch (A1–C2) mit DE/AR- &amp; Darija-Brücken</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Separate Lösungsblätter &amp; persönliche Korrekturen</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>telc, Goethe &amp; ÖSD Prüfungstraining</span>
              </div>
            </div>

            {/* Links zu Telegram / Kursanfrage / Login + PDF-Download */}
            <div className="gg-no-print flex flex-wrap items-center gap-3 pt-1">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="leseprobe-a1-cta-telegram"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-stone-900 hover:bg-stone-800 px-5 text-sm font-semibold text-white transition-colors"
              >
                <Send className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Telegram (Prof. Khalid)</span>
              </a>

              <button
                type="button"
                data-testid="leseprobe-a1-cta-inquiry"
                onClick={onOpenCourseInquiry}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Kursanfrage senden</span>
              </button>

              {!currentUser && (
                <button
                  type="button"
                  data-testid="leseprobe-a1-cta-login"
                  onClick={onOpenLogin}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-5 text-sm font-semibold text-stone-900 transition-colors cursor-pointer"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Login</span>
                </button>
              )}

              <a
                href={book.pdfDownloadHref}
                target="_blank"
                rel="noopener"
                data-testid="leseprobe-a1-cta-pdf-download"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-stone-300 bg-[#FAF8F4] hover:bg-stone-100 px-4 text-sm font-semibold text-stone-800 transition-colors"
              >
                <BookOpen className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Leseprobe als PDF herunterladen</span>
              </a>
            </div>

            {/* Druck- & PDF-Kontaktblock für Offline-Leser */}
            <div className="hidden print:block rounded-sm border border-stone-300 bg-[#FAF8F4] px-4 py-3.5 text-xs text-stone-800 space-y-1.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                Direkter Zugang · Kursanfrage, Login &amp; Telegram
              </p>
              <p>
                <span className="font-semibold text-stone-950">Webseite &amp; Login:</span>{' '}
                https://www.gogermany.club
              </p>
              <p>
                <span className="font-semibold text-stone-950">Online-Leseprobe:</span>{' '}
                https://www.gogermany.club/leseprobe-a1
              </p>
              <p>
                <span className="font-semibold text-stone-950">Telegram ({book.author}):</span>{' '}
                {telegramHref}
              </p>
            </div>
          </div>
        </A1BookPage>
      </main>
    </div>
  );
}

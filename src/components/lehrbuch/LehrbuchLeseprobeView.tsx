import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lock,
  LogIn,
  MessageSquare,
  Send,
  UserPlus,
} from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import type { UserProfile } from '../../types/account';
import {
  DEFAULT_CONTACT_SETTINGS,
  resolveTelegramHref,
} from '../../utils/contactConfig';
import {
  buildPublicLeseprobeBook,
  type PublicLeseprobeChapter,
} from '../../utils/lehrbuchLeseprobeLogic';
import { PUBLIC_ROUTE_PATHS } from '../../utils/publicRouteLogic';
import { LOGO_SRC } from '../BrandLogo';
import { DirectShareLinkButton } from '../common/DirectShareLinkButton';

interface LehrbuchLeseprobeViewProps {
  currentUser: UserProfile | null;
  onBackHome: () => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onOpenCourseInquiry: () => void;
}

type JumpTargetId =
  | 'leseprobe-cover'
  | 'leseprobe-toc'
  | 'leseprobe-kap-1'
  | 'leseprobe-kap-2'
  | 'leseprobe-kap-3'
  | 'leseprobe-cta';

interface BookPageSheetProps {
  id?: string;
  pageNumber: number;
  totalPages: number;
  runningHeaderRight?: string;
  showRunningHeader?: boolean;
  domain: string;
  author: string;
  testId?: string;
  children: ReactNode;
}

function BookPageSheet({
  id,
  pageNumber,
  totalPages,
  runningHeaderRight,
  showRunningHeader = true,
  domain,
  author,
  testId,
  children,
}: BookPageSheetProps) {
  return (
    <article
      id={id}
      data-testid={testId}
      className="relative mx-auto w-full max-w-[840px] scroll-mt-24 overflow-hidden rounded-sm border border-stone-200/90 bg-white text-stone-900 shadow-[0_14px_38px_rgba(28,25,23,0.06)]"
    >
      {/* Schwarz-Rot-Gold Verlags-Akzentlinie */}
      <div aria-hidden="true" className="flex h-[3px] w-full">
        <span className="flex-1 bg-[#111827]" />
        <span className="flex-1 bg-[#B91C1C]" />
        <span className="flex-1 bg-[#D97706]" />
      </div>

      {/* Dezentes Wasserzeichen im Hintergrund */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center opacity-[0.032]"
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

      <div className="relative z-10 flex min-h-full flex-col px-5 py-6 sm:px-11 sm:py-10">
        {showRunningHeader && (
          <header className="mb-6 flex items-center justify-between gap-3 border-b border-stone-200 pb-3 text-[11px] sm:text-xs text-stone-500">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={LOGO_SRC}
                alt="GoGermany Logo"
                referrerPolicy="no-referrer"
                className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-stone-300"
              />
              <span className="truncate font-semibold text-stone-700">
                <span className="sm:hidden">GoGermany · Band 1 (A1)</span>
                <span className="hidden sm:inline">GoGermany Lehrbuch · Band 1 (A1)</span>
              </span>
            </div>
            {runningHeaderRight && (
              <span className="shrink-0 font-medium text-stone-500 text-right">
                {runningHeaderRight}
              </span>
            )}
          </header>
        )}

        <div className="flex-1">{children}</div>

        {/* Fortlaufende Buch-Fußzeile mit Seitenzahl */}
        <footer className="mt-8 flex items-center justify-between gap-4 border-t border-stone-200 pt-3.5 text-[11px] sm:text-xs text-stone-500">
          <span className="truncate">
            {domain} · {author} · Kostenlose Leseprobe
          </span>
          <span
            data-testid={`leseprobe-page-num-${pageNumber}`}
            className="shrink-0 font-mono font-medium tabular-nums text-stone-700"
          >
            Seite {pageNumber} / {totalPages}
          </span>
        </footer>
      </div>
    </article>
  );
}

function SectionRuleHeading({
  letter,
  title,
  arabicTitle,
}: {
  letter: string;
  title: string;
  arabicTitle: string;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-stone-200 pb-2">
      <h3 className="flex items-baseline gap-2.5 font-['Playfair_Display',Georgia,serif] text-lg sm:text-xl font-bold tracking-tight text-stone-900">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
          Baustein {letter}
        </span>
        <span>{title}</span>
      </h3>
      <span
        dir="rtl"
        lang="ar"
        className="font-['Cairo',sans-serif] text-xs sm:text-sm font-semibold text-stone-500"
      >
        {arabicTitle}
      </span>
    </div>
  );
}

function formatBlankPrompt(prompt: string): string {
  return prompt.replace(/_{4,}/g, '_______________');
}

function ChapterSheets({
  chapter,
  totalPages,
  domain,
  author,
  solutionLockNotice,
  solutionLockNoticeAr,
}: {
  chapter: PublicLeseprobeChapter;
  totalPages: number;
  domain: string;
  author: string;
  solutionLockNotice: string;
  solutionLockNoticeAr: string;
}) {
  const chapterCode = String(chapter.chapterNumber).padStart(2, '0');
  const letterOptions = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* BUCHSEITE 1 DES KAPITELS: BAUSTEINE A, B & C */}
      <BookPageSheet
        id={`leseprobe-kap-${chapter.chapterNumber}`}
        testId={`leseprobe-chapter-${chapter.chapterNumber}-sheet-abc`}
        pageNumber={chapter.startPage}
        totalPages={totalPages}
        runningHeaderRight={`Kapitel ${chapter.chapterNumber} · ${chapter.title}`}
        domain={domain}
        author={author}
      >
        {/* Kapitel-Kopf im Verlagsstil */}
        <div className="mb-7 border-b border-stone-300 pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
              Band 1 · A1 · Kapitel {chapterCode}
            </span>
            <span className="font-mono text-xs tabular-nums text-stone-500">
              Bausteine A–C
            </span>
          </div>
          <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            {chapter.chapterNumber}. {chapter.title}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-stone-600 leading-relaxed">
            {chapter.subtitle}
          </p>
        </div>

        {/* BAUSTEIN A: EINSTIEG & MINI-DIALOG (DE/AR + DARIJA-BRÜCKE) */}
        <section className="mb-8 space-y-4">
          <SectionRuleHeading
            letter="A"
            title="Einstieg & Mini-Dialog"
            arabicTitle="المدخل والحوار التطبيقي"
          />

          <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-stone-800">
            <p>{chapter.introDe}</p>
            <p
              dir="rtl"
              lang="ar"
              className="font-['Cairo',sans-serif] text-sm sm:text-[15px] leading-relaxed text-stone-700 text-right"
            >
              {chapter.introAr}
            </p>
          </div>

          {/* Zweisprachige DE/AR- & Darija-Brücke */}
          <div
            data-testid={`leseprobe-kap-${chapter.chapterNumber}-darija`}
            className="rounded-sm border border-stone-200 bg-[#FAF8F4] px-4 py-3.5 space-y-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9A3412]">
              {chapter.darijaBridgeTitle}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-stone-700">
              {chapter.darijaBridgeDe}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="border-t border-stone-200/80 pt-2 font-['Cairo',sans-serif] text-sm leading-relaxed font-medium text-stone-900 text-right"
            >
              {chapter.darijaBridgeAr}
            </p>
          </div>

          {/* Lernziele */}
          <div className="pt-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 mb-2">
              Lernziele in diesem Kapitel
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700">
              {chapter.learningGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C]"
                    aria-hidden="true"
                  />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mini-Dialog */}
          <div className="pt-2">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-stone-600">
              Mini-Dialog · {chapter.dialogueTitle}
            </p>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {chapter.dialogue.map((line, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-5 py-2.5 text-sm"
                >
                  <div>
                    <span className="font-bold text-stone-950">{line.speaker}: </span>
                    <span className="text-stone-800">{line.de}</span>
                  </div>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-['Cairo',sans-serif] text-sm text-stone-600 text-right"
                  >
                    {line.ar}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAUSTEIN B: WORTSCHATZ-TABELLE (KORREKTE RTL-AUSRICHTUNG FÜR AR & DARIJA) */}
        <section className="mb-8 space-y-4">
          <SectionRuleHeading
            letter="B"
            title="Wortschatz & Redemittel"
            arabicTitle="المفردات والتعابير الأساسية"
          />

          {/* Desktop-Buch-Tabelle */}
          <div className="hidden sm:block overflow-hidden border border-stone-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF8F4] text-[11px] font-bold uppercase tracking-wider text-stone-600">
                  <th className="px-3.5 py-2.5 w-[24%]">Deutsch</th>
                  <th className="px-3.5 py-2.5 w-[34%]">Formen &amp; Beispiel</th>
                  <th
                    dir="rtl"
                    lang="ar"
                    className="px-3.5 py-2.5 w-[21%] text-right font-['Cairo',sans-serif] normal-case text-xs"
                  >
                    العربية (فصحى)
                  </th>
                  <th
                    dir="rtl"
                    lang="ar"
                    className="px-3.5 py-2.5 w-[21%] text-right font-['Cairo',sans-serif] normal-case text-xs"
                  >
                    الدارجة المغربية
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {chapter.vocabulary.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="px-3.5 py-2.5 font-semibold text-stone-950">
                      {row.term}
                      {row.forms && (
                        <span className="mt-0.5 block text-xs font-normal text-stone-500">
                          {row.forms}
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5 text-stone-700">{row.exampleDe}</td>
                    <td
                      dir="rtl"
                      lang="ar"
                      className="px-3.5 py-2.5 text-right font-['Cairo',sans-serif] font-medium text-stone-800"
                    >
                      {row.ar}
                    </td>
                    <td
                      dir="rtl"
                      lang="ar"
                      className="px-3.5 py-2.5 text-right font-['Cairo',sans-serif] font-medium text-[#9A3412]"
                    >
                      {row.darija}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Buchkarten (sauber gestapelt, kein horizontales Scrollen) */}
          <div className="sm:hidden divide-y divide-stone-200 border border-stone-200">
            {chapter.vocabulary.map((row, idx) => (
              <div key={idx} className="p-3.5 space-y-2 bg-white">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-stone-950">{row.term}</span>
                  {row.forms && (
                    <span className="text-xs text-stone-500 text-right">{row.forms}</span>
                  )}
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{row.exampleDe}</p>
                <div className="grid grid-cols-2 gap-3 border-t border-stone-100 pt-2">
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

          {/* Wichtige Redemittel */}
          <div className="pt-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-600">
              Wichtige Redemittel im Alltag
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-stone-200 pt-2.5 text-xs sm:text-sm">
              {chapter.phrases.map((phrase, idx) => (
                <div key={idx} className="pb-2 border-b border-stone-100 space-y-0.5">
                  <p className="font-semibold text-stone-900">{phrase.de}</p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-['Cairo',sans-serif] text-xs sm:text-sm text-stone-600 text-right"
                  >
                    {phrase.ar}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAUSTEIN C: GRAMMATIK IM KONTEXT */}
        <section className="space-y-4">
          <SectionRuleHeading
            letter="C"
            title="Grammatik im Kontext"
            arabicTitle="القواعد في السياق"
          />

          <div className="space-y-2">
            <h4 className="text-base font-bold text-stone-950">{chapter.grammarTitle}</h4>
            <p className="text-sm leading-relaxed text-stone-800">
              {chapter.grammarExplanationDe}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="font-['Cairo',sans-serif] text-sm leading-relaxed text-stone-700 text-right"
            >
              {chapter.grammarExplanationAr}
            </p>
          </div>

          {/* Merkformel */}
          <div className="border border-stone-200 bg-[#FAF8F4] px-4 py-2.5 font-mono text-xs sm:text-[13px] font-medium text-stone-900">
            <span className="mr-2 font-sans text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
              Regel:
            </span>
            {chapter.grammarFormula}
          </div>

          {/* Grammatik-Tabelle (Desktop-Tabelle + saubere mobile Ansicht) */}
          <div>
            <p className="mb-2 text-xs font-semibold text-stone-600">
              {chapter.grammarTable.title}
            </p>
            <div className="hidden sm:block overflow-hidden border border-stone-200">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#FAF8F4] text-stone-700">
                    {chapter.grammarTable.headers.map((header, idx) => (
                      <th key={idx} className="px-3 py-2 font-bold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {chapter.grammarTable.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-3 py-2 ${
                            cellIdx === 0
                              ? 'font-semibold text-stone-950 bg-stone-50/60'
                              : 'text-stone-700'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Grammatik-Karten (0px horizontaler Überlauf) */}
            <div className="sm:hidden divide-y divide-stone-200 border border-stone-200">
              {chapter.grammarTable.rows.map((row, rowIdx) => (
                <div key={rowIdx} className="p-3 space-y-1.5 text-xs">
                  <p className="font-bold text-stone-950">{row[0]}</p>
                  <div className="space-y-1">
                    {row.slice(1).map((cell, cellIdx) => (
                      <div
                        key={cellIdx}
                        className="flex items-baseline justify-between gap-2 text-stone-700"
                      >
                        <span className="text-stone-500">
                          {chapter.grammarTable.headers[cellIdx + 1]}:
                        </span>
                        <span className="font-medium text-right text-stone-900">{cell}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typische Stolperfallen */}
          <div className="pt-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-600">
              Typische Stolperfallen vermeiden
            </p>
            <div className="space-y-2">
              {chapter.stolperfallen.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-stone-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm space-y-1"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-stone-500 line-through">✗ {item.wrong}</span>
                    <span className="font-semibold text-emerald-800">✓ {item.correct}</span>
                  </div>
                  <p className="text-xs text-stone-600">{item.tipDe}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </BookPageSheet>

      {/* BUCHSEITE 2 DES KAPITELS: BAUSTEINE D (OHNE LÖSUNGEN) & E */}
      <BookPageSheet
        testId={`leseprobe-chapter-${chapter.chapterNumber}-sheet-de`}
        pageNumber={chapter.exercisePage}
        totalPages={totalPages}
        runningHeaderRight={`Kapitel ${chapter.chapterNumber} · Übungen & Prüfung`}
        domain={domain}
        author={author}
      >
        {/* BAUSTEIN D: ÜBUNGSTEIL (STRIKT OHNE LÖSUNGEN) */}
        <section
          data-testid={`leseprobe-kap-${chapter.chapterNumber}-exercises`}
          className="mb-8 space-y-5"
        >
          <SectionRuleHeading
            letter="D"
            title={`Übungsteil (${chapter.totalExercises} Schüleraufgaben)`}
            arabicTitle="التمارين التطبيقية (نسخة الطالب بدون حلول)"
          />

          {/* Klarer Hinweis: Lösungen ausgeblendet */}
          <div
            data-testid={`leseprobe-kap-${chapter.chapterNumber}-solution-lock`}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-xs sm:text-sm"
          >
            <div className="flex items-start sm:items-center gap-2.5 text-stone-800 font-medium">
              <Lock className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
              <span>{solutionLockNotice}</span>
            </div>
            <span
              dir="rtl"
              lang="ar"
              className="font-['Cairo',sans-serif] text-xs font-medium text-stone-600 text-right"
            >
              {solutionLockNoticeAr}
            </span>
          </div>

          {/* Alle 3 Übungsblöcke – ausschließlich Aufgabenstellungen */}
          <div className="space-y-6">
            {chapter.exercises.map((block) => (
              <div key={block.id} className="space-y-2.5">
                <div>
                  <h4 className="text-sm sm:text-[15px] font-bold text-stone-950">
                    {block.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600">{block.instruction}</p>
                </div>

                <ol className="space-y-2.5 text-xs sm:text-sm text-stone-800">
                  {block.items.map((item) => {
                    const numLabel = String(item.num).padStart(2, '0');
                    const isWritingTask =
                      block.kind === 'satzbau' ||
                      block.kind === 'fehlerkorrektur' ||
                      block.kind === 'umformung';

                    return (
                      <li
                        key={item.num}
                        className="border-b border-stone-100 pb-2.5 last:border-b-0"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-semibold tabular-nums text-stone-400 shrink-0">
                            {numLabel}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-2">
                            <p className="leading-relaxed text-stone-900">
                              {formatBlankPrompt(item.prompt)}
                            </p>

                            {item.options && item.options.length > 0 && (
                              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-stone-700">
                                {item.options.map((opt, optIdx) => (
                                  <span key={optIdx} className="inline-flex items-center gap-1.5">
                                    <span
                                      aria-hidden="true"
                                      className="inline-block h-3.5 w-3.5 border border-stone-400 bg-white"
                                    />
                                    <span className="font-mono text-xs font-semibold text-stone-500">
                                      {letterOptions[optIdx] ?? optIdx + 1})
                                    </span>
                                    <span>{opt}</span>
                                  </span>
                                ))}
                              </div>
                            )}

                            {isWritingTask && (
                              <div
                                aria-hidden="true"
                                className="h-5 border-b border-dotted border-stone-300"
                              />
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* BAUSTEIN E: SPRECH- & PRÜFUNGSAUFGABE */}
        <section className="space-y-4">
          <SectionRuleHeading
            letter="E"
            title="Sprech- & Prüfungsaufgabe"
            arabicTitle="التحدث والتدريب على الامتحان"
          />

          <p className="font-mono text-xs font-semibold text-[#B91C1C]">
            Prüfungsformat: {chapter.examBridge.examName}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Sprechen */}
            <div className="border border-stone-200 bg-[#FAF8F4] p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-stone-950">1. Sprechen (Partneraufgabe)</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-800">
                {chapter.examBridge.speakingTaskDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-['Cairo',sans-serif] text-xs sm:text-sm leading-relaxed text-stone-600 text-right"
              >
                {chapter.examBridge.speakingTaskAr}
              </p>
              <ul className="border-t border-stone-200 pt-2.5 space-y-1 text-xs text-stone-700">
                {chapter.examBridge.speakingChecklist.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-stone-400">
                      □
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schreiben */}
            <div className="border border-stone-200 bg-[#FAF8F4] p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-stone-950">2. Schreiben (Prüfungsimpuls)</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-800">
                {chapter.examBridge.writingTaskDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-['Cairo',sans-serif] text-xs sm:text-sm leading-relaxed text-stone-600 text-right"
              >
                {chapter.examBridge.writingTaskAr}
              </p>
              <ul className="border-t border-stone-200 pt-2.5 space-y-1 text-xs text-stone-700">
                {chapter.examBridge.writingChecklist.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-stone-400">
                      □
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {chapter.examBridge.examTips.length > 0 && (
            <div className="border-t border-stone-200 pt-3 text-xs sm:text-sm text-stone-700">
              <span className="font-bold text-stone-950">Prüfungstipp: </span>
              {chapter.examBridge.examTips[0]}
            </div>
          )}
        </section>
      </BookPageSheet>
    </div>
  );
}

export function LehrbuchLeseprobeView({
  currentUser,
  onBackHome,
  onOpenLogin,
  onOpenRegister,
  onOpenCourseInquiry,
}: LehrbuchLeseprobeViewProps) {
  const book = useMemo(() => buildPublicLeseprobeBook(), []);
  const [activeJump, setActiveJump] = useState<JumpTargetId>('leseprobe-cover');

  const telegramHref =
    resolveTelegramHref(DEFAULT_CONTACT_SETTINGS.telegram) ?? 'https://t.me/ProfKhalidde';

  const jumpTo = (targetId: JumpTargetId) => {
    setActiveJump(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems: Array<{ id: JumpTargetId; label: string }> = useMemo(
    () => [
      { id: 'leseprobe-cover', label: 'Deckblatt' },
      { id: 'leseprobe-toc', label: 'Inhalt' },
      { id: 'leseprobe-kap-1', label: 'Kap. 1' },
      { id: 'leseprobe-kap-2', label: 'Kap. 2' },
      { id: 'leseprobe-kap-3', label: 'Kap. 3' },
      { id: 'leseprobe-cta', label: 'Vollversion' },
    ],
    []
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const ids: JumpTargetId[] = [
      'leseprobe-cover',
      'leseprobe-toc',
      'leseprobe-kap-1',
      'leseprobe-kap-2',
      'leseprobe-kap-3',
      'leseprobe-cta',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveJump(visible[0].target.id as JumpTargetId);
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

  return (
    <div
      data-testid="lehrbuch-leseprobe-view"
      className="min-h-screen bg-[#F3EFE7] text-stone-900"
    >
      {/* KOMPAKTE 3-ZONEN VERLAGS-NAVIGATIONSLEISTE */}
      <header
        data-testid="leseprobe-topbar"
        className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF8F4]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Zone 1: Rückweg & GoGermany Buchmarke */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-testid="leseprobe-back-home-btn"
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
                Leseprobe · Band 1 (A1)
              </span>
            </div>
          </div>

          {/* Zone 2: Kapitel-Schnellnavigation (Desktop) */}
          <nav
            aria-label="Kapitel-Navigation der Leseprobe"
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

          {/* Zone 3: Direktlink & Hauptaktion */}
          <div className="flex items-center gap-2 shrink-0">
            <DirectShareLinkButton
              path={PUBLIC_ROUTE_PATHS.leseprobe}
              shareTitle="GoGermany · Lehrbuch Leseprobe (Band 1 · A1)"
              variant="warm"
              size="sm"
              showShareButton
              hideLabelOnMobile
              testId="leseprobe-copy-link-btn"
            />
            {currentUser ? (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-stone-900 hover:bg-stone-800 px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Zur Plattform</span>
              </button>
            ) : (
              <button
                type="button"
                data-testid="leseprobe-header-login-btn"
                onClick={onOpenLogin}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-stone-900 hover:bg-stone-800 px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Anmelden</span>
              </button>
            )}
          </div>
        </div>

        {/* Kompakte mobile Kapitel-Schnellnavigation */}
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
        {/* SEITE 1: DECKBLATT */}
        <BookPageSheet
          id="leseprobe-cover"
          testId="leseprobe-cover-page"
          pageNumber={book.coverPage}
          totalPages={book.totalPages}
          showRunningHeader={false}
          domain={book.domain}
          author={book.author}
        >
          <div className="flex flex-col items-center text-center py-3 sm:py-6">
            {/* Rundes GoGermany-Logo */}
            <img
              src={LOGO_SRC}
              alt="GoGermany — Prof. Khalid"
              referrerPolicy="no-referrer"
              className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover ring-2 ring-stone-200 shadow-sm"
            />

            <p className="mt-4 sm:mt-5 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              {book.subtitle}
            </p>

            <h1 className="mt-3 max-w-2xl font-['Playfair_Display',Georgia,serif] font-bold tracking-tight text-stone-950 text-balance">
              <span className="block text-3xl sm:text-[42px] leading-[1.12]">
                GoGermany Lehrbuch
              </span>
              <span className="mt-1.5 block text-xl sm:text-[28px] font-semibold leading-[1.22] text-stone-800">
                Band 1 (A1) – Einstieg in die deutsche Sprache
              </span>
            </h1>

            {/* Feine Schwarz-Rot-Gold Trennlinie */}
            <div aria-hidden="true" className="mt-5 flex h-[3px] w-32 overflow-hidden">
              <span className="flex-1 bg-[#111827]" />
              <span className="flex-1 bg-[#B91C1C]" />
              <span className="flex-1 bg-[#D97706]" />
            </div>

            <p className="mt-5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-stone-600">
              Systematischer Grundkurs Deutsch für Lernende mit arabischer und
              marokkanisch-arabischer (Darija) Sprachbrücke — mit Dialogen, Wortschatz,
              Grammatik, Schüleraufgaben und Prüfungstraining.
            </p>

            <p
              dir="rtl"
              lang="ar"
              className="mt-2 max-w-xl font-['Cairo',sans-serif] text-sm sm:text-[15px] leading-relaxed font-medium text-stone-600"
            >
              نموذج مجاني للقراءة من كتاب GoGermany التعليمي (المستوى A1 · الفصول 1–3) مع شرح
              بالعربية والدارجة المغربية وتمارين تطبيقية للطلبة.
            </p>

            {/* Buch-Impressum / Verlagsdaten */}
            <dl className="mt-6 sm:mt-7 grid w-full max-w-xl grid-cols-1 sm:grid-cols-3 gap-4 border-y border-stone-200 py-4 text-left sm:text-center">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                  Prüfungsziele
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-stone-900">
                  {book.examTargets}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                  Autor
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-stone-900">
                  {book.author}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                  Offizielle Plattform
                </dt>
                <dd className="mt-1 font-mono text-xs sm:text-sm font-semibold text-stone-900">
                  {book.domain}
                </dd>
              </div>
            </dl>

            {/* Direkter Einstieg in Buch & Inhaltsverzeichnis */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                data-testid="leseprobe-start-reading-btn"
                onClick={() => jumpTo('leseprobe-kap-1')}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-stone-900 hover:bg-stone-800 px-5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Kapitel 1 lesen</span>
              </button>
              <button
                type="button"
                data-testid="leseprobe-jump-toc-btn"
                onClick={() => jumpTo('leseprobe-toc')}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-5 text-sm font-semibold text-stone-800 transition-colors cursor-pointer"
              >
                <span>Inhaltsverzeichnis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </BookPageSheet>

        {/* SEITE 2: KLICKBARES INHALTSVERZEICHNIS (KAPITEL 1–3) */}
        <BookPageSheet
          id="leseprobe-toc"
          testId="leseprobe-toc-page"
          pageNumber={book.tocPage}
          totalPages={book.totalPages}
          runningHeaderRight="Inhaltsverzeichnis"
          domain={book.domain}
          author={book.author}
        >
          <div className="space-y-6">
            <div className="border-b border-stone-300 pb-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B91C1C]">
                Übersicht · Kostenlose Leseprobe
              </p>
              <h2 className="mt-1.5 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold text-stone-950">
                Inhaltsverzeichnis (Kapitel 1–3)
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Klicken Sie auf ein Kapitel, um direkt zur entsprechenden Buchseite zu springen.
              </p>
            </div>

            <nav aria-label="Inhaltsverzeichnis Kapitel 1 bis 3" className="divide-y divide-stone-200">
              {book.chapters.map((chapter) => {
                const targetId = `leseprobe-kap-${chapter.chapterNumber}` as JumpTargetId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    data-testid={`leseprobe-toc-kap-${chapter.chapterNumber}`}
                    onClick={() => jumpTo(targetId)}
                    className="group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors hover:bg-[#FAF8F4] px-2 -mx-2 rounded-xs cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-bold tabular-nums text-[#B91C1C]">
                          0{chapter.chapterNumber}
                        </span>
                        <span className="font-['Playfair_Display',Georgia,serif] text-lg sm:text-xl font-bold text-stone-950 group-hover:text-[#B91C1C] transition-colors">
                          {chapter.title}
                        </span>
                      </div>
                      <p className="mt-1 pl-7 text-xs sm:text-sm text-stone-600">
                        {chapter.subtitle}
                      </p>
                      <p className="mt-1 pl-7 font-mono text-[11px] text-stone-500">
                        Bausteine A–E · {chapter.totalExercises} Schüleraufgaben · ohne Lösungen
                      </p>
                    </div>

                    <div className="hidden sm:block flex-1 max-w-[120px] border-b border-dotted border-stone-300" />

                    <span className="shrink-0 font-mono text-xs sm:text-sm font-semibold tabular-nums text-stone-700 group-hover:text-stone-950">
                      S. {chapter.startPage}–{chapter.exercisePage}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                data-testid="leseprobe-toc-cta"
                onClick={() => jumpTo('leseprobe-cta')}
                className="group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors hover:bg-[#FAF8F4] px-2 -mx-2 rounded-xs cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-stone-400">++</span>
                    <span className="font-['Playfair_Display',Georgia,serif] text-base sm:text-lg font-bold text-stone-900 group-hover:text-[#B91C1C] transition-colors">
                      Komplettes Lehrbuch (A1–C2) &amp; Lösungsblätter sichern
                    </span>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs sm:text-sm font-semibold tabular-nums text-stone-600">
                  S. {book.ctaPage}
                </span>
              </button>
            </nav>

            {/* Aufbau jedes Kapitels */}
            <div className="border-t border-stone-200 pt-5 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-500">
                Fester Aufbau jedes Kapitels (5 Bausteine)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-stone-700">
                <p>
                  <strong className="font-mono text-[#B91C1C]">A.</strong> Einstieg, Mini-Dialog &amp; DE/AR/Darija-Brücke
                </p>
                <p>
                  <strong className="font-mono text-[#B91C1C]">B.</strong> Wortschatz-Tabelle (Deutsch · Arabisch · Darija)
                </p>
                <p>
                  <strong className="font-mono text-[#B91C1C]">C.</strong> Grammatik im Kontext &amp; typische Stolperfallen
                </p>
                <p>
                  <strong className="font-mono text-[#B91C1C]">D.</strong> Übungsteil (Schüleraufgaben ohne Lösungen)
                </p>
                <p className="sm:col-span-2">
                  <strong className="font-mono text-[#B91C1C]">E.</strong> Sprech- &amp; Prüfungsaufgabe (telc / Goethe / ÖSD)
                </p>
              </div>
            </div>
          </div>
        </BookPageSheet>

        {/* SEITEN 3–8: KAPITEL 1 BIS 3 */}
        {book.chapters.map((chapter) => (
          <ChapterSheets
            key={chapter.id}
            chapter={chapter}
            totalPages={book.totalPages}
            domain={book.domain}
            author={book.author}
            solutionLockNotice={book.solutionLockNotice}
            solutionLockNoticeAr={book.solutionLockNoticeAr}
          />
        ))}

        {/* SEITE 9: DEZENTER CONVERSION-CTA AM ENDE VON KAPITEL 3 */}
        <BookPageSheet
          id="leseprobe-cta"
          testId="leseprobe-cta-banner"
          pageNumber={book.ctaPage}
          totalPages={book.totalPages}
          runningHeaderRight="Gesamtausgabe & Kursanmeldung"
          domain={book.domain}
          author={book.author}
        >
          <div className="py-4 sm:py-8 space-y-6">
            <div className="flex items-center gap-3.5">
              <img
                src={LOGO_SRC}
                alt="GoGermany — Prof. Khalid"
                referrerPolicy="no-referrer"
                className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-stone-200"
              />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B91C1C]">
                  Ende der kostenlosen Leseprobe · Band 1 (A1)
                </p>
                <p className="text-xs sm:text-sm text-stone-500">
                  GoGermany Sprachschule · {book.author} · {book.domain}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-stone-200 pt-5">
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 leading-snug">
                {book.ctaHeadline}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                Im vollständigen GoGermany-Kurs erhalten Sie alle 6 Bände (A1 bis C2), die
                separaten Lösungsblätter mit Erklärungen zu allen Aufgaben sowie systematisches
                Prüfungstraining für telc, Goethe-Zertifikat und ÖSD.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-['Cairo',sans-serif] text-sm sm:text-[15px] leading-relaxed font-medium text-stone-700 text-right"
              >
                احصل على سلسلة كتب GoGermany الكاملة (من A1 إلى C2) مع أوراق الحلول والتصحيح
                والتحضير الشامل لامتحانات telc و Goethe و ÖSD تحت إشراف الأستاذ خالد.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-stone-200 py-4 text-xs sm:text-sm text-stone-700">
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Komplette Lehrbuch-Reihe Band 1–6 (A1 bis C2)</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Alle Lösungsblätter &amp; Korrekturen im Kurs</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>telc, Goethe &amp; ÖSD Modellprüfungen</span>
              </div>
            </div>

            {/* Aktionen: Kursanfrage / Telegram / Anmeldung */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                data-testid="leseprobe-cta-inquiry-btn"
                onClick={onOpenCourseInquiry}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] px-5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Kursanfrage senden</span>
              </button>

              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="leseprobe-cta-telegram-link"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-stone-300 bg-white hover:bg-stone-50 px-5 text-sm font-semibold text-stone-900 transition-colors"
              >
                <Send className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Telegram (Prof. Khalid)</span>
              </a>

              {!currentUser && (
                <button
                  type="button"
                  data-testid="leseprobe-cta-register-btn"
                  onClick={onOpenRegister}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-stone-900 hover:bg-stone-800 px-5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Jetzt anmelden</span>
                </button>
              )}
            </div>
          </div>
        </BookPageSheet>
      </main>
    </div>
  );
}

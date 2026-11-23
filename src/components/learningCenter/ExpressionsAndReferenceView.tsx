import { useState } from 'react';
import { AlertTriangle, ClipboardCheck, Volume2 } from 'lucide-react';
import {
  IDIOM_SUBCATEGORIES,
  REDEMITTEL_FUNCTIONS,
} from '../../data/learningCenter/expressionsData';
import type {
  BilingualDisplayMode,
  IdiomSubcategory,
  LearningCenterLevel,
  RedemittelFunctionId,
  VerbTypeCategory,
} from '../../types/learningCenter';
import {
  ALL_IDIOM_ENTRIES,
  ALL_PREPOSITION_ENTRIES,
  ALL_REDEMITTEL_ENTRIES,
  ALL_VERB_ENTRIES,
} from '../../utils/learningCenterQuiz';
import { speakGermanText } from './LearningCenterSpeech';

interface ExpressionsAndReferenceViewProps {
  section: 'redewendungen' | 'redemittel' | 'verben' | 'praepositionen';
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  onStartRelatedQuiz: (mode: 'verb-conjugation' | 'grammar' | 'mixed') => void;
}

const VERB_TYPE_FILTERS: (VerbTypeCategory | 'alle')[] = [
  'alle',
  'regelmäßig',
  'unregelmäßig',
  'trennbar',
  'untrennbar',
  'reflexiv',
  'mit Präposition',
  'Modalverb',
  'Funktionsverbgefüge',
  'gehoben',
];

export function ExpressionsAndReferenceView({
  section,
  level,
  displayMode,
  onStartRelatedQuiz,
}: ExpressionsAndReferenceViewProps) {
  const [idiomSub, setIdiomSub] = useState<IdiomSubcategory | 'alle'>('alle');
  const [redemittelFn, setRedemittelFn] = useState<RedemittelFunctionId | 'alle'>('alle');
  const [verbTypeFilter, setVerbTypeFilter] = useState<VerbTypeCategory | 'alle'>('alle');
  const [showAllLevels, setShowAllLevels] = useState(false);

  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  if (section === 'redewendungen') {
    const base = showAllLevels
      ? ALL_IDIOM_ENTRIES
      : ALL_IDIOM_ENTRIES.filter((item) => item.level === level);
    const items =
      idiomSub === 'alle' ? base : base.filter((item) => item.subcategory === idiomSub);

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Deutsche Redewendungen · Niveau {level}
              </h2>
              <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                التعابير الاصطلاحية ولغة الحياة اليومية والأمثال الألمانية مع الشرح والمثال (A1–C2)
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showAllLevels}
                onChange={(e) => setShowAllLevels(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Alle Niveaus A1–C2 anzeigen</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setIdiomSub('alle')}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                idiomSub === 'alle'
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Alle Kategorien
            </button>
            {IDIOM_SUBCATEGORIES.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setIdiomSub(sub.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  idiomSub === sub.id
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {sub.labelDe}
              </button>
            ))}
          </div>
        </section>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              Für diese Unterkategorie gibt es Einträge auf anderen Niveaus.
            </p>
            <button
              type="button"
              onClick={() => setShowAllLevels(true)}
              className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white"
            >
              Alle Niveaus A1–C2 einblenden
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item) => {
              const subMeta = IDIOM_SUBCATEGORIES.find((s) => s.id === item.subcategory);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {item.level} · {subMeta?.labelDe}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakGermanText(`${item.expressionDe}. ${item.exampleDe}`)}
                      aria-label={`Redewendung ${item.expressionDe} anhören`}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Audio</span>
                    </button>
                  </div>

                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    {showDe && (
                      <h3 dir="ltr" lang="de" className="text-base font-bold text-slate-950">
                        „{item.expressionDe}“
                      </h3>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-base font-bold text-[#0B1426]">
                        {item.meaningAr}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-xs text-slate-500">
                        الترجمة الحرفية: {item.literalAr}
                      </p>
                    )}
                    {showAr && item.darijaMeaning && (
                      <p dir="rtl" lang="ar" className="text-xs font-medium text-amber-800">
                        بالدارجة: {item.darijaMeaning}
                      </p>
                    )}
                  </div>

                  {showDe && (
                    <div dir="ltr" lang="de" className="space-y-1 text-xs text-slate-700">
                      <p>
                        <strong>Bedeutung:</strong> {item.meaningDe}
                      </p>
                      {item.standardEquivalentDe && (
                        <p className="text-slate-600">
                          <strong>Standardsprache:</strong> {item.standardEquivalentDe}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="rounded-xl bg-slate-50 p-3 space-y-1.5">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm text-slate-900">
                        {item.exampleDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
                        {item.exampleAr}
                      </p>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    {showDe && (
                      <p dir="ltr" lang="de">
                        <strong>Praxistipp:</strong> {item.usageTipDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar">
                        {item.usageTipAr}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (section === 'redemittel') {
    const base = showAllLevels
      ? ALL_REDEMITTEL_ENTRIES
      : ALL_REDEMITTEL_ENTRIES.filter((item) => item.level === level);
    const items =
      redemittelFn === 'alle' ? base : base.filter((item) => item.funcId === redemittelFn);

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Redemittel-Bibliothek · Niveau {level}
              </h2>
              <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                العبارات والتعبيرات الجاهزة للنقاش، إبداء الرأي، العروض التقديمية وكتابة الإيميلات (A1–C2)
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showAllLevels}
                onChange={(e) => setShowAllLevels(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Alle Niveaus A1–C2 anzeigen</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setRedemittelFn('alle')}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                redemittelFn === 'alle'
                  ? 'border-[#0B1426] bg-[#0B1426] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Alle 12 Funktionen
            </button>
            {REDEMITTEL_FUNCTIONS.map((fn) => (
              <button
                key={fn.id}
                type="button"
                onClick={() => setRedemittelFn(fn.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  redemittelFn === fn.id
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {fn.labelDe}
              </button>
            ))}
          </div>
        </section>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              Für diese Funktion sind Redemittel auf weiteren Niveaus verfügbar.
            </p>
            <button
              type="button"
              onClick={() => setShowAllLevels(true)}
              className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white"
            >
              Alle Niveaus A1–C2 einblenden
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item) => {
              const fnMeta = REDEMITTEL_FUNCTIONS.find((f) => f.id === item.funcId);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {item.level} · {fnMeta?.labelDe} · Register: {item.register}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakGermanText(item.exampleDe)}
                      aria-label={`Beispiel zu ${item.phraseDe} anhören`}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Audio</span>
                    </button>
                  </div>

                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    {showDe && (
                      <h3 dir="ltr" lang="de" className="text-base font-bold text-slate-950">
                        {item.phraseDe}
                      </h3>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm font-bold text-[#0B1426]">
                        {item.meaningAr}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3 space-y-1.5">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm text-slate-900">
                        {item.exampleDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
                        {item.exampleAr}
                      </p>
                    )}
                  </div>

                  {(item.tipDe || item.tipAr) && (
                    <div className="text-xs text-slate-600 space-y-1">
                      {showDe && item.tipDe && (
                        <p dir="ltr" lang="de">
                          <strong>Hinweis:</strong> {item.tipDe}
                        </p>
                      )}
                      {showAr && item.tipAr && (
                        <p dir="rtl" lang="ar">
                          {item.tipAr}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (section === 'verben') {
    const baseVerbs = showAllLevels
      ? ALL_VERB_ENTRIES
      : ALL_VERB_ENTRIES.filter((v) => v.level === level);
    const verbs =
      verbTypeFilter === 'alle'
        ? baseVerbs
        : baseVerbs.filter((v) => v.verbType === verbTypeFilter);

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Verben und Konjugation · Niveau {level}
              </h2>
              <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                أهم الأفعال الألمانية (A1–C2) مع التصريف الكامل، الماضي، Plusquamperfekt، وحروف الجر المرتبطة بها
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAllLevels}
                  onChange={(e) => setShowAllLevels(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Alle Niveaus A1–C2</span>
              </label>
              <button
                type="button"
                onClick={() => onStartRelatedQuiz('verb-conjugation')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition whitespace-nowrap shrink-0"
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span>Verbkonjugation testen</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {VERB_TYPE_FILTERS.map((vt) => (
              <button
                key={vt}
                type="button"
                onClick={() => setVerbTypeFilter(vt)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  verbTypeFilter === vt
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {vt === 'alle' ? 'Alle Verbarten' : vt}
              </button>
            ))}
          </div>
        </section>

        {verbs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              Für diese Verbart gibt es Einträge auf anderen Niveaus.
            </p>
            <button
              type="button"
              onClick={() => setShowAllLevels(true)}
              className="rounded-lg bg-[#0B1426] px-4 py-2 text-xs font-semibold text-white"
            >
              Alle Niveaus A1–C2 einblenden
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {verbs.map((verb) => (
              <article
                key={verb.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">
                      {verb.level} · {verb.verbType}
                      {verb.auxiliaryVerb ? ` · Hilfsverb: ${verb.auxiliaryVerb}` : ''}
                      {verb.prepositionCase ? ` · ${verb.prepositionCase}` : ''}
                    </p>
                    {showDe && (
                      <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950">
                        {verb.infinitive}
                      </h3>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm font-bold text-[#0B1426]">
                        {verb.arTranslation}
                      </p>
                    )}
                    {showAr && verb.darijaTranslation && (
                      <p dir="rtl" lang="ar" className="text-xs font-medium text-amber-800">
                        بالدارجة: {verb.darijaTranslation}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakGermanText(
                        `${verb.infinitive}, ${verb.praeteritum}, ${verb.perfekt}. ${verb.exampleDe}`
                      )
                    }
                    aria-label={`Verb ${verb.infinitive} anhören`}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Audio</span>
                  </button>
                </div>

                {/* 6-Person Conjugation Grid */}
                <div
                  dir="ltr"
                  lang="de"
                  className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-3"
                >
                  <div>
                    <span className="text-slate-500">ich </span>
                    <strong className="text-slate-900">{verb.conjugation.ich}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">du </span>
                    <strong className="text-slate-900">{verb.conjugation.du}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">er/sie </span>
                    <strong className="text-slate-900">{verb.conjugation.erSieEs}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">wir </span>
                    <strong className="text-slate-900">{verb.conjugation.wir}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">ihr </span>
                    <strong className="text-slate-900">{verb.conjugation.ihr}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">sie/Sie </span>
                    <strong className="text-slate-900">{verb.conjugation.sieSie}</strong>
                  </div>
                </div>

                <div
                  dir="ltr"
                  lang="de"
                  className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-700"
                >
                  <span>
                    <strong>Präteritum:</strong> {verb.praeteritum}
                  </span>
                  <span>
                    <strong>Perfekt:</strong> {verb.perfekt}
                  </span>
                  {verb.plusquamperfekt && (
                    <span>
                      <strong>Plusquamperfekt:</strong> {verb.plusquamperfekt}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-sm text-slate-900">
                      {verb.exampleDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
                      {verb.exampleAr}
                    </p>
                  )}
                </div>

                {verb.commonMistake && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Typischer Fehler · خطأ شائع</span>
                    </div>
                    <p dir="ltr" lang="de" className="text-rose-700 line-through">
                      ✗ {verb.commonMistake.wrong}
                    </p>
                    <p dir="ltr" lang="de" className="font-semibold text-emerald-800">
                      ✓ {verb.commonMistake.correct}
                    </p>
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-slate-700">
                        {verb.commonMistake.explanationDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-slate-700">
                        {verb.commonMistake.explanationAr}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Präpositionen
  const preps = ALL_PREPOSITION_ENTRIES.filter((p) => p.level === level);
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Präpositionen und Kasus · Niveau {level}
          </h2>
          <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
            حروف الجر وحالاتها الإعرابية (Akkusativ / Dativ / Wechselpräpositionen / Genitiv) مع الأمثلة وتصحيح الأخطاء
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartRelatedQuiz('grammar')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition whitespace-nowrap shrink-0"
        >
          <ClipboardCheck className="h-3.5 w-3.5" />
          <span>Präpositionen üben</span>
        </button>
      </section>

      <div className="grid grid-cols-1 gap-4">
        {preps.map((prep) => (
          <article
            key={prep.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <p className="text-xs font-semibold text-[#C81E1E]">
                  {prep.level} · {prep.governedCase}
                </p>
                <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950 mt-0.5">
                  {prep.preposition}
                </h3>
              </div>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-base font-bold text-[#0B1426]">
                  {prep.meaningAr}
                </p>
              )}
            </div>

            <div
              className={`grid gap-3 ${
                displayMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {showDe && (
                <div dir="ltr" lang="de" className="space-y-1 text-sm text-slate-800">
                  <p className="font-semibold">{prep.meaningDe}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">{prep.ruleDe}</p>
                </div>
              )}
              {showAr && (
                <div dir="rtl" lang="ar" className="space-y-1 text-sm text-slate-800">
                  <p className="text-xs text-slate-700 leading-loose">{prep.ruleAr}</p>
                </div>
              )}
            </div>

            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
              {prep.examples.map((ex, i) => (
                <div
                  key={`${prep.id}-ex-${i}`}
                  className="p-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1 flex-1">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm font-medium text-slate-900">
                        {ex.de}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
                        {ex.ar}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGermanText(ex.de)}
                    aria-label={`Beispielsatz anhören: ${ex.de}`}
                    className="inline-flex items-center gap-1 self-start sm:self-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] shrink-0"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Audio</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Häufiger Fehler · خطأ شائع</span>
              </div>
              <p dir="ltr" lang="de" className="text-rose-700 line-through">
                ✗ {prep.commonMistake.wrong}
              </p>
              <p dir="ltr" lang="de" className="font-semibold text-emerald-800">
                ✓ {prep.commonMistake.correct}
              </p>
              {showDe && (
                <p dir="ltr" lang="de" className="text-slate-700">
                  {prep.commonMistake.explanationDe}
                </p>
              )}
              {showAr && (
                <p dir="rtl" lang="ar" className="text-slate-700">
                  {prep.commonMistake.explanationAr}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

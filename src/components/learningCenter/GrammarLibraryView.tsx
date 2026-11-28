import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  GitCompare,
  Lightbulb,
  ListTree,
  RotateCcw,
  Star,
  StickyNote,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  BilingualDisplayMode,
  InlinePracticeItem,
  LearningCenterLevel,
} from '../../types/learningCenter';
import { ALL_GRAMMAR_TOPICS } from '../../utils/learningCenterQuiz';
import { getNextLessonInfo } from '../../utils/learningPathLogic';
import { BidiArabicText } from './BidiArabicText';
import { speakGermanText } from './LearningCenterSpeech';

interface GrammarLibraryViewProps {
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  completedTopicIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  highlightedItemId?: string | null;
  onToggleComplete: (topicId: string) => void;
  onToggleFavorite: (topicId: string) => void;
  onSaveNote: (topicId: string, note: string) => void;
  onStartGrammarQuiz: () => void;
  onOpenSubReference?: (cat: 'praepositionen' | 'satzbau') => void;
}

export function GrammarLibraryView({
  level,
  displayMode,
  completedTopicIds,
  favoriteIds,
  notesByTopicId,
  highlightedItemId,
  onToggleComplete,
  onToggleFavorite,
  onSaveNote,
  onStartGrammarQuiz,
  onOpenSubReference,
}: GrammarLibraryViewProps) {
  const topics = ALL_GRAMMAR_TOPICS.filter((t) => t.level === level);
  const [selectedId, setSelectedId] = useState<string>(topics[0]?.id ?? '');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const lessonContentRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const targetFromHighlight =
      highlightedItemId && topics.some((t) => t.id === highlightedItemId)
        ? highlightedItemId
        : topics[0]?.id ?? '';
    setSelectedId(targetFromHighlight);
    setAnswers({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    setNoteOpen(false);
  }, [level, highlightedItemId]);

  const activeTopic = topics.find((t) => t.id === selectedId) ?? topics[0];
  if (!activeTopic) return null;

  const isCompleted = completedTopicIds.includes(activeTopic.id);
  const isFavorite = favoriteIds.includes(activeTopic.id);
  const hasNote = Boolean(notesByTopicId[activeTopic.id]);
  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const nextLessonInfo = getNextLessonInfo(
    topics.map((t) => t.id),
    activeTopic.id
  );
  const nextTopic = nextLessonInfo.nextId
    ? topics.find((t) => t.id === nextLessonInfo.nextId) ?? null
    : null;

  const scrollToLessonContent = () => {
    window.requestAnimationFrame(() => {
      lessonContentRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const handleSelectTopic = (id: string) => {
    setSelectedId(id);
    setAnswers({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    setNoteOpen(false);
    scrollToLessonContent();
  };

  const handleToggleNote = () => {
    if (!noteOpen) {
      setNoteDraft(notesByTopicId[activeTopic.id] ?? '');
      setNoteSaved(false);
    }
    setNoteOpen((o) => !o);
  };

  const handleSaveNoteClick = () => {
    onSaveNote(activeTopic.id, noteDraft);
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  const quizScore = activeTopic.quizItems.reduce(
    (acc, q) => acc + (quizAnswers[q.id] === q.correctAnswer ? 1 : 0),
    0
  );

  const renderInlinePracticeCard = (
    item: InlinePracticeItem,
    index: number,
    selectedMap: Record<string, string>,
    onPick: (id: string, option: string) => void,
    revealImmediately: boolean
  ) => {
    const picked = selectedMap[item.id];
    const showResult = revealImmediately ? Boolean(picked) : quizSubmitted;
    const isCorrect = picked === item.correctAnswer;

    return (
      <div
        key={item.id}
        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
      >
        <div className="space-y-1">
          {showDe && (
            <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
              {index + 1}. {item.promptDe}
            </p>
          )}
          {showAr && (
            <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
              {item.promptAr}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {item.options.map((opt) => {
            const isPicked = picked === opt;
            const isAnswer = opt === item.correctAnswer;
            let stateClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]/40 hover:bg-slate-50';
            if (showResult) {
              if (isAnswer) {
                stateClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
              } else if (isPicked && !isAnswer) {
                stateClasses = 'border-rose-400 bg-rose-50 text-rose-900';
              } else {
                stateClasses = 'border-slate-200 bg-white/70 text-slate-500';
              }
            } else if (isPicked) {
              stateClasses = 'border-[#0B1426] bg-[#0B1426] text-white font-semibold';
            }

            return (
              <button
                key={opt}
                type="button"
                dir="ltr"
                lang="de"
                onClick={() => onPick(item.id, opt)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${stateClasses}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div
            className={`rounded-lg border p-3 text-xs space-y-1.5 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
                : 'border-rose-200 bg-rose-50/90 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Richtig! · إجابة صحيحة</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  <span>
                    Lösung: <strong dir="ltr">{item.correctAnswer}</strong>
                  </span>
                </>
              )}
            </div>
            {showDe && (
              <p dir="ltr" lang="de" className="leading-relaxed">
                {item.explanationDe}
              </p>
            )}
            {showAr && (
              <p dir="rtl" lang="ar" className="leading-relaxed">
                {item.explanationAr}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Topic Selector Strip for Active Level */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Grammatikbibliothek · Niveau {level}
            </h2>
            <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
              مكتبة القواعد الكاملة لمستوى {level} (بالألمانية، الفصحى والدارجة المغربية)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onOpenSubReference && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenSubReference('praepositionen')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0B1426] hover:text-[#0B1426] transition"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Präpositionen</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSubReference('satzbau')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0B1426] hover:text-[#0B1426] transition"
                >
                  <ListTree className="h-3.5 w-3.5" />
                  <span>Satzbau</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onStartGrammarQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C81E1E]/25 bg-[#C81E1E]/5 px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-[#C81E1E] hover:text-white transition whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Grammatiktest {level}</span>
            </button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const active = topic.id === activeTopic.id;
            const done = completedTopicIds.includes(topic.id);
            const fav = favoriteIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                data-testid={`grammar-topic-card-${topic.id}`}
                onClick={() => handleSelectTopic(topic.id)}
                className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-left transition cursor-pointer ${
                  active
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  {showDe && (
                    <p
                      dir="ltr"
                      lang="de"
                      className={`text-sm font-semibold leading-snug ${
                        active ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {topic.titleDe}
                    </p>
                  )}
                  {showAr && (
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`text-xs leading-relaxed text-right ${
                        active ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      <BidiArabicText text={topic.titleAr} />
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0 mt-0.5">
                  {fav && (
                    <Star
                      className={`h-3.5 w-3.5 fill-amber-400 text-amber-400`}
                    />
                  )}
                  {done ? (
                    <CheckCircle2
                      className={`h-4 w-4 ${active ? 'text-[#FBBF24]' : 'text-emerald-600'}`}
                    />
                  ) : (
                    <Circle
                      className={`h-4 w-4 ${active ? 'text-slate-400' : 'text-slate-300'}`}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Grammar Topic Full Lesson */}
      <article
        ref={lessonContentRef}
        data-testid="grammar-lesson-content"
        className="rounded-2xl border border-slate-200 bg-white overflow-hidden scroll-mt-36"
      >
        {/* Topic Header */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-500">
              Grammatik · Niveau {activeTopic.level}
              {activeTopic.difficulty ? ` · Schwierigkeit: ${activeTopic.difficulty}` : ''} ·{' '}
              {activeTopic.rules.length} Regeln · {activeTopic.examples.length} Beispiele
            </p>
            {showDe && (
              <h3 dir="ltr" lang="de" className="text-xl font-bold text-slate-950">
                {activeTopic.titleDe}
              </h3>
            )}
            {showAr && (
              <p dir="rtl" lang="ar" className="text-base font-semibold text-slate-700 text-right">
                <BidiArabicText text={activeTopic.titleAr} />
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="toggle-topic-favorite-btn"
              onClick={() => onToggleFavorite(activeTopic.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition whitespace-nowrap ${
                isFavorite
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-amber-400'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isFavorite ? 'Favorit' : 'Merken'}</span>
            </button>

            <button
              type="button"
              data-testid="toggle-topic-note-btn"
              onClick={handleToggleNote}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition whitespace-nowrap ${
                hasNote || noteOpen
                  ? 'border-sky-300 bg-sky-50 text-sky-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0B1426]'
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span>{hasNote ? 'Notiz bearbeiten' : 'Notiz'}</span>
            </button>

            <button
              type="button"
              data-testid="toggle-topic-complete-btn"
              onClick={() => onToggleComplete(activeTopic.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                isCompleted
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B1426] hover:text-[#0B1426]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCompleted ? 'Abgeschlossen · مكتمل' : 'Als abgeschlossen markieren'}</span>
            </button>
          </div>
        </div>

        {/* Inline Personal Note Drawer */}
        {noteOpen && (
          <div className="border-b border-slate-200 bg-sky-50/40 px-5 py-4 sm:px-6 space-y-2">
            <label htmlFor="grammar-topic-note" className="text-xs font-bold text-slate-900 block">
              Persönliche Notiz zu „{activeTopic.titleDe}“ (wird in deiner Lernbibliothek gespeichert)
            </label>
            <textarea
              id="grammar-topic-note"
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Schreibe hier eigene Merksätze, Beispielsätze oder Fragen für deinen Unterricht..."
              className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#0B1426] focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-emerald-700">
                {noteSaved ? 'Notiz gespeichert!' : ''}
              </span>
              <button
                type="button"
                data-testid="save-topic-note-btn"
                onClick={handleSaveNoteClick}
                className="rounded-lg bg-[#0B1426] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
              >
                Notiz speichern
              </button>
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-7">
          {/* 1 & 2. Bilingual Explanations (Strict LTR / RTL separation) */}
          <div
            className={`grid gap-4 ${
              displayMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {showDe && (
              <div
                dir="ltr"
                lang="de"
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B1426]">
                  <BookOpen className="h-4 w-4 text-[#C81E1E]" />
                  <span>Deutsche Erklärung</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {activeTopic.explanationDe}
                </p>
              </div>
            )}
            {showAr && (
              <div
                dir="rtl"
                lang="ar"
                className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B1426]">
                  <BookOpen className="h-4 w-4 text-amber-600" />
                  <span>الشرح باللغة العربية الفصحى</span>
                </div>
                <p className="text-sm text-slate-800 leading-loose">
                  <BidiArabicText text={activeTopic.explanationAr} />
                </p>
              </div>
            )}
          </div>

          {/* Moroccan Darija Explanation Card */}
          {showAr && activeTopic.explanationDarija && (
            <section
              dir="rtl"
              lang="ar"
              data-testid="grammar-darija-card"
              className="rounded-xl border border-amber-200 bg-amber-50/75 p-4 space-y-1.5"
            >
              <p className="text-xs font-bold text-amber-950">
                توضيح مبسّط بالدارجة المغربية
              </p>
              <p className="text-sm text-slate-900 leading-loose">
                <BidiArabicText text={activeTopic.explanationDarija} />
              </p>
            </section>
          )}

          {/* Similar Structures Comparison Card */}
          {(activeTopic.comparisonDe || activeTopic.comparisonAr) && (
            <section className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                <GitCompare className="h-4 w-4 text-indigo-700 shrink-0" />
                <span>Vergleich mit ähnlichen Strukturen · مقارنة مع تراكيب مشابهة</span>
              </div>
              <div
                className={`grid gap-3 ${
                  displayMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {showDe && activeTopic.comparisonDe && (
                  <p dir="ltr" lang="de" className="text-xs text-slate-800 leading-relaxed">
                    {activeTopic.comparisonDe}
                  </p>
                )}
                {showAr && activeTopic.comparisonAr && (
                  <p dir="rtl" lang="ar" className="text-xs text-slate-800 leading-loose">
                    {activeTopic.comparisonAr}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* 3. Rules & Structures */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">Regeln und Strukturen</h4>
              {showAr && (
                <span dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
                  القواعد والتراكيب الأساسية
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeTopic.rules.map((rule, i) => (
                <div
                  key={`${activeTopic.id}-rule-${i}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    {showDe && (
                      <h5 dir="ltr" lang="de" className="text-sm font-bold text-slate-900">
                        {rule.titleDe}
                      </h5>
                    )}
                    {showAr && (
                      <span dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
                        {rule.titleAr}
                      </span>
                    )}
                  </div>
                  <p
                    dir="ltr"
                    lang="de"
                    className="rounded-lg bg-[#0B1426] px-3 py-2 font-mono text-xs text-[#FBBF24]"
                  >
                    {rule.pattern}
                  </p>
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-700 leading-relaxed">
                      {rule.detailDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                      {rule.detailAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4 & 5. Examples + Translations + Audio */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">Beispiele und Übersetzungen</h4>
              {showAr && (
                <span dir="rtl" lang="ar" className="text-xs font-semibold text-slate-600">
                  أمثلة عملية مع الترجمة والنطق
                </span>
              )}
            </div>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {activeTopic.examples.map((ex, i) => (
                <div
                  key={`${activeTopic.id}-ex-${i}`}
                  className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-sm font-medium text-slate-950">
                        {ex.de}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-sm text-slate-700 leading-relaxed">
                        {ex.ar}
                      </p>
                    )}
                    {showAr && ex.darija && (
                      <p dir="rtl" lang="ar" className="text-xs text-amber-900">
                        بالدارجة: {ex.darija}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGermanText(ex.de)}
                    aria-label={`Beispielsatz anhören: ${ex.de}`}
                    className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0B1426] hover:text-[#0B1426] transition whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Anhören</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Everyday Application */}
          <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
              <Lightbulb className="h-4 w-4 text-sky-700 shrink-0" />
              <span>Praktische Anwendung im Alltag · التطبيق العملي في الحياة اليومية</span>
            </div>
            <div
              className={`grid gap-3 ${
                displayMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {showDe && (
                <p dir="ltr" lang="de" className="text-xs text-slate-800 leading-relaxed">
                  {activeTopic.everydayUseDe}
                </p>
              )}
              {showAr && (
                <p dir="rtl" lang="ar" className="text-xs text-slate-800 leading-loose">
                  {activeTopic.everydayUseAr}
                </p>
              )}
            </div>
          </section>

          {/* 6. Common Mistakes & Corrections */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <h4 className="text-sm font-bold text-slate-900">
                Häufige Fehler und Korrektur · أخطاء شائعة وتصحيحها
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeTopic.commonMistakes.map((mistake, i) => (
                <div
                  key={`${activeTopic.id}-m-${i}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                >
                  <div dir="ltr" lang="de" className="space-y-1 text-sm">
                    <p className="text-rose-700 line-through decoration-rose-400">
                      ✗ {mistake.wrong}
                    </p>
                    <p className="font-semibold text-emerald-800">✓ {mistake.correct}</p>
                  </div>
                  {showDe && (
                    <p dir="ltr" lang="de" className="text-xs text-slate-700 leading-relaxed">
                      {mistake.explanationDe}
                    </p>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                      {mistake.explanationAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 7. Interactive Practice (Instant feedback) */}
          {activeTopic.practiceItems.length > 0 && (
            <section className="space-y-3 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  Interaktive Übung (Sofortige Kontrolle) · تمارين تفاعلية فورية
                </h4>
                {Object.keys(answers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAnswers({})}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Zurücksetzen</span>
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {activeTopic.practiceItems.map((item, idx) =>
                  renderInlinePracticeCard(
                    item,
                    idx,
                    answers,
                    (id, opt) => setAnswers((prev) => ({ ...prev, [id]: opt })),
                    true
                  )
                )}
              </div>
            </section>
          )}

          {/* 8. Topic Mini-Quiz with Score */}
          {activeTopic.quizItems.length > 0 && (
            <section className="space-y-3 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Themen-Quiz mit Auswertung · اختبار قصير على الدرس
                  </h4>
                  {quizSubmitted && (
                    <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                      Ergebnis: {quizScore} / {activeTopic.quizItems.length} Punkte (
                      {Math.round((quizScore / activeTopic.quizItems.length) * 100)}%)
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {!quizSubmitted ? (
                    <button
                      type="button"
                      disabled={
                        Object.keys(quizAnswers).length < activeTopic.quizItems.length
                      }
                      onClick={() => {
                        setQuizSubmitted(true);
                        if (
                          quizScore === activeTopic.quizItems.length &&
                          !isCompleted
                        ) {
                          onToggleComplete(activeTopic.id);
                        }
                      }}
                      className="rounded-lg bg-[#C81E1E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A61717] disabled:opacity-45 transition whitespace-nowrap"
                    >
                      Quiz auswerten
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Neu starten</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                {activeTopic.quizItems.map((item, idx) =>
                  renderInlinePracticeCard(
                    item,
                    idx,
                    quizAnswers,
                    (id, opt) => {
                      if (quizSubmitted) return;
                      setQuizAnswers((prev) => ({ ...prev, [id]: opt }));
                    },
                    false
                  )
                )}
              </div>
            </section>
          )}

          {/* Bottom Lesson Navigation Bar: Mark Completed + Next Lesson */}
          <div
            data-testid="grammar-lesson-bottom-nav"
            className="border-t border-slate-200 pt-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold">
                Lektion {nextLessonInfo.currentIndex + 1} von {nextLessonInfo.total} · Grammatik {activeTopic.level}
              </span>
              <span dir="rtl" lang="ar" className="font-semibold text-slate-600">
                الدرس {nextLessonInfo.currentIndex + 1} من {nextLessonInfo.total}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                data-testid="grammar-mark-completed-btn"
                onClick={() => onToggleComplete(activeTopic.id)}
                className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-sm font-bold transition cursor-pointer ${
                  isCompleted
                    ? 'border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                    : 'border-slate-300 bg-slate-50 text-slate-900 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-950'
                }`}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="flex flex-col items-center sm:items-start leading-tight">
                  <span>
                    {isCompleted ? '✓ Erledigt' : '✓ Als erledigt markieren'}
                  </span>
                  <span
                    dir="rtl"
                    lang="ar"
                    className={`text-xs font-semibold ${
                      isCompleted ? 'text-emerald-100' : 'text-slate-600'
                    }`}
                  >
                    تم إكمال الدرس
                  </span>
                </span>
              </button>

              {nextTopic ? (
                <button
                  type="button"
                  data-testid="grammar-next-lesson-btn"
                  onClick={() => handleSelectTopic(nextTopic.id)}
                  className="flex items-center justify-center gap-2.5 rounded-xl bg-[#0B1426] px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#C81E1E] transition cursor-pointer"
                >
                  <span className="flex flex-col items-center sm:items-start leading-tight min-w-0">
                    <span className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                      <span>Nächste Lektion →</span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span dir="rtl" lang="ar" className="text-xs font-semibold text-[#FBBF24]">
                        الدرس التالي
                      </span>
                    </span>
                    <span className="mt-0.5 max-w-full truncate text-[11px] font-medium text-slate-300">
                      {nextTopic.titleDe}
                    </span>
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="grammar-next-lesson-btn"
                  onClick={onStartGrammarQuiz}
                  className="flex items-center justify-center gap-2.5 rounded-xl bg-[#C81E1E] px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#A61717] transition cursor-pointer"
                >
                  <span className="flex flex-col items-center sm:items-start leading-tight">
                    <span>Grammatiktest {activeTopic.level} starten →</span>
                    <span dir="rtl" lang="ar" className="text-xs font-semibold text-amber-200">
                      اختبار القواعد للمستوى {activeTopic.level}
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

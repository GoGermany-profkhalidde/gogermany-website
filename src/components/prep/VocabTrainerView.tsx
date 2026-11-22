import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FlipHorizontal,
  HelpCircle,
  RotateCcw,
  Search,
  Volume2,
} from 'lucide-react';
import {
  getVocabByLevelAndTopic,
  VOCAB_TOPICS,
} from '../../data/vocabData';
import { pickText, t } from '../../utils/i18n';
import type {
  PrepLevel,
  UiLanguage,
  VocabEntry,
  VocabMasteryRecord,
  VocabTopicId,
} from '../../types/exam';

interface VocabTrainerViewProps {
  level: PrepLevel;
  lang: UiLanguage;
  vocabMastery: Record<string, VocabMasteryRecord>;
  onUpdateMastery: (wordId: string, status: VocabMasteryRecord['status']) => void;
  onSaveQuizScore: (quizId: string, score: number, maxScore: number) => void;
  onBack: () => void;
}

type VocabMode = 'list' | 'flashcards' | 'quiz';

export const VocabTrainerView: React.FC<VocabTrainerViewProps> = ({
  level,
  lang,
  vocabMastery,
  onUpdateMastery,
  onSaveQuizScore,
  onBack,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<VocabTopicId | 'all'>('all');
  const [mode, setMode] = useState<VocabMode>('list');
  const [search, setSearch] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  const allLevelWords = useMemo(() => getVocabByLevelAndTopic(level), [level]);

  const filteredWords = useMemo(() => {
    const base =
      selectedTopic === 'all'
        ? allLevelWords
        : allLevelWords.filter((w) => w.topicId === selectedTopic);
    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.arabic.toLowerCase().includes(q) ||
        w.germanExplanation.toLowerCase().includes(q)
    );
  }, [allLevelWords, selectedTopic, search]);

  const masteredCount = useMemo(
    () => allLevelWords.filter((w) => vocabMastery[w.id]?.status === 'mastered').length,
    [allLevelWords, vocabMastery]
  );

  // Build deterministic 8-question mini-quiz from filtered pool (fallback to all level words)
  const quizQuestions = useMemo(() => {
    const pool = filteredWords.length >= 4 ? filteredWords : allLevelWords;
    if (pool.length === 0) return [];
    const rotated = pool.map((_, i) => pool[(i + quizSeed * 3) % pool.length]);
    const targets = rotated.slice(0, Math.min(8, rotated.length));

    return targets.map((target, idx) => {
      const distractors = allLevelWords
        .filter((w) => w.id !== target.id)
        .slice((idx * 5 + quizSeed) % Math.max(1, allLevelWords.length - 3))
        .slice(0, 3);
      while (distractors.length < 3 && allLevelWords.length > distractors.length + 1) {
        const candidate = allLevelWords[(idx + distractors.length + 1) % allLevelWords.length];
        if (candidate.id !== target.id && !distractors.some((d) => d.id === candidate.id)) {
          distractors.push(candidate);
        } else {
          break;
        }
      }
      const options = [target, ...distractors].sort((a, b) =>
        (a.word + quizSeed).localeCompare(b.word + quizSeed)
      );
      return {
        number: idx + 1,
        target,
        options,
      };
    });
  }, [filteredWords, allLevelWords, quizSeed]);

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'de-DE';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis errors
    }
  };

  const activeCard: VocabEntry | undefined =
    filteredWords.length > 0 ? filteredWords[cardIndex % filteredWords.length] : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162647] hover:text-[#C81E1E] mb-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(lang, 'backToDashboard')}
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {level} {t(lang, 'vocabulary')} —{' '}
            {lang === 'ar' ? '18 موضوعاً أساسياً' : '18 Prüfungsthemen'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {masteredCount} / {allLevelWords.length}{' '}
            {lang === 'ar' ? 'مفردة متقنة' : 'Wörter sicher gelernt'}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
          {(
            [
              { id: 'list', label: lang === 'ar' ? 'المفردات' : 'Wortschatz', icon: BookOpen },
              {
                id: 'flashcards',
                label: lang === 'ar' ? 'بطاقات الحفظ' : 'Lernkarten',
                icon: FlipHorizontal,
              },
              { id: 'quiz', label: lang === 'ar' ? 'اختبار سريع' : 'Mini-Quiz', icon: HelpCircle },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                  mode === tab.id
                    ? 'bg-[#C81E1E] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Selector (All 18 Topics) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {lang === 'ar' ? 'اختر الموضوع (18 موضوعاً)' : 'Themenfilter (alle 18 Themen)'}
          </div>
          {mode === 'list' && (
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث بالألمانية أو العربية...' : 'Wort oder Übersetzung suchen...'}
                className="w-full ps-9 pe-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#162647]"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedTopic('all');
              setCardIndex(0);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${
              selectedTopic === 'all'
                ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/35'
            }`}
          >
            {lang === 'ar' ? `الكل (${allLevelWords.length})` : `Alle (${allLevelWords.length})`}
          </button>
          {VOCAB_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setSelectedTopic(topic.id);
                setCardIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${
                selectedTopic === topic.id
                  ? 'bg-[#C81E1E] text-white border-[#C81E1E]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#162647]/35'
              }`}
            >
              {pickText(lang, topic.title)}
            </button>
          ))}
        </div>
      </div>

      {/* MODE 1: Detailed Vocabulary List */}
      {mode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWords.map((entry) => {
            const mastery = vocabMastery[entry.id]?.status ?? 'new';
            return (
              <div
                key={entry.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {entry.article && (
                          <span className="text-xs font-bold uppercase text-emerald-700">
                            {entry.article}
                          </span>
                        )}
                        <h3 className="text-lg font-bold text-slate-900">{entry.word}</h3>
                        {entry.plural && (
                          <span className="text-xs text-slate-500">({entry.plural})</span>
                        )}
                      </div>
                      <div
                        dir="rtl"
                        className="text-base font-semibold text-[#162647] mt-1"
                      >
                        {entry.arabic}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        speakWord(`${entry.article ? `${entry.article} ` : ''}${entry.word}. ${entry.example}`)
                      }
                      aria-label="Aussprechen"
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-[#162647]/40 hover:text-emerald-700 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-slate-700 mt-3 leading-relaxed">
                    <span className="font-semibold text-slate-900">
                      {lang === 'ar' ? 'الشرح:' : 'Erklärung:'}{' '}
                    </span>
                    {entry.germanExplanation}
                  </p>

                  <p className="text-sm text-slate-800 bg-slate-50 border border-slate-100 rounded-xl p-3 mt-3 italic">
                    „{entry.example}“
                  </p>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-800">
                        {lang === 'ar' ? 'مرادفات:' : 'Synonyme:'}{' '}
                      </span>
                      {entry.synonyms.join(', ')}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">
                        {lang === 'ar' ? 'تراكيب شائعة:' : 'Wortverbindungen:'}{' '}
                      </span>
                      {entry.collocations.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span
                    className={`text-xs font-semibold ${
                      mastery === 'mastered'
                        ? 'text-emerald-700'
                        : mastery === 'learning'
                          ? 'text-amber-700'
                          : 'text-slate-400'
                    }`}
                  >
                    {mastery === 'mastered'
                      ? lang === 'ar'
                        ? 'متقن'
                        : 'Sicher gelernt'
                      : mastery === 'learning'
                        ? lang === 'ar'
                          ? 'قيد المراجعة'
                          : 'Wird wiederholt'
                        : lang === 'ar'
                          ? 'جديد'
                          : 'Neu'}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateMastery(entry.id, 'learning')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${
                        mastery === 'learning'
                          ? 'bg-amber-50 border-amber-400 text-amber-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-amber-300'
                      }`}
                    >
                      {lang === 'ar' ? 'أحتاج مراجعة' : 'Noch üben'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateMastery(entry.id, 'mastered')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${
                        mastery === 'mastered'
                          ? 'bg-[#C81E1E] border-[#C81E1E] text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-[#162647]/40'
                      }`}
                    >
                      {lang === 'ar' ? 'متقن' : 'Sicher'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 2: Interactive Flashcards */}
      {mode === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>
              {lang === 'ar' ? 'البطاقة' : 'Karte'} {(cardIndex % filteredWords.length) + 1} /{' '}
              {filteredWords.length}
            </span>
            <button
              type="button"
              onClick={() =>
                speakWord(`${activeCard.article ? `${activeCard.article} ` : ''}${activeCard.word}`)
              }
              className="inline-flex items-center gap-1.5 text-[#C81E1E] font-semibold hover:underline"
            >
              <Volume2 className="w-4 h-4" />
              {lang === 'ar' ? 'استماع للنطق' : 'Anhören'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[290px] bg-white border-2 border-slate-200 hover:border-[#162647]/40 rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-4 shadow-sm transition"
          >
            {!flipped ? (
              <>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
                  {lang === 'ar' ? 'اضغط لقلب البطاقة' : 'Klicken zum Umdrehen'}
                </span>
                <div className="text-3xl font-bold text-slate-900">
                  {activeCard.article ? `${activeCard.article} ` : ''}
                  {activeCard.word}
                </div>
                {activeCard.plural && (
                  <div className="text-sm text-slate-500">Plural: {activeCard.plural}</div>
                )}
              </>
            ) : (
              <div className="space-y-3 text-start w-full">
                <div dir="rtl" className="text-2xl font-bold text-[#162647] text-center">
                  {activeCard.arabic}
                </div>
                <p className="text-sm text-slate-700 text-center">
                  {activeCard.germanExplanation}
                </p>
                <p className="text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-center italic">
                  „{activeCard.example}“
                </p>
                <div className="text-xs text-slate-600 text-center">
                  <strong>{lang === 'ar' ? 'تراكيب:' : 'Wortverbindungen:'}</strong>{' '}
                  {activeCard.collocations.join(' · ')}
                </div>
              </div>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onUpdateMastery(activeCard.id, 'learning');
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filteredWords.length);
              }}
              className="flex-1 px-4 py-3 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 font-semibold text-sm hover:bg-amber-100 transition whitespace-nowrap"
            >
              {lang === 'ar' ? 'أحتاج مراجعة مجدداً' : 'Noch einmal üben'}
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateMastery(activeCard.id, 'mastered');
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filteredWords.length);
              }}
              className="flex-1 px-4 py-3 rounded-xl bg-[#C81E1E] text-white font-semibold text-sm hover:bg-[#A81818] transition whitespace-nowrap"
            >
              {lang === 'ar' ? 'حفظتها جيداً' : 'Sicher gewusst'}
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: Mini-Quiz */}
      {mode === 'quiz' && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'ar'
                  ? `اختبار سريع للمفردات (${level})`
                  : `Wortschatz-Mini-Quiz (${level})`}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === 'ar'
                  ? 'اختر المعنى العربي أو الكلمة الألمانية الصحيحة لكل سؤال.'
                  : 'Wähle die passende arabische Bedeutung zum deutschen Prüfungsbegriff.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setQuizSeed((s) => s + 1);
                setQuizAnswers({});
                setQuizChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-[#162647]/40 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'أسئلة جديدة' : 'Neue Fragen'}
            </button>
          </div>

          <div className="space-y-4">
            {quizQuestions.map((q) => {
              const picked = quizAnswers[q.number];
              return (
                <div
                  key={`${quizSeed}-${q.number}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="font-bold text-slate-900 text-base">
                      {q.number}. {q.target.article ? `${q.target.article} ` : ''}
                      {q.target.word}
                    </div>
                    <span className="text-xs text-slate-500 italic hidden sm:inline">
                      {q.target.germanExplanation}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const isSelected = picked === opt.id;
                      const isRight = quizChecked && opt.id === q.target.id;
                      const isWrong = quizChecked && isSelected && opt.id !== q.target.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={quizChecked}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.number]: opt.id }))
                          }
                          dir="rtl"
                          className={`px-4 py-3 rounded-xl border text-sm font-semibold text-start transition ${
                            isRight
                              ? 'bg-emerald-50 border-emerald-500 text-[#162647]'
                              : isWrong
                                ? 'bg-rose-50 border-rose-400 text-rose-900'
                                : isSelected
                                  ? 'bg-[#162647]/5 border-[#162647] text-[#162647]'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-[#162647]/35'
                          }`}
                        >
                          {opt.arabic}
                        </button>
                      );
                    })}
                  </div>

                  {quizChecked && (
                    <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5">
                      <strong>{lang === 'ar' ? 'مثال:' : 'Beispiel:'}</strong> {q.target.example}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {!quizChecked ? (
              <button
                type="button"
                onClick={() => {
                  const score = quizQuestions.reduce(
                    (s, q) => s + (quizAnswers[q.number] === q.target.id ? 1 : 0),
                    0
                  );
                  setQuizChecked(true);
                  onSaveQuizScore(
                    `vocab-quiz-${level.toLowerCase()}-${selectedTopic}`,
                    score,
                    quizQuestions.length
                  );
                }}
                className="px-6 py-3 rounded-xl bg-[#C81E1E] text-white font-semibold text-sm hover:bg-[#A81818] transition whitespace-nowrap"
              >
                {t(lang, 'checkAnswers')}
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 text-base font-bold text-emerald-700">
                <CheckCircle2 className="w-5 h-5" />
                {quizQuestions.reduce(
                  (s, q) => s + (quizAnswers[q.number] === q.target.id ? 1 : 0),
                  0
                )}{' '}
                / {quizQuestions.length}{' '}
                {lang === 'ar' ? 'إجابات صحيحة' : 'richtig beantwortet'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

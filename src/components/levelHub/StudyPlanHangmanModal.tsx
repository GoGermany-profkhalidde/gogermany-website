import { CheckCircle2, RotateCcw, Sparkles, Volume2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { EntryHubLevel } from '../../utils/levelHubCatalog';
import { buildExpandedHangmanPool } from '../../utils/skillSubpageLogic';
import type { StudyPlanLanguage } from '../../utils/studyPlanData';

interface StudyPlanHangmanModalProps {
  level: EntryHubLevel;
  planLang: StudyPlanLanguage;
  dayNumber: number;
  onClose: () => void;
  onCompleteDay: () => void;
  onOpenFullVocabHub?: () => void;
}

const GERMAN_KEYBOARD_ROWS = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
  ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],
  ['U', 'V', 'W', 'X', 'Y', 'Z', 'Ä', 'Ö', 'Ü', 'ß'],
];

const MAX_MISTAKES = 6;

export function StudyPlanHangmanModal({
  level,
  planLang,
  dayNumber,
  onClose,
  onCompleteDay,
  onOpenFullVocabHub,
}: StudyPlanHangmanModalProps) {
  const isAr = planLang === 'ar-darija';
  const pool = useMemo(() => buildExpandedHangmanPool(level), [level]);
  const words = pool.levelWords;
  const [wordIndex, setWordIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [solvedCount, setSolvedCount] = useState(0);

  const current = words[wordIndex % words.length];
  const targetChars = useMemo(() => Array.from(current.word), [current.word]);

  const wrongLetters = useMemo(
    () => guessed.filter((ch) => !targetChars.includes(ch)),
    [guessed, targetChars]
  );
  const mistakes = wrongLetters.length;
  const isWon = targetChars.every((ch) => guessed.includes(ch));
  const isLost = mistakes >= MAX_MISTAKES && !isWon;

  const handleGuess = (letter: string) => {
    if (isWon || isLost || guessed.includes(letter)) return;
    const nextGuessed = [...guessed, letter];
    setGuessed(nextGuessed);
    if (targetChars.every((ch) => nextGuessed.includes(ch))) {
      setSolvedCount((c) => c + 1);
    }
  };

  const handleNextWord = () => {
    setWordIndex((idx) => (idx + 1) % words.length);
    setGuessed([]);
  };

  const handleSpeakWord = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(current.word.toLowerCase());
      utter.lang = 'de-DE';
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore browser speech errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Wortschatz Hangman ${level}`}
      data-testid="study-plan-hangman-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-2xl border border-[#FBBF24]/35 bg-[#0E1B33] text-white shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B1426] px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#FBBF24]">
              {isAr
                ? `اليوم ${dayNumber} · تدريب المفردات Hangman (${level})`
                : `Tag ${dayNumber} · Wortschatz Hangman-Training (${level})`}
            </p>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-white truncate">
              {current.topic} · {wordIndex + 1} / {words.length}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Hint Box */}
          <div className="rounded-xl border border-white/10 bg-[#132240] p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-300">
              <span>{isAr ? 'تلميح المعنى:' : 'Hinweis / Bedeutung:'}</span>
              <span className="tabular-nums text-[#FBBF24]">
                {isAr
                  ? `الأخطاء: ${mistakes}/${MAX_MISTAKES} · المحلولة: ${solvedCount}`
                  : `Fehler: ${mistakes}/${MAX_MISTAKES} · Gelöst: ${solvedCount}`}
              </span>
            </div>
            <p className="text-sm font-bold text-white leading-relaxed">{current.hintDe}</p>
            <p dir="rtl" className="text-xs sm:text-sm text-amber-200/95 leading-relaxed">
              {current.hintArDarija}
            </p>
          </div>

          {/* Word Slots */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-2">
            {targetChars.map((ch, idx) => {
              const revealed = guessed.includes(ch) || isLost;
              return (
                <span
                  key={`${current.word}-${idx}`}
                  className={`inline-flex h-10 w-8 sm:h-11 sm:w-9 items-center justify-center rounded-lg border font-display text-base sm:text-lg font-extrabold ${
                    revealed
                      ? isLost && !guessed.includes(ch)
                        ? 'border-[#C81E1E]/60 bg-[#C81E1E]/20 text-rose-200'
                        : 'border-[#FBBF24]/50 bg-[#152444] text-white'
                      : 'border-white/15 bg-[#0B1426] text-transparent'
                  }`}
                >
                  {revealed ? ch : '_'}
                </span>
              );
            })}
          </div>

          {/* Win / Loss Banner */}
          {(isWon || isLost) && (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-bold ${
                isWon
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-[#C81E1E]/50 bg-[#C81E1E]/20 text-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isWon
                    ? isAr
                      ? `ممتاز! الكلمة هي: ${current.word}`
                      : `Stark! Richtig gelöst: ${current.word}`
                    : isAr
                      ? `الكلمة الصحيحة هي: ${current.word}`
                      : `Lösung: ${current.word}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSpeakWord}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? 'استمع' : 'Anhören'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextWord}
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#FBBF24] px-3 text-xs font-extrabold text-[#0B1426] hover:bg-amber-300 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? 'الكلمة التالية' : 'Nächstes Wort'}</span>
                </button>
              </div>
            </div>
          )}

          {/* German Keyboard */}
          <div className="space-y-1.5">
            {GERMAN_KEYBOARD_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-10 gap-1 sm:gap-1.5">
                {row.map((letter) => {
                  const used = guessed.includes(letter);
                  const hit = used && targetChars.includes(letter);
                  const miss = used && !targetChars.includes(letter);
                  return (
                    <button
                      key={letter}
                      type="button"
                      disabled={used || isWon || isLost}
                      onClick={() => handleGuess(letter)}
                      className={`h-10 rounded-lg border text-xs sm:text-sm font-extrabold transition-colors cursor-pointer disabled:cursor-default ${
                        hit
                          ? 'border-emerald-400/50 bg-emerald-500/25 text-emerald-200'
                          : miss
                            ? 'border-white/5 bg-white/[0.03] text-slate-600'
                            : 'border-white/15 bg-[#152444] text-white hover:border-[#FBBF24]/70 hover:bg-[#1C3059]'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-white/10">
            {onOpenFullVocabHub ? (
              <button
                type="button"
                onClick={() => {
                  onCompleteDay();
                  onClose();
                  onOpenFullVocabHub();
                }}
                className="text-xs font-bold text-slate-300 hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                {isAr ? 'فتح مركز المفردات الكامل ←' : 'Zum vollständigen Wortschatz-Hub →'}
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              data-testid="hangman-complete-day-btn"
              onClick={() => {
                onCompleteDay();
                onClose();
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0B1426] transition-colors cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {isAr
                  ? `إنهاء اليوم ${dayNumber} وحفظ التقدم`
                  : `Tag ${dayNumber} als erledigt speichern`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

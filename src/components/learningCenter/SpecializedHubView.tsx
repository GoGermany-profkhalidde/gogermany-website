import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  MessageSquare,
  Mic,
  Play,
  RotateCcw,
  Square,
  Star,
  StickyNote,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  DIALOGUE_ROLEPLAY_ITEMS,
  ERROR_CORRECTION_EXERCISES,
  SPECIALIZED_MODULE_ENTRIES,
} from '../../data/learningCenter/specializedModulesData';
import type {
  BilingualDisplayMode,
  LearningCenterLevel,
  SpecializedModuleCategory,
} from '../../types/learningCenter';
import { ALL_IDIOM_ENTRIES, normalizeTextAnswer } from '../../utils/learningCenterQuiz';
import { PronunciationTrainerWorkspace } from '../pronunciation/PronunciationTrainerWorkspace';
import { speakGermanText, stopGermanSpeech } from './LearningCenterSpeech';

export type SpecializedHubCategory =
  | SpecializedModuleCategory
  | 'dialoge-rollenspiele'
  | 'fehlerkorrektur';

interface SpecializedHubViewProps {
  category: SpecializedHubCategory;
  level: LearningCenterLevel;
  displayMode: BilingualDisplayMode;
  userId?: string | null;
  completedTopicIds: string[];
  favoriteIds: string[];
  notesByTopicId: Record<string, string>;
  onToggleComplete: (topicId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onSaveNote: (itemId: string, note: string) => void;
}

const CATEGORY_HEADER: Record<SpecializedHubCategory, { de: string; ar: string }> = {
  'alltag-deutschland': { de: 'Alltag in Deutschland', ar: 'الحياة اليومية في ألمانيا' },
  'ausbildung-beruf': { de: 'Ausbildung und Beruf', ar: 'التكوين المهني والعمل في ألمانيا' },
  'studium-uni': { de: 'Studium und Universität', ar: 'الدراسة والجامعة في ألمانيا' },
  'bewerbung-gespraech': {
    de: 'Bewerbung und Vorstellungsgespräch',
    ar: 'ملف الترشح ومقابلة العمل',
  },
  'emails-briefe': { de: 'E-Mails und Briefe', ar: 'الإيميلات والرسائل الرسمية والخاصة' },
  'dialoge-rollenspiele': { de: 'Dialoge und Rollenspiele', ar: 'الحوارات ولعب الأدوار' },
  'diskussionen-debatten': { de: 'Diskussionen und Debatten', ar: 'النقاشات والمناظرات' },
  lernstrategien: { de: 'Lernstrategien', ar: 'استراتيجيات التعلم الفعّال' },
  fehlerkorrektur: { de: 'Fehlerkorrektur-Trainer', ar: 'مدرّب تصحيح الأخطاء' },
  umgangssprache: {
    de: 'Umgangssprache und Alltagssprache',
    ar: 'اللغة اليومية ولغة الشارع',
  },
  landeskunde: { de: 'Landeskunde Deutschland', ar: 'ثقافة ومجتمع وقوانين ألمانيا' },
  aussprachetraining: { de: 'Aussprachetraining', ar: 'تدريب النطق العملي' },
};

export function SpecializedHubView({
  category,
  level,
  displayMode,
  userId = null,
  completedTopicIds,
  favoriteIds,
  notesByTopicId,
  onToggleComplete,
  onToggleFavorite,
  onSaveNote,
}: SpecializedHubViewProps) {
  const showDe = displayMode === 'both' || displayMode === 'de';
  const showAr = displayMode === 'both' || displayMode === 'ar';

  const [showAllLevels, setShowAllLevels] = useState(false);
  const [pronunciationSubTab, setPronunciationSubTab] = useState<'interactive' | 'lessons'>(
    'interactive'
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [hideRoleA, setHideRoleA] = useState(false);

  // Personal notes inline state
  const [noteOpenId, setNoteOpenId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Error Correction Trainer state
  const [errInputs, setErrInputs] = useState<Record<string, string>>({});
  const [errChecked, setErrChecked] = useState<Record<string, boolean>>({});
  const [errHints, setErrHints] = useState<Record<string, boolean>>({});
  const [errRevealed, setErrRevealed] = useState<Record<string, boolean>>({});

  const allForCategory = useMemo(
    () => SPECIALIZED_MODULE_ENTRIES.filter((entry) => entry.category === category),
    [category]
  );

  useEffect(() => {
    setAnswers({});
    setNoteOpenId(null);
    stopGermanSpeech();
    setSpeakingId(null);
    return () => stopGermanSpeech();
  }, [category, level]);

  const openNoteEditor = (id: string) => {
    if (noteOpenId === id) {
      setNoteOpenId(null);
      return;
    }
    setNoteOpenId(id);
    setNoteDraft(notesByTopicId[id] ?? '');
    setNoteSavedToast(false);
  };

  const handleSaveNote = (id: string) => {
    onSaveNote(id, noteDraft);
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const meta = CATEGORY_HEADER[category];

  /* -------------------- 24. INTERAKTIVER FEHLERKORREKTUR-TRAINER -------------------- */
  if (category === 'fehlerkorrektur') {
    const levelSpecific = ERROR_CORRECTION_EXERCISES.filter((e) => e.level === level);
    const items =
      showAllLevels || levelSpecific.length === 0
        ? ERROR_CORRECTION_EXERCISES
        : levelSpecific;

    const solvedCount = items.filter((ex) => {
      if (!errChecked[ex.id]) return false;
      const userNorm = normalizeTextAnswer(errInputs[ex.id] ?? '');
      return ex.acceptedCorrections.some((acc) => normalizeTextAnswer(acc) === userNorm);
    }).length;

    return (
      <div className="space-y-6" data-testid="fehlerkorrektur-view">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-[#C81E1E]">
                Aktives Korrekturtraining A1–C2 · Mit Hocharabisch & marokkanischer Darija
              </p>
              <h2 className="text-xl font-bold text-slate-950">
                {meta.de} ({solvedCount}/{items.length} korrekt gelöst)
              </h2>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-sm text-slate-600">
                  صحّح الجمل الألمانية الخاطئة بنفسك واحصل على تقييم فوري مع الشرح بالألمانية والفصحى والدارجة المغربية
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
            <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={showAllLevels || levelSpecific.length === 0}
                onChange={(e) => setShowAllLevels(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Alle Niveaus A1–C2 ({ERROR_CORRECTION_EXERCISES.length} Aufgaben) anzeigen</span>
            </label>

            {Object.keys(errChecked).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setErrInputs({});
                  setErrChecked({});
                  setErrHints({});
                  setErrRevealed({});
                }}
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Alle zurücksetzen</span>
              </button>
            )}
          </div>
        </section>

        <div className="space-y-4">
          {items.map((ex, idx) => {
            const val = errInputs[ex.id] ?? '';
            const isChecked = Boolean(errChecked[ex.id]);
            const isCorrect =
              isChecked &&
              ex.acceptedCorrections.some(
                (acc) => normalizeTextAnswer(acc) === normalizeTextAnswer(val)
              );

            return (
              <article
                key={ex.id}
                data-testid={`err-card-${ex.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#C81E1E]">
                      Aufgabe {idx + 1} · Niveau {ex.level} · {ex.topicDe}
                    </p>
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                        {ex.topicAr}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGermanText(ex.correctedSentence)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Richtig anhören</span>
                  </button>
                </div>

                {/* Faulty Sentence */}
                <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5">
                  <p className="text-[11px] font-bold uppercase text-rose-800">
                    Fehlerhafter Satz (Finde und korrigiere den Fehler):
                  </p>
                  <p dir="ltr" lang="de" className="mt-1 text-base font-semibold text-rose-950">
                    ✗ {ex.faultySentence}
                  </p>
                </div>

                {/* User Correction Input */}
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    dir="ltr"
                    lang="de"
                    data-testid={`err-input-${ex.id}`}
                    value={val}
                    onChange={(e) => {
                      setErrInputs((prev) => ({ ...prev, [ex.id]: e.target.value }));
                      if (errChecked[ex.id]) {
                        setErrChecked((prev) => ({ ...prev, [ex.id]: false }));
                      }
                    }}
                    placeholder="Schreibe hier den korrigierten deutschen Satz..."
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1426] focus:outline-none"
                  />
                  <button
                    type="button"
                    data-testid={`err-check-${ex.id}`}
                    disabled={val.trim().length === 0}
                    onClick={() => setErrChecked((prev) => ({ ...prev, [ex.id]: true }))}
                    className="rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162647] disabled:opacity-45 whitespace-nowrap"
                  >
                    Korrektur prüfen
                  </button>
                </div>

                {/* Hint & Reveal Buttons */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setErrHints((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{errHints[ex.id] ? 'Hinweis ausblenden' : 'Hinweis anzeigen'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setErrRevealed((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {errRevealed[ex.id] ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {errRevealed[ex.id] ? 'Musterkorrektur ausblenden' : 'Musterkorrektur zeigen'}
                    </span>
                  </button>
                </div>

                {errHints[ex.id] && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-xs space-y-1">
                    {showDe && (
                      <p dir="ltr" lang="de" className="text-slate-800">
                        <strong>Hinweis:</strong> {ex.errorHintDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-slate-700">
                        {ex.errorHintAr}
                      </p>
                    )}
                  </div>
                )}

                {(isChecked || errRevealed[ex.id]) && (
                  <div
                    className={`rounded-xl border p-4 text-xs space-y-2 ${
                      isChecked
                        ? isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50 text-rose-950'
                        : 'border-slate-200 bg-slate-50 text-slate-900'
                    }`}
                  >
                    {isChecked && (
                      <div className="flex items-center gap-1.5 font-bold">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>Perfekt korrigiert! · تصحيح ممتاز</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-rose-600" />
                            <span>Noch nicht ganz richtig — vergleiche mit der Musterkorrektur:</span>
                          </>
                        )}
                      </div>
                    )}
                    <p dir="ltr" lang="de" className="text-sm font-bold text-emerald-800">
                      ✓ {ex.correctedSentence}
                    </p>
                    {showDe && (
                      <p dir="ltr" lang="de" className="leading-relaxed text-slate-800">
                        {ex.explanationDe}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="leading-loose text-slate-800">
                        <strong>الفصحى:</strong> {ex.explanationAr}
                      </p>
                    )}
                    {showAr && ex.explanationDarija && (
                      <p
                        dir="rtl"
                        lang="ar"
                        className="rounded-lg border border-amber-200/80 bg-amber-50/70 p-2.5 leading-loose text-slate-900"
                      >
                        <strong>بالدارجة المغربية:</strong> {ex.explanationDarija}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  /* -------------------- 19. DIALOGE UND ROLLENSPIELE -------------------- */
  if (category === 'dialoge-rollenspiele') {
    const levelDialogues = DIALOGUE_ROLEPLAY_ITEMS.filter((d) => d.level === level);
    const items =
      showAllLevels || levelDialogues.length === 0 ? DIALOGUE_ROLEPLAY_ITEMS : levelDialogues;

    return (
      <div className="space-y-6" data-testid="dialoge-rollenspiele-view">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                {meta.de} · Niveau {level}
              </h2>
              {showAr && (
                <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
                  {meta.ar} — تدرّب على المحادثة الواقعية مع إمكانية إخفاء دورك للتحدث بنفسك
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setHideRoleA((h) => !h)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition ${
                  hideRoleA
                    ? 'border-[#C81E1E] bg-[#C81E1E] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B1426]'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{hideRoleA ? 'Rolle A wieder zeigen' : 'Rolle A ausblenden (Selbst sprechen)'}</span>
              </button>

              <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAllLevels || levelDialogues.length === 0}
                  onChange={(e) => setShowAllLevels(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Alle Niveaus A1–C2</span>
              </label>
            </div>
          </div>
          {levelDialogues.length === 0 && (
            <p className="text-xs text-slate-500">
              Alle verfügbaren Rollenspiele (A1–C2) werden zur freien Übung angezeigt.
            </p>
          )}
        </section>

        {items.map((dlg) => {
          const isCompleted = completedTopicIds.includes(dlg.id);
          const isFavorite = favoriteIds.includes(dlg.id);
          const fullAudio = dlg.turns.map((t) => `${t.name}: ${t.de}`).join(' ');
          const isPlaying = speakingId === dlg.id;

          return (
            <article
              key={dlg.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-xs font-bold text-[#C81E1E]">
                    Rollenspiel · Niveau {dlg.level}
                  </p>
                  {showDe && (
                    <h3 dir="ltr" lang="de" className="text-lg font-bold text-slate-950">
                      {dlg.titleDe}
                    </h3>
                  )}
                  {showAr && (
                    <p dir="rtl" lang="ar" className="text-sm font-semibold text-slate-700">
                      {dlg.titleAr}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(dlg.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      isFavorite
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
                    <span>{isFavorite ? 'Favorit' : 'Merken'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openNoteEditor(dlg.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    <StickyNote className="h-3.5 w-3.5" />
                    <span>Notiz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleComplete(dlg.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      isCompleted
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 bg-white text-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isCompleted ? 'Abgeschlossen' : 'Abschließen'}</span>
                  </button>
                </div>
              </div>

              {noteOpenId === dlg.id && (
                <div className="border-b border-slate-200 bg-sky-50/40 px-5 py-3.5 space-y-2">
                  <textarea
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Eigene Redemittel oder Varianten für dieses Rollenspiel notieren..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-700 font-semibold">
                      {noteSavedToast ? 'Gespeichert!' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSaveNote(dlg.id)}
                      className="rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Notiz speichern
                    </button>
                  </div>
                </div>
              )}

              <div className="p-5 sm:p-6 space-y-5">
                {/* Situation + Roles */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                    <p className="text-xs font-bold uppercase text-[#0B1426]">Situation & Rollen</p>
                    {showDe && <p className="text-xs text-slate-800">{dlg.situationDe}</p>}
                    {showAr && (
                      <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                        {dlg.situationAr}
                      </p>
                    )}
                    <p className="text-xs text-slate-700 pt-1">
                      <strong>Rolle A:</strong> {dlg.roleADe} · <strong>Rolle B:</strong> {dlg.roleBDe}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                    <p className="text-xs font-bold uppercase text-[#0B1426]">Deine Aufgaben im Gespräch</p>
                    <ul className="space-y-1 text-xs text-slate-800">
                      {dlg.tasksDe.map((t, i) => (
                        <li key={i}>
                          {i + 1}. {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Turn-by-turn Dialogue */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-950">
                      Modelldialog · الحوار النموذجي
                    </h4>
                    {isPlaying ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopGermanSpeech();
                          setSpeakingId(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Square className="h-3.5 w-3.5" />
                        <span>Stoppen</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          speakGermanText(fullAudio, {
                            rate: speechRate,
                            onStart: () => setSpeakingId(dlg.id),
                            onEnd: () => setSpeakingId(null),
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
                      >
                        <Play className="h-3.5 w-3.5 text-[#FBBF24]" />
                        <span>Gesamten Dialog anhören</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {dlg.turns.map((turn, idx) => {
                      const masked = hideRoleA && turn.speaker === 'A';
                      return (
                        <div
                          key={idx}
                          className={`rounded-xl border p-3.5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between ${
                            turn.speaker === 'A'
                              ? 'border-slate-200 bg-white'
                              : 'border-sky-200/80 bg-sky-50/40'
                          }`}
                        >
                          <div className="space-y-1 flex-1 min-w-0">
                            <p className="text-[11px] font-bold uppercase text-slate-500">
                              Rolle {turn.speaker} · {turn.name}
                            </p>
                            {masked ? (
                              <p className="text-sm italic text-slate-500">
                                [Rolle A ausgeblendet — sprich deinen Satz laut auf Deutsch!]
                              </p>
                            ) : (
                              <>
                                {showDe && (
                                  <p dir="ltr" lang="de" className="text-sm font-medium text-slate-950">
                                    {turn.de}
                                  </p>
                                )}
                                {showAr && (
                                  <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                                    {turn.ar}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                          {!masked && (
                            <button
                              type="button"
                              onClick={() => speakGermanText(turn.de, { rate: speechRate })}
                              className="inline-flex items-center gap-1 self-start rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] shrink-0"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>Audio</span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Redemittel */}
                {dlg.redemittel.length > 0 && (
                  <section className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-900">
                      Nützliche Redemittel für dieses Rollenspiel
                    </h4>
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                      {dlg.redemittel.map((rm, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-1"
                        >
                          {showDe && (
                            <p dir="ltr" lang="de" className="text-xs font-semibold text-slate-900">
                              {rm.de}
                            </p>
                          )}
                          {showAr && (
                            <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                              {rm.ar}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Practice Check */}
                {dlg.practiceItems.length > 0 && (
                  <section className="space-y-3 pt-2 border-t border-slate-200">
                    <h4 className="text-sm font-bold text-slate-950">
                      Kurzcheck zum Dialog · تمرين تفاعلي
                    </h4>
                    {dlg.practiceItems.map((item, idx) => {
                      const picked = answers[item.id];
                      const isRight = picked === item.correctAnswer;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                        >
                          {showDe && (
                            <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                              {idx + 1}. {item.promptDe}
                            </p>
                          )}
                          {showAr && (
                            <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                              {item.promptAr}
                            </p>
                          )}
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {item.options.map((opt) => {
                              const isPicked = picked === opt;
                              const isAns = opt === item.correctAnswer;
                              let cls =
                                'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]/40';
                              if (picked) {
                                if (isAns) {
                                  cls =
                                    'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                                } else if (isPicked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  dir="ltr"
                                  lang="de"
                                  onClick={() =>
                                    setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                                  }
                                  className={`rounded-lg border px-3 py-2 text-left text-sm transition ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <div
                              className={`rounded-lg border p-3 text-xs space-y-1 ${
                                isRight
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                  : 'border-rose-200 bg-rose-50 text-rose-950'
                              }`}
                            >
                              <p className="font-semibold">
                                {isRight ? 'Richtig!' : `Lösung: ${item.correctAnswer}`}
                              </p>
                              {showDe && <p dir="ltr" lang="de">{item.explanationDe}</p>}
                              {showAr && <p dir="rtl" lang="ar">{item.explanationAr}</p>}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </section>
                )}
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  /* -------------------- SPECIALIZED MODULES (10 AREAS) -------------------- */
  const levelSpecific = allForCategory.filter((e) => e.level === level);
  const displayedEntries =
    showAllLevels || levelSpecific.length === 0 ? allForCategory : levelSpecific;

  const extraUmgangsspracheIdioms =
    category === 'umgangssprache'
      ? ALL_IDIOM_ENTRIES.filter(
          (i) => i.subcategory === 'umgangssprache' || i.subcategory === 'alltagssprache'
        )
      : [];

  return (
    <div className="space-y-6" data-testid={`specialized-view-${category}`}>
      {/* Interactive Pronunciation Trainer Switcher for Area 30: Aussprachetraining */}
      {category === 'aussprachetraining' && (
        <div
          role="tablist"
          aria-label="Aussprachetraining Modus"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={pronunciationSubTab === 'interactive'}
            data-testid="lc-pron-tab-interactive"
            onClick={() => setPronunciationSubTab('interactive')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
              pronunciationSubTab === 'interactive'
                ? 'bg-[#0B1426] text-[#FBBF24]'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>Interaktiver Aussprache- &amp; Sprechtrainer (45 Sätze)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pronunciationSubTab === 'lessons'}
            data-testid="lc-pron-tab-lessons"
            onClick={() => setPronunciationSubTab('lessons')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
              pronunciationSubTab === 'lessons'
                ? 'bg-[#0B1426] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Phonetik-Lektionen &amp; Regeln ({allForCategory.length})</span>
          </button>
        </div>
      )}

      {category === 'aussprachetraining' && pronunciationSubTab === 'interactive' ? (
        <PronunciationTrainerWorkspace userId={userId} compact />
      ) : (
        <>
      {/* Header Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-950">
            {meta.de} · Niveau {level}
          </h2>
          {showAr && (
            <p dir="rtl" lang="ar" className="text-xs text-slate-600 mt-0.5">
              {meta.ar} — محتوى عملي مفتوح بالكامل لجميع المستويات A1–C2
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {category === 'aussprachetraining' && (
            <div className="flex items-center gap-1.5">
              <span className="text-slate-600">Tempo:</span>
              <button
                type="button"
                onClick={() => setSpeechRate(0.75)}
                className={`rounded-md border px-2 py-1 font-semibold ${
                  speechRate === 0.75
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                0.75x Langsam
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(0.95)}
                className={`rounded-md border px-2 py-1 font-semibold ${
                  speechRate === 0.95
                    ? 'border-[#0B1426] bg-[#0B1426] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                1.0x Normal
              </button>
            </div>
          )}

          {allForCategory.length > 1 && (
            <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={showAllLevels || levelSpecific.length === 0}
                onChange={(e) => setShowAllLevels(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Alle Niveaus A1–C2 ({allForCategory.length})</span>
            </label>
          )}
        </div>
      </section>

      {levelSpecific.length === 0 && allForCategory.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
          Für <strong>{meta.de}</strong> stehen dir folgende übergreifende Module (frei für alle Niveaus A1–C2) direkt zur Verfügung:
        </div>
      )}

      {/* Module Cards */}
      {displayedEntries.map((entry) => {
        const isCompleted = completedTopicIds.includes(entry.id);
        const isFavorite = favoriteIds.includes(entry.id);
        const hasNote = Boolean(notesByTopicId[entry.id]);
        const audioContent = entry.audioScript || entry.modelTextDe || entry.explanationDe;
        const isPlaying = speakingId === entry.id;

        return (
          <article
            key={entry.id}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
          >
            {/* Card Header */}
            <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6 flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 flex-1 min-w-0">
                <p className="text-xs font-bold text-[#C81E1E]">
                  {entry.level} · {entry.badgeDe}
                </p>
                {showDe && (
                  <h3 dir="ltr" lang="de" className="text-lg sm:text-xl font-bold text-slate-950">
                    {entry.titleDe}
                  </h3>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-base font-semibold text-slate-700">
                    {entry.titleAr}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(entry.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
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
                  onClick={() => openNoteEditor(entry.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    hasNote || noteOpenId === entry.id
                      ? 'border-sky-300 bg-sky-50 text-sky-900'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-[#0B1426]'
                  }`}
                >
                  <StickyNote className="h-3.5 w-3.5" />
                  <span>Notiz</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleComplete(entry.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B1426]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{isCompleted ? 'Abgeschlossen' : 'Abschließen'}</span>
                </button>
              </div>
            </div>

            {noteOpenId === entry.id && (
              <div className="border-b border-slate-200 bg-sky-50/40 px-5 py-3.5 sm:px-6 space-y-2">
                <label className="text-xs font-bold text-slate-900 block">
                  Persönliche Notiz zu „{entry.titleDe}“
                </label>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Schreibe hier eigene Beispiele, Fragen oder Merkhilfen..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#0B1426] focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700">
                    {noteSavedToast ? 'Notiz gespeichert!' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSaveNote(entry.id)}
                    className="rounded-lg bg-[#0B1426] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
                  >
                    Notiz speichern
                  </button>
                </div>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-6">
              {/* Bilingual Explanations (DE + Hocharabisch) */}
              <div
                className={`grid gap-4 ${
                  displayMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {showDe && (
                  <div
                    dir="ltr"
                    lang="de"
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0B1426]">
                      Erklärung auf Deutsch
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed">{entry.explanationDe}</p>
                  </div>
                )}
                {showAr && (
                  <div
                    dir="rtl"
                    lang="ar"
                    className="rounded-xl border border-slate-200 bg-amber-50/40 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#0B1426]">الشرح بالعربية الفصحى</p>
                    <p className="text-sm text-slate-800 leading-loose">{entry.explanationAr}</p>
                  </div>
                )}
              </div>

              {/* Moroccan Darija Explanation Card */}
              {showAr && entry.explanationDarija && (
                <div
                  dir="rtl"
                  lang="ar"
                  className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-1"
                >
                  <p className="text-xs font-bold text-amber-950">
                    توضيح مبسّط بالدارجة المغربية
                  </p>
                  <p className="text-sm text-slate-900 leading-loose">{entry.explanationDarija}</p>
                </div>
              )}

              {/* Key Points */}
              {entry.keyPoints.length > 0 && (
                <section className="space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-950">
                    Kernpunkte & Praxiswissen · النقاط العملية الأساسية
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {entry.keyPoints.map((kp, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5"
                      >
                        {showDe && (
                          <p dir="ltr" lang="de" className="text-xs font-medium text-slate-900 leading-relaxed">
                            {i + 1}. {kp.de}
                          </p>
                        )}
                        {showAr && (
                          <p dir="rtl" lang="ar" className="text-xs text-slate-700 leading-relaxed">
                            {kp.ar}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Redemittel */}
              {entry.redemittel && entry.redemittel.length > 0 && (
                <section className="space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-950">
                    Wichtige Formulierungen & Redemittel · عبارات جاهزة للاستعمال
                  </h4>
                  <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                    {entry.redemittel.map((rm, i) => (
                      <div
                        key={i}
                        className="p-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-1 flex-1 min-w-0">
                          {showDe && (
                            <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-950">
                              {rm.de}
                            </p>
                          )}
                          {showAr && (
                            <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                              {rm.ar}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakGermanText(rm.de, { rate: speechRate })}
                          className="inline-flex items-center gap-1 self-start sm:self-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426] shrink-0"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>Audio</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Model Text / Audio Script */}
              {entry.modelTextDe && (
                <section className="rounded-xl border border-slate-200 bg-[#0B1426]/[0.02] p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      {showDe && (
                        <h4 dir="ltr" lang="de" className="text-sm font-bold text-slate-950">
                          {entry.modelTitleDe || 'Mustertext / Trainingsbeispiel'}
                        </h4>
                      )}
                      {showAr && entry.modelTitleAr && (
                        <p dir="rtl" lang="ar" className="text-xs text-slate-600">
                          {entry.modelTitleAr}
                        </p>
                      )}
                    </div>

                    {isPlaying ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopGermanSpeech();
                          setSpeakingId(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Square className="h-3.5 w-3.5" />
                        <span>Stoppen</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          speakGermanText(audioContent, {
                            rate: speechRate,
                            onStart: () => setSpeakingId(entry.id),
                            onEnd: () => setSpeakingId(null),
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162647]"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" />
                        <span>Deutsch vorlesen</span>
                      </button>
                    )}
                  </div>

                  <div
                    className={`grid gap-4 ${
                      displayMode === 'both' && entry.modelTextAr
                        ? 'grid-cols-1 lg:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {showDe && (
                      <div
                        dir="ltr"
                        lang="de"
                        className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 whitespace-pre-line leading-relaxed"
                      >
                        {entry.modelTextDe}
                      </div>
                    )}
                    {showAr && entry.modelTextAr && (
                      <div
                        dir="rtl"
                        lang="ar"
                        className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 whitespace-pre-line leading-loose"
                      >
                        {entry.modelTextAr}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Checklist / Rubric */}
              {entry.rubricDe && entry.rubricDe.length > 0 && (
                <section className="rounded-xl border border-sky-200 bg-sky-50/40 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase text-sky-950">
                    Qualitäts-Checkliste
                  </p>
                  <ul className="space-y-1 text-xs text-slate-800">
                    {entry.rubricDe.map((r, i) => (
                      <li key={i}>✓ {r}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Common Mistakes */}
              {entry.commonMistakes && entry.commonMistakes.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <h4 className="text-sm font-bold text-slate-950">
                      Typische Fehler vermeiden · تجنّب الأخطاء الشائعة
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {entry.commonMistakes.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5 text-xs"
                      >
                        <p dir="ltr" lang="de" className="text-rose-700 line-through">
                          ✗ {m.wrong}
                        </p>
                        <p dir="ltr" lang="de" className="font-semibold text-emerald-800">
                          ✓ {m.correct}
                        </p>
                        {showDe && <p dir="ltr" lang="de" className="text-slate-700">{m.explanationDe}</p>}
                        {showAr && <p dir="rtl" lang="ar" className="text-slate-700">{m.explanationAr}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Interactive Practice */}
              {entry.practiceItems.length > 0 && (
                <section className="space-y-3 pt-2 border-t border-slate-200">
                  <h4 className="text-sm font-bold text-slate-950">
                    Interaktive Übung · تمرين تفاعلي
                  </h4>
                  {entry.practiceItems.map((item, idx) => {
                    const picked = answers[item.id];
                    const isRight = picked === item.correctAnswer;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                      >
                        {showDe && (
                          <p dir="ltr" lang="de" className="text-sm font-semibold text-slate-900">
                            {idx + 1}. {item.promptDe}
                          </p>
                        )}
                        {showAr && (
                          <p dir="rtl" lang="ar" className="text-xs text-slate-700">
                            {item.promptAr}
                          </p>
                        )}
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {item.options.map((opt) => {
                            const isPicked = picked === opt;
                            const isAns = opt === item.correctAnswer;
                            let cls =
                              'border-slate-200 bg-white text-slate-800 hover:border-[#0B1426]/40';
                            if (picked) {
                              if (isAns) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                              } else if (isPicked) {
                                cls = 'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                dir="ltr"
                                lang="de"
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                                }
                                className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {picked && (
                          <div
                            className={`rounded-lg border p-3 text-xs space-y-1 ${
                              isRight
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                : 'border-rose-200 bg-rose-50 text-rose-950'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-semibold">
                              {isRight ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                              ) : (
                                <XCircle className="h-4 w-4 text-rose-600" />
                              )}
                              <span>{isRight ? 'Richtig!' : `Lösung: ${item.correctAnswer}`}</span>
                            </div>
                            {showDe && <p dir="ltr" lang="de">{item.explanationDe}</p>}
                            {showAr && <p dir="rtl" lang="ar">{item.explanationAr}</p>}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>
              )}
            </div>
          </article>
        );
      })}

      {/* Extra Umgangssprache / Alltagssprache Expression Cards */}
      {extraUmgangsspracheIdioms.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-base font-bold text-slate-950">
            Häufige Ausdrücke der Alltagssprache & Umgangssprache (A1–C2)
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {extraUmgangsspracheIdioms.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{item.level} · Alltag / Umgangssprache</span>
                  <button
                    type="button"
                    onClick={() => speakGermanText(`${item.expressionDe}. ${item.exampleDe}`)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-[#0B1426]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Audio</span>
                  </button>
                </div>
                {showDe && (
                  <h4 dir="ltr" lang="de" className="text-base font-bold text-slate-950">
                    „{item.expressionDe}“
                  </h4>
                )}
                {showAr && (
                  <p dir="rtl" lang="ar" className="text-sm font-bold text-[#0B1426]">
                    {item.meaningAr}
                  </p>
                )}
                {showDe && item.standardEquivalentDe && (
                  <p dir="ltr" lang="de" className="text-xs text-slate-600">
                    <strong>Standardsprache:</strong> {item.standardEquivalentDe}
                  </p>
                )}
                {showAr && item.darijaMeaning && (
                  <p dir="rtl" lang="ar" className="text-xs text-amber-900 bg-amber-50 rounded-lg px-2.5 py-1.5">
                    <strong>بالدارجة:</strong> {item.darijaMeaning}
                  </p>
                )}
                <div className="rounded-lg bg-slate-50 p-2.5 text-xs space-y-1">
                  {showDe && <p dir="ltr" lang="de" className="text-slate-900">{item.exampleDe}</p>}
                  {showAr && <p dir="rtl" lang="ar" className="text-slate-600">{item.exampleAr}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
}

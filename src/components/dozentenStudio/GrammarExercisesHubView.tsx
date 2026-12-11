import { ArrowRight, CheckCircle2, Dices } from 'lucide-react';
import type { GrammarLevel, GrammarTopic } from '../../types/dozentenGrammarStudio';
import { pickRandomGrammarTopic } from '../../utils/dozentenGrammarLogic';
import { getLevelBadgeClasses } from './GrammarTopicArticleView';

interface GrammarExercisesHubViewProps {
  topics: GrammarTopic[];
  currentTopicId?: string;
  completedTopics: Record<string, boolean>;
  onJumpToTopicExercises: (topicId: string) => void;
}

const LEVELS: GrammarLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

const LEVEL_HEADINGS: Record<GrammarLevel, string> = {
  A1: 'A1 – Anfänger (Grundstufe 1)',
  A2: 'A2 – Grundlegende Kenntnisse (Grundstufe 2)',
  B1: 'B1 – Fortgeschrittene Sprachverwendung (Zertifikat Deutsch)',
  B2: 'B2 – Selbstständige Sprachverwendung (telc B2 / Beruf)',
  C1: 'C1 – Fachkundige Sprachkenntnisse (Hochschule / TestDaF / DSH)',
};

export function GrammarExercisesHubView({
  topics,
  currentTopicId,
  completedTopics,
  onJumpToTopicExercises,
}: GrammarExercisesHubViewProps) {
  const totalExercises = topics.reduce(
    (sum, t) =>
      sum +
      t.clozeExercise.items.length +
      t.transformExercise.items.length +
      t.mcExercise.items.length,
    0
  );

  const handleStartRandomSet = () => {
    const picked = pickRandomGrammarTopic(topics, currentTopicId);
    if (picked) {
      onJumpToTopicExercises(picked.id);
    }
  };

  return (
    <section
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 shadow-sm"
      data-testid="grammar-exercises-hub-view"
    >
      <div className="border-b-2 border-slate-100 pb-5 mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded mb-2 tabular-nums">
            {topics.length} Themen · {totalExercises.toLocaleString('de-DE')} Aufgaben
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            Online-Übungen nach Sprachniveau (A1–C1)
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Wählen Sie ein Grammatikthema aus – Sie springen direkt zu den 30 interaktiven Aufgaben (15 Lückentext + 10 Satzbau/Umformung + 5 Multiple Choice).
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartRandomSet}
          disabled={topics.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-red-600 disabled:opacity-40 text-white text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          <Dices className="w-4 h-4" aria-hidden="true" />
          🎲 Zufalls-Übungsset
        </button>
      </div>

      {topics.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Keine passenden Übungsmodule für den aktuellen Filter gefunden.
        </div>
      ) : (
        <div className="space-y-8">
          {LEVELS.map((lvl) => {
            const levelTopics = topics.filter((t) => t.level === lvl);
            if (levelTopics.length === 0) return null;

            return (
              <div key={lvl}>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded border text-xs font-extrabold ${getLevelBadgeClasses(
                        lvl
                      )}`}
                    >
                      {lvl}
                    </span>
                    <span>{LEVEL_HEADINGS[lvl]}</span>
                  </h2>
                  <span className="text-xs font-bold text-slate-500 tabular-nums whitespace-nowrap">
                    {levelTopics.length} Module
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {levelTopics.map((topic) => {
                    const done = Boolean(completedTopics[topic.id]);
                    const taskCount =
                      topic.clozeExercise.items.length +
                      topic.transformExercise.items.length +
                      topic.mcExercise.items.length;

                    return (
                      <div
                        key={topic.id}
                        className={`border rounded-lg p-4 flex flex-col justify-between gap-3 transition-colors ${
                          done
                            ? 'bg-emerald-50/40 border-emerald-200'
                            : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-semibold text-slate-500 truncate">
                              {topic.category}
                            </span>
                            <span className="text-[11px] font-bold text-slate-500 tabular-nums whitespace-nowrap">
                              {taskCount} Aufgaben
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900">
                            {topic.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                            {topic.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                          {done ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Erledigt
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-slate-500">
                              Offen
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onJumpToTopicExercises(topic.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                              done
                                ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                                : 'bg-red-600 hover:bg-red-700 text-white'
                            }`}
                          >
                            {done ? '✓ Wiederholen' : 'Übung starten'}
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Globe2, Loader2, X } from 'lucide-react';
import { BUILT_IN_TELC_ARCHIVE_TOPICS } from '../../data/telcArchive';
import type { DozentenExamPaper } from '../../types/dozentenExam';
import type { TelcArchiveLevel, TelcArchivePartId } from '../../types/telcArchive';
import {
  convertDozentenExamToArchiveTopics,
  mergeArchiveTopics,
  TELC_ARCHIVE_PARTS,
} from '../../utils/telcArchiveLogic';
import {
  loadLocalArchiveTopics,
  publishArchiveTopics,
} from '../../utils/telcArchiveStorage';

interface DozentenArchivePublishModalProps {
  exam: DozentenExamPaper;
  onClose: () => void;
  onPublished?: (message: string) => void;
}

export const DozentenArchivePublishModal: React.FC<DozentenArchivePublishModalProps> = ({
  exam,
  onClose,
  onPublished,
}) => {
  const defaultLevel: TelcArchiveLevel = exam.level === 'B1' ? 'B1' : 'B2';
  const [level, setLevel] = useState<TelcArchiveLevel>(defaultLevel);
  const [titleDe, setTitleDe] = useState<string>(exam.topic || exam.title);
  const [titleAr, setTitleAr] = useState<string>('');
  const [mode, setMode] = useState<'new-topic' | 'append-version'>('new-topic');
  const [selectedParts, setSelectedParts] = useState<TelcArchivePartId[]>([
    'lesen-1',
    'lesen-2',
    'lesen-3',
    'sprachbausteine-1',
    'sprachbausteine-2',
    'hoeren-schreiben',
  ]);
  const [targetTopicId, setTargetTopicId] = useState<string>('');
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const existingTopicsForLevel = useMemo(() => {
    const merged = mergeArchiveTopics(BUILT_IN_TELC_ARCHIVE_TOPICS, loadLocalArchiveTopics());
    return merged.filter((t) => t.level === level && t.versions.length < 3);
  }, [level]);

  const togglePart = (partId: TelcArchivePartId) => {
    setSelectedParts((prev) =>
      prev.includes(partId) ? prev.filter((p) => p !== partId) : [...prev, partId]
    );
  };

  const handlePublish = async () => {
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedDe = titleDe.trim();
    if (!trimmedDe) {
      setErrorMessage('Bitte gib einen deutschen Titel für die Themenkarte ein.');
      return;
    }

    let partsToPublish = selectedParts;
    let chosenTargetId: string | undefined;

    if (mode === 'append-version') {
      const target = existingTopicsForLevel.find((t) => t.id === targetTopicId);
      if (!target) {
        setErrorMessage('Bitte wähle ein bestehendes Thema aus, dem diese Variante hinzugefügt werden soll.');
        return;
      }
      partsToPublish = [target.part];
      chosenTargetId = target.id;
    } else if (partsToPublish.length === 0) {
      setErrorMessage('Bitte wähle mindestens einen Prüfungsteil zum Veröffentlichen aus.');
      return;
    }

    setIsPublishing(true);
    try {
      const cards = convertDozentenExamToArchiveTopics(exam, {
        level,
        titleDe: trimmedDe,
        titleAr: titleAr.trim() || trimmedDe,
        partsToPublish,
        mode,
        targetTopicId: chosenTargetId,
      });

      if (cards.length === 0) {
        setErrorMessage(
          'Für die ausgewählten Prüfungsteile liegen in dieser Prüfung noch keine Inhalte vor.'
        );
        setIsPublishing(false);
        return;
      }

      const result = await publishArchiveTopics(cards);
      const summary =
        mode === 'append-version'
          ? `Neue Variante erfolgreich im telc ${level}-Archiv veröffentlicht (${result.syncedCloud > 0 ? 'Cloud & Lokal' : 'Lokal gespeichert'}).`
          : `${result.savedLocally} Prüfungsteil(e) für „${trimmedDe}“ im telc ${level}-Archiv veröffentlicht (${result.syncedCloud > 0 ? 'Cloud & Lokal' : 'Lokal gespeichert'}).`;

      setStatusMessage(summary);
      onPublished?.(summary);
    } catch {
      setErrorMessage('Veröffentlichung fehlgeschlagen. Bitte versuche es erneut.');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-archive-modal-title"
      data-testid="dozenten-archive-publish-modal"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F1B33] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Globe2 className="h-5 w-5 text-amber-400" aria-hidden="true" />
            <div>
              <h3 id="publish-archive-modal-title" className="text-sm sm:text-base font-extrabold">
                Für Schüler in B1/B2-Archiv veröffentlichen
              </h3>
              <p className="text-[11px] text-slate-300">
                1-Klick-Übernahme ins interaktive telc Prüfungstraining (B1 &amp; B2)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dialog schließen"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* LEVEL SELECTION */}
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold text-[#0F1B33]">1. Ziel-Niveau im Schülerarchiv</span>
            <div className="grid grid-cols-2 gap-2">
              {(['B1', 'B2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={level === lvl}
                  onClick={() => {
                    setLevel(lvl);
                    setTargetTopicId('');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition cursor-pointer ${
                    level === lvl
                      ? 'border-[#0F1B33] bg-[#0F1B33] text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  telc {lvl} Prüfungsarchiv
                </button>
              ))}
            </div>
          </div>

          {/* PUBLISH MODE */}
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold text-[#0F1B33]">2. Veröffentlichungsmodus</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={mode === 'new-topic'}
                onClick={() => setMode('new-topic')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold text-left transition cursor-pointer ${
                  mode === 'new-topic'
                    ? 'border-[#C81E1E] bg-rose-50 text-[#C81E1E]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Als neues Thema anlegen
              </button>
              <button
                type="button"
                aria-pressed={mode === 'append-version'}
                onClick={() => setMode('append-version')}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold text-left transition cursor-pointer ${
                  mode === 'append-version'
                    ? 'border-[#C81E1E] bg-rose-50 text-[#C81E1E]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Als Variante (Version 2/3) ergänzen
              </button>
            </div>
          </div>

          {mode === 'new-topic' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="pub-title-de" className="text-xs font-extrabold text-[#0F1B33]">
                    Titel (Deutsch)
                  </label>
                  <input
                    id="pub-title-de"
                    type="text"
                    value={titleDe}
                    onChange={(e) => setTitleDe(e.target.value)}
                    placeholder="z. B. Digitalisierung im Beruf"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="pub-title-ar" className="text-xs font-extrabold text-[#0F1B33]">
                    Titel (Arabisch / بالعربية)
                  </label>
                  <input
                    id="pub-title-ar"
                    dir="rtl"
                    type="text"
                    value={titleAr}
                    onChange={(e) => setTitleAr(e.target.value)}
                    placeholder="مثال: الرقمنة في عالم الشغل"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-800 text-right focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-extrabold text-[#0F1B33]">
                  3. Welche Prüfungsteile veröffentlichen?
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TELC_ARCHIVE_PARTS.map((part) => {
                    const checked = selectedParts.includes(part.id);
                    return (
                      <label
                        key={part.id}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                          checked
                            ? 'border-[#0F1B33] bg-slate-100 text-[#0F1B33]'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePart(part.id)}
                          className="rounded border-slate-300 text-[#C81E1E] focus:ring-[#C81E1E]"
                        />
                        <span>{part.labelDe}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-1.5">
              <label htmlFor="pub-target-topic" className="text-xs font-extrabold text-[#0F1B33]">
                Bestehendes telc {level}-Thema auswählen (max. 3 Versionen)
              </label>
              <select
                id="pub-target-topic"
                value={targetTopicId}
                onChange={(e) => setTargetTopicId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C81E1E]"
              >
                <option value="">Bitte Thema wählen…</option>
                {existingTopicsForLevel.map((t) => (
                  <option key={t.id} value={t.id}>
                    [{t.part}] {t.titleDe} / {t.titleAr} (aktuell {t.versions.length} Version
                    {t.versions.length > 1 ? 'en' : ''})
                  </option>
                ))}
              </select>
            </div>
          )}

          {errorMessage && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
              {errorMessage}
            </div>
          )}

          {statusMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Schließen
          </button>
          <button
            type="button"
            data-testid="confirm-publish-archive-btn"
            disabled={isPublishing}
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C81E1E] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#A81818] disabled:opacity-60 cursor-pointer"
          >
            {isPublishing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Jetzt im Schülerarchiv veröffentlichen</span>
          </button>
        </div>
      </div>
    </div>
  );
};

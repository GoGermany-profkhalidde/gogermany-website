import React, { useMemo, useRef, useState } from 'react';
import { Highlighter, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import type {
  ExamCenterPassage,
  FontSizeScale,
  HighlightColor,
  TextHighlight,
} from '../../types/examCenter';
import {
  addTextHighlight,
  buildAnnotatedTextSegments,
  removeTextHighlight,
} from '../../utils/examCenterEngine';
import { getFontScaleClasses } from '../../utils/examCenterStorage';

interface EvidenceQuoteItem {
  questionNumber: number;
  quote: string;
}

interface HighlightableReadingPassageProps {
  passage: ExamCenterPassage;
  highlights: TextHighlight[];
  onHighlightsChange: (next: TextHighlight[]) => void;
  fontSizeScale: FontSizeScale;
  /** Evidence quotes shown automatically in emerald after grading or in Training mode */
  evidenceQuotes?: EvidenceQuoteItem[];
  readOnlyHighlight?: boolean;
}

const COLOR_STYLES: Record<
  HighlightColor,
  { label: string; markClass: string; swatchClass: string }
> = {
  yellow: {
    label: 'Gelb',
    markClass: 'bg-amber-200/90 text-slate-950 rounded px-0.5',
    swatchClass: 'bg-amber-300 border-amber-500',
  },
  green: {
    label: 'Grün',
    markClass: 'bg-lime-200/90 text-slate-950 rounded px-0.5',
    swatchClass: 'bg-lime-300 border-lime-600',
  },
  blue: {
    label: 'Blau',
    markClass: 'bg-sky-200/90 text-slate-950 rounded px-0.5',
    swatchClass: 'bg-sky-300 border-sky-600',
  },
  pink: {
    label: 'Rosa',
    markClass: 'bg-rose-200/90 text-slate-950 rounded px-0.5',
    swatchClass: 'bg-rose-300 border-rose-500',
  },
};

export const HighlightableReadingPassage: React.FC<HighlightableReadingPassageProps> = ({
  passage,
  highlights,
  onHighlightsChange,
  fontSizeScale,
  evidenceQuotes = [],
  readOnlyHighlight = false,
}) => {
  const [activeColor, setActiveColor] = useState<HighlightColor>('yellow');
  const [tapMode, setTapMode] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const fontClasses = getFontScaleClasses(fontSizeScale);

  const passageHighlights = useMemo(
    () => highlights.filter((h) => h.passageId === passage.id),
    [highlights, passage.id]
  );

  // Compute paragraph offsets in joined text so offsets stay deterministic across renders
  const paragraphOffsets = useMemo(() => {
    const offsets: number[] = [];
    let cursor = 0;
    for (const p of passage.paragraphs) {
      offsets.push(cursor);
      cursor += p.length + 1; // +1 for '\n'
    }
    return offsets;
  }, [passage.paragraphs]);

  const handleMarkSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !containerRef.current) {
      setStatusNotice('Bitte wählen Sie zuerst ein Wort oder einen Satz im Text aus.');
      setTimeout(() => setStatusNotice(null), 2600);
      return;
    }
    const selectedText = sel.toString().trim();
    if (selectedText.length < 2) return;

    const anchorNode = sel.anchorNode;
    if (!anchorNode || !containerRef.current.contains(anchorNode)) return;

    // Locate paragraph element containing the selection
    let el: HTMLElement | null =
      anchorNode.nodeType === Node.ELEMENT_NODE
        ? (anchorNode as HTMLElement)
        : anchorNode.parentElement;
    while (el && !el.dataset.paraIndex) {
      el = el.parentElement;
    }
    const paraIndex = el ? Number(el.dataset.paraIndex) : -1;
    if (paraIndex < 0 || paraIndex >= passage.paragraphs.length) return;

    const paraText = passage.paragraphs[paraIndex];
    const localIdx = paraText.indexOf(selectedText);
    if (localIdx === -1) {
      setStatusNotice('Bitte markieren Sie Text innerhalb eines einzelnen Absatzes.');
      setTimeout(() => setStatusNotice(null), 2600);
      return;
    }

    const globalStart = paragraphOffsets[paraIndex] + localIdx;
    const globalEnd = globalStart + selectedText.length;

    const updated = addTextHighlight(highlights, {
      passageId: passage.id,
      start: globalStart,
      end: globalEnd,
      text: selectedText,
      color: activeColor,
    });
    onHighlightsChange(updated);
    sel.removeAllRanges();
    setStatusNotice(`Markiert (${COLOR_STYLES[activeColor].label}): „${selectedText.slice(0, 36)}${selectedText.length > 36 ? '…' : ''}“`);
    setTimeout(() => setStatusNotice(null), 2200);
  };

  // Smartphone-friendly tap-to-highlight individual sentences
  const handleSentenceTap = (paraIndex: number, sentence: string) => {
    if (!tapMode || readOnlyHighlight) return;
    const paraText = passage.paragraphs[paraIndex];
    const localIdx = paraText.indexOf(sentence);
    if (localIdx === -1) return;
    const globalStart = paragraphOffsets[paraIndex] + localIdx;
    const globalEnd = globalStart + sentence.length;
    const existing = passageHighlights.find(
      (h) => h.start === globalStart && h.end === globalEnd
    );
    if (existing) {
      onHighlightsChange(removeTextHighlight(highlights, existing.id));
    } else {
      onHighlightsChange(
        addTextHighlight(highlights, {
          passageId: passage.id,
          start: globalStart,
          end: globalEnd,
          text: sentence,
          color: activeColor,
        })
      );
    }
  };

  const handleClearPassageHighlights = () => {
    onHighlightsChange(highlights.filter((h) => h.passageId !== passage.id));
  };

  return (
    <article className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Passage Header */}
      <div className="px-5 py-4 sm:px-7 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {passage.label} · {passage.genre}
          </span>
          {evidenceQuotes.length > 0 && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Textbelege automatisch markiert
            </span>
          )}
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#0B1426] leading-snug">
          {passage.title}
        </h3>
        <p className="text-sm text-slate-600 mt-1">{passage.instructions}</p>
      </div>

      {/* Interactive Highlighter Toolbar */}
      {!readOnlyHighlight && (
        <div className="px-5 py-3 sm:px-7 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mr-1">
              <Highlighter className="w-4 h-4 text-amber-600" />
              Textmarker:
            </span>
            {(Object.keys(COLOR_STYLES) as HighlightColor[]).map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setActiveColor(color)}
                aria-label={`Textmarker ${COLOR_STYLES[color].label}`}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  activeColor === color
                    ? 'border-[#0B1426] bg-slate-100 text-[#0B1426] ring-1 ring-[#0B1426]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className={`w-3 h-3 rounded-full border ${COLOR_STYLES[color].swatchClass}`} />
                {COLOR_STYLES[color].label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleMarkSelection}
              className="ml-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0B1426] text-white hover:bg-slate-800 transition cursor-pointer"
            >
              Auswahl markieren
            </button>

            <button
              type="button"
              onClick={() => setTapMode((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                tapMode
                  ? 'bg-amber-50 border-amber-400 text-amber-900'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              title="Ideal für Smartphone & Tablet: Tippen Sie direkt auf einen Satz zum Markieren"
            >
              {tapMode ? 'Satz-Antippen: AN' : 'Smartphone Satz-Modus'}
            </button>
          </div>

          {passageHighlights.length > 0 && (
            <button
              type="button"
              onClick={handleClearPassageHighlights}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-900 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Markierungen ({passageHighlights.length}) löschen
            </button>
          )}
        </div>
      )}

      {statusNotice && (
        <div className="px-5 py-2 sm:px-7 bg-amber-50 border-b border-amber-200 text-xs font-medium text-amber-950 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          {statusNotice}
        </div>
      )}

      {/* Optional Passage Image */}
      {passage.imageUrl && (
        <div className="px-5 pt-5 sm:px-7">
          <img
            src={passage.imageUrl}
            alt={passage.title}
            className="w-full max-h-72 object-cover rounded-xl border border-slate-200"
          />
        </div>
      )}

      {/* Reading Body */}
      <div
        ref={containerRef}
        onMouseUp={() => {
          // Auto-hint only if user selected text cleanly
          const sel = window.getSelection();
          if (sel && !sel.isCollapsed && sel.toString().trim().length >= 3 && !readOnlyHighlight && !tapMode) {
            // Keep selection ready for one-click "Auswahl markieren" or instant mark
          }
        }}
        className={`px-5 py-6 sm:px-8 sm:py-7 space-y-5 text-slate-900 select-text ${fontClasses.readingBody}`}
      >
        {passage.paragraphs.map((para, paraIdx) => {
          const offset = paragraphOffsets[paraIdx];
          if (tapMode && !readOnlyHighlight) {
            // Split into sentences for effortless smartphone tapping
            const sentences = para.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [para];
            return (
              <p key={paraIdx} data-para-index={paraIdx} className="leading-relaxed">
                {sentences.map((sent, sIdx) => {
                  const trimmed = sent.trim();
                  const localIdx = para.indexOf(trimmed);
                  const gStart = offset + Math.max(0, localIdx);
                  const hl = passageHighlights.find(
                    (h) => h.start <= gStart && h.end >= gStart + trimmed.length
                  );
                  return (
                    <span
                      key={sIdx}
                      onClick={() => handleSentenceTap(paraIdx, trimmed)}
                      className={`cursor-pointer transition rounded px-0.5 hover:bg-amber-100/70 ${
                        hl ? COLOR_STYLES[hl.color].markClass : ''
                      }`}
                    >
                      {sent}
                    </span>
                  );
                })}
              </p>
            );
          }

          const segments = buildAnnotatedTextSegments(
            para,
            offset,
            passageHighlights,
            evidenceQuotes
          );

          return (
            <p key={paraIdx} data-para-index={paraIdx} className="font-normal">
              {segments.map((seg, idx) => {
                const hasEvidence = seg.evidenceQuestionNumbers.length > 0;
                const hlClass = seg.highlightColor ? COLOR_STYLES[seg.highlightColor].markClass : '';
                if (!hasEvidence && !hlClass) {
                  return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
                }
                return (
                  <React.Fragment key={idx}>
                    <mark
                      className={`${hlClass} ${
                        hasEvidence
                          ? 'bg-emerald-100 text-emerald-950 underline decoration-emerald-600 decoration-2 underline-offset-4 rounded px-0.5'
                          : ''
                      }`}
                    >
                      {seg.text}
                    </mark>
                    {hasEvidence && (
                      <span className="ml-1.5 inline-flex items-center align-middle px-1.5 py-0.5 text-[11px] leading-none font-bold bg-emerald-700 text-white rounded not-italic no-underline select-none">
                        Beleg #{seg.evidenceQuestionNumbers.join(',')}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </p>
          );
        })}
      </div>

      {/* Saved Highlights Strip */}
      {passageHighlights.length > 0 && (
        <div className="px-5 py-3 sm:px-7 bg-slate-50 border-t border-slate-200">
          <p className="text-xs font-bold text-slate-600 mb-2">
            Ihre gespeicherten Textmarkierungen ({passageHighlights.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {passageHighlights.map((hl) => (
              <span
                key={hl.id}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border border-slate-300 ${COLOR_STYLES[hl.color].markClass}`}
              >
                <span>„{hl.text.length > 48 ? `${hl.text.slice(0, 48)}…` : hl.text}“</span>
                {!readOnlyHighlight && (
                  <button
                    type="button"
                    onClick={() => onHighlightsChange(removeTextHighlight(highlights, hl.id))}
                    className="text-slate-700 hover:text-rose-700 font-bold ml-1 cursor-pointer"
                    aria-label="Markierung entfernen"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

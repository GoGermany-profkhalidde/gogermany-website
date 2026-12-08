import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  splitTextByEvidenceAnchors,
  type ExamEvidenceAnchor,
} from '../../utils/examEvidenceEngine';

export interface EvidenceHighlightedTextProps {
  text: string;
  /** Evidence anchors to highlight (pass empty array before evaluation or after reset!) */
  anchors: ExamEvidenceAnchor[];
  /** Currently flashing anchorId triggered by "🔍 Stelle im Text zeigen" */
  activeAnchorId: string | null;
  isDark?: boolean;
  /**
   * Optional inner word renderer so interactive word-marking and Arabic
   * click-to-translate Merkliste keep working inside both plain & evidence spans!
   */
  renderInnerText?: (slice: string, keyPrefix: string) => ReactNode;
  keyPrefix?: string;
}

/**
 * Renders any reading paragraph or Hören transcript line with automatic
 * post-evaluation evidence highlighting + inline `[Aufgabe X]` badge.
 */
export function EvidenceHighlightedText({
  text,
  anchors,
  activeAnchorId,
  isDark = false,
  renderInnerText,
  keyPrefix = 'ev',
}: EvidenceHighlightedTextProps) {
  const segments = splitTextByEvidenceAnchors(text, anchors);

  return (
    <>
      {segments.map((seg, idx) => {
        const segKey = `${keyPrefix}-s-${idx}`;
        const content = renderInnerText ? renderInnerText(seg.text, segKey) : seg.text;

        if (seg.type !== 'evidence' || !seg.anchor) {
          return <span key={segKey}>{content}</span>;
        }

        const { anchor } = seg;
        const isFlashing = activeAnchorId === anchor.anchorId;

        const markCls = isFlashing
          ? isDark
            ? 'bg-amber-400/35 text-white ring-2 ring-amber-300 shadow-[0_0_0_3px_rgba(251,191,36,0.28)]'
            : 'bg-amber-200 text-[#162647] ring-2 ring-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.25)]'
          : anchor.isCorrect
            ? isDark
              ? 'bg-emerald-500/20 text-emerald-50 border-b border-emerald-400/60'
              : 'bg-emerald-100/85 text-[#162647] border-b border-emerald-400/70'
            : isDark
              ? 'bg-amber-400/20 text-amber-50 border-b border-amber-400/60'
              : 'bg-amber-100/90 text-[#162647] border-b border-amber-400/70';

        const badgeCls = isFlashing
          ? 'bg-[#C81E1E] text-white scale-105'
          : anchor.isCorrect
            ? isDark
              ? 'bg-emerald-500/90 text-slate-950'
              : 'bg-emerald-700 text-white'
            : isDark
              ? 'bg-amber-400 text-slate-950'
              : 'bg-[#162647] text-[#FBBF24]';

        return (
          <mark
            key={segKey}
            id={anchor.anchorId}
            data-testid={`evidence-mark-${anchor.taskNumber}`}
            data-evidence-active={isFlashing ? 'true' : 'false'}
            className={`rounded-md px-1 py-0.5 transition-all duration-300 scroll-mt-36 ${markCls}`}
          >
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 mr-1.5 text-[10px] font-black tracking-wide align-middle transition-transform select-none ${badgeCls}`}
            >
              [{anchor.badgeLabel}]
            </span>
            {content}
          </mark>
        );
      })}
    </>
  );
}

/**
 * Reusable hook to smoothly scroll to an evidence anchor in the left pane,
 * optionally executing a pre-scroll hook (e.g. opening Hören transcript or
 * switching mobile pane to the left text), and flashing the passage briefly.
 */
export function useEvidenceScrollFlash() {
  const [activeAnchorId, setActiveAnchorId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearFlash = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setActiveAnchorId(null);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const jumpToEvidence = useCallback(
    (anchorId: string, beforeScroll?: () => void) => {
      beforeScroll?.();
      setActiveAnchorId(anchorId);

      const attemptScroll = (retriesLeft: number) => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (retriesLeft > 0) {
          window.requestAnimationFrame(() => attemptScroll(retriesLeft - 1));
        }
      };

      // Allow React state updates (like opening transcript or switching mobile pane) to flush
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => attemptScroll(6));
      });

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setActiveAnchorId(null);
        timerRef.current = null;
      }, 2400);
    },
    []
  );

  return { activeAnchorId, jumpToEvidence, clearFlash };
}

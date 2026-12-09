import { ShieldAlert, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  COPYRIGHT_WARNING_AR,
  COPYRIGHT_WARNING_DE,
  WATERMARK_TEXT,
  evaluateProtectedKeyEvent,
  isEditableElementTarget,
  shouldBlockContentProtectionEvent,
} from '../../utils/contentProtectionLogic';

interface ContentProtectionGuardProps {
  /** Renders the subtle repeating diagonal watermark over protected learning/exam areas */
  showWatermark: boolean;
  /** Optional signed-in student display name for personalized dynamic watermark */
  watermarkUserLabel?: string | null;
  /** When true (Prof. Khalid / Admin signed in), disables all content/copy/screenshot protections completely */
  isAdminBypass?: boolean;
}

export function ContentProtectionGuard({
  showWatermark,
  watermarkUserLabel,
  isAdminBypass = false,
}: ContentProtectionGuardProps) {
  const [warningToastVisible, setWarningToastVisible] = useState(false);
  const [blurOverlayVisible, setBlurOverlayVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  const triggerWarningToast = useCallback(() => {
    setWarningToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setWarningToastVisible(false);
    }, 3400);
  }, []);

  const triggerScreenshotBlur = useCallback(
    (autoClearMs: number | null = 3600) => {
      setBlurOverlayVisible(true);
      triggerWarningToast();
      if (blurTimerRef.current) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      if (autoClearMs !== null) {
        blurTimerRef.current = window.setTimeout(() => {
          setBlurOverlayVisible(false);
        }, autoClearMs);
      }
    },
    [triggerWarningToast]
  );

  // Toggle CSS admin exemption class on <body> so Prof. Khalid can freely select, copy, and print
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isAdminBypass) {
      document.body.classList.add('gg-admin-unprotected');
      setWarningToastVisible(false);
      setBlurOverlayVisible(false);
    } else {
      document.body.classList.remove('gg-admin-unprotected');
    }
    return () => {
      document.body.classList.remove('gg-admin-unprotected');
    };
  }, [isAdminBypass]);

  useEffect(() => {
    // Prof. Khalid (Admin): attach ZERO copy/selection/shortcut/blur restrictions
    if (isAdminBypass) {
      return;
    }

    const resolveTargetElement = (target: EventTarget | null): HTMLElement | null => {
      if (target instanceof HTMLElement) return target;
      if (target instanceof Node) return target.parentElement;
      return null;
    };

    const isProtectedEvent = (target: EventTarget | null): boolean => {
      const el = resolveTargetElement(target);
      return shouldBlockContentProtectionEvent({
        isAdminBypass,
        tagName: el?.tagName,
        isContentEditable: Boolean(el?.isContentEditable),
      });
    };

    // 1. Block Copy & Cut outside editable inputs (while allowing text highlighting for translation)
    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isProtectedEvent(e.target)) return;
      e.preventDefault();
      try {
        e.clipboardData?.setData('text/plain', '');
      } catch {
        // Ignore browser restrictions on clipboardData
      }
      triggerWarningToast();
    };

    // 2. Block Right-Click Context Menu outside editable inputs
    const handleContextMenu = (e: MouseEvent) => {
      if (!isProtectedEvent(e.target)) return;
      e.preventDefault();
      triggerWarningToast();
    };

    // 3. Block Text & Media Dragging outside editable inputs & interactive exercise drag-and-drop tiles
    const handleDragStart = (e: DragEvent) => {
      const targetEl = e.target instanceof HTMLElement ? e.target : null;
      if (targetEl?.closest('[data-exercise-draggable="true"], button[draggable="true"]')) {
        return;
      }
      if (!isProtectedEvent(e.target)) return;
      e.preventDefault();
      triggerWarningToast();
    };

    // 4. Block Prohibited Keyboard Shortcuts (Ctrl+C/X/U/S/P, F12, PrintScreen, screenshot chords)
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable = isEditableElementTarget(target?.tagName, Boolean(target?.isContentEditable));
      const check = evaluateProtectedKeyEvent(
        {
          key: e.key,
          code: e.code,
          ctrlKey: e.ctrlKey,
          metaKey: e.metaKey,
          shiftKey: e.shiftKey,
          altKey: e.altKey,
        },
        isEditable
      );

      if (check.blocked) {
        e.preventDefault();
        e.stopPropagation();
        if (check.triggerBlurOverlay) {
          triggerScreenshotBlur(3600);
        } else {
          triggerWarningToast();
        }
      }
    };

    // PrintScreen on Windows often fires only on keyup
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            void navigator.clipboard.writeText('').catch(() => {});
          }
        } catch {
          // Ignore clipboard permission denials
        }
        triggerScreenshotBlur(3600);
      }
    };

    // 5. Screenshot / Screen-Capture Focus Loss Protection (visibilitychange & blur)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerScreenshotBlur(null);
      } else {
        // Keep warning briefly visible when returning so user sees copyright notice, then clear
        if (blurTimerRef.current) {
          window.clearTimeout(blurTimerRef.current);
        }
        blurTimerRef.current = window.setTimeout(() => {
          setBlurOverlayVisible(false);
        }, 1600);
      }
    };

    const handleWindowBlur = () => {
      // Do not blur when focus moves inside an iframe or form input within the page
      if (document.activeElement && document.activeElement.tagName === 'IFRAME') return;
      triggerScreenshotBlur(null);
    };

    const handleWindowFocus = () => {
      if (blurTimerRef.current) {
        window.clearTimeout(blurTimerRef.current);
      }
      blurTimerRef.current = window.setTimeout(() => {
        setBlurOverlayVisible(false);
      }, 900);
    };

    // 6. Print event fallback
    const handleBeforePrint = () => {
      triggerScreenshotBlur(3600);
    };

    document.addEventListener('copy', handleCopyOrCut, true);
    document.addEventListener('cut', handleCopyOrCut, true);
    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('dragstart', handleDragStart, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('beforeprint', handleBeforePrint);

    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current);
      document.removeEventListener('copy', handleCopyOrCut, true);
      document.removeEventListener('cut', handleCopyOrCut, true);
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('beforeprint', handleBeforePrint);
    };
  }, [isAdminBypass, triggerScreenshotBlur, triggerWarningToast]);

  const watermarkTileDataUrl = useMemo(() => {
    const label = watermarkUserLabel
      ? `${WATERMARK_TEXT} · ${watermarkUserLabel.slice(0, 28)}`
      : WATERMARK_TEXT;
    const escaped = label
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="220" viewBox="0 0 420 220"><text x="210" y="110" text-anchor="middle" dominant-baseline="middle" transform="rotate(-24 210 110)" fill="#64748B" fill-opacity="0.11" font-family="system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="0.06em">${escaped}</text></svg>`;
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  }, [watermarkUserLabel]);

  if (isAdminBypass) {
    return null;
  }

  return (
    <>
      {/* Subtle Dynamic Diagonal Watermark in Protected Learning & Exam Areas */}
      {showWatermark && (
        <div
          aria-hidden="true"
          data-testid="protected-content-watermark"
          style={{ backgroundImage: watermarkTileDataUrl }}
          className="pointer-events-none fixed inset-0 z-20 select-none bg-repeat"
        />
      )}

      {/* Non-Blocking Anti-Copy / Anti-Right-Click Copyright Warning Toast */}
      {warningToastVisible && !blurOverlayVisible && (
        <div
          role="alert"
          data-testid="copyright-warning-toast"
          className="fixed left-1/2 top-4 z-[95] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-[#FBBF24]/70 bg-[#0B1426]/95 px-4 py-3 text-white shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1 text-xs">
              <p className="font-bold leading-snug text-white">{COPYRIGHT_WARNING_DE}</p>
              <p dir="rtl" className="text-right font-semibold leading-snug text-[#FDE68A]">
                {COPYRIGHT_WARNING_AR}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWarningToastVisible(false)}
              aria-label="Warnung schließen"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Screenshot / Focus-Loss Blur Overlay */}
      {blurOverlayVisible && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label="Urheberrechtsschutz"
          data-testid="screenshot-blur-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1426]/85 p-4 backdrop-blur-2xl"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#FBBF24]/65 bg-[#0F1E3A] p-6 text-center text-white shadow-2xl space-y-4">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C81E1E]/25 text-[#FBBF24] ring-1 ring-[#FBBF24]/45">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="font-display text-base sm:text-lg font-extrabold leading-snug text-white">
                {COPYRIGHT_WARNING_DE}
              </p>
              <p dir="rtl" className="text-sm font-bold leading-relaxed text-[#FDE68A]">
                {COPYRIGHT_WARNING_AR}
              </p>
              <p className="text-xs text-slate-300">
                © 2026 GoGermany – Deutsch lernen mit Prof. Khalid · Alle Rechte vorbehalten.
              </p>
            </div>
            <button
              type="button"
              data-testid="dismiss-blur-overlay-btn"
              onClick={() => setBlurOverlayVisible(false)}
              className="inline-flex items-center justify-center rounded-xl bg-[#FBBF24] px-5 py-2.5 text-xs font-extrabold text-[#0B1426] transition hover:bg-[#FDE047]"
            >
              Verstanden · Weiterlernen / متابعة التعلم
            </button>
          </div>
        </div>
      )}
    </>
  );
}

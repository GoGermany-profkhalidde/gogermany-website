export type BlockedShortcutReason =
  | 'copy'
  | 'cut'
  | 'save'
  | 'print'
  | 'source'
  | 'devtools'
  | 'screenshot';

export interface KeyEventLike {
  key: string;
  code?: string;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey?: boolean;
}

export interface ShortcutCheckResult {
  blocked: boolean;
  reason: BlockedShortcutReason | null;
  triggerBlurOverlay: boolean;
}

export const COPYRIGHT_WARNING_DE =
  '⚠️ Urheberrechtsschutz: Kopieren und Screenshots sind auf GoGermany nicht gestattet!';

export const COPYRIGHT_WARNING_AR =
  '⚠️ حماية حقوق النشر: النسخ ولقطات الشاشة غير مسموح بها على منصة GoGermany!';

export const WATERMARK_TEXT = 'GoGermany · Prof. Khalid · Geschützter Inhalt';

/**
 * Determines whether a keyboard event is a prohibited copy, print, save, DevTools,
 * or screenshot shortcut under GoGermany's copyright protection policy.
 */
export function evaluateProtectedKeyEvent(
  event: KeyEventLike,
  isEditableInput = false
): ShortcutCheckResult {
  const key = (event.key || '').toLowerCase();
  const code = (event.code || '').toLowerCase();
  const mod = Boolean(event.ctrlKey || event.metaKey);

  // 1. PrintScreen key (Windows / Linux / external keyboards) -> always block + blur overlay
  if (key === 'printscreen' || code === 'printscreen') {
    return { blocked: true, reason: 'screenshot', triggerBlurOverlay: true };
  }

  // 2. macOS / Windows common screenshot chords (Cmd+Shift+3/4/5 or Ctrl/Cmd+Shift+S)
  if (
    event.metaKey &&
    event.shiftKey &&
    (key === '3' || key === '4' || key === '5' || key === 's')
  ) {
    return { blocked: true, reason: 'screenshot', triggerBlurOverlay: true };
  }
  if (event.ctrlKey && event.shiftKey && key === 's') {
    return { blocked: true, reason: 'screenshot', triggerBlurOverlay: true };
  }

  // 3. F12 DevTools
  if (key === 'f12' || code === 'f12') {
    return { blocked: true, reason: 'devtools', triggerBlurOverlay: false };
  }

  // 4. Ctrl/Cmd + Shift + I / J / C (DevTools inspector)
  if (mod && event.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
    return { blocked: true, reason: 'devtools', triggerBlurOverlay: false };
  }

  // 5. Ctrl/Cmd + U (View Page Source)
  if (mod && !event.shiftKey && key === 'u') {
    return { blocked: true, reason: 'source', triggerBlurOverlay: false };
  }

  // 6. Ctrl/Cmd + S (Save Page)
  if (mod && !event.shiftKey && key === 's') {
    return { blocked: true, reason: 'save', triggerBlurOverlay: false };
  }

  // 7. Ctrl/Cmd + P (Print / Save as PDF)
  if (mod && !event.shiftKey && key === 'p') {
    return { blocked: true, reason: 'print', triggerBlurOverlay: true };
  }

  // 8. Ctrl/Cmd + C (Copy) and Ctrl/Cmd + X (Cut)
  // Block copy/cut everywhere outside editable form fields so students can edit their own text in inputs/textareas
  if (mod && !event.shiftKey && (key === 'c' || key === 'x')) {
    if (isEditableInput) {
      return { blocked: false, reason: null, triggerBlurOverlay: false };
    }
    return {
      blocked: true,
      reason: key === 'x' ? 'cut' : 'copy',
      triggerBlurOverlay: false,
    };
  }

  return { blocked: false, reason: null, triggerBlurOverlay: false };
}

/**
 * Checks whether an element tag/role represents an editable field where typing
 * (and native focus) must remain completely unobstructed.
 */
export function isEditableElementTarget(
  tagName: string | undefined | null,
  isContentEditable = false
): boolean {
  if (isContentEditable) return true;
  const upper = (tagName || '').toUpperCase();
  return upper === 'INPUT' || upper === 'TEXTAREA' || upper === 'SELECT';
}

/**
 * Determines whether a copy, cut, contextmenu, or dragstart event should be blocked.
 * Always allows Admin bypass and editable form fields, while blocking all protected
 * learning/reading content (including dragging highlighted text).
 */
export function shouldBlockContentProtectionEvent(params: {
  isAdminBypass: boolean;
  tagName?: string | null;
  isContentEditable?: boolean;
}): boolean {
  if (params.isAdminBypass) return false;
  if (isEditableElementTarget(params.tagName, Boolean(params.isContentEditable))) {
    return false;
  }
  return true;
}

export const ADMIN_PROTECTION_BYPASS_EMAIL = 'prof.khalid.de@gmail.com';

export interface ProtectionUserLike {
  role?: string | null;
  firebaseRole?: string | null;
  email?: string | null;
}

/**
 * Returns true ONLY when Prof. Khalid (Admin / Dozent) is signed in, completely disabling
 * copy, right-click, shortcut, selection, print, blur-overlay, and watermark restrictions.
 * All guests and normal student accounts remain strictly protected (returns false).
 */
export function shouldBypassContentProtection(
  user: ProtectionUserLike | null | undefined
): boolean {
  if (!user) return false;
  if (user.role === 'admin' || user.firebaseRole === 'dozent') return true;
  const normalizedEmail = (user.email || '').trim().toLowerCase();
  return normalizedEmail === ADMIN_PROTECTION_BYPASS_EMAIL;
}


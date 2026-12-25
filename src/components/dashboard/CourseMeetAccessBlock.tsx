import {
  CalendarClock,
  Check,
  Copy,
  ExternalLink,
  Lock,
  LogIn,
  MessageCircle,
  Pencil,
  Save,
  Video,
  X,
} from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import type { UserProfile } from '../../types/account';
import { buildLiveCoursesAdviceWhatsAppHref } from '../../utils/liveCourseCatalogLogic';
import {
  DEFAULT_NEXT_SESSION_LABEL,
  getSafeExternalMeetHref,
  LIVE_COURSE_MEET_LIMITS,
  LIVE_MEET_APPROVED_EMPTY_NOTICE,
  LIVE_MEET_LOCKED_NOTICE,
  resolveCourseMeetAccessView,
  validateLiveCourseMeetDraft,
  type LiveCourseMeetRoomConfig,
  type LiveCourseMeetRoomDraft,
} from '../../utils/liveCourseMeetLogic';

interface CourseMeetAccessBlockProps {
  courseId: string;
  courseTitleDe: string;
  currentUser?: UserProfile | null;
  roomConfig?: LiveCourseMeetRoomConfig | null;
  onSaveRoom?: (
    courseId: string,
    draft: LiveCourseMeetRoomDraft
  ) => Promise<{ savedToCloud: boolean }>;
  onOpenLogin?: (prompt?: string) => void;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below for restricted iframe contexts
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CourseMeetAccessBlock({
  courseId,
  courseTitleDe,
  currentUser,
  roomConfig,
  onSaveRoom,
  onOpenLogin,
}: CourseMeetAccessBlockProps) {
  const accessView = resolveCourseMeetAccessView(currentUser, roomConfig);
  const safeMeetHref = accessView.canViewMeetLink
    ? getSafeExternalMeetHref(accessView.meetUrl)
    : null;

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const [editing, setEditing] = useState(false);
  const [meetUrlInput, setMeetUrlInput] = useState(accessView.meetUrl ?? '');
  const [sessionInput, setSessionInput] = useState(accessView.nextSessionLabel);
  const [groupNoteInput, setGroupNoteInput] = useState(accessView.groupNote);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof LiveCourseMeetRoomDraft, string>>
  >({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const openEditor = () => {
    setMeetUrlInput(accessView.meetUrl ?? '');
    setSessionInput(accessView.nextSessionLabel || DEFAULT_NEXT_SESSION_LABEL);
    setGroupNoteInput(accessView.groupNote ?? '');
    setFieldErrors({});
    setSaveError(null);
    setSaveNotice(null);
    setEditing(true);
  };

  const handleCopyLink = async () => {
    if (!safeMeetHref) return;
    const ok = await copyTextToClipboard(safeMeetHref);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      setCopied(true);
      setCopyError(false);
    } else {
      setCopied(false);
      setCopyError(true);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 2600);
  };

  const handleSubmitAdminForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!onSaveRoom) return;

    setSaveError(null);
    setSaveNotice(null);

    const draft: LiveCourseMeetRoomDraft = {
      meetUrl: meetUrlInput,
      nextSessionLabel: sessionInput,
      groupNote: groupNoteInput,
    };

    const check = validateLiveCourseMeetDraft(draft);
    if (!check.ok || !check.value) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSaving(true);
    try {
      const result = await onSaveRoom(courseId, check.value);
      setEditing(false);
      setSaveNotice(
        result.savedToCloud
          ? 'Google-Meet-Daten gespeichert.'
          : 'Lokal gespeichert (Cloud-Sync folgt bei Verbindung).'
      );
      window.setTimeout(() => setSaveNotice(null), 3200);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Änderungen konnten nicht gespeichert werden.'
      );
    } finally {
      setSaving(false);
    }
  };

  /* 1. NICHT FREIGESCHALTETE BESUCHER: Link bleibt streng verborgen (DE + AR Hinweis + WhatsApp-CTA) */
  if (!accessView.canViewMeetLink) {
    return (
      <div
        data-testid={`course-meet-locked-${courseId}`}
        className="rounded-xl border border-[#FBBF24]/25 bg-[#0F172A]/85 px-3.5 py-3 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FBBF24]">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{LIVE_MEET_LOCKED_NOTICE.badgeDe}</span>
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-300">
          {accessView.lockedNoticeDe}
        </p>
        <p
          dir="rtl"
          lang="ar"
          className="text-xs leading-relaxed font-semibold text-[#FBBF24]/95 text-right border-t border-white/10 pt-1.5"
        >
          {accessView.lockedNoticeAr}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <a
            href={buildLiveCoursesAdviceWhatsAppHref(courseTitleDe)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`course-meet-whatsapp-btn-${courseId}`}
            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-3 py-1.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(22,163,74,0.28)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Per WhatsApp anfragen</span>
          </a>

          {accessView.accessState === 'guest' && onOpenLogin && (
            <button
              type="button"
              data-testid={`course-meet-login-btn-${courseId}`}
              onClick={() =>
                onOpenLogin(
                  `Bitte melde dich an, um nach der Freischaltung den Google-Meet-Link für „${courseTitleDe}“ zu sehen.`
                )
              }
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-3 py-1.5 text-xs font-extrabold text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Anmelden</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  /* 2. FREIGESCHALTETE TEILNEHMER & PROF. KHALID (ADMIN) */
  return (
    <div
      data-testid={`course-meet-approved-${courseId}`}
      className="rounded-xl border border-emerald-400/35 bg-[#0F172A]/90 px-3.5 py-3.5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
            <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Google Meet · Live-Zugang freigeschaltet</span>
          </span>
        </div>

        {accessView.canEditMeetRoom && !editing && (
          <button
            type="button"
            data-testid={`course-meet-edit-btn-${courseId}`}
            onClick={openEditor}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#FBBF24]/45 bg-[#FBBF24]/10 hover:bg-[#FBBF24]/20 px-2.5 py-1 text-[11px] font-extrabold text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pencil className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Meet-Link bearbeiten</span>
          </button>
        )}
      </div>

      {saveNotice && (
        <p
          role="status"
          className="text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 rounded-lg px-2.5 py-1.5"
        >
          {saveNotice}
        </p>
      )}

      {/* Admin-Editor (nur Prof. Khalid) */}
      {accessView.canEditMeetRoom && editing ? (
        <form
          onSubmit={handleSubmitAdminForm}
          noValidate
          data-testid={`course-meet-admin-form-${courseId}`}
          className="space-y-3 border-t border-white/10 pt-3"
        >
          <div className="space-y-1">
            <label
              htmlFor={`meet-url-${courseId}`}
              className="block text-[11px] font-extrabold text-slate-200"
            >
              Google Meet-Link (optional · leer lassen zum Entfernen)
            </label>
            <input
              id={`meet-url-${courseId}`}
              data-testid={`course-meet-url-input-${courseId}`}
              type="url"
              value={meetUrlInput}
              onChange={(e) => {
                setMeetUrlInput(e.target.value);
                setFieldErrors((prev) => ({ ...prev, meetUrl: undefined }));
              }}
              maxLength={LIVE_COURSE_MEET_LIMITS.meetUrlMax}
              placeholder="https://meet.google.com/abc-defg-hij"
              className={`w-full rounded-lg border bg-[#1E293B] px-3 py-2 text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                fieldErrors.meetUrl ? 'border-[#EF4444]' : 'border-white/15'
              }`}
            />
            {fieldErrors.meetUrl && (
              <p role="alert" className="text-[11px] font-semibold text-[#FCA5A5]">
                {fieldErrors.meetUrl}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor={`meet-session-${courseId}`}
              className="block text-[11px] font-extrabold text-slate-200"
            >
              Nächster Termin / Hinweis (Standard: nach Absprache)
            </label>
            <input
              id={`meet-session-${courseId}`}
              data-testid={`course-meet-session-input-${courseId}`}
              type="text"
              value={sessionInput}
              onChange={(e) => {
                setSessionInput(e.target.value);
                setFieldErrors((prev) => ({
                  ...prev,
                  nextSessionLabel: undefined,
                }));
              }}
              maxLength={LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax}
              placeholder="z. B. nach Absprache oder Di & Do · 19:00 Uhr"
              className={`w-full rounded-lg border bg-[#1E293B] px-3 py-2 text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                fieldErrors.nextSessionLabel ? 'border-[#EF4444]' : 'border-white/15'
              }`}
            />
            {fieldErrors.nextSessionLabel && (
              <p role="alert" className="text-[11px] font-semibold text-[#FCA5A5]">
                {fieldErrors.nextSessionLabel}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor={`meet-note-${courseId}`}
              className="block text-[11px] font-extrabold text-slate-200"
            >
              Gruppen-Hinweis (optional)
            </label>
            <textarea
              id={`meet-note-${courseId}`}
              data-testid={`course-meet-note-input-${courseId}`}
              rows={2}
              value={groupNoteInput}
              onChange={(e) => {
                setGroupNoteInput(e.target.value);
                setFieldErrors((prev) => ({ ...prev, groupNote: undefined }));
              }}
              maxLength={LIVE_COURSE_MEET_LIMITS.groupNoteMax}
              placeholder="z. B. Bitte 5 Min. vorher beitreten & PDF-Arbeitsblatt bereithalten."
              className={`w-full rounded-lg border bg-[#1E293B] px-3 py-2 text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                fieldErrors.groupNote ? 'border-[#EF4444]' : 'border-white/15'
              }`}
            />
            {fieldErrors.groupNote && (
              <p role="alert" className="text-[11px] font-semibold text-[#FCA5A5]">
                {fieldErrors.groupNote}
              </p>
            )}
          </div>

          {saveError && (
            <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
              {saveError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              data-testid={`course-meet-save-btn-${courseId}`}
              disabled={saving}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] disabled:opacity-60 px-3.5 py-1.5 text-xs font-black text-[#0B1120] transition-colors cursor-pointer"
            >
              <Save className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{saving ? 'Speichert...' : 'Speichern'}</span>
            </button>

            <button
              type="button"
              onClick={() => setEditing(false)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/12 px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Abbrechen</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-2.5">
          {/* Termin-Zeile */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-200">
            <CalendarClock
              className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]"
              aria-hidden="true"
            />
            <span className="font-bold text-slate-400">Nächster Termin:</span>
            <span className="font-extrabold text-white">
              {accessView.nextSessionLabel}
            </span>
          </div>

          {/* Optionaler Gruppen-Hinweis */}
          {accessView.groupNote && (
            <p
              data-testid={`course-meet-group-note-${courseId}`}
              className="rounded-lg border border-white/10 bg-[#1E293B]/80 px-3 py-2 text-xs leading-relaxed text-slate-200"
            >
              {accessView.groupNote}
            </p>
          )}

          {/* Aktions-Buttons: Google Meet öffnen (neuer Tab) + Link kopieren */}
          {safeMeetHref ? (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <a
                href={safeMeetHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`course-meet-open-btn-${courseId}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Google Meet öffnen</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                data-testid={`course-meet-copy-btn-${courseId}`}
                onClick={handleCopyLink}
                aria-label={`Google-Meet-Link für ${courseTitleDe} kopieren`}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#FBBF24]/60 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-300">Link kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-4 w-4 shrink-0 text-[#FBBF24]"
                      aria-hidden="true"
                    />
                    <span>Link kopieren</span>
                  </>
                )}
              </button>

              {copyError && (
                <span role="status" className="text-[11px] font-semibold text-[#FCA5A5]">
                  Kopieren fehlgeschlagen – bitte über „Google Meet öffnen“ starten.
                </span>
              )}
            </div>
          ) : (
            <div className="space-y-1 text-xs">
              <p className="text-slate-300 leading-relaxed">
                {LIVE_MEET_APPROVED_EMPTY_NOTICE.bodyDe}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-semibold text-[#FBBF24]/95 text-right"
              >
                {LIVE_MEET_APPROVED_EMPTY_NOTICE.bodyAr}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

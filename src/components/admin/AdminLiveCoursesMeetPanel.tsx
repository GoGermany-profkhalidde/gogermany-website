import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  RefreshCw,
  Save,
  Search,
  Unlock,
  Users,
  Video,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { StudentSummary, UserProfile } from '../../types/account';
import { LIVE_COURSE_MATRIX } from '../../utils/liveCourseCatalogLogic';
import {
  countConfiguredMeetRooms,
  DEFAULT_NEXT_SESSION_LABEL,
  getSafeExternalMeetHref,
  LIVE_COURSE_MEET_LIMITS,
  validateLiveCourseMeetDraft,
  type LiveCourseMeetRoomConfig,
  type LiveCourseMeetRoomDraft,
} from '../../utils/liveCourseMeetLogic';
import {
  fetchLiveCourseMeetRooms,
  LIVE_COURSE_MEET_UPDATED_EVENT,
  saveLiveCourseMeetRoom,
} from '../../utils/liveCourseMeetService';

interface AdminLiveCoursesMeetPanelProps {
  adminEmail: string;
  adminName?: string;
  students: StudentSummary[];
  savingStudent: boolean;
  onToggleStudentApproval: (
    studentId: string,
    approve: boolean,
    studentName: string
  ) => Promise<void>;
}

type StudentFilterMode = 'all' | 'pending-locked' | 'approved';

async function copyText(value: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const el = document.createElement('textarea');
    el.value = value;
    el.setAttribute('readonly', 'true');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

function isStudentApprovedForLiveMeet(student: StudentSummary): boolean {
  if (student.status === 'active') return true;
  if (
    student.isApproved === true &&
    student.status !== 'paused' &&
    student.status !== 'rejected' &&
    student.status !== 'deleted'
  ) {
    return true;
  }
  return false;
}

export function AdminLiveCoursesMeetPanel({
  adminEmail,
  adminName,
  students,
  savingStudent,
  onToggleStudentApproval,
}: AdminLiveCoursesMeetPanelProps) {
  const adminProfile = useMemo<UserProfile>(
    () => ({
      id: 'dozent-admin',
      fullName: adminName?.trim() || 'Prof. Khalid',
      email: adminEmail,
      targetLevel: 'C2',
      role: 'admin',
      firestoreRole: 'dozent',
      firebaseRole: 'dozent',
      status: 'active',
      isApproved: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }),
    [adminEmail, adminName]
  );

  const [rooms, setRooms] = useState<Record<string, LiveCourseMeetRoomConfig>>({});
  const [drafts, setDrafts] = useState<Record<string, LiveCourseMeetRoomDraft>>({});
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [savingCourseId, setSavingCourseId] = useState<string | null>(null);
  const [courseErrors, setCourseErrors] = useState<Record<string, string>>({});
  const [courseSavedNotice, setCourseSavedNotice] = useState<
    Record<string, string>
  >({});
  const [copiedCourseId, setCopiedCourseId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [studentQuery, setStudentQuery] = useState('');
  const [studentFilter, setStudentFilter] = useState<StudentFilterMode>('all');
  const [togglingStudentId, setTogglingStudentId] = useState<string | null>(null);

  const syncDraftsFromRooms = useCallback(
    (loaded: Record<string, LiveCourseMeetRoomConfig>) => {
      const nextDrafts: Record<string, LiveCourseMeetRoomDraft> = {};
      for (const course of LIVE_COURSE_MATRIX) {
        const room = loaded[course.id];
        nextDrafts[course.id] = {
          meetUrl: room?.meetUrl ?? '',
          nextSessionLabel: room?.nextSessionLabel || DEFAULT_NEXT_SESSION_LABEL,
          groupNote: room?.groupNote ?? '',
        };
      }
      setDrafts(nextDrafts);
    },
    []
  );

  const loadRooms = useCallback(async () => {
    setLoadingRooms(true);
    try {
      const loaded = await fetchLiveCourseMeetRooms(adminProfile);
      setRooms(loaded);
      syncDraftsFromRooms(loaded);
    } finally {
      setLoadingRooms(false);
    }
  }, [adminProfile, syncDraftsFromRooms]);

  useEffect(() => {
    void loadRooms();

    const handleExternalUpdate = (event: Event) => {
      const custom = event as CustomEvent<{
        rooms?: Record<string, LiveCourseMeetRoomConfig>;
      }>;
      if (custom.detail?.rooms) {
        setRooms(custom.detail.rooms);
      }
    };

    window.addEventListener(LIVE_COURSE_MEET_UPDATED_EVENT, handleExternalUpdate);
    return () => {
      window.removeEventListener(
        LIVE_COURSE_MEET_UPDATED_EVENT,
        handleExternalUpdate
      );
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [loadRooms]);

  const updateDraftField = (
    courseId: string,
    field: keyof LiveCourseMeetRoomDraft,
    value: string
  ) => {
    setDrafts((prev) => ({
      ...prev,
      [courseId]: {
        meetUrl: prev[courseId]?.meetUrl ?? '',
        nextSessionLabel:
          prev[courseId]?.nextSessionLabel ?? DEFAULT_NEXT_SESSION_LABEL,
        groupNote: prev[courseId]?.groupNote ?? '',
        [field]: value,
      },
    }));
    setCourseErrors((prev) => {
      if (!prev[courseId]) return prev;
      const copy = { ...prev };
      delete copy[courseId];
      return copy;
    });
  };

  const handleSaveCourse = async (courseId: string) => {
    const draft = drafts[courseId] ?? {
      meetUrl: '',
      nextSessionLabel: DEFAULT_NEXT_SESSION_LABEL,
      groupNote: '',
    };

    const validation = validateLiveCourseMeetDraft(draft);
    if (!validation.ok || !validation.value) {
      const firstError =
        Object.values(validation.errors).find(Boolean) ??
        'Bitte prüfe die Eingaben für diesen Kurs.';
      setCourseErrors((prev) => ({ ...prev, [courseId]: firstError }));
      return;
    }

    setSavingCourseId(courseId);
    setCourseErrors((prev) => {
      const copy = { ...prev };
      delete copy[courseId];
      return copy;
    });

    try {
      const result = await saveLiveCourseMeetRoom(
        courseId,
        validation.value,
        adminProfile
      );
      setRooms((prev) => ({ ...prev, [courseId]: result.room }));
      setDrafts((prev) => ({
        ...prev,
        [courseId]: {
          meetUrl: result.room.meetUrl,
          nextSessionLabel: result.room.nextSessionLabel,
          groupNote: result.room.groupNote,
        },
      }));
      setCourseSavedNotice((prev) => ({
        ...prev,
        [courseId]: result.savedToCloud
          ? 'In Firestore gespeichert – für freigeschaltete Schüler sofort sichtbar.'
          : 'Lokal gespeichert (Cloud-Sync folgt bei Online-Verbindung).',
      }));
      window.setTimeout(() => {
        setCourseSavedNotice((prev) => {
          const copy = { ...prev };
          delete copy[courseId];
          return copy;
        });
      }, 3600);
    } catch (error) {
      setCourseErrors((prev) => ({
        ...prev,
        [courseId]:
          error instanceof Error
            ? error.message
            : 'Google-Meet-Link konnte nicht gespeichert werden.',
      }));
    } finally {
      setSavingCourseId(null);
    }
  };

  const handleCopySavedLink = async (courseId: string, href: string) => {
    const ok = await copyText(href);
    if (!ok) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedCourseId(courseId);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedCourseId(null);
    }, 2400);
  };

  const activeStudentsPool = useMemo(
    () => students.filter((s) => s.status !== 'deleted'),
    [students]
  );

  const approvedCount = useMemo(
    () => activeStudentsPool.filter(isStudentApprovedForLiveMeet).length,
    [activeStudentsPool]
  );

  const lockedCount = activeStudentsPool.length - approvedCount;

  const filteredStudents = useMemo(() => {
    const needle = studentQuery.trim().toLowerCase();
    return activeStudentsPool.filter((student) => {
      const approved = isStudentApprovedForLiveMeet(student);
      if (studentFilter === 'approved' && !approved) return false;
      if (studentFilter === 'pending-locked' && approved) return false;
      if (!needle) return true;
      return (
        student.fullName.toLowerCase().includes(needle) ||
        student.email.toLowerCase().includes(needle) ||
        (student.phone ?? '').toLowerCase().includes(needle) ||
        student.targetLevel.toLowerCase().includes(needle)
      );
    });
  }, [activeStudentsPool, studentFilter, studentQuery]);

  const handleToggleStudent = async (
    student: StudentSummary,
    approve: boolean
  ) => {
    setTogglingStudentId(student.id);
    try {
      await onToggleStudentApproval(student.id, approve, student.fullName);
    } finally {
      setTogglingStudentId(null);
    }
  };

  const configuredCount = countConfiguredMeetRooms(rooms);

  return (
    <div
      data-testid="admin-live-courses-meet-panel"
      className="space-y-6 rounded-2xl border border-[#FBBF24]/30 bg-[#0B1120] p-4 sm:p-6 text-slate-100 shadow-[0_14px_40px_rgba(0,0,0,0.4)]"
    >
      {/* HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FBBF24]">
            <Video className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GoGermany · Live-Kurse &amp; Google Meet</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
            Live-Kurse &amp; Meet-Links verwalten
          </h2>
          <p
            dir="rtl"
            lang="ar"
            className="text-xs sm:text-sm font-bold text-[#FBBF24] text-left"
          >
            إدارة روابط Google Meet وتفعيل حسابات الطلاب للدورات المباشرة
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-extrabold text-emerald-300 tabular-nums">
            <Video className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {configuredCount} / {LIVE_COURSE_MATRIX.length} Meet-Links aktiv
            </span>
          </span>
          <button
            type="button"
            onClick={() => void loadRooms()}
            disabled={loadingRooms}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1E293B] hover:bg-[#273549] px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loadingRooms ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Neu laden</span>
          </button>
        </div>
      </div>

      {/* ABSCHNITT 1: GOOGLE-MEET-LINKS PRO KURS */}
      <section aria-label="Google-Meet-Links pro Kurs" className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-white">
              1. Google-Meet-Links für alle Live-Kurse
            </h3>
            <p className="text-xs text-slate-400">
              Trage pro Kurs den Google-Meet-Link ein (z. B. https://meet.google.com/abc-defg-hij). Nur freigeschaltete Schüler sehen den Button „Google Meet öffnen“.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {LIVE_COURSE_MATRIX.map((course) => {
            const draft = drafts[course.id] ?? {
              meetUrl: '',
              nextSessionLabel: DEFAULT_NEXT_SESSION_LABEL,
              groupNote: '',
            };
            const savedHref = getSafeExternalMeetHref(rooms[course.id]?.meetUrl);
            const isSaving = savingCourseId === course.id;
            const errMsg = courseErrors[course.id];
            const okMsg = courseSavedNotice[course.id];
            const isExam = course.category === 'exam-prep';

            return (
              <div
                key={course.id}
                data-testid={`admin-meet-course-card-${course.id}`}
                className="rounded-2xl border border-white/12 bg-[#1E293B]/95 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex rounded-lg border px-2 py-0.5 text-[11px] font-black ${
                          isExam
                            ? 'border-[#F87171]/45 bg-[#EF4444]/15 text-[#FCA5A5]'
                            : 'border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24]'
                        }`}
                      >
                        {course.levelCode}
                      </span>
                      {savedHref ? (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Link aktiv</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-400">
                          Noch kein Link
                        </span>
                      )}
                    </div>
                    <h4 className="font-display text-sm sm:text-base font-extrabold text-white">
                      {course.titleDe}
                    </h4>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="text-xs font-bold text-[#FBBF24] text-left"
                    >
                      {course.titleAr}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <label
                      htmlFor={`admin-meet-url-${course.id}`}
                      className="block text-[11px] font-extrabold text-slate-200"
                    >
                      Google-Meet-Link (HTTPS)
                    </label>
                    <input
                      id={`admin-meet-url-${course.id}`}
                      data-testid={`admin-meet-url-input-${course.id}`}
                      type="url"
                      value={draft.meetUrl}
                      onChange={(e) =>
                        updateDraftField(course.id, 'meetUrl', e.target.value)
                      }
                      maxLength={LIVE_COURSE_MEET_LIMITS.meetUrlMax}
                      placeholder="https://meet.google.com/abc-defg-hij"
                      className="w-full rounded-xl border border-white/15 bg-[#0F172A] px-3 py-2 text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label
                        htmlFor={`admin-meet-session-${course.id}`}
                        className="block text-[11px] font-extrabold text-slate-200"
                      >
                        Nächster Termin
                      </label>
                      <input
                        id={`admin-meet-session-${course.id}`}
                        data-testid={`admin-meet-session-input-${course.id}`}
                        type="text"
                        value={draft.nextSessionLabel}
                        onChange={(e) =>
                          updateDraftField(
                            course.id,
                            'nextSessionLabel',
                            e.target.value
                          )
                        }
                        maxLength={LIVE_COURSE_MEET_LIMITS.nextSessionLabelMax}
                        placeholder={DEFAULT_NEXT_SESSION_LABEL}
                        className="w-full rounded-xl border border-white/15 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor={`admin-meet-note-${course.id}`}
                        className="block text-[11px] font-extrabold text-slate-200"
                      >
                        Gruppen-Hinweis (optional)
                      </label>
                      <input
                        id={`admin-meet-note-${course.id}`}
                        data-testid={`admin-meet-note-input-${course.id}`}
                        type="text"
                        value={draft.groupNote}
                        onChange={(e) =>
                          updateDraftField(course.id, 'groupNote', e.target.value)
                        }
                        maxLength={LIVE_COURSE_MEET_LIMITS.groupNoteMax}
                        placeholder="z. B. Gruppe 1 · Bitte 5 Min. vorher da sein"
                        className="w-full rounded-xl border border-white/15 bg-[#0F172A] px-3 py-2 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                      />
                    </div>
                  </div>
                </div>

                {errMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/15 px-3 py-1.5 text-xs font-semibold text-[#FCA5A5]"
                  >
                    {errMsg}
                  </p>
                )}

                {okMsg && (
                  <p
                    role="status"
                    className="rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300"
                  >
                    {okMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    data-testid={`admin-meet-save-btn-${course.id}`}
                    disabled={isSaving}
                    onClick={() => void handleSaveCourse(course.id)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#FBBF24] hover:bg-[#F59E0B] disabled:opacity-60 px-3.5 py-2 text-xs font-black text-[#0B1120] transition-colors cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isSaving ? 'Speichert...' : 'Speichern'}</span>
                  </button>

                  {savedHref && (
                    <>
                      <a
                        href={savedHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-xs font-extrabold text-white transition-colors"
                      >
                        <Video className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Google Meet öffnen</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          void handleCopySavedLink(course.id, savedHref)
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#0F172A] hover:border-[#FBBF24]/55 px-3 py-2 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                      >
                        {copiedCourseId === course.id ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span className="text-emerald-300">Kopiert</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="h-3.5 w-3.5 text-[#FBBF24]"
                              aria-hidden="true"
                            />
                            <span>Link kopieren</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABSCHNITT 2: SCHÜLER PER KLICK FREISCHALTEN / SPERREN */}
      <section
        aria-label="Schüler für Live-Kurse freischalten oder sperren"
        className="space-y-4 border-t border-white/10 pt-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="font-display text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
              <span>2. Schüler-Freischaltung (Freischalten / Sperren)</span>
            </h3>
            <p className="text-xs text-slate-400">
              Freigeschaltete Schüler sehen sofort den Button „Google Meet öffnen“ und „Link kopieren“ unter „Deutsch online lernen“.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="text-xs font-bold text-[#FBBF24] text-left"
            >
              تفعيل أو إيقاف صلاحية الطلاب لرؤية رابط Google Meet
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStudentFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                studentFilter === 'all'
                  ? 'bg-[#FBBF24] text-[#0B1120]'
                  : 'bg-[#1E293B] text-slate-300 hover:text-white'
              }`}
            >
              Alle ({activeStudentsPool.length})
            </button>
            <button
              type="button"
              onClick={() => setStudentFilter('pending-locked')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                studentFilter === 'pending-locked'
                  ? 'bg-[#EF4444] text-white'
                  : 'bg-[#1E293B] text-slate-300 hover:text-white'
              }`}
            >
              Wartend / Gesperrt ({lockedCount})
            </button>
            <button
              type="button"
              onClick={() => setStudentFilter('approved')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                studentFilter === 'approved'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1E293B] text-slate-300 hover:text-white'
              }`}
            >
              Freigeschaltet ({approvedCount})
            </button>
          </div>
        </div>

        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={studentQuery}
            onChange={(e) => setStudentQuery(e.target.value)}
            placeholder="Schüler suchen (Name, E-Mail, Niveau)..."
            className="w-full rounded-xl border border-white/15 bg-[#0F172A] pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
          />
        </div>

        {filteredStudents.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#1E293B]/70 px-4 py-6 text-center text-xs sm:text-sm text-slate-400">
            Keine Schüler für diese Auswahl gefunden.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredStudents.map((student) => {
              const approved = isStudentApprovedForLiveMeet(student);
              const busy =
                savingStudent || togglingStudentId === student.id;

              return (
                <div
                  key={student.id}
                  data-testid={`admin-meet-student-row-${student.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#1E293B]/95 px-4 py-3"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-extrabold text-white truncate">
                        {student.fullName}
                      </span>
                      <span className="rounded-md border border-[#FBBF24]/35 bg-[#FBBF24]/10 px-1.5 py-0.5 text-[10px] font-black text-[#FBBF24]">
                        {student.targetLevel}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-extrabold ${
                          approved
                            ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                            : 'border-[#F87171]/35 bg-[#EF4444]/15 text-[#FCA5A5]'
                        }`}
                      >
                        {approved
                          ? 'Freigeschaltet'
                          : student.status === 'pending'
                            ? 'Wartend'
                            : 'Gesperrt'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 truncate">
                      {student.email}
                      {student.phone ? ` · ${student.phone}` : ''}
                    </p>
                  </div>

                  {approved ? (
                    <button
                      type="button"
                      data-testid={`admin-meet-lock-student-${student.id}`}
                      disabled={busy}
                      onClick={() => void handleToggleStudent(student, false)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-[#F87171]/45 bg-[#EF4444]/15 hover:bg-[#EF4444]/30 disabled:opacity-60 px-3 py-1.5 text-xs font-extrabold text-[#FCA5A5] hover:text-white transition-colors cursor-pointer"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sperren</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-testid={`admin-meet-approve-student-${student.id}`}
                      disabled={busy}
                      onClick={() => void handleToggleStudent(student, true)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-3 py-1.5 text-xs font-extrabold text-white shadow-[0_4px_14px_rgba(16,185,129,0.28)] transition-colors cursor-pointer"
                    >
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Freischalten</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

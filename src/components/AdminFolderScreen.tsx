import {
  Activity,
  ArrowLeft,
  Award,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Copy,
  Crown,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderLock,
  Headphones,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Unlock,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ALL_EXERCISES } from '../data/exercises';
import type {
  AccountStatus,
  ActivityEntry,
  ActivityEventType,
  AdminActivityResponse,
  LanguageLevelCode,
  PublicVisitorSummary,
  StudentRecord,
  StudentSummary,
} from '../types/account';
import type { ExerciseProgress } from '../types/exam';
import {
  clearAdminActivityLog,
  fetchAdminActivity,
  fetchPublicVisitorSummary,
  hasConfiguredApiBackend,
} from '../utils/apiClient';
import {
  clearLiveMonitoringLogs,
  subscribePublicVisitorSummary,
} from '../utils/liveMonitoringClient';
import {
  LIVE_MONITORING_PAUSED_MESSAGE,
  isFirestoreQuotaError,
} from '../utils/firestoreQuotaGuard';
import type { LiveMonitoringSnapshot } from '../types/liveMonitoring';
import {
  getUserInitials,
  parseRestorableStudentsFromJson,
} from '../utils/firebaseAuthHelpers';
import { formatDisplayContactForStudent } from '../utils/studentLoginHelpers';
import { resolveAdminStudentNotificationState } from '../utils/approvalNotificationLogic';
import {
  buildAdminStudentDiffPatch,
  formatAdminFirestoreError,
  normalizeStudentPinInput,
} from '../utils/adminStudentUpdateLogic';
import {
  ALL_CEFR_LEVELS,
  deleteFirestoreStudentByDozent,
  exportFirestoreStudentsForDozent,
  fetchFirestoreStudentDetail,
  fetchFirestoreStudentsForDozent,
  restoreFirestoreStudentToPendingByDozent,
  restoreHardDeletedStudentToPendingByDozent,
  softDeleteFirestoreStudentByDozent,
  updateFirestoreStudentByDozent,
} from '../utils/firebaseUserService';
import { BrandLogo } from './BrandLogo';
import {
  AdminAudioTab,
  AdminLessonsTab,
  AdminStudentAssignmentsCard,
} from './admin/AdminCmsAndAudioPanel';
import { AdminDeutschlandPanel } from './admin/AdminDeutschlandPanel';
import { AdminExamCenterPanel } from './admin/AdminExamCenterPanel';
import { AdminLearningCenterPanel } from './admin/AdminLearningCenterPanel';
import { AdminVideoStudioPanel } from './admin/AdminVideoStudioPanel';
import { AdminDictationPanel } from './admin/AdminDictationPanel';
import { AdminExerciseStudioPanel } from './admin/AdminExerciseStudioPanel';
import { AdminVipPanel } from './admin/AdminVipPanel';
import { AdminGrammarVocabAccessCard } from './admin/AdminGrammarVocabAccessCard';
import { AdminCareerStudioAccessCard } from './admin/AdminCareerStudioAccessCard';
import { LiveMonitoringDashboard } from './admin/LiveMonitoringDashboard';
import {
  copyDirectLinkToClipboard,
  getCurrentPlacementTestDirectUrl,
} from '../utils/placementTestRouteLogic';

export type AdminFolderTab =
  | 'students'
  | 'exercise-studio'
  | 'vip'
  | 'learning-center-cms'
  | 'video-studio'
  | 'dictation'
  | 'exam-center'
  | 'deutschland-center'
  | 'lessons'
  | 'audio'
  | 'activity';

interface AdminFolderScreenProps {
  token?: string | null;
  adminEmail: string;
  adminName?: string;
  adminPhotoURL?: string;
  initialTab?: AdminFolderTab;
  onOpenGrammarVocab?: () => void;
  onOpenCareerStudio?: () => void;
  onOpenDozentenStudio?: () => void;
  onBackHome: () => void;
  onLogout: () => void;
}

const LEVELS: LanguageLevelCode[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function AdminFolderScreen({
  token = null,
  adminEmail,
  adminName,
  adminPhotoURL,
  initialTab = 'students',
  onOpenGrammarVocab,
  onOpenCareerStudio,
  onOpenDozentenStudio,
  onBackHome,
  onLogout,
}: AdminFolderScreenProps) {
  const hasServerCmsToken = Boolean(token);
  const [activeTab, setActiveTab] = useState<AdminFolderTab>(
    !hasServerCmsToken && (initialTab === 'lessons' || initialTab === 'audio')
      ? 'students'
      : initialTab
  );
  const folderPath = 'Firestore · users/';
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [activity, setActivity] = useState<AdminActivityResponse | null>(null);
  const [publicSummary, setPublicSummary] = useState<PublicVisitorSummary>({
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<StudentRecord | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingActivity, setLoadingActivity] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [confirmClearLog, setConfirmClearLog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedPinUid, setCopiedPinUid] = useState<string | null>(null);
  const [placementLinkCopied, setPlacementLinkCopied] = useState(false);
  const [liveOnlineCount, setLiveOnlineCount] = useState<number | null>(null);
  const [liveSnapshot, setLiveSnapshot] = useState<LiveMonitoringSnapshot | null>(null);
  const placementDirectUrl = getCurrentPlacementTestDirectUrl();

  // Filters
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<LanguageLevelCode | 'alle'>('alle');
  const [statusFilter, setStatusFilter] = useState<AccountStatus | 'alle'>('alle');
  const [activityFilter, setActivityFilter] = useState<'alle' | 'auth' | 'visit'>('alle');
  const [activitySearch, setActivitySearch] = useState('');

  // Editable form state
  const [editName, setEditName] = useState('');
  const [editPin, setEditPin] = useState('');
  const [editLevel, setEditLevel] = useState<LanguageLevelCode>('A1');
  const [editStatus, setEditStatus] = useState<AccountStatus>('active');
  const [editAllowedLevels, setEditAllowedLevels] = useState<LanguageLevelCode[]>([]);
  const [editAllowLearningCenter, setEditAllowLearningCenter] = useState<boolean>(false);
  const [editAllowExamCenter, setEditAllowExamCenter] = useState<boolean>(false);
  const [editAllowGrammarVocab, setEditAllowGrammarVocab] = useState<boolean>(false);
  const [editAllowCareerStudio, setEditAllowCareerStudio] = useState<boolean>(false);
  const [editApprovalNotificationUnread, setEditApprovalNotificationUnread] =
    useState<boolean>(false);
  const [editNotes, setEditNotes] = useState('');
  const [editProgress, setEditProgress] = useState<Record<string, ExerciseProgress>>({});

  // Restore deleted users panel state
  const [restorePanelOpen, setRestorePanelOpen] = useState(false);
  const [restoreUid, setRestoreUid] = useState('');
  const [restoreName, setRestoreName] = useState('');
  const [restoreEmail, setRestoreEmail] = useState('');
  const [restoreLevel, setRestoreLevel] = useState<LanguageLevelCode>('A1');
  const [restoring, setRestoring] = useState(false);
  const restoreFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!hasServerCmsToken && (initialTab === 'lessons' || initialTab === 'audio')) {
      setActiveTab('students');
    } else {
      setActiveTab(initialTab);
    }
  }, [initialTab, hasServerCmsToken]);

  const loadList = async () => {
    setLoadingList(true);
    setError(null);
    try {
      const list = await fetchFirestoreStudentsForDozent();
      setStudents(list);
      if (list.length > 0 && (!selectedId || !list.some((s) => s.id === selectedId))) {
        setSelectedId(list[0].id);
      }
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Teilnehmerliste konnte nicht aus Firestore geladen werden.'
        )
      );
    } finally {
      setLoadingList(false);
    }
  };

  const loadActivity = async () => {
    setLoadingActivity(true);
    try {
      const summary = await fetchPublicVisitorSummary().catch(() => null);
      if (summary) {
        setPublicSummary(summary);
      }
      if (token && hasConfiguredApiBackend()) {
        const res = await fetchAdminActivity(token);
        setActivity(res);
      }
    } catch {
      // Optional legacy server metrics are non-blocking; Firestore onSnapshot handles live data
    } finally {
      setLoadingActivity(false);
    }
  };

  useEffect(() => {
    void loadList();
    void loadActivity();
    const unsubStats = subscribePublicVisitorSummary((summary) => {
      setPublicSummary(summary);
    });
    return () => {
      unsubStats();
    };
  }, [token]);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    setLoadingDetail(true);
    setConfirmDelete(false);
    setFeedback(null);
    fetchFirestoreStudentDetail(selectedId)
      .then((student) => {
        if (cancelled) return;
        setDetail(student);
        if (student) {
          setEditName(student.fullName);
          setEditPin(student.studentPin ?? '');
          setEditLevel(student.targetLevel);
          setEditStatus(student.status);
          setEditAllowedLevels(student.allowedLevels ?? []);
          setEditAllowLearningCenter(
            typeof student.allowLearningCenter === 'boolean'
              ? student.allowLearningCenter
              : student.status === 'active'
          );
          setEditAllowExamCenter(
            typeof student.allowExamCenter === 'boolean'
              ? student.allowExamCenter
              : student.status === 'active'
          );
          setEditAllowGrammarVocab(student.allowGrammarVocab === true && student.status === 'active');
          setEditAllowCareerStudio(student.allowCareerStudio === true && student.status === 'active');
          setEditApprovalNotificationUnread(student.approvalNotificationUnread === true);
          setEditNotes(student.notes);
          setEditProgress(student.progressMap);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            formatAdminFirestoreError(
              err,
              'Teilnehmerakte konnte nicht aus Firestore geladen werden.'
            )
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingDetail(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const filteredStudents = students.filter((s) => {
    if (levelFilter !== 'alle' && s.targetLevel !== levelFilter) return false;
    if (statusFilter !== 'alle' && s.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      s.fullName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      (s.loginIdentifier ?? '').toLowerCase().includes(q) ||
      (s.studentPin ?? '').includes(q) ||
      (s.phone ?? '').toLowerCase().includes(q) ||
      s.notes.toLowerCase().includes(q)
    );
  });

  const handleCopyStudentPin = async (uid: string, pin: string) => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(pin);
      setCopiedPinUid(uid);
      window.setTimeout(() => {
        setCopiedPinUid((prev) => (prev === uid ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyPlacementDirectLink = async () => {
    const copied = await copyDirectLinkToClipboard(placementDirectUrl);
    if (!copied) return;
    setPlacementLinkCopied(true);
    window.setTimeout(() => {
      setPlacementLinkCopied(false);
    }, 2400);
  };

  const handleToggleAllowedLevel = (lvl: LanguageLevelCode) => {
    setEditAllowedLevels((prev) =>
      prev.includes(lvl)
        ? prev.filter((item) => item !== lvl)
        : ALL_CEFR_LEVELS.filter((item) => item === lvl || prev.includes(item))
    );
  };

  const handleSave = async () => {
    if (!detail) return;
    setError(null);
    setFeedback(null);

    const diff = buildAdminStudentDiffPatch(detail, {
      fullName: editName,
      studentPin: editPin,
      targetLevel: editLevel,
      status: editStatus,
      allowedLevels: editAllowedLevels,
      allowLearningCenter: editAllowLearningCenter,
      allowExamCenter: editAllowExamCenter,
      allowGrammarVocab: editAllowGrammarVocab,
      allowCareerStudio: editAllowCareerStudio,
      approvalNotificationUnread: editApprovalNotificationUnread,
      notes: editNotes,
      progressMap: editProgress,
    });

    if (diff.validationError) {
      setError(diff.validationError);
      return;
    }

    if (!diff.hasChanges) {
      setFeedback('Keine neuen Änderungen erkannt – die Teilnehmerakte ist bereits aktuell.');
      return;
    }

    setSaving(true);
    try {
      const updated = await updateFirestoreStudentByDozent(detail.id, diff.patch);
      if (updated) {
        setDetail(updated);
        setEditName(updated.fullName);
        setEditPin(updated.studentPin ?? '');
        setEditLevel(updated.targetLevel);
        setEditStatus(updated.status);
        setEditAllowedLevels(updated.allowedLevels ?? []);
        setEditAllowLearningCenter(
          typeof updated.allowLearningCenter === 'boolean'
            ? updated.allowLearningCenter
            : updated.status === 'active'
        );
        setEditAllowExamCenter(
          typeof updated.allowExamCenter === 'boolean'
            ? updated.allowExamCenter
            : updated.status === 'active'
        );
        setEditAllowGrammarVocab(updated.allowGrammarVocab === true && updated.status === 'active');
        setEditAllowCareerStudio(updated.allowCareerStudio === true && updated.status === 'active');
        setEditApprovalNotificationUnread(updated.approvalNotificationUnread === true);
        setEditNotes(updated.notes);
        setEditProgress(updated.progressMap);
      }
      setFeedback('Bearbeitete Felder der Teilnehmerakte wurden sicher in Firestore gespeichert.');
      await loadList();
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Die Teilnehmerakte konnte nicht gespeichert werden. Bitte versuche es erneut.'
        )
      );
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatusChange = async (
    studentId: string,
    nextStatus: AccountStatus,
    studentName: string,
    nextAllowedLevels?: LanguageLevelCode[]
  ) => {
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const resolvedLevels =
        nextAllowedLevels ??
        (nextStatus === 'active' ? [...ALL_CEFR_LEVELS] : []);
      const allowCenters = nextStatus === 'active';
      const previousStatus =
        detail?.id === studentId
          ? detail.status
          : students.find((s) => s.id === studentId)?.status;
      const updated = await updateFirestoreStudentByDozent(studentId, {
        status: nextStatus,
        previousStatus,
        allowedLevels: resolvedLevels,
        allowLearningCenter: allowCenters,
        allowExamCenter: allowCenters,
        ...(nextStatus !== 'active' ? { allowGrammarVocab: false, allowCareerStudio: false } : {}),
      });
      if (updated && detail?.id === studentId) {
        setDetail(updated);
        setEditStatus(updated.status);
        setEditAllowedLevels(updated.allowedLevels ?? []);
        setEditAllowLearningCenter(Boolean(updated.allowLearningCenter));
        setEditAllowExamCenter(Boolean(updated.allowExamCenter));
        setEditAllowGrammarVocab(Boolean(updated.allowGrammarVocab));
        setEditAllowCareerStudio(Boolean(updated.allowCareerStudio));
        setEditApprovalNotificationUnread(updated.approvalNotificationUnread === true);
      }
      setFeedback(
        nextStatus === 'active'
          ? `Registrierung von ${studentName} wurde bestätigt (Lernzentrum, Prüfungszentrum & ${resolvedLevels.length > 0 ? resolvedLevels.join(', ') : 'keine Niveaus'} freigegeben).`
          : nextStatus === 'pending'
            ? `${studentName} wurde wiederhergestellt und auf „Wartend“ gesetzt (Lernzentrum, Prüfungszentrum & A1–C2 gesperrt).`
            : nextStatus === 'rejected'
              ? `Registrierung von ${studentName} wurde abgelehnt.`
              : `Kontostatus von ${studentName} wurde aktualisiert.`
      );
      await loadList();
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Kontostatus konnte nicht aktualisiert werden. Bitte versuche es erneut.'
        )
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSoftDelete = async () => {
    if (!detail) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await softDeleteFirestoreStudentByDozent(detail.id);
      if (updated) {
        setDetail(updated);
        setEditStatus(updated.status);
        setEditAllowedLevels([]);
        setEditAllowLearningCenter(false);
        setEditAllowExamCenter(false);
        setEditAllowGrammarVocab(false);
        setEditAllowCareerStudio(false);
        setEditApprovalNotificationUnread(false);
      }
      setConfirmDelete(false);
      setFeedback(
        `${detail.fullName} wurde in „Gelöscht / Papierkorb“ verschoben (alle Niveaus gesperrt) und kann jederzeit wieder auf „Wartend“ gesetzt werden.`
      );
      await loadList();
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Teilnehmerakte konnte nicht archiviert werden. Bitte versuche es erneut.'
        )
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePermanentDelete = async () => {
    if (!detail) return;
    setSaving(true);
    setError(null);
    try {
      await deleteFirestoreStudentByDozent(detail.id);
      const remaining = students.filter((s) => s.id !== detail.id);
      setStudents(remaining);
      setSelectedId(remaining[0]?.id ?? null);
      setDetail(null);
      setConfirmDelete(false);
      setFeedback('Teilnehmerakte endgültig aus Firestore entfernt.');
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Teilnehmerakte konnte nicht gelöscht werden. Bitte versuche es erneut.'
        )
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreAllDeletedToPending = async () => {
    const deletedUsers = students.filter((s) => s.status === 'deleted');
    if (deletedUsers.length === 0) return;
    setRestoring(true);
    setError(null);
    setFeedback(null);
    try {
      for (const s of deletedUsers) {
        await restoreFirestoreStudentToPendingByDozent(s.id);
      }
      setFeedback(
        `${deletedUsers.length} gelöschte Benutzer wurden wiederhergestellt und auf „Wartend“ gesetzt (alle Sprachniveaus A1–C2 gesperrt).`
      );
      setStatusFilter('pending');
      await loadList();
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Wiederherstellen der gelöschten Benutzer fehlgeschlagen.'
        )
      );
    } finally {
      setRestoring(false);
    }
  };

  const handleRestoreFromBackupFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setRestoring(true);
    setError(null);
    setFeedback(null);
    try {
      const rawText = await file.text();
      const candidates = parseRestorableStudentsFromJson(rawText);
      if (candidates.length === 0) {
        setError(
          'In der gewählten JSON-Datei wurden keine wiederherstellbaren Teilnehmerkonten gefunden.'
        );
        return;
      }
      let createdCount = 0;
      let updatedCount = 0;
      for (const candidate of candidates) {
        const res = await restoreHardDeletedStudentToPendingByDozent(candidate);
        if (res === 'created') createdCount += 1;
        else updatedCount += 1;
      }
      setFeedback(
        `Wiederherstellung abgeschlossen: ${createdCount} gelöschte Benutzer neu angelegt, ${updatedCount} bestehende Konten auf „Wartend“ gesetzt (alle Niveaus A1–C2 gesperrt).`
      );
      setStatusFilter('pending');
      await loadList();
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Backup-Datei konnte nicht verarbeitet werden.'
        )
      );
    } finally {
      setRestoring(false);
    }
  };

  const handleManualRestoreUser = async (event: React.FormEvent) => {
    event.preventDefault();
    const uid = restoreUid.trim();
    const email = restoreEmail.trim().toLowerCase();
    if (!/^[A-Za-z0-9_-]{6,128}$/.test(uid)) {
      setError(
        'Bitte gib eine gültige Firebase Auth UID ein (zu finden in der Firebase Console → Authentication → Users).'
      );
      return;
    }
    if (!email.includes('@')) {
      setError('Bitte gib eine gültige Gmail-/E-Mail-Adresse des Benutzers ein.');
      return;
    }
    setRestoring(true);
    setError(null);
    setFeedback(null);
    try {
      const res = await restoreHardDeletedStudentToPendingByDozent({
        uid,
        fullName: restoreName.trim() || email.split('@')[0],
        email,
        targetLevel: restoreLevel,
        notes: 'Vom Admin wiederhergestellt (Status: Wartend)',
      });
      setRestoreUid('');
      setRestoreName('');
      setRestoreEmail('');
      setFeedback(
        res === 'created'
          ? `Benutzer ${email} wurde wiederhergestellt und auf „Wartend“ gesetzt (Niveaus A1–C2 gesperrt).`
          : `Bestehendes Konto ${email} wurde auf „Wartend“ gesetzt (Niveaus A1–C2 gesperrt).`
      );
      setStatusFilter('pending');
      await loadList();
      setSelectedId(uid);
    } catch (err) {
      setError(
        formatAdminFirestoreError(
          err,
          'Manuelle Wiederherstellung fehlgeschlagen.'
        )
      );
    } finally {
      setRestoring(false);
    }
  };

  const handleExport = async () => {
    try {
      const records = await exportFirestoreStudentsForDozent();
      const payload = {
        exportedAt: new Date().toISOString(),
        source: 'Firebase Cloud Firestore (users)',
        totalStudents: records.length,
        students: records,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'gogermany-teilnehmer-ordner.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(formatAdminFirestoreError(err, 'Export fehlgeschlagen.'));
    }
  };

  const handleScoreEdit = (exerciseId: string, nextScoreRaw: string) => {
    const entry = editProgress[exerciseId];
    if (!entry) return;
    const parsed = Number(nextScoreRaw);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    setEditProgress((prev) => ({
      ...prev,
      [exerciseId]: {
        ...entry,
        score: Math.min(parsed, Math.max(entry.maxScore, parsed)),
        lastUpdated: new Date().toISOString(),
      },
    }));
  };

  const handleRemoveProgressEntry = (exerciseId: string) => {
    setEditProgress((prev) => {
      const next = { ...prev };
      delete next[exerciseId];
      return next;
    });
  };

  const handleClearActivity = async () => {
    setSaving(true);
    setError(null);
    try {
      const freshSnap = await clearLiveMonitoringLogs(token);
      setLiveSnapshot(freshSnap);
      if (token && hasConfiguredApiBackend()) {
        const updated = await clearAdminActivityLog(token).catch(() => null);
        if (updated) setActivity(updated);
      }
      setConfirmClearLog(false);
      setFeedback('Aktivitätsprotokoll wurde geleert (Gesamtzähler bleibt erhalten).');
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Aktivitätsprotokoll konnte nicht geleert werden.')
      );
    } finally {
      setSaving(false);
    }
  };

  // Combine Firestore student logins (users/) with real-time Firestore site_visits events
  const firestoreLoginEvents = students
    .map((s) => {
      const contact = formatDisplayContactForStudent(s);
      const isPasswordAuth = s.authMethod === 'password' || contact.isSynthetic;
      return {
        id: `fs_${s.id}`,
        type: 'login' as ActivityEventType,
        timestamp: s.lastLoginAt || s.updatedAt || s.createdAt,
        visitorId: s.id,
        userId: s.id,
        userName: s.fullName,
        userEmail: contact.primaryLabel,
        targetLevel: s.targetLevel,
        page: `${isPasswordAuth ? 'Login' : 'Google-Login'} (${s.loginCount ?? 1}×)`,
        deviceLabel: isPasswordAuth
          ? 'Firebase Auth · Benutzername/Telefon'
          : 'Firebase Auth · Google',
      };
    })
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  const firestoreVisitEvents: ActivityEntry[] = (liveSnapshot?.activityLog ?? []).map((entry) => ({
    id: `sv_${entry.id}`,
    type: (entry.activity.toLowerCase().includes('registrier')
      ? 'register'
      : entry.activity.toLowerCase().includes('anmeld')
        ? 'login'
        : 'visit') as ActivityEventType,
    timestamp: entry.timestamp,
    visitorId: entry.visitorId,
    userName: entry.visitorLabel,
    page: `${entry.page} · ${entry.activity}`,
    deviceLabel: `${entry.deviceType} · ${entry.country}`,
  }));

  const effectiveEvents =
    activity?.events && activity.events.length > 0
      ? activity.events
      : [...firestoreVisitEvents, ...firestoreLoginEvents].sort((a, b) =>
          b.timestamp.localeCompare(a.timestamp)
        );

  const filteredEvents = effectiveEvents.filter((ev) => {
    if (activityFilter === 'auth' && ev.type === 'visit') return false;
    if (activityFilter === 'visit' && ev.type !== 'visit') return false;
    const q = activitySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (ev.userName ?? '').toLowerCase().includes(q) ||
      (ev.userEmail ?? '').toLowerCase().includes(q) ||
      ev.page.toLowerCase().includes(q) ||
      ev.deviceLabel.toLowerCase().includes(q) ||
      ev.visitorId.toLowerCase().includes(q)
    );
  });

  const pendingCount = students.filter((s) => s.status === 'pending').length;
  const activeCount = students.filter((s) => s.status === 'active').length;
  const pausedCount = students.filter((s) => s.status === 'paused').length;
  const rejectedCount = students.filter((s) => s.status === 'rejected').length;
  const deletedCount = students.filter((s) => s.status === 'deleted').length;
  const totalStudentLogins = students.reduce((acc, s) => acc + (s.loginCount ?? 0), 0);

  const getStatusLabel = (status: AccountStatus) => {
    switch (status) {
      case 'pending':
        return 'Wartend';
      case 'active':
        return 'Freigeschaltet';
      case 'paused':
        return 'Pausiert';
      case 'rejected':
        return 'Abgelehnt';
      case 'deleted':
        return 'Gelöscht';
    }
  };

  const getStatusBadgeClasses = (status: AccountStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-900 border border-amber-300';
      case 'active':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'paused':
        return 'bg-slate-100 text-slate-700 border border-slate-200';
      case 'rejected':
        return 'bg-red-100 text-[#C81E1E] border border-red-200';
      case 'deleted':
        return 'bg-rose-100 text-rose-900 border border-rose-300';
    }
  };

  const summaryVisits = Math.max(
    liveSnapshot?.summary.totalVisits ?? 0,
    publicSummary.totalVisits,
    activity?.summary.totalVisits ?? 0
  );
  const summaryUnique = Math.max(
    liveSnapshot?.summary.uniqueVisitorsTotal ?? 0,
    publicSummary.uniqueVisitors,
    activity?.summary.uniqueVisitors ?? 0
  );
  const summaryToday = Math.max(
    liveSnapshot?.summary.visitsToday ?? 0,
    publicSummary.todayVisits,
    activity?.summary.todayVisits ?? 0
  );
  const summaryLogins = Math.max(
    totalStudentLogins,
    activity?.summary.totalLogins ?? 0
  );

  const formatEventBadge = (type: ActivityEventType) => {
    if (type === 'register') {
      return 'bg-[#162647] text-[#FBBF24]';
    }
    if (type === 'login') {
      return 'bg-emerald-100 text-emerald-800';
    }
    return 'bg-slate-100 text-slate-700';
  };

  const formatEventLabel = (type: ActivityEventType) => {
    if (type === 'register') return 'Registrierung';
    if (type === 'login') return 'Google-Login';
    return 'Web-Besuch';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111E36] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#FBBF24] shrink-0"
          >
            <BrandLogo variant="dark" showSubtitle size="sm" />
          </button>

          <div className="hidden items-center gap-2.5 text-xs font-semibold text-slate-200 md:flex">
            {adminPhotoURL ? (
              <img
                src={adminPhotoURL}
                alt={adminName || adminEmail}
                referrerPolicy="no-referrer"
                className="h-6 w-6 rounded-full border border-white/25 object-cover"
              />
            ) : (
              <FolderLock className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            )}
            <span>
              Dozentenbereich · {adminName ? `${adminName} (${adminEmail})` : adminEmail}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {onOpenDozentenStudio && (
              <button
                type="button"
                data-testid="admin-header-dozenten-studio-btn"
                onClick={onOpenDozentenStudio}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBBF24] bg-[#FBBF24] px-2.5 py-2 text-xs font-extrabold text-[#0B1426] transition-colors hover:bg-[#FDE047] whitespace-nowrap sm:px-3 shadow-sm cursor-pointer"
              >
                <span>🎓 Dozenten-Studio</span>
              </button>
            )}
            <button
              type="button"
              data-testid="admin-header-exercise-studio-btn"
              onClick={() => setActiveTab('exercise-studio')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap sm:px-3 cursor-pointer ${
                activeTab === 'exercise-studio'
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-amber-400/60 bg-[#C81E1E] text-white hover:bg-[#AE1919] shadow-sm'
              }`}
            >
              <span>🖨️ Übungs-Studio</span>
            </button>
            <button
              type="button"
              data-testid="admin-header-video-studio-btn"
              onClick={() => setActiveTab('video-studio')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap sm:px-3 cursor-pointer ${
                activeTab === 'video-studio'
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-violet-400/60 bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 shadow-sm'
              }`}
            >
              <span>🎬 Video-Lektion erstellen</span>
            </button>
            <button
              type="button"
              data-testid="admin-header-dictation-btn"
              onClick={() => setActiveTab('dictation')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap sm:px-3 cursor-pointer ${
                activeTab === 'dictation'
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0B1426]'
                  : 'border-teal-400/60 bg-teal-600 text-white hover:bg-teal-500 shadow-sm'
              }`}
            >
              <span>✍️ Neues Diktat hinzufügen</span>
            </button>
            <button
              type="button"
              onClick={handleExport}
              aria-label="Ordner exportieren"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap sm:px-3"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Ordner exportieren</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Startseite</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Abmelden"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C81E1E] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap sm:px-3"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Abmelden</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Top Admin Banner */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col gap-5 bg-gradient-to-r from-[#111F38] via-[#162647] to-[#1F3560] px-6 py-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                Nur für Dozenten sichtbar &amp; bearbeitbar (Firebase Auth)
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                Teilnehmer-Ordner ({folderPath})
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
              <div>
                <p className="text-xs text-slate-300">Besuche gesamt</p>
                <p className="font-mono text-base font-semibold text-[#FBBF24] tabular-nums">
                  {summaryVisits}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-300">Heute</p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {summaryToday}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-300">Logins</p>
                <p className="font-mono text-base font-semibold text-emerald-300 tabular-nums">
                  {summaryLogins}
                </p>
              </div>
              <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-300">Teilnehmer</p>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {students.length} ({pendingCount} wartend · {activeCount} aktiv · {deletedCount} gelöscht)
                </p>
              </div>
            </div>
          </div>

          {/* Admin View Switcher + Filter Toolbar */}
          <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div role="tablist" aria-label="Ordner-Ansichten" className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'students'}
                onClick={() => setActiveTab('students')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'students'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Teilnehmer ({students.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-exercise-studio"
                aria-selected={activeTab === 'exercise-studio'}
                onClick={() => setActiveTab('exercise-studio')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors whitespace-nowrap ${
                  activeTab === 'exercise-studio'
                    ? 'bg-[#C81E1E] text-white shadow-sm'
                    : 'text-[#C81E1E] hover:bg-rose-50 hover:text-[#991B1B]'
                }`}
              >
                <span>🖨️ Übungs-Studio (Arbeitsblatt / PDF)</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-vip"
                aria-selected={activeTab === 'vip'}
                onClick={() => setActiveTab('vip')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'vip'
                    ? 'bg-[#0B1426] text-[#FBBF24] shadow-sm ring-1 ring-[#FBBF24]/60'
                    : 'text-amber-800 hover:bg-amber-50 hover:text-amber-950'
                }`}
              >
                <Crown className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span>VIP-Anfragen &amp; Freischaltung</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-learning-center-cms"
                aria-selected={activeTab === 'learning-center-cms'}
                onClick={() => setActiveTab('learning-center-cms')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'learning-center-cms'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lernzentrum A1–C2</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-video-studio"
                aria-selected={activeTab === 'video-studio'}
                onClick={() => setActiveTab('video-studio')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'video-studio'
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                    : 'text-indigo-800 hover:bg-indigo-50 hover:text-indigo-950'
                }`}
              >
                <span>🎬 Video-Lektion erstellen</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-dictation"
                aria-selected={activeTab === 'dictation'}
                onClick={() => setActiveTab('dictation')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'dictation'
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'text-teal-800 hover:bg-teal-50 hover:text-teal-950'
                }`}
              >
                <span>✍️ Neues Diktat hinzufügen</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-exam-center"
                aria-selected={activeTab === 'exam-center'}
                onClick={() => setActiveTab('exam-center')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'exam-center'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prüfungszentrum A1–C2</span>
              </button>
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-deutschland-center"
                aria-selected={activeTab === 'deutschland-center'}
                onClick={() => setActiveTab('deutschland-center')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'deutschland-center'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Deutschland-Zentrum</span>
              </button>
              {hasServerCmsToken && (
                <>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'lessons'}
                    onClick={() => setActiveTab('lessons')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      activeTab === 'lessons'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>B1/B2 Lektionen</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'audio'}
                    onClick={() => setActiveTab('audio')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      activeTab === 'audio'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hördateien</span>
                  </button>
                </>
              )}
              <button
                type="button"
                role="tab"
                data-testid="admin-tab-live-monitoring"
                aria-selected={activeTab === 'activity'}
                onClick={() => {
                  setActiveTab('activity');
                  void loadActivity();
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'activity'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    activeTab === 'activity' ? 'bg-white' : 'bg-[#16A34A]'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  Live-Besucher
                  {liveOnlineCount !== null ? ` (${liveOnlineCount} online)` : ''}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="admin-toolbar-copy-placement-link-btn"
                onClick={() => void handleCopyPlacementDirectLink()}
                aria-label="Direktlink zum Einstufungstest kopieren"
                className={`inline-flex w-fit items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  placementLinkCopied
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-amber-300 bg-amber-50 text-[#111E36] hover:bg-amber-100'
                }`}
              >
                {placementLinkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Link kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>Einstufungstest-Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  void loadList();
                  void loadActivity();
                }}
                className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aktualisieren</span>
              </button>
            </div>
          </div>

          {activeTab === 'students' ? (
            <div className="space-y-4 p-6 pt-4">
              <div
                data-testid="admin-placement-link-card"
                className="flex flex-col gap-3 rounded-xl border border-amber-200/80 bg-gradient-to-r from-[#111E36] via-[#162647] to-[#1D3158] p-4 text-white sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FBBF24]/40 bg-[#0B1426] text-[#FBBF24]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-extrabold text-white">
                      Öffentlicher Direktlink: Einstufungstest Deutsch (A1–B2)
                    </p>
                    <p className="text-xs text-slate-300">
                      Direkt teilbar für Interessenten &amp; Schüler – sofort startbar ohne Login.
                    </p>
                    <p className="truncate font-mono text-xs text-[#FBBF24]">
                      {placementDirectUrl}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-testid="admin-copy-placement-link-btn"
                    onClick={() => void handleCopyPlacementDirectLink()}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                      placementLinkCopied
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[#FBBF24] text-[#0B1426] hover:bg-[#F59E0B]'
                    }`}
                  >
                    {placementLinkCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Link kopiert</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Link kopieren</span>
                      </>
                    )}
                  </button>
                  <a
                    href={placementDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Öffnen</span>
                  </a>
                </div>
              </div>

              <AdminGrammarVocabAccessCard onOpenGrammarVocabPreview={onOpenGrammarVocab} />
              <AdminCareerStudioAccessCard onOpenCareerStudioPreview={onOpenCareerStudio} />

              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Nach Niveau filtern"
                    value={levelFilter}
                    onChange={(e) => setLevelFilter(e.target.value as LanguageLevelCode | 'alle')}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#162647] focus:outline-none"
                  >
                    <option value="alle">Alle Niveaus</option>
                    {LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        Niveau {lvl}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Nach Status filtern"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as AccountStatus | 'alle')}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#162647] focus:outline-none"
                  >
                    <option value="alle">Alle Status ({students.length})</option>
                    <option value="pending">Wartend auf Freigabe ({pendingCount})</option>
                    <option value="active">Freigeschaltet / Aktiv ({activeCount})</option>
                    <option value="paused">Pausiert ({pausedCount})</option>
                    <option value="rejected">Abgelehnt ({rejectedCount})</option>
                    <option value="deleted">Gelöscht / Papierkorb ({deletedCount})</option>
                  </select>

                  {pendingCount > 0 && (
                    <button
                      type="button"
                      data-testid="filter-pending-btn"
                      onClick={() =>
                        setStatusFilter((prev) => (prev === 'pending' ? 'alle' : 'pending'))
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        statusFilter === 'pending'
                          ? 'border-amber-600 bg-amber-500 text-white'
                          : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pendingCount} warten auf Bestätigung</span>
                    </button>
                  )}

                  {deletedCount > 0 && (
                    <button
                      type="button"
                      data-testid="filter-deleted-btn"
                      onClick={() =>
                        setStatusFilter((prev) => (prev === 'deleted' ? 'alle' : 'deleted'))
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        statusFilter === 'deleted'
                          ? 'border-rose-700 bg-rose-600 text-white'
                          : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100'
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{deletedCount} gelöscht</span>
                    </button>
                  )}

                  <button
                    type="button"
                    data-testid="toggle-restore-users-panel-btn"
                    onClick={() => setRestorePanelOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                      restorePanelOpen
                        ? 'border-[#162647] bg-[#162647] text-white'
                        : 'border-slate-300 bg-white text-[#162647] hover:bg-slate-50'
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Gelöschte Benutzer wiederherstellen</span>
                  </button>
                </div>

                <div className="relative w-full lg:max-w-xs">
                  <label htmlFor="admin-student-search" className="sr-only">
                    Teilnehmer suchen
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-student-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Name, Telefon, Benutzername oder E-Mail..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Restore Deleted Users Panel (Soft-Deleted + JSON Backup + Manual UID) */}
              {restorePanelOpen && (
                <div
                  data-testid="admin-restore-users-panel"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#162647]">
                        Alte / gelöschte Benutzer wiederherstellen &amp; auf „Wartend“ setzen
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Alle wiederhergestellten Benutzer erhalten automatisch den Status{' '}
                        <strong>Wartend</strong> und alle Sprachniveaus A1–C2 bleiben bis zu deiner
                        Freigabe gesperrt.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {deletedCount > 0 && (
                        <button
                          type="button"
                          disabled={restoring}
                          data-testid="restore-all-deleted-btn"
                          onClick={() => void handleRestoreAllDeletedToPending()}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-white hover:bg-amber-600 disabled:opacity-60"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Alle {deletedCount} gelöschten → Wartend
                          </span>
                        </button>
                      )}
                      <input
                        ref={restoreFileInputRef}
                        type="file"
                        accept="application/json,.json"
                        onChange={(e) => void handleRestoreFromBackupFile(e)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={restoring}
                        data-testid="restore-from-json-btn"
                        onClick={() => restoreFileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#162647] bg-white px-3 py-2 text-xs font-bold text-[#162647] hover:bg-slate-100 disabled:opacity-60"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Aus Export-Backup (.json) wiederherstellen</span>
                      </button>
                    </div>
                  </div>

                  {/* Manual Restore by Firebase Auth UID (for previously hard-deleted Firestore docs) */}
                  <form
                    onSubmit={(e) => void handleManualRestoreUser(e)}
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 items-end"
                  >
                    <div>
                      <label
                        htmlFor="restore-uid-input"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Firebase Auth UID *
                      </label>
                      <input
                        id="restore-uid-input"
                        type="text"
                        required
                        value={restoreUid}
                        onChange={(e) => setRestoreUid(e.target.value)}
                        placeholder="z. B. xYz987..."
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-[#162647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="restore-email-input"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Gmail / E-Mail *
                      </label>
                      <input
                        id="restore-email-input"
                        type="email"
                        required
                        value={restoreEmail}
                        onChange={(e) => setRestoreEmail(e.target.value)}
                        placeholder="schueler@gmail.com"
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#162647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="restore-name-input"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Name
                      </label>
                      <input
                        id="restore-name-input"
                        type="text"
                        value={restoreName}
                        onChange={(e) => setRestoreName(e.target.value)}
                        placeholder="Vor- und Nachname"
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#162647] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="restore-level-select"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Zielniveau
                      </label>
                      <select
                        id="restore-level-select"
                        value={restoreLevel}
                        onChange={(e) => setRestoreLevel(e.target.value as LanguageLevelCode)}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#162647] focus:outline-none"
                      >
                        {LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={restoring}
                      data-testid="manual-restore-submit-btn"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#162647] px-3 py-2 text-xs font-bold text-white hover:bg-[#1F3560] disabled:opacity-60"
                    >
                      <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{restoring ? 'Läuft...' : 'Auf Wartend anlegen'}</span>
                    </button>
                  </form>
                  <p className="text-[11px] text-slate-500">
                    Tipp für früher endgültig gelöschte Konten: Die UID findest du in der{' '}
                    <strong>Firebase Console → Authentication → Users</strong>. Alternativ landet jeder
                    früher gelöschte Teilnehmer automatisch wieder auf <strong>Wartend</strong>, sobald
                    er sich mit Google erneut registriert.
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </section>

        {error && (
          error === LIVE_MONITORING_PAUSED_MESSAGE ||
          isFirestoreQuotaError(error) ? (
            <div
              role="status"
              className="mt-4 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-xs font-medium text-slate-600"
            >
              {LIVE_MONITORING_PAUSED_MESSAGE}
            </div>
          ) : (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-[#C81E1E]"
            >
              {error}
            </div>
          )
        )}

        {feedback && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
          >
            {feedback}
          </div>
        )}

        {activeTab === 'exercise-studio' ? (
          <div className="mt-6">
            <AdminExerciseStudioPanel />
          </div>
        ) : activeTab === 'vip' ? (
          <div className="mt-6">
            <AdminVipPanel
              students={students}
              onRefreshStudents={() => {
                void loadList();
              }}
            />
          </div>
        ) : activeTab === 'learning-center-cms' ? (
          <div className="mt-6">
            <AdminLearningCenterPanel />
          </div>
        ) : activeTab === 'video-studio' ? (
          <div className="mt-6">
            <AdminVideoStudioPanel legacyToken={token} />
          </div>
        ) : activeTab === 'dictation' ? (
          <div className="mt-6">
            <AdminDictationPanel />
          </div>
        ) : activeTab === 'exam-center' ? (
          <AdminExamCenterPanel legacyToken={token} adminEmail={adminEmail} />
        ) : activeTab === 'deutschland-center' ? (
          <div className="mt-6">
            <AdminDeutschlandPanel />
          </div>
        ) : activeTab === 'lessons' && token ? (
          <AdminLessonsTab token={token} />
        ) : activeTab === 'audio' && token ? (
          <AdminAudioTab token={token} />
        ) : activeTab === 'activity' ? (
          <div className="space-y-8">
            <LiveMonitoringDashboard
              legacyToken={token}
              onOnlineCountChange={setLiveOnlineCount}
              onSnapshotChange={setLiveSnapshot}
            />

            <section aria-label="Besucher und Login-Protokoll" className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Besuche gesamt</span>
                  <Eye className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                  {summaryVisits}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Eindeutige Besucher</span>
                  <Users className="h-4 w-4 text-[#162647]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                  {summaryUnique}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Besuche heute</span>
                  <Activity className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                  {summaryToday}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Google-Logins gesamt</span>
                  <LogIn className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-2xl font-extrabold text-emerald-700 tabular-nums">
                  {summaryLogins}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#162647]">
                    Angemeldete Teilnehmer &amp; Google-Logins (Cloud Firestore)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Daten aus Cloud Firestore (users/) · Google-Anmeldungen mit Name, E-Mail und Zeitpunkt.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'alle' as const, label: 'Alle' },
                    { id: 'auth' as const, label: 'Google-Logins' },
                    { id: 'visit' as const, label: 'Web-Besuche' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setActivityFilter(opt.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        activityFilter === opt.id
                          ? 'bg-[#162647] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <div className="relative">
                    <label htmlFor="admin-activity-search" className="sr-only">
                      Google-Logins suchen
                    </label>
                    <Search
                      className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="admin-activity-search"
                      type="search"
                      value={activitySearch}
                      onChange={(e) => setActivitySearch(e.target.value)}
                      placeholder="Name oder E-Mail..."
                      className="w-44 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {token &&
                  (!confirmClearLog ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClearLog(true)}
                      disabled={!activity?.events.length}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-red-50 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verlauf leeren</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#C81E1E]">
                        Verlauf wirklich leeren?
                      </span>
                      <button
                        type="button"
                        onClick={handleClearActivity}
                        disabled={saving}
                        className="rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A61717]"
                      >
                        Ja, leeren
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearLog(false)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Abbrechen
                      </button>
                    </div>
                  ))}
              </div>

              {loadingActivity && loadingList ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  Besucher- und Login-Protokoll wird geladen...
                </p>
              ) : filteredEvents.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  Noch keine passenden Besucher- oder Login-Einträge vorhanden.
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {filteredEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${formatEventBadge(
                              ev.type
                            )}`}
                          >
                            {ev.type !== 'visit' ? (
                              <UserCheck className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Eye className="h-3 w-3" aria-hidden="true" />
                            )}
                            {formatEventLabel(ev.type)}
                          </span>

                          <span className="font-bold text-slate-900">
                            {ev.userName
                              ? ev.userName
                              : `Anonymer Besucher (${ev.visitorId.slice(0, 8)})`}
                          </span>

                          {ev.userEmail && (
                            <span className="font-mono text-[11px] text-slate-600">
                              {ev.userEmail}
                            </span>
                          )}

                          {ev.targetLevel && (
                            <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#162647]">
                              {ev.targetLevel}
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-500">
                          Bereich: <strong className="text-slate-700">{ev.page}</strong> · Quelle:{' '}
                          <span className="text-slate-700">{ev.deviceLabel}</span>
                        </p>
                      </div>

                      <div className="shrink-0 font-mono text-[11px] text-slate-500 tabular-nums sm:text-right">
                        {new Date(ev.timestamp).toLocaleString('de-DE')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
          </div>
        ) : (
          /* Master-Detail Folder View */
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Student List */}
            <section
              aria-label="Registrierte Konten"
              className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-5"
            >
              <h2 className="border-b border-slate-100 pb-3 font-display text-base font-bold text-[#162647]">
                Teilnehmerakten ({filteredStudents.length})
              </h2>

              {loadingList ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  Teilnehmer werden aus Firestore geladen...
                </p>
              ) : filteredStudents.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  Noch keine passenden Teilnehmerkonten in Firestore.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {filteredStudents.map((s) => {
                    const selected = s.id === selectedId;
                    const contact = formatDisplayContactForStudent(s);
                    const notifState = resolveAdminStudentNotificationState(s);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedId(s.id)}
                        className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#162647] bg-slate-50'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            {s.photoURL ? (
                              <img
                                src={s.photoURL}
                                alt={s.fullName}
                                referrerPolicy="no-referrer"
                                className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover"
                              />
                            ) : (
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#162647] text-[11px] font-bold text-[#FBBF24]">
                                {getUserInitials(s.fullName)}
                              </span>
                            )}
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <p className="truncate text-sm font-bold text-slate-900">
                                  {s.fullName}
                                </p>
                                {s.studentPin && (
                                  <span
                                    data-testid={`admin-student-pin-${s.id}`}
                                    title="6-stelliger Geheimcode (PIN)"
                                    className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800 tabular-nums shrink-0"
                                  >
                                    <KeyRound className="h-3 w-3 text-indigo-600 shrink-0" aria-hidden="true" />
                                    <span>PIN: {s.studentPin}</span>
                                  </span>
                                )}
                              </div>
                              <p className="flex items-center gap-1 truncate text-xs text-slate-500">
                                {contact.phoneDisplay ? (
                                  <Phone
                                    className="h-3 w-3 shrink-0 text-emerald-600"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Bell
                                    className="h-3 w-3 shrink-0 text-amber-600"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="truncate">{contact.primaryLabel}</span>
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#162647] shrink-0">
                            {s.targetLevel}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                          <span className="truncate">
                            {s.status === 'active'
                              ? [
                                  s.allowLearningCenter !== false ? 'Lernz.' : null,
                                  s.allowExamCenter !== false ? 'Prüfungsz.' : null,
                                  s.allowGrammarVocab === true ? 'Grammatik/Wortsch.' : null,
                                  s.allowCareerStudio === true ? 'Bewerbungs-Studio' : null,
                                  s.allowedLevels && s.allowedLevels.length > 0
                                    ? s.allowedLevels.join(',')
                                    : null,
                                ]
                                  .filter(Boolean)
                                  .join(' · ') || 'Keine Bereiche frei'
                              : 'Lernz., Prüfungsz. & A1–C2 gesperrt'}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(
                              s.status
                            )}`}
                          >
                            {getStatusLabel(s.status)}
                          </span>
                        </div>

                        {notifState.channel === 'in_app' && (
                          <div className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-amber-800">
                            <Bell className="h-3 w-3 shrink-0 text-amber-600" aria-hidden="true" />
                            <span className="truncate">{notifState.statusLabel}</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Student Detail & Editor */}
            <section
              aria-label="Teilnehmerakte bearbeiten"
              className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7"
            >
              {!selectedId || !detail ? (
                <div className="py-16 text-center">
                  <p className="font-display text-base font-semibold text-slate-700">
                    {loadingDetail
                      ? 'Akte wird geladen...'
                      : 'Wählen Sie links eine Teilnehmerakte aus.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {(() => {
                    const detailContact = formatDisplayContactForStudent(detail);
                    const detailNotifState = resolveAdminStudentNotificationState(detail);
                    return (
                      <div className="space-y-3 border-b border-slate-100 pb-4">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            {detail.photoURL ? (
                              <img
                                src={detail.photoURL}
                                alt={detail.fullName}
                                referrerPolicy="no-referrer"
                                className="h-11 w-11 shrink-0 rounded-full border border-slate-200 object-cover"
                              />
                            ) : (
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#162647] text-sm font-bold text-[#FBBF24]">
                                {getUserInitials(detail.fullName)}
                              </span>
                            )}
                            <div>
                              <p className="font-mono text-xs text-slate-500">
                                Dokument: users/{detail.id}
                              </p>
                              <h2 className="mt-0.5 font-display text-xl font-bold text-[#162647]">
                                {detail.fullName}
                              </h2>
                              <p className="text-xs text-slate-600">
                                <strong className="font-semibold text-[#162647]">
                                  {detailContact.primaryLabel}
                                </strong>
                                {' · '}Erster Login:{' '}
                                {new Date(detail.createdAt).toLocaleDateString('de-DE')}
                                {detail.lastLoginAt
                                  ? ` · Letzter Login: ${new Date(detail.lastLoginAt).toLocaleString('de-DE')}`
                                  : ''}
                                {typeof detail.loginCount === 'number'
                                  ? ` (${detail.loginCount}×)`
                                  : ''}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {detailNotifState.channel === 'whatsapp' && (
                              <a
                                href={detailNotifState.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="admin-student-whatsapp-btn"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {detailNotifState.badgeLabel} ({detailNotifState.phoneDisplay})
                                </span>
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={handleSave}
                              disabled={saving}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#162647] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F3560] disabled:opacity-60"
                            >
                              <Save className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{saving ? 'Speichert...' : 'Änderungen speichern'}</span>
                            </button>
                          </div>
                        </div>

                        {detail.studentPin && (
                          <div
                            data-testid="admin-detail-student-pin"
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50/90 px-3 py-2 text-xs text-indigo-950"
                          >
                            <div className="flex items-center gap-2">
                              <KeyRound className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                              <span className="font-semibold">6-stelliger Geheimcode (PIN):</span>
                              <code className="rounded border border-indigo-200 bg-white px-2 py-0.5 font-mono text-sm font-extrabold tracking-widest text-[#162647] tabular-nums">
                                {detail.studentPin}
                              </code>
                            </div>
                            <button
                              type="button"
                              data-testid="admin-copy-student-pin-btn"
                              onClick={() => void handleCopyStudentPin(detail.id, detail.studentPin!)}
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-800 transition-colors hover:bg-indigo-100 cursor-pointer"
                            >
                              {copiedPinUid === detail.id ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                                  <span>Kopiert</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>PIN kopieren</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {detailNotifState.channel === 'in_app' && (
                          <div
                            data-testid="admin-inapp-notification-badge"
                            className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                              detailNotifState.isApproved && !editApprovalNotificationUnread
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-amber-200 bg-amber-50 text-amber-950'
                            }`}
                          >
                            <div className="flex items-center gap-2 font-semibold">
                              <Bell
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  detailNotifState.isApproved && !editApprovalNotificationUnread
                                    ? 'text-emerald-600'
                                    : 'text-amber-600'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{detailNotifState.badgeLabel}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-medium opacity-85">
                                {detailNotifState.isApproved
                                  ? editApprovalNotificationUnread
                                    ? 'Freigeschaltet · erscheint beim nächsten Login'
                                    : 'Vom Schüler bestätigt ✓'
                                  : 'Kein Telefon/E-Mail hinterlegt · automatische Meldung nach Freischaltung'}
                              </span>
                              {editStatus === 'active' && (
                                <button
                                  type="button"
                                  data-testid="admin-toggle-inapp-notification"
                                  aria-pressed={editApprovalNotificationUnread}
                                  onClick={() =>
                                    setEditApprovalNotificationUnread((prev) => !prev)
                                  }
                                  className={`rounded-md border px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                                    editApprovalNotificationUnread
                                      ? 'border-amber-400 bg-amber-600 text-white hover:bg-amber-700'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  {editApprovalNotificationUnread
                                    ? 'Meldung aktiv (ausblenden)'
                                    : 'Erneut beim Login anzeigen'}
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Admin Approval & Restore Action Bar for Non-Active Accounts */}
                  {detail.status !== 'active' && (
                    <div
                      data-testid="admin-approval-box"
                      className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                        detail.status === 'pending'
                          ? 'border-amber-300 bg-amber-50 text-amber-950'
                          : detail.status === 'deleted'
                            ? 'border-rose-300 bg-rose-50 text-rose-950'
                            : 'border-slate-200 bg-slate-50 text-slate-900'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <p className="flex items-center gap-1.5 text-xs font-bold">
                          <Clock className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                          <span>
                            {detail.status === 'pending'
                              ? 'Neue Registrierung wartet auf deine Bestätigung'
                              : detail.status === 'deleted'
                                ? 'Konto im Papierkorb (Gelöscht)'
                                : detail.status === 'rejected'
                                  ? 'Registrierung aktuell abgelehnt'
                                  : 'Konto aktuell pausiert'}
                          </span>
                        </p>
                        <p className="text-xs opacity-85">
                          {detail.status === 'deleted'
                            ? 'Du kannst diesen Benutzer mit einem Klick wiederherstellen und auf „Wartend“ setzen.'
                            : 'Erst nach deiner Bestätigung & Freigabe kann dieser Benutzer das Deutsch-Lernzentrum, das Prüfungszentrum A1–C2 und die Sprachniveaus A1–C2 nutzen.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {detail.status !== 'pending' && (
                          <button
                            type="button"
                            data-testid="admin-restore-pending-btn"
                            disabled={saving}
                            onClick={() =>
                              void handleQuickStatusChange(detail.id, 'pending', detail.fullName, [])
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-amber-600 disabled:opacity-60"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Auf Wartend setzen</span>
                          </button>
                        )}
                        <button
                          type="button"
                          data-testid="admin-approve-student-btn"
                          disabled={saving}
                          onClick={() =>
                            void handleQuickStatusChange(
                              detail.id,
                              'active',
                              detail.fullName,
                              editAllowedLevels.length > 0 ? editAllowedLevels : [...ALL_CEFR_LEVELS]
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-60"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Bestätigen &amp; Zentren + A1–C2 freigeben</span>
                        </button>
                        {detail.status !== 'rejected' && detail.status !== 'deleted' && (
                          <button
                            type="button"
                            data-testid="admin-reject-student-btn"
                            disabled={saving}
                            onClick={() =>
                              void handleQuickStatusChange(detail.id, 'rejected', detail.fullName, [])
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-[#C81E1E] transition-colors hover:bg-red-50 disabled:opacity-60"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Ablehnen</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Per-Center & Per-Level Unlock Control (Deutsch-Lernzentrum, Prüfungszentrum & A1–C2) */}
                  <div
                    data-testid="admin-allowed-levels-box"
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-4"
                  >
                    <div className="space-y-2 border-b border-slate-200 pb-3.5">
                      <div>
                        <p className="text-xs font-bold text-[#162647]">
                          Zentren-Freigabe (Bestätigung durch Prof. Khalid)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Steuere separat, ob dieser Teilnehmer das Deutsch-Lernzentrum und das Prüfungszentrum A1–C2 öffnen darf.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        <button
                          type="button"
                          data-testid="admin-toggle-learning-center"
                          aria-pressed={editAllowLearningCenter}
                          onClick={() => setEditAllowLearningCenter((prev) => !prev)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                            editAllowLearningCenter
                              ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {editAllowLearningCenter ? (
                              <Unlock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            )}
                            <span>Deutsch-Lernzentrum A1–C2</span>
                          </span>
                          <span className="text-[11px] opacity-90">
                            {editAllowLearningCenter ? 'Freigegeben' : 'Gesperrt'}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-testid="admin-toggle-exam-center"
                          aria-pressed={editAllowExamCenter}
                          onClick={() => setEditAllowExamCenter((prev) => !prev)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                            editAllowExamCenter
                              ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {editAllowExamCenter ? (
                              <Unlock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            )}
                            <span>Prüfungszentrum A1–C2</span>
                          </span>
                          <span className="text-[11px] opacity-90">
                            {editAllowExamCenter ? 'Freigegeben' : 'Gesperrt'}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-testid="admin-toggle-grammar-vocab"
                          aria-pressed={editAllowGrammarVocab}
                          onClick={() => setEditAllowGrammarVocab((prev) => !prev)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                            editAllowGrammarVocab
                              ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 text-left">
                            {editAllowGrammarVocab ? (
                              <Unlock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            )}
                            <span>Grammatik &amp; Wortschatz (A1–C2)</span>
                          </span>
                          <span className="text-[11px] opacity-90 shrink-0">
                            {editAllowGrammarVocab ? 'Ja (Frei)' : 'Nein (Gesperrt)'}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-testid="admin-toggle-career-studio"
                          aria-pressed={editAllowCareerStudio}
                          onClick={() => setEditAllowCareerStudio((prev) => !prev)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                            editAllowCareerStudio
                              ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 text-left">
                            {editAllowCareerStudio ? (
                              <Unlock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            )}
                            <span>Bewerbungs-Studio freigegeben</span>
                          </span>
                          <span className="text-[11px] opacity-90 shrink-0">
                            {editAllowCareerStudio ? 'Ja (Frei)' : 'Nein (Gesperrt)'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#162647]">
                          Freigegebene Sprachniveaus (A1–C2)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Nur aktivierte Niveaus und oben freigegebene Zentren sind für diesen Teilnehmer nach Bestätigung geöffnet.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditAllowedLevels([...ALL_CEFR_LEVELS]);
                            setEditAllowLearningCenter(true);
                            setEditAllowExamCenter(true);
                            setEditAllowGrammarVocab(true);
                            setEditAllowCareerStudio(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                        >
                          <Unlock className="h-3 w-3" aria-hidden="true" />
                          <span>Alles freigeben</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditAllowedLevels([]);
                            setEditAllowLearningCenter(false);
                            setEditAllowExamCenter(false);
                            setEditAllowGrammarVocab(false);
                            setEditAllowCareerStudio(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                        >
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Alles sperren</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {ALL_CEFR_LEVELS.map((lvl) => {
                        const enabled = editAllowedLevels.includes(lvl);
                        return (
                          <button
                            key={lvl}
                            type="button"
                            data-testid={`admin-toggle-level-${lvl}`}
                            aria-pressed={enabled}
                            onClick={() => handleToggleAllowedLevel(lvl)}
                            className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                              enabled
                                ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {enabled ? (
                              <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            )}
                            <span>{lvl}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Editable Profile Fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label
                        htmlFor="edit-student-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Name
                      </label>
                      <input
                        id="edit-student-name"
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edit-student-pin"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Geheimcode (6-stelliger PIN)
                      </label>
                      <input
                        id="edit-student-pin"
                        data-testid="admin-edit-student-pin-input"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={editPin}
                        onChange={(e) => setEditPin(normalizeStudentPinInput(e.target.value))}
                        placeholder="6 Ziffern (optional)"
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tracking-widest text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edit-student-level"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Zielniveau
                      </label>
                      <select
                        id="edit-student-level"
                        value={editLevel}
                        onChange={(e) => setEditLevel(e.target.value as LanguageLevelCode)}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                      >
                        {LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            Niveau {lvl}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="edit-student-status"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Kontostatus
                      </label>
                      <select
                        id="edit-student-status"
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value as AccountStatus)}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                      >
                        <option value="pending">Wartend auf Freigabe</option>
                        <option value="active">Freigeschaltet (Aktiv)</option>
                        <option value="paused">Pausiert</option>
                        <option value="rejected">Abgelehnt</option>
                        <option value="deleted">Gelöscht (Papierkorb)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="edit-student-notes"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Dozenten-Notizen (privat)
                    </label>
                    <textarea
                      id="edit-student-notes"
                      rows={3}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Lernstand, Empfehlungen oder Feedback notieren..."
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#162647] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Progress Records */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Übungsergebnisse ({Object.keys(editProgress).length})
                    </h3>
                    {Object.keys(editProgress).length === 0 ? (
                      <p className="mt-2 rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs text-slate-500">
                        Noch keine abgeschlossenen Übungen gespeichert.
                      </p>
                    ) : (
                      <div className="mt-2 max-h-60 space-y-2 overflow-y-auto pr-1">
                        {Object.values(editProgress).map((prog) => {
                          const meta = ALL_EXERCISES.find((e) => e.id === prog.exerciseId);
                          return (
                            <div
                              key={prog.exerciseId}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-semibold text-slate-900">
                                  {meta ? `${meta.level} · ${meta.title}` : prog.exerciseId}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Aktualisiert:{' '}
                                  {new Date(prog.lastUpdated).toLocaleString('de-DE')}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <label
                                  htmlFor={`score-${prog.exerciseId}`}
                                  className="sr-only"
                                >
                                  Punkte für {prog.exerciseId}
                                </label>
                                <input
                                  id={`score-${prog.exerciseId}`}
                                  type="number"
                                  min={0}
                                  max={Math.max(prog.maxScore, 100)}
                                  value={prog.score}
                                  onChange={(e) =>
                                    handleScoreEdit(prog.exerciseId, e.target.value)
                                  }
                                  className="w-16 rounded border border-slate-200 bg-white px-2 py-1 text-right font-mono text-xs text-slate-900"
                                />
                                <span className="font-mono text-slate-500">
                                  / {prog.maxScore}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveProgressEntry(prog.exerciseId)
                                  }
                                  aria-label={`Eintrag ${prog.exerciseId} entfernen`}
                                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-[#C81E1E]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Writing Drafts */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Gespeicherte Schreibtexte ({Object.keys(detail.writingDrafts).length})
                    </h3>
                    {Object.keys(detail.writingDrafts).length === 0 ? (
                      <p className="mt-2 rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs text-slate-500">
                        Keine gespeicherten Briefe oder Stellungnahmen vorhanden.
                      </p>
                    ) : (
                      <div className="mt-2 space-y-2.5">
                        {Object.values(detail.writingDrafts).map((draft) => {
                          const meta = ALL_EXERCISES.find((e) => e.id === draft.exerciseId);
                          return (
                            <div
                              key={draft.exerciseId}
                              className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#162647]">
                                <span className="inline-flex items-center gap-1.5">
                                  <FileText className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                                  {meta ? `${meta.level} · ${meta.title}` : draft.exerciseId}
                                </span>
                                <span className="font-mono text-[11px] text-slate-500">
                                  {new Date(draft.updatedAt).toLocaleString('de-DE')}
                                </span>
                              </div>
                              <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                                {draft.text}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* B1/B2 Assignments & AI Performance Analytics */}
                  <AdminStudentAssignmentsCard
                    token={token}
                    student={detail}
                    onStudentUpdated={(updated) => {
                      setDetail(updated);
                      void loadList();
                    }}
                  />

                  {/* Safe Soft-Delete / Permanent Delete */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-500">
                      Änderungen werden direkt in Cloud Firestore gespeichert.
                    </p>
                    {detail.status !== 'deleted' ? (
                      !confirmDelete ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(true)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>In Papierkorb verschieben</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#C81E1E]">
                            Konto sperren &amp; in Papierkorb verschieben?
                          </span>
                          <button
                            type="button"
                            onClick={handleSoftDelete}
                            disabled={saving}
                            className="rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A61717]"
                          >
                            Ja, verschieben
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(false)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Abbrechen
                          </button>
                        </div>
                      )
                    ) : !confirmDelete ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#C81E1E] hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Endgültig aus Firestore entfernen</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#C81E1E]">
                          Unwiderruflich löschen?
                        </span>
                        <button
                          type="button"
                          onClick={handlePermanentDelete}
                          disabled={saving}
                          className="rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A61717]"
                        >
                          Ja, endgültig löschen
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Abbrechen
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

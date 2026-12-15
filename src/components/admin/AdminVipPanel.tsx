import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  FileCheck2,
  Mail,
  MessageCircle,
  Phone,
  Save,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { StudentSummary } from '../../types/account';
import type {
  VipRequestRecord,
  VipStatus,
  VipWritingSubmissionRecord,
} from '../../types/vip';
import {
  deleteVipRequestByAdmin,
  deleteVipSubmissionByAdmin,
  saveVipTeacherFeedbackByAdmin,
  subscribeAllVipRequestsForAdmin,
  subscribeAllVipSubmissionsForAdmin,
  updateVipRequestStatusByAdmin,
} from '../../utils/vipFirestoreService';
import { buildVipWhatsAppUrl } from '../../utils/vipHelpers';
import { formatAdminFirestoreError } from '../../utils/adminStudentUpdateLogic';

interface AdminVipPanelProps {
  students: StudentSummary[];
  onRefreshStudents?: () => void;
}

type AdminVipSubTab = 'requests' | 'submissions';
type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

function formatGermanDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminVipPanel({ students, onRefreshStudents }: AdminVipPanelProps) {
  const [subTab, setSubTab] = useState<AdminVipSubTab>('requests');
  const [requests, setRequests] = useState<VipRequestRecord[]>([]);
  const [submissions, setSubmissions] = useState<VipWritingSubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [feedbackDrafts, setFeedbackDrafts] = useState<Record<string, string>>({});
  const [scoreDrafts, setScoreDrafts] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const unsubReqs = subscribeAllVipRequestsForAdmin(
      (items) => {
        setRequests(items);
        setLoading(false);
      },
      () => {
        setError('VIP-Anfragen konnten nicht aus Firestore geladen werden.');
        setLoading(false);
      }
    );
    const unsubSubs = subscribeAllVipSubmissionsForAdmin(
      (items) => {
        setSubmissions(items);
      },
      () => {
        // Non-fatal
      }
    );
    return () => {
      unsubReqs();
      unsubSubs();
    };
  }, []);

  // Resolve linked student UID either directly from request.uid or by matching email in users/
  const resolveLinkedUid = (req: VipRequestRecord): string | undefined => {
    if (req.uid && req.uid.trim().length > 0) return req.uid.trim();
    const match = students.find(
      (s) => s.email.trim().toLowerCase() === req.email.trim().toLowerCase()
    );
    return match?.id;
  };

  const handleChangeStatus = async (
    req: VipRequestRecord,
    nextStatus: Exclude<VipStatus, 'none'>
  ) => {
    setBusyId(req.id);
    setToast(null);
    try {
      const linkedUid = resolveLinkedUid(req);
      const noteValue = noteDrafts[req.id] ?? req.adminNote ?? '';
      await updateVipRequestStatusByAdmin({
        requestId: req.id,
        status: nextStatus,
        adminNote: noteValue,
        linkedUid,
      });
      setToast(
        nextStatus === 'approved'
          ? `VIP-Zugang für ${req.fullName} wurde erfolgreich freigeschaltet.`
          : nextStatus === 'rejected'
            ? `VIP-Anfrage von ${req.fullName} wurde abgelehnt.`
            : `VIP-Anfrage von ${req.fullName} wurde auf „Wartend“ gesetzt.`
      );
      onRefreshStudents?.();
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Status konnte nicht aktualisiert werden.')
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveNote = async (req: VipRequestRecord) => {
    setBusyId(req.id);
    setToast(null);
    try {
      await updateVipRequestStatusByAdmin({
        requestId: req.id,
        status: req.status,
        adminNote: noteDrafts[req.id] ?? req.adminNote ?? '',
      });
      setToast(`Notiz für ${req.fullName} gespeichert.`);
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Notiz konnte nicht gespeichert werden.')
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteRequest = async (req: VipRequestRecord) => {
    setBusyId(req.id);
    setToast(null);
    try {
      await deleteVipRequestByAdmin(req.id);
      setToast(`VIP-Anfrage von ${req.fullName} wurde entfernt.`);
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Anfrage konnte nicht gelöscht werden.')
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveCorrection = async (sub: VipWritingSubmissionRecord) => {
    const feedback = (feedbackDrafts[sub.id] ?? sub.teacherFeedback ?? '').trim();
    if (!feedback) {
      setError('Bitte geben Sie eine Korrektur oder Rückmeldung ein, bevor Sie speichern.');
      return;
    }
    const rawScore = scoreDrafts[sub.id];
    const parsedScore =
      rawScore !== undefined && rawScore.trim() !== ''
        ? Number(rawScore)
        : sub.teacherScore;

    setBusyId(sub.id);
    setError(null);
    setToast(null);
    try {
      await saveVipTeacherFeedbackByAdmin({
        submissionId: sub.id,
        teacherFeedback: feedback,
        teacherScore: Number.isFinite(parsedScore) ? parsedScore : undefined,
      });
      setToast(`Korrektur für ${sub.studentName} wurde gespeichert und ist sofort sichtbar.`);
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Korrektur konnte nicht gespeichert werden.')
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteSubmission = async (sub: VipWritingSubmissionRecord) => {
    setBusyId(sub.id);
    try {
      await deleteVipSubmissionByAdmin(sub.id);
      setToast('Eingereichter Text wurde gelöscht.');
    } catch (err) {
      setError(
        formatAdminFirestoreError(err, 'Text konnte nicht gelöscht werden.')
      );
    } finally {
      setBusyId(null);
    }
  };

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const approvedCount = requests.filter((r) => r.status === 'approved').length;
  const openSubmissionsCount = submissions.filter((s) => s.status === 'eingereicht').length;

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.whatsapp.toLowerCase().includes(q) ||
        r.targetLevel.toLowerCase().includes(q) ||
        r.targetProvider.toLowerCase().includes(q) ||
        r.message.toLowerCase().includes(q)
      );
    });
  }, [requests, statusFilter, searchQuery]);

  return (
    <div className="space-y-5 p-4 sm:p-6" data-testid="admin-vip-panel">
      {/* Header & KPI Strip */}
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-[#0F1B33] via-[#152547] to-[#1D325E] p-5 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FBBF24]">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>VIP-Prüfungsvorbereitung B1 &amp; B2 · Firestore Live</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              VIP-Anfragen, Freischaltung &amp; individuelle Textkorrektur
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Verwalten Sie alle eingehenden VIP-Anmeldungen (telc · Goethe · ÖSD), kontaktieren Sie Bewerber direkt per WhatsApp und korrigieren Sie eingereichte Briefe.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
              <p className="text-[11px] text-slate-300">Anfragen gesamt</p>
              <p className="font-mono text-lg font-extrabold text-white tabular-nums">
                {requests.length}
              </p>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/15 px-3.5 py-2.5">
              <p className="text-[11px] text-amber-200">Wartend</p>
              <p className="font-mono text-lg font-extrabold text-[#FBBF24] tabular-nums">
                {pendingCount}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2.5">
              <p className="text-[11px] text-emerald-200">Freigeschaltet</p>
              <p className="font-mono text-lg font-extrabold text-emerald-300 tabular-nums">
                {approvedCount}
              </p>
            </div>
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/15 px-3.5 py-2.5">
              <p className="text-[11px] text-sky-200">Offene Texte</p>
              <p className="font-mono text-lg font-extrabold text-sky-200 tabular-nums">
                {openSubmissionsCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="VIP Verwaltung"
          className="inline-flex rounded-xl bg-slate-100 p-1 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'requests'}
            onClick={() => setSubTab('requests')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              subTab === 'requests'
                ? 'bg-[#0F1B33] text-[#FBBF24] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Crown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>VIP-Anfragen ({requests.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'submissions'}
            onClick={() => setSubTab('submissions')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              subTab === 'submissions'
                ? 'bg-[#0F1B33] text-[#FBBF24] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Eingereichte VIP-Texte ({submissions.length})</span>
          </button>
        </div>

        {toast && (
          <div
            role="status"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
        >
          {error}
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 1: VIP-ANFRAGEN & FREISCHALTUNG */}
      {/* ================================================================= */}
      {subTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Alle (${requests.length})` },
                  { id: 'pending', label: `Wartend (${pendingCount})` },
                  { id: 'approved', label: `Freigeschaltet (${approvedCount})` },
                  {
                    id: 'rejected',
                    label: `Abgelehnt (${requests.filter((r) => r.status === 'rejected').length})`,
                  },
                ] as { id: StatusFilter; label: string }[]
              ).map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setStatusFilter(chip.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                    statusFilter === chip.id
                      ? 'border-[#0F1B33] bg-[#0F1B33] text-[#FBBF24]'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Name, E-Mail, WhatsApp suchen …"
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              Lade VIP-Anfragen aus Firestore …
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
              <Crown className="mx-auto h-8 w-8 text-amber-500/70" aria-hidden="true" />
              <p className="text-sm font-bold text-slate-700">
                Keine passenden VIP-Anfragen gefunden
              </p>
              <p className="text-xs text-slate-500">
                Sobald sich ein Interessent über „VIP Prüfungsvorbereitung &amp; Beratung“ anmeldet, erscheint die Anfrage hier sofort in Echtzeit.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredRequests.map((req) => {
                const linkedUid = resolveLinkedUid(req);
                const whatsappUrl = buildVipWhatsAppUrl({
                  whatsapp: req.whatsapp,
                  fullName: req.fullName,
                  targetLevel: req.targetLevel,
                  targetProvider: req.targetProvider,
                });
                const isBusy = busyId === req.id;

                return (
                  <article
                    key={req.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-extrabold text-slate-900">
                            {req.fullName}
                          </h3>
                          <span className="rounded-md bg-[#0F1B33] px-2 py-0.5 text-[11px] font-extrabold text-[#FBBF24]">
                            {req.targetLevel} ·{' '}
                            {req.targetProvider === 'oesd'
                              ? 'ÖSD'
                              : req.targetProvider === 'goethe'
                                ? 'Goethe'
                                : 'telc'}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              req.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-900'
                                : req.status === 'rejected'
                                  ? 'bg-rose-100 text-rose-900'
                                  : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {req.status === 'approved' ? (
                              <>
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                VIP Freigeschaltet
                              </>
                            ) : req.status === 'rejected' ? (
                              <>
                                <XCircle className="h-3 w-3" aria-hidden="true" />
                                Abgelehnt
                              </>
                            ) : (
                              <>
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                Wartet auf Bestätigung
                              </>
                            )}
                          </span>
                          {linkedUid ? (
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                              Konto verknüpft
                            </span>
                          ) : (
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                              Gast-Anfrage
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            {req.email}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                            <Phone className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            {req.whatsapp}
                          </span>
                          {req.plannedExamDate && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                              Prüfungstermin: {req.plannedExamDate}
                            </span>
                          )}
                          <span className="text-[11px] text-slate-400">
                            Eingegangen: {formatGermanDateTime(req.createdAt)}
                          </span>
                        </div>
                      </div>

                      {/* One-Click Actions + WhatsApp Direct Contact */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                          <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                        </a>

                        {req.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleChangeStatus(req, 'approved')}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1B33] px-3.5 py-2 text-xs font-extrabold text-[#FBBF24] shadow-sm transition-colors hover:bg-[#1A2D54] disabled:opacity-60"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>VIP freischalten</span>
                          </button>
                        )}

                        {req.status !== 'rejected' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleChangeStatus(req, 'rejected')}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 disabled:opacity-60"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Ablehnen</span>
                          </button>
                        )}

                        {req.status !== 'pending' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleChangeStatus(req, 'pending')}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                          >
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Wartend</span>
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          aria-label={`VIP-Anfrage von ${req.fullName} löschen`}
                          onClick={() => void handleDeleteRequest(req)}
                          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-60"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Personal Request Message */}
                    <div className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                      <span className="font-bold text-slate-900">Anliegen: </span>
                      {req.message}
                    </div>

                    {/* Internal Admin Note */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        maxLength={2000}
                        aria-label={`Dozenten-Notiz für ${req.fullName}`}
                        value={noteDrafts[req.id] ?? req.adminNote ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [req.id]: e.target.value }))
                        }
                        placeholder="Interne Notiz (z. B. Beratungstermin vereinbart am …)"
                        className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleSaveNote(req)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Notiz speichern</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 2: EINGEREICHTE VIP-TEXTE ZUR INDIVIDUELLEN KORREKTUR */}
      {/* ================================================================= */}
      {subTab === 'submissions' && (
        <div className="space-y-3">
          {submissions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
              <FileCheck2 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="text-sm font-bold text-slate-700">
                Noch keine VIP-Texte eingereicht
              </p>
              <p className="text-xs text-slate-500">
                Sobald freigeschaltete VIP-Teilnehmer einen B1- oder B2-Brief zur Korrektur senden, erscheint er hier zur persönlichen Rückmeldung.
              </p>
            </div>
          ) : (
            submissions.map((sub) => {
              const isBusy = busyId === sub.id;
              return (
                <article
                  key={sub.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {sub.studentName}
                        </span>
                        <span className="text-xs text-slate-500">{sub.studentEmail}</span>
                        <span className="rounded bg-[#0F1B33] px-2 py-0.5 text-[11px] font-bold text-[#FBBF24]">
                          {sub.level} · {sub.provider.toUpperCase()}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                            sub.status === 'korrigiert'
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {sub.status === 'korrigiert' ? 'Korrigiert' : 'Neu eingereicht'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {sub.topicTitle} — {sub.taskTitle}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {sub.wordCount} Wörter · Auto-Check {sub.autoScore}% ·{' '}
                        {formatGermanDateTime(sub.createdAt)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isBusy}
                      aria-label={`Eingereichten Text von ${sub.studentName} löschen`}
                      onClick={() => void handleDeleteSubmission(sub)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl border border-slate-100 bg-slate-50 p-3.5 font-sans text-xs sm:text-sm leading-relaxed text-slate-800">
                    {sub.draftText}
                  </pre>

                  <div className="space-y-2 rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`vip-feedback-${sub.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-950"
                      >
                        <Award className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>Persönliche Korrektur &amp; Feedback (Prof. Khalid)</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor={`vip-score-${sub.id}`}
                          className="text-xs font-bold text-slate-600"
                        >
                          Punkte (0–100):
                        </label>
                        <input
                          id={`vip-score-${sub.id}`}
                          type="number"
                          min={0}
                          max={100}
                          value={
                            scoreDrafts[sub.id] ??
                            (typeof sub.teacherScore === 'number' ? String(sub.teacherScore) : '')
                          }
                          onChange={(e) =>
                            setScoreDrafts((prev) => ({ ...prev, [sub.id]: e.target.value }))
                          }
                          placeholder="z. B. 88"
                          className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                        />
                      </div>
                    </div>

                    <textarea
                      id={`vip-feedback-${sub.id}`}
                      rows={4}
                      maxLength={4000}
                      value={feedbackDrafts[sub.id] ?? sub.teacherFeedback ?? ''}
                      onChange={(e) =>
                        setFeedbackDrafts((prev) => ({ ...prev, [sub.id]: e.target.value }))
                      }
                      placeholder="Schreiben Sie hier konkrete Sprachkorrekturen, Grammatikhinweise und Prüfer-Tipps …"
                      className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs sm:text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleSaveCorrection(sub)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-600 disabled:opacity-60"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Korrektur speichern &amp; freigeben</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

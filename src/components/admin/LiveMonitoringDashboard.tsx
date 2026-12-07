import {
  Activity,
  BarChart3,
  Clock,
  Compass,
  Eye,
  Flame,
  Globe2,
  GraduationCap,
  Laptop,
  Radio,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  LiveMonitoringSnapshot,
  MonitoringArea,
  MonitoringMetricBucket,
  VisitorDeviceType,
} from '../../types/liveMonitoring';
import {
  clearLiveMonitoringLogs,
  fetchLiveMonitoringSnapshot,
  loadCachedLiveMonitoringSnapshot,
  subscribeLiveMonitoringStream,
  updateLiveMonitoringSettings,
  type StreamConnectionState,
} from '../../utils/liveMonitoringClient';
import {
  LIVE_MONITORING_PAUSED_MESSAGE,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
} from '../../utils/firestoreQuotaGuard';

interface LiveMonitoringDashboardProps {
  legacyToken?: string | null;
  onOnlineCountChange?: (count: number) => void;
  onSnapshotChange?: (snapshot: LiveMonitoringSnapshot) => void;
}

type TimeSeriesRange = 'hourly' | 'daily' | 'weekly' | 'monthly';

const ALL_AREAS: MonitoringArea[] = [
  'Startseite',
  'Deutsch-Lernzentrum',
  'Prüfungszentrum',
  'Deutschland-Zentrum',
  'Online-Kurse',
  'KI-Assistent',
  'Konto & Anmeldung',
  'Sonstiges',
];

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatTimeOnly(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return '--:--:--';
  }
}

function formatDateTimeShort(iso: string): string {
  try {
    return new Date(iso).toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return iso;
  }
}

function DeviceIcon({ type }: { type: VisitorDeviceType }) {
  if (type === 'Smartphone') {
    return <Smartphone className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />;
  }
  if (type === 'Tablet') {
    return <Tablet className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />;
  }
  return <Laptop className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />;
}

function HorizontalMetricList({
  title,
  subtitle,
  buckets,
  accentClass,
  emptyLabel,
}: {
  title: string;
  subtitle: string;
  buckets: MonitoringMetricBucket[];
  accentClass: string;
  emptyLabel: string;
}) {
  const nonZero = buckets.filter((b) => b.visits > 0);
  const maxVal = Math.max(1, ...buckets.map((b) => b.visits));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h4 className="font-display text-sm font-bold text-[#162647]">{title}</h4>
        <p className="text-[11px] text-slate-500">{subtitle}</p>
      </div>

      {nonZero.length === 0 ? (
        <p className="rounded-lg bg-slate-50 px-3 py-6 text-center text-xs text-slate-500">
          {emptyLabel}
        </p>
      ) : (
        <div className="space-y-2.5">
          {buckets.map((bucket) => {
            const pct = Math.round((bucket.visits / maxVal) * 100);
            return (
              <div key={bucket.key} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-slate-700" title={bucket.label}>
                    {bucket.label}
                  </span>
                  <span className="font-mono font-bold text-[#162647] tabular-nums shrink-0">
                    {bucket.visits.toLocaleString('de-DE')}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${accentClass}`}
                    style={{ width: `${bucket.visits > 0 ? Math.max(4, pct) : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TimeSeriesBarChart({
  buckets,
  range,
}: {
  buckets: MonitoringMetricBucket[];
  range: TimeSeriesRange;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVisits = Math.max(1, ...buckets.map((b) => b.visits));
  const totalInWindow = buckets.reduce((acc, b) => acc + b.visits, 0);

  const hovered = hoveredIdx !== null ? buckets[hoveredIdx] : null;
  const chartHeight = 160;
  const barSlotWidth = buckets.length > 0 ? 720 / buckets.length : 30;
  const barWidth = Math.max(8, Math.min(28, barSlotWidth * 0.62));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Gesamt im Zeitraum:{' '}
          <strong className="font-mono text-[#162647] tabular-nums">
            {totalInWindow.toLocaleString('de-DE')} Besuche
          </strong>
        </span>
        {hovered ? (
          <span className="font-mono font-semibold text-[#162647] tabular-nums">
            {hovered.label}: {hovered.visits} Besuche · {hovered.uniqueVisitors ?? 0} eindeutig ·{' '}
            {hovered.pageviews ?? 0} Aufrufe
          </span>
        ) : (
          <span>Balken berühren für genaue Werte</span>
        )}
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 760 ${chartHeight + 36}`}
          className="h-52 w-full min-w-[520px]"
          role="img"
          aria-label={`Besucherverlauf (${range})`}
        >
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = 12 + (1 - ratio) * (chartHeight - 16);
            const labelVal = Math.round(maxVisits * ratio);
            return (
              <g key={ratio}>
                <line
                  x1="34"
                  x2="752"
                  y1={y}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={ratio === 0 ? undefined : '3 3'}
                />
                <text
                  x="28"
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          {buckets.map((b, idx) => {
            const h = b.visits > 0 ? Math.max(4, (b.visits / maxVisits) * (chartHeight - 16)) : 0;
            const xCenter = 38 + idx * barSlotWidth + barSlotWidth / 2;
            const x = xCenter - barWidth / 2;
            const y = 12 + (chartHeight - 16) - h;
            const isHovered = hoveredIdx === idx;
            const showLabel =
              buckets.length <= 14 || idx % 2 === 0 || idx === buckets.length - 1;

            return (
              <g
                key={b.key}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <rect
                  x={xCenter - barSlotWidth / 2}
                  y={10}
                  width={barSlotWidth}
                  height={chartHeight - 10}
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={b.visits > 0 ? y : 12 + (chartHeight - 16) - 2}
                  width={barWidth}
                  height={b.visits > 0 ? h : 2}
                  rx="3"
                  fill={
                    b.visits === 0
                      ? '#E2E8F0'
                      : isHovered
                        ? '#C81E1E'
                        : '#162647'
                  }
                />
                {showLabel && (
                  <text
                    x={xCenter}
                    y={chartHeight + 22}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[9.5px]"
                  >
                    {b.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function LiveMonitoringDashboard({
  legacyToken,
  onOnlineCountChange,
  onSnapshotChange,
}: LiveMonitoringDashboardProps) {
  const [snapshot, setSnapshot] = useState<LiveMonitoringSnapshot | null>(() =>
    loadCachedLiveMonitoringSnapshot()
  );
  const [quotaPaused, setQuotaPaused] = useState<boolean>(() => isFirestoreQuotaCircuitOpen());
  const [streamState, setStreamState] = useState<StreamConnectionState>(() => {
    if (isFirestoreQuotaCircuitOpen()) return 'paused';
    return loadCachedLiveMonitoringSnapshot() ? 'connected' : 'idle';
  });
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Online table filters
  const [sessionStatusFilter, setSessionStatusFilter] = useState<'all' | 'online' | 'inactive'>('all');
  const [sessionTypeFilter, setSessionTypeFilter] = useState<'all' | 'registered' | 'guest'>('all');
  const [sessionSearch, setSessionSearch] = useState('');

  // Activity log filters
  const [logAreaFilter, setLogAreaFilter] = useState<MonitoringArea | 'alle'>('alle');
  const [logSearch, setLogSearch] = useState('');

  // Analytics chart range
  const [chartRange, setChartRange] = useState<TimeSeriesRange>('hourly');

  // Threshold settings panel
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [onlineSec, setOnlineSec] = useState(() => snapshot?.settings.onlineThresholdSeconds ?? 120);
  const [expireSec, setExpireSec] = useState(() => snapshot?.settings.sessionExpireSeconds ?? 900);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);

  // Clear log confirm
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearingLog, setClearingLog] = useState(false);

  // Automatic real-time Cloud Firestore onSnapshot stream on mount
  useEffect(() => {
    const unsubscribe = subscribeLiveMonitoringStream({
      legacyToken,
      onSnapshot: (nextSnap) => {
        setSnapshot(nextSnap);
        setOnlineSec(nextSnap.settings.onlineThresholdSeconds);
        setExpireSec(nextSnap.settings.sessionExpireSeconds);
        setQuotaPaused(false);
        setError(null);
        onOnlineCountChange?.(nextSnap.summary.currentlyOnline);
        onSnapshotChange?.(nextSnap);
      },
      onStatusChange: (status) => {
        setStreamState(status);
        if (status === 'paused') {
          setQuotaPaused(true);
          setError(null);
        } else if (status === 'connected') {
          setQuotaPaused(false);
        }
      },
      onError: (msg) => {
        setError(msg);
      },
    });
    return () => unsubscribe();
  }, [legacyToken, onOnlineCountChange, onSnapshotChange]);

  // 1-second live clock for running session duration labels
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      const fresh = await fetchLiveMonitoringSnapshot(legacyToken, { forceRetry: true });
      setSnapshot(fresh);
      setOnlineSec(fresh.settings.onlineThresholdSeconds);
      setExpireSec(fresh.settings.sessionExpireSeconds);
      setQuotaPaused(false);
      setError(null);
      setStreamState('connected');
      onOnlineCountChange?.(fresh.summary.currentlyOnline);
      onSnapshotChange?.(fresh);
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        setQuotaPaused(true);
        setError(null);
        setStreamState('paused');
      } else {
        setStreamState('error');
        setError(err instanceof Error ? err.message : 'Aktualisierung fehlgeschlagen.');
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    setSettingsNotice(null);
    try {
      const updated = await updateLiveMonitoringSettings(
        {
          onlineThresholdSeconds: onlineSec,
          inactiveThresholdSeconds: Math.max(onlineSec + 60, Math.min(expireSec - 60, onlineSec * 2)),
          sessionExpireSeconds: expireSec,
        },
        legacyToken
      );
      setOnlineSec(updated.onlineThresholdSeconds);
      setExpireSec(updated.sessionExpireSeconds);
      setQuotaPaused(false);
      setSettingsNotice('Zeitfenster erfolgreich gespeichert.');
      void handleManualRefresh();
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        setQuotaPaused(true);
        setError(null);
        setStreamState('paused');
      } else {
        setError(err instanceof Error ? err.message : 'Einstellungen konnten nicht gespeichert werden.');
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleClearLog = async () => {
    setClearingLog(true);
    try {
      const fresh = await clearLiveMonitoringLogs(legacyToken);
      setSnapshot(fresh);
      setConfirmClear(false);
      setQuotaPaused(false);
      setError(null);
      setStreamState('connected');
      onOnlineCountChange?.(fresh.summary.currentlyOnline);
      onSnapshotChange?.(fresh);
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        setConfirmClear(false);
        setQuotaPaused(true);
        setError(null);
        setStreamState('paused');
      } else {
        setError(err instanceof Error ? err.message : 'Protokoll konnte nicht geleert werden.');
      }
    } finally {
      setClearingLog(false);
    }
  };

  const filteredSessions = useMemo(() => {
    if (!snapshot) return [];
    const q = sessionSearch.trim().toLowerCase();
    return snapshot.activeSessions.filter((s) => {
      if (sessionStatusFilter !== 'all' && s.status !== sessionStatusFilter) return false;
      if (sessionTypeFilter === 'registered' && !s.isRegistered) return false;
      if (sessionTypeFilter === 'guest' && s.isRegistered) return false;
      if (!q) return true;
      return (
        s.displayLabel.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.currentPage.toLowerCase().includes(q) ||
        s.currentActivity.toLowerCase().includes(q) ||
        s.browser.toLowerCase().includes(q)
      );
    });
  }, [snapshot, sessionStatusFilter, sessionTypeFilter, sessionSearch]);

  const filteredLog = useMemo(() => {
    if (!snapshot) return [];
    const q = logSearch.trim().toLowerCase();
    return snapshot.activityLog.filter((entry) => {
      if (logAreaFilter !== 'alle' && entry.area !== logAreaFilter) return false;
      if (!q) return true;
      return (
        entry.visitorLabel.toLowerCase().includes(q) ||
        entry.activity.toLowerCase().includes(q) ||
        entry.area.toLowerCase().includes(q) ||
        entry.page.toLowerCase().includes(q) ||
        entry.country.toLowerCase().includes(q)
      );
    });
  }, [snapshot, logAreaFilter, logSearch]);

  const activeTimeSeries = useMemo(() => {
    if (!snapshot) return [];
    return snapshot.charts[chartRange];
  }, [snapshot, chartRange]);

  const summary = snapshot?.summary;

  return (
    <div data-testid="live-monitoring-dashboard" className="mt-6 space-y-6">
      {/* Manual On-Demand Status & Controls Header */}
      <section
        aria-label="Monitoring-Steuerung"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-lg font-bold text-[#162647]">
                GoGermany Live-Besucher- &amp; Aktivitätsmonitoring
              </h2>
              <span
                data-testid="live-stream-badge"
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${
                  quotaPaused || streamState === 'paused'
                    ? 'border-slate-200 bg-slate-100 text-slate-600'
                    : streamState === 'connected' && snapshot && !error
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : streamState === 'error'
                        ? 'border-red-200 bg-red-50 text-[#C81E1E]'
                        : 'border-slate-200 bg-slate-100 text-slate-600'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    quotaPaused || streamState === 'paused'
                      ? 'bg-slate-400'
                      : streamState === 'connected' && !error
                        ? 'animate-pulse bg-[#16A34A]'
                        : streamState === 'connecting' || streamState === 'reconnecting'
                          ? 'animate-pulse bg-amber-400'
                          : streamState === 'error'
                            ? 'bg-[#C81E1E]'
                            : 'bg-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {quotaPaused || streamState === 'paused'
                    ? 'Pausiert'
                    : refreshing
                      ? 'Aktualisiert...'
                      : streamState === 'connected' && !error
                        ? 'Live verbunden'
                        : streamState === 'connecting' || streamState === 'reconnecting'
                          ? 'Verbindet live...'
                          : streamState === 'error'
                            ? 'Verbindungsfehler'
                            : 'Bereit'}
                </span>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Cloud Firestore Echtzeit-Stream (<code className="font-mono text-[11px]">site_visits</code>) · Automatische Live-Aktualisierung ohne Neuladen
              {snapshot?.generatedAt && (
                <span className="ml-2 font-mono text-[11px] text-slate-400 tabular-nums">
                  · Aktualisiert: {formatTimeOnly(snapshot.generatedAt)}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="live-settings-toggle"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                settingsOpen
                  ? 'border-[#162647] bg-[#162647] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zeitfenster</span>
            </button>

            <button
              type="button"
              data-testid="live-refresh-btn"
              disabled={refreshing}
              onClick={() => void handleManualRefresh()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{refreshing ? 'Aktualisiert...' : 'Aktualisieren'}</span>
            </button>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                disabled={!snapshot?.activityLog.length}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#C81E1E] transition-colors hover:bg-red-50 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Protokoll leeren</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={clearingLog}
                  onClick={() => void handleClearLog()}
                  className="rounded-lg bg-[#C81E1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A61717] disabled:opacity-60"
                >
                  {clearingLog ? 'Leert...' : 'Ja, leeren'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Abbrechen
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Configurable Online / Auto-Remove Window Drawer */}
        {settingsOpen && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="monitoring-online-window"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Online-Zeitfenster (Inaktiv-Grenze)
                  </label>
                  <select
                    id="monitoring-online-window"
                    value={onlineSec}
                    onChange={(e) => setOnlineSec(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#162647] focus:outline-none"
                  >
                    <option value={60}>1 Minute</option>
                    <option value={120}>2 Minuten (Standard)</option>
                    <option value={180}>3 Minuten</option>
                    <option value={300}>5 Minuten</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="monitoring-expire-window"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Inaktive Sitzungen automatisch entfernen nach
                  </label>
                  <select
                    id="monitoring-expire-window"
                    value={expireSec}
                    onChange={(e) => setExpireSec(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#162647] focus:outline-none"
                  >
                    <option value={300}>5 Minuten</option>
                    <option value={600}>10 Minuten</option>
                    <option value={900}>15 Minuten (Standard)</option>
                    <option value={1800}>30 Minuten</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                disabled={savingSettings}
                onClick={() => void handleSaveSettings()}
                className="rounded-lg bg-[#162647] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1F3560] disabled:opacity-60 whitespace-nowrap"
              >
                {savingSettings ? 'Speichert...' : 'Zeitfenster speichern'}
              </button>
            </div>
            {settingsNotice && (
              <p className="mt-2 text-xs font-medium text-emerald-700">{settingsNotice}</p>
            )}
          </div>
        )}

        {quotaPaused && (
          <div
            role="status"
            data-testid="live-monitoring-quota-paused"
            className="mt-4 rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-xs font-medium text-slate-600"
          >
            {LIVE_MONITORING_PAUSED_MESSAGE}
          </div>
        )}

        {error && !quotaPaused && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#C81E1E]"
          >
            {error}
          </div>
        )}

        {!snapshot && !quotaPaused && !error && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 text-center">
            <p className="text-xs font-medium text-slate-600">
              Verbinde automatisch mit dem Cloud Firestore Live-Stream… Aktive Besucher erscheinen sofort in Echtzeit.
            </p>
          </div>
        )}
      </section>

      {/* 1. Live-Besucherübersicht (10 KPI Cards) */}
      {summary && (
        <section aria-label="Live-Besucherübersicht">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {/* Aktuell online */}
            <div className="rounded-xl border border-emerald-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  Aktuell online
                </span>
                <Radio className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
              </div>
              <p
                data-testid="kpi-currently-online"
                className="mt-2 font-mono text-2xl font-extrabold text-[#16A34A] tabular-nums"
              >
                {summary.currentlyOnline}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {summary.currentlyInactive} inaktiv im Zeitfenster
              </p>
            </div>

            {/* Besucher heute */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Besucher heute</span>
                <Activity className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p
                data-testid="kpi-visitors-today"
                className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums"
              >
                {summary.visitorsToday.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {summary.visitsToday.toLocaleString('de-DE')} Besuche heute
              </p>
            </div>

            {/* Letzte 7 Tage */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Letzte 7 Tage</span>
                <Clock className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.visitorsLast7Days.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Eindeutige Besucher</p>
            </div>

            {/* Letzte 30 Tage */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Letzte 30 Tage</span>
                <BarChart3 className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.visitorsLast30Days.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Eindeutige Besucher</p>
            </div>

            {/* Besuche gesamt */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Besuche gesamt</span>
                <Eye className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              </div>
              <p
                data-testid="kpi-total-visits"
                className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums"
              >
                {summary.totalVisits.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {summary.totalPageviews.toLocaleString('de-DE')} Seitenaufrufe
              </p>
            </div>

            {/* Neue Besucher */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Neue Besucher</span>
                <Users className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.newVisitorsTotal.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Erstbesuche</p>
            </div>

            {/* Wiederkehrende Besucher */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Wiederkehrend</span>
                <RefreshCw className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.returningVisitorsTotal.toLocaleString('de-DE')}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Mehrfachbesucher</p>
            </div>

            {/* Registriert vs. Gäste */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Registriert / Gäste</span>
                <UserCheck className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.registeredVisitorsTotal} / {summary.guestVisitorsTotal}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Konten vs. anonyme Gäste
              </p>
            </div>

            {/* Angemeldete Schüler */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Angemeldete Schüler</span>
                <GraduationCap className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.signedInStudentsOnline}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {summary.signedInStudentsToday} Schüler heute aktiv
              </p>
            </div>

            {/* Länder */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Länder</span>
                <Globe2 className="h-4 w-4 text-[#162647]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-extrabold text-[#162647] tabular-nums">
                {summary.countriesCount}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Regionen (ungefähre Ebene)
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2. Wer ist gerade online? */}
      <section
        aria-label="Wer ist gerade online"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-[#162647]">
              Wer ist gerade online? ({filteredSessions.length})
            </h3>
            <p className="text-xs text-slate-500">
              Alle aktiven Besucher der letzten {Math.round((snapshot?.settings.sessionExpireSeconds ?? 900) / 60)} Minuten in Echtzeit (Standort, Gerät, aktuelle Seite &amp; laufende Sitzungsdauer).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Nach Online-Status filtern"
              value={sessionStatusFilter}
              onChange={(e) =>
                setSessionStatusFilter(e.target.value as 'all' | 'online' | 'inactive')
              }
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#162647] focus:outline-none"
            >
              <option value="all">Alle Status</option>
              <option value="online">Nur Online</option>
              <option value="inactive">Nur Inaktiv</option>
            </select>

            <select
              aria-label="Nach Benutzertyp filtern"
              value={sessionTypeFilter}
              onChange={(e) =>
                setSessionTypeFilter(e.target.value as 'all' | 'registered' | 'guest')
              }
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#162647] focus:outline-none"
            >
              <option value="all">Alle Besucher</option>
              <option value="registered">Registriert</option>
              <option value="guest">Nur Gäste</option>
            </select>

            <div className="relative">
              <label htmlFor="live-session-search" className="sr-only">
                Aktive Besucher suchen
              </label>
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="live-session-search"
                type="search"
                value={sessionSearch}
                onChange={(e) => setSessionSearch(e.target.value)}
                placeholder="Besucher, Land, Seite..."
                className="w-48 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500">
            Aktuell keine passenden Besucher im aktiven Zeitfenster. Sobald jemand die Website öffnet,
            erscheint die Sitzung hier in Echtzeit.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table
              data-testid="live-online-table"
              className="w-full min-w-[820px] border-collapse text-left text-xs"
            >
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-3">Besucher</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Land &amp; Stadt (ca.)</th>
                  <th className="px-3 py-2.5">Gerät &amp; Browser</th>
                  <th className="px-3 py-2.5">Aktuelle Seite &amp; Aktivität</th>
                  <th className="px-3 py-2.5">Letzter Aufruf</th>
                  <th className="py-2.5 pl-3 text-right">Sitzungsdauer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSessions.map((session) => {
                  const liveDuration = Math.max(
                    session.durationSeconds,
                    Math.floor((nowMs - Date.parse(session.startedAt)) / 1000)
                  );
                  return (
                    <tr key={session.sessionId} className="hover:bg-slate-50/80">
                      <td className="py-3 pr-3 align-top">
                        <p className="font-semibold text-slate-900">{session.displayLabel}</p>
                        <p className="text-[11px] text-slate-500">
                          {session.isRegistered
                            ? session.userRole === 'admin'
                              ? 'Administrator'
                              : 'Registrierter Schüler'
                            : 'Gast'}
                          {session.isReturning ? ' · Wiederkehrend' : ' · Neu'}
                        </p>
                      </td>
                      <td className="px-3 py-3 align-top whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            session.status === 'online' ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              session.status === 'online' ? 'bg-[#16A34A]' : 'bg-amber-400'
                            }`}
                            aria-hidden="true"
                          />
                          {session.status === 'online' ? 'Online' : 'Inaktiv'}
                        </span>
                      </td>
                      <td className="px-3 py-3 align-top">
                        <p className="font-medium text-slate-800">{session.country}</p>
                        <p className="text-[11px] text-slate-500">{session.city}</p>
                      </td>
                      <td className="px-3 py-3 align-top">
                        <div className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                          <DeviceIcon type={session.deviceType} />
                          <span>{session.deviceType}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">{session.browser}</p>
                      </td>
                      <td className="px-3 py-3 align-top">
                        <p className="font-semibold text-[#162647]">{session.currentPage}</p>
                        <p className="text-[11px] text-slate-600">{session.currentActivity}</p>
                      </td>
                      <td className="px-3 py-3 align-top font-mono text-[11px] text-slate-600 tabular-nums whitespace-nowrap">
                        {formatTimeOnly(session.lastPageviewAt)}
                      </td>
                      <td className="py-3 pl-3 align-top text-right font-mono font-bold text-[#162647] tabular-nums whitespace-nowrap">
                        {formatDuration(liveDuration)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 3. Was machen die Besucher gerade? + Aktuell beliebteste Bereiche */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label="Was machen die Besucher gerade"
          className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7"
        >
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-display text-base font-bold text-[#162647]">
              Was machen die Besucher gerade?
            </h3>
            <p className="text-xs text-slate-500">
              Live-Aktivitäten der aktuell aktiven Besucher auf GoGermany.
            </p>
          </div>

          {!snapshot?.currentActivitiesSummary.length ? (
            <p className="py-8 text-center text-xs text-slate-500">
              Momentan keine aktiven Lern- oder Navigationsaktivitäten im Online-Fenster.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {snapshot.currentActivitiesSummary.map((item) => (
                <li
                  key={`${item.area}-${item.activity}`}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{item.activity}</p>
                    <p className="text-[11px] text-slate-500">{item.area}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                    {item.activeCount} aktiv
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section
          aria-label="Beliebteste Bereiche"
          className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#162647]">
                Aktuell beliebteste Bereiche
              </h3>
              <p className="text-xs text-slate-500">Live-Aktivität &amp; Gesamtaufrufe je Bereich</p>
            </div>
            <Flame className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
          </div>

          {!snapshot?.hotAreasLive.length ? (
            <p className="py-8 text-center text-xs text-slate-500">
              Noch keine Bereichsdaten erfasst.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {snapshot.hotAreasLive.map((area) => (
                <li
                  key={area.area}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <span className="font-semibold text-slate-800">{area.area}</span>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <span
                      className={
                        area.activeCount > 0
                          ? 'font-bold text-emerald-700'
                          : 'text-slate-400'
                      }
                    >
                      {area.activeCount} live
                    </span>
                    <span className="text-slate-500">
                      {area.totalHits.toLocaleString('de-DE')} ges.
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 4. Chronologisches Live-Aktivitätsprotokoll */}
      <section
        aria-label="Live-Aktivitätsprotokoll"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-[#162647]">
              Live-Aktivitätsprotokoll ({filteredLog.length})
            </h3>
            <p className="text-xs text-slate-500">
              Chronologische Übersicht echter Website-Ereignisse (Uhrzeit · Besucher · Aktivität · Bereich).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Protokoll nach Bereich filtern"
              value={logAreaFilter}
              onChange={(e) => setLogAreaFilter(e.target.value as MonitoringArea | 'alle')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#162647] focus:outline-none"
            >
              <option value="alle">Alle Bereiche</option>
              {ALL_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>

            <div className="relative">
              <label htmlFor="live-log-search" className="sr-only">
                Aktivitätsprotokoll durchsuchen
              </label>
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="live-log-search"
                type="search"
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                placeholder="Aktivität, Besucher, Bereich..."
                className="w-52 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {filteredLog.length === 0 ? (
          <p className="py-10 text-center text-xs text-slate-500">
            Noch keine passenden Einträge im Aktivitätsprotokoll vorhanden.
          </p>
        ) : (
          <div className="mt-4 max-h-[380px] overflow-auto">
            <table
              data-testid="live-activity-log-table"
              className="w-full min-w-[640px] border-collapse text-left text-xs"
            >
              <thead className="sticky top-0 bg-white">
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3">Uhrzeit</th>
                  <th className="px-3 py-2">Besucher</th>
                  <th className="px-3 py-2">Aktivität</th>
                  <th className="py-2 pl-3">Bereich</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLog.slice(0, 80).map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                      {formatDateTimeShort(entry.timestamp)}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="font-semibold text-slate-900">{entry.visitorLabel}</span>
                      <span className="ml-1.5 text-[11px] text-slate-400">
                        · {entry.deviceType} · {entry.country}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-medium text-slate-800">{entry.activity}</td>
                    <td className="py-2.5 pl-3 font-semibold text-[#162647] whitespace-nowrap">
                      {entry.area}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 5. Besucheranalyse & Diagramme */}
      {snapshot && (
        <section aria-label="Besucheranalyse" className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#162647]">
                  Besucherverlauf &amp; Trends
                </h3>
                <p className="text-xs text-slate-500">
                  Echte Besuche nach Stunde, Tag, Woche oder Monat.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Zeitraum wählen"
                className="inline-flex rounded-lg bg-slate-100 p-1"
              >
                {(
                  [
                    { id: 'hourly', label: 'Pro Stunde' },
                    { id: 'daily', label: 'Pro Tag' },
                    { id: 'weekly', label: 'Pro Woche' },
                    { id: 'monthly', label: 'Pro Monat' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={chartRange === tab.id}
                    onClick={() => setChartRange(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      chartRange === tab.id
                        ? 'bg-[#162647] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <TimeSeriesBarChart buckets={activeTimeSeries} range={chartRange} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <HorizontalMetricList
              title="Besucher nach Ländern"
              subtitle="Ungefähre regionale Herkunft (DSGVO-konform)"
              buckets={snapshot.charts.countries}
              accentClass="bg-[#162647]"
              emptyLabel="Noch keine Länderdaten vorhanden."
            />

            <HorizontalMetricList
              title="Meistbesuchte Seiten"
              subtitle="Aufrufe nach Seitenbereich"
              buckets={snapshot.charts.topPages}
              accentClass="bg-[#162647]"
              emptyLabel="Noch keine Seitenaufrufe erfasst."
            />

            <HorizontalMetricList
              title="Beliebteste Deutsch-Niveaus (A1–C2)"
              subtitle="Lern- und Prüfungsaktivität nach Sprachstufe"
              buckets={snapshot.charts.levels}
              accentClass="bg-[#C81E1E]"
              emptyLabel="Noch keine Niveau-Aufrufe erfasst."
            />

            <HorizontalMetricList
              title="Prüfungsanbieter (Goethe · telc · ÖSD)"
              subtitle="Aufrufe je Prüfungsformat"
              buckets={snapshot.charts.providers}
              accentClass="bg-[#D97706]"
              emptyLabel="Noch keine Prüfungsanbieter-Aufrufe erfasst."
            />

            <HorizontalMetricList
              title="Online-Kurse & Deutsch-Lernzentrum"
              subtitle="Nutzung der Lernmodule und Themen"
              buckets={snapshot.charts.onlineCourses}
              accentClass="bg-emerald-600"
              emptyLabel="Noch keine Kurs- oder Lernzentrums-Aufrufe erfasst."
            />

            <HorizontalMetricList
              title="Nutzung des Deutschland-Zentrums"
              subtitle="Ausbildung, Arbeit, Studium, Visum & Bewerbung"
              buckets={snapshot.charts.deutschlandCenter}
              accentClass="bg-[#162647]"
              emptyLabel="Noch keine Aufrufe im Deutschland-Zentrum erfasst."
            />
          </div>
        </section>
      )}

      {/* 6. Datenschutz & Sicherheit Hinweis */}
      <section
        aria-label="Datenschutz- und Sicherheitshinweis"
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#162647]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#162647]">DSGVO &amp; Admin-Schutz aktiv:</strong> Dieses
            Dashboard ist serverseitig ausschließlich für den Administrator (Prof. Khalid) freigegeben.
            Es werden keine IP-Adressen, Passwörter, Tastatureingaben, private Nachrichten oder
            vertraulichen Bewerbungsdokumente gespeichert oder angezeigt.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500">
          <Compass className="h-3.5 w-3.5 text-[#162647]" aria-hidden="true" />
          GoGermany Monitoring
        </span>
      </section>
    </div>
  );
}

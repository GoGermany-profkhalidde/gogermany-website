export type VisitorDeviceType = 'Smartphone' | 'Tablet' | 'Computer';

export type VisitorSessionStatus = 'online' | 'inactive';

export type MonitoringArea =
  | 'Startseite'
  | 'Deutsch-Lernzentrum'
  | 'Prüfungszentrum'
  | 'Deutschland-Zentrum'
  | 'Online-Kurse'
  | 'KI-Assistent'
  | 'Konto & Anmeldung'
  | 'Sonstiges';

export type MonitoringEventKind =
  | 'pageview'
  | 'activity'
  | 'register'
  | 'login'
  | 'heartbeat'
  | 'leave';

export interface LiveVisitorSession {
  sessionId: string;
  visitorId: string;
  displayLabel: string;
  isRegistered: boolean;
  userRole: 'guest' | 'student' | 'admin';
  status: VisitorSessionStatus;
  country: string;
  city: string;
  countryCode: string;
  deviceType: VisitorDeviceType;
  browser: string;
  currentPage: string;
  currentArea: MonitoringArea;
  currentActivity: string;
  activeLevel?: string;
  activeProvider?: 'goethe' | 'telc' | 'oesd';
  startedAt: string;
  lastActivityAt: string;
  lastPageviewAt: string;
  pageviewsInSession: number;
  durationSeconds: number;
  isReturning: boolean;
}

export interface LiveActivityLogEntry {
  id: string;
  timestamp: string;
  visitorId: string;
  visitorLabel: string;
  isRegistered: boolean;
  userRole: 'guest' | 'student' | 'admin';
  activity: string;
  area: MonitoringArea;
  page: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  country: string;
  deviceType: VisitorDeviceType;
}

export interface MonitoringMetricBucket {
  key: string;
  label: string;
  visits: number;
  uniqueVisitors?: number;
  pageviews?: number;
}

export interface MonitoringSummaryStats {
  currentlyOnline: number;
  currentlyInactive: number;
  visitorsToday: number;
  visitsToday: number;
  visitorsLast7Days: number;
  visitorsLast30Days: number;
  totalVisits: number;
  totalPageviews: number;
  uniqueVisitorsTotal: number;
  newVisitorsTotal: number;
  returningVisitorsTotal: number;
  registeredVisitorsTotal: number;
  guestVisitorsTotal: number;
  signedInStudentsOnline: number;
  signedInStudentsToday: number;
  countriesCount: number;
}

export interface MonitoringSettings {
  onlineThresholdSeconds: number;
  inactiveThresholdSeconds: number;
  sessionExpireSeconds: number;
}

export interface LiveMonitoringSnapshot {
  generatedAt: string;
  settings: MonitoringSettings;
  summary: MonitoringSummaryStats;
  activeSessions: LiveVisitorSession[];
  currentActivitiesSummary: {
    activity: string;
    area: MonitoringArea;
    activeCount: number;
  }[];
  hotAreasLive: {
    area: MonitoringArea;
    activeCount: number;
    totalHits: number;
  }[];
  activityLog: LiveActivityLogEntry[];
  charts: {
    hourly: MonitoringMetricBucket[];
    daily: MonitoringMetricBucket[];
    weekly: MonitoringMetricBucket[];
    monthly: MonitoringMetricBucket[];
    countries: MonitoringMetricBucket[];
    topPages: MonitoringMetricBucket[];
    levels: MonitoringMetricBucket[];
    providers: MonitoringMetricBucket[];
    onlineCourses: MonitoringMetricBucket[];
    deutschlandCenter: MonitoringMetricBucket[];
  };
}

export interface TrackMonitoringPayload {
  visitorId: string;
  sessionId: string;
  kind?: MonitoringEventKind;
  page: string;
  area?: MonitoringArea;
  activity?: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  courseTopic?: string;
  deutschlandSection?: string;
  timezone?: string;
  language?: string;
}

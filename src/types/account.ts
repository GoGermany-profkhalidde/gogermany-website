import type {
  ExamLevel,
  ExamProvider,
  ExamSimulationRecord,
  ExerciseProgress,
  SpeakingAiFeedback,
  StudentAssignment,
  UiLanguage,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from './exam';

import type { VipStatus } from './vip';

export type AccountRole = 'student' | 'admin';
export type FirestoreUserRole = 'teilnehmer' | 'dozent';
export type AccountStatus = 'pending' | 'active' | 'paused' | 'rejected' | 'deleted';
export type LanguageLevelCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface WritingDraftEntry {
  exerciseId: string;
  text: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  loginIdentifier?: string;
  studentPin?: string;
  phone?: string;
  authMethod?: 'password' | 'google';
  photoURL?: string;
  targetLevel: LanguageLevelCode;
  preferredProvider?: ExamProvider;
  uiLanguage?: UiLanguage;
  role: AccountRole;
  firestoreRole?: FirestoreUserRole;
  firebaseRole?: FirestoreUserRole;
  status: AccountStatus;
  allowedLevels?: LanguageLevelCode[];
  allowLearningCenter?: boolean;
  allowExamCenter?: boolean;
  allowGrammarVocab?: boolean;
  allowCareerStudio?: boolean;
  vipStatus?: VipStatus;
  isApproved?: boolean;
  approvalNotificationUnread?: boolean;
  approvedAt?: string;
  welcomeSeen?: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  loginCount?: number;
}

export interface StudentRecord extends UserProfile {
  role: 'student';
  notes: string;
  progressMap: Record<string, ExerciseProgress>;
  writingDrafts: Record<string, WritingDraftEntry>;
  vocabMastery?: Record<string, VocabMasteryRecord>;
  writingEvaluations?: WritingAiEvaluation[];
  speakingEvaluations?: SpeakingAiFeedback[];
  simulationHistory?: ExamSimulationRecord[];
  assignments?: StudentAssignment[];
}

export interface StudentSummary extends UserProfile {
  role: 'student';
  notes: string;
  completedCount: number;
  averagePercentage: number;
  draftCount: number;
  simulationCount?: number;
  openAssignmentsCount?: number;
}

export interface PublicVisitorSummary {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
}

export interface AdminVisitorSummary extends PublicVisitorSummary {
  totalLogins: number;
  registeredCount: number;
}

export type ActivityEventType = 'visit' | 'login' | 'register';

export interface ActivityEntry {
  id: string;
  type: ActivityEventType;
  visitorId: string;
  page: string;
  deviceLabel: string;
  timestamp: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  userRole?: AccountRole;
  targetLevel?: LanguageLevelCode;
}

export interface AdminActivityResponse {
  summary: AdminVisitorSummary;
  events: ActivityEntry[];
}

export interface AuthStatusResponse {
  adminConfigured: boolean;
  adminEmail: string;
  studentCount: number;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
  progressMap?: Record<string, ExerciseProgress>;
  writingDrafts?: Record<string, WritingDraftEntry>;
  vocabMastery?: Record<string, VocabMasteryRecord>;
  writingEvaluations?: WritingAiEvaluation[];
  speakingEvaluations?: SpeakingAiFeedback[];
  simulationHistory?: ExamSimulationRecord[];
  assignments?: StudentAssignment[];
}

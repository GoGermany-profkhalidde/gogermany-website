import type { UserProfile } from '../types/account';
import type {
  VipExamProvider,
  VipLibraryLevel,
  VipRequestInput,
  VipRequestRecord,
  VipTargetLevel,
  VipTopicId,
  VipWritingCheckResult,
  VipWritingTask,
} from '../types/vip';

export const VIP_MAX_FIELD_LENGTHS = {
  fullName: 120,
  email: 254,
  whatsapp: 40,
  plannedExamDate: 40,
  message: 2000,
  adminNote: 2000,
  draftText: 6000,
  teacherFeedback: 4000,
} as const;

const VALID_TARGET_LEVELS: readonly VipTargetLevel[] = ['B1', 'B2', 'B1+B2'];
const VALID_PROVIDERS: readonly VipExamProvider[] = ['telc', 'goethe', 'oesd'];
const VALID_UID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function isVipAdminUser(user?: UserProfile | null): boolean {
  if (!user) return false;
  return user.role === 'admin' || user.firebaseRole === 'dozent';
}

/**
 * Determines whether the active user may open the exclusive VIP B1/B2 Exam Library.
 * Access is granted ONLY to Prof. Khalid (Admin/Dozent) or participants explicitly
 * approved (`vipStatus === 'approved'` on `users/{uid}` or an approved `vip_requests` record).
 */
export function canAccessVipLibrary(
  user?: UserProfile | null,
  myVipRequests: readonly VipRequestRecord[] = []
): boolean {
  if (!user) return false;
  if (isVipAdminUser(user)) return true;
  if (user.vipStatus === 'approved') return true;
  return myVipRequests.some(
    (req) =>
      req.status === 'approved' &&
      ((req.uid && req.uid === user.id) ||
        req.email.trim().toLowerCase() === user.email.trim().toLowerCase())
  );
}

export function resolveEffectiveVipStatus(
  user?: UserProfile | null,
  myVipRequests: readonly VipRequestRecord[] = []
): 'none' | 'pending' | 'approved' | 'rejected' {
  if (canAccessVipLibrary(user, myVipRequests)) return 'approved';
  if (user?.vipStatus === 'pending') return 'pending';
  if (myVipRequests.some((r) => r.status === 'pending')) return 'pending';
  if (user?.vipStatus === 'rejected' || myVipRequests.some((r) => r.status === 'rejected')) {
    return 'rejected';
  }
  return 'none';
}

export interface SanitizedVipRequestPayload {
  uid: string;
  fullName: string;
  email: string;
  whatsapp: string;
  targetLevel: VipTargetLevel;
  targetProvider: VipExamProvider;
  plannedExamDate: string;
  message: string;
}

export interface VipValidationResult<T> {
  ok: boolean;
  error?: string;
  value?: T;
}

export function sanitizeAndValidateVipRequest(
  input: VipRequestInput
): VipValidationResult<SanitizedVipRequestPayload> {
  const fullName = (input.fullName || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, VIP_MAX_FIELD_LENGTHS.fullName);
  const email = (input.email || '').trim().toLowerCase().slice(0, VIP_MAX_FIELD_LENGTHS.email);
  const whatsapp = (input.whatsapp || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, VIP_MAX_FIELD_LENGTHS.whatsapp);
  const plannedExamDate = (input.plannedExamDate || '')
    .trim()
    .slice(0, VIP_MAX_FIELD_LENGTHS.plannedExamDate);
  const message = (input.message || '').trim().slice(0, VIP_MAX_FIELD_LENGTHS.message);
  const rawUid = (input.uid || '').trim();
  const uid = VALID_UID_REGEX.test(rawUid) ? rawUid : '';

  if (fullName.length < 2) {
    return { ok: false, error: 'Bitte geben Sie Ihren vollständigen Namen an (mind. 2 Zeichen).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' };
  }
  const digitCount = whatsapp.replace(/\D/g, '').length;
  if (whatsapp.length < 6 || digitCount < 6) {
    return {
      ok: false,
      error: 'Bitte geben Sie eine gültige Telefon- oder WhatsApp-Nummer an (z. B. +49 176 …).',
    };
  }
  const targetLevel: VipTargetLevel = VALID_TARGET_LEVELS.includes(input.targetLevel)
    ? input.targetLevel
    : 'B1';
  const targetProvider: VipExamProvider = VALID_PROVIDERS.includes(input.targetProvider)
    ? input.targetProvider
    : 'telc';

  if (message.length < 5) {
    return {
      ok: false,
      error: 'Bitte beschreiben Sie kurz Ihr Prüfungsziel oder Ihren Beratungswunsch (mind. 5 Zeichen).',
    };
  }

  return {
    ok: true,
    value: {
      uid,
      fullName,
      email,
      whatsapp,
      targetLevel,
      targetProvider,
      plannedExamDate,
      message,
    },
  };
}

export function countGermanWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Deterministic VIP B1/B2 Writing Auto-Checker:
 * Evaluates word count, exam structure (Anrede, Einleitung, Inhaltspunkte, Schluss/Gruß),
 * usage of target Redemittel / connectors, and key topic vocabulary.
 */
export function evaluateVipWritingDraft(
  draftText: string,
  task: VipWritingTask,
  level: VipLibraryLevel
): VipWritingCheckResult {
  const trimmed = draftText.trim();
  const lower = trimmed.toLowerCase();
  const wordCount = countGermanWords(trimmed);
  const wordCountOk = wordCount >= task.minWords && wordCount <= Math.round(task.maxWords * 1.25);

  const taskTypeLower = task.taskType.toLowerCase();
  const isLetterStyle =
    taskTypeLower.includes('brief') ||
    taskTypeLower.includes('e-mail') ||
    taskTypeLower.includes('beschwerde') ||
    taskTypeLower.includes('reklamation') ||
    taskTypeLower.includes('bewerbung') ||
    taskTypeLower.includes('einladung') ||
    taskTypeLower.includes('anfrage') ||
    taskTypeLower.includes('bitte um informationen');
  const isForumOrEssay =
    !isLetterStyle &&
    (taskTypeLower.includes('forum') ||
      taskTypeLower.includes('erörterung') ||
      taskTypeLower.includes('stellungnahme') ||
      taskTypeLower.includes('meinung'));

  const hasSalutation = isForumOrEssay
    ? trimmed.length >= 40
    : /\b(sehr geehrte|liebe[rs]?|hallo|guten tag)\b/i.test(trimmed);

  const sentences = trimmed
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 8);
  const hasIntro = sentences.length >= 2;

  const hasClosing = isForumOrEssay
    ? /\b(zusammenfassend|abschließend|fazit|alles in allem|insgesamt|meiner (meinung|ansicht|überzeugung))\b/i.test(
        trimmed
      )
    : /\b(mit freundlichen grüßen|freundliche grüße|viele grüße|liebe grüße|herzliche grüße)\b/i.test(
        trimmed
      );

  const matchedRedemittel = task.redemittel.filter((phrase) => {
    const cleanPhrase = phrase
      .toLowerCase()
      .replace(/…/g, '')
      .trim();
    if (cleanPhrase.length < 4) return false;
    const keyTokens = cleanPhrase
      .split(/\s+/)
      .filter((t) => t.length >= 3)
      .slice(0, 3);
    if (keyTokens.length === 0) return false;
    return keyTokens.every((token) => lower.includes(token));
  });

  const matchedKeywords = task.requiredKeywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );

  const connectorPattern =
    /\b(außerdem|darüber hinaus|jedoch|allerdings|deshalb|daher|obwohl|weil|da|sodass|wodurch|einerseits|andererseits|trotzdem|zwar|folglich|zudem|dennoch|hingegen|entgegen|sollte|wenn|falls|zum einen|zum anderen|aus diesem grund|aufgrund|während|indem)\b/gi;
  const connectorMatches = Array.from(new Set((lower.match(connectorPattern) || []).map((m) => m.toLowerCase())));

  const coveredPointsRatio =
    task.requiredKeywords.length > 0
      ? matchedKeywords.length / task.requiredKeywords.length
      : 1;

  // Weighted deterministic rubric (0–100)
  let score = 0;
  // 1. Word count (max 25 pts)
  const softMin = Math.round(task.minWords * 0.92);
  if (wordCount >= softMin) {
    score += wordCount <= Math.round(task.maxWords * 1.3) ? 25 : 20;
  } else {
    score += Math.round((wordCount / Math.max(1, task.minWords)) * 22);
  }
  // 2. Structure (max 25 pts)
  if (hasSalutation) score += 9;
  if (hasIntro) score += 8;
  if (hasClosing) score += 8;
  // 3. Topic & content point coverage (max 25 pts)
  score += Math.round(coveredPointsRatio * 25);
  // 4. Redemittel & B1/B2 connectors (max 25 pts)
  const targetConnectors = level === 'B2' ? 3 : 2;
  const redemittelScore = Math.min(13, matchedRedemittel.length * 4 + (matchedRedemittel.length > 0 ? 1 : 0));
  const connectorScore = Math.min(12, Math.round((Math.min(connectorMatches.length, targetConnectors) / targetConnectors) * 12));
  score += redemittelScore + connectorScore;

  score = Math.max(0, Math.min(100, score));

  const gradeLabel: VipWritingCheckResult['gradeLabel'] =
    score >= 80
      ? 'Sehr stark (Prüfungsreif)'
      : score >= 60
        ? 'Gut (Solide Basis)'
        : 'Ausbaufähig';

  const feedbackItems: VipWritingCheckResult['feedbackItems'] = [
    {
      ok: wordCount >= task.minWords,
      label: `Wortanzahl: ${wordCount} Wörter (Ziel: ${task.minWords}–${task.maxWords})`,
      detail:
        wordCount < task.minWords
          ? `Noch mindestens ${task.minWords - wordCount} Wörter ergänzen, um alle Leitpunkte überzeugend auszuführen.`
          : wordCount > Math.round(task.maxWords * 1.25)
            ? 'Sehr ausführlich – achten Sie in der Prüfung auf die knappe Zeit (30 Min.) und klare Prägnanz.'
            : 'Die Textlänge entspricht exakt den offiziellen Prüfungsanforderungen.',
    },
    {
      ok: hasSalutation && hasClosing,
      label: isForumOrEssay
        ? 'Struktur: Einleitung & Fazit'
        : 'Briefstruktur: Anrede & Grußformel',
      detail:
        hasSalutation && hasClosing
          ? isForumOrEssay
            ? 'Einleitung und abschließendes Fazit sind klar erkennbar.'
            : 'Formelle/passende Anrede und Schlussgruß sind vorhanden.'
          : isForumOrEssay
            ? 'Ergänzen Sie ein klares Fazit mit Signalwörtern wie „Zusammenfassend lässt sich sagen …“.'
            : 'Prüfen Sie Anrede („Sehr geehrte …“ / „Liebe …“) und Schlussgruß („Mit freundlichen Grüßen“).',
    },
    {
      ok: coveredPointsRatio >= 0.6,
      label: `Themenbezug & Leitpunkte (${matchedKeywords.length}/${task.requiredKeywords.length} Schlüsselbegriffe)`,
      detail:
        coveredPointsRatio >= 0.6
          ? 'Die wichtigsten inhaltlichen Aspekte der Aufgabe werden gut abgedeckt.'
          : `Gehen Sie gezielter auf alle Leitpunkte ein (z. B. Stichwörter: ${task.requiredKeywords.join(', ')}).`,
    },
    {
      ok: connectorMatches.length >= targetConnectors || matchedRedemittel.length >= 2,
      label: `Redemittel & Konnektoren (${connectorMatches.length} Konnektoren, ${matchedRedemittel.length} Redemittel)`,
      detail:
        connectorMatches.length >= targetConnectors || matchedRedemittel.length >= 2
          ? 'Gute Satzverknüpfung für das Niveau ' + level + '.'
          : `Nutzen Sie mehr ${level}-Konnektoren (z. B. „darüber hinaus“, „allerdings“, „obwohl“, „deshalb“) und Prüfungs-Redemittel.`,
    },
  ];

  return {
    wordCount,
    minWords: task.minWords,
    maxWords: task.maxWords,
    wordCountOk,
    hasSalutation,
    hasIntro,
    hasClosing,
    matchedRedemittel,
    matchedKeywords,
    coveredPointsRatio,
    score,
    gradeLabel,
    feedbackItems,
  };
}

export function buildVipWhatsAppUrl(params: {
  whatsapp: string;
  fullName: string;
  targetLevel: VipTargetLevel;
  targetProvider: VipExamProvider;
}): string {
  const digits = (params.whatsapp || '').replace(/\D/g, '');
  const providerLabel =
    params.targetProvider === 'oesd'
      ? 'ÖSD'
      : params.targetProvider === 'goethe'
        ? 'Goethe'
        : 'telc';
  const greeting = `Hallo ${params.fullName}, hier ist Prof. Khalid von GoGermany! Vielen Dank für Ihre VIP-Anfrage zur Prüfungsvorbereitung (${params.targetLevel} · ${providerLabel}). Wann passt Ihnen ein kurzes persönliches Beratungsgespräch?`;
  const encoded = encodeURIComponent(greeting);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function sanitizeVipWritingSubmission(input: {
  uid: string;
  studentName: string;
  studentEmail: string;
  level: VipLibraryLevel;
  provider: VipExamProvider;
  topicId: VipTopicId;
  topicTitle: string;
  taskTitle: string;
  draftText: string;
  wordCount: number;
  autoScore: number;
}) {
  return {
    uid: input.uid.trim().slice(0, 128),
    studentName: input.studentName.trim().slice(0, 120) || 'VIP Teilnehmer',
    studentEmail: input.studentEmail.trim().toLowerCase().slice(0, 254),
    level: input.level,
    provider: input.provider,
    topicId: input.topicId,
    topicTitle: input.topicTitle.trim().slice(0, 140),
    taskTitle: input.taskTitle.trim().slice(0, 160),
    draftText: input.draftText.trim().slice(0, VIP_MAX_FIELD_LENGTHS.draftText),
    wordCount: Math.max(0, Math.min(5000, Math.round(input.wordCount))),
    autoScore: Math.max(0, Math.min(100, Math.round(input.autoScore))),
  };
}

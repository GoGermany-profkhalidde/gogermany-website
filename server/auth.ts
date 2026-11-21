import crypto from 'node:crypto';
import type { ExamLevel } from '../src/types/exam.ts';
import type { AccountRole, AccountStatus } from '../src/types/account.ts';

const VALID_LEVELS: readonly ExamLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const VALID_STATUSES: readonly AccountStatus[] = ['active', 'paused'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: AccountRole;
  iat: number;
  exp: number;
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmail(raw: unknown): raw is string {
  return (
    typeof raw === 'string' &&
    raw.trim().length >= 5 &&
    raw.trim().length <= 160 &&
    EMAIL_REGEX.test(raw.trim())
  );
}

export function isValidPassword(raw: unknown): raw is string {
  return typeof raw === 'string' && raw.length >= 6 && raw.length <= 128;
}

export function isValidFullName(raw: unknown): raw is string {
  return typeof raw === 'string' && raw.trim().length >= 2 && raw.trim().length <= 80;
}

export function isValidLevel(raw: unknown): raw is ExamLevel {
  return typeof raw === 'string' && (VALID_LEVELS as readonly string[]).includes(raw);
}

export function isValidStatus(raw: unknown): raw is AccountStatus {
  return typeof raw === 'string' && (VALID_STATUSES as readonly string[]).includes(raw);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (typeof password !== 'string' || typeof storedHash !== 'string') {
    return false;
  }
  const parts = storedHash.split(':');
  if (parts.length !== 2) {
    return false;
  }
  const [salt, keyHex] = parts;
  if (!salt || !keyHex || keyHex.length !== 128) {
    return false;
  }
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const candidateBuf = crypto.scryptSync(password, salt, 64);
    if (keyBuf.length !== candidateBuf.length) {
      return false;
    }
    return crypto.timingSafeEqual(keyBuf, candidateBuf);
  } catch {
    return false;
  }
}

export function verifyEnvPasscode(candidate: string, configuredPasscode: string): boolean {
  if (
    typeof candidate !== 'string' ||
    typeof configuredPasscode !== 'string' ||
    configuredPasscode.length === 0
  ) {
    return false;
  }
  const hashA = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(configuredPasscode, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
}

function base64UrlDecode(input: string): string {
  const padded = input.replaceAll('-', '+').replaceAll('_', '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
}

export function signToken(
  payload: Omit<AuthTokenPayload, 'iat' | 'exp'>,
  secret: string,
  ttlSeconds = 60 * 60 * 12
): string {
  const now = Math.floor(Date.now() / 1000);
  const fullPayload: AuthTokenPayload = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds,
  };
  const headerPart = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadPart = base64UrlEncode(JSON.stringify(fullPayload));
  const data = `${headerPart}.${payloadPart}`;
  const sig = crypto
    .createHmac('sha256', secret)
    .update(data)
    .digest();
  return `${data}.${base64UrlEncode(sig)}`;
}

export function verifyToken(token: string, secret: string): AuthTokenPayload | null {
  if (typeof token !== 'string' || !secret) {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }
  const [headerPart, payloadPart, sigPart] = parts;
  if (!headerPart || !payloadPart || !sigPart) {
    return null;
  }
  const data = `${headerPart}.${payloadPart}`;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', secret).update(data).digest()
  );
  const a = Buffer.from(sigPart, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const decoded = JSON.parse(base64UrlDecode(payloadPart)) as Partial<AuthTokenPayload>;
    if (
      typeof decoded.sub !== 'string' ||
      typeof decoded.email !== 'string' ||
      (decoded.role !== 'student' && decoded.role !== 'admin') ||
      typeof decoded.exp !== 'number'
    ) {
      return null;
    }
    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      return null;
    }
    return decoded as AuthTokenPayload;
  } catch {
    return null;
  }
}

const VISITOR_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;

export function sanitizeVisitorId(raw: unknown): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (VISITOR_ID_REGEX.test(trimmed)) {
      return trimmed;
    }
  }
  return `vis_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;
}

export function sanitizePageLabel(raw: unknown): string {
  if (typeof raw !== 'string') {
    return 'Startseite';
  }
  const cleaned = raw.replace(/[\r\n\t<>]/g, ' ').trim().slice(0, 80);
  return cleaned || 'Startseite';
}

export function parseDeviceLabel(userAgent: unknown): string {
  if (typeof userAgent !== 'string' || !userAgent.trim()) {
    return 'Unbekanntes Gerät';
  }
  const ua = userAgent.toLowerCase();
  const isMobile = /iphone|ipad|ipod|android|mobile/.test(ua);
  const platform = isMobile ? 'Mobil' : 'Desktop';

  let browser = 'Browser';
  if (ua.includes('edg/')) {
    browser = 'Edge';
  } else if (ua.includes('firefox/')) {
    browser = 'Firefox';
  } else if (ua.includes('chrome/') && !ua.includes('edg/')) {
    browser = 'Chrome';
  } else if (ua.includes('safari/') && !ua.includes('chrome/')) {
    browser = 'Safari';
  } else if (ua.includes('curl') || ua.includes('node')) {
    browser = 'API-Client';
  }

  return `${platform} · ${browser}`;
}

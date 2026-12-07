import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from './firestoreQuotaGuard';

export const WELCOME_VIDEO_STORAGE_KEY = 'gogermany_welcome_video_url_v1';
export const WELCOME_VIDEO_EVENT = 'gogermany:welcome-video-updated';
export const WELCOME_VIDEO_MAX_URL_LENGTH = 600;

export type ParsedWelcomeVideoKind = 'youtube' | 'vimeo' | 'mp4' | 'link';

export interface ParsedWelcomeVideo {
  kind: ParsedWelcomeVideoKind;
  originalUrl: string;
  embedUrl: string;
  labelDe: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const VIMEO_ID_REGEX = /^\d{5,15}$/;
const DIRECT_VIDEO_EXT_REGEX = /\.(mp4|webm|ogg|m4v)(\?|#|$)/i;

/**
 * Pure URL validator & parser for the optional GoGermany welcome video link.
 * Enforces HTTPS-only URLs and maximum 600 chars matching firebase-blueprint.json.
 */
export function parseWelcomeVideoUrl(rawUrl: string | null | undefined): ParsedWelcomeVideo | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > WELCOME_VIDEO_MAX_URL_LENGTH) return null;
  if (!/^https:\/\/.+/i.test(trimmed)) return null;

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  if (url.protocol !== 'https:') return null;

  const host = url.hostname.toLowerCase().replace(/^www\./, '');

  // YouTube (youtube.com/watch?v=, youtu.be/, youtube.com/shorts/, youtube.com/embed/)
  if (
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'youtu.be' ||
    host === 'youtube-nocookie.com'
  ) {
    let videoId: string | null = null;
    if (host === 'youtu.be') {
      videoId = url.pathname.replace(/^\/+/, '').split('/')[0] ?? null;
    } else if (url.pathname === '/watch') {
      videoId = url.searchParams.get('v');
    } else if (
      url.pathname.startsWith('/shorts/') ||
      url.pathname.startsWith('/embed/') ||
      url.pathname.startsWith('/live/')
    ) {
      videoId = url.pathname.split('/')[2] ?? null;
    }

    if (videoId && YOUTUBE_ID_REGEX.test(videoId)) {
      return {
        kind: 'youtube',
        originalUrl: trimmed,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`,
        labelDe: 'YouTube-Video',
      };
    }
  }

  // Vimeo (vimeo.com/123456789)
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const segments = url.pathname.split('/').filter(Boolean);
    const candidate = segments[segments.length - 1] ?? '';
    if (VIMEO_ID_REGEX.test(candidate)) {
      return {
        kind: 'vimeo',
        originalUrl: trimmed,
        embedUrl: `https://player.vimeo.com/video/${candidate}?autoplay=1`,
        labelDe: 'Vimeo-Video',
      };
    }
  }

  // Direct MP4 / WebM / OGG video URL
  if (
    DIRECT_VIDEO_EXT_REGEX.test(url.pathname) ||
    DIRECT_VIDEO_EXT_REGEX.test(url.search)
  ) {
    return {
      kind: 'mp4',
      originalUrl: trimmed,
      embedUrl: trimmed,
      labelDe: 'MP4-Video',
    };
  }

  return {
    kind: 'link',
    originalUrl: trimmed,
    embedUrl: trimmed,
    labelDe: 'HTTPS-Videolink',
  };
}

/**
 * Validates admin input before saving: accepts empty string (to hide the button)
 * or a valid HTTPS URL <= 600 chars.
 */
export function validateWelcomeVideoInput(rawUrl: string): {
  valid: boolean;
  normalizedUrl: string;
  parsed: ParsedWelcomeVideo | null;
  errorDe?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, normalizedUrl: '', parsed: null };
  }
  if (trimmed.length > WELCOME_VIDEO_MAX_URL_LENGTH) {
    return {
      valid: false,
      normalizedUrl: trimmed,
      parsed: null,
      errorDe: `Der Video-Link darf maximal ${WELCOME_VIDEO_MAX_URL_LENGTH} Zeichen lang sein.`,
    };
  }
  const parsed = parseWelcomeVideoUrl(trimmed);
  if (!parsed) {
    return {
      valid: false,
      normalizedUrl: trimmed,
      parsed: null,
      errorDe: 'Bitte gib einen gültigen HTTPS-Link ein (z. B. YouTube-URL oder https://.../video.mp4).',
    };
  }
  return {
    valid: true,
    normalizedUrl: parsed.originalUrl,
    parsed,
  };
}

let sessionFetched = false;
let sessionCachedUrl: string | null = null;

export function loadCachedWelcomeVideoUrl(): string {
  if (sessionCachedUrl !== null) return sessionCachedUrl;
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    const stored = window.localStorage.getItem(WELCOME_VIDEO_STORAGE_KEY);
    if (!stored) return '';
    return parseWelcomeVideoUrl(stored)?.originalUrl ?? '';
  } catch {
    return '';
  }
}

function writeCachedWelcomeVideoUrl(videoUrl: string): void {
  sessionCachedUrl = videoUrl;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      if (videoUrl) {
        window.localStorage.setItem(WELCOME_VIDEO_STORAGE_KEY, videoUrl);
      } else {
        window.localStorage.removeItem(WELCOME_VIDEO_STORAGE_KEY);
      }
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(WELCOME_VIDEO_EVENT, { detail: { videoUrl } })
      );
    }
  } catch {
    // ignore storage failures
  }
}

/**
 * Reads `/site_settings/welcome_video` at most once per browser session,
 * with localStorage cache and silent Firestore quota fallback.
 */
export async function fetchWelcomeVideoUrl(forceRefresh = false): Promise<string> {
  if (sessionFetched && !forceRefresh && sessionCachedUrl !== null) {
    return sessionCachedUrl;
  }
  if (isFirestoreQuotaCircuitOpen()) {
    return loadCachedWelcomeVideoUrl();
  }
  try {
    const ref = doc(db, 'site_settings', 'welcome_video');
    const snap = await getDoc(ref);
    sessionFetched = true;
    const raw = snap.exists() ? snap.data()?.videoUrl : '';
    const safeUrl = typeof raw === 'string' ? (parseWelcomeVideoUrl(raw)?.originalUrl ?? '') : '';
    writeCachedWelcomeVideoUrl(safeUrl);
    return safeUrl;
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    sessionFetched = true;
    return loadCachedWelcomeVideoUrl();
  }
}

/**
 * Saves the welcome video URL to Firestore `/site_settings/welcome_video` (Admin only)
 * and updates local cache immediately.
 */
export async function saveWelcomeVideoUrl(rawUrl: string): Promise<{
  videoUrl: string;
  savedToCloud: boolean;
}> {
  const validation = validateWelcomeVideoInput(rawUrl);
  if (!validation.valid) {
    throw new Error(validation.errorDe || 'Ungültiger Video-Link.');
  }

  const videoUrl = validation.normalizedUrl;
  writeCachedWelcomeVideoUrl(videoUrl);
  sessionFetched = true;

  if (isFirestoreQuotaCircuitOpen()) {
    return { videoUrl, savedToCloud: false };
  }

  try {
    const ref = doc(db, 'site_settings', 'welcome_video');
    await setDoc(ref, {
      videoUrl,
      updatedAt: serverTimestamp(),
    });
    return { videoUrl, savedToCloud: true };
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
      return { videoUrl, savedToCloud: false };
    }
    throw err;
  }
}

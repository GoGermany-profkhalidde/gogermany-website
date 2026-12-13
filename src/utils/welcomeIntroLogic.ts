export const INTRO_REPLAY_EVENT = 'gogermany:replay-welcome-intro';

export const DEFAULT_INTRO_VIDEO_FILENAME = 'intro.mp4';
export const DEFAULT_INTRO_VIDEO_SRC = '/intro.mp4';
export const WHATSAPP_INTRO_VIDEO_FILENAME = 'WhatsApp Video 2026-12-12 at 23.18.38.mp4';

export const FALLBACK_INTRO_VIDEO_SOURCES: readonly string[] = [
  DEFAULT_INTRO_VIDEO_SRC,
  `/${encodeURIComponent(WHATSAPP_INTRO_VIDEO_FILENAME)}`,
  `/assets/aistudio/${encodeURIComponent(WHATSAPP_INTRO_VIDEO_FILENAME)}`,
  '/video_1.mp4',
];

export const INTRO_FALLBACK_TIMEOUT_MS = 12_000;
export const INTRO_MAX_TIMEOUT_MS = 120_000;
export const INTRO_FADEOUT_MS = 400;

const DIRECT_VIDEO_FILE_REGEX = /\.(mp4|webm|m4v|mov)(\?|#|$)/i;

/**
 * Returns the ordered list of safe video sources to try in the HTML5 <video> element:
 * 1) Optional Admin-configured HTTPS direct MP4/WebM/MOV URL
 * 2) /intro.mp4
 * 3) /WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4
 * 4) /assets/aistudio/WhatsApp%20Video%202026-12-12%20at%2023.18.38.mp4
 * 5) /video_1.mp4
 */
export function resolveIntroVideoSources(customUrl?: string | null): string[] {
  const sources: string[] = [];
  if (typeof customUrl === 'string') {
    const trimmed = customUrl.trim();
    if (
      /^https:\/\/.+/i.test(trimmed) &&
      DIRECT_VIDEO_FILE_REGEX.test(trimmed) &&
      trimmed.length <= 600
    ) {
      sources.push(trimmed);
    }
  }
  for (const candidate of FALLBACK_INTRO_VIDEO_SOURCES) {
    if (!sources.includes(candidate)) {
      sources.push(candidate);
    }
  }
  return sources;
}

/**
 * Resolves the primary safe video source for the intro player.
 */
export function resolveIntroVideoSrc(customUrl?: string | null): string {
  return resolveIntroVideoSources(customUrl)[0] ?? DEFAULT_INTRO_VIDEO_SRC;
}

/**
 * Computes the safety fallback auto-close timeout in milliseconds so the overlay
 * NEVER hangs if the video cannot load or stalls, while avoiding cutting off a
 * slightly longer valid video prematurely.
 */
export function computeIntroFallbackTimeoutMs(videoDurationSeconds?: number | null): number {
  if (
    typeof videoDurationSeconds !== 'number' ||
    !Number.isFinite(videoDurationSeconds) ||
    videoDurationSeconds <= 0
  ) {
    return INTRO_FALLBACK_TIMEOUT_MS;
  }
  const paddedMs = Math.ceil(videoDurationSeconds * 1000) + 2_000;
  return Math.min(INTRO_MAX_TIMEOUT_MS, Math.max(INTRO_FALLBACK_TIMEOUT_MS, paddedMs));
}

export function dispatchReplayWelcomeIntro(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(INTRO_REPLAY_EVENT));
}

// Optional IndexedDB storage for a local MP4 file chosen directly in the browser
const INTRO_IDB_NAME = 'gogermany_intro_video_db';
const INTRO_IDB_STORE = 'videos';
const INTRO_IDB_KEY = 'welcome_intro_mp4';

function openIntroVideoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(INTRO_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(INTRO_IDB_STORE)) {
        db.createObjectStore(INTRO_IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function saveLocalIntroVideoBlob(file: Blob): Promise<void> {
  const db = await openIntroVideoDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(INTRO_IDB_STORE, 'readwrite');
    tx.objectStore(INTRO_IDB_STORE).put(file, INTRO_IDB_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to store video'));
    };
  });
}

export async function loadLocalIntroVideoBlob(): Promise<Blob | null> {
  try {
    const db = await openIntroVideoDb();
    return await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(INTRO_IDB_STORE, 'readonly');
      const req = tx.objectStore(INTRO_IDB_STORE).get(INTRO_IDB_KEY);
      req.onsuccess = () => {
        db.close();
        resolve(req.result instanceof Blob ? req.result : null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

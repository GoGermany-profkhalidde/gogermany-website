import type { VideoSceneType } from '../types/videoStudio';

const DB_NAME = 'gogermany_video_scene_audio_v1';
const STORE_NAME = 'scene_audio';
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB per scene audio file

export type SceneAudioMap = Partial<Record<VideoSceneType, string>>;

function makeKey(lessonId: string, sceneType: VideoSceneType): string {
  return `${lessonId}::${sceneType}`;
}

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveSceneAudioLocal(
  lessonId: string,
  sceneType: VideoSceneType,
  dataUrl: string
): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(dataUrl, makeKey(lessonId, sceneType));
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function removeSceneAudioLocal(
  lessonId: string,
  sceneType: VideoSceneType
): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(makeKey(lessonId, sceneType));
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function saveLessonSceneAudioMap(
  lessonId: string,
  audioMap: SceneAudioMap
): Promise<void> {
  const sceneTypes: VideoSceneType[] = ['intro', 'grammar', 'examples', 'exam-tip', 'quiz'];
  for (const sceneType of sceneTypes) {
    const val = audioMap[sceneType];
    if (val && typeof val === 'string') {
      await saveSceneAudioLocal(lessonId, sceneType, val);
    } else {
      await removeSceneAudioLocal(lessonId, sceneType);
    }
  }
}

export async function deleteLessonSceneAudioMap(lessonId: string): Promise<void> {
  const sceneTypes: VideoSceneType[] = ['intro', 'grammar', 'examples', 'exam-tip', 'quiz'];
  for (const sceneType of sceneTypes) {
    await removeSceneAudioLocal(lessonId, sceneType);
  }
}

export async function loadLessonSceneAudioMap(lessonId: string): Promise<SceneAudioMap> {
  const db = await openAudioDb();
  if (!db) return {};
  const sceneTypes: VideoSceneType[] = ['intro', 'grammar', 'examples', 'exam-tip', 'quiz'];
  const result: SceneAudioMap = {};

  await Promise.all(
    sceneTypes.map(
      (sceneType) =>
        new Promise<void>((resolve) => {
          try {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).get(makeKey(lessonId, sceneType));
            req.onsuccess = () => {
              if (typeof req.result === 'string' && req.result.startsWith('data:audio/')) {
                result[sceneType] = req.result;
              }
              resolve();
            };
            req.onerror = () => resolve();
          } catch {
            resolve();
          }
        })
    )
  );

  return result;
}

/**
 * Validate and read an uploaded audio file (.mp3, .wav, .m4a, .ogg, .webm) into a data URL.
 */
export function readAudioFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const isAudioMime = file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg|webm)$/i.test(file.name);
    if (!isAudioMime) {
      reject(new Error('Bitte wähle eine gültige Audio-Datei (.mp3, .wav, .ogg oder .m4a).'));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error('Die Audio-Datei ist zu groß (maximal 8 MB pro Szene).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.startsWith('data:audio/')) {
        // Normalize generic octet-stream data URLs when browser misses MIME on .mp3/.wav
        const fallbackMime = file.name.toLowerCase().endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
        const base64Part = result.includes(',') ? result.split(',')[1] : '';
        if (!base64Part) {
          reject(new Error('Audio-Datei konnte nicht gelesen werden.'));
          return;
        }
        resolve(`data:${fallbackMime};base64,${base64Part}`);
        return;
      }
      resolve(result);
    };
    reader.onerror = () => reject(new Error('Fehler beim Lesen der Audio-Datei.'));
    reader.readAsDataURL(file);
  });
}

export function blobToAudioDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Aufnahme konnte nicht gespeichert werden.'));
      }
    };
    reader.onerror = () => reject(new Error('Aufnahme konnte nicht verarbeitet werden.'));
    reader.readAsDataURL(blob);
  });
}

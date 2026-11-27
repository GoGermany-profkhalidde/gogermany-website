const DB_NAME = 'gogermany_dictation_audio_v1';
const STORE_NAME = 'dictation_audio_clips';
const DB_VERSION = 1;

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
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

export async function saveDictationCustomAudio(
  dictationId: string,
  audioDataUrl?: string
): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      if (audioDataUrl) {
        store.put(audioDataUrl, dictationId);
      } else {
        store.delete(dictationId);
      }
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function loadDictationCustomAudio(dictationId: string): Promise<string | undefined> {
  const db = await openAudioDb();
  if (!db) return undefined;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(dictationId);
      req.onsuccess = () => {
        db.close();
        resolve(typeof req.result === 'string' ? req.result : undefined);
      };
      req.onerror = () => {
        db.close();
        resolve(undefined);
      };
    } catch {
      db.close();
      resolve(undefined);
    }
  });
}

export async function deleteDictationCustomAudio(dictationId: string): Promise<void> {
  return saveDictationCustomAudio(dictationId, undefined);
}

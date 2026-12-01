import { useEffect, useSyncExternalStore } from 'react';
import {
  buildTranslationCacheKey,
  shouldActivateSelectionTranslate,
  type SelectionTranslationResult,
  type TranslationTargetLang,
} from '../utils/selectionTranslateLogic';

const ENABLED_STORAGE_KEY = 'gogermany-selection-translate-enabled-v1';
const TARGET_LANG_STORAGE_KEY = 'gogermany-selection-translate-lang-v1';

interface SelectionTranslateStoreSnapshot {
  userEnabled: boolean;
  targetLang: TranslationTargetLang;
  examSimulationPaused: boolean;
  isEffectivelyActive: boolean;
}

const listeners = new Set<() => void>();
const examPauseLocks = new Set<string>();
const clientTranslationCache = new Map<string, SelectionTranslationResult>();

function readInitialEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(ENABLED_STORAGE_KEY);
    if (saved === '0' || saved === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

function readInitialTargetLang(): TranslationTargetLang {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = window.localStorage.getItem(TARGET_LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
    return 'ar';
  } catch {
    return 'ar';
  }
}

const initialEnabled = readInitialEnabled();

let snapshot: SelectionTranslateStoreSnapshot = {
  userEnabled: initialEnabled,
  targetLang: readInitialTargetLang(),
  examSimulationPaused: false,
  isEffectivelyActive: shouldActivateSelectionTranslate({
    userEnabled: initialEnabled,
    examSimulationPaused: false,
  }),
};

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function recomputeSnapshot(patch: Partial<Pick<SelectionTranslateStoreSnapshot, 'userEnabled' | 'targetLang'>> = {}): void {
  const userEnabled = patch.userEnabled ?? snapshot.userEnabled;
  const targetLang = patch.targetLang ?? snapshot.targetLang;
  const examSimulationPaused = examPauseLocks.size > 0;
  snapshot = {
    userEnabled,
    targetLang,
    examSimulationPaused,
    isEffectivelyActive: shouldActivateSelectionTranslate({
      userEnabled,
      examSimulationPaused,
    }),
  };
  emitChange();
}

export function setSelectionTranslateEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(ENABLED_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    // ignore storage errors
  }
  recomputeSnapshot({ userEnabled: enabled });
}

export function toggleSelectionTranslateEnabled(): void {
  setSelectionTranslateEnabled(!snapshot.userEnabled);
}

export function setSelectionTranslateTargetLang(lang: TranslationTargetLang): void {
  try {
    window.localStorage.setItem(TARGET_LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
  recomputeSnapshot({ targetLang: lang });
}

export function acquireExamSimulationPauseLock(lockId: string): void {
  if (!examPauseLocks.has(lockId)) {
    examPauseLocks.add(lockId);
    recomputeSnapshot();
  }
}

export function releaseExamSimulationPauseLock(lockId: string): void {
  if (examPauseLocks.delete(lockId)) {
    recomputeSnapshot();
  }
}

export function getCachedSelectionTranslation(
  text: string,
  targetLang: TranslationTargetLang
): SelectionTranslationResult | undefined {
  return clientTranslationCache.get(buildTranslationCacheKey(text, targetLang));
}

export function cacheSelectionTranslation(result: SelectionTranslationResult): void {
  if (clientTranslationCache.size > 250) {
    const oldest = clientTranslationCache.keys().next().value;
    if (oldest) clientTranslationCache.delete(oldest);
  }
  clientTranslationCache.set(
    buildTranslationCacheKey(result.sourceText, result.targetLang),
    result
  );
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): SelectionTranslateStoreSnapshot {
  return snapshot;
}

export function useSelectionTranslate() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    ...state,
    setEnabled: setSelectionTranslateEnabled,
    toggleEnabled: toggleSelectionTranslateEnabled,
    setTargetLang: setSelectionTranslateTargetLang,
  };
}

/**
 * Automatically pauses instant text-selection translation while a real exam simulation is active
 * (e.g., telc "Echte Prüfungssimulation") and restores it upon submission or leaving the exam.
 */
export function usePauseSelectionTranslateInExam(
  isRealExamActive: boolean,
  lockId: string
): void {
  useEffect(() => {
    if (isRealExamActive) {
      acquireExamSimulationPauseLock(lockId);
    } else {
      releaseExamSimulationPauseLock(lockId);
    }
    return () => {
      releaseExamSimulationPauseLock(lockId);
    };
  }, [isRealExamActive, lockId]);
}

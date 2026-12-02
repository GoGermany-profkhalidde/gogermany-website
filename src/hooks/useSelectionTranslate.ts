import { useEffect, useSyncExternalStore } from 'react';
import {
  buildTranslationCacheKey,
  shouldActivateSelectionTranslate,
  type SelectionTranslationResult,
  type TranslationTargetLang,
} from '../utils/selectionTranslateLogic';

const STORAGE_LANG_KEY = 'gogermany_selection_translate_lang_v2';

interface SelectionTranslateStoreSnapshot {
  targetLang: TranslationTargetLang;
  examSimulationPaused: boolean;
  isEffectivelyActive: boolean;
}

const listeners = new Set<() => void>();
const activeExamLocks = new Set<string>();
const clientTranslationCache = new Map<string, SelectionTranslationResult>();

function readInitialTargetLang(): TranslationTargetLang {
  if (typeof window === 'undefined') return 'ar';
  try {
    const raw = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (raw === 'ar' || raw === 'fr') return raw;
  } catch {
    // ignore storage restrictions
  }
  return 'ar';
}

let snapshot: SelectionTranslateStoreSnapshot = {
  targetLang: readInitialTargetLang(),
  examSimulationPaused: false,
  isEffectivelyActive: shouldActivateSelectionTranslate({
    examSimulationPaused: false,
  }),
};

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function recomputeSnapshot(
  patch: Partial<Pick<SelectionTranslateStoreSnapshot, 'targetLang'>> = {}
): void {
  const targetLang = patch.targetLang ?? snapshot.targetLang;
  const examSimulationPaused = activeExamLocks.size > 0;
  snapshot = {
    targetLang,
    examSimulationPaused,
    isEffectivelyActive: shouldActivateSelectionTranslate({
      examSimulationPaused,
    }),
  };
  notifyListeners();
}

export function setSelectionTranslateTargetLang(lang: TranslationTargetLang): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }
  recomputeSnapshot({ targetLang: lang });
}

export function acquireExamSimulationTranslatePause(lockId: string): void {
  if (!activeExamLocks.has(lockId)) {
    activeExamLocks.add(lockId);
    recomputeSnapshot();
  }
}

export function releaseExamSimulationTranslatePause(lockId: string): void {
  if (activeExamLocks.delete(lockId)) {
    recomputeSnapshot();
  }
}

export function getCachedSelectionTranslation(
  text: string,
  targetLang: TranslationTargetLang
): SelectionTranslationResult | null {
  return clientTranslationCache.get(buildTranslationCacheKey(text, targetLang)) ?? null;
}

export function cacheSelectionTranslation(result: SelectionTranslationResult): void {
  if (clientTranslationCache.size >= 200) {
    const oldestKey = clientTranslationCache.keys().next().value;
    if (oldestKey) {
      clientTranslationCache.delete(oldestKey);
    }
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
    setTargetLang: setSelectionTranslateTargetLang,
  };
}

/**
 * Automatically pauses the floating Markieren & Verstehen popover while a
 * real timed exam simulation is active, and restores it cleanly on exit/submission.
 */
export function usePauseSelectionTranslateInExam(
  shouldPause: boolean,
  lockId: string
): void {
  useEffect(() => {
    if (!shouldPause) {
      releaseExamSimulationTranslatePause(lockId);
      return;
    }
    acquireExamSimulationTranslatePause(lockId);
    return () => {
      releaseExamSimulationTranslatePause(lockId);
    };
  }, [shouldPause, lockId]);
}

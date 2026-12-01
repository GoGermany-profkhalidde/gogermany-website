import { useSyncExternalStore } from 'react';
import {
  detectInstallPlatform,
  getDefaultInstallGuideTab,
  isStandaloneDisplayMode,
  resolveInstallClickAction,
  shouldShowFloatingInstallBar,
  shouldShowInstallEntryPoints,
  type InstallGuideTab,
  type InstallPlatform,
} from '../utils/pwaInstallLogic';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms?: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform?: string }>;
  prompt(): Promise<void>;
}

interface PwaInstallStoreSnapshot {
  isStandalone: boolean;
  isInstalled: boolean;
  hasNativePrompt: boolean;
  platform: InstallPlatform;
  guideModalOpen: boolean;
  guideTab: InstallGuideTab;
  barDismissed: boolean;
}

const BAR_DISMISSED_SESSION_KEY = 'gogermany-pwa-bar-dismissed-v1';

let initialized = false;
let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function readInitialPlatform(): InstallPlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  return detectInstallPlatform(navigator.userAgent, navigator.maxTouchPoints ?? 0);
}

function readIsStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  const cap = (window as Window & { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  const mediaMatches =
    typeof window.matchMedia === 'function' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches);

  return isStandaloneDisplayMode({
    displayModeStandalone: mediaMatches,
    navigatorStandalone: nav.standalone === true,
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    isCapacitorNative: typeof cap?.isNativePlatform === 'function' ? cap.isNativePlatform() : false,
  });
}

function readBarDismissed(): boolean {
  if (typeof sessionStorage === 'undefined') return false;
  try {
    return sessionStorage.getItem(BAR_DISMISSED_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

const initialPlatform = readInitialPlatform();

let snapshot: PwaInstallStoreSnapshot = {
  isStandalone: readIsStandalone(),
  isInstalled: false,
  hasNativePrompt: false,
  platform: initialPlatform,
  guideModalOpen: false,
  guideTab: getDefaultInstallGuideTab(initialPlatform),
  barDismissed: readBarDismissed(),
};

function emitChange() {
  listeners.forEach((listener) => listener());
}

function updateSnapshot(patch: Partial<PwaInstallStoreSnapshot>) {
  snapshot = { ...snapshot, ...patch };
  emitChange();
}

export function initPwaInstallCapture(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  // Refresh standalone check in case init ran after DOM/matchMedia became ready
  const standaloneNow = readIsStandalone();
  if (standaloneNow !== snapshot.isStandalone) {
    snapshot = { ...snapshot, isStandalone: standaloneNow };
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    updateSnapshot({ hasNativePrompt: true });
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    updateSnapshot({
      isInstalled: true,
      hasNativePrompt: false,
      guideModalOpen: false,
    });
  });

  if (typeof window.matchMedia === 'function') {
    const standaloneMedia = window.matchMedia('(display-mode: standalone)');
    const syncStandalone = () => {
      updateSnapshot({ isStandalone: readIsStandalone() });
    };
    if (typeof standaloneMedia.addEventListener === 'function') {
      standaloneMedia.addEventListener('change', syncStandalone);
    } else if (typeof standaloneMedia.addListener === 'function') {
      standaloneMedia.addListener(syncStandalone);
    }
  }
}

export async function triggerPwaInstall(): Promise<'prompted' | 'guide_opened'> {
  initPwaInstallCapture();

  const resolution = resolveInstallClickAction({
    hasDeferredPrompt: Boolean(deferredPrompt),
    platform: snapshot.platform,
  });

  if (resolution.action === 'native_prompt' && deferredPrompt) {
    const promptEvent = deferredPrompt;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      deferredPrompt = null;
      if (choice?.outcome === 'accepted') {
        updateSnapshot({
          isInstalled: true,
          hasNativePrompt: false,
          guideModalOpen: false,
        });
      } else {
        updateSnapshot({ hasNativePrompt: false });
      }
      return 'prompted';
    } catch {
      deferredPrompt = null;
      updateSnapshot({
        hasNativePrompt: false,
        guideTab: getDefaultInstallGuideTab(snapshot.platform),
        guideModalOpen: true,
      });
      return 'guide_opened';
    }
  }

  updateSnapshot({
    guideTab: resolution.action === 'guide_modal' ? resolution.defaultTab : getDefaultInstallGuideTab(snapshot.platform),
    guideModalOpen: true,
  });
  return 'guide_opened';
}

export function openPwaGuideModal(tab?: InstallGuideTab): void {
  initPwaInstallCapture();
  updateSnapshot({
    guideTab: tab ?? getDefaultInstallGuideTab(snapshot.platform),
    guideModalOpen: true,
  });
}

export function closePwaGuideModal(): void {
  updateSnapshot({ guideModalOpen: false });
}

export function setPwaGuideTab(tab: InstallGuideTab): void {
  updateSnapshot({ guideTab: tab });
}

export function dismissPwaFloatingBar(): void {
  try {
    sessionStorage.setItem(BAR_DISMISSED_SESSION_KEY, '1');
  } catch {
    // ignore storage restrictions
  }
  updateSnapshot({ barDismissed: true });
}

function subscribe(listener: () => void): () => void {
  initPwaInstallCapture();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): PwaInstallStoreSnapshot {
  return snapshot;
}

export function usePwaInstall() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const canShowInstallUi = shouldShowInstallEntryPoints({
    isStandalone: state.isStandalone,
    isInstalled: state.isInstalled,
  });

  const showFloatingBar = shouldShowFloatingInstallBar({
    isStandalone: state.isStandalone,
    isInstalled: state.isInstalled,
    barDismissed: state.barDismissed,
  });

  return {
    ...state,
    canShowInstallUi,
    showFloatingBar,
    triggerInstall: triggerPwaInstall,
    openGuideModal: openPwaGuideModal,
    closeGuideModal: closePwaGuideModal,
    setGuideTab: setPwaGuideTab,
    dismissFloatingBar: dismissPwaFloatingBar,
  };
}

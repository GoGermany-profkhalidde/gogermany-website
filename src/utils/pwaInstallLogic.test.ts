import assert from 'node:assert/strict';
import test from 'node:test';
import {
  INSTALL_GUIDE_COPY,
  detectInstallPlatform,
  getDefaultInstallGuideTab,
  isStandaloneDisplayMode,
  resolveInstallClickAction,
  shouldShowFloatingInstallBar,
  shouldShowInstallEntryPoints,
} from './pwaInstallLogic.ts';

test('detectInstallPlatform identifies iOS, iPadOS desktop UA, Android, and desktop accurately', () => {
  assert.equal(
    detectInstallPlatform(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
      5
    ),
    'ios'
  );
  assert.equal(
    detectInstallPlatform(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
      5
    ),
    'ios'
  );
  assert.equal(
    detectInstallPlatform(
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
      5
    ),
    'android'
  );
  assert.equal(
    detectInstallPlatform(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      0
    ),
    'desktop'
  );
});

test('isStandaloneDisplayMode detects standalone media query, iOS standalone, Android TWA, and Capacitor native', () => {
  assert.equal(
    isStandaloneDisplayMode({ displayModeStandalone: false, navigatorStandalone: false }),
    false
  );
  assert.equal(isStandaloneDisplayMode({ displayModeStandalone: true }), true);
  assert.equal(
    isStandaloneDisplayMode({ displayModeStandalone: false, navigatorStandalone: true }),
    true
  );
  assert.equal(
    isStandaloneDisplayMode({
      displayModeStandalone: false,
      referrer: 'android-app://eu.gogermany.app',
    }),
    true
  );
  assert.equal(
    isStandaloneDisplayMode({ displayModeStandalone: false, isCapacitorNative: true }),
    true
  );
});

test('install buttons and floating bar stay visible in browser mode even without beforeinstallprompt, and hide in standalone/installed mode', () => {
  assert.equal(shouldShowInstallEntryPoints({ isStandalone: false, isInstalled: false }), true);
  assert.equal(
    shouldShowFloatingInstallBar({ isStandalone: false, isInstalled: false, barDismissed: false }),
    true
  );
  assert.equal(
    shouldShowFloatingInstallBar({ isStandalone: false, isInstalled: false, barDismissed: true }),
    false
  );
  // Header/Footer buttons remain visible even if user closes the floating bottom bar
  assert.equal(
    shouldShowInstallEntryPoints({ isStandalone: false, isInstalled: false, barDismissed: true }),
    true
  );
  // In standalone mode or after appinstalled, ALL install UI hides automatically
  assert.equal(shouldShowInstallEntryPoints({ isStandalone: true, isInstalled: false }), false);
  assert.equal(
    shouldShowFloatingInstallBar({ isStandalone: true, isInstalled: false, barDismissed: false }),
    false
  );
  assert.equal(shouldShowInstallEntryPoints({ isStandalone: false, isInstalled: true }), false);
  assert.equal(
    shouldShowFloatingInstallBar({ isStandalone: false, isInstalled: true, barDismissed: false }),
    false
  );
});

test('resolveInstallClickAction triggers native prompt when ready, otherwise opens bilingual guide on matching OS tab', () => {
  assert.deepEqual(
    resolveInstallClickAction({ hasDeferredPrompt: true, platform: 'android' }),
    { action: 'native_prompt' }
  );
  assert.deepEqual(
    resolveInstallClickAction({ hasDeferredPrompt: false, platform: 'android' }),
    { action: 'guide_modal', defaultTab: 'android' }
  );
  assert.deepEqual(
    resolveInstallClickAction({ hasDeferredPrompt: false, platform: 'ios' }),
    { action: 'guide_modal', defaultTab: 'ios' }
  );
  assert.equal(getDefaultInstallGuideTab('desktop'), 'android');
});

test('INSTALL_GUIDE_COPY provides exact bilingual 2-step guides for Android Chrome and iPhone Safari', () => {
  assert.equal(INSTALL_GUIDE_COPY.android.steps.length, 2);
  assert.equal(INSTALL_GUIDE_COPY.ios.steps.length, 2);
  assert.match(INSTALL_GUIDE_COPY.android.summaryDe, /3 Punkte \(⋮\)/);
  assert.match(INSTALL_GUIDE_COPY.android.summaryDe, /App installieren/);
  assert.match(INSTALL_GUIDE_COPY.ios.summaryDe, /Teilen-Symbol \[↑\]/);
  assert.match(INSTALL_GUIDE_COPY.ios.summaryDe, /Zum Home-Bildschirm/);
  assert.ok(INSTALL_GUIDE_COPY.android.summaryAr.length > 10);
  assert.ok(INSTALL_GUIDE_COPY.ios.summaryAr.length > 10);
});

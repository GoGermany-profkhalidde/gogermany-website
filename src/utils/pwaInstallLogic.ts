export type InstallPlatform = 'ios' | 'android' | 'desktop';
export type InstallGuideTab = 'android' | 'ios';

export interface StandaloneCheckInput {
  displayModeStandalone: boolean;
  navigatorStandalone?: boolean;
  referrer?: string;
  isCapacitorNative?: boolean;
}

export interface InstallUiState {
  isStandalone: boolean;
  isInstalled: boolean;
  barDismissed?: boolean;
}

export type InstallClickResolution =
  | { action: 'native_prompt' }
  | { action: 'guide_modal'; defaultTab: InstallGuideTab };

export interface InstallGuideStep {
  stepNumber: 1 | 2;
  iconKind: 'more-vertical' | 'share-ios' | 'add-to-home';
  titleDe: string;
  detailDe: string;
  titleAr: string;
  detailAr: string;
}

export interface InstallGuidePlatformCopy {
  tabLabelDe: string;
  tabLabelAr: string;
  summaryDe: string;
  summaryAr: string;
  steps: [InstallGuideStep, InstallGuideStep];
}

export const INSTALL_GUIDE_COPY: Record<InstallGuideTab, InstallGuidePlatformCopy> = {
  android: {
    tabLabelDe: 'Android (Chrome)',
    tabLabelAr: 'أندرويد (Chrome)',
    summaryDe:
      "1. Oben rechts auf die 3 Punkte (⋮) tippen → 2. 'App installieren' oder 'Zum Startbildschirm hinzufügen' wählen.",
    summaryAr:
      '1. اضغط في الأعلى على النقاط الثلاث (⋮) ← 2. اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».',
    steps: [
      {
        stepNumber: 1,
        iconKind: 'more-vertical',
        titleDe: 'Oben rechts auf die 3 Punkte (⋮) tippen',
        detailDe: 'Öffne im Chrome-Browser das Menü über das Drei-Punkte-Symbol (⋮) ganz oben rechts.',
        titleAr: 'اضغط في الأعلى على النقاط الثلاث (⋮)',
        detailAr: 'افتح قائمة متصفح Chrome عبر الضغط على رمز النقاط الثلاث (⋮) في أعلى الشاشة.',
      },
      {
        stepNumber: 2,
        iconKind: 'add-to-home',
        titleDe: "'App installieren' oder 'Zum Startbildschirm hinzufügen' wählen",
        detailDe:
          'Tippe auf „App installieren“ (oder „Zum Startbildschirm hinzufügen“) und bestätige mit „Installieren“.',
        titleAr: 'اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية»',
        detailAr:
          'اضغط على «App installieren» أو «تثبيت التطبيق» ثم أكّد التثبيت ليظهر رمز GoGermany على شاشتك.',
      },
    ],
  },
  ios: {
    tabLabelDe: 'iPhone (Safari)',
    tabLabelAr: 'آيفون (Safari)',
    summaryDe:
      "1. Unten auf das Teilen-Symbol [↑] tippen → 2. 'Zum Home-Bildschirm' auswählen.",
    summaryAr:
      '1. اضغط في الأسفل على أيقونة المشاركة [↑] ← 2. اختر «إضافة إلى الشاشة الرئيسية».',
    steps: [
      {
        stepNumber: 1,
        iconKind: 'share-ios',
        titleDe: 'Unten auf das Teilen-Symbol [↑] tippen',
        detailDe:
          'Tippe in der unteren Safari-Leiste auf das Quadrat mit dem Pfeil nach oben [↑].',
        titleAr: 'اضغط في الأسفل على أيقونة المشاركة [↑]',
        detailAr:
          'اضغط في شريط متصفح Safari السفلي على رمز المربع الذي يخرج منه سهم للأعلى [↑].',
      },
      {
        stepNumber: 2,
        iconKind: 'add-to-home',
        titleDe: "'Zum Home-Bildschirm' auswählen",
        detailDe:
          'Scrolle im Menü leicht nach unten, tippe auf „Zum Home-Bildschirm“ und oben rechts auf „Hinzufügen“.',
        titleAr: 'اختر «إضافة إلى الشاشة الرئيسية»',
        detailAr:
          'مرّر القائمة قليلاً للأسفل ثم اختر «إضافة إلى الشاشة الرئيسية» (Zum Home-Bildschirm) واضغط «إضافة».',
      },
    ],
  },
};

export function detectInstallPlatform(
  userAgent: string,
  maxTouchPoints = 0
): InstallPlatform {
  const ua = (userAgent || '').toLowerCase();
  const isClassicIos = /iphone|ipad|ipod/.test(ua);
  const isIpadOsDesktopUa = /macintosh/.test(ua) && maxTouchPoints > 1;
  if (isClassicIos || isIpadOsDesktopUa) {
    return 'ios';
  }
  if (/android/.test(ua)) {
    return 'android';
  }
  return 'desktop';
}

export function getDefaultInstallGuideTab(platform: InstallPlatform): InstallGuideTab {
  return platform === 'ios' ? 'ios' : 'android';
}

export function isStandaloneDisplayMode(input: StandaloneCheckInput): boolean {
  if (input.displayModeStandalone) return true;
  if (input.navigatorStandalone === true) return true;
  if ((input.referrer || '').toLowerCase().startsWith('android-app://')) return true;
  if (input.isCapacitorNative === true) return true;
  return false;
}

export function shouldShowInstallEntryPoints(state: InstallUiState): boolean {
  return !state.isStandalone && !state.isInstalled;
}

export function shouldShowFloatingInstallBar(state: InstallUiState): boolean {
  return !state.isStandalone && !state.isInstalled && !state.barDismissed;
}

export function resolveInstallClickAction(params: {
  hasDeferredPrompt: boolean;
  platform: InstallPlatform;
}): InstallClickResolution {
  if (params.hasDeferredPrompt) {
    return { action: 'native_prompt' };
  }
  return {
    action: 'guide_modal',
    defaultTab: getDefaultInstallGuideTab(params.platform),
  };
}

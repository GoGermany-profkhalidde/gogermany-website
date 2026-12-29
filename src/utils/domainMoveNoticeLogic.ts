export const DOMAIN_MOVE_BANNER_STORAGE_KEY = 'gogermany_domain_move_banner_dismissed_v1';
export const DOMAIN_MOVE_BANNER_EVENT = 'gogermany:domain-move-banner-dismissed';

export const DOMAIN_MOVE_NOTICE_COPY = {
  dePrefix: '📢 Wichtiger Hinweis: GoGermany ist jetzt unter unserer neuen Adresse ',
  domain: 'gogermany.club',
  deSuffix: ' erreichbar! Bitte speichere dir den neuen Link.',
  arPrefix: 'تنبيه مهم: موقع GoGermany أصبح الآن على الرابط الجديد ',
  arSuffix: '! يرجى حفظ الرابط الجديد.',
  fullDe:
    '📢 Wichtiger Hinweis: GoGermany ist jetzt unter unserer neuen Adresse gogermany.club erreichbar! Bitte speichere dir den neuen Link.',
  fullAr:
    'تنبيه مهم: موقع GoGermany أصبح الآن على الرابط الجديد gogermany.club! يرجى حفظ الرابط الجديد.',
} as const;

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function resolveStorage(storage?: StorageLike | null): StorageLike | null {
  if (storage !== undefined) {
    return storage;
  }
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function isDomainMoveBannerDismissed(storage?: StorageLike | null): boolean {
  const target = resolveStorage(storage);
  if (!target) return false;
  try {
    return target.getItem(DOMAIN_MOVE_BANNER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function persistDomainMoveBannerDismissed(storage?: StorageLike | null): boolean {
  const target = resolveStorage(storage);
  if (!target) return false;
  try {
    target.setItem(DOMAIN_MOVE_BANNER_STORAGE_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

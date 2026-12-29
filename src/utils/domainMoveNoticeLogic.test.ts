import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DOMAIN_MOVE_BANNER_STORAGE_KEY,
  DOMAIN_MOVE_NOTICE_COPY,
  isDomainMoveBannerDismissed,
  persistDomainMoveBannerDismissed,
} from './domainMoveNoticeLogic.ts';

function createMockStorage() {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
    removeItem(key: string) {
      map.delete(key);
    },
  };
}

test('domain move notice banner is visible by default and stays hidden after dismissal in localStorage', () => {
  const storage = createMockStorage();
  assert.equal(isDomainMoveBannerDismissed(storage), false);

  const saved = persistDomainMoveBannerDismissed(storage);
  assert.equal(saved, true);
  assert.equal(storage.getItem(DOMAIN_MOVE_BANNER_STORAGE_KEY), '1');
  assert.equal(isDomainMoveBannerDismissed(storage), true);
});

test('domain move notice banner gracefully handles unavailable storage', () => {
  assert.equal(isDomainMoveBannerDismissed(null), false);
  assert.equal(persistDomainMoveBannerDismissed(null), false);
});

test('domain move notice copy matches exact German and Arabic announcement text', () => {
  assert.equal(
    `${DOMAIN_MOVE_NOTICE_COPY.dePrefix}${DOMAIN_MOVE_NOTICE_COPY.domain}${DOMAIN_MOVE_NOTICE_COPY.deSuffix}`,
    DOMAIN_MOVE_NOTICE_COPY.fullDe
  );
  assert.equal(
    `${DOMAIN_MOVE_NOTICE_COPY.arPrefix}${DOMAIN_MOVE_NOTICE_COPY.domain}${DOMAIN_MOVE_NOTICE_COPY.arSuffix}`,
    DOMAIN_MOVE_NOTICE_COPY.fullAr
  );
  assert.equal(
    DOMAIN_MOVE_NOTICE_COPY.fullDe,
    '📢 Wichtiger Hinweis: GoGermany ist jetzt unter unserer neuen Adresse gogermany.club erreichbar! Bitte speichere dir den neuen Link.'
  );
  assert.equal(
    DOMAIN_MOVE_NOTICE_COPY.fullAr,
    'تنبيه مهم: موقع GoGermany أصبح الآن على الرابط الجديد gogermany.club! يرجى حفظ الرابط الجديد.'
  );
});

import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import {
  FirestoreQuotaFallbackError,
  LIVE_MONITORING_PAUSED_MESSAGE,
  buildLocalFallbackSession,
  clearCachedUserSession,
  hasFetchedUserProfileThisSession,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  loadCachedUserSession,
  markFirestoreQuotaExhausted,
  markUserProfileFetchedThisSession,
  resetFirestoreQuotaCircuit,
  saveCachedUserSession,
} from './firestoreQuotaGuard';

class MemoryStorage implements Storage {
  private store = new Map<string, string>();
  get length(): number {
    return this.store.size;
  }
  clear(): void {
    this.store.clear();
  }
  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) as string) : null;
  }
  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

function installMockWindowStorage() {
  const localStorage = new MemoryStorage();
  const sessionStorage = new MemoryStorage();
  const g = globalThis as unknown as {
    window?: unknown;
    localStorage?: Storage;
    sessionStorage?: Storage;
  };
  g.localStorage = localStorage;
  g.sessionStorage = sessionStorage;
  g.window = { localStorage, sessionStorage };
  return { localStorage, sessionStorage };
}

describe('firestoreQuotaGuard', () => {
  beforeEach(() => {
    installMockWindowStorage();
    resetFirestoreQuotaCircuit();
  });

  it('detects Firestore quota / resource-exhausted errors including JSON-wrapped errors', () => {
    assert.equal(isFirestoreQuotaError({ code: 'resource-exhausted', message: 'Quota exceeded' }), true);
    assert.equal(
      isFirestoreQuotaError(
        new Error(
          JSON.stringify({
            error:
              "Quota limit exceeded. Cause - Quota exceeded for quota metric 'Free daily read units per project (free tier database)'",
            operationType: 'get',
            path: 'users/abc123',
          })
        )
      ),
      true
    );
    const fallbackErr = new FirestoreQuotaFallbackError();
    assert.equal(isFirestoreQuotaError(fallbackErr), true);
    assert.equal(fallbackErr.message, LIVE_MONITORING_PAUSED_MESSAGE);
    assert.equal(fallbackErr.message.includes('Firestore-Tageslimit'), false);
  });

  it('does NOT misclassify permission-denied or generic errors as quota errors', () => {
    assert.equal(
      isFirestoreQuotaError({ code: 'permission-denied', message: 'Missing or insufficient permissions.' }),
      false
    );
    assert.equal(isFirestoreQuotaError(new Error('Network timeout')), false);
    assert.equal(isFirestoreQuotaError(null), false);
  });

  it('trips and resets the session circuit breaker cleanly', () => {
    assert.equal(isFirestoreQuotaCircuitOpen(), false);
    markFirestoreQuotaExhausted();
    assert.equal(isFirestoreQuotaCircuitOpen(), true);
    resetFirestoreQuotaCircuit();
    assert.equal(isFirestoreQuotaCircuitOpen(), false);
  });

  it('tracks once-per-session user profile fetches per uid', () => {
    assert.equal(hasFetchedUserProfileThisSession('uid_1'), false);
    markUserProfileFetchedThisSession('uid_1');
    assert.equal(hasFetchedUserProfileThisSession('uid_1'), true);
    assert.equal(hasFetchedUserProfileThisSession('uid_2'), false);
  });

  it('caches and restores HydratedFirebaseSession in localStorage and preserves admin role on fallback', () => {
    const adminFallback = buildLocalFallbackSession({
      uid: 'aepjF4XoVid1iNQf5YyzRAXQm0O2',
      email: 'prof.khalid.de@gmail.com',
      displayName: 'Prof. Khalid',
    });
    assert.equal(adminFallback.user.role, 'admin');
    assert.equal(adminFallback.user.status, 'active');

    saveCachedUserSession(adminFallback);
    const loaded = loadCachedUserSession('aepjF4XoVid1iNQf5YyzRAXQm0O2');
    assert.ok(loaded);
    assert.equal(loaded.user.email, 'prof.khalid.de@gmail.com');
    assert.equal(loaded.user.role, 'admin');
    assert.equal(loadCachedUserSession('other_uid'), null);

    const studentFallback = buildLocalFallbackSession({
      uid: 'student_01',
      email: 'learner@example.com',
      displayName: 'Amina',
    });
    assert.equal(studentFallback.user.role, 'student');
    assert.equal(studentFallback.user.fullName, 'Amina');
    assert.equal(studentFallback.user.status, 'pending');
    assert.equal(studentFallback.user.isApproved, false);

    clearCachedUserSession();
    assert.equal(loadCachedUserSession('aepjF4XoVid1iNQf5YyzRAXQm0O2'), null);
  });
});

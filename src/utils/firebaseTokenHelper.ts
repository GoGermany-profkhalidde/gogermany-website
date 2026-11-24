import { auth } from '../firebase';

/**
 * Retrieves a fresh Firebase Auth ID token for the currently signed-in user.
 * Returns null if no user is signed in.
 */
export async function getFreshFirebaseIdToken(forceRefresh = false): Promise<string | null> {
  try {
    if (typeof auth.authStateReady === 'function') {
      await auth.authStateReady();
    }
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken(forceRefresh);
  } catch {
    return null;
  }
}

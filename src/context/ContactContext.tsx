import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { auth, db, googleProvider } from '../firebase';
import type { ContactSettings, ContactSyncSource } from '../types/contact';
import {
  DEFAULT_CONTACT_SETTINGS,
  clearLocalContactSettings,
  isAllowedContactAdminEmail,
  loadLocalContactSettings,
  sanitizeContactSettings,
  saveLocalContactSettings,
  validateContactSettings,
} from '../utils/contactConfig';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from '../utils/firestoreQuotaGuard';

const CONTACT_FETCHED_SESSION_KEY = 'gogermany_contact_fetched_v1';

interface ContactContextValue {
  contact: ContactSettings;
  syncSource: ContactSyncSource;
  adminModalOpen: boolean;
  openAdminModal: () => void;
  closeAdminModal: () => void;
  firebaseUser: FirebaseUser | null;
  isAuthorizedAdmin: boolean;
  signInAdminWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  signOutAdmin: () => Promise<void>;
  saveContactLocally: (next: ContactSettings) => { ok: boolean; error?: string };
  saveContactToCloud: (next: ContactSettings) => Promise<{ ok: boolean; error?: string }>;
  resetContactToDefaults: (alsoCloud?: boolean) => Promise<{ ok: boolean; error?: string }>;
}

const ContactContext = createContext<ContactContextValue | null>(null);

const CONTACT_DOC_REF = () => doc(db, 'site_settings', 'contact');

function mapAuthErrorToGerman(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Anmeldung abgebrochen.';
    case 'auth/popup-blocked':
      return 'Popup wurde blockiert. Weiterleitung wird versucht …';
    case 'auth/unauthorized-domain':
      return 'Diese Domain ist in Firebase Authentication noch nicht als autorisierte Domain freigegeben.';
    case 'auth/network-request-failed':
      return 'Netzwerkfehler bei der Anmeldung. Bitte überprüfe deine Internetverbindung.';
    default:
      return 'Google-Anmeldung derzeit nicht möglich. Du kannst Änderungen stattdessen lokal speichern.';
  }
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const initialLocal = useMemo(() => loadLocalContactSettings(), []);
  const [contact, setContact] = useState<ContactSettings>(initialLocal.settings);
  const [syncSource, setSyncSource] = useState<ContactSyncSource>(
    initialLocal.hasLocalOverride ? 'local' : 'default'
  );
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  // Watch Firebase Auth state so Prof. Khalid is automatically recognized if signed in
  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    });
    return () => unsub();
  }, []);

  // Load globally published contact settings from Firestore at most once per session
  useEffect(() => {
    if (isFirestoreQuotaCircuitOpen()) return;
    try {
      if (window.sessionStorage.getItem(CONTACT_FETCHED_SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // ignore
    }
    let active = true;
    const loadFromCloud = async () => {
      try {
        const snap = await getDoc(CONTACT_DOC_REF());
        try {
          window.sessionStorage.setItem(CONTACT_FETCHED_SESSION_KEY, '1');
        } catch {
          // ignore
        }
        if (!active || !snap.exists()) return;
        const data = snap.data() as Partial<ContactSettings>;
        const sanitized = sanitizeContactSettings(data);
        const validation = validateContactSettings(sanitized);
        if (validation.valid) {
          setContact(sanitized);
          setSyncSource('cloud');
          saveLocalContactSettings(sanitized);
        }
      } catch (err) {
        if (isFirestoreQuotaError(err)) {
          markFirestoreQuotaExhausted();
        }
        // Offline or Firestore unavailable: keep localStorage / default settings silently
      }
    };
    void loadFromCloud();
    return () => {
      active = false;
    };
  }, []);

  const isAuthorizedAdmin = Boolean(
    firebaseUser?.emailVerified && isAllowedContactAdminEmail(firebaseUser.email)
  );

  const openAdminModal = useCallback(() => setAdminModalOpen(true), []);
  const closeAdminModal = useCallback(() => setAdminModalOpen(false), []);

  const signInAdminWithGoogle = useCallback(async (): Promise<{
    ok: boolean;
    error?: string;
  }> => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!isAllowedContactAdminEmail(cred.user.email)) {
        await signOut(auth);
        return {
          ok: false,
          error:
            'Dieses Google-Konto ist nicht als GoGermany-Administrator freigegeben. Bitte melde dich mit prof.khalid.de@gmail.com an.',
        };
      }
      return { ok: true };
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-blocked') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return { ok: true };
        } catch (redirectErr) {
          return { ok: false, error: mapAuthErrorToGerman(redirectErr) };
        }
      }
      return { ok: false, error: mapAuthErrorToGerman(err) };
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
  }, []);

  const saveContactLocally = useCallback(
    (next: ContactSettings): { ok: boolean; error?: string } => {
      const sanitized = sanitizeContactSettings(next);
      const validation = validateContactSettings(sanitized);
      if (!validation.valid) {
        const firstError = Object.values(validation.errors)[0];
        return { ok: false, error: firstError || 'Bitte prüfe deine Eingaben.' };
      }
      const withTimestamp: ContactSettings = {
        ...sanitized,
        updatedAt: new Date().toISOString(),
      };
      saveLocalContactSettings(withTimestamp);
      setContact(withTimestamp);
      setSyncSource('local');
      return { ok: true };
    },
    []
  );

  const saveContactToCloud = useCallback(
    async (next: ContactSettings): Promise<{ ok: boolean; error?: string }> => {
      const sanitized = sanitizeContactSettings(next);
      const validation = validateContactSettings(sanitized);
      if (!validation.valid) {
        const firstError = Object.values(validation.errors)[0];
        return { ok: false, error: firstError || 'Bitte prüfe deine Eingaben.' };
      }
      if (!isAuthorizedAdmin) {
        return {
          ok: false,
          error:
            'Bitte melde dich zuerst mit deinem Administrator-Google-Konto (prof.khalid.de@gmail.com) an, um Änderungen online für alle Besucher zu speichern.',
        };
      }
      try {
        await setDoc(CONTACT_DOC_REF(), {
          name: sanitized.name,
          phone: sanitized.phone,
          email: sanitized.email,
          whatsapp: sanitized.whatsapp,
          telegram: sanitized.telegram,
          instagram: sanitized.instagram,
          updatedAt: serverTimestamp(),
        });
        const withTimestamp: ContactSettings = {
          ...sanitized,
          updatedAt: new Date().toISOString(),
        };
        saveLocalContactSettings(withTimestamp);
        setContact(withTimestamp);
        setSyncSource('cloud');
        return { ok: true };
      } catch {
        return {
          ok: false,
          error:
            'Online-Speicherung in Firestore fehlgeschlagen (Berechtigung oder Verbindung prüfen). Du kannst die Daten stattdessen lokal speichern.',
        };
      }
    },
    [isAuthorizedAdmin]
  );

  const resetContactToDefaults = useCallback(
    async (alsoCloud = false): Promise<{ ok: boolean; error?: string }> => {
      const defaults: ContactSettings = { ...DEFAULT_CONTACT_SETTINGS };
      clearLocalContactSettings();
      setContact(defaults);
      setSyncSource('default');

      if (alsoCloud && isAuthorizedAdmin) {
        try {
          await setDoc(CONTACT_DOC_REF(), {
            name: defaults.name,
            phone: defaults.phone,
            email: defaults.email,
            whatsapp: defaults.whatsapp,
            telegram: defaults.telegram,
            instagram: defaults.instagram,
            updatedAt: serverTimestamp(),
          });
          setSyncSource('cloud');
        } catch {
          return {
            ok: false,
            error:
              'Lokal auf Standarddaten zurückgesetzt, aber Online-Aktualisierung in Firestore ist fehlgeschlagen.',
          };
        }
      }
      return { ok: true };
    },
    [isAuthorizedAdmin]
  );

  const value = useMemo<ContactContextValue>(
    () => ({
      contact,
      syncSource,
      adminModalOpen,
      openAdminModal,
      closeAdminModal,
      firebaseUser,
      isAuthorizedAdmin,
      signInAdminWithGoogle,
      signOutAdmin,
      saveContactLocally,
      saveContactToCloud,
      resetContactToDefaults,
    }),
    [
      contact,
      syncSource,
      adminModalOpen,
      openAdminModal,
      closeAdminModal,
      firebaseUser,
      isAuthorizedAdmin,
      signInAdminWithGoogle,
      signOutAdmin,
      saveContactLocally,
      saveContactToCloud,
      resetContactToDefaults,
    ]
  );

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact(): ContactContextValue {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error('useContact must be used inside ContactProvider');
  }
  return ctx;
}

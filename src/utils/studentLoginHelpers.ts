import type { LanguageLevelCode } from '../types/account';

export const STUDENT_INTERNAL_EMAIL_DOMAIN = 'student.gogermany.club';

export const ALL_REGISTRATION_LEVELS: readonly LanguageLevelCode[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export interface TrilingualErrorMessage {
  de: string;
  ar: string;
  fr: string;
}

export type ResolvedLoginIdentifier =
  | {
      ok: true;
      authEmail: string;
      loginIdentifier: string;
      isSynthetic: boolean;
      isPhone: boolean;
      phone: string;
    }
  | {
      ok: false;
      error: TrilingualErrorMessage;
    };

export function isSyntheticStudentEmail(email?: string | null): boolean {
  const normalized = (email || '').trim().toLowerCase();
  return normalized.endsWith(`@${STUDENT_INTERNAL_EMAIL_DOMAIN}`);
}

/**
 * Checks whether a student login input looks like a phone/WhatsApp number
 * (contains 7–18 digits and only standard telephone characters).
 */
export function looksLikePhoneNumber(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || trimmed.includes('@')) return false;
  if (!/^[+\d\s().\-/]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 18;
}

export function normalizePhoneNumberForDisplay(input: string): string {
  return input.trim().replace(/\s+/g, ' ').slice(0, 40);
}

/**
 * Converts a Moroccan local mobile number (06.../07...), German mobile (01...),
 * or international number (+212... / 00212... / +49...) into a safe `https://wa.me/...` link.
 */
export function buildStudentWhatsAppHref(
  rawPhoneOrIdentifier?: string | null,
  studentName?: string,
  targetLevel?: string
): string | null {
  const raw = (rawPhoneOrIdentifier || '').trim();
  if (!raw || !looksLikePhoneNumber(raw)) return null;

  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  } else if (/^0[67]\d{8}$/.test(digits)) {
    // Standard Moroccan mobile format (06xxxxxxxx / 07xxxxxxxx) -> +212
    digits = `212${digits.slice(1)}`;
  } else if (/^01[567]\d{7,9}$/.test(digits)) {
    // Standard German mobile format (015x / 016x / 017x) -> +49
    digits = `49${digits.slice(1)}`;
  }

  if (digits.length < 8 || digits.length > 15 || !/^\d+$/.test(digits)) {
    return null;
  }

  const safeName = (studentName || 'Teilnehmer').trim().slice(0, 80);
  const levelHint = targetLevel ? ` (${targetLevel})` : '';
  const message = `Hallo ${safeName}, hier ist Prof. Khalid von GoGermany! Willkommen bei GoGermany${levelHint}. Dein Konto wird geprüft und freigeschaltet.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Resolves a user-entered username, WhatsApp/phone number, or real email address into
 * the email string passed to Firebase Auth (`createUserWithEmailAndPassword` / `signInWithEmailAndPassword`).
 *
 * - Real email (contains `@`): preserved verbatim (lowercased & trimmed), keeping admin login
 *   (`prof.khalid.de@gmail.com`) and existing accounts 100% compatible.
 * - Username or phone number (no `@`): converted invisibly to `<sanitized>@student.gogermany.club`.
 */
export function resolveLoginIdentifierToAuthEmail(rawInput: string): ResolvedLoginIdentifier {
  const trimmed = (rawInput || '').trim();

  if (!trimmed) {
    return {
      ok: false,
      error: {
        de: 'Bitte gib einen Benutzernamen, deine Telefon-/WhatsApp-Nummer oder eine E-Mail ein.',
        ar: 'يرجى إدخال اسم المستخدم أو رقم الهاتف/واتساب أو البريد الإلكتروني.',
        fr: 'Veuillez saisir un nom d’utilisateur, votre numéro WhatsApp/téléphone ou un e-mail.',
      },
    };
  }

  if (trimmed.includes('@')) {
    const normalizedEmail = trimmed.toLowerCase();
    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail)
    ) {
      return {
        ok: false,
        error: {
          de: 'Bitte gib eine gültige E-Mail-Adresse ein oder nutze einfach deinen Benutzernamen / deine Telefonnummer ohne „@“.',
          ar: 'يرجى إدخال بريد إلكتروني صحيح أو استخدام اسم المستخدم / رقم الهاتف بدون رمز @.',
          fr: 'Veuillez saisir une adresse e-mail valide ou utiliser simplement votre nom d’utilisateur / numéro sans « @ ».',
        },
      };
    }

    const synthetic = isSyntheticStudentEmail(normalizedEmail);
    const strippedLocal = synthetic
      ? normalizedEmail.slice(0, normalizedEmail.indexOf('@'))
      : normalizedEmail;

    return {
      ok: true,
      authEmail: normalizedEmail,
      loginIdentifier: strippedLocal.slice(0, 120),
      isSynthetic: synthetic,
      isPhone: synthetic && looksLikePhoneNumber(strippedLocal),
      phone: synthetic && looksLikePhoneNumber(strippedLocal) ? strippedLocal.slice(0, 40) : '',
    };
  }

  const isPhone = looksLikePhoneNumber(trimmed);
  const phone = isPhone ? normalizePhoneNumberForDisplay(trimmed) : '';

  // Build deterministic, Firebase-safe local part from username or phone number
  let localPart: string;
  if (isPhone) {
    localPart = trimmed.replace(/\D/g, '');
  } else {
    localPart = trimmed
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '')
      .replace(/[^a-z0-9._-]/g, '')
      .replace(/^[._-]+|[._-]+$/g, '')
      .replace(/\.{2,}/g, '.');
  }

  if (localPart.length < 3) {
    return {
      ok: false,
      error: {
        de: 'Benutzername oder Telefonnummer muss mindestens 3 Buchstaben oder Ziffern enthalten (z. B. khadija22 oder 0612345678).',
        ar: 'يجب أن يحتوي اسم المستخدم أو رقم الهاتف على 3 أحرف أو أرقام على الأقل (مثال: khadija22 أو 0612345678).',
        fr: 'Le nom d’utilisateur ou numéro doit contenir au moins 3 lettres ou chiffres (ex. khadija22 ou 0612345678).',
      },
    };
  }

  const boundedLocal = localPart.slice(0, 64);

  return {
    ok: true,
    authEmail: `${boundedLocal}@${STUDENT_INTERNAL_EMAIL_DOMAIN}`,
    loginIdentifier: trimmed.replace(/\s+/g, ' ').slice(0, 120),
    isSynthetic: true,
    isPhone,
    phone,
  };
}

export type SimpleRegistrationValidationResult =
  | {
      ok: true;
      fullName: string;
      authEmail: string;
      loginIdentifier: string;
      isSynthetic: boolean;
      isPhone: boolean;
      phone: string;
      password: string;
      targetLevel: LanguageLevelCode;
    }
  | {
      ok: false;
      field: 'fullName' | 'identifier' | 'password' | 'targetLevel';
      error: TrilingualErrorMessage;
    };

export function validateSimpleRegistrationInput(input: {
  fullName: string;
  identifier: string;
  password: string;
  targetLevel: LanguageLevelCode;
}): SimpleRegistrationValidationResult {
  const fullName = (input.fullName || '').trim().replace(/\s+/g, ' ').slice(0, 120);
  if (fullName.length < 2) {
    return {
      ok: false,
      field: 'fullName',
      error: {
        de: 'Bitte gib deinen vollständigen Namen ein (mindestens 2 Zeichen).',
        ar: 'يرجى إدخال اسمك الكامل (حرفان على الأقل).',
        fr: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
      },
    };
  }

  const resolved = resolveLoginIdentifierToAuthEmail(input.identifier);
  if (!resolved.ok) {
    return {
      ok: false,
      field: 'identifier',
      error: resolved.error,
    };
  }

  const password = input.password || '';
  if (password.length < 6) {
    return {
      ok: false,
      field: 'password',
      error: {
        de: 'Passwort muss mindestens 6 Zeichen/Ziffern haben (z. B. 6-stelliger PIN).',
        ar: 'يجب أن تتكون كلمة المرور أو الرمز السري من 6 أحرف أو أرقام على الأقل.',
        fr: 'Le mot de passe ou code PIN doit contenir au moins 6 caractères ou chiffres.',
      },
    };
  }

  if (password.length > 128) {
    return {
      ok: false,
      field: 'password',
      error: {
        de: 'Das Passwort darf maximal 128 Zeichen lang sein.',
        ar: 'الحد الأقصى لطول كلمة المرور هو 128 حرفاً.',
        fr: 'Le mot de passe ne peut pas dépasser 128 caractères.',
      },
    };
  }

  const targetLevel: LanguageLevelCode = ALL_REGISTRATION_LEVELS.includes(input.targetLevel)
    ? input.targetLevel
    : 'A1';

  return {
    ok: true,
    fullName,
    authEmail: resolved.authEmail,
    loginIdentifier: resolved.loginIdentifier,
    isSynthetic: resolved.isSynthetic,
    isPhone: resolved.isPhone,
    phone: resolved.phone,
    password,
    targetLevel,
  };
}

export type SimpleLoginValidationResult =
  | {
      ok: true;
      authEmail: string;
      loginIdentifier: string;
      isSynthetic: boolean;
      password: string;
    }
  | {
      ok: false;
      field: 'identifier' | 'password';
      error: TrilingualErrorMessage;
    };

export function validateSimpleLoginInput(input: {
  identifier: string;
  password: string;
}): SimpleLoginValidationResult {
  const resolved = resolveLoginIdentifierToAuthEmail(input.identifier);
  if (!resolved.ok) {
    return {
      ok: false,
      field: 'identifier',
      error: resolved.error,
    };
  }

  const password = input.password || '';
  if (password.length < 6) {
    return {
      ok: false,
      field: 'password',
      error: {
        de: 'Passwort muss mindestens 6 Zeichen/Ziffern haben.',
        ar: 'يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.',
        fr: 'Le mot de passe doit contenir au moins 6 caractères ou chiffres.',
      },
    };
  }

  return {
    ok: true,
    authEmail: resolved.authEmail,
    loginIdentifier: resolved.loginIdentifier,
    isSynthetic: resolved.isSynthetic,
    password,
  };
}

export interface MappedSimpleAuthError {
  code: string;
  error: TrilingualErrorMessage;
  technicalDetail?: string;
  suggestSwitchToLogin?: boolean;
  suggestSwitchToRegister?: boolean;
  isProviderDisabled?: boolean;
}

function extractAuthOrFirestoreErrorInfo(error: unknown): {
  code: string;
  rawMessage: string;
} {
  let code =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code
      : '';
  let rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';

  // Unwrap structured FirestoreErrorInfo thrown by handleFirestoreError
  if (rawMessage.startsWith('{') && rawMessage.includes('"operationType"')) {
    try {
      const parsed = JSON.parse(rawMessage) as {
        error?: string;
        operationType?: string;
        path?: string;
      };
      if (typeof parsed.error === 'string' && parsed.error.length > 0) {
        rawMessage = parsed.operationType
          ? `${parsed.error} (${parsed.operationType} ${parsed.path || ''})`.trim()
          : parsed.error;
        if (!code && /permission/i.test(parsed.error)) {
          code = 'firestore/permission-denied';
        }
      }
    } catch {
      // keep original message
    }
  }

  if (!code) {
    if (/quota|resource-exhausted|resource_exhausted|free daily/i.test(rawMessage)) {
      code = 'firestore/resource-exhausted';
    } else if (/permission|insufficient/i.test(rawMessage)) {
      code = 'firestore/permission-denied';
    } else if (/offline|network/i.test(rawMessage)) {
      code = 'auth/network-request-failed';
    } else {
      code = 'auth/unknown';
    }
  }

  return {
    code,
    rawMessage: rawMessage.slice(0, 220),
  };
}

export function mapSimpleAuthError(
  error: unknown,
  mode: 'register' | 'login'
): MappedSimpleAuthError {
  const { code, rawMessage } = extractAuthOrFirestoreErrorInfo(error);

  switch (code) {
    case 'auth/email-already-in-use':
      return {
        code,
        suggestSwitchToLogin: true,
        error: {
          de: 'Diese E-Mail-Adresse / dieser Benutzername ist bereits registriert – bitte melde dich an.',
          ar: 'هذا البريد الإلكتروني أو اسم المستخدم مسجّل بالفعل — يرجى تسجيل الدخول.',
          fr: 'Cette adresse e-mail ou ce nom d’utilisateur est déjà inscrit — veuillez vous connecter.',
        },
      };
    case 'auth/weak-password':
      return {
        code,
        error: {
          de: 'Passwort muss mindestens 6 Zeichen/Ziffern haben.',
          ar: 'يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.',
          fr: 'Le mot de passe doit contenir au moins 6 caractères ou chiffres.',
        },
      };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return {
        code,
        suggestSwitchToRegister: mode === 'login',
        error: {
          de: 'Falsches Passwort oder E-Mail / Benutzername. Falls du noch kein Konto hast, registriere dich bitte zuerst.',
          ar: 'كلمة المرور أو البريد الإلكتروني / اسم المستخدم غير صحيح. إذا لم يكن لديك حساب بعد، يرجى التسجيل أولاً.',
          fr: 'E-mail / nom d’utilisateur ou mot de passe incorrect. Si vous n’avez pas encore de compte, inscrivez-vous d’abord.',
        },
      };
    case 'auth/invalid-email':
      return {
        code,
        error: {
          de: 'Bitte prüfe deine Eingabe für E-Mail, Benutzername oder Telefonnummer.',
          ar: 'يرجى التحقق من البريد الإلكتروني أو اسم المستخدم أو رقم الهاتف المُدخل.',
          fr: 'Veuillez vérifier l’e-mail, le nom d’utilisateur ou le numéro saisi.',
        },
      };
    case 'auth/too-many-requests':
      return {
        code,
        error: {
          de: 'Zu viele Versuche in kurzer Zeit. Bitte warte kurz und versuche es erneut.',
          ar: 'محاولات كثيرة في وقت قصير. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.',
          fr: 'Trop de tentatives. Veuillez patienter un instant avant de réessayer.',
        },
      };
    case 'auth/user-disabled':
      return {
        code,
        error: {
          de: 'Dieses Konto wurde deaktiviert. Bitte kontaktiere Prof. Khalid.',
          ar: 'تم تعطيل هذا الحساب. يرجى التواصل مع الأستاذ خالد.',
          fr: 'Ce compte a été désactivé. Veuillez contacter Prof. Khalid.',
        },
      };
    case 'auth/unauthorized-domain':
      return {
        code,
        technicalDetail: rawMessage || code,
        error: {
          de: 'Diese Domain ist in Firebase Authentication noch nicht freigegeben. Bitte informiere Prof. Khalid.',
          ar: 'هذا النطاق غير مصرح به بعد في إعدادات Firebase Authentication. يرجى إبلاغ الأستاذ خالد.',
          fr: 'Ce domaine n’est pas encore autorisé dans Firebase Authentication.',
        },
      };
    case 'auth/operation-not-allowed':
      return {
        code,
        isProviderDisabled: true,
        error: {
          de: 'Anmeldung mit E-Mail/Passwort ist in Firebase Authentication noch nicht aktiviert (Firebase Console → Authentication → Sign-in method → E-Mail/Passwort aktivieren).',
          ar: 'تسجيل الدخول بالبريد الإلكتروني وكلمة المرور غير مفعّل بعد في Firebase Authentication.',
          fr: 'La connexion par e-mail/mot de passe n’est pas encore activée dans Firebase Authentication.',
        },
      };
    case 'auth/network-request-failed':
      return {
        code,
        error: {
          de: 'Netzwerkfehler – bitte prüfe deine Internetverbindung und versuche es erneut.',
          ar: 'خطأ في الاتصال بالإنترنت — يرجى التحقق من الشبكة والمحاولة مرة أخرى.',
          fr: 'Erreur réseau — veuillez vérifier votre connexion Internet et réessayer.',
        },
      };
    case 'resource-exhausted':
    case 'firestore/resource-exhausted':
      return {
        code: 'firestore/resource-exhausted',
        error: {
          de: 'Der Cloud-Speicher pausiert kurzfristig. Du kannst direkt im lokalen Modus alle Übungen und Prüfungen weiter nutzen.',
          ar: 'المزامنة السحابية متوقفة مؤقتاً. يمكنك مواصلة استخدام جميع التمارين والامتحانات مباشرة في الوضع المحلي.',
          fr: 'La synchronisation cloud est temporairement en pause. Vous pouvez continuer tous les exercices et examens en mode local.',
        },
      };
    case 'permission-denied':
    case 'firestore/permission-denied':
      return {
        code,
        technicalDetail: rawMessage || 'permission-denied',
        error: {
          de: 'Datenbank-Berechtigungsfehler beim Speichern deines Profils. Bitte versuche es erneut oder kontaktiere Prof. Khalid.',
          ar: 'خطأ في صلاحيات قاعدة البيانات أثناء حفظ حسابك. يرجى المحاولة مرة أخرى أو التواصل مع الأستاذ خالد.',
          fr: 'Erreur de permission base de données lors de l’enregistrement du profil.',
        },
      };
    default:
      return {
        code,
        technicalDetail: rawMessage ? `${code}: ${rawMessage}` : code,
        error: {
          de:
            mode === 'register'
              ? `Die Registrierung konnte nicht abgeschlossen werden (${code}). Bitte prüfe deine Angaben und versuche es erneut.`
              : `Die Anmeldung konnte nicht abgeschlossen werden (${code}). Bitte prüfe deine Zugangsdaten.`,
          ar:
            mode === 'register'
              ? `تعذر إكمال التسجيل (${code}). يرجى التحقق من البيانات والمحاولة مرة أخرى.`
              : `تعذر تسجيل الدخول (${code}). يرجى التحقق من بيانات الدخول.`,
          fr:
            mode === 'register'
              ? `Impossible de finaliser l’inscription (${code}). Veuillez vérifier vos informations.`
              : `Impossible de vous connecter (${code}). Veuillez vérifier vos identifiants.`,
        },
      };
  }
}

/**
 * Formats how a student's contact / login handle should appear in the Admin Teilnehmer-Ordner
 * and Profile modal, hiding internal `@student.gogermany.club` suffixes behind the human-readable
 * username or WhatsApp/phone number.
 */
export function formatDisplayContactForStudent(user: {
  email: string;
  loginIdentifier?: string;
  phone?: string;
  fullName?: string;
  targetLevel?: string;
}): {
  primaryLabel: string;
  isSynthetic: boolean;
  phoneDisplay: string | null;
  whatsappHref: string | null;
} {
  const synthetic = isSyntheticStudentEmail(user.email);
  const rawIdentifier = (user.loginIdentifier || '').trim();
  const rawPhone = (user.phone || '').trim();

  const fallbackFromEmail = synthetic
    ? user.email.slice(0, user.email.indexOf('@'))
    : user.email;
  const cleanFallback =
    synthetic && fallbackFromEmail.startsWith('q.') && user.fullName?.trim()
      ? user.fullName.trim()
      : fallbackFromEmail;

  const primaryLabel = rawIdentifier || rawPhone || cleanFallback;
  const phoneCandidate = rawPhone || (looksLikePhoneNumber(primaryLabel) ? primaryLabel : '');
  const phoneDisplay = phoneCandidate ? normalizePhoneNumberForDisplay(phoneCandidate) : null;
  const whatsappHref = phoneCandidate
    ? buildStudentWhatsAppHref(phoneCandidate, user.fullName, user.targetLevel)
    : null;

  return {
    primaryLabel,
    isSynthetic: synthetic,
    phoneDisplay,
    whatsappHref,
  };
}

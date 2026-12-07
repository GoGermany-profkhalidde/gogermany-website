import { Component, type ErrorInfo, type ReactNode } from 'react';
import { isFirestoreQuotaError } from '../utils/firestoreQuotaGuard';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isQuotaFallback: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    isQuotaFallback: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    if (isFirestoreQuotaError(error)) {
      return {
        hasError: false,
        isQuotaFallback: false,
        message: '',
      };
    }

    let friendlyMessage =
      'Ein unerwarteter Fehler ist aufgetreten. Bitte lade die Seite neu.';
    try {
      const parsed = JSON.parse(error.message) as {
        error?: string;
        operationType?: string;
      };
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.toLowerCase().includes('permission')) {
          friendlyMessage =
            'Zugriff verweigert: Du hast keine Berechtigung für diese Aktion in Firestore.';
        } else {
          friendlyMessage = parsed.error;
        }
      }
    } catch {
      if (error.message && !error.message.trim().startsWith('{')) {
        friendlyMessage = error.message;
      }
    }
    return {
      hasError: true,
      isQuotaFallback: false,
      message: friendlyMessage,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (isFirestoreQuotaError(error)) {
      return;
    }
    console.error('GoGermany ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0E1B33] p-6 text-white">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#162647] p-6 text-center shadow-xl">
            <h1 className="font-display text-xl font-bold text-white">
              Etwas ist schiefgelaufen
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#C81E1E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A81818] cursor-pointer"
            >
              Seite neu laden
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

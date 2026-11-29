import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS,
  generateRandomUnlockCode,
  type GrammarVocabAccessSettings,
} from '../../utils/grammarVocabAccessLogic';
import {
  fetchGrammarVocabAdminSecret,
  saveGrammarVocabAccessSettingsByDozent,
  subscribeGrammarVocabAccessSettings,
} from '../../utils/grammarVocabAccessService';

interface AdminGrammarVocabAccessCardProps {
  onOpenGrammarVocabPreview?: () => void;
}

export function AdminGrammarVocabAccessCard({
  onOpenGrammarVocabPreview,
}: AdminGrammarVocabAccessCardProps) {
  const [settings, setSettings] = useState<GrammarVocabAccessSettings>(
    DEFAULT_GRAMMAR_VOCAB_ACCESS_SETTINGS
  );
  const [publicEnabledDraft, setPublicEnabledDraft] = useState(false);
  const [unlockCodeDraft, setUnlockCodeDraft] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [loadingSecret, setLoadingSecret] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeGrammarVocabAccessSettings((next) => {
      setSettings(next);
      setPublicEnabledDraft(next.publicEnabled);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingSecret(true);
    fetchGrammarVocabAdminSecret()
      .then((secret) => {
        if (!active) return;
        setUnlockCodeDraft(secret.unlockCodePlain);
      })
      .catch(() => {
        // Admin secret doc may not exist yet on first setup
      })
      .finally(() => {
        if (active) setLoadingSecret(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistSettings = async (nextPublicEnabled: boolean, nextCodePlain: string, msg: string) => {
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const saved = await saveGrammarVocabAccessSettingsByDozent({
        publicEnabled: nextPublicEnabled,
        unlockCodePlain: nextCodePlain,
        currentSettings: settings,
      });
      setSettings(saved.settings);
      setPublicEnabledDraft(saved.settings.publicEnabled);
      setUnlockCodeDraft(saved.unlockCodePlain);
      setFeedback(msg);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Freigabe-Einstellungen konnten nicht in Firestore gespeichert werden.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleGlobal = () => {
    const nextPublic = !publicEnabledDraft;
    setPublicEnabledDraft(nextPublic);
    void persistSettings(
      nextPublic,
      unlockCodeDraft,
      nextPublic
        ? 'Rubrik „Grammatik & Wortschatz (A1–C2)“ ist jetzt global für alle Besucher freigegeben (AN).'
        : 'Rubrik „Grammatik & Wortschatz (A1–C2)“ ist jetzt wieder geschützt (AUS – nur für Admin, freigegebene Schüler oder gültigen Code).'
    );
  };

  const handleSaveCode = () => {
    void persistSettings(
      publicEnabledDraft,
      unlockCodeDraft,
      unlockCodeDraft.trim().length > 0
        ? 'Freischaltcode gespeichert. Kursteilnehmer können den Bereich sofort mit diesem Code öffnen.'
        : 'Freischaltcode entfernt. Vorherige lokale Code-Freigaben wurden ungültig gemacht.'
    );
  };

  const handleClearCode = () => {
    setUnlockCodeDraft('');
    void persistSettings(
      publicEnabledDraft,
      '',
      'Freischaltcode entfernt. Zugang ist jetzt nur noch für Admin oder individuell freigegebene Schüler möglich.'
    );
  };

  const handleGenerateCode = () => {
    const generated = generateRandomUnlockCode();
    setUnlockCodeDraft(generated);
    setShowCode(true);
    setFeedback(null);
    setError(null);
  };

  const handleCopyCode = async () => {
    const value = unlockCodeDraft.trim();
    if (!value || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      data-testid="admin-grammar-vocab-access-card"
      aria-labelledby="admin-grammar-access-heading"
      className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              settings.publicEnabled
                ? 'border-emerald-200 bg-emerald-100 text-emerald-700'
                : 'border-amber-200 bg-amber-100 text-amber-800'
            }`}
          >
            {settings.publicEnabled ? (
              <Unlock className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="admin-grammar-access-heading"
                className="font-display text-base font-bold text-[#162647]"
              >
                Freigabe-Steuerung: Grammatik &amp; Wortschatz (A1–C2)
              </h2>
              <span
                data-testid="admin-grammar-global-status-badge"
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                  settings.publicEnabled
                    ? 'border border-emerald-200 bg-emerald-100 text-emerald-800'
                    : 'border border-amber-300 bg-amber-100 text-amber-900'
                }`}
              >
                {settings.publicEnabled ? 'Global AN (öffentlich)' : 'Geschützt (Standard: AUS)'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Steuere globalen Zugang, persönlichen Freischaltcode und individuelle Schüler-Freigaben
              (unten in jeder Teilnehmerakte). Als Admin hast du immer automatisch Vollzugriff.
            </p>
          </div>
        </div>

        {onOpenGrammarVocabPreview && (
          <button
            type="button"
            data-testid="admin-open-grammar-preview-btn"
            onClick={onOpenGrammarVocabPreview}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#162647]/20 bg-white px-3 py-2 text-xs font-bold text-[#162647] transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>Rubrik direkt öffnen (Admin)</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-12">
        {/* a) Globaler Schalter */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5 flex flex-col justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Globaler Schalter
            </p>
            <p className="mt-1 text-sm font-bold text-[#162647]">
              Rubrik Grammatik &amp; Wortschatz für alle freigeben
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Standardmäßig <strong className="text-slate-800">AUS</strong>. Wenn aktiviert, können
              alle Besucher ohne Code auf A1–C2, Generator &amp; Druckfunktionen zugreifen.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
            <span className="text-xs font-bold text-slate-800">
              Status:{' '}
              <span className={publicEnabledDraft ? 'text-emerald-700' : 'text-amber-800'}>
                {publicEnabledDraft ? 'AN (Für alle offen)' : 'AUS (Geschützt)'}
              </span>
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={publicEnabledDraft}
              aria-label="Rubrik Grammatik & Wortschatz für alle freigeben"
              data-testid="admin-grammar-global-toggle"
              disabled={saving}
              onClick={handleToggleGlobal}
              className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-60 ${
                publicEnabledDraft
                  ? 'border-emerald-600 bg-emerald-600'
                  : 'border-slate-300 bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                  publicEnabledDraft ? 'translate-x-6.5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* c) Freischaltcode-Verwaltung */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Freischaltcode-Verwaltung
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#162647]">
                Persönlicher Kurs- / Freischaltcode für Teilnehmer
              </p>
            </div>
            <span
              data-testid="admin-grammar-code-status"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                settings.hasUnlockCode
                  ? 'border border-indigo-200 bg-indigo-50 text-indigo-800'
                  : 'border border-slate-200 bg-white text-slate-500'
              }`}
            >
              <KeyRound className="h-3 w-3" aria-hidden="true" />
              <span>
                {settings.hasUnlockCode
                  ? `Code aktiv (Version #${settings.codeVersion})`
                  : 'Kein Code aktiv'}
              </span>
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Kursteilnehmer geben diesen Code im Sperrbildschirm ein und erhalten sofort Zugang. Der
            Klartext ist in Firestore ausschließlich für dich als Admin sichtbar (Besucher prüfen
            nur den SHA-256-Hash).
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <label htmlFor="admin-grammar-unlock-code" className="sr-only">
                Freischaltcode für Grammatik &amp; Wortschatz
              </label>
              <input
                id="admin-grammar-unlock-code"
                data-testid="admin-grammar-code-input"
                type={showCode ? 'text' : 'password'}
                value={unlockCodeDraft}
                onChange={(e) => setUnlockCodeDraft(e.target.value)}
                disabled={loadingSecret || saving}
                placeholder={
                  loadingSecret ? 'Lade aktuellen Code...' : 'Mind. 4 Zeichen (z. B. GG-2026-B2)'
                }
                maxLength={64}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-16 font-mono text-xs font-bold tracking-wider text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#162647] focus:outline-none"
              />
              <div className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  aria-label={showCode ? 'Code verbergen' : 'Code anzeigen'}
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                >
                  {showCode ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                {unlockCodeDraft.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleCopyCode()}
                    aria-label="Freischaltcode kopieren"
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                data-testid="admin-grammar-generate-code-btn"
                onClick={handleGenerateCode}
                disabled={saving}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zufallscode</span>
              </button>
              <button
                type="button"
                data-testid="admin-grammar-save-code-btn"
                onClick={handleSaveCode}
                disabled={saving}
                className="inline-flex items-center gap-1 rounded-lg bg-[#162647] px-3 py-2 text-xs font-bold text-white hover:bg-[#1F3560] disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{saving ? 'Speichert...' : 'Code speichern'}</span>
              </button>
              {settings.hasUnlockCode && (
                <button
                  type="button"
                  data-testid="admin-grammar-clear-code-btn"
                  onClick={handleClearCode}
                  disabled={saving}
                  aria-label="Freischaltcode entfernen"
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-2 text-xs font-bold text-[#C81E1E] hover:bg-red-50 disabled:opacity-60 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Entfernen</span>
                </button>
              )}
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>
              Tipp: Einzelne Schüler kannst du zusätzlich unten in der Teilnehmerakte unter
              „Grammatik &amp; Wortschatz freigegeben (Ja/Nein)“ individuell freischalten.
            </span>
          </p>
        </div>
      </div>

      {(feedback || error) && (
        <div className="border-t border-slate-100 px-5 py-3">
          {feedback && (
            <p
              role="status"
              data-testid="admin-grammar-access-feedback"
              className="flex items-center gap-2 text-xs font-semibold text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{feedback}</span>
            </p>
          )}
          {error && (
            <p
              role="alert"
              data-testid="admin-grammar-access-error"
              className="flex items-center gap-2 text-xs font-semibold text-[#C81E1E]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}
        </div>
      )}
    </section>
  );
}

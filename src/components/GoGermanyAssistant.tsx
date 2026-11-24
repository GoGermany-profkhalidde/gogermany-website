import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Lock,
  LogIn,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import type { UserProfile } from '../types/account';
import {
  ASSISTANT_GREETING,
  ASSISTANT_GREETING_SECTIONS,
  GOGERMANY_MOTTO,
  detectMessageDirection,
  fetchPersonalizedAiProfile,
  getLevelQuickPrompts,
  parseAssistantBlocks,
  sendAssistantMessage,
  type AssistantPageContext,
  type ChatMessageItem,
  type PersonalizedAiSnapshot,
} from '../utils/aiAssistantClient';
import { getFreshFirebaseIdToken } from '../utils/firebaseTokenHelper';
import { LOGO_SRC } from './BrandLogo';

interface GoGermanyAssistantProps {
  currentUser: UserProfile | null;
  pageContext?: AssistantPageContext;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
}

function createGreetingMessage(): ChatMessageItem {
  return {
    id: `greeting-${Date.now()}`,
    role: 'model',
    text: ASSISTANT_GREETING,
    timestamp: new Date().toISOString(),
  };
}

function renderInlineFormatting(text: string): ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) {
      return (
        <em key={idx} className="italic text-slate-700">
          {seg.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{seg}</span>;
  });
}

function AssistantMessageBody({
  text,
  isUser,
}: {
  text: string;
  isUser: boolean;
}) {
  const dir = detectMessageDirection(text);
  const alignClass = dir === 'rtl' ? 'text-right' : 'text-left';

  if (isUser) {
    return (
      <p dir={dir} className={`whitespace-pre-wrap text-sm leading-relaxed ${alignClass}`}>
        {text}
      </p>
    );
  }

  const blocks = parseAssistantBlocks(text);
  return (
    <div dir={dir} className={`space-y-2 text-sm leading-relaxed ${alignClass}`}>
      {blocks.map((block, idx) => {
        if (block.type === 'divider') {
          return <hr key={idx} className="my-2 border-slate-200" />;
        }
        if (block.type === 'heading') {
          return (
            <p
              key={idx}
              className="pt-1 font-display text-[13.5px] font-bold text-slate-900"
            >
              {renderInlineFormatting(block.text)}
            </p>
          );
        }
        if (block.type === 'paragraph') {
          return (
            <p key={idx} className="whitespace-pre-line">
              {renderInlineFormatting(block.text)}
            </p>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul
              key={idx}
              className={`list-disc space-y-1 ${dir === 'rtl' ? 'pr-4' : 'pl-4'}`}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>{renderInlineFormatting(item)}</li>
              ))}
            </ul>
          );
        }
        return (
          <ol
            key={idx}
            start={block.start}
            className={`list-decimal space-y-1 ${dir === 'rtl' ? 'pr-4' : 'pl-4'}`}
          >
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInlineFormatting(item)}</li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}

export function GoGermanyAssistant({
  currentUser,
  pageContext,
  onOpenLogin,
  onOpenRegister,
}: GoGermanyAssistantProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>(() => [
    createGreetingMessage(),
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<PersonalizedAiSnapshot | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const lastUidRef = useRef<string | null>(null);

  // Reset chat history & snapshot whenever the signed-in account changes or logs out
  useEffect(() => {
    const uid = currentUser?.id ?? null;
    if (lastUidRef.current !== uid) {
      lastUidRef.current = uid;
      setMessages([createGreetingMessage()]);
      setErrorMessage(null);
      setLastFailedPrompt(null);
      setInput('');
      setSnapshot(null);
    }
  }, [currentUser?.id]);

  // Load server-verified student learning snapshot when signed-in user opens the drawer
  useEffect(() => {
    if (!open || !currentUser) return;
    let active = true;
    void getFreshFirebaseIdToken().then(async (token) => {
      if (!active || !token) return;
      const loaded = await fetchPersonalizedAiProfile(token);
      if (active && loaded) {
        setSnapshot(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, [open, currentUser?.id]);

  useEffect(() => {
    if (!open || !currentUser) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [open, currentUser, messages, sending]);

  useEffect(() => {
    if (!open) return;
    if (currentUser) {
      textareaRef.current?.focus();
    }
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, currentUser]);

  const submitPrompt = async (
    rawText: string,
    baseMessages?: ChatMessageItem[]
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending || !currentUser) return;

    const userMsg: ChatMessageItem = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const sourceMessages = baseMessages ?? messages;
    const nextMessages = [...sourceMessages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setSending(true);

    try {
      const token = await getFreshFirebaseIdToken();
      if (!token) {
        throw new Error(
          'Deine Anmeldung konnte nicht bestätigt werden. Bitte melde dich erneut an.'
        );
      }

      const apiHistory = nextMessages
        .filter((m) => !m.id.startsWith('greeting-'))
        .map((m) => ({ role: m.role, text: m.text }));

      const result = await sendAssistantMessage(apiHistory, pageContext, token);
      if (result.snapshot) {
        setSnapshot(result.snapshot);
      }
      const modelMsg: ChatMessageItem = {
        id: `model-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'model',
        text: result.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Verbindung zum GoGermany Lernassistenten fehlgeschlagen.';
      setErrorMessage(msg);
      setLastFailedPrompt(trimmed);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitPrompt(input);
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submitPrompt(input);
    }
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || sending) return;
    const trimmedMessages =
      messages.length > 0 && messages[messages.length - 1].role === 'user'
        ? messages.slice(0, -1)
        : messages;
    const promptToRetry = lastFailedPrompt;
    setLastFailedPrompt(null);
    setErrorMessage(null);
    void submitPrompt(promptToRetry, trimmedMessages);
  };

  const handleResetChat = () => {
    setMessages([createGreetingMessage()]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setInput('');
    textareaRef.current?.focus();
  };

  const effectiveLevel = snapshot?.level || pageContext?.level || currentUser?.targetLevel || 'B1';
  const openHomeworkCount = snapshot?.openAssignments.length ?? 0;
  const quickPrompts = getLevelQuickPrompts(effectiveLevel, openHomeworkCount);

  const contextLabel = pageContext?.level
    ? [
        pageContext.provider
          ? `${pageContext.provider.toUpperCase()} ${pageContext.level}`
          : pageContext.level,
        pageContext.category,
        pageContext.exerciseTitle?.replace(/\n/g, ' '),
      ]
        .filter(Boolean)
        .join(' · ')
    : null;

  const isWaitingForFirstToken =
    sending && messages[messages.length - 1]?.role === 'user';

  return (
    <>
      {/* Floating launcher button — positioned cleanly above FloatingWhatsAppButton */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={
            currentUser
              ? 'GoGermany Lernassistent öffnen'
              : 'GoGermany Lernassistent (Anmeldung erforderlich)'
          }
          data-testid="ai-assistant-launcher"
          className="fixed bottom-[4.5rem] right-4 z-40 inline-flex items-center gap-2.5 rounded-2xl border border-[#FBBF24]/45 bg-[#162647] py-2 pl-2 pr-4 text-left text-white shadow-[0_12px_30px_rgba(11,20,38,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1E335E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] sm:bottom-[5rem] sm:right-5 sm:py-2.5 sm:pl-2.5 sm:pr-4"
        >
          <span className="relative shrink-0">
            <img
              src={LOGO_SRC}
              alt=""
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FBBF24] sm:h-10 sm:w-10"
            />
            <span
              aria-hidden="true"
              className={`absolute -bottom-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-white ring-2 ring-[#162647] ${
                currentUser ? 'bg-emerald-600' : 'bg-[#C81E1E]'
              }`}
            >
              {currentUser ? (
                <MessageCircle className="h-2.5 w-2.5" />
              ) : (
                <Lock className="h-2.5 w-2.5" />
              )}
            </span>
          </span>
          <span className="font-display text-xs font-bold text-white whitespace-nowrap sm:text-sm">
            GoGermany Lernassistent
          </span>
        </button>
      )}

      {/* Open chat drawer OR Login-Required Gate */}
      {open && (
        <section
          role="dialog"
          aria-label="GoGermany Lernassistent"
          data-testid="ai-assistant-panel"
          className="fixed bottom-4 right-4 z-50 flex h-[min(calc(100vh-2rem),43rem)] w-[min(calc(100vw-2rem),28rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-[0_24px_60px_rgba(15,23,42,0.3)]"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#162647] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={LOGO_SRC}
                alt="GoGermany Lernassistent"
                className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-[#FBBF24]"
              />
              <div className="min-w-0">
                <h2 className="truncate font-display text-sm font-bold tracking-tight text-white">
                  GoGermany Lernassistent
                </h2>
                <p className="truncate text-[11px] text-[#FBBF24]">
                  {currentUser
                    ? `Personalisiert für ${currentUser.fullName} · ${effectiveLevel}`
                    : 'Persönlicher Deutschlehrer · Anmeldung erforderlich'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {currentUser && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Neuen Chat starten"
                  aria-label="Neuen Chat starten"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Fenster schließen"
                aria-label="Fenster schließen"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* LOGIN GATE when not signed in */}
          {!currentUser ? (
            <div
              data-testid="ai-assistant-login-gate"
              className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#162647] text-[#FBBF24]">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-bold text-[#162647]">
                      Erst nach Anmeldung zugänglich
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      Der personalisierte <strong>GoGermany Lernassistent</strong> verbindet sich sicher mit deinem persönlichen Schülerprofil (Niveau A1–C1, Lernfortschritt, Schwächen &amp; Hausaufgaben) und steht ausschließlich angemeldeten und vom Admin freigeschalteten Schülern zur Verfügung.
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="pt-1 text-right text-xs leading-relaxed text-slate-700"
                    >
                      مساعد GoGermany الذكي الشخصي متاح فقط بعد التسجيل وموافقة الأستاذ خالد، ليرتبط بملفك التعليمي وتقدمك وواجباتك بشكل آمن.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C81E1E]">
                    Deine Vorteile nach dem Login
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Niveau-angepasste Hilfe (A1–C1):</strong> Erklärungen, Übungen, Textkorrektur &amp; Prüfungssimulationen (telc, Goethe, ÖSD).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Lernfortschritt &amp; Schwächen:</strong> Individuelle Lernpläne, Wiederholungen &amp; Erinnerung an offene Hausaufgaben.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>
                        <strong>5 Sprachen:</strong> Deutsch, العربية, الدارجة المغربية (Darija), Français &amp; English.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  data-testid="ai-gate-login-btn"
                  onClick={() => {
                    setOpen(false);
                    onOpenLogin();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#162647] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1E335E]"
                >
                  <LogIn className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Jetzt anmelden</span>
                </button>
                <button
                  type="button"
                  data-testid="ai-gate-register-btn"
                  onClick={() => {
                    setOpen(false);
                    onOpenRegister();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#162647] transition-colors hover:bg-slate-50"
                >
                  <UserPlus className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                  <span>Kostenlos registrieren</span>
                </button>
                <p className="pt-1 text-center text-[11px] font-medium text-slate-500">
                  {GOGERMANY_MOTTO}
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Personalized Student Snapshot Strip */}
              <div className="border-b border-slate-200 bg-white px-4 py-2.5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#162647]">
                    <BookOpen className="h-3.5 w-3.5 text-[#C81E1E]" aria-hidden="true" />
                    <span>
                      {snapshot?.courseLabel ||
                        `${(currentUser.preferredProvider || 'telc').toUpperCase()} ${effectiveLevel}`}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-600">
                    <span className="font-mono font-semibold text-emerald-700">
                      {snapshot ? `${snapshot.progressPercent}% Fortschritt` : 'Profil verbunden'}
                    </span>
                    {openHomeworkCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">
                        <ClipboardList className="h-3 w-3" aria-hidden="true" />
                        {openHomeworkCount} offen
                      </span>
                    )}
                  </span>
                </div>
                {contextLabel && (
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Sparkles className="h-3 w-3 shrink-0 text-[#C81E1E]" aria-hidden="true" />
                    <span className="truncate">
                      Aktuelle Seite: <strong className="font-medium text-slate-700">{contextLabel}</strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Message timeline */}
              <div
                data-testid="ai-assistant-messages"
                className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const isGreeting = msg.id.startsWith('greeting-');

                  if (isGreeting) {
                    return (
                      <div key={msg.id} className="flex justify-start">
                        <div
                          data-testid="ai-assistant-greeting"
                          className="max-w-[96%] divide-y divide-slate-100 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-2xs"
                        >
                          {ASSISTANT_GREETING_SECTIONS.map((section) => (
                            <div
                              key={section.lang}
                              dir={section.dir}
                              className={`py-2.5 first:pt-0.5 last:pb-0.5 ${
                                section.dir === 'rtl' ? 'text-right' : 'text-left'
                              }`}
                            >
                              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C81E1E]">
                                {section.label}
                              </p>
                              <p className="mt-0.5 font-display text-[13.5px] font-bold text-[#162647]">
                                {section.headline}
                              </p>
                              <p className="mt-0.5 text-[13px] leading-relaxed text-slate-700">
                                {section.body}
                              </p>
                            </div>
                          ))}
                          <p className="pt-2 text-[11px] font-semibold text-[#162647]">
                            {GOGERMANY_MOTTO}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                          isUser
                            ? 'max-w-[85%] rounded-br-sm bg-[#162647] text-white'
                            : 'max-w-[94%] rounded-bl-sm border border-slate-200 bg-white text-slate-800'
                        }`}
                      >
                        <AssistantMessageBody text={msg.text} isUser={isUser} />
                      </div>
                    </div>
                  );
                })}

                {/* Loading bubble while awaiting assistant response */}
                {isWaitingForFirstToken && (
                  <div className="flex justify-start" role="status" aria-live="polite">
                    <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 shadow-2xs">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C81E1E]" aria-hidden="true" />
                      <span>GoGermany Lernassistent analysiert deinen Lernstand …</span>
                    </div>
                  </div>
                )}

                {/* Error alert */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                      <p className="leading-relaxed">{errorMessage}</p>
                    </div>
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="self-start rounded-lg bg-rose-700 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-800"
                      >
                        Erneut versuchen
                      </button>
                    )}
                  </div>
                )}

                <div ref={listEndRef} />
              </div>

              {/* Personalized Level Quick Prompts */}
              <div className="border-t border-slate-200 bg-slate-50/90 px-3 py-2">
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      disabled={sending}
                      onClick={() => void submitPrompt(action.prompt)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#162647] transition-colors hover:border-[#162647] hover:bg-[#162647] hover:text-white disabled:opacity-50"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input composer */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-slate-200 bg-white p-3"
              >
                <div className="flex items-end gap-2">
                  <label htmlFor="gogermany-ai-input" className="sr-only">
                    Nachricht an den GoGermany Lernassistenten
                  </label>
                  <textarea
                    id="gogermany-ai-input"
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleTextareaKeyDown}
                    dir={detectMessageDirection(input)}
                    placeholder="Frage (DE, العربية, Darija, FR, EN)…"
                    maxLength={2500}
                    disabled={sending}
                    className="max-h-28 min-h-[42px] flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162647] focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    aria-label="Nachricht senden"
                    className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#C81E1E] text-white transition-colors hover:bg-[#A81818] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-400">
                  Enter zum Senden · Shift+Enter für Zeilenumbruch · Sicher verbunden mit deinem Lernprofil
                </p>
              </form>
            </>
          )}
        </section>
      )}
    </>
  );
}

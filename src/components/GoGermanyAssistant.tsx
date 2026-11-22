import {
  AlertCircle,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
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
import {
  ASSISTANT_GREETING,
  ASSISTANT_GREETING_SECTIONS,
  detectMessageDirection,
  parseAssistantBlocks,
  sendAssistantMessage,
  type AssistantPageContext,
  type ChatMessageItem,
} from '../utils/aiAssistantClient';
import { LOGO_SRC } from './BrandLogo';

interface GoGermanyAssistantProps {
  pageContext?: AssistantPageContext;
  authToken?: string | null;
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

export function GoGermanyAssistant({ pageContext, authToken }: GoGermanyAssistantProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>(() => [
    createGreetingMessage(),
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!open) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [open, messages, sending]);

  useEffect(() => {
    if (!open) return;
    textareaRef.current?.focus();
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const submitPrompt = async (
    rawText: string,
    baseMessages?: ChatMessageItem[]
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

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
      const apiHistory = nextMessages
        .filter((m) => !m.id.startsWith('greeting-'))
        .map((m) => ({ role: m.role, text: m.text }));

      const replyText = await sendAssistantMessage(apiHistory, pageContext, authToken);
      const modelMsg: ChatMessageItem = {
        id: `model-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'model',
        text: replyText,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Verbindung zum GoGermany-Assistenten fehlgeschlagen.';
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

  const contextLabel = pageContext?.level
    ? [
        pageContext.provider ? `${pageContext.provider.toUpperCase()} ${pageContext.level}` : pageContext.level,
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
      {/* Floating launcher button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="GoGermany-Assistent öffnen"
          data-testid="ai-assistant-launcher"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-2xl border border-[#FBBF24]/40 bg-[#162647] py-2.5 pl-2.5 pr-4 text-left text-white shadow-[0_12px_32px_rgba(11,20,38,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1E335E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
        >
          <span className="relative shrink-0">
            <img
              src={LOGO_SRC}
              alt=""
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FBBF24]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#C81E1E] text-white ring-2 ring-[#162647]"
            >
              <MessageCircle className="h-2.5 w-2.5" />
            </span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-white">
              <span>GoGermany-Assistent</span>
              <span className="rounded bg-[#FBBF24]/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#FBBF24]">
                24/7
              </span>
            </span>
            <span className="mt-0.5 hidden text-[11px] text-slate-300 sm:inline">
              DE · العربية · Darija · FR · EN
            </span>
          </span>
        </button>
      )}

      {/* Open chat drawer */}
      {open && (
        <section
          role="dialog"
          aria-label="GoGermany-Assistent"
          data-testid="ai-assistant-panel"
          className="fixed bottom-4 right-4 z-50 flex h-[min(calc(100vh-2rem),41rem)] w-[min(calc(100vw-2rem),27rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-[0_24px_60px_rgba(15,23,42,0.28)]"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#162647] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={LOGO_SRC}
                alt="GoGermany-Assistent"
                className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-[#FBBF24]"
              />
              <div className="min-w-0">
                <h2 className="truncate font-display text-sm font-bold tracking-tight text-white">
                  GoGermany-Assistent
                </h2>
                <p className="truncate text-[11px] text-[#FBBF24]">
                  Deutschlehrer · DE · العربية · Darija · FR · EN
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title="Neuen Chat starten"
                aria-label="Neuen Chat starten"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Chat schließen"
                aria-label="Chat schließen"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Subtle context strip when viewing a specific level or exercise */}
          {contextLabel && (
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-white px-4 py-2 text-[11px] text-slate-600">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C81E1E]" aria-hidden="true" />
              <span className="truncate">
                Kontext: <strong className="font-semibold text-[#162647]">{contextLabel}</strong>
              </span>
            </div>
          )}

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
                  <span>GoGermany-Assistent schreibt …</span>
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

          {/* Input composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-3"
          >
            <div className="flex items-end gap-2">
              <label htmlFor="gogermany-ai-input" className="sr-only">
                Nachricht an den GoGermany-Assistenten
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
              Enter zum Senden · Shift+Enter für Zeilenumbruch · GoGermany · Prof. Khalid
            </p>
          </form>
        </section>
      )}
    </>
  );
}

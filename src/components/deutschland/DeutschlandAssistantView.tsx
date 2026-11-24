import { ExternalLink, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { DeutschlandLang, DeutschlandUserState } from '../../types/deutschlandCenter';
import { sanitizeExternalUrl } from '../../utils/deutschlandEngine';
import { requestDeutschlandAssistant } from '../../utils/deutschlandStorage';

interface DeutschlandAssistantViewProps {
  lang: DeutschlandLang;
  userState: DeutschlandUserState;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  sources?: { title: string; url: string }[];
  disclaimer?: string;
}

const STARTER_PROMPTS = [
  'Welche Schritte brauche ich aus Marokko für eine Pflege-Ausbildung in Deutschland?',
  'Wie funktioniert die Chancenkarte (§ 20a) und welche Nachweise prüft die Botschaft?',
  'Was muss ich für ein Informatik-Studium in Deutschland mit marokkanischem Baccalauréat beachten?',
  'بغيت نعرف شنو الوثائق ديال فيزا التكوين المهني في السفارة الألمانية بالرباط؟',
  'Wie lasse ich meinen ausländischen Berufsabschluss über IHK FOSA oder ZAB anerkennen?',
];

export function DeutschlandAssistantView({
  lang,
  userState,
}: DeutschlandAssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text:
        lang === 'ar'
          ? 'مرحباً بك في المساعد الشخصي لألمانيا التابع لمنصة GoGermany (بإشراف الأستاذ خالد). يمكنك طرح سؤالك بالألمانية أو العربية أو الدارجة المغربية أو الفرنسية أو الإنجليزية حول التكوين المهني، العمل، الدراسة، التأشيرة، بطاقة الفرص أو المعادلة.'
          : 'Willkommen beim Persönlichen Deutschland-Assistenten von GoGermany (Leitung: Prof. Khalid). Stelle mir deine Frage auf Deutsch, Arabisch, marokkanischem Darija, Französisch oder Englisch zu Ausbildung, Studium, Arbeit, Visum, Chancenkarte oder Anerkennung. Ich recherchiere aktuelle offizielle Informationen und zeige dir nach Möglichkeit direkt die offiziellen Quellen.',
      disclaimer:
        'Allgemeine Orientierung – keine Rechtsberatung und keine Garantie für Visum- oder Behördenentscheidungen.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSend = async (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || loading) return;
    setErrorMsg(null);
    setInput('');

    const userMsg: ChatMessage = { id: `u_${Date.now()}`, role: 'user', text: q };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await requestDeutschlandAssistant({
        question: q,
        history: nextHistory
          .filter((m) => m.id !== 'welcome')
          .slice(-8)
          .map((m) => ({ role: m.role, text: m.text })),
        userContext: {
          goal: userState.goal,
          originCountry: userState.originCountry,
          germanLevel: userState.germanLevel,
        },
        lang,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `m_${Date.now()}`,
          role: 'model',
          text: res.answer,
          sources: res.sources,
          disclaimer: res.disclaimerDe,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Der Deutschland-Assistent konnte gerade nicht antworten.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="assistant-heading" className="space-y-5">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          Deutsch · العربية · الدارجة المغربية · Français · English · Offizielle Quellen-Suche
        </p>
        <h2 id="assistant-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar'
            ? 'المساعد الشخصي الذكي لألمانيا'
            : 'Persönlicher Deutschland-Assistent'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          Erstellt deinen persönlichen Schritt-für-Schritt-Plan abgestimmt auf dein Profil (
          <strong>{userState.goal}</strong> · <strong>{userState.originCountry}</strong> ·{' '}
          <strong>Deutsch {userState.germanLevel}</strong>) mit aktueller Web-Recherche und
          offiziellen Quellenlinks.
        </p>
      </div>

      {/* Starter Prompts */}
      <div className="flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => void handleSend(p)}
            disabled={loading}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition hover:border-[#111E36] hover:text-[#111E36] disabled:opacity-50"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Transcript */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="max-h-[520px] space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl rounded-xl p-4 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#111E36] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#111E36]">
                    <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                    GoGermany Deutschland-Assistent
                  </div>
                )}
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 border-t border-slate-200 pt-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      Verwendete Quellen:
                    </p>
                    <ul className="mt-1 space-y-1">
                      {msg.sources.map((src, i) => {
                        const safe = sanitizeExternalUrl(src.url);
                        if (!safe) return null;
                        return (
                          <li key={i}>
                            <a
                              href={safe}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#111E36] hover:underline"
                            >
                              {src.title}
                              <ExternalLink className="h-3 w-3 text-[#B8860B]" aria-hidden="true" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {msg.disclaimer && (
                  <p className="mt-2.5 flex items-start gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{msg.disclaimer}</span>
                  </p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-xs font-medium text-slate-500">
              Recherchiere aktuelle offizielle Informationen und formuliere deinen Schritt-für-Schritt-Plan...
            </div>
          )}
        </div>

        {errorMsg && (
          <div role="alert" className="mx-5 mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend();
          }}
          className="flex gap-2 border-t border-slate-200 p-4"
        >
          <label htmlFor="de-assistant-input" className="sr-only">
            Frage an den Deutschland-Assistenten
          </label>
          <input
            id="de-assistant-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Frage auf Deutsch, Arabisch, Darija, Französisch oder Englisch eingeben..."
            className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#111E36] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#111E36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B2B4B] disabled:opacity-50"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Senden
          </button>
        </form>
      </div>
    </section>
  );
}

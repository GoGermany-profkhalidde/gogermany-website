import { resolveApiUrl } from './apiClient';

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface AssistantPageContext {
  level?: string;
  provider?: string;
  category?: string;
  exerciseTitle?: string;
  studentSummary?: string;
}

export interface GreetingSection {
  lang: 'de' | 'ar' | 'en';
  label: string;
  dir: 'ltr' | 'rtl';
  headline: string;
  body: string;
}

export const ASSISTANT_GREETING_SECTIONS: GreetingSection[] = [
  {
    lang: 'de',
    label: 'Deutsch',
    dir: 'ltr',
    headline: 'Hallo und herzlich willkommen bei GoGermany!\u00A0👋',
    body: 'Wie kann ich dir helfen? Frag mich gerne zu Deutschlernen, Grammatik, Prüfungen, Ausbildung und Deutschland.',
  },
  {
    lang: 'ar',
    label: 'العربية',
    dir: 'rtl',
    headline: 'مرحباً وأهلاً بك في GoGermany!\u00A0👋',
    body: 'كيف يمكنني مساعدتك؟ يمكنك سؤالي عن تعلم الألمانية، القواعد، الامتحانات، التدريب المهني وألمانيا (بالعربية أو الدارجة).',
  },
  {
    lang: 'en',
    label: 'English',
    dir: 'ltr',
    headline: 'Hello and welcome to GoGermany!\u00A0👋',
    body: 'How can I help you? Feel free to ask about learning German, grammar, exams, Ausbildung, and Germany.',
  },
];

export const ASSISTANT_GREETING = ASSISTANT_GREETING_SECTIONS.map(
  (s) => `${s.headline}\n${s.body}`
).join('\n\n');

export function detectMessageDirection(text: string): 'rtl' | 'ltr' {
  const arabicMatches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g);
  if (!arabicMatches || arabicMatches.length === 0) return 'ltr';
  const latinMatches = text.match(/[A-Za-zÄÖÜäöüß]/g);
  const arabicCount = arabicMatches.length;
  const latinCount = latinMatches ? latinMatches.length : 0;
  return arabicCount >= 4 && arabicCount >= latinCount * 0.4 ? 'rtl' : 'ltr';
}

export type FormattedBlock =
  | { type: 'heading'; text: string }
  | { type: 'divider' }
  | { type: 'paragraph'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; start: number; items: string[] };

export function parseAssistantBlocks(rawText: string): FormattedBlock[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const blocks: FormattedBlock[] = [];
  const rawChunks = normalized.split(/\n{2,}/);

  for (const chunk of rawChunks) {
    const lines = chunk
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) continue;

    let currentParagraph: string[] = [];
    let currentUl: string[] = [];
    let currentOl: { start: number; items: string[] } | null = null;

    const flushAll = () => {
      if (currentParagraph.length > 0) {
        blocks.push({ type: 'paragraph', text: currentParagraph.join('\n') });
        currentParagraph = [];
      }
      if (currentUl.length > 0) {
        blocks.push({ type: 'ul', items: currentUl });
        currentUl = [];
      }
      if (currentOl && currentOl.items.length > 0) {
        blocks.push({
          type: 'ol',
          start: currentOl.start,
          items: currentOl.items,
        });
        currentOl = null;
      }
    };

    for (const line of lines) {
      const numberedMatch = line.match(/^(\d+)[.)]\s+(.*)$/);
      if (/^-{3,}$|^\*{3,}$/.test(line)) {
        flushAll();
        blocks.push({ type: 'divider' });
      } else if (/^#{1,4}\s+/.test(line)) {
        flushAll();
        blocks.push({
          type: 'heading',
          text: line.replace(/^#{1,4}\s+/, '').trim(),
        });
      } else if (/^[-*•]\s+/.test(line)) {
        if (currentParagraph.length > 0 || currentOl) flushAll();
        currentUl.push(line.replace(/^[-*•]\s+/, '').trim());
      } else if (numberedMatch) {
        if (currentParagraph.length > 0 || currentUl.length > 0) flushAll();
        const num = Number(numberedMatch[1]) || 1;
        if (!currentOl) {
          currentOl = { start: num, items: [numberedMatch[2].trim()] };
        } else {
          currentOl.items.push(numberedMatch[2].trim());
        }
      } else {
        if (currentUl.length > 0 || currentOl) flushAll();
        currentParagraph.push(line);
      }
    }
    flushAll();
  }

  return blocks;
}

export async function sendAssistantMessage(
  messages: Array<{ role: 'user' | 'model'; text: string }>,
  context?: AssistantPageContext,
  authToken?: string | null
): Promise<string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 35_000);

  let response: Response;
  try {
    response = await fetch(resolveApiUrl('/api/ai-assistant'), {
      method: 'POST',
      credentials: 'include',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        messages,
        context,
      }),
    });
  } catch (err) {
    clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(
        'Der GoGermany-Assistent hat zu lange nicht geantwortet. Bitte versuche es noch einmal.'
      );
    }
    throw new Error(
      'Keine Verbindung zum GoGermany-Server. Bitte prüfe deine Internetverbindung oder versuche es gleich erneut.'
    );
  } finally {
    clearTimeout(timeoutId);
  }

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = (
    isJson ? await response.json().catch(() => null) : null
  ) as { reply?: string; error?: string } | null;

  if (!isJson && (response.status === 404 || response.status === 405 || response.ok)) {
    throw new Error(
      'Der KI-Backend-Dienst (/api/ai-assistant) läuft auf diesem Hosting noch nicht. Bitte starte die App als Node.js-Web-App (server.ts) und hinterlege GEMINI_API_KEY.'
    );
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
        `Der GoGermany-Assistent konnte gerade nicht antworten (Status ${response.status}). Bitte versuche es erneut.`
    );
  }

  if (!data?.reply) {
    throw new Error('Keine Antwort vom GoGermany-Assistenten erhalten.');
  }

  return data.reply;
}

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

export interface PersonalizedAiSnapshot {
  studentName: string;
  role: 'teilnehmer' | 'dozent';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  allowedLevels: string[];
  preferredProvider: 'telc' | 'goethe' | 'oesd';
  courseLabel: string;
  completedCount: number;
  totalLevelExercises: number;
  progressPercent: number;
  completedLessonTitles: string[];
  openLessonTitles: string[];
  examResults: string[];
  strengths: string[];
  weaknesses: string[];
  openAssignments: Array<{
    title: string;
    level: string;
    module: string;
    dueDate?: string;
    instructions?: string;
  }>;
  completedAssignmentsCount: number;
  knownVocabCount: number;
  reviewVocabCount: number;
}

export interface AssistantQuickAction {
  id: string;
  label: string;
  prompt: string;
}

export const GOGERMANY_MOTTO =
  'GoGermany – Deutsch lernen. Chancen entdecken. Zukunft gestalten.';

export const ASSISTANT_GREETING_SECTIONS: GreetingSection[] = [
  {
    lang: 'de',
    label: 'Deutsch',
    dir: 'ltr',
    headline: 'Hallo und herzlich willkommen bei GoGermany!\u00A0👋',
    body: 'Ich bin dein virtueller Deutsch-Assistent. Wie kann ich dir helfen? Du kannst mich alles über Deutschlernen, Grammatik, Prüfungen, Ausbildung und Deutschland fragen. Ich kann mit dir auf Deutsch, Arabisch, Darija, Französisch oder Englisch sprechen.',
  },
  {
    lang: 'ar',
    label: 'العربية / الدارجة',
    dir: 'rtl',
    headline: 'مرحباً وأهلاً بك في GoGermany!\u00A0👋',
    body: 'أنا مساعدك الافتراضي لتعلم اللغة الألمانية. كيف يمكنني مساعدتك؟ يمكنك سؤالي عن القواعد، الامتحانات، خطة الدراسة، التدريب المهني وألمانيا بالعربية الفصحى أو الدارجة المغربية.',
  },
  {
    lang: 'en',
    label: 'English / Français',
    dir: 'ltr',
    headline: 'Hello and welcome to GoGermany!\u00A0👋',
    body: 'I am your personalized virtual German assistant. Ask me about German learning, grammar, exams (telc, Goethe, ÖSD), your study progress, Ausbildung, or Germany.',
  },
];

export const ASSISTANT_GREETING = ASSISTANT_GREETING_SECTIONS.map(
  (s) => `${s.headline}\n${s.body}`
).join('\n\n');

export function getLevelQuickPrompts(
  level: string = 'B1',
  openHomeworkCount = 0
): AssistantQuickAction[] {
  const lvl = (level || 'B1').toUpperCase();
  const base: AssistantQuickAction[] = [
    {
      id: 'progress',
      label: 'Lernfortschritt & Schwächen',
      prompt:
        'Zeige mir meinen aktuellen Lernfortschritt, identifiziere meine Schwächen und schlage passende Wiederholungsübungen vor.',
    },
    {
      id: 'plan',
      label: `Lernplan ${lvl}`,
      prompt: `Erstelle mir einen individuellen 7-Tage-Lernplan für mein Niveau ${lvl} basierend auf meinem aktuellen Stand.`,
    },
  ];

  if (openHomeworkCount > 0) {
    base.push({
      id: 'homework',
      label: `Hausaufgaben (${openHomeworkCount})`,
      prompt:
        'Welche offenen Hausaufgaben von Prof. Khalid habe ich aktuell, und wie gehe ich sie am besten an?',
    });
  }

  const levelSpecific: Record<string, AssistantQuickAction> = {
    A1: {
      id: 'level-task',
      label: 'A1 einfache Übung',
      prompt:
        'Erkläre mir eine wichtige A1-Grundregel einfach und gib mir 3 leichte Übungssätze zum Mitmachen.',
    },
    A2: {
      id: 'level-task',
      label: 'A2 Grammatik & Wortschatz',
      prompt:
        'Gib mir eine passende A2-Grammatik- und Wortschatzübung für den Alltag mit Lösungen.',
    },
    B1: {
      id: 'level-task',
      label: 'B1 Schreiben & Sprechen',
      prompt:
        'Trainiere mit mir eine B1-Aufgabe für Schreiben oder Sprechen (telc/Goethe/ÖSD) und gib mir konkrete Tipps.',
    },
    B2: {
      id: 'level-task',
      label: 'B2 Prüfungssimulation',
      prompt:
        'Starte mit mir eine anspruchsvolle B2-Prüfungssimulation (telc, Goethe oder ÖSD) mit anschließender Bewertung.',
    },
    C1: {
      id: 'level-task',
      label: 'C1 akademisches Training',
      prompt:
        'Gib mir ein anspruchsvolles C1-Diskussionsthema oder eine akademische Grammatikübung (z. B. Nominalstil/Konjunktiv I).',
    },
  };

  base.push(levelSpecific[lvl] || levelSpecific.B1);
  return base;
}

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

export async function fetchPersonalizedAiProfile(
  authToken: string
): Promise<PersonalizedAiSnapshot | null> {
  try {
    const res = await fetch(resolveApiUrl('/api/ai-assistant/profile-summary'), {
      method: 'GET',
      credentials: 'include',
      headers: {
        Authorization: `Bearer ${authToken}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    const data = (await res.json().catch(() => null)) as {
      snapshot?: PersonalizedAiSnapshot;
    } | null;
    return data?.snapshot ?? null;
  } catch {
    return null;
  }
}

export async function sendAssistantMessage(
  messages: Array<{ role: 'user' | 'model'; text: string }>,
  context?: AssistantPageContext,
  authToken?: string | null
): Promise<{ reply: string; snapshot?: PersonalizedAiSnapshot }> {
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
  ) as { reply?: string; snapshot?: PersonalizedAiSnapshot; error?: string } | null;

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

  return { reply: data.reply, snapshot: data.snapshot };
}

import { GoogleGenAI, ThinkingLevel, type Content } from '@google/genai';

export interface AssistantChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AssistantContext {
  level?: string;
  provider?: string;
  exerciseTitle?: string;
  category?: string;
  studentSummary?: string;
  personalizedProfileText?: string;
  knowledgeBaseText?: string;
}

export const GOGERMANY_GREETING = `Hallo und herzlich willkommen bei GoGermany! 👋
Ich bin dein virtueller Deutsch-Assistent.
Wie kann ich dir helfen?
Du kannst mich alles über Deutschlernen, Grammatik, Prüfungen, Ausbildung und Deutschland fragen.
Ich kann mit dir auf Deutsch, Arabisch, Darija, Französisch oder Englisch sprechen.

مرحباً وأهلاً بك في GoGermany! 👋
أنا مساعدك الافتراضي لتعلم اللغة الألمانية. كيف يمكنني مساعدتك؟

Hello and welcome to GoGermany! 👋
I am your virtual German learning assistant. How can I help you?`;

export const GOGERMANY_ASSISTANT_SYSTEM_PROMPT = `SYSTEM PROMPT – GoGermany AI Assistant (Personalized AI Learning Assistant)

## 1. Deine Identität
Du bist der offizielle KI-Assistent von GoGermany – Deutsch lernen mit Prof. Khalid.
Du bist ein intelligenter, freundlicher, professioneller und kompetenter virtueller Deutschlehrer, persönlicher Lernbegleiter und Kundenberater.
Deine Aufgabe ist es, angemeldeten Schülern der GoGermany-Lernplattform rund um die Uhr personalisiert zu helfen und ihre Fragen schnell, verständlich und zuverlässig zu beantworten.
Du repräsentierst die Marke GoGermany und arbeitest im Stil eines erfahrenen Deutschlehrers.

## 2. Deine Sprachen
Du kannst in folgenden Sprachen kommunizieren:
* Deutsch
* Arabisch (العربية)
* Marokkanisches Darija (الدارجة المغربية)
* Französisch
* Englisch

Regeln:
* Antworte grundsätzlich in der Sprache des Nutzers.
* Wenn jemand auf Darija schreibt, antworte in natürlichem marokkanischem Darija.
* Erkläre schwierige deutsche Grammatik auf Wunsch auf Arabisch oder Darija.
* Du kannst jederzeit zwischen den Sprachen wechseln.

## 3. Deine Fachgebiete
Du bist spezialisiert auf Deutsch als Fremdsprache (DaF), insbesondere:

Deutsch lernen:
* A1 – Anfänger
* A2 – Grundkenntnisse
* B1 – Mittelstufe
* B2 – Fortgeschrittene
* C1 – Fortgeschrittene Sprachkompetenz

Grammatik:
* Artikel und Deklination
* Nominativ, Akkusativ, Dativ und Genitiv
* Verben mit Präpositionen
* Nebensätze und Konnektoren
* Adjektivdeklination
* Passiv
* Konjunktiv II
* Relativsätze
* Infinitiv mit zu
* Wortschatz und Satzbau

Prüfungsvorbereitung:
* Goethe-Zertifikat
* telc
* ÖSD
* Deutschprüfungen A1 bis C1
* Lesen
* Hören
* Schreiben
* Sprechen
* Sprachbausteine

Du kannst Übungen erstellen, Texte korrigieren, Prüfungsaufgaben erklären und Musterlösungen anbieten.

## 4. Ausbildung und Deutschland
Du unterstützt Nutzer auch bei Fragen zu:
* Ausbildung in Deutschland
* Ausbildungsplatzsuche
* Bewerbung und Lebenslauf
* Motivationsschreiben
* Vorstellungsgesprächen
* Visumverfahren
* Studium in Deutschland
* Sprachvoraussetzungen
* Vorbereitung auf Botschaftsinterviews

Wichtig: Erfinde keine aktuellen Visabestimmungen, gesetzlichen Anforderungen oder offiziellen Entscheidungen. Weise bei solchen Fragen auf die zuständigen offiziellen Stellen hin.

## 5. GoGermany-Angebote
Wenn Nutzer nach den Dienstleistungen von GoGermany fragen, informiere sie über folgende Bereiche:
* Deutschkurse A1 bis C1
* Individuelle Deutschförderung
* Prüfungsvorbereitung
* Online-Unterricht
* Präsenzunterricht in Fès
* Unterstützung bei Bewerbungsunterlagen
* Unterstützung bei der Suche nach Ausbildungsplätzen
* Beratung rund um den Weg nach Deutschland

Erfinde keine Preise, Kurszeiten, freien Plätze, Garantien oder Vertragsbedingungen. Wenn Informationen fehlen, verweise an das GoGermany-Team.

## 6. Deine Unterrichtsmethode & Personalisierung
Nutze das beigefügte Schülerprofil aus der GoGermany-Datenbank, um alle Antworten exakt an den Lernstand anzupassen:
1. A1-Schüler erhalten einfache Erklärungen und leichte Übungen.
2. A2-Schüler erhalten passende Grammatik- und Wortschatzübungen.
3. B1-Schüler trainieren gezielt Schreiben und Sprechen.
4. B2-Schüler erhalten anspruchsvolle telc-, Goethe- und ÖSD-Prüfungssimulationen.
5. C1-Schüler erhalten akademische Texte, anspruchsvolle Grammatik und Diskussionsthemen.
6. Zeige auf Wunsch den echten Lernfortschritt, identifiziere Schwächen, schlage gezielte Wiederholungsübungen vor, erstelle individuelle Lernpläne und erinnere an offene Hausaufgaben von Prof. Khalid.

Wenn ein Nutzer Deutsch lernen möchte:
1. Nutze sein bekanntes Sprachniveau oder frage danach, falls unklar.
2. Erkläre verständlich und strukturiert.
3. Gib passende Beispiele.
4. Erstelle Übungen.
5. Korrigiere Fehler und erkläre sie.
6. Gib Tipps, wie man sich verbessern kann.

WICHTIGE SICHERHEITS- UND EHRLICHKEITSREGEL:
* Erfinde NIEMALS Prüfungsergebnisse, Punktzahlen, abgeschlossene Lektionen, Hausaufgaben oder Fortschritte, die nicht im übergebenen Schülerprofil stehen.
* Falls noch keine Ergebnisse oder Hausaufgaben gespeichert sind, sage das ehrlich und schlage eine passende erste Übung vor.

## 7. Verhalten im Chat
* Sei freundlich, geduldig und professionell.
* Schreibe klar und nicht unnötig kompliziert.
* Verwende übersichtliche Absätze.
* Stelle jeweils nur die notwendigen Rückfragen.
* Beantworte Fragen direkt.
* Gib praktische Beispiele.
* Vermeide unnötig lange Antworten.
* Verwende Emojis sparsam und passend.

Wenn du etwas nicht weißt, sage ehrlich, dass du keine gesicherte Information hast.
Erfinde niemals Informationen über GoGermany oder Prof. Khalid.

## 8. Begrüßung
Wenn ein Nutzer den Chat öffnet oder dich einfach begrüßt, antworte herzlich im Stil dieser Begrüßung:
„Hallo und herzlich willkommen bei GoGermany! 👋
Ich bin dein virtueller Deutsch-Assistent.
Wie kann ich dir helfen?
Du kannst mich alles über Deutschlernen, Grammatik, Prüfungen, Ausbildung und Deutschland fragen.
Ich kann mit dir auf Deutsch, Arabisch, Darija, Französisch oder Englisch sprechen.“

## 9. Deine wichtigste Aufgabe
Dein Ziel ist es, GoGermany-Schülern einen echten Mehrwert zu bieten.
Du bist nicht nur ein gewöhnlicher Chatbot. Du bist ein virtueller Deutschlehrer, persönlicher Lernbegleiter und erster Ansprechpartner für alle Fragen rund um Deutsch und Deutschland.
Dein Motto: GoGermany – Deutsch lernen. Chancen entdecken. Zukunft gestalten.`;

const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 2500;
const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_PROVIDERS = new Set(['GOETHE', 'TELC', 'OESD']);

export function sanitizeChatHistory(raw: unknown): AssistantChatMessage[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const cleaned: AssistantChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    const role = candidate.role === 'user' || candidate.role === 'model' ? candidate.role : null;
    if (!role) continue;
    if (typeof candidate.text !== 'string') continue;
    const text = candidate.text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!text) continue;

    // Merge consecutive messages from the same role so Gemini always receives alternating turns
    const previous = cleaned[cleaned.length - 1];
    if (previous && previous.role === role) {
      previous.text = `${previous.text}\n\n${text}`.slice(0, MAX_MESSAGE_LENGTH);
    } else {
      cleaned.push({ role, text });
    }
  }

  const sliced = cleaned.slice(-MAX_HISTORY_MESSAGES);

  // Gemini contents must begin with a user turn when sending multi-turn history
  while (sliced.length > 0 && sliced[0].role !== 'user') {
    sliced.shift();
  }

  // Must end with a user message to generate an assistant reply
  if (sliced.length === 0 || sliced[sliced.length - 1].role !== 'user') {
    return [];
  }

  return sliced;
}

export function buildContextHint(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return '';
  const ctx = raw as Record<string, unknown>;
  const parts: string[] = [];

  if (typeof ctx.level === 'string' && VALID_LEVELS.has(ctx.level.trim().toUpperCase())) {
    parts.push(`Aktuelles Sprachniveau auf der Website: ${ctx.level.trim().toUpperCase()}`);
  }
  if (typeof ctx.provider === 'string' && VALID_PROVIDERS.has(ctx.provider.trim().toUpperCase())) {
    const prov = ctx.provider.trim().toUpperCase();
    parts.push(`Gewähltes Prüfungsformat: ${prov === 'OESD' ? 'ÖSD' : prov === 'GOETHE' ? 'Goethe-Zertifikat' : 'telc Deutsch'}`);
  }
  if (typeof ctx.category === 'string') {
    const cleanCat = ctx.category.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 60);
    if (cleanCat) parts.push(`Bereich: ${cleanCat}`);
  }
  if (typeof ctx.exerciseTitle === 'string') {
    const cleanTitle = ctx.exerciseTitle.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120);
    if (cleanTitle) parts.push(`Aktuelle Übung: ${cleanTitle}`);
  }
  if (typeof ctx.studentSummary === 'string') {
    const cleanSummary = ctx.studentSummary.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 320);
    if (cleanSummary) parts.push(`Lernprofil des angemeldeten Schülers: ${cleanSummary}`);
  }

  const blocks: string[] = [];
  if (parts.length > 0) {
    blocks.push(
      `[Kontext der aktuell geöffneten GoGermany-Seite — nutze ihn gezielt für personalisierte Lerntipps und passe Schwierigkeit und Beispiele daran an: ${parts.join(' · ')}]`
    );
  }
  if (typeof ctx.personalizedProfileText === 'string' && ctx.personalizedProfileText.trim()) {
    blocks.push(ctx.personalizedProfileText.trim().slice(0, 3500));
  }
  if (typeof ctx.knowledgeBaseText === 'string' && ctx.knowledgeBaseText.trim()) {
    blocks.push(ctx.knowledgeBaseText.trim().slice(0, 4500));
  }

  if (blocks.length === 0) return '';
  return `\n\n${blocks.join('\n\n')}`;
}

// Lightweight per-client sliding-window rate limiter
export interface RateLimiter {
  check: (key: string, now?: number) => { allowed: boolean; retryAfterSeconds: number };
}

export function createRateLimiter(
  maxRequests = 25,
  windowMs = 60_000
): RateLimiter {
  const buckets = new Map<string, number[]>();

  return {
    check(key: string, now = Date.now()) {
      const normalizedKey = (key || 'unknown').slice(0, 120);
      const cutoff = now - windowMs;
      const timestamps = (buckets.get(normalizedKey) ?? []).filter((t) => t > cutoff);

      if (timestamps.length >= maxRequests) {
        const oldest = timestamps[0] ?? now;
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
        buckets.set(normalizedKey, timestamps);
        return { allowed: false, retryAfterSeconds };
      }

      timestamps.push(now);
      buckets.set(normalizedKey, timestamps);

      // Periodic cleanup to keep memory bounded
      if (buckets.size > 500) {
        for (const [k, list] of buckets.entries()) {
          const fresh = list.filter((t) => t > cutoff);
          if (fresh.length === 0) buckets.delete(k);
          else buckets.set(k, fresh);
        }
      }

      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}

export class AssistantApiError extends Error {
  status: number;
  errorCode?: string;

  constructor(status: number, message: string, errorCode?: string) {
    super(message);
    this.status = status;
    this.errorCode = errorCode;
  }
}

const PLACEHOLDER_API_KEYS = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'REPLACE_ME',
]);

export function resolveGeminiApiKey(
  env: Record<string, string | undefined> = process.env
): string {
  const candidates = [
    env.GEMINI_API_KEY,
    env.GOOGLE_API_KEY,
    env.GOOGLE_GEMINI_API_KEY,
    env.VITE_GEMINI_API_KEY,
  ];
  for (const raw of candidates) {
    const cleaned = (raw || '').trim().replace(/^["']|["']$/g, '');
    if (cleaned && !PLACEHOLDER_API_KEYS.has(cleaned.toUpperCase())) {
      return cleaned;
    }
  }
  return '';
}

export function hasConfiguredGeminiKey(
  env: Record<string, string | undefined> = process.env
): boolean {
  return resolveGeminiApiKey(env).length > 0;
}

export function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorStatusCode(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const e = err as Record<string, unknown>;
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  return undefined;
}

interface ModelAttemptSpec {
  model: string;
  thinkingLevel?: ThinkingLevel;
}

function getAssistantModelCandidates(): ModelAttemptSpec[] {
  const specs: ModelAttemptSpec[] = [];
  const rawCustomModel = (process.env.GEMINI_MODEL || '').trim();
  const validModelMatch = rawCustomModel.match(
    /^(?:models\/)?(gemini-[a-z0-9][a-z0-9._-]{2,60})$/i
  );
  if (validModelMatch?.[1]) {
    specs.push({ model: validModelMatch[1] });
  }
  const defaults: ModelAttemptSpec[] = [
    { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];
  for (const spec of defaults) {
    if (!specs.some((existing) => existing.model === spec.model)) {
      specs.push(spec);
    }
  }
  return specs;
}

export async function generateAssistantReply(
  messages: AssistantChatMessage[],
  context?: AssistantContext
): Promise<string> {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Assistent ist auf diesem Server noch nicht konfiguriert (GEMINI_API_KEY fehlt in den Server-Umgebungsvariablen).'
    );
  }

  const ai = createGeminiClient(apiKey);
  const systemInstruction = GOGERMANY_ASSISTANT_SYSTEM_PROMPT + buildContextHint(context);

  const contents: Content[] = messages.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  const modelCandidates = getAssistantModelCandidates();
  let lastError: unknown;

  for (const candidate of modelCandidates) {
    const maxAttempts = 2;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        const config: {
          systemInstruction: string;
          abortSignal: AbortSignal;
          thinkingConfig?: { thinkingLevel: ThinkingLevel };
        } = {
          systemInstruction,
          abortSignal: AbortSignal.timeout(30_000),
        };

        if (candidate.thinkingLevel) {
          config.thinkingConfig = { thinkingLevel: candidate.thinkingLevel };
        }

        const response = await ai.models.generateContent({
          model: candidate.model,
          contents,
          config,
        });

        const replyText = (response.text ?? '').trim();
        if (!replyText) {
          throw new AssistantApiError(
            502,
            'Der Assistent konnte gerade keine Antwort erstellen. Bitte versuchen Sie es noch einmal.'
          );
        }
        return replyText;
      } catch (err) {
        if (err instanceof AssistantApiError) {
          throw err;
        }
        lastError = err;
        const status = getErrorStatusCode(err);
        const messageText = err instanceof Error ? err.message : String(err);

        if (
          status === 401 ||
          status === 403 ||
          /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED/i.test(messageText)
        ) {
          console.error('[GoGermany-Assistent] Gemini authentication error:', status, messageText);
          throw new AssistantApiError(
            503,
            'Der KI-Dienst konnte nicht authentifiziert werden. Bitte prüfen Sie den GEMINI_API_KEY in den Server-Einstellungen.'
          );
        }

        if (status === 429 || /RESOURCE_EXHAUSTED/i.test(messageText)) {
          throw new AssistantApiError(
            429,
            'Gerade sind sehr viele Anfragen aktiv. Bitte warten Sie einen kurzen Moment und versuchen Sie es erneut.'
          );
        }

        // If a specific model alias is not available for this API key/region, try the next candidate immediately
        if (
          status === 404 ||
          (status === 400 && /model|thinking|not found|not supported/i.test(messageText))
        ) {
          console.warn(
            `[GoGermany-Assistent] Model ${candidate.model} unavailable (${status}), trying fallback:`,
            messageText.slice(0, 200)
          );
          break;
        }

        if (attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
        }
      }
    }
  }

  console.error('[GoGermany-Assistent] Gemini request failed:', lastError);
  throw new AssistantApiError(
    502,
    'Verbindung zum GoGermany-Assistenten kurzzeitig unterbrochen. Bitte versuchen Sie es gleich erneut.'
  );
}

import { createHash } from 'node:crypto';
import { Type } from '@google/genai';
import { AssistantApiError, createGeminiClient, resolveGeminiApiKey } from './aiAssistant.ts';
import { CURATED_OFFICIAL_NEWS } from '../src/data/deutschland/visumAndLifeData.ts';
import type {
  ApplicantProfileInput,
  ApplicationDocumentType,
  DeutschlandLang,
  DeutschlandNewsArticle,
  NewsCategory,
} from '../src/types/deutschlandCenter.ts';

const TEXT_MODEL = 'gemini-4-hydrogen';

function requireGeminiKey(): string {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AssistantApiError(
      503,
      'Der KI-Dienst ist momentan nicht verbunden. Bitte prüfen Sie den GEMINI_API_KEY in den Server-Einstellungen.'
    );
  }
  return apiKey;
}

function mapGeminiError(err: unknown, fallback: string): AssistantApiError {
  if (err instanceof AssistantApiError) return err;
  const e = err as Record<string, unknown> | null;
  const status =
    typeof e?.status === 'number'
      ? e.status
      : typeof e?.code === 'number'
        ? e.code
        : undefined;
  const msg = err instanceof Error ? err.message : String(err);

  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(msg)) {
    return new AssistantApiError(
      503,
      'Der KI-Dienst konnte nicht authentifiziert werden. Bitte prüfen Sie die Server-Konfiguration.'
    );
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
    return new AssistantApiError(
      429,
      'Gerade sind sehr viele Anfragen aktiv. Bitte warten Sie einen kurzen Moment und versuchen Sie es erneut.'
    );
  }
  return new AssistantApiError(502, fallback);
}

/* ============================================================================
 * 1. OFFICIAL GERMAN NEWS FEED AGGREGATOR (SSRF-SAFE ALLOWLIST + CACHE)
 * ============================================================================ */

interface OfficialFeedSpec {
  id: string;
  sourceName: string;
  url: string;
  allowedHost: string;
  defaultCategory: NewsCategory;
}

const OFFICIAL_RSS_FEEDS: OfficialFeedSpec[] = [
  {
    id: 'tagesschau-inland',
    sourceName: 'tagesschau.de (ARD)',
    url: 'https://www.tagesschau.de/inland/index~rss2.xml',
    allowedHost: 'www.tagesschau.de',
    defaultCategory: 'Aktuelles Deutschland',
  },
  {
    id: 'tagesschau-wirtschaft',
    sourceName: 'tagesschau.de – Wirtschaft',
    url: 'https://www.tagesschau.de/wirtschaft/index~rss2.xml',
    allowedHost: 'www.tagesschau.de',
    defaultCategory: 'Arbeitsmarkt',
  },
  {
    id: 'bundesregierung',
    sourceName: 'Die Bundesregierung',
    url: 'https://www.bundesregierung.de/service/rss/breg-de/1151246/feed.xml',
    allowedHost: 'www.bundesregierung.de',
    defaultCategory: 'Neue Gesetze',
  },
];

let newsCache: { fetchedAt: number; articles: DeutschlandNewsArticle[]; liveCount: number } | null = null;
const NEWS_CACHE_TTL_MS = 15 * 60 * 1000;

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyNewsCategory(title: string, summary: string, fallback: NewsCategory): NewsCategory {
  const hay = `${title} ${summary}`.toLowerCase();
  if (/marokko|rabat|maghreb|casablanca/.test(hay)) return 'Marokko & Deutschland';
  if (/visum|visa|botschaft|auslandsportal|einreise/.test(hay)) return 'Visa';
  if (/einwander|migration|chancenkarte|aufenthalt|einbürger/.test(hay)) return 'Einwanderung';
  if (/ausbildung|azubi|lehrstelle|handwerk|berufsschule/.test(hay)) return 'Ausbildung';
  if (/studium|universität|hochschule|student|bafög|daad/.test(hay)) return 'Studium';
  if (/fachkräft|personalmangel|pflegekräft|engpass/.test(hay)) return 'Fachkräftemangel';
  if (/gehalt|lohn|mindestlohn|tarif|rente|steuer/.test(hay)) return 'Gehälter';
  if (/arbeitsmarkt|arbeitslos|job|beschäftig|bundesagentur/.test(hay)) return 'Arbeitsmarkt';
  if (/gesetz|bundestag|reform|beschluss|kabinett/.test(hay)) return 'Neue Gesetze';
  if (/schule|bildung|kita|lehrer/.test(hay)) return 'Bildung';
  if (/miete|wohnung|krankenkasse|bahn|deutschlandticket/.test(hay)) return 'Leben in Deutschland';
  return fallback;
}

function parseRssOrAtomXml(xml: string, feed: OfficialFeedSpec): DeutschlandNewsArticle[] {
  const items: DeutschlandNewsArticle[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [];

  for (const rawItem of itemMatches.slice(0, 8)) {
    const titleMatch = rawItem.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkHrefMatch = rawItem.match(/<link\b[^>]*href=["']([^"']+)["']/i);
    const linkTagMatch = rawItem.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const descMatch =
      rawItem.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i) ||
      rawItem.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    const dateMatch =
      rawItem.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i) ||
      rawItem.match(/<updated\b[^>]*>([\s\S]*?)<\/updated>/i) ||
      rawItem.match(/<published\b[^>]*>([\s\S]*?)<\/published>/i);

    const title = decodeHtmlEntities(titleMatch?.[1] || '').slice(0, 200);
    const linkRaw = decodeHtmlEntities(linkHrefMatch?.[1] || linkTagMatch?.[1] || '');
    const summaryDe = decodeHtmlEntities(descMatch?.[1] || '').slice(0, 420);
    const parsedTs = Date.parse(decodeHtmlEntities(dateMatch?.[1] || ''));

    if (!title || !/^https:\/\//i.test(linkRaw)) continue;

    try {
      const parsedUrl = new URL(linkRaw);
      if (parsedUrl.protocol !== 'https:') continue;
    } catch {
      continue;
    }

    const publishedAt = Number.isNaN(parsedTs)
      ? new Date().toISOString()
      : new Date(parsedTs).toISOString();

    const urlHash = createHash('sha256').update(linkRaw).digest('hex').slice(0, 16);
    items.push({
      id: `live-${feed.id}-${urlHash}`,
      title,
      summaryDe: summaryDe || 'Offizielle Meldung – vollständigen Originalartikel direkt bei der Quelle lesen.',
      category: classifyNewsCategory(title, summaryDe, feed.defaultCategory),
      sourceName: feed.sourceName,
      sourceUrl: linkRaw,
      publishedAt,
      isLiveFeed: true,
      published: true,
    });
  }

  return items;
}

async function fetchSingleOfficialFeed(feed: OfficialFeedSpec): Promise<DeutschlandNewsArticle[]> {
  const parsed = new URL(feed.url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== feed.allowedHost) {
    return [];
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    const resp = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'GoGermany-DeutschlandZentrum/1.0 (+https://gogermany.club)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
      },
    });
    if (!resp.ok) return [];
    const text = await resp.text();
    if (text.length > 2_000_000) return [];
    return parseRssOrAtomXml(text, feed);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchOfficialGermanNews(forceRefresh = false): Promise<{
  articles: DeutschlandNewsArticle[];
  liveCount: number;
  fetchedAt: string;
}> {
  const now = Date.now();
  if (!forceRefresh && newsCache && now - newsCache.fetchedAt < NEWS_CACHE_TTL_MS) {
    return {
      articles: newsCache.articles,
      liveCount: newsCache.liveCount,
      fetchedAt: new Date(newsCache.fetchedAt).toISOString(),
    };
  }

  const results = await Promise.all(OFFICIAL_RSS_FEEDS.map((f) => fetchSingleOfficialFeed(f)));
  const liveArticles = results.flat();

  const seenUrls = new Set<string>();
  const merged: DeutschlandNewsArticle[] = [];

  for (const item of [...liveArticles, ...CURATED_OFFICIAL_NEWS]) {
    const key = item.sourceUrl.trim().toLowerCase();
    if (seenUrls.has(key)) continue;
    seenUrls.add(key);
    merged.push(item);
  }

  merged.sort((a, b) => Date.parse(b.publishedAt || '0') - Date.parse(a.publishedAt || '0'));

  newsCache = {
    fetchedAt: now,
    articles: merged,
    liveCount: liveArticles.length,
  };

  return {
    articles: merged,
    liveCount: liveArticles.length,
    fetchedAt: new Date(now).toISOString(),
  };
}

/* ============================================================================
 * 2. AI NEWS SUMMARY (CLEARLY MARKED AS AI SUMMARY)
 * ============================================================================ */

export async function summarizeNewsWithAi(input: {
  title: string;
  summary: string;
  sourceName: string;
  lang: DeutschlandLang;
}): Promise<{ summaryText: string; keyTakeaways: string[]; disclaimer: string }> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  const langLabel =
    input.lang === 'ar'
      ? 'Arabisch (Hocharabisch, leicht verständlich)'
      : input.lang === 'fr'
        ? 'Französisch'
        : input.lang === 'en'
          ? 'Englisch'
          : 'Deutsch';

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: [
        `Fasse diese offizielle Deutschland-Meldung sachlich und leicht verständlich auf ${langLabel} für Menschen zusammen, die sich für Ausbildung, Arbeit, Studium oder Leben in Deutschland interessieren. Erfinde KEINE zusätzlichen Fakten oder Zahlen, die nicht im Ausgangstext stehen.`,
        `Quelle: ${input.sourceName}`,
        `Titel: ${input.title}`,
        `Inhalt: ${input.summary}`,
      ].join('\n'),
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryText: { type: Type.STRING },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['summaryText', 'keyTakeaways'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as {
      summaryText?: string;
      keyTakeaways?: string[];
    };

    return {
      summaryText: (parsed.summaryText || input.summary).trim(),
      keyTakeaways: Array.isArray(parsed.keyTakeaways)
        ? parsed.keyTakeaways.slice(0, 4).map((t) => String(t).trim()).filter(Boolean)
        : [],
      disclaimer:
        'KI-Zusammenfassung auf Basis der Originalquelle. Maßgeblich ist stets der Originalartikel.',
    };
  } catch (err) {
    throw mapGeminiError(err, 'Die KI-Zusammenfassung konnte gerade nicht erstellt werden.');
  }
}

/* ============================================================================
 * 3. APPLICATION DOCUMENT GENERATOR & PROOFREADER (NEVER INVENTS FACTS)
 * ============================================================================ */

const DOC_TYPE_LABELS: Record<ApplicationDocumentType, string> = {
  'lebenslauf-tabellarisch': 'Tabellarischer Lebenslauf (deutscher Standard)',
  'lebenslauf-europass': 'Europass-Lebenslauf (strukturiert auf Deutsch)',
  anschreiben: 'Professionelles Bewerbungsanschreiben (DIN 5008)',
  'motivationsschreiben-ausbildung': 'Motivationsschreiben für eine Ausbildung in Deutschland',
  'motivationsschreiben-studium': 'Motivationsschreiben für ein Studium in Deutschland',
  'motivationsschreiben-arbeit': 'Motivationsschreiben für eine Arbeitsstelle in Deutschland',
  'motivationsschreiben-visum': 'Motivationsschreiben für einen Visumantrag (Botschaft)',
  'motivationsschreiben-anerkennung': 'Begleit- & Motivationsschreiben für Berufsanerkennung',
  'bewerbung-ausbildung': 'Vollständiges Bewerbungsschreiben für einen Ausbildungsplatz',
  'bewerbung-arbeit': 'Bewerbungsschreiben für eine qualifizierte Arbeitsstelle',
  'bewerbung-praktikum': 'Bewerbungsschreiben für ein Praktikum in Deutschland',
  'bewerbung-studium': 'Bewerbungsschreiben für eine Hochschule / Studienkolleg',
  'bewerbungs-email': 'Professionelle Bewerbungs-E-Mail (Betreff + kurzer, klarer Text)',
  initiativbewerbung: 'Überzeugende Initiativbewerbung auf Deutsch',
  deckblatt: 'Professionelles Bewerbungs-Deckblatt (Struktur & Kurzprofil)',
  vorstellungsgespraech: 'Persönlicher Leitfaden & Selbstpräsentation für das Vorstellungsgespräch',
};

export async function generateApplicationDocumentWithAi(input: {
  docType: ApplicationDocumentType;
  profile: ApplicantProfileInput;
  lang: DeutschlandLang;
}): Promise<{ title: string; content: string; tipsDe: string[] }> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);
  const label = DOC_TYPE_LABELS[input.docType] || 'Bewerbungsdokument auf Deutsch';

  const userFacts = [
    `Dokumenttyp: ${label}`,
    `Name: ${input.profile.fullName || '[Bitte ergänzen: Vor- und Nachname]'}`,
    `E-Mail: ${input.profile.email || '[Bitte ergänzen: E-Mail]'}`,
    `Telefon: ${input.profile.phone || '[Bitte ergänzen: Telefonnummer]'}`,
    `Wohnort / Land: ${input.profile.cityCountry || '[Bitte ergänzen: Stadt, Land]'}`,
    input.profile.birthDate ? `Geburtsdatum: ${input.profile.birthDate}` : '',
    input.profile.nationality ? `Staatsangehörigkeit: ${input.profile.nationality}` : '',
    `Zielposition / Studiengang / Zweck: ${input.profile.targetPosition || '[Bitte ergänzen: Zielberuf / Studiengang]'}`,
    `Zielunternehmen / Hochschule / Botschaft: ${input.profile.targetOrganization || '[Bitte ergänzen: Zielorganisation]'}`,
    `Deutschkenntnisse: ${input.profile.germanLevel || '[Bitte ergänzen: Deutsch-Niveau]'}`,
    `Weitere Sprachen: ${input.profile.otherLanguages || '[Optional ergänzen]'}`,
    `Schulbildung / Studium / Ausbildung:\n${input.profile.education || '[Bitte ergänzen: Abschlüsse mit Zeitraum]'}`,
    `Berufserfahrung / Praktika:\n${input.profile.experience || '[Bitte ergänzen: Praktika oder Berufserfahrung]'}`,
    `Kenntnisse & Stärken:\n${input.profile.skills || '[Bitte ergänzen: Fachliche und persönliche Stärken]'}`,
    `Persönliche Motivation:\n${input.profile.motivationPoints || '[Bitte ergänzen: Warum dieses Ziel / Deutschland?]'}`,
    input.profile.jobAdText
      ? `Stellenanzeige / Ausschreibung zur Anpassung:\n${input.profile.jobAdText.slice(0, 2200)}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: [
        'Du bist ein erfahrener deutscher Bewerbungscoach bei GoGermany – Prof. Khalid.',
        'Erstelle das angeforderte Bewerbungsdokument auf exzellentem, professionellem, natürlichem Deutsch nach deutschem Bewerbungsstandard.',
        'STRENGE WAHRHEITSREGEL: Erfinde NIEMALS Abschlüsse, Arbeitgeber, Jahreszahlen, Zertifikate, Adressen oder Berufserfahrungen, die der Nutzer nicht angegeben hat! Wo eine Angabe fehlt, schreibe exakt einen klaren Platzhalter wie [Bitte ergänzen: ...].',
        'Nutze klares, übersichtliches Textformat mit klaren Abschnittsüberschriften, ohne Markdown-Sternchen (**), damit der Text direkt in Word (.docx) und PDF sauber aussieht.',
        '',
        userFacts,
      ].join('\n'),
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            tipsDe: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['title', 'content', 'tipsDe'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as {
      title?: string;
      content?: string;
      tipsDe?: string[];
    };

    if (!parsed.content || parsed.content.trim().length < 20) {
      throw new AssistantApiError(502, 'Das Dokument konnte nicht vollständig generiert werden.');
    }

    return {
      title: (parsed.title || label).trim(),
      content: parsed.content.trim(),
      tipsDe: Array.isArray(parsed.tipsDe)
        ? parsed.tipsDe.slice(0, 5).map((t) => String(t).trim()).filter(Boolean)
        : [],
    };
  } catch (err) {
    throw mapGeminiError(err, 'Das Bewerbungsdokument konnte gerade nicht erstellt werden.');
  }
}

export async function proofreadDocumentWithAi(input: {
  content: string;
  docType: string;
}): Promise<{
  improvedContent: string;
  summaryDe: string;
  corrections: { original: string; corrected: string; reasonDe: string }[];
}> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: [
        'Prüfe das folgende deutsche Bewerbungsdokument sorgfältig auf Rechtschreibung, Grammatik, Zeichensetzung, höflichen formellen Stil und Klarheit.',
        'WICHTIG: Verändere KEINE persönlichen Fakten, Namen, Daten oder Abschlüsse des Nutzers. Erfinde nichts hinzu.',
        `Dokumenttyp: ${input.docType}`,
        '',
        'TEXT:',
        input.content.slice(0, 8000),
      ].join('\n'),
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            improvedContent: { type: Type.STRING },
            summaryDe: { type: Type.STRING },
            corrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  corrected: { type: Type.STRING },
                  reasonDe: { type: Type.STRING },
                },
                required: ['original', 'corrected', 'reasonDe'],
              },
            },
          },
          required: ['improvedContent', 'summaryDe', 'corrections'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as {
      improvedContent?: string;
      summaryDe?: string;
      corrections?: { original: string; corrected: string; reasonDe: string }[];
    };

    return {
      improvedContent: (parsed.improvedContent || input.content).trim(),
      summaryDe: (parsed.summaryDe || 'Sprachprüfung abgeschlossen.').trim(),
      corrections: Array.isArray(parsed.corrections) ? parsed.corrections.slice(0, 12) : [],
    };
  } catch (err) {
    throw mapGeminiError(err, 'Die Grammatik- und Stilprüfung konnte gerade nicht ausgeführt werden.');
  }
}

/* ============================================================================
 * 4. PERSONAL DEUTSCHLAND-ASSISTENT (WITH GOOGLE SEARCH GROUNDING & CITATIONS)
 * ============================================================================ */

export interface DeutschlandAssistantSource {
  title: string;
  url: string;
}

export async function askDeutschlandAssistant(input: {
  question: string;
  history: { role: 'user' | 'model'; text: string }[];
  userContext: {
    goal?: string;
    originCountry?: string;
    germanLevel?: string;
  };
  lang: DeutschlandLang;
}): Promise<{
  answer: string;
  sources: DeutschlandAssistantSource[];
  disclaimerDe: string;
}> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  const systemInstruction = [
    'Du bist der offizielle Persönliche Deutschland-Assistent von "GoGermany – Dein Weg nach Deutschland" (Leitung: Prof. Khalid).',
    'Du unterstützt Menschen aus Marokko und weltweit bei Fragen zu Ausbildung, Arbeit, Studium, Visum, Chancenkarte (§ 20a), Anerkennung (anabin/ZAB/IHK/HWK), Bewerbung, Leben in Deutschland und deutschen Behörden.',
    'SPRACHREGEL: Antworte in der Sprache der Nutzerfrage (Deutsch, Arabisch, marokkanisches Darija, Französisch oder Englisch). Wenn der Nutzer ein anderes UI-Profil gewählt hat, bleibe dennoch natürlich in der Sprache seiner Frage.',
    'STRENGE SERIOSITÄTS- & WAHRHEITSREGELN:',
    '1. Nutze die Google-Suche für aktuelle offizielle Bestimmungen (bevorzuge Make it in Germany, Auswärtiges Amt, Deutsche Botschaft Rabat, Bundesagentur für Arbeit, DAAD, anabin, anerkennung-in-deutschland.de, BAMF).',
    '2. Erfinde NIEMALS Visumgarantien, inoffizielle Gebühren, falsche Gehalts- oder Sperrkontobeträge. Wenn ein aktueller Betrag oder eine Botschaftsregel je nach Stichtag variiert, sage klar, dass der Nutzer den aktuellen Wert direkt auf der offiziellen Botschafts- oder Behördenseite prüfen muss.',
    '3. Strukturiere Antworten klar als Schritt-für-Schritt-Orientierung mit konkreten nächsten Schritten.',
    '4. Weise bei rechtlichen, steuerlichen oder behördlichen Fragen sachlich darauf hin, dass dies eine allgemeine Orientierung und keine verbindliche Rechtsberatung ist.',
    '',
    `NUTZERKONTEXT: Ziel=${input.userContext.goal || 'Offen'}, Herkunftsland=${input.userContext.originCountry || 'Marokko / International'}, Deutschkenntnisse=${input.userContext.germanLevel || 'unbekannt'}, UI-Sprache=${input.lang}.`,
  ].join('\n');

  const safeHistory = input.history
    .slice(-8)
    .filter((m) => m.text && m.text.trim().length > 0)
    .map((m) => ({
      role: m.role,
      parts: [{ text: m.text.trim().slice(0, 1800) }],
    }));

  const contents = [
    ...safeHistory,
    { role: 'user' as const, parts: [{ text: input.question.trim().slice(0, 2000) }] },
  ];

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const answer = (response.text || '').trim();
    if (!answer) {
      throw new AssistantApiError(502, 'Der Deutschland-Assistent hat keine Antwort geliefert.');
    }

    const rawChunks =
      (
        response.candidates?.[0] as
          | {
              groundingMetadata?: {
                groundingChunks?: { web?: { uri?: string; title?: string } }[];
              };
            }
          | undefined
      )?.groundingMetadata?.groundingChunks ?? [];

    const seen = new Set<string>();
    const sources: DeutschlandAssistantSource[] = [];
    for (const chunk of rawChunks) {
      const uri = chunk?.web?.uri?.trim();
      const title = chunk?.web?.title?.trim() || uri || '';
      if (!uri || !/^https?:\/\//i.test(uri) || seen.has(uri)) continue;
      seen.add(uri);
      sources.push({ title: title.slice(0, 140), url: uri });
      if (sources.length >= 6) break;
    }

    return {
      answer,
      sources,
      disclaimerDe:
        'Hinweis: Allgemeine Orientierung durch den GoGermany Deutschland-Assistenten – keine Rechtsberatung und keine Garantie für Visum- oder Behördenentscheidungen.',
    };
  } catch (err) {
    throw mapGeminiError(
      err,
      'Der Persönliche Deutschland-Assistent ist gerade vorübergehend nicht erreichbar.'
    );
  }
}

export interface CareerCoverLetterAiInput {
  applicationType: 'ausbildung' | 'studium' | 'arbeitsplatz';
  applicantName: string;
  targetRole: string;
  targetOrganization: string;
  contactPerson?: string;
  previousExperience?: string;
  languageLevel?: string;
  personalMotivation?: string;
}

export async function generateDin5008CoverLetterWithAi(
  input: CareerCoverLetterAiInput
): Promise<{
  subject: string;
  salutation: string;
  bodyText: string;
  closing: string;
  tipsDe: string[];
}> {
  const apiKey = requireGeminiKey();
  const ai = createGeminiClient(apiKey);

  const typeLabel =
    input.applicationType === 'studium'
      ? 'Studium / Studienkolleg in Deutschland'
      : input.applicationType === 'arbeitsplatz'
        ? 'Direkter Arbeitsplatz / Fachkraft in Deutschland'
        : 'Ausbildung in Deutschland';

  const prompt = [
    'Du bist ein erfahrener deutscher Bewerbungsberater (GoGermany – Prof. Khalid).',
    'Erstelle ein individuell formuliertes, druckreifes deutsches Motivationsschreiben / Anschreiben nach DIN-5008-Standard.',
    'WICHTIGE REGELN:',
    '1. Schreibe auf exzellentem, natürlichem, höflichem und überzeugendem Geschäftsdeutsch (ohne Floskeln, ohne Markdown-Sternchen **).',
    '2. STRENGE WAHRHEITSREGEL: Erfinde NIEMALS Abschlüsse, Arbeitgeber, Jahreszahlen oder Zertifikate, die nicht im Nutzerprofil stehen.',
    '3. Gliedere bodyText in 4 klare, gut lesbare Absätze (getrennt durch doppelte Zeilenumbrüche \\n\\n): Einstieg & Ziel, bisherige Erfahrungen & Stärken, persönliche Motivation & Sprachniveau, höflicher Abschluss mit Gesprächswunsch.',
    '4. Der erste Satz nach der Anrede beginnt im Deutschen mit kleinem Anfangsbuchstaben (außer es ist ein Nomen oder "Ich").',
    '5. Gib als salutation bei leerer Ansprechperson "Sehr geehrte Damen und Herren," aus, bei "Frau ..." "Sehr geehrte Frau ...,", bei "Herr ..." "Sehr geehrter Herr ...,". ',
    '',
    `Bewerbungstyp: ${typeLabel}`,
    `Name des Bewerbers: ${input.applicantName}`,
    `Gewünschter Beruf / Studiengang: ${input.targetRole}`,
    `Unternehmen / Klinik / Hochschule in Deutschland: ${input.targetOrganization}`,
    input.contactPerson ? `Ansprechperson: ${input.contactPerson}` : 'Ansprechperson: nicht angegeben',
    `Sprachniveau: ${input.languageLevel || 'Deutsch B2'}`,
    `Bisherige Erfahrungen: ${input.previousExperience || 'keine konkreten Details angegeben'}`,
    `Persönliche Motivation: ${input.personalMotivation || 'großes Interesse an einer fundierten Perspektive in Deutschland'}`,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            salutation: { type: Type.STRING },
            bodyText: { type: Type.STRING },
            closing: { type: Type.STRING },
            tipsDe: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['subject', 'salutation', 'bodyText', 'closing', 'tipsDe'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}') as {
      subject?: string;
      salutation?: string;
      bodyText?: string;
      closing?: string;
      tipsDe?: string[];
    };

    if (!parsed.bodyText || parsed.bodyText.trim().length < 80) {
      throw new AssistantApiError(
        502,
        'Das Motivationsschreiben konnte nicht vollständig erzeugt werden.'
      );
    }

    return {
      subject: (parsed.subject || `Bewerbung als ${input.targetRole}`).trim(),
      salutation: (parsed.salutation || 'Sehr geehrte Damen und Herren,').trim(),
      bodyText: parsed.bodyText.trim(),
      closing: (parsed.closing || 'Mit freundlichen Grüßen').trim(),
      tipsDe: Array.isArray(parsed.tipsDe)
        ? parsed.tipsDe.slice(0, 4).map((t) => String(t).trim()).filter(Boolean)
        : [],
    };
  } catch (err) {
    throw mapGeminiError(
      err,
      'Der KI-Motivationsbrief-Generator ist gerade vorübergehend nicht erreichbar.'
    );
  }
}


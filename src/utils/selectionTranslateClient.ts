import {
  buildAssistantTranslationPrompt,
  buildMyMemoryUrl,
  normalizeSelectedText,
  parseMyMemoryResponse,
  parseSelectionTranslationJson,
  resolveSelectionTranslateApiUrl,
  type SelectionTranslationResult,
  type TranslationTargetLang,
} from './selectionTranslateLogic';

function createTimeoutSignal(
  timeoutMs: number,
  externalSignal?: AbortSignal
): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      globalThis.clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    },
  };
}

/**
 * Tier 1: Dedicated Gemini translation endpoint (/api/ai/translate-selection)
 * via the integrated server or GoGermany's Cloud Run backend.
 */
async function tryDedicatedTranslationEndpoint(
  cleanedText: string,
  targetLang: TranslationTargetLang,
  externalSignal?: AbortSignal
): Promise<SelectionTranslationResult | null> {
  const { signal, cleanup } = createTimeoutSignal(11_000, externalSignal);
  try {
    const res = await fetch(
      resolveSelectionTranslateApiUrl('/api/ai/translate-selection'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanedText, targetLang }),
        signal,
      }
    );

    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;

    const data = (await res.json().catch(() => null)) as {
      result?: Partial<SelectionTranslationResult>;
    } | null;

    const rawResult = data?.result;
    if (!rawResult || typeof rawResult.translation !== 'string' || !rawResult.translation.trim()) {
      return null;
    }

    const meaning = (rawResult.meaning || rawResult.meaningExplanation || '').trim();
    return {
      sourceText: cleanedText,
      targetLang,
      translation: rawResult.translation.trim(),
      meaning,
      meaningExplanation: meaning,
      wordType: rawResult.wordType?.trim() || undefined,
      article: rawResult.article?.trim() || undefined,
      forms: rawResult.forms?.trim() || undefined,
      provider: rawResult.provider || 'gemini',
      cached: Boolean(rawResult.cached),
    };
  } catch {
    return null;
  } finally {
    cleanup();
  }
}

/**
 * Tier 2: Existing Deutschland-Assistent endpoint (/api/deutschland/assistant)
 * on the same Cloud Run backend — guarantees Gemini translation + grammar meaning
 * even if the live Cloud Run container has not yet deployed /api/ai/translate-selection.
 */
async function tryDeutschlandAssistantEndpoint(
  cleanedText: string,
  targetLang: TranslationTargetLang,
  externalSignal?: AbortSignal
): Promise<SelectionTranslationResult | null> {
  const { signal, cleanup } = createTimeoutSignal(12_000, externalSignal);
  try {
    const res = await fetch(
      resolveSelectionTranslateApiUrl('/api/deutschland/assistant'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: buildAssistantTranslationPrompt(cleanedText, targetLang),
          history: [],
          userContext: { germanLevel: 'B1' },
          lang: targetLang,
        }),
        signal,
      }
    );

    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;

    const data = (await res.json().catch(() => null)) as { answer?: string } | null;
    if (!data?.answer) return null;

    return parseSelectionTranslationJson(data.answer, cleanedText, targetLang, 'assistant');
  } catch {
    return null;
  } finally {
    cleanup();
  }
}

/**
 * Tier 3: Direct browser fallback via free MyMemory API (de|ar and de|fr)
 * so learners ALWAYS receive an instant translation even if Gemini/Cloud Run is unreachable.
 */
async function tryMyMemoryBrowserFallback(
  cleanedText: string,
  targetLang: TranslationTargetLang,
  externalSignal?: AbortSignal
): Promise<SelectionTranslationResult | null> {
  const { signal, cleanup } = createTimeoutSignal(9_000, externalSignal);
  try {
    const res = await fetch(buildMyMemoryUrl(cleanedText, targetLang), {
      method: 'GET',
      signal,
    });
    if (!res.ok) return null;
    const payload = await res.json().catch(() => null);
    return parseMyMemoryResponse(payload, cleanedText, targetLang);
  } catch {
    return null;
  } finally {
    cleanup();
  }
}

/**
 * Multi-tier resilient translation loader for Markieren & Verstehen:
 * 1) Dedicated Gemini endpoint (/api/ai/translate-selection) on integrated/Cloud Run backend
 * 2) Existing Deutschland-Assistent Gemini endpoint (/api/deutschland/assistant)
 * 3) Direct browser MyMemory API fallback (https://api.mymemory.translated.net/get?q=...&langpair=de|ar|fr)
 */
export async function fetchSelectionTranslationWithFallback(
  text: string,
  targetLang: TranslationTargetLang,
  externalSignal?: AbortSignal
): Promise<SelectionTranslationResult> {
  const cleanedText = normalizeSelectedText(text);
  if (!cleanedText) {
    throw new Error('Bitte markieren Sie mindestens ein deutsches Wort oder einen Satz.');
  }

  // Tier 1: Dedicated Gemini selection-translate route
  const tier1 = await tryDedicatedTranslationEndpoint(cleanedText, targetLang, externalSignal);
  if (externalSignal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
  if (tier1) {
    return tier1;
  }

  // Tier 2: Existing Deutschland-Assistent Gemini route on the same Cloud Run backend
  const tier2 = await tryDeutschlandAssistantEndpoint(cleanedText, targetLang, externalSignal);
  if (externalSignal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
  if (tier2) {
    return tier2;
  }

  // Tier 3: Direct free MyMemory translation API in the browser
  const tier3 = await tryMyMemoryBrowserFallback(cleanedText, targetLang, externalSignal);
  if (externalSignal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }
  if (tier3) {
    return tier3;
  }

  throw new Error(
    'Keine Internetverbindung zur Übersetzung. Bitte prüfen Sie Ihre Verbindung und tippen Sie auf „Erneut versuchen“.'
  );
}

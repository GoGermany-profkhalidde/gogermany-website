import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  OesdB1GeneratedWorksheet,
  OesdB1ModuleId,
  OesdB1PartKey,
} from '../types/oesdB1Library.ts';
import { validateOesdB1WorksheetShape } from './oesdB1LibraryLogic.ts';

export interface OesdB1WorksheetCacheKey {
  exam: 'oesd';
  level: 'B1';
  module: OesdB1ModuleId;
  part: OesdB1PartKey;
  topicId: string;
}

const LOCAL_CACHE_PREFIX = 'gg_oesd_ws_cache_v1:';
const LOCAL_CACHE_INDEX_KEY = 'gg_oesd_ws_cache_index_v1';
const MAX_LOCAL_CACHE_ENTRIES = 40;
const SUPABASE_CACHE_TABLE = 'oesd_worksheets_cache';

const memoryCache = new Map<string, OesdB1GeneratedWorksheet>();
let cachedSupabaseClient: SupabaseClient | null | undefined;

export function buildOesdB1CacheKey(key: OesdB1WorksheetCacheKey): string {
  return `${key.exam}:${key.level}:${key.module}:${key.part}:${key.topicId}`;
}

function toStorageKey(canonicalKey: string): string {
  return `${LOCAL_CACHE_PREFIX}${canonicalKey}`;
}

function getSafeLocalStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return (globalThis as { localStorage?: Storage }).localStorage ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

export function readWorksheetFromMemoryOrLocal(
  key: OesdB1WorksheetCacheKey,
  storageOverride?: Storage | null
): OesdB1GeneratedWorksheet | null {
  const canonical = buildOesdB1CacheKey(key);
  const fromMemory = memoryCache.get(canonical);
  if (fromMemory && !storageOverride) {
    return fromMemory;
  }

  const storage = storageOverride !== undefined ? storageOverride : getSafeLocalStorage();
  if (!storage) return fromMemory ?? null;

  try {
    const raw = storage.getItem(toStorageKey(canonical));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!validateOesdB1WorksheetShape(parsed)) {
      storage.removeItem(toStorageKey(canonical));
      return null;
    }
    memoryCache.set(canonical, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function writeWorksheetToLocalCache(
  key: OesdB1WorksheetCacheKey,
  worksheet: OesdB1GeneratedWorksheet,
  storageOverride?: Storage | null
): void {
  const canonical = buildOesdB1CacheKey(key);
  memoryCache.set(canonical, worksheet);

  const storage = storageOverride !== undefined ? storageOverride : getSafeLocalStorage();
  if (!storage) return;

  try {
    let index: string[] = [];
    const rawIndex = storage.getItem(LOCAL_CACHE_INDEX_KEY);
    if (rawIndex) {
      const parsedIndex = JSON.parse(rawIndex) as unknown;
      if (Array.isArray(parsedIndex)) {
        index = parsedIndex.filter((v): v is string => typeof v === 'string' && v !== canonical);
      }
    }
    index.push(canonical);

    while (index.length > MAX_LOCAL_CACHE_ENTRIES) {
      const evicted = index.shift();
      if (evicted) {
        storage.removeItem(toStorageKey(evicted));
      }
    }

    storage.setItem(toStorageKey(canonical), JSON.stringify(worksheet));
    storage.setItem(LOCAL_CACHE_INDEX_KEY, JSON.stringify(index));
  } catch {
    // Quota exceeded or restricted storage: evict oldest entries once and retry
    try {
      const rawIndex = storage.getItem(LOCAL_CACHE_INDEX_KEY);
      const parsedIndex = rawIndex ? (JSON.parse(rawIndex) as string[]) : [];
      const trimmed = Array.isArray(parsedIndex) ? parsedIndex.slice(-10) : [];
      if (Array.isArray(parsedIndex)) {
        for (const oldKey of parsedIndex.slice(0, Math.max(0, parsedIndex.length - 10))) {
          storage.removeItem(toStorageKey(oldKey));
        }
      }
      trimmed.push(canonical);
      storage.setItem(toStorageKey(canonical), JSON.stringify(worksheet));
      storage.setItem(LOCAL_CACHE_INDEX_KEY, JSON.stringify(trimmed));
    } catch {
      // Memory cache still holds the entry
    }
  }
}

export function clearMemoryWorksheetCache(): void {
  memoryCache.clear();
}

function getOptionalSupabaseClient(): SupabaseClient | null {
  if (cachedSupabaseClient !== undefined) {
    return cachedSupabaseClient;
  }

  try {
    const metaEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
    const url = metaEnv?.VITE_SUPABASE_URL?.trim();
    const anonKey = metaEnv?.VITE_SUPABASE_ANON_KEY?.trim();
    if (!url || !anonKey) {
      cachedSupabaseClient = null;
      return null;
    }
    cachedSupabaseClient = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return cachedSupabaseClient;
  } catch {
    cachedSupabaseClient = null;
    return null;
  }
}

export async function readWorksheetFromOptionalSupabase(
  key: OesdB1WorksheetCacheKey
): Promise<OesdB1GeneratedWorksheet | null> {
  const client = getOptionalSupabaseClient();
  if (!client) return null;

  const canonical = buildOesdB1CacheKey(key);
  try {
    const { data, error } = await client
      .from(SUPABASE_CACHE_TABLE)
      .select('payload')
      .eq('cache_key', canonical)
      .maybeSingle();

    if (error || !data?.payload) return null;
    if (!validateOesdB1WorksheetShape(data.payload)) return null;
    writeWorksheetToLocalCache(key, data.payload);
    return data.payload;
  } catch {
    return null;
  }
}

export async function writeWorksheetToOptionalSupabase(
  key: OesdB1WorksheetCacheKey,
  worksheet: OesdB1GeneratedWorksheet
): Promise<void> {
  const client = getOptionalSupabaseClient();
  if (!client) return;

  const canonical = buildOesdB1CacheKey(key);
  try {
    await client.from(SUPABASE_CACHE_TABLE).upsert(
      {
        cache_key: canonical,
        exam: key.exam,
        level: key.level,
        module: key.module,
        part: key.part,
        topic_id: key.topicId,
        payload: worksheet,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'cache_key' }
    );
  } catch {
    // Optional remote cache failure must never disrupt UX
  }
}

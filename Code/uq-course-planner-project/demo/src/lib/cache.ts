// Lightweight in-memory cache with optional localStorage backing and SWR semantics
// All code is written in English for clarity and collaboration.

type CacheEntry<T> = {
  value: T
  updatedAt: number
  ttlMs: number | null
}

export type CacheOptions = {
  ttlMs?: number | null
  persistKey?: string | null
}

const memoryCache = new Map<string, CacheEntry<unknown>>()

function now(): number {
  return Date.now()
}

function isExpired(entry: CacheEntry<unknown>): boolean {
  if (entry.ttlMs == null) return false
  return now() - entry.updatedAt > entry.ttlMs
}

export function getFromCache<T>(key: string): T | null {
  const entry = memoryCache.get(key) as CacheEntry<T> | undefined
  if (!entry) return null
  if (isExpired(entry)) {
    memoryCache.delete(key)
    return null
  }
  return entry.value
}

export function setCache<T>(key: string, value: T, options?: CacheOptions): void {
  const entry: CacheEntry<T> = {
    value,
    updatedAt: now(),
    ttlMs: options?.ttlMs ?? null,
  }
  memoryCache.set(key, entry)

  if (options?.persistKey) {
    try {
      const payload = JSON.stringify(entry)
      localStorage.setItem(options.persistKey, payload)
    } catch {
      // ignore storage errors
    }
  }
}

export function loadPersistentCache<T>(persistKey: string, key: string): T | null {
  try {
    const raw = localStorage.getItem(persistKey)
    if (!raw) return null
    const entry = JSON.parse(raw) as CacheEntry<T>
    // Rehydrate to memory cache
    memoryCache.set(key, entry)
    if (isExpired(entry)) {
      memoryCache.delete(key)
      return null
    }
    return entry.value
  } catch {
    return null
  }
}

// Stale-While-Revalidate fetch wrapper
export async function swrFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  options?: CacheOptions
): Promise<{ data: T | null; promise: Promise<T> }> {
  const cached = getFromCache<T>(key)
  const revalidatePromise = (async () => {
    const fresh = await fetcher()
    setCache(key, fresh, options)
    return fresh
  })()
  return { data: cached ?? null, promise: revalidatePromise }
}



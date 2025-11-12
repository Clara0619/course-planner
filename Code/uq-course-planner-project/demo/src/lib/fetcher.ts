// Typed fetch helpers with JSON parsing, error handling and caching hooks

export type JsonFetchOptions = {
  signal?: AbortSignal
  headers?: Record<string, string>
}

export async function fetchJson<T>(url: string, options?: JsonFetchOptions): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/json',
      ...(options?.headers ?? {}),
    },
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Request failed (${res.status}): ${text || res.statusText}`)
  }
  return (await res.json()) as T
}



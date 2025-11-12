export function safeParseJson<T = unknown>(text: string, fallback: T): T {
  try {
    return JSON.parse(text) as T
  } catch {
    return fallback
  }
}

export function safeStringify(value: unknown): string {
  try {
    return JSON.stringify(value)
  } catch {
    return '""'
  }
}



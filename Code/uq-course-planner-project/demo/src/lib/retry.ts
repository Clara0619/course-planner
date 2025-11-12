export type RetryOptions = {
  retries?: number
  baseDelayMs?: number
  maxDelayMs?: number
  jitter?: boolean
  onRetry?: (attempt: number, error: unknown) => void
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

export async function retry<T>(fn: () => Promise<T>, opts?: RetryOptions): Promise<T> {
  const retries = Math.max(0, opts?.retries ?? 3)
  const base = Math.max(1, opts?.baseDelayMs ?? 200)
  const max = Math.max(base, opts?.maxDelayMs ?? 4000)
  const jitter = opts?.jitter ?? true

  let attempt = 0
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      return await fn()
    } catch (e) {
      if (attempt >= retries) throw e
      attempt++
      const backoff = Math.min(max, base * 2 ** (attempt - 1))
      const delay = jitter ? Math.random() * backoff : backoff
      opts?.onRetry?.(attempt, e)
      await sleep(delay)
    }
  }
}



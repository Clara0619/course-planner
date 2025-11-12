import { useCallback, useRef } from 'react'

// Prefetch a dynamic import when the user hovers or focuses an element.
export function usePrefetchOnHover<T>(importer: () => Promise<T>, delayMs = 80) {
  const timer = useRef<number | null>(null)
  const started = useRef(false)

  const start = useCallback(() => {
    if (started.current) return
    started.current = true
    importer().catch(() => {
      // ignore failures; this is a best-effort prefetch
    })
  }, [importer])

  const onEnter = useCallback(() => {
    if (timer.current) return
    timer.current = window.setTimeout(start, delayMs)
  }, [delayMs, start])

  const onLeave = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }
  }, [])

  return { onMouseEnter: onEnter, onFocus: onEnter, onMouseLeave: onLeave, onBlur: onLeave }
}



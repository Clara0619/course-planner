import { useEffect, useRef } from 'react'

export function useEventListener<K extends keyof WindowEventMap>(
  target: Window | Document | HTMLElement | null | undefined,
  type: K,
  listener: (ev: WindowEventMap[K]) => any,
  options?: boolean | AddEventListenerOptions
) {
  const saved = useRef(listener)
  saved.current = listener

  useEffect(() => {
    if (!target) return
    const handler = (e: Event) => saved.current(e as WindowEventMap[K])
    target.addEventListener(type, handler as EventListener, options)
    return () => target.removeEventListener(type, handler as EventListener, options)
  }, [target, type, options])
}



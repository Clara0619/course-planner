import { Suspense, useEffect, useState } from 'react'

type Props = {
  fallback: JSX.Element
  minDelayMs?: number
  children: React.ReactNode
}

// Suspense wrapper that keeps fallback on screen for a minimum time to avoid UI flicker.
export function StableSuspense({ fallback, minDelayMs = 120, children }: Props) {
  const [showFallback, setShowFallback] = useState(true)
  useEffect(() => {
    const id = setTimeout(() => setShowFallback(false), minDelayMs)
    return () => clearTimeout(id)
  }, [minDelayMs])
  return <Suspense fallback={showFallback ? fallback : null}>{children}</Suspense>
}



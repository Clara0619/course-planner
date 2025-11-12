import { useRef } from 'react'

function shallowEqual(a: any, b: any): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false
  const aKeys = Object.keys(a)
  const bKeys = Object.keys(b)
  if (aKeys.length !== bKeys.length) return false
  for (const k of aKeys) {
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false
    if (!Object.is(a[k], b[k])) return false
  }
  return true
}

export function useShallowMemo<T>(value: T): T {
  const ref = useRef<T>(value)
  if (!shallowEqual(ref.current, value)) {
    ref.current = value
  }
  return ref.current
}



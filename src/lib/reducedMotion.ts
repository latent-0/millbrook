import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'
let preference: MediaQueryList | undefined

function mediaQuery() {
  return (preference ??= window.matchMedia(QUERY))
}

function subscribe(onChange: () => void) {
  const query = mediaQuery()
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && mediaQuery().matches
}

const serverSnapshot = () => false
const motionAllowed = () => !prefersReducedMotion()

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, prefersReducedMotion, serverSnapshot)
}

export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, motionAllowed, serverSnapshot)
}

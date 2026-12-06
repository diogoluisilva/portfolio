import { useEffect } from 'react'

/** Calls `onEscape` when Escape is pressed, only while `enabled` is true. */
export function useEscapeKey(enabled, onEscape) {
  useEffect(() => {
    if (!enabled) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onEscape()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enabled, onEscape])
}

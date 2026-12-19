import { useCallback, useEffect, useState } from 'react'

// Copy to clipboard. `copied` stays true for a moment so the button can say "Copied!".
export function useClipboard(resetAfter = 2000) {
  const [copied, setCopied] = useState(false)

  // reset it
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), resetAfter)
    return () => clearTimeout(timer)
  }, [copied, resetAfter])

  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      return true
    } catch {
      return false
    }
  }, [])

  return { copied, copy }
}

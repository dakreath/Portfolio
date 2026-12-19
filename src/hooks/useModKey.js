import { useEffect, useState } from 'react'

// "⌘" on Macs, "Ctrl" elsewhere. Starts as ⌘ (prerender has no browser) and fixes itself on load.
export function useModKey() {
  const [modKey, setModKey] = useState('⌘')

  useEffect(() => {
    const platform = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent
    if (!/mac|iphone|ipad|ipod/i.test(platform)) setModKey('Ctrl')
  }, [])

  return modKey
}

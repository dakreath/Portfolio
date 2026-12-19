import { useEffect, useState } from 'react'

// Light/dark mode. index.html already picked one before paint (saved choice or device setting),
// this just reads it and toggleTheme() flips + saves it.
export function useTheme() {
  const [theme, setTheme] = useState('dark') // prerender can't know, so default to dark

  // stay in sync with the other toggle (welcome screen + header both have one)
  useEffect(() => {
    const read = () => setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark')
    read()
    window.addEventListener('themechange', read)
    return () => window.removeEventListener('themechange', read)
  }, [])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    document.documentElement.classList.toggle('light', next === 'light')
    // match the phone browser bar
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#fffffe' : '#0f0e17')
    try {
      localStorage.setItem('theme', next)
    } catch {
      // private mode: still switches, just won't be remembered
    }
    window.dispatchEvent(new Event('themechange')) // let the other toggle know
  }

  return { theme, toggleTheme }
}

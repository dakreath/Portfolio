import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion.js'

// Timing for the hero intro, in two passes:
// 1. the cursor types the whole intro fast, but faint, then stops at the end and blinks
// 2. it jumps straight back to the front and walks the same text slowly,
//    bringing each letter to full. At the end it blinks and leaves.
// Plays once, after the welcome screen closes. Skipped with "reduce motion" (?motion=on to preview).
//
// stage: idle → waiting → typing → stopped → revealing → blinking → done
// typed: how many letters pass 1 has typed
// cursor: how many letters pass 2 has brought back to full

const START_AFTER = 400 // ms before typing starts
const TYPE_STEP = 14 // ms per letter in pass 1 (fast)
const STOP_AT_END = 800 // ms the cursor rests at the end before jumping back
const STEP = 42 // ms per letter in pass 2 (slow)
const BLINK_TIME = 1200 // ms of blinking at the end

function stopPending() {
  document.documentElement.classList.remove('hero-intro-pending')
}

export function useHeroIntro(totalLetters) {
  const [stage, setStage] = useState('idle') // matches the prerendered HTML
  const [typed, setTyped] = useState(0)
  const [cursor, setCursor] = useState(0)

  useEffect(() => {
    window.heroIntroStarted = true // for the fallback timer in index.html
    const forcePlay = new URLSearchParams(window.location.search).get('motion') === 'on'
    if (prefersReducedMotion() && !forcePlay) {
      stopPending()
      setStage('done')
      return
    }

    let timer
    let stopped = false
    const wait = (ms) => new Promise((resolve) => (timer = setTimeout(resolve, ms)))

    async function play() {
      setStage('waiting')
      await wait(START_AFTER)

      // pass 1: type everything quickly, faint
      setStage('typing')
      for (let n = 1; n <= totalLetters && !stopped; n++) {
        setTyped(n)
        await wait(TYPE_STEP)
      }
      if (stopped) return

      // stop at the end for a moment
      setStage('stopped')
      await wait(STOP_AT_END)
      if (stopped) return

      // pass 2: jump to the front and walk the same text slowly, bringing each letter to full
      setCursor(0)
      setStage('revealing')
      for (let n = 0; n <= totalLetters && !stopped; n++) {
        setCursor(n)
        await wait(STEP)
      }
      if (stopped) return

      setStage('blinking')
      await wait(BLINK_TIME)
      if (stopped) return
      setStage('done')
      stopPending()
    }

    // wait for the welcome screen, otherwise nobody sees it
    const welcomeShowing = document.documentElement.classList.contains('welcome')
    if (welcomeShowing) window.addEventListener('welcome:closed', play, { once: true })
    else play()

    return () => {
      stopped = true
      clearTimeout(timer)
      window.removeEventListener('welcome:closed', play)
    }
  }, [totalLetters])

  return { stage, typed, cursor }
}

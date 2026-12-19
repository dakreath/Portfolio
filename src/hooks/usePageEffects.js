import { useEffect } from 'react'
import { prefersReducedMotion } from '@/lib/motion.js'

// Small page-wide effects, all off with "reduce motion":
//  - data-reveal: glides up the first time it scrolls into view (--delay to stagger)
//  - .glass: a soft light follows the pointer (or your finger tap on phones)
//  - data-tilt: leans toward the mouse. Mouse only, on phones it just jitters while scrolling.
// Only things below the fold get hidden at first, so nothing can get stuck invisible.
export function usePageEffects() {
  useEffect(() => {
    if (prefersReducedMotion()) return

    // reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.reveal = 'shown'
          observer.unobserve(entry.target) // once is enough
        })
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.dataset.reveal = 'hidden'
        observer.observe(element)
      }
    })

    // light + tilt: one listener for the whole page instead of one per card
    let tilted = null // so I can reset it when the pointer leaves

    function moveLight(event) {
      const glass = event.target.closest?.('.glass')
      if (!glass) return
      const box = glass.getBoundingClientRect()
      glass.style.setProperty('--light-x', `${event.clientX - box.left}px`)
      glass.style.setProperty('--light-y', `${event.clientY - box.top}px`)
    }

    function handlePointerMove(event) {
      moveLight(event)
      if (event.pointerType !== 'mouse') return

      const tilt = event.target.closest?.('[data-tilt]')
      if (tilted && tilted !== tilt) resetTilt()
      if (tilt) {
        const box = tilt.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5 // -0.5 to 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        tilt.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`)
        tilt.style.setProperty('--tilt-y', `${(x * 10).toFixed(2)}deg`)
        tilted = tilt
      }
    }

    function resetTilt() {
      tilted.style.setProperty('--tilt-x', '0deg')
      tilted.style.setProperty('--tilt-y', '0deg')
      tilted = null
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerdown', moveLight, { passive: true }) // phone taps
    return () => {
      observer.disconnect()
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerdown', moveLight)
    }
  }, [])
}

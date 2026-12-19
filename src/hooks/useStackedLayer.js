import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion.js'

// Powers the stacked sections (Layer.jsx).
// Short sheets stick at the top. Tall ones scroll to their bottom first, so nothing gets hidden.
// While the next sheet slides over, --cover goes 0 → 1 and index.css shrinks + darkens this one.
export function useStackedLayer() {
  const ref = useRef(null)
  const [top, setTop] = useState(0)

  useEffect(() => {
    const element = ref.current
    const marker = element.previousElementSibling // the #id marker just before the sheet
    let stickyTop = 0
    let frame = 0

    function measure() {
      stickyTop = Math.min(0, window.innerHeight - element.offsetHeight)
      setTop(stickyTop)
      // shrink toward the visible middle
      element.style.transformOrigin = `50% ${-stickyTop + window.innerHeight / 2}px`
    }

    function updateCover() {
      frame = 0
      if (!marker) return
      const naturalTop = marker.getBoundingClientRect().top // where it'd be without sticky
      const scrolledPastStick = stickyTop - naturalTop // scrolled since it stuck
      const cover = Math.min(1, Math.max(0, scrolledPastStick / window.innerHeight))
      element.style.setProperty('--cover', cover.toFixed(3))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateCover) // once per frame max
    }

    measure()
    const observer = new ResizeObserver(measure) // height changed (fonts, images...)
    observer.observe(element)
    window.addEventListener('resize', measure)

    const animate = !prefersReducedMotion()
    if (animate) {
      updateCover()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { ref, top }
}

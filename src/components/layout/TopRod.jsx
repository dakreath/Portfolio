import { useEffect, useState } from 'react'

// The thin 4-color line around the window.
// It starts along the top, grows down both sides as you scroll, and when the two ends
// meet at the bottom they run straight back to the top. Pure decoration.
// With "reduce motion" it just follows the scroll, no easing.

const INSET = 6 // gap from the window edge (px)
const CORNER = 12 // corner radius (px), kept small
const THICKNESS = 2 // px
const OPACITY = 0.6 // a bit see-through
const START_CORNER = 0.6 // how far round the corners it reaches at the top (0 to 1)
const GLIDE_SECONDS = 0.5 // how long the ends take to catch up (bigger = softer)

// 0 at the top of the page, 1 at the bottom
function scrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  return scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 1
}

// Half the loop: top middle → around one side → bottom middle.
// side is -1 for left, +1 for right. Returns the SVG path and its length.
function halfLoop(width, height, side) {
  const mid = width / 2
  const edgeX = side < 0 ? INSET : width - INSET
  const cornerX = edgeX - side * CORNER // where the straight bits stop
  const top = INSET
  const bottom = height - INSET
  const sweep = side < 0 ? 0 : 1 // arc direction

  const path = [
    `M ${mid} ${top}`,
    `H ${cornerX}`,
    `A ${CORNER} ${CORNER} 0 0 ${sweep} ${edgeX} ${top + CORNER}`,
    `V ${bottom - CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 ${sweep} ${cornerX} ${bottom}`,
    `H ${mid}`,
  ].join(' ')

  const straightTop = Math.abs(mid - cornerX)
  const quarterCircle = (Math.PI * CORNER) / 2
  const straightSide = bottom - top - 2 * CORNER
  const length = 2 * straightTop + 2 * quarterCircle + straightSide

  // what shows before any scrolling: the top edge and part of the corner
  const startLength = straightTop + quarterCircle * START_CORNER

  return { path, length, startLength }
}

function TopRod() {
  const [size, setSize] = useState(null) // null until we're in the browser
  const [progress, setProgress] = useState(0) // 0 to 1

  useEffect(() => {
    // ?motion=on lets me preview it even with "reduce motion" on
    const forceMotion = new URLSearchParams(window.location.search).get('motion') === 'on'
    const reduceMotion = !forceMotion && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let progress = scrollProgress()
    let frame = 0
    let lastTime = 0
    let ranBack = false // set once the ends meet at the bottom

    // Each frame closes part of the gap. Based on elapsed time, so it feels the same
    // on 60Hz and 120Hz screens. Stops requesting frames once nothing moves.
    const tick = (time) => {
      const seconds = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 1 / 60
      lastTime = time
      const share = 1 - Math.exp(-seconds / (GLIDE_SECONDS / 4)) // share of the gap to close this frame

      // scrolling away from the bottom resets it
      const scrolled = scrollProgress()
      if (scrolled < 0.98) ranBack = false
      const target = ranBack ? 0 : scrolled
      progress = reduceMotion ? target : progress + (target - progress) * share
      if (Math.abs(target - progress) < 0.0002) progress = target

      // ends just met: send them back up
      if (progress >= 0.999 && !ranBack) ranBack = true

      setProgress(progress)
      const moving = progress !== (ranBack ? 0 : scrolled)
      frame = moving ? requestAnimationFrame(tick) : 0
      if (!frame) lastTime = 0
    }

    // scroll/resize restarts the loop if it went idle
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const resize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
      wake()
    }
    resize()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', resize)
    }
  }, [])

  if (!size) return null

  const { width, height } = size
  const left = halfLoop(width, height, -1)
  const right = halfLoop(width, height, 1)

  // how much of each half to draw
  const shown = left.startLength + (left.length - left.startLength) * progress
  const dash = { strokeDasharray: `${shown} ${left.length}` }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45]"
      opacity={OPACITY}
      width={width}
      height={height}
    >
      <defs>
        {/* "white" is the text color, so it flips to dark in light mode */}
        <linearGradient id="rod-colors" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
          <stop offset="0" style={{ stopColor: 'rgb(var(--pink))' }} />
          <stop offset="0.35" style={{ stopColor: 'rgb(var(--headline))' }} />
          <stop offset="0.65" style={{ stopColor: 'rgb(var(--orange))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--red))' }} />
        </linearGradient>
      </defs>
      {[left, right].map((half, i) => (
        <path
          key={i}
          d={half.path}
          fill="none"
          stroke="url(#rod-colors)"
          strokeWidth={THICKNESS}
          strokeLinecap="round"
          style={dash}
        />
      ))}
    </svg>
  )
}

export default TopRod

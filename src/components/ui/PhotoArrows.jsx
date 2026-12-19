import { useEffect, useState } from 'react'

// Dashed arrow from my name to my photo, same colors as the rod.
// It measures the real positions, so it lines up at any screen size.
// boxRef = the hero section (needs position: relative).

const GAP = 14 // breathing room at both ends (px)

// box around just the text (the line itself is full width)
function textRect(element) {
  const range = document.createRange()
  range.selectNodeContents(element)
  return range.getBoundingClientRect()
}

// leaves the name going right, curves up into the photo
function nameCurve(name, photo) {
  const startX = name.right + GAP
  const startY = name.top + name.height * 0.4
  const endX = photo.left - GAP
  const endY = photo.top + photo.height / 2
  const across = endX - startX
  if (across < 40) return null // no room, skip it
  return `M ${startX} ${startY} C ${startX + across * 0.6} ${startY}, ${endX - across * 0.4} ${endY}, ${endX} ${endY}`
}

function PhotoArrows({ boxRef, nameRef, photoRef }) {
  const [drawing, setDrawing] = useState(null) // svg size + path

  useEffect(() => {
    const measure = () => {
      if (!boxRef.current || !nameRef.current || !photoRef.current) return
      const box = boxRef.current.getBoundingClientRect()
      // positions relative to the hero
      const inBox = (rect) => ({
        left: rect.left - box.left,
        right: rect.right - box.left,
        top: rect.top - box.top,
        bottom: rect.bottom - box.top,
        width: rect.width,
        height: rect.height,
      })
      const name = inBox(textRect(nameRef.current))
      const photo = inBox(photoRef.current.getBoundingClientRect())
      setDrawing({
        width: box.width,
        height: box.height,
        curves: [nameCurve(name, photo)].filter(Boolean), // empty if there's no room
      })
    }

    measure()
    const watcher = new ResizeObserver(measure)
    watcher.observe(boxRef.current)
    document.fonts?.ready.then(measure) // text shifts a bit once the font loads
    return () => watcher.disconnect()
  }, [boxRef, nameRef, photoRef])

  if (!drawing) return null

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible duration-700 animate-in fade-in fill-mode-both delay-1000"
      width={drawing.width}
      height={drawing.height}
      opacity={0.6}
    >
      <defs>
        {/* 4 colors, start to end */}
        <linearGradient id="photo-arrow-colors" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: 'rgb(var(--pink))' }} />
          <stop offset="0.35" style={{ stopColor: 'rgb(var(--headline))' }} />
          <stop offset="0.65" style={{ stopColor: 'rgb(var(--orange))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--red))' }} />
        </linearGradient>
        {/* red tip, matches where the curve ends */}
        <marker
          id="photo-arrow-tip"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'rgb(var(--red))' }} />
        </marker>
      </defs>
      {drawing.curves.map((curve) => (
        <path
          key={curve}
          d={curve}
          fill="none"
          stroke="url(#photo-arrow-colors)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5 6"
          markerEnd="url(#photo-arrow-tip)"
        />
      ))}
    </svg>
  )
}

export default PhotoArrows

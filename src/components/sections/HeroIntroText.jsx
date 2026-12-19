import { hero } from '@/data'
import { useHeroIntro } from '@/hooks/useHeroIntro.js'

// "Hi, I'm Dak." + the sentence under it (text lives in data/hero.js).
// It types out fast and faint, the cursor stops at the end, jumps back to the front
// and walks the text again bringing each letter to full
// (timing in useHeroIntro.js).
// nameRef goes on my name so the arrow to my photo knows where to start.

// letters shrink a bit toward the end: the last one is 35% smaller
const SHRINK = 0.35

// how see-through letters are after the fast first pass
const FAINT = 0.35

// how bright each letter is at each stage (undefined = let index.css decide)
function letterOpacity(stage, n, typed, cursor) {
  if (stage === 'waiting') return 0
  if (stage === 'typing') return n < typed ? FAINT : 0
  if (stage === 'stopped') return FAINT
  if (stage === 'revealing') return n < cursor ? 1 : FAINT
  if (stage === 'blinking') return 1
  return undefined
}

// One <span> per character so each can light up on its own. Words stay together
// (nowrap) so they never break mid-word. The cursor is absolute, so nothing shifts.
// Screen readers skip the spans and read the h1's aria-label instead.

// same 4-color blend as the rod and the arrow (0 = start of the line, 1 = end)
const FOUR_COLOR_STOPS = [
  { at: 0, color: 'rgb(var(--pink))' },
  { at: 0.35, color: 'rgb(var(--headline))' },
  { at: 0.65, color: 'rgb(var(--orange))' },
  { at: 1, color: 'rgb(var(--red))' },
]

// color at a point along the line, mixed from the two nearest stops so there are no hard edges
function blendedColor(position) {
  const next = FOUR_COLOR_STOPS.findIndex((stop) => stop.at >= position)
  if (next <= 0) return FOUR_COLOR_STOPS[0].color
  const before = FOUR_COLOR_STOPS[next - 1]
  const after = FOUR_COLOR_STOPS[next]
  const share = Math.round(((position - before.at) / (after.at - before.at)) * 100)
  return `color-mix(in srgb, ${after.color} ${share}%, ${before.color})`
}

// glassy look: white shine on the top half (background-clip: text) + a soft glow
function glassyLetter(tint) {
  return {
    color: 'transparent',
    backgroundImage: `linear-gradient(to bottom, rgb(255 255 254 / 0.45), rgb(255 255 254 / 0) 55%), linear-gradient(${tint}, ${tint})`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    filter: `drop-shadow(0 0 0.18em color-mix(in srgb, ${tint} 35%, transparent))`,
  }
}

// firstLetter = how many letters came before this line, so line 2 picks up where line 1 ended
function IntroLetters({ text, firstLetter = 0, stage, typed, cursor, fourColors = false }) {
  let letterNumber = firstLetter
  const last = totalLetters - 1
  return text.split(' ').map((word, w) => (
    <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
      {[...word, '\u00a0'].map((letter, l) => {
        const n = letterNumber++
        const opacity = letterOpacity(stage, n, typed, cursor)
        // where the cursor is: right before the next letter while typing or revealing,
        // after the last letter when a pass reaches the end
        const at = stage === 'typing' ? typed : stage === 'revealing' ? cursor : null
        const cursorBefore = at === n
        const cursorAfter =
          n === last && (stage === 'stopped' || stage === 'blinking' || (at !== null && at > last))
        const blinks = stage === 'stopped' || stage === 'blinking'
        const tint = fourColors ? blendedColor((n - firstLetter) / Math.max(1, text.length - 1)) : null
        // outer span holds the size and the cursor, inner span fades,
        // so the cursor always shows at full strength
        return (
          <span
            key={l}
            className="relative inline-block"
            style={{ fontSize: `${1 - (n / totalLetters) * SHRINK}em` }}
          >
            <span
              className={`hero-letter inline-block transition-opacity ease-out ${
                stage === 'typing' ? 'duration-0' : 'duration-500' // instant while typing so the cursor stays on the text, slow while revealing
              }`}
              style={{ opacity, ...(tint && glassyLetter(tint)) }}
            >
              {letter}
            </span>
            {(cursorBefore || cursorAfter) && (
              <span
                className={`absolute top-[0.12em] h-[0.95em] w-[2px] rounded-full bg-current ${
                  cursorBefore ? 'left-0' : 'right-0'
                } ${blinks ? 'intro-cursor-blink' : ''}`}
                style={tint ? { backgroundColor: tint } : undefined} // transparent text, so bg-current wouldn't show
              />
            )}
          </span>
        )
      })}
    </span>
  ))
}

// where each line starts, counting letters and spaces
const lineStarts = hero.intro.map((_, i) =>
  hero.intro.slice(0, i).reduce((total, line) => total + line.text.length + 1, 0)
)

// total letters in the intro
const totalLetters = hero.intro.reduce((total, line) => total + line.text.length + 1, 0)

function HeroIntroText({ nameRef }) {
  const { stage, typed, cursor } = useHeroIntro(totalLetters)

  // font size follows the box width (see .hero-intro-box), lines wrap on phones
  return (
    <div className="hero-intro-box mt-8 md:mt-6">
      <h1
        className="hero-intro text-display font-medium [font-size:clamp(1.75rem,6cqi,2.75rem)]"
        aria-label={hero.intro.map((line) => line.text).join(' ')}
      >
        {hero.intro.map((line, i) => (
          <span
            key={i}
            ref={i === 0 ? nameRef : undefined} // my name
            className={line.highlight ? 'block text-primary' : 'block'}
          >
            <IntroLetters
              text={line.text}
              firstLetter={lineStarts[i]}
              stage={stage}
              typed={typed}
              cursor={cursor}
              fourColors={line.fourColors}
            />
          </span>
        ))}
      </h1>
    </div>
  )
}

export default HeroIntroText

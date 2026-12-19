import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { site } from '@/data'
import { cn } from '@/lib/utils'
import TextLink from '@/components/ui/TextLink.jsx'

// The 4-Colorable screen: my four colors, and below them one long line of all
// their shades, bright to dim, flowing sideways across the whole screen without stopping.
// Anything labelled "4-Colorable" opens it via openColorSheet().

const FOUR = [
  { name: 'Pink', color: '#e53170' },
  { name: 'White', color: '#fffffe' },
  { name: 'Orange', color: '#ff8906' },
  { name: 'Red', color: '#f25f4c' },
]

const SHADES = 12 // shades per color in the line
const COPIES = 4 // the line repeats so the loop never shows a gap (see .color-flow in index.css)

// blend one hex color toward another (amount 0 to 1)
function mix(hex, otherHex, amount) {
  const channels = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [a, b] = [channels(hex), channels(otherHex)]
  return (
    '#' +
    a
      .map((v, i) =>
        Math.round(v + (b[i] - v) * amount)
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  )
}

// positive = lighter (toward white), negative = dimmer (toward the page color)
function shade(hex, step) {
  return step >= 0 ? mix(hex, '#fffffe', step) : mix(hex, '#0f0e17', -step)
}

// one run of the line: each color from bright to dim, then the next color
const LINE = FOUR.flatMap((main) =>
  Array.from({ length: SHADES }, (_, i) => ({
    key: `${main.name}-${i}`,
    color: shade(main.color, 0.6 - (i / (SHADES - 1)) * 1.35),
  }))
)

function ColorSheet() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-color-sheet', show)
    return () => window.removeEventListener('open-color-sheet', show)
  }, [])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby="color-sheet-note"
          className="fixed inset-0 z-[70] flex flex-col items-center overflow-hidden bg-background p-6 text-center text-foreground duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in"
        >
          {/* title / colors (take the leftover height) / README link. Fits sideways phones too. */}
          <Dialog.Title className="mt-14 shrink-0 text-[clamp(2rem,min(8vw,10dvh),6rem)] font-semibold leading-none tracking-tight [@media(max-height:500px)]:mt-1">
            4-Colorable
          </Dialog.Title>
          <p
            id="color-sheet-note"
            className="mt-3 shrink-0 font-mono text-xs uppercase tracking-widest text-copy sm:text-sm"
          >
            Four colors, every shade. No two neighbours alike.
          </p>

          {/* the four main colors, then the line of shades running edge to edge */}
          <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[clamp(1.5rem,6dvh,4rem)] py-4">
            <ul className="flex gap-4 sm:gap-6" aria-label="My four colors">
              {FOUR.map((main) => (
                <li
                  key={main.name}
                  title={`${main.name} ${main.color}`}
                  className="size-[clamp(2.5rem,9dvh,4.5rem)] rounded-full ring-1 ring-foreground/15"
                  style={{ backgroundColor: main.color }}
                >
                  <span className="sr-only">{main.name}</span>
                </li>
              ))}
            </ul>

            <div className="-mx-6 w-screen overflow-hidden" aria-hidden="true">
              <div className="color-flow flex w-max">
                {Array.from({ length: COPIES }, (_, copy) =>
                  LINE.map((dot) => (
                    <span
                      key={`${copy}-${dot.key}`}
                      className="mx-[3px] size-[clamp(0.75rem,2.4dvh,1.25rem)] shrink-0 rounded-full ring-1 ring-foreground/10"
                      style={{ backgroundColor: dot.color }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          <p className="mb-2 shrink-0">
            <TextLink href={site.whyFourColorable}>View README to know why 4-colors</TextLink>
          </p>

          <Dialog.Close
            className={cn(
              'absolute right-6 top-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4',
              'font-mono text-xs uppercase tracking-widest outline-none focus-visible:ring-2 focus-visible:ring-ring'
            )}
          >
            Close <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default ColorSheet

import { site } from '@/data'
import { cn } from '@/lib/utils'

// <Dak Reath /> with pink brackets. Letters alternate white/orange so no two neighbours match:
// a line is 2-colorable (MATH 240). Spaces don't count, so the pattern carries across.
const TWO_COLORS = ['text-foreground', 'text-primary']

function Logo({ className }) {
  let letterNumber = 0
  return (
    <span className={cn('font-mono text-sm font-semibold', className)}>
      <span className="text-tertiary">{'<'}</span>
      {[...site.name].map((letter, i) =>
        letter === ' ' ? (
          ' '
        ) : (
          <span key={i} className={TWO_COLORS[letterNumber++ % 2]}>
            {letter}
          </span>
        )
      )}
      <span className="text-tertiary">{' />'}</span>
    </span>
  )
}

export default Logo

import { cn } from '@/lib/utils'

// Status dot: filled = green (done), half = dark with a grey edge (in progress), empty = orange (not yet)
// green and orange are faded so they stay quiet next to the text
const looks = {
  filled: 'bg-success/45 border-success/60',
  half: 'bg-background border-copy',
  empty: 'bg-primary/45 border-primary/60',
}

function StatusDot({ icon, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-2.5 shrink-0 rounded-full border', looks[icon], className)}
    />
  )
}

export default StatusDot

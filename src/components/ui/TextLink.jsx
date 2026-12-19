import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

// Underlined link with a little arrow: ↓ for links on this page, ↗ for everything else.
// External links open in a new tab.
function TextLink({ href, children, className, ...props }) {
  const isOnPage = href.startsWith('#')
  const isOtherSite = href.startsWith('http')
  const Arrow = isOnPage ? ArrowDown : ArrowUpRight

  return (
    <a
      href={href}
      {...(isOtherSite && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        'tap-area group inline-flex items-center gap-1.5 border-b-2 border-primary pb-1 font-medium leading-none text-foreground transition-colors hover:text-secondary',
        className
      )}
      {...props}
    >
      {children}
      <Arrow
        aria-hidden="true"
        className={cn(
          'size-4 transition-transform',
          isOnPage
            ? 'group-hover:translate-y-0.5'
            : 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
        )}
      />
    </a>
  )
}

export default TextLink

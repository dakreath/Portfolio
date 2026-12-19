import { useState } from 'react'
import { ArrowDownUp, ChevronDown } from 'lucide-react'
import { quickSort, site } from '@/data'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

// Quick Sort: pick what you want from me and it opens an email with that as the subject.
// Options live in data/about.js.
function emailFor(option) {
  return `mailto:${site.email}?subject=${encodeURIComponent(option)}&body=${encodeURIComponent('Hi Dak,\n\n')}`
}

function QuickSort() {
  const [open, setOpen] = useState(false)
  const count = quickSort.options.length

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="glass rounded-lg bg-tertiary/90 text-base text-[#0f0e17]"
    >
      <CollapsibleTrigger className="flex w-full items-center gap-3 px-4 py-3 text-left">
        <ArrowDownUp className="size-5" aria-hidden="true" />
        <span className="font-mono text-sm">
          {quickSort.title}
          <span className="ml-2" aria-hidden="true">
            ·{' '}
          </span>
          <span>{open ? `${count} choices · pick one` : `${count} choices · click to open`}</span>
        </span>
        <ChevronDown className={cn('ml-auto size-4 transition-transform', open && 'rotate-180')} />
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul className="flex flex-wrap gap-2 border-t border-[#0f0e17]/20 px-4 py-4">
          {quickSort.options.map((option) => (
            <li key={option}>
              <a
                href={emailFor(option)}
                className="inline-flex min-h-10 items-center rounded-full bg-[#0f0e17]/10 px-4 font-medium transition-colors hover:bg-[#0f0e17] hover:text-tertiary"
              >
                {option}
              </a>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

export default QuickSort

import { useEffect } from 'react'
import { ArrowRight, CircleCheck, Clipboard, Download, House, Send } from 'lucide-react'
import { sections, site, socials } from '@/data'
import { useClipboard } from '@/hooks/useClipboard.js'
import { asset } from '@/lib/asset.js'
import { scrollToId } from '@/lib/scroll.js'
import BrandIcon from '@/components/ui/BrandIcon.jsx'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'

// ⌘K / Ctrl K menu to jump anywhere (shadcn Command). Fills itself from data/site.js.

function downloadResume() {
  const link = document.createElement('a')
  link.href = asset(site.resume.href)
  link.download = site.resume.filename
  link.click()
}

function CommandPalette({ open, setOpen }) {
  const { copied, copy } = useClipboard(1800)

  // ⌘K / Ctrl K toggles it
  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((isOpen) => !isOpen)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [setOpen])

  // close first, then go
  function run(action) {
    setOpen(false)
    setTimeout(action, 60)
  }

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>

          <CommandGroup heading="Navigate">
            <CommandItem onSelect={() => run(() => scrollToId('top'))}>
              <House /> Home
            </CommandItem>
            {sections.map((section) => (
              <CommandItem key={section.id} onSelect={() => run(() => scrollToId(section.id))}>
                <ArrowRight /> {section.label}
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => run(() => copy(site.email))}>
              <Clipboard /> Copy email address
            </CommandItem>
            <CommandItem onSelect={() => run(() => (window.location.href = `mailto:${site.email}`))}>
              <Send /> Send an email
            </CommandItem>
            <CommandItem onSelect={() => run(downloadResume)}>
              <Download /> Download résumé
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Links">
            {socials.map((social) => (
              <CommandItem
                key={social.id}
                onSelect={() => run(() => window.open(social.href, '_blank', 'noopener'))}
              >
                <BrandIcon name={social.icon} /> {social.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      {/* "copied" toast */}
      {copied && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm shadow-lg animate-in fade-in slide-in-from-bottom-2"
        >
          <CircleCheck className="size-4 text-secondary" /> Email copied
        </div>
      )}
    </>
  )
}

export default CommandPalette

import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { sections, site, socials } from '@/data'
import { useModKey } from '@/hooks/useModKey.js'
import { asset } from '@/lib/asset.js'
import { scrollToId } from '@/lib/scroll.js'
import { fourColor } from '@/lib/fourColors.js'
import { cn } from '@/lib/utils'
import BrandIcon from '@/components/ui/BrandIcon.jsx'
import Logo from '@/components/ui/Logo.jsx'
import { openColorSheet } from '@/lib/colorSheet.js'
import { openPhotoView } from '@/lib/photoView.js'
import ThemeToggle from '@/components/ui/ThemeToggle.jsx'
import { sectionNumber } from '@/components/ui/Section.jsx'

// Top bar: logo on the left (opens my photo), Projects / ⌘K / theme / Index on the right.
// Index opens a full-screen menu (Radix dialog, so focus and Escape just work).
function Header({ onOpenPalette }) {
  const modKey = useModKey() // ⌘ on Mac, Ctrl elsewhere
  const [menuOpen, setMenuOpen] = useState(false)

  // add a background once you scroll, so it stays readable
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-transparent transition-colors',
        scrolled && 'border-border bg-background/70 backdrop-blur-xl'
      )}
    >
      <div className="wrap flex h-20 items-center gap-6">
        {/* opens my photo (PhotoView.jsx) */}
        <button
          type="button"
          onClick={openPhotoView}
          className="tap-area cursor-pointer"
          aria-label={`${site.name}, view my photo`}
        >
          <Logo />
        </button>

        <div className="ml-auto flex items-center gap-3 text-sm sm:gap-6">
          {/* the hero owns the résumé button, so the header points to my work. Hidden under 400px (Index has it) */}
          <a
            href="#projects"
            onClick={(event) => {
              event.preventDefault()
              scrollToId('projects')
            }}
            className="tap-area font-medium text-muted-foreground transition-colors hover:text-foreground max-[399px]:hidden"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden font-mono font-semibold text-muted-foreground transition-colors hover:text-foreground md:inline"
            aria-label={`Open command menu (${modKey} K)`}
          >
            {modKey} K
          </button>

          <ThemeToggle />

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="eyebrow glass inline-flex font-semibold min-h-11 items-center gap-2 rounded-full bg-background/60 px-4 text-foreground">
              {/* icon only under 360px */}
              <span className="max-[359px]:sr-only">Index</span>
              {/* little list icon */}
              <span aria-hidden="true" className="flex w-5 flex-col gap-1">
                <span className="h-0.5 w-full rounded-full bg-current" />
                <span className="h-0.5 w-3/5 rounded-full bg-current" />
              </span>
            </Dialog.Trigger>
            <IndexMenu onNavigate={() => setMenuOpen(false)} />
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}

// Full-screen menu: sections on the left, contact stuff on the right.
// Items bounce in one after another (bounce-in in tailwind.config.js).
const bounceDelay = (order) => ({ animationDelay: `${0.1 + order * 0.06}s` })

// menu items cycle through the four colors
const menuColor = fourColor
function IndexMenu({ onNavigate }) {
  return (
    <Dialog.Portal>
      <Dialog.Content
        aria-describedby={undefined}
        className="fixed inset-0 z-50 overflow-y-auto bg-background duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in"
      >
        <Dialog.Title className="sr-only">Site index</Dialog.Title>

        {/* same height as the header, so Close lands where Index was */}
        <div className="wrap flex h-20 items-center">
          <Logo />
          <Dialog.Close className="eyebrow ml-auto inline-flex min-h-11 items-center gap-2 text-foreground">
            Close <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
        </div>

        <div className="wrap rail py-12 md:py-20">
          <nav aria-label="Sections" className="md:col-span-7">
            <ol className="space-y-2">
              <li className="animate-bounce-in" style={bounceDelay(0)}>
                <MenuLink href="#top" number="00" label="Home" color={menuColor(0)} onNavigate={onNavigate} />
              </li>
              {sections.map((section, i) => (
                <li key={section.id} className="animate-bounce-in" style={bounceDelay(i + 1)}>
                  <MenuLink
                    href={`#${section.id}`}
                    number={sectionNumber(section.id) ?? '—'}
                    label={section.label}
                    color={menuColor(i + 1)}
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-10 md:col-span-4 md:col-start-9 md:pt-4">
            <div className="animate-bounce-in" style={bounceDelay(sections.length + 1)}>
              <a
                href={`mailto:${site.email}`}
                className={`block break-all text-lead hover:underline md:text-base lg:text-lead ${DIMMED} ${menuColor(1)}`}
              >
                {site.email}
              </a>
            </div>
            <div className="animate-bounce-in" style={bounceDelay(sections.length + 2)}>
              <p className="eyebrow">Résumé</p>
              <a
                href={asset(site.resume.href)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 block text-lead hover:underline ${DIMMED} ${menuColor(2)}`}
              >
                View PDF
              </a>
            </div>
            <div className="animate-bounce-in" style={bounceDelay(sections.length + 3)}>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-3 space-y-2">
                {socials.map((social, i) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-3 text-lead hover:underline ${DIMMED} ${menuColor(i + 3)}`}
                    >
                      <BrandIcon name={social.icon} className="size-5" />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* four dots, one per color. Opens the 4-Colorable screen */}
            <button
              type="button"
              onClick={openColorSheet}
              className="eyebrow inline-flex min-h-11 items-center gap-3 animate-bounce-in transition-colors hover:text-foreground"
              style={bounceDelay(sections.length + 4)}
            >
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="size-2 rounded-full bg-foreground" />
                <span className="size-2 rounded-full bg-primary" />
                <span className="size-2 rounded-full bg-secondary" />
                <span className="size-2 rounded-full bg-tertiary" />
              </span>
              4-Colorable
            </button>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  )
}

// menu items sit at medium brightness and light up fully on hover
const DIMMED = 'opacity-70 transition-opacity hover:opacity-100'

// one menu row, like "02  Projects". Close first, then scroll (the open menu locks scrolling).
function MenuLink({ href, number, label, color, onNavigate }) {
  function handleClick(event) {
    event.preventDefault()
    onNavigate()
    setTimeout(() => scrollToId(href.slice(1)), 320) // wait for the fade-out
  }

  return (
    <a href={href} onClick={handleClick} className="group flex items-baseline gap-5 py-1">
      <span className="eyebrow w-8 shrink-0">{number}</span>
      {/* flat on the page: on hover it doesn't move, it just brightens and an underline draws in */}
      <span
        className={`bg-gradient-to-r from-current to-current bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 text-title font-semibold opacity-70 transition-[background-size,opacity] duration-500 ease-out group-hover:bg-[length:100%_2px] group-hover:opacity-100 motion-reduce:transition-none ${color}`}
      >
        {label}
      </span>
    </a>
  )
}

export default Header

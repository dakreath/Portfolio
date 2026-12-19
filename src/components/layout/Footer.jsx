import { ArrowUp } from 'lucide-react'
import { sections, site, socials } from '@/data'
import { useModKey } from '@/hooks/useModKey.js'

// Footer, black like Contact so the page ends in one block.
// No email here, Contact right above already has it.
// same blend as the rod
const RAINBOW_LINE = `linear-gradient(to right,
  rgb(var(--pink)), rgb(var(--headline)) 35%, rgb(var(--orange)) 65%, rgb(var(--red)))`

function Footer() {
  const modKey = useModKey() // ⌘ or Ctrl

  return (
    <footer className="relative bg-stroke font-medium text-foreground">
      <div className="wrap pb-10 pt-section">
        {/* faint 4-color divider */}
        <div aria-hidden="true" className="h-px opacity-60" style={{ background: RAINBOW_LINE }} />
        <div className="pt-16">
          <div className="grid grid-cols-2 gap-12 md:grid-cols-12">
            <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
              <p className="eyebrow text-highlight">Index</p>
              <ul className="mt-4 space-y-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="tap-area hover:text-primary">
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3">
              <p className="eyebrow text-highlight">Elsewhere</p>
              <ul className="mt-4 space-y-4">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-area hover:text-primary"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm">
            <span>
              © {site.name} {new Date().getFullYear()}
            </span>
            <span className="hidden md:inline">
              Press <kbd className="font-mono text-highlight">{modKey} K</kbd> to jump anywhere
            </span>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-primary">
              Back to top <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { fourColor } from '@/lib/fourColors.js'
import Logo from '@/components/ui/Logo.jsx'
import { openColorSheet } from '@/lib/colorSheet.js'
import ThemeToggle from '@/components/ui/ThemeToggle.jsx'

// "Welcome to my 4-Colorable website" + a "Let's Go" link. Once per visit (per tab).
// Each word gets one of my 4 colors. Shows while <html> has .welcome (set in index.html).

function Welcome({ onClose }) {
  const [leaving, setLeaving] = useState(false)
  const goButton = useRef(null)

  // focus "Let's Go" so Enter or Space works straight away
  useEffect(() => {
    if (document.documentElement.classList.contains('welcome')) goButton.current?.focus()
  }, [])

  const words = ['Welcome', 'to', 'my', '4-Colorable', 'website']

  // fade out first (400ms, same as the transition below)
  function enter() {
    setLeaving(true)
    try {
      sessionStorage.setItem('welcomeSeen', '1') // until the tab closes
    } catch {
      // private mode can block storage, fine, it'll just show again
    }
    setTimeout(() => {
      document.documentElement.classList.remove('welcome')
      window.scrollTo(0, 0)
      onClose()
      window.dispatchEvent(new Event('welcome:closed')) // kicks off the hero intro
    }, 400)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className={`welcome-screen fixed inset-0 z-[60] flex-col bg-background transition-opacity [transition-duration:400ms] ${leaving ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="wrap flex h-20 items-center">
        <Logo />
        <ThemeToggle className="ml-auto" />
      </div>

      <div className="wrap flex flex-1 flex-col justify-center pb-20">
        <h1
          id="welcome-title"
          className="max-w-5xl text-[clamp(2rem,6vw,4.5rem)] font-semibold leading-[1.1] tracking-tight"
        >
          {words.map((word, i) => (
            <span
              key={i}
              className={`${fourColor(i)} inline-block duration-500 animate-in fade-in slide-in-from-bottom-2 fill-mode-both`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* opens the 4-Colorable screen */}
              {word === '4-Colorable' ? (
                <button
                  type="button"
                  onClick={openColorSheet}
                  className="underline decoration-dotted decoration-2 underline-offset-8 hover:decoration-solid"
                >
                  {word}
                </button>
              ) : (
                word
              )}
              &nbsp;
            </span>
          ))}
        </h1>

        {/* "Built with: ● ● ● ● colors" (screen readers hear "Built with: four colors") */}
        <p className="mt-6 inline-flex items-center gap-3 eyebrow">
          Built with:
          <span className="sr-only">four</span>
          <span className="inline-flex gap-1" aria-hidden="true">
            <span className="size-2 rounded-full bg-foreground" />
            <span className="size-2 rounded-full bg-primary" />
            <span className="size-2 rounded-full bg-secondary" />
            <span className="size-2 rounded-full bg-tertiary" />
          </span>
          colors
        </p>

        {/* just a text link, no form */}
        <button
          ref={goButton}
          type="button"
          onClick={enter}
          className="group mt-12 inline-flex min-h-11 items-center gap-2 self-start border-b-2 border-primary pb-1 text-lead font-medium text-foreground outline-none transition-colors hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring"
        >
          Let&apos;s Go
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default Welcome

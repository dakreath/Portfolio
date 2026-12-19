import { Check, Copy } from 'lucide-react'
import { site } from '@/data'
import { useClipboard } from '@/hooks/useClipboard.js'
import Section from '@/components/ui/Section.jsx'
import ContactForm from '../contact/ContactForm.jsx'

// Contact: my email big (with a copy button), then the form.
function Contact() {
  const { copied, copy } = useClipboard()

  return (
    <Section
      id="contact"
      dark
      title="Let's build something worth shipping."
      intro="I commit."
    >
      {/* email card */}
      <div
        data-reveal
        className="flex flex-wrap items-center gap-x-6 gap-y-3 glass rounded-lg bg-foreground/[0.05] p-8 text-foreground md:p-10"
      >
        <a
          href={`mailto:${site.email}`}
          className="break-all text-title font-semibold underline decoration-primary decoration-2 underline-offset-8 hover:decoration-4"
        >
          {site.email}
        </a>
        <button
          type="button"
          onClick={() => copy(site.email)}
          className="eyebrow inline-flex min-h-10 items-center gap-2 glass rounded-full bg-background/30 px-4 text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div data-reveal style={{ '--delay': '0.1s' }} className="mt-14 max-w-2xl">
        <p className="eyebrow text-highlight">Or send a message</p>
        <ContactForm />
      </div>
    </Section>
  )
}

export default Contact

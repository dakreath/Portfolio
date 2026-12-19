import { useEffect, useState } from 'react'
import { CircleCheck, Send } from 'lucide-react'
import { site } from '@/data'
import { sendEmail } from '@/lib/contact.js'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// styles for the black Contact band
const fieldColors =
  'border-input text-foreground placeholder:text-copy focus-visible:ring-primary'

// how long the thank-you card stays
const SENT_CARD_SECONDS = 6

// Contact form → my inbox. After sending it shows a thank-you card, then resets itself.
function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sent, setSent] = useState(null) // what was sent

  // reset after a few seconds
  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setSent(null), SENT_CARD_SECONDS * 1000)
    return () => clearTimeout(timer) // cleanup
  }, [sent])

  async function handleSubmit(event) {
    event.preventDefault() // no page reload
    setSending(true)
    setFailed(false)

    const worked = await sendEmail({
      subject: `Portfolio message from ${name}`,
      name,
      email,
      message,
    })

    setSending(false)

    if (worked) {
      setSent({ name, email, message })
      setName('')
      setEmail('')
      setMessage('')
    } else {
      setFailed(true)
    }
  }

  // sent
  if (sent) {
    const firstName = sent.name.trim().split(' ')[0]

    return (
      <div role="status" className="mt-6 rounded-lg border p-6">
        <CircleCheck className="size-6 text-highlight" />
        <h3 className="mt-3 text-lg font-semibold">Thank you, {firstName}!</h3>
        <p>Your message is on its way. I'll get back to you soon.</p>

        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-highlight">Name</dt>
          <dd>{sent.name}</dd>
          <dt className="text-highlight">Email</dt>
          <dd>{sent.email}</dd>
          <dt className="text-highlight">Message</dt>
          <dd className="whitespace-pre-wrap">{sent.message}</dd>
        </dl>

        <Button
          variant="link"
          className="mt-2 px-0 text-foreground hover:text-highlight"
          onClick={() => setSent(null)}
        >
          Send another
        </Button>
      </div>
    )
  }

  // the form
  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            className={fieldColors}
            id="contact-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={site.contactPlaceholders.name}
            autoComplete="name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            className={fieldColors}
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={site.contactPlaceholders.email}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          className={fieldColors}
          id="contact-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Hi Dak, I'd love to chat about…"
          rows={4}
          required
        />
      </div>

      {failed && (
        <p role="alert" className="border-l-2 border-primary pl-3 text-sm">
          Your message didn't send. Please try again, or copy my email above.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={sending}>
        <Send />
        {sending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}

export default ContactForm

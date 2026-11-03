'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const EMAIL = 'meforbello@gmail.com'

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setStatus('Fill in every field so I know how to reply.')
      return
    }

    const subject = encodeURIComponent(`Project enquiry — ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setStatus('Opening your email app with the message ready to send.')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            className="w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            className="w-full rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label mb-2 block">
          What are you building?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="A short description, timeline, and budget range if you have one."
          required
          className="w-full resize-y rounded-xl border border-hairline bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <button type="submit" className="btn btn-accent w-full">
        Send message
        <ArrowRight size={15} aria-hidden="true" />
      </button>

      <p aria-live="polite" className="min-h-5 text-xs text-muted">
        {status ?? `Opens your email app. Or write to ${EMAIL}.`}
      </p>
    </form>
  )
}

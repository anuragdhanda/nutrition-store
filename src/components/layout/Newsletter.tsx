import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/store/toastStore'

/** Newsletter and lead capture block. Frontend-only, no email is actually sent. */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const addToast = useToastStore((state) => state.addToast)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      addToast({ type: 'error', title: 'Enter a valid email address' })
      return
    }
    setSubmitted(true)
    addToast({
      type: 'success',
      title: 'You’re on the list',
      description: 'Diet tips, new arrivals and store offers — no spam.',
    })
    setEmail('')
  }

  return (
    <section className="border-y border-line bg-soft dark:border-white/10 dark:bg-white/[0.035]">
      <div className="container-wide grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow mb-3 text-ink/60 dark:text-white/50">The honest nutrition email</p>
          <h2 className="display-title max-w-xl text-[2rem] sm:text-[2.6rem] lg:text-[3rem]">
            Real guidance. No miracle claims.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted dark:text-white/60">
            Practical diet tips, new stock alerts and small offers from the store. One useful email a
            fortnight.
          </p>
        </div>
        <div>
          {submitted ? (
            <div className="flex min-h-24 items-center gap-4 rounded-md border border-success/25 bg-paper p-5 dark:bg-ink">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">You’re subscribed.</p>
                <p className="mt-1 text-xs text-muted dark:text-white/55">Watch your inbox for the next issue.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="input-base h-12 flex-1 bg-paper"
                required
                autoComplete="email"
              />
              <Button type="submit" size="md" className="h-12 shrink-0" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Subscribe
              </Button>
            </form>
          )}
          <p className="mt-3 text-[11px] leading-relaxed text-muted dark:text-white/45">
            By subscribing you agree to our privacy policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}

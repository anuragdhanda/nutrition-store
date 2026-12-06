import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, buttonStyles } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { PageIntro } from '@/components/ui/PageIntro'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/lib/utils'
import { isValidEmail, isValidPhone } from '@/lib/validation'
import { whatsappLink } from '@/lib/whatsapp'
import { useToastStore } from '@/store/toastStore'

const TOPICS = [
  'Order help',
  'Product advice',
  'Diet consultation',
  'Return or exchange',
  'Wholesale enquiry',
  'Something else',
] as const

interface ContactForm {
  name: string
  phone: string
  email: string
  topic: (typeof TOPICS)[number]
  message: string
}

interface ContactErrors {
  name?: string
  phone?: string
  email?: string
  message?: string
}

const emptyForm: ContactForm = {
  name: '',
  phone: '',
  email: '',
  topic: 'Order help',
  message: '',
}

export function ContactPage() {
  useDocumentTitle(
    'Contact us',
    'Call, WhatsApp or visit Shri Ram Nutrition in Narwana, Jind. Store hours, address and direct support.',
  )

  const addToast = useToastStore((state) => state.addToast)
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [errors, setErrors] = useState<ContactErrors>({})

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.full)}`

  const update = (patch: Partial<ContactForm>) => {
    setForm((previous) => ({ ...previous, ...patch }))
    setErrors((previous) => {
      const next = { ...previous }
      for (const key of Object.keys(patch) as (keyof ContactErrors)[]) delete next[key]
      return next
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: ContactErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.'
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit mobile number.'
    if (form.email.trim() && !isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address, or leave it blank.'
    if (form.message.trim().length < 10) nextErrors.message = 'Add a little more detail so we can help properly.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const message = [
      'Hi Shri Ram Nutrition! I have a question from the website.',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      `Topic: ${form.topic}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    addToast({
      type: 'success',
      title: 'Opening WhatsApp',
      description: 'Send the pre-filled message and we will reply during store hours.',
    })
  }

  const contactCards = [
    {
      icon: Phone,
      label: 'Call the store',
      value: SITE.phoneDisplay,
      note: 'Fastest for order updates and stock checks.',
      href: `tel:${SITE.phoneRaw}`,
      external: false,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with our team',
      note: 'Send a photo, order ID or your diet question.',
      href: whatsappLink('Hi Shri Ram Nutrition! I have a question.'),
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: SITE.email,
      note: 'Best for invoices and longer enquiries.',
      href: `mailto:${SITE.email}`,
      external: false,
    },
    {
      icon: MapPin,
      label: 'Visit the store',
      value: 'Main Market, Narwana',
      note: 'Near the bus stand. Walk in during store hours.',
      href: directionsUrl,
      external: true,
    },
  ]

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Ask us
            <br />
            anything.
          </>
        }
        description="Order help, product questions or a second opinion on your plan — reach the same team that stands behind the counter."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I need some help.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
          </a>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-7">
            <p className="eyebrow mb-2">Send a message</p>
            <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Tell us what you need.</h2>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted dark:text-white/50">
              Fill this in and we will open WhatsApp with your details ready to send. No message is
              transmitted from this page.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="contact-name" label="Full name" required error={errors.name}>
                  <input
                    id="contact-name"
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                    className={cn('input-base', errors.name && 'border-danger focus:border-danger focus:ring-danger')}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                </Field>
                <Field id="contact-phone" label="Mobile number" required error={errors.phone}>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={(event) => update({ phone: event.target.value })}
                    className={cn('input-base', errors.phone && 'border-danger focus:border-danger focus:ring-danger')}
                    placeholder="10-digit mobile"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  />
                </Field>
              </div>

              <Field id="contact-email" label="Email" hint="Optional, but useful for invoices." error={errors.email}>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update({ email: event.target.value })}
                  className={cn('input-base', errors.email && 'border-danger focus:border-danger focus:ring-danger')}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : 'contact-email-hint'}
                />
              </Field>

              <Field id="contact-topic" label="What is this about?">
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(event) => update({ topic: event.target.value as ContactForm['topic'] })}
                  className="input-base"
                >
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="contact-message" label="Message" required error={errors.message}>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(event) => update({ message: event.target.value })}
                  className={cn(
                    'input-base h-auto min-h-[132px] resize-y py-3',
                    errors.message && 'border-danger focus:border-danger focus:ring-danger',
                  )}
                  placeholder="Order ID, product name or a little context about your goal."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
              </Field>

              <div className="flex flex-col gap-3 border-t border-line pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] leading-relaxed text-muted dark:text-white/35">
                  We usually reply within store hours: {SITE.hours}.
                </p>
                <Button type="submit" leftIcon={<Send className="h-4 w-4" aria-hidden="true" />}>
                  Continue on WhatsApp
                </Button>
              </div>
            </form>
          </div>

          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              {contactCards.map(({ icon: Icon, label, value, note, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex min-h-[150px] flex-col rounded-lg border border-line bg-paper p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-lift focus-ring dark:border-white/10 dark:bg-ink dark:hover:border-gold"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink transition group-hover:bg-ink group-hover:text-gold dark:bg-white/10 dark:text-paper dark:group-hover:bg-gold dark:group-hover:text-ink">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/40">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-snug">{value}</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted dark:text-white/40">{note}</p>
                </a>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
              <div className="relative aspect-[16/9]">
                <img
                  src="/images/map.svg"
                  alt="Stylised map placeholder showing Shri Ram Nutrition near Main Market, Narwana"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded bg-paper/90 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-muted backdrop-blur-sm dark:bg-ink/90 dark:text-white/50">
                  Map placeholder
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <p className="eyebrow mb-2">Store address</p>
                <p className="text-sm font-semibold leading-relaxed">{SITE.address.full}</p>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted dark:text-white/45">
                  <Clock3 className="h-3.5 w-3.5 text-gold" aria-hidden="true" /> {SITE.hours}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-4' })}
                >
                  Get directions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.035] sm:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/40">Before you write</p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted dark:text-white/50">
                Order queries move faster with your order ID. Product questions are easier with your goal,
                current weight and training routine. Never share card numbers or passwords.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <Link to="/faq" className="text-[11px] font-semibold underline decoration-line underline-offset-4 hover:decoration-gold">
                  Read the FAQs
                </Link>
                <Link to="/shipping-returns" className="text-[11px] font-semibold underline decoration-line underline-offset-4 hover:decoration-gold">
                  Shipping & returns
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

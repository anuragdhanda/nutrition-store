import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Target,
  TrendingUp,
  Utensils,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { buttonStyles } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BLOG_POSTS } from '@/data/blog'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn, formatDate } from '@/lib/utils'
import { isValidPhone } from '@/lib/validation'
import { whatsappLink } from '@/lib/whatsapp'
import { useToastStore } from '@/store/toastStore'

const PLAN_CARDS = [
  {
    icon: TrendingUp,
    eyebrow: 'Build size',
    title: 'Muscle gain',
    pace: '0.25–0.5 kg per week',
    description: 'A small calorie surplus, enough protein and progressive strength work. Size without unnecessary fat.',
    points: ['4 meals with a protein anchor', 'Creatine and whey if needed', 'Track weight once a week'],
    href: '/shop?goal=gain',
    cta: 'Shop gain essentials',
  },
  {
    icon: Target,
    eyebrow: 'Get lean',
    title: 'Fat loss',
    pace: '0.5–0.75% body weight per week',
    description: 'A moderate deficit you can actually keep, high protein meals and training that protects muscle.',
    points: ['Protein at every meal', 'Strength training 2–4× a week', 'Measure waist, not just weight'],
    href: '/shop?goal=loss',
    cta: 'Shop loss essentials',
  },
  {
    icon: Utensils,
    eyebrow: 'Stay ready',
    title: 'Maintain & perform',
    pace: 'Consistency over intensity',
    description: 'For busy weeks when the goal is to hold your progress, sleep well and keep training quality high.',
    points: ['Simple repeatable meals', 'Daily multivitamin support', 'Recovery and hydration first'],
    href: '/shop?sort=featured',
    cta: 'Shop daily essentials',
  },
]

const GOAL_OPTIONS = ['Weight gain', 'Weight loss', 'Body recomposition', 'General fitness'] as const

interface ConsultForm {
  name: string
  phone: string
  goal: (typeof GOAL_OPTIONS)[number]
}

interface ConsultErrors {
  name?: string
  phone?: string
}

export function DietPlansPage() {
  useDocumentTitle(
    'Diet plans & journal',
    'Practical Indian diet plans, training guides and honest supplement advice from Shri Ram Nutrition, Narwana.',
  )

  const addToast = useToastStore((state) => state.addToast)
  const [category, setCategory] = useState('All')
  const [consult, setConsult] = useState<ConsultForm>({ name: '', phone: '', goal: 'Weight gain' })
  const [consultErrors, setConsultErrors] = useState<ConsultErrors>({})

  const categories = ['All', ...new Set(BLOG_POSTS.map((post) => post.category))]
  const filtered = category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.category === category)
  const [featured, ...rest] = filtered

  const counts = BLOG_POSTS.reduce<Record<string, number>>((accumulator, post) => {
    accumulator[post.category] = (accumulator[post.category] ?? 0) + 1
    return accumulator
  }, {})

  const askForPlan = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: ConsultErrors = {}
    if (consult.name.trim().length < 2) nextErrors.name = 'Enter your name so we know who we are speaking to.'
    if (!isValidPhone(consult.phone)) nextErrors.phone = 'Enter a valid 10-digit mobile number.'
    setConsultErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const message = [
      'Hi Shri Ram Nutrition! I would like a free diet consultation.',
      `Name: ${consult.name.trim()}`,
      `Mobile: ${consult.phone.trim()}`,
      `Goal: ${consult.goal}`,
      'Please tell me the next steps.',
    ].join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    addToast({
      type: 'success',
      title: 'Opening WhatsApp',
      description: 'Send the pre-filled message and our team will reply with the next steps.',
    })
  }

  return (
    <>
      <PageIntro
        eyebrow="Diet plans & journal"
        title={
          <>
            Eat for the
            <br />
            body you want.
          </>
        }
        description="No crash diets and no fantasy plans. Practical Indian meals, training basics and honest supplement advice from a store that has watched what actually works."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Diet plans' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I would like a free diet consultation.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Free consultation
          </a>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        <SectionHeader
          eyebrow="Start with your goal"
          title="Three ways to begin."
          description="Pick the direction that matches your next few months, not the next few days."
        />
        <div className="grid gap-3 md:grid-cols-3">
          {PLAN_CARDS.map(({ icon: Icon, eyebrow, title, pace, description, points, href, cta }) => (
            <article
              key={title}
              className="group flex flex-col rounded-lg border border-line bg-paper p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-lift dark:border-white/10 dark:bg-ink dark:hover:border-gold sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-soft text-ink transition group-hover:bg-ink group-hover:text-gold dark:bg-white/10 dark:text-paper dark:group-hover:bg-gold dark:group-hover:text-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted dark:text-white/35">{pace}</span>
              </div>
              <p className="eyebrow mt-5">{eyebrow}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted dark:text-white/55">{description}</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 dark:border-white/10">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[11px] leading-relaxed">
                    <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to={href}
                className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
              >
                {cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="journal" className="border-y border-line bg-soft/40 py-10 dark:border-white/10 dark:bg-white/[0.025] sm:py-14">
        <div className="container-wide">
          <SectionHeader
            eyebrow="The journal"
            title="Guides worth your time."
            description="Short reads on food, training and supplements — written for real schedules and local kitchens."
          />

          <div className="hide-scrollbar -mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter articles by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition focus-ring',
                  category === item
                    ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                    : 'border-line bg-paper text-muted hover:border-ink hover:text-ink dark:border-white/15 dark:bg-ink dark:text-white/55 dark:hover:border-gold dark:hover:text-paper',
                )}
              >
                {item}
                <span className={cn('text-[10px] font-medium', category === item ? 'text-paper/60 dark:text-ink/50' : 'text-muted/70 dark:text-white/30')}>
                  {item === 'All' ? BLOG_POSTS.length : counts[item] ?? 0}
                </span>
              </button>
            ))}
          </div>

          {featured && (
            <article className="group grid overflow-hidden rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink lg:grid-cols-[1.02fr_0.98fr]">
              <Link to={`/diet-plans/${featured.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-soft dark:bg-white/5 lg:aspect-auto lg:min-h-[360px]">
                <img
                  src={featured.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3">
                  <Badge variant="dark">Featured guide</Badge>
                </span>
              </Link>

              <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] uppercase tracking-[0.12em] text-muted dark:text-white/40">
                  <span className="font-semibold text-gold">{featured.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" aria-hidden="true" /> {formatDate(featured.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3 w-3" aria-hidden="true" /> {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-[2rem] font-medium leading-[1.02] tracking-tight sm:text-[2.6rem]">
                  <Link to={`/diet-plans/${featured.slug}`} className="transition hover:text-muted dark:hover:text-white/70">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted dark:text-white/55">{featured.excerpt}</p>
                <Link
                  to={`/diet-plans/${featured.slug}`}
                  className={buttonStyles({ size: 'md', className: 'mt-5 self-start' })}
                >
                  Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          {rest.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-lg border border-line bg-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift dark:border-white/10 dark:bg-ink"
                >
                  <Link to={`/diet-plans/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-soft dark:bg-white/5">
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                    <span className="absolute left-3 top-3">
                      <Badge variant="soft" className="bg-paper/90 dark:bg-ink/85">{post.category}</Badge>
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.1em] text-muted dark:text-white/35">
                      <span>{formatDate(post.date)}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3 w-3" aria-hidden="true" /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug">
                      <Link to={`/diet-plans/${post.slug}`} className="transition hover:text-muted dark:hover:text-white/70">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted dark:text-white/50">{post.excerpt}</p>
                    <Link
                      to={`/diet-plans/${post.slug}`}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-[11px] font-semibold text-ink dark:text-paper"
                    >
                      Read article <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-lg border border-dashed border-line p-5 text-center text-xs text-muted dark:border-white/15 dark:text-white/45">
              This category has one guide for now. Choose “All” to see the full journal.
            </p>
          )}
        </div>
      </section>

      <section className="container-wide py-10 sm:py-14">
        <div className="overflow-hidden rounded-lg bg-ink text-paper dark:border dark:border-white/10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 sm:p-9 lg:p-11">
              <p className="eyebrow text-paper/45">Free with every order</p>
              <h2 className="display-title mt-3 text-[2.5rem] sm:text-[3.4rem]">
                A plan, not a
                <br />
                <span className="text-gold">sales pitch.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/55">
                Tell us your current weight, goal and routine. We will suggest a sensible starting
                point — even if that means buying less than you expected.
              </p>

              <ul className="mt-6 space-y-3 border-y border-paper/15 py-5">
                {[
                  'A basic meal structure built around your food preferences',
                  'A simple supplement stack with nothing unnecessary',
                  'Follow-up guidance on WhatsApp when you need it',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-paper/65">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-paper/35">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> No sign-up needed
                </span>
                <span>{SITE.hours}</span>
              </div>
            </div>

            <div className="border-t border-paper/15 bg-paper/[0.04] p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-11">
              <h3 className="font-display text-xl font-semibold tracking-tight">Request a consultation</h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-paper/45">
                This opens WhatsApp with your details filled in. Nothing is sent to a server from this page.
              </p>

              <form onSubmit={askForPlan} className="mt-5 space-y-4" noValidate>
                <div className="space-y-1.5">
                  <label htmlFor="consult-name" className="text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/60">
                    Your name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="consult-name"
                    value={consult.name}
                    onChange={(event) => {
                      setConsult({ ...consult, name: event.target.value })
                      setConsultErrors((previous) => ({ ...previous, name: undefined }))
                    }}
                    className={cn(
                      'h-11 w-full rounded-md border border-paper/20 bg-paper/10 px-3.5 text-sm text-paper placeholder:text-paper/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold',
                      consultErrors.name && 'border-red-400 focus:border-red-400 focus:ring-red-400',
                    )}
                    placeholder="Full name"
                    autoComplete="name"
                    aria-invalid={Boolean(consultErrors.name)}
                    aria-describedby={consultErrors.name ? 'consult-name-error' : undefined}
                  />
                  {consultErrors.name && (
                    <p id="consult-name-error" role="alert" className="text-[11px] font-medium text-red-300">
                      {consultErrors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="consult-phone" className="text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/60">
                      Mobile <span className="text-gold">*</span>
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      inputMode="numeric"
                      value={consult.phone}
                      onChange={(event) => {
                        setConsult({ ...consult, phone: event.target.value })
                        setConsultErrors((previous) => ({ ...previous, phone: undefined }))
                      }}
                      className={cn(
                        'h-11 w-full rounded-md border border-paper/20 bg-paper/10 px-3.5 text-sm text-paper placeholder:text-paper/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold',
                        consultErrors.phone && 'border-red-400 focus:border-red-400 focus:ring-red-400',
                      )}
                      placeholder="10-digit mobile"
                      autoComplete="tel"
                      aria-invalid={Boolean(consultErrors.phone)}
                      aria-describedby={consultErrors.phone ? 'consult-phone-error' : undefined}
                    />
                    {consultErrors.phone && (
                      <p id="consult-phone-error" role="alert" className="text-[11px] font-medium text-red-300">
                        {consultErrors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="consult-goal" className="text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/60">
                      Primary goal
                    </label>
                    <select
                      id="consult-goal"
                      value={consult.goal}
                      onChange={(event) => setConsult({ ...consult, goal: event.target.value as ConsultForm['goal'] })}
                      className="h-11 w-full rounded-md border border-paper/20 bg-paper/10 px-3 text-sm text-paper focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    >
                      {GOAL_OPTIONS.map((option) => (
                        <option key={option} value={option} className="text-ink">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className={buttonStyles({ variant: 'gold', size: 'md', fullWidth: true })}>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </button>
                <p className="text-center text-[10px] leading-relaxed text-paper/35">
                  Prefer to talk? Call{' '}
                  <a href={`tel:${SITE.phoneRaw}`} className="text-gold hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide border-t border-line py-8 dark:border-white/10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted dark:text-white/45">
            Questions about delivery, authenticity or returns? The answers are already written down.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/faq" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              Read the FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className={buttonStyles({ size: 'sm' })}>
              Talk to the store <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

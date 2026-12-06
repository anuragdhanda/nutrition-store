import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SITE } from '@/data/site'
import { TESTIMONIALS } from '@/data/testimonials'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/lib/whatsapp'

const CURRENT_YEAR = new Date().getFullYear()

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Authentic, or it does not go on the shelf',
    description:
      'We buy through authorised channels, check batch codes and expiry dates, and would rather be out of stock than sell something we cannot stand behind.',
  },
  {
    icon: BadgeCheck,
    title: 'The smallest stack that works',
    description:
      'Most people do not need five tubs. We start with food, sleep and training, then add only what closes a real gap in your routine.',
  },
  {
    icon: Target,
    title: 'Plans built for real life',
    description:
      'Your plan has to survive a job, a family and a kitchen in Narwana — not a perfect week that never happens. We adjust as life changes.',
  },
  {
    icon: Heart,
    title: 'The conversation continues',
    description:
      'A sale is not the end of the relationship. Message us when the plan stops working, when travel disrupts your routine, or when you are unsure.',
  },
]

const TIMELINE = [
  {
    year: '2018',
    title: 'The shutters open',
    description: 'A small counter in Main Market, Narwana, with a simple promise: honest products and honest advice.',
  },
  {
    year: '2020',
    title: 'Guidance goes remote',
    description: 'WhatsApp consultations and all-India delivery let customers outside Jind keep the same support.',
  },
  {
    year: '2023',
    title: 'One thousand stories',
    description: 'The local results wall crosses a thousand customers — from first-time gym members to busy parents.',
  },
  {
    year: 'Today',
    title: 'Still behind the counter',
    description: 'Independent, local and deliberately small. The same team, the same standard, a much longer queue.',
  },
]

export function AboutPage() {
  useDocumentTitle(
    'About the store',
    'Meet Shri Ram Nutrition — an independent supplement store in Narwana, Jind, serving honest guidance and authentic products since 2018.',
  )

  return (
    <>
      <PageIntro
        eyebrow="Our story"
        title={
          <>
            A local store
            <br />
            with a long memory.
          </>
        }
        description="Shri Ram Nutrition has been part of the Narwana main market since 2018. We sell supplements, but the real work is the conversation before and after."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I would like to know more about the store.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Talk to us
          </a>
        }
      />

      <section className="container-wide py-10 sm:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-line bg-soft dark:border-white/10">
              <img
                src="/images/hero.svg"
                alt="A selection of premium supplement packs available at Shri Ram Nutrition"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-sm dark:bg-ink/90 dark:text-paper">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              Since {SITE.foundedYear}
            </div>
            <div className="absolute -bottom-4 right-4 hidden rounded-md border border-line bg-paper px-4 py-3 shadow-lift dark:border-white/15 dark:bg-ink sm:block">
              <p className="font-display text-2xl font-semibold leading-none text-ink dark:text-paper">
                {CURRENT_YEAR - SITE.foundedYear}+
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-muted dark:text-white/40">
                Years in Narwana
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3">Why we opened</p>
            <h2 className="display-title text-[2.4rem] leading-[0.98] sm:text-[3.4rem]">
              Supplements were easy to buy.
              <br />
              Good advice was not.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted dark:text-white/55">
              <p>
                We kept meeting people who had spent money on the wrong product — a mass gainer for
                someone who barely ate, a fat burner for someone who was not sleeping, three tubs when
                one would have done. The internet had plenty of answers. Very little of it was useful
                for a customer standing in front of us.
              </p>
              <p>
                So the store was built the other way around. First understand the person, then the
                routine, then the budget. Products come last. That approach is slower, and it does not
                always make the biggest sale, but it is why customers send their friends and family.
              </p>
              <p>
                Today, most of our business still comes from a conversation in the main market or a
                WhatsApp message from out of town. The counter has changed. The standard has not.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 divide-x divide-line border-y border-line py-4 dark:divide-white/10 dark:border-white/10">
              {[
                { value: '1,200+', label: 'Local results' },
                { value: '4.9/5', label: 'Store rating' },
                { value: '35+', label: 'Curated products' },
              ].map((stat, index) => (
                <div key={stat.label} className={index === 0 ? 'pr-3' : 'px-3 last:pr-0'}>
                  <p className="font-display text-xl font-semibold text-ink dark:text-paper sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.1em] text-muted dark:text-white/35 sm:text-[10px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-soft/40 py-10 dark:border-white/10 dark:bg-white/[0.025] sm:py-14">
        <div className="container-wide">
          <SectionHeader
            eyebrow="What we stand for"
            title="The rules behind the counter."
            description="These are not marketing lines. They are the reasons we sometimes talk a customer out of a purchase."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {PRINCIPLES.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-lg border border-line bg-paper p-5 transition-all duration-300 hover:border-ink hover:shadow-lift dark:border-white/10 dark:bg-ink dark:hover:border-gold sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink dark:bg-white/10 dark:text-paper">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[10px] tracking-[0.16em] text-muted dark:text-white/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted dark:text-white/55">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-wide py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow mb-3">The short version</p>
            <h2 className="display-title text-[2.4rem] leading-[0.98] sm:text-[3.2rem]">
              Eight years,
              <br />
              one street.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted dark:text-white/55">
              We have grown slowly and on purpose. Every year added customers, not a new city or a new
              warehouse.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
            >
              Find the store <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="relative border-l border-line dark:border-white/10">
            {TIMELINE.map((item) => (
              <li key={item.year} className="relative pb-7 pl-6 last:pb-0 sm:pl-8">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-gold dark:border-ink" aria-hidden="true" />
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">{item.year}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-muted dark:text-white/55">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-10 text-paper sm:py-14">
        <div className="container-wide">
          <SectionHeader
            tone="inverse"
            eyebrow="Proof, not promises"
            title="The results are the advertisement."
            description="A few of the people who trusted the process. Their words, with permission."
            action={
              <Link
                to="/#results"
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'sm',
                  className: 'border-paper/30 bg-transparent text-paper hover:bg-paper/10',
                })}
              >
                See the wall <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <figure
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-paper/15 bg-paper/[0.035]"
              >
                <div className="flex items-stretch gap-4 p-4">
                  <img
                    src={item.thumbnail}
                    alt=""
                    loading="lazy"
                    className="h-24 w-20 shrink-0 rounded border border-paper/10 object-cover"
                  />
                  <div className="min-w-0">
                    <span className="inline-flex rounded-full bg-gold px-2 py-0.5 font-display text-[9px] font-semibold uppercase tracking-[0.1em] text-ink">
                      {item.result}
                    </span>
                    <blockquote className="mt-2 line-clamp-4 text-xs leading-relaxed text-paper/60">“{item.quote}”</blockquote>
                    <figcaption className="mt-2 text-[10px] uppercase tracking-[0.1em] text-paper/35">
                      {item.name} · {item.city}
                    </figcaption>
                  </div>
                </div>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-[10px] leading-relaxed text-paper/35">
            Results vary by individual. Customer stories are shared with permission and are not a guarantee.
          </p>
        </div>
      </section>

      <section className="container-wide py-10 sm:py-14">
        <div className="grid overflow-hidden rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[240px] lg:min-h-[380px]">
            <img
              src="/images/map.svg"
              alt="Stylised map placeholder showing the Shri Ram Nutrition location in Narwana"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded bg-paper/90 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.12em] text-muted backdrop-blur-sm dark:bg-ink/90 dark:text-white/50">
              Map placeholder
            </span>
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <p className="eyebrow mb-2">Come say hello</p>
            <h2 className="display-title text-[2.2rem] leading-[0.98] sm:text-[2.9rem]">
              The kettle is on.
              <br />
              Bring your questions.
            </h2>
            <div className="mt-5 space-y-3.5 border-y border-line py-4 dark:border-white/10">
              <p className="flex items-start gap-2.5 text-sm leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {SITE.address.full}
              </p>
              <p className="flex items-start gap-2.5 text-sm">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {SITE.hours}
              </p>
              <a href={`tel:${SITE.phoneRaw}`} className="flex items-center gap-2.5 text-sm font-semibold hover:underline">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="mt-5 flex flex-col gap-2 xs:flex-row">
              <Link to="/contact" className={buttonStyles({ size: 'md' })}>
                Visit the store <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink('Hi Shri Ram Nutrition! I would like to visit the store.')}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'secondary', size: 'md' })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

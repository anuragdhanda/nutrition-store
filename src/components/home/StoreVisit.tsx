import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'
import { SITE } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

/** Local trust section with a hand-drawn map placeholder and direct contact actions. */
export function StoreVisit() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.full)}`

  return (
    <section className="border-y border-line bg-soft py-12 dark:border-white/10 dark:bg-white/[0.035] sm:py-16 lg:py-20">
      <div className="container-wide">
        <div className="grid overflow-hidden rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-[560px]">
            <img
              src="/images/map.svg"
              alt="Stylised map placeholder showing the Shri Ram Nutrition location near Main Market, Narwana"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded bg-paper/90 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.12em] text-muted shadow-sm backdrop-blur-sm dark:bg-ink/90 dark:text-white/50">
              Map placeholder · replace with live embed
            </span>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <p className="eyebrow mb-3">Visit our store</p>
            <h2 className="display-title text-[2.2rem] leading-[0.95] sm:text-[3rem]">
              Come in. Talk to a coach.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted dark:text-white/55">
              We are in the main market in Narwana. Walk in with your goal, current routine and
              questions — leave with a plan that makes sense for your life.
            </p>

            <div className="mt-6 space-y-4 border-y border-line py-5 dark:border-white/10">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted dark:text-white/45">Address</p>
                  <p className="mt-1 text-sm leading-relaxed">{SITE.address.full}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted dark:text-white/45">Open</p>
                  <p className="mt-1 text-sm">{SITE.hours}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted dark:text-white/45">Call the store</p>
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="mt-1 inline-block text-sm font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 xs:flex-row">
              <a href={`tel:${SITE.phoneRaw}`} className={buttonStyles({ size: 'md' })}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call now
              </a>
              <a
                href={whatsappLink('Hi Shri Ram Nutrition! I want to visit the store. Please share the exact location.')}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'secondary', size: 'md' })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 px-2 text-xs font-semibold text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
              >
                Get directions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

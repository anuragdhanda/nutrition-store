import { ArrowUpRight, Instagram } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SITE } from '@/data/site'

const tiles = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: n,
  image: `/images/instagram/ig-${n}.svg`,
  alt: ['No shortcuts', 'Real results', 'Earn it', 'Stay lean', 'Build up', 'Show up'][n - 1],
}))

/** Instagram proof wall. All tiles link to the shop profile. */
export function InstagramSection() {
  return (
    <section className="section-space">
      <div className="container-wide">
        <SectionHeader
          eyebrow="On the feed"
          title="From the gym floor to your feed."
          description="Transformation videos, honest product notes and everyday training reminders from the store."
          action={
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-ink px-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-gold focus-ring dark:border-paper dark:hover:border-gold"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {SITE.instagramHandle}
            </a>
          }
        />

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 lg:grid-cols-6">
          {tiles.map((tile) => (
            <a
              key={tile.id}
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm bg-soft focus-ring dark:bg-white/5"
              aria-label={`Open ${SITE.instagramHandle} on Instagram — ${tile.alt}`}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/25" />
              <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-paper backdrop-blur-sm transition group-hover:bg-gold group-hover:text-ink">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="absolute bottom-2 left-2 hidden items-center gap-1 text-[10px] font-semibold text-paper opacity-0 transition-opacity group-hover:opacity-100 sm:flex">
                View post <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5 dark:border-white/10">
          <p className="text-xs text-muted dark:text-white/45">
            Tag <span className="font-semibold text-ink dark:text-paper">{SITE.instagramHandle}</span> or share your progress with us.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold underline decoration-line underline-offset-4 transition hover:decoration-gold"
          >
            Follow the journey <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

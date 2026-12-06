import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TESTIMONIALS } from '@/data/testimonials'
import { SITE } from '@/data/site'

const CURRENT_YEAR = new Date().getFullYear()

interface ResultsSectionProps {
  limit?: number
  includeStats?: boolean
}

/** Video-first transformation wall inspired by the shop's Instagram results. */
export function ResultsSection({ limit = 4, includeStats = true }: ResultsSectionProps) {
  const items = TESTIMONIALS.slice(0, limit)

  return (
    <section id="results" className="scroll-mt-24 bg-ink section-space text-paper">
      <div className="container-wide">
        <SectionHeader
          tone="inverse"
          eyebrow="Real results"
          title="Real people. Real progress."
          description="No filters, no quick fixes. These are customers who showed up, followed the plan and earned their results with us."
          action={
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: 'secondary',
                size: 'sm',
                className: 'border-paper/30 bg-transparent text-paper hover:bg-paper/10',
              })}
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              See more on Instagram
            </a>
          }
        />

        {includeStats && (
          <div className="mb-8 grid grid-cols-3 divide-x divide-paper/15 border-y border-paper/15 py-5 sm:mb-10">
            <div className="px-2 first:pl-0 sm:px-5">
              <p className="font-display text-2xl font-semibold text-gold sm:text-4xl">1,200+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-paper/45 sm:text-xs">Local results</p>
            </div>
            <div className="px-2 sm:px-5">
              <p className="font-display text-2xl font-semibold text-gold sm:text-4xl">4.9/5</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-paper/45 sm:text-xs">Store rating</p>
            </div>
            <div className="px-2 sm:px-5">
              <p className="font-display text-2xl font-semibold text-gold sm:text-4xl">{CURRENT_YEAR - SITE.foundedYear}+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-paper/45 sm:text-xs">Years trusted</p>
            </div>
          </div>
        )}

        <div className="hide-scrollbar flex snap-x gap-3 overflow-x-auto pb-1 sm:gap-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {items.map((item) => (
            <a
              key={item.id}
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="group w-[78%] max-w-[310px] shrink-0 snap-start overflow-hidden rounded-md border border-paper/15 bg-paper/[0.035] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 md:w-auto md:max-w-none"
              aria-label={`Watch ${item.name}'s ${item.result} transformation on Instagram`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
                  <Play className="h-2.5 w-2.5 fill-gold text-gold" aria-hidden="true" /> Result video
                </span>
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper/15 text-paper backdrop-blur-sm transition group-hover:bg-gold group-hover:text-ink">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <span className="absolute bottom-3 left-3 rounded-full bg-gold px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                  {item.result}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <span className="text-[10px] uppercase tracking-[0.1em] text-paper/40">{item.city}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-paper/55">{item.quote}</p>
                <div className="mt-3 flex items-center justify-between border-t border-paper/10 pt-2.5">
                  <span className="text-[10px] text-paper/40">{item.duration} · {item.product}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-3 border-t border-paper/15 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-paper/45">
            Results vary by individual. Our customers’ stories are shared with permission.
          </p>
          <Link
            to="/about"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-gold transition hover:underline"
          >
            Meet the store <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

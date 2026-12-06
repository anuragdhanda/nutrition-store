import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GOAL_CARDS } from '@/data/categories'
import { cn } from '@/lib/utils'

/** The two most important shopping pathways: weight gain and weight loss. */
export function GoalCards() {
  return (
    <section className="section-space">
      <div className="container-wide">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">Shop by goal</p>
            <h2 className="display-title max-w-2xl text-[2rem] sm:text-[2.6rem] lg:text-[3rem]">
              What are you working toward?
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted dark:text-white/55">
            Start with the result you want. We will help you choose the right products and a realistic
            plan to get there.
          </p>
        </div>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
          {GOAL_CARDS.map((card) => {
            const dark = card.goal === 'gain'
            return (
              <Link
                key={card.goal}
                to={`/shop?goal=${card.goal}`}
                className={cn(
                  'group relative flex min-h-[420px] flex-col overflow-hidden rounded-lg border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:grid sm:min-h-[360px] sm:grid-cols-[1.08fr_0.92fr]',
                  dark
                    ? 'border-ink bg-ink text-paper dark:border-white/15'
                    : 'border-line bg-soft text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-paper',
                )}
              >
                <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className={cn(
                        'eyebrow',
                        dark ? 'text-paper/55' : 'text-muted dark:text-white/50',
                      )}
                    >
                      {card.eyebrow}
                    </p>
                    <span
                      className={cn(
                        'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                        dark ? 'border-paper/20 text-gold' : 'border-ink/15 text-ink dark:border-white/20 dark:text-gold',
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="display-title mt-5 text-[2.7rem] leading-[0.9] sm:text-[3.5rem] lg:text-[4rem]">
                    {card.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-4 max-w-xs text-sm leading-relaxed',
                      dark ? 'text-paper/60' : 'text-muted dark:text-white/55',
                    )}
                  >
                    {card.description}
                  </p>

                  <div className="mt-auto pt-7">
                    <span
                      className={cn(
                        'inline-flex min-h-11 items-center gap-2 border-b pb-1 text-sm font-semibold',
                        dark
                          ? 'border-paper/30 text-paper group-hover:border-gold'
                          : 'border-ink/25 text-ink group-hover:border-gold dark:border-white/30 dark:text-paper',
                      )}
                    >
                      {card.cta}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="relative min-h-[235px] overflow-hidden sm:min-h-0">
                  <img
                    src={card.image}
                    alt={`${card.title} supplements`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { ArrowRight, Check, ShieldCheck, Star, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { Rating } from '@/components/ui/Rating'
import { BRANDS } from '@/data/products'
import { SITE } from '@/data/site'

/** Editorial hero: strong headline, clear goal pathways, and a self-contained packshot. */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper dark:border-white/10 dark:bg-ink">
      <div className="container-wide grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-16 xl:gap-20">
        <div className="relative z-10">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <p className="eyebrow text-ink/65 dark:text-white/55">
              Narwana’s trusted nutrition store · Since {SITE.foundedYear}
            </p>
          </div>

          <h1 className="display-title max-w-[720px] text-[2.8rem] xs:text-[3.25rem] sm:text-[4.4rem] lg:text-[4.9rem] xl:text-[5.8rem]">
            Gain muscle.
            <br />
            Lose fat.
            <br />
            <span className="relative inline-block">
              Get real results.
              <span className="absolute -bottom-1 left-0 h-1 w-full bg-gold sm:h-1.5" aria-hidden="true" />
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted dark:text-white/60 sm:text-base">
            Authentic supplements, practical diet guidance and a team that has helped over a thousand
            local customers train toward real, sustainable progress.
          </p>

          <div className="mt-7 flex flex-col gap-2.5 xs:flex-row sm:gap-3">
            <Link
              to="/shop?goal=gain"
              className={buttonStyles({ size: 'lg', className: 'justify-between xs:justify-center' })}
            >
              Shop weight gain
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/shop?goal=loss"
              className={buttonStyles({ variant: 'secondary', size: 'lg', className: 'justify-between xs:justify-center' })}
            >
              Shop weight loss
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-line pt-6 dark:border-white/10">
            <div>
              <div className="flex items-center gap-1.5">
                <Rating rating={4.9} showValue={false} />
                <span className="text-xs font-semibold">4.9/5</span>
              </div>
              <p className="mt-1 text-[11px] text-muted dark:text-white/50">2,300+ happy customers</p>
            </div>
            <div className="hidden h-8 w-px bg-line dark:bg-white/15 xs:block" aria-hidden="true" />
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
              100% authentic
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <Truck className="h-4 w-4 text-gold" aria-hidden="true" />
              All India delivery
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <Check className="h-4 w-4 text-gold" aria-hidden="true" />
              COD available
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px] lg:mr-0">
          <div className="relative overflow-hidden rounded-lg border border-line bg-soft dark:border-white/10">
            <img
              src="/images/hero.svg"
              alt="Selection of premium whey, mass gainer and creatine packs available at Shri Ram Nutrition"
              className="h-auto w-full object-cover"
              width={1100}
              height={1250}
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute left-3 top-3 rounded-md border border-line/70 bg-paper/95 px-3 py-2 shadow-float backdrop-blur-sm dark:border-white/15 dark:bg-ink/90 sm:left-5 sm:top-5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.08em]">Authentic stock</p>
                  <p className="text-[10px] text-muted dark:text-white/50">Batch checked before dispatch</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 right-3 max-w-[205px] rounded-md bg-ink p-3.5 text-paper shadow-float sm:bottom-5 sm:right-5 sm:p-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-gold text-gold" strokeWidth={0} aria-hidden="true" />
                ))}
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold leading-none">+8 kg in 2 months</p>
              <p className="mt-1 text-[10px] text-paper/55">Rohit · Narwana · verified result</p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-gold">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-gold/50">
                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
                Real customer story
              </div>
            </div>
          </div>

          <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden="true">
            <p className="vertical-label font-display text-[10px] uppercase tracking-[0.3em] text-muted dark:text-white/40">
              Sahi nutrition · Asli result
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-line dark:border-white/10">
        <div className="container-wide flex items-center gap-4 overflow-hidden py-4 sm:gap-7">
          <p className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-white/40 sm:text-[10px]">
            Trusted brands
          </p>
          <div className="hide-scrollbar flex items-center gap-6 overflow-x-auto whitespace-nowrap sm:gap-10">
            {BRANDS.slice(0, 10).map((brand) => (
              <span
                key={brand}
                className="font-display text-sm font-medium uppercase tracking-[0.03em] text-ink/45 dark:text-white/35 sm:text-base"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

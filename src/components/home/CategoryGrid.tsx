import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CATEGORIES } from '@/data/categories'

/** Visual category browser. Uses local category artwork rather than remote images. */
export function CategoryGrid() {
  return (
    <section className="border-y border-line bg-soft/50 section-space dark:border-white/10 dark:bg-white/[0.025]">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Find your formula"
          title="Shop by category"
          description="Everything from daily whey to the small accessories that make the routine easier."
          action={
            <Link to="/shop" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              Shop all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-3 gap-2.5 xs:gap-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-9">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/shop?category=${category.slug}`}
              className="group flex flex-col overflow-hidden rounded-md border border-line bg-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-lift focus-ring dark:border-white/10 dark:bg-ink dark:hover:border-gold"
            >
              <div className="aspect-square overflow-hidden bg-soft dark:bg-white/5">
                <img
                  src={category.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex min-h-[58px] flex-col justify-center px-2.5 py-2.5">
                <p className="text-[11px] font-semibold leading-tight sm:text-xs">{category.name}</p>
                <p className="mt-1 hidden text-[9px] uppercase tracking-[0.1em] text-muted dark:text-white/40 sm:block">
                  {category.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

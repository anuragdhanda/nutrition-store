import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { buttonStyles } from '@/components/ui/Button'
import type { Product } from '@/types'

interface ProductCarouselProps {
  eyebrow?: string
  title: string
  description?: string
  products: Product[]
  viewAllTo?: string
  viewAllLabel?: string
}

/** Snap-scrolling product shelf with desktop arrow controls. */
export function ProductCarousel({
  eyebrow,
  title,
  description,
  products,
  viewAllTo = '/shop',
  viewAllLabel = 'View all',
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const track = trackRef.current
    if (!track) return
    const amount = Math.max(280, track.clientWidth * 0.8)
    track.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  return (
    <section className="section-space">
      <div className="container-wide">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 lg:flex">
                <button
                  type="button"
                  onClick={() => scroll('left')}
                  className={buttonStyles({ variant: 'secondary', size: 'icon' })}
                  aria-label="Scroll products left"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll('right')}
                  className={buttonStyles({ variant: 'secondary', size: 'icon' })}
                  aria-label="Scroll products right"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <Link to={viewAllTo} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                {viewAllLabel}
              </Link>
            </div>
          }
        />
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-1 sm:gap-4 sm:px-6 lg:px-10 xl:px-12"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[76%] max-w-[290px] shrink-0 snap-start xs:w-[46%] sm:w-[calc((100%-2rem)/2)] sm:max-w-none md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

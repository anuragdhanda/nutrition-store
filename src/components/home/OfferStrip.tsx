import { ArrowRight, BadgeCheck, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { getProductById } from '@/data/products'
import { discountPercent, formatINR } from '@/lib/utils'

/** High-contrast offer strip for the shop's simple, price-led promotions. */
export function OfferStrip() {
  const product = getProductById('p09')!
  const off = discountPercent(product.price, product.mrp)

  return (
    <section className="overflow-hidden bg-ink text-paper">
      <div className="container-wide grid gap-6 py-10 sm:py-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:py-16">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 font-display text-[10px] font-medium uppercase tracking-[0.14em] text-gold">
              <Clock3 className="h-3 w-3" aria-hidden="true" /> This week’s special
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-paper/45">While stock lasts</span>
          </div>

          <h2 className="display-title mt-5 text-[3.2rem] sm:text-[4.5rem] lg:text-[5.2rem]">
            Price <span className="text-gold">₹1,399</span>
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/60 sm:text-base">
            {product.name} by {product.brand} — micronised, unflavoured and easy to mix. A simple
            starting point for strength, power and recovery.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={`/product/${product.slug}`} className={buttonStyles({ variant: 'gold', size: 'lg' })}>
              Order now <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div>
              <p className="text-xs text-paper/45">
                MRP <span className="line-through">{formatINR(product.mrp)}</span>
              </p>
              <p className="mt-0.5 text-xs font-semibold text-gold">Save {formatINR(product.mrp - product.price)} · {off}% off</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] text-paper/50">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" /> Batch checked
            </span>
            <span>Free delivery above ₹999</span>
            <span>COD available</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-x-8 bottom-8 top-8 rounded-full border border-paper/10" aria-hidden="true" />
          <div className="absolute inset-x-16 bottom-16 top-16 rounded-full border border-gold/25" aria-hidden="true" />
          <img
            src={product.images[0]}
            alt={`${product.name} pack`}
            loading="lazy"
            className="relative z-10 mx-auto max-h-[340px] w-full max-w-[430px] object-contain sm:max-h-[400px]"
          />
          <div className="absolute right-0 top-4 rounded-md border border-paper/15 bg-paper/5 px-3 py-2 backdrop-blur-sm sm:right-4">
            <p className="font-display text-[10px] uppercase tracking-[0.14em] text-paper/45">Also available</p>
            <p className="mt-1 text-xs font-semibold">Creatine · 100 g / 250 g</p>
          </div>
        </div>
      </div>
    </section>
  )
}

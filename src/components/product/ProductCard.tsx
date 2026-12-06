import { Heart, Plus, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Rating } from '@/components/ui/Rating'
import { ProductImage } from '@/components/product/ProductImage'
import { discountPercent, formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useUiStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  className?: string
  priority?: boolean
}

export function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const addToast = useToastStore((state) => state.addToast)
  const openQuickView = useUiStore((state) => state.openQuickView)

  const isWished = wishlistIds.includes(product.id)
  const off = discountPercent(product.price, product.mrp)
  const outOfStock = product.stock === 0

  const handleWishlist = () => {
    const added = toggleWishlist(product.id)
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to wishlist' : 'Removed from wishlist',
      description: product.name,
    })
  }

  const handleAdd = () => {
    addItem(product, {
      flavor: product.flavors[0],
      size: product.sizes[0],
      quantity: 1,
    })
    addToast({
      type: 'success',
      title: 'Added to cart',
      description: `${product.name} · ${product.flavors[0]} · ${product.sizes[0]}`,
    })
  }

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift dark:border-white/10 dark:bg-ink',
        className,
      )}
    >
      <div className="product-media aspect-[4/5]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full focus-ring"
          aria-label={`View ${product.name}`}
        >
          <ProductImage
            src={product.images[0]}
            alt={`${product.brand} ${product.name} pack`}
            className="h-full w-full p-3 sm:p-4"
            imageClassName="transition-transform duration-500 group-hover:scale-[1.035]"
            eager={priority}
          />
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {product.bestSeller && <Badge variant="dark">Best seller</Badge>}
          {product.isNew && <Badge variant="gold">New</Badge>}
          {off > 0 && !product.isNew && !product.bestSeller && (
            <Badge variant="gold">{off}% off</Badge>
          )}
          {outOfStock && <Badge variant="danger">Sold out</Badge>}
        </div>

        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={isWished}
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-full border bg-paper/90 backdrop-blur-sm transition hover:bg-paper focus-ring dark:bg-ink/85 dark:hover:bg-ink',
              isWished
                ? 'border-gold text-gold'
                : 'border-line/70 text-ink dark:border-white/15 dark:text-paper',
            )}
          >
            <Heart className={cn('h-[18px] w-[18px]', isWished && 'fill-gold')} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-line/70 bg-paper/90 text-ink backdrop-blur-sm transition hover:bg-paper focus-ring group-hover:flex dark:border-white/15 dark:bg-ink/85 dark:text-paper"
          >
            <ShoppingBag className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/50">
            {product.brand}
          </p>
          <Rating rating={product.rating} showValue size="sm" className="shrink-0" />
        </div>

        <h3 className="mt-1.5 min-h-[2.5rem] text-[13px] font-semibold leading-snug sm:text-sm">
          <Link to={`/product/${product.slug}`} className="line-clamp-2 transition hover:text-muted dark:hover:text-white/70">
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold leading-none tracking-tight sm:text-xl">
              {formatINR(product.price)}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-muted line-through dark:text-white/40">
                {formatINR(product.mrp)}
              </span>
              {off > 0 && <span className="text-[10px] font-semibold text-success">{off}% off</span>}
            </div>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={outOfStock}
            aria-label={outOfStock ? `${product.name} is sold out` : `Add ${product.name} to cart`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-ink text-paper transition hover:border-gold hover:bg-ink focus-ring disabled:cursor-not-allowed disabled:opacity-35 dark:border-paper dark:bg-paper dark:text-ink dark:hover:border-gold"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

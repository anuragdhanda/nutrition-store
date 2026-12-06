import { useState } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Rating } from '@/components/ui/Rating'
import { ProductImage } from '@/components/product/ProductImage'
import { getProductById } from '@/data/products'
import { discountPercent, formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useUiStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'
import type { Product } from '@/types'

function QuickViewContent({ product }: { product: Product }) {
  const [flavor, setFlavor] = useState(product.flavors[0])
  const [size, setSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const addToast = useToastStore((state) => state.addToast)
  const closeQuickView = useUiStore((state) => state.closeQuickView)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const isWished = wishlistIds.includes(product.id)
  const off = discountPercent(product.price, product.mrp)
  const outOfStock = product.stock === 0

  const handleAdd = () => {
    addItem(product, { flavor, size, quantity })
    addToast({
      type: 'success',
      title: 'Added to cart',
      description: `${product.name} · ${flavor} · ${size}`,
    })
    closeQuickView()
  }

  return (
    <div className="grid gap-5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-7">
      <div className="product-media rounded-md">
        <ProductImage
          src={product.images[0]}
          alt={`${product.brand} ${product.name}`}
          className="aspect-square h-full w-full p-4"
        />
        {off > 0 && (
          <Badge variant="gold" className="absolute left-3 top-3">
            {off}% off
          </Badge>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted dark:text-white/50">
          {product.brand}
        </p>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-tight tracking-tight">
          {product.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Rating rating={product.rating} reviewsCount={product.reviewsCount} />
          <Badge variant={product.goal === 'gain' ? 'gold' : 'success'}>
            {product.goal === 'gain' ? 'Weight gain' : 'Weight loss'}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="font-display text-2xl font-semibold">{formatINR(product.price)}</span>
          <span className="text-sm text-muted line-through dark:text-white/40">{formatINR(product.mrp)}</span>
          {off > 0 && <span className="text-xs font-semibold text-success">Save {off}%</span>}
        </div>

        <div className="mt-5 space-y-3.5">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/50">
              Flavour
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.flavors.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFlavor(option)}
                  className={`min-h-11 rounded border px-3 text-xs transition focus-ring ${
                    flavor === option
                      ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                      : 'border-line text-ink hover:border-ink dark:border-white/20 dark:text-paper dark:hover:border-gold'
                  }`}
                  aria-pressed={flavor === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/50">
              Size
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  className={`min-h-11 rounded border px-3 text-xs transition focus-ring ${
                    size === option
                      ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                      : 'border-line text-ink hover:border-ink dark:border-white/20 dark:text-paper dark:hover:border-gold'
                  }`}
                  aria-pressed={size === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} compact />
            <p className={`text-xs font-medium ${outOfStock ? 'text-danger' : 'text-success'}`}>
              {outOfStock ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Button fullWidth onClick={handleAdd} disabled={outOfStock} leftIcon={<ShoppingBag className="h-4 w-4" />}>
            Add to cart
          </Button>
          <button
            type="button"
            onClick={() => {
              const added = toggleWishlist(product.id)
              addToast({
                type: added ? 'success' : 'info',
                title: added ? 'Saved to wishlist' : 'Removed from wishlist',
              })
            }}
            aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={isWished}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line transition hover:border-ink focus-ring dark:border-white/20 dark:hover:border-gold"
          >
            <Heart className={`h-4 w-4 ${isWished ? 'fill-gold text-gold' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <Link
          to={`/product/${product.slug}`}
          onClick={closeQuickView}
          className="mt-3 inline-block text-xs font-semibold underline decoration-line underline-offset-4 transition hover:decoration-gold"
        >
          View full details
        </Link>
      </div>
    </div>
  )
}

export function QuickViewModal() {
  const quickViewId = useUiStore((state) => state.quickViewId)
  const closeQuickView = useUiStore((state) => state.closeQuickView)
  const product = quickViewId ? getProductById(quickViewId) : undefined

  return (
    <Modal open={Boolean(product)} onClose={closeQuickView} title="Quick view" size="lg">
      {product && <QuickViewContent key={product.id} product={product} />}
    </Modal>
  )
}

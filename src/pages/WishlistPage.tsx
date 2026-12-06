import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductCard } from '@/components/product/ProductCard'
import { buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BEST_SELLERS, getProductById } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useWishlistStore } from '@/store/wishlistStore'

export function WishlistPage() {
  useDocumentTitle('Your wishlist', 'Products saved for later at Shri Ram Nutrition.')

  const ids = useWishlistStore((state) => state.ids)
  const clear = useWishlistStore((state) => state.clear)
  const addItem = useCartStore((state) => state.addItem)
  const addToast = useToastStore((state) => state.addToast)

  const products = ids.map((id) => getProductById(id)).filter((product) => Boolean(product))
  const available = products.filter((product) => product && product.stock > 0)
  const recommendations = BEST_SELLERS.filter((product) => !ids.includes(product.id)).slice(0, 4)

  const addAll = () => {
    if (available.length === 0) return
    available.forEach((product) => {
      if (!product) return
      addItem(product, { flavor: product.flavors[0], size: product.sizes[0], quantity: 1 })
    })
    addToast({
      type: 'success',
      title: `${available.length} item${available.length === 1 ? '' : 's'} added to cart`,
      description: 'Adjust flavours and sizes in the cart before checkout.',
    })
  }

  return (
    <>
      <PageIntro
        eyebrow="Saved for later"
        title="Your wishlist."
        description="Keep the products you are considering in one place. Saved items live on this device, so they will still be here when you return."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
        actions={
          ids.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                clear()
                addToast({ type: 'info', title: 'Wishlist cleared' })
              }}
              className={buttonStyles({ variant: 'secondary', size: 'sm' })}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Clear wishlist
            </button>
          ) : undefined
        }
      />

      <section className="container-wide py-8 sm:py-12">
        {products.length === 0 ? (
          <div className="mx-auto max-w-3xl">
            <EmptyState
              icon={Heart}
              title="Nothing saved yet"
              description="Tap the heart on any product to keep it here. Compare formulas, sizes and prices before deciding."
              action={
                <Link to="/shop" className={buttonStyles({ size: 'lg' })}>
                  Browse the shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-col gap-2 border-b border-line pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted dark:text-white/55">
                <strong className="font-semibold text-ink dark:text-paper">{products.length}</strong> saved product
                {products.length === 1 ? '' : 's'}
                {available.length > 0 && ` · ${available.length} ready to ship`}
              </p>
              <button type="button" onClick={addAll} className={buttonStyles({ size: 'sm' })}>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Add available to cart
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) =>
                product ? <ProductCard key={product.id} product={product} /> : null,
              )}
            </div>

            <div className="mt-6 rounded-lg border border-line bg-soft/50 p-4 text-[11px] leading-relaxed text-muted dark:border-white/10 dark:bg-white/[0.035] dark:text-white/50">
              Wishlist and cart data are stored in this browser. Clearing browser data will remove them.
            </div>
          </>
        )}
      </section>

      {recommendations.length > 0 && (
        <section className="container-wide border-t border-line py-10 dark:border-white/10 sm:py-14">
          <SectionHeader
            eyebrow="Still deciding?"
            title="Best sellers to consider"
            description="The products our regulars reach for most often."
            action={
              <Link
                to="/shop?sort=featured"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
              >
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {recommendations.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

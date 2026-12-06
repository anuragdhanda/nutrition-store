import {
  ArrowRight,
  Heart,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CouponBox } from '@/components/commerce/CouponBox'
import { OrderSummary } from '@/components/commerce/OrderSummary'
import { ProductCard } from '@/components/product/ProductCard'
import { buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageIntro } from '@/components/ui/PageIntro'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BEST_SELLERS, NEW_ARRIVALS, PRODUCTS } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { FREE_SHIPPING_THRESHOLD, getCartTotals } from '@/lib/pricing'
import { formatINR } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'
import { getCartLineId, useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useWishlistStore } from '@/store/wishlistStore'

export function CartPage() {
  useDocumentTitle('Your cart', 'Review your Shri Ram Nutrition cart, apply a coupon and continue to checkout.')

  const items = useCartStore((state) => state.items)
  const coupon = useCartStore((state) => state.coupon)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const addToast = useToastStore((state) => state.addToast)

  const totals = getCartTotals(items, coupon)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const cartProductIds = new Set(items.map((item) => item.productId))
  const recommendations = [...BEST_SELLERS, ...NEW_ARRIVALS, ...PRODUCTS]
    .filter((product) => !cartProductIds.has(product.id) && product.stock > 0)
    .filter((product, index, list) => list.findIndex((item) => item.id === product.id) === index)
    .slice(0, 4)

  const handleRemove = (lineId: string, name: string) => {
    removeItem(lineId)
    addToast({ type: 'info', title: 'Removed from cart', description: name })
  }

  const moveToWishlist = (item: (typeof items)[number]) => {
    if (!wishlistIds.includes(item.productId)) toggleWishlist(item.productId)
    removeItem(getCartLineId(item.productId, item.flavor, item.size))
    addToast({
      type: 'success',
      title: 'Moved to wishlist',
      description: item.name,
    })
  }

  return (
    <>
      <PageIntro
        eyebrow="Shopping bag"
        title="Your cart."
        description={
          items.length > 0
            ? `${count} item${count === 1 ? '' : 's'} selected. Check the sizes and flavours before checkout — we pack exactly what is shown here.`
            : 'Your bag is waiting for something useful. Start with your goal and we will help you build a sensible stack.'
        }
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Cart' }]}
        actions={
          <Link to="/shop" className={buttonStyles({ variant: 'secondary' })}>
            Continue shopping <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        {items.length === 0 ? (
          <div className="mx-auto max-w-3xl">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              description="Pick a goal below or browse the full shelf. Every order includes free diet guidance and authenticity checks."
              action={
                <div className="flex flex-col gap-2 xs:flex-row">
                  <Link to="/shop?goal=gain" className={buttonStyles()}>
                    Shop weight gain
                  </Link>
                  <Link to="/shop?goal=loss" className={buttonStyles({ variant: 'secondary' })}>
                    Shop weight loss
                  </Link>
                </div>
              }
            />
            <div className="mt-6 flex items-center justify-center">
              <a
                href={whatsappLink('Hi Shri Ram Nutrition! I need help building a supplement stack.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-success transition hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask the store for a recommendation
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start xl:gap-8">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-semibold tracking-tight">Items in your cart</h2>
                <Link
                  to="/shop"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
                >
                  Add more
                </Link>
              </div>

              <div className="rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
                <div className="border-b border-line bg-soft/60 px-4 py-3 dark:border-white/10 dark:bg-white/[0.035] sm:px-5">
                  <div className="flex items-center gap-2 text-xs">
                    <Truck className="h-4 w-4 text-ink dark:text-paper" aria-hidden="true" />
                    {totals.freeShippingRemaining > 0 ? (
                      <p>
                        Add <strong>{formatINR(totals.freeShippingRemaining)}</strong> more for free delivery
                      </p>
                    ) : (
                      <p className="font-medium text-success">Free delivery unlocked on this order</p>
                    )}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line dark:bg-white/15">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                    />
                  </div>
                </div>

                <ul className="divide-y divide-line dark:divide-white/10">
                  {items.map((item) => {
                    const lineId = getCartLineId(item.productId, item.flavor, item.size)
                    return (
                      <li key={lineId} className="p-3.5 sm:p-5">
                        <div className="flex gap-3 sm:gap-4">
                          <Link
                            to={`/product/${item.slug}`}
                            className="flex h-28 w-24 shrink-0 items-center justify-center rounded-md border border-line bg-soft p-2 transition hover:border-ink focus-ring dark:border-white/10 dark:bg-white/5 dark:hover:border-gold sm:h-32 sm:w-28"
                            aria-label={`View ${item.name}`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/45">
                                  {item.brand}
                                </p>
                                <h3 className="mt-0.5 text-sm font-semibold leading-snug sm:text-base">
                                  <Link to={`/product/${item.slug}`} className="hover:underline">
                                    {item.name}
                                  </Link>
                                </h3>
                                <p className="mt-1 text-[11px] text-muted dark:text-white/50">
                                  {item.flavor} · {item.size}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemove(lineId, item.name)}
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-muted transition hover:bg-danger/10 hover:text-danger focus-ring"
                                aria-label={`Remove ${item.name} from cart`}
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                              <QuantityStepper
                                value={item.quantity}
                                onChange={(value) => updateQuantity(lineId, value)}
                                compact
                                label={`Quantity for ${item.name}`}
                              />
                              <div className="text-right">
                                <p className="font-display text-xl font-semibold leading-none">
                                  {formatINR(item.price * item.quantity)}
                                </p>
                                <p className="mt-1 text-[11px] text-muted dark:text-white/45">
                                  {formatINR(item.price)} each
                                </p>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2.5 dark:border-white/10">
                              <button
                                type="button"
                                onClick={() => moveToWishlist(item)}
                                className="inline-flex min-h-11 items-center gap-1.5 text-[10px] font-medium text-muted transition hover:text-ink dark:text-white/45 dark:hover:text-paper"
                              >
                                <Heart className="h-3.5 w-3.5" aria-hidden="true" /> Move to wishlist
                              </button>
                              <span className="hidden text-[10px] text-success sm:inline">In stock · ready to dispatch</span>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, label: 'Authenticity checked', note: 'Batch and expiry verified' },
                  { icon: Truck, label: 'All India delivery', note: 'Free above ₹999' },
                  { icon: RotateCcw, label: '7-day returns', note: 'On sealed products' },
                ].map(({ icon: Icon, label, note }) => (
                  <div
                    key={label}
                    className="flex items-start gap-2.5 rounded-md border border-line bg-soft/40 p-3 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold">{label}</p>
                      <p className="mt-0.5 text-[10px] text-muted dark:text-white/45">{note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-3 lg:sticky lg:top-24">
              <CouponBox className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink" />
              <OrderSummary
                lines={items}
                totals={totals}
                couponCode={coupon?.code}
                showItemList={false}
              >
                <Link to="/checkout" className={buttonStyles({ fullWidth: true, size: 'lg' })}>
                  Proceed to checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-2.5 text-center text-[10px] text-muted dark:text-white/40">
                  Upfront delivery is calculated at checkout. COD available on most pincodes.
                </p>
                <a
                  href={whatsappLink(
                    `Hi Shri Ram Nutrition! I have a question about my cart:\n\n${items
                      .map((item) => `${item.name} (${item.flavor}, ${item.size}) x${item.quantity}`)
                      .join('\n')}`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 text-[11px] font-semibold text-success transition hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Ask about this order
                </a>
              </OrderSummary>
            </aside>
          </div>
        )}
      </section>

      {recommendations.length > 0 && (
        <section className="container-wide border-t border-line py-10 dark:border-white/10 sm:py-14">
          <SectionHeader
            eyebrow="Complete your stack"
            title={items.length > 0 ? 'Popular pairings' : 'Popular picks'}
            description="Customer favourites that work well with the rest of the shelf."
            action={
              <Link
                to="/shop"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
              >
                Shop all <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

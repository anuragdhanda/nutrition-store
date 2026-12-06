import { ArrowRight, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { Drawer } from '@/components/ui/Drawer'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { getCartTotals } from '@/lib/pricing'
import { formatINR } from '@/lib/utils'
import { getCartLineId, useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useUiStore } from '@/store/uiStore'

/** Slide-over mini cart available from every page. */
export function CartDrawer() {
  const open = useUiStore((state) => state.cartOpen)
  const closeCart = useUiStore((state) => state.closeCart)
  const items = useCartStore((state) => state.items)
  const coupon = useCartStore((state) => state.coupon)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const addToast = useToastStore((state) => state.addToast)
  const totals = getCartTotals(items, coupon)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleRemove = (lineId: string, name: string) => {
    removeItem(lineId)
    addToast({ type: 'info', title: 'Removed from cart', description: name })
  }

  return (
    <Drawer open={open} onClose={closeCart} title={`Your cart (${count})`} side="right">
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
          <span className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-soft dark:bg-white/10">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="font-display text-2xl font-semibold">Your cart is empty</h3>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted dark:text-white/60">
            Pick a goal and we will help you build a sensible stack.
          </p>
          <div className="mt-6 flex w-full max-w-xs flex-col gap-2">
            <Link to="/shop?goal=gain" onClick={closeCart} className={buttonStyles({ fullWidth: true })}>
              Shop weight gain
            </Link>
            <Link
              to="/shop?goal=loss"
              onClick={closeCart}
              className={buttonStyles({ variant: 'secondary', fullWidth: true })}
            >
              Shop weight loss
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="border-b border-line bg-soft/70 px-5 py-3 dark:border-white/10 dark:bg-white/[0.035]">
            <div className="mb-2 flex items-center gap-2 text-xs">
              <Truck className="h-4 w-4 text-ink dark:text-paper" aria-hidden="true" />
              {totals.freeShippingRemaining > 0 ? (
                <p>
                  Add <strong>{formatINR(totals.freeShippingRemaining)}</strong> more for free delivery
                </p>
              ) : (
                <p className="font-medium text-success">Free delivery unlocked</p>
              )}
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line dark:bg-white/15">
              <div
                className="h-full rounded-full bg-gold transition-all duration-500"
                style={{ width: `${Math.min(100, (totals.subtotal / 999) * 100)}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-line px-5 dark:divide-white/10">
            {items.map((item) => {
              const lineId = getCartLineId(item.productId, item.flavor, item.size)
              return (
                <li key={lineId} className="flex gap-3 py-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="shrink-0 rounded bg-soft p-1 dark:bg-white/5"
                  >
                    <img src={item.image} alt={item.name} className="h-20 w-16 object-contain" loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/45">
                      {item.brand}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[11px] text-muted dark:text-white/50">
                      {item.flavor} · {item.size}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(value) => updateQuantity(lineId, value)}
                        compact
                        label={`Quantity for ${item.name}`}
                      />
                      <div className="text-right">
                        <p className="text-sm font-semibold">{formatINR(item.price * item.quantity)}</p>
                        <button
                          type="button"
                          onClick={() => handleRemove(lineId, item.name)}
                          className="mt-1 inline-flex items-center gap-1 text-[10px] text-muted transition hover:text-danger dark:text-white/45"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-auto border-t border-line bg-soft/50 px-5 py-4 dark:border-white/10 dark:bg-white/[0.035]">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted dark:text-white/60">Subtotal</span>
              <span className="font-semibold">{formatINR(totals.subtotal)}</span>
            </div>
            <div className="mb-3 flex items-center justify-between text-xs text-muted dark:text-white/50">
              <span>Delivery</span>
              <span>{totals.shipping === 0 ? 'Free' : formatINR(totals.shipping)}</span>
            </div>
            {totals.totalSavings > 0 && (
              <p className="mb-3 text-xs font-medium text-success">You save {formatINR(totals.totalSavings)}</p>
            )}
            <Link
              to="/checkout"
              onClick={closeCart}
              className={buttonStyles({ fullWidth: true, className: 'mb-2' })}
            >
              Checkout · {formatINR(totals.total)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className={buttonStyles({ variant: 'secondary', fullWidth: true })}
            >
              View cart
            </Link>
          </div>
        </>
      )}
    </Drawer>
  )
}

import {
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  MessageCircle,
  Package,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { formatDate, formatINR } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'
import { useOrderStore } from '@/store/orderStore'

const paymentLabels = {
  upi: 'UPI',
  card: 'Card',
  cod: 'Cash on delivery',
} as const

const trackingSteps = [
  { label: 'Confirmed', icon: CheckCircle2 },
  { label: 'Packed', icon: Package },
  { label: 'Shipped', icon: Truck },
  { label: 'Delivered', icon: Home },
]

export function OrderSuccessPage() {
  const { orderId } = useParams()
  const orders = useOrderStore((state) => state.orders)
  const order = orderId ? orders.find((item) => item.id === orderId) : orders[0]

  useDocumentTitle(
    order ? `Order ${order.id}` : 'Order confirmation',
    'Your Shri Ram Nutrition order confirmation and delivery details.',
  )

  if (!order) {
    return (
      <section className="container-wide py-10 sm:py-16">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Order status' }]} />
        <div className="mx-auto max-w-xl rounded-lg border border-dashed border-line p-7 text-center dark:border-white/15 sm:p-10">
          <span className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-soft dark:bg-white/10">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="display-title text-3xl sm:text-4xl">No recent order found.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted dark:text-white/55">
            This order may have been placed in a different browser, or the link is incomplete. Sign in to
            see saved orders or contact the store with your order number.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 xs:flex-row">
            <Link to="/account" className={buttonStyles()}>
              Go to my account
            </Link>
            <Link to="/shop" className={buttonStyles({ variant: 'secondary' })}>
              Continue shopping
            </Link>
          </div>
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I need help finding my order confirmation.')}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-success hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask the store
          </a>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="border-b border-line bg-soft/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="container-wide py-8 sm:py-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Order confirmed' }]} />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="eyebrow mb-2 mt-4">Thank you</p>
              <h1 className="display-title text-[2.7rem] sm:text-[3.8rem] lg:text-[4.4rem]">Order confirmed.</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted dark:text-white/55">
                We have your order <strong className="font-semibold text-ink dark:text-paper">{order.id}</strong>.
                A confirmation is on its way, and we will message you on WhatsApp when it is packed.
              </p>
            </div>
            <div className="shrink-0 rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:min-w-[250px]">
              <p className="text-[10px] uppercase tracking-[0.12em] text-muted dark:text-white/40">Estimated delivery</p>
              <p className="mt-1 font-display text-2xl font-semibold">{formatDate(order.estimatedDelivery)}</p>
              <p className="mt-1 text-[11px] text-muted dark:text-white/45">
                {order.paymentMethod === 'cod' ? 'Pay on delivery' : 'Prepaid order'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide py-7 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start">
          <div className="space-y-5">
            <section className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
              <h2 className="font-display text-lg font-semibold tracking-tight">Order status</h2>
              <ol className="mt-4 grid grid-cols-4 gap-1.5">
                {trackingSteps.map(({ label, icon: Icon }, index) => {
                  const active = index === 0
                  return (
                    <li key={label} className="relative text-center">
                      <span
                        className={
                          active
                            ? 'mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper dark:bg-paper dark:text-ink'
                            : 'mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted dark:border-white/15 dark:text-white/35'
                        }
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className={active ? 'mt-2 text-[10px] font-semibold' : 'mt-2 text-[10px] text-muted dark:text-white/40'}>
                        {label}
                      </p>
                      {index < trackingSteps.length - 1 && (
                        <span
                          className="absolute left-[calc(50%+26px)] right-[calc(-50%+26px)] top-5 h-px bg-line dark:bg-white/15"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 rounded-md bg-soft/60 p-3 text-[11px] leading-relaxed text-muted dark:bg-white/[0.035] dark:text-white/50">
                Placed on {formatDate(order.date)}. Tracking details are shared on WhatsApp and SMS when the parcel
                leaves the store. Keep the order number handy if you contact us.
              </p>
            </section>

            <section className="rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
              <div className="border-b border-line px-4 py-4 dark:border-white/10 sm:px-5">
                <h2 className="font-display text-lg font-semibold tracking-tight">Items in this order</h2>
              </div>
              <ul className="divide-y divide-line px-4 dark:divide-white/10 sm:px-5">
                {order.items.map((item, index) => (
                  <li key={`${item.name}-${index}`} className="flex items-center gap-3 py-4">
                    <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded border border-line bg-soft p-1 dark:border-white/10 dark:bg-white/5">
                      <img src={item.image} alt="" className="h-full w-full object-contain" loading="lazy" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug">{item.name}</p>
                      <p className="mt-1 text-[11px] text-muted dark:text-white/45">
                        {item.flavor} · {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold">{formatINR(item.price * item.quantity)}</p>
                  </li>
                ))}
              </ul>
              <div className="space-y-2 border-t border-line px-4 py-4 text-sm dark:border-white/10 sm:px-5">
                <div className="flex justify-between gap-3">
                  <span className="text-muted dark:text-white/55">Subtotal</span>
                  <span>{formatINR(order.subtotal)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between gap-3 text-success">
                    <span>Discount</span>
                    <span>−{formatINR(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <span className="text-muted dark:text-white/55">Delivery</span>
                  <span>{order.shipping === 0 ? 'Free' : formatINR(order.shipping)}</span>
                </div>
                {order.codFee > 0 && (
                  <div className="flex justify-between gap-3">
                    <span className="text-muted dark:text-white/55">COD handling</span>
                    <span>{formatINR(order.codFee)}</span>
                  </div>
                )}
                <div className="flex items-end justify-between gap-3 border-t border-line pt-3 dark:border-white/10">
                  <span className="font-display text-sm font-semibold uppercase tracking-[0.1em]">Paid / payable</span>
                  <span className="font-display text-2xl font-semibold">{formatINR(order.total)}</span>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-3">
            <section className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
              <h2 className="font-display text-lg font-semibold tracking-tight">Delivery address</h2>
              <address className="mt-3 space-y-0.5 text-xs not-italic leading-relaxed text-muted dark:text-white/55">
                <p className="font-semibold text-ink dark:text-paper">{order.address.fullName}</p>
                <p>{order.address.line1}</p>
                {order.address.line2 && <p>{order.address.line2}</p>}
                <p>
                  {order.address.city}, {order.address.state} {order.address.pincode}
                </p>
                <p className="pt-1">Phone: {order.address.phone}</p>
              </address>
              <div className="mt-4 border-t border-line pt-3 text-xs dark:border-white/10">
                <p className="text-muted dark:text-white/45">Payment method</p>
                <p className="mt-0.5 font-semibold">{paymentLabels[order.paymentMethod]}</p>
              </div>
            </section>

            <section className="rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.035] sm:p-5">
              <h2 className="font-display text-lg font-semibold tracking-tight">What happens next?</h2>
              <ul className="mt-3 space-y-2.5 text-[11px] leading-relaxed text-muted dark:text-white/55">
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  We check the batch, seal and expiry, then pack your order.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  Tracking is sent by WhatsApp and SMS after dispatch.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  Need a diet plan? Reply to the confirmation message and we will help.
                </li>
              </ul>
              <div className="mt-4 flex flex-col gap-2">
                <Link to="/account" className={buttonStyles({ fullWidth: true })}>
                  View in my account <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/shop" className={buttonStyles({ variant: 'secondary', fullWidth: true })}>
                  Continue shopping
                </Link>
              </div>
              <a
                href={whatsappLink(
                  `Hi Shri Ram Nutrition! I just placed order ${order.id}. I have a question about it.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 text-[11px] font-semibold text-success hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Message about this order
              </a>
            </section>
          </aside>
        </div>
      </section>
    </>
  )
}

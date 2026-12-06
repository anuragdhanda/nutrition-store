import { ArrowRight, Clock3, MessageCircle, PackageCheck, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/lib/whatsapp'

const DELIVERY_POINTS = [
  {
    icon: Truck,
    title: 'Dispatch',
    description:
      'Orders placed before 4:00 PM are usually packed the same day. Orders placed after that, or on busy days, go out the next working day.',
  },
  {
    icon: Clock3,
    title: 'Delivery timeline',
    description:
      'Narwana and nearby areas are typically delivered in 1–2 days. Most Haryana orders arrive in 2–4 days. Rest of India usually takes 3–7 working days depending on the courier and pincode.',
  },
  {
    icon: PackageCheck,
    title: 'COD & prepaid',
    description:
      'Cash on Delivery is available on most serviceable pincodes. Prepaid orders (UPI/cards where available) are prioritised for faster dispatch.',
  },
]

const RETURN_RULES = [
  'Supplements can be returned or replaced only if they are unused, sealed, and in original condition.',
  'If you receive a damaged, leaking, expired, or wrong product, contact us within 48 hours of delivery with clear photos/video of the parcel and product.',
  'Opened tubs, used products, or items without the original seal/label cannot be accepted for return for hygiene and safety reasons.',
  'For eligible returns, we offer a replacement or store-credit/refund after verification. Refund timelines depend on the payment method and bank.',
  'Diet plans, consultations, and digital guidance are non-refundable once delivered.',
]

export function ShippingReturnsPage() {
  useDocumentTitle(
    'Shipping & returns',
    'Delivery timelines, COD availability, and return policy for orders from Shri Ram Nutrition, Narwana.',
  )

  return (
    <>
      <PageIntro
        eyebrow="Store policy"
        title={
          <>
            Shipping
            <br />
            & returns.
          </>
        }
        description="Clear timelines, clear rules. If something goes wrong with an order, we’ll fix it properly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Shipping & returns' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I have a question about shipping or returns.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask about an order
          </a>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {DELIVERY_POINTS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-soft text-ink dark:bg-white/10 dark:text-paper">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-white/55">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <div className="min-w-0 space-y-10">
            <div>
              <SectionHeader
                eyebrow="Delivery"
                title="Shipping details"
                description="We ship across India through trusted courier partners. Exact availability and charges are confirmed at checkout or on WhatsApp for your pincode."
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted dark:text-white/60">
                <p>
                  <strong className="font-semibold text-ink dark:text-paper">Coverage:</strong> We deliver across India.
                  Cash on Delivery is available for most pincodes. If COD is not serviceable for your area, we’ll confirm a prepaid option.
                </p>
                <p>
                  <strong className="font-semibold text-ink dark:text-paper">Shipping charges:</strong> Charges (if any) depend on
                  order value, weight, and pincode. Any applicable shipping fee is shown before you place the order.
                </p>
                <p>
                  <strong className="font-semibold text-ink dark:text-paper">Tracking:</strong> Once your order is dispatched,
                  we share tracking details on WhatsApp/SMS where available. You can also check your order from the{' '}
                  <Link to="/account" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-gold dark:text-paper">
                    account page
                  </Link>
                  .
                </p>
                <p>
                  <strong className="font-semibold text-ink dark:text-paper">Delays:</strong> Courier delays can happen due to
                  weather, strikes, remote locations, or peak sale periods. If your parcel is delayed, message us and we’ll follow up with the courier.
                </p>
              </div>
            </div>

            <div>
              <SectionHeader
                eyebrow="Returns"
                title="Returns & replacements"
                description="Supplements are health products, so we keep return rules strict for safety — but we always help with genuine issues."
              />
              <ul className="mt-6 space-y-3">
                {RETURN_RULES.map((rule) => (
                  <li key={rule} className="flex gap-3 text-sm leading-relaxed text-muted dark:text-white/60">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-line bg-soft/50 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper text-ink dark:bg-white/10 dark:text-paper">
                  <RotateCcw className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight">Need help with an order?</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted dark:text-white/55">
                    Share your order ID and issue on WhatsApp. For damaged/wrong items, include photos or an unboxing video so we can resolve it quickly.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={whatsappLink('Hi Shri Ram Nutrition! I need help with my order. My order ID is: ')}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonStyles({ size: 'sm' })}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp support
                    </a>
                    <Link to="/contact" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                      Contact page <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-lg bg-ink p-5 text-paper dark:border dark:border-white/10">
                <p className="eyebrow text-paper/45">Quick support</p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">We’re here to help.</h2>
                <p className="mt-2 text-[11px] leading-relaxed text-paper/50">
                  For the fastest response, message us on WhatsApp with your order details.
                </p>
                <div className="mt-4 space-y-2">
                  <a
                    href={whatsappLink('Hi Shri Ram Nutrition! I have a question about shipping/returns.')}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: 'gold', size: 'sm', fullWidth: true })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-paper/20 text-xs font-semibold text-paper transition hover:bg-paper/10"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
                <p className="mt-3 text-center text-[10px] text-paper/30">{SITE.hours}</p>
              </div>

              <div className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold">Authenticity promise</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted dark:text-white/45">
                      We only sell genuine, sealed products sourced through authorised channels. Batch/expiry is checked before dispatch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

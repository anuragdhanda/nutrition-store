import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AddressForm, EMPTY_ADDRESS, type AddressFormErrors } from '@/components/commerce/AddressForm'
import { CouponBox } from '@/components/commerce/CouponBox'
import { OrderSummary } from '@/components/commerce/OrderSummary'
import { Button, buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Field } from '@/components/ui/Field'
import { PageIntro } from '@/components/ui/PageIntro'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { COD_FEE, getCartTotals } from '@/lib/pricing'
import { addDays, cn, formatINR, generateOrderId } from '@/lib/utils'
import { isValidEmail, validateAddress, type AddressValues } from '@/lib/validation'
import { whatsappLink } from '@/lib/whatsapp'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { useOrderStore } from '@/store/orderStore'
import { useToastStore } from '@/store/toastStore'
import type { Address, Order, PaymentMethod } from '@/types'

type CheckoutErrors = AddressFormErrors & {
  email?: string
  terms?: string
  upi?: string
  cardNumber?: string
  cardExpiry?: string
  cardCvv?: string
}

const PAYMENT_OPTIONS: {
  value: PaymentMethod
  label: string
  note: string
  icon: typeof Smartphone
}[] = [
  { value: 'upi', label: 'UPI', note: 'GPay, PhonePe, Paytm', icon: Smartphone },
  { value: 'card', label: 'Card', note: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { value: 'cod', label: 'Cash on delivery', note: `₹${COD_FEE} handling fee`, icon: Banknote },
]

const fieldClass = (invalid?: boolean) =>
  cn(
    'input-base',
    invalid && 'border-danger focus:border-danger focus:ring-danger dark:border-danger dark:focus:border-danger',
  )

export function CheckoutPage() {
  useDocumentTitle('Checkout', 'Complete your Shri Ram Nutrition order with secure delivery details.')

  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const addAddress = useAuthStore((state) => state.addAddress)
  const items = useCartStore((state) => state.items)
  const coupon = useCartStore((state) => state.coupon)
  const clearCart = useCartStore((state) => state.clearCart)
  const addOrder = useOrderStore((state) => state.addOrder)
  const addToast = useToastStore((state) => state.addToast)

  const savedAddress = user?.addresses[0]

  const [form, setForm] = useState<AddressValues>({
    ...EMPTY_ADDRESS,
    fullName: savedAddress?.fullName ?? user?.name ?? '',
    phone: savedAddress?.phone ?? user?.phone ?? '',
    line1: savedAddress?.line1 ?? '',
    line2: savedAddress?.line2 ?? '',
    city: savedAddress?.city ?? '',
    state: savedAddress?.state ?? 'Haryana',
    pincode: savedAddress?.pincode ?? '',
  })
  const [email, setEmail] = useState(user?.email ?? '')
  const [payment, setPayment] = useState<PaymentMethod>('upi')
  const [upi, setUpi] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [saveAddress, setSaveAddress] = useState(Boolean(user))
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const [processing, setProcessing] = useState(false)

  const totals = getCartTotals(items, coupon)
  const codFee = payment === 'cod' ? COD_FEE : 0
  const grandTotal = totals.total + codFee

  const updateAddress = (patch: Partial<AddressValues>) => {
    setForm((previous) => ({ ...previous, ...patch }))
    setErrors((previous) => {
      const next = { ...previous }
      Object.keys(patch).forEach((key) => delete next[key as keyof CheckoutErrors])
      return next
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const nextErrors: CheckoutErrors = { ...validateAddress(form) }
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid email address for order updates.'
    if (!terms) nextErrors.terms = 'Please accept the terms and privacy policy to continue.'

    if (payment === 'upi' && !/^[\w.-]{2,}@[A-Za-z]{2,}$/.test(upi.trim())) {
      nextErrors.upi = 'Enter a UPI ID such as demo@upi.'
    }

    if (payment === 'card') {
      if (cardNumber.replace(/\D/g, '').length !== 16) nextErrors.cardNumber = 'Enter the 16-digit card number.'
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) nextErrors.cardExpiry = 'Use MM/YY.'
      if (!/^\d{3,4}$/.test(cardCvv)) nextErrors.cardCvv = 'Enter 3 or 4 digits.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      addToast({
        type: 'error',
        title: 'Please check the form',
        description: 'A few details still need your attention.',
      })
      const fieldIds: Record<string, string> = {
        fullName: 'checkout-fullName',
        phone: 'checkout-phone',
        line1: 'checkout-line1',
        city: 'checkout-city',
        state: 'checkout-state',
        pincode: 'checkout-pincode',
        email: 'checkout-email',
        terms: 'checkout-terms',
        upi: 'checkout-upi',
        cardNumber: 'checkout-card-number',
        cardExpiry: 'checkout-card-expiry',
        cardCvv: 'checkout-card-cvv',
      }
      const first = Object.keys(nextErrors)[0]
      if (first) document.getElementById(fieldIds[first] ?? '')?.focus()
      return
    }

    setProcessing(true)
    window.setTimeout(() => {
      const shippingAddress: Address = {
        id: `shipping-${Date.now()}`,
        label: 'Shipping',
        ...form,
        line2: form.line2?.trim() || undefined,
      }

      const order: Order = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        items: items.map((item) => ({
          name: item.name,
          flavor: item.flavor,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        codFee,
        discount: totals.couponDiscount,
        total: grandTotal,
        status: 'Confirmed',
        paymentMethod: payment,
        address: shippingAddress,
        estimatedDelivery: addDays(new Date(), 5).toISOString(),
      }

      addOrder(order)
      if (saveAddress && user) addAddress({ ...form, label: 'Home' })
      clearCart()
      setProcessing(false)
      addToast({
        type: 'success',
        title: 'Order placed',
        description: `Order ${order.id} is confirmed. We will message you on WhatsApp.`,
      })
      navigate(`/order-success/${order.id}`)
    }, 700)
  }

  if (items.length === 0 && !processing) {
    return (
      <>
        <PageIntro
          eyebrow="Checkout"
          title="Nothing to check out."
          description="Your cart is empty, so there is no order to place yet."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]}
        />
        <section className="container-wide py-10 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              description="Add a product first, then come back to complete delivery and payment."
              action={
                <div className="flex flex-col gap-2 xs:flex-row">
                  <Link to="/shop" className={buttonStyles()}>
                    Shop all products
                  </Link>
                  <Link to="/shop?goal=gain" className={buttonStyles({ variant: 'secondary' })}>
                    Shop weight gain
                  </Link>
                </div>
              }
            />
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageIntro
        eyebrow="Secure checkout"
        title="Finish your order."
        description="Delivery details, a mock payment step and a clear summary. No card is charged in this prototype."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]}
        actions={
          <Link to="/cart" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to cart
          </Link>
        }
      />

      <section className="container-wide py-7 sm:py-10">
        <form id="checkout-form" onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start xl:gap-8">
          <div className="space-y-5">
            <section aria-labelledby="checkout-contact-heading" className="rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
              <div className="flex items-start gap-3 border-b border-line px-4 py-4 dark:border-white/10 sm:px-5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-paper dark:bg-paper dark:text-ink">
                  1
                </span>
                <div>
                  <h2 id="checkout-contact-heading" className="font-display text-lg font-semibold tracking-tight">
                    Contact & delivery address
                  </h2>
                  <p className="mt-0.5 text-[11px] text-muted dark:text-white/45">
                    {user ? `Signed in as ${user.email}` : 'Checking out as a guest. You can create an account after ordering.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-4 sm:p-5">
                {!user && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-soft/60 px-3 py-2.5 text-[11px] dark:border-white/10 dark:bg-white/[0.035]">
                    <span className="text-muted dark:text-white/55">Want your address saved for next time?</span>
                    <Link
                      to="/login"
                      className="inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
                    >
                      Sign in <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                <Field id="checkout-email" label="Email address" required error={errors.email} hint="Order confirmation and tracking updates are sent here.">
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      setErrors((previous) => ({ ...previous, email: undefined }))
                    }}
                    className={fieldClass(Boolean(errors.email))}
                    placeholder="you@example.com"
                    autoComplete="email"
                    inputMode="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'checkout-email-error' : 'checkout-email-hint'}
                  />
                </Field>

                <AddressForm
                  value={form}
                  onChange={updateAddress}
                  errors={errors}
                  idPrefix="checkout"
                />

                {user && (
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted dark:text-white/55">
                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(event) => setSaveAddress(event.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-ink dark:accent-gold"
                    />
                    Save this address to my account for future orders.
                  </label>
                )}
              </div>
            </section>

            <section aria-labelledby="checkout-delivery-heading" className="rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
              <div className="flex items-start gap-3 border-b border-line px-4 py-4 dark:border-white/10 sm:px-5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-paper dark:bg-paper dark:text-ink">
                  2
                </span>
                <div>
                  <h2 id="checkout-delivery-heading" className="font-display text-lg font-semibold tracking-tight">
                    Delivery method
                  </h2>
                  <p className="mt-0.5 text-[11px] text-muted dark:text-white/45">Packed within 24 hours on working days.</p>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-start gap-3 rounded-md border-2 border-ink bg-soft/50 p-3.5 dark:border-gold dark:bg-white/[0.035]">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper dark:bg-white/10">
                    <Truck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold">Standard delivery</p>
                      <p className="text-xs font-semibold">
                        {totals.shipping === 0 ? <span className="text-success">Free</span> : formatINR(totals.shipping)}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted dark:text-white/50">
                      Usually 2–5 working days across Haryana, Delhi NCR and Punjab; 4–7 days elsewhere.
                    </p>
                  </div>
                  <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                </div>
                <p className="mt-2 text-[10px] text-muted dark:text-white/40">
                  Free delivery above ₹999. Tracking is sent by WhatsApp and SMS once the parcel leaves the store.
                </p>
              </div>
            </section>

            <section aria-labelledby="checkout-payment-heading" className="rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink">
              <div className="flex items-start gap-3 border-b border-line px-4 py-4 dark:border-white/10 sm:px-5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-paper dark:bg-paper dark:text-ink">
                  3
                </span>
                <div>
                  <h2 id="checkout-payment-heading" className="font-display text-lg font-semibold tracking-tight">
                    Payment
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted dark:text-white/45">
                    <Lock className="h-3 w-3" aria-hidden="true" /> Prototype only — no real payment is processed.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <fieldset>
                  <legend className="sr-only">Choose a payment method</legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {PAYMENT_OPTIONS.map(({ value, label, note, icon: Icon }) => {
                      const active = payment === value
                      return (
                        <label
                          key={value}
                          className={cn(
                            'flex cursor-pointer items-start gap-2.5 rounded-md border p-3 transition',
                            active
                              ? 'border-ink bg-soft/60 dark:border-gold dark:bg-white/[0.045]'
                              : 'border-line hover:border-ink dark:border-white/15 dark:hover:border-gold',
                          )}
                        >
                          <input
                            type="radio"
                            name="payment-method"
                            value={value}
                            checked={active}
                            onChange={() => {
                              setPayment(value)
                              setErrors((previous) => ({
                                ...previous,
                                upi: undefined,
                                cardNumber: undefined,
                                cardExpiry: undefined,
                                cardCvv: undefined,
                              }))
                            }}
                            className="sr-only"
                          />
                          <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold">{label}</span>
                            <span className="mt-0.5 block text-[10px] leading-snug text-muted dark:text-white/45">{note}</span>
                          </span>
                          {active && <Check className="ml-auto h-4 w-4 shrink-0 text-success" aria-hidden="true" />}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                {payment === 'upi' && (
                  <div className="mt-4 max-w-sm">
                    <Field id="checkout-upi" label="UPI ID" error={errors.upi} hint="Use the demo ID demo@upi, or enter any valid-looking ID.">
                      <input
                        id="checkout-upi"
                        value={upi}
                        onChange={(event) => {
                          setUpi(event.target.value)
                          setErrors((previous) => ({ ...previous, upi: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.upi))}
                        placeholder="demo@upi"
                        autoComplete="off"
                        aria-invalid={Boolean(errors.upi)}
                        aria-describedby={errors.upi ? 'checkout-upi-error' : 'checkout-upi-hint'}
                      />
                    </Field>
                  </div>
                )}

                {payment === 'card' && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-6">
                    <Field id="checkout-card-number" label="Card number" required error={errors.cardNumber} className="sm:col-span-6">
                      <input
                        id="checkout-card-number"
                        value={cardNumber}
                        onChange={(event) => {
                          const digits = event.target.value.replace(/\D/g, '').slice(0, 16)
                          setCardNumber(digits.replace(/(.{4})/g, '$1 ').trim())
                          setErrors((previous) => ({ ...previous, cardNumber: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.cardNumber))}
                        placeholder="4111 1111 1111 1111"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        aria-invalid={Boolean(errors.cardNumber)}
                        aria-describedby={errors.cardNumber ? 'checkout-card-number-error' : undefined}
                      />
                    </Field>
                    <Field id="checkout-card-expiry" label="Expiry" required error={errors.cardExpiry} className="sm:col-span-3">
                      <input
                        id="checkout-card-expiry"
                        value={cardExpiry}
                        onChange={(event) => {
                          const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
                          setCardExpiry(digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits)
                          setErrors((previous) => ({ ...previous, cardExpiry: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.cardExpiry))}
                        placeholder="12/30"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        aria-invalid={Boolean(errors.cardExpiry)}
                        aria-describedby={errors.cardExpiry ? 'checkout-card-expiry-error' : undefined}
                      />
                    </Field>
                    <Field id="checkout-card-cvv" label="CVV" required error={errors.cardCvv} className="sm:col-span-3">
                      <input
                        id="checkout-card-cvv"
                        type="password"
                        value={cardCvv}
                        onChange={(event) => {
                          setCardCvv(event.target.value.replace(/\D/g, '').slice(0, 4))
                          setErrors((previous) => ({ ...previous, cardCvv: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.cardCvv))}
                        placeholder="123"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        aria-invalid={Boolean(errors.cardCvv)}
                        aria-describedby={errors.cardCvv ? 'checkout-card-cvv-error' : undefined}
                      />
                    </Field>
                    <p className="text-[10px] text-muted dark:text-white/40 sm:col-span-6">
                      Demo details: 4111 1111 1111 1111 · 12/30 · 123. Nothing is submitted or stored.
                    </p>
                  </div>
                )}

                {payment === 'cod' && (
                  <div className="mt-4 rounded-md border border-line bg-soft/50 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.035]">
                    <p className="font-semibold">Pay {formatINR(grandTotal)} when your order arrives.</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted dark:text-white/50">
                      A ₹{COD_FEE} handling fee is included. Please keep exact change ready. COD is available on
                      most serviceable pincodes.
                    </p>
                  </div>
                )}
              </div>
            </section>

            <section aria-labelledby="checkout-review-heading" className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
              <h2 id="checkout-review-heading" className="font-display text-lg font-semibold tracking-tight">
                Before you place the order
              </h2>
              <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted dark:text-white/55">
                <input
                  id="checkout-terms"
                  type="checkbox"
                  checked={terms}
                  onChange={(event) => {
                    setTerms(event.target.checked)
                    setErrors((previous) => ({ ...previous, terms: undefined }))
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-ink dark:accent-gold"
                  aria-invalid={Boolean(errors.terms)}
                  aria-describedby={errors.terms ? 'checkout-terms-error' : undefined}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/shipping-returns" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-gold dark:text-paper">
                    shipping & return policy
                  </Link>{' '}
                  and the{' '}
                  <Link to="/privacy" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-gold dark:text-paper">
                    privacy policy
                  </Link>
                  . I understand this is a frontend prototype and no payment will be charged.
                </span>
              </label>
              {errors.terms && (
                <p id="checkout-terms-error" role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
                  {errors.terms}
                </p>
              )}

              <div className="mt-4 flex items-start gap-2 rounded-md bg-soft/60 p-3 text-[10px] leading-relaxed text-muted dark:bg-white/[0.035] dark:text-white/45">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                Every product is checked for batch code, seal and expiry before dispatch. Results vary with diet,
                training and individual genetics.
              </div>
            </section>
          </div>

          <aside className="space-y-3 lg:sticky lg:top-24">
            <CouponBox className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink" />
            <OrderSummary
              lines={items}
              totals={totals}
              codFee={codFee}
              couponCode={coupon?.code}
              title="Your order"
            >
              <Button
                type="submit"
                form="checkout-form"
                size="lg"
                fullWidth
                loading={processing}
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {processing
                  ? 'Placing order…'
                  : payment === 'cod'
                    ? `Place COD order · ${formatINR(grandTotal)}`
                    : `Pay ${formatINR(grandTotal)}`}
              </Button>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-muted dark:text-white/40">
                <Lock className="h-3 w-3" aria-hidden="true" /> Prototype checkout · no real payment
              </p>
              <a
                href={whatsappLink('Hi Shri Ram Nutrition! I need help completing my checkout.')}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 text-[11px] font-semibold text-success transition hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Need help? Message the store
              </a>
            </OrderSummary>
          </aside>
        </form>
      </section>
    </>
  )
}

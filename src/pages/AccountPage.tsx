import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  IndianRupee,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { AddressForm, EMPTY_ADDRESS, type AddressFormErrors } from '@/components/commerce/AddressForm'
import { Badge } from '@/components/ui/Badge'
import { Button, buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Field } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import { PageIntro } from '@/components/ui/PageIntro'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn, formatDate, formatINR } from '@/lib/utils'
import {
  isValidEmail,
  isValidPhone,
  validateAddress,
  type AddressValues,
} from '@/lib/validation'
import { whatsappLink } from '@/lib/whatsapp'
import { useAuthStore } from '@/store/authStore'
import { useOrderStore } from '@/store/orderStore'
import { useToastStore } from '@/store/toastStore'
import { useWishlistStore } from '@/store/wishlistStore'

type AccountTab = 'orders' | 'addresses' | 'profile'

const TABS: { id: AccountTab; label: string; icon: typeof Package }[] = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'profile', label: 'Profile', icon: UserRound },
]

const ORDER_STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered'] as const

const PAYMENT_LABELS: Record<'upi' | 'card' | 'cod', string> = {
  upi: 'UPI',
  card: 'Card',
  cod: 'Cash on delivery',
}

interface ProfileValues {
  name: string
  email: string
  phone: string
}

type ProfileErrors = Partial<Record<keyof ProfileValues, string>>

export function AccountPage() {
  useDocumentTitle('Your account', 'Orders, saved addresses and profile details at Shri Ram Nutrition.')

  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const updateProfile = useAuthStore((state) => state.updateProfile)
  const addAddress = useAuthStore((state) => state.addAddress)
  const removeAddress = useAuthStore((state) => state.removeAddress)
  const orders = useOrderStore((state) => state.orders)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const addToast = useToastStore((state) => state.addToast)

  const [tab, setTab] = useState<AccountTab>('orders')
  const [profile, setProfile] = useState<ProfileValues>({ name: '', email: '', phone: '' })
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({})
  const [addressOpen, setAddressOpen] = useState(false)
  const [addressLabel, setAddressLabel] = useState('Home')
  const [addressValues, setAddressValues] = useState<AddressValues>(EMPTY_ADDRESS)
  const [addressErrors, setAddressErrors] = useState<AddressFormErrors>({})
  const [signOutOpen, setSignOutOpen] = useState(false)

  useEffect(() => {
    if (!user) return
    setProfile({ name: user.name, email: user.email, phone: user.phone })
  }, [user])

  const firstName = user?.name.trim().split(/\s+/)[0] ?? ''
  const initials = user
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('')
    : ''
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0)

  const openAddressModal = () => {
    setAddressLabel('Home')
    setAddressValues({
      ...EMPTY_ADDRESS,
      fullName: user?.name ?? '',
      phone: user?.phone ?? '',
    })
    setAddressErrors({})
    setAddressOpen(true)
  }

  const updateAddress = (patch: Partial<AddressValues>) => {
    setAddressValues((previous) => ({ ...previous, ...patch }))
    setAddressErrors((previous) => {
      const next = { ...previous }
      for (const key of Object.keys(patch) as (keyof AddressValues)[]) delete next[key]
      return next
    })
  }

  const saveAddress = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validateAddress(addressValues)
    setAddressErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    addAddress({ label: addressLabel.trim() || 'Home', ...addressValues })
    setAddressOpen(false)
    addToast({ type: 'success', title: 'Address saved', description: 'You can use it at checkout next time.' })
  }

  const saveProfile = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: ProfileErrors = {}
    if (profile.name.trim().length < 2) nextErrors.name = 'Enter your full name.'
    if (!isValidEmail(profile.email)) nextErrors.email = 'Enter a valid email address.'
    if (!isValidPhone(profile.phone)) nextErrors.phone = 'Enter a valid 10-digit mobile number.'

    setProfileErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    updateProfile({
      name: profile.name.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
    })
    addToast({ type: 'success', title: 'Profile updated' })
  }

  const handleSignOut = () => {
    logout()
    setSignOutOpen(false)
    addToast({ type: 'info', title: 'Signed out', description: 'Your cart and wishlist are still saved on this device.' })
  }

  return (
    <>
      <PageIntro
        eyebrow={user ? 'Your account' : 'Account access'}
        title={user ? `Hello, ${firstName}.` : 'Your account.'}
        description={
          user
            ? 'Track orders, keep delivery details ready and update the contact information our team uses.'
            : 'Sign in to see your orders, saved addresses and the details we use to help with your plan.'
        }
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Account' }]}
        actions={
          user ? (
            <button
              type="button"
              onClick={() => setSignOutOpen(true)}
              className={buttonStyles({ variant: 'secondary', size: 'sm' })}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </button>
          ) : (
            <Link to="/login" className={buttonStyles({ size: 'sm' })}>
              Sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )
        }
      />

      {!user ? (
        <section className="container-wide py-8 sm:py-12">
          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-soft text-ink dark:bg-white/10 dark:text-paper">
                <UserRound className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                One place for your progress.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted dark:text-white/55">
                Create a free account to keep your order history, delivery addresses and wishlist
                together. It takes a moment and stays on this device in this prototype.
              </p>

              <ul className="mt-6 grid gap-3 border-y border-line py-5 dark:border-white/10 sm:grid-cols-3">
                {[
                  { icon: Package, label: 'Order history' },
                  { icon: MapPin, label: 'Saved addresses' },
                  { icon: ShieldCheck, label: 'Faster checkout' },
                ].map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-xs font-semibold">
                    <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2 xs:flex-row">
                <Link to="/login" className={buttonStyles({ size: 'lg' })}>
                  Sign in or create account <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/shop" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
                  Keep browsing <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="flex flex-col gap-4">
              <div className="rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-6">
                <p className="eyebrow mb-2">No account needed</p>
                <h3 className="font-display text-xl font-semibold tracking-tight">You can still order as a guest.</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted dark:text-white/50">
                  Checkout works without signing in. Create an account later if you want to keep your
                  details for next time.
                </p>
                <Link
                  to="/shop?sort=featured"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
                >
                  Shop best sellers <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-lg border border-line bg-soft/50 p-5 dark:border-white/10 dark:bg-white/[0.035] sm:p-6">
                <p className="eyebrow mb-2">Need a hand?</p>
                <p className="text-xs leading-relaxed text-muted dark:text-white/55">
                  Message the store on WhatsApp for order help, product questions or a free diet
                  consultation.
                </p>
                <a
                  href={whatsappLink('Hi Shri Ram Nutrition! I need help with my account.')}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-success hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> {SITE.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        <section className="container-wide py-8 sm:py-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Package, label: 'Orders placed', value: orders.length.toString().padStart(2, '0') },
              { icon: MapPin, label: 'Saved addresses', value: user.addresses.length.toString().padStart(2, '0') },
              { icon: Heart, label: 'Wishlist items', value: wishlistIds.length.toString().padStart(2, '0') },
              { icon: IndianRupee, label: 'Lifetime value', value: formatINR(totalSpent) },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-md border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/45">
                    {label}
                  </p>
                  <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[240px_1fr] lg:gap-8">
            <aside className="min-w-0">
              <div className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink">
                <div className="flex items-center gap-3 border-b border-line pb-4 dark:border-white/10">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-paper dark:bg-gold dark:text-ink">
                    {initials || 'SR'}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-[11px] text-muted dark:text-white/45">{user.email}</p>
                  </div>
                </div>

                <nav aria-label="Account sections" className="mt-2 flex gap-1 overflow-x-auto lg:flex-col">
                  {TABS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      aria-current={tab === id ? 'page' : undefined}
                      className={cn(
                        'inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-md px-3 text-left text-xs font-semibold transition focus-ring lg:w-full',
                        tab === id
                          ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                          : 'text-muted hover:bg-soft hover:text-ink dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-paper',
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </nav>

                <div className="mt-4 hidden border-t border-line pt-4 dark:border-white/10 lg:block">
                  <a
                    href={whatsappLink('Hi Shri Ram Nutrition! I need help with my account.')}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[11px] font-semibold text-success hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Store support
                  </a>
                  <p className="mt-2 text-[10px] leading-relaxed text-muted dark:text-white/35">
                    Account data is stored in this browser only.
                  </p>
                </div>
              </div>
            </aside>

            <div className="min-w-0">
              {tab === 'orders' && (
                <div>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="eyebrow mb-1">Order history</p>
                      <h2 className="font-display text-2xl font-semibold tracking-tight">Your orders</h2>
                    </div>
                    <Link to="/shop" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                      Shop again <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {orders.length === 0 ? (
                    <EmptyState
                      icon={Package}
                      title="No orders yet"
                      description="Once you place an order, it will appear here with its status, items and delivery details."
                      action={
                        <Link to="/shop" className={buttonStyles({ size: 'md' })}>
                          Browse the shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      }
                    />
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => {
                        const currentStep = ORDER_STEPS.indexOf(order.status)
                        return (
                          <article
                            key={order.id}
                            className="overflow-hidden rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-soft/40 px-4 py-3.5 dark:border-white/10 dark:bg-white/[0.03] sm:px-5">
                              <div>
                                <p className="font-display text-sm font-semibold tracking-tight">{order.id}</p>
                                <p className="mt-0.5 text-[11px] text-muted dark:text-white/45">
                                  Placed {formatDate(order.date)} · {PAYMENT_LABELS[order.paymentMethod]}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant={order.status === 'Delivered' ? 'success' : 'gold'}>{order.status}</Badge>
                                <p className="font-display text-base font-semibold">{formatINR(order.total)}</p>
                              </div>
                            </div>

                            <div className="px-4 py-4 sm:px-5">
                              <ol className="grid grid-cols-4 gap-1.5" aria-label={`Order status: ${order.status}`}>
                                {ORDER_STEPS.map((step, index) => {
                                  const done = index <= currentStep
                                  return (
                                    <li key={step} className="min-w-0">
                                      <span
                                        className={cn(
                                          'mb-1.5 flex h-1 rounded-full',
                                          done ? 'bg-success' : 'bg-line dark:bg-white/15',
                                        )}
                                        aria-hidden="true"
                                      />
                                      <span
                                        className={cn(
                                          'flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.06em] sm:text-[10px]',
                                          done ? 'text-ink dark:text-paper' : 'text-muted dark:text-white/35',
                                        )}
                                      >
                                        {done && <CheckCircle2 className="h-3 w-3 shrink-0 text-success" aria-hidden="true" />}
                                        <span className="truncate">{step}</span>
                                      </span>
                                    </li>
                                  )
                                })}
                              </ol>

                              <ul className="mt-4 divide-y divide-line border-y border-line dark:divide-white/10 dark:border-white/10">
                                {order.items.map((item, index) => (
                                  <li key={`${order.id}-${item.name}-${index}`} className="flex items-center gap-3 py-3">
                                    <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded border border-line bg-soft p-1 dark:border-white/10 dark:bg-white/5">
                                      <img src={item.image} alt="" className="h-full w-full object-contain" loading="lazy" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="line-clamp-1 text-xs font-semibold">{item.name}</p>
                                      <p className="mt-0.5 text-[10px] text-muted dark:text-white/45">
                                        {item.flavor} · {item.size} · Qty {item.quantity}
                                      </p>
                                    </div>
                                    <p className="text-xs font-semibold">{formatINR(item.price * item.quantity)}</p>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                                <div className="text-[11px] leading-relaxed text-muted dark:text-white/50">
                                  <p className="flex items-start gap-1.5">
                                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                                    <span>
                                      <span className="font-semibold text-ink dark:text-paper">{order.address.fullName}</span>
                                      <br />
                                      {order.address.line1}
                                      {order.address.line2 ? `, ${order.address.line2}` : ''}, {order.address.city},{' '}
                                      {order.address.state} {order.address.pincode}
                                    </span>
                                  </p>
                                  <p className="mt-1.5 flex items-center gap-1.5">
                                    <Truck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                                    Estimated delivery {formatDate(order.estimatedDelivery)}
                                  </p>
                                </div>
                                <a
                                  href={whatsappLink(
                                    `Hi Shri Ram Nutrition! I need help with order ${order.id} placed on ${formatDate(order.date)}.`,
                                  )}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border-2 border-ink px-3 text-xs font-semibold transition hover:bg-soft focus-ring dark:border-white/35 dark:hover:bg-white/10"
                                >
                                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Order help
                                </a>
                              </div>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {tab === 'addresses' && (
                <div>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="eyebrow mb-1">Delivery details</p>
                      <h2 className="font-display text-2xl font-semibold tracking-tight">Saved addresses</h2>
                    </div>
                    <Button size="sm" onClick={openAddressModal} leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}>
                      Add address
                    </Button>
                  </div>

                  {user.addresses.length === 0 ? (
                    <EmptyState
                      icon={MapPin}
                      title="No saved addresses"
                      description="Add a home or work address to make checkout faster. You can still enter a new address at checkout."
                      action={
                        <Button onClick={openAddressModal} leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}>
                          Add your first address
                        </Button>
                      }
                    />
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {user.addresses.map((address) => (
                        <article
                          key={address.id}
                          className="flex flex-col rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <Badge variant="soft">{address.label}</Badge>
                            <button
                              type="button"
                              onClick={() => {
                                removeAddress(address.id)
                                addToast({ type: 'info', title: 'Address removed' })
                              }}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition hover:bg-danger/10 hover:text-danger focus-ring"
                              aria-label={`Remove ${address.label} address for ${address.fullName}`}
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="mt-3 text-sm font-semibold">{address.fullName}</p>
                          <p className="mt-1 text-[11px] text-muted dark:text-white/50">{address.phone}</p>
                          <address className="mt-3 flex-1 text-xs not-italic leading-relaxed text-muted dark:text-white/55">
                            {address.line1}
                            {address.line2 ? <><br />{address.line2}</> : null}
                            <br />
                            {address.city}, {address.state} {address.pincode}
                          </address>
                          <button
                            type="button"
                            onClick={openAddressModal}
                            className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-[11px] font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add another
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'profile' && (
                <div>
                  <div className="mb-4">
                    <p className="eyebrow mb-1">Personal details</p>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">Your profile</h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted dark:text-white/50">
                      We use these details for order updates and delivery coordination.
                    </p>
                  </div>

                  <form
                    onSubmit={saveProfile}
                    className="max-w-2xl rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-6"
                    noValidate
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="profile-name" label="Full name" required error={profileErrors.name} className="sm:col-span-2">
                        <input
                          id="profile-name"
                          value={profile.name}
                          onChange={(event) => {
                            setProfile({ ...profile, name: event.target.value })
                            setProfileErrors((previous) => ({ ...previous, name: undefined }))
                          }}
                          className={cn('input-base', profileErrors.name && 'border-danger focus:border-danger focus:ring-danger')}
                          autoComplete="name"
                          aria-invalid={Boolean(profileErrors.name)}
                          aria-describedby={profileErrors.name ? 'profile-name-error' : undefined}
                        />
                      </Field>
                      <Field id="profile-email" label="Email address" required error={profileErrors.email}>
                        <input
                          id="profile-email"
                          type="email"
                          value={profile.email}
                          onChange={(event) => {
                            setProfile({ ...profile, email: event.target.value })
                            setProfileErrors((previous) => ({ ...previous, email: undefined }))
                          }}
                          className={cn('input-base', profileErrors.email && 'border-danger focus:border-danger focus:ring-danger')}
                          autoComplete="email"
                          aria-invalid={Boolean(profileErrors.email)}
                          aria-describedby={profileErrors.email ? 'profile-email-error' : undefined}
                        />
                      </Field>
                      <Field id="profile-phone" label="Mobile number" required error={profileErrors.phone}>
                        <input
                          id="profile-phone"
                          type="tel"
                          inputMode="numeric"
                          value={profile.phone}
                          onChange={(event) => {
                            setProfile({ ...profile, phone: event.target.value })
                            setProfileErrors((previous) => ({ ...previous, phone: undefined }))
                          }}
                          className={cn('input-base', profileErrors.phone && 'border-danger focus:border-danger focus:ring-danger')}
                          placeholder="10-digit mobile"
                          autoComplete="tel"
                          aria-invalid={Boolean(profileErrors.phone)}
                          aria-describedby={profileErrors.phone ? 'profile-phone-error' : undefined}
                        />
                      </Field>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 border-t border-line pt-5 dark:border-white/10 xs:flex-row xs:items-center xs:justify-between">
                      <p className="text-[10px] leading-relaxed text-muted dark:text-white/40">
                        Profile changes are saved in this browser only.
                      </p>
                      <Button type="submit" size="sm">
                        Save changes
                      </Button>
                    </div>
                  </form>

                  <div className="mt-4 max-w-2xl rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.035] sm:p-5">
                    <h3 className="font-display text-sm font-semibold">Account sessions</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted dark:text-white/50">
                      This prototype keeps you signed in on this device. Sign out if you are using a
                      shared phone or computer.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSignOutOpen(true)}
                      className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <Modal open={addressOpen} onClose={() => setAddressOpen(false)} title="Add a delivery address">
        <form onSubmit={saveAddress} className="space-y-4" noValidate>
          <Field id="address-label" label="Label" hint="For example: Home, Work or Hostel.">
            <input
              id="address-label"
              value={addressLabel}
              onChange={(event) => setAddressLabel(event.target.value)}
              className="input-base"
              placeholder="Home"
              maxLength={24}
            />
          </Field>

          <AddressForm
            value={addressValues}
            onChange={updateAddress}
            errors={addressErrors}
            idPrefix="account-address"
          />

          <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 dark:border-white/10 xs:flex-row xs:justify-end">
            <Button type="button" variant="secondary" onClick={() => setAddressOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save address</Button>
          </div>
        </form>
      </Modal>

      <Modal open={signOutOpen} onClose={() => setSignOutOpen(false)} title="Sign out of your account?" size="sm">
        <p className="text-sm leading-relaxed text-muted dark:text-white/55">
          Your cart, wishlist and saved addresses will stay on this device. You can sign back in at any
          time.
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 xs:flex-row xs:justify-end">
          <Button variant="secondary" onClick={() => setSignOutOpen(false)}>
            Stay signed in
          </Button>
          <Button variant="danger" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
          </Button>
        </div>
      </Modal>
    </>
  )
}

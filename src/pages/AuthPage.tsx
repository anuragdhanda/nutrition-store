import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Eye,
  EyeOff,
  Lock,
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, buttonStyles } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { Logo } from '@/components/ui/Logo'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/lib/utils'
import { isValidEmail, isValidPhone } from '@/lib/validation'
import { whatsappLink } from '@/lib/whatsapp'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'

type AuthMode = 'login' | 'register'

interface AuthErrors {
  name?: string
  email?: string
  phone?: string
  password?: string
  confirm?: string
  terms?: string
}

function nameFromEmail(email: string) {
  return email
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim()
}

const fieldClass = (invalid?: boolean) =>
  cn(
    'input-base',
    invalid && 'border-danger focus:border-danger focus:ring-danger dark:border-danger dark:focus:border-danger',
  )

export function AuthPage() {
  useDocumentTitle('Sign in or create an account', 'Sign in to your Shri Ram Nutrition account.')

  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const login = useAuthStore((state) => state.login)
  const addAddress = useAuthStore((state) => state.addAddress)
  const addToast = useToastStore((state) => state.addToast)

  const [mode, setMode] = useState<AuthMode>('login')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [terms, setTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<AuthErrors>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (user) navigate('/account', { replace: true })
  }, [user, navigate])

  const switchMode = (next: AuthMode) => {
    setMode(next)
    setErrors({})
    setTerms(false)
    setForm((previous) => ({ ...previous, password: '', confirm: '' }))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: AuthErrors = {}

    if (mode === 'register' && form.name.trim().length < 2) nextErrors.name = 'Enter your full name.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (mode === 'register' && !isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit mobile number.'
    if (form.password.length < 6) nextErrors.password = 'Use at least 6 characters.'
    if (mode === 'register' && form.confirm !== form.password) nextErrors.confirm = 'Passwords do not match.'
    if (mode === 'register' && !terms) nextErrors.terms = 'Please accept the terms to create an account.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const fieldIds: Record<string, string> = {
        name: 'auth-name',
        email: 'auth-email',
        phone: 'auth-phone',
        password: 'auth-password',
        confirm: 'auth-confirm',
        terms: 'auth-terms',
      }
      const first = Object.keys(nextErrors)[0]
      if (first) document.getElementById(fieldIds[first] ?? '')?.focus()
      return
    }

    setSubmitting(true)
    window.setTimeout(() => {
      login({
        name: mode === 'register' ? form.name.trim() : nameFromEmail(form.email),
        email: form.email.trim(),
        phone: mode === 'register' ? form.phone.trim() : '',
      })
      setSubmitting(false)
      addToast({
        type: 'success',
        title: mode === 'register' ? 'Account created' : 'Welcome back',
        description: 'Your account is ready on this device.',
      })
      navigate('/account')
    }, 450)
  }

  const useDemo = () => {
    login({
      name: 'Rohit Sharma',
      email: 'rohit.sharma@example.com',
      phone: '9876543210',
    })
    addAddress({
      label: 'Home',
      fullName: 'Rohit Sharma',
      phone: '9876543210',
      line1: 'House 24, Main Market',
      line2: 'Near Bus Stand',
      city: 'Narwana',
      state: 'Haryana',
      pincode: '126116',
    })
    addToast({
      type: 'info',
      title: 'Demo account loaded',
      description: 'A sample address has been added. You can remove it in Account → Addresses.',
    })
    navigate('/account')
  }

  return (
    <div className="bg-paper dark:bg-ink">
      <div className="grid min-h-[calc(100dvh-7rem)] lg:grid-cols-[0.92fr_1.08fr]">
        <section className="order-2 flex flex-col justify-between bg-ink p-6 text-paper dark:bg-[#0f0f0f] sm:p-10 lg:order-1 lg:p-12 xl:p-16">
          <div>
            <Logo />
            <p className="eyebrow mt-10 text-paper/45">The Shri Ram standard</p>
            <h2 className="display-title mt-3 max-w-lg text-[2.5rem] sm:text-[3.3rem]">
              Honest guidance.
              <br />
              Real <span className="text-gold">results.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/55">
              Your account keeps your orders, addresses and wishlist in one place. It also makes it easier
              for our team to remember the plan we discussed with you.
            </p>

            <ul className="mt-8 space-y-4 border-y border-paper/15 py-6">
              {[
                { icon: ShieldCheck, title: 'Order history in one place', note: 'Track current orders and reorder favourites.' },
                { icon: BadgeCheck, title: 'Saved delivery details', note: 'Check out faster next time.' },
                { icon: Truck, title: 'All India delivery', note: 'COD available on most serviceable pincodes.' },
              ].map(({ icon: Icon, title, note }) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper/15 text-gold">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-paper/45">{note}</p>
                  </div>
                </li>
              ))}
            </ul>

            <blockquote className="mt-6 border-l-2 border-gold pl-4">
              <p className="text-sm leading-relaxed text-paper/70">
                “No shortcuts, no unnecessary products. Just a plan you can actually follow.”
              </p>
              <footer className="mt-2 text-[10px] uppercase tracking-[0.14em] text-paper/40">
                The team at Shri Ram Nutrition · Narwana
              </footer>
            </blockquote>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-paper/35">
            <span>Since {SITE.foundedYear}</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>1,200+ local results</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>4.9/5 store rating</span>
          </div>
        </section>

        <section className="order-1 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:order-2 lg:px-10">
          <div className="w-full max-w-md">
            <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-ink dark:text-white/50 dark:hover:text-paper">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the store
            </Link>

            <div className="mt-5 rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-7">
              <div className="grid grid-cols-2 rounded-md border border-line p-1 dark:border-white/15" role="tablist" aria-label="Account access">
                {(['login', 'register'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={mode === option}
                    onClick={() => switchMode(option)}
                    className={cn(
                      'min-h-11 rounded text-xs font-semibold transition focus-ring',
                      mode === option
                        ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                        : 'text-muted hover:text-ink dark:text-white/50 dark:hover:text-paper',
                    )}
                  >
                    {option === 'login' ? 'Sign in' : 'Create account'}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="eyebrow mb-2">{mode === 'login' ? 'Welcome back' : 'Join the store'}</p>
                <h1 className="font-display text-3xl font-medium tracking-tight sm:text-[2.15rem]">
                  {mode === 'login' ? 'Sign in to your account.' : 'Create your account.'}
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-muted dark:text-white/50">
                  {mode === 'login'
                    ? 'Use any email and a 6+ character password in this prototype. Your data stays in this browser.'
                    : 'Save addresses, review orders and keep your wishlist in one place. No spam, ever.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {mode === 'register' && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="auth-name" label="Full name" required error={errors.name}>
                      <input
                        id="auth-name"
                        value={form.name}
                        onChange={(event) => {
                          setForm({ ...form, name: event.target.value })
                          setErrors((previous) => ({ ...previous, name: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.name))}
                        placeholder="Your name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'auth-name-error' : undefined}
                      />
                    </Field>
                    <Field id="auth-phone" label="Mobile" required error={errors.phone}>
                      <input
                        id="auth-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(event) => {
                          setForm({ ...form, phone: event.target.value })
                          setErrors((previous) => ({ ...previous, phone: undefined }))
                        }}
                        className={fieldClass(Boolean(errors.phone))}
                        placeholder="10-digit mobile"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'auth-phone-error' : undefined}
                      />
                    </Field>
                  </div>
                )}

                <Field id="auth-email" label="Email address" required error={errors.email}>
                  <input
                    id="auth-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => {
                      setForm({ ...form, email: event.target.value })
                      setErrors((previous) => ({ ...previous, email: undefined }))
                    }}
                    className={fieldClass(Boolean(errors.email))}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'auth-email-error' : undefined}
                  />
                </Field>

                <Field id="auth-password" label="Password" required error={errors.password} hint={mode === 'register' ? 'Use at least 6 characters.' : undefined}>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-white/40" aria-hidden="true" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(event) => {
                        setForm({ ...form, password: event.target.value })
                        setErrors((previous) => ({ ...previous, password: undefined }))
                      }}
                      className={cn(fieldClass(Boolean(errors.password)), 'pl-10 pr-12')}
                      placeholder="At least 6 characters"
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? 'auth-password-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-0.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded text-muted transition hover:bg-soft hover:text-ink focus-ring dark:hover:bg-white/10 dark:hover:text-paper"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  </div>
                </Field>

                {mode === 'register' && (
                  <Field id="auth-confirm" label="Confirm password" required error={errors.confirm}>
                    <input
                      id="auth-confirm"
                      type={showPassword ? 'text' : 'password'}
                      value={form.confirm}
                      onChange={(event) => {
                        setForm({ ...form, confirm: event.target.value })
                        setErrors((previous) => ({ ...previous, confirm: undefined }))
                      }}
                      className={fieldClass(Boolean(errors.confirm))}
                      placeholder="Repeat password"
                      autoComplete="new-password"
                      aria-invalid={Boolean(errors.confirm)}
                      aria-describedby={errors.confirm ? 'auth-confirm-error' : undefined}
                    />
                  </Field>
                )}

                {mode === 'register' && (
                  <div>
                    <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-muted dark:text-white/55">
                      <input
                        id="auth-terms"
                        type="checkbox"
                        checked={terms}
                        onChange={(event) => {
                          setTerms(event.target.checked)
                          setErrors((previous) => ({ ...previous, terms: undefined }))
                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-ink dark:accent-gold"
                        aria-invalid={Boolean(errors.terms)}
                        aria-describedby={errors.terms ? 'auth-terms-error' : undefined}
                      />
                      <span>
                        I agree to the{' '}
                        <Link to="/privacy" className="font-semibold text-ink underline decoration-line underline-offset-4 dark:text-paper">
                          privacy policy
                        </Link>{' '}
                        and understand this is a prototype account stored on this device.
                      </span>
                    </label>
                    {errors.terms && (
                      <p id="auth-terms-error" role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
                        {errors.terms}
                      </p>
                    )}
                  </div>
                )}

                {mode === 'login' && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        addToast({
                          type: 'info',
                          title: 'Password reset is not connected',
                          description: 'This frontend prototype uses any 6+ character password.',
                        })
                      }
                      className="min-h-11 text-[11px] font-semibold text-muted underline decoration-line underline-offset-4 transition hover:text-ink hover:decoration-gold dark:text-white/50 dark:hover:text-paper"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <Button type="submit" size="lg" fullWidth loading={submitting} rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                  {mode === 'login' ? 'Sign in' : 'Create account'}
                </Button>
              </form>

              <div className="mt-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-line dark:bg-white/10" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.12em] text-muted dark:text-white/35">or</span>
                <span className="h-px flex-1 bg-line dark:bg-white/10" aria-hidden="true" />
              </div>

              <button
                type="button"
                onClick={useDemo}
                className={buttonStyles({ variant: 'secondary', fullWidth: true, className: 'mt-4' })}
              >
                <Check className="h-4 w-4 text-gold" aria-hidden="true" /> Try the demo account
              </button>
              <p className="mt-2 text-center text-[10px] leading-relaxed text-muted dark:text-white/35">
                Loads a sample customer with a Narwana address. No real credentials needed.
              </p>
            </div>

            <a
              href={whatsappLink('Hi Shri Ram Nutrition! I need help with my account.')}
              target="_blank"
              rel="noreferrer"
              className="mx-auto mt-4 flex min-h-11 w-fit items-center gap-2 text-[11px] font-semibold text-success hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Need help? Message the store
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

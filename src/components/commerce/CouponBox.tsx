import { useId, useState, type FormEvent } from 'react'
import { Check, Tag, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { COUPONS } from '@/data/coupons'
import { formatINR } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'

interface CouponBoxProps {
  className?: string
  showSuggestions?: boolean
}

/** Cart and checkout coupon entry backed by local mock codes. */
export function CouponBox({ className, showSuggestions = true }: CouponBoxProps) {
  const inputId = useId()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const coupon = useCartStore((state) => state.coupon)
  const applyCoupon = useCartStore((state) => state.applyCoupon)
  const removeCoupon = useCartStore((state) => state.removeCoupon)
  const addToast = useToastStore((state) => state.addToast)

  const apply = (value: string) => {
    const result = applyCoupon(value)
    if (!result.ok) {
      setError(result.message)
      addToast({ type: 'error', title: 'Coupon not applied', description: result.message })
      return
    }
    setError('')
    setCode('')
    addToast({ type: 'success', title: 'Coupon applied', description: result.message })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    apply(code)
  }

  if (coupon) {
    return (
      <div className={className}>
        <div className="rounded-md border border-success/25 bg-success/[0.06] p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold">
                  <span className="font-display uppercase tracking-[0.08em]">{coupon.code}</span> applied
                </p>
                <p className="mt-0.5 text-[11px] text-muted dark:text-white/55">
                  {coupon.label} · You save {formatINR(coupon.discount)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                removeCoupon()
                setError('')
                addToast({ type: 'info', title: 'Coupon removed' })
              }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-muted transition hover:bg-paper hover:text-ink focus-ring dark:hover:bg-white/10 dark:hover:text-paper"
              aria-label={`Remove coupon ${coupon.code}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <label htmlFor={inputId} className="sr-only">
          Coupon code
        </label>
        <input
          id={inputId}
          type="text"
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase())
            setError('')
          }}
          placeholder="Coupon code"
          className="input-base h-11 flex-1 uppercase tracking-[0.08em] placeholder:normal-case placeholder:tracking-normal"
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />
        <Button type="submit" variant="secondary" className="shrink-0">
          Apply
        </Button>
      </form>

      {error && (
        <p id={`${inputId}-error`} role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
          {error}
        </p>
      )}

      {showSuggestions && (
        <div className="mt-2.5">
          <p className="text-[10px] uppercase tracking-[0.1em] text-muted dark:text-white/40">Available codes</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {COUPONS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => apply(item.code)}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-2.5 py-1 text-[10px] font-medium text-muted transition hover:border-gold hover:text-ink focus-ring dark:border-white/15 dark:text-white/55 dark:hover:border-gold dark:hover:text-paper"
                title={item.description}
              >
                <Check className="h-3 w-3 text-gold" aria-hidden="true" />
                {item.code}
                <span className="text-muted/70 dark:text-white/35">
                  {item.type === 'percent' ? `${item.value}%` : `₹${item.value}`}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[10px] text-muted dark:text-white/35">
            Minimum order values apply. Codes are for this prototype checkout.
          </p>
        </div>
      )}
    </div>
  )
}

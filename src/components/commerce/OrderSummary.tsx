import type { ReactNode } from 'react'
import { cn, formatINR } from '@/lib/utils'
import type { CartTotals } from '@/types'

interface SummaryLine {
  name: string
  flavor: string
  size: string
  quantity: number
  price: number
  image: string
}

interface OrderSummaryProps {
  lines: SummaryLine[]
  totals: CartTotals
  codFee?: number
  couponCode?: string
  title?: string
  children?: ReactNode
  className?: string
  showItemList?: boolean
}

/** Consistent price breakdown for cart, checkout and order confirmation. */
export function OrderSummary({
  lines,
  totals,
  codFee = 0,
  couponCode,
  title = 'Order summary',
  children,
  className,
  showItemList = true,
}: OrderSummaryProps) {
  const grandTotal = totals.total + codFee

  return (
    <section
      aria-label={title}
      className={cn('rounded-lg border border-line bg-paper dark:border-white/10 dark:bg-ink', className)}
    >
      <div className="border-b border-line px-4 py-3.5 dark:border-white/10 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted dark:text-white/40">
            {lines.reduce((sum, line) => sum + line.quantity, 0)} item
            {lines.reduce((sum, line) => sum + line.quantity, 0) === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {showItemList && lines.length > 0 && (
        <ul className="divide-y divide-line px-4 dark:divide-white/10 sm:px-5">
          {lines.map((line, index) => (
            <li key={`${line.name}-${line.flavor}-${line.size}-${index}`} className="flex gap-3 py-3.5">
              <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded border border-line bg-soft p-1 dark:border-white/10 dark:bg-white/5">
                <img src={line.image} alt="" className="h-full w-full object-contain" loading="lazy" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-xs font-semibold leading-snug">{line.name}</p>
                <p className="mt-1 text-[10px] text-muted dark:text-white/45">
                  {line.flavor} · {line.size} · Qty {line.quantity}
                </p>
              </div>
              <p className="shrink-0 text-xs font-semibold">{formatINR(line.price * line.quantity)}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="space-y-2 border-t border-line px-4 py-4 text-sm dark:border-white/10 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted dark:text-white/55">Subtotal</span>
          <span className="font-medium">{formatINR(totals.subtotal)}</span>
        </div>

        {totals.mrpTotal > totals.subtotal && (
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-muted dark:text-white/45">MRP total</span>
            <span className="text-muted line-through dark:text-white/40">{formatINR(totals.mrpTotal)}</span>
          </div>
        )}

        {totals.couponDiscount > 0 && (
          <div className="flex items-center justify-between gap-3 text-success">
            <span className="text-xs">
              Coupon discount{couponCode ? ` (${couponCode})` : ''}
            </span>
            <span className="font-medium">−{formatINR(totals.couponDiscount)}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <span className="text-muted dark:text-white/55">Delivery</span>
          <span className="font-medium">
            {totals.shipping === 0 ? <span className="text-success">Free</span> : formatINR(totals.shipping)}
          </span>
        </div>

        {codFee > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted dark:text-white/55">COD handling</span>
            <span className="font-medium">{formatINR(codFee)}</span>
          </div>
        )}

        {totals.totalSavings > 0 && (
          <p className="rounded bg-success/[0.06] px-2 py-1.5 text-[11px] font-medium text-success">
            You save {formatINR(totals.totalSavings)} on this order
          </p>
        )}

        <div className="flex items-end justify-between gap-3 border-t border-line pt-3 dark:border-white/10">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.1em]">Total</p>
            <p className="text-[10px] text-muted dark:text-white/40">Inclusive of all taxes</p>
          </div>
          <p className="font-display text-2xl font-semibold leading-none tracking-tight">
            {formatINR(grandTotal)}
          </p>
        </div>
      </div>

      {children && <div className="border-t border-line px-4 py-4 dark:border-white/10 sm:px-5">{children}</div>}
    </section>
  )
}

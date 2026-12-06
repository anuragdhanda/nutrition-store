import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  compact?: boolean
  disabled?: boolean
}

/** Accessible quantity control with 44px touch targets. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label = 'Quantity',
  compact = false,
  disabled = false,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-md border border-line dark:border-white/20',
        compact ? 'h-11' : 'h-12',
      )}
      role="group"
      aria-label={label}
      aria-disabled={disabled}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
        className="inline-flex h-full w-11 items-center justify-center rounded-l-md text-ink transition hover:bg-soft disabled:pointer-events-none disabled:opacity-35 focus-ring dark:text-paper dark:hover:bg-white/10"
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        className={cn(
          'flex min-w-9 items-center justify-center border-x border-line font-medium dark:border-white/20',
          compact ? 'h-full text-sm' : 'h-full text-sm',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
        className="inline-flex h-full w-11 items-center justify-center rounded-r-md text-ink transition hover:bg-soft disabled:pointer-events-none disabled:opacity-35 focus-ring dark:text-paper dark:hover:bg-white/10"
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}

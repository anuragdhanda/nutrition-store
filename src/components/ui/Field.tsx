import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  className?: string
  children: ReactNode
}

/** Labelled form control wrapper with a consistent error treatment. */
export function Field({ id, label, error, hint, required, className, children }: FieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="flex items-baseline gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink dark:text-paper">
        {label}
        {required && (
          <span className="text-gold" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[11px] font-medium text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-[11px] leading-relaxed text-muted dark:text-white/45">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

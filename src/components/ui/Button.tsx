import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'danger' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const baseClass =
  'inline-flex select-none items-center justify-center gap-2 rounded-md border-2 font-sans text-sm font-semibold transition-all duration-200 focus-ring disabled:pointer-events-none disabled:opacity-45'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-ink bg-ink text-paper hover:-translate-y-0.5 hover:border-gold hover:shadow-lift active:translate-y-0 dark:border-paper dark:bg-paper dark:text-ink dark:hover:border-gold',
  secondary:
    'border-ink bg-transparent text-ink hover:-translate-y-0.5 hover:bg-soft active:translate-y-0 dark:border-white/35 dark:text-paper dark:hover:bg-white/10',
  gold: 'border-gold bg-gold text-ink hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0',
  ghost:
    'border-transparent bg-transparent text-ink hover:bg-soft dark:text-paper dark:hover:bg-white/10',
  danger: 'border-danger bg-danger text-paper hover:brightness-90',
  link: 'h-auto border-0 bg-transparent p-0 text-ink underline decoration-line underline-offset-4 hover:decoration-gold dark:text-paper',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-xs sm:min-h-10 sm:text-sm',
  md: 'min-h-11 px-5',
  lg: 'min-h-12 px-6 text-base sm:min-h-[52px] sm:px-7',
  icon: 'h-11 w-11 shrink-0 p-0',
}

/** Shared class builder so links and buttons can look identical. */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
} = {}) {
  return cn(
    baseClass,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles({ variant, size, fullWidth, className })}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  )
}

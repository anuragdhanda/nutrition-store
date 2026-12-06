import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'dark' | 'outline' | 'gold' | 'soft' | 'success' | 'danger'

const badgeVariants: Record<BadgeVariant, string> = {
  dark: 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink',
  outline: 'border-line bg-paper text-ink dark:border-white/20 dark:bg-transparent dark:text-paper',
  gold: 'border-gold/30 bg-gold/15 text-ink dark:border-gold/40 dark:text-gold',
  soft: 'border-transparent bg-soft text-ink dark:bg-white/10 dark:text-paper',
  success: 'border-success/20 bg-success/10 text-success',
  danger: 'border-danger/20 bg-danger/10 text-danger',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

/** Small label for product states, offers, and section tags. */
export function Badge({ variant = 'soft', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-display text-[10px] font-medium uppercase leading-none tracking-[0.12em]',
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  )
}

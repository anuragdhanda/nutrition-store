import { Link } from 'react-router-dom'
import logo from '@/assets/logo.png'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  compact?: boolean
}

/**
 * Brand lockup. Replace src/assets/logo.png with the real logo file when available;
 * the surrounding layout keeps the same dimensions.
 */
export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn('inline-flex min-h-11 shrink-0 items-center gap-2.5 focus-ring', className)}
      aria-label="Shri Ram Nutrition home"
    >
      <img
        src={logo}
        alt=""
        width={44}
        height={44}
        className={cn('rounded-full', compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11')}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-semibold uppercase tracking-[0.06em]',
            compact ? 'text-[13px]' : 'text-[15px] sm:text-[17px]',
          )}
        >
          Shri Ram
        </span>
        <span className="mt-1 font-display text-[9px] font-medium uppercase tracking-[0.24em] text-muted dark:text-white/55">
          Nutrition
        </span>
      </span>
    </Link>
  )
}

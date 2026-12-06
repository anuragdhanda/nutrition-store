import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingProps {
  rating: number
  reviewsCount?: number
  size?: 'sm' | 'md'
  showValue?: boolean
  className?: string
}

/** Five-star display with a precise fractional fill. */
export function Rating({
  rating,
  reviewsCount,
  size = 'sm',
  showValue = true,
  className,
}: RatingProps) {
  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  const label = `Rated ${rating} out of 5${reviewsCount ? ` from ${reviewsCount} reviews` : ''}`

  return (
    <div
      className={cn('inline-flex items-center gap-1.5 align-middle', className)}
      aria-label={label}
    >
      <span className="relative inline-flex" aria-hidden="true">
        <span className="flex gap-0.5 text-line dark:text-white/20">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={cn(starSize, 'fill-current')} strokeWidth={0} />
          ))}
        </span>
        <span
          className="absolute inset-0 flex gap-0.5 overflow-hidden text-gold"
          style={{ width: `${Math.max(0, Math.min(100, (rating / 5) * 100))}%` }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={cn(starSize, 'shrink-0 fill-current')} strokeWidth={0} />
          ))}
        </span>
      </span>
      {showValue && (
        <span className={cn('font-medium text-ink dark:text-paper', size === 'sm' ? 'text-xs' : 'text-sm')}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewsCount !== undefined && (
        <span className={cn('text-muted dark:text-white/50', size === 'sm' ? 'text-[11px]' : 'text-xs')}>
          ({reviewsCount.toLocaleString('en-IN')})
        </span>
      )}
    </div>
  )
}

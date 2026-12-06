import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
  align?: 'left' | 'center'
  tone?: 'default' | 'inverse'
  className?: string
}

/** Consistent editorial heading used across the storefront. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  tone = 'default',
  className,
}: SectionHeaderProps) {
  const inverse = tone === 'inverse'

  return (
    <div
      className={cn(
        'mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'items-center text-center sm:flex-col sm:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p className={cn('eyebrow mb-2', inverse && 'text-paper/50')}>{eyebrow}</p>
        )}
        <h2
          className={cn(
            'display-title text-[2rem] sm:text-[2.6rem] lg:text-[3rem]',
            inverse && 'text-paper',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-3 max-w-xl text-sm leading-relaxed text-muted dark:text-white/60 sm:text-base',
              inverse && 'text-paper/60 dark:text-paper/60',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

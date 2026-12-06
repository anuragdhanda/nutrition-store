import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-line px-5 py-16 text-center dark:border-white/15">
      <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-soft text-ink dark:bg-white/10 dark:text-paper">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted dark:text-white/60">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

interface PageIntroProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  breadcrumbs?: { label: string; to?: string }[]
  actions?: ReactNode
  children?: ReactNode
}

/** Shared editorial page header for secondary pages. */
export function PageIntro({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  children,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-soft/60 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="container-wide py-7 sm:py-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
            <h1 className="display-title text-[2.5rem] sm:text-[3.5rem] lg:text-[4.2rem]">{title}</h1>
            {description && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted dark:text-white/55 sm:text-base">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
        </div>

        {children}
      </div>
    </section>
  )
}

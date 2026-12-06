import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AccordionItemData {
  id: string
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItemData[]
  defaultOpenId?: string
  className?: string
}

/** Lightweight, animated FAQ accordion. */
export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null)

  return (
    <div className={cn('divide-y divide-line border-y border-line dark:divide-white/10 dark:border-white/10', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left focus-ring"
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${item.id}`}
              >
                <span className="text-sm font-semibold sm:text-base">{item.question}</span>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink dark:border-white/20 dark:text-paper">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={`accordion-panel-${item.id}`}
              className={cn(
                'grid transition-all duration-300',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-5 pr-12 text-sm leading-relaxed text-muted dark:text-white/60">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

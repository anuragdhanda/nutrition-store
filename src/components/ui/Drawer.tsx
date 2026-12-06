import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { cn } from '@/lib/utils'

type DrawerSide = 'left' | 'right' | 'bottom'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  side?: DrawerSide
  className?: string
  hideHeader?: boolean
}

const sideClasses: Record<DrawerSide, string> = {
  left: 'left-0 top-0 h-full w-[88vw] max-w-sm border-r animate-slide-in-left',
  right: 'right-0 top-0 h-full w-[92vw] max-w-md border-l animate-slide-in-right',
  bottom: 'bottom-0 left-0 right-0 max-h-[90dvh] rounded-t-2xl border-t animate-slide-up',
}

/** Full-height side panel and mobile bottom sheet. */
export function Drawer({
  open,
  onClose,
  title,
  children,
  side = 'right',
  className,
  hideHeader = false,
}: DrawerProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const previousActive = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      previousActive?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className={cn('fixed inset-0 z-[75]', side === 'bottom' ? 'flex items-end' : 'flex')}>
      <button
        className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-[2px] animate-fade-in dark:bg-black/70"
        onClick={onClose}
        tabIndex={-1}
        aria-label="Close panel"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          'relative z-10 flex flex-col border-line bg-paper shadow-float dark:border-white/15 dark:bg-ink',
          sideClasses[side],
          className,
        )}
      >
        {side === 'bottom' && (
          <div className="flex justify-center pb-1 pt-2.5" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-line dark:bg-white/20" />
          </div>
        )}
        {!hideHeader && (
          <div className="flex items-center justify-between border-b border-line px-5 py-4 dark:border-white/10">
            <h2 id={titleId} className="font-display text-lg font-semibold tracking-tight">
              {title}
            </h2>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition hover:bg-soft hover:text-ink focus-ring dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-paper"
              aria-label="Close panel"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
        {hideHeader && (
          <h2 id={titleId} className="sr-only">
            {title}
          </h2>
        )}
        <div className={cn('min-h-0 flex-1 overflow-y-auto', side === 'bottom' && 'max-h-[calc(90dvh-2rem)]')}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}

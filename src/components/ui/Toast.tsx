import { Check, Info, TriangleAlert, X } from 'lucide-react'
import { useToastStore } from '@/store/toastStore'
import { cn } from '@/lib/utils'

const icons = {
  success: Check,
  error: TriangleAlert,
  info: Info,
}

/** Global toast stack rendered once in the app shell. */
export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts)
  const removeToast = useToastStore((state) => state.removeToast)

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-20 z-[100] flex flex-col items-end gap-2 sm:bottom-6 sm:left-auto sm:right-6 sm:w-[360px]"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.type]
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex w-full items-start gap-3 rounded-md border border-line bg-paper p-3.5 shadow-float animate-fade-up dark:border-white/15 dark:bg-[#151515]"
          >
            <span
              className={cn(
                'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
                toast.type === 'success' && 'bg-success/10 text-success',
                toast.type === 'error' && 'bg-danger/10 text-danger',
                toast.type === 'info' && 'bg-gold/15 text-gold',
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-muted dark:text-white/60">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="-mr-1 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-muted transition hover:bg-soft hover:text-ink focus-ring dark:hover:bg-white/10 dark:hover:text-paper"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

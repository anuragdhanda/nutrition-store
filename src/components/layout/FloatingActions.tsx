import { CalendarHeart, MessageCircle, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { SITE } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

/** Persistent help actions: free consultation, WhatsApp, and mobile calling. */
export function FloatingActions() {
  const pathname = useLocation().pathname
  const hide = pathname === '/checkout' || pathname === '/login'

  if (hide) return null

  return (
    <>
      <Link
        to="/contact"
        className="fixed bottom-[84px] left-3 z-40 inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-paper px-3.5 text-[11px] font-semibold shadow-float transition hover:border-gold focus-ring dark:border-white/15 dark:bg-ink lg:bottom-6 lg:left-6"
      >
        <CalendarHeart className="h-4 w-4 text-gold" aria-hidden="true" />
        Free diet consultation
      </Link>

      <div className="fixed bottom-[84px] right-3 z-40 flex flex-col items-end gap-2 lg:bottom-6 lg:right-6">
        <a
          href={whatsappLink('Hi Shri Ram Nutrition! I have a question about your products.')}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success text-paper shadow-float transition hover:-translate-y-0.5 hover:brightness-95 focus-ring"
          aria-label="Chat with Shri Ram Nutrition on WhatsApp"
          title="Order on WhatsApp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
        <a
          href={`tel:${SITE.phoneRaw}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-float transition hover:-translate-y-0.5 focus-ring dark:border-white/15 dark:bg-ink dark:text-paper lg:hidden"
          aria-label="Call Shri Ram Nutrition"
          title="Call the store"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  )
}

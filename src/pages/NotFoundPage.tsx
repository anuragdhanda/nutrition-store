import { ArrowLeft, Home, MessageCircle, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonStyles } from '@/components/ui/Button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/lib/whatsapp'
import { useUiStore } from '@/store/uiStore'

const suggestions = [
  { label: 'Whey protein', to: '/shop?category=whey-protein' },
  { label: 'Mass gainer', to: '/shop?category=mass-gainer' },
  { label: 'Fat burners', to: '/shop?category=fat-burners' },
  { label: 'Diet plans', to: '/diet-plans' },
]

/** Friendly, useful 404 with quick ways back into the catalogue. */
export function NotFoundPage() {
  useDocumentTitle('Page not found', 'The page you requested could not be found.')
  const openSearch = useUiStore((state) => state.openSearch)

  return (
    <section className="container-wide flex min-h-[70vh] flex-col items-center justify-center py-16 text-center sm:py-24">
      <p className="eyebrow mb-3">Error 404</p>
      <p className="font-display text-[7rem] font-semibold leading-none tracking-[-0.05em] text-line dark:text-white/15 sm:text-[10rem]">
        404
      </p>
      <h1 className="display-title mt-2 max-w-2xl text-[2.3rem] sm:text-[3.4rem]">
        This page missed its delivery.
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted dark:text-white/55 sm:text-base">
        The link may be old, the page may have moved, or the address has a typo. Let us help you get
        back to the shelf.
      </p>

      <div className="mt-7 flex w-full max-w-md flex-col gap-2 xs:flex-row xs:justify-center">
        <Link to="/" className={buttonStyles({ size: 'lg' })}>
          <Home className="h-4 w-4" aria-hidden="true" /> Back home
        </Link>
        <Link to="/shop" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Shop all
        </Link>
      </div>

      <button
        type="button"
        onClick={openSearch}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-semibold underline decoration-line underline-offset-4 transition hover:decoration-gold"
      >
        <Search className="h-4 w-4" aria-hidden="true" /> Search the store instead
      </button>

      <div className="mt-10 border-t border-line pt-6 dark:border-white/10">
        <p className="eyebrow mb-3">Popular destinations</p>
        <div className="flex flex-wrap justify-center gap-2">
          {suggestions.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-xs font-medium transition hover:border-ink focus-ring dark:border-white/15 dark:hover:border-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <a
        href={whatsappLink('Hi Shri Ram Nutrition! I need help finding something on the website.')}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-success transition hover:underline"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> Or message the store on WhatsApp
      </a>
    </section>
  )
}

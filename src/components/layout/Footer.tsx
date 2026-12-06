import { Camera, Mail, MapPin, Phone, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Newsletter } from '@/components/layout/Newsletter'
import { Logo } from '@/components/ui/Logo'
import { SITE } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

const shopLinks = [
  { label: 'All products', to: '/shop' },
  { label: 'Weight gain', to: '/shop?goal=gain' },
  { label: 'Weight loss', to: '/shop?goal=loss' },
  { label: 'Best sellers', to: '/shop?sort=featured' },
  { label: 'New arrivals', to: '/shop?sort=newest' },
  { label: 'Accessories', to: '/shop?category=accessories' },
]

const helpLinks = [
  { label: 'FAQs', to: '/faq' },
  { label: 'Shipping & returns', to: '/shipping-returns' },
  { label: 'Contact us', to: '/contact' },
  { label: 'Track your order', to: '/account' },
  { label: 'Diet plans', to: '/diet-plans' },
  { label: 'Privacy policy', to: '/privacy' },
]

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Real results', to: '/#results' },
  { label: 'Visit the store', to: '/contact' },
  { label: 'My account', to: '/account' },
  { label: 'Wishlist', to: '/wishlist' },
]

const paymentLabels = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD']
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <>
      <Newsletter />
      <footer className="bg-paper pb-8 pt-14 dark:bg-ink sm:pt-20">
        <div className="container-wide">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_0.8fr_1fr] lg:gap-8">
            <div>
              <Logo />
              <p className="mt-4 font-display text-lg font-medium text-ink dark:text-paper">
                Sahi nutrition. Asli result.
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted dark:text-white/55">
                Your local supplement store for honest guidance, authentic products and real
                transformations. Serving Narwana and all of India since {SITE.foundedYear}.
              </p>
              <div className="mt-5 flex gap-2">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-ink focus-ring dark:border-white/15 dark:hover:border-gold"
                  aria-label="Shri Ram Nutrition on Instagram"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-ink focus-ring dark:border-white/15 dark:hover:border-gold"
                  aria-label="Shri Ram Nutrition on YouTube"
                >
                  <Video className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={whatsappLink('Hi Shri Ram Nutrition!')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-ink focus-ring dark:border-white/15 dark:hover:border-gold"
                  aria-label="Message Shri Ram Nutrition on WhatsApp"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em]">Shop</h3>
              <ul className="mt-4 space-y-2.5">
                {shopLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em]">Help</h3>
              <ul className="mt-4 space-y-2.5">
                {helpLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em]">Company</h3>
              <ul className="mt-4 space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em]">Visit or call</h3>
              <address className="mt-4 space-y-3 not-italic">
                <p className="flex gap-2.5 text-sm leading-relaxed text-muted dark:text-white/55">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink dark:text-paper" aria-hidden="true" />
                  {SITE.address.full}
                </p>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="flex items-center gap-2.5 text-sm text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 text-sm text-muted transition hover:text-ink dark:text-white/55 dark:hover:text-paper"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.email}
                </a>
              </address>
              <p className="mt-3 text-xs text-muted dark:text-white/45">{SITE.hours}</p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
              {paymentLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex h-7 items-center rounded border border-line px-2 font-display text-[9px] font-semibold uppercase tracking-[0.1em] text-muted dark:border-white/15 dark:text-white/50"
                >
                  {label}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-muted dark:text-white/45">
              © {CURRENT_YEAR} Shri Ram Nutrition. All rights reserved.
            </p>
          </div>

          <p className="mt-6 max-w-4xl text-[10px] leading-relaxed text-muted/80 dark:text-white/35">
            Food supplements are not intended to diagnose, treat, cure or prevent any disease. Results
            vary with diet, training, sleep and individual genetics. Consult a qualified professional
            before starting any supplement, especially if pregnant, nursing or on medication. Phone
            number and business details should be verified before launch.
          </p>
        </div>
      </footer>
    </>
  )
}

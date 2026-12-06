import { useEffect } from 'react'
import {
  ArrowRight,
  Bike,
  Home,
  Info,
  Leaf,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Drawer } from '@/components/ui/Drawer'
import { Logo } from '@/components/ui/Logo'
import { SITE } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'

const menuLinks: { label: string; to: string; icon: LucideIcon }[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Shop all', to: '/shop', icon: Bike },
  { label: 'Weight gain', to: '/shop?goal=gain', icon: ArrowRight },
  { label: 'Weight loss', to: '/shop?goal=loss', icon: Leaf },
  { label: 'Real results', to: '/#results', icon: ArrowRight },
  { label: 'Diet plans', to: '/diet-plans', icon: Bike },
  { label: 'About us', to: '/about', icon: Info },
  { label: 'My account', to: '/account', icon: UserRound },
]

export function MobileMenuDrawer() {
  const open = useUiStore((state) => state.mobileMenuOpen)
  const close = useUiStore((state) => state.closeMobileMenu)
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  useEffect(() => {
    close()
    // Close the drawer whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search])

  return (
    <Drawer open={open} onClose={close} title="Menu" side="left" hideHeader>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 dark:border-white/10">
          <Logo compact />
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line transition hover:bg-soft focus-ring dark:border-white/20 dark:hover:bg-white/10"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>

        <div className="px-5 py-5">
          <p className="text-xs text-muted dark:text-white/50">
            {user ? `Hello, ${user.name.split(' ')[0]}` : 'Welcome to Shri Ram Nutrition'}
          </p>
          <p className="mt-1 font-display text-xl font-medium tracking-tight">
            {user ? 'Your account' : 'Sahi nutrition. Asli result.'}
          </p>
        </div>

        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3">
          <ul>
            {menuLinks.map(({ label, to, icon: Icon }) => (
              <li key={label}>
                <Link
                  to={to}
                  onClick={close}
                  className="flex min-h-12 items-center gap-3 rounded-md px-2 text-sm font-medium transition hover:bg-soft focus-ring dark:hover:bg-white/5"
                >
                  <Icon className="h-4 w-4 text-muted dark:text-white/50" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-2 px-1">
            <Link
              to="/shop?goal=gain"
              onClick={close}
              className="rounded-md border border-line p-3 transition hover:border-ink dark:border-white/15 dark:hover:border-gold"
            >
              <span className="eyebrow">Build size</span>
              <span className="mt-1 block font-display text-lg font-medium">Weight gain</span>
            </Link>
            <Link
              to="/shop?goal=loss"
              onClick={close}
              className="rounded-md border border-line p-3 transition hover:border-ink dark:border-white/15 dark:hover:border-gold"
            >
              <span className="eyebrow">Get lean</span>
              <span className="mt-1 block font-display text-lg font-medium">Weight loss</span>
            </Link>
          </div>

          <div className="mt-5 border-t border-line pt-5 dark:border-white/10">
            <p className="eyebrow mb-2 px-2">Visit the store</p>
            <p className="px-2 text-xs leading-relaxed text-muted dark:text-white/60">{SITE.address.full}</p>
            <p className="mt-1 px-2 text-xs text-muted dark:text-white/60">{SITE.hours}</p>
          </div>
        </nav>

        <div className="grid grid-cols-2 gap-2 border-t border-line p-4 dark:border-white/10">
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line text-xs font-semibold transition hover:bg-soft focus-ring dark:border-white/20 dark:hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> Call now
          </a>
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I need help choosing supplements.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-success text-xs font-semibold text-paper transition hover:brightness-95 focus-ring"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </Drawer>
  )
}

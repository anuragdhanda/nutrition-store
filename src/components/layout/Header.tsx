import {
  Heart,
  Menu,
  Moon,
  Phone,
  Search,
  ShoppingBag,
  Sun,
  UserRound,
} from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { NAV_LINKS, SITE } from '@/data/site'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 font-sans text-[10px] font-bold leading-none text-ink">
      {count > 9 ? '9+' : count}
    </span>
  )
}

/** Sticky global header with desktop navigation and mobile controls. */
export function Header() {
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0))
  const wishlistCount = useWishlistStore((state) => state.ids.length)
  const openSearch = useUiStore((state) => state.openSearch)
  const openCart = useUiStore((state) => state.openCart)
  const openMobileMenu = useUiStore((state) => state.openMobileMenu)
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md dark:border-white/10 dark:bg-ink/95">
      <div className="container-wide flex h-16 items-center gap-2 sm:gap-4 lg:h-[76px]">
        <button
          type="button"
          onClick={openMobileMenu}
          className="-ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <Logo compact />

        <nav aria-label="Main navigation" className="ml-4 hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'relative py-2 text-xs font-medium transition hover:text-muted dark:hover:text-white/70',
                  isActive && link.to !== '/shop' && location.pathname === link.to
                    ? 'text-ink dark:text-paper'
                    : 'text-ink/80 dark:text-paper/80',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={openSearch}
            className="hidden h-11 items-center gap-2.5 rounded-md border border-line px-3.5 text-left text-xs text-muted transition hover:border-ink focus-ring dark:border-white/15 dark:text-white/50 dark:hover:border-gold xl:flex xl:w-44 2xl:w-56"
            aria-label="Search products"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Search products</span>
          </button>
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10 xl:hidden"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="hidden h-11 w-11 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10 md:inline-flex"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon className="h-5 w-5" aria-hidden="true" /> : <Sun className="h-5 w-5" aria-hidden="true" />}
          </button>

          <Link
            to="/wishlist"
            className="relative hidden h-11 w-11 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10 sm:inline-flex"
            aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ''}`}
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            <CountBadge count={wishlistCount} />
          </Link>

          <Link
            to="/account"
            className="hidden h-11 w-11 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10 md:inline-flex"
            aria-label="Account"
          >
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </Link>

          <a
            href={`tel:${SITE.phoneRaw}`}
            className="hidden items-center gap-2.5 border-l border-line pl-4 pr-2 transition hover:text-muted focus-ring dark:border-white/15 dark:hover:text-white/70 2xl:flex"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-soft dark:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-[9px] uppercase tracking-[0.12em] text-muted dark:text-white/45">Talk to an expert</span>
              <span className="text-xs font-semibold">{SITE.phoneDisplay}</span>
            </span>
          </a>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-md transition hover:bg-soft focus-ring dark:hover:bg-white/10"
            aria-label={`Open cart${cartCount ? `, ${cartCount} items` : ''}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <CountBadge count={cartCount} />
          </button>
        </div>
      </div>
    </header>
  )
}

import { Heart, Home, ShoppingBag, Store, UserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'

interface Tab {
  label: string
  to: string
  icon: typeof Home
}

const tabs: Tab[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Shop', to: '/shop', icon: Store },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'Cart', to: '/cart', icon: ShoppingBag },
  { label: 'Account', to: '/account', icon: UserRound },
]

export function tabBarVisible(pathname: string) {
  return !pathname.startsWith('/product/') && pathname !== '/checkout' && pathname !== '/login'
}

/** Native-app style mobile navigation pinned to the bottom of the viewport. */
export function MobileTabBar() {
  const pathname = useLocation().pathname
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0))
  const wishlistCount = useWishlistStore((state) => state.ids.length)

  if (!tabBarVisible(pathname)) return null

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-md dark:border-white/10 dark:bg-ink/95 lg:hidden"
    >
      <ul className="grid h-16 grid-cols-5">
        {tabs.map(({ label, to, icon: Icon }) => {
          const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
          const count = label === 'Cart' ? cartCount : label === 'Wishlist' ? wishlistCount : 0
          return (
            <li key={label} className="relative">
              <Link
                to={to}
                className={cn(
                  'relative flex h-full min-h-11 flex-col items-center justify-center gap-1 text-[10px] font-medium transition',
                  active ? 'text-ink dark:text-paper' : 'text-muted dark:text-white/50',
                )}
                aria-current={active ? 'page' : undefined}
                aria-label={count ? `${label}, ${count} items` : label}
              >
                {active && (
                  <span className="absolute top-0 h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
                )}
                <span className="relative">
                  <Icon className={cn('h-5 w-5', active && 'stroke-[2.25]')} aria-hidden="true" />
                  {count > 0 && (
                    <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold leading-none text-ink">
                      {count > 9 ? '9+' : count}
                    </span>
                  )}
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { FloatingActions } from '@/components/layout/FloatingActions'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileMenuDrawer } from '@/components/layout/MobileMenuDrawer'
import { MobileTabBar, tabBarVisible } from '@/components/layout/MobileTabBar'
import { SearchModal } from '@/components/layout/SearchModal'
import { QuickViewModal } from '@/components/product/QuickViewModal'
import { ToastViewport } from '@/components/ui/Toast'
import { useUiStore } from '@/store/uiStore'

/** Global storefront shell: theme, scroll handling, header/footer and overlays. */
export function SiteLayout() {
  const { pathname, hash } = useLocation()
  const theme = useUiStore((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#FFFFFF')
  }, [theme])

  // Start at the top on route changes, but honour deep links such as /#results.
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <div
        className={
          tabBarVisible(pathname)
            ? 'flex min-h-dvh flex-col pb-16 lg:pb-0'
            : 'flex min-h-dvh flex-col'
        }
      >
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1">
          <Suspense
            fallback={
              <div className="container-wide py-14" role="status" aria-live="polite">
                <span className="sr-only">Loading page</span>
                <div className="skeleton h-9 w-52 rounded" />
                <div className="skeleton mt-4 h-4 w-full max-w-md rounded" />
                <div className="skeleton mt-8 h-[46vh] min-h-[280px] w-full rounded-lg" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>

      <CartDrawer />
      <SearchModal />
      <MobileMenuDrawer />
      <QuickViewModal />
      <ToastViewport />
      <FloatingActions />
      <MobileTabBar />
    </>
  )
}

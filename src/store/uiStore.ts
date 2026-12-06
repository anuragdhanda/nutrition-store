import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'

interface UiState {
  theme: Theme
  cartOpen: boolean
  mobileMenuOpen: boolean
  searchOpen: boolean
  quickViewId: string | null
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  openCart: () => void
  closeCart: () => void
  openMobileMenu: () => void
  closeMobileMenu: () => void
  openSearch: () => void
  closeSearch: () => void
  openQuickView: (productId: string) => void
  closeQuickView: () => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      cartOpen: false,
      mobileMenuOpen: false,
      searchOpen: false,
      quickViewId: null,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
      openCart: () => set({ cartOpen: true, mobileMenuOpen: false, searchOpen: false }),
      closeCart: () => set({ cartOpen: false }),
      openMobileMenu: () => set({ mobileMenuOpen: true, cartOpen: false, searchOpen: false }),
      closeMobileMenu: () => set({ mobileMenuOpen: false }),
      openSearch: () => set({ searchOpen: true, mobileMenuOpen: false, cartOpen: false }),
      closeSearch: () => set({ searchOpen: false }),
      openQuickView: (productId) => set({ quickViewId: productId }),
      closeQuickView: () => set({ quickViewId: null }),
    }),
    {
      name: 'srn-ui',
      version: 1,
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)

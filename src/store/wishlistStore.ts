import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistState {
  ids: string[]
  toggle: (productId: string) => boolean
  remove: (productId: string) => void
  clear: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      /** Returns true when the product was added, false when removed. */
      toggle: (productId) => {
        const exists = get().ids.includes(productId)
        set({
          ids: exists ? get().ids.filter((id) => id !== productId) : [...get().ids, productId],
        })
        return !exists
      },
      remove: (productId) => set({ ids: get().ids.filter((id) => id !== productId) }),
      clear: () => set({ ids: [] }),
    }),
    { name: 'srn-wishlist', version: 1 },
  ),
)

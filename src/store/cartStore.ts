import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { validateCoupon } from '@/lib/pricing'
import type { AppliedCoupon, CartItem, Product } from '@/types'

interface AddItemOptions {
  flavor: string
  size: string
  quantity?: number
}

interface CartState {
  items: CartItem[]
  coupon: AppliedCoupon | null
  addItem: (product: Product, options: AddItemOptions) => void
  removeItem: (lineId: string) => void
  updateQuantity: (lineId: string, quantity: number) => void
  clearCart: () => void
  applyCoupon: (code: string) => { ok: boolean; message: string }
  removeCoupon: () => void
}

export function getCartLineId(productId: string, flavor: string, size: string) {
  return `${productId}::${flavor}::${size}`
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,

      addItem: (product, { flavor, size, quantity = 1 }) => {
        const lineId = getCartLineId(product.id, flavor, size)
        const existing = get().items.find(
          (item) =>
            getCartLineId(item.productId, item.flavor, item.size) === lineId,
        )

        if (existing) {
          set({
            items: get().items.map((item) =>
              getCartLineId(item.productId, item.flavor, item.size) === lineId
                ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
                : item,
            ),
          })
          return
        }

        const newItem: CartItem = {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          image: product.images[0],
          price: product.price,
          mrp: product.mrp,
          quantity,
          flavor,
          size,
        }
        set({ items: [...get().items, newItem] })
      },

      removeItem: (lineId) => {
        set({ items: get().items.filter((item) => getCartLineId(item.productId, item.flavor, item.size) !== lineId) })
      },

      updateQuantity: (lineId, quantity) => {
        if (quantity < 1) {
          get().removeItem(lineId)
          return
        }
        set({
          items: get().items.map((item) =>
            getCartLineId(item.productId, item.flavor, item.size) === lineId
              ? { ...item, quantity: Math.min(quantity, 10) }
              : item,
          ),
        })
      },

      clearCart: () => set({ items: [], coupon: null }),

      applyCoupon: (code) => {
        const subtotal = get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const result = validateCoupon(code, subtotal)
        if (result.error || !result.coupon) {
          return { ok: false, message: result.error ?? 'Coupon could not be applied.' }
        }
        set({ coupon: result.coupon })
        return { ok: true, message: `${result.coupon.code} applied. You saved ₹${result.coupon.discount.toLocaleString('en-IN')}.` }
      },

      removeCoupon: () => set({ coupon: null }),
    }),
    {
      name: 'srn-cart',
      version: 1,
      partialize: (state) => ({ items: state.items, coupon: state.coupon }),
    },
  ),
)

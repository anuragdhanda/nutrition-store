import { COUPONS } from '@/data/coupons'
import type { AppliedCoupon, CartItem, CartTotals, Coupon } from '@/types'

export const FREE_SHIPPING_THRESHOLD = 999
export const SHIPPING_FEE = 79
export const COD_FEE = 49

/** Validate a coupon code against the mock coupon list and the cart subtotal. */
export function validateCoupon(code: string, subtotal: number): { coupon?: AppliedCoupon; error?: string } {
  const normalized = code.trim().toUpperCase()
  const found = COUPONS.find((coupon) => coupon.code === normalized)

  if (!found) return { error: 'That code is not valid. Try SRN10 or RAM100.' }
  if (subtotal < found.minOrder) {
    return { error: `Add ₹${(found.minOrder - subtotal).toLocaleString('en-IN')} more to use ${found.code}.` }
  }

  return { coupon: { ...found, discount: calculateCouponDiscount(found, subtotal) } }
}

function calculateCouponDiscount(coupon: Coupon, subtotal: number) {
  if (coupon.type === 'flat') return Math.min(coupon.value, subtotal)
  const raw = Math.round((subtotal * coupon.value) / 100)
  return Math.min(raw, coupon.maxDiscount ?? raw)
}

/** Single source of truth for cart and checkout pricing. */
export function getCartTotals(items: CartItem[], coupon: AppliedCoupon | null): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.quantity, 0)
  const couponDiscount = coupon ? calculateCouponDiscount(coupon, subtotal) : 0
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = Math.max(0, subtotal - couponDiscount + shipping)

  return {
    subtotal,
    mrpTotal,
    couponDiscount,
    shipping,
    total,
    totalSavings: Math.max(0, mrpTotal - subtotal) + couponDiscount,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  }
}

import type { Coupon } from '@/types'

/** Mock coupons accepted by the cart and checkout. */
export const COUPONS: Coupon[] = [
  {
    code: 'SRN10',
    label: '10% off your order',
    description: 'Get 10% off up to ₹500 on orders above ₹1,499.',
    type: 'percent',
    value: 10,
    maxDiscount: 500,
    minOrder: 1499,
  },
  {
    code: 'RAM100',
    label: 'Flat ₹100 off',
    description: 'Flat ₹100 off on orders above ₹999.',
    type: 'flat',
    value: 100,
    minOrder: 999,
  },
  {
    code: 'FIRST200',
    label: 'First order offer',
    description: 'Flat ₹200 off your first order above ₹2,499.',
    type: 'flat',
    value: 200,
    minOrder: 2499,
  },
]

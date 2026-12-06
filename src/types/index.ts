/** Shared domain types for the Shri Ram Nutrition storefront. */

export type Goal = 'gain' | 'loss'

export type CategorySlug =
  | 'whey-protein'
  | 'mass-gainer'
  | 'creatine'
  | 'pre-workout'
  | 'bcaa-eaa'
  | 'fat-burners'
  | 'multivitamins'
  | 'ayurvedic-herbal'
  | 'accessories'

export interface NutritionRow {
  label: string
  value: string
  perRda?: string
}

export interface NutritionFacts {
  servingSize: string
  servingsPerContainer: number
  rows: NutritionRow[]
}

export interface Product {
  id: string
  slug: string
  name: string
  shortName: string
  brand: string
  goal: Goal
  category: CategorySlug
  categoryName: string
  price: number
  mrp: number
  rating: number
  reviewsCount: number
  flavors: string[]
  sizes: string[]
  images: string[]
  stock: number
  nutritionFacts: NutritionFacts
  tags: string[]
  bestSeller: boolean
  isNew: boolean
  description: string
  howToUse: string
}

export interface Category {
  slug: CategorySlug | 'all'
  name: string
  tagline: string
  icon: string
  image?: string
}

export interface Testimonial {
  id: string
  name: string
  city: string
  goal: Goal
  result: string
  duration: string
  quote: string
  product: string
  thumbnail: string
  verified: boolean
}

export interface Faq {
  id: string
  question: string
  answer: string
  category: 'orders' | 'products' | 'results' | 'delivery'
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: 'Weight Gain' | 'Weight Loss' | 'Training' | 'Nutrition'
  readTime: string
  date: string
  image: string
  sections: { heading: string; body: string; list?: string[] }[]
}

export interface Coupon {
  code: string
  label: string
  description: string
  type: 'percent' | 'flat'
  value: number
  maxDiscount?: number
  minOrder: number
}

export interface AppliedCoupon extends Coupon {
  discount: number
}

export interface CartItem {
  productId: string
  slug: string
  name: string
  brand: string
  image: string
  price: number
  mrp: number
  quantity: number
  flavor: string
  size: string
}

export interface CartTotals {
  subtotal: number
  mrpTotal: number
  couponDiscount: number
  shipping: number
  total: number
  totalSavings: number
  freeShippingRemaining: number
}

export interface Address {
  id: string
  label: string
  fullName: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
}

export type PaymentMethod = 'upi' | 'card' | 'cod'

export interface OrderItem {
  name: string
  flavor: string
  size: string
  quantity: number
  price: number
  image: string
}

export interface Order {
  id: string
  date: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  codFee: number
  discount: number
  total: number
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered'
  paymentMethod: PaymentMethod
  address: Address
  estimatedDelivery: string
}

export interface User {
  name: string
  email: string
  phone: string
  addresses: Address[]
}

export interface ToastMessage {
  id: number
  title: string
  description?: string
  type: 'success' | 'error' | 'info'
}

export interface ShopFilters {
  goal: Goal | 'all'
  category: CategorySlug | 'all'
  brands: string[]
  flavors: string[]
  minPrice: number
  maxPrice: number
  minRating: number
  inStockOnly: boolean
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'

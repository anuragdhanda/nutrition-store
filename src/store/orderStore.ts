import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order } from '@/types'

interface OrderState {
  orders: Order[]
  addOrder: (order: Order) => void
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
    }),
    { name: 'srn-orders', version: 1 },
  ),
)

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Address, User } from '@/types'

interface AuthState {
  user: User | null
  login: (input: { name: string; email: string; phone?: string }) => void
  logout: () => void
  updateProfile: (patch: Pick<User, 'name' | 'email' | 'phone'>) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  removeAddress: (id: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      login: ({ name, email, phone = '' }) => {
        const existing = get().user
        set({
          user: {
            name,
            email,
            phone,
            addresses: existing?.addresses ?? [],
          },
        })
      },
      logout: () => set({ user: null }),
      updateProfile: (patch) => {
        if (!get().user) return
        set({ user: { ...get().user!, ...patch } })
      },
      addAddress: (address) => {
        if (!get().user) return
        const id = `addr-${Date.now()}`
        set({ user: { ...get().user!, addresses: [...get().user!.addresses, { ...address, id }] } })
      },
      removeAddress: (id) => {
        if (!get().user) return
        set({ user: { ...get().user!, addresses: get().user!.addresses.filter((address) => address.id !== id) } })
      },
    }),
    { name: 'srn-auth', version: 1 },
  ),
)

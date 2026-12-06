import { create } from 'zustand'
import type { ToastMessage } from '@/types'

interface ToastState {
  toasts: ToastMessage[]
  addToast: (toast: Omit<ToastMessage, 'id'>) => void
  removeToast: (id: number) => void
}

let toastId = 0

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  addToast: (toast) => {
    const id = ++toastId
    set({ toasts: [...get().toasts, { ...toast, id }] })
    window.setTimeout(() => get().removeToast(id), 3400)
  },
  removeToast: (id) => set({ toasts: get().toasts.filter((toast) => toast.id !== id) }),
}))

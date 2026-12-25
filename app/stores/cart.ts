import { defineStore } from 'pinia'

export interface CartItem {
  id: string
  name: string
  slug: string
  price: number
  discountPrice?: number
  image: string
  color?: string
  quantity: number
}

const CART_STORAGE_KEY = 'fresh_scarfs_cart_items'

const loadInitialItems = (): CartItem[] => {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // ignore
  }
  return []
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadInitialItems(),
    open: false
  }),
  getters: {
    count: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    total: (state) => state.items.reduce((sum, item) => sum + (item.discountPrice ?? item.price) * item.quantity, 0)
  },
  actions: {
    persist() {
      if (typeof window === 'undefined') return
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items))
      } catch {
        // ignore
      }
    },
    add(item: Omit<CartItem, 'quantity'>) {
      try {
        const existing = this.items.find((entry) => entry.id === item.id)
        if (existing) {
          existing.quantity += 1
        } else {
          this.items.push({ ...item, quantity: 1 })
        }
        this.open = true
        this.persist()
      } catch (err) {
        console.error('Cart add error:', err)
      }
    },
    change(id: string, amount: number) {
      try {
        const item = this.items.find((entry) => entry.id === id)
        if (item) {
          item.quantity = Math.max(1, item.quantity + amount)
          this.persist()
        }
      } catch {
        // ignore
      }
    },
    remove(id: string) {
      try {
        this.items = this.items.filter((item) => item.id !== id)
        this.persist()
      } catch {
        // ignore
      }
    },
    clear() {
      try {
        this.items = []
        this.persist()
      } catch {
        // ignore
      }
    }
  }
})


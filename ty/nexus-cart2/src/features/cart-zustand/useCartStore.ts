import { create } from "zustand"
import { CartItem, Product } from "../shared/lib/types"

interface CartStore {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addItem: (product) => {
    const existing = get().items.find(item => item.product.id === product.id)
    if (existing) {
      set(state => ({
        items: state.items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }))
    } else {
      set(state => ({ items: [...state.items, { product, quantity: 1 }] }))
    }
  },
  
  removeItem: (productId) => {
    set(state => ({
      items: state.items.filter(item => item.product.id !== productId)
    }))
  },
  
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId)
      return
    }
    set(state => ({
      items: state.items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    }))
  },
  
  clearCart: () => set({ items: [] }),
  
  getTotal: () =>
    get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  
  getItemCount: () =>
    get().items.reduce((count, item) => count + item.quantity, 0)
}))
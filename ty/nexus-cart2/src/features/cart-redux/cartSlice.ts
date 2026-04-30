import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { CartItem, Product, MOCK_PRODUCTS } from "../shared/lib/types"

interface CartState {
  items: CartItem[]
  products: Product[]
  isLoading: boolean
}

const initialState: CartState = {
  items: [],
  products: MOCK_PRODUCTS,
  isLoading: false
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        item => item.product.id === action.payload.id
      )
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ product: action.payload, quantity: 1 })
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        item => item.product.id !== action.payload
      )
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) => {
      const item = state.items.find(
        item => item.product.id === action.payload.productId
      )
      if (item) {
        item.quantity = Math.max(0, action.payload.quantity)
        if (item.quantity === 0) {
          state.items = state.items.filter(
            i => i.product.id !== action.payload.productId
          )
        }
      }
    },
    clearCart: state => {
      state.items = []
    }
  }
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  )
export const selectCartItemCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0)
export const selectProducts = (state: { cart: CartState }) => state.cart.products

export default cartSlice.reducer
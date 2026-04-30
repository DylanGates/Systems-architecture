export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Quantum Headphones Pro",
    description: "Active noise cancellation with 40-hour battery life",
    price: 299.99,
    image: "🎧",
    category: "Audio"
  },
  {
    id: "prod-2",
    name: "Neural Keyboard X1",
    description: "Mechanical switches with adaptive haptic feedback",
    price: 189.99,
    image: "⌨️",
    category: "Peripherals"
  },
  {
    id: "prod-3",
    name: "Holographic Display",
    description: "27-inch 4K with spatial projection",
    price: 899.99,
    image: "🖥️",
    category: "Displays"
  },
  {
    id: "prod-4",
    name: "SmartDesk Elite",
    description: "Height-adjustable with built-in wireless charging",
    price: 649.99,
    image: "🪑",
    category: "Furniture"
  },
  {
    id: "prod-5",
    name: "Cloud Mouse Ultra",
    description: "Ergonomic design with 6-axis gyroscope",
    price: 79.99,
    image: "🖱️",
    category: "Peripherals"
  },
  {
    id: "prod-6",
    name: "Studio Webcam 8K",
    description: "AI-powered auto-framing and background blur",
    price: 249.99,
    image: "📷",
    category: "Video"
  }
]
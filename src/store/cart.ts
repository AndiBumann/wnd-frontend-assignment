import { defineStore } from 'pinia'

// Types
interface Product {
  id: number
  title: string
  price: number
  [key: string]: unknown
}

interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  items: CartItem[]
}

const STORAGE_KEY = 'cart'

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    items: []
  }),

  getters: {
    /** Calculate total price of all cart items */
    totalPrice: (state): number => {
      const total = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      )
      return Math.round(total * 100) / 100
    }
  },

  actions: {
    /** Add product to cart or increment quantity if already exists */
    addToCart(product: Product): void {
      const existingItem = this.items.find(
        item => item.product.id === product.id
      )

      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({ product, quantity: 1 })
      }

      this.persistCart()
    },

    /** Update quantity of a specific product */
    updateQuantity(productId: number, quantity: number): void {
      const item = this.items.find(item => item.product.id === productId)
      if (!item) return

      if (quantity <= 0) {
        this.removeFromCart(productId)
        return
      }

      item.quantity = quantity
      this.persistCart()
    },

    /** Remove product from cart */
    removeFromCart(productId: number): void {
      this.items = this.items.filter(item => item.product.id !== productId)
      this.persistCart()
    },

    /** Clear all items from cart */
    clearCart(): void {
      this.items = []
      localStorage.removeItem(STORAGE_KEY)
    },

    /** Load cart data from localStorage */
    loadCart(): void {
      const storedCart = localStorage.getItem(STORAGE_KEY)
      if (storedCart) {
        this.items = JSON.parse(storedCart)
      }
    },

    /** Persist cart data to localStorage */
    persistCart(): void {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    }
  }
})

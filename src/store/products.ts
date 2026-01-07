import { defineStore } from 'pinia'
import axios from 'axios'
import { useUsersStore } from './users'

// Types
interface Product {
  id: number
  title: string
  price: number
  rating: number
  category: string
  description: string
  sellerId?: number
  [key: string]: unknown
}

interface ProductsState {
  products: Product[]
  isLoading: boolean
}

type SellerMap = Record<number, number>

const API_URL = 'https://dummyjson.com/products'
const SELLER_MAP_KEY = 'sellerMap'

export const useProductsStore = defineStore('products', {
  state: (): ProductsState => ({
    products: [],
    isLoading: false
  }),

  actions: {
    /** Fetch products from API and assign random sellers */
    async fetchProducts(): Promise<void> {
      if (this.products.length > 0) return

      this.isLoading = true

      try {
        const usersStore = useUsersStore()

        // Ensure users are loaded for seller assignment
        if (usersStore.users.length === 0) {
          await usersStore.fetchUsers()
        }

        const response = await axios.get(API_URL)
        const products: Product[] = response.data.products

        // Load persisted seller assignments
        const storedSellerMap = localStorage.getItem(SELLER_MAP_KEY)
        const sellerMap: SellerMap = storedSellerMap
          ? JSON.parse(storedSellerMap)
          : {}

        // Assign sellers to products (only once per product)
        products.forEach((product) => {
          if (!sellerMap[product.id] && usersStore.users.length > 0) {
            const randomIndex = Math.floor(
              Math.random() * usersStore.users.length
            )
            const user = usersStore.users[randomIndex]
            if (user) {
              sellerMap[product.id] = user.id
            }
          }
        })

        // Persist seller assignments
        localStorage.setItem(SELLER_MAP_KEY, JSON.stringify(sellerMap))

        // Map products with seller IDs
        this.products = products.map((product) => ({
          ...product,
          sellerId: sellerMap[product.id]
        }))
      } finally {
        this.isLoading = false
      }
    }
  }
})

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { useCartStore } from '../store/cart'
import { computed } from 'vue'

const route = useRoute()
const cartStore = useCartStore()

const totalItems = computed(() =>
  cartStore.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  )
)

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="bg-wnd-dark sticky top-0 z-50">
    <div class="container-main">
      <nav class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink 
          to="/" 
          class="text-white font-semibold text-lg tracking-tight hover:text-white"
        >
          WND Shop
        </RouterLink>

        <!-- Navigation Links -->
        <ul class="flex items-center gap-8">
          <li>
            <RouterLink 
              to="/"
              class="text-sm font-medium transition-colors duration-200"
              :class="isActive('/') && route.path === '/' 
                ? 'text-white' 
                : 'text-gray-300 hover:text-white'"
            >
              Home
            </RouterLink>
          </li>
          <li>
            <RouterLink 
              to="/products"
              class="text-sm font-medium transition-colors duration-200"
              :class="isActive('/products') 
                ? 'text-white' 
                : 'text-gray-300 hover:text-white'"
            >
              Products
            </RouterLink>
          </li>
          <li>
            <RouterLink 
              to="/cart" 
              class="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
              :class="isActive('/cart') 
                ? 'text-white' 
                : 'text-gray-300 hover:text-white'"
            >
              <svg 
                class="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>Cart</span>
              <span
                v-if="totalItems > 0"
                class="bg-wnd-primary text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center"
              >
                {{ totalItems }}
              </span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

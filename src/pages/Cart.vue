<script setup lang="ts">
import { onMounted } from 'vue'
import { useCartStore } from '../store/cart'

const cartStore = useCartStore()

// Load cart on mount
onMounted(() => {
  cartStore.loadCart()
})
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <h1 class="page-title">Shopping Cart</h1>

    <!-- Empty Cart -->
    <div 
      v-if="cartStore.items.length === 0" 
      class="text-center py-16"
    >
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-wnd-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      </div>
      <h2 class="text-lg font-semibold text-wnd-text mb-2">Your cart is empty</h2>
      <p class="text-wnd-muted mb-6">Start shopping to add items to your cart.</p>
      <router-link 
        to="/products" 
        class="inline-block btn-primary"
      >
        Browse Products
      </router-link>
    </div>

    <!-- Cart with Items -->
    <div v-else>
      <!-- Cart Items -->
      <div class="space-y-4 mb-8">
        <div
          v-for="item in cartStore.items"
          :key="item.product.id"
          class="card-base flex gap-4"
        >
          <!-- Product Image -->
          <div class="w-20 h-20 bg-gray-100 rounded-md flex-shrink-0 overflow-hidden">
            <img 
              v-if="item.product.thumbnail" 
              :src="String(item.product.thumbnail)" 
              :alt="String(item.product.title)"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Product Info -->
          <div class="flex-1 min-w-0">
            <router-link 
              :to="`/products/${item.product.id}`"
              class="font-semibold text-wnd-text hover:text-wnd-primary line-clamp-1"
            >
              {{ item.product.title }}
            </router-link>
            <p class="text-wnd-primary font-semibold mt-1">
              {{ item.product.price }} CHF
            </p>
          </div>

          <!-- Quantity Control -->
          <div class="flex items-center gap-2">
            <el-button
              size="small"
              @click="
                item.quantity === 1
                  ? cartStore.removeFromCart(item.product.id)
                  : cartStore.updateQuantity(item.product.id, item.quantity - 1)
              "
            >
              −
            </el-button>

            <span class="font-semibold text-wnd-text min-w-[32px] text-center">
              {{ item.quantity }}
            </span>

            <el-button
              size="small"
              @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)"
            >
              +
            </el-button>
          </div>

          <!-- Remove Button -->
          <el-button
            type="danger"
            size="small"
            plain
            @click="cartStore.removeFromCart(item.product.id)"
          >
            Remove
          </el-button>
        </div>
      </div>

      <!-- Cart Summary -->
      <div class="card-base bg-gray-50">
        <div class="flex items-center justify-between mb-4">
          <span class="text-wnd-muted">
            {{ cartStore.items.length }} {{ cartStore.items.length === 1 ? 'item' : 'items' }}
          </span>
          <div class="text-right">
            <p class="text-sm text-wnd-muted">Total</p>
            <p class="text-2xl font-bold text-wnd-text">
              {{ cartStore.totalPrice }} CHF
            </p>
          </div>
        </div>

        <el-button
          type="success"
          size="large"
          class="w-full"
          @click="cartStore.clearCart()"
        >
          Proceed to Checkout
        </el-button>
      </div>
    </div>
  </div>
</template>

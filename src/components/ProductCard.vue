<script setup lang="ts">
import { computed } from 'vue'
import { useUsersStore } from '../store/users'
import { useCartStore } from '../store/cart'

const props = defineProps<{
  product: any
}>()

const usersStore = useUsersStore()
const cartStore = useCartStore()

// Show seller
const seller = computed(() =>
  usersStore.users.find(
    (user: any) => user.id === props.product.sellerId
  )
)

// Check if product is in cart
const cartItem = computed(() =>
  cartStore.items.find(
    (item: any) => item.product.id === props.product.id
  )
)
</script>

<template>
  <router-link
    :to="`/products/${product.id}`"
    class="card-base card-hover flex flex-col group"
  >
    <!-- Product Image Placeholder -->
    <div class="bg-gray-100 rounded-md h-40 mb-4 flex items-center justify-center overflow-hidden">
      <img 
        v-if="product.thumbnail" 
        :src="String(product.thumbnail)" 
        :alt="String(product.title)"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span v-else class="text-wnd-muted text-sm">No image</span>
    </div>

    <!-- Product Info -->
    <div class="flex-1 flex flex-col">
      <h3 class="font-semibold text-wnd-text text-sm leading-tight mb-1 line-clamp-2">
        {{ product.title }}
      </h3>
      
      <p class="text-wnd-primary font-semibold text-lg mb-2">
        {{ product.price }} CHF
      </p>

      <p class="muted-text mb-3">
        Seller: {{ seller?.firstName }} {{ seller?.lastName }}
      </p>

      <!-- Rating -->
      <div v-if="product.rating" class="flex items-center gap-1 mb-3">
        <span class="text-yellow-500 text-sm">★</span>
        <span class="text-sm text-wnd-muted">{{ product.rating.toFixed(1) }}</span>
      </div>
    </div>

    <!-- ADD TO CART / QUANTITY CONTROL -->
    <div class="mt-auto pt-3 border-t border-wnd-border">
      <!-- Product NOT in cart -->
      <el-button
        v-if="!cartItem"
        type="primary"
        size="small"
        class="w-full"
        @click.prevent="cartStore.addToCart(product)"
      >
        Add to cart
      </el-button>

      <!-- Product IS in cart -->
      <div
        v-else
        class="flex items-center justify-center gap-3"
        @click.prevent
      >
        <el-button
          size="small"
          @click="
            cartItem.quantity === 1
              ? cartStore.removeFromCart(product.id)
              : cartStore.updateQuantity(product.id, cartItem.quantity - 1)
          "
        >
          −
        </el-button>

        <span class="font-semibold text-wnd-text min-w-[24px] text-center">
          {{ cartItem.quantity }}
        </span>

        <el-button
          size="small"
          @click="cartStore.updateQuantity(product.id, cartItem.quantity + 1)"
        >
          +
        </el-button>
      </div>
    </div>
  </router-link>
</template>

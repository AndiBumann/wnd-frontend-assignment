<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../store/products'
import { useUsersStore } from '../store/users'
import { useCartStore } from '../store/cart'

const route = useRoute()
const productsStore = useProductsStore()
const usersStore = useUsersStore()
const cartStore = useCartStore()

const isLoading = ref(false)

onMounted(async () => {
  if (productsStore.products.length === 0) {
    isLoading.value = true
    await productsStore.fetchProducts()
    isLoading.value = false
  }
})

const product = computed(() =>
  productsStore.products.find(
    p => p.id === Number(route.params.id)
  )
)

const seller = computed(() =>
  usersStore.users.find(
    (user: any) => user.id === product.value?.sellerId
  )
)

const cartItem = computed(() =>
  cartStore.items.find(
    (item: any) => item.product.id === product.value?.id
  )
)
</script>

<template>
  <!-- Loading State -->
  <div 
    v-if="isLoading" 
    class="flex items-center justify-center py-16"
  >
    <div class="text-wnd-muted">Loading product...</div>
  </div>

  <!-- Product Found -->
  <div v-else-if="product" class="max-w-4xl">
    <!-- Breadcrumb -->
    <nav class="mb-6">
      <ol class="flex items-center gap-2 text-sm">
        <li>
          <router-link to="/products" class="text-wnd-muted hover:text-wnd-primary">
            Products
          </router-link>
        </li>
        <li class="text-wnd-muted">/</li>
        <li class="text-wnd-text">{{ product.title }}</li>
      </ol>
    </nav>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Product Image -->
      <div class="bg-gray-100 rounded-lg aspect-square flex items-center justify-center overflow-hidden">
        <img 
          v-if="product.thumbnail" 
          :src="String(product.thumbnail)" 
          :alt="String(product.title)"
          class="w-full h-full object-cover"
        />
        <span v-else class="text-wnd-muted">No image available</span>
      </div>

      <!-- Product Details -->
      <div class="flex flex-col">
        <h1 class="text-2xl font-bold text-wnd-text mb-2">
          {{ product.title }}
        </h1>

        <!-- Category & Rating -->
        <div class="flex items-center gap-4 mb-4">
          <span 
            v-if="product.category" 
            class="text-sm text-wnd-muted bg-gray-100 px-2 py-1 rounded"
          >
            {{ product.category }}
          </span>
          <div v-if="product.rating" class="flex items-center gap-1">
            <span class="text-yellow-500">★</span>
            <span class="text-sm text-wnd-muted">{{ product.rating.toFixed(1) }}</span>
          </div>
        </div>

        <!-- Price -->
        <p class="text-3xl font-bold text-wnd-primary mb-4">
          {{ product.price }} CHF
        </p>

        <!-- Description -->
        <p class="text-wnd-text leading-relaxed mb-6">
          {{ product.description }}
        </p>

        <!-- Seller Info -->
        <div class="card-base mb-6">
          <p class="text-sm text-wnd-muted mb-1">Sold by</p>
          <p class="font-medium text-wnd-text">
            {{ seller?.firstName }} {{ seller?.lastName }}
          </p>
        </div>

        <!-- Add to Cart -->
        <div class="mt-auto">
          <!-- Not in cart -->
          <el-button
            v-if="!cartItem"
            type="primary"
            size="large"
            class="w-full"
            @click="cartStore.addToCart(product)"
          >
            Add to Cart
          </el-button>

          <!-- In cart -->
          <div 
            v-else 
            class="flex items-center justify-center gap-4 p-4 bg-gray-50 rounded-lg"
          >
            <el-button
              size="default"
              @click="
                cartItem.quantity === 1
                  ? cartStore.removeFromCart(product.id)
                  : cartStore.updateQuantity(product.id, cartItem.quantity - 1)
              "
            >
              −
            </el-button>

            <span class="font-semibold text-lg text-wnd-text min-w-[32px] text-center">
              {{ cartItem.quantity }}
            </span>

            <el-button
              size="default"
              @click="cartStore.updateQuantity(product.id, cartItem.quantity + 1)"
            >
              +
            </el-button>

            <span class="text-wnd-muted ml-2">in cart</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Product Not Found -->
  <div v-else class="text-center py-16">
    <h2 class="text-xl font-semibold text-wnd-text mb-2">Product not found</h2>
    <p class="text-wnd-muted mb-4">The product you're looking for doesn't exist.</p>
    <router-link 
      to="/products" 
      class="text-wnd-primary hover:text-wnd-primary-hover font-medium"
    >
      ← Back to Products
    </router-link>
  </div>
</template>

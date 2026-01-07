<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useProductsStore } from '../store/products'
import ProductCard from '../components/ProductCard.vue'

const productsStore = useProductsStore()

onMounted(() => {
  if (productsStore.products.length === 0) {
    productsStore.fetchProducts()
  }
})

// Top 6 products sorted by highest rating
const bestsellers = computed(() =>
  [...productsStore.products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)
)
</script>

<template>
  <div>
    <!-- Hero Section -->
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-wnd-text mb-3">
        Welcome to WND Shop
      </h1>
      <p class="text-wnd-muted max-w-xl mx-auto">
        Discover our curated selection of quality products at great prices.
      </p>
    </div>

    <!-- Bestsellers Section -->
    <section>
      <div class="flex items-center justify-between mb-6">
        <h2 class="section-title mb-0">Bestsellers</h2>
        <router-link 
          to="/products" 
          class="text-sm font-medium text-wnd-primary hover:text-wnd-primary-hover transition-colors"
        >
          View all →
        </router-link>
      </div>

      <!-- Loading State -->
      <div 
        v-if="productsStore.isLoading" 
        class="flex items-center justify-center py-16"
      >
        <div class="text-wnd-muted">Loading products...</div>
      </div>

      <!-- Products Grid -->
      <div 
        v-else 
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <ProductCard
          v-for="product in bestsellers"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </div>
</template>

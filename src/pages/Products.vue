<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useProductsStore } from '../store/products'
import ProductCard from '../components/ProductCard.vue'

const productsStore = useProductsStore()
const sortOrder = ref<'asc' | 'desc'>('asc')
const minRating = ref(0)
const selectedCategory = ref<string>('all')
const minPrice = ref(0)
const maxPrice = ref(10000)

// Fetch products on mount
onMounted(() => {
  if (productsStore.products.length === 0) {
    productsStore.fetchProducts()
  }
})

// Get all categories
const categories = computed(() => {
  const allCategories = productsStore.products.map(p => p.category)
  return ['all', ...new Set(allCategories)]
})

// Filter, sort and filter by category products
const filteredAndSortedProducts = computed(() => {
  return [...productsStore.products]
    .filter(product =>
      selectedCategory.value === 'all'
        ? true
        : product.category === selectedCategory.value
    )
    .filter(product =>
      product.price >= minPrice.value &&
      product.price <= maxPrice.value
    )
    .filter(product => product.rating >= minRating.value)
    .sort((a, b) =>
      sortOrder.value === 'asc'
        ? a.price - b.price
        : b.price - a.price
    )
})
</script>

<template>
  <div>
    <h1 class="page-title">Products</h1>

    <!-- Filters Section -->
    <div class="card-base mb-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Sort Order -->
        <div>
          <label class="label-text block mb-1.5">Sort by Price</label>
          <select
            v-model="sortOrder"
            class="input-field"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>

        <!-- Price Range -->
        <div>
          <label class="label-text block mb-1.5">Price Range</label>
          <div class="flex gap-2">
            <input
              type="number"
              v-model.number="minPrice"
              placeholder="Min"
              class="input-field"
            />
            <input
              type="number"
              v-model.number="maxPrice"
              placeholder="Max"
              class="input-field"
            />
          </div>
        </div>

        <!-- Category -->
        <div>
          <label class="label-text block mb-1.5">Category</label>
          <select 
            v-model="selectedCategory" 
            class="input-field"
          >
            <option
              v-for="category in categories"
              :key="category"
              :value="category"
            >
              {{ category === 'all' ? 'All Categories' : category }}
            </option>
          </select>
        </div>

        <!-- Rating -->
        <div>
          <label class="label-text block mb-1.5">Minimum Rating</label>
          <select
            v-model="minRating"
            class="input-field"
          >
            <option :value="0">All Ratings</option>
            <option :value="3">3+ Stars</option>
            <option :value="4">4+ Stars</option>
            <option :value="4.5">4.5+ Stars</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Results Count -->
    <p class="muted-text mb-4">
      {{ filteredAndSortedProducts.length }} products found
    </p>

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
        v-for="product in filteredAndSortedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Empty State -->
    <div 
      v-if="!productsStore.isLoading && filteredAndSortedProducts.length === 0"
      class="text-center py-16"
    >
      <p class="text-wnd-muted">No products match your filters.</p>
    </div>
  </div>
</template>

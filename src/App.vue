<script setup lang="ts">
import Header from './components/Header.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-wnd-background">
    <Header />
    <main class="flex-1 container-main py-8">
      <RouterView />
    </main>
  </div>
</template>

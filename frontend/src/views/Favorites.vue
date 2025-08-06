<template>
  <section class="pt-20 text-white">
    <div v-if="favorites.length === 0" class="text-center">
      <div class="mx-auto max-w-md">
        <svg class="w-48 h-48 mx-auto mb-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
        <h2 class="text-2xl text-gray-400 mb-2">Your favorites list is empty</h2>
        <p class="text-gray-500">Start adding products to see them here</p>
      </div>
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mx-4 mt-3">
      <div
        v-for="product in favorites"
        :key="product.id"
        class="relative"
      >
        <ProductCard :product="product" />
        <Heart :product="product" class=" top-2 right-3 absolute bg-white" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useFavorites } from '@/composable/useFavorites'
import ProductCard from '@/components/ProductCard.vue'
import Heart from '@/components/Heart.vue'

const { favorites } = useFavorites()
</script>
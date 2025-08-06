<template>
  <button
    @click.stop="toggleFavorite(product)"
    :aria-label="isFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'"
    class=" text-white  z-10 border   rounded-full px-1 py-1"
  >
    <svg 
      xmlns="http://www.w3.org/2000/svg"
      :fill="isFavorite(product.id) ? '#1d4ed8' : 'none'"
      viewBox="0 0 24 24"
      :stroke="isFavorite(product.id) ? 'none' : '#1d4ed8'"
      class="w-7 h-7"
      
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
          2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09
          C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
          c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      />
    </svg>
  </button>
</template>

<script setup>
import { useFavorites } from '../composable/useFavorites';
defineProps({
  product: { type: Object, required: true }
});

const { toggleFavorite, isFavorite } = useFavorites();
</script>

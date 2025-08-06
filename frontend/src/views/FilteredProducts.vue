<template>
    <div class=" mx-auto px-4 py-6">
      
      <div v-if="loading" class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
      ></div>
    </div>
      <div v-else-if="products.length === 0" class="text-gray-500 text-center text-2xl">
        No products found for this price range.
      </div>
  
        <ProductGrid  :products="products" class=" mx-5" />
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, watch } from "vue";
  import { useRoute } from "vue-router";
  import axios from "axios";
  import ProductGrid from "@/components/ProductGrid.vue";
  const route = useRoute();
  const products = ref([]);
  const loading = ref(false);
  
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  
  const fetchFilteredProducts = async () => {
    loading.value = true;
    try {
      const { minPrice, maxPrice } = route.query;
  
      const res = await axios.get(`${backendUrl}/products`, {
        params: {
          minPrice,
          maxPrice,
        },
      });
  
      products.value = res.data;
    } catch (err) {
      console.error("Error fetching filtered products:", err);
    } finally {
      loading.value = false;
    }
  };
  
  onMounted(fetchFilteredProducts);
  watch(() => route.query, fetchFilteredProducts);
  </script>
  
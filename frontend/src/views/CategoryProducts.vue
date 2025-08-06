<template>
  <div>
    <div v-if="loading" class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
      ></div>
    </div>
    <div v-else>
      <div v-if="products.length === 0">No products found.</div>
      <div v-else class=" mt-3 mx-5">
        <ProductGrid :products='products'/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import axios from 'axios';
import { useRoute } from 'vue-router';
import ProductGrid from "../components/ProductGrid.vue";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const route = useRoute();
const categoryId = ref(route.params.categoryId);
const products = ref([]);
const loading = ref(false);

const fetchProductsByCategory = async () => {
  loading.value = true;
  try {
    const res = await axios.get(`${backendUrl}/products`, {
      params: { category: categoryId.value }
    });
    products.value = res.data;
    console.log(products.value);
  } catch (err) {
    console.error('Failed to fetch products:', err);
  } finally {
    loading.value = false;
  }
};

watch(() => route.params.categoryId, (newId) => {
  categoryId.value = newId;
  fetchProductsByCategory();
});


fetchProductsByCategory();
</script>

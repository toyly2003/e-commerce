<template>
    <div class=" px-4 pt-20">
      <div v-if="loading" class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
      ></div>
    </div>
      <div v-else-if="error" class="text-center text-red-500">{{ error }}</div>
      <div v-else-if="products.length === 0" class="text-center text-gray-600">
        No products found.
      </div>
      <div  v-else>
      <ProductGrid  :products="products" class="mt-2 mx-5" />
    </div>
    </div>
  </template>
  
  <script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import ProductGrid from '../components/ProductGrid.vue'

const route = useRoute()
const backendUrl = import.meta.env.VITE_BACKEND_URL

const searchQuery = ref('')
const products = ref([])
const loading = ref(false)
const error = ref(null)

async function fetchProducts(query) {
  if (!query || !query.trim()) {
    products.value = []
    return
  }

  loading.value = true
  error.value = null

  try {
    const res = await axios.get(`${backendUrl}/products`, {
      params: { name: query.trim() }
    })
    products.value = res.data
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to fetch products.'
  } finally {
    loading.value = false
  }
}

watch(
  () => route.query.search,
  (newSearch) => {
    searchQuery.value = newSearch || ''
    fetchProducts(searchQuery.value)
  },
  { immediate: true }
)
</script>

  
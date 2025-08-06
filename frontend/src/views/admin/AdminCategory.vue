<template>
    <div>
      <h2 class="text-xl font-bold mx-4 my-3 ">Manage Categories</h2>
      <form @submit.prevent="createCategory" class="flex gap-2 mx-4 my-3">
        <input v-model="name" placeholder="New category" class="border px-2 py-1 rounded-lg" />
        <button class="bg-blue text-white px-4 py-1 rounded">Add</button>
      </form>
  
      <ul>
        <li v-for="category in categories" :key="category.id" class="mx-4 my-3">
          {{ category.name }}
          <button @click="deleteCategory(category.id)" class="text-red ml-2">Delete</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const categories = ref([])
  const name = ref('')
  
  const token = localStorage.getItem('token')
  
  const fetchCategories = async () => {
    const res = await axios.get(`${backendUrl}/categories`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    categories.value = res.data;
  };
  
  const createCategory = async () => {
    await axios.post(`${backendUrl}/categories`, { name: name.value }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    name.value = '';
    fetchCategories();
  };
  
  const deleteCategory = async (id) => {
    await axios.delete(`${backendUrl}/categories/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchCategories();
  };
  
  onMounted(() => fetchCategories());
  </script>
  
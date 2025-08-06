<template>
    <div>
      <h2 class="text-xl font-bold mb-4">Manage Users</h2>
      <ul>
        <li v-for="user in users" :key="user.id" class="mb-2">
          {{ user.username }} - {{ user.email }} ({{ user.role }})
          <button @click="deleteUser(user.id)" class="text-red-600 ml-2">Delete</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const token = localStorage.getItem('token')
  const users = ref([])
  
  const fetchUsers = async () => {
    const res = await axios.get(`${backendUrl}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    users.value = res.data
  }
  
  const deleteUser = async (id) => {
    await axios.delete(`${backendUrl}/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchUsers()
  }
  
  onMounted(() => fetchUsers())
  </script>
  
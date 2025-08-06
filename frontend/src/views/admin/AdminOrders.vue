<template>
    <div>
      <h2 class="text-xl font-bold mb-4">Manage Orders</h2>
      <ul>
        <li v-for="order in orders" :key="order.id" class="mb-4 border-b pb-2">
          <p><strong>ID:</strong> {{ order.id }}</p>
          <p><strong>Status:</strong> {{ order.status }}</p>
          <select v-model="order.status" @change="updateStatus(order.id, order.status)">
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="completed">Completed</option>
          </select>
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const token = localStorage.getItem('token')
  const orders = ref([])
  
  const fetchOrders = async () => {
    const res = await axios.get(`${backendUrl}/orders`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    orders.value = res.data
  }
  
  const updateStatus = async (id, status) => {
    await axios.put(`${backendUrl}/orders/${id}/status`, { status }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchOrders()
  }
  
  onMounted(() => fetchOrders())
  </script>
  
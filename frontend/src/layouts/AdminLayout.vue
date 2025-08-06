<template>
    <div class="flex min-h-screen">
      <aside class="w-64 bg-gray-800 text-white p-4">
        <h2 class="text-3xl font-bold mb-4">Admin Panel</h2>
        <nav class="space-y-3 text-xl">
          <router-link to="/admin/category" class="block hover:underline ">Categories</router-link>
          <router-link to="/admin/products" class="block hover:underline">Products</router-link>
          <router-link to="/admin/orders" class="block hover:underline">Orders</router-link>
          <router-link to="/admin/users" class="block hover:underline">Users</router-link>
        </nav>
      </aside>
  
      <main class="flex-1 bg-gray-100 p-6">
        <router-view />
      </main>
    </div>
  </template>
  
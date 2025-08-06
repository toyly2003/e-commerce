<template>
  <div
    class="fixed inset-0 z-50 bg-blur-md bg-opacity-40 flex justify-center items-center h-screen backdrop-blur-md"
  >
    <div class="bg-white p-6 rounded-lg shadow-lg relative">
      <button
        class="absolute top-2 right-3 text-gray-500 w-5 h-5.5 rounded-full object-cover bg-red"
        @click="$emit('close')"
      >
        ✕
      </button>
      <Register @success="$emit('success')" />
    </div>
  </div>
</template>

<script setup>
import Register from './Register.vue'
defineEmits(['close', 'success'])
</script>

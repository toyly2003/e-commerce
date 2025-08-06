<template>
  <div class=" flex flex-col ">
    <NavBar />

    <div class="flex-1 min-h-screen">
      <router-view />
    </div>

    <Footer />
  </div>
</template>

<script setup>
import NavBar from '../components/NavBar.vue'
import Footer from '../components/Footer.vue'
</script>

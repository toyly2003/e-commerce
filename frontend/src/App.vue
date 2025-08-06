<template>
<div id="app">
    <component :is="$route.meta.layout || 'div'">
      <router-view /> 
    </component>
  </div>
</template>

<script setup>
</script>
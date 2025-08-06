<template>
  <div
    class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
  >
    <div v-for="product in products" :key="product.id" class="relative group">
      <ProductCard :product="product" :isAdmin="isAdmin" @delete="onDelete" />
      <Heart
        v-if="!isAdmin"
        :product="product"
        class="absolute top-2 right-3 z-20 p-1 bg-white rounded-full "
      />
    </div>
  </div>
</template>

<script setup>
import ProductCard from "./ProductCard.vue";
import Heart from "./Heart.vue";

const props = defineProps({
  products: Array,
  isAdmin: Boolean,
});

const emit = defineEmits(["delete"]);

const onDelete = (productId) => {
  emit("delete", productId);
};
</script>

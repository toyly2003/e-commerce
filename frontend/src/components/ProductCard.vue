<template>
  <div
    class="border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer bg-white relative hover:scale-105"
  >
    <div class="absolute top-2 left-2 flex gap-2 z-10">
      <span
        v-if="product.is_bestseller"
        class="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-xs px-2 py-1 rounded-full shadow-md flex items-center"
      >
        <span class="mr-1">🔥</span> Bestseller
      </span>
      <span
        v-if="product.stock < 10"
        class="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-2 py-1 rounded-full shadow-md flex items-center"
      >
        <span class="mr-1">⚠️</span> Low Stock
      </span>
    </div>

    <div class="relative overflow-hidden rounded-t-xl">
      <img
        :src="backendUrl + product.main_image"
        alt="Product"
        class="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
        @click="goToDetails"
      />
    </div>

    <div class="mt-4 px-3">
      <h2 class="text-lg font-bold text-gray-900 truncate">
        {{ product.name }}
      </h2>
      <p class="text-sm text-gray-600 mt-1 line-clamp-2 ">
        {{ product.description }}
      </p>
      
      <div class="mt-3 flex items-center justify-between">
        <p class="font-bold text-blue-700 truncate">{{ product.price }} TMT</p>
        <div class="flex items-center">
          <div class="flex mr-1">
            <span v-for="i in 5" :key="i">
              <svg
                :class="i <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'"
                class="w-4 h-4 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </span>
          </div>
          <span class="text-xs text-gray-500">({{ product.rating }})</span>
        </div>
      </div>
    </div>

    <div class="mt-4 px-2">
      <template v-if="isAdmin">
        <button
          @click.stop.prevent="handleDelete"
          class="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg shadow-sm transition-all duration-200"
        >
          Delete
        </button>
      </template>

      <template v-else>
        <div class="w-full h-10 relative mb-2">
          <template v-if="addedToCart">
            <div
              class="flex items-center justify-center bg-gradient-to-r from-blue-800 to-blue-900 rounded-lg px-2 h-full transition-all duration-200 shadow-sm"
            >
              <button
                @click.stop.prevent="decrease"
                class="text-white px-3 py-1 absolute left-2 w-8 h-8 hover:text-blue-200 transition-colors"
              >
                <Arrowleft />
              </button>
              <span class="text-white text-lg font-medium">{{ quantity }}</span>
              <button
                @click.stop.prevent="increase"
                class="text-white px-3 py-1 absolute right-2 w-8 h-8 hover:text-blue-200 transition-colors"
              >
                <Arrowright />
              </button>
            </div>
          </template>

          <template v-else>
            <button
              @click.stop.prevent="addToCart"
              class="w-full h-full bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-800 hover:to-blue-900 text-white rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center"
            >
              Add to Cart
            </button>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useProductCard } from "@/composable/useProductCard.js";
import { ref } from "vue";
import Arrowright from "./icons/Arrowright.vue";
import Arrowleft from "./icons/Arrowleft.vue";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const router = useRouter();

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

const productRef = ref(props.product);
const emit = defineEmits(["delete"]);

const { quantity, addedToCart, addToCart, increase, decrease } =
  useProductCard(productRef);

const goToDetails = () => {
  router.push({ name: "product-details", params: { id: props.product.id } });
};

const handleDelete = () => {
  if (confirm(`Are you sure you want to delete "${props.product.name}"?`)) {
    emit("delete", props.product.id);
  }
};
</script>
<template>
  <div class="p-4 sm:p-6 max-w-3xl mx-auto">
    <div
      class="relative flex flex-col sm:flex-row justify-between items-start sm:items-center"
    >
      <div class="my-4 flex gap-3 items-center">
        <Shopping class="w-10 h-10 sm:w-11 sm:h-11 opacity-60" />
        <h1 class="text-xl sm:text-2xl font-bold mt-1 sm:mt-2">
          Shopping Cart
        </h1>
      </div>

      <div
        v-if="cartStore.cart.length > 0"
        class="absolute top-0 right-0 mt-2 mr-2 sm:static sm:mt-0 sm:mr-0 bg-red-500 hover:bg-red-600 rounded flex items-center"
      >
        <button @click="showClearConfirm = true" class="text-white p-2">
          <Trash class="w-7 h-7" />
        </button>
      </div>
    </div>

    <div
      v-if="cartStore.cart.length === 0"
      class="text-center py-12 sm:py-20 px-4"
    >
      <Shopping class="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 opacity-60" />
      <h2 class="text-xl sm:text-2xl font-semibold text-gray-600 mb-2">
        Your cart is empty
      </h2>
      <p class="text-gray-500 mb-4 max-w-xs mx-auto">
        Start shopping and fill it up with great products!
      </p>
      <div
        class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 inline-block rounded-lg transition"
      >
        <button @click="$router.push('/')">🛍️ Browse Products</button>
      </div>
    </div>

    <div v-else>
      <div
        v-for="item in cartStore.cart"
        :key="item.id"
        class="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 border-b py-4"
      >
        <img
          :src="backendUrl + item.image"
          alt="Product"
          class="w-32 sm:w-20 h-32 sm:h-20 object-cover rounded border"
        />
        <div
          class="flex-1 flex flex-col sm:justify-between sm:items-start w-full sm:w-auto"
        >
          <p
            class="font-semibold text-lg sm:text-base text-center sm:text-left"
          >
            {{ item.name }}
          </p>
          <p class="text-sm text-gray-600 text-center sm:text-left">
            Quantity: {{ item.count }} × {{ item.price }} TMT
          </p>

          <div
            class="flex justify-center sm:justify-start items-center gap-2 py-2"
          >
            <div
              class="w-8 h-8 rounded bg-blue-700 hover:bg-blue-800 flex justify-center items-center"
            >
              <button
                @click="cartStore.decreaseItem(item.id)"
                :disabled="item.count <= 1"
                class="text-white disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Decrease quantity"
              >
                <Arrowleft />
              </button>
            </div>
            <span class="text-black text-base font-semibold w-6 text-center">
              {{ item.count }}
            </span>
            <div
              class="w-8 h-8 rounded bg-blue-700 hover:bg-blue-800 flex justify-center items-center"
            >
              <button
                @click="cartStore.increaseItem(item.id)"
                class="text-white"
                aria-label="Increase quantity"
              >
                <Arrowright />
              </button>
            </div>
          </div>
        </div>

        <p class="font-bold text-blue-600 text-lg sm:text-base mt-2 sm:mt-0">
          {{ (item.price * item.count).toFixed(2) }} TMT
        </p>
        <div class="text-xl hover:text-red-500 mt-2 sm:mt-0">
          <button @click="removeItem(item.id)" aria-label="Remove item">
            ✕
          </button>
        </div>
      </div>

      <div
        class="flex flex-col sm:flex-row justify-end items-center mt-6 gap-4 sm:gap-6 px-2 sm:px-0"
      >
        <p class="text-xl font-bold">
          Total: {{ cartStore.totalPrice.toFixed(2) }} TMT
        </p>
        <div class="bg-blue-700 hover:bg-blue-800 rounded w-full sm:w-auto">
          <button
            @click="goToCheckout"
            class="text-white px-4 py-2 w-full sm:w-auto"
          >
            Fill Checkout Info
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="showClearConfirm"
      class="fixed inset-0 bg-opacity-30 flex items-center justify-center backdrop-blur-md p-4"
    >
      <div class="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
        <p class="text-lg font-semibold my-4 mx-4 text-center">
          Are you sure you want to clear all items?
        </p>
        <div class="flex justify-center gap-4">
          <div class="bg-red-600 rounded hover:bg-red-500 px-4 py-2">
            <button @click="showClearConfirm = false" class="text-white">
              No
            </button>
          </div>
          <div class="bg-green-600 rounded hover:bg-green-500 px-4 py-2">
            <button @click="clearCart" class="text-white">Yes</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import axios from "axios";
import { useCartStore } from "@/stores/cart";
import Trash from "../components/icons/Trash.vue";
import Arrowright from "@/components/icons/Arrowright.vue";
import Arrowleft from "@/components/icons/Arrowleft.vue";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";
import Shopping from "../components/icons/Shopping.vue";
const router = useRouter();
const toast = useToast();
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const cartStore = useCartStore();

const phone = ref("");
const address = ref("");
const note = ref("");

const showClearConfirm = ref(false);

function removeItem(id) {
  cartStore.removeItem(id);
}

function clearCart() {
  cartStore.clearCart();
  showClearConfirm.value = false;
}

function goToCheckout() {
  router.push("/checkout");
}
</script>

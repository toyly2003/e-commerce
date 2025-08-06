<template>
  <div class="flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8 py-10">
    <div
      class="bg-white rounded-2xl shadow-lg w-full max-w-xl border border-gray-200 px-6 py-8 sm:px-10"
    >
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-gray-800">Checkout Details</h2>
        <div class="flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-xl">
          <span class="text-sm font-medium text-gray-600">Total:</span>
          <span class="text-lg font-semibold text-blue-700">
            {{ cartStore.totalPrice.toFixed(2) }} TMT
          </span>
        </div>
      </div>

      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
        <input
          v-model="phone"
          type="tel"
          placeholder="+993 6xx xxxxx"
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          @keyup.enter="proceedToCheckout"
        />
      </div>

      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
        <div class="relative">
          <Adress
            class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none"
          />
          <input
            v-model="address"
            type="text"
            placeholder="mir, gowdan..."
            class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            @keyup.enter="proceedToCheckout"
          />
        </div>
      </div>

      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Note <span class="text-gray-400">(optional)</span></label
        >
        <textarea
          v-model="note"
          placeholder="sagat 2-lere getiriň..."
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition min-h-[80px]"
        />
      </div>

      <div>
        <button
          @click="proceedToCheckout"
          :disabled="isProcessing"
          class="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 px-4 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center"
          :class="{ 'opacity-70 cursor-not-allowed': isProcessing }"
        >
          <span v-if="!isProcessing">Complete Order</span>
          <svg
            v-else
            class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span v-if="isProcessing">Processing...</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useCartStore } from "@/stores/cart";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore";
import Adress from "@/components/icons/Adress.vue";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const cartStore = useCartStore();
const toast = useToast();
const router = useRouter();
const userStore = useUserStore();

const phone = ref("");
const address = ref("");
const note = ref("");
const isProcessing = ref(false);

async function proceedToCheckout() {
  if (isProcessing.value) return;

  if (!userStore.token) {
    toast.info("Please log in to complete your purchase");
    userStore.setLoginModal(true);
    return;
  }

  if (!phone.value || !address.value) {
    toast.warning("Please provide your phone number and delivery address", {
      timeout: 3000,
      closeOnClick: false,
      pauseOnFocusLoss: false,
    });
    return;
  }

  isProcessing.value = true;

  const order = {
    phone_number: phone.value,
    address: address.value,
    note: note.value,
    payment_type: "cash",
    items: cartStore.cart.map((item) => ({
      product_id: item.id,
      count: item.count,
    })),
  };

  try {
    await axios.post(`${backendUrl}/orders`, order, {
      headers: {
        Authorization: `Bearer ${userStore.token}`,
      },
    });

    cartStore.clearCart();
    toast.success("🎉 Order placed successfully!", {
      timeout: 3000,
      closeOnClick: false,
      pauseOnFocusLoss: false,
    });
    router.push("/getorder");
  } catch (err) {
    console.error(err);
    toast.error(
      "Failed to place order: " + (err.response?.data?.message || err.message),
      {
        timeout: 4000,
        closeOnClick: false,
        pauseOnFocusLoss: false,
      }
    );
  } finally {
    isProcessing.value = false;
  }
}
</script>

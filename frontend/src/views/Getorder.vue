<template>
  <div class="px-0 md:px-3 py-0 md:py-4 md:max-w-4xl max-w-md mx-auto ">
    <div class="mb-3 ml-0">
      <h1 class="text-2xl md:text-3xl font-bold flex items-center gap-2 mt-5 ">
        <Ordericon />
        My Orders
      </h1>
      <p class="text-gray-600">View your order history</p>
    </div>

    <div v-if="loading" class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
      ></div>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-12">
      <div class="mx-auto w-24 h-24 text-gray-300 mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>
      <p class="text-xl text-gray-500 mb-4">
        You haven't placed any orders yet
      </p>
      <button
        @click="$router.push('/')"
        class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Start Shopping
      </button>
    </div>

    <div v-else>
      <div
        v-for="order in orders"
        :key="order.id"
        class="border rounded-lg overflow-hidden hover:shadow-md transition-shadow my-3 h-[150px] cursor-pointer"
        @click="openProductModal(order.items)"
      >
        <div
          class="bg-gray-50 px-4 py-3 flex justify-between items-center border-b"
        >
          <div>
            <span class="font-medium">Order #{{ order.id }}</span>
            <span class="text-sm text-gray-500 ml-3">
              {{ formatDate(order.created_at) }}
            </span>
          </div>
          <div class="flex items-center gap-3">
            <span
              class="px-3 py-1 rounded-full text-sm font-medium"
              :class="statusClasses(order.status)"
            >
              {{ order.status || "Processing" }}
            </span>
            <span class="font-bold text-blue-600">
              {{ order.total_price }} TMT
            </span>
          </div>
        </div>

        <div class="p-4">
          <div class="flex justify-between">
            <div class="mx-3 my-3">
              <h3 class="text-sm font-medium text-gray-500 mb-1">Phone</h3>
              <p>{{ order.phone_number }}</p>
            </div>
            <div class="mx-3 my-3">
              <h3 class="text-sm font-medium text-gray-500 mb-1">Address</h3>
              <p>{{ order.address }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <teleport to="body">
      <div
        v-if="showModal"
        class="fixed inset-0 z-50 backdrop-blur-md bg-opacity-50 flex items-center justify-center"
      >
        <div
          class="bg-white w-full md:max-w-xl mx-auto max-w-sm max-h-[80vh] overflow-y-auto rounded-lg  border relative"
        >
          <button
            @click="showModal = false"
            class="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>

          <h2 class="text-xl font-bold mb-2 mx-2 my-2">Ordered Products</h2>

          <div
            v-for="item in selectedProducts"
            :key="item.id"
            class="flex items-center gap-2 border-b "
          >
            <img
              v-if="item.product_image"
              :src="backendUrl + item.product_image"
              class="w-14 h-14 rounded border ml-2 my-2"
            />
            <div class="flex-1">
              <p class="font-medium">
                {{ item.product_name || `Product ID: ${item.product_id}` }}
              </p>
              <p class="text-sm text-gray-500">
                {{ item.count }} × {{ item.product_price || 0 }} TMT
              </p>
            </div>
            <p class="font-medium mx-2">
              {{ (item.count * (item.product_price || 0)).toFixed(2) }} TMT
            </p>
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore";
import Ordericon from "@/components/icons/Ordericon.vue";
const userStore = useUserStore();
const showModal = ref(false);
const selectedProducts = ref([]);

const openProductModal = (items) => {
  selectedProducts.value = items;
  showModal.value = true;
};

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const toast = useToast();
const router = useRouter();

const loading = ref(true);
const orders = ref([]);

const formatDate = (dateString) => {
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const statusClasses = (status) => {
  const classes = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return classes[status] || "bg-gray-100 text-gray-800";
};

const fetchOrders = async () => {
  if (!userStore.user || !userStore.user.id) {
    loading.value = false;
    return;
  }
  try {
    loading.value = true;

    const token = userStore.token;
    if (!token) {
      toast.info("Please login to view your orders");
      userStore.setLoginModal(true);
      return;
    }

    const currentUser = userStore.user;
    if (!currentUser || !currentUser.id) {
      toast.error("Invalid user session");
      userStore.setLoginModal(true);
      return;
    }

    const response = await axios.get(`${backendUrl}/orders/${currentUser.id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    orders.value = response.data;
  } catch (error) {
    toast.error(
      "Failed to fetch orders: " +
        (error.response?.data?.message || error.message)
    );
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (userStore.user?.id) {
    fetchOrders();
  } else {
    loading.value = false;
  }
});

watch(
  () => userStore.user,
  (val) => {
    if (val?.id) {
      fetchOrders();
    }
  }
);
</script>

<style scoped>
.transition-shadow {
  transition: box-shadow 0.2s ease;
}
</style>

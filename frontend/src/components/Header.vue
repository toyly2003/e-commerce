<template>
  <div
    class="w-full px-4 py-3 md:px-1 md:py-1 flex justify-between bg-gradient-to-r from-blue-900 to-blue-800"
  >
    <router-link to="/" class="flex items-center">
      <h1 class="text-white md:text-3xl text-lg font-bold tracking-tight">
        Amatly<span class="text-blue-300">Sale</span>
      </h1>
    </router-link>
    <div class="hidden md:flex flex-1 max-w-2xl mx-6 py-1">
      <form @submit.prevent="searchProducts" class="relative w-full">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search for products..."
          class="w-full pl-4 pr-10 py-2 rounded border border-gray-300 bg-white focus:border-transparent transition-all duration-200"
          aria-label="Search products"
        />
        <button
          type="submit"
          class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors"
          aria-label="Search"
        >
          <IconSearch class="w-4 h-4" />
        </button>
      </form>
    </div>

    <div class="flex items-center gap-4">
      <div class="flex items-center gap-5 mr-2">
        <div class="flex flex-col items-center text-white">
          <router-link
            to="/shopping-cart"
            class="relative p-1 text-white hover:text-blue-200 transition-colors"
            aria-label="Shopping Cart"
          >
            <IconCart class="md:w-6 w-5 md:h-6 h-5" />
            <span
              v-if="cartCount > 0"
              class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce"
            >
              {{ cartCount }}
            </span>
          </router-link>
          <span class="hidden sm:inline">Shopcart</span>
        </div>

        <router-link
          v-if="isAuthenticated"
          to="/getorder"
          class="p-1 text-white hover:text-blue-200 transition-colors flex flex-col items-center"
          aria-label="My Orders"
        >
          <IconOrder class="w-6 h-6" />
          <span class="hidden sm:inline">Orders</span>
        </router-link>
      </div>

      <button
        @click="showMobileSearch = true"
        class="md:hidden p-1 text-white hover:text-blue-200"
        aria-label="Search"
      >
        <IconSearch class="w-5 h-5" />
      </button>

      <div class="relative">
        <template v-if="isAuthenticated">
          <button
            ref="userButtonRef"
            @click="showUserMenu = !showUserMenu"
            class="flex items-center gap-1 p-1 text-white hover:text-blue-200 transition-colors flex-col"
            aria-label="Account menu"
          >
            <Iconsign class="w-5 h-5" />
            <span class="hidden sm:inline">Account</span>
          </button>
          <div
            ref="userMenuRef"
            v-if="showUserMenu"
            class="absolute right-0 mt-2 w-38 sm:w-48 bg-white rounded-md shadow-lg py-1 z-50 text-sm"
          >
            <router-link
              @click="showUserMenu = false"
              to="/profil"
              class="block px-4 py-2 hover:bg-gray-100 border-b"
              >Profile</router-link
            >
            <button
              @click="handleLogout"
              class="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </template>
        <template v-else>
          <div class="flex items-center gap-2 text-sm md:text-lg">
            <button
              @click="showLogin = true"
              class="text-white hover:text-blue-200 transition-colors px-3 md:px-1 md:py-1"
            >
              Login
            </button>
            <button
              @click="showSignup = true"
              class="bg-white text-blue-800 hover:bg-gray-100 px-3 md:px-1 py-1 rounded-full transition-colors font-medium"
            >
              Sign Up
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>
  <div v-if="showMobileSearch" class="md:hidden bg-white p-4 shadow-md">
    <div class="relative flex items-center">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search for products..."
        class="flex-1 pl-4 mx-2 py-2 border border-gray-300 rounded focus:border-transparent"
        aria-label="Search products"
        @keyup.enter="searchProducts"
      />
      <button
        @click="searchProducts"
        class="absolute right-3 text-gray-500 hover:text-blue-600"
        aria-label="Search"
      ></button>
      <button
        @click="showMobileSearch = false"
        class="mx-2 text-gray-500 hover:text-gray-700"
        aria-label="Close search"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  </div>
  <RegisterModal
    v-if="showSignup"
    @close="showSignup = false"
    @success="onAuthSuccess"
  />
  <LoginModal
    v-if="showLogin"
    @close="showLogin = false"
    @success="onAuthSuccess"
  />
</template>
<script setup>
import IconSearch from "./icons/IconSearch.vue";
import IconCart from "./icons/IconCart.vue";
import IconOrder from "./icons/IconOrder.vue";
import Iconsign from "./icons/Iconsign.vue";
import LoginModal from "./LoginModal.vue";
import RegisterModal from "./RegisterModal.vue";
import { useRouter } from "vue-router";
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useUserStore } from "@/stores/useUserStore";

const router = useRouter();
const userStore = useUserStore();

const showSignup = ref(false);
const showLogin = computed({
  get: () => userStore.showLoginModal,
  set: (val) => userStore.setLoginModal(val),
});
const showUserMenu = ref(false);
const userMenuRef = ref(null);
const userButtonRef = ref(null);

const searchQuery = ref("");
const cartCount = ref(0);
const isAuthenticated = computed(() => !!userStore.token);
const showMobileSearch = ref(false);

function searchProducts() {
  const trimmed = searchQuery.value.trim();
  if (trimmed) {
    router.push({
      path: "/search",
      query: { search: trimmed },
    });
  }
}
function getCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cartCount.value = cart.reduce((total, item) => total + item.count, 0);
  } catch {
    cartCount.value = 0;
  }
}
function handleLogout() {
  userStore.logout();
  router.push("/");
}

function handleClickOutside(event) {
  if (
    showUserMenu.value &&
    userButtonRef.value &&
    userMenuRef.value &&
    !userButtonRef.value.contains(event.target) &&
    !userMenuRef.value.contains(event.target)
  ) {
    showUserMenu.value = false;
  }
}

function onAuthSuccess() {
  showLogin.value = false;
  showSignup.value = false;
}

function syncAuthWithStorage() {
  getCartCount();
}
let cartWatcher;
onMounted(() => {
  getCartCount();
  cartWatcher = setInterval(getCartCount, 1000);
  window.addEventListener("storage", syncAuthWithStorage);
  document.addEventListener("click", handleClickOutside);
});
onBeforeUnmount(() => {
  clearInterval(cartWatcher);
  window.removeEventListener("storage", syncAuthWithStorage);
  document.removeEventListener("click", handleClickOutside);
});
</script>

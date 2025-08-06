<template>
  <header
    :class="[
      'sticky top-0 z-50 transition-shadow duration-300 w-full ',
      isScrolled ? 'shadow-lg backdrop-blur-xl bg-opacity-80' : 'shadow-none',
    ]"
  >
    <Header />
    <nav class="bg-gradient-to-b from-blue/100 to-gray-100 w-full">
      <div class="container px-4 flex justify-between hide-scrollbar">
        <div class="flex gap-2 py-2">
          <router-link
            to="/"
            class="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            active-class="bg-blue-50 text-blue-600"
          >
            <IconHouse class="mr-1" />
            <span class="hidden sm:inline text-lg">Home</span>
          </router-link>
          <div>
            <button
              ref="toggleButtonRef"
              @click="toggleCategoryDropdown"
              class="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <IconCategory
                class="mr-1"
                :class="{ 'text-blue-600': showCategoryDropdown }"
              />
              <span
                class="hidden sm:inline text-lg"
                :class="{ 'text-blue-600': showCategoryDropdown }"
              >
                Categories
              </span>
            </button>
          </div>

          <router-link
            to="/favorites"
            class="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors relative"
            active-class="text-blue-600"
          >
            <IconFavorite class="mr-1" />
            <span class="hidden sm:inline text-lg">Favorites</span>
            <span
              v-if="favoriteCount > 0"
              class="absolute -top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce"
            >
              {{ favoriteCount }}
            </span>
          </router-link>

          <button
            ref="filterButtonRef"
            @click="openFilter"
            class="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Filter class="mr-1" />
            <span class="hidden sm:inline text-lg">Filters</span>
          </button>
        </div>
      </div>
    </nav>
  </header>
  <Category
    ref="categoryBarRef"
    :visible="showCategoryDropdown"
    :position="categoryPosition"
    @close="showCategoryDropdown = false"
  />

  <Filterdrop
    ref="filterDropRef"
    :visible="showFilter"
    :position="filterPosition"
    :initialFilters="filters"
    @close="showFilter = false"
    @apply="handleApplyFilters"
  />
</template>

<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount,
  computed,
  watch,
  nextTick,
} from "vue";
import { useRouter } from "vue-router";
import IconCategory from "./icons/IconCategory.vue";
import IconFavorite from "./icons/IconFavorite.vue";
import IconHouse from "./icons/IconHouse.vue";
import Filter from "./icons/Filter.vue";
import Category from "../views/Category.vue";
import { useUserStore } from "@/stores/useUserStore";
import Filterdrop from "./Filterdrop.vue";
import { useFavorites } from "@/composable/useFavorites";
import Header from "./Header.vue";

const router = useRouter();
const { favorites } = useFavorites();

const favoriteCount = computed(() => favorites.value.length);

const isScrolled = ref(false);
const filters = ref({ minPrice: "", maxPrice: "" });
const filterButtonRef = ref(null);
const filterDropRef = ref(null);
const filterPosition = ref({ top: 0, left: 0 });
const showFilter = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10;

  if (showCategoryDropdown.value) {
    updateCategoryPosition();
  }
};

const showCategoryDropdown = ref(false);
const toggleButtonRef = ref(null);
const categoryBarRef = ref(null);
const categoryPosition = ref({ top: 0, left: 0 });

function updateCategoryPosition() {
  const btn = toggleButtonRef.value;
  if (btn) {
    const rect = btn.getBoundingClientRect();
    categoryPosition.value = {
      top: rect.bottom,
      left: rect.left,
    };
  }
}

function toggleCategoryDropdown() {
  showCategoryDropdown.value = !showCategoryDropdown.value;
  if (showCategoryDropdown.value) {
    nextTick(() => {
      updateCategoryPosition();
    });
  }
}

function handleApplyFilters(newFilters) {
  showFilter.value = false;
  router.push({
    path: "/filtered",
    query: {
      minPrice: newFilters.minPrice,
      maxPrice: newFilters.maxPrice,
    },
  });
}

function handleCategorySelect(categoryId) {
  showCategoryDropdown.value = false;
  console.log("Selected category:", categoryId);
}

function getFavoriteCount() {
  favoriteCount.value = favorites.value?.length || 0;
}

function handleClickOutside(event) {
  const toggleBtn = toggleButtonRef.value;
  const categoryBar = categoryBarRef.value;
  const filterBtn = filterButtonRef.value;
  const filterDrop = filterDropRef.value;

  
  const clickedOutsideCategory =
    showCategoryDropdown.value &&
    toggleBtn &&
    categoryBar &&
    !toggleBtn.contains(event.target) &&
    !categoryBar.$el.contains(event.target);

  const clickedOutsideFilter =
    showFilter.value &&
    filterBtn &&
    filterDrop &&
    !filterBtn.contains(event.target) &&
    !filterDrop.$el.contains(event.target);

  if (clickedOutsideCategory) {
    showCategoryDropdown.value = false;
  }

  if (clickedOutsideFilter) {
    showFilter.value = false;
    }
  }


function openFilter() {
  const rect = filterButtonRef.value?.getBoundingClientRect();
  if (rect) {
    filterPosition.value = {
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    };
  }
  showFilter.value = true;
}

onMounted(() => {
  getFavoriteCount();
  const favWatcher = watch(favorites, getFavoriteCount, { deep: true });
  window.addEventListener("storage", getFavoriteCount);
  document.addEventListener("click", handleClickOutside);
  window.addEventListener("scroll", handleScroll);
});

onBeforeUnmount(() => {
  getFavoriteCount();
  const favWatcher = watch(favorites, getFavoriteCount, { deep: true });
  window.addEventListener("storage", getFavoriteCount);
  document.removeEventListener("click", handleClickOutside);
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style>
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>

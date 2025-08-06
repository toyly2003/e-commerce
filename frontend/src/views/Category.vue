<template>
  <transition name="fade-slide">
  <div
    v-if="visible"
    class="fixed z-[100] md:w-52 max-h-[calc(100vh-100px)] overflow-y-auto bg-white font-[Lexend] shadow-xl border rounded"
    :style="{ top: position.top + 'px', left: position.left + 'px' }"
  >
    <ul class="divide-y divide-gray-200">
      <li
        v-for="category in categories"
        :key="category.id"
        @click="selectCategory(category)"
        :class="[
          'px-4 py-3 cursor-pointer text-sm transition duration-200',
          activeCategoryId === category.id
            ? 'bg-blue-100 text-blue-800 font-semibold'
            : 'hover:bg-gray-100 text-gray-700',
        ]"
      >
        {{ category.name }}
      </li>
    </ul>
  </div>
</transition>

</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter, useRoute } from "vue-router";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const props = defineProps({ visible: Boolean, position: Object });
const emit = defineEmits(["close", "hover-enter", "hover-leave"]);
const categories = ref([]);
const router = useRouter();
const route = useRoute();
const activeCategoryId = ref(+route.params.categoryId || null);

const fetchCategories = async () => {
  try {
    const res = await fetch(`${backendUrl}/categories`);
    categories.value = await res.json();
  } catch (err) {
    console.error("Failed to load categories", err);
  }
};

const selectCategory = (category) => {
  activeCategoryId.value = category.id;
  router.push({
    name: "category-products",
    params: { categoryId: category.id },
  });
};

const handleEscClose = (e) => {
  if (e.key === "Escape") emit("close");
};

onMounted(() => {
  fetchCategories();
  window.addEventListener("keydown", handleEscClose);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleEscClose);
});
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>

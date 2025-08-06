<template>
  <div class="relative text-left">
    <div
      v-if="visible"
      class="fixed inset-0 z-40"
      @click="$emit('close')"
    ></div>

    <transition name="fade-slide">
      <div
        v-if="visible"
        class="bg-white rounded shadow-lg w-[140px] md:w-[177px] p-4 z-100 flex flex-col "
        :style="{
          top: props.position?.top,
          left: props.position?.left + 'px',
          position: 'fixed',
        }"
      >
        <input
          v-model.number="filters.minPrice"
          type="number"
          placeholder="Min Price"
          class="p-2 my-2 mx-1 border rounded w-[135px]  md:w-[170px]"
        />
        <input
          v-model.number="filters.maxPrice"
          type="number"
          placeholder="Max Price"
          class="p-2 mb-2 mx-1 border rounded w-[135px]  md:w-[170px]"
        />
        <div
          class="bg-gradient-to-r from-blue-700 to-blue-800 flex justify-center items-center mx-1 border rounded w-[135px] md:w-[170px] cursor-pointer"
        >
          <button @click="applyFilters" class="text-white py-1">Apply</button>
        </div>
        <button
          @click="$emit('close')"
          class="w-full mt-2 text-sm text-gray-500"
        >
          Cancel
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const emit = defineEmits(["close", "apply"]);
const props = defineProps({
  visible: Boolean,
  position: Object,
  initialFilters: {
    type: Object,
    default: () => ({ minPrice: "", maxPrice: "" }),
  },
});

const filters = ref({ ...props.initialFilters });

watch(
  () => props.initialFilters,
  (newVal) => {
    filters.value = { ...newVal };
  }
);

const applyFilters = () => {
  emit("apply", filters.value);
  emit("close");
};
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

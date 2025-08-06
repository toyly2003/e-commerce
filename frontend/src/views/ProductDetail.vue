<template>
  <div class="p-6  mt-10" v-if="product">
    <div class="px-4 md:px-0 flex flex-col md:flex-row gap-6 md:gap-10 max-w-screen-xl mx-auto">
      <div class="flex flex-row md:flex-col gap-6 md:gap-10 w-full md:w-auto">
        <Swiper
          v-if="product.images?.length"
          direction="vertical"
          :slides-per-view="4"
          :space-between="12"
          watch-slides-progress
          class="w-20 h-[250px] md:h-[400px] "
          @swiper="(swiper) => (thumbsSwiper = swiper)"
        >
          <SwiperSlide>
            <img
              :src="backendUrl + product.main_image"
              class="w-full h-10 md:h-20 object-cover rounded cursor-pointer border hover:ring-2 ring-blue-400"
              alt="Thumb"
            />
          </SwiperSlide>

          <SwiperSlide v-for="(img, i) in product.images" :key="'thumb-' + i">
            <img
              :src="backendUrl + img"
              class="w-full h-10  md:h-20 object-cover rounded cursor-pointer border hover:ring-2 ring-blue-400"
              alt="Thumb"
            />
          </SwiperSlide>
        </Swiper>

        <div
          class="relative max-w-[400px] w-full h-64 md:h-[400px] rounded-xl overflow-hidden shadow"
        >
          <button
            ref="prevEl"
            class="absolute z-10 top-1/2 left-2 -translate-y-1/2 bg-white rounded-full shadow hover:bg-white transition"
          >
            <ChevronLeftIcon class="w-8 h-8 text-gray-700 "  />
          </button>
          <button
            ref="nextEl"
            class="absolute z-10 top-1/2 right-2 -translate-y-1/2 bg-white  rounded-full shadow hover:bg-white transition"
          >
            <ChevronRightIcon class="w-8 h-8 text-gray-700" />
          </button>

          <Swiper
            :modules="[Navigation, Thumbs]"
            :navigation="{ nextEl: nextEl, prevEl: prevEl }"
            :thumbs="
              product.images?.length ? { swiper: thumbsSwiper } : undefined
            "
            class="h-full"
          >
            <SwiperSlide v-if="product.main_image">
              <img
                :src="backendUrl + product.main_image"
                alt="Main"
                class="w-full h-full object-cover"
              />
            </SwiperSlide>
            <SwiperSlide v-for="(img, i) in product.images" :key="i">
              <img
                :src="backendUrl + img"
                alt="Gallery"
                class="w-full h-full object-cover"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      <div class="flex-1 flex flex-col justify-center">
        <h1 class="text-2xl md:text-4xl mb-3">
          Product name: <span class="text-blue-700 font-extrabold">{{ product.name }}</span>
        </h1>
        <p class="text-black text-lg md:text-2xl mb-4">
          Description:{{ product.description }}
        </p>
        <p class="text-lg md:text-2xl font-semibold text-blue-600 mb-4 pt-1">
          <span class="text-black text-2xl"> Product price:</span>
          {{ product.price }} TMT
        </p>
        <p class="text-black text-lg md:text-2xl mb-4">Stock: {{ product.stock }}</p>

        <div class="flex items-center gap-6 md:gap-10">
          <div class="w-[200px] h-10 relative">
          <template v-if="addedToCart">
            <div class="flex items-center justify-center px-2 h-full">
              <div
                class="bg-gradient-to-r from-blue-800 to-blue-900 rounded absolute left-0 w-8 h-8 flex items-center justify-center"
              >
                <button @click.stop.prevent="decrease" class="text-white">
                  <Arrowleft />
                </button>
              </div>
              <span class="text-black text-2xl">{{ quantity }}</span>
              <div
                class="bg-gradient-to-r from-blue-800 to-blue-900 rounded absolute right-3 w-8 h-8 flex items-center justify-center"
              >
                <button @click.stop.prevent="increase" class="text-white">
                  <Arrowright />
                </button>
              </div>
            </div>
          </template>
          <template v-else>
            <div
              class="rounded bg-gradient-to-r from-blue-800 to-blue-900 hover:bg-blue-700 w-full h-full flex justify-center items-center"
            >
              <button @click.stop.prevent="addToCart" class="text-white">
                Add to Cart
              </button>
            </div>
          </template>
        </div>

          <Heart :product="product" />
        </div>
      </div>
    </div>
    <div class="mt-16 px-4 md:px-0">
      <h2 class="text-xl md:text-2xl font-bold text-blue-900 mb-6 ml-0 md:ml-6">Related Products</h2>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mx-0 md:mx-5 gap-6"
      >
        <div
          v-for="related in relatedProducts"
          :key="related.id"
          class="relative p-4 hover:shadow-lg transition duration-200"
        >
          <ProductCard :product="related" />
          <Heart :product="related" class="top-2 right-2 absolute bg-white" />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex justify-center items-center py-8">
    <div
      class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
    ></div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import { useProductCard } from "@/composable/useProductCard.js";
import Arrowright from "@/components/icons/Arrowright.vue";
import Arrowleft from "@/components/icons/Arrowleft.vue";
import Heart from "@/components/Heart.vue";
import ProductCard from "@/components/ProductCard.vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/vue/24/solid";
const route = useRoute();
const product = ref(null);
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const thumbsSwiper = ref(null);
const relatedProducts = ref([]);

const nextEl = ref(null);
const prevEl = ref(null);
const { quantity, addedToCart, addToCart, increase, decrease } =
  useProductCard(product);

const fetchProduct = async (productId) => {
  try {
    const res = await axios.get(`${backendUrl}/products`);
    const allProducts = res.data;

    const found = allProducts.find((p) => p.id === productId);
    if (!found) {
      console.warn("Product not found for ID:", productId);
      return;
    }

    product.value = found;

    const currentName = found.name?.toLowerCase() || "";
    relatedProducts.value = allProducts
      .filter((p) => {
        const name = p.name?.toLowerCase() || "";
        return (
          p.id !== found.id &&
          (p.category_id === found.category_id ||
            name.includes(currentName.split(" ")[0]))
        );
      })
      .slice(0, 6);
  } catch (err) {
    console.error("Failed to fetch product:", err);
  }
};

onMounted(() => {
  const id = parseInt(route.params.id);
  fetchProduct(id);
});

watch(
  () => route.params.id,
  (newId) => {
    fetchProduct(parseInt(newId));
  }
);
</script>

<style scoped></style>

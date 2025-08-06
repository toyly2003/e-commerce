<template>
  <div v-if="loading" class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
      ></div>
    </div>
  <div v-else  class="pb-1">
    <div class="relative">
      <swiper 
        :modules="[SwiperAutoplay, SwiperEffectFade]"
        :slides-per-view="1"
        :loop="featuredProducts.length > 1"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        effect="fade"
        class="hero-swiper"
      >
      <swiper-slide v-for="(product, index) in featuredProducts" :key="index">
  <div class="relative h-80 md:h-[500px] w-full overflow-hidden">
    <div v-if="!imageLoaded[index]" class="shimmer"></div>

    <img
      :src="backendUrl + product.main_image"
      :alt="product.name"
      class="w-full h-full object-cover transition-opacity duration-700"
      :class="{ 'opacity-0': !imageLoaded[index], 'opacity-100': imageLoaded[index] }"
      @load="handleImageLoad(index)"
    />

    <div class="absolute inset-0 bg-gradient-to-br from-black from-5% to-transparent flex items-center">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-6xl md:text-5xl font-bold mb-10 text-white">{{ product.name }}</h2>
        <router-link :to="'/product/' + product.id">
          <div
            class="inline-block bg-blue-700 cursor-pointer px-5 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all text-white text-2xl"
          >
            Shop Now
          </div>
        </router-link>
      </div>
    </div>
  </div>
</swiper-slide>

      </swiper>
    </div>

    <div class="container mx-auto px-4 py-10">
      <h2 class="text-3xl font-bold mb-5 text-center">Best Selling Products</h2>
      <swiper
        :modules="[SwiperNavigation]"
        :slides-per-view="2"
        :space-between="20"
        :navigation="true"
        :breakpoints="{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }"
        class="product-swiper"
      >
        <swiper-slide v-for="product in bestSellers" :key="product.id">
          <ProductCard :product="product" />
          <Heart :product="product" class=" top-2 right-2 absolute bg-white" />
        </swiper-slide>
      </swiper>
    </div>

    <div class=" py-8 bg-gray-200">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-5 text-center">Hurry! Low Stock</h2>
        <swiper
          :modules="[SwiperNavigation]"
          :slides-per-view="2"
          :space-between="20"
          :navigation="true"
          :breakpoints="{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
          }"
          class="product-swiper"
        >
          <swiper-slide v-for="product in lowStockProducts" :key="product.id">
            <ProductCard :product="product" />
            <Heart :product="product" class=" top-2 right-2 absolute bg-white" />
          </swiper-slide>
        </swiper>
      </div>
    </div>

    <div class="container mx-auto px-4 py-5">
      <h2 class="text-3xl font-bold mb-5 text-center">All Products</h2>
      <swiper
        :modules="[SwiperNavigation]"
        :slides-per-view="2"
        :space-between="20"
        :navigation="true"
        :breakpoints="{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }"
        class="product-swiper"
      >
        <swiper-slide v-for="product in products" :key="product.id">
          <ProductCard :product="product" />
          <Heart :product="product" class=" top-2 right-2 absolute bg-white" />
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted,watch } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import {
  Autoplay as SwiperAutoplay,
  EffectFade as SwiperEffectFade,
  Navigation as SwiperNavigation,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import ProductCard from "@/components/ProductCard.vue";
import Heart from "@/components/Heart.vue"
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const imageLoaded = ref([]);
const products = ref([]);
const bestSellers = ref([]);
const lowStockProducts = ref([]);
const featuredProducts = ref([]);

const loading = ref(true);

async function fetchAllData() {
  loading.value = true;
  try {
    const [productsRes, bestRes, lowStockRes] = await Promise.all([
      fetch(`${backendUrl}/products`),
      fetch(`${backendUrl}/products/bestsellers`),
      fetch(`${backendUrl}/products/lowstock`)
    ]);

    if (!productsRes.ok || !bestRes.ok || !lowStockRes.ok) {
      throw new Error("One or more fetches failed");
    }

    products.value = await productsRes.json();
    featuredProducts.value = products.value; 
    bestSellers.value = await bestRes.json();
    lowStockProducts.value = await lowStockRes.json();
  } catch (err) {
    console.error("Error fetching data:", err);
  } finally {
    loading.value = false;
  }
}

function handleImageLoad(index) {
  setTimeout(() => {
    imageLoaded.value[index] = true;
  }, 3000);
}

watch(featuredProducts, (newVal) => {
  imageLoaded.value = Array(newVal.length).fill(false);
});

onMounted(() => {
  fetchAllData();
});
</script>

<style scoped>
.hero-swiper {
  width: 100%;
  height: 100%;
}

.product-swiper {
  padding: 20px 10px 40px;
}

:deep(.swiper-button-next),
:deep(.swiper-button-prev) {
  color: #1d4ed8;
  background: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  opacity: 0.8;
  transition: opacity 0.3s;
}

:deep(.swiper-button-next:hover),
:deep(.swiper-button-prev:hover) {
  opacity: 1;
}

:deep(.swiper-button-next::after),
:deep(.swiper-button-prev::after) {
  font-size: 16px;
  font-weight: bold;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    #e0e0e0 0%,
    #f8f8f8 50%,
    #e0e0e0 100%
  );
  background-size: 200% 100%;
  animation: shimmer 5s infinite; 
  z-index: 10;
}

</style>

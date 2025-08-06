<template>
  <footer class="w-full mt-12 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 ">
        <div class="flex flex-col gap-1  md:border-r">
          <h3 class="text-xl font-semibold text-blue-200">Market</h3>
          <ul class="space-y-2">
            <li 
              v-for="(element, index) in footelements"
              :key="index"
              class="text-sm text-blue-100 hover:text-white transition-colors cursor-pointer"
            >
              {{ element.name }}
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-1 md:border-r">
          <h3 class="text-xl font-semibold text-blue-200">Habarlaşmak üçin</h3>
          <ul class="">
            <li 
              v-for="(element, index) in elements"
              :key="index"
              class="text-sm text-blue-100 hover:text-white transition-colors cursor-pointer"
            >
              {{ element.name }}
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-1 md:border-r">
          <h3 class="text-xl font-semibold text-blue-200">Kömek we goldaw</h3>
          <ul class="space-y-2">
            <li 
              v-for="(element, index) in second"
              :key="index"
              class="text-sm text-blue-100 hover:text-white transition-colors cursor-pointer"
            >
              {{ element.name }}
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-2">
          <h3 class="text-xl font-semibold text-blue-200">Biziň sosial ulgamlarymyz</h3>
          <div class="flex gap-2">
            <a href="#" class="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition-all">
              <img src="/images/instagram-new.png" class="w-6 h-6" alt="Instagram" />
            </a>
            <a href="#" class="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition-all">
              <img src="/images/mac-os.png" class="w-6 h-6" alt="Apple" />
            </a>
            <a href="#" class="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition-all">
              <img src="/images/google-logo.png" class="w-6 h-6" alt="Google" />
            </a>
            <a href="#" class="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition-all">
              <img src="/images/facebook-new.png" class="w-6 h-6" alt="Facebook" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-blue-700 py-4">
      <div class="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p class="text-blue-200 text-sm md:mb-0">
          © E-commerce 2025. All rights reserved
        </p>
        <div class="flex gap-2">
          <a href="#" class="text-blue-100 hover:text-white text-sm transition-colors">Contacts</a>
          <a href="#" class="text-blue-100 hover:text-white text-sm transition-colors">Copyright</a>
          <a href="#" class="text-blue-100 hover:text-white text-sm transition-colors">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from "vue";

const footelements = ref([
  { name: "Biz barada" },
  { name: "Eltip bermek we töleg tertibi" },
  { name: "Aragatnaşyk" },
  { name: "Ulanylyş düzgünleri" },
]);

const elements = ref([
  { name: "Telefon: +99365192339" },
  { name: "Imo: +99365192339" },
  { name: "Email: toylygaryagdyyew081@gmail.com" },
  { name: "Insta: @toylygaryagdyyew" },
]);

const second = ref([
  { name: "Müşderi hyzmatymyz" },
  { name: "Sorag-jogap" },
  { name: "Yzyna gaýtarmak" },
]);
</script>
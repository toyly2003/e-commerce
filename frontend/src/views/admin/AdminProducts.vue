<template>
  <div class="p-4 max-w-2xl mx-auto">
    <h2 class="text-2xl font-bold mb-4">Manage Products</h2>

    <form
      @submit.prevent="createProduct"
      class="grid gap-3 mb-6 border p-4 rounded shadow"
    >
      <input
        v-model="form.name"
        type="text"
        placeholder="Product Name"
        class="border px-3 py-2 mx-4 my-3 rounded"
        required
      />
      <input
        v-model.number="form.price"
        type="number"
        min="0"
        step="0.1"
        placeholder="Price"
        class="border px-3 py-2 mx-4 my-3 rounded"
        required
      />
      <input
        v-model.number="form.stock"
        type="number"
        min="0"
        step="1"
        placeholder="Stock"
        class="border px-3 py-2 mx-4 my-3 rounded"
        required
      />
      <input
        v-model="form.category"
        type="text"
        placeholder="Category Name"
        class="border px-3 py-2 mx-4 my-3 rounded"
        required
      />
      <textarea
        v-model="form.description"
        placeholder="Description"
        class="border px-3 py-2 mx-4 my-3 rounded"
      ></textarea>
      <input
        v-model.number="form.rating"
        type="number"
        min="0"
        max="5"
        step="0.1"
        placeholder="Rating (0-5)"
        class="border px-3 py-2 mx-4 my-3 rounded"
      />
      <label class="mx-4 my-3 flex items-center space-x-2">
        <input
          type="checkbox"
          v-model="form.is_bestseller"
          class="w-4 h-4"
        />
        <span>Best Seller</span>
      </label>

      <div>
        <label class="block mb-1 text-sm font-medium mx-4 my-3">
          Main Image
        </label>
        <input
          type="file"
          @change="onMainImageChange"
          ref="mainInput"
          class="block mx-4 my-3"
        />
      </div>

      <div>
        <label class="block mb-1 text-sm font-medium mx-4 my-3">
          Additional Images
        </label>
        <input
          type="file"
          multiple
          @change="onImagesChange"
          ref="imagesInput"
          class="block mx-4 my-3"
        />
      </div>

      <div class="bg-blue-950 px-4 py-2 rounded my-4 mx-3">
        <button type="submit" class="text-white" :disabled="loading">
          {{ loading ? "Submitting..." : "Add Product" }}
        </button>
      </div>

      <p v-if="message" class="text-green-600 mt-2">{{ message }}</p>
      <p v-if="error" class="text-red-600 mt-2">{{ error }}</p>
    </form>

    <h3 class="text-xl font-semibold mb-2">Product List</h3>
    <ul class="space-y-2">
      <li>
        <ProductGrid
          :products="products"
          :isAdmin="true"
          @delete="deleteProduct"
        />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import ProductGrid from "@/components/ProductGrid.vue";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
const token = localStorage.getItem("token");

const form = ref({
  name: "",
  price: 0,
  stock: 0,
  category: "",
  description: "",
  is_bestseller: false,
  rating: 0,
});

const mainImage = ref(null);
const images = ref([]);
const products = ref([]);
const categories = ref([]);

const loading = ref(false);
const message = ref("");
const error = ref("");

const mainInput = ref(null);
const imagesInput = ref(null);

const fetchCategories = async () => {
  try {
    const res = await axios.get(`${backendUrl}/categories`);
    categories.value = res.data;
  } catch (err) {
    console.error("Category fetch error:", err);
  }
};

const fetchProducts = async () => {
  try {
    const res = await axios.get(`${backendUrl}/products`);
    products.value = res.data;
  } catch (err) {
    console.error("Fetch error:", err);
  }
};

const onMainImageChange = (e) => {
  mainImage.value = e.target.files[0] || null;
};

const onImagesChange = (e) => {
  images.value = e.target.files ? Array.from(e.target.files) : [];
};

const createProduct = async () => {
  // Basic validations
  if (
    !form.value.name.trim() ||
    form.value.price <= 0 ||
    !form.value.category.trim()
  ) {
    error.value = "Name, price (greater than zero), and category are required.";
    return;
  }

  if (form.value.rating < 0 || form.value.rating > 5) {
    error.value = "Rating must be between 0 and 5.";
    return;
  }

  loading.value = true;
  message.value = "";
  error.value = "";

  const formData = new FormData();
  formData.append("name", form.value.name.trim());
  formData.append("price", form.value.price);
  formData.append("stock", form.value.stock);
  formData.append("description", form.value.description.trim());
  formData.append("category", form.value.category.trim());
  formData.append("is_bestseller", form.value.is_bestseller);
  formData.append("rating", form.value.rating);

  if (mainImage.value) formData.append("main", mainImage.value);
  images.value.forEach((img) => formData.append("images", img));

  try {
    await axios.post(`${backendUrl}/products`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    message.value = "Product added successfully!";
    resetForm();
    fetchProducts();
  } catch (err) {
    if (err.response) {
      error.value = err.response.data.error || "Failed to add product.";
    } else {
      error.value = err.message;
    }
  } finally {
    loading.value = false;
  }
};

const deleteProduct = async (id) => {
  try {
    await axios.delete(`${backendUrl}/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProducts();
  } catch (err) {
    console.error("Delete error:", err);
  }
};

const resetForm = () => {
  form.value = {
    name: "",
    price: 0,
    stock: 0,
    category: "",
    description: "",
    is_bestseller: false,
    rating: 0,
  };
  mainImage.value = null;
  images.value = [];

  if (mainInput.value) mainInput.value.value = "";
  if (imagesInput.value) imagesInput.value.value = "";
};

onMounted(() => {
  fetchCategories();
  fetchProducts();
});
</script>

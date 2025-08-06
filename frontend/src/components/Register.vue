<template>
  <div
    class="flex items-center justify-center bg-gray-100 border border-black rounded-lg p-4"
  >
    <form
      @submit.prevent="handleSubmit"
      class="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      novalidate
    >
      <h2 class="text-2xl font-semibold text-center text-gray-800 mb-6 mt-4">
        Create your account
      </h2>

      <div class="mb-4 mx-3">
        <label
          for="username"
          class="block text-sm font-medium text-gray-700 mb-1"
          >Full Name</label
        >
        <input
          id="username"
          v-model="form.username"
          type="text"
          placeholder="Username"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      <div class="mb-4 mx-3">
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1"
          >Email</label
        >
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="you@example.com"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      <div class="mb-4 mx-3">
        <label
          for="password"
          class="block text-sm font-medium text-gray-700 mb-1"
          >Password</label
        >
        <input
          id="password"
          v-model="form.password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="••••••••"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
        />
        <button
          type="button"
          class="text-xs mt-1 underline inline-block w-20 text-center"
          @click="showPassword = !showPassword"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
        >
          {{ showPassword ? "Hide" : "Show" }} 
        </button>
      </div>

      <p v-if="message" :class="messageColor" class="text-center mt-4 text-sm">
        {{ message }}
      </p>

      <div class="mx-3 mb-5 bg-blue-700 rounded hover:bg-blue-800">
        <button
          type="submit"
          class="w-full text-white py-2 transition"
          :disabled="loading"
          aria-busy="loading"
        >
          {{ loading ? "Creating account..." : "Register" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue"
import axios from "axios"
import { useUserStore } from "@/stores/useUserStore"

const emit = defineEmits(["success"])
const userStore = useUserStore() 

const form = ref({
  username: "",
  email: "",
  password: "",
  role: "user",
})

const showPassword = ref(false)
const message = ref("")
const messageColor = ref("")
const loading = ref(false)

const backendUrl = import.meta.env.VITE_BACKEND_URL

const handleSubmit = async () => {
  loading.value = true
  message.value = ""

  try {
    const res = await axios.post(`${backendUrl}/auth/register`, form.value)
    const { token, user } = res.data

    userStore.setToken(token)     
    userStore.setUser(user)       

    message.value = "Registration successful!"
    messageColor.value = "text-green-600"

    form.value = {
      username: "",
      email: "",
      password: "",
      role: "user",
    }

    emit("success") 
  } catch (error) {
    console.error(error)
    message.value = error.response?.data?.error || "Registration failed."
    messageColor.value = "text-red-600"
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="flex items-center justify-center bg-gray border border-black rounded-lg"
  >
    <div class="">
      <form
        @submit.prevent="handleSubmit"
        class="bg-white pt-2 rounded-lg shadow-md h-[330px] w-[330px]"
      >
        <h2 class="text-2xl font-semibold text-center text-gray-800 mt-4">
          Login to your account
        </h2>

        <div class="mt-4 mx-3">
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Email</label
          >
          <input
            v-model="form.email"
            type="email"
            placeholder="you@example.com"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <div class="mt-4 mx-3">
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Password</label
          >
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
          />
          <button
            type="button"
            class="text-xs text-blue-500 mt-1 underline"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? "Hide" : "Show" }} Password
          </button>
        </div>
        <div class="mx-3 pb-4 mt-4">
          <div class="bg-blue-700 rounded hover:bg-blue-800">
            <button
              type="submit"
              class="w-full text-white py-2 transition"
              :disabled="loading"
            >
              {{ loading ? "Logging in..." : "Login" }}
            </button>
          </div>
          <p
            v-if="message"
            :class="messageColor"
            class="text-center mt-2 text-sm"
          >
            {{ message }}
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"
import { useUserStore } from "@/stores/useUserStore" 

const router = useRouter()
const emit = defineEmits(["success"])
const userStore = useUserStore() 

const form = ref({
  email: "",
  password: "",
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
    const res = await axios.post(`${backendUrl}/auth/login`, form.value)

    const { token, user } = res.data

    userStore.setToken(token)     
    userStore.setUser(user)       

    emit("success")             
    message.value = "Login successful!"
    messageColor.value = "text-green-600"

    if (user.role === "admin") {
      router.push("/admin/category")
    } else {
      router.push("/")
    }
  } catch (error) {
    console.error(error)
    message.value = error.response?.data?.error || "Login failed."
    messageColor.value = "text-red-600"
  } finally {
    loading.value = false
  }
}
</script>

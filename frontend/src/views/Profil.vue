<template>
  <div
    class="max-w-xs md:max-w-sm mx-auto mt-13 md:mx-3  bg-white shadow-xl border-1 border-gray-300 rounded-lg"
  > 
    <h2 class="text-2xl font-semibold my-4 text-center">My Profile</h2>
    <Profilicon class="mx-auto mb-6" />
    <div v-if="user">
      <div class="mb-4 px-4">
        <label class="block text-gray-600 text-sm mb-1 mx-2">Full Name</label>
        <input
          type="text"
          v-model="editableUser.username"
          class="w-full   border px-4 py-2 rounded  bg-gray-100"
          :readonly="!isEditing"
        />
      </div>

      <div class="mb-4 px-4">
        <label class="block text-gray-600 text-sm mb-1 mx-2">Email</label>
        <input
          type="email"
          v-model="editableUser.email"
          class="w-full border px-4 py-2 rounded  bg-gray-100"
          :readonly="!isEditing"
        />
      </div>

      <template v-if="isEditing">
        <div class="mb-3 px-4">
          <label class="block text-gray-600 text-sm mb-1 mx-2"
            >Current Password</label
          >
          <input
            type="password"
            v-model="currentPassword"
            class="w-full  border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <div class="mb-3 px-4">
          <label class="block text-gray-600 text-sm mb-1 mx-2"
            >New Password</label
          >
          <input
            type="password"
            v-model="newPassword"
            class="w-full  border px-4 py-2 rounded  bg-gray-100"
          />
        </div>

        <div class="mb-3 px-3">
          <label class="block text-gray-600 text-sm mb-1 mx-2"
            >Confirm New Password</label
          >
          <input
            type="password"
            v-model="confirmPassword"
            class="w-full border px-4 py-2 rounded  bg-gray-100"
          />
        </div>
      </template>

      <div v-if="passwordError" class="text-red-500 text-sm mx-2 mb-2">
        {{ passwordError }}
      </div>

      <div class="flex justify-end mt-6">
        <div
          v-if="!isEditing"
          @click="isEditing = true"
          class="px-5 py-2 mx-2 my-2 bg-blue-700 text-white rounded hover:bg-blue-800 cursor-pointer"
        >
          Edit
        </div>
        <template v-else>
          <div
            @click="cancelChanges"
            class="px-5 py-2 bg-gray-500 text-white rounded hover:bg-gray-400 mx-2 my-2"
          >
            Cancel
          </div>
          <div
            @click="saveChanges"
            class="px-5 py-2 bg-green-700 text-white rounded hover:bg-green-600 mx-2 my-2"
          >
            Save
          </div>
        </template>
      </div>
    </div>

    <div v-else class="text-red-500 text-center">
      No user data found. Please log in.
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import axios from "axios";
import Profilicon from "@/components/icons/Profilicon.vue";
const userStore = useUserStore();
const user = userStore.user;
const isEditing = ref(false);
const editableUser = ref({ ...user });

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const currentPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const passwordError = ref("");

const cancelChanges = () => {
  editableUser.value = { ...userStore.user };
  isEditing.value = false;
  clearPasswordFields();
};

const clearPasswordFields = () => {
  currentPassword.value = "";
  newPassword.value = "";
  confirmPassword.value = "";
  passwordError.value = "";
};

const saveChanges = async () => {
  passwordError.value = "";

  if (currentPassword.value || newPassword.value || confirmPassword.value) {
    if (
      !currentPassword.value ||
      !newPassword.value ||
      !confirmPassword.value
    ) {
      passwordError.value = "All password fields are required.";
      return;
    }
    if (newPassword.value !== confirmPassword.value) {
      passwordError.value = "New passwords do not match.";
      return;
    }
  }

  try {
    const token = userStore.token;
    const payload = {
      username: editableUser.value.username,
      email: editableUser.value.email,
    };

    if (currentPassword.value && newPassword.value) {
      payload.currentPassword = currentPassword.value;
      payload.newPassword = newPassword.value;
    }

    const res = await axios.put(`${backendUrl}/users/${user.id}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    userStore.setUser(res.data.user);
    editableUser.value = { ...res.data.user };
    isEditing.value = false;
    clearPasswordFields();
  } catch (error) {
    console.error("Failed to update profile:", error);
    passwordError.value = error.response?.data?.error || "Update failed.";
  }
};

watch(
  () => userStore.user,
  (newUser) => {
    editableUser.value = { ...newUser };
  }
);
</script>

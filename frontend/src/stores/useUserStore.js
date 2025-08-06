  import { defineStore } from "pinia";
  import { ref } from "vue";
  import { useRouter } from "vue-router";

  export const useUserStore = defineStore("user", () => {
    const user = ref(null);
    const token = ref(localStorage.getItem("token") || "");
    const showLoginModal = ref(false); 

    function setUser(data) {
      user.value = data;
      localStorage.setItem("user", JSON.stringify(data));
    }

    function setToken(newToken) {
      token.value = newToken;
      localStorage.setItem("token", newToken);
    }

    function loadUserFromStorage() {
      const savedUser = localStorage.getItem("user");
      const savedToken = localStorage.getItem("token");

      if (savedUser) {
        user.value = JSON.parse(savedUser);
      }

      if (savedToken) {
        token.value = savedToken;
      }
    }

    function setLoginModal(state) {
      showLoginModal.value = state; 
    }

    function clearUser() {
      user.value = null;
      token.value = "";
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }

    function logout() {
      clearUser();
    }

    return {
      user,
      token,
      showLoginModal,
      setUser,
      setToken,
      setLoginModal, 
      loadUserFromStorage,
      clearUser,
      logout,
    };
  });

import { defineStore } from "pinia";
import { ref ,computed} from "vue";

export const useCartStore = defineStore("cart", () => {
  const cart = ref([]);

  function addItem(product) {
    const existing = cart.value.find((item) => item.id === product.id);
    if (existing) {
      existing.count += product.count;
    } else {
      cart.value.push({ ...product });
    }
    saveToLocalStorage();
  }
 
  function increaseItem(id) {
    const item = cart.value.find((p) => p.id === id);
    if (item) {
      item.count++;
      saveToLocalStorage();
    }
  }

  function decreaseItem(id) {
    const item = cart.value.find((p) => p.id === id);
    if (item && item.count > 1) {
      item.count--;
    } else {
      removeItem(id);
    }
    saveToLocalStorage();
  }

  function updateItem(productId, count) {
    const item = cart.value.find((p) => p.id === productId);
    if (item) {
      item.count = count;
      saveToLocalStorage();
    }
  }

  function removeItem(productId) {
    cart.value = cart.value.filter((p) => p.id !== productId);
    saveToLocalStorage();
  }

  function clearCart() {
    cart.value = [];
    saveToLocalStorage();
  }

  function saveToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart.value));
  }

  function loadFromLocalStorage() {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.value = saved;
  }

  loadFromLocalStorage();
  
  const totalPrice = computed(() => {
    return cart.value.reduce((total, item) => {
      return total + item.price * item.count;
    }, 0);
  });

  return {
    cart,
    totalPrice,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    increaseItem,
    decreaseItem,
  };
});

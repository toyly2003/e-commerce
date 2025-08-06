import { ref, onMounted, watch } from "vue";
import { useCartStore } from "../stores/cart";

export function useProductCard(productRef) {
  const quantity = ref(1);
  const addedToCart = ref(false);
  const cartStore = useCartStore();

  watch(
    productRef,
    (product) => {
      if (!product) return;
      const item = cartStore.cart.find((p) => p.id === product.id);
      if (item) {
        quantity.value = item.count;
        addedToCart.value = true;
      } else {
        quantity.value = 1;
        addedToCart.value = false;
      }
    },
    { immediate: true }
  );

  function addToCart() {
    if (!productRef.value) return;
    cartStore.addItem({
      id: productRef.value.id,
      name: productRef.value.name,
      price: productRef.value.price,
      image: productRef.value.main_image,
      count: quantity.value,
    });
    addedToCart.value = true;
  }

  function increase() {
    quantity.value++;
    cartStore.updateItem(productRef.value.id, quantity.value);
  }

  function decrease() {
    if (quantity.value > 1) {
      quantity.value--;
      cartStore.updateItem(productRef.value.id, quantity.value);
    } else {
      removeFromCart();
    }
  }

  function removeFromCart() {
    cartStore.removeItem(productRef.value.id);
    addedToCart.value = false;
    quantity.value = 1;
  }

  return {
    quantity,
    addedToCart,
    addToCart,
    increase,
    decrease,
  };
}

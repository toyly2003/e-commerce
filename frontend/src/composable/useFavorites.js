import { ref, watch } from "vue";

const favorites = ref([]);

const stored = localStorage.getItem("favorites");
if (stored) {
  try {
    favorites.value = JSON.parse(stored);
  } catch (e) {
    console.error("Invalid favorites data in localStorage", e);
  }
}

watch(
  favorites,
  (newVal) => {
    localStorage.setItem("favorites", JSON.stringify(newVal));
  },
  { deep: true }
);

function toggleFavorite(product) {
  const index = favorites.value.findIndex((p) => p.id === product.id);
  if (index === -1) {
    favorites.value.push(product);
    console.log("Added to favorites:", product);
  } else {
    favorites.value.splice(index, 1);
    console.log("Removed from favorites:", product);
  }
}

function isFavorite(productId) {
  return favorites.value.some((p) => p.id === productId);
}

function getFavoritesArray() {
  return [...favorites.value];
}

export function useFavorites() {
  return {
    favorites,
    toggleFavorite,
    isFavorite,
    getFavoritesArray,
  };
}

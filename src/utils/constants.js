export const APP_NAME = "ShopNepal";

// .env bata URL padhne. Chhaina bhane default URL use garne
export const API_BASE_URL = import.meta.env.VITE_API_URL || "https://fakestoreapi.com";

// localStorage ko key (pachhi cart save garna chahinchha)
export const STORAGE_KEYS = {
  CART: "shopnepal_cart",
  USER: "shopnepal_user",
};

export const SHIPPING_FEE = 5;
export const FREE_SHIPPING_THRESHOLD = 100;

export const SORT_OPTIONS = [
  { value: "default", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
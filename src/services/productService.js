import { apiClient } from "@/api/client";

export const productService = {
  getAll: () => apiClient("/products"),
  getById: (id) => apiClient(`/products/${id}`),
  getCategories: () => apiClient("/products/categories"),
};
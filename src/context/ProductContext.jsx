import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { productService } from "@/services/productService";

const ProductContext = createContext(null);

// Default filter ek thau ma: reset garda pani yahi use hunchha
const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  maxPrice: 1000,
  sort: "default",
};

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🆕 1. Filter state
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productData, categoryData] = await Promise.all([
          productService.getAll(),
          productService.getCategories(),
        ]);
        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 🆕 2. Filtered list (derived state)
  const filteredProducts = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    // Step A: filter
    let result = products.filter(
      (p) =>
        (filters.category === "all" || p.category === filters.category) &&
        p.price <= filters.maxPrice &&
        (!search || p.title.toLowerCase().includes(search) ||  p.category.toLowerCase().includes(search))
    );


    // Step B: sort
    switch (filters.sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }
    return result;
  }, [products, filters]);

  // 🆕 3. Filter change garne function
  const value = useMemo(
    () => ({
      products,
      filteredProducts,
      categories,
      loading,
      error,
      filters,
      updateFilter: (key, val) => setFilters((prev) => ({ ...prev, [key]: val })),
      resetFilters: () => setFilters(DEFAULT_FILTERS),
    }),
    [products, filteredProducts, categories, loading, error, filters]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used inside <ProductProvider>");
  return context;
}
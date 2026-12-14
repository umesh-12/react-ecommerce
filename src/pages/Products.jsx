import { useProducts } from "@/context/ProductContext";
import ProductFilters from "@/components/product/ProductFilters";
import ProductGrid from "@/components/product/ProductGrid";
import { Loader, ErrorMessage } from "@/components/common";

export default function Products() {
  const { filteredProducts, loading, error } = useProducts();

  return (
    <div className="shop-layout">
      <ProductFilters />
      <section>
        <div className="shop-header">
          <h1>All products</h1>
          {!loading && <span className="muted">{filteredProducts.length} items</span>}
        </div>
        {loading && <Loader text="Loading products..." />}
        {error && <ErrorMessage message={error} onRetry={() => window.location.reload()} />}
        {!loading && !error && <ProductGrid products={filteredProducts} />}
      </section>
    </div>
  );
}
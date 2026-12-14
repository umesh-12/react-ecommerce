import { Link } from "react-router-dom";
import { useProducts } from "@/context/ProductContext";
import ProductGrid from "@/components/product/ProductGrid";
import { Loader, ErrorMessage } from "@/components/common";

export default function Home() {
  const { products, categories, loading, error, updateFilter } = useProducts();

  // Rating anusar top 4 product
  const featured = [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4);

  return (
    <>
      <section className="hero">
        <h1>Shop smarter, live better.</h1>
        <p>Quality products delivered to your door. Free shipping over $100.</p>
        <Link to="/products" className="btn btn-primary">Start shopping</Link>
      </section>

      <section>
        <h2 className="section-title">Shop by category</h2>
        <div className="category-list">
          {categories.map((cat) => (
            <Link
              key={cat}
              to="/products"
              className="category-chip"
              onClick={() => updateFilter("category", cat)}
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Top rated</h2>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <ProductGrid products={featured} />}
      </section>
    </>
  );
}
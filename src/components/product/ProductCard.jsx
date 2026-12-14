import { Link } from "react-router-dom";
import { Rating } from "@/components/common";
import { formatPrice } from "@/utils/formatPrice";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <Rating rate={product.rating.rate} count={product.rating.count} />
        <div className="product-card-footer">
          <strong className="price">{formatPrice(product.price)}</strong>
          {/* Lesson 6 ma "Add to cart" button yaha aauchha */}
        </div>
      </div>
    </article>
  );
}
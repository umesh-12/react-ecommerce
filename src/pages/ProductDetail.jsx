import { useParams, useNavigate } from "react-router-dom";
import { productService } from "@/services/productService";
import { useFetch } from "@/hooks/useFetch";
import { Loader, ErrorMessage, Rating } from "@/components/common";
import { formatPrice } from "@/utils/formatPrice";

export default function ProductDetail() {
  const { id } = useParams();       // URL /products/5 bata "5"
  const navigate = useNavigate();

  const { data: product, loading, error } = useFetch(
    () => productService.getById(id),
    [id] // id change bhayo bhane pheri fetch
  );

  if (loading) return <Loader />;
  if (error || !product) return <ErrorMessage message={error || "Product not found"} />;

  return (
    <div className="detail">
      <button className="btn btn-ghost back" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.title}</h1>
          <Rating rate={product.rating.rate} count={product.rating.count} />
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          {/* Lesson 6 ma quantity + Add to cart yaha */}
        </div>
      </div>
    </div>
  );
}
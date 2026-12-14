export default function Rating({ rate, count }) {
  const fullStars = Math.round(rate);
  return (
    <div className="rating">
      <span className="stars">{"★".repeat(fullStars)}{"☆".repeat(5 - fullStars)}</span>
      <span className="rating-text">
        {rate} {count !== undefined && `(${count})`}
      </span>
    </div>
  );
}
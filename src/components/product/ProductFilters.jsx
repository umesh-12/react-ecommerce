import { useProducts } from "@/context/ProductContext";
import { SORT_OPTIONS } from "@/utils/constants";

export default function ProductFilters() {
  const { categories, filters, updateFilter, resetFilters } = useProducts();

  return (
    <aside className="filters">
      <input
        type="search"
        placeholder="Search products..."
        value={filters.search}
        onChange={(e) => updateFilter("search", e.target.value)}
      />

      <div className="filter-group">
        <h4>Category</h4>
        {["all", ...categories].map((cat) => (
          <label key={cat} className="radio">
            <input
              type="radio"
              name="category"
              checked={filters.category === cat}
              onChange={() => updateFilter("category", cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Max price: ${filters.maxPrice}</h4>
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={filters.maxPrice}
          onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
        />
      </div>

      <div className="filter-group">
        <h4>Sort by</h4>
        <select value={filters.sort} onChange={(e) => updateFilter("sort", e.target.value)}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <button className="btn btn-ghost" onClick={resetFilters}>Reset filters</button>
    </aside>
  );
}

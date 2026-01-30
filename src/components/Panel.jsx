import { useState } from "react";

export default function Panel({ onFilter }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [fatContent, setFatContent] = useState("");

  const handleFilter = () => {
    onFilter({
      min: minPrice !== "" ? parseFloat(minPrice) : null,
      max: maxPrice !== "" ? parseFloat(maxPrice) : null,
      fat: fatContent || null,
    });
  };

  return (
    <div className="panel">
      <div className="panel__row">
        <input
          className="panel__field"
          id="min-price"
          placeholder="Min Price"
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          className="panel__field"
          id="max-price"
          placeholder="Max Price"
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <select className="panel__field" id="fat-filter" 
          value={fatContent}
          onChange={(e) => setFatContent(e.target.value)}>
          <option value="">Fat Content (All)</option>
          <option value="low">Low (≤ 25%)</option>
          <option value="medium">Medium (&lt; 30%)</option>
          <option value="high">High (≥ 30%)</option>
        </select>
        <button className="btn-action" id="apply-filters" onClick={handleFilter}>
          Filter
        </button>
      </div>
      <div className="panel__row">
        <input
          className="panel__field"
          id="pairing-search"
          placeholder="Search by Pairing"
          type="text"
        />
      </div>
    </div>
  );
}

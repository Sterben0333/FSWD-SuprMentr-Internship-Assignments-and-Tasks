function FilterPanel({
  searchText,
  setSearchText,
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  categories
}) {
  return (
    <div className="filter-panel">
      <input
        type="text"
        placeholder="Search products..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <div className="range-box">
         <label>Max Price: ₹{maxPrice}</label>

        <input type ="range"
              min = "500"
              max = "5000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="range-slider"
          />
        </div>
    </div>
  );
}

export default FilterPanel;
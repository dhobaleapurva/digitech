export default function FilterSidebar({ categories, filters, onChange, onClear }) {
  const field = (key) => ({ value: filters[key], onChange: (e) => onChange(key, e.target.value) });
  return (
    <div className="filters">
      <label>Category
        <select {...field('category')}><option value="">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      </label>
      <div className="row2">
        <label>Min price (₹)<input type="number" min="0" inputMode="numeric" {...field('min')} /></label>
        <label>Max price (₹)<input type="number" min="0" inputMode="numeric" {...field('max')} /></label>
      </div>
      <label>Availability
        <select {...field('stock')}><option value="">All</option><option value="in">In stock</option><option value="out">Out of stock</option></select>
      </label>
      <button type="button" className="btn btn-outline" onClick={onClear}>Clear filters</button>
    </div>
  );
}

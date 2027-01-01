import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import SearchBar from '../components/SearchBar';
import Empty from '../components/Empty';
import { useProducts } from '../context/ProductContext';
import { isPurchasable } from '../utils/availability';

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  new: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
};

export default function Products() {
  const { products, categories, categoryName } = useProducts();
  const [params, setParams] = useSearchParams(); // filters live in the URL, so they can be shared
  const [open, setOpen] = useState(false);
  const f = Object.fromEntries(['q', 'category', 'min', 'max', 'stock', 'sort'].map((k) => [k, params.get(k) ?? '']));
  const set = (k, v) => setParams((prev) => { const n = new URLSearchParams(prev); v ? n.set(k, v) : n.delete(k); return n; }, { replace: true });

  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = products.filter((p) => {
    const text = [p.name, p.description, categoryName(p.categoryId), ...(p.keywords ?? [])].join(' ').toLowerCase();
    return words.every((w) => text.includes(w))
      && (!f.category || p.categoryId === f.category)
      && (f.min === '' || p.price >= Number(f.min))
      && (f.max === '' || p.price <= Number(f.max))
      && (!f.stock || isPurchasable(p) === (f.stock === 'in'));
  }).sort(sorters[f.sort] ?? sorters.featured);

  return (
    <div className="container section">
      <h1>{f.category ? categoryName(f.category) : 'All products'}</h1>
      <div className="toolbar">
        <SearchBar id="page-search" value={f.q} live onSearch={(q) => set('q', q)} />
        <label className="sort">Sort
          <select value={f.sort || 'featured'} onChange={(e) => set('sort', e.target.value)}>
            <option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="new">Newest</option>
          </select>
        </label>
        <button className="btn btn-outline filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}><SlidersHorizontal size={16} /> Filters</button>
      </div>
      <div className="catalog">
        <aside className={open ? 'open' : ''}><FilterSidebar categories={categories} filters={f} onChange={set} onClear={() => setParams({})} /></aside>
        <div>
          <p className="muted" role="status">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
          {list.length ? <div className="grid grid-products">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            : <Empty title="No products match"><p className="muted">Try a different word or widen your filters.</p><button className="btn btn-primary" onClick={() => setParams({})}>Clear filters</button></Empty>}
        </div>
      </div>
    </div>
  );
}

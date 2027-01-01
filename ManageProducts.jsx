import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import AdminHeader from '../components/AdminHeader';
import ProductImage from '../components/ProductImage';
import { useProducts } from '../context/ProductContext';
import { formatCurrency } from "../utils/formatCurrency";

export default function ManageProducts() {
  const { products, categoryName, updateProduct, deleteProduct } = useProducts();
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const flash = useLocation().state?.flash;
  const run = async (fn) => { try { await fn(); setError(''); } catch (e) { setError(e.message); } };
  const list = products.filter((p) => `${p.name} ${categoryName(p.categoryId)}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <AdminHeader title="Products"><Link className="btn btn-primary" to="/admin/products/new">Add product</Link></AdminHeader>
      {flash && <p className="flash" role="status">{flash}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <input className="admin-search" type="search" aria-label="Search products" placeholder="Search by name or category" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="table-wrap card"><table className="table stack-mobile">
        <thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Available</th><th>Actions</th></tr></thead>
        <tbody>{list.map((p) => (
          <tr key={p.id}>
            <td data-label="Product"><div className="cell-product"><ProductImage src={p.image} name={p.name} className="tiny" /><div>{p.name}<br /><small className="muted">{categoryName(p.categoryId)}</small></div></div></td>
            <td data-label="Price">{formatCurrency(p.price)}</td>
            <td data-label="Stock">{p.stock}</td>
            <td data-label="Available"><label className="check"><input type="checkbox" checked={p.available} aria-label={`${p.name} available`} onChange={() => run(() => updateProduct(p.id, { available: !p.available }))} />{p.available ? 'Yes' : 'No'}</label></td>
            <td data-label="Actions"><div className="row-actions">
              <Link className="btn btn-outline" to={`/admin/products/${p.id}/edit`}><Pencil size={14} /> Edit</Link>
              <button className="btn btn-outline danger" onClick={() => window.confirm(`Delete "${p.name}"? This cannot be undone.`) && run(() => deleteProduct(p.id))}><Trash2 size={14} /> Delete</button>
            </div></td>
          </tr>))}
        </tbody></table>
        {!list.length && <p className="pad muted">No products found.</p>}
      </div>
    </>
  );
}

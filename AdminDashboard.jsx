import { Link } from 'react-router-dom';
import AdminHeader from '../components/AdminHeader';
import { useProducts } from '../context/ProductContext';
import { useOrders } from '../context/OrderContext';
import { isPurchasable } from '../utils/availability';
import { formatCurrency } from '../utils/formatCurrency';

export default function AdminDashboard() {
  const { products } = useProducts();
  const { orders } = useOrders();
  const stats = [
    ['Total products', products.length],
    ['Available', products.filter(isPurchasable).length],
    ['Out of stock / unavailable', products.filter((p) => !isPurchasable(p)).length],
    ['Total orders', orders.length],
    ['Pending orders', orders.filter((o) => o.status === 'Pending').length],
  ];
  const low = products.filter((p) => p.stock <= 5).sort((a, b) => a.stock - b.stock);
  return (
    <>
      <AdminHeader title="Dashboard"><Link className="btn btn-primary" to="/admin/products/new">Add product</Link></AdminHeader>
      <div className="stats">{stats.map(([k, v]) => <div className="card" key={k}><span className="muted">{k}</span><strong>{v}</strong></div>)}</div>
      <div className="admin-cols">
        <section className="card pad"><h2 className="h3">Recent orders</h2>
          {orders.length ? <ul className="mini">{orders.slice(0, 5).map((o) => <li key={o.id}><span>{o.id}<br /><small className="muted">{o.customer.name} · {o.status}</small></span><span>{formatCurrency(o.total)}</span></li>)}</ul> : <p className="muted">No orders yet.</p>}
          <Link className="link" to="/admin/orders">All orders</Link></section>
        <section className="card pad"><h2 className="h3">Low stock (5 or fewer)</h2>
          {low.length ? <ul className="mini">{low.map((p) => <li key={p.id}><Link to={`/admin/products/${p.id}/edit`}>{p.name}</Link><span>{p.stock} left</span></li>)}</ul> : <p className="muted">Nothing is running low.</p>}</section>
      </div>
    </>
  );
}

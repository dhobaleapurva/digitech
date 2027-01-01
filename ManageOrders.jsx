import { useState } from 'react';
import AdminHeader from '../components/AdminHeader';
import { useOrders } from '../context/OrderContext';
import { ORDER_STATUSES } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function ManageOrders() {
  const { orders, updateStatus } = useOrders();
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');
  const change = async (id, s) => { try { await updateStatus(id, s); setError(''); } catch (e) { setError(e.message); } };
  const list = orders.filter((o) => !filter || o.status === filter);
  return (
    <>
      <AdminHeader title="Orders">
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All statuses</option>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </AdminHeader>
      <p className="muted small">Stock is reserved when an order is placed and returned if it is rejected.</p>
      {error && <p className="error" role="alert">{error}</p>}
      {!list.length ? <p className="card pad muted">No orders to show. Place a test order from the store.</p>
        : <div className="table-wrap card"><table className="table stack-mobile">
          <thead><tr><th>Order</th><th>Customer</th><th>Products</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>{list.map((o) => <tr key={o.id}>
            <td data-label="Order"><b>{o.id}</b><br /><small className="muted">{formatDate(o.createdAt)}</small></td>
            <td data-label="Customer">{o.customer.name}<br />{o.customer.mobile}<br /><small className="muted">{o.customer.address}, {o.customer.area}, {o.customer.city} {o.customer.pin}</small></td>
            <td data-label="Products">{o.items.map((i) => <div key={i.productId}>{i.name} × {i.quantity}</div>)}</td>
            <td data-label="Total">{formatCurrency(o.total)}</td>
            <td data-label="Status"><select aria-label={`Status of ${o.id}`} value={o.status} onChange={(e) => change(o.id, e.target.value)}>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
          </tr>)}</tbody></table></div>}
    </>
  );
}

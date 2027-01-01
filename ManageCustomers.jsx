import AdminHeader from '../components/AdminHeader';
import { useOrders } from '../context/OrderContext';
export default function ManageCustomers() {
  const { customers } = useOrders();
  return (
    <>
      <AdminHeader title="Customers" />
      {!customers.length ? <p className="card pad muted">Customers appear here after their first order.</p>
        : <div className="table-wrap card"><table className="table stack-mobile"><thead><tr><th>Name</th><th>Contact</th><th>Email</th><th>Orders</th></tr></thead>
          <tbody>{customers.map((c) => <tr key={c.mobile}><td data-label="Name">{c.name}</td><td data-label="Contact">{c.mobile}</td><td data-label="Email">{c.email || '—'}</td><td data-label="Orders">{c.orders}</td></tr>)}</tbody></table></div>}
    </>
  );
}

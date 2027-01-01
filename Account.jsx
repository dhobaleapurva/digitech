import { useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { isMobile, isEmail } from '../utils/validators';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function Account() {
  const { customer, loginCustomer, logoutCustomer } = useAuth();
  const { orders } = useOrders();
  const [form, setForm] = useState({ name: '', mobile: '', email: '' });
  const [errors, setErrors] = useState({});
  const bind = (k) => ({ value: form[k], error: errors[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  if (!customer) {
    const submit = (e) => {
      e.preventDefault();
      const found = {};
      if (form.name.trim().length < 2) found.name = 'Enter your name.';
      if (!isMobile(form.mobile)) found.mobile = 'Enter a 10-digit mobile number.';
      if (form.email && !isEmail(form.email)) found.email = 'Enter a valid email.';
      setErrors(found);
      if (!Object.keys(found).length) loginCustomer({ name: form.name.trim(), mobile: form.mobile.trim(), email: form.email.trim() });
    };
    return (
      <div className="container section auth">
        <form className="card stack" onSubmit={submit} noValidate>
          <h1 className="h2">Log in</h1>
          <p className="note">Demo login: no password or OTP. Details stay in this browser.</p>
          <Field label="Name" {...bind('name')} />
          <Field label="Mobile number" type="tel" maxLength={10} {...bind('mobile')} />
          <Field label="Email (optional)" type="email" {...bind('email')} />
          <button className="btn btn-primary">Continue</button>
        </form>
      </div>
    );
  }
  const mine = orders.filter((o) => o.customer.mobile === customer.mobile);
  return (
    <div className="container section">
      <div className="section-head"><div><h1>My account</h1><p className="muted">{customer.name} · {customer.mobile}</p></div><button className="btn btn-outline" onClick={logoutCustomer}>Log out</button></div>
      <h2>My orders</h2>
      {!mine.length ? <p className="muted">No orders yet. <Link className="link" to="/products">Browse products</Link></p>
        : <div className="table-wrap"><table className="table"><thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>{mine.map((o) => <tr key={o.id}><td><Link className="link" to={`/order-confirmation/${o.id}`}>{o.id}</Link></td><td>{formatDate(o.createdAt)}</td><td>{o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}</td><td>{formatCurrency(o.total)}</td><td><span className="pill">{o.status}</span></td></tr>)}</tbody></table></div>}
    </div>
  );
}

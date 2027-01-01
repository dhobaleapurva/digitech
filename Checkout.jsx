import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Field from '../components/Field';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { validateCheckout } from '../utils/validators';
import { formatCurrency } from '../utils/formatCurrency';
import { config } from '../config';

export default function Checkout() {
  const { lines, total, clear } = useCart();
  const { createOrder } = useOrders();
  const { customer } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: customer?.name ?? '', mobile: customer?.mobile ?? '', email: customer?.email ?? '', address: '', area: '', city: config.city, pin: '' });
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (!done && (!lines.length || lines.some((l) => l.quantity === 0))) return <Navigate to="/cart" replace />;
  const bind = (k) => ({ name: k, value: form[k], error: errors[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    const found = validateCheckout(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { e.target.elements[first].focus(); return; }
    setBusy(true); setFailure('');
    try {
      const customerData = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
      const order = await createOrder({ customer: customerData, items: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })) });
      setDone(true); clear();
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    } catch (err) { setFailure(err.message); setBusy(false); }
  };

  return (
    <div className="container section">
      <h1>Checkout</h1>
      <p className="muted">This is a demonstration order request. No payment is taken and nothing is sent to the store.</p>
      <form className="split" onSubmit={submit} noValidate>
        <div className="card form-grid">
          <Field label="Full name" autoComplete="name" {...bind('name')} />
          <Field label="Mobile number" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" {...bind('mobile')} />
          <div className="wide"><Field label="Email (optional)" type="email" autoComplete="email" {...bind('email')} /></div>
          <div className="wide"><Field label="Delivery address" as="textarea" rows={3} autoComplete="street-address" {...bind('address')} /></div>
          <Field label="Area" hint="For example, Kothrud or Hadapsar" {...bind('area')} />
          <Field label="City" autoComplete="address-level2" {...bind('city')} />
          <Field label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...bind('pin')} />
        </div>
        <aside className="card summary">
          <h2 className="h3">Your order</h2>
          <ul className="mini">{lines.map((l) => <li key={l.product.id}><span>{l.product.name} × {l.quantity}</span><span>{formatCurrency(l.product.price * l.quantity)}</span></li>)}</ul>
          <dl><dt className="grand">Total</dt><dd className="grand">{formatCurrency(total)}</dd></dl>
          {failure && <p className="error" role="alert">{failure}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Submit order request'}</button>
        </aside>
      </form>
    </div>
  );
}

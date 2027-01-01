import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Empty from '../components/Empty';
import { useOrders } from '../context/OrderContext';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function OrderConfirmation() {
  const { id } = useParams();
  const { getOrder } = useOrders();
  const [order, setOrder] = useState(undefined);
  useEffect(() => { getOrder(id).then(setOrder); }, [id]);
  if (order === undefined) return <p className="loading">Loading…</p>;
  if (!order) return <div className="container section"><Empty title="Order not found"><Link className="btn btn-primary" to="/products">Browse products</Link></Empty></div>;
  const c = order.customer;
  return (
    <div className="container section narrow">
      <div className="card confirm">
        <CheckCircle2 size={36} className="ok" />
        <h1>Order request saved</h1>
        <p>Order ID <strong className="order-id">{order.id}</strong></p>
        <p className="note">Demonstration only: this request is stored in your browser. It has not been sent to the store and no payment has been received.</p>
        <table className="table"><thead><tr><th>Product</th><th>Qty</th><th>Amount</th></tr></thead>
          <tbody>{order.items.map((i) => <tr key={i.productId}><td>{i.name}</td><td>{i.quantity}</td><td>{formatCurrency(i.price * i.quantity)}</td></tr>)}</tbody>
          <tfoot><tr><th colSpan="2">Total</th><th>{formatCurrency(order.total)}</th></tr></tfoot></table>
        <p className="muted">{c.name} · {c.mobile}<br />{c.address}, {c.area}, {c.city} {c.pin}<br />{formatDate(order.createdAt)}</p>
        <Link className="btn btn-primary" to="/products">Continue shopping</Link>
      </div>
    </div>
  );
}

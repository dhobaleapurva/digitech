import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import Empty from '../components/Empty';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export default function Cart() {
  const { lines, count, total } = useCart();
  if (!lines.length) return <div className="container section"><Empty title="Your cart is empty"><p className="muted">Add components for your project to see them here.</p><Link className="btn btn-primary" to="/products">Explore Products</Link></Empty></div>;
  const blocked = lines.some((l) => l.max === 0);
  return (
    <div className="container section">
      <h1>Shopping cart</h1>
      <div className="split">
        <ul className="cart-list">{lines.map((l) => <CartItem key={l.product.id} line={l} />)}</ul>
        <aside className="card summary">
          <h2 className="h3">Order summary</h2>
          <dl><dt>Total quantity</dt><dd>{count}</dd><dt>Subtotal</dt><dd>{formatCurrency(total)}</dd><dt className="grand">Total payable</dt><dd className="grand">{formatCurrency(total)}</dd></dl>
          <p className="muted small">Delivery charges, if any, are not yet configured.</p>
          {blocked || !count ? <button className="btn btn-primary" disabled>Proceed to Checkout</button> : <Link className="btn btn-primary" to="/checkout">Proceed to Checkout</Link>}
          <Link className="link" to="/products">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}

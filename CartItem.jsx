import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import ProductImage from './ProductImage';
import QuantityControl from './QuantityControl';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export default function CartItem({ line }) {
  const { setQuantity, remove } = useCart();
  const { product, quantity, max } = line;
  return (
    <li className="cart-item">
      <ProductImage src={product.image} name={product.name} className="thumb" />
      <div>
        <Link to={`/products/${product.id}`}><strong>{product.name}</strong></Link>
        <p className="muted">{formatCurrency(product.price)} each</p>
        {max === 0 ? <p className="error">No longer available. Remove it to continue.</p>
          : <QuantityControl value={quantity} max={max} label={product.name} onChange={(q) => setQuantity(product.id, q)} />}
        {quantity === max && max > 0 && <p className="muted small">Maximum available quantity.</p>}
      </div>
      <div className="cart-end">
        <strong>{formatCurrency(product.price * quantity)}</strong>
        <button className="btn-text danger" onClick={() => remove(product.id)}><Trash2 size={15} /> Remove</button>
      </div>
    </li>
  );
}

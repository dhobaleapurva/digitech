import { useEffect, useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { isPurchasable } from '../utils/availability';

export default function AddButton({ product, quantity = 1, label = 'Add to cart' }) {
  const { add } = useCart();
  const [msg, setMsg] = useState('');
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(''), 2200); return () => clearTimeout(t); }, [msg]);
  return (
    <div className="add-wrap">
      <button className="btn btn-primary" disabled={!isPurchasable(product)} onClick={() => setMsg(add(product, quantity))}>
        {msg === 'Added to cart.' ? <Check size={16} /> : <ShoppingCart size={16} />}
        {msg === 'Added to cart.' ? 'Added' : label}
      </button>
      <span className="add-msg" role="status">{msg !== 'Added to cart.' && msg}</span>
    </div>
  );
}

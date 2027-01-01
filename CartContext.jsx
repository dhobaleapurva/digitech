// The cart stores only ids and quantities; names and prices are read live from the catalogue.
import { createContext, useContext, useEffect, useState } from 'react';
import { useProducts } from './ProductContext';
import { storage } from '../services/storage';
import { isPurchasable } from '../utils/availability';

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }) {
  const { products } = useProducts();
  const [entries, setEntries] = useState(() => storage.read('cart', []));
  useEffect(() => { try { storage.write('cart', entries); } catch { /* cart stays in memory */ } }, [entries]);

  const lines = entries.flatMap(({ productId, quantity }) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return []; // deleted by admin
    const max = isPurchasable(product) ? product.stock : 0;
    return [{ product, quantity: Math.min(quantity, max), max }];
  });

  const setQuantity = (productId, quantity) => {
    const stock = products.find((p) => p.id === productId)?.stock ?? 0;
    const q = Math.max(1, Math.min(quantity, stock));
    setEntries((es) => es.map((e) => (e.productId === productId ? { ...e, quantity: q } : e)));
  };
  // Returns a message for the user.
  const add = (product, quantity = 1) => {
    if (!isPurchasable(product)) return 'This product is not available right now.';
    const current = lines.find((l) => l.product.id === product.id)?.quantity ?? 0;
    const next = Math.min(current + quantity, product.stock);
    if (next === current) return `All ${product.stock} available are already in your cart.`;
    setEntries((es) => [...es.filter((e) => e.productId !== product.id), { productId: product.id, quantity: next }]);
    return next < current + quantity ? `Only ${product.stock} available. Cart updated.` : 'Added to cart.';
  };

  const value = {
    lines, add, setQuantity,
    remove: (id) => setEntries((es) => es.filter((e) => e.productId !== id)),
    clear: () => setEntries([]),
    count: lines.reduce((s, l) => s + l.quantity, 0),
    total: lines.reduce((s, l) => s + l.quantity * l.product.price, 0),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

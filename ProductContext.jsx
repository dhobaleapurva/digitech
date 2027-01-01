import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';

const Ctx = createContext(null);
export const useProducts = () => useContext(Ctx);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([productService.getAllProducts(), categoryService.getAllCategories()]);
      setProducts(p); setCategories(c); setError('');
    } catch (e) { setError(e.message); }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener('storage', refresh); // keep other tabs in step
    return () => window.removeEventListener('storage', refresh);
  }, [refresh]);

  const mutate = (fn) => async (...args) => { const r = await fn(...args); await refresh(); return r; };
  const value = {
    products, categories, loading, error, refresh,
    categoryName: (id) => categories.find((c) => c.id === id)?.name ?? 'Uncategorised',
    addProduct: mutate((d) => productService.addProduct(d)),
    updateProduct: mutate((id, d) => productService.updateProduct(id, d)),
    deleteProduct: mutate((id) => productService.deleteProduct(id)),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

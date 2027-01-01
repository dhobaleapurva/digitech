import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { orderService } from '../services/orderService';
import { customerService } from '../services/customerService';
import { useProducts } from './ProductContext';
const Ctx = createContext(null);
export const useOrders = () => useContext(Ctx);
export function OrderProvider({ children }) {
  const { refresh: refreshProducts } = useProducts();
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setOrders(await orderService.getAllOrders());
    setCustomers(await customerService.getAllCustomers());
    setLoading(false);
  }, []);
  useEffect(() => {
    refresh();
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, [refresh]);
  const after = async (r) => { await Promise.all([refresh(), refreshProducts()]); return r; };
  const value = {
    orders, customers, loading,
    createOrder: async (o) => after(await orderService.createOrder(o)),
    updateStatus: async (id, s) => after(await orderService.updateOrderStatus(id, s)),
    getOrder: (id) => orderService.getOrderById(id),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

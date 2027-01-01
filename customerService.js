// Phase 2: GET /api/customers. For now, derived from orders (grouped by mobile number).
import { orderService } from './orderService';
export const customerService = {
  async getAllCustomers() {
    const map = new Map();
    for (const { customer } of await orderService.getAllOrders()) {
      const entry = map.get(customer.mobile) ?? { name: customer.name, mobile: customer.mobile, email: '', orders: 0 };
      entry.orders += 1;
      entry.email ||= customer.email;
      map.set(customer.mobile, entry);
    }
    return [...map.values()];
  },
};

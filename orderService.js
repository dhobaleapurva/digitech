// Phase 2: POST/GET /api/orders. Pricing and stock checks MUST then run on the server.
import { seedOrders } from '../data/orders';
import { storage, clone } from './storage';
import { productService } from './productService';
import { generateOrderId } from '../utils/generateOrderId';

export const ORDER_STATUSES = ['Pending', 'Accepted', 'Rejected', 'Processing', 'Ready for Pickup', 'Completed'];
const load = () => storage.read('orders', seedOrders);

// direction -1 reserves stock, +1 releases it
async function adjustStock(items, direction) {
  const changes = [];
  for (const item of items) {
    const product = await productService.getProductById(item.productId);
    if (!product) continue;
    const stock = product.stock + direction * item.quantity;
    if (stock < 0) throw new Error(`Not enough stock for ${product.name}.`);
    changes.push([product.id, stock]);
  }
  for (const [id, stock] of changes) await productService.updateProduct(id, { stock });
}

export const orderService = {
  async getAllOrders() { return clone(load()); },
  async getOrderById(id) { return clone(load().find((o) => o.id === id) ?? null); },
  async createOrder({ customer, items }) {
    if (!items.length) throw new Error('Your cart is empty.');
    // Prices come from the catalogue, never from the cart.
    const lines = [];
    for (const { productId, quantity } of items) {
      const p = await productService.getProductById(productId);
      if (!p || !p.available || p.stock < quantity) {
        throw new Error(`${p?.name ?? 'A product'} is no longer available in that quantity. Please review your cart.`);
      }
      lines.push({ productId, name: p.name, price: p.price, quantity });
    }
    const order = {
      id: generateOrderId(), createdAt: new Date().toISOString(), status: 'Pending', customer, items: lines,
      total: lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    };
    await adjustStock(lines, -1);
    storage.write('orders', [order, ...load()]);
    return clone(order);
  },
  async updateOrderStatus(id, status) {
    if (!ORDER_STATUSES.includes(status)) throw new Error('Unknown status.');
    const order = load().find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    // Rejected orders give their stock back; reopening one reserves it again.
    if (status === 'Rejected' && order.status !== 'Rejected') await adjustStock(order.items, 1);
    if (status !== 'Rejected' && order.status === 'Rejected') await adjustStock(order.items, -1);
    storage.write('orders', load().map((o) => (o.id === id ? { ...o, status } : o)));
  },
};

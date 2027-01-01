// Phase 2: replace each body with fetch() to /api/products. Signatures stay the same.
import { seedProducts } from '../data/products';
import { storage, clone } from './storage';

const load = () => storage.read('products', seedProducts);
const save = (list) => storage.write('products', list);

export const productService = {
  async getAllProducts() { return clone(load()); },
  async getProductById(id) { return clone(load().find((p) => p.id === id) ?? null); },
  async getProductsByCategory(categoryId) { return clone(load().filter((p) => p.categoryId === categoryId)); },
  async addProduct(product) {
    const created = { ...product, id: `product-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
    save([...load(), created]);
    return clone(created);
  },
  async updateProduct(id, updatedData) {
    const list = load();
    if (!list.some((p) => p.id === id)) throw new Error('Product not found.');
    save(list.map((p) => (p.id === id ? { ...p, ...updatedData, id } : p)));
    return this.getProductById(id);
  },
  async deleteProduct(id) { save(load().filter((p) => p.id !== id)); },
};

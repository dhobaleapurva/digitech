// DEMO AUTHENTICATION ONLY. Anyone can bypass this in the browser.
// Phase 2: POST /api/auth/login and /register with password hashing and JWT.
export const demoAdmin = {
  email: import.meta.env.VITE_DEMO_ADMIN_EMAIL || 'admin@demo.local',
  password: import.meta.env.VITE_DEMO_ADMIN_PASSWORD || 'demo123',
};
const get = (store, key) => { try { return JSON.parse(store.getItem(key)); } catch { return null; } };
const set = (store, key, v) => { try { v ? store.setItem(key, JSON.stringify(v)) : store.removeItem(key); } catch { /* session lasts until reload */ } };

export const authService = {
  getAdmin: () => get(sessionStorage, 'dt.admin'),
  getCustomer: () => get(localStorage, 'dt.customer'),
  async loginAdmin(email, password) {
    if (email.trim().toLowerCase() !== demoAdmin.email.toLowerCase() || password !== demoAdmin.password) {
      throw new Error('Incorrect email or password.');
    }
    const admin = { email: demoAdmin.email };
    set(sessionStorage, 'dt.admin', admin);
    return admin;
  },
  logoutAdmin() { set(sessionStorage, 'dt.admin', null); },
  async loginCustomer(profile) { set(localStorage, 'dt.customer', profile); return profile; },
  logoutCustomer() { set(localStorage, 'dt.customer', null); },
};
